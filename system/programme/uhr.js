const M1 = globalThis.SYSTEMTEILE['system/gfx.js'];
const M0 = (() => {
const {F, misch} = M1;
const D = (de, en) => ({ de, en }), TAU = Math.PI * 2, { sin, cos } = Math, zwei = n => ('0' + n).slice(-2);
const standard = {
  id: 'uhr', titel: D('Stechuhr', 'Time clock'), kurz: D('Uhr', 'Clock'), lade: '', groesse: [398, 236], groesseFest: true,
  starte(sys, w) {
    const T = sys.T, H = sys.handy, S = sys.speicher; S.kommt ||= performance.timeOrigin; let blatt = null, letzte = -1, seit = 9, sprung = 0; const R = H ? 122 : 88, CX = H ? 146 : 108, CY = H ? 142 : 108;
    const gesicht = () => sys.bild(R * 2 + 24, R * 2 + 24, g => { const c = R + 12; g.scheibe(c + 4, c + 5, R + 4, misch(F.creme, F.tinte, .3)); g.scheibe(c, c, R + 4, F.tinte); g.scheibe(c, c, R + 3, F.metall); g.ring(c, c, R + 2, F.metallHell); g.scheibe(c, c, R - 5, F.schwarz); g.klemme(0, 0, 2 * c, 2 * c, () => { for (let k = 0; k < 6; k++) g.scheibe(c - k * 1.5, c - k * 2, R - 7 - k * 9, ['#09152f', '#0a1935', '#0c1d3d', '#0f2143', '#122549', '#152b51'][k]); }); for (let i = 0; i < 60; i++) { const a = i / 60 * TAU, f = i % 5 === 0, q = i % 15 === 0, l = q ? 14 : f ? 10 : 4; g.linie(c + sin(a) * (R - 11), c - cos(a) * (R - 11), c + sin(a) * (R - 11 - l), c - cos(a) * (R - 11 - l), f ? F.eisHell : '#5578aa', q ? 4 : f ? 3 : 1); } for (const [z, a] of [['12', 0], ['3', 1], ['6', 2], ['9', 3]]) { const q = a * TAU / 4, l = R * .66, hh = H ? 22 : 16; g.gross(c + sin(q) * l, c - cos(q) * l - hh / 2, z, F.creme, { H: hh, a: .5 }); } });
    const zeiger = (g, x, y, a, l, d, c, hinten = 10) => { const s = sin(a), k = cos(a), q = d / 2; g.vieleck([x - s * hinten - k * q, y + k * hinten - s * q, x + s * l - k * q * .55, y - k * l - s * q * .55, x + s * l + k * q * .55, y - k * l + s * q * .55, x - s * hinten + k * q, y + k * hinten + s * q], c); };
    return {
      get ruhe() { return seit > .3; }, neueSprache() { blatt = null; w.neu(); },
      schritt() { const s = new Date().getSeconds(); if (s !== letzte) { letzte = s; sprung = sys.zeit; if (w.W.oben === w) sys.ton('sekunde'); w.neu(); } seit = sys.ruhig ? 9 : sys.zeit - sprung; },
      zeichne(g) {
        const d = new Date(), de = sys.sprache === 'de' ? 'de-DE' : 'en-GB', X = H ? 300 : 222, B = g.b - X - 16; blatt ||= gesicht(); g.rect(0, 0, g.b, g.h, F.creme); g.bild(blatt, CX - R - 12, CY - R - 12); const s = d.getSeconds() + (seit < .28 ? Math.exp(-seit * 16) * Math.sin(seit * 70) * .35 : 0), m = d.getMinutes() + d.getSeconds() / 60, h = d.getHours() % 12 + m / 60;
        for (const [o, c] of [[3, '#040a18'], [0, F.creme]]) { zeiger(g, CX + o, CY + o, h / 12 * TAU, R * .5, 8, c); zeiger(g, CX + o, CY + o, m / 60 * TAU, R * .76, 6, c); } zeiger(g, CX, CY, s / 60 * TAU, R * .8, 2.4, F.eis, 20); g.scheibe(CX, CY, 6, F.tinte); g.scheibe(CX, CY, 4, F.messing);
        const y0 = 16, zb = B / 7, zh = H ? 27 : 17, erst = new Date(d.getFullYear(), d.getMonth(), 1), ab = (erst.getDay() + 6) % 7, n = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(), ko = H ? 36 : 23, kh = ko + 6 * zh + 8; g.schatten(X, y0, B, kh, 3); g.rect(X, y0, B, kh, F.tinte); g.rect(X + 1, y0 + 1, B - 2, kh - 2, F.papier); g.rect(X + 1, y0 + 1, B - 2, ko - 2, F.blau); g.text(X + B / 2, y0 + (ko - g.zh >> 1) + 1, d.toLocaleDateString(de, { month: 'long', year: 'numeric' }), F.papier, { a: .5 }); for (const q of [.2, .8]) { g.scheibe(X + B * q, y0 + 2, 4, F.tinte); g.rect(X + B * q - 1, y0 - 6, 3, 9, F.metallHell); }
        for (let i = 1; i <= n; i++) { const k = ab + i - 1, x = X + (k % 7 + .5) * zb, y = y0 + ko + 4 + (k / 7 | 0) * zh, heute = i === d.getDate(); if (heute) { g.ring(x, y + zh / 2 - 1, H ? 17 : 11, F.blau, H ? 14 : 9, 2); } g.text(x, y + (zh - g.zh >> 1), i, heute ? F.blau : k % 7 > 4 ? F.grau : F.tinte, { a: .5 }); }
        const min = Math.max(0, (Date.now() - S.kommt) / 60000 | 0), k = new Date(S.kommt), da = zwei(k.getHours()) + ':' + zwei(k.getMinutes()), zeilen = [T(D('Ihr seid seit ', 'You have been here since ')) + da + T(D(' hier.', '.')), min >= 30 ? T(D('Zeit genug: Margin Intelligence braucht 30 Minuten.', 'Long enough: Margin Intelligence takes 30 minutes.')) : T(D('In ', 'In ')) + (30 - min) + T(30 - min === 1 ? D(' Minute', ' minute') : D(' Minuten', ' minutes')) + T(D(' stünde die Analyse da, an der eine Person eine Woche saß.', ' you would see what took one person a week.'))];
        if (H) { g.absatz(X, y0 + kh + 14, B, zeilen[1], F.tinte); } else { g.absatz(X, y0 + kh + 8, B, zeilen[0] + ' ' + zeilen[1], F.tinte); }
      },
    };
  },
};
return {standard};
})();
export const {standard} = M0;
export default standard;
