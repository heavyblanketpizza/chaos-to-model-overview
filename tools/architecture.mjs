import { Svg, measure } from './lib/svg.mjs';
import { THEMES, css } from './lib/theme.mjs';

const W = 1400;
const OUT_W = 880;
const LEFT = 41;
const RIGHT = 1370;

const PALETTE = {
  light: {
    box: '#ffffff', edge: '#0b0b0b', green: '#dcf2e3', grey: '#a39e91', hub: '#fbfaf6',
    gears: ['#e0605a', '#4fa86a', '#5cb8e0'],
    metal: '#3b4878', metal2: '#56649a', metal3: '#6f7fb3', glass: '#9fb3e6', pin: '#d9a63a',
    sheet: '#e4ebfb', sheet2: '#c9d6f5', sheetEdge: '#9fb3e6', tick: '#1baf7a',
  },
  dark: {
    box: '#1c1b19', edge: '#c6c1b4', green: '#17382a', grey: '#7d786d', hub: '#141414',
    gears: ['#e0605a', '#4fa86a', '#5cb8e0'],
    metal: '#4d5a94', metal2: '#6976ad', metal3: '#8a96c8', glass: '#a9bdff', pin: '#d9a63a',
    sheet: '#1f2a52', sheet2: '#2b3a70', sheetEdge: '#5b84ff', tick: '#199e70',
  },
};

function styles(t, p) {
  return (
    css(t) +
    `.abox{fill:${p.box};stroke:${p.edge};stroke-width:3}` +
    `.achip{fill:${p.box};stroke:${p.edge};stroke-width:2.5}` +
    `.aplan{fill:${t.pill};stroke:${t.c2m};stroke-width:2.5;stroke-dasharray:9 6}` +
    `.adrop{fill:none;stroke:${p.grey};stroke-width:2;stroke-dasharray:6 5}` +
    `.agreen{fill:${p.green}}.agrey{fill:${p.grey}}.ablue{fill:${t.c2m}}` +
    `.aflow{fill:none;stroke:${t.c2m};stroke-width:7}` +
    `.aflowd{fill:none;stroke:${t.c2m};stroke-width:4;stroke-dasharray:10 7}` +
    `.actl{fill:none;stroke:${t.c2m};stroke-width:3;stroke-dasharray:2.5 6}` +
    `.alink{fill:none;stroke:${t.c2m};stroke-width:2.5;stroke-dasharray:4 4}` +
    `.asolid{fill:none;stroke:${p.edge};stroke-width:2.5}` +
    `.astrike{fill:none;stroke:${p.grey};stroke-width:2}` +
    `.aplane{fill:none;stroke:${t.c2m};stroke-width:5}` +
    `.arule{fill:none;stroke:${t.border};stroke-width:2}`
  );
}

const n = (v) => Math.round(v * 100) / 100;

function head(x, y, dir, len, half) {
  const pts = {
    right: [[x, y], [x - len, y - half], [x - len, y + half]],
    left: [[x, y], [x + len, y - half], [x + len, y + half]],
    down: [[x, y], [x - half, y - len], [x + half, y - len]],
    up: [[x, y], [x - half, y + len], [x + half, y + len]],
  }[dir];
  return `<path class="ablue" d="M${pts.map(([a, b]) => `${n(a)} ${n(b)}`).join('L')}Z"/>`;
}

function flow(svg, points, { cls = 'aflow', arrow = true, len = 24, half = 14 } = {}) {
  const [ax, ay] = points[points.length - 2];
  const [bx, by] = points[points.length - 1];
  const dir = bx > ax ? 'right' : bx < ax ? 'left' : by > ay ? 'down' : 'up';
  const cut = arrow ? len - 2 : 0;
  const end = { right: [bx - cut, by], left: [bx + cut, by], down: [bx, by - cut], up: [bx, by + cut] }[dir];
  const path = [...points.slice(0, -1), end];
  svg.add(`<path class="${cls}" d="M${path.map(([a, b]) => `${n(a)} ${n(b)}`).join('L')}"/>`);
  if (arrow) svg.add(head(bx, by, dir, len, half));
}

function struck(svg, text, x, y, size, anchor = 'start') {
  const w = measure(text, size, 'code');
  const x0 = anchor === 'middle' ? x - w / 2 : x;
  svg.text(text, x0, y, { size, weight: 'code', cls: 'agrey' });
  svg.add(`<path class="astrike" d="M${n(x0 - 3)} ${n(y - size * 0.3)}H${n(x0 + w + 3)}"/>`);
}

