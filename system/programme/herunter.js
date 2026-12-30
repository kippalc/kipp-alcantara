const M0 = (() => {
const D = (de, en) => ({ de, en }), kl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, weich = x => (x = kl(x)) * x * (3 - 2 * x), aus3 = x => 1 - (1 - kl(x)) ** 3;
const SATZ = D('Was heute wegfällt, macht morgen keine Arbeit.', 'Whatever goes today makes no work tomorrow.');
const standard = {
  id: 'herunter', titel: D('Feierabend', 'Clocking out'), vollbild: true, ohneReiter: true, versteckt: true,
  starte(sys, w) {
    const { F, T } = sys, S = sys.speicher, H = sys.handy, an = new Date(S.kommt || performance.timeOrigin), nun = new Date(), uhr = d => ('' + d.getHours()).padStart(2, '0') + ':' + ('' + d.getMinutes()).padStart(2, '0'), min = Math.max(1, Math.round((nun - an) / 60000)); S.aus = true;
    let fall = -1, tun = [[.45, 'karte'], [1.06, 'stempel'], [1.5, 'karte_auf']], ende = false, eilig = false, letztes = null, hinter = null; const FALLT = sys.ruhig ? 4.2 : 4.3;
    const bleib = w.knopf({ x: 640 - (H ? 250 : 150), y: 480 - (H ? 80 : 44), b: H ? 234 : 134, h: H ? 64 : 28, text: D('Noch bleiben', 'Stay a while'), grund: '#060d20', tut: () => w.schliesse() });
    const zeile = (g, x, y, a, b, c) => { g.text(x, y, a, F.tinteHell); g.text(x + 212, y, b, c || F.tinte, { a: 1 }); g.rect(x, y + g.zh + 1, 212, 1, F.linie); };
    function karte(g, x, y, gestempelt, wackel) {                                // Stechkarte: oben Name des Betriebs, darunter Kommt und Geht
      g.karte(x, y, 252, 214, { ecke: 9, c: F.cremeHell, schatten: 5 }); g.rect(x + 1, y + 34, 250, 3, F.blau); g.gross(x + 20, y + 11, 'SPÄTSCHICHT', F.tinte, { H: 14, d: 3 }); const l = H ? 38 : 32, y0 = y + (H ? 44 : 50);
      zeile(g, x + 20, y0, T(D('Kommt', 'In')), uhr(an)); g.text(x + 20, y0 + l, T(D('Geht', 'Out')), F.tinteHell); g.rect(x + 20, y0 + l + g.zh + 1, 212, 1, F.linie); zeile(g, x + 20, y0 + l * 2, T(D('Dauer', 'Time spent')), T(D(`${min} Min.`, `${min} min`))); if (!H) zeile(g, x + 20, y0 + l * 3, T(D('Davon Umwege', 'Spent on detours')), T(D('keine', 'none')));
      if (gestempelt) g.stempel(x + 178, y0 + l + 8 + wackel, uhr(nun), { c: F.ziegel, winkel: -.07, H: 17 });
    }
    function szene(g, z) {
      hinter ||= sys.bild(640, 480, q => { q.verlauf(0, 0, 640, 480, ['#0c1d3d', '#08132a', '#030813'], { stufen: 9 }); for (let i = 0; i < 9; i++) q.rect(0, 40 + i * 56, 640, 1, '#030813'); for (let k = 0; k < 6; k++) q.deckend(.16, () => q.vieleck([210 - k * 14, 0, 270 + k * 14, 0, 350 + k * 34, 480, 60 - k * 34, 480], '#c98a3a')); }, false); g.bild(hinter, 0, 0);
      const r = sys.ruhig, rein = r ? 1 : weich((z - .42) / .5), hoch = r ? 1 : aus3((z - 1.5) / .5), schlag = r ? 0 : Math.max(0, 1 - Math.abs(z - 1.1) * 14);
      g.klemme(0, 0, 640, 480, () => karte(g, 60, r ? 34 : 22 + (1 - rein) * -250 + (1 - hoch) * 92 * rein, r || z > 1.08, schlag * 2)); const uy = 300 + schlag * 4;                 // die Uhr steht vor der Karte und verdeckt, was noch im Schlitz steckt
      g.schatten(28, uy, 316, 130, 6); g.metall(28, uy, 316, 130); g.rahmen(28, uy, 316, 130, '#040917', 2); g.rect(48, uy + 8, 276, 8, '#000000'); g.rect(48, uy + 16, 276, 1, '#3f6193'); g.schraube(42, uy + 116); g.schraube(330, uy + 116, 5, 2); g.rect(92, uy + 34, 188, 62, '#000000'); g.ziffern(130, uy + 44, uhr(nun), { h: 42 }); g.lampe(306, uy + 64, z > 1 && z < 1.35 || r, F.ziegelHell);
      const n = r ? 999 : (z - 1.95) * 42, zl = g.umbruch(T(SATZ), H ? 262 : 250, H ? {} : { k: 2 }); let rest = n; if (n > 0) { const y0 = H ? 64 : 88; zl.forEach((s, i) => { const da = [...s].slice(0, Math.max(0, rest)).join(''); rest -= s.length; if (H) g.text(364, y0 + i * 32, da, F.creme); else g.text(374, y0 + i * 40, da, F.creme, { k: 2 }); }); }
      g.gross(H ? 364 : 374, H ? 24 : 40, T(D('Feierabend', 'Clocking out')), F.bernsteinHell, { H: 20, d: 4 });
    }
    return {
      zeichne(g, z) {
        if ((z >= FALLT || eilig) && fall < 0) { fall = z; bleib.setze({ weg: true }); letztes = sys.bild(640, 480, q => q.bild(g, 0, 0), false); if (sys.spiele) sys.spiele('schirm_aus', 'schnitt'); else sys.ton('schnitt'); }
        if (fall >= 0) return rohr(g, z - fall); if (sys.ruhig) tun = []; while (tun.length && z >= tun[0][0]) sys.ton(tun.shift()[1]); szene(g, z);
      },
      maus(ev) { if (ev.art !== 'ab' && ev.art !== 'doppel') return false; eilig = true; return true; }, taste(ev) { if (ev.key !== 'Enter' && ev.key !== ' ' || fall >= 0) return false; eilig = true; return true; },
      schliesse() { if (!ende) S.aus = false; },                                   // doch noch geblieben
    };
    function rohr(g, u) {
      const aus = () => { if (!ende) { ende = true; sys.nach(0, () => sys.aus()); } }; g.rect(0, 0, 640, 480, '#000000'); if (sys.ruhig) { if (u > .5) aus(); return; }
      const h = Math.max(3, 480 * (1 - weich(u / .16)) ** 2); if (h > 3) g.bild(letztes, 0, 240 - h / 2, 640, h, 0, 0, 640, 480); g.deckend(kl(u / .1), () => g.rect(0, 240 - h / 2, 640, h, '#e9f2ff')); if (h < 40) g.deckend(.35, () => g.rect(0, 237 - h / 2, 640, h + 6, '#9db8e8')); if (u > .15) aus();
    }
  },
};
return {standard};
})();
export const {standard} = M0;
export default standard;
