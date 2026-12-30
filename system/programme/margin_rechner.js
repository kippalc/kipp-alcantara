const M0 = (() => {
const WERKE = 3, POSTEN = 6, MONATE = 12, KST = 8, ABS = 5, MF = KST * ABS, PF = MONATE * MF, WF = POSTEN * PF, FELDER = WERKE * WF, IST = 1048;
const BASIS = [{ v: 1200, d: [86, -54, -118, -47, -31, 12] }, { v: 1110, d: [64, -38, -72, -29, 6, 7] }, { v: 1085, d: [12, -9, -26, -21, -4, 11] }];      // Budget, Vorjahr, Forecast. Tsd. EUR
const ANTEIL = [[.47, .32], [.57, .26], [.71, .19], [.19, .7], [.39, .32], [.42, .33]];
const WERT = BASIS.map(b => b.d.map((v, p) => { const a = Math.round(v * ANTEIL[p][0]), c = Math.round(v * ANTEIL[p][1]); return [a, c, v - a - c]; }));      // [Basis][Posten][Werk], wie auf dem Papier
const FARTEN = [[.45, .72, .9], [.48, .76, .9], [.42, .68, .88], [.3, .7, .9], [.55, .78, .9], [.48, .78, .9]];      // Grenzen der vier Arten je Posten
const UMSATZ = [8000, 86000, -56000, -8800, -7000, -21000], WERKTEIL = [.44, .33, .23];                                   // zusammen 1200: das Budget
const JAHR = [[0, 0, .15, .6, 1, 1.1, 1.1, 1, 1.1, 1.25, 1.3, 1.2], [.5, .6, .7, .8, .7, .6, .8, 1, 1.1, 1, .9, .8], [.15, .25, .45, .75, 1.1, 1.35, 1.55, 1.6, 1.4, 1.1, .8, .55], [.35, .45, .6, .95, 1.2, 1.1, .75, .7, 1.25, 1.6, 1.75, 1.4], [1.7, 1.6, 1.25, .85, .55, .4, .4, .45, .7, 1.05, 1.45, 1.7], [1.3, 1.3, 1.2, 1, .8, .6, .5, .5, .5, .5, .5, .5]];
const SCHULD = [[1.7, .7, .3, -.4], [.8, 1.2, 1, 1], [1.9, .5, .3, .2], [2.1, .5, .6, .4], [1.6, .4, .3, 0], [1.2, .9, .6, 1]], SCHULD_B = [4.2, -.75, .3, -.2];
const EXTRA = [{ w: 0, p: 1, m: 10, k: 4, q: 2, z: [0, 1840000, 1840000, 0], ab: .696 }, { w: 1, p: 1, m: 9, k: 3, q: 3, z: [0, 790000, 790000, 0], ab: .313 }, { w: 0, p: 5, m: 1, k: 3, q: 2, z: [0, -430000, 0, -430000], ab: .118 }, { w: 1, p: 5, m: 2, k: 4, q: 1, z: [0, -380000, 0, -380000], ab: .861 }];
const feld = (w, p, m, k, q) => ((w * POSTEN + p) * MONATE + m) * MF + q * KST + k;
const zerlege = f => { const a = f / MF | 0, r = f % MF, b = a / MONATE | 0; return { w: b / POSTEN | 0, p: b % POSTEN, m: a % MONATE, k: r % KST, q: r / KST | 0 }; };
const streu = n => { n = Math.imul(n ^ n >>> 16 ^ 0x2c1b3c6d, 0x45d9f3b5); n = Math.imul(n ^ n >>> 14, 0x297a2d39); return n ^ n >>> 15; }, z01 = n => (streu(n) >>> 0) / 4294967296;
const welle = (x, s) => { const i = Math.floor(x), u = x - i, v = u * u * (3 - 2 * u); return (z01(i * 7919 + s) * (1 - v) + z01((i + 1) * 7919 + s) * v) * 2 - 1; };
function ziel(b) {
  const Z = new Int32Array(FELDER), g = new Float64Array(MF); for (let w = 0; w < WERKE; w++) for (let p = 0; p < POSTEN; p++) {
    const extra = EXTRA.filter(e => e.w === w && e.p === p), rest = WERT[b][p][w] * 10 - extra.reduce((s, e) => s + (e.z[0] - e.z[b + 1]) / 10000, 0), J = JAHR[p].map((v, m) => (b === 2 && m < 6 ? 0 : v) * (1 + .22 * welle(m * .9, w * 31 + p * 7 + b)));
    const s = J.reduce((a, v) => a + v, 0), roh = J.map(v => v / s * rest), M = roh.map(v => Math.round(v)); let f = Math.round(rest - M.reduce((a, v) => a + v, 0)); while (f) { let k = 0, d = -9; for (let m = 0; m < 12; m++) { const e = (roh[m] - M[m]) * Math.sign(f); if (e > d && J[m]) { d = e; k = m; } } M[k] += Math.sign(f); f -= Math.sign(f); }
    for (let m = 0; m < MONATE; m++) {
      let G = 0, mitte = 0; const ziel = M[m] * 10000, o = feld(w, p, m, 0, 0); for (let q = 0; q < ABS; q++) { const t = m + (q + .5) / ABS - .5, i = Math.max(0, Math.min(10, Math.floor(t))), u = Math.max(0, Math.min(1, t - i)), laengs = Math.max(.04, J[i] * (1 - u) + J[i + 1] * u), c = 3.5 + 1.15 * welle(t * .8, w * 97 + p * 13) + .5 * welle(t * 2.1, w * 5 + p * 41); for (let k = 0; k < KST; k++) { const x = (k - c) / 1.75, v = Math.exp(-x * x) * laengs * (1 + .3 * welle(k * 1.7 + t * 5.3, w * 3 + p * 57 + b)); g[q * KST + k] = v; G += v; } }
      let sum = 0, best = 0; for (let i = 0; i < MF; i++) { const k = i % KST, q = i / KST | 0, u = Math.sin(k / (KST - 1) * Math.PI), v = Math.round(ziel * g[i] / G + 480 * welle(k * .55 + (m * ABS + q) * .31, w * 19 + p * 23 + 5) + 300 * welle(k * 1.9 + (m * ABS + q) * 2.3, w * 29 + p * 3 + 11) * (.5 + u)); Z[o + i] = v; sum += v; if (g[i] > g[best]) best = i; }
      const r = ziel - sum, je = Math.trunc(r / MF); for (let i = 0; i < MF; i++) Z[o + i] += je; Z[o + best] += r - je * MF;
    }
    for (const e of extra) Z[feld(w, p, e.m, e.k, e.q)] += e.z[0] - e.z[b + 1];
  } return Z;
}
function rechner() {
  const STUECK = 1 << 18; let n = 0, F, I, V, extraZeile = []; const art8 = new Uint8Array(POSTEN * 256); FARTEN.forEach((g, p) => { for (let i = 0; i < 256; i++) { const u = (i + .5) / 256; art8[p << 8 | i] = u < g[0] ? 0 : u < g[1] ? 1 : u < g[2] ? 2 : 3; } });
  const zweit = h => { h = Math.imul(h ^ h >>> 13, 0x5f356495); return h ^ h >>> 16; };                                      // F[i] = Feld * 4 + Art
  function* erzeuge(N) {
    const S = [0, 1, 2].map(ziel), F4 = FELDER * 4; if (!F || n !== N) { F = new Uint16Array(N); I = new Int32Array(N); V = [0, 1, 2].map(() => new Int32Array(N)); n = N; } const [B, W, C] = V, mittel = N / FELDER; yield 0;
    const P = new Float64Array(FELDER), pk = new Uint8Array(FELDER), teil = new Float64Array(WERKE * POSTEN * 4), schuld = new Float64Array(WERKE * POSTEN * 4);
    for (let w = 0; w < WERKE; w++) for (let p = 0; p < POSTEN; p++) { const g = FARTEN[p], q = [g[0], g[1] - g[0], g[2] - g[1], 1 - g[2]], s = p === 3 && w === 1 ? SCHULD_B : SCHULD[p], m = s.reduce((a, v, i) => a + v * q[i], 0); s.forEach((v, i) => { teil[(w * POSTEN + p) * 4 + i] = q[i]; schuld[(w * POSTEN + p) * 4 + i] = v * q[i] / m; }); }
    for (let p = 0; p < POSTEN; p++) { const alles = Math.round(UMSATZ[p] * 1e5) - EXTRA.reduce((s, e) => s + (e.p === p ? e.z[1] : 0), 0); let uebrig = alles; for (let w = 0; w < WERKE; w++) { const roh = Float64Array.from({ length: PF }, (_, i) => 1 + .25 * welle(i / MF * 1.3, p * 11 + w) + .1 * welle(i % KST, p + 3)), g = roh.reduce((a, v) => a + v, 0); for (let i = 0; i < PF; i++) { const f = (w * POSTEN + p) * PF + i; P[f] = w === WERKE - 1 && i === PF - 1 ? uebrig : Math.round(alles * WERKTEIL[w] * roh[i] / g); uebrig -= P[f]; pk[f] = p; } } }
    const soll = [0, 1, 2, 3].map(() => new Float64Array(F4)), besonders = [0, 1, 2].map(() => new Map()); for (const e of EXTRA) for (let b = 0; b < 3; b++) besonders[b].set(feld(e.w, e.p, e.m, e.k, e.q), e.z[0] - e.z[b + 1]);
    for (let f = 0; f < FELDER; f++) { const o = (f / PF | 0) * 4; let rp = P[f]; const x = besonders.map(m => m.get(f) || 0), rd = S.map((s, b) => s[f] - x[b]); for (let a = 0; a < 4; a++) { const k = f * 4 + a, pl = a === 3 ? rp : Math.round(P[f] * teil[o + a]); rp -= pl; const d = S.map((s, b) => { const v = a === 3 ? rd[b] : Math.round((s[f] - x[b]) * schuld[o + a]); rd[b] -= v; return v; }); soll[1][k] = pl; soll[0][k] = pl + d[0]; soll[2][k] = soll[0][k] - d[1]; soll[3][k] = soll[0][k] - d[2]; } }
    const jeZeile = Float64Array.from(P, v => v / mittel), gross = Float32Array.from({ length: 1024 }, (_, i) => { const u = (i + .5) / 1024, a = Math.sqrt(-2 * Math.log(Math.min(u, 1 - u))), z = a - (2.30753 + .27061 * a) / (1 + a * (.99229 + .04481 * a)); return Math.exp((u < .5 ? -z : z) * .85 - .361); }), D = [0, 1, 2].map(b => { const v = new Float64Array(F4); for (let k = 0; k < F4; k++) v[k] = (b ? soll[0][k] - soll[b + 1][k] : soll[0][k] - soll[1][k]) / (mittel * teil[(k / 4 / PF | 0) * 4 + (k & 3)]); return v; });
    const s0 = new Float64Array(F4), s1 = new Float64Array(F4), s2 = new Float64Array(F4), s3 = new Float64Array(F4), zahl = new Int32Array(F4); yield .02;
    const streue = (a, e) => { const [D0, D1, D2] = D; for (let i = a; i < e; i++) { const h = streu(i + 1), f = Math.imul(h >>> 16, FELDER) >>> 16, z = zweit(h), g = gross[z >>> 22], x = jeZeile[f] * g, k = f << 2 | art8[pk[f] << 8 | z >>> 8 & 255], r = ((z & 255) - 127.5) * .0011, ist = Math.round(x * (1 + r) + D0[k] * g), b = Math.round(x), w = Math.round(ist - D1[k] * g - x * r * 1.4), c = Math.round(ist - D2[k] * g + x * r * .6); F[i] = k; I[i] = ist; B[i] = b; W[i] = w; C[i] = c; s0[k] += ist; s1[k] += b; s2[k] += w; s3[k] += c; zahl[k]++; } };
    for (let a = 0; a < N; a += STUECK) { streue(a, Math.min(N, a + STUECK)); yield .02 + .6 * Math.min(1, (a + STUECK) / N); }
    const ist = [s0, s1, s2, s3], je = [], mehr = []; for (let t = 0; t < 4; t++) { const j = new Int32Array(F4), m = new Int32Array(F4), Z = soll[t], v = ist[t]; for (let k = 0; k < F4; k++) if (!zahl[k]) { Z[k & ~3] += Z[k]; Z[k] = 0; } for (let k = 0; k < F4; k++) if (zahl[k]) { const r = Z[k] - v[k], q = Math.floor(r / zahl[k]); j[k] = q; m[k] = r - q * zahl[k]; } je.push(j); mehr.push(m); } yield .64;
    const [j0, j1, j2, j3] = je, [m0, m1, m2, m3] = mehr; const gleiche = (a, e) => { for (let i = a; i < e; i++) { const f = F[i]; I[i] += j0[f] + (m0[f]-- > 0 ? 1 : 0); B[i] += j1[f] + (m1[f]-- > 0 ? 1 : 0); W[i] += j2[f] + (m2[f]-- > 0 ? 1 : 0); C[i] += j3[f] + (m3[f]-- > 0 ? 1 : 0); } };
    for (let a = 0; a < N; a += STUECK) { gleiche(a, Math.min(N, a + STUECK)); yield .64 + .35 * Math.min(1, (a + STUECK) / N); }
    extraZeile = EXTRA.map(e => { const f = feld(e.w, e.p, e.m, e.k, e.q) << 2 | 3, T = [I, B, W, C]; let i = e.ab * N | 0, z = 0; while (F[i] !== f && z++ < N) i = (i + 1) % N; let j = (i + 1) % N; while (F[j] !== f && z++ < 2 * N) j = (j + 1) % N; if (F[i] === f && F[j] === f && i !== j) T.forEach((t, x) => { t[j] += t[i]; t[i] = e.z[x]; }); return { ...e, i }; }); yield 1;
  }
  function* vergleiche() { const d = [0, 1, 2].map(() => new Int32Array(FELDER)), [B, W, C] = V, [d0, d1, d2] = d, su = [0, 0]; const lauf = (a, e) => { let s = 0, t = 0; for (let i = a; i < e; i++) { const f = F[i] >> 2, v = I[i], b = B[i]; d0[f] += v - b; d1[f] += v - W[i]; d2[f] += v - C[i]; s += v; t += b; } su[0] += s; su[1] += t; }; for (let a = 0; a < n; a += STUECK * 4) { lauf(a, Math.min(n, a + STUECK * 4)); yield Math.min(1, (a + STUECK * 4) / n); } return { d, ist: su[0], soll: su[1] }; }
  function* frage({ b = 0, w = -1, p = -1, m = -1, a = -1, n: wieviel = 40 }) {
    const da = new Uint8Array(FELDER); let vor = 0; for (let f = 0; f < FELDER; f++) { const z = zerlege(f); da[f] = (w < 0 || z.w === w) && (p < 0 || z.p === p) && (m < 0 || z.m === m) ? 1 : 0; } if (p >= 0) for (let i = 0; i < 3; i++) if (w < 0 || i === w) vor += WERT[b][p][i]; const zeichen = vor > 0 ? -1 : 1;
    const S = V[b], werke = new Float64Array(3), monate = new Float64Array(12), arten = new Float64Array(4), artN = new Int32Array(4), top = []; let d = 0, z = 0, schwelle = 0; const lauf = (A, E) => { for (let i = A; i < E; i++) { const f = F[i] >> 2; if (!da[f]) continue; const v = I[i] - S[i], x = F[i] & 3; if (a >= 0 && x !== a) continue; z++; d += v; werke[f / WF | 0] += v; monate[f % PF / MF | 0] += v; arten[x] += v; artN[x]++; const u = v * zeichen; if (u < schwelle || top.length < wieviel) { let k = top.length; while (k && top[k - 1][0] > u) k--; top.splice(k, 0, [u, i]); if (top.length > wieviel) top.pop(); if (top.length === wieviel) schwelle = top[wieviel - 1][0]; } } };
    for (let i = 0; i < n; i += STUECK) { lauf(i, Math.min(n, i + STUECK)); yield 0; }
    return { d, n: z, gesamt: n, werke: [...werke], monate: [...monate], arten: [...arten], artN: [...artN], zeilen: top.map(([, i]) => ({ i, ...zerlege(F[i] >> 2), a: F[i] & 3, extra: extraZeile.some(e => e.i === i), ist: I[i], soll: S[i], d: I[i] - S[i], beleg: 10000000 + (streu(i ^ 0x51ab) >>> 0) % 89999999, tag: (streu(i ^ 0x77) >>> 0) % 6 })) };
  }
  return { erzeuge, vergleiche, frage, leer() { F = I = V = null; n = 0; } };
}
const uhr = () => performance.now();
if (typeof document === 'undefined' && typeof postMessage === 'function' && typeof importScripts !== 'undefined' || typeof WorkerGlobalScope !== 'undefined' && typeof self !== 'undefined' && self instanceof WorkerGlobalScope) {
  const R = rechner(); self.onmessage = e => {
    const { nr, was, n, f } = e.data; try {
      if (was === 'los') { let t = uhr(), g = R.erzeuge(n), s; while (!(s = g.next()).done) postMessage({ nr, stand: s.value }); const erzeugt = uhr() - t; t = uhr(); g = R.vergleiche(); while (!(s = g.next()).done); const verglichen = uhr() - t; postMessage({ nr, fertig: { n, erzeugt, verglichen, ...s.value } }); }
      else { const t = uhr(), g = R.frage(f); let s; while (!(s = g.next()).done); postMessage({ nr, fertig: { ...s.value, ms: uhr() - t } }); }
    } catch (x) { postMessage({ nr, fehler: String(x?.message || x) }); }
  }; postMessage({ bereit: true });
}
const HIER = /https?:\/\/[^\s)]*?margin[^\s):]*?\.js[^\s):]*/.exec(new Error('ort').stack || '')?.[0];
function rechenwerk() {
  let W = null, nr = 0, weg = false, selbst = null; const warten = new Map(), pause = () => new Promise(r => { const k = new MessageChannel(); k.port1.onmessage = () => { k.port1.close(); r(); }; k.port2.postMessage(0); });
  const da = new Promise(auf => { if (!HIER || typeof Worker === 'undefined') { auf(false); return; } try { W = new Worker(HIER, { type: 'module' }); W.onmessage = e => { const d = e.data; if (d.bereit) { auf(true); return; } const w = warten.get(d.nr); if (!w) return; if (d.stand !== undefined) w.stand?.(d.stand); else { warten.delete(d.nr); if (d.fehler) w.nein(new Error(d.fehler)); else w.ja(d.fertig); } }; W.onerror = e => { e.preventDefault?.(); auf(false); for (const w of warten.values()) w.nein(new Error('Worker')); warten.clear(); W = null; }; setTimeout(() => auf(!!W && false), 2500); } catch { W = null; auf(false); } });
  const ruf = (d, stand) => new Promise((ja, nein) => { const k = ++nr; warten.set(k, { ja, nein, stand }); W.postMessage({ nr: k, ...d }); });
  async function stueckweise(g, stand) { let zeit = 0; for (;;) { const t = uhr(); let s; do { s = g.next(); } while (!s.done && uhr() - t < 7); zeit += uhr() - t; if (s.done) return [s.value, zeit]; stand?.(s.value); await pause(); if (weg) throw new Error('weg'); } }
  return {
    async los(n, stand) { if (await da && W) try { return await ruf({ was: 'los', n }, stand); } catch (e) { if (weg) throw e; n = Math.min(n, 1e6); } selbst ||= rechner(); if (!W) n = Math.min(n, 1e6); const [, erzeugt] = await stueckweise(selbst.erzeuge(n), stand), [r, verglichen] = await stueckweise(selbst.vergleiche()); return { n, erzeugt, verglichen, ...r }; },
    async frage(f) { if (!selbst && W) return ruf({ was: 'frage', f }); if (!selbst) throw new Error('leer'); const [r, ms] = await stueckweise(selbst.frage(f)); return { ...r, ms }; },
    schluss() { weg = true; W?.terminate(); W = null; selbst?.leer(); selbst = null; warten.clear(); }, get worker() { return !!W; },
  };
}
const pruefling = rechner;
return {WERKE, POSTEN, MONATE, KST, ABS, MF, PF, WF, FELDER, IST, BASIS, WERT, FARTEN, zerlege, pruefling, ziel, rechenwerk};
})();
export const {WERKE, POSTEN, MONATE, KST, ABS, MF, PF, WF, FELDER, IST, BASIS, WERT, FARTEN, zerlege, pruefling, ziel, rechenwerk} = M0;
