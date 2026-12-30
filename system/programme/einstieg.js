const M1 = globalThis.SYSTEMTEILE['system/gfx.js'];
const M0 = (() => {
const {raster, blaulicht} = M1;
const D = (de, en) => ({ de, en }), kl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mi = (a, b, t) => a + (b - a) * t, weich = x => (x = kl(x)) * x * (3 - 2 * x), aus3 = x => 1 - (1 - kl(x)) ** 3, ueber = x => { x = kl(x) - 1; return 1 + 2.4 * x * x * x + 1.4 * x * x; };
const TEXT = {
  ort: D('Eine Analyse in der Finanzabteilung eines internationalen Industrieunternehmens', 'One analysis in the finance department of an international industrial company'), person: D('Eine Person.', 'One person.'), woche: D('Eine Woche.', 'One week.'), jetzt: D('Jetzt: 30 Minuten.', 'Now: 30 minutes.'), unter: D('mit einem Werkzeug von Thomas Kipp Alcantara', 'with a tool by Thomas Kipp Alcantara'), zeilen: D('über 70 Millionen Datenzeilen', 'over 70 million rows of data'),
  bericht: [D('Dazu der Bericht:', 'Plus the report:'), D('wo sich Geld sparen lässt.', 'where money can be saved.')], beispiel: D('Beispieldaten, frei erfunden', 'Sample data, entirely made up'), wer: D('Optimierung und KI für Firmen.', 'Optimisation and AI for companies.'), frage: D('Woran hängt es bei euch?', 'Where do things get stuck?'), bank: D('Zum Schreibtisch', 'To the desk'), weiter: D('Klick: überspringen', 'Click: skip'), tipp: D('Tippen: überspringen', 'Tap: skip'),
  tage: [D('MO', 'MON'), D('DI', 'TUE'), D('MI', 'WED'), D('DO', 'THU'), D('FR', 'FRI')],
};
const VORSPANN = {
  margin: { name: 'Margin Intelligence', satz: D('Eine Person, eine Woche. Jetzt 30 Minuten.', 'One person, one week. Now 30 minutes.'), ab: 3.1, ton: [[.95, 'papier'], [1.3, 'karte'], [1.6, 'karte'], [1.9, 'papier'], [2.2, 'karte'], [2.5, 'karte'], [2.9, 'karte_liegt'], [3.55, 'druck'], [3.72, 'druck'], [4.05, 'stempel']] },
  freeze: { name: 'FreezeFramesFinder', satz: D('Findet doppelte Bilder in fertigen Videos.', 'Finds duplicate frames in finished videos.'), ab: 2.2, ton: [[.05, 'seek'], [.6, 'seek'], [1.42, 'taste_ab'], [1.6, 'piep'], [2.45, 'wusch'], [2.85, 'rast'], [3.05, 'klick']] },
  oneclick: { name: 'OneClick Motion', satz: D('96 Animationen, jede mit einem Klick.', '96 animations, one click each.'), ab: 2.3, ton: [[.82, 'taste_ab'], [.9, 'relais'], [1.1, 'rast'], [1.3, 'rast'], [1.5, 'rast'], [1.7, 'rast'], [1.95, 'karte_liegt']] },
  cuelaro: { name: 'Cuelaro', satz: D('Findet Klänge nach ihrer Bedeutung.', 'Finds sounds by their meaning.'), ab: 1.6, ton: [[.45, 'sand'], [2.05, 'sand']] },
  kippscan: { name: 'KippScan', satz: D('Erkennt Sammelkarten über die Kamera.', 'Recognises trading cards through the camera.'), ab: 2.5, ton: [[.1, 'karte'], [.3, 'karte'], [.72, 'seek'], [1.72, 'karte_auf'], [2.2, 'rast'], [2.32, 'piep']] },
  schnitt: { name: D('KI im Videoschnitt', 'AI video editing'), satz: D('Der Rohschnitt kommt vom KI-Agenten. Die Abnahme bleibt bei Thomas.', 'An AI agent builds the rough cut. The sign-off stays with Thomas.'), ab: 2.5, ton: [[.45, 'karte'], [.8, 'rast'], [1.12, 'schnitt'], [1.52, 'schnitt'], [1.92, 'schnitt'], [2.32, 'schnitt'], [2.72, 'seek']] },
  zeichen: { ab: 9, ton: [[.7, 'rast'], [.95, 'rast'], [1.15, 'rast'], [1.35, 'rast'], [1.55, 'rast'], [1.75, 'rast'], [1.5, 'druck'], [1.8, 'druck'], [2.1, 'druck'], [2.28, 'relais'], [2.41, 'treffer']] },
};
const TON = [[.12, 'papier'], [.72, 'papier'], [.9, 'karte_liegt'], [1.34, 'papier'], [1.55, 'karte_liegt'], [1.96, 'papier'], [2.2, 'karte_liegt'], [2.58, 'papier'], [2.85, 'karte_liegt'], [3.36, 'wusch'], [3.62, 'zaehlwerk'], [5.42, 'relais'], [5.5, 'piep'], [7.05, 'wusch'], [7.3, 'papier'], [7.55, 'karte'], [7.8, 'karte'], [8.05, 'papier'], [8.6, 'karte_liegt'], [8.72, 'stift'], [9.95, 'relais'], [10.05, 'raeder'], [11.4, 'piep']];
const SCHNITTE = [3.417, 7.083, 10.0], STAND = [3.1, 6.3, 9.7, 13.2];                // Teile des Films und je Teil ein Standbild fuer alle, die weniger Bewegung wollen
const standard = {
  id: 'einstieg', titel: D('Eine Woche, 30 Minuten', 'One week, 30 minutes'), kurz: D('Der Film', 'The film'), lade: 'ablage', vollbild: true, ohneReiter: true, grund: '#000000', dauer: 14,
  symbol(g) { const F = { t: '#1d2230', h: '#ebf1f9', b: '#e3992b', r: '#b3432b' }; g.rect(2, 5, 28, 22, F.t); for (let i = 0; i < 6; i++) { g.rect(4 + i * 4, 7, 2, 2, F.h); g.rect(4 + i * 4, 23, 2, 2, F.h); } g.rect(4, 11, 24, 10, F.b); g.rect(4, 17, 24, 4, F.r); g.rect(8, 12, 9, 7, F.h); g.rect(9, 14, 7, 1, F.t); g.rect(9, 16, 5, 1, F.t); },
  symbol16(g) { g.rect(1, 2, 14, 12, '#1d2230'); for (let i = 0; i < 4; i++) { g.rect(3 + i * 3, 3, 1, 1, '#ebf1f9'); g.rect(3 + i * 3, 12, 1, 1, '#ebf1f9'); } g.rect(3, 5, 10, 6, '#e3992b'); g.rect(3, 9, 10, 2, '#b3432b'); },
  starte(sys, w, args) {
    const { F, T } = sys, H = sys.handy, WD = 640, HO = 480; let name, film, V, t0, vor, toene, zu, wahl, halt, male, tief = 0, los, regung = 0;
    const setze = a => { name = a.film || 'einstieg'; V = VORSPANN[name.replace('vorspann_', '')]; film = sys.film(name); t0 = null; vor = -1; toene = [...(V ? V.ton : TON)]; zu = false; wahl = -1; halt = 0; los = sys.zeit; };
    setze(args); male = raster(sys, H ? 2 : 1);
    const spuren = () => (sys.filmListe?.() || []).find(e => e.name === name)?.spuren, dauer = () => film.dauer || (V ? 4 : 13.5), frei = () => !V && !args.band && (sys.ruhig ? halt >= 3 : vor > 11.9);
    const raus = (ziel, a) => { if (zu) return; zu = true; film.halte(); const n = ziel || args.dann; w.fertig(); w.schliesse(); if (n) sys.nach(.02, () => sys.oeffne(n, a || (ziel ? {} : args.args) || {})); };
    const knoepfe = () => { const h = H ? 56 : 44, y = HO - h - 22; return [[34, y, 344, h, T(TEXT.frage), () => raus('nachricht')], [392, y, 214, h, T(TEXT.bank), () => raus('schreibtisch')]]; };
    const satz = (g, s, x, y, h, t, von, bis, c = F.cremeHell, a = 0) => { const e = aus3((t - von) / .28), v = kl((t - bis) / .16); if (e <= 0 || v >= 1) return; const d = Math.max(3, h * .17 | 0), o = Math.round((1 - e) * 16); g.deckend(e * (1 - v), () => { for (const [i, j] of [[-2, 0], [2, 0], [0, -2], [-1, -1], [1, -1], [3, 4], [0, 4], [2, 2]]) g.gross(x + i, y + o + j, s, '#040917', { H: h, d, a }); g.gross(x, y + o, s, c, { H: h, d, a }); }); };
    const klein = (g, s, x, y, t, von, bis, c = F.sandHell, a = 0) => { const e = kl((t - von) / .2) * (1 - kl((t - bis) / .16)); if (e <= 0) return; const l = g.umbruch(s, a ? 600 : H ? 300 : 280); g.deckend(e, () => l.forEach((z, i) => { for (const [i1, j1] of [[1, 1], [-1, 1], [1, -1], [-1, -1], [0, 2]]) g.text(x + i1, y + i * g.zh + j1, z, '#040917', { a }); g.text(x, y + i * g.zh, z, c, { a }); })); };
    const passt = (g, s, h, b) => { while (h > 14 && g.breiteG(s, h, Math.max(3, h * .17 | 0)) > b) h--; return h; };
    const tagBild = i => sys.bild(268, 95, q => { const s = T(TEXT.tage[i]); q.gross(134, 16, s, F.cremeHell, { H: 62, d: 13, a: .5 }); }), TB = {};
    const kalender = (g, t) => { const S = spuren()?.kalender, p = S && S.p[kl(Math.round(t * 24) - S.ab, 0, S.p.length - 1)]; if (!p || t > SCHNITTE[0]) return; const i = kl(Math.floor((t - .80) / .62) + 1, 0, 4); let rot = 0; for (let n = 0; n < 9; n++) { const u = .3 + n % 3 * .2, v = .3 + (n / 3 | 0) * .2; rot += male.rot(p[0] + (p[2] - p[0]) * u + (p[4] - p[0]) * v, p[1] + (p[3] - p[1]) * u + (p[5] - p[1]) * v) ? 1 : 0; } if (rot < 5) return;   // ein Blatt fliegt davor
      if (film.v?.videoWidth && film.v.currentTime > SCHNITTE[0] - .09) return; const c = g.ctx, B = TB[sys.sprache + i] ||= tagBild(i), q = B.canvas || B; c.save(); c.imageSmoothingEnabled = true; c.transform((p[2] - p[0]) / 268, (p[3] - p[1]) / 268, (p[4] - p[0]) / 95, (p[5] - p[1]) / 95, p[0], p[1]); c.drawImage(q, 0, 0); c.restore(); };
    function schrift(g, t) {
      if (V) { if (!V.name) return; const s = T(V.name), h = passt(g, s, H ? 40 : 38, 584); satz(g, s, 320, 384, h, t, V.ab, 99, F.bernsteinHell, .5); const e = kl((t - V.ab - .25) / .25), l = g.umbruch(T(V.satz), 600); if (e > 0) g.deckend(e, () => l.forEach((z, i) => { for (const [a, b] of [[1, 1], [-1, 1], [1, -1], [-1, -1], [0, 2]]) g.text(320 + a, 434 + i * (g.zh - 2) + b - (l.length - 1) * 8, z, '#040917', { a: .5 }); g.text(320, 434 + i * (g.zh - 2) - (l.length - 1) * 8, z, F.cremeHell, { a: .5 }); })); return; }
      const [A, B, C] = SCHNITTE;
      kalender(g, film.v?.videoWidth ? film.v.currentTime : t); satz(g, T(TEXT.person), 330, 62, 38, t, .25, A - .26); satz(g, T(TEXT.woche), 330, 118, 38, t, 1.45, A - .26, F.bernsteinHell); klein(g, T(TEXT.ort), 332, 178, t, .55, A - .26);
      satz(g, T(TEXT.zeilen), 320, 334, passt(g, T(TEXT.zeilen), 28, 590), t, A + .35, A + 1.95, F.bernsteinHell, .5); satz(g, T(TEXT.jetzt), 320, 322, passt(g, T(TEXT.jetzt), 50, 590), t, A + 2.05, B - .26, F.cremeHell, .5); satz(g, T(TEXT.unter), 320, 388, passt(g, T(TEXT.unter), H ? 24 : 19, 590), t, A + 2.5, B - .26, F.sandHell, .5);
      { const h = Math.min(passt(g, T(TEXT.bericht[1]), 36, 580), 36); satz(g, T(TEXT.bericht[0]), 34, 362, h, t, B + .5, C - .26); satz(g, T(TEXT.bericht[1]), 34, 362 + h + 14, h, t, B + 1.55, C - .26, F.bernsteinHell); } { const e = kl((t - B - .5) / .2) * (1 - kl((t - C + .24) / .14)); if (e > 0) g.deckend(e, () => { const s = T(TEXT.beispiel), b = g.breite(s) + 20; g.rect(630 - b, 10, b, g.zh + 6, F.tinte); g.rect(631 - b, 11, b - 2, g.zh + 4, F.marker); g.text(640 - b, 13, s, F.tinte); }); }
      satz(g, 'Thomas Kipp Alcantara', 34, H ? 302 : 312, passt(g, 'Thomas Kipp Alcantara', 42, 580), t, C + .55, 99); satz(g, T(TEXT.wer), 36, H ? 362 : 370, passt(g, T(TEXT.wer), H ? 24 : 20, 580), t, C + 1.0, 99, F.sandHell);
      const e = ueber((t - C - 1.35) / .4); if (t > C + 1.35 && !args.band) knoepfe().forEach(([x, y, b, h, s], i) => g.taste(x, y + (1 - e) * 90 + i * (1 - e) * 60, b, h, s, { standard: i === 0, lampe: i === 0, fokus: wahl === i }));
    }
    return {
      get ruhe() { return sys.ruhig && !!film.da && vor === halt; },
      zeichne(g, z) {
        const v = film.v, da = v && (v.videoWidth ? v.readyState >= 2 : v.complete && v.naturalWidth); if (!da && t0 === null) { g.rect(0, 0, WD, HO, '#000000'); if (film.fehlt || z - los > 3.5) { if (V || args.dann) return raus(); } else { g.spule(320, 240, 22, sys.ruhig ? 0 : z * 3); return; } }
        if (t0 === null) { t0 = z; if (v && v.videoWidth) { v.loop = false; if (v.currentTime > .3) v.currentTime = 0; if (!sys.ruhig) film.spiele(); else film.halte(); } }
        const B = args.band, steht = B ? B.tempo !== 1 : sys.ruhig; let t = B ? B.t : sys.ruhig ? V ? dauer() - .1 : STAND[halt] : z - t0; const E = dauer() - .05; if (!steht && !B && v?.videoWidth && !v.paused && !v.seeking && v.currentTime < E - .1 && Math.abs(v.currentTime - t) < .6) { t0 += (z - v.currentTime - t0) * .3; t = z - t0; }      // die Schrift folgt dem Film, nicht umgekehrt
        if (v) { const s = Math.min(t, E); if (v.videoWidth && !v.seeking) { if (steht && !v.paused) film.halte(); if (Math.abs(v.currentTime - s) > (steht ? .02 : .5)) { v.currentTime = s; if (sys.ruhig) { film.halte(); sys.nach(.25, () => w.neu()); } } else if (!steht && v.paused && t < E - .1) film.spiele(); } const a = performance.now(); male(g, da ? v : null); blaulicht(g, .86); tief = mi(tief, performance.now() - a, .1); if (tief > (H ? 11 : 9) && !H && t > 1) { male = raster(sys, 2); tief = 0; } } else g.rect(0, 0, WD, HO, F.metallTief);
        while (toene.length && toene[0][0] <= t) { const [q, n] = toene.shift(); if (!sys.ruhig && t - q < .3) sys.ton(n); }
        if (!V) for (const s of SCHNITTE) if (!steht && [t, v?.videoWidth ? v.currentTime : t].some(q => q > s - .07 && q < s + .05)) g.rect(0, 0, WD, HO, '#040917');   // Schnitt ueber zwei dunkle Bilder, kein Blitz
        schrift(g, t); vor = sys.ruhig ? halt : t;
        if (B) return; if (!sys.ruhig && t > .7 && t < (V ? dauer() - .4 : 6.9)) { const s = T(H ? TEXT.tipp : TEXT.weiter); g.deckend(.75 * kl((t - .7) / .3), () => { g.text(625, 13, s, '#040917', { a: 1 }); g.text(624, 12, s, F.sand, { a: 1 }); }); }
        if (V && !sys.ruhig) { const e = kl((t - dauer() + .16) / .16); if (e > 0 && args.dann) g.deckend(e, () => g.rect(0, 0, WD, HO, '#000000')); if (t >= dauer() + (args.dann ? 0 : 1.5)) { if (args.dann) raus(); else w.fertig(); } }
        if (!V && !sys.ruhig && t > dauer()) { w.fertig(); if (t > dauer() + 3.2 && wahl < 0 && z - regung > 2.5) raus('schreibtisch'); }
      },
      maus(ev) {
        if (ev.art === 'bewegt') regung = sys.zeit - (w._t0 || 0); if (frei()) { const i = knoepfe().findIndex(([x, y, b, h]) => ev.x >= x && ev.x < x + b && ev.y >= y && ev.y < y + h); if (ev.art === 'bewegt') { if (i !== wahl) { wahl = i; w.neu(); } w.zeiger(i >= 0 ? 'hand' : ''); } if (ev.art === 'ab' && i >= 0) { sys.ton('klick'); knoepfe()[i][5](); } return i >= 0; }
        if ((ev.art === 'ab' || ev.art === 'doppel') && (!V || sys.ruhig || vor > .45)) this.vor(); return true;
      },
      vor() { if (V) raus(); else if (sys.ruhig) { halt = Math.min(3, halt + 1); w.neu(); } else raus('schreibtisch'); },
      taste(ev) { const k = ev.key; if (k === 'Escape') { raus('schreibtisch'); return true; } if (frei()) { if (k === 'Tab' || k === 'ArrowRight' || k === 'ArrowLeft') { wahl = wahl === 0 ? 1 : 0; w.neu(); return true; } if (k === 'Enter' || k === ' ') { knoepfe()[Math.max(0, wahl)][5](); return true; } return false; } if (['Tab', 'F6'].includes(k)) return false; this.vor(); return true; },
      neueArgs(a) { Object.assign(args, { film: undefined, dann: undefined, args: undefined }, a); setze(args); }, neueSprache() { w.neu(); }, schliesse() { film.halte(); },
    };
  },
};
return {standard};
})();
export const {standard} = M0;
export default standard;