function lines(svg, rows, cx, cy, { size, sub = 21, gap = 1.3 } = {}) {
  const heights = rows.map((r) => (r.sub ? sub * 1.75 : size * gap));
  const total = heights.reduce((a, b) => a + b, 0);
  let y = cy - total / 2;
  rows.forEach((r, i) => {
    const s = r.sub ? sub : size;
    y += heights[i];
    svg.text(r.text, cx, y - heights[i] / 2 + s * 0.36, { size: s, weight: 'code', cls: r.sub ? 'ink2' : 'ink', anchor: 'middle' });
  });
}

function box(svg, x, y, w, h, rows, { size = 26, cls = 'abox' } = {}) {
  svg.add(`<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}"/>`);
  lines(svg, rows, x + w / 2, y + h / 2, { size });
}

function chip(svg, text, cx, y, { kind = 'plan', size = 21, h = 46, pad = 16 } = {}) {
  const w = measure(text, size, 'code') + pad * 2;
  const x = cx - w / 2;
  if (kind === 'drop') {
    svg.add(`<rect class="adrop" x="${n(x)}" y="${y}" width="${n(w)}" height="${h}"/>`);
    struck(svg, text, cx, y + h / 2 + size * 0.35, size, 'middle');
  } else {
    svg.add(`<rect class="${kind === 'plan' ? 'aplan' : 'achip'}" x="${n(x)}" y="${y}" width="${n(w)}" height="${h}" rx="7"/>`);
    svg.text(text, cx, y + h / 2 + size * 0.35, { size, weight: 'code', cls: kind === 'plan' ? 'pillInk' : 'ink', anchor: 'middle' });
  }
  return w;
}

function hang(svg, text, cx, boxBottom, kind) {
  const y = boxBottom + 36;
  const cls = kind === 'plan' ? 'alink' : kind === 'drop' ? 'adrop' : 'asolid';
  svg.add(`<path class="${cls}" d="M${cx} ${boxBottom + 2}V${y}"/>`);
  chip(svg, text, cx, y, { kind });
}

function gear(svg, cx, cy, r, colour, hub) {
  const teeth = 9;
  const dash = (2 * Math.PI * r) / (teeth * 2);
  svg.add(
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${colour}" stroke-width="${n(r * 0.42)}" stroke-dasharray="${n(dash)} ${n(dash)}"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${n(r * 0.86)}" fill="${colour}"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${n(r * 0.36)}" fill="${hub}"/>`,
  );
}

function cylinder(svg, cx, top, bottom, rx, ry, p) {
  const l = cx - rx;
  const r = cx + rx;
  svg.add(`<path fill="${p.metal}" d="M${l} ${top}V${bottom}A${rx} ${ry} 0 0 0 ${r} ${bottom}V${top}Z"/>`);
  for (const k of [1, 2]) {
    const y = n(top + ((bottom - top) * k) / 3);
    svg.add(`<path fill="none" stroke="${p.metal3}" stroke-width="3" d="M${l} ${y}A${rx} ${ry} 0 0 0 ${r} ${y}"/>`);
  }
  svg.add(`<ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" fill="${p.metal2}"/>`);
}

function machines(svg, x, y, p) {
  svg.add(
    `<rect x="${x + 10}" y="${y}" width="74" height="50" rx="5" fill="${p.metal}"/>` +
      `<rect x="${x + 16}" y="${y + 6}" width="62" height="38" rx="2" fill="${p.glass}"/>` +
      `<path fill="${p.metal2}" d="M${x} ${y + 52}H${x + 94}L${x + 88} ${y + 60}H${x + 6}Z"/>`,
  );
  const cx = x + 104;
  svg.add(
    `<rect x="${cx}" y="${y + 8}" width="62" height="44" rx="4" fill="${p.metal}"/>` +
      `<circle cx="${cx + 21}" cy="${y + 30}" r="11" fill="none" stroke="${p.glass}" stroke-width="4"/>` +
      `<circle cx="${cx + 46}" cy="${y + 30}" r="7" fill="none" stroke="${p.glass}" stroke-width="3"/>`,
  );
  for (let i = 0; i < 5; i++) svg.add(`<rect x="${cx + 6 + i * 11}" y="${y + 52}" width="6" height="8" fill="${p.pin}"/>`);
}

