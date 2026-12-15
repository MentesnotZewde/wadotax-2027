import test from "node:test";
import assert from "node:assert/strict";
import { createDecipheriv } from "node:crypto";
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { consentVersion, consentWording } from "../src/lib/contact/consent.mjs";
import { receiveContact } from "../src/lib/contact/submission.mjs";
import { saveContact, saveLocal, saveToList } from "../src/lib/contact/inbox.mjs";
import { whatsappLink } from "../src/lib/contact/whatsapp.mjs";

function enquiry(fields = {}) {
  const form = new FormData();
  for (const [name, value] of Object.entries({
    name: "Test Visitor",
    email: "contact-test@example.invalid",
    service: "General question",
    message: "Synthetic contact form check.",
    consentVersion,
    submissionKey: "e813ea7c-99bd-4bc0-9d72-486d0388a2c5",
    ...fields,
  }))
    form.set(name, value);
  return form;
}

test("each optional SMS choice and its wording are stored with the enquiry", async () => {
  for (const [locale, fields, agreed, phone] of [
    ["en", {}, false, ""],
    ["fr", { phone: "office extension 4" }, false, "office extension 4"],
    ["en", { smsConsent: "yes", phone: "(416) 555-0123" }, true, "+14165550123"],
    ["fr", { smsConsent: "yes", phone: "+33 6 12 34 56 78" }, true, "+33612345678"],
  ]) {
    const before = Date.now();
    let record;
    const form = enquiry({
      ...fields,
      receivedAt: "1998-11-09",
      sourcePage: "/other",
      consentText: "other",
    });
    const result = await receiveContact(locale, form, async (value) => {
      record = value;
    });
    assert.equal(result.receipt, record.id);
    assert.equal(record.phone, phone);
    assert.equal(record.smsConsent, agreed);
    assert.equal(record.sourcePage, locale === "en" ? "/contact-us" : "/fr/contact-us");
    assert.equal(record.consentText, consentWording[locale]);
    assert.equal(record.consentVersion, consentVersion);
    assert.equal(record.locale, locale);
    assert.ok(
      Date.parse(record.receivedAt) >= before && Date.parse(record.receivedAt) <= Date.now(),
    );
    assert.equal(record.message, form.get("message"));
  }
});

test("invalid submissions never reach the inbox", async () => {
  for (const [field, fields] of [
    ["phone", { smsConsent: "yes" }],
    ["phone", { smsConsent: "yes", phone: "1234" }],
    ["phone", { smsConsent: "yes", phone: "phone number" }],
    ["phone", { smsConsent: "yes", phone: "+1 416 555 0123 ext 2" }],
    ["smsConsent", { smsConsent: "maybe" }],
    ["message", { message: " \n " }],
    ["email", { email: "test" }],
    ["service", { service: "Other" }],
    ["name", { name: " " }],
    ["message", { message: "x".repeat(651) }],
    [undefined, { consentVersion: "old", smsConsent: "yes", phone: "+14165550123" }],
    [undefined, { leaveEmpty: "bot" }],
  ]) {
    let called = false;
    const result = await receiveContact("en", enquiry(fields), async () => {
      called = true;
    });
    assert.equal(called, false);
    assert.equal(result.field, field);
    assert.ok(result.error);
    assert.equal(result.receipt, undefined);
  }
  const duplicate = enquiry({ smsConsent: "yes" });
  duplicate.append("smsConsent", "no");
  assert.equal((await receiveContact("en", duplicate, assert.fail)).field, "smsConsent");
});

test("an unconfirmed write returns no receipt but the enquiry can still go to WhatsApp", async () => {
  const form = enquiry();
  let attempts = 0;
  const first = await receiveContact("en", form, async () => {
    attempts++;
    throw Error("private details");
  });
  assert.equal(attempts, 1);
  assert.equal(first.receipt, undefined);
  assert.equal(first.error, undefined);
  assert.equal(first.details.email, form.get("email"));
  assert.doesNotMatch(JSON.stringify(first), /private details/);
  const saved = [];
  for (const request of [form, form, enquiry({ smsConsent: "yes", phone: "+14165550123" })]) {
    await receiveContact("en", request, async (record) => saved.push(record.id));
  }
  assert.equal(saved[0], saved[1]);
  assert.notEqual(saved[0], saved[2]);
});

