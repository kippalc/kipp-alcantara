const M0 = (() => {
const D = (de, en) => ({ de, en }), kl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, TAU = Math.PI * 2, SCHRIFT = 'Bahnschrift,"DIN Alternate","Arial Narrow",sans-serif', blatt = (b, h, o) => { const c = document.createElement('canvas'); c.width = b; c.height = h; return c.getContext('2d', o); };
const wie = c => ({ alpha: false, willReadFrequently: !!c.getContextAttributes?.().willReadFrequently });
const BEISPIEL = D('Beispieldaten, frei erfunden', 'Sample data, entirely made up');
const KANAELE = [
  { film: null, art: 'schnee', licht: [.9, .97, 1.13], titel: D('Kein Sender', 'No signal'), dauer: 0, ut: [] },
  { film: null, art: 'testbild', licht: [.757, .597, .471], titel: D('Testbild', 'Test card'), dauer: 0, ut: [] },
  { film: 'tv_wetter', licht: [1.751, 1.212, .587], titel: D('Wetter für Werke', 'Weather for factories'), dauer: 10, beispiel: [2.2, 8.4], ut: [[.2, 2.0, D('Das Wetter für die Werke.', 'The weather for our factories.')], [2.3, 5.1, D('Über Werk B gehen Pakete nieder.', 'Parcels are falling over plant B.')], [5.4, 8.2, D('Dagegen hilft: früher buchen.', 'What helps: booking earlier.')]] },
  { film: 'tv_zeitlupe', licht: [.833, .762, .364], titel: D('Sport', 'Sport'), dauer: 10, ut: [[2.4, 3.9, D('Tor.', 'Goal.')], [5.3, 7.1, D('Und noch einmal in Zeitlupe?', 'And again in slow motion?')], [7.6, 9.5, D('Nein. Zweimal dasselbe Bild.', 'No. The same picture twice.')]] },
  { film: 'tv_hoerspiel', licht: [1.234, .488, .197], titel: D('Hörspiel', 'Radio play'), dauer: 8, ut: [[.2, 2.8, D('Gesucht: klingt wie ein Pferd.', 'Wanted: sounds like a horse.')], [3.2, 5.1, D('Gefunden: zwei Nussschalen.', 'Found: two nutshells.')], [5.4, 7.6, D('Es zählt, was gemeint ist.', 'What counts is what you mean.')]] },
  { film: 'tv_trick', licht: [1.778, 1.105, .488], titel: D('Trickfilm', 'Cartoon'), dauer: 8, ut: [[.2, 2.6, D('96 Bewegungen, Blatt für Blatt.', '96 moves, sheet by sheet.')], [3.4, 5.1, D('Oder eine Taste.', 'Or one button.')], [5.4, 7.5, D('Feierabend.', 'Time to go home.')]] },
  { film: 'tv_schule', licht: [1.279, .833, .25], titel: D('Schulfernsehen', 'School programme'), dauer: 8, ut: [[.2, 2.6, D('Wie geht das eigentlich?', 'So how does this work?')], [2.9, 5.2, D('Ein kleines Rad dreht ein großes.', 'A small gear turns a big one.')], [5.4, 7.7, D('Man muss nur wissen, welches.', 'You just need to know which.')]] },
];
const FLOCKEN = new Map(), FX = 64, FY = 48;
function flocken(b, h, o) {
  const n = b + 'x' + h + !!o.willReadFrequently; if (FLOCKEN.has(n)) return FLOCKEN.get(n); const L = [0, 1, 2, 3].map(k => {
    const B = b + FX, H = h + FY, x = blatt(B, H, o), bild = x.createImageData(B, H), d = new Uint32Array(bild.data.buffer); let s = 2654435761 * (k + 1) | 1;
    for (let y = 0, o = 0; y < H; y++) { const q = y & 1 ? .82 : 1; for (let i = 0; i < B;) { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; const v = Math.min(255, ((s >>> 8 & 255) ** 2 / 255 * .72 + 16) * q) | 0, f = 0xff000000 | Math.min(255, v * 1.04) << 16 | v << 8 | v * .96; for (let m = 1 + (s >>> 28 & 3); m-- && i < B; i++) d[o++] = f; } }
    x.putImageData(bild, 0, 0); return x.canvas; }); FLOCKEN.set(n, L); return L;
}
function schnee(c, b, h, t = 0) {
  const L = flocken(b, h, wie(c)), z = Math.abs(Math.sin((t * 25 | 0) * 12.9898) * 43758.5453), k = z * 8 % 4 | 0; c.drawImage(L[k], -(z * 977 % FX | 0), -(z * 313 % (FY / 2) | 0) * 2);      // senkrecht immer um gerade Zeilen, sonst flimmert der Zeilensprung
  const y = (t * 41 % 140 / 100 - .2) * h, r = h * .2, v = c.createLinearGradient(0, y - r, 0, y + r); v.addColorStop(0, '#000000'); v.addColorStop(.5, '#505050'); v.addColorStop(1, '#000000'); c.globalCompositeOperation = 'color-dodge'; c.fillStyle = v; c.fillRect(0, y - r, b, r * 2); c.globalCompositeOperation = 'source-over';
}
const BALKEN = ['#eadfc6', '#e3992b', '#9cbc5e', '#5b7638', '#7d93bd', '#b3432b', '#33456b', '#1d2230'], FEST = new Map();
function fest(b, h, o) {                                            // was sich nie bewegt, und die Scheibe mit den Balken, je Groesse einmal
  const n = b + 'x' + h + !!o.willReadFrequently; if (FEST.has(n)) return FEST.get(n); const k = b / 320, c = blatt(b, h, o), s = blatt(Math.ceil(70 * k), Math.ceil(70 * k), { ...o, alpha: true }), X = x => Math.round(x * k), F = (f, x, y, w, q) => { c.fillStyle = f; c.fillRect(X(x), X(y), X(x + w) - X(x), X(y + q) - X(y)); }, m = Math.max(1, k | 0);
  F('#2b2622', 0, 0, 320, 240); c.fillStyle = '#4d443b'; for (let i = 0; i <= 16; i++) c.fillRect(X(i * 20), 0, m, h); for (let i = 0; i <= 12; i++) c.fillRect(0, X(i * 20), b, m); F('#c9b792', 20, 40, 280, 130); F('#1d2230', 24, 44, 272, 122);
  for (let i = 0; i < 11; i++) { const v = Math.round(i / 10 * 255).toString(16).padStart(2, '0'); F('#' + v + v + v, 20 + i * 280 / 11, 178, 280 / 11 + .5, 16); } for (let i = 0; i < 70; i++) F(i & 1 ? '#f7f0de' : '#0b0908', 20 + (i < 24 ? i * 4 : i < 48 ? 96 + (i - 24) * 3 : 168 + (i - 48) * 2), 198, i < 24 ? 4 : i < 48 ? 3 : 2, 12);
  s.scale(k, k); s.translate(35, 35); for (let i = 0; i < 8; i++) { s.beginPath(); s.moveTo(0, 0); s.arc(0, 0, 34, i / 8 * TAU, (i + 1) / 8 * TAU + .01); s.fillStyle = BALKEN[i]; s.fill(); } for (const [r, f] of [[13, '#f7f0de'], [8.5, '#1d2230']]) { s.beginPath(); s.arc(0, 0, r, 0, TAU); s.fillStyle = f; s.fill(); } s.fillStyle = '#f7f0de'; for (let i = 0; i < 6; i++) { s.rotate(TAU / 6); s.fillRect(5, -1.5, 5, 3); }
  const E = [c.canvas, s.canvas]; FEST.set(n, E); return E;
}
function testbild(c, b, h, t = 0) {
  const k = b / 320, [grund, scheibe] = fest(b, h, wie(c)), links = 1 - (t / 240 + .38) % 1; c.drawImage(grund, 0, 0);
  for (const [mx, voll, w] of [[92, links, .35], [228, 1 - links, 1.1]]) { const r = 34 + 20 * Math.sqrt(voll); c.beginPath(); c.arc(mx * k, 105 * k, r * k, 0, TAU); c.fillStyle = '#6a371c'; c.fill(); c.strokeStyle = '#a8673a'; c.lineWidth = 1.2 * k; c.stroke(); c.save(); c.translate(mx * k, 105 * k); c.rotate(w - t * 44 / r); c.drawImage(scheibe, -35 * k, -35 * k, 70 * k, 70 * k); c.restore(); }
  c.fillStyle = '#e3992b'; c.fillRect(Math.round((256 - Math.sin(t * 1.3) * 38) * k), Math.round(198 * k), Math.round(6 * k), Math.round(12 * k));
}
function untertitel(kanal, t, sprache) { const K = KANAELE[kanal]; if (!K?.dauer) return { text: '', beispiel: '' }; const q = t % K.dauer, u = K.ut.find(([a, b]) => q >= a && q < b), s = o => o[sprache] ?? o.de; return { text: u ? s(u[2]) : '', beispiel: K.beispiel && q >= K.beispiel[0] && q < K.beispiel[1] ? s(BEISPIEL) : '' }; }
function empfaenger(canvas, { weg = 'system/filme/', sprache = () => 'de', ruhig = () => false } = {}) {
  const c = canvas.getContext('2d', { alpha: false }), B = canvas.width, H = canvas.height, N = KANAELE.length, V = new Map(), gesehen = {}, S = { breit: 1, hoch: 1, hell: 1, vb: 0, vh: 0, vl: 0, blitz: 0, n: 0, an: true }, L = { farbe: [1, 1, 1], staerke: 1 }; let um = -9, da = -9, zuletzt = '', laeuft = null, nr = 1, jetzt = 0, wache = 0, sah = 0, zwischen = null;
  const leuchtet = () => E.an && !E.dunkel, sekunde = () => performance.now() / 1000;
  const film = n => { let v = V.get(n); if (v) return v; v = Object.assign(document.createElement('video'), { crossOrigin: 'anonymous', muted: true, loop: true, playsInline: true, preload: 'auto' }); v.addEventListener('error', () => { v.fehlt = true; }); v.src = weg + n + '.mp4'; V.set(n, v); return v; };
  const spiele = v => { if (laeuft !== v) { laeuft?.pause(); laeuft = v; } if (v && !v.fehlt && !ruhig() && v.paused && !v.wartet) { v.wartet = true; v.play().catch(() => { }).finally(() => { v.wartet = false; if (laeuft !== v) v.pause(); }); } if (v && !wache) wache = setInterval(() => { if (sekunde() - sah > .5) E.halte(); }, 250); };
  const satz = (x, s, y, px, f, k) => { x.font = `600 ${px * k | 0}px ${SCHRIFT}`; const zu = 304 * k / x.measureText(s).width; if (zu < 1) x.font = `600 ${px * k * zu | 0}px ${SCHRIFT}`; x.textAlign = 'center'; x.lineJoin = 'round'; x.lineWidth = 4.5 * k; x.strokeStyle = '#040917'; x.strokeText(s, 160 * k, y * k); x.fillStyle = f; x.fillText(s, 160 * k, y * k); x.textAlign = 'left'; };
  const stelle = v => { if (!ruhig()) return v.currentTime; const u = KANAELE[E.kanal].ut, q = u[Math.floor(Math.max(0, jetzt - um) / 4) % u.length], s = (q[0] + q[1]) / 2; if (!v.seeking && v.readyState >= 1 && Math.abs(v.currentTime - s) > .15) v.currentTime = s; return v.currentTime; };
  function fang(x, b, h, e) {
    if (!zwischen || zwischen.canvas.width !== b) zwischen = blatt(b, h, { alpha: false }); zwischen.drawImage(x.canvas, 0, 0); const r = 1 - e, k = b / 320, roll = Math.round(h * .82 * r ** 3), dicke = 4 * k; x.fillStyle = '#06080c'; x.fillRect(0, 0, b, h);
    for (let y = 0; y < h; y += dicke) { const s = (y + roll) % (h + 14 * k); if (s > h - dicke) continue; const dx = (Math.sin(y / k * .043 + jetzt * 31) * 24 + Math.sin(y / k * .31 - jetzt * 57) * 7) * r * r * k; x.drawImage(zwischen.canvas, 0, s, b, dicke, dx, y, b, dicke); }
  }
  const E = {
    canvas, kanal: 1, an: true, dunkel: false, KANAELE: N, namen: () => KANAELE.map(q => q.titel[sprache()] ?? q.titel.de), beispiel: () => KANAELE[E.kanal].beispiel ? BEISPIEL[sprache()] ?? BEISPIEL.de : '',
    schalte(n) { n = (n % N + N) % N; if (n === E.kanal) return; E.kanal = n; um = sekunde(); da = Infinity; const f = KANAELE[n].film; if (f && V.get(f)?.fehlt) V.delete(f); for (const [q, v] of V) if (q !== f && q !== KANAELE[(n + 1) % N].film) { if (laeuft === v) laeuft = null; v.pause(); v.removeAttribute('src'); v.load(); V.delete(q); } E.vorab(n + 1); },
    netz(an = !E.an) { if (an === E.an) return; E.an = an; E.strahl(); if (an) { um = sekunde(); da = Infinity; } },
    vorab(n) { const f = KANAELE[(n % N + N) % N].film; if (f && !V.has(f)) film(f); },
    halte() { laeuft?.pause(); laeuft = null; clearInterval(wache); wache = 0; }, laeuft: () => laeuft ? KANAELE[E.kanal].film : '', fehlt: () => !!V.get(KANAELE[E.kanal].film)?.fehlt, stelle: () => laeuft?.currentTime || 0, zerstoere() { E.halte(); for (const v of V.values()) { v.removeAttribute('src'); v.load(); } V.clear(); },
    tick(t, wer = 'raum') {
      jetzt = sah = sekunde(); const K = KANAELE[E.kanal], hell = leuchtet(); if (hell !== S.an) { S.an = hell; if (hell && um < jetzt - .05) { um = jetzt; da = Infinity; } if (hell) { S.hoch = .004; S.breit = .5; S.hell = 0; S.vh = S.vb = S.vl = 0; S.blitz = .9; } else S.blitz = 1; }
      if (!hell) spiele(null);                                  // das letzte Bild bleibt stehen, die Roehre laesst es zusammenfallen
      else {
        const v = K.film ? film(K.film) : null, stumm = ruhig(), s = jetzt - um, da0 = da <= jetzt, bereit = !v || !v.fehlt && (v.readyState >= 2 || v.seeking && da0); spiele(v); if (da === Infinity && bereit && s > (stumm ? .12 : .3)) da = jetzt; const steht = da <= jetzt && bereit, T = v && bereit ? stelle(v) : 0, sucht = v && steht && v.readyState < 2, U = v && steht ? untertitel(E.kanal, T, sprache()) : null, e = stumm ? 1 : kl((jetzt - da) / .6), schneit = K.art === 'schnee' || !steht;
        const neu = [E.kanal, schneit ? stumm ? 's' : 's' + Math.floor(jetzt * 25) : e < 1 ? 'f' + Math.floor(jetzt * 25) : v ? Math.floor(T * 12) : stumm ? 0 : Math.floor(jetzt * 12), U && U.text + U.beispiel, s < 2.6].join(); if (neu !== zuletzt && !sucht) { zuletzt = neu; Object.assign(E.was, { K, v, schneit, U, e, kasten: s < 2.6, t: stumm ? 0 : jetzt }); E.bild(c, B, H); nr++; }
      } if (gesehen[wer] === nr) return false; gesehen[wer] = nr; return true;
    },
    was: { K: KANAELE[1], v: null, schneit: false, U: null, e: 1, kasten: false, t: 0 },
    bild(x, b, h) {
      const { K, v, schneit, U, e, kasten, t } = E.was, k = b / 320; if (schneit) schnee(x, b, h, ruhig() ? 1 : t); else if (v) x.drawImage(v, 0, 0, b, h); else testbild(x, b, h, t); if (!schneit && e < 1) fang(x, b, h, e);
      if (U?.text) satz(x, U.text, 222, 21, '#f7f0de', k); if (U?.beispiel) satz(x, U.beispiel, 24, 17, '#eadfc6', k); if (kasten) { x.fillStyle = '#040917'; x.fillRect(270 * k, 34 * k, 34 * k, 34 * k); x.font = `700 ${26 * k | 0}px ${SCHRIFT}`; x.fillStyle = '#9cbc5e'; x.textAlign = 'center'; x.fillText('' + (E.kanal + 1), 287 * k, 60 * k); x.textAlign = 'left'; }
    },
    strahl() {
      const n = sekunde(), dt = Math.min(n - S.n, 2), an = leuchtet(); S.n = n; if (dt <= 0) return S; const f = (x, v, w, z) => { const a = S[x] - z, q = S[v] + w * a, g = Math.exp(-w * dt); S[x] = z + (a + q * dt) * g; S[v] = (q - w * (a + q * dt)) * g; }, r = ruhig();
      if (r) { S.hoch = S.breit = 1; S.blitz = 0; f('hell', 'vl', 14, an ? 1 : 0); return S; } f('hoch', 'vh', an ? 15 : 27, an ? 1 : .003); f('breit', 'vb', an ? 20 : 10, an ? 1 : .010); f('hell', 'vl', an ? 5.5 : 9, an ? 1 : 0); S.blitz *= Math.exp(-dt * (an ? 5 : 1.7)); if (S.blitz < .003) S.blitz = 0; return S;
    },
    linie() { return S.blitz * (S.an ? 1 - kl((S.hoch - .25) / .7) : 1); }, dunkelt: () => S.hell < .004 && !S.blitz,
    licht() {                                                   // Schein ins Zimmer. Die Mittelfarbe je Sender steht oben (reste_fernseher/mittelfarben.py): Sie aendert sich in keinem der Filme, und ein Film, den man zur Laufzeit ausliest, haelt den Grafikkartentakt an
      const { schneit, K } = E.was, z = (schneit ? KANAELE[0] : K).licht, g = Math.max(.02, z[0] * .3 + z[1] * .59 + z[2] * .11), zit = ruhig() ? 1 : 1 + (schneit ? .10 : K.film ? .03 : .012) * Math.sin(jetzt * 71) * Math.sin(jetzt * 23); for (let i = 0; i < 3; i++) L.farbe[i] += (kl(z[i] / g, .4, 2) - L.farbe[i]) * .25; L.staerke += (kl(g, .25, 1.5) * zit * kl(S.hell) * kl(S.hoch * 1.4) - L.staerke) * .35; return L;
    },
  }; return E;
}
return {BEISPIEL, KANAELE, schnee, testbild, untertitel, empfaenger};
})();
export const {BEISPIEL, KANAELE, schnee, testbild, untertitel, empfaenger} = M0;