function sheets(svg, cx, cy, p, t) {
  svg.add(
    `<rect x="${cx - 16}" y="${cy - 40}" width="52" height="66" fill="${p.sheet2}"/>` +
      `<rect x="${cx - 28}" y="${cy - 30}" width="52" height="66" fill="${p.sheet}" stroke="${p.sheetEdge}" stroke-width="2"/>`,
  );
  for (let i = 0; i < 3; i++) svg.add(`<rect x="${cx - 20}" y="${cy - 10 + i * 11}" width="30" height="5" rx="2" fill="${t.c2m}"/>`);
  svg.add(
    `<circle cx="${cx + 20}" cy="${cy + 28}" r="12" fill="${p.tick}"/>` +
      `<path fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M${cx + 14} ${cy + 28}l5 5l8 -10"/>`,
  );
}

function stack(svg, x, y, heading, rows, dropped) {
  svg.text(heading, x, y, { size: 26, weight: 'code' });
  let yy = y;
  for (const row of rows) {
    yy += 31;
    svg.text(row, x, yy, { size: 22, weight: 'code', cls: 'ink2' });
  }
  struck(svg, dropped, x, yy + 34, 21);
}

function strip(svg, items, x0, y0, { kind = 'plan', numbered = true, maxX = RIGHT, rowGap = 20 } = {}) {
  const h = 50;
  const size = 21;
  let x = x0;
  let y = y0;
  items.forEach((label, i) => {
    const w = (numbered ? 54 : 17) + measure(label, size, 'code') + 17;
    if (x + w > maxX) {
      x = x0;
      y += h + rowGap;
    } else if (i > 0 && x > x0 && numbered) {
      flow(svg, [[x - 34, y + h / 2], [x - 6, y + h / 2]], { cls: 'aline3', len: 15, half: 8 });
    }
    svg.add(`<rect class="${kind === 'plan' ? 'aplan' : 'achip'}" x="${n(x)}" y="${y}" width="${n(w)}" height="${h}" rx="9"/>`);
    let tx = x + 17;
    if (numbered) {
      svg.add(`<circle class="ablue" cx="${n(x + 29)}" cy="${y + h / 2}" r="16"/>`);
      svg.text(String(i + 1), x + 29, y + h / 2 + 7, { size: 20, weight: 'strong', cls: 'sf', anchor: 'middle' });
      tx = x + 54;
    }
    svg.text(label, tx, y + h / 2 + size * 0.35, { size, weight: 'code', cls: kind === 'plan' ? 'pillInk' : 'ink' });
    x += w + 40;
  });
  return y + h;
}

export const STATE = {
  asOf: '1 December 2026',
  grey: 'Sketched earlier, not built',
  runner: ['c2m make', 'c2m run'],
  store: ['Lance + DuckDB', '+ search index'],
  compute: ['Mac + Runpod,', 'open models'],
  inputs: ['PDF / EPUB', 'Office / HTML', 'Text / Image'],
  ir: ['place in file', 'on every row'],
  row1: [['opt-in quality score', 915, 'built'], ['repeat top works', 1205, 'drop']],
  outputsLabel: 'Datasets + sidecars',
  outputs: [
    { text: 'Corpus + lessons', kind: 'built' },
    { text: 'SFT set', kind: 'built' },
    { text: 'Preference / RL', kind: 'built' },
    { text: 'Test sets', kind: 'built' },
    { text: 'Delta pairs · KTO', kind: 'drop' },
    { text: 'Steering Builder', kind: 'drop' },
  ],
  row2: [['reasoning recipes', 158, 'built'], ['student checks', 441, 'drop'], ['DPO arms', 1065, 'drop']],
  registry: ['Exports', 'signed bundles'],
  next: ['Count qualifying pages', 'Page-to-Markdown rows', 'Later: QA on page images'],
  desc:
    'The architecture on 1 December 2026. Solid boxes are built, dashed boxes are planned, and grey struck-through items were sketched earlier and not built. ' +
    'Control plane: the runner is c2m make and c2m run, not Prefect or Dagster; the store is Lance and DuckDB with a search index, not Postgres; ' +
    'compute is a Mac, with a Runpod GPU machine for the writing and judging models, running open models, not Ray or Spark. ' +
    'Data plane: PDF and EPUB, Office and HTML, and text and image files, but not audio or video, go through extract and parse with vision-model readers into a canonical representation that keeps each row\'s place in its file, ' +
    'then normalize, with an opt-in quality score, and layered deduplication; repeating top works was not built. ' +
    'Synthesize writes in each language, with reasoning recipes; validate runs checks and a judge; student checks were not built. ' +
    'Out come datasets and sidecars: a corpus with lessons, an SFT set, preference and RL sets, and test sets; delta pairs for KTO and a steering builder were not built. ' +
    'Eval runs the proxy loop, without DPO arms, and every export is a signed bundle. ' +
    'Next: count the pages that qualify, then page-to-Markdown rows, and later questions asked on page images.',
};

