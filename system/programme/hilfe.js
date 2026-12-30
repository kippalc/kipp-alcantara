const M1 = globalThis.SYSTEMTEILE['system/gfx.js'];
const M0 = (() => {
const {F, misch} = M1;
const D = (de, en) => ({ de, en });
const TASTEN = [
  ['F1', D('Diese Karte', 'This card')], ['F2', D('Schrank auf und zu', 'Open or close the cabinet')], ['F6', D('Zur nächsten Karte', 'On to the next card')], ['F10', D('Menü der Karte', 'Menu of the card')],
  ['Tab', D('Von Knopf zu Knopf', 'From button to button')], ['Enter', D('Drücken, was markiert ist', 'Press what is marked')], ['Esc', D('Karte, Lade oder Menü schließen', 'Close a card, drawer or menu')],
];
const MAUS = [
  ['klick', D('Karte öffnen, ein Klick genügt', 'Open a card, one click is enough')], ['rechts', D('Mehr dazu, geht überall', 'More options, works everywhere')], ['zug', D('Karte am Reiter verschieben', 'Move a card by its tab')], ['doppel', D('Auf den Reiter: Karte groß', 'On the tab: full size')], ['rad', D('Blättern', 'Scroll')], ['neben', D('Neben den Schirm: ins Zimmer', 'Beside the screen: into the room')],
];
const FINGER = [['klick', D('Tippen öffnet eine Karte', 'Tap to open a card')], ['rechts', D('Lange drücken: mehr dazu', 'Press and hold: more options')], ['rad', D('Ziehen: blättern', 'Drag to scroll')], ['neben', D('Zurück: ins Zimmer', 'Back: into the room')]];
function maus(g, x, y, teil, t) {
  const an = F.bernstein, p = teil === 'zug' ? Math.sin(t * 2.4) * 7 : 0, tippt = teil === 'doppel' ? t % 1.6 < .12 || t % 1.6 > .24 && t % 1.6 < .36 : t % 1.6 < .18; x = Math.round(x + p); g.muster(x + 4, y + 5, 30, 40, 'raster', misch(F.creme, F.tinte, .4)); g.zug([x + 15, y - 6, x + 15, y], F.tinte, 2);
  for (let j = 0; j < 42; j++) { const q = j < 7 ? 7 - j : j > 32 ? j - 32 : 0, e = Math.round(q * q * .14); g.rect(x + e, y + j, 30 - 2 * e, 1, F.tinte); if (j && j < 41) g.rect(x + e + 1, y + j, 28 - 2 * e, 1, j > 36 ? F.sand : F.cremeHell); }
  if ((teil === 'klick' || teil === 'doppel' || teil === 'zug' || teil === 'neben') && (teil === 'zug' || tippt)) g.vieleck([x + 3, y + 5, x + 8, y + 1.5, x + 14, y + 1.5, x + 14, y + 16, x + 1.5, y + 16], an); if (teil === 'rechts' && tippt) g.vieleck([x + 16, y + 1.5, x + 22, y + 1.5, x + 27, y + 5, x + 28.5, y + 16, x + 16, y + 16], an);
  g.rect(x + 1, y + 16, 28, 1, F.tinte); g.rect(x + 14, y + 1, 1, 15, F.tinte); g.rect(x + 12, y + 5, 5, 8, F.tinte); g.rect(x + 13, y + 6, 3, 6, teil === 'rad' ? an : F.sand); if (teil === 'rad') g.rect(x + 13, y + 6 + (t * 5 | 0) % 6, 3, 1, F.tinte);
}
function finger(g, x, y, teil, t) {
  const l = teil === 'rechts', p = l ? (t % 2) / 2 : (t % 1.4) / 1.4, y1 = y + (teil === 'rad' ? Math.sin(t * 2.2) * 9 : 0), r = 8 + p * 13; if (teil === 'neben') { g.vieleck([x + 4, y + 21, x + 20, y + 7, x + 20, y + 35], F.bernstein); g.rect(x + 20, y + 16, 16, 10, F.bernstein); return; }
  if (teil !== 'rad') { g.ring(x + 20, y1 + 20, l ? 18 : r, misch(F.bernstein, F.creme, l ? .6 : p), l ? 18 : r, 2); if (l) for (let i = 0; i < 24 * p; i++) { const w = i / 24 * Math.PI * 2 - Math.PI / 2; g.scheibe(x + 20 + Math.cos(w) * 18, y1 + 20 + Math.sin(w) * 18, 2, F.bernstein); } } else { g.linie(x + 20, y + 2, x + 20, y + 38, F.sandTief, 2); } g.scheibe(x + 20, y1 + 20, 9, F.tinte); g.scheibe(x + 20, y1 + 20, 8, F.sandHell);
}
const standard = {
  id: 'hilfe', titel: D('Hilfe', 'Help'), lade: 'werkzeuge', groesse: [494, 356], groesseFest: true, einmalig: true,
  starte(sys, w) {
    const { T } = sys, H = sys.handy, unten = {}, neu = () => w.neu();
    w.knopf({ lage: (b, h) => [H ? 16 : 18, h - w.M.knopf - 12, H ? 300 : 210, w.M.knopf], text: D('Mit Margin anfangen', 'Start with Margin'), standard: true, tut: () => sys.oeffne('margin') });
    w.knopf({ lage: (b, h) => H ? [b - 306, h - w.M.knopf - 12, 290, w.M.knopf] : [b - 18 - 150, h - w.M.knopf - 12, 150, w.M.knopf], text: D('Thomas fragen', 'Ask Thomas'), tut: () => sys.oeffne('nachricht', { von: 'hilfe' }) });
    const druecke = k => { unten[k] = sys.zeit; sys.ton('taste_ab'); neu(); };
    return {
      get ruhe() { return sys.ruhig; },
      zeichne(g, t) {
        const b = w.b, h = w.h; g.rect(0, 0, b, h, F.creme); if (sys.ruhig) t = .05;
        if (H) { FINGER.forEach(([n, s], i) => { const y = 12 + i * 66; if (i) g.rect(16, y - 6, b - 32, 1, F.linie); finger(g, 22, y + 6, n, t + i * .35); g.text(84, y + 12, T(s), F.tinte); }); return; }
        g.gross(18, 12, T(D('Tasten', 'Keys')), F.tinte, { H: 15, d: 3 }); g.gross(274, 12, T(D('Maus', 'Mouse')), F.tinte, { H: 15, d: 3 }); g.rect(256, 14, 1, h - 74, F.linie);
        TASTEN.forEach(([k, s], i) => { const y = 38 + i * 37, an = t - (unten[k] ?? -9) < .16 || sys.zeit - (unten[k] ?? -9) < .16; g.taste(18, y, k.length > 3 ? 56 : 44, 28, k, { an, c: an ? F.bernstein : F.cremeHell }); g.umbruch(T(s), 166).forEach((z, j, l) => g.text(84, y + (l.length > 1 ? -4 : 5) + j * 17, z, F.tinte)); });
        MAUS.forEach(([n, s], i) => { const y = 40 + i * 43; g.klemme(268, y - 4, 52, 43, () => maus(g, 278, y + 4, n, t + i * .4)); g.umbruch(T(s), b - 344).forEach((z, j, l) => g.text(330, y + (l.length > 1 ? 1 : 10) + j * 17, z, F.tinte)); });
      },
      maus(ev) { if (H) return false; const i = TASTEN.findIndex(([k], j) => ev.x > 18 && ev.x < 240 && ev.y > 38 + j * 37 && ev.y < 70 + j * 37); w.zeiger(i >= 0 ? 'hand' : ''); if (i >= 0 && ev.art === 'ab') druecke(TASTEN[i][0]); return i >= 0; },
      taste(ev) { const k = { Escape: 'Esc' }[ev.key] || ev.key; if (k !== 'Esc' && TASTEN.some(q => q[0] === k)) druecke(k); return k === 'F1'; }, neueArgs() { }, neueSprache: neu,
    };
  },
};
return {standard};
})();
export const {standard} = M0;
export default standard;
