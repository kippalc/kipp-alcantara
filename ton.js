const M1 = (() => {
const PAKETE = {"auf_feder_1":["paket_0.webp",0],"auf_feder_2":["paket_0.webp",1],"auf_feder_3":["paket_0.webp",2],"auf_klapp_1":["paket_0.webp",3],"auf_klapp_2":["paket_0.webp",4],"auf_klapp_3":["paket_0.webp",5],"auf_schrauben":["paket_0.webp",6],"auf_schweb":["paket_0.webp",7],"band_start":["paket_0.webp",8],"band_stopp":["paket_0.webp",9],"bandlauf":["paket_0.webp",10],"blaettern":["paket_0.webp",11],"buchseite_1":["paket_0.webp",12],"buchseite_2":["paket_0.webp",13],"diskette_rein":["paket_0.webp",14],"drehschalter":["paket_0.webp",15],"f_druck":["paket_0.webp",16],"f_stift":["paket_0.webp",17],"f_wusch":["paket_0.webp",18],"faeden":["paket_1.webp",0],"feder":["paket_1.webp",1],"fernseher_an":["paket_1.webp",2],"glimmer_1":["paket_1.webp",3],"glimmer_2":["paket_1.webp",4],"glimmer_3":["paket_1.webp",5],"glimmer_4":["paket_1.webp",6],"holz_1":["paket_1.webp",7],"holz_2":["paket_1.webp",8],"holz_3":["paket_1.webp",9],"karte_1":["paket_1.webp",10],"karte_2":["paket_1.webp",11],"karte_3":["paket_1.webp",12],"karten":["paket_1.webp",13],"kassette_rein":["paket_1.webp",14],"klappe_auf":["paket_1.webp",15],"klappe_zu":["paket_1.webp",16],"lampe_aus":["paket_1.webp",17],"libelle":["paket_1.webp",18],"licht_sinkt":["paket_1.webp",19],"monitor_aus":["paket_1.webp",20],"platte_raus":["paket_1.webp",21],"platte_rein":["paket_1.webp",22],"projektor":["paket_2.webp",0],"projektor_an":["paket_2.webp",1],"projektor_dia":["paket_2.webp",2],"projektor_lampe":["paket_2.webp",3],"projektor_lauf":["paket_2.webp",4],"projektor_schalter":["paket_2.webp",5],"rauschen":["paket_2.webp",6],"rechentaste_1":["paket_2.webp",7],"rechentaste_2":["paket_2.webp",8],"rechentaste_3":["paket_2.webp",9],"rollladen":["paket_2.webp",10],"schnee":["paket_2.webp",11],"schraube":["paket_2.webp",12],"schritt_1":["paket_3.webp",0],"schritt_2":["paket_3.webp",1],"schritt_3":["paket_3.webp",2],"schritt_4":["paket_3.webp",3],"schritt_5":["paket_3.webp",4],"schritt_6":["paket_3.webp",5],"schublade":["paket_3.webp",6],"seite":["paket_3.webp",7],"startmelodie":["paket_3.webp",8],"stuhl":["paket_3.webp",9],"tuer":["paket_3.webp",10],"tv_hoerspiel":["paket_3.webp",11],"tv_messton":["paket_3.webp",12],"tv_trick":["paket_3.webp",13],"uhr":["paket_4.webp",0],"video_einzug":["paket_4.webp",1],"wach_kamera":["paket_4.webp",2],"wach_laufwerk":["paket_4.webp",3],"wach_loet":["paket_4.webp",4],"wach_mess":["paket_4.webp",5],"wach_pegel":["paket_4.webp",6],"wach_relais":["paket_4.webp",7],"wecker":["paket_4.webp",8],"zahnraeder":["paket_4.webp",9],"zerlegen":["paket_5.webp",0],"zusammensetzen":["paket_5.webp",1]}, da = new Map(), platz = d => typeof PAKETE === 'string' ? null : PAKETE[d];
function zerlegt(b) { const v = new DataView(b), t = []; for (let p = 12; p + 8 <= b.byteLength;) { const n = v.getUint32(p + 4, true); if (v.getUint32(p) === 0x50414b54) t.push([p + 8, n]); p += 8 + n + (n & 1); } return t.map(([a, n]) => b.slice(a, a + n)); }
async function holeKlang(basis, d, endung = '.mp3', wahl) {      // -> { ok, status, b }
  const p = platz(d); if (!p) { const r = await fetch(basis + d + endung, wahl); return { ok: r.ok, status: r.status, b: r.ok ? await r.arrayBuffer() : null }; }
  let l = da.get(p[0]); if (!l) { l = fetch(basis + p[0]).then(async r => ({ ok: r.ok, status: r.status, t: r.ok ? zerlegt(await r.arrayBuffer()) : null })); da.set(p[0], l); const weg = () => da.delete(p[0]); l.then(r => r.ok || weg(), weg); }
  const r = await l; return { ok: r.ok, status: r.status, b: r.ok ? r.t[p[1]].slice(0) : null };      // Kopie: das Entschluesseln verbraucht den Puffer
}
return {holeKlang};
})();
const M0 = (() => {
const {holeKlang} = M1;
const BILDER = 30;
const FILM = {
  schatten: {                                                 // schattenspiel.py: 0 bis 12 dunkel, Lampe zuckt bei 13, 18, 21, steht ab 30; Pendeln bis 165; Schleife 180 bis 420
    lauf: 180, ring: 240, blick: y => y < -25, bleibt: ['projektor'], ersatz: 'projektor_an',
    zeilen: [
      [0, 'projektor_schalter'], [0, 'faeden_ruhe'],          // die Teile pendeln ab dem ersten Bild
      [4, 'licht_sinkt', .6], [8, 'lampe_zuckt', .8], [14, 'lampe_zuckt'],      // Schreibtischlampe: 5 (.86), 8 (.62), 11 (.74), 14 (.5), 20 (.35), ihr Brummen sackt mit ab
      [3, 'projektor_lauf'],                                  // Geblaese laeuft an, geht bei Bild 63 in die Schleife ueber
      [6, 'projektor_lampe'],                                 // Trafo zieht an; das Zucken bei 13, 18, 21 steckt in der Datei
      [24, 'projektor_dia'],                                  // das Dia faellt, der Schatten steht hell da
      [63, 'projektor', true, 1.4],
      [170, 'achso'],                                         // der Schatten wird lesbar
    ],
    immer: [], zufall: ['glimmer', 2.6, 7, 1],
  },
  regal: {                                                    // regal_wach.py: Lampe 0 bis 24, AN = vcr 30, boombox 45, loetstation 60, messgeraet 75, camcorder 90, fernseher 110; AUF 130, Schleife 240 bis 420
    lauf: 240, ring: 180, blick: y => y > 22, bleibt: [], ersatz: null,
    zeilen: [
      [2, 'licht_sinkt'], [7, 'lampe_zuckt', .8], [12, 'lampe_zuckt'], [18, 'lampe_zuckt', .7],      // Lampe flackert 5, 7, 9, 12, 14, 18, 21: ein feiner Tick, wo sie einbricht
      [30, 'wach_relais'], [36, 'wach_laufwerk'],             // Videorekorder: Relais, dann faedelt das Laufwerk ein
      [45, 'wach_pegel'],                                     // Radiorekorder: Lautsprecher macht einen Satz, Zeiger schlagen aus
      [60, 'wach_loet'], [75, 'wach_mess'], [90, 'wach_kamera'],
      [84, 'drehschalter', .4],                               // Fernseher eingeschaltet, die Heizung der Roehre glimmt; das Bild kommt bei 110, zuckt bei 113 bis 118
      [111, 'fernseher_an'],                                  // Taste, Hochspannung, Schnee
      [113, 'auf_schrauben'],                                 // Schrauben laufen heraus (Zittern 117 bis 130), springen ab Bild 132. Loesen 130 bis 146, Flug 135 bis 190; auf_schweb traegt bis ueber das Ueberschwingen bei 200 bis 210
      [130, 'auf_klapp_2'], [133, 'auf_feder_1'], [135, 'auf_klapp_1'], [139, 'auf_schweb'], [142, 'auf_klapp_3'], [145, 'auf_feder_3'], [151, 'auf_feder_2', .7],
      [198, 'schnee', true, 1.1, 1], [204, 'schweben', true, 1.6, 1],
    ],
    immer: [[306, 'schnee', true, .40, .06], [307, 'drehschalter', .35], [348, 'schnee', true, .27, 1]],      // Schwenk ab 306, Testbild 318 bis 348, voller Schnee ab 356. Der Bass schlaegt in schweben alle 15 Bilder
    zufall: ['glimmer', 3.5, 9, .6],
  },
};
const ABLAUF = {
  rechner_an: [[0, 'monitor_ein'], [.75, 'netzteil_an'], [1.15, 'festplatte_hoch'], [3.1, 'luefter', true, 1.7], [4.3, 'diskette'], [6.2, 'zugriff'], [7.3, 'zugriff']],
  rechner_aus: [[0, 'monitor_aus'], [.25, 'luefter', false, 1.8]],
  kassette: Object.assign([[0, 'klappe_auf'], [.75, 'kassette_rein'], [1.75, 'klappe_zu'], [2.35, 'band_start'], [2.42, 'bandlauf', true, .25]], { mit: ['musik'] }),
  band_aus: [[0, 'band_stopp'], [.03, 'bandlauf', false, .15]],
  spulen: [[0, 'band_stopp'], [.12, 'spulen', true, .3], [2.1, 'spulen', false, .15], [2.2, 'band_start']],
  projektor_an: [[0, 'projektor_an'], [.12, 'faeden'], [.42, 'achso_kurz'], [2.05, 'projektor', true, 1.4]], projektor_aus: [[0, 'projektor_schalter'], [.05, 'projektor', false, 1.6]],
  fernseher_an: [[0, 'fernseher_an'], [3, 'schnee', true, 1.1]], fernseher_aus: [[0, 'drehschalter'], [0, 'schnee', false, .08]],
};
const LOEST_AB = { rechner_an: ['rechner_aus'], rechner_aus: ['rechner_an'], kassette: ['band_aus', 'spulen'], band_aus: ['kassette', 'spulen'], projektor_an: ['projektor_aus'], projektor_aus: ['projektor_an'], fernseher_an: ['fernseher_aus'], fernseher_aus: ['fernseher_an'] };
const RAND = .3;                                       // Ring-Zugabe je Seite in den Schleifendateien, wie in klang.py. Wer die Dateien selbst abspielt: loopStart = RAND / 2, loopEnd = RAND / 2 + Dauer
const SCHLEIFE = { luefter: 10, raum: 14, uhr: 9, bandlauf: 8, zahnraeder: 6, garten: 40, musik: 3024000 / 44100, projektor: 8, schnee: 6, schweben: 12, rauschen: 5, sender_musik: 19.2, sender_wetter: 20, sender_morgen: 14, tv_messton: 4, tv_sport: 10, tv_hoerspiel: 8, tv_trick: 8 };
const P = {
  monitor: [-.82, 1.60, .98], boxen: [-.83, 1.68, .86], box_l: [-1.11, 1.71, .86], box_r: [-.545, 1.71, .86], tastatur: [-.86, 1.295, .76], maus: [-.48, 1.295, .76], tower: [.16, 1.59, .98], rechner: [.38, 1.25, .76],
  lampe: [-.33, 1.84, .90], spieler: [-.225, 1.33, .77], kopfhoerer: [-.23, 1.53, .78], daumenkino: [.21, 1.25, .76], stuhl: [.42, .62, .45], fenster: [1.26, 1.98, 1.50], flur: [-2.5, -.54, 1.60],
  vcr: [1.76, .57, .60], fernseher: [1.70, -.41, 1.15], boombox: [1.72, .58, 1.08], sammelkarten: [1.75, -.55, 1.45], schubladen: [1.78, .62, 1.50], loet: [1.74, -.16, 1.48], mess: [1.74, .20, 1.52], camcorder: [1.72, -.40, .66], regal: [1.70, .02, 1.15],
  projektor: [-.90, -.62, .80], faeden: [-1.50, .90, 1.50], tuer: [-2.0, -.54, 1.05], bord: [-1.86, .90, .60], schublade: [-.10, 1.20, .66], wecker: [.12, 1.76, 1.76], boden: [0, 0, .02], decke: [.6, -1.2, 2.3],
};
const BREIT = { westwand: [[-1.75, .22, 1.45], [-1.75, 1.58, 1.55]], regalwand: [[1.62, .92, 1.20], [1.62, -.88, 1.20]] };
const nr = (n, a, b) => Array.from({ length: b - a + 1 }, (_, i) => n + '_' + (a + i));
const KLANG = {
  monitor_ein: { g: -4, weg: 'rechner', ort: 'monitor', start: 1 }, monitor_aus: { g: -7, weg: 'rechner', ort: 'monitor' },
  netzteil_an: { g: -9, weg: 'rechner', ort: 'tower', start: 1 }, festplatte_hoch: { g: -8, weg: 'rechner', ort: 'tower', start: 1 }, post_piep: { g: -13, weg: 'rechner', ort: 'tower', start: 1 },
  zugriff: { d: nr('zugriff', 1, 4), g: -12, weg: 'rechner', ort: 'tower', start: 2, streu: .02 }, diskette: { g: -6, weg: 'rechner', ort: 'tower', start: 1 }, diskette_rein: { g: -10, weg: 'rechner', ort: 'tower' },
  taste: { d: nr('taste', 1, 6), g: -11, weg: 'nah', ort: 'tastatur', start: 6, streu: .035 }, leertaste: { g: -10, weg: 'nah', ort: 'tastatur', start: 1, streu: .02 }, eingabe: { g: -9, weg: 'nah', ort: 'tastatur', start: 1, streu: .015 },
  maus: { g: -13, weg: 'nah', ort: 'maus', start: 1, streu: .02 }, taschenrechner: { d: nr('rechentaste', 1, 3), g: -15, streu: .04, weg: 'nah', ort: 'rechner' },
  platte_rein: { g: -9, weg: 'nah', ort: 'tower' }, platte_raus: { g: -7, weg: 'nah', ort: 'tower' }, lampe_an: { g: -7, weg: 'nah', ort: 'lampe', start: 1 }, lampe_aus: { g: -8, weg: 'nah', ort: 'lampe' },
  holz: { d: nr('holz', 1, 3), g: -20, weg: 'zimmer', ort: 'decke', streu: .08 }, stuhl: { g: -13, weg: 'nah', ort: 'stuhl' }, schritt: { d: nr('schritt', 1, 6), g: -13, weg: 'nah', ort: 'boden', streu: .05 },
  klappe_auf: { g: -10, weg: 'nah', ort: 'spieler' }, klappe_zu: { g: -9, weg: 'nah', ort: 'spieler' }, kassette_rein: { g: -11, weg: 'nah', ort: 'spieler' }, band_start: { g: -10, weg: 'nah', ort: 'spieler' }, band_stopp: { g: -8, weg: 'nah', ort: 'spieler' },
  schraube: { g: -13, weg: 'nah', ort: 'spieler' }, feder: { g: -15, weg: 'nah', ort: 'spieler' }, zerlegen: { g: -9, weg: 'nah', ort: 'spieler' }, zusammensetzen: { g: -6, weg: 'nah', ort: 'spieler' },
  blaettern: { g: -11, weg: 'nah', ort: 'daumenkino' }, seite: { g: -13, weg: 'nah', ort: 'sammelkarten', streu: .05 }, buchseite: { d: nr('buchseite', 1, 2), g: -13, weg: 'nah', ort: 'bord', streu: .05 }, stift: { d: 'f_stift', g: -16, weg: 'nah', ort: [-1.23, 1.33, .76], streu: .06 },
  karten: { g: -12, weg: 'nah', ort: 'sammelkarten' }, karte: { d: 'karte_1', g: -14, weg: 'nah', ort: 'sammelkarten', streu: .05 }, karte_wenden: { d: 'karte_3', g: -10, weg: 'nah', ort: 'sammelkarten', streu: .06 }, karte_zurueck: { d: 'karte_2', g: -15, weg: 'nah', ort: 'sammelkarten', streu: .05 },
  drehschalter: { g: -12, weg: 'nah', ort: 'fernseher', streu: .03 }, dia: { d: 'drehschalter', g: -12, weg: 'nah', ort: 'fernseher', streu: .03 }, video_einzug: { g: -9, weg: 'nah', ort: 'vcr' },
  rollladen: { g: -7, weg: 'zimmer', ort: 'fenster' }, rollladen_auf: { d: 'rollladen', g: -9, rate: 1.12, weg: 'zimmer', ort: 'fenster' }, schublade: { g: -11, weg: 'nah', ort: 'schublade' }, tuer: { g: -7, weg: 'zimmer', ort: 'tuer' }, wecker: { g: -8, weg: 'nah', ort: 'wecker' },
  grillen: { g: -18, weg: 'garten' }, libelle: { g: -12, weg: 'garten' },
  projektor_schalter: { g: -11, weg: 'zimmer', ort: 'projektor', treff: .033 }, projektor_lampe: { g: -16, weg: 'zimmer', ort: 'projektor' }, projektor_dia: { g: -9, weg: 'zimmer', ort: 'projektor', treff: .30 }, projektor_lauf: { g: -17, weg: 'zimmer', ort: 'projektor' }, projektor_an: { g: -13, weg: 'zimmer', ort: 'projektor' },
  faeden_ruhe: { g: -7, weg: 'zimmer', breit: 'westwand' }, faeden: { g: -12, weg: 'zimmer', ort: 'faeden' }, glimmer: { d: nr('glimmer', 1, 4), g: -20, weg: 'zimmer', ort: 'faeden' }, achso: { g: -1, weg: 'zimmer', breit: 'westwand', treff: .20, pause: 6 }, achso_kurz: { d: 'achso', g: -7, weg: 'zimmer', breit: 'westwand', pause: 25 },
  licht_sinkt: { g: -12, weg: 'zimmer', ort: 'lampe' }, lampe_zuckt: { d: 'drehschalter', g: -24, rate: 1.7, streu: .06, weg: 'zimmer', ort: 'lampe' }, wach_relais: { g: -9, weg: 'zimmer', ort: 'vcr' }, wach_laufwerk: { g: -10, weg: 'zimmer', ort: 'vcr' }, wach_pegel: { g: -9, weg: 'zimmer', ort: 'boombox', treff: .045 }, wach_loet: { g: -11, weg: 'zimmer', ort: 'loet' }, wach_mess: { g: -13, weg: 'zimmer', ort: 'mess' }, wach_kamera: { g: -13, weg: 'zimmer', ort: 'camcorder' },
  fernseher_an: { g: -5, weg: 'zimmer', ort: 'fernseher', treff: .02 }, auf_schrauben: { g: -8, weg: 'zimmer', breit: 'regalwand' }, auf_feder_1: { g: -12, weg: 'zimmer', ort: 'boombox' }, auf_feder_2: { g: -13, weg: 'zimmer', ort: 'camcorder' }, auf_feder_3: { g: -12, weg: 'zimmer', ort: 'fernseher' },
  auf_klapp_1: { g: -10, weg: 'zimmer', ort: 'vcr', treff: .055 }, auf_klapp_2: { g: -9, weg: 'zimmer', ort: 'boombox', treff: .075 }, auf_klapp_3: { g: -7, weg: 'zimmer', ort: 'fernseher', treff: .10 }, auf_schweb: { g: -4, weg: 'zimmer', breit: 'regalwand' },
  f_piep: { d: 'post_piep', g: -17, rate: .94, weg: 'boxen', ort: 'boxen', start: 1 }, f_seek: { d: nr('zugriff', 1, 4), g: -19, weg: 'rechner', ort: 'tower', start: 2, streu: .02 }, f_rast: { g: -17, weg: 'boxen', ort: 'boxen', start: 1, streu: .06 },
  f_klick: { d: 'maus', g: -15, weg: 'boxen', ort: 'boxen', start: 1, streu: .03 }, f_tippen: { d: nr('taste', 1, 6), g: -20, weg: 'boxen', ort: 'boxen', start: 6, streu: .05 }, f_eingabe: { d: 'eingabe', g: -18, weg: 'boxen', ort: 'boxen', start: 1 },
  f_treffer: { g: -15, weg: 'boxen', ort: 'boxen', start: 1 }, f_wusch: { g: -17, weg: 'boxen', ort: 'boxen', streu: .06 }, f_schnitt: { g: -17, weg: 'boxen', ort: 'boxen', start: 1 }, f_druck: { g: -16, weg: 'boxen', ort: 'boxen', streu: .02 }, f_stift: { g: -17, weg: 'boxen', ort: 'boxen', streu: .06 },
  s_taste_ab: { d: nr('taste', 1, 6), g: -24, rate: .82, weg: 'boxen', ort: 'boxen', streu: .04 }, s_karte: { d: nr('karte', 1, 3), g: -21, weg: 'boxen', ort: 'boxen', streu: .06 }, s_karte_auf: { d: 'karte_3', g: -18, rate: .9, weg: 'boxen', ort: 'boxen', streu: .05 }, s_karte_liegt: { d: 'karte_2', g: -19, rate: .8, weg: 'boxen', ort: 'boxen', streu: .05 }, s_karte_zu: { d: 'karte_1', g: -21, rate: .86, weg: 'boxen', ort: 'boxen', streu: .05 },
  s_papier: { d: 'seite', g: -20, weg: 'boxen', ort: 'boxen', streu: .06 }, s_schrank: { d: 'schublade', g: -21, rate: .88, weg: 'boxen', ort: 'boxen' }, s_lade_auf: { d: 'schublade', g: -22, rate: 1.2, weg: 'boxen', ort: 'boxen', streu: .04 }, s_lade_zu: { d: 'klappe_zu', g: -21, weg: 'boxen', ort: 'boxen', streu: .04 }, s_stempel: { d: 'f_treffer', g: -14, rate: .84, weg: 'boxen', ort: 'boxen' },
  s_rohr_ab: { d: 'f_wusch', g: -15, rate: .74, weg: 'boxen', ort: 'boxen' }, s_rohr_an: { d: 'kassette_rein', g: -19, weg: 'boxen', ort: 'boxen' }, s_relais: { d: 'wach_relais', g: -17, weg: 'rechner', ort: 'monitor' }, s_laufwerk: { d: 'diskette', g: -13, weg: 'rechner', ort: 'tower' }, s_absturz: { d: 'f_schnitt', g: -15, rate: .55, weg: 'boxen', ort: 'boxen' }, s_nadel: { d: 'f_druck', g: -10, weg: 'zimmer', ort: 'drucker', streu: .03 },
  luefter: { g: -12, weg: 'rechner', ort: 'tower', start: 1, rund: 1 }, raum: { g: -24, weg: 'raumton', rund: 1 }, uhr: { g: -27, weg: 'zimmer', ort: 'flur', rund: 1 }, bandlauf: { g: -21, weg: 'nah', ort: 'spieler', rund: 1 }, spulen: { d: 'bandlauf', g: -16, rate: 2.3, weg: 'nah', ort: 'spieler', rund: 1 }, zahnraeder: { g: -17, weg: 'nah', ort: 'spieler', rund: 1 },
  projektor: { g: -20, weg: 'zimmer', ort: 'projektor', rund: 1 }, schnee: { g: -19, weg: 'zimmer', ort: 'fernseher', rund: 1 }, schweben: { g: -9, weg: 'zimmer', breit: 'regalwand', rund: 1, schlag: 240 },             // schlag: Bild, auf das der Anfang des Rings faellt; der Puls steckt in der Datei
  rauschen: { d: 'schnee', g: -13, weg: 'nah', ort: 'fernseher', rund: 1 }, zwischen: { d: 'rauschen', g: -15, weg: 'nah', ort: 'boombox', rund: 1 }, sender_musik: { g: -14, weg: 'nah', ort: 'boombox', rund: 1 }, sender_wetter: { g: -14, weg: 'nah', ort: 'boombox', rund: 1 }, sender_morgen: { g: -14, weg: 'nah', ort: 'boombox', rund: 1 },
  tv_messton: { g: -21, weg: 'nah', ort: 'fernseher', rund: 1 }, tv_sport: { g: -13, weg: 'nah', ort: 'fernseher', rund: 1 }, tv_hoerspiel: { g: -13, weg: 'nah', ort: 'fernseher', rund: 1 }, tv_trick: { g: -13, weg: 'nah', ort: 'fernseher', rund: 1 },      // der kleine Fernseher, je Sender so lang wie sein Film
  garten: { g: -6, weg: 'garten', rund: 1 }, musik: { g: -7, weg: 'musik', rund: 1 },
};
const SIGNAL = { piep: 'f_piep', seek: 'f_seek', rast: 'f_rast', klick: 'f_klick', tippen: 'f_tippen', eingabe: 'f_eingabe', treffer: 'f_treffer', wusch: 'f_wusch', schnitt: 'f_schnitt', druck: 'f_druck', stift: 'f_stift', taste_ab: 's_taste_ab', karte: 's_karte', karte_auf: 's_karte_auf', karte_liegt: 's_karte_liegt', karte_zu: 's_karte_zu', papier: 's_papier', schrank: 's_schrank', lade_auf: 's_lade_auf', lade_zu: 's_lade_zu', stempel: 's_stempel', rohr_ab: 's_rohr_ab', rohr_an: 's_rohr_an', relais: 's_relais', laufwerk: 's_laufwerk', absturz: 's_absturz', anfang: 'netzteil_an' };      // ohne Eintrag gilt daten.ersatz, der vorhandene Klang, den das System selbst nennt
const SZENE = {
  monitor: { rechner: 1, nah: 1, zimmer: .85, raumton: .9, boxen: 1, musik: 1, garten: .55, offen: 0, dumpf: 18000 },
  zimmer: { rechner: .85, nah: 1, zimmer: 1, raumton: 1, boxen: .9, musik: .8, garten: .95, offen: 0, dumpf: 12000 },
  fenster: { rechner: .16, nah: .55, zimmer: .4, raumton: .3, boxen: .15, musik: .10, garten: 1, offen: 1, dumpf: 900 },
  spieler: { rechner: .5, nah: 1.12, zimmer: .7, raumton: .8, boxen: .55, musik: .5, garten: .6, offen: 0, dumpf: 5000 },
  regal: { rechner: .55, nah: 1.05, zimmer: 1, raumton: 1, boxen: .6, musik: .55, garten: .9, offen: 0, dumpf: 6000 },
  kopfhoerer: { rechner: .06, nah: .4, zimmer: .08, raumton: .2, boxen: .1, musik: 1.15, garten: .05, offen: 0, dumpf: 700 },
};
const GLEICH = { stuhl: 'zimmer', links: 'zimmer', rechts: 'regal', tower: 'monitor', schirm: 'monitor', kopf: 'kopfhoerer' };
const BEDARF = {
  monitor: ['f_wusch', 'f_druck', 'f_stift', 'platte_rein', 'platte_raus', 'monitor_aus', 'diskette_rein', 'schritt', 'stuhl'], zimmer: ['schritt', 'stuhl', 'holz', 'lampe_aus'], fenster: ['grillen', 'libelle', 'rollladen'],
  spieler: ['klappe_auf', 'klappe_zu', 'kassette_rein', 'band_start', 'band_stopp', 'bandlauf', 'schraube', 'feder', 'zerlegen'], regal: ['drehschalter', 'karten', 'karte', 'schritt'], kopfhoerer: ['musik'],
};
const NAMEN = Object.keys(KLANG), SCHLEIFEN = NAMEN.filter(n => KLANG[n].rund), SZENEN = Object.keys(SZENE), FOLGEN = [...Object.keys(ABLAUF), ...Object.keys(FILM)];
const dB = g => Math.pow(10, g / 20), klemm = (x, a, b) => x < a ? a : x > b ? b : x, dateien = n => { const d = KLANG[n].d || n; return Array.isArray(d) ? d : [d]; };
const STARTPAKET = [...new Set(['maus', 'lampe_an', 'monitor_ein', 'netzteil_an', 'festplatte_hoch', 'luefter', ...NAMEN.filter(n => KLANG[n].start)].flatMap(dateien))];
const NACHHALL = { 63: .52, 125: .50, 250: .45, 500: .40, 1000: .38, 2000: .34, 4000: .29, 8000: .21 };
function hallraum(ctx) {
  const r = ctx.sampleRate, n = Math.round(r * .66), b = ctx.createBuffer(2, n, r), Q = [-.4, 1.4, .9], H = [0, .2, 1.24], M = [2, 1.9, 2.5]; let keim = 20270101; const zufall = () => { keim = Math.imul(keim ^ (keim >>> 15), 2246822519) + 0x9e3779b9 | 0; const v = Math.imul(keim ^ (keim >>> 13), 3266489917); return ((v ^ (v >>> 16)) >>> 0) / 4294967296 * 2 - 1; };
  for (let c = 0; c < 2; c++) {
    const x = b.getChannelData(c), spaet = new Float64Array(n);
    for (const [f0, T] of Object.entries(NACHHALL)) {         // Oktavband: zwei Bandpaesse hintereinander, dann die Huellkurve
      const w = 2 * Math.PI * Math.min(f0, r * .45) / r, al = Math.sin(w) / (2 * 1.1), a0 = 1 + al, b0 = al / a0, a1 = -2 * Math.cos(w) / a0, a2 = (1 - al) / a0, g = Math.sqrt(1 / f0) * (f0 < 100 ? .5 : f0 > 5000 ? .62 : 1); let p1 = 0, p2 = 0, q1 = 0, q2 = 0, u1 = 0, u2 = 0, v1 = 0, v2 = 0;
      for (let i = -2000; i < n; i++) { const e = zufall(), y = b0 * (e - p2) - a1 * q1 - a2 * q2; p2 = p1; p1 = e; q2 = q1; q1 = y; const z = b0 * (y - u2) - a1 * v1 - a2 * v2; u2 = u1; u1 = y; v2 = v1; v1 = z; if (i >= 0) { const t = i / r, auf = klemm((t - .004) / .022, 0, 1); spaet[i] += z * g * auf * auf * (3 - 2 * auf) * Math.exp(-6.9078 * t / T); } }
    }
    let E = 0; for (let i = 0; i < n; i++) E += spaet[i] * spaet[i]; const gs = Math.sqrt(.52 / E), frueh = new Float64Array(n);
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) for (let k = -1; k <= 1; k++) {
      const o = Math.abs(i) + Math.abs(j) + Math.abs(k); if (!o || o > 3) continue;
      const px = i * 2 * M[0] + (i % 2 ? -Q[0] : Q[0]), py = j * 2 * M[1] + (j % 2 ? -Q[1] : Q[1]), pz = k === 0 ? Q[2] : k < 0 ? -Q[2] : 2 * M[2] - Q[2], dx = px - (H[0] + (c ? .09 : -.09)), d = Math.hypot(dx, py - H[1], pz - H[2]), i0 = d / 343 * r | 0, L = 6 + 7 * o; if (i0 >= n - 60) continue;
      const g = 1 / d * Math.pow(.66, Math.abs(i)) * Math.pow(.60, Math.abs(j)) * (k < 0 ? .40 : k > 0 ? .74 : 1) * (1 + .3 * (c ? 1 : -1) * dx / d); let s = 0; const h = []; for (let q = 0; q < L; q++) { h[q] = Math.sin(Math.PI * (q + 1) / (L + 1)) ** 2 * (1 + .5 * zufall()); s += h[q]; } for (let q = 0; q < L; q++) frueh[i0 + q] += g * h[q] / s * Math.sqrt(L) * .5;       // jede Flaeche verschmiert ein wenig, je oefter gespiegelt, desto mehr
    }
    let F = 0; for (let i = 0; i < n; i++) F += frueh[i] * frueh[i]; const gf = Math.sqrt(.48 / F), raus = Math.round(r * .08); for (let i = 0; i < n; i++) x[i] = (spaet[i] * gs + frueh[i] * gf) * (i > n - raus ? Math.cos((i - n + raus) / raus * Math.PI / 2) : 1);
  }
  return b;
}
function tonAnlage({ basis = 'ton/', leben = true, hrtf = null, endung = '.mp3' } = {}) {
  const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
  const roh = new Map(), puffer = new Map(), lade = new Map(), soll = new Map(), lauf = new Map(), stimmenDa = new Set(), fehlt = new Set(), zuletzt = {}, letzte = {}, spiele = new Map(), geholt = new Set(), meldung = new Set(), nichtDa = new Set(), folgenDa = new Map(), kurz = new Map(), rampen = new WeakMap();
  let ctx = null, rezept = null, wege = null, meister = null, laut = null, sprecher = null, mess = null, messD = null, messF = null, szeneName = 'zimmer', stummAn = false, pegelG = 0, bassG = 0, uhrwerk = 0, naehe = 0, wo = [-.12, .15, 1.24], yaw0 = 0, grillenDa = false, geboren = 0, blendeBis = 0, blick = '', vol = 1, zu = false, startFertig = false, startP = null, tor = null, torAuf = null, vorn = 0;
  const jetzt = () => ctx ? ctx.currentTime : 0;
  function hole(d) {
    if (!roh.has(d)) roh.set(d, hol1(d).then(b => { if (b) fehlt.delete(d); else { fehlt.add(d); if (!nichtDa.has(d)) { roh.delete(d); lade.delete(d); } } return b; }));      // Netz weg: beim naechsten Mal wird neu gefragt. Datei weg (404): nicht mehr
    return roh.get(d);
  }
  async function hol1(d) {
    for (const pause of [1200, 4000, 12000, 0]) {
      const c = typeof AbortController === 'function' ? new AbortController() : null, u = c && setTimeout(() => c.abort(), 45000);
      try { const r = await holeKlang(basis, d, endung, c ? { signal: c.signal } : undefined); if (r.ok) return r.b; if (r.status < 500) { nichtDa.add(d); return null; } } catch (e) { fehlt.add(d); } finally { clearTimeout(u); }
      if (pause) await warteMs(pause);
    } return null;
  }
  function klar(d) {                                           // -> Promise<{ b, ab, bis }|null>
    if (!ctx) return Promise.resolve(null);
    if (!lade.has(d)) lade.set(d, (startFertig || STARTPAKET.includes(d) ? Promise.resolve() : tor).then(() => hole(d)).then(b => b && ctx ? new Promise(ja => { let p; try { p = ctx.decodeAudioData(b, ja, () => ja(null)); } catch (e) { ja(null); } if (p && p.catch) p.then(ja, () => ja(null)); }) : null).then(b => {
      if (!b) { fehlt.add(d); return null; } roh.set(d, Promise.resolve(null));
      puffer.set(d, SCHLEIFE[d] ? nahtlos(b, SCHLEIFE[d]) : { b, ab: einsatz(b) }); return puffer.get(d);
    }).catch(() => null));
    return lade.get(d);
  }
  function nahtlos(b, dauer) {
    const r = b.sampleRate, a = Math.round(RAND / 2 * r), l = Math.round(dauer * r), e = a + l, u = Math.min(Math.round(.04 * r), b.length - e);
    if (u > 0) for (let c = 0; c < b.numberOfChannels; c++) { const x = b.getChannelData(c); for (let i = 0; i < u; i++) { const q = i / u; x[a + i] = x[e + i] * (1 - q) + x[a + i] * q; } }
    return { b, ab: a / r, bis: Math.min(e, b.length) / r, dauer: l / r };
  }
  function einsatz(b) { const x = b.getChannelData(0), n = Math.min(x.length, b.sampleRate * .08 | 0); let m = 0; for (let i = 0; i < x.length; i += 7) { const q = Math.abs(x[i]); if (q > m) m = q; } for (let i = 0; i < n; i++) if (Math.abs(x[i]) > m * .004) return Math.max(0, i - 24) / b.sampleRate; return 0; }
  async function reihe(liste, hand = 5) { const q = [...new Set(liste)]; await Promise.all(Array.from({ length: hand }, async () => { while (q.length) await klar(q.shift()); })); }
  function brauchtDateien(n) {
    if (FILM[n]) { const f = FILM[n]; return [...f.zeilen, ...f.immer, f.zufall].flatMap(z => dateien(typeof z[0] === 'number' ? z[1] : z[0])); }
    if (ABLAUF[n]) return [...ABLAUF[n].map(z => z[1]), ...(ABLAUF[n].mit || [])].flatMap(dateien); if (KLANG[n]) return dateien(n); const s = BEDARF[n] || BEDARF[GLEICH[n]]; return s ? s.flatMap(dateien) : [];
  }
  function bereite(n) { if (!ctx) return Promise.resolve(false); if (geholt.has(n)) return geholt.has(n) && reihe(brauchtDateien(n)).then(() => true); geholt.add(n); return reihe(brauchtDateien(n), 4).then(() => true); }
  const gain = (v, ziel) => { const g = ctx.createGain(); g.gain.value = v; if (ziel) g.connect(ziel); return g; };
  const filter = (typ, f, ziel, q = .7) => { const b = ctx.createBiquadFilter(); b.type = typ; b.frequency.value = f; b.Q.value = q; if (ziel) b.connect(ziel); return b; };
  const setze = (param, v, zeit = .05) => { const t = jetzt(); try { param.cancelScheduledValues(t); param.setTargetAtTime(v, t, Math.max(.001, zeit / 3)); } catch (e) { param.value = v; } };
  const wert = (param, t) => { const r = rampen.get(param); return !r ? param.value : t >= r[2] ? r[3] : r[1] + (r[3] - r[1]) * klemm((t - r[0]) / (r[2] - r[0]), 0, 1); };       // selbst gerechnet: manche Browser liefern in value nur den zuletzt gesetzten Wert, nicht den der laufenden Rampe
  function rampe(param, v, dauer) { const t = jetzt(), w = wert(param, t); rampen.set(param, [t, w, t + Math.max(.005, dauer), v]); try { if (param.cancelAndHoldAtTime) param.cancelAndHoldAtTime(t); else param.cancelScheduledValues(t); param.setValueAtTime(w, t); param.linearRampToValueAtTime(v, t + Math.max(.005, dauer)); } catch (e) { param.value = v; } }      // der feste Wert bei t muss sein: sonst rechnet der Browser die Rampe ab dem letzten Ereignis, und das Ende knackt
  function panner(ort, { modell, ref = .75, roll = .85 } = {}) {
    const p = ctx.createPanner(); p.panningModel = modell || (hrtf ? 'HRTF' : 'equalpower'); p.distanceModel = 'inverse'; p.refDistance = ref; p.rolloffFactor = roll; p.maxDistance = 1000; stelle(p, ort); return p;
  }
  function stelle(p, [x, y, z]) { if (p.positionX) { p.positionX.value = x; p.positionY.value = z; p.positionZ.value = -y; } else p.setPosition(x, z, -y); }    // Raum (Ost, Nord, oben) -> Web Audio (rechts, oben, hinten)
  const HALL = { rechner: .20, nah: .27, zimmer: .32, boxen: .24 };
  function baue() {
    if (hrtf === null) hrtf = !(typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches) && (navigator.hardwareConcurrency || 4) > 4;
    const begr = ctx.createDynamicsCompressor(); begr.threshold.value = -9; begr.knee.value = 9; begr.ratio.value = 6; begr.attack.value = .004; begr.release.value = .18;
    laut = gain(0, ctx.destination); begr.connect(laut); meister = gain(1, begr); mess = ctx.createAnalyser(); mess.fftSize = 1024; mess.smoothingTimeConstant = .55; meister.connect(mess); messD = new Float32Array(mess.fftSize); messF = new Uint8Array(mess.frequencyBinCount);
    sprecher = ctx.listener; const hall = ctx.createConvolver(); hall.normalize = false; hall.buffer = hallraum(ctx); hall.connect(meister);
    const weg = (name, davor) => { const g = gain(0, meister), w = wege[name] = { g, ein: davor ? davor(g) : g }; if (HALL[name]) { const n = gain(HALL[name], hall); w.nassG = gain(0, n); w.nass = davor ? davor(w.nassG) : w.nassG; w.nass.channelCount = 1; w.nass.channelCountMode = 'explicit'; } return g; };
    wege = {}; const dumpf = []; weg('rechner', g => { const f = filter('lowpass', 18000, g, .5); dumpf.push(f); return f; }); wege.rechner.dumpf = dumpf;
    weg('nah'); weg('zimmer'); weg('raumton'); weg('boxen', g => filter('highpass', 170, filter('lowpass', 7600, g)));
    weg('musik'); const teiler = ctx.createChannelSplitter(2), boxen = gain(1, wege.musik.g), nassM = gain(0, gain(.14, hall)); wege.musik.ein = gain(1); wege.musik.kopf = gain(0, wege.musik.g); wege.musik.box = boxen; wege.musik.nassG = nassM; wege.musik.ein.connect(wege.musik.kopf); wege.musik.ein.connect(teiler);
    [['box_l', 0], ['box_r', 1]].forEach(([o, c]) => { const p = panner(P[o], { ref: .8, roll: .6 }); teiler.connect(p, c); teiler.connect(nassM, c); p.connect(boxen); });
    weg('garten'); const ein = gain(1); ein.channelCount = 2; ein.channelCountMode = 'explicit'; const fern = gain(0, wege.garten.g), offen = gain(0, wege.garten.g), klapp = filter('lowpass', 16000, null, .4); wege.garten.ein = ein; ein.connect(klapp); Object.assign(wege.garten, { fern, offen, klapp });
    const mono = gain(1.05), scheibe = filter('lowpass', 3800, null, .4), pf = panner(P.fenster, { ref: 1.6, roll: .7 }); mono.channelCount = 1; mono.channelCountMode = 'explicit'; klapp.connect(mono); mono.connect(scheibe); scheibe.connect(pf); pf.connect(fern); fern.connect(gain(.12, hall));
    const halb = ctx.createChannelSplitter(2); klapp.connect(halb); [[-900, 0], [900, 1]].forEach(([x, c]) => { const p = panner([x, 40, 1.5], { modell: 'equalpower', roll: 0 }); halb.connect(p, c); p.connect(offen); });
    mische(.01); const w = wo; blick = ''; hoerer({ pos: w, yaw: yaw0 }); if (!stummAn) laut.gain.setTargetAtTime(vol, jetzt(), .12);
  }
  function mische(blende = 1.2) {
    if (!wege) return; const s = SZENE[szeneName], o = Math.max(s.offen, naehe * .75), k = szeneName === 'kopfhoerer' ? 1 : 0, film = spiele.size > 0, leiser = { rechner: film ? .4 : 1, musik: film && !k ? .3 : 1, raumton: film ? .7 : 1 };      // waehrend einer Enthuellung tritt der Rest zurueck
    for (const n of ['rechner', 'nah', 'zimmer', 'raumton', 'boxen', 'musik']) { const v = s[n] * (leiser[n] || 1); setze(wege[n].g.gain, v, blende); if (wege[n].nassG) setze(wege[n].nassG.gain, n === 'musik' ? v * (1 - k) : v, blende); }
    for (const f of wege.rechner.dumpf) setze(f.frequency, s.dumpf, blende); setze(wege.garten.g.gain, (s.garten + (1 - s.garten) * naehe * (k ? 0 : .6)) * (zu ? .07 : 1) * (film ? .38 : 1), blende); setze(wege.garten.klapp.frequency, zu ? 480 : 16000, blende);
    setze(wege.garten.offen.gain, Math.sin(o * Math.PI / 2), blende); setze(wege.garten.fern.gain, Math.cos(o * Math.PI / 2), blende); setze(wege.musik.kopf.gain, k, blende * .6); setze(wege.musik.box.gain, 1 - k, blende * .6);
  }
  function quelle(z, def, { ort, rate = 1, pegel, rund = false }) {
    const q = ctx.createBufferSource(), g = gain(pegel), ende = [g]; q.buffer = z.b; const tempo = rate * (def.rate || 1) * (def.streu ? 1 + (Math.random() * 2 - 1) * def.streu : 1); q.playbackRate.value = tempo; if (rund) { q.loop = true; q.loopStart = z.ab; q.loopEnd = z.bis; } q.connect(g);
    const w = wege[def.weg] || wege.nah, frei = def.weg === 'garten' || def.weg === 'musik' || def.weg === 'raumton'; let p = null; if (w.nass && !frei) g.connect(w.nass);
    if (frei) g.connect(w.ein);
    else if (def.breit && !ort) { const t = ctx.createChannelSplitter(2), wand = BREIT[def.breit]; g.connect(t); ende.push(t); wand.forEach((o, c) => { const r = panner(o, { modell: 'equalpower' }); t.connect(r, z.b.numberOfChannels > 1 ? c : 0); r.connect(w.ein); ende.push(r); }); }
    else { const platz = ort || def.ort, o = typeof platz === 'string' ? P[platz] || P.monitor : platz; if (o) { p = panner(o); g.connect(p); p.connect(w.ein); ende.push(p); } else g.connect(w.ein); }
    return { q, g, p, tempo, loese() { for (const e of ende) try { e.disconnect(); } catch (f) { /* egal */ } } };
  }
  const waehle = n => { const d = dateien(n); if (d.length < 2) return d[0]; const da = d.filter(x => puffer.has(x) && x !== letzte[n]); let i; if (da.length) i = da[Math.random() * da.length | 0]; else do i = d[Math.random() * d.length | 0]; while (i === letzte[n]); letzte[n] = i; return i; };
  function klang(name, { ort, laut: l = 1, rate = 1, wann = 0, seit = 0 } = {}) {
    let n = KLANG[name] ? name : null, datei; if (!n) { const m = /^(.*)_\d+$/.exec(name); if (m && KLANG[m[1]]) { n = m[1]; datei = name; } else return null; }
    const def = KLANG[n]; if (def.rund) return kurzAn(n, { laut: l, ort, rate }); if (!ctx || stummAn || document.hidden || ctx.state !== 'running' && performance.now() - geboren > 1500) return null;
    const t = jetzt(), vor = zuletzt[n] === undefined ? -99 : zuletzt[n]; if (t + wann - vor < (def.pause || .022) || stimmenDa.size > 30) return null; zuletzt[n] = t + wann;
    const d = datei || waehle(n), h = { stopp(b = .08) { h.aus = true; if (h.s) { rampe(h.s.g.gain, 0, b); try { h.s.q.stop(jetzt() + b + .02); } catch (e) { /* schon zu Ende */ } } } };
    const los = z => {
      if (!z || h.aus || !ctx) return; const spaet = jetzt() - (t + wann); let s0 = seit + (seit > 0 ? Math.max(0, spaet) : 0); if (spaet > .3 && !seit) { if (z.b.duration < 1.6 || spaet > z.b.duration * .4) return; s0 = spaet; } if (s0 > .02 && s0 > z.b.duration - .15) return;
      const s = quelle(z, def, { ort, rate, pegel: dB(def.g) * l }), beginn = Math.max(t + wann, jetzt()); if (s0 > .02) { const v = s.g.gain.value; s.g.gain.setValueAtTime(0, beginn); s.g.gain.linearRampToValueAtTime(v, beginn + .12); rampen.set(s.g.gain, [beginn, 0, beginn + .12, v]); }
      stimmenDa.add(h); s.q.onended = () => { stimmenDa.delete(h); s.loese(); }; s.q.start(beginn, z.ab + s0); h.s = s;
    };
    const z = puffer.get(d); if (z) los(z); else klar(d).then(los); return h;
  }
  function kurzAn(n, o) {
    if (!ctx || stummAn || document.hidden || soll.get(n) && !kurz.has(n)) return null; schleife(n, true, { ...o, blende: .08 }); const u = setTimeout(() => { if (kurz.get(n) === u) schleife(n, false, { blende: .3 }); }, 1600); kurz.set(n, u);
    return { stopp(b = .08) { if (kurz.get(n) === u) schleife(n, false, { blende: b }); } };
  }
  function schleife(name, an = true, { blende = 1, laut: l = 1, ort, rate = 1, ab = 0 } = {}) {
    if (!KLANG[name] || !KLANG[name].rund) return null; clearTimeout(kurz.get(name)); kurz.delete(name); const def = KLANG[name]; soll.set(name, an ? { l, ort, rate, ab, blende } : null); if (!ctx) return null;
    const da = lauf.get(name);
    if (!an) { if (da) { lauf.delete(name); rampe(da.g.gain, 0, blende); da.q.onended = da.loese; try { da.q.stop(jetzt() + blende + .05); } catch (e) { /* egal */ } } return null; }
    if (da) { rampe(da.g.gain, dB(def.g) * l, blende); if (da.p && ort) stelle(da.p, typeof ort === 'string' ? P[ort] || P.monitor : ort); tempo(da, rate * (def.rate || 1)); return da; }
    const los = z => { const w = soll.get(name); if (!z || !w || lauf.has(name) || !ctx) return; const s = quelle(z, def, { ort: w.ort, rate: w.rate, pegel: 0, rund: true }), a = typeof w.ab === 'function' ? w.ab() : w.ab || 0, p = (a % z.dauer + z.dauer) % z.dauer; s.q.start(0, z.ab + p); Object.assign(s, { p0: p, t0: jetzt(), dauer: z.dauer }); lauf.set(name, s); rampe(s.g.gain, dB(def.g) * w.l, w.blende); };
    const d = dateien(name)[0], z = puffer.get(d); if (z) los(z); else klar(d).then(los); return lauf.get(name) || null;
  }
  const stelleIn = s => s.p0 + (jetzt() - s.t0) * s.tempo;                                                                                         // wo im Ring steht die Schleife
  function tempo(s, r) { if (Math.abs(r - s.tempo) < 1e-6) return; s.p0 = stelleIn(s); s.t0 = jetzt(); s.tempo = r; s.q.playbackRate.value = r; }
  function ablauf(name, opt = {}) {
    const m = /^(schatten|regal)(_|$)/.exec(name); if (m && !ABLAUF[name]) return spieleFilm(m[1], opt); const f = ABLAUF[name], l = opt.laut ?? 1; if (!f) return { dauer: 0, abbruch() {} }; bereite(name); for (const x of [name, ...(LOEST_AB[name] || [])]) folgenDa.get(x)?.abbruch(); const offen = new Map(), hs = []; let ende = 0;
    const F = { dauer: 0, abbruch: () => { for (const [u, aus] of offen) { clearTimeout(u); aus?.(); } offen.clear(); hs.forEach(h => h && h.stopp(.3)); if (folgenDa.get(name) === F) folgenDa.delete(name); } };      // was sie noch ausgeschaltet haette, geht sofort aus
    for (const [t, n, an, b] of f) { ende = Math.max(ende, t); const los = () => { if (an === undefined) hs.push(klang(n, { laut: l })); else schleife(n, an, { blende: b, laut: l }); }; if (t < .02) los(); else { const u = setTimeout(() => { offen.delete(u); los(); }, t * 1000); offen.set(u, an === false ? los : null); } }
    F.dauer = ende; folgenDa.set(name, F); return F;
  }
  function spieleFilm(name, { film, takt, ab = 0, laut: l = 1 } = {}) {
    const F = FILM[name], leer = { dauer: F.lauf / BILDER, abbruch() {}, get stelle() { return 0; } }; if (!ctx) return leer; spiele.get(name)?.abbruch(.3); bereite(name);
    const uhr = typeof takt === 'function' ? takt : film ? () => { const v = film.jetzt; return !v || film.rueckwaerts || film.lauf?.vor ? null : v.loop ? F.lauf / BILDER + v.currentTime : v.currentTime; } : null;
    const B = BILDER, LAUF = F.lauf / B, RING = F.ring / B, VOR = .16, hs = new Set(), getan = new Set(), t0 = jetzt() + .03 - ab, protokoll = []; let pos = null, letzteZ = 0, umlauf = 0, gesehen = false, fern = 0, warte = performance.now(), gluecks = 0, aus = false, blickDa = F.blick(yaw0), gemischt = false, fehler = 0, schnell = 1, steht = 0;
    const lies = () => { if (!uhr) return jetzt() - t0; let z = null; try { z = uhr(); } catch (e) { /* Film weg */ } if (z === null || z === undefined || !isFinite(z)) return null; if (z >= LAUF) { if (z < letzteZ - RING / 2) umlauf++; letzteZ = z; z += umlauf * RING; } else letzteZ = z; return z; };
    const S = { get stelle() { return pos; }, get bild() { return pos === null ? null : pos * B; }, get versatz() { return fehler; }, protokoll, dauer: LAUF, abbruch(blende = 1.2) { if (aus) return; aus = true; clearInterval(takter); if (spiele.get(name) === S) { spiele.delete(name); mische(1.5); } for (const h of hs) h && h.stopp(blende); for (const z of [...F.zeilen, ...F.immer]) if (typeof z[2] === 'boolean' && !F.bleibt.includes(z[1])) schleife(z[1], false, { blende }); } };
    const phase = p => p < LAUF ? LAUF - (LAUF - p) / schnell : p;      // im schnellen Anlauf so einsteigen, dass der Puls stimmt, sobald die Bildschleife beginnt
    const zeile = (z, t, kennung) => {                         // t: Filmsekunde des Hauptschlags
      const [, n, a, b, c] = z, def = KLANG[n], fehltNoch = (t - pos) / schnell - (def.treff || 0); if (fehltNoch > (typeof a === 'boolean' ? .02 : VOR) || getan.has(kennung)) return; getan.add(kennung);
      if (typeof a === 'boolean') { schleife(n, a, { blende: b ?? 1, laut: (c ?? 1) * l, ab: def.schlag === undefined ? 0 : () => phase(lies() ?? pos) - def.schlag / B }); protokoll.push([n, t * B, pos * B]); return; }
      const lang = Math.max(...dateien(n).map(d => puffer.get(d)?.b.duration || 0)); if (fehltNoch < -.25 && !(lang > 2.5 && -fehltNoch < lang * .6)) return;                 // verpasst: kurze Klaenge fallen weg, lange steigen mittendrin ein
      hs.add(klang(n, { laut: (typeof a === 'number' ? a : 1) * l, wann: Math.max(0, fehltNoch), seit: Math.max(0, -fehltNoch) })); protokoll.push([n, t * B, pos * B + (Math.max(0, fehltNoch) + (def.treff || 0)) * schnell * B]);
    };
    const schlag = () => {
      if (aus || !ctx) return; if (ctx.state !== 'running' && !uhr) return; const z = lies(); if (z === null) { const w = performance.now() - (gesehen ? fern || (fern = performance.now()) : warte); if (gesehen && w > 220) S.abbruch(1.1); else if (!gesehen && w > 9000) { S.abbruch(.1); if (F.ersatz) ablauf(F.ersatz, { laut: l }); } return; }
      fern = 0; gesehen = true; steht = z === pos ? steht + 1 : 0; pos = z; schnell = pos < LAUF ? klemm(+film?.jetzt?.playbackRate || 1, .25, 4) : 1; if (!gemischt) { gemischt = true; mische(.5); } if (F.blick(yaw0)) blickDa = true; else if (blickDa && !uhr) { S.abbruch(1.2); return; }                    // ohne Film verraet nur der Blick, dass niemand mehr hinsieht
      F.zeilen.forEach((q, i) => zeile(q, q[0] / B, 'a' + i)); if (pos > LAUF - .5) { const k = Math.max(0, Math.floor((pos + VOR - LAUF) / RING)); F.immer.forEach((q, i) => { const t = q[0] / B + k * RING; if (t > pos - .4) zeile(q, t, 'r' + k + '_' + i); }); }
      if (pos > LAUF) { gluecks = gluecks || pos + 1.2 + Math.random() * 3; const [n, a, b, c] = F.zufall; if (pos > gluecks) { gluecks = pos + a + Math.random() * (b - a); hs.add(klang(n, { laut: c * l * (.55 + Math.random() * .45), ort: zufallsort(name) })); } }
      if (steht > 9) fehler = 0; else for (const [n, s] of lauf) if (KLANG[n].schlag !== undefined && soll.get(n)) { let e = ((phase(pos) - KLANG[n].schlag / B - stelleIn(s)) % s.dauer + s.dauer) % s.dauer; if (e > s.dauer / 2) e -= s.dauer; fehler = e; tempo(s, Math.abs(e) < .025 ? 1 : 1 + klemm(e * .06, -.006, .006)); }    // der Puls bleibt am Bild: hoechstens 10 Cent schneller oder langsamer
      for (const h of hs) if (h && h.s && !stimmenDa.has(h)) hs.delete(h);
    };
    spiele.set(name, S); const takter = setInterval(schlag, 33); schlag(); return S;
  }
  function zufallsort(name) { const [a, b] = BREIT[name === 'schatten' ? 'westwand' : 'regalwand'], q = Math.random(); return [a[0], a[1] + (b[1] - a[1]) * q, 1.05 + Math.random() * .9]; }
  function hoerer({ pos, yaw = 0, pitch = 0 } = {}) {
    yaw0 = ((yaw + 180) % 360 + 360) % 360 - 180; if (pos) wo = [pos[0], pos[1], pos[2]]; if (!sprecher) return; if (startFertig) { if (yaw0 < -12) bereite1('schatten'); else if (yaw0 > 12) bereite1('regal'); }          // wer sich hindreht, dem liegt der Ton schon bereit
    const neu = [wo[0].toFixed(3), wo[1].toFixed(3), wo[2].toFixed(3), yaw.toFixed(1), pitch.toFixed(1)].join(); if (neu === blick) return; blick = neu; const a = yaw * Math.PI / 180, b = pitch * Math.PI / 180, c = Math.cos(b), f = [Math.sin(a) * c, Math.sin(b), -Math.cos(a) * c], o = [-Math.sin(a) * Math.sin(b), c, Math.cos(a) * Math.sin(b)];
    if (sprecher.positionX) { const t = jetzt(), s = (p, v) => p.setTargetAtTime(v, t, .02); s(sprecher.positionX, wo[0]); s(sprecher.positionY, wo[2]); s(sprecher.positionZ, -wo[1]); s(sprecher.forwardX, f[0]); s(sprecher.forwardY, f[1]); s(sprecher.forwardZ, f[2]); s(sprecher.upX, o[0]); s(sprecher.upY, o[1]); s(sprecher.upZ, o[2]); }
    else { sprecher.setPosition(wo[0], wo[2], -wo[1]); sprecher.setOrientation(f[0], f[1], f[2], o[0], o[1], o[2]); }
    const d = Math.hypot(wo[0] - 1.28, wo[1] - 1.98, (wo[2] - 1.5) * .5), n = klemm((1.7 - d) / 1.35, 0, 1), g = n * n * (3 - 2 * n); if (Math.abs(g - naehe) > .012) { naehe = g; mische(Math.max(.3, blendeBis - jetzt())); }
  }
  const bereite1 = n => { if (!geholt.has(n)) bereite(n); };
  function szene(name, { blende = 1.6 } = {}) {
    const n = SZENE[name] ? name : GLEICH[name]; if (!n) return; szeneName = n; blendeBis = jetzt() + blende; mische(blende); if (startFertig) bereite1(n);
    if (n === 'fenster' && !grillenDa && ctx && !stummAn) { grillenDa = true; klang('grillen'); setTimeout(() => { if (szeneName === 'fenster') klang('libelle'); }, 9000); }
  }
  function lebe() {
    if (!leben || uhrwerk) return; let holz = 14 + Math.random() * 30, platte = 5 + Math.random() * 8;
    uhrwerk = setInterval(() => {
      if (!ctx || ctx.state !== 'running' || spiele.size) return;
      if (lauf.has('raum') && --holz < 0) { holz = 28 + Math.random() * 60; klang('holz', { ort: [Math.random() * 3 - 1.5, Math.random() * 3 - 1.6, Math.random() < .5 ? .05 : 2.3], laut: .5 + Math.random() * .5 }); }
      if (lauf.has('luefter') && --platte < 0) { platte = 6 + Math.random() * 17; klang('zugriff', { laut: .35 + Math.random() * .4 }); }
    }, 1000); if (uhrwerk.unref) uhrwerk.unref();
  }
  const warteMs = ms => new Promise(ja => setTimeout(ja, ms)), melde = () => { const s = anlage.stand(); for (const f of meldung) try { f(s); } catch (e) { /* fremd */ } };
  async function laeuftWirklich(frist) {                       // resume() darf fuer immer haengen, also zaehlt nur die Uhr des AudioContext
    const bis = performance.now() + frist; while (ctx && performance.now() < bis) { if (ctx.state === 'running') { const a = ctx.currentTime; await warteMs(60); if (ctx && ctx.state === 'running' && ctx.currentTime > a) return true; } else await warteMs(40); } return false;
  }
  const nachholen = () => { for (const [n, w] of soll) if (w && !lauf.has(n)) schleife(n, true, { laut: w.l, ort: w.ort, rate: w.rate, ab: w.ab, blende: w.blende }); };      // gewuenschte Schleifen, die noch fehlen
  function lege() {                                            // AudioContext anlegen, nur einmal
    if (ctx) return true; if (!AC) return false; try { ctx = new AC({ latencyHint: 'interactive' }); } catch (e) { try { ctx = new AC(); } catch (f) { ctx = null; return false; } }
    try { const s = ctx.createBufferSource(); s.buffer = ctx.createBuffer(1, 1, ctx.sampleRate); s.connect(ctx.destination); s.start(0); baue(); } catch (e) { ctx = null; wege = null; sprecher = null; return false; }
    tor = new Promise(ja => { torAuf = ja; }); const wecke = () => { if (ctx && !document.hidden && ctx.state !== 'running' && ctx.state !== 'closed') ctx.resume().catch(() => {}); }; anlage._wecke = wecke; ctx.onstatechange = melde;
    document.addEventListener('visibilitychange', anlage._sicht = () => { if (!ctx) return; if (document.hidden) ctx.suspend().catch(() => {}); else wecke(); }); for (const e of ['pointerdown', 'keydown', 'touchend']) window.addEventListener(e, wecke, { passive: true }); window.addEventListener('online', anlage._netz = nachholen);
    geboren = performance.now(); lebe(); startP = Promise.race([reihe(STARTPAKET, 6), warteMs(9000)]).then(() => { if (!ctx) return; startFertig = true; torAuf(); bereite1(szeneName); melde(); }); nachholen(); return true;
  }
  const anlage = {
    get bereit() { return !!ctx && ctx.state === 'running'; }, get kontext() { return ctx; }, get geladen() { return puffer.size; }, get laeuft() { return !!ctx && ctx.state === 'running' && puffer.size > 0 && !stummAn; }, namen: NAMEN,
    vorladen() { STARTPAKET.forEach(hole); return anlage; }, bereite,
    async starten() {
      if (!lege()) return false; anlage._wecke(); const uhrDa = await laeuftWirklich(1800); if (!uhrDa) { melde(); return false; }
      await Promise.race([startP, (async () => { while (ctx && !puffer.size && !startFertig) await warteMs(40); })(), warteMs(6000)]); melde(); return anlage.laeuft;
    },
    stand() {                                                  // { laeuft, stumm, grund, geladen, fehlt, schleifen }
      const grund = !AC ? 'Dieser Browser kann keinen Ton.' : !ctx ? 'Noch nicht gestartet.' : ctx.state !== 'running' ? 'Der Browser hält den Ton an, bis jemand klickt oder tippt.' : !puffer.size ? (startFertig ? 'Keine Klangdatei gefunden.' : 'Klänge werden geladen.') : stummAn ? 'Ton ist ausgeschaltet.' : '';
      return { laeuft: anlage.laeuft, stumm: stummAn, grund, geladen: puffer.size, fehlt: [...fehlt], schleifen: [...lauf.keys()], folgen: [...spiele.keys()] };
    },
    beiAenderung(f) { meldung.add(f); return () => meldung.delete(f); },
    klang, schleife, hoerer, szene, ablauf,
    rezepte(f) { rezept = f; },
    signal(n, d) {
      if (!SIGNAL[n] && rezept && ctx?.state === 'running' && !stummAn && wege) try { const b = rezept(ctx, n); if (b) { const s = quelle({ b, ab: 0 }, { weg: 'boxen' }, { ort: 'boxen', pegel: dB(-9) * klemm(d?.laut ?? 1, 0, 1.5) }); s.q.onended = () => s.loese(); s.q.start(); return s; } } catch (e) { /* dann der Ersatz */ }
      const k = SIGNAL[n] || SIGNAL[d?.ersatz]; if (!k) return null; const o = {}; if (d && typeof d === 'object') for (const e of ['laut', 'rate', 'wann']) if (typeof d[e] === 'number' && isFinite(d[e])) o[e] = d[e]; return klang(k, o); },
    probe({ werte, rate = 22050, laut: l = 1 } = {}) { if (!werte?.length || !ctx || ctx.state !== 'running' || stummAn || !wege) return false; try { const b = ctx.createBuffer(1, werte.length, rate); b.getChannelData(0).set(werte); anlage._probe?.(); const s = quelle({ b, ab: 0 }, { weg: 'boxen' }, { ort: 'boxen', pegel: dB(-9) * klemm(l, 0, 1.5) }); s.q.onended = () => s.loese(); anlage._probe = () => { try { s.q.stop(); } catch (e) { /* schon zu Ende */ } }; s.q.start(); return true; } catch (e) { return false; } },
    stumm(an = true) { const neu = !!an !== stummAn; stummAn = !!an; if (laut) setze(laut.gain, stummAn ? 0 : vol, .25); if (neu) melde(); }, get istStumm() { return stummAn; },
    lautstaerke(v) { if (v === undefined) return vol; vol = klemm(+v || 0, 0, 1.25); if (laut && !stummAn) setze(laut.gain, vol, .1); return vol; },
    rollladen(z = 1) { zu = !!z; mische(1.8); },
    analyse() {
      if (!mess || ctx.state !== 'running' || stummAn) { pegelG *= .9; bassG *= .9; return { pegel: pegelG, bass: bassG }; }
      mess.getFloatTimeDomainData(messD); let s = 0; for (let i = 0; i < messD.length; i += 2) s += messD[i] * messD[i]; const p = klemm((20 * Math.log10(Math.sqrt(s / (messD.length / 2)) + 1e-7) + 58) / 46, 0, 1);
      mess.getByteFrequencyData(messF); const h = ctx.sampleRate / mess.fftSize, von = Math.max(1, Math.round(45 / h)), bis = Math.max(von + 1, Math.round(170 / h)); let b = 0; for (let i = von; i <= bis; i++) b += messF[i]; b = klemm(b / (bis - von + 1) / 255 * 1.25 - .2, 0, 1);
      pegelG += (p - pegelG) * (p > pegelG ? .6 : .14); bassG += (b - bassG) * (b > bassG ? .7 : .16); return { pegel: pegelG, bass: bassG };
    },
    beenden() { for (const s of spiele.values()) s.abbruch(.01); clearInterval(uhrwerk); uhrwerk = 0; if (anlage._sicht) document.removeEventListener('visibilitychange', anlage._sicht); if (anlage._wecke) for (const e of ['pointerdown', 'keydown', 'touchend']) window.removeEventListener(e, anlage._wecke); if (anlage._netz) window.removeEventListener('online', anlage._netz); if (ctx) { ctx.onstatechange = null; ctx.close().catch(() => {}); } ctx = wege = sprecher = laut = mess = null; blick = ''; startFertig = false; for (const f of [...folgenDa.values()]) f.abbruch(); kurz.forEach(clearTimeout); kurz.clear(); for (const n in zuletzt) delete zuletzt[n]; grillenDa = false; lauf.clear(); puffer.clear(); lade.clear(); roh.clear(); geholt.clear(); stimmenDa.clear(); torAuf && torAuf(); },
    _pruef: { get ausgang() { return laut; }, get folgen() { return spiele; }, get schleifen() { return lauf; }, stelle: n => { const s = lauf.get(n); return s ? stelleIn(s) : null; }, startpaket: STARTPAKET, brauchtDateien, impuls(ort, weg, { nurHall = false, nurTrocken = false } = {}) { const b = ctx.createBuffer(1, 64, ctx.sampleRate); b.getChannelData(0)[0] = 1; const s = quelle({ b, ab: 0 }, { weg }, { ort, pegel: 1 }); if (nurHall && s.p) s.p.disconnect(); if (nurTrocken) { s.g.disconnect(); s.g.connect(s.p); } s.q.start(); return s; } },
  };
  return anlage;
}
return {BILDER, FILM, RAND, SCHLEIFE, NAMEN, SCHLEIFEN, SZENEN, FOLGEN, STARTPAKET, NACHHALL, hallraum, tonAnlage};
})();
export const {BILDER, FILM, RAND, SCHLEIFE, NAMEN, SCHLEIFEN, SZENEN, FOLGEN, STARTPAKET, NACHHALL, hallraum, tonAnlage} = M0;
