const M1 = globalThis.SYSTEMTEILE['engine/fern.js'];
const M2 = globalThis.SYSTEMTEILE['system/toene.js'];
const M3 = globalThis.SYSTEMTEILE['system/gfx.js'];
const M0 = (() => {
const {fern, FERNTEXT} = M1;
const {spiele} = M2;
const {raster, blaulicht} = M3;
const D = (de, en) => ({ de, en }), kl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, weich = x => (x = kl(x)) * x * (3 - 2 * x), aus3 = x => 1 - (1 - kl(x)) ** 3, TAU = Math.PI * 2;
const WORT = {
  grund: D('Grundsystem 4.45', 'Base system 4.45'), speicher: D('Speicher', 'Memory'), kb: D('KB geprüft', 'KB tested'), gut: D('in Ordnung', 'all good'), geraet: D('Euer Gerät, eben gemessen', 'Your device, measured just now'), kerne: D('Rechenkerne', 'Processor cores'), rate: D('Bilder je Sekunde', 'Frames per second'), erstes: D('Erstes Bild nach', 'First picture after'),
  a: D('Laufwerk A', 'Drive A'), platten: D('Wechselplatten', 'Swappable disks'), klang: D('Klangkarte', 'Sound card'), drucker: D('Drucker', 'Printer'), sucht: D('sucht', 'seeking'), bereit: D('bereit', 'ready'), fuenf: D('5 gefunden', '5 found'), stereo: D('Stereo, bereit', 'Stereo, ready'), still: D('stummgeschaltet', 'muted'), papier: D('Papier liegt ein', 'paper loaded'),
  laedt: D('Zimmer wird geladen', 'Loading the room'), fertig: D('Zimmer ist geladen', 'The room is ready'), klick: D('Klick auf den Monitor', 'Click the monitor'), tipp: D('Tipp auf den Monitor', 'Tap the monitor'),
};
const GRUSS = [[5, D('Noch wach oder schon wieder?', 'Still up, or up already?')], [11, D('Guten Morgen. Hier ist schon fast Feierabend.', 'Good morning. It is almost closing time here.')], [17, D('Guten Tag. Hier ist gleich Feierabend.', 'Hello. Almost closing time here.')], [23, D('Guten Abend. Die Spätschicht beginnt.', 'Good evening. The late shift begins.')], [24, D('Noch wach oder schon wieder?', 'Still up, or up already?')]];
const MESS = { kerne: 0, rate: 0, erstes: 0, z: [], vor: 0 };
function miss() {
  const n = performance.now(), d = n - MESS.vor; MESS.vor = n; if (d > 2 && d < 200) { MESS.z.push(d); if (MESS.z.length > 90) MESS.z.shift(); } MESS.kerne ||= navigator.hardwareConcurrency || 1; MESS.erstes ||= performance.getEntriesByName?.('first-contentful-paint')[0]?.startTime || 0;
  if (MESS.z.length > 12) { const s = [...MESS.z].sort((a, b) => a - b); MESS.rate = 1000 / s[s.length >> 1]; }
}
const POSTEN = [['diskette', 'a', 'bereit'], ['platte', 'platten', 'fuenf'], [null, 'klang', 'stereo'], ['drucker', 'drucker', 'papier']], ZX = 476, ZY = 286, ZR = 70, PY = i => 214 + i * 38;
function pruefstand(sys, g, z, u, p, status) {
  const { F, T } = sys, H = sys.handy, x0 = 24, dreh = sys.ruhig ? 0 : z; g.bild(plBild ||= platte(sys), 0, 0); g.text(616, 32, T(WORT.grund), F.sandHell, { a: 1 });
  const kb = Math.min(16384, Math.floor(kl(u / .42) * 256) * 64), fertig = kb >= 16384; g.ziffern(x0 + 18, 90, ('' + kb).padStart(5, ' '), { h: 72 }); g.text(x0 + 276, H ? 100 : 122, 'KB', fertig ? F.eisHell : F.eis, { a: 1, k: H ? 1 : 2 });
  g.lampe(x0 + 8, 196, u > .02, fertig ? F.eisHell : F.eis); g.text(x0 + (H ? 28 : 22), H ? 181 : 187, T(fertig ? WORT.gut : WORT.kb), F.sandHell);
  const gx = 336; g.text(gx + 13, H ? 80 : 82, H ? T(WORT.geraet).split(',')[0] : T(WORT.geraet), F.eis); const an = kl((u - .1) / .35), n = Math.min(24, MESS.kerne), s = n > 12 ? 14 : 20; if (!H) g.text(gx + 13, 103, T(WORT.kerne), F.sandHell); g.text(603, H ? 108 : 103, MESS.kerne && an >= 1 ? '' + MESS.kerne + (H ? ' ' + T(WORT.kerne) : '') : '', F.papier, { a: 1 }); for (let i = 0; i < n; i++) g.lampe(gx + 20 + i % 12 * s, (H ? 148 : 128) + (i / 12 | 0) * 13, i / n < an, F.eis);
  if (!H) { g.text(gx + 13, 152, T(WORT.erstes), F.sandHell); if (u > .3) g.text(603, 152, MESS.erstes ? (MESS.erstes / 1000).toFixed(1).replace('.', sys.sprache === 'de' ? ',' : '.') + ' s' : '', F.papier, { a: 1 }); }
  const ziel = kl((MESS.rate || 0) / 150), v = u < .3 ? 0 : ziel * (1 - Math.exp(-(u - .3) * 14) * Math.cos((u - .3) * 38)) + (sys.ruhig ? 0 : Math.sin(z * 17) * .004), w = winkel(v), c = Math.cos(w), q = Math.sin(w);
  g.linie(ZX + 3 + c * 10, ZY + 4 + q * 10, ZX + 3 + c * (ZR - 6), ZY + 4 + q * (ZR - 6), F.sand, 2); g.linie(ZX, ZY, ZX + c * (ZR - 4), ZY + q * (ZR - 4), F.blauTief, 3); g.linie(ZX, ZY, ZX + c * (ZR - 5), ZY + q * (ZR - 5), F.blauTief, 2); g.scheibe(ZX, ZY, 9, F.tinte); g.scheibe(ZX, ZY, 7, F.metall); g.scheibe(ZX - 1, ZY - 2, 4, F.metallHell); g.scheibe(ZX - 2, ZY - 3, 1.5, F.eisHell);
  g.text(gx + 14, H ? 290 : 300, H ? T(WORT.rate).split(' ')[0] : T(WORT.rate), F.tinte, { fest: true }); if (MESS.rate && u > .5) g.text(gx + 266, H ? 290 : 300, '' + Math.round(MESS.rate), F.blauTief, { a: 1, fest: true });
  POSTEN.forEach(([bild, name, da], i) => {
    const y = PY(i), v = kl((u - .36 - i * .14) / .13); if (v <= 0) { g.lampe(x0 + 278, y + 17, false); return; } const da1 = v >= 1, zuckt = !da1 && Math.sin(z * 31) > 0;
    if (bild) g.bild(zeichenbild(sys, bild), x0 + 7, y + 1); else for (let k = 0; k < 30; k++) { const a = Math.sin(k * .55 + dreh * 14) * Math.sin(k / 30 * Math.PI) * (da1 ? 5 : 11); g.rect(x0 + 8 + k, y + 17 + Math.min(0, a), 1, Math.max(1, Math.abs(a)), F.eis); }
    g.text(x0 + 46, y + (H ? 3 : 8), T(WORT[name]), F.creme); if (!H) g.text(x0 + 262, y + 8, da1 ? T(name === 'klang' && !sys.tonAn ? WORT.still : WORT[da]) : T(WORT.sucht), da1 ? F.eisHell : F.blauHell, { a: 1 }); g.lampe(x0 + 278, y + 17, da1 || zuckt, da1 ? F.eisHell : F.blauHell);
  });
  fern().stand(g.ctx, p); if (status) g.text(ZX, H ? 334 : 340, T(status), F.eisHell, { a: .5, fest: true });
}
let geprueft = 0; const winkel = q => -Math.PI / 2 + (q - .5) * 2.12;
let plBild = null; const platte = sys => sys.bild(640, 480, g => {
  const { F } = sys, q = g.ctx, { grund, setze, fenster: rahmen, kasten, verlauf } = fern(), fenster = (...a) => rahmen(q, ...a);
  q.drawImage(grund, 0, 0); q.fillStyle = 'rgba(3,9,30,.58)'; q.fillRect(0, 0, 640, 480); setze(q, 'SPÄTSCHICHT', 24, 30, 24); const nacht = [0, '#020716', .6, '#071738', 1, '#0c2552'];
  fenster(24, 74, 292, 104, 8, ...nacht); fenster(336, 74, 280, 104, 8, ...nacht); g.muster(30, 80, 280, 92, 'viertel', '#0a1d49'); POSTEN.forEach((_, i) => fenster(24, PY(i), 292, 34, 6, 0, '#040d26', 1, '#0b2150'));
  fenster(336, 184, 280, 140, 9, 0, '#c3dcf8', .35, '#f1f8ff', 1, '#a5c8f0');
  for (let i = 0; i <= 30; i++) { const w = winkel(i / 30), c = Math.cos(w), s = Math.sin(w), k = i % 6 ? i % 2 ? 5 : 8 : 14; g.linie(ZX + c * ZR, ZY + s * ZR, ZX + c * (ZR - k), ZY + s * (ZR - k), i > 11 ? F.blauTief : F.tinte, i % 6 ? 1 : 3); if (i % 6 === 0) g.text(ZX + c * (ZR + 16), ZY - 8 + s * (ZR + 11), '' + i * 5, F.tinte, { a: .5, fest: true }); }
  for (let i = 0; i < 40; i++) { const a = winkel(.4 + i / 40 * .6), e = winkel(.4 + (i + 1) / 40 * .6); g.linie(ZX + Math.cos(a) * (ZR + 2), ZY + Math.sin(a) * (ZR + 2), ZX + Math.cos(e) * (ZR + 2), ZY + Math.sin(e) * (ZR + 2), F.blau, 2); }
  q.fillStyle = verlauf(q, 189, 240, 0, 'rgba(255,255,255,.5)', 1, 'rgba(255,255,255,0)'); kasten(q, 342, 190, 268, 40, 5); q.fill();
}, false).canvas;
const ZB = new Map(), zeichenbild = (sys, n) => { let b = ZB.get(n); if (!b) ZB.set(n, b = sys.bild(32, 32, sys.zeichen[n]).canvas); return b; };
const PH = 8, RAD = [[118, 330, 104, 26, 1], [262, 392, 46, 11, -1], [530, 336, 92, 23, 1], [398, 398, 50, 12, -1]];
function relief(sys) {
  const B = 640, H = 480, N = B * H, nx = new Int16Array(N), ny = new Int16Array(N), st = new Uint8Array(N), hell = new Uint8Array(512 * 512), { F, zahl, misch } = sys, plan = [], felder = [];
  const hoehe = (x0, y0, b, h, fn) => {                        // malt Hoehen als Grau, macht sie weich, leitet daraus die Neigung ab
    const g = sys.bild(b, h, q => { q.rect(0, 0, b, h, '#303030'); q.versetzt(-x0, -y0, fn); }, false), d = g.ctx.getImageData(0, 0, b, h).data, n = b * h; let a = new Float32Array(n), c = new Float32Array(n); const roh = new Uint8Array(n); for (let i = 0; i < n; i++) roh[i] = a[i] = d[i * 4];
    for (let r = 0; r < 2; r++) { for (let y = 0; y < h; y++) for (let x = 0, i = y * b; x < b; x++, i++) c[i] = (a[x ? i - 1 : i] + 2 * a[i] + a[x < b - 1 ? i + 1 : i]) / 4; for (let i = 0; i < n; i++) a[i] = (c[i < b ? i : i - b] + 2 * c[i] + c[i >= n - b ? i : i + b]) / 4; } return { a, roh };
  };
  const lege = (o, x0, y0, b, h, X, Y, S) => { for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) { const i = y * b + x, a = o.a; X[i] = (a[x ? i - 1 : i] - a[x < b - 1 ? i + 1 : i]) * 1.5 + Math.sin((y0 + y) * 12.9898) * 5; Y[i] = (a[y ? i - b : i] - a[y < h - 1 ? i + b : i]) * 1.5 + Math.sin((y0 + y) * 78.233) * 13; S[i] = o.roh[i] > 200 ? 1 : o.roh[i] > 100 ? 2 : 0; } };
  const zahnrad = (q, [cx, cy, r, n], phase, dir) => { const p = [], w0 = phase * TAU / n * dir; for (let i = 0; i < n * 4; i++) { const w = ((i >> 2) + [.14, .32, .68, .86][i & 3]) / n * TAU + w0, R = (i & 3) === 1 || (i & 3) === 2 ? r + 9 : r - 3; p.push(cx + Math.cos(w) * R, cy + Math.sin(w) * R); } q.vieleck(p, '#7c7c7c'); q.scheibe(cx, cy, r - 14, '#545454'); q.scheibe(cx, cy, r * .52, '#8c8c8c'); q.scheibe(cx, cy, r * .3, '#606060'); q.scheibe(cx, cy, r * .16, '#a8a8a8'); q.scheibe(cx, cy, r * .07, '#181818'); };
  const grund = q => { q.rahmen(14, 14, 612, 452, '#6a6a6a', 4); for (const [x, y] of [[34, 34], [606, 34], [34, 446], [606, 446]]) { q.scheibe(x, y, 10, '#585858'); q.scheibe(x, y, 8, '#9a9a9a'); q.linie(x - 6, y - 3, x + 6, y + 3, '#101010', 3); } }, schrift = q => { fern().setze(q.ctx, 'SPÄTSCHICHT', 320, 112, 66, { a: .5, breit: 556, art: '#ffffff' }); };
  plan.push(() => lege(hoehe(0, 0, B, H, q => { grund(q); schrift(q); }), 0, 0, B, H, nx, ny, st));
  RAD.forEach((r, k) => { const R = r[2] + 14, x0 = Math.max(16, r[0] - R), y0 = Math.max(200, r[1] - R), b = Math.min(624, r[0] + R) - x0, h = Math.min(464, r[1] + R) - y0; felder[k] = { x0, y0, b, h, p: [] }; for (let i = 0; i < PH; i++) plan.push(() => { const X = new Int16Array(b * h), Y = new Int16Array(b * h), S = new Uint8Array(b * h); lege(hoehe(x0, y0, b, h, q => { grund(q); RAD.forEach((e, j) => { if (j !== k && Math.hypot(e[0] - r[0], e[1] - r[1]) < e[2] + r[2] + 30) zahnrad(q, e, i / PH + (e[4] < 0 ? .5 : 0), e[4]); }); zahnrad(q, r, i / PH + (r[4] < 0 ? .5 : 0), r[4]); }), x0, y0, b, h, X, Y, S); felder[k].p[i] = { X, Y, S }; }); });
  for (let y = 0; y < 512; y++) for (let x = 0; x < 512; x++) { const r = Math.hypot(x - 256, y - 256) / 256; hell[y << 9 | x] = r >= 1 ? 0 : Math.min(255, 255 * ((1 - r) ** 1.9 * .78 + .3 * Math.exp(-r * r * 60))); }
  const rampe = (l) => Uint32Array.from({ length: 800 }, (_, i) => { const q = i / 255, t = (q < .55 ? q : .55 + .45 * (1 - Math.exp((.55 - q) / .45))) * (l.length - 1), k = Math.min(l.length - 2, t | 0); return zahl(misch(l[k], l[k + 1], t - k)); }), R = [rampe(['#01040f', '#081c46', '#1b4688', '#6a9fe0', '#e6f3ff']), rampe(['#03081c', '#153f8a', '#5f98e0', '#d3e8ff', '#ffffff']), rampe(['#01050f', '#0a2454', '#2b60ad', '#8fbdf2', '#f2f9ff'])], bild = sys.puffer(B, H);
  return {
    get bereit() { return !plan.length; }, rechne(ms) { const a = performance.now(); while (plan.length && performance.now() - a < ms) plan.shift()(); return !plan.length; },
    male(lx, ly, k, phase, l2x, l2y, k2, grund = 0) {                     // zwei Lichter: Lampe und Widerschein. k 0 bis 1 Helligkeit
      const d = bild.d, K = k * 256 | 0, K2 = k2 * 256 | 0; lx |= 0; ly |= 0; l2x |= 0; l2y |= 0;
      const zeile = (X, Y, S, i, n, x, y, o) => { for (const e = i + n; i < e; i++, x++, o++) { const a = x - lx + X[i] >> 1, b = y - ly + Y[i] >> 1, c = x - l2x + X[i] >> 1, f = y - l2y + Y[i] >> 1; let v = grund; if (a > -256 && a < 256 && b > -256 && b < 256) v += hell[b + 256 << 9 | a + 256] * K >> 8; if (c > -256 && c < 256 && f > -256 && f < 256) v += hell[f + 256 << 9 | c + 256] * K2 >> 8; d[o] = R[S[i]][v > 799 ? 799 : v]; } };
      for (let y = 0; y < H; y++) zeile(nx, ny, st, y * B, B, 0, y, y * B); const ph = (Math.floor(phase * PH) % PH + PH) % PH; for (const f of felder) { const p = f.p[ph] || f.p[0]; if (p) for (let y = 0; y < f.h; y++) zeile(p.X, p.Y, p.S, y * f.b, f.b, f.x0, f.y0 + y, (f.y0 + y) * B + f.x0); } return bild;
    },
  };
}
let schild = null;
const HOEHE = {}, STAHL = [104, 130, 172], HELL = [138, 182, 236], GRUEN = [104, 176, 132];
const hoehe = (R, n) => HOEHE[R + '_' + n] ||= (() => {
  const k = R / n / 2.6, rt = R + 3 * k, rf = R - 3.6 * k, L = Math.ceil(rt + 3) * 6, h = new Float32Array(L * L).fill(-1); for (let y = 0; y < L; y++) for (let x = 0; x < L; x++) {
    const X = (x - L / 2) / 3, Y = (y - L / 2) / 3, r = Math.hypot(X, Y); if (r > rt) continue; const a = Math.atan2(Y, X) / TAU, t = Math.abs(((a * n + .5) % 1 + 1) % 1 - .5) * 2, zahn = Math.min((.5 + (R - r) * .045 / k - t) * Math.PI * r / n, rt - r), d = r < rf ? Math.max(rf - r, zahn) : zahn, o = (((a * 5) % 1 + 1) % 1 - .5) * TAU / 5, loch = Math.hypot(r * Math.cos(o) - rf * .56, r * Math.sin(o)) - rf * .19; if (d <= 0 || loch <= 0) continue;
    const kante = Math.min(2.6, d, loch), mulde = 1.8 * (1 - weich((Math.abs(r - rf * .56) - rf * .25) / 2.2)), nabe = r < rf * .22 ? Math.min(1.6, rf * .22 - r) : 0; h[y * L + x] = r < rf * .07 ? .4 : kante - mulde * (loch > 2 ? 1 : .6) + nabe + 2;
  } return { h, L }; })();
function rad(P, cx, cy, R, n, w, c, heiss, k = 1) {                               // c null: nur der Schatten
  const { h, L } = hoehe(R, n), r = Math.ceil((R + 5) * k), co = Math.cos(w) * 3 / k, si = Math.sin(w) * 3 / k, M = L >> 1, d = P.d, x0 = Math.max(0, cx - r | 0), x1 = Math.min(P.b, cx + r | 0), y1 = Math.min(P.h, cy + r | 0), an = (u, v) => { const x = u + M | 0, y = v + M | 0; return x < 0 || y < 0 || x >= L || y >= L ? -1 : h[y * L + x]; };
  for (let y = Math.max(0, cy - r | 0); y < y1; y++) for (let x = x0; x < x1; x++) {
    const X = x - cx, Y = y - cy, u = X * co + Y * si, v = Y * co - X * si, q = an(u, v); if (q < 0) continue; const i = y * P.b + x; if (!c) { const f = d[i]; d[i] = 0xff000000 | (f & 0xfcfcfc) >> 2; continue; }
    const hx = Math.max(-.5, an(u + co, v - si)), hy = Math.max(-.5, an(u + si, v + co)), e = X * X + Y * Y + 1; let l = .74 + kl(hx - q, -1.4, 1.4) * .3 + kl(hy - q, -1.4, 1.4) * .36 + .15 * ((X * X - Y * Y) * .5 - X * Y * 1.7) / e + ((x * 5 + y * 3 & 7) - 3.5) * .006, a = c[0] * l, b = c[1] * l, f = c[2] * l; if (l > 1.02) { const g = (l - 1.02) * 260; a += g; b += g; f += g; }
    if (heiss && heiss[2] > 0) { const g = Math.max(0, 1 - Math.hypot(x - heiss[0], y - heiss[1]) / 34) * heiss[2]; a += (255 - a) * g; b += (120 + 110 * g - b) * g * .9; f += (30 - f) * g * .8; } d[i] = 0xff000000 | Math.min(255, f) << 16 | Math.min(255, b) << 8 | Math.min(255, a);
  }
}
const blech = (sys, b, h) => { const q = sys.bild(b, h, g => { g.verlauf(0, 0, b, h, ['#0a1a3a', '#0e2450', '#091835'], { stufen: 12 }); for (let y = 9; y < h; y += 14) for (let x = 9; x < b; x += 14) { g.rect(x, y, 2, 2, '#050d20'); g.rect(x, y + 2, 2, 1, '#1b3a72'); } g.rahmen(0, 0, b, h, '#050d20', 2); }); return new Uint32Array((q.canvas || q).getContext('2d').getImageData(0, 0, b, h).data.buffer.slice(0)); };
function merke(sys, w) { const S = sys.speicher, W = w.W; S.kommt ||= Date.now(); S.aus = false; if (S.zwischenfall !== undefined) return; S.zwischenfall = 0; let n = 0; const probe = () => { if (S.zwischenfall || S.aus || ++n > 30) return; if (!W.stapel.length && !W.menueOffen) sys.oeffne('zwischenfall'); else sys.nach(20, probe); }; sys.nach(120, probe); }
const FALL = {
  titel: D('Zwischenfall', 'Incident'), haengt: D('Dieser Ablauf antwortet nicht. Er wartet seit Dienstag auf eine Freigabe.', 'This process is not responding. It has been waiting for an approval since Tuesday.'), warten: D('Warten', 'Wait'), ende: D('Beenden', 'End it'), fragen: D('Thomas fragen', 'Ask Thomas'), gut: D('Weiter', 'Carry on'),
  wartet: D('Gut, wir warten mit. Der Ablauf wartet auf die Freigabe, die Freigabe wartet auf den Ablauf.', 'Fine, we wait too. The process waits for the approval, the approval waits for the process.'), z: [D('Problem gefunden.', 'Problem found.'), D('Ursache gefunden: Beide warten aufeinander.', 'Cause found: each one waits for the other.'), D('Behoben.', 'Fixed.')], stempel: D('BEHOBEN', 'FIXED'), station: [D('Antrag', 'Request'), D('Ablauf', 'Process'), D('Freigabe', 'Approval'), D('Fertig', 'Done')], brief: D('Bei uns wartet ein Ablauf auf eine Freigabe: ', 'We have a process waiting for an approval: '),
};
const standard = [
  { id: 'laden', titel: 'SPÄTSCHICHT', starte(sys, w, args) { sys.spiele ||= (n, e, l) => spiele(sys, n, e, l);
    let da = -1, zuletzt = null, misch = null, seit = -1; const nah = () => 1 - (args.fern ? kl(args.fern()) : 1);
    return {
      schritt() { miss(); },
      zeichne(g, z) {
        const p = kl(args.anteil?.() ?? 1), n = nah(), fertig = p >= .999, los = !!args.los?.(); if (fertig && da < 0) da = z; if (n > 0) schild ||= relief(sys); if (n > .5) schild.rechne(3);
        if (n <= 0) seit = -1; else if (seit < 0) seit = z; geprueft = n > 0 ? kl(Math.min(p * 1.02, (z - seit) / 1.8)) : 0;
        if (n > 0) pruefstand(sys, g, z, geprueft, p, !fertig ? WORT.laedt : los || (z - da) % 3 < 1.4 ? WORT.fertig : sys.handy ? WORT.tipp : WORT.klick);
        if (n < 1) { const q = n > 0 ? (misch ||= sys.bild(640, 480, () => {}, false)).ctx : g.ctx; fern(q, p, sys.ruhig ? null : Math.max(0, z - Math.max(0, da)), sys.handy ? [FERNTEXT[sys.sprache][0], FERNTEXT[sys.sprache][3]] : FERNTEXT[sys.sprache].slice(0, 3), fertig && !los, los); if (n > 0) g.deckend(1 - weich(n), () => g.bild(misch.canvas, 0, 0)); }
      },
      get ruhe() { const p = args.anteil?.() ?? 1, k = (p * 300 | 0) + '/' + nah() + !!args.los?.() + (p >= .999 && !sys.ruhig ? sys.zeit * 5 | 0 : ''); if (k !== zuletzt || nah() > 0) { zuletzt = k; return false; } return true; },
    };
  } },
  { id: 'hochfahren', titel: 'SPÄTSCHICHT', dauer: 4, starte(sys, w, args) { sys.spiele ||= (n, e, l) => spiele(sys, n, e, l);
    const F = sys.F, T = sys.T, u0 = geprueft, A = u0 > .9 ? .1 : .3, P1 = sys.ruhig ? 1.2 : u0 > .9 ? .6 : 1.24, ENDE = P1 + (sys.ruhig ? 2 : 2.62), H = sys.handy, film = sys.ruhig ? null : sys.film('zeichen'), male = raster(sys, H ? 2 : 1); geprueft = 0; let zu = false, mitFilm = null, ton = [[A, 'laufwerk'], [P1, 'relais'], [P1 + .08, 'anfang']];
    const weiter = () => { if (!zu) { zu = true; film?.halte(); merke(sys, w); w.schliesse(); } return true; }, gleich = () => { sys._direkt?.(); return weiter(); }, gruss = () => T((GRUSS.find(q => new Date().getHours() < q[0]) || GRUSS[4])[1]);
    const zettel = (g, y, n) => { if (n <= 0) return; const s = gruss(), b = g.breite(s) + 40; g.deckend(kl(n / 6), () => { g.rect(320 - b / 2, y, b, H ? 40 : 30, F.tinte); g.rect(320 - b / 2 + 1, y + 1, b - 2, H ? 38 : 28, F.cremeHell); }); g.text(320 - b / 2 + 20, y + (H ? 4 : 6), [...s].slice(0, n | 0).join(''), F.tinte); };
    return {
      schritt() { miss(); }, maus(ev) { return ev.art === 'ab' || ev.art === 'doppel' ? gleich() : false; }, taste(ev) { return ['Tab', 'F6'].includes(ev.key) ? false : gleich(); },
      zeichne(g, z) {
        while (ton.length && z >= ton[0][0]) { const [, n] = ton.shift(); if (n === 'anfang') sys.spiele(n, 'treffer', .7); else sys.ton(n); } if (z >= ENDE) { sys.nach(0, weiter); } const v = film?.v, da = v && v.readyState >= 2 && !film.fehlt;
        if (z < P1) { if (!da) (schild ||= relief(sys)).rechne(7); else if (!v.paused) film.halte(); const u = sys.ruhig ? 1 : u0 + (1 - u0) * kl((z - A) / (P1 - A - .1)); pruefstand(sys, g, z, u, 1, WORT.fertig);
 return; }
        if (mitFilm === null) { mitFilm = !!da; if (da) { v.currentTime = .5; v.playbackRate = 1.12; film.spiele(); } } const t = z - P1;
        if (mitFilm) { male(g, v.readyState >= 2 ? v : null); blaulicht(g); if (t < .16) g.deckend(1 - t / .16, () => g.rect(0, 0, 640, 480, '#000000')); zettel(g, H ? 398 : 404, (t - 1.35) * 60); return; }
        schild ||= relief(sys); while (!schild.bereit) schild.rechne(50); const an = sys.ruhig ? 1 : t < .07 ? 0 : t < .13 ? .5 : t < .3 ? .06 : weich((t - .3) / .25) * .92 + .08, l = aus3((t - .25) / 2.1);      // die Lampe zuckt einmal und steht dann
        const lx = sys.ruhig ? 300 : -60 + 500 * l, ly = sys.ruhig ? 60 : 30 + 200 * Math.sin(l * 2.7), dreh = sys.ruhig ? 0 : Math.max(0, t - .45) ** 1.6 * .9; g.puffer(schild.male(lx, ly, an, dreh, 560 - lx, 400 - 120 * l, an * .8, an * 14 | 0));
        zettel(g, 216, sys.ruhig ? 999 : (t - .55) * 70); if (!H) g.text(320, 62, T(WORT.grund), sys.misch('#040f2c', F.eisHell, kl((t - .5) * 2)), { a: .5, r: '#040f2c' });
      },
    };
  } },
  { id: 'feierabend', titel: D('Feierabend', 'Clocking out'), starte(sys, w, args) {
    let inst = null; import('./programme/herunter.js').then(m => { inst = (m.standard || m.default).starte(sys, w, args); w.neu(); }).catch(() => sys.aus()); const F = sys.F;
    return { zeichne(g, z, dt) { if (inst) inst.zeichne(g, z, dt); else g.rect(0, 0, 640, 480, F.schwarz); }, maus: ev => inst?.maus?.(ev) || false, taste: ev => inst?.taste?.(ev) || false, schritt: t => inst?.schritt?.(t), neueSprache: s => inst?.neueSprache?.(s), schliesse: () => inst?.schliesse?.() };
  } },
  { id: 'zwischenfall', titel: FALL.titel, vollbild: false, ohneReiter: false, modal: true, groesseFest: true, groesse: [448, 262], starte(sys, w) {
    const { F, T } = sys, H = sys.handy, S = sys.speicher; S.zwischenfall = 1; if (H) w.groesse(600, 340); let art = 'haengt', t0 = 0, zeit = 0, hin = 0, laeuft = false, gemalt = ''; const PB = Math.round(w.b - 24), PH = H ? 136 : 114, P = sys.puffer(PB, PH), grund = blech(sys, PB, PH);
    const m = H ? 1.3 : 1, N = [12, 17, 17, 12], R = N.map(n => n * 2.6 * m), X = [H ? 104 : 88]; for (let i = 1; i < 4; i++) X.push(X[i - 1] + R[i - 1] + R[i]); const CY = PH / 2 - (H ? 8 : 4), greift = (von, i, wv) => Math.PI - Math.PI / N[i] - wv * N[von] / N[i];
    const kn = [[FALL.warten, () => { art = 'wartet'; t0 = zeit; w.neu(); }], [FALL.ende, () => { if (sys.ruhig) heile(); else sys.absturz({ dann: heile }); }], [FALL.fragen, () => { S.fall = { von: 'zwischenfall', text: T(FALL.brief) }; w.schliesse(); sys.oeffne('nachricht', { fall: S.fall }); }]].map(([text, tut], i) => w.knopf({ lage: (b, h) => [12 + i * (b - 14) / 3, h - w.M.knopf - 12, (b - 14) / 3 - 10, w.M.knopf], text, tut, standard: i === 1 })), zu = w.knopf({ lage: (b, h) => [b / 2 - 80, h - w.M.knopf - 12, 160, w.M.knopf], text: FALL.gut, standard: true, weg: true, tut: () => w.schliesse() });
    function heile() { if (art === 'heilt') return; art = 'heilt'; t0 = -1; hin = 0; kn.forEach(k => k.setze({ weg: true })); w.neu(); } sys.ton('gong');
    return {
      zeichne(g, z) {
        if (t0 < 0) t0 = z; zeit = z; const u = z - t0, b = w.b, still = sys.ruhig; if (art === 'haengt' && z > 12 || art === 'wartet' && u > 4.5) heile(); const heilt = art === 'heilt' && t0 >= 0, s = heilt ? Math.min(3, still ? 3 : u / .95 | 0) : 0, v = heilt ? still ? 9 : u - 1.95 : -1; if (s > hin) { hin = s; sys.ton(s === 3 ? 'stempel' : 'rast'); if (s === 3) zu.setze({ weg: false }); }
        g.rect(0, 0, b, w.h, F.creme);
        const ruck = still || heilt && u > 1.9 || z % 1.3 > .8 ? 0 : Math.exp(-(z % 1.3) * 4), hitze = v > 0 ? 0 : (kl(z / 7) * 12 | 0) / 12 * .7 + ruck * .3, rueckt = weich((v - .3) / .4), dreh = v > .7 ? (q => 3.4 * q * q / (q + .6))(v - .7) : 0, w1 = ruck * .07 * Math.sin(z * 61) + dreh, w2 = greift(0, 1, w1), w3 = greift(1, 2, w2) + ruck * .08 * Math.sin(z * 53 + 1), x4 = X[3] - (X[3] - X[1] - R[1] - R[3]) * rueckt, w4 = rueckt >= 1 ? greift(1, 3, w2) : greift(2, 3, greift(1, 2, greift(0, 1, 0))) + rueckt * .6;
        if (v > .7 && !laeuft) { laeuft = true; sys.ton('raeder'); } const kx = X[1] + R[1], l = [[X[0], CY, 0, w1, STAHL], [X[1], CY, 1, w2, HELL], [x4, CY, 3, w4, rueckt >= 1 ? GRUEN : STAHL]], heiss = [kx, CY, hitze * (v > 0 ? 0 : 1)]; if (v < 0) l.push([X[2], CY, 2, w3, HELL]); else if (v < .75) l.push([X[2] + 50 * v, CY - 130 * v + 560 * v * v, 2, w3 + 5 * v, HELL, 1 + v * 1.1]);
        const bild = l.join() + heiss; if (bild !== gemalt) { gemalt = bild; P.d.set(grund);
        for (const [x, y, i, a, , k] of l) rad(P, x + 4 * (k || 1) ** 5, y + 6 * (k || 1) ** 5, R[i], N[i], a, null, null, k); for (const [x, y, i, a, c, k] of l) rad(P, x, y, R[i], N[i], a, c, heiss, k); } g.puffer(P, 12, 10);
        g.klemme(12, 10, PB, PH, () => {
          if (ruck > .05) for (let i = 0; i < 34; i++) { const q = (z % 1.3) * (1.1 + i % 5 * .3), a = i * 2.4, x = 12 + kx + Math.cos(a) * q * (60 + i % 7 * 22), y = 10 + CY + Math.sin(a) * q * 70 - 30 * q + 190 * q * q; if (q < .75) g.rect(x, y, q < .3 ? 3 : 2, 2, q < .2 ? '#ffffff' : q < .45 ? F.bernsteinHell : F.bernstein); }
          const blatt = (x, y) => { g.rect(x + 2, y + 2, 26, 32, '#040914'); g.rect(x, y, 26, 32, F.tinte); g.rect(x + 1, y + 1, 24, 30, F.papier); for (let k = 0; k < 4; k++) g.rect(x + 5, y + 6 + k * 6, k === 3 ? 9 : 16, 2, k ? F.sand : F.blau); };
          const stau = v > 0 ? Math.max(0, 9 - (v - .7) * 5) : Math.min(9, 1 + z * 1.2) | 0; for (let i = 0; i < stau; i++) blatt(18 + (i * 7 % 5) - 2, 10 + PH - 42 - i * 6); if (v > .7) { const x = 12 + x4 + R[3] + 4, by = 10 + CY + 24, q = still ? 0 : v * 120; g.rect(x, by, PB, 5, '#040914'); g.rect(x, by, PB, 1, F.metallHell); for (let i = 0; i < 24; i++) g.rect(x + (i * 14 + q) % 330, by + 2, 6, 2, F.metallHell); for (let i = 0; i < 6; i++) { g.scheibe(x + 10 + i * 44, by + 10, 5, '#040914'); g.scheibe(x + 10 + i * 44, by + 10, 3.6, F.messing); } } if (v > .9) for (let i = 0; i < 5; i++) { const q = still ? i * 56 : (v - .9) * 120 - i * 56; if (q < 0) continue; const f = q % 280, x = 12 + x4 + R[3] * .4 + f; blatt(x, 10 + CY - 9 - Math.abs(Math.sin(f * .09)) * 3); }
          if (!v || v < 0) for (const i of [1, 2]) g.lampe(12 + X[i], 20, (z * 2.6 | 0) % 2 === 0 || still, F.ziegelHell); else g.lampe(12 + x4, 20, v > .7, F.moosHell);
          FALL.station.forEach((n, i) => { if (i === 2 && v > .1) return; const t = T(n), B = g.breite(t) + 12, x = 12 + (i === 3 ? x4 : X[i]), y = 10 + PH - g.zh - 6; g.rect(x - B / 2 + 2, y + 2, B, g.zh + 2, '#040914'); g.rect(x - B / 2, y, B, g.zh + 2, F.tinte); g.rect(x - B / 2 + 1, y + 1, B - 2, g.zh, F.cremeHell); g.text(x, y + 1, t, F.tinte, { a: .5 }); });
        });
        if (heilt && u < 1.9 && !still) {                                          // die Lupe vergroessert wirklich, was unter ihr liegt
          const f = weich(u / 1.2), lx = 12 + X[0] + (kx - X[0]) * f, ly = 10 + CY + Math.sin(u * 5) * 9 * (1 - f), r = 27, c = g.ctx; c.save(); c.beginPath(); c.arc(lx, ly, r, 0, TAU); c.clip(); c.imageSmoothingEnabled = false; const qx = Math.round(lx - 12 - r / 2), qy = Math.round(ly - 10 - r / 2); c.drawImage(P.canvas, qx, qy, r, r, lx - r, ly - r, r * 2, r * 2); c.restore(); g.linie(lx + 19, ly + 19, lx + 38, ly + 40, F.tinte, 9); g.linie(lx + 20, ly + 20, lx + 37, ly + 39, F.holz, 5); g.ring(lx, ly, r + 2, F.tinte, r + 2, 5); g.ring(lx, ly, r + 1, F.messing, r + 1, 3);
        }
        const y = PH + 19; if (heilt) FALL.z.forEach((l, i) => { if (i < s) { g.zug([22, y + 8 + i * g.zh, 26, y + 12 + i * g.zh, 34, y + 3 + i * g.zh], F.moos, 3); g.text(44, y + i * g.zh, T(l), F.tinte); } }); else { g.absatz(22, y, b - 110, T(FALL[art]), F.tinte); g.spule(b - 50, y + 27, 22, still ? 0 : z * 3, .6); }
        if (s === 3) { const e = still ? 1 : kl((u - 2.85) / .1); g.stempel(b - (H ? 84 : 72), y + (H ? 78 : 60), T(FALL.stempel), { c: F.moos, winkel: -.16, H: 14 + (1 - e) * 10 }); }
      },
      get ruhe() { return hin >= 3 && zeit - t0 > 12 || sys.ruhig && art !== 'wartet'; },
    };
  } },
];
return {standard};
})();
export const {standard} = M0;
export default standard;
