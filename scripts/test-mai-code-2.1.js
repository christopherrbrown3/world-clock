const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'versions/mai-code-2.1.html'), 'utf8');
const source = html.match(/<script>([\s\S]+?)<\/script>/)[1];
const marker = 'const FACE_KEYS=Object.keys(faces);';
const prefix = source.slice(0, source.indexOf(marker) + marker.length);
const core = source.slice(0, source.indexOf("$('#add').addEventListener"));
const context = {
  Intl, Date, Math: Object.assign(Object.create(Math), {random: Math.random}), Set, Map, JSON, Number, String, performance, console,
  document: { querySelector: () => ({}), querySelectorAll: () => [] },
  localStorage: { getItem: () => null, setItem() {} }
};
vm.createContext(context);
vm.runInContext(`${core}\nglobalThis.__test={faces,FACE_KEYS,parts,offset,citySort,assign,shuffleBoard,validZone,angles,makeSvg,moonPhase};})();`, context);
const api = context.__test;

test('MAI Code 2.1 implements the exact catalog and cadence', () => {
  const rows = [...fs.readFileSync(path.join(root, 'docs/watch-face-catalog.md'), 'utf8').matchAll(/^\| `(\w+)` \| (.+?) \| `(\w+)` \|/gm)];
  assert.equal(rows.length, 62);
  assert.deepEqual(Array.from(api.FACE_KEYS), rows.map(r => r[1]));
  for (const [, key, name, cadence] of rows) {
    assert.equal(api.faces[key].name, name);
    assert.equal(api.faces[key].cadence, cadence);
    assert.match(source, new RegExp(`case '${key}':`), key + ' is missing its own drawing');
  }
  assert.equal(prefix.includes('function'), false);
});

test('all 62 SVGs are self-contained and uniquely scoped', () => {
  const ids = new Set();
  for (const key of [...api.FACE_KEYS, ...api.FACE_KEYS]) {
    const svg = api.makeSvg(key);
    assert.match(svg, /^<svg [\s\S]*<\/svg>$/);
    assert.doesNotMatch(svg, /<image|<foreignObject|<script|NaN|undefined|Infinity/i, key);
    const local = new Set();
    for (const [, id] of svg.matchAll(/ id="([^"]+)"/g)) {
      assert.ok(!ids.has(id), key + ' reuses ' + id);
      ids.add(id); local.add(id);
    }
    for (const [, id] of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(local.has(id), key + ' missing ' + id);
    if (key === 'gshock' || key === 'f91w') assert.match(svg, /data-digital/);
    else if (key !== 'lange1' && key !== 'grandfather' && key !== 'howardmiller') assert.match(svg, /data-hand="hour"/);
  }
});

test('IANA dates, daylight saving and quarter-hour offsets', () => {
  const kathmandu = new Date('2024-02-29T18:14:59Z');
  assert.equal(api.offset('Asia/Kathmandu', kathmandu), 345);
  assert.equal(api.parts('Asia/Kathmandu', kathmandu).day, '29');
  assert.equal(api.parts('Asia/Kathmandu', new Date(kathmandu.getTime() + 1000)).day, '01');
  const ny = new Date('2026-03-08T06:59:59Z');
  assert.equal(api.parts('America/New_York', ny).hour, '01');
  assert.equal(api.parts('America/New_York', new Date(ny.getTime() + 1000)).hour, '03');
  assert.equal(api.offset('America/New_York', ny), -300);
  assert.equal(api.offset('America/New_York', new Date(ny.getTime() + 1000)), -240);
  assert.equal(api.validZone('not/a-zone'), false);
  const now = new Date('2026-12-16T10:10:00Z');
  assert.deepEqual(Array.from([['Tokyo','Asia/Tokyo'],['Paris','Europe/Paris'],['London','Europe/London'],['New York','America/New_York']].map(([name,zone])=>({name,zone})).sort((a,b)=>api.citySort(a,b,now)),c=>c.name), ['New York','London','Paris','Tokyo']);
});

test('shuffle all avoids repeats and duplicates while there are enough faces', () => {
  for (const n of [1, 2, 6, 61, 62, 63]) {
    let rows = Array.from({ length: n }, (_, i) => ({ name: String(i), face: api.FACE_KEYS[i % 62] }));
    for (let attempt = 0; attempt < 20; attempt++) {
      const next = Array.from(api.shuffleBoard(rows));
      assert.equal(new Set(next.map(r => r.face)).size, Math.min(n, 62));
      assert.ok(next.every((r, i) => r.name === rows[i].name && r.face !== rows[i].face));
      rows = next;
    }
  }
  for (const random of [0, 0.999999]) {
    context.Math.random = () => random;
    try {
      for (const n of [1, 2, 6, 61, 62, 63]) {
        const rows = Array.from({length:n},(_,i)=>({name:String(i),face:api.FACE_KEYS[i%62]}));
        const next = Array.from(api.shuffleBoard(rows));
        assert.equal(new Set(next.map(r=>r.face)).size,Math.min(n,62));
        assert.ok(next.every((r,i)=>r.face!==rows[i].face));
      }
    } finally {
      context.Math.random = Math.random;
    }
  }
});

test('movement cadence, railway pause and moon phase', () => {
  const now = new Date('2026-12-16T10:10:59.500Z');
  const p = api.parts('UTC', now);
  assert.equal(api.angles(p, 'tick', now).second, 354);
  assert.equal(api.angles(p, 'sweep', now).second, 357);
  assert.equal(api.angles(p, 'glide', now).second, 357);
  assert.equal(api.angles(p, 'mondaine', now).second, 348);
  assert.equal(api.angles(p, 'mondaine', now).minute, 60);
  assert.equal(api.moonPhase(new Date(Date.UTC(2000, 0, 6, 18, 14))), 0);
  assert.equal(api.angles({hour:12,minute:0,second:0},'tick',now).hour,0);
  assert.equal(api.angles({hour:3,minute:15,second:0},'tick',now).hour,97.5);
});
