const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'versions/claude-sonnet-5.6.html'), 'utf8');
const source = html.match(/<script>([\s\S]+?)<\/script>/)[1];
const context = { Intl, Date, Math, Set, Map, JSON, Number, String, console };
vm.createContext(context);
vm.runInContext(`${source}
globalThis.__test = { FACES, FACE_KEYS, buildFace, render, timeIn, handAngles, sortCities, findPlace, pickFace, shuffleAll, moonAge, sky, lcdRead };`, context);
const api = context.__test;

const catalog = [...fs.readFileSync(path.join(root, 'docs/watch-face-catalog.md'), 'utf8')
  .matchAll(/^\| `(\w+)` \| (.+?) \| `(\w+)` \|/gm)].map(([, key, name, cadence]) => ({ key, name, cadence }));

test('Claude Sonnet 5.6 draws the catalog in order with its names and cadences', () => {
  assert.equal(catalog.length, 62);
  assert.equal(api.FACE_KEYS.join(), catalog.map((c) => c.key).join());
  for (const { key, name, cadence } of catalog) {
    assert.equal(api.FACES[key].name, name, key);
    assert.equal(api.FACES[key].cadence, cadence, key);
  }
});

test('all 62 SVGs are self-contained, with ids that never collide', () => {
  const seen = new Set();
  for (const key of api.FACE_KEYS) {
    const svg = api.buildFace(key);
    assert.match(svg, /^<svg [\s\S]*<\/svg>$/, key);
    assert.doesNotMatch(svg, /<image|<foreignObject|<script/i, key);
    assert.doesNotMatch(svg, /NaN|undefined|Infinity|\[object/, key);
    const own = new Set();
    for (const [, id] of svg.matchAll(/ id="([^"]+)"/g)) {
      assert.ok(!seen.has(id), `${key} reuses ${id}`);
      seen.add(id);
      own.add(id);
    }
    for (const [, a, b] of svg.matchAll(/url\(#([^)]+)\)|href="#([^"]+)"/g)) assert.ok(own.has(a || b), `${key} is missing #${a || b}`);
  }
});

test('every face carries the moving parts its complications need', () => {
  const hands = (svg) => new Set([...svg.matchAll(/data-hand="([^"]+)"/g)].map((m) => m[1]));
  for (const key of api.FACE_KEYS) {
    const face = api.FACES[key];
    const svg = api.buildFace(key);
    const names = hands(svg);
    if (face.cadence === 'digital') assert.match(svg, /data-cell="h1"/, key);
    else if (key !== 'orloj' && key !== 'freak') assert.ok(names.has('h') && names.has('m'), `${key} has hour and minute hands`);
    if (face.chrono) assert.ok(names.has('cs') || names.has('cs10'), `${key} has a chronograph hand`);
    if (face.regatta) assert.ok(names.has('rcm') && names.has('rcs'), key);
  }
  for (const part of ['zodiac', 'sun', 'moon', 'czech', 'calendar']) assert.match(api.buildFace('orloj'), new RegExp(`data-orloj="${part}"`), part);
});

/* a stand-in for a bound face: just enough of the DOM for render() */
function fakeFace(key, hands) {
  const element = (dataset) => ({ dataset, attrs: {}, setAttribute(name, value) { this.attrs[name] = value; } });
  return { face: api.FACES[key], hands: hands.map(element), texts: [], moons: [] };
}
const angleOf = (el) => Number(el.attrs.transform.match(/-?[\d.]+/)[0]);

test('chronograph, regatta and reduced-motion readings drive the right hands', () => {
  const noon = api.timeIn('UTC', Date.UTC(2026, 11, 21, 12, 0, 0, 500));

  const zenith = fakeFace('elprimero', [{ hand: 'cs10' }, { hand: 'cm', per: '60' }]);
  api.render(zenith, noon, { chrono: 75000 + 2500 });
  assert.equal(angleOf(zenith.hands[0]) % 360, 270, 'El Primero centre hand laps every ten seconds');
  assert.equal(angleOf(zenith.hands[1]), 7.75, 'its minute counter reads sixty minutes a turn');

  const regatta = fakeFace('yachtmaster2', [{ hand: 'rcm' }, { hand: 'rcs' }]);
  api.render(regatta, noon, { regatta: 270000 });
  assert.equal(angleOf(regatta.hands[0]), 135);
  assert.equal(angleOf(regatta.hands[1]), 180);

  const clock = fakeFace('howardmiller', [{ hand: 'pend', amp: '4' }, { hand: 's' }]);
  api.render(clock, noon, {});
  assert.notEqual(angleOf(clock.hands[0]), 0);
  api.render(clock, noon, { calm: true });
  assert.equal(angleOf(clock.hands[0]), 0, 'pendulum stands still with reduced motion');

  const station = fakeFace('mondaine', [{ hand: 's' }]);
  api.render(station, noon, { calm: true });
  assert.equal(angleOf(station.hands[0]), 0, 'Mondaine steps instead of sweeping with reduced motion');
});

test('cadences step, sweep, glide and pause', () => {
  const t = { h: 10, mi: 10, s: 30, ms: 990 };
  assert.equal(api.handAngles(t, 'tick').second, 180);
  assert.ok(Math.abs(api.handAngles(t, 'sweep', 8).second - 6 * 30.875) < 1e-9);
  assert.ok(Math.abs(api.handAngles(t, 'glide').second - 6 * 30.99) < 1e-9);
  const late = api.handAngles({ h: 12, mi: 0, s: 59, ms: 0 }, 'mondaine');
  assert.equal(late.second, 360, 'seconds wait at twelve');
  assert.equal(late.minute, 0, 'the minute hand has not jumped yet');
});

test('IANA time across date lines, daylight saving and quarter-hour offsets', () => {
  const leap = Date.UTC(2028, 1, 29, 18, 15);
  const kathmandu = api.timeIn('Asia/Kathmandu', leap);
  assert.deepEqual([kathmandu.offset, kathmandu.mo, kathmandu.d, kathmandu.h], [345, 3, 1, 0]);
  const before = Date.UTC(2026, 2, 8, 6, 59, 59);
  assert.deepEqual([api.timeIn('America/New_York', before).h, api.timeIn('America/New_York', before).offset], [1, -300]);
  assert.deepEqual([api.timeIn('America/New_York', before + 1000).h, api.timeIn('America/New_York', before + 1000).offset], [3, -240]);
  assert.equal(api.lcdRead(api.timeIn('Pacific/Kiritimati', Date.UTC(2026, 11, 31, 12)), false).mo2, '1');
});

test('cities sort west to east and can be found by name or identifier', () => {
  const rows = api.sortCities([
    { name: 'Tokyo', zone: 'Asia/Tokyo' }, { name: 'Toronto', zone: 'America/Toronto' },
    { name: 'New York', zone: 'America/New_York' }, { name: 'Denver', zone: 'America/Denver' }
  ], Date.UTC(2026, 11, 21));
  assert.equal(rows.map((r) => r.name).join(), 'Denver,New York,Toronto,Tokyo');
  assert.equal(api.findPlace('zurich').zone, 'Europe/Zurich');
  assert.equal(api.findPlace('kathm').name, 'Kathmandu');
  assert.equal(api.findPlace('Europe/Oslo').name, 'Oslo');
  assert.equal(api.findPlace('Atlantis'), null);
});

test('shuffling never repeats a face while unused faces remain', () => {
  const cities = api.FACE_KEYS.slice(0, 40).map((face, i) => ({ name: `c${i}`, face }));
  for (let run = 0; run < 25; run++) {
    const next = api.shuffleAll(cities);
    assert.equal(new Set(next.map((c) => c.face)).size, cities.length);
    next.forEach((c, i) => assert.notEqual(c.face, cities[i].face));
  }
  const used = new Set(api.FACE_KEYS.slice(0, 61));
  assert.equal(api.pickFace(used, 'submariner'), api.FACE_KEYS[61]);
});

test('the Orloj finds the sun at the December solstice and the winter sunset in Prague', () => {
  const solstice = api.sky(api.timeIn('UTC', Date.UTC(2026, 11, 21, 20, 50)));
  assert.ok(Math.abs(solstice.sun - 270) < 0.5, String(solstice.sun));
  assert.ok(Math.abs(solstice.sunset - 15.92) < 0.1, String(solstice.sunset));
  assert.ok(api.moonAge(Date.UTC(2026, 11, 24, 1)) > 14, 'full moon of 24 December 2026');
});
