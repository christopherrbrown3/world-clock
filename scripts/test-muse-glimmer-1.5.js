const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'versions/muse-glimmer-1.5.html'), 'utf8');
const source = html.match(/<script>([\s\S]+?)<\/script>/)[1];
const core = source.slice(0, source.indexOf('/* ================= App wiring'));
const context = {
  Intl, Date, Math, Set, Map, JSON, Number, String, console,
  document: { querySelector: () => ({}), querySelectorAll: () => [] },
  localStorage: { getItem: () => null, setItem() {} }
};
vm.createContext(context);
vm.runInContext(`${core}\nglobalThis.__test={FACES,FACE_KEYS,buildFace,zoneParts,utcOffsetMinutes,sortCities,pickUnused,shuffleAll,isValidZone,handAngles,moonAge};`, context);
const api = context.__test;

test('Muse Glimmer 1.5 implements the exact catalog and cadence', () => {
  const rows = [...fs.readFileSync(path.join(root, 'docs/watch-face-catalog.md'), 'utf8').matchAll(/^\| `(\w+)` \| (.+?) \| `(\w+)` \|/gm)];
  assert.equal(rows.length, 62);
  assert.equal(JSON.stringify(Array.from(api.FACE_KEYS)), JSON.stringify(rows.map(r => r[1])));
  for (const [, key, name, cadence] of rows) {
    assert.equal(api.FACES[key].name, name, key + ' name');
    assert.equal(api.FACES[key].cadence, cadence, key + ' cadence');
  }
});

test('all 62 SVGs are self-contained and uniquely scoped', () => {
  const seen = new Set();
  for (const key of api.FACE_KEYS) {
    const svg = api.buildFace(key, 'test-' + key);
    assert.match(svg, /^<svg [\s\S]*<\/svg>$/, key);
    assert.doesNotMatch(svg, /<image|<foreignObject|<script|NaN|undefined|Infinity/i, key);
    assert.ok(svg.includes(`data-face="${key}"`), key);
    const local = new Set();
    for (const [, id] of svg.matchAll(/ id="([^"]+)"/g)) {
      assert.ok(!seen.has(id), key + ' reuses ' + id);
      seen.add(id); local.add(id);
    }
    for (const [, id] of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(local.has(id), key + ' missing ' + id);
    if (['gshock', 'f91w', 'timexindiglo'].includes(key)) assert.match(svg, /data-digital/, key);
    if (key === 'yachtmaster2') assert.match(svg, /data-regatta-text/, key);
  }
  // Rebuilding with a different uid must not collide with the first build.
  const a = api.buildFace('submariner', 'one');
  const b = api.buildFace('submariner', 'two');
  assert.notEqual(a, b);
  assert.ok(![...a.matchAll(/ id="([^"]+)"/g)].some(([, id]) => b.includes(`id="${id}"`)));
});

test('IANA dates, daylight saving and quarter-hour offsets', () => {
  const kathmandu = new Date('2024-02-29T18:14:59Z');
  assert.equal(api.utcOffsetMinutes('Asia/Kathmandu', kathmandu), 345);
  assert.equal(api.zoneParts('Asia/Kathmandu', kathmandu).day, 29);
  assert.equal(api.zoneParts('Asia/Kathmandu', new Date(kathmandu.getTime() + 1000)).day, 1);
  const ny = new Date('2026-03-08T06:59:59Z');
  assert.equal(api.zoneParts('America/New_York', ny).hour, 1);
  assert.equal(api.zoneParts('America/New_York', new Date(ny.getTime() + 1000)).hour, 3);
  assert.equal(api.utcOffsetMinutes('America/New_York', ny), -300);
  assert.equal(api.utcOffsetMinutes('America/New_York', new Date(ny.getTime() + 1000)), -240);
  assert.equal(api.utcOffsetMinutes('Asia/Kolkata', new Date('2026-01-15T12:00:00Z')), 330);
  assert.equal(api.isValidZone('Asia/Tokyo'), true);
  assert.equal(api.isValidZone('Nope/Nope'), false);
});

test('cities sort west to east with alphabetical tie-break', () => {
  const rows = api.sortCities([
    { name: 'Tokyo', zone: 'Asia/Tokyo' },
    { name: 'London', zone: 'Europe/London' },
    { name: 'New York', zone: 'America/New_York' },
    { name: 'Denver', zone: 'America/Denver' },
    { name: 'Toronto', zone: 'America/Toronto' },
  ], new Date('2026-12-20T12:00:00Z'));
  assert.equal(JSON.stringify(rows.map(r => r.name)), JSON.stringify(['Denver', 'New York', 'Toronto', 'London', 'Tokyo']));
});

test('shuffle never duplicates while unused faces remain and deranges', () => {
  const used = new Set(['submariner', 'tank']);
  for (let i = 0; i < 20; i++) assert.ok(!used.has(api.pickUnused('submariner', used)));
  for (let i = 0; i < 20; i++) {
    const rows = [{ face: 'submariner' }, { face: 'tank' }, { face: 'gmt' }, { face: 'speedy' }];
    const shuffled = api.shuffleAll(rows);
    assert.equal(new Set(shuffled.map(r => r.face)).size, 4);
    shuffled.forEach((r, j) => assert.notEqual(r.face, rows[j].face));
  }
});

test('cadence angles: tick steps, sweep flows, mondaine pauses', () => {
  const tick = api.handAngles({ hour: 10, minute: 10, second: 30, ms: 999 }, 'tick');
  assert.equal(tick.hour, 305); assert.equal(tick.minute, 60); assert.equal(tick.second, 180);
  const sweep = api.handAngles({ hour: 10, minute: 10, second: 30, ms: 500 }, 'sweep');
  assert.ok(Math.abs(sweep.second - 183) < 1e-9);
  assert.ok(Math.abs(sweep.minute - 63.05) < 1e-9);
  const early = api.handAngles({ hour: 12, minute: 0, second: 0, ms: 0 }, 'mondaine');
  const paused = api.handAngles({ hour: 12, minute: 0, second: 0, ms: 799 }, 'mondaine');
  assert.ok(paused.second > early.second && paused.second < 6, 'mondaine second hand eases then pauses');
  const age = api.moonAge(new Date('2026-12-20T00:00:00Z'));
  assert.ok(age >= 0 && age < 29.53058867);
});
