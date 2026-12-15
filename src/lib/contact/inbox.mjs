import { createCipheriv, randomBytes, randomUUID } from "node:crypto";
import { link, mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

// Publish a complete file atomically, including when two requests arrive together.
async function writeOnce(target, bytes) {
  const temporary = path.join(path.dirname(target), randomUUID() + ".tmp");
  await writeFile(temporary, bytes, { flag: "wx", mode: 0o600, flush: true });
  try {
    await link(temporary, target);
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
  } finally {
    await unlink(temporary);
  }
}

export async function saveLocal(record, directory) {
  await mkdir(directory, { recursive: true, mode: 0o700 });
  const keyPath = path.join(directory, ".key");
  let key;
  try {
    key = await readFile(keyPath);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    await writeOnce(keyPath, randomBytes(32));
    key = await readFile(keyPath);
  }
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const ciphertext = Buffer.concat([cipher.update(JSON.stringify(record), "utf8"), cipher.final()]);
  await writeOnce(
    path.join(directory, record.id + ".enc"),
    Buffer.concat([iv, cipher.getAuthTag(), ciphertext]),
  );
}

export async function saveToList(record, config, request = fetch) {
  const options = { cache: "no-store", redirect: "error" };
  const tokenResponse = await request(
    "https://login.microsoftonline.com/" + encodeURIComponent(config.tenant) + "/oauth2/v2.0/token",
    {
      ...options,
      method: "POST",
      signal: AbortSignal.timeout(8000),
      body: new URLSearchParams({
        grant_type: "client_credentials",
        client_id: config.client,
        client_secret: config.secret,
        scope: "https://graph.microsoft.com/.default",
      }),
    },
  );
  if (!tokenResponse.ok) throw new Error("Contact inbox authentication failed.");
  const { access_token: token } = await tokenResponse.json();
  if (!token) throw new Error("Missing contact inbox token.");
  const url =
    "https://graph.microsoft.com/v1.0/sites/" +
    encodeURIComponent(config.site) +
    "/lists/" +
    encodeURIComponent(config.list) +
    "/items";
  const headers = { Authorization: "Bearer " + token, "Content-Type": "application/json" };
  const fields = {
    Title: record.id,
    FullName: record.name,
    Email: record.email,
    Phone: record.phone,
    Service: record.service,
    Message: record.message,
    SmsConsent: record.smsConsent,
    ReceivedAt: record.receivedAt,
    ConsentVersion: record.consentVersion,
    ConsentText: record.consentText,
    SourcePage: record.sourcePage,
    Locale: record.locale,
  };
  const result = await request(url, {
    ...options,
    method: "POST",
    headers,
    signal: AbortSignal.timeout(8000),
    body: JSON.stringify({ fields }),
  });
  if (result.status === 201 && (await result.json()).id) return;
  // Lists can return 400 or 409 when a unique Title already exists.
  if (result.status === 400 || result.status === 409) {
    const query = new URLSearchParams({
      $filter: "fields/Title eq '" + record.id + "'",
      $expand: "fields($select=Title)",
      $top: "1",
    });
    const existing = await request(url + "?" + query, {
      ...options,
      headers,
      signal: AbortSignal.timeout(8000),
    });
    if (
      existing.ok &&
      (await existing.json()).value?.some((item) => item.fields?.Title === record.id)
    )
      return;
  }
  throw new Error("The contact inbox could not confirm the item.");
}

export async function saveContact(record, env = process.env) {
  const config = {
    tenant: env.CONTACT_TENANT_ID,
    client: env.CONTACT_CLIENT_ID,
    secret: env.CONTACT_CLIENT_SECRET,
    site: env.CONTACT_SITE_ID,
    list: env.CONTACT_LIST_ID,
  };
  if (Object.values(config).every(Boolean)) return saveToList(record, config);
  if (env.NODE_ENV === "development" && !Object.values(config).some(Boolean)) {
    return saveLocal(record, path.join(process.cwd(), ".contact-local"));
  }
  throw new Error("A private production contact inbox must be configured.");
}
