const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");
const { runInNewContext } = require("node:vm");

const read = (path) => readFileSync(resolve(__dirname, "..", path), "utf8");
const html = read("versions/gpt-6.3-astra.html");
const source = html.match(/<script>([\s\S]+?)<\/script>/)[1];
const { keys, catalog, illustration, indicators, zoneClock, shuffleBoard, assignTo } = runInNewContext(
  source + "\n({keys,catalog,illustration,indicators,zoneClock,shuffleBoard,assignTo})",
);
const utc = zoneClock("UTC");

test("Astra draws every catalog reference at its stated cadence", () => {
  const rows = Array.from(
    read("docs/watch-face-catalog.md").matchAll(/^\| `(\w+)` \| (.+?) \| `(\w+)` \|/gm),
  );
  assert.equal(rows.length, 62);
  assert.deepEqual(
    [...keys],
    rows.map((r) => r[1]),
  );
  for (const [, key, title, cadence] of rows) {
    assert.equal(catalog[key].title, title);
    assert.equal(catalog[key].cadence, cadence);
  }
});

test("every SVG is self-contained, with scoped and fully resolved paint, text and hand bindings", () => {
  const allIds = new Set();
  const ms = Date.parse("2026-12-31T23:59:59.500Z");
  for (const key of [...keys, ...keys]) {
    const svg = illustration(key);
    assert.match(svg, /^<svg [\s\S]*<\/svg>$/);
    assert.doesNotMatch(svg, /<image|<foreignObject|<script|NaN|undefined|Infinity/i, key);
    const ids = new Set();
    for (const [, id] of svg.matchAll(/ id="([^"]+)"/g)) {
      assert.ok(!allIds.has(id), key + " reuses " + id);
      ids.add(id);
      allIds.add(id);
    }
    for (const [, fragment] of svg.matchAll(/url\(#([^)]+)\)/g)) {
      assert.ok(ids.has(fragment), key + " missing " + fragment);
    }
    const { values, turn } = indicators(key, catalog[key].cadence, utc(ms), ms, 300, false, false);
    assert.match(svg, /data-(digit|turn)=/, key);
    for (const [, role] of svg.matchAll(/data-turn="([^"]+)"/g)) {
      assert.ok(Number.isFinite(turn[role]), key + " " + role);
    }
    for (const [, binding] of svg.matchAll(/data-value="([^"]+)"/g)) {
      assert.notEqual(values[binding], undefined, key + " " + binding);
    }
  }
});

test("local calendars handle midnight, leap days, seasonal offsets and quarter-hour zones", () => {
  const kathmandu = zoneClock("Asia/Kathmandu");
  const eve = Date.parse("2024-02-29T18:14:59Z");
  assert.equal(kathmandu(eve).offset, 345);
  const calendar = (ms) => indicators("patek", "sweep", kathmandu(ms), ms, 0, false, false).values;
  assert.equal(calendar(eve).weekDate, "THU 29");
  assert.equal(calendar(eve).month, "FEB");
  assert.equal(calendar(eve + 1000).weekDate, "FRI 1");
  assert.equal(calendar(eve + 1000).tens, "");
  assert.equal(calendar(eve + 1000).month, "MAR");
  const ny = zoneClock("America/New_York");
  const before = Date.parse("2026-03-08T06:59:59Z");
  assert.equal(ny(before).hour, 1);
  assert.equal(ny(before + 1000).hour, 3);
  assert.equal(ny(before + 1000).offset, -240);
});

test("each drawing changes its displayed time without running a stopwatch", () => {
  const first = Date.parse("2026-01-31T23:59:30Z");
  const second = first + 65000;
  for (const key of keys) {
    const face = illustration(key);
    const readout = (ms) => {
      const { turn, d } = indicators(key, catalog[key].cadence, utc(ms), ms, 0, false, false);
      const angles = Array.from(face.matchAll(/data-turn="(hour|minute|day24)"/g), (m) => turn[m[1]]);
      const digits = Array.from(face.matchAll(/data-digit="(\d)"/g), (m) => d[m[1]]);
      return [...angles, ...digits];
    };
    assert.notDeepEqual(readout(first), readout(second), key);
  }
});

test("motion, railway pause, digital digits, GMT and timer scales", () => {
  const ms = Date.parse("2026-12-06T03:15:59.610Z");
  function sample(key, elapsed = 75) {
    return indicators(key, catalog[key].cadence, utc(ms), ms, elapsed, false, false);
  }
  assert.equal(sample("f91w").d, "031559");
  assert.equal(sample("kingkhaki").values.weekday, "SUNDAY");
  assert.equal(sample("braun").turn.second, 354);
  assert.equal(sample("submariner").turn.second, 357);
  assert.ok(sample("snowflake").turn.second > 357);
  assert.equal(sample("mondaine").turn.second, 360);
  assert.equal(sample("mondaine").turn.minute, 90);
  const gmt = indicators("gmt", "sweep", zoneClock("Asia/Kathmandu")(ms), ms, 0, false, false);
  assert.equal(gmt.turn.utc, sample("gmt").turn.utc);
  assert.equal(sample("speedmaster").turn.elapsedMins, 12);
  assert.equal(sample("elprimero").turn.tenth, 2700);
  assert.equal(sample("yachtmaster2", 600).turn.regatta, 120);
  assert.equal(sample("yachtmaster2", 0).turn.regatta, -120);
});

test("assignments swap occupied watches and shuffle without repeats through the full catalog", () => {
  for (const n of [1, 2, 6, 61, 62, 63, 95]) {
    let rows = Array.from({ length: n }, (_, i) => ({ city: "City " + i, key: keys[i % keys.length] }));
    for (let attempt = 0; attempt < 15; attempt++) {
      const next = shuffleBoard(rows);
      assert.equal(new Set(next.map((r) => r.key)).size, Math.min(n, keys.length));
      assert.ok(
        next.every((r, i) => r.city === rows[i].city && r.key !== rows[i].key && keys.includes(r.key)),
      );
      rows = next;
    }
  }
  const both = assignTo(
    [
      { city: "London", key: "mickey" },
      { city: "Paris", key: "reverso" },
    ],
    "London",
    "reverso",
  );
  assert.equal(both.find((r) => r.city === "Paris").key, "mickey");
  assert.equal(both.find((r) => r.city === "London").key, "reverso");
});