test("the local inbox stores both choices encrypted and handles concurrent retries", async () => {
  const dir = await mkdtemp(path.join(tmpdir(), "wadotax-contact-test-"));
  try {
    const send = (fields) =>
      receiveContact("en", enquiry(fields), (record) => saveLocal(record, dir));
    const [no, yes, retry] = await Promise.all([
      send({}),
      send({ smsConsent: "yes", phone: "+14165550123" }),
      send({}),
    ]);
    assert.ok(yes.receipt && no.receipt);
    assert.equal(no.receipt, retry.receipt);
    assert.equal((await readdir(dir)).length, 3);
    const key = await readFile(path.join(dir, ".key"));
    for (const [id, consent] of [
      [no.receipt, false],
      [yes.receipt, true],
    ]) {
      const bytes = await readFile(path.join(dir, id + ".enc"));
      assert.ok(!bytes.includes("contact-test@example.invalid"));
      const decipher = createDecipheriv("aes-256-gcm", key, bytes.subarray(0, 12));
      decipher.setAuthTag(bytes.subarray(12, 28));
      const item = JSON.parse(
        Buffer.concat([decipher.update(bytes.subarray(28)), decipher.final()]).toString(),
      );
      assert.equal(item.id, id);
      assert.equal(item.smsConsent, consent);
      assert.equal(item.consentText, consentWording.en);
      assert.equal(item.phone, consent ? "+14165550123" : "");
    }
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("Microsoft Lists records the required evidence once and only confirms an existing item on a retry", async () => {
  const config = {
    tenant: "test-tenant",
    client: "test-client",
    secret: "test-secret",
    site: "test-site",
    list: "test-list",
  };
  let record;
  await receiveContact("fr", enquiry({ smsConsent: "yes", phone: "+14165550123" }), async (r) => {
    record = r;
  });
  for (const outcome of ["created", "duplicate", "unrelated error", "unavailable"]) {
    const calls = [];
    const request = async (url, options) => {
      calls.push(url);
      if (url.startsWith("https://login.microsoftonline.com/")) {
        assert.equal(options.body.get("scope"), "https://graph.microsoft.com/.default");
        return Response.json({ access_token: "test-token" });
      }
      assert.equal(options.headers.Authorization, "Bearer test-token");
      if (options.method === "POST") {
        const { fields } = JSON.parse(options.body);
        assert.equal(fields.Title, record.id);
        assert.equal(fields.SmsConsent, true);
        assert.equal(fields.ConsentVersion, consentVersion);
        assert.equal(fields.ConsentText, consentWording.fr);
        assert.equal(fields.ReceivedAt, record.receivedAt);
        assert.equal(fields.SourcePage, "/fr/contact-us");
        assert.equal(fields.Phone, "+14165550123");
        return Response.json(outcome === "created" ? { id: "123" } : {}, {
          status: { created: 201, duplicate: 409, "unrelated error": 400, unavailable: 503 }[
            outcome
          ],
        });
      }
      assert.ok(new URL(url).searchParams.get("$filter").includes(record.id));
      return Response.json({
        value: outcome === "duplicate" ? [{ fields: { Title: record.id } }] : [],
      });
    };
    if (outcome === "created" || outcome === "duplicate") await saveToList(record, config, request);
    else await assert.rejects(saveToList(record, config, request));
    assert.equal(calls.length, ["duplicate", "unrelated error"].includes(outcome) ? 3 : 2);
  }
});

test("production and partial credentials never fall back to local disk", async () => {
  await assert.rejects(saveContact({}, { NODE_ENV: "production" }));
  await assert.rejects(saveContact({}, { NODE_ENV: "development", CONTACT_LIST_ID: "only-one" }));
});

test("the WhatsApp link carries the whole enquiry to the WadoTax number", async () => {
  const message = "Line one & two\nAccents: été #1?";
  const form = enquiry({ message, smsConsent: "yes", phone: "(416) 555-0123" });
  const { details } = await receiveContact("en", form, async () => {});
  const url = new URL(whatsappLink(details));
  assert.equal(url.origin + url.pathname, "https://wa.me/14377477271");
  const text = url.searchParams.get("text");
  for (const part of ["Test Visitor", "contact-test@example.invalid", "+14165550123", message])
    assert.ok(text.includes(part), part);
  assert.ok(text.includes("SMS consent: Yes (" + consentVersion + ")"));
  assert.ok(!whatsappLink({ ...details, phone: "" }).includes("Phone"));
});
