/* Produktseite OneClick Motion. Die Rechnung entspricht applyTransformAnimation im Panel. */
{
'use strict';
// Sobald das Produkt bei Polar angelegt ist: Checkout-Link hier eintragen, dann wird aus dem Hinweis ein Kaufknopf.
const KAUF_LINK = '';
const $ = id => document.getElementById(id);
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const zahl = (n, s = 1) => n.toLocaleString('de-DE', { minimumFractionDigits: 0, maximumFractionDigits: s }).replace('-', '\u2212');

if (KAUF_LINK) {
  $('kaufen').href = KAUF_LINK; $('kaufen').textContent = 'Jetzt kaufen'; $('kauf-hinweis').textContent = 'Zahlung und Rechnung über Polar.';
}

/* Vergleich oben */
const bilder = [...document.querySelectorAll('.vergleich .bild img')], uhren = [...document.querySelectorAll('.vergleich .uhr i')];
const DAUER = [3, 9], HAND = 12, PRO10 = 12;
let hand = false, start = performance.now();
const vergleichen = v => {
  hand = v; start = performance.now();
  $('v-hand').setAttribute('aria-pressed', v); $('v-ocm').setAttribute('aria-pressed', !v);
  $('tempo-a').textContent = zahl(v ? HAND / DAUER[0] : PRO10 / 10) + ' % je Sekunde';
  $('tempo-b').textContent = zahl(v ? HAND / DAUER[1] : PRO10 / 10) + ' % je Sekunde';
  $('v-text').textContent = v ? 'Zwei Keyframes von 100 auf 112 %: Das kurze Foto zoomt dreimal so schnell wie das lange.'
    : 'Tempo pro 10 Sekunden: Beide Fotos laufen gleich schnell, egal wie lang sie stehen.';
};
$('v-hand').onclick = () => vergleichen(true);
$('v-ocm').onclick = () => vergleichen(false);

/* Presets ausprobieren: der Beispiel-Layer ist 6 Sekunden lang und steht mit 115 % im Bild. */
const LANG = 6, GROSS = 1.15;
let gruppe = 'combo', aktiv = PRESETS.find(p => p.nr === '44'), pStart = start;
const weich = u => u * u * (3 - 2 * u);
function lage(p, t) {
  const d = p.durationSeconds && p.a === 'animateTransform' ? Math.min(p.durationSeconds, LANG) : LANG;
  let u = Math.min(t / d, 1); if (p.ease) u = weich(u);
  const f = d / 10 * u, l = { s: GROSS * (1 + (p.z || 0) * f / 100), r: (p.r || 0) * f, x: (p.x || 0) * f, y: (p.y || 0) * f, o: 1 };
  if (p.a === 'slide') {
    const rein = p.slideMode === 'in', k = rein ? 1 - weich(Math.min(t, 1)) : weich(Math.max(0, t - (LANG - 1)));
    if (p.slideDirection === 'left') l.x = -110 * k; if (p.slideDirection === 'right') l.x = 110 * k; if (p.slideDirection === 'bottom') l.y = 110 * k;
  }
  if (p.a === 'fadeOpacity') {
    if (p.fadeInSeconds) l.o = Math.min(l.o, t / p.fadeInSeconds);
    if (p.fadeOutSeconds) l.o = Math.min(l.o, Math.max(0, (LANG - t) / p.fadeOutSeconds));
  }
  if (p.a === 'popIn') { const q = Math.min(t / .8, 1); l.s = GROSS * (q < .7 ? 1.08 * weich(q / .7) : 1.08 - .08 * weich((q - .7) / .3)); }
  if (p.a === 'punchIn' && t > 2) l.s = GROSS * 1.2;
  if (p.a === 'wiggle' || p.a === 'addShakeLayer') {
    const w = p.wiggleFrequency * 6.283, a = p.wigglePositionAmount;
    l.x = a / 19.2 * (Math.sin(t * w) + Math.sin(t * w * 1.7 + 1)) / 2; l.y = a / 10.8 * (Math.sin(t * w * 1.2 + 2) + Math.sin(t * w * .8)) / 2;
    l.r = (p.wiggleRotationAmount || 0) * Math.sin(t * w * .9 + .5);
  }
  if (p.a === 'fit') l.s = p.nr === '03' ? .9 : 1;
  if (p.a === 'addFlash') l.hell = Math.max(0, t < 2 ? 1 - (2 - t) / .06 : 1 - (t - 2) / .3);
  if (p.a === 'addBlurDip') l.blur = Math.max(0, 1 - Math.abs(t - 2) / .35);
  return l;
}
const OHNE_BILD = ['clearTransformKeys', 'setInterpolation', 'addMarkers', 'trimToWorkArea', 'centerAnchorKeepVisual', 'setWorkAreaToSelected', 'setLayerDuration', 'extendSelectedToComp', 'sequenceFromCurrentTime', 'sequenceWithOverlap', 'removeTransformExpressions', 'setMotionBlur'];
function beschreibe(p) {
  if (OHNE_BILD.includes(p.a)) return 'Hilft beim Sortieren in der Timeline und verändert das Bild hier nicht.';
  if (p.a === 'shuffleKenBurns') return 'Wählt für jede ausgewählte Ebene zufällig eine ruhige Bewegung.';
  if (p.a !== 'animateTransform') return p.a === 'fit' ? 'Setzt die Größe passend zur Komposition.' : '';
  const e = lage(p, LANG), t = [];
  if (p.z) t.push(`Skalierung 100 auf ${zahl(e.s / GROSS * 100)} %`);
  if (p.r) t.push(`Drehung ${zahl(e.r)}°`);
  if (p.x) t.push(`${zahl(Math.abs(e.x))} % der Bildbreite nach ${p.x > 0 ? 'rechts' : 'links'}`);
  if (p.y) t.push(`${zahl(Math.abs(e.y))} % der Bildhöhe nach ${p.y > 0 ? 'unten' : 'oben'}`);
  return `Bei 6 Sekunden Ebenenlänge: ${t.join(', ')}.`;
}
function waehle(p) {
  aktiv = p; pStart = performance.now();
  if (p.a === 'shuffleKenBurns') aktiv = { ...p, a: 'animateTransform', z: [4, -4, 6][pStart % 3 | 0], x: [2, -2, 0][pStart / 7 % 3 | 0] };
  for (const b of $('liste').querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.nr === p.nr);
  $('p-werte').textContent = beschreibe(p);
  if (ruhig) male(pStart + LANG * 999);
}
function zeige(g) {
  gruppe = g;
  for (const b of $('gruppen').children) b.setAttribute('aria-pressed', b.dataset.g === g);
  $('liste').innerHTML = PRESETS.filter(p => p.g === g).map(p => `<li><button type="button" data-nr="${p.nr}" aria-pressed="${p.nr === aktiv.nr}">${p.de}</button></li>`).join('');
  $('liste').scrollTop = 0;
}
$('gruppen').innerHTML = ['zoom', 'pan', 'rotation', 'combo', 'opacity', 'transition', 'fx', 'fit', 'workflow'].map(g => `<button type="button" data-g="${g}">${GRUPPEN[g]} ${PRESETS.filter(p => p.g === g).length}</button>`).join('');
$('gruppen').onclick = e => { const b = e.target.closest('button'); if (b) { zeige(b.dataset.g); waehle(PRESETS.find(p => p.g === b.dataset.g)); } };
$('liste').onclick = e => { const b = e.target.closest('button'); if (b) waehle(PRESETS.find(p => p.nr === b.dataset.nr)); };

function male(jetzt) {
  bilder.forEach((b, i) => {
    const t = ruhig ? DAUER[i] : ((jetzt - start) / 1000) % DAUER[i], g = hand ? HAND * t / DAUER[i] : PRO10 * t / 10;
    b.style.transform = `scale(${1 + g / 100})`; uhren[i].style.transform = `scaleX(${t / DAUER[i]})`;
  });
  const t = ruhig ? Math.min((jetzt - pStart) / 1000, LANG) : ((jetzt - pStart) / 1000) % LANG, l = lage(aktiv, Math.max(0, t)), s = $('p-bild').style;
  s.transform = `translate(${l.x}%,${l.y}%) rotate(${l.r}deg) scale(${l.s})`; s.opacity = Math.max(0, l.o);
  s.filter = l.hell ? `brightness(${1 + l.hell * 6})` : l.blur ? `blur(${l.blur * 14}px)` : '';
  $('p-uhr').style.transform = `scaleX(${t / LANG})`;
}
zeige(gruppe); waehle(aktiv); vergleichen(false);
if (ruhig) male(performance.now() + 9000); else { const lauf = j => { male(j); requestAnimationFrame(lauf); }; requestAnimationFrame(lauf); }
}
