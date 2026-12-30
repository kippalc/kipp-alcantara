const M1 = globalThis.SYSTEMTEILE['system/gfx.js'];
const M0 = (() => {
const {F, Puffer, BAYER, zahl} = M1;
const D = (de, en) => ({ de, en });                                                // Texte immer in beiden Sprachen, sys.T(...) nimmt die richtige
const TEXT = [
  D('Schön, dass ihr da seid. Das hier ist mein Rechner. Klickt euch in Ruhe durch, es geht nichts kaputt.', 'Good to have you here. This is my computer. Click around as long as you like, nothing will break.'),
  D('Habt ihr nur Zeit für eine Sache, dann nehmt Margin Intelligence. Für die Analyse brauchte eine Person eine Woche. Jetzt sind es 30 Minuten.', 'If you only have time for one thing, open Margin Intelligence. The analysis used to take one person a week. Now it is ready in 30 minutes.'),
  D('Und wenn bei euch etwas hängt, schreibt es auf die zweite Karte. Ein Satz genügt.', 'And if something is stuck on your side, write it on the second card. One sentence is enough.'),
];
const WEGE = [['margin', D('Eine Woche in 30 Minuten', 'A week in 30 minutes')], ['schnitt', D('KI im Videoschnitt', 'AI video editing')], ['ordnen', D('Einen Ablauf aufräumen', 'Tidy a process')], ['werbinich', D('Wer hier wohnt', 'Who lives here')], ['umweg', D('Zehn Minuten Pause', 'A ten minute break')], ['nachricht', D('Direkt fragen', 'Just ask')]];
const OFT = [D('täglich', 'daily'), D('wöchentlich', 'weekly'), D('monatlich', 'monthly')], IM_JAHR = [230, 46, 12], ZEIT = [D('Tage', 'days'), D('Wochen', 'weeks'), D('Monate', 'months')];      // Annahme, steht in der Rechnung dabei: 230 Arbeitstage wie am Wecker
function tasse(p, t) {
  const { d, b, h } = p, A = zahl('#14284e'), L = zahl('#2f4e7f'), H = zahl('#86a5ce'); for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) {
    const z = (h - 27 - y) / (h - 27), s = z > 0 ? Math.sin(z * 7 - t * 1.6 + Math.sin(z * 3 + t * .7)) * (3 + z * 9) : 0, q = Math.abs(x - b / 2 - s) / (4 + z * 9), n = z > 0 ? Math.max(0, 1 - q) * (1 - z) * 1.5 : 0, r = BAYER[(y & 7) << 3 | x & 7]; d[y * b + x] = n > r ? H : (y / h + (r - .5) * .5) > .6 ? L : A;
  }
  return p.zeig();
}
const standard = {
  id: 'notiz', titel: D('Notiz von Thomas', 'Note from Thomas'), kurz: D('Notiz', 'Note'), lade: 'ablage',
  groesse: [392, 292], mindest: [352, 300], einmalig: true,                        // Inhalt in Punkten. Am Handy fuellt jedes Fenster den Schirm: in groesse(b, h) neu verteilen
  symbol(g) { g.karte(3, 4, 25, 26, { ecke: 3, c: F.cremeHell, schatten: 0 }); for (let i = 0; i < 5; i++) g.rect(7, 10 + i * 4, i === 4 ? 9 : 17, 1, i === 1 ? F.ziegel : F.tinteHell); g.rect(11, 1, 9, 7, F.tinte); g.rect(12, 2, 7, 5, F.messing); g.rect(12, 2, 7, 1, '#e8c878'); g.linie(18, 27, 28, 15, F.tinte, 4); g.linie(18, 27, 28, 15, F.bernstein, 2); g.pkt(17, 28, F.tinte); },
  symbol16(g) { g.karte(1, 1, 13, 14, { ecke: 2, c: F.cremeHell }); for (let i = 0; i < 4; i++) g.rect(3, 4 + i * 3, i === 3 ? 5 : 9, 1, i === 1 ? F.ziegel : F.tinteHell); g.linie(8, 14, 14, 7, F.tinte, 3); g.linie(8, 14, 14, 7, F.bernstein, 1); },
  starte(sys, w, args) {
    const S = sys.speicher.notiz ||= { karte: 0, was: '', oft: 1, stunden: 4, mehrere: false }, H = sys.handy, r = H ? 26 : 18, bild = new Puffer(84, 96); if (args.karte !== undefined) S.karte = args.karte;
    const zh = () => H ? 30 : 18, kopf = w.M.menue + 10;                           // w.M sind die Masse der Bedienteile, sie sind am Handy groesser
    const seiten = [
      [w.knopf({ lage: (b, h) => [r, h - w.M.knopf - 12, H ? 330 : 190, w.M.knopf], text: D('Margin Intelligence', 'Margin Intelligence'), standard: true, tut: () => sys.oeffne('margin') }),
       w.knopf({ lage: (b, h) => [b - r - (H ? 220 : 116), h - w.M.knopf - 12, H ? 220 : 116, w.M.knopf], text: D('Drucken', 'Print'), tut: drucken })],
      [w.feld({ lage: b => [r, kopf + zh() + 8, b - 2 * r, H ? 98 : 66], zeilen: true, linien: true, max: 240, wert: S.was, platzhalter: D('Zum Beispiel: Jeden Monat werden zwölf Tabellen von Hand zusammengeführt.', 'For example: every month twelve spreadsheets are merged by hand.'), aendert: s => { S.was = s; pruefe(); } }),
       w.wahl({ lage: b => [r, kopf + zh() + (H ? 110 : 82), b - 2 * r, w.M.zeile], quer: true, texte: OFT, wert: S.oft, tut: i => { S.oft = i; w.neu(); } }),
       w.regler({ lage: b => [r, kopf + zh() * 2 + 112, b - 2 * r, w.M.zeile], nurPC: true, von: 1, bis: 40, schritt: 1, wert: S.stunden, tut: v => { S.stunden = v; w.neu(); } }),
       w.haken({ lage: (b, h) => [r, h - w.M.knopf - 12, H ? 320 : 180, w.M.knopf], text: D('Mehrere warten darauf', 'Others wait for it'), wert: S.mehrere, tut: v => { S.mehrere = v; } }),
       w.knopf({ lage: (b, h) => [b - r - (H ? 240 : 132), h - w.M.knopf - 12, H ? 240 : 132, w.M.knopf], text: D('Abschicken', 'Send it'), standard: true, lampe: false, tut: schicke })],
      [w.liste({ lage: (b, h) => [r, kopf + zh() + 8, b - 2 * r, h - kopf - zh() - 20], hoehe: H ? 62 : 30, sg: H ? 32 : 16, eintraege: WEGE.map(([id, s]) => ({ text: s, rechts: () => { const e = sys.eintrag(id); return sys.T(e?.kurz || e?.titel); }, symbol: sys.symbol(id, H ? 32 : 16) })), tut: i => sys.oeffne(WEGE[i][0]) })],
    ];
    const reiter = w.reiter({ lage: b => [r - 8, 6, b - 2 * r + 16, w.M.menue], texte: [D('Notiz', 'Note'), D('Eure Karte', 'Your card'), D('Wo anfangen', 'Where to start')], wert: S.karte, tut: zeige });
    function zeige(i) { S.karte = i; seiten.forEach((l, k) => l.forEach(t => t.setze({ weg: k !== i || H && t.nurPC }))); w.fokus(i === 1 ? seiten[1][0] : i === 2 ? seiten[2][0] : seiten[0][0]); w.neu(); }
    function pruefe() { const da = S.was.trim().length > 3; seiten[1][4].setze({ aus: !da, lampe: da }); }
    async function schicke() {                                                     // Rohrpost, dann die Nachricht oeffnen. Der Fall liegt in sys.speicher.fall
      const nein = S.was.trim().length < 4; if (nein) { await sys.melde({ titel: w.titel(), art: 'frage', text: D('Auf der Karte steht noch nichts. Ein Satz genügt.', 'The card is still empty. One sentence is enough.') }); return; }
      sys.speicher.fall = { von: 'notiz', text: S.was.trim(), oft: S.oft, stunden: S.stunden, mehrere: S.mehrere }; if (await sys.fortschritt({ titel: D('Rohrpost', 'Pneumatic post'), text: D('Eure Karte geht in die Nachricht.', 'Your card is on its way to the message.'), von: 'karte', nach: 'brief', dauer: 1.6 }).ende) sys.oeffne('nachricht', { fall: sys.speicher.fall });
    }
    async function drucken() { const zeilen = TEXT.map(sys.T); sys.drucke(sys.T(w._titel), zeilen); sys.melde({ titel: D('Drucker', 'Printer'), art: 'gut', stempel: D('GEDRUCKT', 'PRINTED'), text: D('Die Notiz liegt im Drucker neben euch.', 'The note is in the printer next to you.') }); }
    w.menue([{ text: D('Karte', 'Card'), punkte: () => [{ text: D('Drucken', 'Print'), tut: drucken }, { text: D('Eure Karte leeren', 'Clear your card'), aus: !S.was, tut: async () => { if (await sys.melde({ titel: w.titel(), art: 'warnung', text: D('Den Text auf eurer Karte löschen?', 'Delete the text on your card?'), knoepfe: [D('Löschen', 'Delete'), D('Behalten', 'Keep')] }) === 0) { S.was = ''; seiten[1][0].setze({ wert: '', wo: 0 }); pruefe(); } } }, '-', { text: D('Schließen', 'Close'), taste: 'Esc', tut: () => w.schliesse() }] },
      { text: D('Ansicht', 'View'), punkte: () => reiter.texte.map((s, i) => ({ text: s, haken: S.karte === i, tut: () => { reiter.setze({ wert: i }); zeige(i); } })) }]);
    zeige(S.karte); pruefe();
    return {
      get ruhe() { return S.karte !== 0 || sys.ruhig; },                           // true: nur neu malen, wenn w.neu() gerufen wird. Spart Rechenzeit
      zeichne(g, t) {
        const b = w.b, h = w.h, y0 = kopf + (H ? 14 : 12); g.rect(0, 0, b, h, F.creme);
        if (S.karte === 0) {
          const pb = bild.b + 12, px = b - r - pb, sb = px - r - 16; let y = y0; TEXT.forEach((s, i) => { if (H && !i) return; const l = g.umbruch(sys.T(s), !H && y < y0 + bild.h + 34 ? sb : b - 2 * r); l.forEach((z, k) => { if (i === 1 && /30/.test(z)) { const a = z.indexOf('30'); g.marker(r + g.breite(z.slice(0, a)) - 2, y + 2, g.breite(z.slice(a)) + 5, zh() - 4, F.marker); } g.text(r, y, z); y += zh(); }); y += H ? 12 : 7; });
          if (H) return; g.schatten(px, y0 + 2, pb, bild.h + 28, 4); g.rect(px, y0 + 2, pb, bild.h + 28, F.tinte); g.rect(px + 1, y0 + 3, pb - 2, bild.h + 26, F.papier); g.bild(tasse(bild, sys.ruhig ? 2 : t), px + 6, y0 + 8); const cx = px + pb / 2, cy = y0 + 8 + bild.h; g.klemme(px + 6, y0 + 8, bild.b, bild.h, () => { g.vieleck([cx - 20, cy - 24, cx + 20, cy - 24, cx + 15, cy, cx - 15, cy], F.tinte); g.vieleck([cx - 18, cy - 22, cx + 18, cy - 22, cx + 13, cy - 1, cx - 13, cy - 1], F.ziegel); g.rect(cx - 17, cy - 23, 34, 3, '#071127'); g.ring(cx + 21, cy - 14, 6, F.ziegelHell, 6, 2); }); g.text(cx, y0 + bild.h + (H ? 6 : 11), sys.T(D('Kaffee', 'Coffee')), F.tinteHell, { a: .5 });
          y += H ? 2 : 0; if (y < h - w.M.knopf - zh() - 14) g.text(b - r, h - w.M.knopf - zh() - 16, 'Thomas', F.ziegel, { a: 1 });
        } else if (S.karte === 1) {
          g.text(r, y0 - 2, sys.T(D('Woran hängt es bei euch?', 'Where do things get stuck?'))); if (H) return; const y = kopf + zh() + 108; g.text(r, y, sys.T(D('Stunden je Mal', 'Hours each time'))); g.text(b - r, y, sys.T(D(`${S.stunden} Std. x ${IM_JAHR[S.oft]} ${ZEIT[S.oft].de} = ${S.stunden * IM_JAHR[S.oft]} im Jahr`, `${S.stunden} h x ${IM_JAHR[S.oft]} ${ZEIT[S.oft].en} = ${S.stunden * IM_JAHR[S.oft]} a year`)), F.ziegel, { a: 1 });
        } else g.text(r, y0 - 2, sys.T(D('Sechs Wege, je zwei Klicks', 'Six ways, two clicks each')));
      },
      maus(ev) { if (!H && S.karte === 0 && ev.x > w.b - r - bild.b - 12 && ev.y > kopf && ev.y < kopf + bild.h + 40) { if (ev.art === 'ab') sys.ton('klick'); return true; } return false; },   // Koordinaten im Fenster. true: verbraucht, der Zeiger wird zur Hand
      taste(ev) { const i = +ev.key - 1; if (S.karte !== 1 && i >= 0 && i < 3) { reiter.setze({ wert: i }); zeige(i); return true; } return false; },
      groesse() { w.neu(); }, neueSprache() { w.neu(); }, neueArgs(a) { if (a.karte !== undefined) { reiter.setze({ wert: a.karte }); zeige(a.karte); } }, klein() { }, schliesse() { },   // schliesse() kann false zurueckgeben, dann bleibt das Fenster offen
    };
  },
};
return {standard};
})();
export const {standard} = M0;
export default standard;
