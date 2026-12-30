const M1 = globalThis.SYSTEMTEILE['system/gfx.js'];
const M0 = (() => {
const {F} = M1;
const D = (de, en) => ({ de, en }), kl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, weich = x => (x = kl(x)) * x * (3 - 2 * x);
const zeile = (g, x, y, b, c = F.linie) => g.rect(x, y, b, 1, c);
const SCHRITTE = [D('Antrag', 'Request'), D('Kopie', 'Copy'), D('Ablage', 'File it'), D('Rückfrage', 'Query'), D('Warten', 'Wait'), D('Freigabe', 'Approval')], WEG = [1, 2, 3, 4];
const PAPIER = [
  { name: D('Ablauf_alt', 'Process_old'), satz: D('Sechs Schritte. Vier davon waren Warten und Weiterreichen.', 'Six steps. Four of them were waiting and passing on.'), male(g, x, y, b, h, T, t) {
    const H = g.handy, bw = (b - 34) / 2 | 0, bh = H ? 38 : 24, dy = (h - 8) / 3 | 0; SCHRITTE.forEach((s, i) => { const r = i / 2 | 0, sp = r & 1 ? 1 - i % 2 : i % 2, X = x + 8 + sp * (bw + 18), Y = y + r * dy + 2; g.rahmen(X, Y, bw, bh, F.tinteHell); g.text(X + bw / 2, Y + (bh - g.zh >> 1) + 1, T(s), F.tinte, { a: .5, w: bw - 4 }); if (i % 2 === 0) { const a = sp ? X : X + bw, e = sp ? X - 18 : X + bw + 18; g.linie(a, Y + bh / 2, e, Y + bh / 2, F.tinteHell); g.vieleck(sp ? [e, Y + bh / 2, e + 5, Y + bh / 2 - 4, e + 5, Y + bh / 2 + 4] : [e, Y + bh / 2, e - 5, Y + bh / 2 - 4, e - 5, Y + bh / 2 + 4], F.tinteHell); } else if (i < 5) { const q = X + bw / 2; g.linie(q, Y + bh, q, Y + dy, F.tinteHell); g.vieleck([q, Y + dy, q - 4, Y + dy - 5, q + 4, Y + dy - 5], F.tinteHell); }
      const k = WEG.indexOf(i), f = kl((t - .5 - k * .28) / .22); if (k >= 0 && f > 0) { g.linie(X + 3, Y + bh - 4, X + 3 + (bw - 6) * f, Y + bh - 4 - (bh - 8) * f, F.ziegel, H ? 4 : 2); if (f === 1 || t > 9) g.linie(X + 4, Y + bh - 3, X + bw - 4, Y + 6, F.ziegel); } });
  } },
  { name: D('Tabelle_final_final2', 'Sheet_final_final2'), satz: D('Spalte F bitte nicht anfassen. Keiner weiß mehr, warum.', 'Please do not touch column F. Nobody remembers why.'), male(g, x, y, b, h, T, t) {
    const n = 6, m = g.handy ? 6 : 9, zb = (b - 20) / n | 0, zh = (h - 6) / (m + 1) | 0; for (let j = 0; j <= m; j++) for (let i = 0; i < n; i++) { const X = x + 16 + i * zb, Y = y + 2 + j * zh; g.rect(X, Y, zb, zh, F.linie); g.rect(X, Y, zb - 1, zh - 1, !j ? F.sandHell : i === 5 ? '#f3cfc0' : F.papier); if (!j) g.text(X + zb / 2, Y + (zh - g.zh >> 1) + 1, 'ABCDEF'[i], F.tinteHell, { a: .5 }); else if ((i * 7 + j * 5) % 11 > 2) { const l = 6 + (i * 13 + j * 29) % (zb - 12); g.rect(X + zb - 4 - l, Y + zh / 2 - 1, l, g.handy ? 5 : 3, i === 5 ? F.ziegel : (i + j) % 7 === 3 ? F.bernsteinTief : F.tinteHell); } }
    const X = x + 16 + 5 * zb; if (t % 1.2 < .8) { g.rahmen(X - 2, y, zb + 3, zh * (m + 1) + 3, F.ziegel); g.rahmen(X - 1, y + 1, zb + 1, zh * (m + 1) + 1, F.ziegel); }
  } },
  { name: D('Protokoll_31', 'Minutes_31'), satz: D('Es blieb nicht bei einem Termin.', 'It did not stay at one meeting.'), male(g, x, y, b, h, T) {
    let Y = y + 2; for (const [a, s] of [[D('Thema', 'Topic'), D('Warum haben wir so viele Termine?', 'Why do we have so many meetings?')], [D('Beschluss', 'Decision'), D('Wir machen dazu einen Termin.', 'We will set up a meeting about it.')]]) { g.text(x + 8, Y, T(a), F.ziegel); zeile(g, x + 8, Y + g.zh - 1, b - 16); Y = g.absatz(x + 8, Y + g.zh + 2, b - 16, T(s), F.tinte) + (g.handy ? 4 : 10); }
  } },
  { name: D('Formular_17b', 'Form_17b'), satz: D('In dreifacher Ausfertigung. Die dritte hat nie jemand gelesen.', 'In triplicate. Nobody ever read the third one.'), male(g, x, y, b, h, T) {
    let Y = y + 2; for (const [a, s] of [[D('Grund', 'Reason'), D('War schon immer so', 'Always been that way')], [D('Nutzen', 'Benefit'), D('wird nachgereicht', 'to follow')]]) { g.text(x + 8, Y, T(a), F.tinteHell); g.feld(x + 8, Y + g.zh + 1, b - 16, g.zh + 6, F.papier); g.text(x + 14, Y + g.zh + 5, T(s), F.tinte, { w: b - 28 }); Y += g.zh * 2 + (g.handy ? 10 : 16); } if (h > 120) g.stempel(x + b * .6, y + h - 22, T(D('DOPPELT', 'DUPLICATE')), { c: F.ziegel, winkel: -.12, H: g.handy ? 18 : 13 });
  } },
];
const standard = {
  id: 'korb', titel: D('Ablagekorb', 'Filing tray'), kurz: D('Korb', 'Tray'), lade: 'ablage', groesse: [448, 306], mindest: [420, 290], hinweis: D('Hier liegt, was keiner mehr braucht. Fast alles.', 'What nobody needs any more. Almost.'),
  starte(sys, w) {
    const S = sys.speicher, T = sys.T, H = sys.handy; S.papier ||= [0, 1, 2, 3]; S.korb ||= []; let l = [], wahl = 0, seit = sys.zeit, wolf = null, blatt = {}; const r = 12;
    const papiere = () => S.papier.map(i => ({ i, ...PAPIER[i] })), sammle = () => { l = [...S.korb.map(id => ({ id, p: sys.eintrag(id) })).filter(e => e.p), ...papiere()]; };
    const blattSymbol = g => { g.karte(2, 1, 12, 14, { ecke: 2, c: F.cremeHell }); for (let i = 0; i < 4; i++) g.rect(4, 5 + i * 2, i === 3 ? 4 : 8, 1, F.tinteHell); };
    const liste = w.liste({ lage: (b, h) => [r, r, H ? 272 : 184, h - w.M.knopf - 34], waehlt: i => { wahl = i; seit = sys.zeit; knoepfe(); w.neu(); }, tut: i => { if (l[i]?.id) zurueck(l[i].id); } });
    const holen = w.knopf({ lage: (b, h) => [r, h - w.M.knopf - 12, H ? 230 : 126, w.M.knopf], text: D('Zurückholen', 'Bring back'), tut: () => l[wahl]?.id && zurueck(l[wahl].id), hinweis: D('Legt das Programm wieder auf die Fläche', 'Puts the program back on the desktop') });
    const leeren = w.knopf({ lage: (b, h) => [b - r - (H ? 300 : 160), h - w.M.knopf - 12, H ? 300 : 160, w.M.knopf], text: D('In den Reißwolf', 'Into the shredder'), standard: true, tut: schreddern, hinweis: D('Nimmt nur Papier. Programme bleiben liegen.', 'Paper only. Programs stay where they are.') });
    const fragen = w.knopf({ lage: (b, h) => [b - r - (H ? 300 : 160), h - w.M.knopf - 12, H ? 300 : 160, w.M.knopf], text: D('Thomas fragen', 'Ask Thomas'), standard: true, weg: true, tut: () => sys.oeffne('nachricht', { von: 'korb' }) });
    function knoepfe() { holen.aus = !l[wahl]?.id; holen.neu(); const leer = !S.papier.length || S.papierWieder; if (leeren.weg !== leer) { leeren.setze({ weg: leer }); fragen.setze({ weg: !leer }); } }
    function frisch(i = 0) { sammle(); liste.eintraege = l.map(e => ({ text: e.id ? sys.T(e.p.titel) : e.name, symbol: H ? null : e.id ? sys.symbol(e.id, 16) : blattSymbol, key: e.id ? 'korb_' + e.id + H : 'korb_blatt', c: e.id ? F.tinte : F.tinteHell })); wahl = kl(i, 0, Math.max(0, l.length - 1)); liste.wert = l.length ? wahl : -1; seit = sys.zeit; liste.neu(); knoepfe(); w.neu(); }
    function zurueck(id) { sys.holeSymbol(id); frisch(wahl); sys.ton('karte_liegt'); }
    async function schreddern() { if (wolf || !S.papier.length) return; const n = papiere(); if (sys.ruhig) return leer(); wolf = { t0: null, n, k: -1 }; leeren.setze({ aus: true }); w.neu(); }
    function leer() { wolf = null; S.papier = []; leeren.aus = false; frisch(); sys.nach(sys.ruhig ? 1 : 4.5, () => { if (S.papier.length) return; S.papier = [0]; S.papierWieder = true; if (w.W.stapel.includes(w)) { sys.ton('papier'); frisch(l.length); } }); }
    const DAUER = .72, flaeche = () => { const b = w.b, h = w.h, x = H ? 296 : 208; return [x, r, b - x - r, h - w.M.knopf - 34]; };
    const papierBild = (e, b, h) => blatt[e.i + '_' + b + '_' + h] ||= sys.bild(b, h, g => { g.karte(0, 0, b, h, { ecke: 4, c: F.papier }); g.handy = H; e.male(g, 0, 10, b, h - 20, T, 99); });
    const draht = (g, x1, y1, x2, y2) => { g.linie(x1 + 1, y1 + 1, x2 + 1, y2 + 1, '#050c1d', 2); g.linie(x1, y1, x2, y2, '#6284b4', 2); g.linie(x1, y1, x2, y2, '#c1d2e8'); };
    const korb = (g, x, y, b, h, vorn) => { const o = y + h - (H ? 62 : 48), u = y + h - 6; if (!vorn) { g.muster(x + 6, u - 2, b - 4, 8, 'raster', F.sandTief); for (let i = 0; i <= 12; i++) { const X = x + 14 + (b - 28) * i / 12; draht(g, X, o - 10, X, u - 8); } draht(g, x + 14, o - 10, x + b - 14, o - 10); draht(g, x + 14, o - 10, x, o); draht(g, x + b - 14, o - 10, x + b - 2, o); return; }
      const n = Math.round(b / 17); for (let i = 0; i <= n; i++) { const X = x + (b - 2) * i / n, X2 = x + 6 + (b - 14) * i / n; draht(g, X, o, X2, u); } for (const f of [.36, .7]) draht(g, x + 6 * f, o + (u - o) * f, x + b - 2 - 6 * f, o + (u - o) * f); g.rect(x - 2, o - 2, b + 3, 5, F.tinte); g.rect(x - 1, o - 1, b + 1, 3, '#8dabd3'); g.rect(x - 1, o - 1, b + 1, 1, '#e1eaf5'); g.rect(x + 4, u, b - 10, 3, F.tinte); g.rect(x + 5, u, b - 12, 1, '#8dabd3');
      const q = T(D('ABLAGE', 'OLD FILES')), m = g.breite(q) + 18; g.rect(x + b / 2 - m / 2, o + (u - o) / 2 - g.zh / 2 - 1, m, g.zh + 3, F.tinte); g.rect(x + b / 2 - m / 2 + 1, o + (u - o) / 2 - g.zh / 2, m - 2, g.zh + 1, F.messing); g.text(x + b / 2, o + (u - o) / 2 - g.zh / 2 + 1, q, F.tinte, { a: .5 }); };
    frisch();
    return {
      neueArgs() { frisch(wahl); }, neueSprache() { blatt = {}; frisch(wahl); }, get ruhe() { return !wolf && (sys.ruhig || !l[wahl] || l[wahl].id ? true : l[wahl].i === 1 ? false : sys.zeit - seit > 2.2); },
      zeichne(g) {
        const t = sys.zeit, [x, y, b, h] = flaeche(), e = l[wahl]; g.rect(0, 0, g.b, g.h, F.creme); g.klemme(x - 4, 0, b + 8, y + h + 6, () => {
          if (wolf) { wolf.t0 ??= t; const u = (t - wolf.t0) / DAUER, k = Math.floor(u); if (k !== wolf.k) { wolf.k = k; if (k < wolf.n.length) sys.ton('reisswolf'); } if (k >= wolf.n.length + .6) return leer(); const sy = y + h * .5 | 0, sh = H ? 62 : 46, pb = b * .66 | 0, ph = h * .62 | 0, px = x + (b - pb) / 2 | 0, zitter = k < wolf.n.length ? (t * 40 | 0) % 2 : 0;
            wolf.n.forEach((e, i) => { const f = u - i, q = papierBild(e, pb, ph), N = 16; if (f < 0) { if (f > -1) g.klemme(x, 0, b, sy + 4, () => g.bild(q, px, sy - ph - 4 + weich(-f) * -ph * .4)); return; } const rein = kl(f) * (ph + 6), Y = sy - ph + rein; if (f < 1) g.klemme(x, 0, b, sy + 4, () => g.bild(q, px, Y)); const faellt = f > 1 ? (f - 1) ** 2 * 150 : 0, l0 = Math.min(ph, rein); if (faellt < h) for (let s = 0; s < N; s++) { const sb = pb / N, off = Math.sin(s * 2.1 + t * 7) * (1 + l0 * .025) + (s - N / 2) * l0 * .012, X = px + s * sb + off + 1, top = sy + sh - 8 + faellt * (1 + (s * 5 % 7) * .09), L = l0 * (1 - (s * 3 % 5) * .03); if (L > 1) g.ctx.drawImage(q.canvas, s * sb | 0, Math.max(0, ph - L), Math.ceil(sb) - 1, L, X | 0, top | 0, Math.ceil(sb) - 1, L); } });
            g.muster(x + 12, sy + 6, b - 14, sh, 'raster', F.tinte); g.metall(x + 4 + zitter, sy, b - 12, sh, { hoch: false }); g.rahmen(x + 4 + zitter, sy, b - 12, sh, F.tinte); g.rect(x + 5 + zitter, sy + 1, b - 14, 1, F.metallHell); g.rect(px - 8 + zitter, sy + 3, pb + 16, 6, F.schwarz); g.rect(px - 8 + zitter, sy + 9, pb + 16, 1, F.metallHell); g.schraube(x + 12 + zitter, sy + sh - 9, 3, .7); g.schraube(x + b - 16 + zitter, sy + sh - 9, 3, 2.2); g.lampe(x + b - 34 + zitter, sy + sh - 17, k < wolf.n.length); g.text(x + b / 2 - 4, sy + 14 + (sh - 14 - g.zh >> 1), T(D('REISSWOLF', 'SHREDDER')), F.bernsteinHell, { a: .5 }); return; }
          const frei = H && e && !e.id; if (!frei) korb(g, x, y, b, h, false); if (!e) { const s = T(D('Leer. Fühlt sich gut an, oder?', 'Empty. Feels good, does it not?')); g.absatz(x + 10, y + h * .3, b - 20, s, F.tinteHell); }
          else if (e.id) { const n = H ? 128 : 96; g.muster(x + b / 2 - n / 2 + 8, y + 18, n, n, 'viertel', F.sandTief); g.bild(blatt[e.id] ||= sys.bild(32, 32, q => sys.symbol(e.id, 32)(q)), x + (b - n) / 2 | 0, y + 8, n, n); const s = T(sys.sagt(e.id)); g.absatz(x + 8, y + n + 18, b - 16, s, F.tinte); }
          else { const u = kl((t - seit) / .22), auf = sys.ruhig ? 0 : (1 - u) ** 3 * -h * .5, pb = b - (H ? 20 : 26), px = x + (b - pb) / 2 | 0, th = g.umbruch(T(e.satz), pb - 20).length * (H ? 30 : 18), ph = h - 6; g.schatten(px, y + auf, pb, ph, 4); g.karte(px, y + auf, pb, ph, { ecke: 5, c: F.papier }); g.versetzt(0, auf, () => { const u = h - (H ? 6 : 48) - th; e.male(g, px + 4, y + 10, pb - 8, u - (H ? 18 : 30), T, sys.ruhig ? 99 : t - seit); g.absatz(px + 11, y + u - 10, pb - 20, T(e.satz), F.tinteHell); }); }
          if (!frei) korb(g, x, y, b, h, true);
        });
      },
    };
  },
};
return {standard};
})();
export const {standard} = M0;
export default standard;
