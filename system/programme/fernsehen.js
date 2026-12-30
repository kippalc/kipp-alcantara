import * as M2 from '../sender.js';
const M1 = globalThis.SYSTEMTEILE['system/gfx.js'];
const M0 = (() => {
const {raster} = M1;
const {KANAELE, testbild, schnee, untertitel} = M2;
const D = (de, en) => ({ de, en });
const standard = {
  id: 'fernsehen', titel: D('Fernsehen', 'Television'), kurz: D('TV', 'TV'), lade: 'pause', groesse: [356, 330], groesseFest: true, einmalig: true, grund: '#12264a',
  symbol(g) { g.linie(10, 1, 15, 7, '#12264a', 2); g.linie(23, 1, 17, 7, '#12264a', 2); g.rect(2, 7, 28, 21, '#1d2230'); g.rect(3, 8, 26, 19, '#a06b3c'); g.rect(3, 8, 26, 1, '#89a8d0'); g.rect(5, 10, 17, 15, '#1d2230'); g.verlauf(6, 11, 15, 13, ['#ffd596', '#e3992b', '#b3432b'], { stufen: 5 }); g.scheibe(13, 18, 4, '#5f1e13'); g.scheibe(13, 17, 3, '#a8432c'); g.rect(11, 13, 5, 2, '#2f4e7f'); g.scheibe(25, 13, 2, '#d6e1f0'); g.scheibe(25, 19, 2, '#d6e1f0'); g.rect(24, 23, 3, 1, '#1d2230'); g.rect(6, 28, 4, 2, '#1d2230'); g.rect(22, 28, 4, 2, '#1d2230'); },
  symbol16(g) { g.linie(5, 0, 7, 3, '#12264a', 1); g.linie(11, 0, 8, 3, '#12264a', 1); g.rect(0, 3, 16, 11, '#1d2230'); g.rect(1, 4, 14, 9, '#a06b3c'); g.rect(2, 5, 9, 7, '#e3992b'); g.rect(2, 9, 9, 3, '#b3432b'); g.rect(13, 6, 1, 1, '#d6e1f0'); g.rect(13, 9, 1, 1, '#d6e1f0'); g.rect(3, 14, 2, 1, '#1d2230'); g.rect(11, 14, 2, 1, '#1d2230'); },
  starte(sys, w, args) {
    const { F, T } = sys, H = sys.handy, S = sys.speicher.fernsehen ||= { kanal: 2 }, B = 320, HO = 240, p = sys.puffer(B, HO), male = raster(sys, 1, B, HO, 12), filme = {}; let t0 = null, um = 0, jetzt = 0, steht = true; if (args.kanal !== undefined) S.kanal = args.kanal;
    const px = () => H ? 14 : (w.b - B) / 2 | 0, py = 12, stelle = n => { S.kanal = (n + KANAELE.length) % KANAELE.length; for (const f of Object.values(filme)) f.halte(); t0 = null; um = jetzt; sys.ton('relais'); w.neu(); }, tasten = () => H ? KANAELE.map((_, i) => [354 + i % 3 * 90, 20 + (i / 3 | 0) * 62, 82, 54, i]) : KANAELE.map((_, i) => [18 + i * 32, 290, 28, 28, i]);
    return {
      get ruhe() { return sys.ruhig && KANAELE[S.kanal].art !== 'schnee' && t0 !== null && steht && jetzt - t0 > 1; },
      zeichne(g, z) {
        jetzt = z; const K = KANAELE[S.kanal], x = px(), y = py; g.metall(0, 0, w.b, w.h); g.rect(x - 4, y - 4, B + 8, HO + 8, '#040917'); g.rahmen(x - 5, y - 5, B + 10, HO + 10, '#355586'); let da = true, t = 0;
        if (K.film) { const f = filme[K.film] ||= sys.film(K.film), v = f.v; da = !!v && v.readyState >= 2 && !!v.videoWidth; if (da) { if (t0 === null) { t0 = z; if (sys.ruhig) { v.currentTime = 1; f.halte(); } else { v.loop = true; f.spiele(); } } t = v.currentTime; male(g, v, x, y, B, HO); steht = !v.seeking; } else if (t0 !== null && !f.fehlt) { da = true; t = v?.currentTime || 0; steht = false; male(g, null, x, y, B, HO); } } else { t0 ??= z; t = z; if (K.art === 'testbild') { testbild(p.ctx, B, HO, sys.ruhig ? 0 : z); g.bild(p.canvas, x, y); } }
        if (K.art === 'schnee' || !da || !sys.ruhig && z - um < .28 && um) { schnee(p.ctx, B, HO, sys.ruhig ? 1 : z); g.bild(p.canvas, x, y); }
        const U = da ? untertitel(S.kanal, t, sys.sprache) : { text: '', beispiel: '' }, rand = (s, X, Y, c, k) => { for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1]]) g.text(X + a, Y + b, s, '#040917', { a: .5, fest: k }); g.text(X, Y, s, c, { a: .5, fest: k }); }; if (U.text && !H) rand(U.text, x + B / 2, y + HO - 28, '#ebf1f9', true); if (U.beispiel && !H) rand(U.beispiel, x + B / 2, y + 5, F.sand, true);
        if (z - um < 2.2 && um) g.ziffern(x + B - 34, y + 8, '' + (S.kanal + 1), { h: 26, c: F.eis });
        for (const [X, Y, b, h, i] of tasten()) g.taste(X, Y, b, h, '' + (i + 1), { an: i === S.kanal, lampe: i === S.kanal }); const s = T(K.titel); if (H) { g.text(x + 340, y + HO - 26, s, F.creme); if (U.beispiel) g.text(x, y + HO + 8, U.beispiel, F.sand); g.text(x, y + HO + 8 + (U.beispiel ? 32 : 10), U.text, '#ebf1f9', { w: w.b - 2 * x }); } else      // am Handy stehen die Untertitel gross unter dem Bild, im Bild waeren sie zu klein
         g.text(w.b - 18, 266, s, F.sand, { a: 1 }); if (!H) g.text(18, 266, T(D('Sender', 'Channel')), F.sand);
      },
      maus(ev) { const k = tasten().find(([X, Y, b, h]) => ev.x >= X && ev.x < X + b && ev.y >= Y && ev.y < Y + h), schirm = ev.x > px() && ev.x < px() + B && ev.y > py && ev.y < py + HO; w.zeiger(k || schirm ? 'hand' : ''); if (ev.art === 'ab' && (k || schirm)) { sys.ton('taste_ab'); stelle(k ? k[4] : S.kanal + 1); } if (ev.art === 'rad') stelle(S.kanal + (ev.delta > 0 ? 1 : -1)); return !!k || schirm || ev.art === 'rad'; },
      taste(ev) { const k = ev.key, i = +k - 1; if (i >= 0 && i < KANAELE.length) stelle(i); else if (k === 'ArrowRight' || k === 'ArrowUp') stelle(S.kanal + 1); else if (k === 'ArrowLeft' || k === 'ArrowDown') stelle(S.kanal - 1); else return false; return true; },
      neueArgs(a) { if (a.kanal !== undefined) stelle(a.kanal); }, neueSprache() { w.neu(); }, schliesse() { for (const f of Object.values(filme)) f.halte(); },
    };
  },
};
return {standard};
})();
export const {standard} = M0;
export default standard;
