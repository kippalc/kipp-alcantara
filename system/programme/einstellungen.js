const M1 = globalThis.SYSTEMTEILE['system/gfx.js'];
const M0 = (() => {
const {F, misch} = M1;
const D = (de, en) => ({ de, en }), kl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, TAU = Math.PI * 2, { sin, cos } = Math;
const NACH = [60, 120, 240, 480, 0], MIN = [D('1 Minute', '1 minute'), D('2 Minuten', '2 minutes'), D('4 Minuten', '4 minutes'), D('8 Minuten', '8 minutes'), D('nie', 'never')];
const PAUSE = [[null, D('Der Reihe nach', 'One after another')], ['getriebe', D('Getriebe', 'Gearbox')], ['rohre', D('Umwege', 'Detours')], ['teich', D('Teich', 'Pond')], ['band', D('Bandsalat', 'Tangled tape')], ['saetze', D('Lange Sätze', 'Long sentences')]];
const rad = (g, x, y, r, n, w, c) => { for (let i = 0; i < n; i++) { const a = w + i * TAU / n; g.linie(x + cos(a) * r * .8, y + sin(a) * r * .8, x + cos(a) * (r + 4), y + sin(a) * (r + 4), c, 5); } g.scheibe(x, y, r, c); g.scheibe(x, y, r - 3, misch(c, '#000000', .35)); g.scheibe(x, y, r * .3, c); for (let i = 0; i < 4; i++) { const a = w + i * TAU / 4; g.linie(x, y, x + cos(a) * r * .8, y + sin(a) * r * .8, c, 3); } };
const MINI = {
  getriebe(g, b, h, t) { g.verlauf(0, 0, b, h, ['#0c1d3d', '#02060f']); rad(g, b * .36, h * .5, 24, 12, t * .7, F.messing); rad(g, b * .69, h * .38, 14, 7, -t * 1.2 + .22, '#93b1d7'); const f = t % 5; rad(g, b * .82, h * .72 + Math.max(0, f - 2.5) ** 2 * 22, 10, 6, f < 2.5 ? t * 1.6 : 1, F.ziegel); },
  rohre(g, b, h, t, sys) { g.verlauf(0, 0, b, h, ['#1d2230', '#0b0d14']); const lang = t % 6 < 3; const p = lang ? [8, 22, 58, 22, 58, 72, 30, 72, 30, 46, 92, 46, 92, 74, 118, 74] : [8, 22, 72, 22, 72, 74, 118, 74]; for (const [c, d] of [['#040917', 11], ['#8fbdf2', 9], ['#264b86', 7]]) g.zug(p, c, d); const n = p.length / 2, u = t * 1.6 % (n - 1), i = u | 0, f = u - i; g.rect(p[i * 2] + (p[i * 2 + 2] - p[i * 2]) * f - 5, p[i * 2 + 1] + (p[i * 2 + 3] - p[i * 2 + 1]) * f - 4, 10, 8, '#f5f8fd'); },
  teich(g, b, h, t) { g.verlauf(0, 0, b, h * .5, ['#3a2450', '#a8563e', '#eab46a']); g.verlauf(0, h * .5, b, h * .5, ['#2b4979', '#0e1a1a']); for (let i = 0; i < 12; i++) { const y = h * .53 + i * 3.6; g.rect(b * .5 + sin(t * 1.3 + i) * 9 - 14 + i, y, 26 - i * 1.4, 1, '#eab46a'); } const x = (t * 9) % (b + 30) - 15, y = h * .64 + sin(t * 2) * 1.5; g.vieleck([x - 14, y, x + 14, y, x + 8, y + 7, x - 8, y + 7], F.creme); g.vieleck([x - 7, y, x, y - 13, x + 7, y], F.papier); },
  band(g, b, h, t) { g.verlauf(0, 0, b, h, ['#0b1a37', '#02060e']); const k = kl((t % 6) / 4), r = 9 + k * 17; let v = null; for (let i = 0; i <= 90; i++) { const u = i / 90, a = u * 19 + t * .4, s = (1 - k) * 34, x = b * .28 + u * b * .6 * (1 - k * .3) + sin(a * 1.3) * s * .7, y = h * .5 + cos(a * 1.7) * s; if (v && u < 1 - k * .75) g.linie(v[0], v[1], x, y, i % 9 < 4 ? '#8a5230' : '#203c6b', 2); v = [x, y]; } g.scheibe(b * .28, h * .5, r, '#284675'); g.spule(b * .28, h * .5, Math.max(10, r), t * 5 * (k < 1 ? 1 : 0), .5); },
  saetze(g, b, h, t, sys) { g.verlauf(0, 0, b, h, ['#071025', '#02050e']); const k = kl((t % 5 - 1.2) / 1.6), W = [26, 40, 18, 33, 22, 38, 16]; let x = 10, y = 24; W.forEach((w, i) => { if (x + w > b - 8) { x = 10; y += 16; } const da = i === 1; g.deckend(da ? 1 : 1 - k, () => g.rect(x, y + (da ? 0 : k * 14 * (1 + i % 3)), w, 7, da ? F.bernstein : F.sandTief)); x += w + 6; }); if (k === 1) g.text(b / 2, h * .62, sys.T(D('Kurz.', 'Short.')), F.creme, { a: .5 }); },
};
const standard = {
  id: 'einstellungen', titel: D('Einstellungen', 'Settings'), kurz: D('Einstell.', 'Settings'), lade: 'werkzeuge', groesse: [452, 306], mindest: [440, 300], hinweis: D('Hintergrund, Bildschirmpause, Ton und Sprache.', 'Background, screen break, sound and language.'),
  starte(sys, w, args) {
    const H = sys.handy, T = sys.T, S = sys.speicher, P = S.pause ||= { nach: 240, art: null }, A = sys.hintergrund, arten = A.arten(); let seite = args.seite || 0, mini = null, eigene = false; const r = H ? 14 : 14, oben = w.M.menue + (H ? 12 : 16), li = H ? 296 : 190, mb = () => H ? seite ? 214 : 300 : 212;
    const reiter = w.reiter({ lage: b => [6, H ? 2 : 6, b - 12, w.M.menue], texte: [D('Hintergrund', 'Background'), D('Pause', 'Break'), D('Gerät', 'Machine')], wert: seite, tut: i => { seite = i; zeige(); } });
    const SEITE = [
      [w.wahl({ lage: () => [r, oben, li, arten.length * (H ? 56 : 27)], texte: arten.map(a => a[1]), wert: Math.max(0, arten.findIndex(a => a[0] === A.art)), tut: i => { A.setze(arten[i][0]); w.neu(); } }),
       w.knopf({ lage: (b, h) => [r, h - w.M.knopf - 12, 178, w.M.knopf], nurPC: true, text: D('Symbole austeilen', 'Deal the icons'), tut: () => A.ordne(), hinweis: D('Legt jedes Symbol zurück an seinen Platz', 'Puts every icon back in its place') })],
      [w.liste({ lage: () => [r, oben, li, H ? 184 : 6 * 22 + 5], eintraege: PAUSE.map(p => p[1]), wert: Math.max(0, PAUSE.findIndex(p => p[0] === P.art)), waehlt: i => { P.art = PAUSE[i][0]; w.neu(); } }),
       w.regler({ lage: (b, h) => H ? [r, h - 62, li, w.M.zeile] : [r, h - 62, li, w.M.zeile], von: 0, bis: 4, schritt: 1, wert: Math.max(0, NACH.indexOf(P.nach)), tut: v => { P.nach = NACH[v]; w.neu(); } }),
       w.knopf({ lage: (b, h) => [b - r - (H ? 250 : 136), h - w.M.knopf - 12, H ? 250 : 136, w.M.knopf], text: D('Ausprobieren', 'Try it'), standard: true, tut: () => sys.oeffne('schoner', P.art ? { bild: P.art } : {}) })],
      [w.haken({ lage: () => [r, oben, li, w.M.zeile], text: D('Ton', 'Sound'), wert: sys.tonAn, tut: v => { if (v !== sys.tonAn) sys._tonUm(); } }),
       w.wahl({ lage: () => [r, oben + (H ? 66 : 34), li, (H ? 52 : 25) * 2], texte: ['Deutsch', 'English'], wert: sys.sprache === 'de' ? 0 : 1, tut: i => sys._sprache(i ? 'en' : 'de') }),
       w.knopf({ lage: (b, h) => [r, h - w.M.knopf - 12, H ? 300 : 178, w.M.knopf], text: D('Entmagnetisieren', 'Degauss'), aus: sys.ruhig, tut: () => sys.entmagnetisiere(), hinweis: D('Macht der Bildschirm sonst nur beim Einschalten', 'The screen usually does this only when it is switched on') })],
    ];
    const zeige = () => { SEITE.forEach((l, i) => l.forEach(q => q.setze({ weg: i !== seite || H && q.nurPC }))); w.neu(); }; zeige();
    const schirm = b => { const h = b * .82 | 0, gb = b - 32, gh = gb * .75 | 0; return { h, gb, gh, bild: sys.bild(b + 6, h + 26, g => { g.schatten(0, 0, b, h, 5); g.metall(0, 0, b, h); g.rahmen(0, 0, b, h, F.tinte); for (const [x, y, w] of [[8, 7, .4], [b - 8, 7, 1.2], [8, h - 8, 2], [b - 8, h - 8, .1]]) g.schraube(x, y, 4, w); g.rect(14, 12, b - 28, gh + 4, '#040917'); g.rect(14, 12 + gh + 4, b - 28, 1, F.metallHell); }) }; };
    let geh = {}, flimmer = -9;
    return {
      neueArgs(a) { if (a?.seite !== undefined) { seite = a.seite; reiter.wert = seite; zeige(); } }, neueSprache() { SEITE[2][1].wert = sys.sprache === 'de' ? 0 : 1; SEITE[2][0].wert = sys.tonAn; w.neu(); },
      get ruhe() { return sys.ruhig || seite === 2 || seite === 0 && !eigene; },
      schritt() { const t = sys.zeit; if (seite === 0) { const k = arten[SEITE[0][0].wert]?.[0]; if (k) { const q = A.vorschau(k, 5); if (q !== mini) { mini = q; flimmer = t; w.neu(); } } eigene = t - flimmer < .5; } },
      zeichne(g) {
        const t = sys.zeit, MB = mb(); g.rect(0, 0, g.b, g.h, F.creme); const G = geh[MB] ||= schirm(MB), x = g.b - r - MB - 4 - (H && seite ? 18 : 0), y = oben - 2, gx = x + 16, gy = y + 14; if (seite < 2) { g.bild(G.bild, x, y); const { gb, gh } = G;
          g.klemme(gx, gy, gb, gh, () => { if (seite === 0) { if (mini) g.bild(mini, gx, gy, gb, gh); else { g.rect(gx, gy, gb, gh, '#050d1e'); g.spule(gx + gb / 2, gy + gh / 2, 16, sys.ruhig ? 0 : t * 4, .6); } g.rect(gx, gy, gb * .147, gh, F.metall); g.rect(gx + 2, gy + 3, gb * .147 - 5, 6, F.bernstein); g.karte(gx + gb * .2, gy + gh * .44, gb * .41, gh * .43, { ecke: 2, c: F.creme }); g.marker(gx + gb * .22, gy + gh * .53, gb * .3, 10, F.marker); g.karte(gx + gb * .66, gy + gh * .44, gb * .31, gh * .29, { ecke: 2, c: F.creme }); const f0 = kl((t - flimmer) / .35); if (f0 < 1 && !sys.ruhig) g.rect(gx, gy + gh * f0, gb, 5, '#ecf1f9'); }
            else { const n = P.art || PAUSE[1 + (sys.ruhig ? 0 : (t / 4 | 0) % 5)][0], z = sys.ruhig ? 1.7 : t, q = G.puffer ||= sys.bild(124, 93, () => { }, false); MINI[n](q, 124, 93, z, sys); g.bild(q, gx, gy, gb, gh); } });
          for (const [a, b] of [[0, 0], [gb - 2, 0], [0, gh - 2], [gb - 2, gh - 2]]) g.rect(gx + a, gy + b, 2, 2, '#12264a'); g.linie(gx + 8, gy + 4, gx + gb * .3, gy + 4, '#f3f7fb'); }
        if (seite === 1) { const s = P.nach ? T(D('Beginnt nach ', 'Starts after ')) + T(MIN[NACH.indexOf(P.nach)]) : T(D('Der Schirm bleibt an', 'The screen stays on')); g.text(r, g.h - 62 - g.zh - (H ? 0 : 2), s, F.tinteHell, { w: li }); }
        if (seite === 2) { const X = li + r + (H ? 24 : 26), b = g.b - X - r; let Y = oben; g.rect(X - 13, Y, 1, g.h - Y - 16, F.linie); for (const s of [D('Der Ton kommt erst nach eurem ersten Klick.', 'Sound starts only after your first click.'), D('Gemerkt werden nur Sprache, Ton, Kamerafahrten und eure Zeichnung im Skizzenheft.', 'Only language, sound, camera moves and your drawing in the sketchbook are remembered.')]) Y = g.absatz(X, Y, b, T(s), F.tinte) + 10; }
      },
    };
  },
};
return {standard};
})();
export const {standard} = M0;
export default standard;
