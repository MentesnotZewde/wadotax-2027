import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import {
  seasonAt,
  selectSeason,
  asset,
  fileFor,
  schedule,
} from "../src/components/seasonal/calendar.mjs";
import { artwork, positions, themes } from "../src/components/seasonal/themes.mjs";

test("Toronto midnights, inclusive ranges and New Year priority", () => {
  for (const [iso, expected] of Object.entries({
    "2026-12-01T04:59:59Z": "none",
    "2026-12-01T05:00:00Z": "christmas",
    "2026-12-26T05:00:00Z": "christmas",
    "2026-12-31T04:59:59Z": "christmas",
    "2026-12-31T05:00:00Z": "new-year",
    "2027-01-02T04:59:59Z": "new-year",
    "2027-01-02T05:00:00Z": "christmas",
    "2027-02-01T04:59:59Z": "christmas",
    "2027-02-01T05:00:00Z": "winter",
    "2027-03-01T04:59:59Z": "winter",
    "2027-03-01T05:00:00Z": "none",
    "2028-02-29T12:00:00Z": "winter",
    "2028-03-01T05:00:00Z": "none",
    "2027-12-01T05:00:00Z": "christmas",
  }))
    assert.equal(seasonAt(new Date(iso)), expected, iso);
});

test("dated windows in daylight time do not repeat the next year", () => {
  const sample = [["2027-06-30", "2027-07-01", "sample"]];
  for (const [iso, key] of [
    ["2027-06-30T03:59Z", "none"],
    ["2027-06-30T04:00Z", "sample"],
    ["2027-07-02T03:59Z", "sample"],
    ["2027-07-02T04:00Z", "none"],
    ["2028-06-30T04:00Z", "none"],
  ])
    assert.equal(seasonAt(new Date(iso), sample), key);
});
test("snow spans every day of Toronto’s meteorological winter, including the holiday themes", () => {
  for (const year of [2026, 2027]) {
    for (
      let day = Date.UTC(year, 10, 30, 12);
      day <= Date.UTC(year + 1, 2, 1, 12);
      day += 86400000
    ) {
      const date = new Date(day);
      const month = date.getUTCMonth();
      assert.equal(
        asset(seasonAt(date), "home.sky"),
        [11, 0, 1].includes(month) ? "snow" : null,
        date.toISOString(),
      );
    }
  }
});
test("only development accepts known preview names", () => {
  for (const name of [...Object.keys(themes), "none"]) {
    assert.equal(selectSeason("none", name, true), name);
    assert.equal(selectSeason("christmas", name, false), "christmas");
    assert.equal(selectSeason("none", name, false), "none");
  }
  for (const invalid of [null, "bad", "constructor", "__proto__"])
    assert.equal(selectSeason("winter", invalid, true), "winter");
});
test("inactive and disabled slots never resolve artwork", () => {
  assert.equal(asset("none", "home.title"), null);
  assert.equal(asset("winter", "footer.edge"), null);
  assert.equal(asset("christmas", "home.title", ["home.title"]), null);
  assert.equal(asset("christmas", "unknown"), null);
  assert.deepEqual(
    new Set(Object.values(themes.winter)),
    new Set(["snow", "snowman", "snowfield", "snowbank", "guide"]),
  );
});
test("the winter landscape and Santa placements can be switched independently", () => {
  for (const position of ["service.checklist", "service.booking", "home.service"]) {
    assert.equal(asset("christmas", position), "santa");
    assert.equal(asset("winter", position), null);
    assert.equal(asset("christmas", position, [position]), null);
  }
  for (const season of ["winter", "christmas"]) {
    assert.equal(asset(season, "home.ground"), "snowfield");
    assert.equal(asset(season, "footer.ground"), "snowbank");
    assert.equal(asset(season, "footer.sky", ["footer.ground"]), "snow");
    // One snowman on the home page; other pages may have their own.
    const home = Object.entries(themes[season]).filter(([slot]) => slot.startsWith("home."));
    assert.equal(home.filter(([, art]) => art === "snowman").length, 1);
  }
});
test("the logo hat plays during the Christmas intro independently of the heading", () => {
  assert.deepEqual(
    Object.keys(positions).filter((slot) => positions[slot].duringIntro),
    ["intro.logo"],
  );
  assert.equal(asset("christmas", "intro.logo", ["home.title"]), "hat");
  assert.equal(asset("christmas", "home.title", ["intro.logo"]), "hat");
  assert.equal(asset("christmas", "intro.logo", ["intro.logo"]), null);
  assert.equal(asset("winter", "intro.logo"), null);
});
test("scheduled themes, named slots and local artwork resolve", () => {
  for (const [, , key] of schedule) assert.ok(Object.hasOwn(themes, key));
  for (const [key, slots] of Object.entries(themes)) {
    for (const [slot, name] of Object.entries(slots)) {
      assert.ok(Object.hasOwn(positions, slot), slot);
      assert.equal(asset(key, slot), name);
      assert.ok(Object.hasOwn(artwork, name), name);
      if (name === "snow") {
        assert.ok(positions[slot].flakes > 0);
        continue;
      }
      if (!artwork[name].file) continue; // drawn inline
      assert.ok(
        readFileSync(new URL("../public/seasonal/" + fileFor(name), import.meta.url)).length,
      );
    }
  }
});
test("the four approved WebPs remain byte-identical to the v2 package", () => {
  const hashes = {
    hat: "BEBD5575EFF33503CCA1A0D8895A136F6AE5BA0230DA1F70D0E3BBCFCAD97E65",
    santa: "392353AE08AC3FF415EE7A989C6509F614B0C1BEE3A12949E0431D396FE86D14",
    snowman: "F50FFF42C5553FA5B64C45230F30EE5C5B6653735C43562F69191B4F85A11566",
    tree: "8C8674AF97A1853F3293EFD524C639E5A10102EBA5A96E71505E1F3EA84C97E5",
  };
  for (const [name, hash] of Object.entries(hashes)) {
    const bytes = readFileSync(new URL("../public/seasonal/" + fileFor(name), import.meta.url));
    assert.equal(createHash("sha256").update(bytes).digest("hex").toUpperCase(), hash);
  }
});