export function architecture(theme, state = STATE) {
  const t = theme;
  const p = t === THEMES.dark ? PALETTE.dark : PALETTE.light;
  const H = 1372;
  const k = OUT_W / W;
  const svg = new Svg(OUT_W, Math.round(H * k), {
    title: `Chaos-to-Model architecture on ${state.asOf}: built, planned, and sketched but not built`,
    desc: state.desc || '',
    css: styles(t, p) + `.aline3{fill:none;stroke:${t.c2m};stroke-width:3}`,
  });
  svg.add(`<g transform="scale(${n(k * 10000) / 10000})">`);
  svg.add(`<rect class="bd" x="1" y="1" width="${W - 2}" height="${H - 2}" rx="24" style="stroke-width:1.6"/>`);

  svg.add(`<rect class="abox" x="${LEFT}" y="46" width="46" height="28"/>`);
  svg.text('Built', 101, 67, { size: 21, weight: 'code' });
  svg.add(`<rect class="aplan" x="221" y="46" width="46" height="28" rx="6"/>`);
  svg.text('Planned', 281, 67, { size: 21, weight: 'code', cls: 'pillInk' });
  struck(svg, 'Grey', 431, 67, 21);
  svg.text(state.grey, 495, 67, { size: 21, weight: 'code', cls: 'ink2' });
  svg.text(state.asOf, RIGHT, 67, { size: 21, weight: 'code', cls: 'ink2', anchor: 'end' });

  gear(svg, 254, 178, 27, p.gears[0], p.hub);
  gear(svg, 303, 164, 26, p.gears[1], p.hub);
  gear(svg, 283, 217, 24, p.gears[2], p.hub);
  stack(svg, 350, 165, 'Runner', state.runner, 'Prefect, Dagster');
  cylinder(svg, 720, 147, 240, 42, 13, p);
  stack(svg, 790, 165, 'Store', state.store, 'Postgres');
  machines(svg, 1000, 156, p);
  stack(svg, 1185, 158, 'Compute', state.compute, 'Ray/Spark');

  svg.text('Control Plane', LEFT, 309, { size: 24, weight: 'code' });
  svg.add(`<path class="aplane" d="M30 334H${RIGHT}"/>`);
  svg.text('Data Plane', LEFT, 363, { size: 24, weight: 'code' });

  const inY = [422, 496, 570];
  state.inputs.forEach((label, i) => {
    box(svg, LEFT, inY[i], 199, 56, [{ text: label }], { size: 22 });
    flow(svg, [[244, inY[i] + 28], [292, inY[i] + 28]]);
  });
  chip(svg, 'Audio/Video', LEFT + 99.5, 644, { kind: 'drop', size: 22, h: 56, pad: 28 });

  box(svg, 295, 420, 180, 280, [{ text: 'Extract' }, { text: '&' }, { text: 'Parse' }, { text: '+ VLM readers', sub: true }]);
  flow(svg, [[479, 560], [528, 560]]);
  svg.add(`<rect class="agreen" x="531" y="420" width="209" height="280"/>`);
  lines(svg, [{ text: 'Canonical' }, { text: 'IR' }, ...state.ir.map((text) => ({ text, sub: true }))], 635.5, 560, { size: 29 });
  flow(svg, [[744, 560], [797, 560]]);
  box(svg, 800, 504, 230, 111, [{ text: 'Normalize' }]);
  flow(svg, [[1034, 560], [1087, 560]]);
  box(svg, 1090, 504, 230, 111, [{ text: 'Layered' }, { text: 'Dedup' }]);

  flow(svg, [[283, 247], [283, 398], [385, 398], [385, 417]], { cls: 'actl', len: 15, half: 8 });
  flow(svg, [[385, 398], [635, 398], [635, 417]], { cls: 'actl', len: 15, half: 8 });
  flow(svg, [[720, 256], [720, 388], [915, 388], [915, 501]], { cls: 'actl', len: 15, half: 8 });
  flow(svg, [[915, 388], [1205, 388], [1205, 501]], { cls: 'actl', len: 15, half: 8 });

  for (const [text, cx, kind] of state.row1 || []) hang(svg, text, cx, 615, kind);


  const oy = 858;
  const outs = state.outputs || [];
  const outX = 645;
  const outW = 260;
  const pitch = 72;
  const mid = (i) => oy + i * pitch + 28;
  const built = outs.filter((o) => o.kind === 'built').length;
  const flowY = mid(built - 1);
  flow(svg, [[1323, 560], [1361, 560], [1361, 761], [155, 761], [155, flowY - 58]]);

  svg.add(`<rect class="agreen" x="630" y="${oy - 47}" width="290" height="34"/>`);
  svg.text(state.outputsLabel, 775, oy - 23, { size: 22, weight: 'code', anchor: 'middle' });

  box(svg, LEFT, flowY - 55, 229, 110, [{ text: 'Synthesize' }, { text: 'in each language', sub: true }]);
  flow(svg, [[274, flowY], [328, flowY]]);
  box(svg, 331, flowY - 55, 220, 110, [{ text: 'Validate' }, { text: 'checks + judge', sub: true }]);

  outs.forEach((o, i) => {
    const y = oy + i * pitch;
    if (o.kind === 'built') box(svg, outX, y, outW, 56, [{ text: o.text }], { size: 22 });
    else if (o.kind === 'plan') {
      svg.add(`<rect class="aplan" x="${outX}" y="${y}" width="${outW}" height="56" rx="7"/>`);
      svg.text(o.text, outX + outW / 2, y + 36, { size: 22, weight: 'code', cls: 'pillInk', anchor: 'middle' });
    } else chip(svg, o.text, outX + outW / 2, y, { kind: 'drop', size: 22, h: 56, pad: (outW - measure(o.text, 22, 'code')) / 2 });
  });
  svg.add(`<path class="aflow" d="M554 ${flowY}H609M609 ${mid(0) - 3.5}V${flowY + 3.5}"/>`);
  svg.add(`<path class="aflow" d="M908 ${flowY}H937M937 ${mid(0) - 3.5}V${flowY + 3.5}"/>`);
  outs.forEach((o, i) => {
    if (o.kind === 'built') {
      flow(svg, [[609, mid(i)], [642, mid(i)]]);
      if (i < built - 1) svg.add(`<path class="aflow" d="M908 ${mid(i)}H937"/>`);
    } else if (o.kind === 'plan') {
      flow(svg, [[609, flowY], [609, mid(i)], [642, mid(i)]], { cls: 'aflowd', len: 18, half: 10 });
      svg.add(`<path class="aflowd" d="M908 ${mid(i)}H937V${flowY}"/>`);
    }
  });
  flow(svg, [[937, flowY], [977, flowY]]);
  box(svg, 980, flowY - 55, 170, 110, [{ text: 'Eval' }, { text: 'proxy loop', sub: true }]);
  flow(svg, [[1154, flowY], [1202, flowY]]);
  svg.add(`<rect class="abox" x="1205" y="${flowY - 72}" width="165" height="130"/>`);
  sheets(svg, 1287, flowY - 13, p, t);
  svg.text(state.registry[0], 1287.5, flowY + 86, { size: 26, weight: 'code', anchor: 'middle' });
  svg.text(state.registry[1], 1287.5, flowY + 114, { size: 21, weight: 'code', cls: 'ink2', anchor: 'middle' });

  for (const [text, cx, kind] of state.row2 || []) hang(svg, text, cx, flowY + 55, kind);

  const last = oy + outs.length * pitch - 16;
  const ruleY = Math.max(last, flowY + 55 + 36 + 44) + 44;
  svg.add(`<path class="arule" d="M30 ${ruleY}H${RIGHT}"/>`);
  svg.text('Next', LEFT, ruleY + 62, { size: 24, weight: 'strong' });
  const bottom = strip(svg, state.next, 140, ruleY + 30, { numbered: state.nextNumbered !== false });
  svg.add('</g>');
  const total = bottom + 40;
  svg.height = Math.round(total * k);
  svg.body[1] = `<rect class="bd" x="1" y="1" width="${W - 2}" height="${n(total - 2)}" rx="24" style="stroke-width:1.6"/>`;
  return svg;
}
