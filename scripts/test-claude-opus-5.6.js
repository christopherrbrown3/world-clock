const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'versions/claude-opus-5.6.html'), 'utf8');
const source = html.match(/<script>([\s\S]+?)<\/script>/)[1];
const context = { Intl, Date, Math, Map, Set, console };
vm.createContext(context);
vm.runInContext(`${source.slice(0, source.indexOf('App wiring')).replace(/\/\* ═+ $/, '')}
globalThis.api = { FACES, FACE_KEYS, CITIES, buildFace, zoneParts, utcOffsetMinutes, sortCities, pickFace, shuffleFaces, searchCities, lightFor, sunAt, moonAge, handAngles, angleFor, fieldFor, casioLcd, isValidZone };`, context);
const { api } = context;
const plain = value => JSON.parse(JSON.stringify(value));

test('names, order and cadence match the catalog', () => {
  const rows = [...fs.readFileSync(path.join(root, 'docs/watch-face-catalog.md'), 'utf8').matchAll(/^\| `(\w+)` \| (.+?) \| `(\w+)` \|$/gm)].map(r => r.slice(1));
  assert.deepEqual(plain(api.FACE_KEYS.map(k => [k, api.FACES[k].name, api.FACES[k].cadence])), rows);
});

test('every face is a self-contained SVG, by day and by night', () => {
  const seen = new Set();
  for (const night of [false, true]) for (const key of api.FACE_KEYS) {
    const svg = api.buildFace(key, `${key}-${night}`, { night, light: 40 }), own = new Set();
    assert.doesNotMatch(svg, /<image|<foreignObject|<script|https?:\/\/(?!www\.w3\.org)|NaN|undefined|Infinity/, key);
    for (const [, id] of svg.matchAll(/ id="([^"]+)"/g)) { assert.ok(!seen.has(id), `${key} repeats ${id}`); seen.add(id); own.add(id); }
    for (const [, id] of svg.matchAll(/(?:url\(#|href="#)([^)"]+)/g)) assert.ok(own.has(id), `${key} refers to missing ${id}`);
    for (const [, d] of svg.matchAll(/ d="([^"]*)"/g)) assert.doesNotMatch(d, /\d\.\d+\.\d*\.|[^\d\s.,MLHVCSQTAZmlhvcsqtaz-]/, `${key} path ${d.slice(0, 60)}`);
  }
});

test('local dates and offsets survive daylight saving and part-hour zones', () => {
  const spring = Date.parse('2026-03-08T06:59:59Z');
  assert.equal(api.zoneParts('America/New_York', new Date(spring)).hour, 1);
  assert.equal(api.zoneParts('America/New_York', new Date(spring + 1000)).hour, 3);
  const leap = api.zoneParts('Asia/Kathmandu', new Date('2028-02-28T18:15:00Z'));
  assert.deepEqual([leap.month, leap.day, leap.hour, leap.offset], [2, 29, 0, 345]);
  for (const city of api.CITIES) assert.ok(api.isValidZone(city.zone) && Number.isFinite(city.lat) && Number.isFinite(city.lon), city.name);
});

test('cities run west to east, then alphabetically', () => {
  const pick = n => api.CITIES.find(c => c.name === n);
  const order = api.sortCities(['Tokyo', 'Toronto', 'London', 'New York', 'Kathmandu', 'Delhi'].map(pick), new Date('2026-12-21T12:00:00Z')).map(c => c.name);
  assert.deepEqual(plain(order), ['New York', 'Toronto', 'London', 'Delhi', 'Kathmandu', 'Tokyo']);
});

test('shuffles avoid repeats until all 62 are in use', () => {
  const rows = api.FACE_KEYS.map(face => ({ face })), next = api.shuffleFaces(rows.slice(0, 30));
  assert.equal(new Set(next.map(r => r.face)).size, 30);
  next.forEach((r, i) => assert.notEqual(r.face, rows[i].face));
  const used = new Set(api.FACE_KEYS.slice(1));
  assert.equal(api.pickFace(used, 'gmt'), 'submariner');
  assert.ok(api.FACES[api.pickFace(new Set(api.FACE_KEYS), 'gmt')]);
});

test('city search ignores accents and leaves out cities already shown', () => {
  assert.equal(api.searchCities('sao paulo')[0].name, 'São Paulo');
  assert.ok(!api.searchCities('zurich', new Set(['ZürichEurope/Zurich'])).some(c => c.name === 'Zürich'));
});

test('hands follow their escapement', () => {
  const at = (second, ms) => ({ hour: 15, minute: 15, second, ms, offset: 60 });
  assert.equal(api.handAngles(at(30, 999), 'tick').second, 180);
  assert.equal(api.handAngles(at(30, 130), 'sweep').second, 180.75);
  assert.equal(api.handAngles(at(30, 500), 'glide').second, 183);
  assert.equal(api.handAngles(at(59, 0), 'mondaine').second, 360);
  assert.equal(api.handAngles(at(0, 0), 'sweep').hour, 97.5);
  assert.equal(api.angleFor('gmt', at(0, 0), 'sweep', {}), 213.75);
});

test('light tracks the sun over each city', () => {
  const nyc = api.CITIES.find(c => c.name === 'New York');
  const morning = api.lightFor(nyc, Date.parse('2026-06-21T14:00:00Z'), 'sun'), evening = api.lightFor(nyc, Date.parse('2026-06-21T22:00:00Z'), 'sun');
  assert.ok(morning.light < 0 && evening.light > 0 && !morning.night);
  assert.ok(evening.reach > morning.reach);
  assert.equal(api.lightFor(nyc, Date.parse('2026-06-21T05:00:00Z'), 'sun').night, true);
  assert.ok(Math.abs(api.sunAt(51.5, 0, Date.parse('2026-06-21T12:02:00Z')).alt - 61.9) < .3);
});

test('calendar and digital displays', () => {
  const p = { ...api.zoneParts('UTC', new Date('2028-02-05T09:07:03Z')) };
  assert.deepEqual(['D', 'W', 'WL', 'M', 'leap'].map(f => api.fieldFor(f, p, {})), ['5', 'SAT', 'SATURDAY', 'FEB', '4']);
  assert.equal(['H1', 'H2', 'M1', 'M2', 'S1', 'S2'].map(k => api.casioLcd(k, p, { t: 0 })).join(''), '090703');
  assert.equal(['H1', 'H2', 'M1', 'M2', 'S1', 'S2'].map(k => api.casioLcd(k, p, { t: 83450 })).join(''), '012345');
  const full = Date.parse('2026-12-24T01:28:00Z');
  assert.ok(Math.abs(api.moonAge(full) - 14.77) < 1);
});
