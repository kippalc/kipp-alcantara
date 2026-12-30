const M1 = globalThis.SYSTEMTEILE['system/gfx.js'];
const M0 = (() => {
const {F, misch} = M1;
const D = (de, en) => ({ de, en }), TASTEN = [['7', '8', '9', '÷', 'C'], ['4', '5', '6', '×', '←'], ['1', '2', '3', '-', '%'], ['0', '00', ',', '+', '=']];
const standard = {
  id: 'rechner', titel: D('Rechenblock', 'Calculator'), kurz: D('Rechnen', 'Sums'), lade: 'werkzeuge', groesse: [386, 330], groesseFest: true, einmalig: true,
  starte(sys, w, args) {
    const { T } = sys, H = sys.handy, S = sys.speicher.rechner ||= { streifen: [], zahl: '0', summe: null, op: '', frisch: true }, komma = () => sys.sprache === 'de' ? ',' : '.'; let roll = 1, gedr = null, t0 = -9, laut = 0;
    const zeig = v => { if (!isFinite(v)) return '-'; const a = Math.abs(v); return a >= 1e13 || a && a < 1e-6 ? v.toExponential(5).replace('.', komma()) : (+v.toPrecision(12)).toLocaleString(sys.sprache === 'de' ? 'de-DE' : 'en-GB', { maximumFractionDigits: 8 }); }, wert = () => +S.zahl.replace(',', '.') || 0, rechne = (a, b, o) => o === '+' ? a + b : o === '-' ? a - b : o === '×' ? a * b : o === '÷' ? a / b : b;
    const druck = (s, z, rot) => { S.streifen.push({ s, z, rot }); if (S.streifen.length > 60) S.streifen.shift(); roll = 0; t0 = sys.zeit; sys.ton('druck'); w.neu(); };
    function tippe(k) {
      laut = sys.zeit; if (k === '.') k = ','; if (k === '*' || k === 'x') k = '×'; if (k === '/' || k === ':') k = '÷'; if (k === 'Enter') k = '='; if (k === 'Backspace') k = '←'; if (k === 'Delete' || k === 'c') k = 'C'; if (!TASTEN.flat().includes(k)) return false; gedr = { k, t: sys.zeit }; sys.ton('taste_ab'); sys.nach(.12, () => w.neu());
      if (/^\d+$/.test(k)) { if (S.frisch) { S.zahl = ''; S.frisch = false; } if (S.zahl.replace(/\D/g, '').length < 12) S.zahl = (S.zahl + k).replace(/^0+(?=\d)/, ''); } else if (k === ',') { if (S.frisch) { S.zahl = '0'; S.frisch = false; } if (!S.zahl.includes(',')) S.zahl += ','; }
      else if (k === '←') { S.zahl = S.frisch ? '0' : S.zahl.slice(0, -1) || '0'; } else if (k === 'C') { if (S.zahl === '0' && S.op === '') S.streifen = []; S.zahl = '0'; S.summe = null; S.op = ''; S.frisch = true; sys.ton('papier'); }
      else if (k === '%') { const v = S.summe !== null && '+-'.includes(S.op) && S.op ? S.summe * wert() / 100 : wert() / 100; S.zahl = ('' + +v.toPrecision(12)).replace('.', ','); }
      else { const v = wert(); if (k === '=') { if (S.op) { druck(zeig(v), S.op); S.summe = rechne(S.summe, v, S.op); if (!isFinite(S.summe)) { druck(T(D('geht nicht auf', 'cannot divide')), '', true); S.summe = null; S.zahl = '0'; } else { druck(zeig(S.summe), '=', true); S.zahl = ('' + +S.summe.toPrecision(12)).replace('.', ','); } S.op = ''; S.summe = null; } S.frisch = true; } else { if (S.op && !S.frisch) { druck(zeig(v), S.op); S.summe = rechne(S.summe, v, S.op); } else if (!S.op) { S.summe = v; druck(zeig(v), ''); } S.op = k; S.frisch = true; S.zahl = ('' + +(S.summe ?? 0).toPrecision(12)).replace('.', ','); if (!isFinite(S.summe)) { S.summe = null; S.op = ''; S.zahl = '0'; } } }
      w.neu(); return true;
    }
    const kx = H ? 268 : 158, tb = H ? 68 : 38, th = H ? 58 : 38, ky = () => w.h - 4 * (th + 6) - 8, feld = (i, j) => [kx + i * (tb + 5), ky() + j * (th + 6), tb, th], bei = (x, y) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { const [a, b, c, d] = feld(i, j); if (x >= a && x < a + c && y >= b && y < b + d) return TASTEN[j][i]; } return null; };
    w.knopf({ lage: (b, h) => H ? [16, h - 60, 230, 52] : [12, h - w.M.knopf - 10, 132, w.M.knopf], text: D('Streifen drucken', 'Print the tape'), tut: () => { if (S.streifen.length) sys.drucke(T(D('Rechenblock', 'Calculator')), S.streifen.map(z => (vorn(z.z) || ' ').padEnd(3) + z.s.padStart(18))); else sys.ton('piep'); } });
    function zeichen(g, k, x, y) { const h = H ? 24 : 16, d = H ? 4 : 3, r = H ? 9 : 6, q = Math.round; if (k === '÷') { g.rect(x - r, y - d / 2, 2 * r, d, F.tinte); for (const e of [-1, 1]) g.scheibe(q(x), q(y + e * r * .95), d * .65, F.tinte); } else if (k === '←') { g.linie(q(x - r), q(y), q(x + r), q(y), F.tinte, d); g.linie(q(x - r), q(y), q(x - r * .1), q(y - r * .8), F.tinte, d); g.linie(q(x - r), q(y), q(x - r * .1), q(y + r * .8), F.tinte, d); } else g.gross(x, q(y - h / 2), k === ',' ? komma() : k, F.tinte, { H: h, d, a: .5 }); }
    const vorn = z => z === '÷' ? ':' : z;
    if (args.zeig) for (const k of args.zeig) tippe(k);
    return {
      get ruhe() { return roll >= 1 && sys.zeit - (gedr?.t ?? -9) > .15; },
      zeichne(g) {
        const b = w.b, h = w.h, py = H ? h - 70 : h - 56, px = H ? 22 : 18, pb = H ? 218 : 120; roll = sys.ruhig ? 1 : Math.min(1, (sys.zeit - t0) / .16); g.metall(0, 0, b, h); g.schraube(b - 10, h - 10, 4, .4);
        const zh = H ? 30 : 18; g.muster(px + 4, 4, pb, py - 2, 'raster', F.schwarz); g.rect(px, 0, pb, py, F.papier); g.rect(px, 0, 1, py, F.sand); g.rect(px + pb - 1, 0, 1, py, F.sand); g.klemme(px, 0, pb, py, () => { const l = S.streifen, v = Math.round((1 - roll) * zh); for (let i = 0; i < l.length; i++) { const z = l[l.length - 1 - i], y = py - 10 - (i + 1) * zh + v; if (y < -zh) break; const c = z.rot ? F.ziegel : F.tinte; g.text(px + 6, y, vorn(z.z), c); g.text(px + pb - 7, y, g.kuerze(z.s, pb - 30), c, { a: 1 }); if (z.z === '=') g.rect(px + 22, y - 1, pb - 28, 1, F.tinte); } }); for (let y = 5; y < py; y += 11) { g.pkt(px + 2, y, F.sandTief); g.pkt(px + pb - 3, y, F.sandTief); } g.rect(px - 8, py - 4, pb + 16, 8, F.schwarz); g.rect(px - 8, py + 4, pb + 16, 1, F.metallHell); if (roll < 1) g.rect(px + 4 + (pb - 16) * roll, py - 9, 8, 5, F.metallHell);
        const az = H ? 50 : 62, ab = b - kx - (H ? 14 : 14); g.rect(kx - 2, 12, ab + 4, az, F.schwarz); g.rahmen(kx - 3, 11, ab + 6, az + 2, F.metallHell); g.muster(kx - 2, 12, ab + 4, az, 'viertel', '#071127'); let s = S.zahl.replace(/(\d+)(,?)(.*)/, (_, a, k, r) => a.replace(/\B(?=(\d{3})+$)/g, '\u2009') + k + r).replace(/\u2009/g, ' '); const nackt = S.zahl.replace('e', ''), zi = nackt.length > 10 ? (H ? 26 : 22) : H ? 36 : 34, zb = Math.round(zi * .55) + 3, bz = [...nackt].reduce((a, q) => a + (q === ',' || q === '.' ? Math.max(2, zi * .13 | 0) + 3 : zb), 0); g.ziffern(kx + ab - 8 - bz, 12 + (az - zi) / 2, nackt, { h: zi }); if (S.op) g.text(kx + 6, 14, vorn(S.op), F.bernsteinHell);
        for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { const k = TASTEN[j][i], [x, y, B, HH] = feld(i, j), an = gedr?.k === k && sys.zeit - gedr.t < .12, op = i > 2; g.taste(x, y, B, HH, '', { an, c: k === '=' ? F.bernstein : k === 'C' ? F.blauHell : op ? F.sand : F.cremeHell }); zeichen(g, k, x + B / 2, y + (HH - 3) / 2 + (an ? 2 : 0)); }
      },
      maus(ev) { const k = bei(ev.x, ev.y); w.zeiger(k ? 'hand' : ''); if (k && ev.art === 'ab') tippe(k); return !!k; }, taste(ev) { if (ev.ctrlKey || ev.metaKey) return false; return tippe(ev.key); }, neueSprache() { w.neu(); },
    };
  },
};
return {standard};
})();
export const {standard} = M0;
export default standard;
