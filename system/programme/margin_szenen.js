import * as M1 from './margin_3d.js';
import * as M2 from './margin_rechner.js';
const M0 = (() => {
const {raum, xVon, zVon, SP, ZE, UNTEN} = M1;
const {BASIS, IST} = M2;
const kl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mi = (a, b, t) => a + (b - a) * t, w3 = x => x * x * (3 - 2 * x), auf = (x, a, b) => w3(kl((x - a) / (b - a)));
const zu = (i, s) => { let v = Math.imul(i * 374761 + s * 668265, 0x27d4eb2d); v ^= v >>> 15; v = Math.imul(v, 0x2c1b3c6d); return ((v ^ v >>> 13) >>> 0) / 4294967296; };
const TX = d => 80.5 + (d - 2) * 33, WZ = 27, KERN = 16 * 2 + 13;                                              // Mitte des Tages d, KERN: der eine Wuerfel, der bleibt (Mittwoch, oben, vorn)
const M = 6.3, KANTE = 5.9, WUERFEL = Array.from({ length: 80 }, (_, i) => { const d = i / 16 | 0, r = i % 16, l = r / 4 | 0, q = r % 4, a = q; return { i, d, l, x: TX(d) + (a - 1.5) * M, y: UNTEN + l * M, z: WZ, t0: d * .16 + l * .085 + zu(i, 1) * .06, u: zu(i, 2), v: zu(i, 3), k: zu(i, 4) }; });
const KW = WUERFEL[KERN];
function malen(R, l, boden = true) { const A = R.auge, V = R.vorn; if (boden) for (const k of l) { const o = k.y - UNTEN; if (o < 34 && k.b > 1.5 && !k.ohne) R.schatten(k.x + 1.5 + o * .35, k.z + 1.5 + o * .4, k.b * 1.25 + o * .3, (k.d || k.b) * 1.25 + o * .3, (k.schein > .3 ? .3 : .85) * (1 - o / 34), k.w); } for (const k of l) k.t = (k.x - A[0]) * V[0] + (k.y + k.h / 2 - A[1]) * V[1] + (k.z - A[2]) * V[2]; l.sort((a, b) => b.t - a.t); for (const k of l) R.quader(k.x, k.y, k.z, k.b, k.h, k.d || k.b, k); }
function woche(f, z = -1, { weg, zeit = 0, hell = 1, ohneKern } = {}) {
  const l = []; for (const q of WUERFEL) {
    if (q.i === KERN && ohneKern) continue; const u = (f - q.t0) / .34; if (u < 0) continue; const a = kl(u), n = u > 1 && u < 1.7 ? Math.sin((u - 1) / .7 * Math.PI) * 2.2 * (.4 + q.u) : 0; let { x, y, z: Z } = q, w = (1 - a) * (q.u - .5) * 3, v = (1 - a) * (q.v - .5) * 3, s = KANTE; y += 118 * (1 - a * a) + n;
    let t = q.i === KERN ? -1 : z >= 0 ? z - Math.hypot(q.x - KW.x, q.y - KW.y, q.z - KW.z) * .0022 : -1; if (weg && weg[q.i] >= 0) t = zeit - weg[q.i]; if (t > 0) { const dx = q.x - KW.x + (q.u - .5) * 30, dy = 26 + q.v * 34, dz = (q.z - KW.z) * 2 - 14 + (q.k - .6) * 60, e = 1 / Math.hypot(dx, dy, dz), g = t * 34 + t * t * 210; x += dx * e * g; y += dy * e * g; Z += dz * e * g; w += t * (q.u - .5) * 14; v += t * (q.v - .5) * 14; if (t > 1.25) continue; }
    l.push({ ohne: q.l > 0 && u >= 1 && t <= 0, x, y, z: Z, b: s, h: s, w, v, stoff: 0, hell: hell * (.82 + q.k * .2), kante: .12, lagen: 0 });
  } return l;
}
function kern(e, t, still) { const a = w3(kl(e)), s = mi(KANTE, 17, a); return { x: mi(KW.x, 80.5, a), y: mi(KW.y, -17 + (still ? 0 : Math.sin(t * 1.7) * .9 * a), a), z: mi(KW.z, 22, a), b: s, h: s, w: a * (still ? .6 : .6 + t * .55), v: 0, stoff: e > 0 ? 3 : 0, kante: .1, schein: .55 * Math.min(1, e * 2 + .1), lagen: 0 }; }
function exporte(t, s) {
  const l = []; let da = 0; for (let i = 0; i < 70; i++) { const an = .55 + i / 69 * (s - .55), u = (t - an + .9) / .9; if (u >= 1) { da++; continue; } if (u <= 0) continue; const a = zu(i, 7) * 6.283, r = 96 + zu(i, 8) * 40, h = 8 + zu(i, 9) * 62, e = u * u * (1.6 - .6 * u), q = (1 - e), dreh = a + e * 1.9, x = 80.5 + Math.cos(dreh) * r * q, z = 22 + Math.sin(dreh) * r * q * .8, y = mi(h, -11, e), k = mi(1, .35, u ** 5); l.push({ x, y, z, b: 10.5 * k, h: 13 * k, d: .5, w: -dreh + 1.57 + e * 2, v: (zu(i, 6) - .5) * 1.4 + e, stoff: 5, kante: .06, lagen: 15 }); } return [l, da];
}
function seiten(t, n = 7) { const l = []; for (let i = 0; i < n; i++) { const u = (t - i * .13) / .62; if (u <= 0) continue; const e = w3(kl(u)), bogen = Math.sin(e * Math.PI) * 26; l.push({ x: mi(80.5, 121, e), y: mi(-12, UNTEN + i * .9, e) + bogen, z: mi(22, 18, e), b: 17 * mi(.3, 1, e), h: .8, d: 23 * mi(.3, 1, e), w: mi(2.4, .32 + (zu(i, 5) - .5) * .22, e), v: (1 - e) * 1.8, stoff: 5, kante: .04 }); } return l; }
const STAPEL = [[4, 74], [157, 74], [4, 6], [157, 6]];
function stapel(t, a, raus) { const l = [], h = kl(1 - a) * 13; STAPEL.forEach(([x, z], i) => { const e = w3(kl(t * 2.4 - i * .22)), y = mi(70, 2, e) + Math.sin(t * 2 + i) * .6 + raus * 90; if (e <= 0) return; if (h > .4) l.push({ x, y, z, b: 20, h, d: 24, w: (i & 1 ? -.4 : .4) + t * .12, stoff: [3, 6, 0, 2][i], kante: .05, lagen: 6 }); if (raus > 0) return; for (let k = 0; k < 7; k++) { const u = t * 1.5 + k / 7 + i * .31, f = u % 1, n = Math.floor(u); if (a >= 1 || t < .6 || u < 1) continue; const q = f * f, zx = 80 + (zu(n * 7 + k, i) - .5) * 130, zz = 40 + (zu(n * 5 + k, i + 9) - .5) * 60; l.push({ x: mi(x, zx, f), y: mi(y + h, UNTEN + 28, q) + Math.sin(f * Math.PI) * 22, z: mi(z, zz, f), b: 12 * (1 - f * .6), h: .35, d: 15 * (1 - f * .6), w: u * 5, v: Math.sin(u * 7) * .9, stoff: 5, kante: .06 }); } }); return l; }
const AB = 900, HK = .18, BX = i => 6 + i * 21.3, BZ = 22;
function faelle(b, je = i => 1) { const v = BASIS[b].v, l = [{ von: AB, bis: mi(AB, v, je(0)), i: 0, stoff: 6 }]; let s = v; BASIS[b].d.forEach((d, k) => { l.push({ von: s, bis: s + d * je(k + 1), i: k + 1, stoff: d < 0 ? 7 : 2, d }); s += d; }); l.push({ von: AB, bis: mi(AB, IST, je(7)), i: 7, stoff: 0 }); return l; }
const hoeheVon = v => UNTEN + 3 + (v - AB) * HK;
function balken(l, an = -1, hell = 1) { return l.filter(q => Math.abs(q.bis - q.von) > .2).map(q => { const a = hoeheVon(Math.min(q.von, q.bis)), e = hoeheVon(Math.max(q.von, q.bis)); return { x: BX(q.i), y: a, z: BZ, b: 15, h: Math.max(.6, e - a), d: 15, stoff: q.stoff, kante: Math.min(.12, .05), lagen: Math.max(1, Math.round((e - a) / 2.1)), hell: an < 0 || an === q.i ? hell : hell * .5, schein: q.stoff === 7 && (an < 0 || an === q.i) ? .13 : 0, i: q.i }; }); }
function strom(n = 260) {
  let orte = [], F = []; const FA = [0xffdcf6ff, 0xff8cdcff, 0xff3cabf9, 0xff1f70e2, 0xff2b43b3];
  return {
    neu(G, stark) { orte = []; for (let w = 0; w < 3; w++) for (let p = 0; p < 6; p++) for (let r = 0; r < ZE; r++) { const c = G.rinne[(w * 6 + p) * ZE + r], h = G.H[(w * ZE + r) * SP + p * 8 + c]; if (h < -7) for (let k = -7; k > h; k -= 5) orte.push([w, p, r]); } if (!orte.length) F = []; else while (F.length < Math.min(n, orte.length * 1.2)) F.push({ aus: true }); },
    schritt(G, dt) { if (!orte.length) return; for (const f of F) { if (f.aus) { if (Math.random() > dt * 1.6) continue; const [w, p, r] = orte[Math.random() * orte.length | 0]; Object.assign(f, { aus: false, w, p, r, s: (Math.random() - .5) * 2.4, v: 5 + Math.random() * 9, vy: 0, l: 0, gr: Math.random() < .3 ? 2 : 1 }); } f.l += dt; if (f.r > 0) { f.r -= f.v * dt; if (f.r > 0) { const i = f.r | 0; f.c = G.rinne[(f.w * 6 + f.p) * ZE + i]; f.x = f.x === undefined || f.l < .05 ? xVon(f.w, f.p * 8 + f.c + f.s) : mi(f.x, xVon(f.w, f.p * 8 + f.c + f.s), Math.min(1, dt * 6)); f.z = zVon(f.r); f.y = G.hoehe(f.x, f.z) + .7; if (f.y > -3) f.aus = true; } else { f.z = -.4; f.vz = -f.v * .8; } } else { f.vy -= 46 * dt; f.y += f.vy * dt; f.z += f.vz * dt; if (f.y < UNTEN) { if (f.vy < -9) { f.vy *= -.32; f.y = UNTEN + .1; f.gr = 1; } else f.aus = true; } if (f.l > 9) f.aus = true; } } },
    male(R, hell = 1) { for (const f of F) if (!f.aus && f.x !== undefined) { const k = f.r > 0 ? kl((-f.y - 4) / 20) : kl(1 + f.vy / 40), i = Math.min(4, (1 - k) * 4.9 | 0); R.funke(f.x, f.y, f.z, FA[i], f.gr + (R.k === 1 && k > .7 ? 1 : 0), .05 * hell); } }, get an() { return orte.length > 0; },
  };
}
function masken(sys, L) {
  const roh = (b, fn) => { const q = sys.bild(b, 256, g => { g.handy = false; fn(g); }), d = new Uint32Array(q.ctx.getImageData(0, 0, b, 256).data.buffer), m = new Uint8Array(b * 256); for (let y = 0; y < 256; y++) for (let x = 0; x < b; x++) if (d[y * b + x] >>> 24 > 99) m[(255 - y) * b + x] = 1; return m; }, W = '#ffffff';
  const seite = l => roh(480, g => { for (let i = 0; i < 12; i++) g.gross(i * 40 + 20, 214, l[i].slice(0, 3).toUpperCase(), W, { H: 15, d: 3, a: .5 }); });
  return { vorn: ['A', 'B', 'C'].map(n => roh(282, g => { g.gross(141, 184, L.werk.replace('{n}', n).toUpperCase(), W, { H: 46, d: 9, a: .5 }); L.posten.forEach((s, i) => { g.ctx.save(); g.ctx.translate(i * 48 + 33, 172); g.ctx.rotate(-Math.PI / 2); g.text(0, -18, s, W); g.ctx.restore(); }); })), links: seite(L.monate), rechts: seite([...L.monate].reverse()) };
}
return {TX, WZ, KERN, STAPEL, AB, HK, BX, BZ, hoeheVon, malen, woche, kern, exporte, seiten, stapel, faelle, balken, strom, masken};
})();
export const {TX, WZ, KERN, STAPEL, AB, HK, BX, BZ, hoeheVon, malen, woche, kern, exporte, seiten, stapel, faelle, balken, strom, masken} = M0;
