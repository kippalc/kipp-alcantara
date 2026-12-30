const M1 = globalThis.SYSTEMTEILE['system/gfx.js'];
const M0 = (() => {
const {F, misch} = M1;
const D = (de, en) => ({ de, en }), kl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
const W = {
  schrieb: D('Bildzeit, laufend', 'Frame time, live'), takt: D('Bilder je Sekunde', 'Frames per second'), kerne: D('Rechenkerne', 'Processor cores'), schirm: D('Bildschirm', 'Display'), erstes: D('Erstes Bild nach', 'First picture after'), seit: D('Läuft seit', 'Running for'), unnoetig: D('Unnötige Schritte', 'Needless steps'), hier: D('Bleibt alles auf eurem Gerät.', 'All of this stays on your device.'),
  probe: D('Rechenprobe', 'Speed test'), laeuft: D('rechnet', 'working'), je: D('Beispielzeilen je Sekunde', 'sample rows per second'), noch: D('Wie viele Beispielzeilen zählt euer Gerät in einer Sekunde zusammen?', 'How many sample rows can your device add up in one second?'), nochH: D('Was schafft euer Gerät in einer Sekunde?', 'What can your device do in one second?'), nur: D('Hier wird nur gezählt. Das echte Werkzeug vergleicht und schreibt den Bericht.', 'This only adds up. The real tool compares and writes the report.'), nurH: D('Hier wird nur gezählt, nicht verglichen.', 'This only adds up, it does not compare.'),
};
const standard = {
  id: 'geraet', titel: D('Dieser Rechner', 'This machine'), kurz: D('Rechner', 'Machine'), lade: 'werkzeuge', groesse: [470, 356], groesseFest: true, einmalig: true,
  starte(sys, w) {
    const { T } = sys, H = sys.handy, N = 150, z = new Float32Array(N), zahl = n => Math.round(n).toLocaleString(sys.sprache === 'de' ? 'de-DE' : 'en-GB'), S = sys.speicher.geraet ||= { je: 0 }; let i = 0, vor = 0, rate = 0, lauf = null, an = -9;
    const summe = new Float64Array(8), n0 = 1 << 16, betrag = new Float64Array(n0), art = new Uint8Array(n0); for (let k = 0, s = 7; k < n0; k++) { s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9E3779B9 | 0; betrag[k] = (s >>> 8) / 1e4; art[k] = s & 7; }
    const stueck = () => { const a = performance.now(); let n = 0; do { for (let k = 0; k < n0; k++) summe[art[k]] += betrag[k]; n += n0; } while (performance.now() - a < 12); lauf.n += n; lauf.ms += performance.now() - a; if (lauf.ms >= 420) { S.je = lauf.n / lauf.ms * 1000; lauf = null; an = sys.zeit; kP.setze({ aus: false }); sys.ton('stempel'); } };
    const kP = w.knopf({ lage: (b, h) => [H ? 16 : 18, h - w.M.knopf - 12, H ? 250 : 150, w.M.knopf], text: W.probe, standard: true, tut: () => { if (lauf) return; lauf = { n: 0, ms: 0 }; summe.fill(0); kP.setze({ aus: true }); sys.ton('laufwerk'); w.neu(); } });
    w.knopf({ lage: (b, h) => [b - (H ? 296 : 18 + 160), h - w.M.knopf - 12, H ? 280 : 160, w.M.knopf], text: D('Das echte Werkzeug', 'The real tool'), tut: () => sys.oeffne('margin') });
    return {
      schritt() { const n = performance.now(), d = n - vor; vor = n; if (d > 1 && d < 250) { z[i++ % N] = d; if (i % 12 === 0) { const l = [...z].filter(q => q > 0).sort((a, b) => a - b); rate = 1000 / l[l.length >> 1]; } } if (lauf) stueck(); },
      get ruhe() { return sys.ruhig && !lauf; },
      zeichne(g) {
        const b = w.b, h = w.h, x0 = H ? 16 : 18, sb = b - 2 * x0, sh = H ? 84 : 92; g.rect(0, 0, b, h, F.creme);
        g.rect(x0, 12, sb, sh, F.tinte); g.rect(x0 + 1, 13, sb - 2, sh - 2, '#060e20'); g.muster(x0 + 1, 13, sb - 2, sh - 2, 'viertel', '#091630'); const yv = ms => 12 + sh - 4 - kl(ms / 42) * (sh - 26); for (const [ms, s] of [[16.7, '60'], [33.3, '30']]) { g.muster(x0 + 2, yv(ms), sb - 40, 1, 'raster', '#2f4e7f'); if (!H) g.text(x0 + sb - 8, yv(ms) - 9, s, F.sand, { a: 1, fest: true }); }
        const sp = (sb - 44) / N; for (let k = 0; k < N; k++) { const d = z[(i + k) % N]; if (!d) continue; const y = yv(d), c = d > 40 ? F.ziegelHell : d > 22 ? F.creme : F.blauHell; g.rect(x0 + 4 + k * sp, y, Math.max(1, sp - .6), 12 + sh - 4 - y, misch(c, '#060e20', .62 - .45 * k / N)); g.rect(x0 + 4 + k * sp, y, Math.max(1, sp - .6), 2, c); } g.text(x0 + 8, H ? 12 : 14, T(W.schrieb), F.sand);
        const e = performance.getEntriesByName?.('first-contentful-paint')[0]?.startTime, sek = performance.now() / 1000, de = sys.sprache === 'de', P = [[W.takt, rate ? '' + Math.round(rate) : '…'], [W.kerne, '' + (navigator.hardwareConcurrency || '?')], [W.schirm, screen.width + ' x ' + screen.height], !H && [W.erstes, e ? (e / 1000).toFixed(1).replace('.', de ? ',' : '.') + ' s' : '…'], !H && [W.seit, (sek / 60 | 0) + ' min ' + (sek % 60 | 0) + ' s'], [W.unnoetig, '0']].filter(Boolean), y0 = 12 + sh + 10, zh = H ? 32 : 21;
        P.forEach(([s, v], k) => { const y = y0 + k * zh; g.text(x0, y, T(s), F.tinteHell); const a = x0 + g.breite(T(s)) + 8, q = (H ? 372 : 262) - g.breite(v) - 8; for (let x = a + a % 2; x < q; x += 4) g.pkt(x, y + (H ? 21 : 13), F.sandTief); g.text(H ? 372 : 262, y, v, F.tinte, { a: 1 }); });
        const X = H ? 392 : 284, B = b - X - x0, hh = P.length * zh - 2; g.rect(X, y0, B, hh, F.tinte); g.rect(X + 1, y0 + 1, B - 2, hh - 2, F.metall); g.muster(X + 1, y0 + 1, B - 2, hh - 2, 'viertel', F.metallTief);
        if (lauf || S.je) { const v = lauf ? lauf.n / Math.max(1, lauf.ms) * 1000 : S.je, u = lauf ? kl(lauf.ms / 420) : 1, ms = '' + Math.round(v / 1e6), zi = H ? 40 : 38, bz = ms.length * (Math.round(zi * .55) + 3); g.ziffern(X + (B - bz) / 2, y0 + (H ? 12 : 16), ms, { h: zi, c: lauf ? F.blauHell : F.eis }); const l = g.umbruch((de ? 'Millionen ' : 'million ') + T(W.je), B - 12); l.forEach((s, k) => g.text(X + B / 2, y0 + (H ? 58 : 62) + k * (H ? 26 : 17), s, F.creme, { a: .5 })); if (!H) g.balken(X + 10, y0 + hh - 20, B - 20, 12, u, { c: lauf ? F.blauHell : F.eis }); }
        else g.umbruch(T(H ? W.nochH : W.noch), B - 20).slice(0, H ? 5 : 7).forEach((s, k) => g.text(X + 10, y0 + 8 + k * (H ? 24 : 17), s, F.creme, H ? {} : {}));
        g.absatz(x0, y0 + P.length * zh + (H ? 4 : 6), sb, T(H ? W.nurH : W.nur), F.tinte); if (!H) g.text(x0, h - w.M.knopf - 32, T(W.hier), F.tinteHell); if (lauf) w.neu();
      },
      neueSprache() { w.neu(); },
    };
  },
};
return {standard};
})();
export const {standard} = M0;
export default standard;
