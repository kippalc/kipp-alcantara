const BAU = {"film":"system/kern.js","programme":["start","cuelaro","dateien","eingabe","einstellungen","einstieg","fernsehen","freeze","geraet","hilfe","kippscan","korb","malen","margin","musik","nachricht","notiz","oneclick","ordnen","rechner","schnitt","schoner","thomas","uhr","umweg","zimmer"],"ton":true,"funktionen":true,"datei":"raum.png","raum":1589948};
const M2 = (() => {
const istPng = b => { const d = new DataView(b); return b.byteLength > 57 && d.getUint32(0) === 0x89504e47 && d.getUint32(4) === 0x0d0a1a0a; };
async function entpacke(b, { selbst = false } = {}) {
  const d = new DataView(b), breit = d.getUint32(16) * 3, hoch = d.getUint32(20), teile = []; if (d.getUint16(24) !== 0x0802) throw new Error('PNG ist kein RGB mit 8 Bit');
  for (let p = 8; p < b.byteLength;) { const n = d.getUint32(p); if (d.getUint32(p + 4) === 0x49444154) teile.push(new Uint8Array(b, p + 8, n)); p += n + 12; }
  const gross = (breit + 1) * hoch; let roh = null; if (!selbst && typeof DecompressionStream === 'function') try { roh = new Uint8Array(await new Response(new Blob(teile).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()); } catch { roh = null; }
  if (roh?.length !== gross) roh = inflate(new Uint8Array(await new Blob(teile).arrayBuffer()), gross);
  for (let y = 0; y < hoch; y++) { const q = y * (breit + 1); if (roh[q]) throw new Error('PNG mit Zeilenfilter'); roh.copyWithin(y * breit, q + 1, q + 1 + breit); }       // Filterbytes herausschieben, ohne zweiten Speicher
  const k = new DataView(roh.buffer), laenge = k.getUint32(4, true); if (k.getUint16(0) !== 0x4b5a) throw new Error('PNG ohne Kennung'); if (!roh[2]) return roh.buffer.slice(16, 16 + laenge);
  const n = k.getUint32(8, true), m = k.getUint32(12, true), aus = new ArrayBuffer(laenge), E = new Uint16Array(aus, 0, n * 4), I = new Uint32Array(aus, n * 8, m); let o = 16;
  for (let c = 0; c < 4; c++, o += 2 * n) for (let i = 0, v = 0, a = o, h = o + n, z = c; i < n; i++, z += 4) { const u = roh[a++] | roh[h++] << 8; v += (u >>> 1) ^ -(u & 1); E[z] = v; }
  for (let i = 0, v = 0, a = o, h = o + m, g = h + m; i < m; i++) { const u = roh[a++] | roh[h++] << 8 | roh[g++] << 16; v += (u >>> 1) ^ -(u & 1); I[i] = v; } o += 3 * m;
  new Uint8Array(aus, n * 8 + m * 4).set(roh.subarray(o, o + laenge - n * 8 - m * 4)); return aus;
}
const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
const DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DX = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13], REIHE = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
function tafel(l) {                                             // Codelaengen -> Tafel mit 15 Bit: Zeichen << 4 | Laenge
  const n = new Uint16Array(16), ab = new Uint16Array(16), t = new Uint16Array(32768); for (const x of l) n[x]++; n[0] = 0; for (let i = 1, c = 0; i < 16; i++) ab[i] = c = (c + n[i - 1]) << 1;
  for (let i = 0; i < l.length; i++) { const x = l[i]; if (!x) continue; let c = ab[x]++, r = 0; for (let j = 0; j < x; j++, c >>= 1) r = r << 1 | c & 1; for (; r < 32768; r += 1 << x) t[r] = i << 4 | x; } return t;
}
function inflate(q, gross) {
  const aus = new Uint8Array(gross); let p = 2, o = 0, bits = 0, zahl = 0, ende = 0, fest = null;
  const hol = n => { while (zahl < n) { bits |= q[p++] << zahl; zahl += 8; } const v = bits & (1 << n) - 1; bits >>>= n; zahl -= n; return v; }, zeichen = t => { while (zahl < 15) { bits |= (p < q.length ? q[p] : 0) << zahl; p++; zahl += 8; } const e = t[bits & 32767], n = e & 15; if (!n) throw new Error('PNG beschaedigt'); bits >>>= n; zahl -= n; return e >> 4; };
  while (!ende) {
    ende = hol(1); const art = hol(2); if (art === 0) { p -= zahl >> 3; bits = zahl = 0; const n = q[p] | q[p + 1] << 8; p += 4; aus.set(q.subarray(p, p + n), o); p += n; o += n; continue; } if (art === 3) throw new Error('PNG beschaedigt');
    let L, D; if (art === 1) { if (!fest) { const l = new Uint8Array(288).fill(8); l.fill(9, 144, 256); l.fill(7, 256, 280); fest = [tafel(l), tafel(new Uint8Array(30).fill(5))]; } [L, D] = fest; }
    else { const nl = hol(5) + 257, nd = hol(5) + 1, nc = hol(4) + 4, c = new Uint8Array(19), l = new Uint8Array(nl + nd); for (let i = 0; i < nc; i++) c[REIHE[i]] = hol(3); const C = tafel(c); for (let i = 0; i < nl + nd;) { const s = zeichen(C); if (s < 16) l[i++] = s; else { const v = s === 16 ? l[i - 1] : 0; let n = s === 16 ? 3 + hol(2) : s === 17 ? 3 + hol(3) : 11 + hol(7); while (n--) l[i++] = v; } } L = tafel(l.subarray(0, nl)); D = tafel(l.subarray(nl)); }
    for (;;) { const s = zeichen(L); if (s < 256) { aus[o++] = s; continue; } if (s === 256) break; let n = LB[s - 257] + hol(LX[s - 257]); const e = zeichen(D); let a = o - DB[e] - hol(DX[e]); while (n--) aus[o++] = aus[a++]; if (o > gross) throw new Error('PNG beschaedigt'); }
  }
  if (o !== gross) throw new Error('PNG unvollstaendig'); return aus;
}
return {istPng, entpacke};
})();
const M1 = (() => {
const {entpacke, istPng} = M2;
class Lader {
  constructor(basis, { parallel = 6 } = {}) {
    this.basis = basis; this.parallel = parallel; this.offen = []; this.laufend = 0; this.bytes = 0; this.dauer = 0; this.pause = false; this.schranke = 55; this.fehler = new Set(); this.mappen = new Map(); this.pakete = new Map(); this.unterwegs = new Map();
  }
  nimmMappen(welt) {
    for (const [ordner, gruppen] of Object.entries(welt.mappen || {})) for (const g of gruppen) welt.orte[ordner.split('/')[0]].seiten.forEach((s, i) => this.mappen.set(`welt/${ordner}/${g}_${s}.webp`, [`welt/${ordner}/${g}.webp`, i]));
    for (const [datei, namen] of Object.entries(welt.pakete || {})) namen.forEach((n, i) => this.pakete.set(n, [datei, i]));      // was immer zusammen gebraucht wird, liegt ganz in einer Datei (bauen.mjs, paket)
  }
  teil([datei, nr], rang, zerlegt) {
    let m = this.unterwegs.get(datei); if (m) m.r.push(rang); else { const r = [rang], weg = () => { if (this.unterwegs.get(datei) === m) this.unterwegs.delete(datei); }; m = { r }; this.unterwegs.set(datei, m); m.teile = this.hole(datei, 'blob', () => Math.min(...r.map(f => f()))).then(b => b.arrayBuffer()).then(zerlegt); m.teile.then(weg, weg); }
    return m.teile.then(t => t[nr]);
  }
  allesFrei() { if (this.schranke < Infinity) { this.schranke = Infinity; this.weiter(); } }
  leere() { this.offen.length = 0; this.unterwegs.clear(); }   // nach einem verlorenen Grafikkontext wird alles neu bestellt
  hole(pfad, art, rang = () => 0, stand = null) {
    const mappe = this.mappen.get(pfad); if (mappe) return this.teil(mappe, rang, zerlege).then(alsBild); const paket = this.pakete.get(pfad); if (paket) return this.teil(paket, rang, packeAus).then(b => art === 'bild' ? alsBild(b) : b); const url = new URL(pfad, this.basis).href;
    if (this.fehler.has(url)) return Promise.reject(new Error('fehlt: ' + pfad));
    return new Promise((ja, nein) => { this.offen.push({ url, art, rang, stand, ja, nein, versuch: 0 }); this.weiter(); });
  }
  weiter() {
    while (!this.pause && this.laufend < this.parallel && this.offen.length) {
      let b = -1, br = Infinity;
      for (let i = this.offen.length - 1; i >= 0; i--) {
        const r = this.offen[i].rang();
        if (r === Infinity) { const [x] = this.offen.splice(i, 1); x.nein(new Error('veraltet')); if (b > i) b--; continue; }
        if (r <= br) { br = r; b = i; }
      }
      if (b < 0 || br >= this.schranke) return;
      const [a] = this.offen.splice(b, 1); this.laufend++;
      this.los(a).finally(() => { this.laufend--; this.weiter(); });
    }
  }
  async los(a) {
    const t = performance.now();
    try {
      const r = await fetch(a.url, { credentials: 'same-origin' });
      if (!r.ok) { if (r.status < 500 && ![408, 425, 429].includes(r.status)) this.fehler.add(a.url); throw new Error(r.status + ' ' + a.url); }      // ueberlasteter Server (429, 5xx): spaeter noch einmal, nur was wirklich fehlt, fehlt endgueltig
      let w;
      if (a.art === 'json') w = await r.json();
      else if (a.art === 'bin') { w = a.stand && r.body ? await stueckweise(r.body, a.stand) : await r.arrayBuffer(); this.bytes += w.byteLength; if (istPng(w)) w = await entpacke(w); }
      else { w = await r.blob(); this.bytes += w.size; if (a.art === 'bild') w = await alsBild(w); }
      this.dauer += performance.now() - t; a.ja(w);
    } catch (e) {
      if (!this.fehler.has(a.url) && a.versuch++ < 3) {            // Netz kurz weg: spaeter noch einmal
        setTimeout(() => { this.offen.push(a); this.weiter(); }, 600 * 2 ** a.versuch); return;
      }
      a.nein(e);
    }
  }
}
async function stueckweise(strom, stand) {
  const leser = strom.getReader(), teile = []; let n = 0; for (;;) { const { done, value } = await leser.read(); if (done) break; teile.push(value); n += value.length; stand(n); }
  return new Response(new Blob(teile)).arrayBuffer();
}
function zerlege(b) {
  const d = new DataView(b), t = []; for (let p = 12; p + 8 <= b.byteLength;) { const n = d.getUint32(p + 4, true); if (d.getUint32(p) === 0x414e4d46) { const k = new DataView(new ArrayBuffer(12)); k.setUint32(0, 0x52494646); k.setUint32(4, n - 12, true); k.setUint32(8, 0x57454250); t.push(new Blob([k, new Uint8Array(b, p + 24, n - 16)], { type: 'image/webp' })); } p += 8 + n + (n & 1); } return t;
}
function packeAus(b) {
  const d = new DataView(b), t = []; for (let p = 12; p + 8 <= b.byteLength;) { const n = d.getUint32(p + 4, true); if (d.getUint32(p) === 0x50414b54) t.push(new Blob([new Uint8Array(b, p + 8, n)], { type: d.getUint32(p + 8) === 0x89504e47 ? 'image/png' : 'image/webp' })); p += 8 + n + (n & 1); } return t;
}
let ohneWahl = false;
async function alsBild(blob) {
  if (!ohneWahl) {
    try { return await createImageBitmap(blob, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); }
    catch (e) { if (e instanceof TypeError) ohneWahl = true; else throw e; }
  }
  return createImageBitmap(blob);
}
return {Lader, alsBild};
})();
const M3 = (() => {
const fruehe = new WeakMap();
function bestelle(gl, vs, fs) {
  const p = gl.createProgram();
  for (const [t, q] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const s = gl.createShader(t); gl.shaderSource(s, '#version 300 es\n' + q.trim()); gl.compileShader(s); gl.attachShader(p, s); gl.deleteShader(s);
  }
  gl.linkProgram(p); return p;
}
function vorab(gl, vs, fs) { let m = fruehe.get(gl); if (!m) fruehe.set(gl, m = new Map()); m.set(vs + fs, bestelle(gl, vs, fs)); }
async function fertig(gl, anteil = () => {}, alle = [...gl.programme || []]) {
  const e = gl.getExtension('KHR_parallel_shader_compile'); if (!e) return; const ende = performance.now() + 20000;
  for (;;) { const n = alle.filter(o => o.da ||= o.bereit || gl.getProgramParameter(o.p, e.COMPLETION_STATUS_KHR)).length; anteil(n / alle.length); if (n === alle.length || gl.isContextLost() || performance.now() > ende) return; await new Promise(r => setTimeout(r, 12)); }
}
function programm(gl, vs, fs, name = '') {
  const m = fruehe.get(gl), p = m?.get(vs + fs) || bestelle(gl, vs, fs); m?.delete(vs + fs);
  const u = new Map();
  const o = {
    p, name, bereit: false,
    pruefe() {
      if (o.bereit) return;
      if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) {
        const l = gl.getAttachedShaders(p).map(s => gl.getShaderInfoLog(s)).join('\n') + gl.getProgramInfoLog(p); throw new Error('Shader ' + name + ': ' + l);
      }
      o.bereit = true;
    },
    an() { o.pruefe(); gl.useProgram(p); return o; },
    steht() { const e = !o.bereit && gl.getExtension('KHR_parallel_shader_compile'); return o.da ||= !e || gl.getProgramParameter(p, e.COMPLETION_STATUS_KHR); },
    u(n) { let l = u.get(n); if (l === undefined) { l = gl.getUniformLocation(p, n); u.set(n, l); } return l; },
    f(n, ...v) { const l = o.u(n); if (l) gl['uniform' + v.length + 'f'](l, ...v); return o; },
    i(n, ...v) { const l = o.u(n); if (l) gl['uniform' + v.length + 'i'](l, ...v); return o; },
    fv(n, k, v) { const l = o.u(n); if (l) gl['uniform' + k + 'fv'](l, v); return o; },
    m3(n, v) { const l = o.u(n); if (l) gl.uniformMatrix3fv(l, false, v); return o; },
    m4(n, v) { const l = o.u(n); if (l) gl.uniformMatrix4fv(l, false, v); return o; },
    tex(n, einheit, ziel, t) { gl.activeTexture(gl.TEXTURE0 + einheit); gl.bindTexture(ziel, t); return o.i(n, einheit); },
  };
  (gl.programme ||= []).push(o); return o;
}
function textur(gl, ziel, { min = gl.LINEAR, mag = gl.LINEAR, rand = gl.CLAMP_TO_EDGE } = {}) {
  const t = gl.createTexture(); gl.bindTexture(ziel, t);
  gl.texParameteri(ziel, gl.TEXTURE_MIN_FILTER, min); gl.texParameteri(ziel, gl.TEXTURE_MAG_FILTER, mag);
  gl.texParameteri(ziel, gl.TEXTURE_WRAP_S, rand); gl.texParameteri(ziel, gl.TEXTURE_WRAP_T, rand);
  return t;
}
function roheTexturen(gl) {     // Bilder ohne Farb- oder Alphaumrechnung uebernehmen
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
}
const VOLL_VS = `
out vec2 vUV;
void main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2); vUV = p; gl_Position = vec4(p*2.-1., 0., 1.); }`;
return {VOLL_VS, vorab, fertig, programm, textur, roheTexturen};
})();
const M6 = (() => {
const RAD = Math.PI / 180;
const klemme = (x, a, b) => x < a ? a : x > b ? b : x;
const misch = (a, b, t) => a + (b - a) * t;
const weich = (a, b, x) => { const t = klemme((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const abstand = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
function achsen(yaw, pitch, roll = 0) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  const f = [sy * cp, cy * cp, sp];
  let r = [cy, -sy, 0], u = [-sy * sp, -cy * sp, cp];
  if (roll) {
    const c = Math.cos(roll), s = Math.sin(roll), r0 = r, u0 = u;
    r = r0.map((v, i) => v * c + u0[i] * s); u = u0.map((v, i) => v * c - r0[i] * s);
  }
  return { r, u, f };
}
function sichtmatrix(pos, a, fov, seiten, nah, fern, vx = 0, vy = 0) {
  const t = 1 / Math.tan(fov / 2), sx = t / seiten, k = (fern + nah) / (nah - fern), l = 2 * fern * nah / (nah - fern);
  const { r, u, f } = a, d = v => v[0] * pos[0] + v[1] * pos[1] + v[2] * pos[2];
  const zr = [-f[0], -f[1], -f[2]], tr = -d(r), tu = -d(u), tz = d(f);
  const m = new Float32Array(16);
  for (let i = 0; i < 3; i++) {
    m[i * 4] = sx * r[i] - vx * zr[i]; m[i * 4 + 1] = t * u[i] - vy * zr[i]; m[i * 4 + 2] = k * zr[i]; m[i * 4 + 3] = -zr[i];
  }
  m[12] = sx * tr - vx * tz; m[13] = t * tu - vy * tz; m[14] = k * tz + l; m[15] = -tz;
  return m;
}
function projiziere(m, p) {
  const w = m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15];
  return [(m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12]) / w, (m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13]) / w, w];
}
function bildzeilen(q, fovx, fovy) {
  const [x, y, z, w] = q, tx = 1 / Math.tan(fovx * RAD / 2), ty = 1 / Math.tan(fovy * RAD / 2);
  const r = [1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w)];
  const u = [2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w)];
  const b = [2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y)];
  const m = new Float32Array(9);
  for (let i = 0; i < 3; i++) { m[i * 3] = r[i] * tx; m[i * 3 + 1] = u[i] * ty; m[i * 3 + 2] = -b[i]; }
  return m;
}
class Feder {
  constructor(wert = 0, w = 10) { this.x = wert; this.v = 0; this.ziel = wert; this.w = w; }
  setze(x) { this.x = this.ziel = x; this.v = 0; return this; }
  schritt(dt) {
    const w = this.w, d = this.x - this.ziel, c = this.v + w * d, e = Math.exp(-w * dt);
    this.x = this.ziel + (d + c * dt) * e; this.v = (this.v - w * c * dt) * e;
    if (Math.abs(this.x - this.ziel) < 1e-6 && Math.abs(this.v) < 1e-6) { this.x = this.ziel; this.v = 0; }
    return this.x;
  }
}
class Fahrt {
  constructor(p0, v0, a0, p1, T) {
    this.T = T; this.n = p0.length; this.c = p0.map((p, i) => {
      const c1 = v0[i] * T, c2 = a0[i] * T * T / 2, h = p1[i] - p - c1 - c2, hv = -(c1 + 2 * c2), ha = -2 * c2;
      return [p, c1, c2, 10 * h - 4 * hv + .5 * ha, -15 * h + 7 * hv - ha, 6 * h - 3 * hv + .5 * ha];
    });
    this.p1 = p1;
  }
  bei(t) {
    const s = klemme(t / this.T, 0, 1), T = this.T;
    if (s >= 1) return { p: this.p1.slice(), v: this.p1.map(() => 0), a: this.p1.map(() => 0), s: 1 };
    const p = [], v = [], a = [];
    for (const c of this.c) {
      p.push(c[0] + s * (c[1] + s * (c[2] + s * (c[3] + s * (c[4] + s * c[5])))));
      v.push((c[1] + s * (2 * c[2] + s * (3 * c[3] + s * (4 * c[4] + s * 5 * c[5])))) / T);
      a.push((2 * c[2] + s * (6 * c[3] + s * (12 * c[4] + s * 20 * c[5]))) / T / T);
    }
    return { p, v, a, s };
  }
}
function mal4(a, b) { const m = new Float64Array(16); for (let s = 0; s < 4; s++) for (let z = 0; z < 4; z++) for (let k = 0; k < 4; k++) m[s * 4 + z] += a[k * 4 + z] * b[s * 4 + k]; return m; }
function umkehr4(m) {
  const a = Array.from({ length: 4 }, (_, z) => [0, 1, 2, 3].map(s => m[s * 4 + z]).concat([0, 1, 2, 3].map(s => +(s === z))));
  for (let i = 0; i < 4; i++) { let p = i; for (let z = i + 1; z < 4; z++) if (Math.abs(a[z][i]) > Math.abs(a[p][i])) p = z; [a[i], a[p]] = [a[p], a[i]]; const d = a[i][i] || 1e-12; for (let s = 0; s < 8; s++) a[i][s] /= d; for (let z = 0; z < 4; z++) if (z !== i) { const f = a[z][i]; if (f) for (let s = 0; s < 8; s++) a[z][s] -= f * a[i][s]; } }
  const r = new Float64Array(16); for (let z = 0; z < 4; z++) for (let s = 0; s < 4; s++) r[s * 4 + z] = a[z][s + 4]; return r;
}
return {RAD, klemme, misch, weich, abstand, achsen, sichtmatrix, projiziere, bildzeilen, Feder, Fahrt, mal4, umkehr4};
})();
const M7 = (() => {
const TONWERT = `
const mat3 AGX_EIN = mat3(0.589472, 0.111973, 0.099276,  0.310756, 0.760126, 0.186971,  0.099772, 0.127901, 0.713753);
const mat3 AGX_AUS = mat3(1.724494, -0.181721, -0.184967,  -0.585183, 1.233165, -0.270259,  -0.139311, -0.051444, 1.455226);
vec3 agx(vec3 c){
  vec3 x = clamp((log2(max(AGX_EIN * c, 1e-9) / .18) + 10.) / 16.5, 0., 1.);
  vec3 y = -1.084586 + x*(7.72936 + x*(-6.572777 + x*(-74.660897 + x*(244.473853 + x*(-273.080506 + x*(107.552799 - 3.025451*x))))));
  return pow(clamp(AGX_AUS * pow(max(y, 0.), vec3(2.289737)), 0., 1.), vec3(1./2.289737));
}`;
const KODIERUNG = `
vec3 dekodiere(vec3 v){ vec3 y = pow(v, vec3(2.2)); return y / max(1. - y, vec3(.004)); }
vec3 kodiere(vec3 x){ x = max(x, 0.); return pow(x / (1. + x), vec3(1./2.2)); }`;
return {TONWERT, KODIERUNG};
})();
const M10 = (() => {
const wurzel = n => (Math.floor((Math.sqrt(n) % 1) * 4294967296) | 1) >>> 0, Z = [7, 11, 13, 17, 19, 23].map(wurzel);
const STREU = `
uint streu(uvec3 k){
  uint a = (k.x + ${Z[5]}u) * ${Z[0]}u; a ^= a >> 15; a = (a + k.y) * ${Z[1]}u; a ^= a >> 13; a = (a + k.z) * ${Z[2]}u; a ^= a >> 16; a *= ${Z[3]}u; a ^= a >> 14; a *= ${Z[4]}u; return a ^ (a >> 16); }
uvec3 zaehler(vec2 p, float z){ return uvec3(uint(int(floor(p.x))), uint(int(floor(p.y))), uint(int(z))); }
float zufall(vec2 p, float z){ return float(streu(zaehler(p, z)) >> 8) / 16777216.; }                                        // 0 bis 1, je ganzem Feld ein Wert
float zufall(vec2 p){ return zufall(p, 0.); }
float dreieck(vec2 p, float z){ uint a = streu(zaehler(p, z)); return (float(a & 65535u) + float(a >> 16)) / 65535. - 1.; }   // -1 bis 1, mittlere Werte haeufiger: zwei halbe Zahlen aus einer
float wolke(vec2 p, float z){ vec2 i = floor(p), f = p - i; f = f*f*(3. - 2.*f); return mix(mix(zufall(i, z), zufall(i + vec2(1., 0.), z), f.x), mix(zufall(i + vec2(0., 1.), z), zufall(i + 1., z), f.x), f.y); }`;
const mal = Math.imul;
function streu(x, y = 0, z = 0) {
  let a = mal((x | 0) + Z[5], Z[0]) >>> 0; a = (a ^ a >>> 15) >>> 0; a = mal(a + (y | 0) | 0, Z[1]) >>> 0; a = (a ^ a >>> 13) >>> 0; a = mal(a + (z | 0) | 0, Z[2]) >>> 0; a = (a ^ a >>> 16) >>> 0; a = mal(a, Z[3]) >>> 0; a = (a ^ a >>> 14) >>> 0; a = mal(a, Z[4]) >>> 0; return (a ^ a >>> 16) >>> 0;
}
const zufall = (x, y, z) => (streu(x, y, z) >>> 8) / 16777216;
const PL = 1.32471795724474602596, u32 = v => Math.round(v % 1 * 4294967296) >>> 0;
const STAFFEL = `
float staffel(vec2 p, float bild){ return float(uint(int(p.x)) * ${u32(1 / PL)}u + uint(int(p.y)) * ${u32(1 / PL / PL)}u + uint(int(bild)) * ${u32((Math.sqrt(5) - 1) / 2)}u) / 4294967296.; }`;
return {STREU, zufall, STAFFEL, streu};
})();
const M9 = (() => {
const {programm, textur, VOLL_VS} = M3;
const {STREU} = M10;
const {Feder, klemme, weich} = M6;
const GLAS = .011, GLAS_KLEIN = .006;                                             // Meter zwischen Vorderseite des Glases und Leuchtschicht
const SCHIRM_GLSL = `
uniform sampler2D uBild; uniform vec4 uAuf;      // Breite, Hoehe des Bilds auf dem Glas (Einschaltbild), Helligkeit, Strahlblitz
uniform vec4 uMass;                              // Lochtripel je Breite, Zeilen je Hoehe, Art (0 Leuchtziffern, 1 Monitor, 2 Fluessigkristall, 3 Band), Seitenverhaeltnis
uniform float uKraft, uUhr, uWackeln, uRuhe; uniform vec3 uRechts, uOben;   // Leuchtkraft, Zeit, Entmagnetisierung, 1 = weniger Bewegung. uRechts, uOben: Kanten der Flaeche, geteilt durch das Quadrat ihrer Laenge
${STREU}
float daempf(vec2 p){ float f = length(vec2(length(dFdx(p)), length(dFdy(p)))); return 1. - smoothstep(.18, .48, f); }
vec3 linear(vec3 c){ return pow(c, vec3(2.3)); }
vec3 scharf(vec2 q, vec2 gx, vec2 gy){           // vergroessert bleiben Schrift und Kanten stehen: zwischen zwei Bildpunkten wird nur auf der Breite eines Schirmpunkts gemischt
  vec2 S = vec2(textureSize(uBild, 0)), p = q * S - .5, i = floor(p), f = p - i, w = clamp((abs(gx) + abs(gy)) * S, .55, 1.); return linear(textureGrad(uBild, (i + clamp((f - .5) / w + .5, 0., 1.) + .5) / S, gx, gy).rgb); }
vec3 schirm(vec2 uv, vec3 d){                    // d: Blickrichtung (Null: von vorn)
  if (uKraft <= 0.) return vec3(0.);
  vec2 m = uv - .5; float r2 = dot(m, m);
#if ART == 0
    vec2 w = fwidth(uv) + 1e-5, g = smoothstep(vec2(.5) + w, vec2(.5) - w, abs(m)), t = vec2(uv.x, 1. - uv.y); float rand = g.x * g.y;
    if (uMass.z > 1.5) {                                                                                                            // Fluessigkristall: leuchtet nicht selbst, lebt vom Licht im Zimmer. Die Ziffern werfen einen Schatten auf den Spiegel dahinter
      vec3 c = pow(texture(uBild, t).rgb, vec3(2.2)), s = pow(textureLod(uBild, t - vec2(.012 / uMass.w, .012 ) , 1.).rgb, vec3(2.2)), grund = pow(textureLod(uBild, vec2(.015, .03), 1.).rgb, vec3(2.2)); float hell = dot(s, vec3(.3,.6,.1)) / max(dot(grund, vec3(.3,.6,.1)), 1e-3);
      return c * mix(.72, 1., clamp(hell, 0., 1.)) * (1. - .35 * r2) * (.9 + .2 * uv.y) * uKraft * rand; }
    vec3 c = pow(texture(uBild, t).rgb, vec3(2.2)), h1 = pow(textureLod(uBild, t, 2.6).rgb, vec3(2.2)), h2 = pow(textureLod(uBild, t, 4.4).rgb, vec3(2.2));           // Leuchtziffern hinter getoentem Glas: heller Kern, Schein in der Scheibe
    float l = max(c.r, max(c.g, c.b)); c = mix(c, vec3(l), .10 * l * l); vec2 z = uv * vec2(uMass.x, uMass.x / uMass.w) * .5; c *= 1. - .16 * daempf(z) * (.5 + .5 * cos(6.28318 * z.x)) * (.5 + .5 * cos(6.28318 * z.y));
    return (c + h1 * .22 + h2 * .16) * uKraft * (1. + .012 * sin(uUhr * 23.)) * rand;
#else
  const bool band = ART == 3;
  vec3 n = normalize(cross(uRechts, uOben) + 1e-9); float steil = max(-dot(d, n), .3); vec2 tief = dot(d, d) > .5 ? vec2(dot(d, uRechts), dot(d, uOben)) / steil * (band ? ${GLAS_KLEIN} : ${GLAS}) : vec2(0.);
  m += tief; r2 = dot(m, m); vec2 q = m * (1. + (band ? .035 + .055 * r2 : .030 + .042 * r2)) / max(uAuf.xy, vec2(.002)) + .5; q.y = 1. - q.y;
  if (uWackeln > .002) q.x += uWackeln * (.010 * sin(q.y * 31. + uUhr * 47.) + .016 * sin(q.y * 5. - uUhr * 23.));
  float ecke = band ? .030 : .012; vec2 k = abs(q - .5) - (.5 - ecke); float rk = length(max(k, 0.)) + min(max(k.x, k.y), 0.) - ecke, rand = 1. - smoothstep(-.0030, .0020, rk); vec2 gx = dFdx(q), gy = dFdy(q);
  vec3 c; float zeilen = band ? 240. : uMass.y, rausch = 0.;
#if ART == 3
    float T = uRuhe > .5 ? 0. : uUhr, halb = floor(T * 50.), zl = floor(q.y * zeilen) + .5 * mod(halb, 2.);                      // Zeilensprung: jedes Halbbild liegt eine halbe Zeile versetzt
    float feld = floor(T / 17.), los = zufall(vec2(feld, 3.), 17.), kraft = step(.42, zufall(vec2(feld, 5.), 17.)) * mix(.35, .85, los), o = (T - feld * 17. - 7. * zufall(vec2(feld, 7.), 17.)) / mix(5.5, 9., los); o = mix(-.3, 1.3, o + .035 * sin(o * 9. + los * 6.));      // Rauschband: kommt in unregelmaessigen Abstaenden (im Mittel alle halbe Minute), jedes Mal anders stark, schnell und breit, wandert von unten nach oben und stockt dabei
    float streif = kraft * exp(-pow((q.y - 1. + o) * mix(20., 12., los), 2.)) * step(-.3, o) * step(o, 1.3), spur = smoothstep(.955, .985, q.y);      // Spurlage: die letzten Zeilen reissen zur Seite
    float zit = zufall(vec2(zl, halb), 11.) - .5, x = q.x + zit * (.0012 + .010 * streif + .035 * spur) + spur * .05 * (q.y - .955) / .045 + streif * .006 * sin(q.y * 90. + T * 9.) + .0022 * exp(-q.y * 26.) * (.6 * sin(T * 2.1) + .4 * sin(T * 3.43 + 1.));
    float y = (floor(q.y * zeilen + .5 * mod(halb, 2.)) + .5 - .5 * mod(halb, 2.)) / zeilen; y = mix(q.y, y, .45);
    vec3 l0 = linear(textureLod(uBild, vec2(x, y), .8).rgb), l1 = linear(textureLod(uBild, vec2(x - .004, y), 1.2).rgb), f = linear(textureLod(uBild, vec2(x - .008, y + .004), 3.2).rgb);      // Helligkeit halbwegs scharf mit Ueberschwinger, Farbe breit und nach rechts verrutscht
    const vec3 HE = vec3(.30, .59, .11); float a = dot(l0, HE), b = dot(l1, HE), fl = dot(f, HE); a = max(a + (a - b) * .35, 0.); c = max(a + (f - fl) * (.35 + .65 * smoothstep(0., .08, a)) * 1.15, 0.);
    float sieb = zufall(vec2(q.x * 210., zl), halb), strich = zufall(vec2(q.x * 26. + zufall(vec2(zl, halb), 13.) * 9., zl), halb + 7000.); rausch = (sieb - .5) * (.04 + .075 * sqrt(a)); c += rausch;
    c = mix(c, vec3(.55 * strich * strich + .12), clamp(streif * smoothstep(.62, .95, strich) * 1.3 + spur * smoothstep(.35, .9, strich) * .8, 0., 1.)); c = max(c, 0.);
#else
    c = scharf(q, gx, gy); float e = .0016 * smoothstep(.16, .46, r2); if (e > 0.) { vec2 v = normalize(m + 1e-6) * e; c.r = scharf(q + vec2(v.x, -v.y), gx, gy).r; c.b = scharf(q - vec2(v.x, -v.y), gx, gy).b; }      // nur in den Ecken laufen die drei Strahlen auseinander
    if (uWackeln > .002) { float w = 7. * length(m * vec2(1.3, 1.) - vec2(.22, -.12)) + 5. * length(m + vec2(.31, .2)) - uUhr * 21.; c = c * (1. + .55 * min(uWackeln, 1.) * cos(vec3(0., 2.094, 4.189) + w)) + uWackeln * .016 * (1. + cos(vec3(0., 2.094, 4.189) + w)); }      // Entmagnetisieren: Farbflecken wandern, die Helligkeit bleibt gleich
#endif
  vec2 qk = clamp(q, 0., 1.); vec3 hof = linear(textureLod(uBild, qk, 2.6).rgb) * .45 + linear(textureLod(uBild, qk, 4.6).rgb) * .55;      // Ueberstrahlung im Glas
  float hell = clamp(dot(c, vec3(.3, .55, .15)), 0., 1.), z = q.y * zeilen, zd = daempf(vec2(z, 0.)); c *= 1. - zd * mix(band ? .55 : .42, .16, hell) * (.5 + .5 * cos(6.28318 * z));
  vec2 p = vec2(uv.x, uv.y / uMass.w) * uMass.x; vec2 k2 = vec2(.5, .8660254), k3 = vec2(-.5, .8660254); vec3 o3 = vec3(0., 1./3., 2./3.);
  float a1 = daempf(vec2(p.x, 0.)), a2 = daempf(vec2(dot(p, k2), 0.)), a3 = daempf(vec2(dot(p, k3), 0.));
  c *= max(1. + (band ? .62 : .46) * (a1 * cos(6.28318 * (p.x + o3)) + a2 * cos(6.28318 * (dot(p, k2) + o3 * .5 + .5)) + a3 * cos(6.28318 * (dot(p, k3) - o3 * .5 + .5))), .04);
  if (uRuhe < .5) { float b = fract(q.y - uUhr * .083); c *= 1. + (band ? .035 : .012) * smoothstep(.0, .25, b) * smoothstep(.5, .25, b); }      // Rollbalken, am Monitor kaum zu ahnen
  c = c * rand + hof * (band ? .30 : .085) * (1. - smoothstep(0., .055, rk)); c *= 1. - (band ? 1.35 : .52) * r2; c *= mix(.55, 1., smoothstep(.3, .8, steil));
  float blitz = uAuf.w * (exp(-abs(m.y) * 120.) + .22 * exp(-abs(m.y) * 26.)) * exp(-pow(abs(m.x) * 2.75 / clamp(uAuf.x, .035, 1.), 4.));      // die Linie faellt mit dem Bild zum Punkt zusammen
  return (c * uAuf.z / clamp(uAuf.y, .12, 1.) + blitz * vec3(.8, .95, 1.1) * 3.) * uKraft;
#endif
}`;
const ROEHRENLICHT = `
uniform sampler2D uSchirmbild; uniform vec4 uSchirmL; uniform vec3 uSchirmM, uSchirmR, uSchirmO;      // uSchirmL: 1 an, Breite, Hoehe, kleinste Stufe
vec3 roehrenlicht(vec3 p){
  if (uSchirmL.x <= 0.) return vec3(1.); vec3 d = p - uSchirmM; vec2 q = vec2(dot(d, uSchirmR), dot(d, uSchirmO)), aus = max(abs(q) - .5 * uSchirmL.yz, 0.); float vor = dot(d, cross(uSchirmR, uSchirmO)), t = length(vec3(aus, vor)); if (t > 1.1 || vor < -.12) return vec3(1.);
  vec2 uv = vec2(.5, .5) + vec2(q.x, -q.y) / uSchirmL.yz; float lod = clamp(log2(max(t, .012) / uSchirmL.y * 1.15) + uSchirmL.w, uSchirmL.w - 3.6, uSchirmL.w), e = exp2(lod - uSchirmL.w) * .5; vec3 hier = vec3(0.);
  for (int i = 0; i < 4; i++) hier += .25 * pow(textureLod(uSchirmbild, clamp(uv + e * vec2(i < 2 ? -.55 : .55, i % 2 == 0 ? -.55 : .55), .04, .96), lod).rgb, vec3(2.2));      // vier Griffe: sonst saehe man auf dem Gehaeuse die Kaestchen der kleinen Stufen
  vec3 ganz = pow(textureLod(uSchirmbild, vec2(.5), uSchirmL.w).rgb, vec3(2.2));
  return mix(vec3(1.), clamp((mix(ganz, hier, .85) + .004) / (ganz + .004), .15, 4.), smoothstep(1.1, .35, t)); }`;
const DUNKEL = { artnr: 1, werte(p) { p.f('uKraft', 0); } };
const ARTEN = { leucht: 0, monitor: 1, kristall: 2, band: 3, roehre: 3 };
const kanten = f => f.kanten ||= (() => { const [a, b, , d] = f.ecken, r = b.map((v, i) => v - a[i]), o = a.map((v, i) => v - d[i]), q = v => v.reduce((s, x) => s + x * x, 0) || 1; return { rechts: r.map(v => v / q(r)), oben: o.map(v => v / q(o)) }; })();
const lage = (p, f) => { if (!f.ecken) return p.f('uRechts', 1, 0, 0).f('uOben', 0, 0, 1); const k = kanten(f); return p.f('uRechts', ...k.rechts).f('uOben', ...k.oben); };
class Roehre {
  constructor(gl, { kraft = 1.9, ruhig = false } = {}) {
    this.gl = gl; this.kraft = kraft; this.ruhig = ruhig; this.bildart = 'monitor'; this.zeit = 0; this.quelle = null; this.neu = true; this.b = 0; this.h = 0; this.ruhe = 0; this.schwarz = 0; this.magnet = 0;
    this.p = programm(gl, VOLL_VS, `precision highp float; uniform sampler2D uNeu, uAlt; uniform vec3 uHalt; in vec2 vUV; out vec4 aus;
      void main(){ vec3 n = texture(uNeu, vUV).rgb, a = texture(uAlt, vUV).rgb; aus = vec4(max(n, max(a * uHalt - 1.5/255., 0.)), 1.); }`, 'nachleuchten');
    this.eingang = textur(gl, gl.TEXTURE_2D); this.fbo = gl.createFramebuffer(); this.k = 0;
    this.hoch = new Feder(1, 16); this.breit = new Feder(1, 22); this.hell = new Feder(1, 7); this.blitz = 0; this.wackel = 0; this.an = true;
  }
  groesse(b, h) {
    const gl = this.gl; this.b = b; this.h = h; this.stufen = 1 + Math.floor(Math.log2(Math.max(b, h))); this.t?.forEach(t => gl.deleteTexture(t));
    this.t = [0, 1].map(() => { const t = textur(gl, gl.TEXTURE_2D, { min: gl.LINEAR_MIPMAP_LINEAR }); gl.texStorage2D(gl.TEXTURE_2D, this.stufen, gl.RGBA8, b, h); return t; });
  }
  zeige(canvas, art) { if (art) this.bildart = art; if (canvas !== this.quelle) { this.quelle = canvas; this.neu = true; } }
  geaendert() { this.neu = true; }
  wechsle(dauer = .4) { this.schwarz = Math.max(this.schwarz, dauer); }      // neue Aufloesung: das Relais faellt, der Schirm ist so lange dunkel
  schalte(an) {
    if (an === this.an) return; this.an = an;
    if (an) { this.hoch.x = .004; this.hoch.v = 0; this.breit.x = .5; this.hell.x = 0; this.hoch.ziel = this.breit.ziel = this.hell.ziel = 1; this.blitz = .9; this.magnet = .55; }
    else { this.hoch.ziel = .003; this.breit.ziel = .012; this.hell.ziel = 0; this.blitz = 1; this.magnet = this.wackel = 0; }
  }
  entmagnetisiere() { if (!this.ruhig) this.wackel = 1; }
  schritt(dt) {
    const gl = this.gl; this.zeit += dt; if (this.magnet > 0 && (this.magnet -= dt) <= 0) this.entmagnetisiere();      // die Spule zieht an, sobald das Bild steht
    this.hoch.w = this.an ? 13 : 26; this.breit.w = this.an ? 20 : 11; this.hell.w = this.an ? 4.5 : 9; this.hoch.schritt(dt); this.breit.schritt(dt); this.hell.schritt(dt);
    this.blitz *= Math.exp(-dt * (this.an ? 5 : 3.2)); this.wackel *= Math.exp(-dt * 3.4); if (this.wackel < .002) this.wackel = 0; if (this.blitz < .002) this.blitz = 0; this.schwarz = Math.max(0, this.schwarz - dt);
    const q = this.quelle; if (!q || !q.width) return; if (q.width !== this.b || q.height !== this.h) { if (this.b && this.an) this.wechsle(); this.groesse(q.width, q.height); this.neu = true; }
    if (this.neu) { gl.activeTexture(gl.TEXTURE0 + 9); gl.bindTexture(gl.TEXTURE_2D, this.eingang); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, q); this.neu = false; this.ruhe = 0; }
    if ((this.ruhe += dt) > .3) return;                          // ausgeschwungen: nichts zu tun
    const n = 1 - this.k; gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.t[n], 0); gl.viewport(0, 0, this.b, this.h);
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); const f = dt * 60;                                       // kurzes Nachleuchten: nach vier Bildern ist das Alte weg, Gruen haelt am laengsten
    this.p.an().tex('uNeu', 9, gl.TEXTURE_2D, this.eingang).tex('uAlt', 10, gl.TEXTURE_2D, this.t[this.k]).f('uHalt', .46 ** f, .58 ** f, .40 ** f);
    gl.bindVertexArray(null); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.activeTexture(gl.TEXTURE0 + 9); gl.bindTexture(gl.TEXTURE_2D, this.t[n]); gl.generateMipmap(gl.TEXTURE_2D); this.k = n;
  }
  linie() { return this.blitz * (this.an ? 1 - weich(.25, .95, this.hoch.x) : 1); }       // heller Strich, solange der Strahl noch kein Bild aufspannt
  licht() { return this.schwarz > 0 ? 0 : klemme(this.hell.x, 0, 1.4); }
  leuchtanteil() { return Math.min(this.licht(), 1.2) * weich(0, .3, this.hoch.x); }
  get artnr() { return this.bildart === 'band' ? 3 : 1; }
  werte(p, einheit, flaeche, gl) {
    if (!this.t) return DUNKEL.werte(p); const band = this.bildart === 'band';
    lage(p.tex('uBild', einheit, gl.TEXTURE_2D, this.t[this.k]), flaeche).f('uAuf', this.breit.x, this.hoch.x, this.licht(), this.linie())
      .f('uMass', flaeche.breite / (band ? .0006 : .00028), this.h, band ? 3 : 1, flaeche.breite / flaeche.hoehe).f('uKraft', this.kraft * (this.mit ?? 1)).f('uUhr', this.zeit % 1000).f('uWackeln', this.wackel).f('uRuhe', this.ruhig ? 1 : 0);
  }
  umgebung(p, einheit, f, gl) {
    if (!this.t || !f?.ecken || this.licht() < .02) return p.f('uSchirmL', 0, 0, 0, 0); f.mitte ||= [0, 1, 2].map(i => f.ecken.reduce((s, e) => s + e[i], 0) / 4); const k = kanten(f);
    return p.tex('uSchirmbild', einheit, gl.TEXTURE_2D, this.t[this.k]).f('uSchirmL', 1, f.breite, f.hoehe, this.stufen - 1).f('uSchirmM', ...f.mitte).f('uSchirmR', ...k.rechts.map(v => v * f.breite)).f('uSchirmO', ...k.oben.map(v => v * f.hoehe));
  }
}
class Anzeige {
  constructor(gl, { breite = 256, hoehe = 128, takt = 4, kraft = .8, roehre = false, art = roehre ? 'band' : 'leucht', ruhig = false, zeichne, canvas, tick, strahl }) {
    this.gl = gl; this.c = canvas || document.createElement('canvas'); if (!canvas) { this.c.width = breite; this.c.height = hoehe; this.x = this.c.getContext('2d', { alpha: false }); } this.zeichne = zeichne; this.tick = tick; this.takt = takt; this.kraft = kraft; this.art = ARTEN[art] ?? 0; this.ruhig = ruhig; this.umlicht = 1; this.an = 1; this.ruht = false; this.strahl = strahl; this.rest = 0;      // ruht: gerade nicht im Bild, dann wird nichts gemalt und nichts hochgeladen. strahl: Geraet mit eigenem Einschaltbild (strahl(), linie(), licht(), siehe system/sender.js)
    this.zeit = 0;
    this.t = textur(gl, gl.TEXTURE_2D, { min: gl.LINEAR_MIPMAP_LINEAR }); this.lade();
  }
  lade() { const gl = this.gl; if (this.zeichne) this.zeichne(this.x, this.c.width, this.c.height, this.zeit); else if (this.tick && this.tick(performance.now() / 1000) === false && this.da) return; if (!this.c.width) return; this.da = true; gl.activeTexture(gl.TEXTURE0 + 9); gl.bindTexture(gl.TEXTURE_2D, this.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, this.c); gl.generateMipmap(gl.TEXTURE_2D); }
  schritt(dt) { this.zeit += dt; if (this.ruht) this.rest = 0; else if (this.an > 0 && (this.rest -= dt) <= 0) { this.rest = 1 / this.takt; this.lade(); } }
  get artnr() { return this.art === 2 ? 0 : this.art; }
  werte(p, einheit, f, gl) {
    const tube = this.art === 1 || this.art === 3, S = this.strahl?.strahl(); lage(p.tex('uBild', einheit, gl.TEXTURE_2D, this.t), f).f('uAuf', S ? S.breit : 1, S ? S.hoch : 1, S ? S.hell * this.an : this.an, S ? this.strahl.linie() * this.an : 0).f('uMass', f.breite / (this.art === 1 ? .00028 : .0006), this.c.height, this.art, f.breite / f.hoehe).f('uKraft', this.kraft * this.an * (this.art === 2 ? this.umlicht : tube ? 1.9 : 1)).f('uUhr', this.zeit % 1000).f('uWackeln', 0).f('uRuhe', this.ruhig ? 1 : 0);
  }
}
return {SCHIRM_GLSL, ROEHRENLICHT, DUNKEL, Roehre, Anzeige};
})();
const M13 = (() => {
const NAH = 1.7, TIEFER = .3, DRUCK = 6, W_MAX = TIEFER / (NAH + DRUCK);
function weicheTiefe(lies, breite, hoehe, weit, je) {
  const k = Math.max(1, Math.round(je / 290)), B = Math.floor(breite / k), H = Math.floor(hoehe / k); let a = new Float32Array(B * H), b = new Float32Array(B * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < B; x++) { let m = 0; for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) { const z = Math.max(lies(x * k + i, y * k + j), NAH); if (z < weit * .985) m = Math.max(m, TIEFER / (z + DRUCK)); } a[y * B + x] = m; }
  const zug = (r, f) => { for (const [n, m, sn, sm] of [[B, H, 1, B], [H, B, B, 1]]) { for (let q = 0; q < m; q++) f(q * sm, sn, n, r); [a, b] = [b, a]; } };
  const rand = art => (o, s, n, r) => { for (let i = 0; i < n; i++) { let m = a[o + i * s]; for (let j = Math.max(0, i - r); j <= Math.min(n - 1, i + r); j++) { const v = a[o + j * s]; if (art > 0 ? v > m : v < m) m = v; } b[o + i * s] = m; } };
  const mittel = (o, s, n, r) => { const an = i => a[o + Math.min(n - 1, Math.max(0, i)) * s]; let t = 0; for (let i = -r; i <= r; i++) t += an(i); for (let i = 0; i < n; i++) { b[o + i * s] = t / (2 * r + 1); t += an(i + r + 1) - an(i - r); } };
  zug(26, rand(1)); zug(6, rand(-1)); for (let i = 0; i < 3; i++) zug(7, mittel);      // Luecken im Laub schliessen, 20 Punkte ueber den Umriss hinaus, dann auf 21 Punkten auslaufen
  const T = 4, b2 = Math.floor(B / T), h2 = Math.floor(H / T), aus = new Uint16Array(b2 * h2); for (let y = 0; y < h2; y++) for (let x = 0; x < b2; x++) { let s = 0; for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) s += a[(y * T + j) * B + x * T + i]; aus[y * b2 + x] = Math.min(65535, Math.round(s / T / T / W_MAX * 65535)); }
  return { breite: b2, hoehe: h2, werte: aus };
}
return {NAH, TIEFER, DRUCK, W_MAX, weicheTiefe};
})();
const M12 = (() => {
const {programm, textur, VOLL_VS} = M3;
const {KODIERUNG} = M7;
const {STREU} = M10;
const {RAD, weich, klemme, projiziere} = M6;
const {TIEFER, DRUCK, W_MAX} = M13;
const SCHWARM = 28, STAUB = 150, SONNIG = 170, PUNKTE = SCHWARM + STAUB + SONNIG + 1;
const ALT = { y: 1.90, x0: .66, x1: 1.86, z0: .86, z1: 2.26, glas: 1.935, boden: -2.7 };
const oeffnung = (m, g = {}) => m ? { y: m.y0, x0: m.x0 - .04, x1: m.x1 + .04, z0: m.z0 - .04, z1: m.z1 + .04, glas: m.glas ?? m.y0 + (m.y1 - m.y0) * .47, boden: m.boden ?? g.boden ?? -.16 } : { ...ALT, boden: g.boden ?? ALT.boden };
function tageszeit(welt) {
  const s = welt.sonne || welt.masse?.sonne; if (!s || s.hoehe <= 0) return { osten: [.55, .84], satt: [.86, 1.06], ton: [[.50, .66, .96], [1.16, 1.04, .94]], dunst: [[.10, .14, .22], [.38, .34, .33]], schein: [0, 1], kraft: [.62, 1.25], aussen: [.55, 1.5], farbe: [[.72, .86, 1.12], [1.18, 1.03, .92]], schwarm: 1 };
  const a = s.az * Math.PI / 180; return { osten: [Math.sin(a), Math.cos(a)], satt: [1, 1.03], ton: [[1, 1, 1], [1.05, 1, .94]], dunst: [[.42, .40, .36], [.50, .44, .36]], schein: [.15, .4], kraft: [1, 1.08], aussen: [1, 1.12], farbe: [[1, 1, 1], [1.04, 1, .95]], schwarm: 0 };
}
const zwischen = ([a, b], s) => a.length ? a.map((v, i) => v + (b[i] - v) * s) : a + (b - a) * s;
const programme = new WeakMap();                               // zwei Gaerten, einmal uebersetzt
const FERN_VS = `out vec2 vNdc; void main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2) * 2. - 1.; vNdc = p; gl_Position = vec4(p, .999999, 1.); }`;
const STRAHL = `uniform vec3 uBr, uBu, uBf; uniform vec4 uOeff; uniform float uWand, uScheibe; in vec2 vNdc;
      vec3 strahl(){ vec3 d = uBf + uBr * vNdc.x + uBu * vNdc.y; if (uCam.y < uWand) { vec3 p = uCam + d * (uWand - uCam.y) / max(d.y, 1e-5); if (d.y < 1e-4 || p.x < uOeff.x || p.x > uOeff.y || p.z < uOeff.z || p.z > uOeff.w) discard; p += d * (uScheibe - uWand) / d.y; if (p.x < uOeff.x + .03 || p.x > uOeff.y - .03 || p.z < uOeff.z + .03 || p.z > uOeff.w - .03) discard; } return d; }`;
class Garten {
  constructor(gl, garten, lader, { stufe, video = true, schwach = false, ruhig = false, masse = null, haupt = true, zeit = tageszeit({}) }) {      // haupt: hier schwebt auch der Staub im Lampenlicht
    Object.assign(this, { gl, g: garten, lader, schwach, ruhig, sonne: null, sonnenlicht: null, auge: null, O: oeffnung(masse, garten), haupt, tz: zeit });     // auge: Standpunkt am Fenster. Liegt er nah genug an der Gartenkamera, gilt er als ihr Ort: dann ist der Blick von dort ein unverzerrtes Foto
    this.da = 0; this.bereit = false; this.stimmung = 0; this.nass = 0; this.zeit = 0; this.staerke = 0; this.lampe = 0; this.lampenort = null; this.stufe = stufe; this.mitVideo = video; this.sichtbar = false;
    let P = haupt ? null : programme.get(gl); if (!P) programme.set(gl, P = {}); this.p = P.p ||= programm(gl, FERN_VS, `
      precision highp float; precision highp int; uniform sampler2D uBild, uFilm, uW; uniform vec3 uCam, uOrt, uR, uU, uF, uFrueh, uTon, uDunst, uFilter; uniform vec2 uOsten; uniform float uSatt; uniform vec2 uTan, uFeld; uniform float uBoden, uKraft, uStimmung, uZeit, uNebel, uDa, uNass, uFein; out vec4 aus;
      ${STRAHL} ${KODIERUNG}
      ${STREU}
      float w(vec2 q){ return textureLod(uW, q, 0.).r; }
      vec3 bikubisch(sampler2D t, vec2 uv, vec2 g){ // schaerfer als bilinear, wo das Bild vergroessert wird
        vec2 p = uv * g, m = floor(p - .5) + .5, f = p - m, a = f*(-.5 + f*(1. - .5*f)), b = 1. + f*f*(-2.5 + 1.5*f), c = f*(.5 + f*(2. - 1.5*f)), d = f*f*(-.5 + .5*f), e = b + c; vec2 u0 = (m - 1.)/g, u1 = (m + c/e)/g, u2 = (m + 2.)/g;
        vec3 s = textureLod(t, vec2(u1.x,u0.y), 0.).rgb*e.x*a.y + textureLod(t, vec2(u0.x,u1.y), 0.).rgb*a.x*e.y + textureLod(t, u1, 0.).rgb*e.x*e.y + textureLod(t, vec2(u2.x,u1.y), 0.).rgb*d.x*e.y + textureLod(t, vec2(u1.x,u2.y), 0.).rgb*e.x*d.y;
        return clamp(s / (e.x*a.y + a.x*e.y + e.x*e.y + d.x*e.y + e.x*d.y), 0., 1.); }
      void main(){
        vec3 d = strahl(), o = uCam - uOrt; vec3 qo = vec3(dot(o, uR), dot(o, uU), dot(o, uF)), qd = vec3(dot(d, uR), dot(d, uU), dot(d, uF)); if (qd.z <= .02) discard;
        float t0 = max((${(1 / W_MAX).toFixed(2)} - qo.z) / qd.z, .05); vec3 a = qo + qd * t0; vec2 st = vec2(.5, -.5) / uTan;
        vec3 A = vec3(.5 + st * a.xy / a.z, 1. / a.z), E = vec3(.5 + st * qd.xy / qd.z, 0.), D = E - A; float weg = length(D.xy * uFeld);
        float n = clamp(ceil(weg), 4., 20.), x = 0., y = 1.; for (float i = 1.; i < n; i++) { vec3 q = A + D * (i / n); if (q.z <= w(q.xy)) { y = i / n; break; } x = i / n; }      // die Karte ist ueber zwei Punkte weich: ein Schritt je Punkt genuegt
        for (int i = 0; i < 6; i++) { float m = .5 * (x + y); vec3 q = A + D * m; if (q.z <= w(q.xy)) y = m; else x = m; } vec3 P = A + D * y;
        vec2 uv = clamp(P.xy, .001, .999), gx = dFdx(E.xy), gy = dFdy(E.xy); float tiefe = max(${TIEFER} - ${DRUCK.toFixed(1)} * P.z, .02) / max(P.z, .0006); vec2 g = vec2(textureSize(uBild, 0));
        float gross = smoothstep(1., .75, max(length(gx), length(gy)) * g.x); vec3 roh = mix(textureGrad(uBild, uv, gx, gy).rgb, bikubisch(uBild, uv, g), gross);
        if (uNass > 0.) {
          vec2 gf = vec2(textureSize(uFilm, 0)); float gr = smoothstep(1., .75, max(length(gx), length(gy)) * gf.x); vec3 f = mix(textureGrad(uFilm, uv, gx, gy).rgb, bikubisch(uFilm, uv, gf), gr);
          if (uFein > 0.) { vec3 s0 = roh, s1 = textureLod(uBild, uv, uFein + .6).rgb, f1 = textureLod(uFilm, uv, .6).rgb; vec3 u = abs(f1 - s1); f += (s0 - s1) * .9 * exp(-dot(u, vec3(1.)) * 14.); }   // das Standbild ist groesser: seine Feinzeichnung liegt ueber allem, was sich nicht bewegt
          roh = clamp(mix(roh, f, uNass), 0., 1.);      // die Feinzeichnung kann in dunklem Gras unter null ziehen: pow() gaebe dort ungueltige Werte, das Ueberstrahlen machte daraus schwarze Punkte mit Hof
        }
        vec3 c = dekodiere(roh); float s = uStimmung, l = dot(c, vec3(.25,.6,.15)); vec3 dn = normalize(d), vP = uCam + d * (max(tiefe - qo.z, 0.) / qd.z);
        c = mix(vec3(l), c, uSatt) * uTon;
        float osten = max(dot(normalize(dn.xy + 1e-5), normalize(uOsten)), 0.);
        c += uFrueh * s * pow(osten, 4.) * exp(-pow((dn.z - .06) * 5., 2.)) * smoothstep(9., 24., tiefe);
        if (uNebel > 0.) {                                  // ziehender Dunst ueber Teich und Wiese, solange das Bild steht
          vec3 vN = uCam + d * (max(tiefe - qo.z, 0.) / qd.z);
          float hoehe = exp(-max(vN.z - uBoden, 0.) * 1.5), fern = smoothstep(5., 26., vN.y); vec2 q = vN.xy * vec2(.16,.10) + vec2(uZeit*.018, uZeit*.004);
          float v = wolke(q, 1.) * .6 + wolke(q*2.3 + 4. - uZeit*.013, 2.) * .4; c = mix(c, uDunst, clamp(uNebel * hoehe * fern * smoothstep(.35,.85,v), 0., .55));
        }
        aus = vec4(c * uKraft * uFilter * uDa, 1.);
      }`, 'garten');
    this.pw = P.pw ||= programm(gl, VOLL_VS, `precision highp float; uniform highp sampler2D uTiefe; out vec4 aus; void main(){ vec2 v = texelFetch(uTiefe, ivec2(gl_FragCoord.xy), 0).rg; aus = vec4((v.r*65280. + v.g*255.) / 65535. * ${W_MAX.toFixed(6)}, 0., 0., 1.); }`, 'gartentiefe');
    this.pp = P.pp ||= programm(gl, `
      precision highp float; layout(location=0) in vec4 aOrt; layout(location=1) in vec4 aFarbe; uniform mat4 uSicht; uniform float uPx; out vec4 vF; flat out float vArt; flat out float vS;
      void main(){ gl_Position = uSicht * vec4(aOrt.xyz, 1.); float px = 2. * aOrt.w * uPx / max(gl_Position.w, .02); vArt = aFarbe.a; float m = vArt > 1.5 ? 2. : 2.2, s = max(px, m); vF = vec4(aFarbe.rgb * (vArt > 1.5 ? 1. : pow(min(px / s, 1.), 2.)), 1.); vS = aFarbe.a; gl_PointSize = min(s, 90.); }`, `
      precision highp float; in vec4 vF; flat in float vArt; flat in float vS; uniform vec4 uMotte; out vec4 aus;
      void main(){ vec2 p = gl_PointCoord * 2. - 1.; float r = dot(p, p);
        if (vArt > 1.5) {                                     // Motte: zwei Fluegelpaare und ein Leib, gedreht, schlagend
          float c = cos(uMotte.x), s = sin(uMotte.x); p = mat2(c, s, -s, c) * p; float k = max(uMotte.y, .16); vec2 a = vec2((abs(p.x) - .40*k) / (.42*k), (p.y + .10 - .22*abs(p.x)) / .34), b = vec2((abs(p.x) - .26*k) / (.27*k), (p.y - .34) / .28);
          float f = max(smoothstep(1.1, .7, dot(a,a)), .85 * smoothstep(1.1, .7, dot(b,b))), l = smoothstep(1.2, .6, pow(p.x/.11, 2.) + pow((p.y - .05)/.46, 2.)); float m = max(f * .72, l);
          aus = vec4(vF.rgb * mix(1., .45, l) * (.8 + .2*sin(p.y*22.)) * m, m); return; }
        if (r > 1.) discard; float g = vArt > .5 ? (exp(-r * 26.) + .10 * exp(-r * 4.5)) * (1. - r) : exp(-r * 5.5) * (1. - r); aus = vec4(vF.rgb * g, 0.); }`, 'schweben');
    this.pvao = gl.createVertexArray(); gl.bindVertexArray(this.pvao); this.daten = new Float32Array(PUNKTE * 8); this.pb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.pb); gl.bufferData(gl.ARRAY_BUFFER, this.daten, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 32, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 16); gl.bindVertexArray(null);
    const z = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })(); this.saat = Array.from({ length: PUNKTE }, () => [z(), z(), z(), z(), z(), z()]);
    this.t = textur(gl, gl.TEXTURE_2D, { min: gl.LINEAR_MIPMAP_LINEAR }); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([30, 40, 60, 255]));
    this.tf = textur(gl, gl.TEXTURE_2D, { min: gl.LINEAR_MIPMAP_LINEAR }); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([30, 40, 60, 255])); this.fb = this.fh = 0;
    this.tw = textur(gl, gl.TEXTURE_2D); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, 1, 1, 0, gl.RED, gl.FLOAT, new Float32Array([TIEFER / (14 + DRUCK)])); this.wb = 280;
    if (garten?.quat) {
      const [x, y, zz, w] = garten.quat; this.R = [1 - 2 * (y * y + zz * zz), 2 * (x * y + zz * w), 2 * (x * zz - y * w)]; this.U = [2 * (x * y - zz * w), 1 - 2 * (x * x + zz * zz), 2 * (y * zz + x * w)]; this.F = [-2 * (x * zz + y * w), -2 * (y * zz - x * w), -(1 - 2 * (x * x + y * y))];
    }
  }
  vorab(rang) {
    const g = this.g; if (!g?.klein) return Promise.resolve(); const L = (p, art) => this.lader.hole('welt/' + p, art, () => rang), gross = b => createImageBitmap(b, { resizeWidth: g.breite, resizeHeight: g.hoehe, resizeQuality: 'medium', colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
    return Promise.all([L(g.klein, 'bild'), this.holeTiefe(rang), g.vorn ? L(g.vorn.bild, 'bild').catch(() => null) : null]).then(async ([b, , v]) => { const G = v && await gross(b).catch(() => null); if (this.bereit) return; this.nimmBild(G?.width === g.breite ? G : b, G?.width === g.breite ? v : null); this.da = 1; }).catch(e => console.warn('Garten', e.message));
  }
  hole(rang) {
    const g = this.g; if (!g || this.geholt) return this.geholt;
    return this.geholt = Promise.all([this.lader.hole('welt/' + g.bild.replace('{stufe}', this.stufe), 'bild', () => rang), this.holeTiefe(rang)]).then(([b]) => { this.nimmBild(b); this.fein = true; }).catch(e => console.warn('Garten', e.message));
  }
  nimmBild(b, vorn) { const gl = this.gl; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, b); if (vorn) { gl.texSubImage2D(gl.TEXTURE_2D, 0, this.g.vorn.x, this.g.vorn.y, gl.RGBA, gl.UNSIGNED_BYTE, vorn); vorn.close?.(); } gl.generateMipmap(gl.TEXTURE_2D); this.bb = b.width; b.close?.(); this.bereit = true; }
  holeTiefe(rang) { return this.tiefeDa ||= this.lader.hole('welt/' + this.g.tiefe, 'bild', () => rang).then(b => this.rechneTiefe(b)); }
  rechneTiefe(bild) {
    const gl = this.gl, q = textur(gl, gl.TEXTURE_2D, { min: gl.NEAREST, mag: gl.NEAREST }); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, bild); const b = bild.width, h = bild.height; bild.close?.();
    const t = textur(gl, gl.TEXTURE_2D), fbo = gl.createFramebuffer(); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.R16F, b, h); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE) { gl.viewport(0, 0, b, h); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.bindVertexArray(null); this.pw.an().tex('uTiefe', 0, gl.TEXTURE_2D, q); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.deleteTexture(this.tw); this.tw = t; this.wb = b; this.wh = h; } else gl.deleteTexture(t);      // sonst bleibt der Garten eine ebene Kulisse in 14 m
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(fbo); gl.deleteTexture(q);
  }
  holeVideo(rang) {
    const g = this.g; if (!g?.video || !this.mitVideo || this.vGeholt) return; this.vGeholt = true;
    this.lader.hole('welt/' + g.video.replace('{stufe}', this.schwach || this.stufe === 'm' ? 's' : this.stufe), 'blob', () => rang).then(b => {
      const v = this.v = document.createElement('video'); v.muted = v.defaultMuted = v.loop = v.playsInline = true; v.preload = 'auto'; v.src = URL.createObjectURL(b); this.neuesBild = false;
      if (v.requestVideoFrameCallback) { const f = () => { this.neuesBild = true; v.requestVideoFrameCallback(f); }; v.requestVideoFrameCallback(f); } else this.ohneMeldung = true;
      if (this.sichtbar) v.play().catch(() => {});
    }).catch(() => {});
  }
  schritt(dt, sichtbar) {
    if (!this.ruhig) this.zeit += dt; if (this.bereit) this.da = Math.min(1, this.da + dt * 1.4); const v = this.v, gl = this.gl;
    if (sichtbar !== this.sichtbar) { this.sichtbar = sichtbar; if (v) sichtbar ? v.play().catch(() => {}) : v.pause(); }
    if (v && sichtbar && v.readyState >= 2 && (this.neuesBild || (this.ohneMeldung && v.currentTime !== this.vZeit))) {
      this.neuesBild = false; this.vZeit = v.currentTime; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tf);
      if (this.fb !== v.videoWidth || this.fh !== v.videoHeight) { gl.deleteTexture(this.tf); this.fb = v.videoWidth; this.fh = v.videoHeight; this.tf = textur(gl, gl.TEXTURE_2D, { min: gl.LINEAR_MIPMAP_LINEAR }); gl.texStorage2D(gl.TEXTURE_2D, 3, gl.RGBA8, this.fb, this.fh); }
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, this.fb, this.fh, gl.RGBA, gl.UNSIGNED_BYTE, v); gl.generateMipmap(gl.TEXTURE_2D); this.filmDa = true;
    }
    if (this.filmDa) this.nass = Math.min(1, this.nass + dt / 1.6);
  }
  imBlick(b) {
    const O = this.O, d = [(O.x0 + O.x1) / 2 - b.pos[0], O.y + .1 - b.pos[1], (O.z0 + O.z1) / 2 - b.pos[2]], l = Math.hypot(...d) || 1, r = Math.hypot(O.x1 - O.x0, O.z1 - O.z0) / 2, c = (d[0] * b.f[0] + d[1] * b.f[1] + d[2] * b.f[2]) / l, h = Math.atan(Math.tan(b.fov / 2) * Math.hypot(1, b.seiten));
    return l < r * .8 || Math.acos(klemme(c, -1, 1)) < h + Math.atan(r / l) + Math.abs(b.versatz[0]) * .4;
  }
  weite(b) { const O = this.O; return Math.hypot(Math.max(O.x0 - b.pos[0], 0, b.pos[0] - O.x1), O.y - b.pos[1]); }
  ausschnitt(blick, B, H) {
    const O = this.O; if (blick.pos[1] > O.y - .12) return Math.abs(blick.pos[0] - (O.x0 + O.x1) / 2) < (O.x1 - O.x0) / 2 + .3 ? [0, 0, B, H] : null; let x0 = 1, x1 = -1, y0 = 1, y1 = -1, hinten = 0;
    for (const x of [O.x0, O.x1]) for (const z of [O.z0, O.z1]) { const q = projiziere(blick.m, [x, O.y, z]); if (q[2] < .02) { hinten++; continue; } x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
    if (hinten === 4) return null; if (hinten) return [0, 0, B, H]; x0 = klemme(x0, -1, 1); x1 = klemme(x1, -1, 1); y0 = klemme(y0, -1, 1); y1 = klemme(y1, -1, 1); if (x1 <= x0 || y1 <= y0) return null;
    const X = Math.floor((x0 + 1) / 2 * B), Y = Math.floor((y0 + 1) / 2 * H); return [X, Y, Math.ceil((x1 + 1) / 2 * B) - X, Math.ceil((y1 + 1) / 2 * H) - Y];
  }
  strahlen(p, blick) {
    const O = this.O, { r, u, f } = blick.achsen, t = Math.tan(blick.fov / 2), sx = t * blick.seiten, [vx, vy] = blick.versatz;
    return p.f('uCam', ...blick.pos).f('uBr', ...r.map(v => v * sx)).f('uBu', ...u.map(v => v * t)).f('uBf', ...f.map((v, i) => v - r[i] * sx * vx - u[i] * t * vy)).f('uOeff', O.x0, O.x1, O.z0, O.z1).f('uWand', O.y).f('uScheibe', O.glas);
  }
  zeichne(blick, B, H, glas) {
    if (!this.sichtbar) return; const O = this.O, a = this.ausschnitt(blick, B, H); if (!a) return; const gl = this.gl, g = this.g; gl.enable(gl.SCISSOR_TEST); gl.scissor(...a); gl.bindVertexArray(null); gl.depthMask(false); gl.colorMask(true, true, true, true);
    if (this.bereit) {
      const n = this.nass * this.nass * (3 - 2 * this.nass);
      this.strahlen(this.p.an(), blick).f('uOrt', ...(this.auge || g.pos)).f('uR', ...this.R).f('uU', ...this.U).f('uF', ...this.F).f('uTan', Math.tan(g.fovx * RAD / 2), Math.tan(g.fovy * RAD / 2)).f('uFeld', this.wb, this.wh || this.wb * .5625)
        .f('uBoden', O.boden).f('uKraft', this.staerke).f('uStimmung', zwischen(this.tz.schein, this.stimmung)).f('uSatt', zwischen(this.tz.satt, this.stimmung)).f('uTon', ...zwischen(this.tz.ton, this.stimmung)).f('uFilter', ...(this.filter || [1, 1, 1])).f('uDunst', ...zwischen(this.tz.dunst, this.stimmung)).f('uOsten', ...this.tz.osten).f('uZeit', this.zeit).f('uNebel', .5 * (1 - n)).f('uDa', this.da).f('uFrueh', .34, .17, .085).f('uNass', n).f('uFein', this.fb && this.bb > this.fb * 1.3 ? Math.log2(this.bb / this.fb) : 0).tex('uBild', 0, gl.TEXTURE_2D, this.t).tex('uW', 1, gl.TEXTURE_2D, this.tw).tex('uFilm', 2, gl.TEXTURE_2D, this.tf);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    gl.colorMask(true, true, true, false); glas?.(this, blick); gl.depthMask(true); gl.disable(gl.SCISSOR_TEST);
  }
  zeichneSchweben(blick, hoehePx) {
    const gl = this.gl, d = this.daten, t = this.zeit, s = this.saat, O = this.O, mx = (O.x0 + O.x1) / 2; let n = 0; const setze = (x, y, z, r, R, G, B, a) => { d.set([x, y, z, r, R, G, B, a], n * 8); n++; };
    if (this.sichtbar) for (let i = 0; i < SCHWARM; i++) {
      const q = s[i], w = .12 + q[3] * .16, p = q[4] * 40, x = mx - 3.76 + q[0] * 9 + Math.sin(t * w + p) * .7 + Math.sin(t * w * 2.7 + p * 2) * .2, y = O.y + 4.1 + q[1] * 9 + Math.cos(t * w * .8 + p) * .6, z = O.boden + q[2] * q[2] * 1.6 + Math.sin(t * w * 1.7 + p * 3) * .22;
      const f = (t * (.10 + q[5] * .07) + q[4]) % 1, an = weich(0, .10, f) * weich(.42, .2, f) * (1 - .9 * weich(.35, 1, this.stimmung)) * this.tz.schwarm; if (an > .01) setze(x, y, z, .075, 1.9 * an, 2.3 * an, .5 * an, 1);
    }
    const L = this.haupt && this.lampenort, k = this.lampe; let motte = null;
    if (L && k > .02) {
      for (let i = 0; i < STAUB; i++) {                        // Staub im Kegel unter dem Schirm
        const q = s[SCHWARM + i], h = (q[0] + t * (.004 + q[1] * .006)) % 1, w = q[2] * 6.283 + Math.sin(t * .11 + q[3] * 9) * .7, r = Math.sqrt(q[4]) * (.05 + h * .40), x = L[0] + Math.cos(w) * r + Math.sin(t * .17 + q[5] * 20) * .02, y = L[1] + Math.sin(w) * r * .9 + Math.cos(t * .13 + q[1] * 20) * .02, z = L[2] - .05 - h * .5;
        const f = k * weich(0, .1, h) * weich(1, .7, h) / (1 + h * h * 9) * (.35 + .65 * Math.abs(Math.sin(t * (.5 + q[3]) + q[5] * 30))); setze(x, y, z, .0004 + q[5] * .0005, 3.4 * f, 2.3 * f, 1.25 * f, 0);
      }
      const a = t * 2.1, m = [L[0] + .10 * Math.sin(a * 1.3) + .05 * Math.sin(a * 3.7 + 1), L[1] - .05 + .09 * Math.cos(a) + .03 * Math.sin(a * 4.3), L[2] - .02 + .06 * Math.sin(a * 1.9 + 2) + .02 * Math.sin(a * 5.1)], da = k * weich(.55, .62, (t / 46) % 1) * weich(1, .93, (t / 46) % 1);
      if (da > .02 && !this.ruhig) { const h = klemme(.35 - .5 * (m[2] - L[2] + .02) * 6, .06, .6) * da; setze(...m, .014, h, h * .78, h * .55, 2); motte = [Math.sin(a * 1.7) * 1.4 + a * .3, .25 + .75 * Math.abs(Math.sin(t * 38))]; }
    }
    const B = this.haupt && this.sonne, C = this.sonnenlicht; if (B && C && C[0] > .02) { const [sx, sy, sz] = B.s, N = this.schwach ? SONNIG >> 1 : SONNIG; for (let i = 0; i < N; i++) {
      const q = s[SCHWARM + STAUB + i], T = B.tore[i % B.tore.length], a = 1.7 * Math.sin(t * .05 + q[5] * 20), l = ((q[2] * 3.2 + t * (.004 + .010 * q[3])) % 3.2), x = T[0] + (T[1] - T[0]) * q[0] - sx * l + .05 * Math.sin(t * .13 + q[4] * 30 + a), y = B.y - sy * l + .04 * Math.cos(t * .11 + q[1] * 30), z = T[2] + (T[3] - T[2]) * q[1] - sz * l + .05 * Math.sin(t * .09 + q[3] * 30 + a); if (z < .03) continue;
      const d = blick.pos.map((v, k) => v - [x, y, z][k]), e = Math.hypot(...d) || 1, c = -(d[0] * sx + d[1] * sy + d[2] * sz) / e, f = .34 / Math.pow(1.36 - 1.2 * c, 1.5) * weich(0, .25, l) * weich(3.2, 2.2, l) * weich(.12, .4, e) * (.25 + .75 * Math.pow(.5 + .5 * Math.sin(t * (.6 + q[3]) + q[5] * 40), 2)); setze(x, y, z, .0005 + q[5] * q[4] * .0008, C[0] * f, C[1] * f, C[2] * f, 0); } }
    if (!n) return; gl.bindBuffer(gl.ARRAY_BUFFER, this.pb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, d, 0, n * 8); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
    this.pp.an().m4('uSicht', blick.m).f('uPx', hoehePx / 2 / Math.tan(blick.fov / 2)).f('uMotte', ...(motte || [0, 1]), 0, 0); gl.bindVertexArray(this.pvao); gl.drawArrays(gl.POINTS, 0, n); gl.bindVertexArray(null); gl.depthMask(true); gl.disable(gl.BLEND);
  }
}
return {oeffnung, zwischen, FERN_VS, STRAHL, tageszeit, Garten};
})();
const M11 = (() => {
const {programm, textur, VOLL_VS} = M3;
const {STREU} = M10;
const {oeffnung} = M12;
const {RAD, Feder, klemme, misch, weich} = M6;
const BREIT = 512, SCHEIBE = .014, NAHER = 1.3, FERNER = 5.2, KACHEL = [1.35, 3.1];      // Blattmaske: Bildpunkte, scheinbarer Durchmesser der Sonne (0,8 Grad, wie in zimmer_raum.py), Abstand der beiden Laubschichten vom Haus, Meter je Kachel
const TUCH = `
uniform vec4 uTuch, uWehe;                       // uTuch: Kennung, Oberkante, Raffung, Unterkante. uWehe: groesster Weg in Metern, Uhr, Richtung ins Zimmer (x, y)
vec3 wehe(vec3 p, uint t){
  if (uWehe.x <= 0. || float(t) != uTuch.x || p.z >= uTuch.y) return p;
  float w = p.z > uTuch.z ? .75 * sin(3.14159 * pow((uTuch.y - p.z) / (uTuch.y - uTuch.z), 1.25)) : 1.15 * pow((uTuch.z - p.z) / max(uTuch.z - uTuch.w, .01), 1.4);      // oben haengt der Stoff an den Ringen, in der Mitte haelt ihn die Kordel, darunter schwingt er frei
  float a = sin(uWehe.y * 1.3 + p.x * 2.6 - p.z * 3.1), b = sin(uWehe.y * 2.1 - p.x * 7. + p.z * 5.3 + 1.7); w *= uWehe.x * (.62 + .28 * a + .10 * b);
  return p + vec3(uWehe.zw * w + vec2(-uWehe.w, uWehe.z) * w * .30 * b, w * w * 1.5); }`;
const BLAETTER = `
uniform sampler2D uLaub; uniform vec4 uTor[2], uWind; uniform vec3 uSonne, uQuer, uHoch; uniform vec3 uLaubL;      // uTor: x0, x1, z0, z1. uWind: Auslenkung beider Schichten in Metern. uLaubL: Staerke, Wandebene innen, Wanddicke
float blattschatten(vec3 p){
  if (uLaubL.x <= 0.) return 0.; float s = max((uLaubL.y - p.y) / uSonne.y, 0.), a = max((uLaubL.y + uLaubL.z - p.y) / uSonne.y, 0.), w = .006 + ${SCHEIBE} * s, da = 0.; vec2 i = p.xz + uSonne.xz * s, o = p.xz + uSonne.xz * a, u = min(i, o), v = max(i, o);
  for (int k = 0; k < 2; k++) { vec2 r = smoothstep(uTor[k].xz - w, uTor[k].xz + w, u) * smoothstep(uTor[k].yw + w, uTor[k].yw - w, v); da = max(da, r.x * r.y); } if (da <= .002) return 0.;
  vec2 e = vec2(dot(p, uQuer), dot(p, uHoch)); float h = sin(e.y * 2.1 + uWind.x * 9.) * .5 + sin(e.x * 3.3 - uWind.w * 7.) * .3;      // Zweige schwingen nicht im Gleichschritt
  vec2 q1 = (e + uWind.xy * (1. + h)) / ${KACHEL[0]}, q2 = (e + uWind.zw * (1. - .6 * h)) / ${KACHEL[1]} + .37; float l1 = log2(${SCHEIBE} * (s + ${NAHER}) / ${KACHEL[0]} * ${BREIT}.) - .3, l2 = log2(${SCHEIBE} * (s + ${FERNER}) / ${KACHEL[1]} * ${BREIT}.) - .3, r = exp2(l1) * .42 / ${BREIT}.;
  float m = .25 * (textureLod(uLaub, q1 + vec2(r, r * .4), l1).r + textureLod(uLaub, q1 + vec2(-r * .4, r), l1).r + textureLod(uLaub, q1 + vec2(-r, -r * .4), l1).r + textureLod(uLaub, q1 + vec2(r * .4, -r), l1).r), n = textureLod(uLaub, q2, l2).g;      // vier Griffe im Kreis: die kleinen Stufen sind eckig, ein Halbschatten nicht
  m = smoothstep(.12, .66, m); n = smoothstep(.12, .80, n); return da * uLaubL.x * (1. - (1. - .95 * m) * (1. - .60 * n)); }`;
class Leben {
  constructor(gl, daten, raum, { ruhig = false, schwach = false } = {}) {
    Object.assign(this, { gl, raum, ruhig, schwach }); this.uhr = 40; this.wehen = 0; this.zug = new Feder(.25, .9); this.offen = 0; this.staerke = 1; this.wind = [0, 0, 0, 0]; const M = daten.masse || {}, s = daten.sonne || M.sonne;
    if (s && s.hoehe > 0 && s.hoehe < 80 && Math.cos(s.az * RAD) > .05 && (M.fenster || M.gartentuer)) {
      const a = s.az * RAD, h = s.hoehe * RAD; this.sonne = [Math.sin(a) * Math.cos(h), Math.cos(a) * Math.cos(h), Math.sin(h)]; this.quer = [Math.cos(a), -Math.sin(a), 0]; this.hoch = [-Math.sin(h) * Math.sin(a), -Math.sin(h) * Math.cos(a), Math.cos(h)];
      const T = [M.fenster, M.gartentuer].map(m => m && oeffnung(m)); this.oeffnungen = T.filter(Boolean).map(o => [o.x0 + .06, o.x1 - .06, o.z0 + .06, o.z1 - .06]); this.tore = T.flatMap(o => o ? [o.x0 + .04, o.x1 - .04, o.z0 + .04, o.z1 - .04] : [0, -1, 0, -1]); const m = M.fenster || M.gartentuer; this.wand = [m.y0, m.y1 - m.y0]; if (!schwach) this.laub = this.male();
    }
    const nr = [...raum.namen].find(e => e[1] === 'vorhang')?.[0], A = nr && raum.ausmass.get(nr); if (A) this.tuch = [nr, ...this.raffung(nr, A)];
    const t = daten.geometrie.teile.find(q => q.name === 'teetasse' && q.da !== false), B = t && raum.ausmass.get(t.id); if (B && t.anker) { this.tasse = [t.anker[0], t.anker[1], B.max[2] - .012]; this.pd = this.dampfprogramm(); this.vao = gl.createVertexArray(); }
  }
  raffung(nr, A) {
    const { min, spanne } = this.raum, u = this.raum.netzpunkte, N = 28, L = Array.from({ length: N }, () => [1e9, -1e9]), z0 = A.min[2], z1 = A.max[2], mitte = (A.min[0] + A.max[0]) / 2; let oben = z1 - .055;
    if (u) for (let i = 0; i < u.length; i += 4) { if (u[i + 3] !== nr) continue; const x = min[0] + spanne[0] * u[i] / 65535, z = min[2] + spanne[2] * u[i + 2] / 65535; if (x > mitte && A.max[0] - A.min[0] > .8) continue; const l = L[klemme(Math.floor((z - z0) / (z1 - z0) * N), 0, N - 1)]; l[0] = Math.min(l[0], x); l[1] = Math.max(l[1], x); }      // bei zwei Fluegeln genuegt der linke
    const b = L.map(l => Math.max(0, l[1] - l[0])), breit = Math.max(...b.slice(4, N - 4)); let k = -1; for (let i = 4; i < N * .8; i++) if (b[i] > 0 && (k < 0 || b[i] < b[k])) k = i; return [oben, k > 0 && b[k] < breit * .55 ? z0 + (k + .5) / N * (z1 - z0) : z0, z0];
  }
  male() {
    const gl = this.gl, t = textur(gl, gl.TEXTURE_2D, { min: gl.LINEAR_MIPMAP_LINEAR, rand: gl.REPEAT }); gl.texStorage2D(gl.TEXTURE_2D, 9, gl.RG8, BREIT, BREIT); const f = gl.createFramebuffer(); this.pl = programm(gl, VOLL_VS, `precision highp float; precision highp int; in vec2 vUV; out vec4 aus; ${STREU}
      float zweige(vec2 p, float lage, float zahl, float gr){ float m = 0.;
        for (float i = 0.; i < zahl; i++) { float a = zufall(vec2(i, 1.), lage), b = zufall(vec2(i, 2.), lage), c = zufall(vec2(i, 3.), lage), len = .35 + .45 * zufall(vec2(i, 4.), lage), y = fract(b - p.y); if (y > len) continue;
          float k0 = floor(y / (gr * .52)), x0 = a + (.05 + .06 * c) * sin(6.28318 * (y * (.6 + .5 * c) + b)), dx = p.x - x0; dx -= floor(dx + .5); m = max(m, 1. - smoothstep(gr * .03, gr * .06, abs(dx)));
          for (float j = -2.; j <= 1.; j++) { float k = k0 + j; if (k < 1.) continue; float ya = k * gr * .52, s = mod(k, 2.) * 2. - 1., g = gr * (.65 + .6 * zufall(vec2(i * 40. + k, 5.), lage)), w = s * (.55 + .5 * zufall(vec2(i * 40. + k, 6.), lage)), xa = a + (.05 + .06 * c) * sin(6.28318 * (ya * (.6 + .5 * c) + b)), ex = p.x - xa; ex -= floor(ex + .5); vec2 d = vec2(ex, y - ya), r = vec2(cos(w) * d.y + sin(w) * d.x, cos(w) * d.x - sin(w) * d.y); float l = r.x / g; if (l < 0. || l > 1. || ya > len) continue; m = max(m, 1. - smoothstep(.8, 1.2, abs(r.y) / (g * .19 * sin(3.14159 * pow(l, .8)) + .0015))); } }
        return m; }
      void main(){ aus = vec4(zweige(vUV, 1., 9., .066), max(zweige(vUV, 2., 9., .075), zweige(vUV + .5, 3., 5., .05)), 0., 1.); }`, 'laub');
    gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); this.fertigeMaske = () => { if (!this.pl.steht()) return; gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.viewport(0, 0, BREIT, BREIT); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.bindVertexArray(null); this.pl.an(); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(f); gl.activeTexture(gl.TEXTURE0 + 13); gl.bindTexture(gl.TEXTURE_2D, t); gl.generateMipmap(gl.TEXTURE_2D); this.fertigeMaske = null; }; gl.bindFramebuffer(gl.FRAMEBUFFER, null); return t;
  }
  schritt(dt, offen = 0) {
    this.laubda = Math.min(1, (this.laubda || 0) + dt * this.raum.voll * (this.raum.verdeckt ? 1e3 : .7));      // die Blattschatten kommen mit der vollen Fassung des Shaders und blenden ein
    this.zug.ziel = .25 + .75 * klemme(offen, 0, 1); this.zug.w = offen > .5 ? 1.8 : .7; const z = this.zug.schritt(dt); if (this.ruhig) return; this.uhr += dt; const t = this.uhr;
    const boe = weich(-.4, 1.2, Math.sin(t * .21) + .6 * Math.sin(t * .37 + 2) + .35 * Math.sin(t * .83)); this.boe = boe; this.wehen += dt * (.75 + .9 * z * (.5 + boe));      // Boeen kommen und gehen in einer halben Minute
    const a = .008 + .026 * boe; this.wind = [.020 * boe + a * (.62 * Math.sin(t * 1.02) + .38 * Math.sin(t * 1.63 + 1.3)) + .013 * boe * Math.sin(t * 2.3 + 1), .35 * a * Math.sin(t * 1.31 + .6), 1.5 * a * Math.sin(t * .61 + 2), .4 * a * Math.sin(t * .83 + 4)];
  }
  tuchwerte(p) { const t = this.tuch; if (!t) return; const w = this.ruhig ? 0 : .004 + this.zug.x * (.006 + .030 * (this.boe || 0)) + .012 * weich(.5, 1, this.zug.x); p.f('uTuch', ...t).f('uWehe', w, this.wehen % 6283, 0, -1); }
  werte(p) {
    const gl = this.gl; this.tuchwerte(p); if (!this.laub || this.staerke <= 0) { p.f('uLaubL', 0, 0, 0); return; }
    p.tex('uLaub', 13, gl.TEXTURE_2D, this.laub).fv('uTor', 4, this.torF ||= Float32Array.from(this.tore)).f('uWind', ...this.wind).f('uSonne', ...this.sonne).f('uQuer', ...this.quer).f('uHoch', ...this.hoch).f('uLaubL', this.staerke * this.laubda * .8, ...this.wand);
  }
  dampfprogramm() {
    return programm(this.gl, `precision highp float; uniform mat4 uSicht; uniform vec3 uOrt, uAuge; uniform vec2 uFeld; out vec2 vQ; out vec3 vP;
      void main(){ vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1), d = normalize(uAuge.xy - uOrt.xy + 1e-5); vQ = vec2((q.x - .5) * uFeld.x, q.y); vP = uOrt + vec3(vec2(-d.y, d.x) * vQ.x, q.y * uFeld.y); gl_Position = uSicht * vec4(vP, 1.); }`, `
      precision highp float; precision highp int; uniform vec3 uLampe, uWarm, uKuehl; uniform vec2 uFeld; uniform float uUhr, uZug; in vec2 vQ; in vec3 vP; out vec4 aus; ${STREU}
      void main(){
        float h = vQ.y, t = uUhr; vec2 p = vec2(vQ.x, h * uFeld.y); float auf = smoothstep(.02, .5, h);                   // steigt mit rund 9 cm je Sekunde, oben langsamer
        p.x += uZug * h * h * .05 + ((wolke(vec2(p.x * 16., p.y * 13. - t * 1.05), 41.) - .5) * .058 + (wolke(vec2(p.x * 38. + 7., p.y * 27. - t * 2.3), 42.) - .5) * .020) * auf;
        float breit = mix(.019, .030, h), saeule = exp(-p.x * p.x / (breit * breit)), f = wolke(vec2(p.x * 58., p.y * 21. - t * 1.9), 43.) * .64 + wolke(vec2(p.x * 118. + 3., p.y * 46. - t * 3.9), 44.) * .36, faden = 1. - abs(2. * f - 1.); faden *= faden * faden;
        float puls = .72 + .40 * wolke(vec2(t * .35, 3.), 45.), d = saeule * (.13 + 1.35 * faden * mix(.6, 1.2, auf)) * smoothstep(0., .07, h) * pow(max(1. - h, 0.), 1.7) * puls * smoothstep(.5, .36, abs(vQ.x) / uFeld.x);
        vec3 l = uLampe - vP; float q = dot(l, l); vec3 c = uWarm * (.20 / (q + .05)) * (.35 + .65 * smoothstep(.1, .7, l.z / sqrt(q))) + uKuehl; aus = vec4(c * d, d * .16); }`, 'dampf');
  }
  zeichne(blick, licht) {
    if (this.fertigeMaske) return; const o = this.tasse; if (!o || !this.pd.steht()) return; const gl = this.gl, L = licht.lampe, A = licht.aussen, a = L ? L.farbe.map(v => v * L.staerke) : [0, 0, 0], b = A ? A.farbe.map(v => v * A.staerke) : [0, 0, 0], l = this.lampe || [o[0], o[1], o[2] + .5]; const d = [0, 1, 2].map(i => o[i] - blick.pos[i]); if (d[0] * blick.f[0] + d[1] * blick.f[1] + d[2] * blick.f[2] < .02 || Math.hypot(...d) > 4) return;
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.bindVertexArray(this.vao);
    this.pd.an().m4('uSicht', blick.m).f('uOrt', ...o).f('uAuge', ...blick.pos).f('uFeld', .15, .21).f('uLampe', ...l).f('uWarm', a[0] * .30, a[1] * .215, a[2] * .135).f('uKuehl', b[0] * .030, b[1] * .034, b[2] * .040).f('uUhr', this.uhr % 1000).f('uZug', this.ruhig ? 0 : misch(-.2, 1, this.zug.x) * (this.boe || 0));
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.bindVertexArray(null); gl.depthMask(true); gl.disable(gl.BLEND);
  }
}
return {TUCH, BLAETTER, Leben};
})();
const M8 = (() => {
const {programm, vorab, textur, VOLL_VS} = M3;
const {KODIERUNG} = M7;
const {SCHIRM_GLSL, ROEHRENLICHT, DUNKEL} = M9;
const {TUCH, BLAETTER} = M11;
const {FERN_VS, STRAHL} = M12;
const {RAD, bildzeilen, abstand, weich} = M6;
const SEITEN = ['n', 'o', 'w', 'ob', 'un'];
const VOR = { n: [0, 1, 0], o: [1, 0, 0], w: [-1, 0, 0], ob: [0, 0, 1], un: [0, 0, -1] };
const NS = SEITEN.length, NG = 5, TEILE = 128, NH = 8, TK = 512;               // Seiten je Wuerfel, Lichtgruppen, Teile, Helfer, Kante der Tiefenbilder
const LAGE = `invariant gl_Position; uniform mat4 uSicht; uniform vec3 uMin, uSpanne;${TUCH}`;      // wehe(): der Vorhang bewegt sich, vP bleibt die Ruhelage, an der die Bilder haengen
const VS = `
layout(location=0) in vec3 aOrt; layout(location=1) in uint aTeil; layout(location=2) in vec2 aUV; layout(location=3) in vec3 aF0; layout(location=4) in vec3 aF1; layout(location=5) in vec3 aF2; layout(location=6) in vec3 aF3; layout(location=7) in vec3 aF4;
${LAGE} uniform highp sampler2D uTeile; uniform vec3 uFarbe[${NG}];
out vec3 vP; out vec2 vUV; out vec3 vFuell; flat out float vHell; flat out uint vTeil;
${KODIERUNG}
void main(){
  vP = uMin + uSpanne * aOrt; vUV = aUV; vTeil = aTeil;
  vHell = texelFetch(uTeile, ivec2(int(aTeil), 0), 0).r;
  vFuell = dekodiere(aF0) * uFarbe[0] + dekodiere(aF1) * uFarbe[1] + dekodiere(aF2) * uFarbe[2] + dekodiere(aF3) * uFarbe[3] + dekodiere(aF4) * uFarbe[4];
  gl_Position = uSicht * vec4(wehe(vP, aTeil), 1.);
}`;
const VS_KARG = `
layout(location=0) in vec3 aOrt; layout(location=1) in uint aTeil; ${LAGE} out vec3 vP; flat out uint vTeil;
void main(){ vP = uMin + uSpanne * aOrt; vTeil = aTeil; gl_Position = uSicht * vec4(wehe(vP, aTeil), 1.); }`;
const FELDER = `
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DArray;
const int NS = ${NS}, NG = ${NG}, NV = ${2 + NH};
uniform vec3 uCam, uFarbe[NG]; uniform vec4 uOrt[NV]; uniform int uHelfer; uniform vec2 uStaerke, uStreng, uRein; uniform int uScheiben; uniform vec3 uGlas[12];   // uGlas: je Scheibe Mitte und zwei halbe Kanten. uOrt: Auge und Platz im Feld der kleinen Bilder
uniform sampler2DArray uKlein, uSaum, uNah;
const mat3 BASIS[6] = mat3[6](
  mat3(1,0,0, 0,0,1, 0,1,0), mat3(0,-1,0, 0,0,1, 1,0,0), mat3(0,1,0, 0,0,1, -1,0,0),
  mat3(1,0,0, 0,-1,0, 0,0,1), mat3(1,0,0, 0,1,0, 0,0,-1), mat3(-1,0,0, 0,0,1, 0,-1,0));
#define ZWEI (2 + min(uHelfer, 0))
int seite(vec3 d){ vec3 a = abs(d); if (a.z > max(a.x, a.y)) return d.z > 0. ? 3 : 4; if (a.y >= a.x) return d.y > 0. ? 0 : 5; return d.x > 0. ? 1 : 2; }
vec3 rand(vec3 d){ return vec3(d.x, -.998 * max(max(abs(d.x), abs(d.z)), 1e-4), d.z); }   // Sueden ist nicht aufgenommen: Bildrand weiterziehen statt Schwarz
${KODIERUNG}
float gLaub = 0.; vec3 gRoehre = vec3(1.); uniform vec2 uSonnig;      // je Bildpunkt einmal gerechnet: Blattschatten auf dem Sonnenlicht, oertliche Farbe des Schirms. uSonnig: ab wann die Gruppe aussen als Sonnenfleck gilt
vec3 lebend(vec3 x, int g){ if (g == 1) return x * gRoehre; if (g == 2 && gLaub > 0.) return x * (1. - gLaub * smoothstep(uSonnig.x, uSonnig.y, dot(x, vec3(.4, .5, .1)))); return x; }
vec2 lage(vec3 q){ return .5 + vec2(.5, -.5) * q.xy / q.z; }
vec3 klein(int i, vec3 d, float lod){
  int s = seite(d); if (s >= NS) { d = rand(d); s = seite(d); } vec2 uv = lage(d * BASIS[s]); vec3 c = vec3(0.); int L = int(uOrt[i].w) * NS * NG + s;
  for (int g = 0; g < NG; g++) if (uFarbe[g].x + uFarbe[g].y + uFarbe[g].z > 0.) c += lebend(dekodiere(textureLod(uKlein, vec3(uv, float(L + g*NS)), lod).rgb), g) * uFarbe[g];
  return c;
}
vec2 nahfern(vec2 uv, int L){ vec4 e = textureLod(uNah, vec3(uv, float(L)), 0.); return vec2(e.r*65280. + e.g*255., e.b*65280. + e.a*255.) * (12. / 65535.); }
bool durch(vec3 a, vec3 b, int k){ vec3 c = uGlas[k], u = uGlas[k+1], v = uGlas[k+2], n = cross(u, v); float x = dot(a - c, n), y = dot(b - c, n); if (x * y >= 0.) return false; vec3 h = mix(a, b, x / (x - y)) - c; return abs(dot(h, u)) < dot(u, u) && abs(dot(h, v)) < dot(v, v); }
bool spiegelt(vec3 o, vec3 p){ for (int k = 0; k < uScheiben; k++) if (durch(o, p, k*3) && !durch(uCam, p, k*3)) return true; return false; }
vec2 sicht(int i, vec3 p, float saum, float rein){
  vec3 d = p - uOrt[i].xyz; int s = seite(d); if (s >= NS || spiegelt(uOrt[i].xyz, p)) return vec2(0.); vec3 q = d * BASIS[s]; float z = q.z; vec2 uv = lage(q); int L = int(uOrt[i].w) * NS + s;
  vec2 t = nahfern(uv, L); float b = .007 + .006 * z, S = 4. - 8. * textureLod(uSaum, vec3(uv, float(L)), 0.).r;
  float vorn = 1. - smoothstep(t.x + b, t.x + 2.2 * b, z), hinten = 1. - smoothstep(t.y + b, t.y + 2.2 * b, z);
  return vec2(max(vorn, hinten * smoothstep(saum - .22, saum + .22, S)), max(smoothstep(rein - .4, rein + .4, max(S, -S)), (1. - smoothstep(.03, .08, (t.y - t.x) / max(t.x, .1))) * smoothstep(1.7, 1.3, rein)));
}
float knapp(int i, vec3 p){ vec3 d = p - uOrt[i].xyz; int s = seite(d); if (s >= NS) return 1e-3; vec3 q = d * BASIS[s]; float v = .04 + max(q.z - nahfern(lage(q), int(uOrt[i].w) * NS + s).y, 0.); return 1. / (v * v); }
const float SCHMUTZ = .0004;
float rang(int i, vec3 p, vec3 zc, float lc){ vec3 d = p - uOrt[i].xyz; float l = length(d), w = 2. * max(1. - dot(d, zc) / l, 0.), f = max(log2(l / lc), 0.); return 1. / (w + .05 * f * f + 2e-4); }
float streif(int i, vec3 p, vec3 n){ vec3 d = p - uOrt[i].xyz; return smoothstep(.02, .22, abs(dot(n, d)) / length(d)); }`;
const FARBE = `
uniform vec2 uDetail; uniform float uScharf[NS*2], uFuell, uPruef, uFein; uniform int uSchichtG[NG*2], uSchichtD[NG*2];
uniform mat3 uDetailM_0, uDetailM_1; uniform sampler2DArray uHoch_0, uHoch_1, uMittel_0, uMittel_1, uDetailH_0, uDetailH_1, uDetailT_0, uDetailT_1;
struct Fein { vec2 e, a, d, m, l, r; float F; };
Fein feinlage(vec2 S, vec2 u, vec2 gx, vec2 gy){
  Fein o; o.F = smoothstep(1.7, 1.3, max(length(gx * S), length(gy * S))) * uFein; vec2 p = u * S - .5, i = floor(p), f = p - i, b = 1. + f*f*(-2.5 + 1.5*f), c = f*(.5 + f*(2. - 1.5*f));
  o.a = f*(-.5 + f*(1. - .5*f)); o.d = f*f*(-.5 + .5*f); o.e = b + c; o.m = (i + .5 + c / o.e) / S; o.l = (i - .5) / S; o.r = (i + 2.5) / S; return o; }
vec3 fuenf(sampler2DArray t, Fein o, float L){ return textureLod(t, vec3(o.m, L), 0.).rgb * o.e.x * o.e.y + textureLod(t, vec3(o.l.x, o.m.y, L), 0.).rgb * o.a.x * o.e.y + textureLod(t, vec3(o.r.x, o.m.y, L), 0.).rgb * o.d.x * o.e.y + textureLod(t, vec3(o.m.x, o.l.y, L), 0.).rgb * o.e.x * o.a.y + textureLod(t, vec3(o.m.x, o.r.y, L), 0.).rgb * o.e.x * o.d.y; }
vec3 farbe(int k, vec3 d, vec3 dx, vec3 dy){
  int s = seite(d); if (s >= NS) { d = rand(d); s = seite(d); } vec3 q = d * BASIS[s], qx = dx * BASIS[s], qy = dy * BASIS[s]; float z = q.z;
  vec2 uv = lage(q), gx = vec2(.5, -.5) * (qx.xy * z - q.xy * qx.z) / (z*z), gy = vec2(.5, -.5) * (qy.xy * z - q.xy * qy.z) / (z*z);
  float det = 0., D0 = k == 0 ? uDetail.x : uDetail.y; vec3 e = k == 0 ? uDetailM_0 * d : uDetailM_1 * d; vec2 u2 = vec2(0.), hx = u2, hy = u2;
  if (D0 > 0. && e.z > 0.) {
    vec2 dv = e.xy / e.z, r = smoothstep(vec2(1.), vec2(.95), abs(dv)); det = D0 * r.x * r.y; u2 = .5 + vec2(.5, -.5) * dv;
    vec3 ex = k == 0 ? uDetailM_0 * dx : uDetailM_1 * dx, ey = k == 0 ? uDetailM_0 * dy : uDetailM_1 * dy;
    hx = vec2(.5, -.5) * (ex.xy * e.z - e.xy * ex.z) / (e.z*e.z); hy = vec2(.5, -.5) * (ey.xy * e.z - e.xy * ey.z) / (e.z*e.z);
  }
  float r = uScharf[k*NS + s]; vec3 c = vec3(0.); int L = int(uOrt[k].w) * NS * NG + s;
  Fein fh = feinlage(vec2(k == 0 ? textureSize(uHoch_0, 0).xy : textureSize(uHoch_1, 0).xy), uv, gx, gy), fd = feinlage(vec2(k == 0 ? textureSize(uDetailH_0, 0).xy : textureSize(uDetailH_1, 0).xy), u2, hx, hy);
  for (int g = 0; g < NG; g++) {
    if (uFarbe[g].x + uFarbe[g].y + uFarbe[g].z <= 0.) continue;
    int G = uSchichtG[k*NG + g], D = uSchichtD[k*NG + g]; float rg = G < 0 ? 0. : r, dg = D < 0 ? 0. : det; vec3 v = vec3(0.);      // ab 100: Feld der hohen Stufe
#ifndef VOLL
    dg = rg = 0.;                                                                  // Fassung fuer den Anfang: nur die kleinen Bilder. welt.schritt() haelt die Schaerfe auf null, bis die volle uebersetzt ist
#endif
    if (dg < .999 && rg < .999) v = textureGrad(uKlein, vec3(uv, float(L + g*NS)), gx, gy).rgb;
#ifdef VOLL
    for (int j = 0; j < ZWEI; j++) {                                                // 0 die Wuerfelseite, 1 das Detail darueber
      float a = j == 0 ? (dg < .999 ? rg : 0.) : dg; if (a <= .001) continue; int S = j == 0 ? G : D, t = j*2 + k; vec2 x = j == 0 ? gx : hx, y = j == 0 ? gy : hy; vec3 u = j == 0 ? vec3(uv, float(s + (S >= 100 ? S-100 : S)*NS)) : vec3(u2, float(S >= 100 ? S-100 : S)), h = vec3(0.);
      if (S < 100) { if (t == 0) h = textureGrad(uMittel_0, u, x, y).rgb; else if (t == 1) h = textureGrad(uMittel_1, u, x, y).rgb; else if (t == 2) h = textureGrad(uDetailT_0, u, x, y).rgb; else h = textureGrad(uDetailT_1, u, x, y).rgb; }
      else {
        Fein o = fh; if (j > 0) o = fd;
        if (o.F < 1.) { if (t == 0) h = textureGrad(uHoch_0, u, x, y).rgb; else if (t == 1) h = textureGrad(uHoch_1, u, x, y).rgb; else if (t == 2) h = textureGrad(uDetailH_0, u, x, y).rgb; else h = textureGrad(uDetailH_1, u, x, y).rgb; }
        if (o.F > 0.) { vec3 b; if (t == 0) b = fuenf(uHoch_0, o, u.z); else if (t == 1) b = fuenf(uHoch_1, o, u.z); else if (t == 2) b = fuenf(uDetailH_0, o, u.z); else b = fuenf(uDetailH_1, o, u.z);
          b = clamp(b / (o.e.x * o.e.y + (o.a.x + o.d.x) * o.e.y + o.e.x * (o.a.y + o.d.y)), 0., 1.); h = o.F >= 1. ? b : mix(h, b, o.F); }
      }
      v = mix(v, h, a);
    }
#endif
    c += lebend(dekodiere(v), g) * uFarbe[g];
  }
  return c;
}`;
const FS_KOPF = `
${FELDER}
out vec4 aus;
${FARBE}`;
const FS_ENDE = `
${BLAETTER}
${ROEHRENLICHT}
in vec3 vP; in vec2 vUV; in vec3 vFuell; flat in float vHell; flat in uint vTeil;
vec3 zimmer(){
  vec3 px = dFdx(vP), py = dFdy(vP), n = normalize(cross(px, py) + 1e-12), zc = vP - uCam; float lc = length(zc); zc /= lc; if (uFarbe[1].x + uFarbe[1].z > 0.) gRoehre = roehrenlicht(vP);
#ifdef VOLL
  if (uFarbe[2].x > 0.) gLaub = blattschatten(vP);
#endif
  vec2 v = vec2(0.), w = vec2(0.), r = vec2(0.); vec3 h = vec3(0.), f = vec3(0.); float da = 0., gut = 0., W = 0., V = 0., R = 0., K = 0.; int E = 4 + uHelfer;      // sichtbar, Gewicht, sauber sichtbar. h: Farbe der kleinen Bilder, f: Ersatz, solange die Fuellfarbe fehlt
  for (int j = 0; j < E + (uFuell <= 0. ? 2 : 0); j++) {
    if (j == 2) { da = clamp(dot(v, uStaerke), 0., 1.); gut = clamp(dot(r, uStaerke), 0., 1.); if (gut >= .995) break; }
    int i = j < 2 ? j : j < E ? j - 2 : j - E; vec2 m = i == 0 ? vec2(1., 0.) : i == 1 ? vec2(0., 1.) : vec2(0.), q = vec2(1.); float a = dot(uStaerke, m), g = j < 2 ? dot(uStreng, m) : 1., o; if (i < 2 && a <= 0.) continue;
    if (j < E) {
      if (g > 0.) { q = sicht(i, vP, j < 2 ? .40 : 1.05, j < 2 ? dot(uRein, m) : 1.9); q.x *= streif(i, vP, n); } if (j > 1 && q.x < .004) continue;
      o = rang(i, vP, zc, lc); if (j < 2) { if (g > 0.) q = mix(vec2(1.), q, g); v += m * q.x; r += m * q.x * q.y; w += m * (q.x * max(q.y, SCHMUTZ) * a * o); continue; }
      V = max(V, q.x); R = max(R, q.x * q.y); g = q.x * (max(q.y, SCHMUTZ) * o);
    } else g = a * knapp(i, vP);
    vec3 x = klein(i, vP - uOrt[i].xyz, j < E ? 0. : 3.) * g; if (j < E) { h += x; W += g; } else { f += x; K += g; }
  }
  float s = w.x + w.y; vec3 c = vec3(0.);
  if (s > 0.) {
    float a = w.x / s; a = clamp((a - .012) / .976, 0., 1.);
    for (int k = 0; k < ZWEI; k++) { float g = k == 0 ? a : 1. - a; if (g > 0.) c += farbe(k, vP - uOrt[k].xyz, px, py) * g; }
  }
  if (gut < .995) {                                                             // Reihenfolge: grosse Bilder sauber, kleine sauber, dann beide mit Rand, zuletzt die Farbe der Ecken
    f = uFuell > 0. ? vFuell : f * .82 / max(K, 1e-6); h /= max(W, 1e-9); c = mix(mix(mix(mix(f, h, V), c, da), h, R), c, gut);
    if (uPruef > 0.) c = mix(mix(vec3(4., 0., 0.), vec3(0., 0., 4.), max(V, da)), c, gut);
  }
  return c;
}`;
const FS_BILD = `${FS_KOPF}
${FS_ENDE}`;
const FS_ZIMMER = `${FS_BILD}
uniform float uSchirm;
void main(){
  vec3 c = zimmer();
  aus = vec4(c * (1. + mix(.95, .4, uSchirm) * vHell) + (1. - uSchirm) * (vHell * dot(c, vec3(.3,.5,.2)) * vec3(.42, .25, .08) + vHell * vec3(.012, .009, .005)), 1.);
}`;
const VS_SCHIRM = `
layout(location=0) in vec3 aOrt; layout(location=1) in uint aTeil; layout(location=2) in vec2 aUV; ${LAGE} uniform highp sampler2D uTeile; out vec3 vP; out vec2 vUV; flat out float vHell;
void main(){ vP = uMin + uSpanne * aOrt; vUV = aUV; vHell = texelFetch(uTeile, ivec2(int(aTeil), 0), 0).r; gl_Position = uSicht * vec4(wehe(vP, aTeil), 1.); }`;
const FS_SCHIRM = `
precision highp float; precision highp int; precision highp sampler2D; uniform vec3 uCam; in vec3 vP; in vec2 vUV; flat in float vHell; out vec4 aus;
${SCHIRM_GLSL}
void main(){ aus = vec4(schirm(vUV, normalize(vP - uCam)) + vHell * vec3(.0035, .0026, .0016), 0.); }`;
const art = (n, q) => `#define ${n}\n${q}`;      // Fassung eines Shaders. bestelle() setzt die Versionszeile davor
const FS_GLAS = `${FS_KOPF}
${STRAHL}
uniform vec3 uRaumA, uRaumB; uniform vec4 uLeuchte; uniform float uFlaechen;
float spiegeltiefe(vec3 p, vec3 r){ vec3 k = 1. / (r + vec3(1e-6)), a = (uRaumA - p) * k, b = (uRaumB - p) * k, u = min(a, b), v = max(a, b); float n = max(max(u.x, u.y), u.z), f = min(min(v.x, v.y), v.z), t = f > max(n, 0.) ? f : 8.; if (uLeuchte.w > 0.) { vec3 l = uLeuchte.xyz - p; float q = dot(l, r); if (q > 0.) t = mix(t, q, smoothstep(.40, .16, length(l - r * q))); } return t; }
vec3 gespiegelt(vec3 p, vec3 r, float c, bool glas){
  if (!glas) return vec3(0.); int i = uStaerke.x >= uStaerke.y ? 0 : 1; float T = spiegeltiefe(p, r), t = T, vor = 0.; bool da = false;
  for (int k = 1; k <= 14; k++) { float u = T * float(k) / 14.; vec3 d = p + r * u - uOrt[i].xyz; int s = seite(d); if (s < NS) { vec3 q = d * BASIS[s]; vec2 n = nahfern(lage(q), int(uOrt[i].w) * NS + s); if (q.z > n.y + .03 && q.z < n.y + .5) { t = u; da = true; break; } } vor = u; }
  if (da) for (int k = 0; k < 4; k++) { float m = .5 * (vor + t); vec3 d = p + r * m - uOrt[i].xyz; int s = seite(d); if (s >= NS) break; vec3 q = d * BASIS[s]; if (q.z > nahfern(lage(q), int(uOrt[i].w) * NS + s).y + .03) t = m; else vor = m; }
  vec3 d = p + r * t - uOrt[i].xyz; float F = .04 + .96 * pow(1. - c, 5.); return klein(i, d, 1.) * (1. - pow(1. - F, uFlaechen)) * smoothstep(-.95, -.7, d.y / length(d)); }      // nach Sueden gibt es keine Bilder: dort bleibt das Glas dunkel
float leer(int i, vec3 d){                       // sieht dieser Standpunkt hier durch die Scheibe nach draussen? Am Rahmen entscheidet der Kantenabstand, damit kein Streifen ohne Glas bleibt
  int s = seite(d); if (s >= NS) return 0.; vec2 uv = lage(d * BASIS[s]); int L = int(uOrt[i].w) * NS + s; vec2 t = nahfern(uv, L); float S = 4. - 8. * textureLod(uSaum, vec3(uv, float(L)), 0.).r;
  return smoothstep(11.2, 11.8, t.x + (t.y - t.x) * smoothstep(1., 1.8, S)); }
void main(){
  vec3 d = strahl(), g0 = uCam + d * (uScheibe - uCam.y) / max(d.y, 1e-4), gn = vec3(0., 1., 0.), dn = normalize(d); float tief = length(g0 - uCam); int welche = -1; if (uCam.y > uWand - .02) discard;
  for (int k = 0; k < uScheiben; k++) { vec3 m = uGlas[k*3], u = uGlas[k*3+1], v = uGlas[k*3+2], n = normalize(cross(u, v)); float t = dot(m - uCam, n) / (dot(dn, n) + 1e-6); vec3 h = uCam + dn * t - m; if (t > 0. && (welche < 0 || t < tief) && abs(dot(h, u)) < dot(u, u) * 1.03 && abs(dot(h, v)) < dot(v, v) * 1.03) { tief = t; gn = n; welche = k * 3; } }
  vec3 h0 = uCam + dn * tief, p = h0 + dn * spiegeltiefe(h0, reflect(dn, gn)), px = dFdx(p), py = dFdy(p), c = vec3(0.), zc = p - uCam; float lc = length(zc), w = 0.; zc /= lc; if (max(length(px), length(py)) > .06 * lc) { px = vec3(0.); py = px; }      // am Rand der Scheibe springt die Tiefe
  vec2 da2 = vec2(1.); if (welche >= 0) { if (!durch(uOrt[0].xyz, p, welche)) da2.x = 0.; if (!durch(uOrt[1].xyz, p, welche)) da2.y = 0.; }      // stand dieses Glas vom Standpunkt aus im Weg? Sonst steht in seinem Bild an dieser Stelle keine Spiegelung
  float alle = 0.;
  for (int k = 0; k < ZWEI; k++) { float a = k == 0 ? uStaerke.x : uStaerke.y; if (a <= 0.) continue; vec3 q = p - uOrt[k].xyz; float g = a * rang(k, p, zc, lc), l = leer(k, q) * (k == 0 ? da2.x : da2.y); alle += g; g *= l; w += g; if (g > 0.) c += farbe(k, q, px, py) * g; }
  float da = smoothstep(.0, .12, w / max(alle, 1e-6)); c /= max(w, 1e-6);
  if (uPruef > 0.) da = 0.;                                   // welt.pruef: nur das Gerechnete zeigen
  if (da < 1.) c = mix(gespiegelt(h0, reflect(dn, gn), abs(dot(dn, gn)), welche >= 0 || uScheiben == 0), c, da);
  aus = vec4(min(c, vec3(8.)), 0.);
}`;
const FS_KENNUNG = `
precision highp float; precision highp int; in vec3 vP; flat in uint vTeil; uniform vec3 uCam; out vec4 aus;
void main(){ float t = length(vP - uCam); aus = vec4(float(vTeil) / 255., floor(min(t, 12.) * 21.) / 255., fract(min(t, 12.) * 21.), 1.); }`;
class Welt {
  glasflaechen = 2.3;
  static vorab(gl) { vorab(gl, VS, FS_ZIMMER); vorab(gl, FERN_VS, FS_GLAS); vorab(gl, VS_SCHIRM, art('ART 1', FS_SCHIRM)); }      // die drei, an denen der Treiber am laengsten rechnet
  constructor(gl, welt, roh, lader, { kleinMax, sparsam = false, knapp = false }) {
    Object.assign(this, { gl, welt, lader, sparsam, knapp }); this.gruppen = welt.gruppen.slice(0, NG); this.kleinMax = Math.min(kleinMax, 2 + NH, Object.keys(welt.orte).length, Math.floor(gl.getParameter(gl.MAX_ARRAY_TEXTURE_LAYERS) / (NS * NG)));
    this.pz = programm(gl, VS, FS_ZIMMER, 'zimmer'); this.ps = [this.schirmart(0), this.schirmart(1)]; this.voll = 0; this.pk = programm(gl, VS_KARG, FS_KENNUNG, 'kennung'); this.pg = programm(gl, FERN_VS, FS_GLAS, 'glas');
    this.klein = new Map(); this.frei = Array.from({ length: this.kleinMax }, (_, i) => i); this.felder = [{}, {}]; this.marke = 0; this.slots = [this.leererSlot(), this.leererSlot()];
    this.hell = new Float32Array(TEILE); this.hellZiel = new Float32Array(TEILE);
    this.licht = {}; for (const g of this.gruppen) this.licht[g] = { staerke: 0, farbe: [1, 1, 1] };
    this.hochladen = []; this.quellFBO = gl.createFramebuffer(); this.zielFBO = gl.createFramebuffer(); this.zeit = 0;
    this.leer = textur(gl, gl.TEXTURE_2D_ARRAY); gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.RGBA8, 1, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); this.legeFelderAn(); this.geometrie(roh); this.teileTex = textur(gl, gl.TEXTURE_2D, { min: gl.NEAREST, mag: gl.NEAREST });
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R32F, TEILE, 1, 0, gl.RED, gl.FLOAT, this.hell);
    this.kopie = this.kopierprogramm(); this.namen = new Map(welt.geometrie.teile.map(t => [t.id, t.name.replace(/^live_/, '')]));
  }
  schirmart(n) { return programm(this.gl, VS_SCHIRM, art('ART ' + n, FS_SCHIRM), 'schirm' + n); }
  vollende() { const gl = this.gl; this.reif = [programm(gl, VS, art('VOLL', FS_ZIMMER), 'zimmer voll'), programm(gl, FERN_VS, art('VOLL', FS_GLAS), 'glas voll'), this.schirmart(3)]; }
  steht() { const s = this.slots.find(s => s.ziel); return !!(this.voll && s?.erste && Math.min(...s.scharf) > .98); }
  tausche() {
    const alt = [this.pz, this.pg]; try { for (const p of this.reif) p.pruefe(); } catch (e) { console.warn('Shader:', e.message); this.reif = [{ steht: () => false }]; return; }      // ein Treiber, der die volle Fassung nicht mag: lieber ein weiches Zimmer als keines
    [this.pz, this.pg, this.ps[3]] = this.reif; this.voll = 1; for (const p of alt) { this.gl.deleteProgram(p.p); this.gl.programme.splice(this.gl.programme.indexOf(p), 1); } }
  leererSlot() { return { ort: null, staerke: 0, ziel: 0, scharf: new Float32Array(NS), scharfZiel: new Float32Array(NS), detail: 0, detailZiel: 0, detailM: new Float32Array(9), sg: new Int32Array(NG).fill(-1), sd: new Int32Array(NG).fill(-1), marke: ++this.marke }; }
  geometrie(roh) {
    const gl = this.gl, g = this.welt.geometrie, n = g.ecken, idx = new Uint32Array(roh, n * 8, g.dreiecke * 3), uvAb = n * 8 + g.dreiecke * 12;
    const live = [...(g.schirm ? [{ name: 'schirm', uv_ab: 0, ...g.schirm }] : []), ...(g.live || [])];
    this.min = g.min; this.spanne = g.max.map((v, i) => v - g.min[i]);
    const u16 = new Uint16Array(roh, 0, n * 4), mm = new Map(); for (let i = 0; i < n * 4; i += 4) { const t = u16[i + 3]; if (!t) continue; let e = mm.get(t); if (!e) mm.set(t, e = [65535, 65535, 65535, 0, 0, 0]); for (let k = 0; k < 3; k++) { const v = u16[i + k]; if (v < e[k]) e[k] = v; if (v > e[k + 3]) e[k + 3] = v; } }
    this.ausmass = new Map([...mm].map(([t, e]) => [t, { min: [0, 1, 2].map(k => this.min[k] + this.spanne[k] * e[k] / 65535), max: [0, 1, 2].map(k => this.min[k] + this.spanne[k] * e[k + 3] / 65535) }]));
    const hn = g.teile.find(t => t.name === 'schattenspiel')?.id, H = new Map(); if (hn) for (let i = 0; i < n * 4; i += 4) { if (u16[i + 3] !== hn) continue; const p = [0, 1, 2].map(k => this.min[k] + this.spanne[k] * u16[i + k] / 65535), k = p.map(v => Math.round(v * 25)).join(); if (!H.has(k)) H.set(k, p); } this.haengt = [...H.values()];      // wo die Geraeteteile haengen, auf 4 cm genau: ablauf.js wolke()
    this.netzpunkte = u16; const pr = this.proben = { schritt: 16, ort: new Float32Array(Math.floor(n / 16) * 3), farbe: null }; for (let i = 0; i < pr.ort.length / 3; i++) for (let k = 0; k < 3; k++) pr.ort[i * 3 + k] = this.min[k] + this.spanne[k] * u16[i * 64 + k] / 65535;      // jede 16. Ecke: welche Farbe hat das Zimmer wo?
    this.vao = gl.createVertexArray(); gl.bindVertexArray(this.vao);
    const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(roh, 0, n * 8), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.UNSIGNED_SHORT, true, 8, 0); gl.enableVertexAttribArray(1); gl.vertexAttribIPointer(1, 1, gl.UNSIGNED_SHORT, 8, 6);
    const raum = new Uint32Array(idx.length), listen = live.map(() => []), wem = new Int8Array(n).fill(-1); let k = 0; live.forEach((q, l) => wem.fill(l, q.erste_ecke, q.erste_ecke + q.ecken));          // leuchtende Flaechen heraustrennen
    for (let i = 0; i < idx.length; i += 3) {
      const a = idx[i], l = wem[a];
      if (l >= 0) { const e = live[l].erste_ecke; listen[l].push(a - e, idx[i + 1] - e, idx[i + 2] - e); } else { raum[k++] = a; raum[k++] = idx[i + 1]; raum[k++] = idx[i + 2]; }
    }
    const ib = this.indizes = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, raum.subarray(0, k), gl.STATIC_DRAW); this.anzahl = k; this.ecken = n;
    this.kargVao = gl.createVertexArray(); gl.bindVertexArray(this.kargVao); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.UNSIGNED_SHORT, true, 8, 0); gl.enableVertexAttribArray(1); gl.vertexAttribIPointer(1, 1, gl.UNSIGNED_SHORT, 8, 6); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    this.flaechen = new Map();
    live.forEach((q, l) => {
      if (!listen[l].length) return; const e = q.erste_ecke, uv = new Float32Array(roh.slice(uvAb + q.uv_ab * 8, uvAb + (q.uv_ab + q.ecken) * 8)), vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.UNSIGNED_SHORT, true, 8, e * 8); gl.enableVertexAttribArray(1); gl.vertexAttribIPointer(1, 1, gl.UNSIGNED_SHORT, 8, e * 8 + 6);
      const ub = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, ub); gl.bufferData(gl.ARRAY_BUFFER, uv, gl.STATIC_DRAW); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 0, 0);
      const sb = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, sb); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(listen[l]), gl.STATIC_DRAW);
      const pos = new Uint16Array(roh.slice(e * 8, (e + q.ecken) * 8));
      this.flaechen.set(q.name, { name: q.name, id: q.id, vao, anzahl: listen[l].length, netz: { pos, uv, idx: listen[l] }, bild: null, ...this.eckpunkte(pos, q.ecken, uv) });
    });
    gl.bindVertexArray(null); this.schirm = this.flaechen.get('schirm') || null;
  }
  punkt(u16, i) { return [0, 1, 2].map(k => this.min[k] + this.spanne[k] * u16[i * 4 + k] / 65535); }
  eckpunkte(p, n, uv) {
    const z = [[0, 1], [1, 1], [1, 0], [0, 0]], beste = z.map(() => [1e9, 0]);
    for (let i = 0; i < n; i++) z.forEach((q, k) => { const d = Math.hypot(uv[i * 2] - q[0], uv[i * 2 + 1] - q[1]); if (d < beste[k][0]) beste[k] = [d, i]; });
    const ecken = beste.map(b => this.punkt(p, b[1])); return { ecken, breite: abstand(ecken[0], ecken[1]), hoehe: abstand(ecken[0], ecken[3]) };   // oben links, oben rechts, unten rechts, unten links
  }
  holeFuellung(rang = 60) {
    const f = this.welt.geometrie.fuell; if (!f || this.fuellGeholt) return this.fuellGeholt || Promise.resolve();
    return this.fuellGeholt = this.lader.hole('welt/' + f.datei, 'bin', () => rang).then(b => this.reihe(() => {
      const gl = this.gl, n = this.ecken, g = f.gruppen, a = new Uint8Array(b), z = new Uint8Array(n * g * 4); if (a.length < n * g * 3) return; const P = this.proben, m = P.ort.length / 3; P.g = g; P.farbe = new Uint8Array(m * g * 3); for (let i = 0; i < m; i++) P.farbe.set(a.subarray(i * 16 * g * 3, (i * 16 + 1) * g * 3), i * g * 3); for (let i = 0, j = 0; i < z.length; i += 4, j += 3) { z[i] = a[j]; z[i + 1] = a[j + 1]; z[i + 2] = a[j + 2]; }
      gl.bindVertexArray(this.vao); const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, z, gl.STATIC_DRAW); for (let i = 0; i < Math.min(g, NG); i++) { gl.enableVertexAttribArray(3 + i); gl.vertexAttribPointer(3 + i, 3, gl.UNSIGNED_BYTE, true, g * 4, i * 4); } gl.bindVertexArray(null); this.fuellDa = true;
    }, 2)).catch(e => console.warn('Fuellung', e.message));
  }
  feld(hoehe, breite, schichten, stufen, format, proPunkt = 4, filter) {
    const gl = this.gl, A = gl.TEXTURE_2D_ARRAY; gl.activeTexture(gl.TEXTURE0 + 15); const t = textur(gl, A, { min: filter || (stufen > 1 ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR), mag: filter || gl.LINEAR });
    gl.texStorage3D(A, stufen, format || gl.RGBA8, breite, hoehe, schichten); gl.texParameteri(A, gl.TEXTURE_MAX_LEVEL, stufen - 1);
    if (this.aniso === undefined) this.aniso = gl.getExtension('EXT_texture_filter_anisotropic');
    if (this.aniso && stufen > 1) gl.texParameterf(A, this.aniso.TEXTURE_MAX_ANISOTROPY_EXT, this.sparsam ? 2 : 4);
    return { t, h: hoehe, b: breite, schichten, stufen, bytes: breite * hoehe * schichten * proPunkt * (stufen > 1 ? 1.33 : 1) };
  }
  legeFelderAn() {                                             // ein gemeinsames Feld fuer alle kleinen Standpunkte: der Shader kann jeden davon befragen
    const gl = this.gl, n = this.welt.stufen.s, P = this.kleinMax; this.kleinFeld = this.feld(n, n, P * NS * NG, 4); this.nahFeld = this.feld(TK, TK, P * NS, 1, gl.RGBA8, 4, gl.NEAREST); this.saumFeld = this.feld(TK, TK, P * NS, 1, gl.R8, 1);
  }
  speicher() { let b = this.kleinFeld.bytes + this.nahFeld.bytes + this.saumFeld.bytes; for (const f of this.felder) for (const k in f) if (f[k]) b += f[k].bytes; return b; }
  kopierprogramm() {                                           // Tiefenbild: 16 Bit in R und G, B = Saum. Ziel 0: kleinste und groesste Tiefe der 3 x 3 Umgebung, Ziel 1: Saum
    return programm(this.gl, VOLL_VS, `precision highp float; uniform highp sampler2D uT; layout(location=0) out vec4 a0; layout(location=1) out vec4 a1;
      void main(){ ivec2 p = ivec2(gl_FragCoord.xy), g = textureSize(uT, 0) - 1; vec2 a = vec2(65535., 0.);
        for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 t = texelFetch(uT, clamp(p + ivec2(x, y), ivec2(0), g), 0).rg; float d = floor(t.r * 255. + .5) * 256. + floor(t.g * 255. + .5); a = vec2(min(a.x, d), max(a.y, d)); }
        a0 = vec4(floor(a.x / 256.), mod(a.x, 256.), floor(a.y / 256.), mod(a.y, 256.)) / 255.; a1 = vec4(texelFetch(uT, p, 0).b); }`, 'tiefe');
  }
  gibt(ort, stufe, name) {                                     // bauen.mjs schreibt die Liste der vorhandenen Bilder in welt.json; ohne Liste wird es versucht
    const v = this.welt.vorhanden; return !v || !!v[ort]?.[stufe]?.includes(name);
  }
  rangSeite(ort, seite, grund) {                               // Seiten im Blick zuerst
    const o = this.welt.orte[ort], y = o.yaw * RAD, p = o.pitch * RAD, v = VOR[seite];
    const f = this.blick?.ort === ort ? this.blick.f : [Math.sin(y) * Math.cos(p), Math.cos(y) * Math.cos(p), Math.sin(p)];
    return grund + (1 - (f[0] * v[0] + f[1] * v[1] + f[2] * v[2])) * 10;
  }
  holeKlein(ort, grund = 100) {
    const da = this.klein.get(ort); if (da) { da.grund = Math.min(da.grund, grund); da.zuletzt = this.zeit; return da.fertig; }
    if (!this.frei.length) this.raeume([ort], 1); if (!this.frei.length) return Promise.reject(new Error('kein Platz fuer ' + ort));
    const o = this.welt.orte[ort], e = { grund, zuletzt: this.zeit, bereit: false, weg: false, platz: this.frei.shift(), da: 0 };
    this.klein.set(ort, e); const rang = (s, z = 0) => () => e.weg ? Infinity : this.rangSeite(ort, s, e.grund) + z, arbeit = [];
    o.seiten.forEach(s => {
      const k = SEITEN.indexOf(s); if (k < 0) return;
      arbeit.push(this.lader.hole(`welt/${ort}/tiefe_${s}.png`, 'bild', rang(s)).then(b => this.reihe(() => e.weg ? b.close?.() : this.setzeTiefe(e.platz * NS + k, b), 1)));
      this.gruppen.forEach((g, j) => { const L = (e.platz * NG + j) * NS + k; if (this.gibt(ort, 's', `${g}_${s}`)) arbeit.push(this.lader.hole(`welt/${ort}/s/${g}_${s}.webp`, 'bild', rang(s, j * .1)).then(b => this.reihe(() => e.weg ? b.close?.() : this.setze(this.kleinFeld, L, b), 1))); else arbeit.push(this.reihe(() => e.weg || this.schwaerze(this.kleinFeld, L), .2)); });
    });
    let n1 = 0; arbeit.forEach(a => a.then(() => n1++, () => {})); e.anteil = () => n1 / arbeit.length;
    e.fertig = Promise.all(arbeit).then(() => { e.bereit = true; }, x => { if (!e.weg) { console.warn('Standpunkt', ort, x.message); this.wirf(ort); } throw x; });
    e.fertig.catch(() => {});
    return e.fertig;
  }
  bereit(ort) { return !!this.klein.get(ort)?.bereit; }
  wirf(ort) { const e = this.klein.get(ort); if (!e) return; e.weg = true; e.bereit = false; this.klein.delete(ort); this.frei.push(e.platz); }
  raeume(behalte = [], platz = 0) {                            // aelteste kleine Standpunkte freigeben
    while (this.frei.length < platz) {
      let a = null; for (const [n, e] of this.klein) if (!behalte.includes(n) && !this.slots.some(s => s.ort === n) && (!a || e.zuletzt < a[1])) a = [n, e.zuletzt];
      if (!a) return; this.wirf(a[0]);
    }
  }
  belege(k, ort) {                                             // Standpunkt in einen der beiden Plaetze legen (kleine Stufe muss bereit sein)
    if (this.slots[k].ort === ort) return; this.slots[k] = Object.assign(this.leererSlot(), { ort }); const e = this.klein.get(ort); if (e) e.zuletzt = this.zeit;
  }
  leereFelder(k) { const s = this.slots[k], F = this.felder[k]; for (const f of Object.values(F)) if (f) this.gl.deleteTexture(f.t); this.felder[k] = {}; if (s.ort) this.slots[k] = Object.assign(this.leererSlot(), { ort: s.ort, staerke: s.staerke, ziel: s.ziel }); }
  aktive() { return this.gruppen.filter((g, i) => i < 3 || this.licht[g].staerke > .02 || this.licht[g].ziel > 0); }
  stufeFuer(ort, gruppe, stufe, name) {
    const R = ['s', 'm', 'l'], hoch = R.indexOf(stufe), fein = gruppe === this.gruppen[0] || gruppe === 'aussen' && (!this.knapp || name.includes('_d_')) || gruppe === 'projektor' && name.includes('_d_'); let i = Math.min(hoch, R.indexOf(this.welt.gruppenstufe?.[gruppe] || 'l')); if (!fein && this.sparsam) i = 0;
    for (; i >= 0; i--) if (this.gibt(ort, R[i], name)) return R[i]; return null;
  }
  schaerfe(k, stufe, detailStufe = stufe) {
    const s = this.slots[k], ort = s.ort; if (!ort) return; if (s.stufe !== stufe) { s.stufe = stufe; s.gruppen = new Set(); s.detailGruppen = new Set(); } s.detailStufe = detailStufe; this.holeFuellung(); this.ergaenze(k);
  }
  ergaenze(k) {                                                // laedt nach, was an Lichtgruppen inzwischen leuchtet (Projektor und Regal erst, wenn sie an sind)
    const s = this.slots[k], ort = s.ort; if (!ort || !s.stufe) return; const o = this.welt.orte[ort], gilt = () => this.slots[k] === s, N = this.welt.stufen;
    for (const g of this.aktive()) {
      if (s.gruppen.has(g)) continue; s.gruppen.add(g); const nr = this.gruppen.indexOf(g), st = this.stufeFuer(ort, g, s.stufe, `${g}_n`); if (!st || st === 's' || !o.seiten.every(q => this.gibt(ort, st, `${g}_${q}`))) continue;
      const hoch = st === s.stufe, art = hoch ? 'hoch' : 'mittel'; let da = 0;
      o.seiten.forEach(seite => {
        const j = SEITEN.indexOf(seite), rang = () => gilt() ? this.rangSeite(ort, seite, s.ziel ? 26 : 66) + nr * .5 : Infinity;
        const w = this; this.lader.hole(`welt/${ort}/${st}/${g}_${seite}.webp`, 'bild', rang).then(b => this.reihe(function* () {
          if (!gilt()) { b.close?.(); return; } const F = w.slotfeld(k, art, N[st], N[st], NS * w.plaetze(k, art), 3), p = w.schicht(k, s, art, nr); if (!(yield* w.streifen(F, p * NS + j, b, gilt))) return; if (++da === o.seiten.length) { s.sgNeu ||= []; s.sgNeu.push([nr, (hoch ? 100 : 0) + p]); }
        }, 1)).catch(() => {});
      });
    }
    const d = o.details?.[0]; if (!d) return; const neu = this.aktive().filter(g => !s.detailGruppen.has(g)); if (!neu.length) return; neu.forEach(g => s.detailGruppen.add(g)); s.detailOffen = (s.detailOffen || 0) + neu.length;
    const wahl = neu.map(g => [g, this.stufeFuer(ort, g, s.detailStufe, `${g}_d_${d.name}`)]).filter(x => x[1]), max = ['s', 'm', 'l'].reduce((a, t) => wahl.some(x => x[1] === t) ? t : a, 's'); s.dMax ||= max;
    const w = this, lauf = Promise.all(wahl.map(([g, st]) => this.lader.hole(`welt/${ort}/${st}/${g}_d_${d.name}.webp`, 'bild', () => gilt() ? 14 : Infinity).then(b => this.reihe(function* () {
      if (!gilt()) { b.close?.(); return; } const nr = w.gruppen.indexOf(g), hoch = st === s.dMax, art = hoch ? 'detailH' : 'detailT', F = w.slotfeld(k, art, b.height, b.width, w.plaetze(k, art, d.name), 3), p = w.schicht(k, s, art, nr); if (!(yield* w.streifen(F, p, b, gilt))) return; return [nr, (hoch ? 100 : 0) + p];
    }, 1)))).then(L => { if (!gilt()) return; L.forEach(x => x && (s.sd[x[0]] = x[1])); if (!s.detailZiel) { s.detailM = bildzeilen(d.quat, d.fovx, d.fovy); s.detailZiel = 1; } }).catch(() => {});
    s.detailLaedt = Promise.all([s.detailLaedt, lauf]);
  }
  detaildichte(k) { const s = this.slots[k], h = s.sd[0], F = h < 0 ? null : this.felder[k][h >= 100 ? 'detailH' : 'detailT'], m = s.detailM; return F ? F.b / 2 * Math.hypot(m[0], m[3], m[6]) : 0; }      // gerechnete Bildpunkte je Einheit Bildebene (Lampenlicht traegt die Zeichnung)
  verfeinere(k) {
    const s = this.slots[k], ort = s.ort, d = ort && this.welt.orte[ort].details?.[0], g = this.gruppen[0], name = d && `${g}_d_${d.name}`; if (!d || s.fein || !s.detailZiel || s.sd[0] < 100 || s.dMax === 'l' || s.belegt?.detailH?.length !== 1 || !this.gibt(ort, 'l', name) || this.welt.stufen.l > this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE)) return; s.fein = true;
    const w = this, gilt = () => w.slots[k] === s; this.lader.hole(`welt/${ort}/l/${name}.webp`, 'bild', () => gilt() ? 3 : Infinity).then(b => this.reihe(function* () { if (!gilt()) { b.close?.(); return; } const F = w.feld(b.height, b.width, 1, 3); if (!(yield* w.streifen(F, 0, b, gilt))) { w.gl.deleteTexture(F.t); return; } const alt = w.felder[k].detailH; w.felder[k].detailH = F; s.sd[0] = 100; if (alt) w.gl.deleteTexture(alt.t); }, 1)).catch(() => { s.fein = false; });
  }
  plaetze(k, art, detail) {                                    // wie viele Lichtgruppen dieser Standpunkt in dieser Aufloesung hat
    const s = this.slots[k], hoch = art === 'hoch' || art === 'detailH', max = detail ? s.dMax : s.stufe; return Math.max(1, this.gruppen.filter(g => { const st = this.stufeFuer(s.ort, g, detail ? s.detailStufe : s.stufe, detail ? `${g}_d_${detail}` : `${g}_n`); return st && (detail || st !== 's') && (st === max) === hoch; }).length);
  }
  schicht(k, s, art, nr) { const L = (s.belegt ||= {})[art] ||= []; let i = L.indexOf(nr); if (i < 0) i = L.push(nr) - 1; return i; }
  slotfeld(k, art, h, b, schichten, stufen) { const f = this.felder[k][art]; if (f && f.h === h && f.b === b && f.schichten >= schichten) return f; if (f) this.gl.deleteTexture(f.t); return this.felder[k][art] = this.feld(h, b, schichten, stufen); }
  reihe(f, last) { return new Promise((ja, nein) => { this.hochladen.push({ f, last, ja, nein }); }); }
  arbeite(budget) {                                            // ein Auftrag darf ein Generator sein: dann zaehlt jeder seiner Schritte, der Rest wartet auf das naechste Bild
    while (this.hochladen.length && budget > 0) {
      const a = this.hochladen[0]; budget -= a.last; let r;
      try { if (!a.lauf) { r = a.f(); if (typeof r?.next === 'function') a.lauf = r; else r = { done: true, value: r }; } if (a.lauf) r = a.lauf.next(); } catch (e) { this.hochladen.shift(); a.nein(e); continue; }
      if (r.done) { this.hochladen.shift(); a.ja(r.value); }
    }
  }
  *streifen(feld, schicht, bild, gilt) {
    const gl = this.gl, A = gl.TEXTURE_2D_ARRAY, zeilen = Math.max(64, Math.floor(1048576 / feld.b));
    if (bild.width !== feld.b || bild.height !== feld.h || feld.h <= zeilen) { this.setze(feld, schicht, bild); return true; }
    for (let y = 0; y < feld.h; y += zeilen) {
      const n = Math.min(zeilen, feld.h - y); gl.activeTexture(gl.TEXTURE0 + 15); gl.bindTexture(A, feld.t); gl.pixelStorei(gl.UNPACK_SKIP_ROWS, y); gl.texSubImage3D(A, 0, 0, y, schicht, feld.b, n, 1, gl.RGBA, gl.UNSIGNED_BYTE, bild); gl.pixelStorei(gl.UNPACK_SKIP_ROWS, 0);
      yield; if (!gilt()) { bild.close?.(); return false; }
    }
    bild.close?.(); this.stufen(feld, schicht); return true;
  }
  waerme() {
    if (!this.warm) { this.holeFuellung(); for (const o of this.gl.programme || []) if (!o.bereit && o.steht()) this.reihe(() => o.pruefe(), 5).catch(e => console.warn(e.message)); }      // die Frage, ob ein Programm fertig ist, wartet auf die Grafikkarte: lieber jetzt als beim ersten Schwenk
    const v = this.slots.findIndex(q => q.erste && q.stufe), k = this.slots.findIndex(q => !q.ort); if (v < 0 || this.warm) return; this.warm = true; if (k < 0 || this.knapp) return; const w = this;
    for (const art of ['hoch', 'mittel', 'detailH', 'detailT']) { const f = this.felder[v][art]; if (!f || this.felder[k][art]) continue; this.reihe(function* () { if (w.slots[k].ort) return; const F = w.slotfeld(k, art, f.h, f.b, f.schichten, f.stufen); for (let i = 0; i < F.schichten; i++) { if (w.felder[k][art] !== F || w.slots[k].ort) return; w.schwaerze(F, i); yield; } }, 5); }
  }
  schwaerze(feld, schicht) { const gl = this.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, this.zielFBO); gl.clearColor(0, 0, 0, 1); for (let m = 0; m < feld.stufen; m++) { gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, feld.t, m, schicht); gl.clear(gl.COLOR_BUFFER_BIT); } gl.bindFramebuffer(gl.FRAMEBUFFER, null); }
  setze(feld, schicht, bild) {
    const gl = this.gl, A = gl.TEXTURE_2D_ARRAY; gl.activeTexture(gl.TEXTURE0 + 15); gl.bindTexture(A, feld.t);
    if (bild.width === feld.b && bild.height === feld.h) gl.texSubImage3D(A, 0, 0, 0, schicht, feld.b, feld.h, 1, gl.RGBA, gl.UNSIGNED_BYTE, bild);
    else {                                                     // andere Groesse: ueber eine Hilfstextur skalieren
      const t = textur(gl, gl.TEXTURE_2D); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, bild);
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.quellFBO); gl.framebufferTexture2D(gl.READ_FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, this.zielFBO); gl.framebufferTextureLayer(gl.DRAW_FRAMEBUFFER, gl.COLOR_ATTACHMENT0, feld.t, 0, schicht);
      gl.blitFramebuffer(0, 0, bild.width, bild.height, 0, 0, feld.b, feld.h, gl.COLOR_BUFFER_BIT, gl.LINEAR); gl.deleteTexture(t);
    }
    bild.close?.(); this.stufen(feld, schicht);
  }
  stufen(feld, schicht) {
    const gl = this.gl; gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.quellFBO); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, this.zielFBO); let b = feld.b, h = feld.h;
    for (let m = 1; m < feld.stufen; m++) {
      gl.framebufferTextureLayer(gl.READ_FRAMEBUFFER, gl.COLOR_ATTACHMENT0, feld.t, m - 1, schicht); gl.framebufferTextureLayer(gl.DRAW_FRAMEBUFFER, gl.COLOR_ATTACHMENT0, feld.t, m, schicht);
      gl.blitFramebuffer(0, 0, b, h, 0, 0, b >> 1, h >> 1, gl.COLOR_BUFFER_BIT, gl.LINEAR); b >>= 1; h >>= 1;
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  setzeTiefe(schicht, bild) {
    const gl = this.gl; this.tiefenFBO ||= gl.createFramebuffer(); gl.activeTexture(gl.TEXTURE0); const t = textur(gl, gl.TEXTURE_2D, { min: gl.NEAREST, mag: gl.NEAREST }); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, bild);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.tiefenFBO); gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, this.nahFeld.t, 0, schicht); gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, this.saumFeld.t, 0, schicht); gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
    gl.viewport(0, 0, TK, TK); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    this.kopie.an().tex('uT', 0, gl.TEXTURE_2D, t); gl.bindVertexArray(null); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteTexture(t); bild.close?.();
  }
  schritt(dt, budget) {
    this.zeit += dt; if (!this.voll) { if (!this.reif) this.vollende(); else if (this.reif.every(p => p.steht())) this.tausche(); } const scharfer = this.voll * (this.verdeckt ? 1e3 : 2.2); this.arbeite(budget); if (!this.warm && this.zeit > 2 && !this.hochladen.length) this.waerme(); const nah = (v, z, r) => v < z ? Math.min(z, v + dt * r) : Math.max(z, v - dt * r);
    this.slots.forEach((s, k) => {
      s.staerke = nah(s.staerke, s.ziel, 5); s.detail = nah(s.detail, s.detailZiel, scharfer);
      if (s.sgNeu) { if (!s.erste) { s.erste = true; s.scharfZiel.fill(1); } for (const [g, L] of s.sgNeu) s.sg[g] = L; s.sgNeu = null; }
      for (let i = 0; i < NS; i++) s.scharf[i] = nah(s.scharf[i], s.scharfZiel[i], scharfer);
      if (s.stufe && this.gruppen.some((g, i) => i > 2 && !s.gruppen.has(g) && (this.licht[g].staerke > .02 || this.licht[g].ziel > 0))) this.ergaenze(k);
    });
    let anders = false; const k = 1 - Math.exp(-dt * 9);
    for (let i = 0; i < TEILE; i++) { const d = this.hellZiel[i] - this.hell[i]; if (d) { this.hell[i] = Math.abs(d) > .002 ? this.hell[i] + d * k : this.hellZiel[i]; anders = true; } }
    if (anders) { const gl = this.gl; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.teileTex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, TEILE, 1, gl.RED, gl.FLOAT, this.hell); }
  }
  gewichte(cam) {                                              // wie viel jeder Platz gerade zum Bild beitraegt (nach Naehe)
    const w = this.slots.map(q => { if (!q.ort) return 0; const d = abstand(cam, this.welt.orte[q.ort].pos); return q.staerke / Math.pow(d * d + 2e-4, 1.35); }), m = Math.max(...w, 1e-9);
    return w.map(x => x / m);
  }
  felderSetzen(p, blick, ohne = null) {
    const gl = this.gl, A = gl.TEXTURE_2D_ARRAY, farben = new Float32Array(NG * 3), orte = new Float32Array((2 + NH) * 4), streng = [0, 0], st = [0, 0], rein = [1.9, 1.9]; let n = 2;
    this.gruppen.forEach((g, i) => { const L = this.licht[g]; if (g !== ohne && L.staerke > .0004) farben.set(L.farbe.map(v => v * L.staerke), i * 3); });
    this.slots.forEach((q, i) => { const e = q.ort && this.klein.get(q.ort); if (!e) return; const o = this.welt.orte[q.ort].pos; orte.set([...o, e.platz], i * 4); streng[i] = weich(.0006, .012, abstand(blick.pos, o)); st[i] = q.staerke; rein[i] = 1.9 + ((q.sg[0] >= 100 ? .75 : 1.15) - 1.9) * Math.min(...q.scharf); });
    for (const [name, e] of this.klein) if (e.bereit && n < 2 + NH && !this.slots.some(s => s.ort === name)) orte.set([...this.welt.orte[name].pos, e.platz], n++ * 4);
    const glas = (this.welt.geometrie.scheiben || []).slice(0, 4); return p.f('uCam', ...blick.pos).i('uScheiben', glas.length).fv('uGlas', 3, this.glas ||= Float32Array.from({ length: 36 }, (_, i) => glas.flat(2)[i] || 0)).fv('uFarbe', 3, farben).fv('uOrt', 4, orte).i('uHelfer', n - 2).f('uStreng', ...streng).f('uStaerke', ...st).f('uRein', ...rein).tex('uKlein', 1, A, this.kleinFeld.t).tex('uNah', 2, A, this.nahFeld.t).tex('uSaum', 3, A, this.saumFeld.t);
  }
  gruppenfarben(m, auge) {
    const P = this.proben, F = P?.farbe; if (!F) return null; const s = Array.from({ length: P.g }, () => [0, 0, 0]), d = v => { const y = Math.pow(v / 255, 2.2); return y / Math.max(1 - y, .004); }; let w = 0;
    for (let i = 0; i < P.ort.length / 3; i++) { const a = P.ort[i * 3] - auge[0], b = P.ort[i * 3 + 1] - auge[1], c = P.ort[i * 3 + 2] - auge[2], z = m[2] * a + m[5] * b + m[8] * c; if (z < .1 || z > 3 || Math.abs(m[0] * a + m[3] * b + m[6] * c) > z * .7 || Math.abs(m[1] * a + m[4] * b + m[7] * c) > z * .7) continue; const q = 1 / (z * z); w += q; for (let g = 0; g < P.g; g++) for (let k = 0; k < 3; k++) s[g][k] += Math.min(d(F[(i * P.g + g) * 3 + k]), 4) * q; }
    return w ? s.map(f => f.map(v => v / w)) : null;
  }
  vorbereiten(p, blick, ohne = null) {
    const gl = this.gl, s = this.slots, A = gl.TEXTURE_2D_ARRAY, sg = new Int32Array(NG * 2).fill(-1), sd = sg.slice(), scharf = new Float32Array(NS * 2);
    this.felderSetzen(p.an(), blick, ohne).m4('uSicht', blick.m).f('uMin', ...this.min).f('uSpanne', ...this.spanne).tex('uTeile', 0, gl.TEXTURE_2D, this.teileTex);
    s.forEach((q, i) => {
      const F = this.felder[i]; scharf.set(q.scharf, i * NS); sg.set(q.sg, i * NG); sd.set(q.sd, i * NG); p.m3('uDetailM_' + i, q.detailM);
      p.tex('uHoch_' + i, 4 + i * 4, A, F.hoch?.t || this.leer).tex('uMittel_' + i, 5 + i * 4, A, F.mittel?.t || this.leer).tex('uDetailH_' + i, 6 + i * 4, A, F.detailH?.t || this.leer).tex('uDetailT_' + i, 7 + i * 4, A, F.detailT?.t || this.leer);
    });
    this.leben?.werte(p); this.schirm?.bild?.umgebung?.(p, 14, this.schirm, gl); p.f('uSonnig', ...(this.sonnig || [.07, .42]));
    gl.uniform1iv(p.u('uSchichtG'), sg); gl.uniform1iv(p.u('uSchichtD'), sd);
    return p.f('uDetail', s[0].detail, s[1].detail).fv('uScharf', 1, scharf).f('uFuell', this.fuellDa ? 1 : 0).f('uPruef', this.pruef ? 1 : 0).f('uFein', this.sparsam || this.grob ? 0 : 1);
  }
  zeichne(blick) {                                             // erst nur die Tiefe: danach wird jeder Bildpunkt genau einmal gerechnet
    const gl = this.gl; gl.colorMask(false, false, false, false); this.karg(blick); gl.colorMask(true, true, true, true); gl.depthMask(false);
    this.vorbereiten(this.pz, blick); gl.bindVertexArray(this.vao); gl.drawElements(gl.TRIANGLES, this.anzahl, gl.UNSIGNED_INT, 0); gl.bindVertexArray(null); gl.depthMask(true);
  }
  zeichneGlas(garten, blick) { const gl = this.gl, p = this.vorbereiten(this.pg, blick, 'aussen'); garten.strahlen(p, blick); const R = this.kasten ||= this.raumkasten(), L = garten.lampenort || this.lampenort; p.f('uRaumA', ...R[0]).f('uRaumB', ...R[1]).f('uLeuchte', ...(L || [0, 0, 0]), L ? 1 : 0).f('uFlaechen', this.glasflaechen); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.bindVertexArray(null); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disable(gl.BLEND); }
  karg(blick) { this.netz(this.pk.an().f('uCam', ...blick.pos), blick); }
  raumkasten() { const r = this.welt.masse?.raum; return r ? [[r.x0, r.y0, r.z0], [r.x1, r.y1, r.z1]] : [this.min.slice(), this.min.map((v, i) => i === 1 ? Math.min(v + this.spanne[1], 1.9) : v + this.spanne[i])]; }
  netz(p, blick) { const gl = this.gl; this.leben?.tuchwerte(p); p.m4('uSicht', blick.m).f('uMin', ...this.min).f('uSpanne', ...this.spanne); gl.bindVertexArray(this.kargVao); gl.drawElements(gl.TRIANGLES, this.anzahl, gl.UNSIGNED_INT, 0); gl.bindVertexArray(null); }
  zeichneFlaechen(blick) {
    const gl = this.gl, L = [...this.flaechen.values()], male = f => { gl.bindVertexArray(f.vao); gl.drawElements(gl.TRIANGLES, f.anzahl, gl.UNSIGNED_INT, 0); }; if (!L.length) return;
    const z = this.vorbereiten(this.pz, blick, 'monitor').f('uSchirm', 1); L.forEach(male); z.f('uSchirm', 0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); const an = new Set();
    for (const f of L) { const B = f.bild || DUNKEL, p = (this.ps[B.artnr] || this.ps[1]).an(); if (!an.has(p)) { an.add(p); this.leben?.tuchwerte(p); p.m4('uSicht', blick.m).f('uMin', ...this.min).f('uSpanne', ...this.spanne).f('uCam', ...blick.pos).tex('uTeile', 0, gl.TEXTURE_2D, this.teileTex); } B.werte(p, 12, f, gl); male(f); }
    gl.disable(gl.BLEND); gl.bindVertexArray(null);
  }
  zeichneKennung(blick) {
    const gl = this.gl; this.karg(blick); for (const f of this.flaechen.values()) { gl.bindVertexArray(f.vao); gl.drawElements(gl.TRIANGLES, f.anzahl, gl.UNSIGNED_INT, 0); }
    gl.bindVertexArray(null);
  }
  treffer(f, o, r) {
    const n = f?.netz; if (!n) return null; let best = null, tm = 1e9; const minus = (a, b) => a.map((v, k) => v - b[k]), kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], mal = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    n.punkte ||= Array.from({ length: n.pos.length / 4 }, (_, i) => this.punkt(n.pos, i));
    for (let i = 0; i < n.idx.length; i += 3) {
      const [a, b, c] = [n.punkte[n.idx[i]], n.punkte[n.idx[i + 1]], n.punkte[n.idx[i + 2]]], e1 = minus(b, a), e2 = minus(c, a), h = kreuz(r, e2), det = mal(e1, h); if (Math.abs(det) < 1e-12) continue;
      const s = minus(o, a), u = mal(s, h) / det; if (u < -1e-6 || u > 1 + 1e-6) continue; const q = kreuz(s, e1), v = mal(r, q) / det; if (v < -1e-6 || u + v > 1 + 1e-6) continue;
      const t = mal(e2, q) / det; if (t > 0 && t < tm) { tm = t; best = [0, 1].map(k => n.uv[n.idx[i] * 2 + k] * (1 - u - v) + n.uv[n.idx[i + 1] * 2 + k] * u + n.uv[n.idx[i + 2] * 2 + k] * v); }
    }
    return best;
  }
}
return {SEITEN, VS_KARG, FELDER, Welt};
})();
const M14 = (() => {
const {programm, textur, VOLL_VS} = M3;
const {KODIERUNG} = M7;
const {VS_KARG} = M8;
const {STREU} = M10;
const {bildzeilen, klemme, abstand, Feder} = M6;
const AUS = { projektor: 0, regal: 0 }, EINS = [1, 1, 1];
const LICHT = { platte_margin: AUS, platte_leer: AUS, spieler: AUS,
  schatten: { regal: 0, lampe: [[0, 1], [.07, 1], [.17, .86], [.27, .62], [.37, .74], [.47, .5], [.67, .28]], aussen: [[0, 1], [.1667, 1], [.6667, .25]], projektor: [[0, 0], [.4, 0], [.43, .22], [.47, .05], [.5, 0], [.57, 0], [.6, .55], [.63, .2], [.67, .12], [.7, .62], [.73, .5], [.8, .78], [1, .92], [1.33, .985], [1.73, 1]] },
  regal: { projektor: 0, lampe: [[0, 1], [.07, 1], [.17, .86], [.23, .52], [.3, .74], [.4, .4], [.47, .47], [.6, .22], [.7, .15], [.8, .12]], aussen: [[0, 1], [.8, .08]], regal: [[0, 0], [.9, 0], [4, 1.25]] } };
const FARBE = `uniform sampler2D uAlt; uniform float uUeber; vec4 teil(sampler2D T, vec2 u){ if (uFrei < .5) return vec4(dekodiere(texture(T, u).rgb) * uKraft, 1.); float r = .75 / float(textureSize(T, 0).x), x = clamp(u.x * .5, r, .5 - r); float m = texture(T, vec2(x + .5, u.y)).g; return vec4(dekodiere(texture(T, vec2(x, u.y)).rgb) * uKraft, smoothstep(.02, .98, m)); }
      vec4 bild(vec2 u){ return uUeber < 1. ? mix(teil(uAlt, u), teil(uT, u), uUeber) : teil(uT, u); }`;
function filmBereit(v, name) {
  return new Promise((ja, nein) => {
    let fertig = false, probt = false, uhr; const ende = ok => { if (fertig) return; fertig = true; clearTimeout(uhr); if (probt) v.pause(); if (ok) ja(v); else { nein(new Error('Video ' + name)); entlade(v); } }, frist = ms => { clearTimeout(uhr); uhr = setTimeout(() => ende(v.readyState >= 2), ms); };
    const probe = () => { if (fertig || probt) return; probt = true; frist(6000); v.play().then(() => { if (fertig) return; v.pause(); v.currentTime = 0; const f = () => { if (v.readyState >= 2) ende(true); else { probt = false; frist(1500); } }; if (v.seeking) v.addEventListener('seeked', f, { once: true }); else f(); }, () => { if (fertig) return; probt = false; if (v.readyState >= 2) ende(true); else frist(1200); }); };
    v.addEventListener('loadeddata', () => { if (!probt) ende(true); }); v.addEventListener('loadedmetadata', () => { clearTimeout(uhr); uhr = setTimeout(probe, 250); }, { once: true }); v.addEventListener('error', () => ende(false), { once: true }); uhr = setTimeout(probe, 1500);
  });
}
function entlade(v) { v.pause(); const u = v.src; v.removeAttribute('src'); v.load(); if (u.startsWith('blob:')) URL.revokeObjectURL(u); }      // erst load() ohne Quelle gibt den Decoder und den Speicher her
class Filme {
  constructor(gl, welt, lader, stufe, raum) {
    Object.assign(this, { gl, raum, orte: welt.orte, nahorte: welt.nahorte || {}, liste: welt.filme || {}, lader, stufe }); for (const n in LICHT) if (this.liste[n] && !this.liste[n].licht) this.liste[n].licht = LICHT[n]; for (const f of Object.values(this.liste)) if (!f.plan && !f.tageslicht && Array.isArray(f.licht?.aussen)) f.tageslicht = f.licht.aussen; this.lager = new Map(); this.jetzt = null; this.da = 0; this.ziel = 0; this.misch = 0; this.mischZiel = 0; this.glatt = {}; this.kraft = this.gartenton = EINS; this.tag = this.schirm = 1; this.t = [textur(gl, gl.TEXTURE_2D), null]; this.ueber = 1; this.still = -1; this.rollladen = new Rollladen(gl, welt);
    this.p = programm(gl, VOLL_VS, `precision highp float; uniform sampler2D uT; uniform mat3 uM; uniform vec3 uR, uU, uF; uniform vec2 uTan, uVer; uniform float uDa, uFrei; uniform vec3 uKraft; in vec2 vUV; out vec4 aus; ${KODIERUNG} ${FARBE}
      void main(){ vec2 s = (vUV*2.-1. - uVer) * uTan; vec3 e = uM * (uR*s.x + uU*s.y + uF); if (e.z <= 0.) discard; vec2 q = e.xy / e.z, r = smoothstep(vec2(1.), vec2(.96), abs(q)); float a = r.x * r.y * uDa; if (a <= .001) discard;
        aus = bild(.5 + vec2(.5,-.5)*q); aus.a *= a; }`, 'film');
    const RAUM_FS = `precision highp float; uniform sampler2D uT; uniform mat3 uM; uniform vec3 uOrt, uKraft; uniform float uDa, uFrei; in vec3 vP; out vec4 aus; ${KODIERUNG} ${FARBE}
      void main(){ vec3 e = uM * (vP - uOrt); if (e.z <= 0.) discard; vec2 q = e.xy / e.z, r = smoothstep(vec2(1.), vec2(.9), abs(q)); float a = r.x * r.y * uDa; if (a <= .001) discard; aus = bild(.5 + vec2(.5,-.5)*q); aus.a *= a; }`;
    this.pr = programm(gl, VS_KARG, RAUM_FS, 'film_raum'); this.tief = 0; const M = welt.masse?.gartentuer; this.tor = M && { x0: M.x0, x1: M.x1, z0: M.z0, z1: M.z1, y: M.y0, blatt: M.y0 + (M.y1 - M.y0) * .46 };      // blatt: Ebene der geschlossenen Tuer
    if (Object.values(this.liste).some(f => f.durchgang)) { this.pt = programm(gl, `precision highp float; uniform mat4 uSicht; uniform vec4 uFeld; uniform float uY; out vec3 vP; void main(){ vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1); vP = vec3(mix(uFeld.x, uFeld.z, q.x), uY, mix(uFeld.y, uFeld.w, q.y)); gl_Position = uSicht * vec4(vP, 1.); }`, RAUM_FS, 'film_tor'); this.vaoTor = gl.createVertexArray(); }
  }
  hinaus(blick, G, B, H) {
    const gl = this.gl, T = this.tor, m = blick.m; if (!G || !T || this.tief <= 0) return; let z = 1; for (const x of [T.x0, T.x1]) for (const h of [T.z0, T.z1]) { const y = T.y + .05, w = m[3] * x + m[7] * y + m[11] * h + m[15]; z = w < .03 ? 0 : Math.min(z, .5 + .5 * (m[2] * x + m[6] * y + m[10] * h + m[14]) / w); }
    const a = this.tief * this.tief * (3 - 2 * this.tief); gl.enable(gl.BLEND); gl.blendColor(0, 0, 0, a); gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA); gl.depthRange(Math.max(0, z), Math.max(0, z)); G.zeichne(blick, B, H, null); gl.depthRange(0, 1); gl.disable(gl.BLEND);
  }
  ortVon(f) { return f?.ort?.startsWith('nah:') ? this.nahorte[f.ort.slice(4)] : this.orte[f?.ort]; }      // Aufnahmen gibt es auch an Nahorten: ort 'nah:schublade'
  gibt(name) { return !!this.liste[name]; }
  pfad(d) { return 'welt/' + d.replace('{stufe}', this.stufe); }
  video(datei) {
    if (!datei) return Promise.resolve(null); let v = this.lager.get(datei); if (v) return v;
    v = this.lader.hole(this.pfad(datei), 'blob', () => 4).then(b => new Promise((ja, nein) => { const e = document.createElement('video'); e.muted = e.defaultMuted = e.playsInline = true; e.preload = 'auto'; filmBereit(e, datei).then(ja, nein); e.src = URL.createObjectURL(b); e.load(); }));
    v.catch(() => this.lager.delete(datei)); this.lager.set(datei, v); return v;
  }
  async plan(f) {
    if (!f?.plan) return f; const pf = typeof f.plan === 'string' ? f.plan.replace(/[^/]*$/, '') : 'filme/', j = typeof f.plan === 'object' ? f.plan : await (f.holt ||= this.lader.hole(this.pfad(f.plan), 'json', () => 4).catch(e => { f.holt = null; throw e; })); if (!f.plan) return f;
    const d = n => n && pf + n + '_{stufe}.mp4'; return Object.assign(f, j, { plan: null, eigen: true, datei: d(j.datei), zurueck: d(j.zurueck?.datei), rueck: null, rueckbilder: j.zurueck?.bilder, rueckwahl: j.zurueck?.lagen });
  }
  get bildnr() { const v = this.jetzt, f = this.f; if (!v || !f?.fps) return 0; const n = Math.floor(v.currentTime * f.fps + .01), r = this.rueckwaerts && f.rueckbilder; return r ? r[Math.min(n, r.length - 1)] : Math.min(n, (f.bilder || 1) - 1); }
  get wochentag() { return this.jetzt && this.f?.tag ? this.f.tag[this.bildnr] : -1; }      // 0 Montag bis 4 Freitag, -1: es laeuft keine Woche
  async vorladen(name, nurNetz) { const f = await this.plan(this.liste[name]).catch(() => null); if (f && nurNetz) return Promise.all([f.datei, f.schleife, f.zurueck || f.rueck].filter(d => d && !this.lager.has(d)).map(d => this.lader.hole(this.pfad(d), 'blob', () => 400).catch(() => null))); if (f) return Promise.all([this.video(f.datei), this.video(f.schleife)]).then(v => { this.video(f.zurueck || f.rueck).catch(() => null); return v; }).catch(() => null); }
  async spiele(name, { sofortEnde = false, tempo = 1, beginnt } = {}) {
    const f = this.liste[name]; if (!f) return false; if (f.plan) { const warte = this.lauf; try { await this.plan(f); } catch { return false; } if (this.lauf !== warte) return false; } let ab = this.jetzt && this.rueckwaerts && this.name === name ? klemme(1 - this.jetzt.currentTime / (this.jetzt.duration || 1), 0, .98) : 0; this.lauf?.abbruch?.(); const lauf = this.lauf = {}; let v, s;   // mitten im Rueckweg umgedreht: dort weiter, wo er gerade ist
    const spaeter = this.video(f.schleife).catch(() => null); try { v = await this.video(f.datei); } catch { v = null; } s = sofortEnde || !v ? await spaeter : null; if (!v && !s) return false;      // der Anlauf wartet nicht auf die Schleife. Fehlt eine der beiden Dateien, traegt die andere allein
    if (this.lauf !== lauf) return false; lauf.vor = true; this.fertigHell = sofortEnde;
    if (this.jetzt && !ab && this.da > 0) { this.ziel = 0; for (let i = 0; i < 40 && this.da > 0; i++) await new Promise(r => setTimeout(r, 30)); if (this.lauf !== lauf) return false; }      // noch einmal von vorn: das alte Bild blendet erst aus, sonst springt die Helligkeit vom Ende der Aufnahme auf ihren Anfang
    this.haltAlle(v || s); this.still = -1; this.ueber = 1; this.name = name; this.f = f; this.m = bildzeilen(f.quat, f.fovx, f.fovy);
    this.kurveHolen(f); const loses = f.frei && !f.eigen; this.mischZiel = loses ? 0 : 1; if (!loses && !sofortEnde && this.misch < .98) { await new Promise(r => setTimeout(r, 320)); if (this.lauf !== lauf) return false; }      // erst das Zimmerlicht auf das Licht der Aufnahme bringen
    const el = (sofortEnde || !v) && s ? s : v; if (sofortEnde && !s) v.currentTime = Math.max(0, v.duration - .04); else el.currentTime = el === v ? ab * v.duration : 0;
    if (s) s.loop = true; if (v) v.playbackRate = klemme(tempo, .25, 4); if (!sofortEnde || s) await el.play().catch(() => {}); await bildDa(el); if (this.lauf !== lauf) return false; this.jetzt?.pause(); this.jetzt = el; this.rueckwaerts = false; this.vZeit = -1; this.ziel = 1; lauf.vor = false; beginnt?.(ab * (v?.duration || 0));
    if (el === s || sofortEnde) return true;
    return new Promise(ja => { const ende = () => { spaeter.then(q => { if (!q || this.lauf !== lauf) return; q.loop = true; q.currentTime = 0; return q.play().then(() => bildDa(q)).then(() => { if (this.lauf === lauf) this.jetzt = q; }); }).catch(() => {}); ja(this.lauf === lauf); }; v.addEventListener('ended', ende, { once: true }); lauf.abbruch = () => { v.removeEventListener('ended', ende); ja(false); }; });
  }
  async standbilder(name, nr, { dauer = 3, bei } = {}) {
    const f = this.liste[name], vorher = this.lauf; if (!f) return false; let v; try { await this.plan(f); v = await this.video(f.datei); } catch { return false; } if (this.lauf !== vorher || !v) return false; this.lauf?.abbruch?.(); const lauf = this.lauf = { vor: true }, gl = this.gl; this.haltAlle(); Object.assign(this, { name, f, m: bildzeilen(f.quat, f.fovx, f.fovy), rueckwaerts: false, fertigHell: false, mischZiel: 1 });
    for (const [i, n] of nr.entries()) {
      if (i) { this.t = [this.t[1] || textur(gl, gl.TEXTURE_2D), this.t[0]]; this.ueber = 0; this.tonAlt = this.gartenton; this.schirmAlt = this.schirm; } this.hatNeu = false; v.currentTime = (n + .5) / f.fps; await new Promise(ja => { v.addEventListener('seeked', ja, { once: true }); setTimeout(ja, 1500); }); if (this.lauf !== lauf) return false;
      this.still = i; this.jetzt = v; this.vZeit = -1; this.ziel = 1; lauf.vor = false; bei?.(i); await new Promise(ja => { const u = setTimeout(ja, dauer * 1000); lauf.abbruch = () => { clearTimeout(u); ja(); }; }); if (this.lauf !== lauf) return false;
    } return true;
  }
  beende(o = {}) { if (this.endet && this.endet.lauf === this.lauf && !o.sofort) return this.endet.p; const e = this.endet = {}; e.p = this.spieleZurueck(o, e).finally(() => { if (this.endet === e) this.endet = null; }); return e.p; }
  async spieleZurueck({ sofort = false, tempo = 1, dauer = 0 }, e) {      // dauer: der Rueckweg soll in so vielen Sekunden durch sein
    const f = this.f; this.lauf?.abbruch?.(); const lauf = this.lauf = e.lauf = {}; if (!this.jetzt) { this.mischZiel = 0; this.haltAlle(); return; } const r = sofort || this.rueckwaerts || this.still >= 0 ? null : f.zurueck || f.rueck;
    if (r) { try { const alt = this.jetzt, voll = alt.duration ? (alt.loop ? 1 : alt.currentTime / alt.duration) : 1, v = await this.video(r); if (this.lauf !== lauf) return; v.currentTime = Math.max(0, v.duration * (1 - voll)); v.playbackRate = dauer ? klemme((v.duration - v.currentTime) / dauer, 1, 12) : klemme(tempo, .25, 4); await v.play().catch(() => {}); await bildDa(v); if (this.lauf !== lauf) return; this.jetzt = v; this.rueckwaerts = true; alt.pause(); await new Promise(ja => { v.addEventListener('ended', ja, { once: true }); setTimeout(ja, (v.duration / v.playbackRate + (dauer ? .25 : 1)) * 1000); lauf.abbruch = ja; }); if (this.lauf !== lauf) return; } catch { /* dann eben blenden */ } }
    this.ziel = 0;
  }
  weichUeber() { return this.ueber * this.ueber * (3 - 2 * this.ueber); }
  haltAlle(ausser) { for (const p of this.lager.values()) p.then(v => { if (v && v !== ausser) v.pause(); }).catch(() => {}); }
  ruhig() { return this.da === 0 && this.ziel === 0; }
  get frei() { return !!this.f?.frei && !this.f.eigen && !!this.jetzt; }
  kurveHolen(f) { if (typeof f.tageslicht !== 'string') return; const d = f.tageslicht; f.tageslicht = null; this.lader.hole(this.pfad(d), 'json', () => 4).then(j => { const t = j?.tageslicht || j; if (Array.isArray(t) && t.length) f.tageslicht = Array.isArray(t[0]) ? t : t.map((v, i) => [i / (j.fps || 24), v]); }).catch(() => {}); }
  schritt(dt) {
    this.rollladen.schritt(dt); if (this.ziel === 0 && this.da === 0 && !this.jetzt && !this.lauf?.vor) this.mischZiel = 0; this.misch = this.mischZiel > this.misch ? Math.min(1, this.misch + dt / .32) : Math.max(this.mischZiel, this.misch - dt / .9);
    this.tiefe(dt); this.da = this.ziel > this.da ? Math.min(1, this.da + dt / .22) : Math.max(this.ziel, this.da - dt / .5); if (this.da === 0 && this.ziel === 0 && this.jetzt) { this.jetzt.pause(); this.jetzt = null; this.aus = 0; } if (this.stufe === 's' && this.aus >= 0 && !this.jetzt && !this.lauf?.vor && (this.aus += dt) > 4) { this.aus = -1; for (const p of this.lager.values()) p.then(v => v && entlade(v)).catch(() => {}); this.lager.clear(); }
    const tag = this.jetzt && this.da > 0 && Array.isArray(this.f?.tageslicht) ? 1 + (this.lichtwert(this.f.tageslicht) - 1) * this.da : 1; this.tag += (tag - this.tag) * (1 - Math.exp(-dt * 14));
    const v = this.jetzt, gl = this.gl, G = v && this.f?.eigen && this.f.garten?.[this.bildnr], e = G ? this.da : 0; this.gartenton = G ? G.map(q => 1 + (q - 1) * e) : EINS; this.schirm = G ? 1 + ((this.f.monitor?.[this.bildnr] ?? 1) - 1) * e : 1; if (this.ueber < 1) { if (this.hatNeu) this.ueber = Math.min(1, this.ueber + dt / 1.1); const u = this.ueber * this.ueber * (3 - 2 * this.ueber); this.gartenton = this.gartenton.map((w, i) => this.tonAlt[i] + (w - this.tonAlt[i]) * u); this.schirm = this.schirmAlt + (this.schirm - this.schirmAlt) * u; } if (v && v.readyState >= 2 && !v.seeking && v.currentTime !== this.vZeit) { this.vZeit = v.currentTime; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.t[0]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, v); this.hat = this.hatNeu = true; }
  }
  tiefe(dt) {
    const v = this.jetzt; if (!this.f?.durchgang || !v) { this.tief = 0; return; } if (this.ziel === 0) { this.tief = Math.min(this.tief, this.da); return; } const zu = this.rueckwaerts && v.duration - v.currentTime < .32; this.tief = this.da > .999 && !zu ? Math.min(1, this.tief + dt / .1) : Math.max(0, this.tief - dt / .07);
  }
  lichtwert(z) {
    if (!Array.isArray(z)) return z ?? 1; const v = this.jetzt, l = z.length - 1; if (!v) return z[this.fertigHell ? l : 0][1]; if (v.loop) return z[l][1]; const t = !this.rueckwaerts ? this.f?.eigen && this.f.bilder ? Math.min(v.currentTime, (this.f.bilder - 1) / this.f.fps) : v.currentTime : this.f?.rueckbilder ? this.bildnr / this.f.fps : v.duration - v.currentTime;
    if (t <= z[0][0]) return z[0][1]; for (let i = 1; i <= l; i++) if (t < z[i][0]) { const [a, p] = z[i - 1], [b, q] = z[i]; return p + (q - p) * (t - a) / (b - a); } return z[l][1];
  }
  mische(licht, dt = 1 / 60) {
    const k = this.misch * this.misch * (3 - 2 * this.misch); if (k <= 0) { this.quelle = undefined; return 0; } const v = this.jetzt, q = this.name + (v ? v.loop ? ' Schleife' : this.still >= 0 ? ' Bild ' + this.still : this.rueckwaerts ? ' zurueck' : ' Anlauf' : ' steht'), neu = this.quelle !== undefined && q !== this.quelle, erst = this.quelle === undefined; this.quelle = q;
    for (const [g, L] of Object.entries(licht)) {
      const z = this.lichtwert(this.f?.licht?.[g]), s = this.glatt[g] ||= { w: z, rest: 0 }; if (erst) s.rest = 0; else if (neu) s.rest = s.w - z; else s.rest *= Math.exp(-dt * (this.still >= 0 ? 3 : 11)); s.w = z + s.rest;
      if (g !== 'monitor' || !this.f?.schirmfarben) L.farbe = L.farbe.map(f => f + (1 - f) * k); L.staerke += (s.w * (g === 'aussen' ? 1 - .92 * this.rollladen.zu.x : 1) - L.staerke) * k;
    } return k;
  }
  umrechnen(ort, licht) {
    const f = this.f; if (!f?.frei || f.eigen || !ort || !licht || !this.raum) return EINS; const G = f.farben ||= this.raum.gruppenfarben(this.m, ort); if (!G) return this.kraft; const namen = this.raum.gruppen, grund = [0, 0, 0], jetzt = [0, 0, 0];
    G.forEach((c, i) => { const L = licht[namen[i]], z = f.licht?.[namen[i]] ?? AUS[namen[i]] ?? 1, k = this.lichtwert(z); if (L) for (let j = 0; j < 3; j++) { grund[j] += c[j] * k; jetzt[j] += c[j] * L.staerke * L.farbe[j]; } }); return grund.map((g, j) => klemme((jetzt[j] + .002) / (g + .002), .06, 4));
  }
  zeichne(blick, G, B, H) {
    this.rollladen.zeichne(blick); if (!this.jetzt || !this.hat || this.da <= 0) return; if (this.f?.durchgang) this.hinaus(blick, G, B, H); const gl = this.gl, a = blick.achsen, t = Math.tan(blick.fov / 2);
    gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.colorMask(true, true, true, true); /* Deckung mitschreiben: Wo das Netz darunter eine Fuge hat, teilte bild.js die volle Farbe des Films sonst durch die halbe Deckung des Zimmers, und es blieb ein heller Strich */ const o = this.ortVon(this.f)?.pos, da = this.da * this.da * (3 - 2 * this.da), frei = this.f?.frei || this.f?.durch ? 1 : 0; this.kraft = this.umrechnen(o, this.raum?.licht);
    if (o && this.raum && abstand(o, blick.pos) > .004) {
      const werte = p => p.an().tex('uT', 0, gl.TEXTURE_2D, this.t[0]).tex('uAlt', 1, gl.TEXTURE_2D, this.t[1] || this.t[0]).f('uUeber', this.weichUeber()).m3('uM', this.m).f('uOrt', ...o).f('uDa', da).f('uFrei', frei).f('uKraft', ...this.kraft); gl.depthMask(false); this.raum.netz(werte(this.pr), blick); const T = this.f?.durchgang && this.pt && this.tor;
      if (T) { werte(this.pt).m4('uSicht', blick.m).f('uFeld', T.x0, T.z0, T.x1, T.z1).f('uY', T.blatt); gl.bindVertexArray(this.vaoTor); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.bindVertexArray(null); }      // die Scheiben sind Loecher in der Geometrie: dort haelt diese Flaeche das Blatt fest, sobald es sich bewegt
      gl.colorMask(true, true, true, false); gl.depthMask(true); gl.disable(gl.BLEND); return; }
    gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(null);
    this.p.an().tex('uT', 0, gl.TEXTURE_2D, this.t[0]).tex('uAlt', 1, gl.TEXTURE_2D, this.t[1] || this.t[0]).f('uUeber', this.weichUeber()).m3('uM', this.m).f('uR', ...a.r).f('uU', ...a.u).f('uF', ...a.f).f('uTan', t * blick.seiten, t).f('uVer', ...blick.versatz).f('uDa', da).f('uFrei', frei).f('uKraft', ...this.kraft);
    gl.drawArrays(gl.TRIANGLES, 0, 3); gl.colorMask(true, true, true, false); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST);
  }
  deckt(punkt, auge) { if (!this.jetzt || !this.m || this.da < .5 || this.f?.frei && !this.f.eigen) return false; const m = this.m, d = [0, 1, 2].map(i => punkt[i] - auge[i]), e = [0, 1, 2].map(z => m[z] * d[0] + m[z + 3] * d[1] + m[z + 6] * d[2]); return e[2] > 0 && Math.abs(e[0] / e[2]) < .97 && Math.abs(e[1] / e[2]) < .97; }
  richtung(u, v) { const f = this.f, [x, y, z, w] = f.quat, tx = Math.tan(f.fovx * Math.PI / 360), ty = Math.tan(f.fovy * Math.PI / 360), a = (u * 2 - 1) * tx, b = (1 - v * 2) * ty;
    const R = [1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w)], U = [2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w)], B = [2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y)]; return R.map((q, i) => q * a + U[i] * b - B[i]); }
}
function bildDa(v) { return new Promise(ja => { if (v.requestVideoFrameCallback) { v.requestVideoFrameCallback(() => ja()); setTimeout(ja, 250); } else if (v.readyState >= 2) ja(); else v.addEventListener('canplay', ja, { once: true }); }); }
class Rollladen {
  constructor(gl, welt) {
    const F = welt.masse?.fenster, L = welt.lampe || welt.geometrie.teile.find(t => t.name === 'lampe')?.anker; this.licht = L && (L[0] || L[1]) ? L : [-.35, 1.30, 1.25];
    this.gl = gl; this.m = { x0: .785, x1: 1.735, oben: 2.14, unten: .985, y: 2.075, lamelle: .052, ruhe: 1.93, ...(F ? { x0: F.x0, x1: F.x1, oben: F.z1, unten: F.z0, y: F.y0 + (F.y1 - F.y0) * .4, ruhe: F.z1 - .02 } : {}), ...(welt.rollladen || {}) }; this.zu = new Feder(0, 3.2); this.aussen = 1; this.lampe = 1; this.vao = gl.createVertexArray();
    this.p = programm(gl, `precision highp float; uniform mat4 uSicht; uniform vec4 uFeld; uniform float uY; out vec2 vP;
      void main(){ vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1); vP = mix(uFeld.xy, uFeld.zw, q); gl_Position = uSicht * vec4(vP.x, uY, vP.y, 1.); }`, `
      precision highp float; precision highp int; uniform vec4 uFeld; uniform vec3 uAussen, uLampe, uLicht; uniform float uLamelle, uDicht, uTiefe; in vec2 vP; out vec4 aus;
      ${STREU}
      void main(){
        float z = (vP.y - uFeld.y) / uLamelle, k = fract(z), n = floor(z), w = fwidth(z); float leiste = 1. - smoothstep(.7, .7 + w, z);        // unterste Lamelle ist die Endleiste
        float woelb = sin(3.14159 * k), fuge = smoothstep(.0, .06 + w, k) * smoothstep(.0, .05 + w, 1. - k); vec3 nrm = normalize(vec3(0., -1., (k - .5) * .85));
        float korn = .94 + .12 * zufall(vP * 900., 1.) * step(w, .3), rand = smoothstep(0., .05, vP.x - uFeld.x) * smoothstep(0., .05, uFeld.z - vP.x);
        vec3 l = uLicht - vec3(vP.x, uTiefe, vP.y); float d = length(l); l /= d;
        vec3 grund = mix(vec3(.48, .45, .38), vec3(.42, .41, .39), leiste) * korn * (.94 + .06 * zufall(vec2(n, 0.), 2.));
        vec3 c = grund * uLampe * (max(dot(nrm, l), 0.) * .9 + .06) / max(d * d, .2) * mix(.35, 1., fuge) * mix(.6, 1., rand);
        c += grund * uAussen * .010 * (.6 + .4 * woelb); float schlitz = (1. - fuge) * step(.75, z) * (1. - uDicht) * step(.35, zufall(vec2(vP.x * 22., n), 3.)); c += uAussen * schlitz * .22;                             // durch die Lichtschlitze faellt noch Morgen
        aus = vec4(c, 1.); }`, 'rollladen');
  }
  schritt(dt) { this.zu.schritt(dt); }
  zeichne(blick) {
    const gl = this.gl, m = this.m, z = this.zu.x; if (z < .004) return; const u = m.ruhe + (m.unten - m.ruhe) * Math.min(1, z), a = this.aussen, l = this.lampe * .30;
    gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.bindVertexArray(this.vao);
    this.p.an().m4('uSicht', blick.m).f('uFeld', m.x0, u, m.x1, m.oben).f('uY', m.y).f('uAussen', a * .5, a * .66, a).f('uLampe', l, l * .62, l * .32).f('uLamelle', m.lamelle).f('uLicht', ...this.licht).f('uTiefe', m.y).f('uDicht', klemme((z - .93) / .07, 0, 1)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.bindVertexArray(null);
  }
}
return {filmBereit, entlade, Filme, Rollladen};
})();
const M5 = (() => {
const {RAD, klemme, misch, weich, achsen, sichtmatrix, projiziere, abstand, Feder} = M6;
const {programm, textur} = M3;
const {KODIERUNG} = M7;
const {VS_KARG} = M8;
const {filmBereit, entlade} = M14;
async function kleiner(b, m) { try { const k = await createImageBitmap(b, { resizeWidth: Math.round(b.width * m), resizeHeight: Math.round(b.height * m), resizeQuality: 'high', colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); b.close?.(); return k; } catch { return b; } }
const NAH = 'nah:'; const RUECK = .72;                // so lange braucht ein Gegenstand zurueck an seinen Platz
const winkel = d => [d.fovx, d.fovy].map(v => Math.tan(v * RAD / 2)); const plus = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), punkt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], eins = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
function eckmatrix(b, h, [p, c, d, e], x = 0, y = 0) {
  const s = [p[0] - c[0] + d[0] - e[0], p[1] - c[1] + d[1] - e[1]], u = [c[0] - d[0], c[1] - d[1]], v = [e[0] - d[0], e[1] - d[1]], n = u[0] * v[1] - v[0] * u[1] || 1e-9, g = (s[0] * v[1] - v[0] * s[1]) / n, k = (u[0] * s[1] - s[0] * u[1]) / n;
  const a = [(c[0] - p[0] + g * c[0]) / b, (c[1] - p[1] + g * c[1]) / b, g / b], q = [(e[0] - p[0] + k * e[0]) / h, (e[1] - p[1] + k * e[1]) / h, k / h], w = 1 - a[2] * x - q[2] * y;      // verschoben: M * (X - x, Y - y)
  return 'matrix3d(' + [a[0], a[1], 0, a[2], q[0], q[1], 0, q[2], 0, 0, 1, 0, p[0] - a[0] * x - q[0] * y, p[1] - a[1] * x - q[1] * y, 0, w].map(t => +t.toPrecision(8)).join(',') + ')';
}
function ebenenecken({ mitte: m, rechts: r, oben: o, breite: b, hoehe: h }) { return [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([x, y]) => plus(plus(m, r, x * b / 2), o, y * h / 2)); }
class Nahorte {
  zaehler = 0; blind = new Set();                             // blind: von keinem gebackenen Standpunkt aus zu sehen
  constructor(zimmer) { this.r = zimmer; this.beste = new Map(); this.bilder = new Map(); }
  gibt(id) { return !!this.r.daten.nahorte?.[id] || !!this.r.welt.ausmass.get(this.nr(id)); }
  nr(id) { for (const [n, name] of this.r.welt.namen) if (name === id) return n; return 0; }
  besterOrt(id, mitte) {
    if (this.beste.has(id)) return this.beste.get(id); const R = this.r, nr = this.nr(id), N = 56, fov = 50 * RAD; let best = null, m = 0;
    for (const [n, o] of Object.entries(R.daten.orte)) { const d = mitte.map((v, i) => v - o.pos[i]), l = Math.hypot(...d); if (l < .05 || -d[1] > Math.max(Math.abs(d[0]), Math.abs(d[2]))) continue;      // Sueden ist nicht aufgenommen
      const a = achsen(Math.atan2(d[0], d[1]), Math.asin(d[2] / l)), k = R.treffer.karte({ pos: o.pos, achsen: a, f: a.f, fov, seiten: 1, versatz: [0, 0], ort: n, m: sichtmatrix(o.pos, a, fov, 1, .03, 140) }, N, N); let z = 0; for (const v of k) if (v === nr) z++; if (z > m) { m = z; best = n; } }
    best ||= R.daten.orte.stuhl ? 'stuhl' : Object.keys(R.daten.orte)[0]; this.beste.set(id, best); if (!m) this.blind.add(id); return best;
  }
  ort(id) {
    const R = this.r, fest = R.daten.nahorte?.[id]; if (fest) { const B = this.hole(id); if (B) B.geht = false; return { yawgrenze: [fest.yaw, fest.yaw], pitchgrenze: [fest.pitch, fest.pitch], ...fest, ...(B || fest.zimmer ? {} : { heben: 1 }), weg: this.weg(id, null), eng: true, eigen: !!B || !!fest.zimmer, bild: fest.bild || this.besterOrt(id, fest.ebene?.mitte || fest.pos) }; }
    let a = R.welt.ausmass.get(this.nr(id)); if (!a) return null; const an = Math.max(...a.max.map((v, i) => v - a.min[i])) > .9 && R.daten.geometrie.teile.find(t => t.id === this.nr(id))?.anker; if (an) a = { min: a.min.map((v, i) => Math.max(v, an[i] - .2)), max: a.max.map((v, i) => Math.min(v, an[i] + .2)) };      // ein Kabel bis zum Boden, zwei Kassetten an zwei Enden des Tischs, vier Blaetter an der Wand: gemeint ist, was am Anker liegt. Sonst bliebe die Kamera am Stuhl stehen, und die Buehne erschiene mitten im Raum
    const mitte = a.min.map((v, i) => (v + a.max[i]) / 2), halb = a.min.map((v, i) => (a.max[i] - v) / 2), bild = this.besterOrt(id, mitte), o = R.daten.orte[bild].pos, weg = eins(plus(o, mitte, -1)), f = weg.map(v => -v);
    const yaw = Math.atan2(f[0], f[1]), pitch = Math.asin(klemme(f[2], -1, 1)), q = achsen(yaw, pitch), aus = r => Math.abs(r[0]) * halb[0] + Math.abs(r[1]) * halb[1] + Math.abs(r[2]) * halb[2], fov = 44, t = Math.tan(fov * RAD / 2), s = Math.max(R.kamera.seiten || 1.6, .75);
    const d = Math.min(Math.max(aus(q.r) / (.5 * t * s), aus(q.u) / (.5 * t), .2) + aus(f), abstand(o, mitte)); return { pos: plus(mitte, weg, d), yaw: yaw / RAD, pitch: pitch / RAD, fov, yawgrenze: [yaw / RAD, yaw / RAD], pitchgrenze: [pitch / RAD, pitch / RAD], eng: true, bild, fokus: d, ebene: this.ebene(a, mitte, halb, f) };
  }
  weg(id, nach) {                                              // nach: Standpunkt des Rueckwegs, null: hin
    const R = this.r, K = R.kamera, fest = R.daten.nahorte?.[id], stuhl = nach ? nach === 'stuhl' && !K.fahrt : K.ort === 'stuhl' && !K.fahrt; if (!fest) return []; if (stuhl || !K.basis) return fest.weg || []; const ab = [0, 1, 2].map(i => K.basis[i] + (K.ab[i] || 0)); return nach ? this.freierWeg(R.daten.orte[nach]?.pos || ab, ab) : this.freierWeg(ab, fest.pos);
  }
  freierWeg(von, nach) {
    const R = this.r, m = .1, T = R.kamera.tisch, in_ = (q, p) => p.every((v, i) => v > q[0][i] && v < q[1][i]), Q = [...R.welt.ausmass].filter(([nr]) => R.welt.namen.get(nr)).map(([, a]) => [a.min.map(v => v - m), a.max.map(v => v + m)]); if (T) Q.push([[T.x0 - m, T.y0 - m, -1], [T.x1 + m, 9, (T.z1 || .74) + m]]);
    const L = Q.filter(q => !in_(q, von) && !in_(q, nach)), U = R.daten.masse?.raum, stoss = (a, b) => { let n = 0; for (let i = 1; i < 24; i++) { const p = a.map((v, k) => v + (b[k] - v) * i / 24); if (L.some(q => in_(q, p))) n++; } return n; }; if (!stoss(von, nach)) return [];
    const d = nach.map((v, i) => v - von[i]), l = Math.hypot(d[0], d[1]) || 1, q = [-d[1] / l, d[0] / l]; let best = null, wert = 1e9; for (const t of [.5, .35, .65, .22, .78]) for (const h of [0, .12, .24, .36, .5, .65, .8]) for (const s of [0, .2, -.2, .4, -.4, .65, -.65]) { if (!h && !s) continue; const w = [von[0] + d[0] * t + q[0] * s, von[1] + d[1] * t + q[1] * s, von[2] + d[2] * t + h]; if (w[2] > 2.2 || U && (w[0] < U.x0 + .15 || w[0] > U.x1 - .15 || w[1] < U.y0 + .15 || w[1] > U.y1 - .15)) continue; const k = (stoss(von, w) + stoss(w, nach)) * 3 + h + Math.abs(s) * 1.1 + Math.abs(t - .5) * .4; if (k < wert) { wert = k; best = w; } }
    return best ? [best.map(v => +v.toFixed(3))] : [];
  }
  raumlage(ebene, b = ebene.breite * 1000, h = ebene.hoehe * 1000) {
    const R = this.r; if (!R.auf) return null; const P = ebenenecken(ebene).map(p => projiziere(R.auf.m, p)); if (P.some(p => p[2] <= .02)) return null; return eckmatrix(b, h, P.map(p => [(p[0] + 1) / 2 * R.bCss, (1 - p[1]) / 2 * R.hCss]));
  }
  hole(id) {
    const o = this.r.daten.nahorte?.[id]; if (!o?.details?.length) return null; const R = this.r; let B = this.bilder.get(id); if (B?.fehlt) { this.wirf(id); R.lader.fehler.clear(); B = null; } if (B) { B.zuletzt = ++this.zaehler; return B; }      // fehlte beim letzten Mal etwas, wird es jetzt noch einmal geholt
    while (this.bilder.size > (R.g.schwach ? 0 : 2)) { const [alt] = [...this.bilder].filter(([n]) => NAH + n !== R.kamera.ort).sort((a, b) => a[1].zuletzt - b[1].zuletzt); if (!alt) break; this.wirf(alt[0]); }      // drei Gegenstaende bleiben im Speicher, der aelteste geht. Am Handy nur der, vor dem man steht: Jeder braucht dort so viel wie das halbe Zimmer
    const A = o.aufnahme, bc = o.verfahren === 'bc', e = o.ebene, n = e && kreuz(e.rechts, e.oben); B = { id, o, pos: o.pos, a: achsen(o.yaw * RAD, o.pitch * RAD, (o.roll || 0) * RAD), da: new Feder(0, 5), leer: new Feder(0, 18), zuletzt: ++this.zaehler, lagen: {}, bc, geht: false, flaeche: n ? [...n, punkt(n, e.mitte)] : null, tragen: (o.zustand ?? 0) > .5 || !!A, durch: id === 'camcorder', rand: id === 'daumenkino' /* liegt an der Tischkante, was darueber hinausragt, faellt sonst als zweites Bild auf den Boden */ }; this.bilder.set(id, B);
    for (const d of o.details) this.schicht(B, d); for (const k of A?.frei ? ['luecke0', 'luecke'] : A ? ['ruhe'] : []) if (o[k]) this.schicht(B, o[k]); if (A && bc && o.ende) this.schicht(B, o.ende);
    if (A?.auf) { B.lauf = new Lauf(R, `welt/nah/${id}/`, A); B.m = this.matrix(B.a, A, o); this.einzeln(`welt/nah/${id}/${A.grund || 'grund.webp'}`, B, 1, R.g.schwach ? () => .5 : null).then(async t => { B.grund = t; if (!A.frei || !t) return; await Promise.all(Object.values(B.lagen).map(l => l.da)); R.welt.reihe(() => { if (!B.weg) this.angleich(B); }, 1); }); }
    const L = Object.values(B.lagen); B.fertig = Promise.all(L.map(l => l.da)).then(() => { if (L.every(l => l.fertig)) B.da.ziel = 1; else B.fehlt = true; }); return B;      // fehlt: Dann bleibt das herangeholte Zimmerbild stehen, und die Buehne arbeitet darauf. Ein halbes Nahbild waere schwarz
  }
  wirf(id) { const B = this.bilder.get(id); if (B) { this.raeume(B); this.bilder.delete(id); } }
  nachholen() { this.r.lader.fehler.clear(); for (const [id, B] of [...this.bilder]) if (B.fehlt) { this.wirf(id); if (this.r.kamera.ort === NAH + id) this.hole(id); } }
  deckt() { for (const B of this.bilder.values()) if (B.w > .995 && B.da.ziel && !B.geht && this.r.kamera.ort === NAH + B.id) return true; return false; }      // ein Nahbild liegt ganz ueber dem Zimmer
  raeume(B) { const gl = this.r.gl; for (const l of Object.values(B.lagen)) l.t.forEach(t => t && gl.deleteTexture(t)); for (const t of [B.grund, B.kugel?.t, B.tief?.t]) if (t) gl.deleteTexture(t); B.lauf?.weg(); B.weg = true; }
  matrix(a, d, o) { const tx = d.fovx ? Math.tan(d.fovx * RAD / 2) : o.ebene.breite / 2 / o.abstand, ty = d.fovy ? Math.tan(d.fovy * RAD / 2) : o.ebene.hoehe / 2 / o.abstand; return new Float32Array([0, 1, 2].flatMap(i => [a.r[i] / tx, a.u[i] / ty, a.f[i]])); }      // Weltrichtung -> Bildlage, Spalten wie in GLSL
  async einzeln(pfad, B, rang = 1, mass) {
    const R = this.r, gl = R.gl; let b = await R.lader.hole(pfad, 'bild', () => rang).catch(() => null), t = null; if (!b || B.weg) return null; const m = mass?.(b) ?? 1; if (m < .96) b = await kleiner(b, m); if (B.weg) { b.close?.(); return null; }
    await R.welt.reihe(() => { if (B.weg) return; t = gl.createTexture(); t.gross = [b.width, b.height]; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, b); b.close?.(); gl.generateMipmap(gl.TEXTURE_2D); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); }, 1); return t;
  }
  schicht(B, d) {
    if (B.lagen[d.name]) return B.lagen[d.name]; const q = d.yaw === undefined ? B.a : achsen(d.yaw * RAD, d.pitch * RAD, (d.roll || 0) * RAD), l = B.lagen[d.name] = { d, t: [], m: this.matrix(q, d, B.o), pos: d.pos || B.pos, holt: [] };
    l.da = this.lichtbilder(B, l).then(ganz => { l.fertig = ganz; }); return l;
  }
  async lichtbilder(B, l) {
    const R = this.r, d = l.d, G = d.gruppen || B.o.gruppen?.[d.name], L = await Promise.all(R.daten.gruppen.map(async (g, i) => { if (l.holt[i] || G && !G.includes(g) || !this.brennt(B, g, i)) return true; l.holt[i] = true; const t = await this.einzeln(`welt/nah/${B.id}/${d.name}_${g}.webp`, B, 1 + i * .1, b => this.mass(B, d, g, b)); if (!t) return false; l.t[i] = t; if (l.fertig) { B.soll = null; if (B.kugel) B.kugel.mass = null; } return true; })); return L.every(Boolean);
  }
  brennt(B, g, i) { const L = this.r.welt.licht[g]; return !this.r.g.schwach || i < 3 || !L || L.staerke > .001 || L.ziel > 0 || g === 'regal' && /^(fernseher|vcr)$/.test(B.id); }
  mass(B, d, g, b) {
    const R = this.r, E = B.o.ebene, a = B.o.abstand, c = R.canvas; if (!R.g.schwach || !E || !a || d.name === 'teile') return 1; const tx = d.fovx ? Math.tan(d.fovx * RAD / 2) : E.breite / 2 / a, q = (w, h) => Math.min(w * a / E.breite, h * a / E.hoehe), m = Math.min(1, 1.15 * Math.max(q(c.width, c.height), q(c.height, c.width)) / (b.width / 2 / tx));
    return g === 'lampe' || g === 'aussen' && !(R.g.knapp && tx > .5) ? Math.max(.4, m) : Math.max(.35, m * .5);
  }
  lasse(id) { const B = this.bilder.get(id); if (!B || this.r.g.ohneFahrt) return 0; B.geht = true; B.leer.ziel = 0; if (!B.lauf || !B.lauf.p) return 0; if (B.bc) B.lauf.ziel = 0; else B.noch = B.lauf.p > .9 ? .2 : 0; return Math.max(0, (B.noch || 0) + B.lauf.p * RUECK - .42); }      // noch: erst legt die Buehne ab, was sie in der Hand hat
  stelle(id, an) { const B = this.bilder.get(id); if (!B?.lauf || !B.bc || B.fehlt) return false; B.lauf.ziel = an ? 1 : 0; return true; }
  neige(id, x, y, taste) { const B = this.bilder.get(id); if (!B?.o.teile || !B.o.leer || B.fehlt) return false; this.schicht(B, B.o.leer); this.schicht(B, B.o.teile); B.neig = [x, y, taste]; return true; }
  ohne(id, an, nur) { const B = this.bilder.get(id); if (!B?.o.leer || B.fehlt) return false; this.schicht(B, B.o.leer); B.leer.ziel = an ? 1 : 0; B.nurLeer = nur && B.o.ebene ? nur : null; return true; }
  kugel(id, o) {
    const B = this.bilder.get(id), gl = this.r.gl; if (!B?.o.teile || !B.o.ebene || B.fehlt) return false; if (B.kugel) { B.kugel.laenge = o.laenge; return true; } this.schicht(B, B.o.teile); const E = B.o.ebene, K = B.kugel = { laenge: o.laenge, ruhe: o.ruhe, r: (o.rand[0] - o.mitte[0]) * E.breite }, zu = kreuz(E.rechts, E.oben), w = v => [0, 1, 2].map(i => E.rechts[i] * v[0] + E.oben[i] * v[1] + zu[i] * v[2]);
    K.mitte = plus(plus(E.mitte, E.rechts, (o.mitte[0] - .5) * E.breite), E.oben, (.5 - o.mitte[1]) * E.hoehe); K.a = w(o.achse); const v = punkt(zu, K.a); K.e1 = eins(plus(zu, K.a, -v)); K.e2 = kreuz(K.a, K.e1); this.einzeln(o.karte, B).then(t => { K.t = t; if (t) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); } }); return true;
  }
  lies(t, b, h, grenze) { const gl = this.r.gl; let s = 0; while (b >> s > grenze) s++; const B = b >> s, H = Math.max(1, h >> s), d = new Uint8Array(B * H * 4), f = gl.createFramebuffer(), alt = gl.getParameter(gl.FRAMEBUFFER_BINDING); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, s); const da = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE; if (da) gl.readPixels(0, 0, B, H, gl.RGBA, gl.UNSIGNED_BYTE, d); gl.bindFramebuffer(gl.FRAMEBUFFER, alt); gl.deleteFramebuffer(f); return da ? { d, b: B, h: H } : null; }
  kugelmass(B) {
    const K = B.kugel, l = B.lagen.teile, W = [], N = 8; if (!K.t || !l.fertig || B.weg) return; const k = this.lies(K.t, ...K.t.gross, 512), a = l.d.yaw === undefined ? B.a : achsen(l.d.yaw * RAD, l.d.pitch * RAD, 0), tx = Math.tan(l.d.fovx * RAD / 2), ty = Math.tan(l.d.fovy * RAD / 2), o = plus(l.pos, K.mitte, -1); if (!k) return; const roh = v => (v / 255) ** 2.2, dek = v => { const y = roh(v); return y / Math.max(1 - y, .004); };
    l.t.forEach((t, g) => { const T = t && this.lies(t, ...t.gross, 180); if (!T) return; const P = []; for (let j = 0; j < T.h; j++) for (let i = j % 2; i < T.b; i += 2) { const q = (j * T.b + i) * 4; if (T.d[q + 3] < 250) continue; const d = eins(plus(plus(a.f, a.r, ((i + .5) / T.b * 2 - 1) * tx), a.u, (1 - (j + .5) / T.h * 2) * ty)), b = punkt(o, d), h = b * b - punkt(o, o) + K.r * K.r; if (h < K.r * K.r * .1) continue; const n = plus(o, d, -b - Math.sqrt(h)).map(v => v / K.r), x = Math.atan2(punkt(n, K.e2), punkt(n, K.e1)) / 2 / Math.PI + K.ruhe / 360 + 1.5, y = .5 - Math.asin(klemme(punkt(n, K.a), -1, 1)) / Math.PI; P.push([[1, ...n], (Math.min(k.h - 1, y * k.h | 0) * k.b + ((x % 1) * k.b | 0)) * 4, q]); }
      const L = W[g] = new Float32Array(N * 3); if (P.length < 60) return; for (let c = 0; c < 3; c++) { let s = null, eng = 1e9; for (let mal = 0; mal < 4; mal++) { const M = Array.from({ length: N }, () => new Float64Array(N + 1)), F = [], ab = []; for (const [n, i, q] of P) { const w = roh(k.d[i + c]), z = dek(T.d[q + c]), f = [...n.map(v => v * w), ...n], e = s ? Math.abs(z - f.reduce((x, v, i) => x + v * s[i], 0)) : 0; ab.push(e); if (e > eng) continue; for (let u = 0; u < N; u++) { for (let v = 0; v < N; v++) M[u][v] += f[u] * f[v]; M[u][N] += f[u] * z; } }
          if (s) { ab.sort((x, y) => x - y); eng = ab[ab.length >> 1] * 3.5; } for (let u = 0; u < N; u++) { M[u][u] += 1e-7 * P.length; for (let r = 0; r < N; r++) if (r !== u) { const f = M[r][u] / M[u][u]; for (let v = u; v <= N; v++) M[r][v] -= f * M[u][v]; } } s = M.map((z, u) => z[N] / z[u]); } s.forEach((v, i) => { L[i * 3 + c] = v; }); } });
    K.mass = W;
  }
  kugelbild(B, da, blick) {
    const gl = this.r.gl, K = B.kugel, l = B.lagen.teile, weg = weich(0, 4, Math.abs(((K.laenge - K.ruhe + 540) % 360 + 360) % 360 - 180)); if (!K.mass) this.kugelmass(B); if (!K.mass || weg < .002) return; const p = (this.pk ||= this.lagen_('nahkugel', `uniform sampler2D uT[5], uKarte; uniform vec3 uFarbe[5], uMass[8]; uniform vec3 uMitte, uA, uE1, uE2; uniform float uR, uWeg; uniform vec2 uL;
      vec3 karte(vec3 n, float L){ float x = atan(dot(n, uE2), dot(n, uE1)) / 6.2831853; vec2 u = vec2(x + L, .5 - asin(clamp(dot(n, uA), -1., 1.)) / 3.14159265), dx = dFdx(u), dy = dFdy(u); dx.x -= floor(dx.x + .5); dy.x -= floor(dy.x + .5); return pow(textureGrad(uKarte, u, dx, dy).rgb, vec3(2.2)); }`,
      `vec3 d = normalize(vP - uAuge), o = uAuge - uMitte; float b = dot(o, d), h = max(0., b * b - dot(o, o) + uR * uR); vec3 n = (o + d * (-b - sqrt(h))) / uR, c = vec3(0.); float m = 0.; ${[0, 1, 2, 3, 4].map(i => `if (uFarbe[${i}].x + uFarbe[${i}].y + uFarbe[${i}].z > 0.) { vec4 x = texture(uT[${i}], t); m = max(m, x.a); c += dekodiere(x.rgb) * uFarbe[${i}]; }`).join(' ')}
        vec3 L = max(uMass[0] + uMass[1] * n.x + uMass[2] * n.y + uMass[3] * n.z, 0.), G = uMass[4] + uMass[5] * n.x + uMass[6] * n.y + uMass[7] * n.z, alt = karte(n, uL.x) * L + G, neu = max(karte(n, uL.y) * L + G, 0.), rest = c - alt; float g = min(rest.r, min(rest.g, rest.b)), s = dot(alt, vec3(.333)); aus = vec4(neu + rest * smoothstep(.35 * s, 1.1 * s, g), a * m * uWeg);`)).an(), f = this.farben(l), M = new Float32Array(24);      // Glanz ist, was in allen drei Farben ueber dem Eingepassten liegt: Er bleibt stehen, waehrend sich die Karte darunter dreht
    K.mass.forEach((L, g) => { for (let i = 0; i < 24; i++) M[i] += L[i] * f[g * 3 + i % 3]; }); this.setze(p, B, l.m, l.pos, da, blick, 0); p.fv('uFarbe', 3, f).fv('uMass', 3, M); for (let i = 0; i < 5; i++) p.i(`uT[${i}]`, i); p.tex('uKarte', 5, gl.TEXTURE_2D, K.t).f('uMitte', ...K.mitte).f('uA', ...K.a).f('uE1', ...K.e1).f('uE2', ...K.e2).f('uR', K.r).f('uWeg', weg).f('uL', K.ruhe / 360 + .5, K.laenge / 360 + .5); this.r.welt.netz(p, blick);
  }
  lichtstand() { const W = this.r.welt.licht; return Object.entries(W).map(([g, L]) => g === 'regal' ? Math.round(Math.log2(this.r.L.regal.x + .01) * 5) : L.farbe.map(f => Math.round(Math.log2(f * L.staerke + .01) * 5)).join()).join('|'); }      // regal: nur der Schalter zaehlt, sonst gaebe jedes Fernsehbild einen neuen Abzug
  abzug(id, [l, o, re, u] = [-.04, -.04, 1.04, 1.04]) {
    const R = this.r, K = R.kamera, E = R.daten.nahorte?.[id]?.ebene; if (!E || !R.auf) return Promise.resolve(null); const frei = K.frei.x, nach = R.nachBild, dr = R.drossel, c = document.createElement('canvas'); R.nachBild = null; R.drossel = 1;
    try { K.frei.x = 0; R.einBild(R.letzte); const P = ebenenecken({ ...E, mitte: plus(plus(E.mitte, E.rechts, ((l + re) / 2 - .5) * E.breite), E.oben, (.5 - (o + u) / 2) * E.hoehe), breite: E.breite * (re - l), hoehe: E.hoehe * (u - o) }).map(p => projiziere(R.auf.m, p)), X = P.map(p => (p[0] + 1) / 2 * R.canvas.width), Y = P.map(p => (1 - p[1]) / 2 * R.canvas.height), x = Math.min(...X), y = Math.min(...Y), b = Math.max(...X) - x, h = Math.max(...Y) - y; c.width = Math.round(b); c.height = Math.round(h); c.getContext('2d').drawImage(R.canvas, x, y, b, h, 0, 0, c.width, c.height); }
    finally { K.frei.x = frei; R.einBild(R.letzte); R.nachBild = nach; R.drossel = dr; } return new Promise(ja => c.toBlob(b => ja(b ? URL.createObjectURL(b) : null), 'image/webp', .92));
  }
  steht(id) { const B = this.bilder.get(id); return B?.fehlt ? 1 : !B ? +!!this.r.daten.nahorte?.[id]?.zimmer : !B.lauf || B.bc ? B.da.x : weich(.82, 1, B.lauf.p) * B.da.x; }
  lauf(id) { const B = this.bilder.get(id); return B?.lauf && !B.fehlt ? B.lauf.p : 1; }      // so weit ist die Aufnahme, 1: fertig oder es gibt keine
  laeuft() { for (const B of this.bilder.values()) if (B.lauf && (B.lauf.unterwegs || B.lauf.e > 0 && B.lauf.e < 1)) return true; return false; }
  fort(id) { const B = this.bilder.get(id); return !!B && B.tragen && !B.bc && (B.w || 0) * (B.lauf ? B.lauf.p : 1) > .5; }
  zeichne(blick, dt) {
    const R = this.r, K = R.kamera, da = []; for (const B of this.bilder.values()) {
      const d = abstand(blick.pos, B.pos), hier = K.ort === NAH + B.id && !B.geht, F = B.lauf; let w = weich(.27, .1, d); B.leer.schritt(dt); if (hier) B.noch = 0; else if (B.noch > 0) B.noch -= dt;
      if (F) { if (!B.bc) F.ziel = hier && B.da.x > .9 && (d < .1 || F.p > 0) || B.noch > 0 ? 1 : 0; if (R.g.ohneFahrt && !B.bc) F.setze(d < .12 ? 1 : 0); else if (d > .7) F.setze(0); else F.schritt(dt); w = Math.max(w, weich(0, .1, F.p) * weich(.62, .4, d)); }      // solange er offen steht, bleibt sein Bild liegen
      B.w = w * B.da.schritt(dt); if (B.w > .002) { da.push(B); B.besucht = true; B.fern = 0; } if (!R.g.schwach) continue; if (hier && B.da.ziel) for (const l of Object.values(B.lagen)) if (l.fertig && R.daten.gruppen.some((g, i) => !l.holt[i] && this.brennt(B, g, i))) this.lichtbilder(B, l); if (!hier && B.w <= .002 && B.besucht && K.ort !== NAH + B.id && (B.fern = (B.fern || 0) + dt) > 1.5) this.wirf(B.id); }
    if (!da.length) return; const gl = R.gl; gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); for (const B of da.sort((a, b) => a.w - b.w)) this.lege(B, blick); gl.disable(gl.BLEND); gl.depthMask(true);
  }
  lege(B, blick) {
    const L = B.lagen, F = B.lauf, w = B.w, p = F ? F.p : 1, e = F ? F.e : 1, frei = F?.a.frei, flach = B.flaeche && B.tragen ? (F ? weich(0, 1, p) : w) : 0, S = (l, a, maske, leergeraeumt) => { if (l && a > .002) this.bildlage(B, l, a, blick, flach, maske, leergeraeumt); };
    if (F && e < 1) {
      if (B.bc) { S(L.umfeld, w); S(L.kern, w); } const erst = L.luecke0 || L.ruhe; const q = weich(0, .06, p); S(erst, B.bc ? w * q : frei ? misch(weich(.4, 1, w), weich(0, .6, w), q) : w); /* frei: erst liegt die Aufnahme deckend auf dem Gegenstand, dann wird darunter geraeumt. Beides zugleich machte ihn auf halbem Weg durchsichtig */ if (p > 0) {
        const tuch = B.bc && L.luecke && L.leer?.fertig; if (tuch) S(L.leer, w * weich(.05, .16, p), null, true); S(L.luecke || L.umfeld, w * (tuch ? weich(.8, .97, p) : weich(0, L.luecke ? .3 : 1, p))); }
      const a = frei && !B.bc ? weich(0, .5, w) : w * weich(0, .07, p); if (F.t && a > .002) this.filmlage(B, a, blick, flach);
    }
    const loch = B.durch && frei && B.grund; if (loch && e >= 1) S(L.luecke, w); /* vorher liegt sie schon unter dem Film. Noch einmal darueber verschwand der schwarze Rand des Okulars, solange e lief, und sprang dann zurueck */ if (e > 0) { S(L.umfeld, w * e, loch); S(B.bc && F ? L.ende || L.kern : L.kern, w * e, loch); }
    if (B.neig && L.leer?.fertig && L.teile?.fertig) { const a = w * weich(0, .06, Math.hypot(B.neig[0], B.neig[1]) * 4 + B.neig[2]) * (B.bc && F ? 1 - weich(0, .07, p) : 1); if (a > .002) { S(L.leer, a); this.bildlage(B, L.teile, a, blick, flach, null, false, B.neig); } }
    if (B.kugel?.t && L.teile?.fertig) this.kugelbild(B, w, blick); if (B.leer.x > .002 && L.leer?.fertig) { const gl = this.r.gl; if (B.nurLeer) this.schere(B, blick); S(L.leer, w * B.leer.x); gl.disable(gl.SCISSOR_TEST); }
  }
  schere(B, blick) { const gl = this.r.gl, E = B.o.ebene, [x0, y0, x1, y1] = B.nurLeer, V = gl.getParameter(gl.VIEWPORT), P = [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([x, y]) => projiziere(blick.m, plus(plus(E.mitte, E.rechts, (x - .5) * E.breite), E.oben, (.5 - y) * E.hoehe))), X = P.map(p => V[0] + (p[0] + 1) / 2 * V[2]), Y = P.map(p => V[1] + (p[1] + 1) / 2 * V[3]), x = Math.floor(Math.min(...X)), y = Math.floor(Math.min(...Y)); gl.enable(gl.SCISSOR_TEST); gl.scissor(x, y, Math.max(0, Math.ceil(Math.max(...X)) - x), Math.max(0, Math.ceil(Math.max(...Y)) - y)); }
  lagen_(name, kopf, rumpf) { return programm(this.r.gl, VS_KARG, `precision highp float; precision highp int; uniform mat3 uM; uniform vec3 uAuge, uBlick; uniform vec4 uEbene; uniform float uDa, uFlach, uDicht, uRand; uniform vec2 uWinkel; uniform highp sampler2D uTief; uniform int uEigen; flat in uint vTeil; in vec3 vP; out vec4 aus; ${KODIERUNG} ${kopf}
      void main(){ vec3 e = uM * (vP - uAuge); if (e.z <= 0.) discard; vec2 q = e.xy / e.z; float frei = 1.; if (uDicht > 0. && int(vTeil) != uEigen) { vec2 g = .5 + .5 * q * uWinkel; float z = texture(uTief, g).r; for (int i = 0; i < 8; i++) z = min(z, texture(uTief, g + (i < 4 ? vec2(i & 1, i >> 1) - .5 : i < 6 ? vec2(i * 2 - 9, 0) * .7 : vec2(0, i * 2 - 13) * .7) * .0045).r); frei -= uDicht * smoothstep(.045, .075, e.z - .3 / (10. - 9.97 * z)); } if (uFlach > 0. || uRand > 0.) { vec3 d = vP - uBlick; float n = dot(d, uEbene.xyz), t = (uEbene.w - dot(uBlick, uEbene.xyz)) / n; if (n < 0. && t > 0.) { vec3 g = uM * (uBlick + d * t - uAuge); if (g.z > 0.) q = mix(q, g.xy / g.z, max(uFlach, uRand * smoothstep(.10, .16, e.z - g.z))); } }
        vec2 r = smoothstep(vec2(1.), vec2(.94), abs(q)); float a = r.x * r.y * uDa * frei; if (a <= .001) discard; vec2 t = .5 + vec2(.5, -.5) * q; ${rumpf} }`, name); }
  tiefe(B) {
    const R = this.r, W = R.welt, gl = R.gl; if (B.tief && B.tiefVon === W.kargVao) return B.tief; const n = 1024, L = [...Object.values(B.lagen).filter(l => l.pos === B.pos && l.d.yaw === undefined).map(l => l.d), ...(B.o.aufnahme ? [B.o.aufnahme] : [])], T = k => Math.max(.2, ...L.map(d => Math.tan((d[k] || 0) * RAD / 2))) * 1.01, tx = T('fovx'), ty = T('fovy'), fb = gl.getParameter(gl.FRAMEBUFFER_BINDING), V = gl.getParameter(gl.VIEWPORT), mische = gl.isEnabled(gl.BLEND), schreib = gl.getParameter(gl.DEPTH_WRITEMASK), p = (this.pt ||= programm(gl, VS_KARG, 'precision highp float; void main(){}', 'nahtiefe')).an();
    if (B.tief) gl.deleteTexture(B.tief.t); const t = gl.createTexture(), f = gl.createFramebuffer(); gl.activeTexture(gl.TEXTURE8); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, n, n); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, t, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); const da = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    if (da) { gl.viewport(0, 0, n, n); gl.disable(gl.BLEND); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT); W.netz(p, { m: sichtmatrix(B.pos, B.a, 2 * Math.atan(ty), tx / ty, .03, 10) }); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.deleteFramebuffer(f); gl.viewport(...V); if (mische) gl.enable(gl.BLEND); gl.depthMask(schreib); gl.activeTexture(gl.TEXTURE0); B.tiefVon = W.kargVao; return B.tief = { t, w: [1 / tx, 1 / ty], da };
  }
  setze(p, B, m, pos, da, blick, flach, d = null) { const gl = this.r.gl, T = d && pos === B.pos && d.yaw === undefined ? this.tiefe(B) : null, dicht = T?.da ? (1 - flach) * weich(.004, .03, abstand(blick.pos, B.pos)) : 0; p.an().f('uDicht', dicht).i('uEigen', this.nr(B.id)).tex('uTief', 8, gl.TEXTURE_2D, T?.t || null); if (dicht) { const t = k => d[k] ? Math.tan(d[k] * RAD / 2) : (k === 'fovx' ? B.o.ebene.breite : B.o.ebene.hoehe) / 2 / B.o.abstand; p.f('uWinkel', t('fovx') * T.w[0], t('fovy') * T.w[1]); } p.m3('uM', m).f('uAuge', ...pos).f('uBlick', ...blick.pos).f('uEbene', ...(B.flaeche || [0, 0, 1, 0])).f('uDa', da).f('uFlach', flach); }
  farben(l) { const R = this.r, gl = R.gl, W = R.welt, f = new Float32Array(15); W.gruppen.forEach((g, i) => { const L = W.licht[g]; if (i < 5 && l.t[i] && L.staerke > .0004) { f.set(L.farbe.map(v => v * L.staerke), i * 3); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, l.t[i]); } }); return f; }
  bildlage(B, l, da, blick, flach, loch, leergeraeumt, neig) {
    const gl = this.r.gl, p = (this.p ||= this.lagen_('nahbild', `uniform sampler2D uT[5], uGrund; uniform vec3 uFarbe[5]; uniform vec3 uLoch, uNeig; uniform float uSpiegel, uTeile;`, `if (uSpiegel > 0.) t.x = .555 + abs(t.x - .5) * .87; if (uTeile > 0.) { t -= uNeig.xy * (.12 * smoothstep(.77, .64, t.y) + .88 * max(0., (.655 - t.y) / .365)); t.y -= uNeig.z * .011 * smoothstep(.772, .778, t.y); float m = 0.; ${[0, 1, 2, 3, 4].map(i => `if (uFarbe[${i}].x + uFarbe[${i}].y + uFarbe[${i}].z > 0.) m = max(m, texture(uT[${i}], t).a);`).join(' ')} a *= m; } vec3 c = vec3(0.); ${[0, 1, 2, 3, 4].map(i => `if (uFarbe[${i}].x + uFarbe[${i}].y + uFarbe[${i}].z > 0.) c += dekodiere(texture(uT[${i}], t).rgb) * uFarbe[${i}];`).join(' ')} if (uLoch.z > 0.) a *= smoothstep(.1, .9, texture(uGrund, .5 + (t - .5) * uLoch.xy).a); aus = vec4(c, a);`)).an(), f = this.farben(l); this.setze(p, B, l.m, l.pos, da, blick, flach, l.d); p.fv('uFarbe', 3, f).f('uSpiegel', leergeraeumt ? 1 : 0).f('uTeile', neig ? 1 : 0); if (neig) p.f('uNeig', ...neig);
    for (let i = 0; i < 5; i++) p.i(`uT[${i}]`, i); p.i('uGrund', 6); if (loch) { p.tex('uGrund', 6, gl.TEXTURE_2D, B.grund); const T = d => [d.fovx, d.fovy].map(v => Math.tan(v * RAD / 2)), a = T(l.d), b = T(B.lauf.a); p.f('uLoch', a[0] / b[0], a[1] / b[1], 1); } else p.f('uLoch', 1, 1, 0); this.r.welt.netz(p, blick);
  }
  filmlage(B, da, blick, flach) {
    const gl = this.r.gl, F = B.lauf, U = this.endbild(B), p = (this.pf ||= this.lagen_('nahfilm', `uniform sampler2D uT[5], uFilm, uAlt, uGrund; uniform vec3 uFarbe[5]; uniform vec3 uMass, uFaktor; uniform float uFrei, uMisch;`, `vec2 x = t; float m = 1.; if (uFrei > .5) { float r = .75 / float(textureSize(uFilm, 0).x); x.x = clamp(t.x * .5, r, .5 - r); vec2 y = vec2(x.x + .5, x.y); m = smoothstep(.02, .98, mix(texture(uAlt, y).g, texture(uFilm, y).g, uMisch)); }
        vec3 c = mix(dekodiere(texture(uAlt, x).rgb), dekodiere(texture(uFilm, x).rgb), uMisch) * uFaktor; if (uMass.z > 0.) { vec2 G = vec2(textureSize(uGrund, 0)); float s = 6.; vec3 j = vec3(0.), l = vec3(0.);
          for (int k = 0; k < 4; k++) { vec2 g = t + (vec2(k & 1, k >> 1) - .5) * 64. / G, u = .5 + (g - .5) * uMass.xy; l += dekodiere(textureLod(uGrund, g, s).rgb); ${[0, 1, 2, 3, 4].map(i => `if (uFarbe[${i}].x + uFarbe[${i}].y + uFarbe[${i}].z > 0.) j += dekodiere(textureLod(uT[${i}], u, max(0., s + log2(float(textureSize(uT[${i}], 0).x) * uMass.x / G.x))).rgb) * uFarbe[${i}];`).join(' ')} }
          c *= clamp((j / 4. + .0008) / (l / 4. + .0008), vec3(.03), vec3(5.)); } aus = vec4(c, a * m);`)).an();      // beide gleich weit verwischt, gemessen am Blickwinkel: Sonst bleibt von jedem bunten Ding des Endbilds ein Farbfleck auf der Aufnahme stehen
    const f = U ? this.farben(U) : new Float32Array(15), frei = F.a.frei, soll = frei && this.angleich(B); this.setze(p, B, B.m, B.pos, da, blick, flach, F.a); p.f('uRand', B.rand ? 1 : 0); p.fv('uFarbe', 3, f); for (let i = 0; i < 5; i++) p.i(`uT[${i}]`, i); p.tex('uFilm', 5, gl.TEXTURE_2D, F.t).tex('uAlt', 7, gl.TEXTURE_2D, F.alt || F.t).f('uFrei', frei ? 1 : 0).f('uMisch', F.misch); p.i('uGrund', 6);
    const mal = B.id === 'kopfhoerer' ? misch(.45, 1, weich(.72, .95, F.p)) : 1;      // Seine Polster liegen im Zimmer im Schatten, der Tisch ringsum in der Sonne
    p.f('uFaktor', ...[0, 1, 2].map(c => mal * (soll ? klemme((soll.j.reduce((s, j, i) => s + (j ? j[c] * f[i * 3 + c] : 0), 0) + .0008) / (soll.l[c] + .0008), .03, 5) : 1))); if (B.grund && U && !frei) { const a = winkel(F.a), b = winkel(U.d); p.tex('uGrund', 6, gl.TEXTURE_2D, B.grund).f('uMass', a[0] / b[0], a[1] / b[1], 1); } else p.f('uMass', 1, 1, 0); this.r.welt.netz(p, blick);
  }
  endbild(B) { const L = B.lagen, E = B.bc && L.ende, F = B.lauf?.a; return E?.fertig && (L.luecke || F.fovx < E.d.fovx + .1 && F.fovy < E.d.fovy + .1) ? E : L.umfeld; }      // Eine Handlung (Radio, Steuerknueppel) hoert beim Endbild auf, nicht beim Umfeld: Sonst blieb, wo die Kugel in Ruhe steht, ein oranger Fleck
  angleich(B) {
    const U = this.endbild(B), G = B.grund; if (B.soll && B.soll.von === U) return B.soll; if (!U?.fertig || !G) return null; const lin = v => { const y = (v / 255) ** 2.2; return y / Math.max(1 - y, .004); }, mitte = n => (n & 1 ? [n >> 1] : [n / 2 - 1, n / 2]);
    if (!B.rand && !(B.bc && B.lagen.luecke)) { const m = t => { const q = this.lies(t, ...t.gross, Math.max(1, t.gross[0] >> 9)); if (!q) return null; const X = mitte(q.b), Y = mitte(q.h); return [0, 1, 2].map(c => lin(Y.flatMap(y => X.map(x => q.d[(y * q.b + x) * 4 + c])).reduce((a, b) => a + b) / X.length / Y.length)); }, l = m(G); return l && (B.soll = { von: U, l, j: U.t.map(t => t && m(t)) }); }
    const g = this.lies(G, ...G.gross, 200), a = winkel(B.lauf.a), b = winkel(U.d), Z = []; if (!g) return null; for (let y = 0; y < g.h; y++) for (let x = 0; x < g.b; x++) if (g.d[(y * g.b + x) * 4 + 3] >= 250) Z.push([x, y]); if (!Z.length) return null;
    const mittel = (q, ort) => { const s = [0, 0, 0]; for (const z of Z) { const [x, y] = ort(z), i = (klemme(y, 0, q.h - 1) * q.b + klemme(x, 0, q.b - 1)) * 4; for (let c = 0; c < 3; c++) s[c] += lin(q.d[i + c]) / Z.length; } return s; };
    return B.soll = { von: U, l: mittel(g, z => z), j: U.t.map(t => { const q = t && this.lies(t, ...t.gross, 260); return q && mittel(q, ([x, y]) => [Math.floor((.5 + ((x + .5) / g.b - .5) * a[0] / b[0]) * q.b), Math.floor((.5 + ((y + .5) / g.h - .5) * a[1] / b[1]) * q.h)]); }) };
  }
  ebene(a, mitte, halb, f) {
    let k = 0, w = -1; for (let i = 0; i < 3; i++) { const g = halb[(i + 1) % 3] * halb[(i + 2) % 3] * Math.abs(f[i]); if (g > w) { w = g; k = i; } } const n = [0, 0, 0]; n[k] = f[k] > 0 ? -1 : 1; let oben = [0, 0, 1]; if (k === 2) { const j = Math.abs(f[0]) > Math.abs(f[1]) ? 0 : 1; oben = [0, 0, 0]; oben[j] = f[j] < 0 ? -1 : 1; }
    const rechts = kreuz(oben, n), m = plus(mitte, n, halb[k]), mass = r => 2 * (Math.abs(r[0]) * halb[0] + Math.abs(r[1]) * halb[1] + Math.abs(r[2]) * halb[2]); return { mitte: m, rechts, oben, breite: mass(rechts), hoehe: mass(oben) };
  }
}
class Lauf {
  p = 0; e = 0; ziel = 0; t = null; alt = null; misch = 1; unterwegs = false;      // t und alt: das letzte und das vorletzte Filmbild, misch geht dazwischen von 0 auf 1. Die Aufnahme hat 24 Bilder je Sekunde, die Kamera daneben 60: ohne das ruckte ein Gegenstand, der sich schnell bewegt
  constructor(zimmer, ordner, a) { this.r = zimmer; this.a = a; this.v = {}; for (const [n, d] of [['auf', a.auf], ['zu', a.zu]]) if (d) this.lade(ordner + d).then(v => { if (this.fort) return entlade(v); this.v[n] = v; if (n === 'auf' && !this.t) { this.da = true; this.hoch(v); } }).catch(() => { if (n === 'auf') this.fehlt = true; }); }
  async lade(pfad) { const b = await this.r.lader.hole(pfad, 'blob', () => 1.6); if (this.fort) throw new Error('veraltet'); return new Promise((ja, nein) => { const v = document.createElement('video'); v.muted = v.defaultMuted = v.playsInline = true; v.preload = 'auto'; filmBereit(v, pfad).then(ja, nein); if (v.requestVideoFrameCallback) { const f = (_, m) => { v.zeigt = m.mediaTime; v.requestVideoFrameCallback(f); }; v.requestVideoFrameCallback(f); } v.src = URL.createObjectURL(b); v.load(); }); }
  weg() { this.fort = true; Object.values(this.v).forEach(entlade); for (const t of [this.t, this.alt]) if (t) this.r.gl.deleteTexture(t); this.t = this.alt = null; }
  bild(v) { return Math.floor(v.currentTime * this.takt(v) + .02); }
  takt(v) { return this.a.bilder > 1 && v?.duration ? this.a.bilder / v.duration : 24; }
  hoch(v, hart) {                                             // misch folgt der Stelle im Film, nicht einer zweiten Uhr: sonst kommt das naechste Bild, bevor das letzte ganz da ist, und an der Naht springt es
    const gl = this.r.gl; if (this.fort || v.readyState < 2) return; const zu = v === this.v.zu, n = this.bild(v), nr = zu ? -1 - n : n, rest = klemme(v.currentTime * this.takt(v) + .02 - n, 0, 1); if (!hart && this.t && nr === this.nr) { if (this.reihe) this.misch = Math.max(this.misch, rest); return; }
    this.reihe = !hart && !!this.t && nr < 0 === this.nr < 0; this.nr = nr; [this.t, this.alt] = [this.alt || textur(gl, gl.TEXTURE_2D), this.t]; { const w = klemme((v.zeigt === undefined || hart ? n : Math.round(v.zeigt * this.takt(v))) / Math.max(1, this.a.bilder - 1), 0, 1); this.kAlt = this.k; this.k = zu ? 1 - w : w; } this.misch = hart || !this.alt ? 1 : this.reihe ? rest : 0; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, v); }
  get bildstand() { return !this.unterwegs || this.k === undefined ? this.p : (this.kAlt ?? this.k) * (1 - this.misch) + this.k * this.misch; }      // was gerade zu sehen ist: Der Browser zeigt ein Filmbild etwas spaeter, als seine Uhr sagt. Wer etwas auf den Film legt, richtet sich danach
  setze(p) { if (p === this.p && !this.unterwegs) { this.e = p; return; } this.p = this.e = this.ziel = p; this.jetzt?.pause(); this.jetzt = null; this.unterwegs = false; const v = this.v.auf; if (v) { v.currentTime = p ? Math.max(0, v.duration - .01) : 0; v.addEventListener('seeked', () => { if (!this.jetzt) this.hoch(v, true); }, { once: true }); } }
  schritt(dt) {
    const Z = this.ziel, A = this.v.auf; if (this.misch < 1) this.misch = Math.min(1, this.misch + dt * this.takt(this.jetzt || A) * (this.unterwegs && !Z ? this.eile || 1 : 1)); if (Z === 1 && !A && !this.fehlt && (this.warte = (this.warte || 0) + dt) < 1.5) return;      // noch nicht da: einen Augenblick warten, dann eben ohne
    if (this.p !== Z) {
      const n = Z ? A : this.fehlt ? null : this.v.zu || A, vor = Z || n !== this.v.zu, D = n?.duration || 1; if (!n || this.nurHand || this.hand) { const s = dt / (Z ? n ? D : .45 : RUECK); this.p = Z ? Math.min(1, this.p + s) : Math.max(0, this.p - s); this.unterwegs = true; if (n && !n.seeking) { this.hoch(n); this.jetzt = n; this.eile = D / RUECK; n.currentTime = klemme((vor ? this.p : 1 - this.p) * D, 0, D - .01); } }      // von Hand: der Browser will nicht abspielen (Stromsparen), oder es gibt keinen Rueckweg
      else {
        if (this.jetzt !== n || !this.unterwegs) { this.jetzt?.pause(); this.jetzt = n; this.unterwegs = true; n.currentTime = klemme((Z ? this.p : 1 - this.p) * D, 0, D - .01); n.playbackRate = this.eile = Z ? 1 : klemme(D / RUECK, 1, 4); n.play().catch(() => { if (this.jetzt === n && this.unterwegs) this.nurHand = true; }); }
        if (!n.seeking && n.readyState >= 2) { const q = n.ended ? 1 : klemme(n.currentTime / D, 0, 1); this.p = Z ? Math.max(this.p, q) : Math.min(this.p, 1 - q); this.hoch(n); }
      }
    } else if (this.unterwegs) { this.unterwegs = false; this.jetzt?.pause(); this.jetzt = null; }
    this.e = this.p >= 1 && Z ? Math.min(1, this.e + dt / .25) : Math.max(0, this.e - dt / .12);
  }
}
class Buehne {
  constructor(zimmer, id, ort, kasten) {
    this.r = zimmer; this.id = id; this.ebene = ort.ebene; this.eigen = !!ort.eigen; this.ort_ = ort; this.hebeZiel = ort.heben ?? (ort.eigen ? 0 : 1); this.kasten = kasten; this.hand = kasten.querySelector('.n-hand'); this.ding = this.hand?.querySelector('.n-ding'); this.buehne = kasten.parentElement; this.fuss = kasten.querySelector('.n-fuss');
    this.da = new Feder(0, 17); this.heben = new Feder(0, 17); this.anfang = Math.max(.35, this.abstand()); this.angekommen = false; this.schluss = false; this.fertig = !this.hand || !this.ebene; if (this.fertig) return;
    kasten.classList.add('z-verankert', 'z-faehrt'); kasten.classList.toggle('z-eigen', this.eigen); this.hand.style.transformOrigin = '0 0'; this.hand.style.opacity = 0; this.setze();
    kasten.addEventListener('n-neu', () => { if (this.schluss || !this.feld) return; this.miss(); this.hb = this.hand.offsetWidth; this.hh = this.hand.offsetHeight; this.richte(); });      // die Ansicht hat sich umgestellt (funktionen/rechner.js, vom Rechner zum Block): neu messen, die Kamera gleitet hinterher und nimmt die Seite mit
    if (this.eigen) this.hand.addEventListener('scroll', () => { if (this.schluss || !this.feld) return; const K = this.r.kamera; this.miss(); this.richte(); K.vX.w = K.vY.w = 18; }, { passive: true });      /* gerollt wird das Bild im Zimmer, nicht nur die Schrift darauf */
    if (this.eigen && self.ResizeObserver) (this.waechter = new ResizeObserver(() => { if (this.schluss || !this.feld || this.kante[0] !== innerWidth || this.kante[1] !== innerHeight || (this.hand.offsetWidth === this.hb && this.hand.offsetHeight === this.hh)) return; this.miss(); this.hb = this.hand.offsetWidth; this.hh = this.hand.offsetHeight; this.richte(); })).observe(this.hand);
  }
  get ort() { return this.r.kamera.orte[NAH + this.id] || this.ort_; }
  abstand() { const K = this.r.kamera, o = this.ort_.pos; return Math.hypot(...[0, 1, 2].map(i => K.basis[i] + (K.ab[i] || 0) - o[i])); }      // ohne die kleine Bewegung des Kopfes
  get ruht() { return this.angekommen && !this.schluss && this.da.x > .995 && Math.abs(this.heben.x - this.hebeZiel) < .005; }
  miss() {
    const h = this.hand, alt = h.style.transform; h.style.transform = 'none'; const H = h.getBoundingClientRect(); const v = this.ebene.breite / this.ebene.hoehe, passt = k => { const r = k.getBoundingClientRect(); return r.height > 8 && Math.abs(r.width / r.height / v - 1) < .04; }; let e = this.ding.querySelector('[data-ebene]') || [this.ding.firstElementChild, ...this.ding.querySelectorAll('.n-feld')].find(k => k && passt(k)) || this.ding.firstElementChild || this.ding, q = e.getBoundingClientRect(); const s = e.dataset?.ebene?.split(',').map(Number); if (s?.length === 4 && q.width > 8) { const B = q.width / (s[2] - s[0]), h_ = q.height / (s[3] - s[1]); q = { x: q.x - s[0] * B, y: q.y - s[1] * h_, width: B, height: h_ }; }      // data-ebene="links,oben,rechts,unten": das Bild der Seite nimmt nur diesen Teil der Ebene ein (Tasse, Loetstation, Karton).      // Lautsprecher, Kopfhoerer, Heft: die Buehne ist breiter als das Ding. Es zaehlt das Feld mit dem Seitenverhaeltnis der Ebene
    if (q.width < 8 || q.height < 8) q = H; h.style.transform = alt; this.kante = [innerWidth, innerHeight];
    return this.feld = { ab: [H.x, H.y], x: q.x - H.x, y: q.y - H.y, b: q.width, h: q.height };
  }
  ecken() {
    const F = this.feld, E = this.ebene, k = Math.min(E.breite / F.b, E.hoehe / F.h), P = ebenenecken({ ...E, breite: F.b * k, hoehe: F.h * k }).map(p => projiziere(this.r.auf.m, p)); if (P.some(p => p[2] <= .02)) return null; const R = this.r, c = R.canvas.getBoundingClientRect(); return P.map(p => [(p[0] + 1) / 2 * R.bCss + c.x - F.ab[0], (1 - p[1]) / 2 * R.hCss + c.y - F.ab[1]]);
  }
  richte() {
    const o = this.ort; if (!this.eigen || !o.abstand) return; const F = this.feld, E = this.ebene, R = this.r, K = R.kamera, k = Math.min(E.breite / F.b, E.hoehe / F.h); o.rahmen = k * R.hCss / 2 / o.abstand; this.linse = [(F.ab[0] + F.x + F.b / 2) / R.bCss * 2 - 1, 1 - (F.ab[1] + F.y + F.h / 2) / R.hCss * 2]; this.versetze();
  }
  versetze() { const K = this.r.kamera, l = this.linse; if (!l || this.schluss || K.ort !== NAH + this.id || (K.vX.ziel === l[0] && K.vY.ziel === l[1])) return; K.vX.ziel = l[0]; K.vY.ziel = l[1]; K.vX.w = K.vY.w = 4; }
  geh() {
    if (this.schluss) return; this.schluss = true; if (this.eigen) { const K = this.r.kamera; K.vX.ziel = K.vY.ziel = 0; K.vX.w = K.vY.w = 4; } if (this.fertig) return; const b = this.buehne.cloneNode(false), k = this.kasten.cloneNode(false); b.classList.add('z-rueckweg'); b.hidden = false; b.inert = true; k.removeAttribute('role'); k.removeAttribute('aria-modal'); this.feld || this.miss(); const F = this.feld, platz = this.hand.cloneNode(false); this.aus = weich(.5, 1, this.da.x); platz.style.cssText += `;width:${this.hb}px;height:${this.hh}px;opacity:0;transform:none`; this.buehne.after(b); b.append(k); this.hand.before(platz); k.append(this.hand);      // der Platzhalter haelt den Fuss, wo er war, bis er ausgeblendet ist
   
    this.hand.style.position = 'absolute'; this.hand.style.left = F.ab[0] + 'px'; this.hand.style.top = F.ab[1] + 'px'; this.hand.style.width = this.hb + 'px'; this.hand.style.height = this.hh + 'px'; this.huelle = b; this.heben.w = 7;
  }
  weg() { this.waechter?.disconnect(); this.huelle?.remove(); this.fertig = true; if (this.schluss) this.fuss?.style.setProperty('--z-fuss', 0); else this.kasten.classList.remove('z-verankert'); }      // beim Gehen bleibt die Klasse, sonst gaelte fuer den Fuss wieder die Blende aus funktionen.js und er stuende fuer ein Bild voll da
  loese() { if (this.halt || this.schluss || this.fertig) return; this.halt = true; this.linse = null; const K = this.r.kamera; K.vX.ziel = K.vY.ziel = 0; K.vX.w = K.vY.w = 3; this.hand.style.transform = 'none'; this.kasten.classList.remove('z-faehrt'); this.kasten.classList.add('z-steht'); }
  schritt(dt) {
    if (this.fertig) return; if (this.halt) { this.da.ziel = this.schluss ? 0 : 1; this.da.w = this.schluss ? 9 : 17; this.da.schritt(dt); const a = klemme(this.da.x, 0, 1); this.aus = this.schluss ? Math.max(0, this.aus - dt / .2) : 1; this.buehne.style.setProperty('--z-da', this.schluss ? 0 : a.toFixed(3)); this.fuss?.style.setProperty('--z-fuss', (this.schluss ? weich(0, 1, this.aus) : weich(.5, 1, a)).toFixed(3)); this.hand.style.opacity = weich(0, .5, a).toFixed(3); this.hand.style.transform = this.schluss ? `scale(${(1 + (1 - a) * 1.5).toFixed(4)})` : 'none'; if (this.schluss) { this.hand.style.transformOrigin = '50% 47%'; if (this.da.x < .02) this.weg(); } return; }
    const d = this.abstand(), n = klemme(1 - d / this.anfang, 0, 1);
    if (!this.schluss) {
      const bereit = !this.kasten.classList.contains('n-laedt') && parseFloat(this.ding.style.opacity || 0) > .02; if (!this.feld || this.kante[0] !== innerWidth || this.kante[1] !== innerHeight || !this.stand) { this.miss(); this.hb = this.hand.offsetWidth; this.hh = this.hand.offsetHeight; this.stand = bereit; this.richte(); } else if (this.eigen && this.ort.rahmen === undefined) this.richte(); else this.versetze();
      this.da.ziel = !bereit ? 0 : this.eigen ? weich(.2, .03, d) * this.r.nahorte.steht(this.id) : weich(.3, .75, n); this.heben.ziel = this.hebeZiel * weich(.45, 1, n) * (bereit ? 1 : 0);
    } else { this.heben.ziel = 0; this.da.ziel = this.eigen ? this.durch ? +(this.film() > .69) : +(!!this.hand.querySelector('.n-legtab') && this.r.nahorte.bilder.get(this.id)?.noch > .04) : Math.min(weich(.02, .3, this.heben.x), 1); }
    if (this.schluss) { this.aus = Math.max(0, this.aus - dt / .2); if (!this.da.ziel) this.da.w = 22; }      // n-legtab: Was die Hand haelt, liegt erst wieder an seinem Platz im Bild, dann geht die Buehne. Sonst stuende es kurz doppelt da
 if (this.steht !== this.angekommen) this.kasten.classList.toggle('z-faehrt', !(this.steht = this.angekommen)); this.da.schritt(dt); this.heben.schritt(dt); if (this.schluss && this.da.x < .02 && this.heben.x < .05) { this.weg(); return; } this.setze();
  }
  film() { return this.r.nahorte.bilder.get(this.id)?.lauf?.bildstand ?? 1; }
  get durch() { const e = this.eigen && this.r.nahorte.bilder.get(this.id)?.lauf && this.hand.querySelector('.n-durchlass'); return e && e.durchlass ? e : null; }
  setze() {
    const e = klemme(this.heben.x, 0, 1), D = this.durch, p = D ? this.film() : 1, a = klemme(this.da.x, 0, 1), v = D && this.stand ? +(p > .69) : a; this.buehne.style.setProperty('--z-da', this.schluss ? 0 : a.toFixed(3)); this.fuss?.style.setProperty('--z-fuss', (this.schluss ? weich(0, 1, this.aus) : weich(.5, 1, a)).toFixed(3)); D?.durchlass(p); this.hand.style.opacity = v.toFixed(3); this.hand.style.setProperty('--heb', (this.eigen ? a : e).toFixed(3)); if (!this.feld || !this.r.auf) return; const F = this.feld;
    if (e > .9995 && !this.schluss) { if (this.hand.style.transform !== 'none') { this.hand.style.transform = 'none'; this.kasten.classList.add('z-steht'); } return; } this.kasten.classList.remove('z-steht'); const P = this.ecken(); if (!P) { this.hand.style.opacity = 0; return; }
    if (this.eigen && this.angekommen && !this.schluss && P.every((p, i) => Math.abs(p[0] - F.x - (i % 3 ? F.b : 0)) < .6 && Math.abs(p[1] - F.y - (i > 1 ? F.h : 0)) < .6)) { this.hand.style.transform = 'none'; this.kasten.classList.add('z-steht'); return; }      // liegt auf den Bildpunkt genau: ohne Matrix ist die Schrift am schaerfsten
    const Z = [[F.x, F.y], [F.x + F.b, F.y], [F.x + F.b, F.y + F.h], [F.x, F.y + F.h]]; this.hand.style.transform = eckmatrix(F.b, F.h, P.map((p, i) => [p[0] + (Z[i][0] - p[0]) * e, p[1] + (Z[i][1] - p[1]) * e]), F.x, F.y);
  }
}
return {NAH, eckmatrix, ebenenecken, Nahorte, Lauf, Buehne};
})();
const M15 = (() => {
const {RAD, Feder, Fahrt, achsen, sichtmatrix, klemme, weich, misch, abstand} = M6;
const LEHNE = { sitz: [.12, .035], monitor: [.045, .02], fenster: [.06, .03], gartentuer: [.06, .03], eng: [.026, .015] }, DREH = 1.7;      // Meter zur Seite und in der Hoehe bei Zeiger am Bildrand. Dicht vor einer Sache bleibt es bei der kleinen Bewegung, dort gilt ein einziges Bild
const TISCH = { x0: -1.55, x1: .60, y0: 1.16 };                // hier geht niemand hindurch. Gilt nur, solange welt.json keine masse.tisch hat
const hochkantBlick = welt => { const m = welt.geometrie.schirm?.mitte, s = welt.orte.stuhl; return { ...(m && s && { stuhl: Math.atan2(m[0] - s.pos[0], m[1] - s.pos[1]) * .68 }), ...(welt.orte.links && { links: (welt.orte.links.yaw + 5) * RAD }) }; };
const HOCHWINKEL = { links: 72 };
function kurve(von, punkte, nach) {
  const P = [von, ...punkte, nach].map(p => p.slice(0, 3)), L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + abstand(P[i - 1], P[i])); const laenge = L.at(-1) || 1, q = L.map(l => l / laenge), D = P.map((p, i) => p.map((x, k) => x - misch(P[0][k], P.at(-1)[k], q[i])));
  const m = D.map((d, i) => i && i < D.length - 1 ? d.map((_, k) => (D[i + 1][k] - D[i - 1][k]) / (q[i + 1] - q[i - 1])) : [0, 0, 0]);
  return { laenge, ab(s) { const e = s * s * s * (10 - 15 * s + 6 * s * s); let i = 0; while (i < q.length - 2 && e > q[i + 1]) i++; const h = q[i + 1] - q[i] || 1, t = klemme((e - q[i]) / h, 0, 1), t2 = t * t, t3 = t2 * t; return [0, 1, 2].map(k => (2 * t3 - 3 * t2 + 1) * D[i][k] + (t3 - 2 * t2 + t) * h * m[i][k] + (3 * t2 - 2 * t3) * D[i + 1][k] + (t3 - t2) * h * m[i + 1][k]); } };
}
class Kamera {
  constructor(orte, { ruhig = false, tisch } = {}) {
    this.tisch = tisch || TISCH; this.orte = { ...orte };           // dazu kommen zur Laufzeit die Plaetze dicht vor einem Gegenstand (nah.js)
    this.ruhig = ruhig; this.ort = null; this.fahrt = null; this.t = 0; this.zeit = 0; this.pos = [0, 0, 1.2]; this.v = [0, 0, 0, 0, 0]; this.a = [0, 0, 0, 0, 0]; this.basis = [0, 0, 1.2, 0, 0];
    this.nY = new Feder(0, 16); this.nP = new Feder(0, 16); this.zoom = new Feder(1, 11); this.fovBasis = new Feder(60, 4); this.pX = new Feder(0, 3.6); this.pY = new Feder(0, 3.6); this.lX = new Feder(LEHNE.sitz[0], 2.6); this.lY = new Feder(LEHNE.sitz[1], 2.6); this.maus = false; this.neigt = false; this.frei = new Feder(1, 7); this.vX = new Feder(0, 6); this.vY = new Feder(0, 6); this.unter = new Feder(0, 2.4); this.hoehe = 0;
    this.schritte = 0; this.gang = 0; this.genau = new Feder(0, 5); this.rahmenLog = new Feder(0, 4); this.ab = this.abAlt = [0, 0, 0]; this.zieht = false; this.seiten = 1.6; this.weg = 0; this.dauer = 1; this.zmax = 2.8;
  }
  ziel(ort) { const o = this.orte[ort], r = o.eigen && o.details?.length ? Math.PI : this.randwinkel(this.orte[ort].fov * RAD, o.pitch * RAD); return [...o.pos, klemme(this.seiten < .8 && this.hochkant?.[ort] !== undefined ? this.hochkant[ort] : o.yaw * RAD, -r, r), o.pitch * RAD]; }
  winkel(ort) { return this.seiten < .8 && this.hochkant && HOCHWINKEL[ort] || this.orte[ort].fov; }
  randwinkel(fov, pitch) { const t = Math.tan(this.fovAus(fov) / 2), n = Math.max(.25, Math.cos(pitch) - Math.abs(Math.sin(pitch)) * t); return Math.max(.35, 137 * RAD - Math.atan(t * this.seiten * (1 + Math.abs(this.vX.x)) / n)); }
  setze(ort) {                                                 // ohne Fahrt
    this.fahrt = null; this.ab = this.abAlt = [0, 0, 0]; this.genau.setze(this.orte[ort].rahmen ? 1 : 0); this.loese?.(false); this.loese = null; this.ort = ort; this.basis = this.ziel(ort); this.v = [0, 0, 0, 0, 0]; this.a = [0, 0, 0, 0, 0]; this.nY.setze(0); this.nP.setze(0); this.zoom.ziel = 1; this.zoom.setze(1); this.fovBasis.setze(this.winkel(ort)); this.schritt(0);
  }
  geheZu(ort, { dauer } = {}) {
    if (this.ort === ort && !this.fahrt) { this.nY.w = this.nP.w = 5; this.nY.ziel = this.nP.ziel = 0; this.zoom.ziel = 1; return Promise.resolve(true); }
    this.loese?.(false); const von = this.ort, z = this.ziel(ort);
    this.basis = this.basis.map((x, i) => x + (this.ab[i] || 0)); this.basis[3] += this.nY.x; this.basis[4] += this.nP.x; const v = this.v.map((x, i) => x + (this.abV?.[i] || 0)), a = this.a.slice(); this.ab = this.abAlt = [0, 0, 0]; this.abV = null; v[3] += this.nY.v; v[4] += this.nP.v; this.nY.setze(0); this.nP.setze(0); this.nY.w = this.nP.w = 14;
    const fest = this.orte[ort].weg?.length ? this.orte[ort].weg : von && this.orte[von]?.weg?.length ? this.orte[von].weg.slice().reverse() : null; this.kurve = fest ? kurve(this.basis, fest, z) : null;
    const d = this.kurve?.laenge || abstand(this.basis, z), w = Math.hypot(z[3] - this.basis[3], z[4] - this.basis[4]), T = (dauer || klemme(.9 + d * .85 + w * .5, 1.2, 3.6)) * (this.ruhig ? 1.35 : 1);
    this.fahrt = new Fahrt(this.basis, v, a, z, T); this.t = 0; this.weg = d; this.dauer = T; this.ort = ort; this.von = von; this.zoom.ziel = 1; this.fovBasis.ziel = this.winkel(ort); this.fovBasis.w = klemme(6.5 / T, 1.4, 5);
    const s = [ort, von].map(n => this.orte[n]).find(o => o?.eng), sf = s && achsen(s.yaw * RAD, s.pitch * RAD).f; this.folgt = s ? { p: s.pos.map((x, i) => x + sf[i] * (s.fokus || s.abstand || .5)), hin: s === this.orte[ort] } : null;
    if (this.folgt) { const e = 1e-3, a0 = this.folge(this.fahrt.bei(0)), a1 = this.folge(this.fahrt.bei(e)); this.folgt.rest = [a0, (a1 - a0) / e]; }
    this.bogen = 0; const eng = this.orte[ort].eigen || this.kurve; const U = this.tisch, sued = U.y0 - .08; const ueber = p => p[0] > U.x0 && p[0] < U.x1 && p[1] > sued; if (!eng && !ueber(this.basis) && !ueber(z)) for (let q = .1; q < 1; q += .1) { const x = this.basis[0] + (z[0] - this.basis[0]) * q, y = this.basis[1] + (z[1] - this.basis[1]) * q; if (x > U.x0 && x < U.x1 && y > sued) this.bogen = Math.max(this.bogen, (y - sued + .08) / Math.pow(4 * q * (1 - q), 3)); } this.bogen = Math.min(this.bogen, 1.1);
    return new Promise(ja => { this.loese = ja; });
  }
  folge(q, ab = [0, 0, 0]) { const F = this.folgt, d = F.p.map((x, i) => x - q.p[i] - ab[i]), w = F.hin ? weich(0, .45, q.s) : 1 - weich(.25, .8, q.s); return (Math.atan2(d[2], Math.hypot(d[0], d[1])) - q.p[4]) * w; }
  ziehe(dx, dy, h) { const k = 2 * Math.tan(this.fov / 2) / h; this.nY.w = this.nP.w = 26; this.nY.ziel -= dx * k / Math.max(.35, Math.cos(this.pitch)); this.nP.ziel += dy * k; this.zieht = true; this.begrenze(.12); if (!this.maus && !this.neigt) { this.pX.ziel = klemme(this.pX.ziel - dx / h * 1.5, -1, 1); this.pY.ziel = klemme(this.pY.ziel + dy / h * 1.2, -1, 1); } }      // der Finger zieht den Kopf mit
  lasse(vx, vy, h) { const k = 2 * Math.tan(this.fov / 2) / h, s = .22; this.zieht = false; this.nY.w = this.nP.w = 6.5; this.nY.ziel = this.nY.x - vx * k * s; this.nP.ziel = this.nP.x + vy * k * s; this.begrenze(0); if (!this.maus && !this.neigt) this.pX.ziel = this.pY.ziel = 0; }
  drehe(dy, dp, w = 7) { this.nY.w = this.nP.w = w; this.nY.ziel += dy; this.nP.ziel += dp; this.begrenze(0); }
  schaue(punkt) {                                              // weich zu einem Weltpunkt drehen; Rueckgabe: noetiger Winkel zur Seite, falls der Blick dorthin gesperrt ist
    const z = this.fahrt ? this.ziel(this.ort) : this.basis, d = punkt.map((v, i) => v - z[i]), y = Math.atan2(d[0], d[1]), p = Math.atan2(d[2], Math.hypot(d[0], d[1])); this.nY.w = this.nP.w = 5; this.nY.ziel = y - z[3]; this.nP.ziel = klemme(p, -.9, .6) - z[4]; this.begrenze(0); return y;
  }
  sieht(p) { const z = this.fahrt ? this.ziel(this.ort) : this.basis, [a, b] = this.grenzen(), y = Math.atan2(p[0] - z[0], p[1] - z[1]), h = Math.atan(Math.tan(this.fovRoh() / 2) * this.seiten) * .8; return y > a - h && y < b + h; }      // laesst sich der Punkt von hier aus ins Bild drehen?
  zoome(f, nx = 0, ny = 0) {
    const alt = this.zoom.ziel, will = alt * f, neu = klemme(will, 1, this.zmax); this.wunsch = will > this.zmax && f > 1 ? { z: Math.min(will, 2.8), nx, ny, bis: 1.6 } : null; if (neu === alt) return; const t0 = Math.tan(this.fovRoh() / 2); this.zoom.ziel = neu;   // Punkt unter dem Zeiger bleibt stehen
    const w = z => [Math.atan((nx - this.vX.x) * t0 * this.seiten / z), Math.atan((ny - this.vY.x - this.unter.x) * t0 / z)], a = w(alt), b = w(neu); this.nY.w = this.nP.w = 11; this.nY.ziel += a[0] - b[0]; this.nP.ziel += a[1] - b[1]; this.begrenze(0);
  }
  zeiger(nx, ny) { if (nx || ny) this.maus = true; this.pX.ziel = klemme(nx, -1, 1); this.pY.ziel = klemme(ny, -1, 1); }
  neige(x, y) { this.neigt = true; if (!this.maus) { this.pX.ziel = klemme(x, -1, 1); this.pY.ziel = klemme(y, -1, 1); } }      // Handy gekippt
  amRand() { const [a, b] = this.grenzen(), y = (this.fahrt ? this.ziel(this.ort) : this.basis)[3] + this.nY.ziel; return y < a + .03 ? -1 : y > b - .03 ? 1 : 0; }      // -1: weiter nach links geht es nicht, 1: nach rechts
  grenzen() {
    const o = this.orte[this.ort], t = Math.tan(this.fov / 2), n = Math.max(.25, Math.cos(this.pitch) - Math.abs(Math.sin(this.pitch)) * t), y0 = o.yaw * RAD, p0 = o.pitch * RAD; if (o.eng) return [y0 - .09, y0 + .09, p0 - .06, p0 + .06];
    const rand = v => Math.max(.35, 137 * RAD - Math.atan(t * this.seiten * Math.max(.1, 1 + v) / n)), mehr = 23 * RAD;
    let a = Math.max(-rand(this.vX.x), Math.min(o.yawgrenze[0] * RAD - mehr, y0)), b = Math.min(rand(-this.vX.x), Math.max(o.yawgrenze[1] * RAD + mehr, y0)); if (a > b) a = b = (a + b) / 2;
    return [a, b, Math.min(o.pitchgrenze[0] * RAD, p0), Math.max(o.pitchgrenze[1] * RAD, p0)];
  }
  begrenze(gummi) {
    const [a, b, c, d] = this.grenzen(), z = this.fahrt ? this.ziel(this.ort) : this.basis, g = (x, u, o) => x < u ? u - gummi * (1 - Math.exp((x - u) / .3)) : x > o ? o + gummi * (1 - Math.exp((o - x) / .3)) : x;
    this.nY.ziel = g(z[3] + this.nY.ziel, a, b) - z[3]; this.nP.ziel = g(z[4] + this.nP.ziel, c, d) - z[4];
  }
  fovRoh() { const f = this.fovAus(this.fovBasis.x * RAD), g = this.genau.x; return g > .0001 && this.rahmenTan ? 2 * Math.atan(Math.exp(misch(Math.log(Math.tan(f / 2)), Math.log(this.rahmenTan), g))) : f; }
  fovAus(f) { const quer = .50 * f + 13 * RAD, t = Math.tan(f / 2), s = this.seiten; return 2 * Math.atan(klemme(Math.max(t, Math.tan(quer / 2) / s), 0, Math.min(Math.tan(42 * RAD + Math.max(0, f - 62 * RAD) * .3), 1.45 / Math.max(s, .01) + (s < 1 ? 9 : 0)))); }
  schritt(dt) {
    this.zeit += dt; const b = this.basis; let tempo = 0;
    if (this.fahrt) {
      this.t += dt; const q = this.fahrt.bei(this.t); this.basis = q.p; this.v = q.v; this.a = q.a; tempo = Math.hypot(q.v[0], q.v[1]);
      this.ab = this.kurve ? this.kurve.ab(q.s) : [0, this.bogen ? -Math.pow(4 * q.s * (1 - q.s), 3) * this.bogen : 0, 0]; if (this.folgt) { const [r, k] = this.folgt.rest; this.ab = [...this.ab, 0, this.folge(q, this.ab) - (r + k * this.t) * (1 - weich(0, .6, q.s))]; }
      if (dt) this.abV = this.ab.map((x, i) => (x - (this.abAlt[i] || 0)) / dt); this.abAlt = this.ab;
      if (q.s >= 1) { this.fahrt = null; this.ab = this.abAlt = [0, 0, 0]; this.abV = null; const f = this.loese; this.loese = null; f?.(true); }
    }
    const R = this.orte[this.ort]?.rahmen; if (R) { const l = Math.log(R); if (!this.rahmenTan || this.genau.x < .02) this.rahmenLog.setze(l); else { this.rahmenLog.ziel = l; this.rahmenLog.schritt(dt); } this.rahmenTan = Math.exp(this.rahmenLog.x); } this.genau.ziel = R ? 1 : 0; this.genau.w = this.fahrt ? klemme(7 / this.dauer, 2, 6) : 6;
    for (const f of [this.nY, this.nP, this.zoom, this.fovBasis, this.pX, this.pY, this.lX, this.lY, this.frei, this.vX, this.vY, this.genau]) f.schritt(dt);
    this.unter.ziel = this.ort === 'stuhl' && this.hoehe && this.seiten > 1 ? -2 * Math.max(0, 53 - .0573 * this.hoehe) / this.hoehe : 0; this.unter.w = this.fahrt ? klemme(7 / this.dauer, 2, 6) : 2.4; this.unter.schritt(dt);
    const wu = this.wunsch; if (wu) { if ((wu.bis -= dt) < 0 || this.fahrt || this.zieht) this.wunsch = null; else if (this.zmax > this.zoom.ziel + .02) { this.zoome(wu.z / this.zoom.ziel, wu.nx, wu.ny); if (this.wunsch) this.wunsch.bis = wu.bis; } }      // die feinste Stufe kommt eben an: weiter heran, soweit gewuenscht
    if (!this.zieht) this.begrenze(0); if (this.zoom.ziel > this.zmax * 1.12) this.zoom.ziel = this.zmax * 1.12;      // aus dem fein gerechneten Ausschnitt herausgeschwenkt: sacht zurueck, bis es wieder scharf ist
    const o = this.orte[this.ort], M = o?.lehne ? [o.lehne, o.lehne * .3] : LEHNE[this.ort] || (o?.eng ? LEHNE.eng : LEHNE.sitz); this.lX.ziel = M[0]; this.lY.ziel = M[1];
    const z = this.zoom.x, k = this.frei.x * (this.ruhig ? .0 : 1); this.yaw = this.basis[3] + this.nY.x; this.pitch = this.basis[4] + (this.ab[4] || 0) + this.nP.x; this.fov = 2 * Math.atan(Math.tan(this.fovRoh() / 2) / z);
    const gang = this.gang += ((this.ruhig ? 0 : weich(.12, .55, tempo) * weich(.25, .7, this.weg)) - this.gang) * (1 - Math.exp(-dt * 9)); this.schritte += dt * klemme(tempo / .62, 0, 2.1) * Math.PI; const auf = -Math.abs(Math.sin(this.schritte)) * .016 * gang, seit = Math.sin(this.schritte) * .007 * gang;
    const t = this.zeit, sx = this.pX.x * this.lX.x * k / z, sy = this.pY.x * this.lY.x * k / z, px = sx + Math.sin(t * .47) * .0012 * k + Math.sin(t * .23 + 1) * .0010 * k, py = sy + Math.sin(t * .83 + 2) * .0014 * k, dreh = weich(.03, .08, this.lX.x), wx = misch(this.pX.x * .012 * k, -Math.atan(sx / DREH), dreh), wy = misch(this.pY.x * .008 * k, -Math.atan(sy / DREH), dreh);
    this.roll = seit * .35; const a = this.achse = achsen(this.yaw + wx + Math.sin(t * .31) * .0008 * k, this.pitch + wy + Math.sin(t * .39 + 3) * .0007 * k, this.roll);
    this.pos = [0, 1, 2].map(i => this.basis[i] + this.ab[i] + a.r[i] * (px + seit) + a.u[i] * py); this.pos[2] += auf; this.tempo = tempo; return b;
  }
  blick(seiten) { this.seiten = seiten; const ver = [this.vX.x, this.vY.x + this.unter.x]; return { pos: this.pos, achsen: this.achse, f: this.achse.f, fov: this.fov, seiten, versatz: ver, ort: this.ort, m: sichtmatrix(this.pos, this.achse, this.fov, seiten, .03, 140, ...ver) }; }
  strahl(nx, ny) { const t = Math.tan(this.fov / 2), a = (nx - this.vX.x) * t * this.seiten, b = (ny - this.vY.x - this.unter.x) * t, { r, u, f } = this.achse; return [0, 1, 2].map(i => f[i] + r[i] * a + u[i] * b); }
}
return {hochkantBlick, Kamera};
})();
const M16 = (() => {
const {textur} = M3;
const N = 9;
class Treffer {
  constructor(gl, welt) {
    this.gl = gl; this.welt = welt; this.fbo = gl.createFramebuffer(); this.t = textur(gl, gl.TEXTURE_2D, { min: gl.NEAREST, mag: gl.NEAREST }); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, N, N);
    this.d = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, this.d); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, N, N); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.t, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, this.d); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    const frage = () => ({ pbo: gl.createBuffer(), offen: null }); this.puffer = new Uint8Array(N * N * 4); this.zeigerfrage = frage(); this.punktfrage = frage(); this.id = 0;
  }
  zeichne(blick, nx, ny, radius, b, h) {                        // Ausschnitt um (nx, ny) auf N x N Punkte vergroessern. radius in Bildpunkten
    const gl = this.gl, m = new Float32Array(blick.m), sx = b / (2 * radius), sy = h / (2 * radius);
    for (let i = 0; i < 4; i++) { m[i * 4] = (m[i * 4] - nx * m[i * 4 + 3]) * sx; m[i * 4 + 1] = (m[i * 4 + 1] - ny * m[i * 4 + 3]) * sy; }
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo); gl.viewport(0, 0, N, N); gl.clearColor(0, 0, 0, 0); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); this.welt.zeichneKennung({ ...blick, m });
  }
  werte(p, nurMitte) {                                         // naechstgelegener anklickbarer Punkt zur Mitte
    let best = 0, bd = 1e9; const c = (N - 1) / 2, mitte = (c * N + c) * 4;
    if (nurMitte) return p[mitte];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const id = p[(y * N + x) * 4]; if (!id || !this.kann(id)) continue; const d = Math.hypot(x - c, y - c); if (d < bd) { bd = d; best = id; } }
    return best || p[mitte];
  }
  kann() { return true; }
  karte(blick, b, h) {
    const gl = this.gl; if (!this.gross || this.gross.b !== b || this.gross.h !== h) {
      const q = this.gross || { fbo: gl.createFramebuffer() }; if (q.t) { gl.deleteTexture(q.t); gl.deleteRenderbuffer(q.d); } q.t = textur(gl, gl.TEXTURE_2D, { min: gl.NEAREST, mag: gl.NEAREST }); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, b, h); q.d = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, q.d); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, b, h);
      gl.bindFramebuffer(gl.FRAMEBUFFER, q.fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, q.t, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, q.d); q.b = b; q.h = h; this.gross = q;
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.gross.fbo); gl.viewport(0, 0, b, h); gl.clearColor(0, 0, 0, 0); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); this.welt.zeichneKennung(blick); const p = new Uint8Array(b * h * 4); gl.readPixels(0, 0, b, h, gl.RGBA, gl.UNSIGNED_BYTE, p); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    const k = new Uint8Array(b * h); for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) k[y * b + x] = p[((h - 1 - y) * b + x) * 4]; return k;
  }
  sofort(blick, nx, ny, radius, b, h) { const gl = this.gl; this.zeichne(blick, nx, ny, radius, b, h); gl.readPixels(0, 0, N, N, gl.RGBA, gl.UNSIGNED_BYTE, this.puffer); gl.bindFramebuffer(gl.FRAMEBUFFER, null); return this.werte(this.puffer); }
  stelle(f, blick, nx, ny, radius, b, h) { const gl = this.gl; this.zeichne(blick, nx, ny, radius, b, h); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, f.pbo); gl.bufferData(gl.PIXEL_PACK_BUFFER, N * N * 4, gl.STREAM_READ); gl.readPixels(0, 0, N, N, gl.RGBA, gl.UNSIGNED_BYTE, 0); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); f.offen = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); }
  hole(f) {                                                    // true: this.puffer ist neu
    const gl = this.gl, s = gl.clientWaitSync(f.offen, 0, 0); if (s === gl.TIMEOUT_EXPIRED) return false; gl.deleteSync(f.offen); f.offen = null; if (s === gl.WAIT_FAILED) return false;
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER, f.pbo); gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, this.puffer); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); return true;
  }
  schwebe(blick, nx, ny, radius, b, h) {                       // Ergebnis steht spaeter in this.id
    const f = this.zeigerfrage; if (f.offen) { if (this.hole(f)) this.id = this.werte(this.puffer); else if (f.offen) return this.id; }
    if (nx === null) { this.id = 0; return 0; } this.stelle(f, blick, nx, ny, radius, b, h); return this.id;
  }
  abstandBei(blick, nx, ny, b, h, antwort) { const f = this.punktfrage; if (f.offen) return false; f.antwort = antwort; this.stelle(f, blick, nx, ny, 4.5, b, h); return true; }
  antworte() { const f = this.punktfrage; if (!f.offen || !this.hole(f)) return !f.offen; const i = ((N * N) >> 1) * 4, q = this.puffer; f.antwort((q[i + 1] + q[i + 2] / 255) / 21); return true; }      // true: frei fuer die naechste Frage
}
return {Treffer};
})();
const M17 = (() => {
const {programm, textur, VOLL_VS} = M3;
const {TONWERT, KODIERUNG} = M7;
const {STREU, STAFFEL} = M10;
const {mal4, umkehr4, klemme} = M6;
class Bild {
  constructor(gl, { proben = 4, hof = 6, grenze = 5.6e6, schwach = false } = {}) {
    this.gl = gl; this.float = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float')); this.proben0 = this.float ? Math.min(proben, gl.getParameter(gl.MAX_SAMPLES)) : 0; this.proben = this.proben0; this.grenze = grenze; this.schwach = schwach;
    this.stufen = this.float ? hof : 0; this.fbo = gl.createFramebuffer(); this.fbo2 = gl.createFramebuffer(); this.msfbo = gl.createFramebuffer(); this.b = this.h = 0; this.hof = []; this.anteil = 1; this.bytes = 0;
    this.runter = programm(gl, VOLL_VS, `precision highp float; uniform sampler2D uT; uniform vec2 uP, uTeil; uniform float uErst; in vec2 vUV; out vec4 aus;
      vec3 s(vec2 o){ vec3 c = min(texture(uT, min((vUV + o*uP) * uTeil, uTeil - .5*uP*uTeil)).rgb, vec3(60.)); if (uErst > 0.) { float l = max(c.r, max(c.g, c.b)) * uErst; c *= smoothstep(1.3, 4.5, l) / (1. + .04 * l); } return c; }
      void main(){ vec3 a = s(vec2(0)), e = s(vec2(-1,-1)) + s(vec2(1,-1)) + s(vec2(-1,1)) + s(vec2(1,1)), f = s(vec2(-2,0)) + s(vec2(2,0)) + s(vec2(0,-2)) + s(vec2(0,2)), g = s(vec2(-2,-2)) + s(vec2(2,-2)) + s(vec2(-2,2)) + s(vec2(2,2));
        aus = vec4(a*.125 + e*.125 + f*.0625 + g*.03125, 1.); }`, 'runter');
    this.rauf = programm(gl, VOLL_VS, `precision highp float; uniform sampler2D uT; uniform vec2 uP; uniform float uW; in vec2 vUV; out vec4 aus;
      vec3 s(vec2 o){ return texture(uT, vUV + o*uP).rgb; }
      void main(){ aus = vec4((s(vec2(0))*4. + 2.*(s(vec2(-1,0)) + s(vec2(1,0)) + s(vec2(0,-1)) + s(vec2(0,1))) + s(vec2(-1,-1)) + s(vec2(1,-1)) + s(vec2(-1,1)) + s(vec2(1,1))) / 16. * uW, 1.); }`, 'rauf');
    this.zug = programm(gl, VOLL_VS, `precision highp float; precision highp int; uniform sampler2D uT; uniform highp sampler2D uZ; uniform mat4 uVon; uniform vec2 uTeil, uMass; uniform float uMess, uTakt; uniform int uN; in vec2 vUV; out vec4 aus; ${STAFFEL}
      vec2 weg(vec2 p){ float z = texture(uZ, p * uTeil).r; vec4 q = uVon * vec4(vec3(p, z) * 2. - 1., 1.); return (p - (q.xy / q.w * .5 + .5)) * uMess; }
      void main(){
        vec2 w = weg(vUV); vec2 g = w * uMass; float l = length(g), m = .035 * uMass.y; if (l > m) { w *= m / l; l = m; }
        vec4 c = texture(uT, vUV * uTeil); if (l < .7) { aus = c; return; }
        float r = staffel(gl_FragCoord.xy, uTakt) - .5; vec4 s = vec4(0.); vec2 rand = .5 / uMass;
        for (int i = 0; i < uN; i++) { vec2 p = clamp(vUV + w * ((float(i) + .5 + r) / float(uN) - .5), rand, 1. - rand); s += min(texture(uT, p * uTeil), vec4(24.)); }
        aus = mix(c, s / float(uN), smoothstep(.7, 1.6, l));
      }`, 'zug');
    this.linse = programm(gl, VOLL_VS, `precision highp float; precision highp int; uniform sampler2D uT; uniform highp sampler2D uZ; uniform vec2 uTeil, uMass; uniform vec4 uOptik; uniform float uGrenze, uTakt; uniform int uN; in vec2 vUV; out vec4 aus; ${STAFFEL}
      float kreis(vec2 p){ float z = texture(uZ, p * uTeil).r; float t = uOptik.x / (uOptik.y - z); return clamp((1. / uOptik.z - 1. / t) * uOptik.w, -uGrenze, uGrenze); }   // > 0: hinter der Schaerfe
      void main(){
        float k = kreis(vUV); vec4 c = texture(uT, vUV * uTeil), s = c; float w = 1., r0 = staffel(gl_FragCoord.xy, uTakt), R = uGrenze; vec2 rand = .5 / uMass;
        for (int i = 0; i < uN; i++) {
          float f = (float(i) + r0) / float(uN), r = sqrt(f) * R, a = float(i) * 2.399963 + r0 * 6.283; vec2 p = clamp(vUV + vec2(cos(a), sin(a)) * r / uMass, rand, 1. - rand);
          float q = kreis(p), b = q > k ? min(q, abs(k) + .6) : abs(q), g = smoothstep(r - .7, r + .7, abs(b)) / max(b * b, 1.);
          vec4 v = min(texture(uT, p * uTeil), vec4(24.)); s += v * g; w += g;
        }
        aus = s / w;
      }`, 'linse');
    this.ende = programm(gl, VOLL_VS, `precision highp float; precision highp int; uniform sampler2D uT, uHof, uAltT; uniform float uBelichtung, uHofstaerke, uZeit, uAlt, uKorn, uKlar, uFugen; uniform vec2 uMass, uTeil, uFeld; in vec2 vUV; out vec4 aus;
      ${TONWERT} ${KODIERUNG}
      ${STREU}
      vec3 fuge(vec4 c, ivec2 m){
        if (uFugen < .5 || c.a >= .995) return c.rgb; if (c.a > .2) return c.rgb / c.a; ivec2 hi = ivec2(uTeil * uFeld + .5) - 1;
        for (int r = 1; r <= 14; r++) { vec4 s = vec4(0.); for (int i = 0; i < 8; i++) { ivec2 o = ivec2[8](ivec2(1,0), ivec2(-1,0), ivec2(0,1), ivec2(0,-1), ivec2(1,1), ivec2(-1,-1), ivec2(1,-1), ivec2(-1,1))[i]; s += min(texelFetch(uT, clamp(m + o * r, ivec2(0), hi), 0), vec4(24.)); } if (s.a > .9) return s.rgb / s.a; }
        return c.rgb; }
      vec3 hole(vec2 uv){                                                                                                             // Catmull-Rom beim Hochziehen, sonst Punkt auf Punkt
        if (uKlar < .5) return fuge(texelFetch(uT, ivec2(gl_FragCoord.xy), 0), ivec2(gl_FragCoord.xy));
        vec2 p = uv * uTeil * uFeld, m = floor(p - .5) + .5, f = p - m, a = f*(-.5 + f*(1. - .5*f)), b = 1. + f*f*(-2.5 + 1.5*f), c = f*(.5 + f*(2. - 1.5*f)), d = f*f*(-.5 + .5*f), e = b + c;
        vec2 hi = uTeil * uFeld - .5, u0 = clamp(m - 1., vec2(.5), hi) / uFeld, u1 = clamp(m + c/e, vec2(.5), hi) / uFeld, u2 = clamp(m + 2., vec2(.5), hi) / uFeld;
        vec4 s = texture(uT, vec2(u1.x, u0.y))*e.x*a.y + texture(uT, vec2(u0.x, u1.y))*a.x*e.y + texture(uT, u1)*e.x*e.y + texture(uT, vec2(u2.x, u1.y))*d.x*e.y + texture(uT, vec2(u1.x, u2.y))*e.x*d.y;
        return fuge(max(s / (e.x*a.y + a.x*e.y + e.x*e.y + d.x*e.y + e.x*d.y), 0.), ivec2(p));
      }
      void main(){
        vec3 c = hole(vUV); ${this.float ? '' : 'c = dekodiere(c);'}
        if (uHofstaerke > 0.) c += texture(uHof, vUV).rgb * uHofstaerke;
        vec2 m = (vUV - .5) * vec2(min(uMass.x / uMass.y, 1.8), 1.); c *= 1. - .05 * smoothstep(.12, 1.25, dot(m, m) * 1.6);      // nur ein Hauch: Das freigegebene Bild hat keinen Randabfall
       
        vec3 a = agx(c * uBelichtung);
        if (uAlt > 0.) a = mix(a, texture(uAltT, vUV).rgb, uAlt);
        float l = dot(a, vec3(.3, .59, .11)), s = floor(uZeit * 24.); vec2 px = gl_FragCoord.xy;                                       // Korn 24 mal je Sekunde neu
        a += (dreieck(px, s) * .7 + .3 * dreieck(px * .5, s + 32768.)) * uKorn * (.45 + 1.1 * sqrt(l) * (1. - l)) + (zufall(px, 65536.) - .5) / 255.;
        aus = vec4(a, 1.);
      }`, 'ende');
    this.altT = null; this.alt = 0; this.belichtung = 1; this.hofstaerke = .05; this.korn = .015; this.fugen = false; this.takt = 0; this.vorher = null;
    this.uhrExt = gl.getExtension('EXT_disjoint_timer_query_webgl2'); this.uhren = []; this.gpuMs = 0;      // echte Rechenzeit der Grafikkarte, wo der Browser sie verraet
  }
  groesse(b, h) {                                              // b, h: Zeichenflaeche. Die Zielbilder sind hoechstens grenze Bildpunkte gross
    if (b === this.b && h === this.h) return; const gl = this.gl; this.b = b; this.h = h; const k = Math.min(1, Math.sqrt(this.grenze / (b * h))), B = this.fb = Math.max(2, Math.round(b * k)), H = this.fh = Math.max(2, Math.round(h * k)), f = this.float ? gl.RGBA16F : gl.RGBA8, p = this.float ? 8 : 4;
    this.proben = B * H > (this.schwach ? 1.3e6 : 4.3e6) ? Math.min(this.proben0, 2) : this.proben0;
    [this.t, this.t2, this.z, ...this.hof.map(x => x.t)].forEach(x => gl.deleteTexture(x || null)); [this.msf, this.msd].forEach(x => gl.deleteRenderbuffer(x || null)); this.hof.forEach(x => gl.deleteFramebuffer(x.fb)); this.t2 = this.msf = this.msd = null; this.vorher = null;
    this.t = textur(gl, gl.TEXTURE_2D); gl.texStorage2D(gl.TEXTURE_2D, 1, f, B, H); this.z = textur(gl, gl.TEXTURE_2D, { min: gl.NEAREST, mag: gl.NEAREST }); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, B, H); this.bytes = B * H * (p + 4);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.t, 0); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.z, 0);
    if (this.proben > 1) {
      const n = this.proben; this.msf = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, this.msf); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, f, B, H);
      this.msd = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, this.msd); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.DEPTH_COMPONENT24, B, H); this.bytes += B * H * n * (p + 4);
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.msfbo); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, this.msf); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, this.msd);
    }
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE && this.float && !gl.isContextLost()) { this.proben0 = 0; this.b = 0; if (this.versucht) throw new Error('Zielbild unvollstaendig'); this.versucht = true; return this.groesse(b, h); }
    this.hof = []; let x = B, y = H; for (let i = 0; i < this.stufen; i++) { x = Math.max(2, x >> 1); y = Math.max(2, y >> 1); const t = textur(gl, gl.TEXTURE_2D); gl.texStorage2D(gl.TEXTURE_2D, 1, f, x, y); this.bytes += x * y * p; const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); this.hof.push({ t, fb, b: x, h: y }); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  zweites() {                                                  // zweites Zielbild erst, wenn eine Linse gebraucht wird
    if (this.t2) return; const gl = this.gl, f = this.float ? gl.RGBA16F : gl.RGBA8; gl.activeTexture(gl.TEXTURE0); this.t2 = textur(gl, gl.TEXTURE_2D); gl.texStorage2D(gl.TEXTURE_2D, 1, f, this.fb, this.fh); this.bytes += this.fb * this.fh * (this.float ? 8 : 4);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo2); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.t2, 0);
  }
  get rb() { return Math.max(2, Math.min(this.fb, Math.round(this.fb * this.anteil))); }
  get rh() { return Math.max(2, Math.min(this.fh, Math.round(this.fh * this.anteil))); }
  beginne() {
    const gl = this.gl, e = this.uhrExt; if (e && this.uhren.length < 3 && !this.misst) { const q = gl.createQuery(); gl.beginQuery(e.TIME_ELAPSED_EXT, q); this.misst = q; }
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.proben > 1 ? this.msfbo : this.fbo); gl.viewport(0, 0, this.rb, this.rh); gl.clearColor(0, 0, 0, 0); gl.clearDepth(1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  }
  uhrLesen() {
    const gl = this.gl, e = this.uhrExt; if (!e) return; if (this.misst) { gl.endQuery(e.TIME_ELAPSED_EXT); this.uhren.push(this.misst); this.misst = null; }
    while (this.uhren.length && gl.getQueryParameter(this.uhren[0], gl.QUERY_RESULT_AVAILABLE)) { const q = this.uhren.shift(); if (!gl.getParameter(e.GPU_DISJOINT_EXT)) { const ms = gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6; if (ms > 0) { this.gpuMs = ms; this.gemessen?.(ms); } } gl.deleteQuery(q); }
  }
  entwickle(dt, zeit, blick, linse = {}) {
    this.gl.colorMask(true, true, true, true); const gl = this.gl, rb = this.rb, rh = this.rh, teil = [rb / this.fb, rh / this.fh]; this.takt = (this.takt + 1) % 64; let von = null;
    if (blick && linse.mess > 0 && this.vorher) { const M = mal4(this.vorher, umkehr4(blick.m)); let g = 0; for (const [x, y, z] of [[0, 0, .95], [.9, .9, .94], [-.9, -.9, .94], [.9, -.9, .98]]) { const w = M[3] * x + M[7] * y + M[11] * z + M[15]; g = Math.max(g, Math.hypot(((M[0] * x + M[4] * y + M[8] * z + M[12]) / w - x) * rb, ((M[1] * x + M[5] * y + M[9] * z + M[13]) / w - y) * rh) / 2); } if (g * linse.mess > .5) von = new Float32Array(M); }
    if (blick) this.vorher = Float64Array.from(blick.m); const R = (linse.blende || 0) * rh / 1000, tief = !von && R > .8;
    if (this.proben > 1) { gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.msfbo); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, this.fbo); gl.blitFramebuffer(0, 0, rb, rh, 0, 0, rb, rh, gl.COLOR_BUFFER_BIT | (von || tief ? gl.DEPTH_BUFFER_BIT : 0), gl.NEAREST); gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT]); }
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.bindVertexArray(null); let bild = this.t;
    if (von || tief) {
      this.zweites(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo2); gl.viewport(0, 0, rb, rh); const p = von ? this.zug : this.linse;
      p.an().tex('uT', 0, gl.TEXTURE_2D, this.t).tex('uZ', 1, gl.TEXTURE_2D, this.z).f('uTeil', ...teil).f('uMass', rb, rh).f('uTakt', this.takt);
      if (von) p.m4('uVon', von).f('uMess', linse.mess).i('uN', this.schwach ? 6 : 12);
      else { const n = .03, f = 140, A = f * n / (f - n), B = f / (f - n); p.f('uOptik', A, B, linse.fokus, R * linse.fokus * 1.6).f('uGrenze', R).i('uN', this.schwach ? 14 : 30); }      // t = A / (B - z)
      gl.drawArrays(gl.TRIANGLES, 0, 3); bild = this.t2;
    }
    if (this.hof.length) {
      let q = { t: bild, b: rb, h: rh }; this.runter.an();
      this.hof.forEach((z, i) => { gl.bindFramebuffer(gl.FRAMEBUFFER, z.fb); gl.viewport(0, 0, z.b, z.h); this.runter.tex('uT', 0, gl.TEXTURE_2D, q.t).f('uP', 1 / q.b, 1 / q.h).f('uTeil', ...(i ? [1, 1] : teil)).f('uErst', i ? 0 : this.belichtung); gl.drawArrays(gl.TRIANGLES, 0, 3); q = z; });
      this.rauf.an(); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
      for (let i = this.hof.length - 2; i >= 0; i--) { const z = this.hof[i], a = this.hof[i + 1]; gl.bindFramebuffer(gl.FRAMEBUFFER, z.fb); gl.viewport(0, 0, z.b, z.h); this.rauf.tex('uT', 0, gl.TEXTURE_2D, a.t).f('uP', 1 / a.b, 1 / a.h).f('uW', .82); gl.drawArrays(gl.TRIANGLES, 0, 3); }
      gl.disable(gl.BLEND);
    }
    if (this.alt > 0) this.alt = Math.max(0, this.alt - dt / .55);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.b, this.h);
    this.ende.an().tex('uT', 0, gl.TEXTURE_2D, bild).tex('uHof', 1, gl.TEXTURE_2D, this.hof[0]?.t || bild).tex('uAltT', 2, gl.TEXTURE_2D, this.altT || bild).f('uTeil', ...teil).f('uFeld', this.fb, this.fh).f('uKlar', rb === this.b && rh === this.h ? 0 : 1)
      .f('uBelichtung', this.belichtung).f('uHofstaerke', this.hof.length ? this.hofstaerke : 0).f('uZeit', zeit % 1000).f('uAlt', this.altT ? this.alt * this.alt * (3 - 2 * this.alt) : 0).f('uKorn', this.korn).f('uMass', this.b, this.h).f('uFugen', this.fugen ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3); this.uhrLesen();
    if (this.merken) { this.merken = false; if (!this.altT) this.altT = textur(gl, gl.TEXTURE_2D); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.altT); gl.copyTexImage2D(gl.TEXTURE_2D, 0, gl.RGB, 0, 0, this.b, this.h, 0); const f = this.nachMerken; this.nachMerken = null; f?.(); this.alt = 1; this.vorher = null; }
  }
  ueberblende(f) { if (this.nachMerken) { const g = this.nachMerken; this.nachMerken = () => { g(); f(); }; } else { this.merken = true; this.nachMerken = f; } }
}
return {Bild};
})();
const M18 = (() => {
const {Feder, klemme, weich, achsen, RAD} = M6;
const STUFEN = { stuhl: .85, links: .80, rechts: 1.1, regal: 1.1, monitor: .72, tower: .62, spieler: .65, spieler: .65, fenster: 0, gartentuer: .12 }, SONST = .75, AUF = 1.15;      // im Bau heissen einige Standpunkte anders
const X = 11, Y = 7;                                            // so viele Blickstrahlen tasten das Bild ab
const ANTEIL = { lampe: .36, aussen: .56, projektor: .24, regal: .10, rest: .08 };      // was die Lichtgruppen im Mittel zur Helligkeit des Zimmers beitragen, gemessen an den gerechneten Bildern
class Auge {
  constructor(daten) { const M = daten.masse || {}; this.daten = daten; this.tore = [M.fenster, M.gartentuer].filter(Boolean); this.stufe = new Feder(STUFEN.stuhl, 2); this.weit = new Feder(1, 1.5); this.merk = {}; }
  garten(p, A, t, seiten) {
    let g = 0, n = 0; for (let j = 0; j < Y; j++) for (let i = 0; i < X; i++) {
      const x = (i + .5) / X * 2 - 1, y = (j + .5) / Y * 2 - 1, w = Math.exp(-1.2 * (x * x + y * y)), [dx, dy, dz] = [0, 1, 2].map(k => A.f[k] + A.r[k] * x * t * seiten + A.u[k] * y * t); n += w; if (dy <= .02) continue; let q = 0;
      for (const o of this.tore) { let e = 1; for (const s of [Math.max(0, (o.y0 - p[1]) / dy), Math.max(.01, (o.y1 - p[1]) / dy)]) { const u = p[0] + dx * s, v = p[2] + dz * s, r = .05 + .12 * s * t; e *= weich(-r, r, u - o.x0) * weich(-r, r, o.x1 - u) * weich(-r, r, v - o.z0) * weich(-r, r, o.z1 - v); } q = Math.max(q, e); } g += w * q;
    } return g / n;
  }
  grund(k) {
    const o = k.orte[k.ort]; if (!o) return { e: SONST, g: 0 }; const s = Math.round(k.seiten * 20) / 20, m = this.merk[k.ort]; if (m && m.s === s && m.o === o) return m;
    const z = k.ziel(k.ort), e = o.belichtung ?? this.daten.nahorte?.[k.ort.replace('nah:', '')]?.belichtung ?? STUFEN[k.ort] ?? SONST; return this.merk[k.ort] = { s, o, e, g: this.garten(z, achsen(z[3], z[4], 0), Math.tan(k.fovAus(o.fov * RAD) / 2), s) };
  }
  schaetze(k) { const b = this.grund(k); if (!k.achse) return b.e; const d = b.g - this.garten(k.pos, k.achse, Math.tan(k.fov / 2), k.seiten); return k.fahrt || k.orte[k.ort]?.eng ? b.e : klemme(b.e + d * (d > 0 ? .9 : 1.5), Math.min(0, b.e), Math.max(AUF, b.e)); }
  dunkel(L) { const s = g => L[g]?.staerke || 0, h = ANTEIL.rest + ANTEIL.lampe * s('lampe') + ANTEIL.aussen * s('aussen') + ANTEIL.projektor * s('projektor') + ANTEIL.regal * s('regal'); return klemme(Math.pow(h, -.33), 1, 2.2); }
  setze(k, licht) { this.stufe.setze(this.schaetze(k)); this.weit.setze(licht ? this.dunkel(licht) : 1); }
  uebernimm(a) { Object.assign(this.stufe, a.stufe); Object.assign(this.weit, a.weit); }
  schritt(dt, k, licht) { this.stufe.ziel = this.schaetze(k); if (k.ort !== this.ort) { if (!k.fahrt) this.stufe.setze(this.stufe.ziel); this.ort = k.ort; } this.stufe.w = k.fahrt ? klemme(5.2 / k.dauer, 1.6, 4.4) : 2.2; this.stufe.schritt(dt); this.weit.ziel = this.dunkel(licht); this.weit.schritt(dt); }
  wert(film = 0) { return Math.pow(2, this.stufe.x) * (this.weit.x + (1 - this.weit.x) * film); }
}
return {Auge};
})();
const M4 = (() => {
const {Nahorte, NAH} = M5;
const {roheTexturen} = M3;
const {Welt} = M8;
const {Kamera, hochkantBlick} = M15;
const {Roehre, Anzeige} = M9;
const {Leben} = M11;
const {Garten, tageszeit, zwischen} = M12;
const {Filme} = M14;
const {Treffer} = M16;
const {Bild} = M17;
const {Auge} = M18;
const {Feder, RAD, projiziere, klemme, weich, misch, abstand} = M6;
const ART = { taschenrechner: 'kristall', messgeraet: 'kristall', wecker: 'leucht', vcr: 'leucht', fernseher: 'band' }, KRISTALL = { taschenrechner: .34, messgeraet: .42 };
const BLENDE = { monitor: 2.4, tower: 3, spieler: 3.4 };
const gemerkt = n => { try { return localStorage.getItem(n); } catch { return null; } };
function geraet() {                                     // grobe Einordnung, ohne Kennungen zu sammeln
  const grob = matchMedia('(pointer: coarse)').matches, klein = Math.min(screen.width, screen.height) < 820, n = navigator, netz = n.connection || {};
  const sparsam = !!netz.saveData || /(^|-)2g|3g/.test(netz.effectiveType || ''), handy = grob && klein, schwach = handy || (n.deviceMemory && n.deviceMemory <= 4), knapp = handy || n.deviceMemory <= 2;      // knapp: Hier beendet der Browser eine Seite, die zu viel Grafikspeicher nimmt. Manche Browser nennen keinen Speicher, deshalb gilt jedes Handy als knapp
  return { handy, grob, sparsam, schwach, knapp, ruhig: matchMedia('(prefers-reduced-motion: reduce)').matches, ohneFahrt: gemerkt('ohne_fahrt') === '1' };      // ruhig: das Geraet moechte weniger Bewegung, die Fahrten sind dann ruhiger. ohneFahrt: vom Besucher selbst gewaehlt
}
class Zimmer {
  static kontext(canvas) { const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: false }); if (gl) Welt.vorab(gl); return gl; }
  constructor(canvas, gl, welt, roh, lader, g) {
    Object.assign(this, { canvas, gl, daten: welt, lader, g }); roheTexturen(gl); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    const maxT = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    this.stufe = g.schwach || g.sparsam || maxT < 4096 ? 'm' : 'l';
    this.bild = new Bild(gl, { proben: 4, hof: g.schwach ? 5 : 7, grenze: g.schwach ? 1.9e6 : 5.6e6, schwach: g.schwach }); this.bild.gemessen = ms => this.last.push(ms);
    this.welt = new Welt(gl, welt, roh, lader, { kleinMax: g.knapp ? 2 : g.schwach ? 3 : 8, sparsam: g.schwach || g.sparsam, knapp: g.knapp });
    this.roehre = new Roehre(gl, { ruhig: g.ruhig }); if (this.welt.schirm) this.welt.schirm.bild = this.roehre;
    this.tz = tageszeit(welt); const M = welt.masse || {}, stufe = q => (g.sparsam ? ['m', 's'] : ['l', 'm', 's']).find(s => !q?.stufen || q.stufen.includes(s)), neu = (q, m, haupt) => new Garten(gl, q, lader, { stufe: stufe(q), video: !g.sparsam, schwach: g.schwach, ruhig: g.ruhig, masse: m, haupt, zeit: this.tz });
    this.garten = neu(welt.gaerten?.fenster || welt.garten, M.fenster, true); this.tuergarten = welt.gaerten?.gartentuer && M.gartentuer ? neu(welt.gaerten.gartentuer, M.gartentuer, false) : null; this.gaerten = [this.garten, this.tuergarten].filter(Boolean);
    this.filme = new Filme(gl, welt, lader, g.schwach || g.sparsam ? 's' : 'l', this.welt); this.treffer = new Treffer(gl, this.welt); this.kamera = new Kamera(welt.orte, { ruhig: g.ruhig, tisch: welt.masse?.tisch });
    this.kamera.hochkant = hochkantBlick(welt); this.kamera.seiten = innerWidth / innerHeight;
    this.anzeigen = new Map(); this.zeit = 0; this.letzte = 0; this.takt = []; this.last = []; this.zielAnteil = 1; this.leicht = 0; this.weichzeichnen = true; this.fest = false; this.fps = 60; this.warte = null; this.auf = null; this.zeigerPx = null; this.uhr = 0; this.laeuft = false; this.bilder = 0;
    const F = (x, w) => new Feder(x, w);                       // Lichtstaerken laufen als Federn
    this.L = { lampe: F(0, 9), monitor: F(1, 8), aussen: F(.12, 1.3), projektor: F(0, 7), regal: F(0, 5) }; this.auge = new Auge(welt); this.blende = F(0, 2.6); this.verschluss = F(.006, 9); this.stimmung = 0; this.schirmfarbe = [...this.startfarbe]; this.flackern = 0; this.unruhe = F(0, 3);      // unruhe: solange der Rechner hochlaeuft, zittert sein Licht im Zimmer
    this.leben = this.welt.leben = new Leben(gl, welt, this.welt, { ruhig: g.ruhig, schwach: g.schwach || g.sparsam }); this.welt.netzpunkte = null; if (welt.sonne?.schwelle) this.welt.sonnig = welt.sonne.schwelle; if (this.leben.sonne) this.garten.sonne = { s: this.leben.sonne, tore: this.leben.oeffnungen, y: this.leben.wand[0] };
    this.neigtFrei = (async () => { const D = globalThis.DeviceOrientationEvent; if (!g.grob || !D) return false; if (typeof D.requestPermission !== 'function') return true; try { return (await Promise.all(['accelerometer', 'gyroscope'].map(name => navigator.permissions.query({ name })))).every(p => p.state === 'granted'); } catch { return false; } })();
    this.neigeTipp = async () => { if (await this.neigtFrei) this.neigung(); }; if (g.grob) addEventListener('click', this.neigeTipp, { once: true, capture: true });
    this.nahorte = new Nahorte(this); this.leuchte = welt.geometrie.teile.find(t => t.name === 'lampe')?.anker || null; this.garten.lampenort = this.leben.lampe = this.welt.lampenort = this.lampenort(); for (const [G, n] of [[this.garten, 'fenster'], [this.tuergarten, 'gartentuer']]) { const fe = welt.orte[n]?.pos; if (fe && G?.g && abstand(fe, G.g.pos) < .6) G.auge = fe; }
  }
  lampenort() { const t = this.daten.geometrie.teile.find(q => q.name === 'lampe'); return this.daten.lampe || (t?.anker && t.da !== false ? [t.anker[0], t.anker[1], t.anker[2] - .06] : null); }
  get faktor() { return this.bild.anteil; }
  masse() {
    const c = this.canvas, b = c.clientWidth || innerWidth, h = c.clientHeight || innerHeight, d = Math.min(devicePixelRatio || 1, this.g.schwach ? 2.5 : 2), k = Math.min(d, Math.sqrt((this.g.schwach ? 1.9e6 : 8.3e6) / (b * h)));
    const x = Math.max(2, Math.round(b * k)), y = Math.max(2, Math.round(h * k)); if (c.width !== x || c.height !== y) { c.width = x; c.height = y; } this.bild.groesse(x, y); this.bCss = b; this.hCss = h; return b / h;
  }
  regle(dt) {
    const B = this.bild; if (dt > .25 || document.hidden) { this.takt.length = this.last.length = 0; return; } this.takt.push(dt); this.taktSumme = (this.taktSumme || 0) + dt; const mitte = a => { const s = a.slice().sort((x, y) => x - y); a.length = 0; return s[s.length >> 1]; };
    if (this.takt.length >= 40 || this.takt.length >= 10 && this.taktSumme > .7) {               // 40 Bilder, auf langsamen Rechnern hoechstens 0,7 s
      this.taktSumme = 0;
      const m = mitte(this.takt), soll = this.g.handy ? 1 / 27 : 1 / 50; this.fps = 1 / m; const gpu = this.last.length > 8 ? mitte(this.last) / 1000 : 0, hat = gpu ? 1 : 0, budget = hat ? (this.g.handy ? .027 : .0135) : soll, wert = hat ? gpu : m;
      if (!this.welt.hochladen.length && !this.fest) {
        if (wert > budget && (hat ? m > 1 / 57 : true)) { this.zielAnteil = Math.max(.5, B.anteil * klemme(Math.sqrt(budget * .9 / wert), .62, .96)); this.leicht = 0; this.senkungen = (this.senkungen || 0) + 1; }
        else if (this.zielAnteil < 1 && (hat ? wert < budget * .62 : m < 1 / 57)) { if (++this.leicht > 3 + 3 * Math.min(this.senkungen, 6)) { this.zielAnteil = Math.min(1, B.anteil * 1.1); this.leicht = 0; } } else this.leicht = 0;
      }
    }
    if (this.fest) B.anteil = this.zielAnteil; else { const d = this.zielAnteil - B.anteil; B.anteil = Math.abs(d) < .004 ? this.zielAnteil : B.anteil + d * (1 - Math.exp(-dt * 2.2)); }
  }
  linse(dt) {
    const k = this.kamera, w = this.welt, o = k.orte[k.ort], frei = 1 - this.filme.misch; this.verschluss.ziel = this.g.ruhig ? 0 : k.fahrt ? .0135 : .005; this.verschluss.schritt(dt);
    const f = k.achse.f, y = o ? o.yaw * RAD : 0, p = o ? o.pitch * RAD : 0, c = o ? Math.sin(y) * Math.cos(p) * f[0] + Math.cos(y) * Math.cos(p) * f[1] + Math.sin(p) * f[2] : 0;
    this.blende.ziel = o && !k.fahrt && this.weichzeichnen ? (BLENDE[k.ort] || 0) * weich(.86, .97, c) : 0; this.blende.schritt(dt);
    const m = this.daten.geometrie.schirm?.mitte, fokus = o?.fokus || (k.ort === 'monitor' && m ? abstand(m, o.pos) : .72), weg = this.letztePos ? abstand(this.letztePos, k.pos) : 0; this.letztePos = k.pos.slice(); if (weg > .25) this.bild.vorher = null;      // Sprung statt Fahrt
    return { mess: klemme(this.verschluss.x * frei / Math.max(dt, .004), 0, .92), fokus, blende: this.blende.x * frei };
  }
  ersatzort(n) { const E = { monitor: 'stuhl', regal: 'rechts', spieler: 'tower', links: 'stuhl', rechts: 'stuhl', tower: 'stuhl', fenster: 'stuhl', gartentuer: 'links' }; while (n && !this.daten.orte[n] && E[n]) n = E[n]; return n; }   // solange ein Standpunkt nicht gebacken ist
  async beginne(ort, bleib) {                                  // erster Standpunkt: klein laden, dann sofort zeigen
    if (!bleib) this.kamera.setze(ort); this.welt.blick = { ort, f: this.kamera.achse.f }; await this.welt.holeKlein(ort, 0); this.welt.belege(0, ort); const s = this.welt.slots[0]; s.staerke = s.ziel = 1; this.heim = ort; this.schaerfe(0, true);
  }
  uebernimm(a) { this.kamera = a.kamera; for (const n in this.L) Object.assign(this.L[n], a.L[n]); for (const n in this.welt.licht) this.welt.licht[n].ziel = this.L[n]?.ziel; this.auge.uebernimm(a.auge); this.stimmung = a.stimmung; this.gaerten.forEach((G, i) => { G.zeit = a.gaerten[i]?.zeit || 0; }); this.roehre.an = a.roehre.an; this.garten.hole(5); if (a.neigt) this.neigung(); }
  schaerfe(k, bald) { const o = this.daten.orte[this.welt.slots[k].ort]; this.welt.schaerfe(k, this.noetig(o), this.noetigDetail(o)); }
  noetig(o) { if (this.stufe === 'm') return 'm'; const r = this.bild.fh / 2 / Math.tan(o.fov * RAD / 2); return r > this.daten.stufen.m / 2 * 1.1 ? 'l' : 'm'; }
  noetigDetail() { return this.stufe; }
  async gehe(ort, { dauer } = {}) {
    if (ort.startsWith(NAH)) { const o = this.nahorte.ort(ort.slice(NAH.length)); if (!o) return false; this.kamera.orte[ort] = o; } if (!this.kamera.orte[ort]) return false; const auftrag = this.auftrag = {}, gilt = () => this.auftrag === auftrag, K = this.kamera; if (this.filme.jetzt && ort !== K.ort) this.filme.beende({ dauer: .8 });      // laeuft noch eine Aufnahme, geht sie waehrend der ersten Schritte rueckwaerts und liegt dabei an der Geometrie
    const bildort = this.bildort(ort), bilder = this.platzFuer(bildort).then(() => gilt() && this.welt.holeKlein(bildort, 0)).then(() => true, () => false); this.wartend?.(false);
    if (this.g.ohneFahrt) {                                    // nur, wer 'Ohne Kamerafahrten' gewaehlt hat
      if (K.ort === ort) { K.geheZu(ort); return true; } this.wartend?.(true); const da = await bilder; if (!gilt()) return false; this.wartend?.(false); if (!da) return false;
      this.bild.ueberblende(() => { K.setze(ort); this.welt.belege(0, bildort); this.welt.belege(1, null); const s = this.welt.slots; s[0].staerke = s[0].ziel = 1; this.schaerfe(0); }); await new Promise(r => setTimeout(r, 620)); if (gilt()) this.heim = ort; return gilt();
    }
    const heim = this.heim, p = K.geheZu(ort, { dauer }); this.verteile(); if (!await p || !gilt()) return false;
    if (!this.welt.bereit(bildort)) { this.wartend?.(true); const da = await bilder; if (!gilt()) return false; this.wartend?.(false); if (!da) { if (heim && heim !== ort) K.geheZu(heim); return false; } } this.heim = ort; return true;
  }
  zoomgrenze() {
    const K = this.kamera, W = this.welt, o = K.orte[K.ort], k = W.slots.findIndex(q => q.ort === this.bildort(K.ort)); if (!o || k < 0) return 1.35; const s = W.slots[k], f = K.achse.f, soll = this.hCss / 2 / Math.tan(K.fovRoh() / 2), N = W.daten?.stufen || this.daten.stufen, hoch = Math.max(...f.map(Math.abs)); let hat = (s.sg[0] >= 0 ? N[s.sg[0] >= 100 ? s.stufe : 'm'] : N.s) / 2 / hoch;
    if (s.detail > .5) { const m = s.detailM, e = [0, 1, 2].map(i => m[i] * f[0] + m[i + 3] * f[1] + m[i + 6] * f[2]); if (e[2] > 0 && Math.max(Math.abs(e[0]), Math.abs(e[1])) < e[2] * .8) hat = Math.max(hat, W.detaildichte(k)); }
    if (o.eng && this.daten.nahorte?.[K.ort.slice(NAH.length)]) hat = Math.max(hat, soll * 1.2); if (K.zoom.ziel > 1.12 && !K.fahrt && !this.g.sparsam) W.verfeinere(k); return klemme(1.45 * hat / soll, 1.35, 2.8);
  }
  async neigung() {
    const D = globalThis.DeviceOrientationEvent; if (this.neigt || !D || this.g.ruhig || !this.g.grob) return !!this.neigt; if (typeof D.requestPermission === 'function') { try { if (await D.requestPermission() !== 'granted') return false; } catch { return false; } } if (this.neigt) return true; this.neigt = true; let n = null, letzt = 0;
    addEventListener('deviceorientation', this.neigeHin = e => { if (e.gamma === null || e.beta === null) return; const w = (screen.orientation?.angle ?? 0) % 360, q = w === 90 ? [e.beta, -e.gamma] : w === 270 ? [-e.beta, e.gamma] : [e.gamma, e.beta], t = e.timeStamp / 1000, pause = t - letzt, a = 1 - Math.exp(-Math.min(pause, .2) / 7); letzt = t; if (!n || pause > 1 || Math.abs(q[0] - n[0]) > 60 || Math.abs(q[1] - n[1]) > 60) n = q.slice(); n = n.map((v, i) => v + (q[i] - v) * a); if (!this.kamera.zieht) this.kamera.neige((q[0] - n[0]) / 16, (n[1] - q[1]) / 16); }); return true;      // die Ruhelage wandert in einigen Sekunden der Hand nach
  }
  bildort(ort) { return this.daten.orte[ort] ? ort : this.kamera.orte[ort]?.bild || ort; }      // dicht vor einem Gegenstand gelten die Bilder des Standpunkts, der ihn am besten zeigt
  verteile() {                                                 // Ziel der Fahrt in einen der zwei Plaetze bringen, ohne sichtbaren Sprung
    const ort = this.bildort(this.kamera.ort), w = this.welt, s = w.slots; if (!ort || !w.bereit(ort)) return; const da = s.findIndex(q => q.ort === ort);
    if (da >= 0) { s[da].ziel = 1; const a = s[1 - da]; a.ziel = a.ort ? 1 : 0; return; }
    const g = w.gewichte(this.kamera.pos), k = !s[0].ort ? 0 : !s[1].ort ? 1 : g[0] <= g[1] ? 0 : 1;
    if (!s[k].ort || s[k].staerke <= .001 || g[k] < .0015) { w.belege(k, ort); s[k].ziel = 1; this.schaerfe(k); this.welt.raeume([ort]); } else { s[k].ziel = 0; s[1 - k].ziel = 1; }
  }
  entlaste(dt) {
    const K = this.kamera, w = this.welt, k = w.slots.findIndex(q => q.ort === this.bildort(K.ort)), a = 1 - k, deckt = this.nahorte.deckt(), voll = i => Object.keys(w.felder[i]).length > 0; if (!deckt) w.slots.forEach((s, i) => { if (s.ort && !s.stufe) this.schaerfe(i); });
    if (K.fahrt || k < 0 || !(w.slots[k].erste || deckt) || !w.slots[a].ort && !voll(a) && !(deckt && voll(k))) { this.stille = 0; return; } if ((this.stille = (this.stille || 0) + dt) < .5) return; this.stille = 0;
    if (!w.slots[a].ort || w.gewichte(K.pos)[a] < .0015 || deckt) { w.belege(a, null); w.leereFelder(a); } if (deckt) w.leereFelder(k);
  }
  async platzFuer(ort) {
    const w = this.welt; if (!this.g.knapp || w.klein.has(ort) || w.frei.length) return; w.raeume([ort], 1); if (w.frei.length) return; const g = w.gewichte(this.kamera.pos), k = g[0] <= g[1] ? 0 : 1, s = w.slots[k]; s.ziel = 0; w.slots[1 - k].ziel = 1;
    for (let i = 0; i < 40 && w.slots[k] === s && s.staerke > .001; i++) await new Promise(r => setTimeout(r, 16)); if (w.slots[k] === s && s.ort !== ort) w.belege(k, null); if (!w.frei.length) w.raeume([ort], 1);
  }
  normallicht() { for (const [g, v] of [['lampe', 1], ['monitor', 1], ['aussen', 1]]) { this.L[g]?.setze(v); if (this.welt.licht[g]) this.welt.licht[g].ziel = v; } this.auge.setze(this.kamera); }
  schalte(gruppe, an) { const f = this.L[gruppe]; if (!f) return; f.ziel = typeof an === 'number' ? an : an ? 1 : 0; if (this.welt.licht[gruppe]) this.welt.licht[gruppe].ziel = f.ziel; if (f.ziel > .5 && gruppe !== 'aussen') this.flackern = Math.max(this.flackern, gruppe === 'lampe' ? 0 : .5); }
  lichter(dt) {
    for (const f of Object.values(this.L)) f.schritt(dt);
    const W = this.welt.licht, s = this.stimmung, setze = (g, st, f) => { if (W[g]) { W[g].staerke = Math.max(0, st); W[g].farbe = f; } }, r = this.schirmfarbe, l = this.roehre.leuchtanteil(), zit = 1 + .006 * Math.sin(this.zeit * 41) + this.unruhe.schritt(dt) * (.5 * Math.sin(this.zeit * 7.3) * Math.sin(this.zeit * 2.9 + 1) + .5 * Math.sin(this.zeit * 17.1 + 2 * Math.sin(this.zeit * 3.7)));
    const gl = this.L.lampe.x; setze('lampe', gl * gl * (1 + .002 * Math.sin(this.zeit * 63)), [1, misch(.74, 1, weich(0, .9, gl)), misch(.42, 1, weich(.1, 1, gl))]);      // Gluehfaden: erst rot, dann warm
    const strich = this.roehre.linie() * .3, bild = l * this.schirmkraft * zit, sm = Math.max(1e-4, strich + bild); setze('monitor', this.L.monitor.x * (bild + strich), r.map((v, i) => (v * bild + [.8, .95, 1.1][i] * strich) / sm)); const tag = this.filme.tag, blau = 1 - tag; setze('aussen', this.L.aussen.x * zwischen(this.tz.aussen, s) * tag, zwischen(this.tz.farbe, s).map((v, i) => v * misch(1, [.62, .82, 1.25][i], klemme(blau, 0, 1))));      // die Aufnahme "woche" laesst Tage und Naechte vergehen
    setze('projektor', this.L.projektor.x, [1, 1, 1]); const tv = this.anzeigen.get('fernseher')?.strahl?.licht(); setze('regal', this.L.regal.x * (tv ? .12 + .88 * tv.staerke : 1), tv ? tv.farbe.map(v => 1 + (v - 1) * .85) : [1, 1, 1]);      // neun Zehntel dieses Lichts kommen vom Fernseher: Sein Bild faerbt das Regal, und ist er aus, bleiben nur die Laempchen
    for (const G of this.gaerten) { G.staerke = misch(.16, 1, weich(0, .8, this.L.aussen.x)) * zwischen(this.tz.kraft, s) * tag; G.stimmung = s; G.filter = this.filme.gartenton; } this.roehre.mit = this.filme.schirm; const A = W.aussen; if (A && this.garten.sonne) this.garten.sonnenlicht = [1, .60, .27].map((v, i) => v * A.staerke * A.farbe[i]); this.garten.lampe = gl; this.auge.schritt(dt, this.kamera, W); this.bild.belichtung = this.auge.wert(this.filme.mische(W, dt));
  }
  raumlage(ebene, b, h) { return this.nahorte.raumlage(ebene, b, h); }      // CSS-Matrix, siehe nah.js
  ortImBild(p) { const q = projiziere(this.auf.m, p); return q[2] <= .02 ? null : [(q[0] + 1) / 2 * this.bCss, (1 - q[1]) / 2 * this.hCss, q[2]]; }
  ndc(x, y) { return [x / this.bCss * 2 - 1, 1 - y / this.hCss * 2]; }
  teilBei(x, y, radius = 3) { const [nx, ny] = this.ndc(x, y), k = this.bild.b / this.bCss; const id = this.treffer.sofort(this.auf, nx, ny, radius * k, this.bild.b, this.bild.h); return this.welt.namen.get(id) || ''; }
  schirmpunkt(x, y, flaeche = 'schirm') { const r = this.kamera.strahl(...this.ndc(x, y)), t = this.welt.treffer(this.welt.flaechen.get(flaeche), this.kamera.pos, r); return t ? [t[0], 1 - t[1]] : null; }
  hebeHervor(name) { for (const [id, n] of this.welt.namen) this.welt.hellZiel[id] = name && n === name ? 1 : 0; }
  anzeige(name, o) { const f = this.welt.flaechen.get(name); if (!f) return null; const a = new Anzeige(this.gl, { art: ART[name], ...o, ...(KRISTALL[name] ? { kraft: KRISTALL[name] } : {}) }); f.bild = a; this.anzeigen.set(name, a); return a; }
  starte() { if (this.laeuft) return; this.laeuft = true; this.horche(true); this.letzte = performance.now(); const f = t => { if (!this.laeuft) return; this.rahmen = requestAnimationFrame(f); this.einBild(t); }; this.rahmen = requestAnimationFrame(f); }
  halte() { this.laeuft = false; this.horche(false); cancelAnimationFrame(this.rahmen); }
  horche(an) { const f = an ? addEventListener : removeEventListener; if (this.neigeHin) f('deviceorientation', this.neigeHin); if (this.g.grob && !this.neigt) f('click', this.neigeTipp, { once: true, capture: true }); }
  einBild(t) {
    const gl = this.gl; if (gl.isContextLost()) return; if (this.drossel > 1 && (this.takte = (this.takte || 0) + 1) % this.drossel) return; const roh = Math.max(0, (t - this.letzte) / 1000), dt = Math.min(roh, .05); this.letzte = t; this.zeit += dt; this.regle(roh); const seiten = this.masse();
    this.vorBild?.(dt, this.zeit); this.kamera.frei.ziel = this.filme.ziel > 0 || this.filme.da > 0 || this.zeit < 1.3 ? 0 : 1; if (this.zeit < 1.3) this.kamera.frei.x = 0; this.kamera.schritt(dt); this.verteile(); if (this.g.knapp) this.entlaste(dt); this.welt.blick = this.kamera; const blick = this.auf = this.kamera.blick(seiten); this.welt.blick = { ort: blick.ort, f: blick.f };
    this.welt.schritt(dt, this.bilder < 3 ? 40 : this.kamera.fahrt ? 2 : 5); this.lichter(dt); this.leben.schritt(dt, this.tueroffen()); if (this.leben.fertigeMaske && this.bilder > 1) this.leben.fertigeMaske(); if (!this.kamera.fahrt && this.bilder % 6 === 0) this.kamera.zmax = this.zoomgrenze(); this.bildarten(); this.roehre.schritt(dt); const um = .012 + .85 * this.L.lampe.x ** 2 + .05 * this.L.aussen.x + .35 * this.L.regal.x; for (const [n, a] of this.anzeigen) { a.umlicht = um; a.ruht = !this.imBlick(this.welt.flaechen.get(n), blick); a.schritt(dt); } for (const G of this.gaerten) G.schritt(dt, this.fensterSichtbar(blick, G)); this.holeTuergarten(blick); this.filme.schritt(dt);
    this.bild.beginne(); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND);
    this.welt.zeichne(blick); gl.colorMask(true, true, true, false); this.nahorte.zeichne(blick, dt); for (const G of this.gaerten) G.zeichne(blick, this.bild.rb, this.bild.rh, (g, b) => this.welt.zeichneGlas(g, b)); this.filme.zeichne(blick, this.tuergarten, this.bild.rb, this.bild.rh); this.welt.zeichneFlaechen(blick); if (!this.filme.jetzt || this.filme.frei || this.filme.f?.durchgang) this.leben.zeichne(blick, this.welt.licht); for (const G of this.gaerten) G.zeichneSchweben(blick, this.bild.rh);
    this.bild.fugen = this.gaerten.every(G => !G.sichtbar || G.bereit); this.bild.entwickle(dt, this.zeit, blick, this.linse(dt)); this.bilder++;
    if (this.zeigerPx && !this.kamera.zieht) { const [nx, ny] = this.ndc(...this.zeigerPx); this.treffer.schwebe(blick, nx, ny, 3 * this.bild.b / this.bCss, this.bild.b, this.bild.h); } else this.treffer.schwebe(blick, null);
    this.nachBild?.(dt, this.zeit);
  }
  tueroffen() { if (typeof this.tuerOffen === 'boolean') return this.tuerOffen ? 1 : 0; return this.filme.jetzt && /gartentuer|tuer_auf/.test(this.filme.name || '') ? this.filme.rueckwaerts ? 0 : 1 : 0; }
  bildarten() { const f = this.film || globalThis.zimmer?.film; if (f?.bildart && f.canvas === this.roehre.quelle) this.roehre.bildart = f.bildart; else this.roehre.bildart = 'monitor'; const T = this.anzeigen.get('fernseher'); if (T) T.ruhig = this.g.ruhig; }
  imBlick(f, blick) { if (!f || !f.anzahl) return false; if (!f.ecken) return true; let vorn = 0, l = 9, r = -9, u = 9, o = -9; for (const e of f.ecken) { const q = projiziere(blick.m, e); if (q[2] <= .02) continue; vorn++; l = Math.min(l, q[0]); r = Math.max(r, q[0]); u = Math.min(u, q[1]); o = Math.max(o, q[1]); } return vorn > 0 && (vorn < 4 || l < 1.06 && r > -1.06 && u < 1.06 && o > -1.06); }
  fensterSichtbar(b, G = this.garten) { return !!G.g && G.imBlick(b); }
  holeTuergarten(b) { const T = this.tuergarten; if (!T?.sichtbar) return; if (!T.geholt) T.hole(this.kamera.ort === 'gartentuer' ? 2 : 151); if (!T.vGeholt && (this.kamera.ort === 'gartentuer' || T.weite(b) < 1)) T.holeVideo(this.kamera.ort === 'gartentuer' ? 60 : 420); }
}
Zimmer.prototype.schirmkraft = .9;
Zimmer.prototype.startfarbe = [.215, .104, .037];            // Licht des Startbildschirms: damit rechnet startbild.mjs, damit beginnt die Engine
return {geraet, Zimmer};
})();
const M20 = (() => {
function anzeigen(z) {
  const S7 = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
  const ziffer = (x, n, X, Y, b, h, d, an, aus) => { const m = Y + h / 2, p = { a: [X + d, Y, b - 2 * d, d], g: [X + d, m - d / 2, b - 2 * d, d], d: [X + d, Y + h - d, b - 2 * d, d], f: [X, Y + d, d, h / 2 - d * 1.5], b: [X + b - d, Y + d, d, h / 2 - d * 1.5], e: [X, m + d / 2, d, h / 2 - d * 1.5], c: [X + b - d, m + d / 2, d, h / 2 - d * 1.5] }; for (const [k, r] of Object.entries(p)) { x.fillStyle = (S7[n] || '').includes(k) ? an : aus; x.fillRect(...r); } };
  const uhr = (an, aus) => (x, b, h) => { const t = new Date(), s = String(t.getHours()).padStart(2, ' ') + String(t.getMinutes()).padStart(2, '0'); x.fillStyle = '#020101'; x.fillRect(0, 0, b, h); const w = b * .17, H = h * .62, y = h * .19, d = w * .17; [.08, .29, .56, .77].forEach((p, i) => ziffer(x, s[i], b * p, y, w, H, d, an, aus)); if (t.getSeconds() % 2 === 0) { x.fillStyle = an; x.fillRect(b * .5 - d / 2, h * .36, d, d); x.fillRect(b * .5 - d / 2, h * .58, d, d); } };
  z.anzeige('wecker', { breite: 256, hoehe: 96, takt: 2, kraft: .9, zeichne: uhr('#ff3a1c', '#1a0402') }); z.anzeige('vcr', { breite: 256, hoehe: 80, takt: 2, kraft: .7, zeichne: uhr('#4fe8c8', '#04140f') });
  z.anzeige('taschenrechner', { breite: 256, hoehe: 64, takt: .5, kraft: .12, zeichne: (x, b, h) => { x.fillStyle = '#8c9780'; x.fillRect(0, 0, b, h); ziffer(x, 0, b * .86, h * .18, b * .09, h * .64, b * .016, '#20261c', '#859079'); } });
  z.anzeige('messgeraet', { breite: 256, hoehe: 200, takt: 25, kraft: .55, zeichne: (x, b, h, t) => { x.fillStyle = 'rgba(2,10,6,.55)'; x.fillRect(0, 0, b, h); x.strokeStyle = '#0d2a1c'; x.lineWidth = 1; x.beginPath(); for (let i = 1; i < 10; i++) { x.moveTo(b * i / 10, 0); x.lineTo(b * i / 10, h); } for (let i = 1; i < 8; i++) { x.moveTo(0, h * i / 8); x.lineTo(b, h * i / 8); } x.stroke(); x.strokeStyle = '#6dffb0'; x.lineWidth = 2.4; x.beginPath(); for (let i = 0; i <= b; i += 2) { const p = i / b * 12.566; const y = h / 2 - h * .28 * Math.sin(p + t * 1.3) * (1 + .18 * Math.sin(p * 3 + t * 2.1)); i ? x.lineTo(i, y) : x.moveTo(i, y); } x.stroke(); } });
  z.anzeige('fernseher', { breite: 4, hoehe: 3, takt: .5, kraft: .9, roehre: true, zeichne: (x, b, h) => { x.fillStyle = '#000'; x.fillRect(0, 0, b, h); } });      // dunkel, bis der Empfaenger da ist (system/sender.js ueber funktionen/live.js): Schnee und Testbild gibt es nur dort, damit sie ueberall dieselben sind
}
class Band {
  constructor(film, { ruhig = false } = {}) { this.film = film.band(); this.canvas = this.film.canvas; this.zeit = 0; this.tempo = 1; this.kapitel = ''; this.alt = 0; this.ruhig = ruhig; }
  lege(k) { this.kapitel = k; this.film.lege(k); this.zeit = 0; this.tempo = this.ruhig ? 0 : 1; return this; }
  schritt(n) { this.tempo = 0; this.zeit = Math.min(this.film.dauer - .05, Math.max(0, (Math.round(this.zeit * 24) + n) / 24 + 1e-3)); }
  get bild() { return Math.round(this.zeit * 24); }
  tick(t) { const dt = this.alt ? Math.min(.1, t - this.alt) : 0; this.alt = t; this.zeit += dt * this.tempo; if (this.zeit > this.film.dauer + 1.5) this.film.lege(this.kapitel, this.zeit = 0); this.zeit = Math.max(0, this.zeit); return this.film.male(this.zeit, this.tempo); }
}
return {anzeigen, Band};
})();
const M21 = (() => {
const FERNTEXT = { de: ['FÄHRT HOCH', 'KLICK', 'INS BILD', 'TIPPEN'], en: ['STARTING UP', 'CLICK', 'THE PICTURE', 'TAP'] }, WECHSEL = { de: ['1 WOCHE', '30 MINUTEN'], en: ['1 WEEK', '30 MINUTES'] };
const takt = (z, v) => { const q = z % 8, r = z % 4, s = (a, b) => { const u = Math.min(1, Math.max(0, (q - a) / (b - a))); return u * u * (3 - 2 * u); }, puls = r > 1.7 && r < 2.5 ? 1 - .5 * Math.sin((r - 1.7) / .8 * Math.PI) ** 2 : 1, weg = 1 - s(7.75, 8); return [(v ? Math.min(s(0, .3), 1 - s(3.75, 4)) : z < 1 ? s(0, .3) : 1) * puls, v ? Math.min(s(4, 4.3), weg) : 0, v ? Math.min(s(5.6, 5.95), weg) : 0].map(a => Math.round(a * 12) / 12); };
function fern(x, p, z, w, auf, los, v) {
  const W = fern.werk ||= (() => {
    const lein = (b, h) => { const c = document.createElement('canvas'); c.width = b; c.height = h; c.getContext('2d', { willReadFrequently: true }); return c; }, S = new Map(), Z = {};
    for (const q of 'A7.6M.8 10.6L3.3 0H4.3L6.8 10.6M1.8 7.2H5.8|B7M1 0V10M1 1H3.7A1.9 1.9 0 0 1 3.7 4.8H1M3.7 4.8H3.9A2.1 2.1 0 0 1 3.9 9H1|C6.9M5.9 3.7V3.4A2.45 2.4 0 0 0 1 3.4V6.6A2.45 2.4 0 0 0 5.9 6.6V6.3|D7M1 0V10M1 1H3.6A2.4 2.4 0 0 1 6 3.4V6.6A2.4 2.4 0 0 1 3.6 9H1|E6M1 0V10M1 1H5.8M1 4.9H5.2M1 9H5.8|F5.8M1 0V10M1 1H5.7M1 5.1H5.1|G7M6 3.5V3.4A2.5 2.4 0 0 0 1 3.4V6.6A2.5 2.4 0 0 0 6 6.6V5.6H3.7|H7M1 0V10M6 0V10M1 4.9H6|I2M1 0V10|K7.1M1 0V10M6.6-1L1.6 6.1M3.3 3.9L6.7 11|L5.8M1 0V10M1 9H5.8|M8.6M1 10V0M7.6 10V0M1.2-.8L4.3 7 7.4-.8|N7.1M1 10V0M6.1 10V0M1.2-.6L5.9 10.6|O7M1 3.4A2.5 2.4 0 0 1 6 3.4V6.6A2.5 2.4 0 0 1 1 6.6Z|P6.9M1 0V10M1 1H3.6A2.3 2.3 0 0 1 3.6 5.6H1|R7.1M1 0V10M1 1H3.7A2.2 2.2 0 0 1 3.7 5.4H1M3.8 5.2L6.2 11|S6.9M5.9 3.3A2.45 2.2 0 0 0 3.4 1A2.4 2 0 0 0 1 3C1 5.7 5.9 4.3 5.9 7A2.4 2 0 0 1 3.5 9A2.5 2.2 0 0 1 1 6.7|T6.6M0 1H6.6M3.3 1V10|U7M1 0V6.6A2.5 2.4 0 0 0 6 6.6V0|V7.4M.7-1L3.2 10H4.2L6.7-1|W10.6M.8-1L2.7 10H3.4L5 1.4H5.6L7.2 10H7.9L9.8-1|Y7.2M.6-1L3.6 5.4 6.6-1M3.6 5V10|04.0|14M3 10V0M3.4.6L.2 3.3|27M1 3.4A2.5 2.4 0 0 1 6 3.3C6 5.3 4 6.2 1.5 9H6.3|37M1 3.1A2.4 2.1 0 0 1 3.5 1A2.2 1.9 0 0 1 3.5 4.8H2.6M3.5 4.8A2.4 2.1 0 0 1 3.5 9A2.5 2.2 0 0 1 1 6.8|47.2M4.4-1L1.2 7H7.1M5.2 4V10|57M5.9 1H1.9L1.6 4.8C3 3.5 6 3.7 6 6.4A2.5 2.6 0 0 1 3.5 9A2.5 2.2 0 0 1 1 6.8|67M6 3.2A2.5 2.2 0 0 0 1 3.4V6.4A2.5 2.6 0 0 0 6 6.4A2.5 2.4 0 0 0 1 6.4|76.6M.2 1H5.6L2.4 11|87M3.5 1A2.2 1.9 0 0 1 3.5 4.8A2.2 1.9 0 0 1 3.5 1ZM3.5 4.8A2.5 2.1 0 0 1 3.5 9A2.5 2.1 0 0 1 3.5 4.8Z|97M1 6.8A2.5 2.2 0 0 0 6 6.6V3.6A2.5 2.6 0 0 0 1 3.6A2.5 2.4 0 0 0 6 3.6|%11.4M1 2.8A1.6 1.8 0 0 1 4.2 2.8A1.6 1.8 0 0 1 1 2.8ZM7.2 7.2A1.6 1.8 0 0 1 10.4 7.2A1.6 1.8 0 0 1 7.2 7.2ZM8.7-1L2.7 11|.2M0 9H2'.split('|')) { const i = q.indexOf('M', 1); Z[q[0]] = [parseFloat(q.slice(1, i)), i > 0 && new Path2D(q.slice(i))]; } Z[0] = Z.O; Z.Ä = Z.A;
    const farbe = (q, h, f) => { const g = q.createLinearGradient(0, 0, 0, h); f.forEach((c, i) => g.addColorStop(Math.floor(i / 2) * 2 / f.length + (i % 2 ? 2 / f.length : 0), c)); return g; };
    const kasten = (q, X, Y, B, H, r) => { q.beginPath(); q.moveTo(X + r, Y); q.arcTo(X + B, Y, X + B, Y + H, r); q.arcTo(X + B, Y + H, X, Y + H, r); q.arcTo(X, Y + H, X, Y, r); q.arcTo(X, Y, X + B, Y, r); q.closePath(); };
    const verlauf = (q, y0, y1, ...f) => { const g = q.createLinearGradient(0, y0, 0, y1); for (let i = 0; i < f.length; i += 2) g.addColorStop(f[i], f[i + 1]); return g; };
    const R = 26, wort = (s, H, breit, art = 0) => {
      const k = s + H + breit + art; let o = S.get(k); if (o) return o; const flach = typeof art === 'string', u = H / 10, L = flach ? 1.7 : 1.25; let n = -L; for (const c of s) n += (Z[c]?.[0] || 2.6) + L; const e = Math.min(1, (breit || 1e9) / (n * u)), b = n * u * e, B = Math.ceil(b) + 2 * R, HH = Math.ceil(H) + 2 * R, M = lein(B, HH), m = M.getContext('2d');
      m.setTransform(u * e, 0, 0, u, R, R); m.lineWidth = 2; m.miterLimit = 3; let X = 0; const A = []; for (const c of s) { const t = Z[c]; if (t?.[1]) { m.save(); m.translate(X, 0); m.stroke(t[1]); m.restore(); } if (c === 'Ä') A.push(X); X += (t?.[0] || 2.6) + L; } m.clearRect(-9, -9, n + 18, 9); m.clearRect(-9, 10, n + 18, 9); for (const a of A) { m.fillRect(a + 1, -2.6, 1.9, 1.9); m.fillRect(a + 4.7, -2.6, 1.9, 1.9); }
      const T = lein(B, HH), t = T.getContext('2d'), F = lein(B, HH), f = F.getContext('2d'), toene = (c, dx, dy) => { t.globalCompositeOperation = 'copy'; t.drawImage(M, 0, 0); if (dx) { t.globalCompositeOperation = 'destination-out'; t.drawImage(M, dx, dy); } t.globalCompositeOperation = 'source-in'; t.fillStyle = c; t.fillRect(0, 0, B, HH); return T; };
      if (flach) { f.drawImage(toene('#030a1e'), 1, 1); f.drawImage(toene(art), 0, 0); } else {
        const d = Math.max(2, Math.round(H * .055)); f.shadowColor = '#01040f'; f.shadowBlur = H * .16; f.shadowOffsetY = d; f.drawImage(toene('#04102e'), d, d); f.shadowColor = 'transparent'; for (let i = d - 1; i > 0; i--) f.drawImage(toene(i > d / 2 ? '#081f52' : '#12397f'), i, i);
        f.drawImage(toene(art ? verlauf(t, R, R + H, 0, '#a9c6ec', .5, '#7fa5d8', .53, '#628bc4', 1, '#86a9da') : verlauf(t, R, R + H, 0, '#fafdff', .3, '#d3e8ff', .5, '#9ac7f7', .53, '#74aeea', .8, '#b4d7fb', 1, '#e6f3ff')), 0, 0); f.globalAlpha = art ? .5 : .9; f.drawImage(toene('#ffffff', 1.2, 1.2), 0, 0); f.globalAlpha = .55; f.drawImage(toene('#1f57a8', -1.6, -1.6), 0, 0);
      } if (S.size > 40) S.delete(S.keys().next().value); S.set(k, o = { c: F, b, R }); return o;
    };
    const setze = (q, s, X, Y, H, o = {}) => { const g = wort(s, H, o.breit, o.art); q.drawImage(g.c, Math.round(X - g.b * (o.a || 0)) - R, Math.round(Y) - R); return X + g.b * (1 - (o.a || 0)); };
    const balken = (q, X, Y, B, H, p) => {
      const r = Math.round(H * .24), f = q.fillStyle; q.save(); q.fillStyle = 'rgba(1,4,15,.55)'; kasten(q, X - 1, Y + 3, B + 4, H + 3, r + 2); q.fill(); q.fillStyle = verlauf(q, Y, Y + H, 0, '#d3e7ff', .05, '#8db4e6', .5, '#3c68ab', .92, '#16346b', 1, '#5b87c4'); kasten(q, X, Y, B, H, r); q.fill(); const e = Math.max(4, Math.round(H * .09)), x0 = X + e, y0 = Y + e, b = B - 2 * e, h = H - 2 * e;
      q.fillStyle = '#01040f'; kasten(q, x0 - 1, y0 - 1, b + 2, h + 2, r - e + 2); q.fill(); kasten(q, x0, y0, b, h, r - e + 1); q.clip(); q.fillStyle = verlauf(q, y0, y0 + h, 0, '#030a20', .5, '#0a1d49', 1, '#12306c'); q.fillRect(x0, y0, b, h); const n = Math.round(b / 12), t = b / n, g = b * p;
      q.fillStyle = 'rgba(120,170,235,.16)'; for (let i = 1; i < n; i++) q.fillRect(Math.round(x0 + i * t), y0 + h * .2, 1, h * .6);
      if (g > .5) { q.fillStyle = verlauf(q, y0, y0 + h, 0, '#3d7cca', .1, '#78b0ee', .25, '#eef7ff', .34, '#c3e0ff', .58, '#69a6ea', .86, '#27599f', 1, '#4d8bd6'); q.fillRect(x0, y0, g, h); q.fillStyle = 'rgba(10,38,96,.42)'; for (let i = 1; i * t < g - 1; i++) q.fillRect(Math.round(x0 + i * t), y0, 2, h); q.fillStyle = 'rgba(255,255,255,.45)'; for (let i = 1; i * t < g - 3; i++) q.fillRect(Math.round(x0 + i * t) + 2, y0, 1, h); const k = q.createLinearGradient(x0 + g, 0, x0 + g + 30, 0); k.addColorStop(0, 'rgba(130,190,255,.6)'); k.addColorStop(1, 'rgba(130,190,255,0)'); if (p < .999) { q.fillStyle = '#ffffff'; q.fillRect(x0 + g - 2, y0, 2, h); q.fillStyle = k; q.fillRect(x0 + g, y0, 30, h); } }
      q.fillStyle = verlauf(q, y0, y0 + h * .46, 0, 'rgba(205,228,255,.5)', .3, 'rgba(160,200,255,.2)', 1, 'rgba(120,170,255,.05)'); kasten(q, x0 + 3, y0 + 2, b - 6, h * .4, h * .14); q.fill(); q.fillStyle = 'rgba(190,220,255,.28)'; q.fillRect(x0 + 6, y0 + h - 3, b - 12, 1); q.restore(); q.fillStyle = f;
    };
    const fenster = (q, X, Y, B, H, r, ...f) => { for (const [d, c] of [[-1, 'rgba(1,4,15,.5)'], [0, verlauf(q, Y, Y + H, 0, '#a9cdf7', .06, '#5f8ecb', .5, '#2f5a9c', .94, '#12306a', 1, '#5b87c4')], [3, '#01040f'], [4, verlauf(q, Y + 4, Y + H - 4, ...f)]]) { q.fillStyle = c; kasten(q, X + d, Y + (d < 0 ? 2 : d), B - 2 * d, H - (d < 0 ? 0 : 2 * d), r - d); q.fill(); } };
    const stand = (q, p) => { balken(q, 24, 372, 372, 78, p); setze(q, Math.floor(p * 100 + 1e-6) + '%', 616, 374, 74, { a: 1, breit: 206 }); };
    const grund = lein(640, 480), G = grund.getContext('2d'), h = new Float32Array(307200), m = new Float32Array(307200), k = (a, b, q) => { const u = (q - a) / (b - a); return u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u); }, rau = Float32Array.from({ length: 1024 }, (_, i) => Math.sin(i * 12.9898) * 43758.5453 % 1);
    for (const [cx, cy, r, n, f] of [[190, 252, 138, 26, .1], [398, 208, 74, 14, .73], [505, 297, 64, 12, .9], [65, 412, 64, 12, .89]]) for (let Y = Math.max(0, cy - r - 9 | 0); Y < Math.min(480, cy + r + 10); Y++) for (let X = Math.max(0, cx - r - 9 | 0); X < Math.min(640, cx + r + 10); X++) {
      const x = X - cx, y = Y - cy, d = Math.sqrt(x * x + y * y); if (d > r + 8.5) continue; const o = Y * 640 + X, a = Math.atan2(y, x) / Math.PI / 2 + 1, zahn = Math.PI / n * (r * (.5 + (r - d) * .017) - d * Math.abs((a * n + f) % 1 - .5) * 2), w = r * .115, R = r * .57;
      const innen = d < w ? w - 1.5 - d : Math.min(Math.max(r - 8.5 - d, Math.min(r + 8.5 - d, zahn)), Math.sqrt(d * d + R * R - 2 * d * R * Math.cos(((a * 6) % 1 - .5) * Math.PI / 3)) - r * .155, d - w); if (innen <= 0) continue;
      const nabe = k(r * .3 + 3, r * .3, d), kranz = k(r - 23, r - 20, d), H = Math.min(1, innen / 2.4) * (d < w ? 7 : 6 + 5 * Math.max(kranz, nabe * 1.5)); if (H <= h[o]) continue; h[o] = H;
      const g = Math.abs(x * .6 + y * .8) / (d + 1), q = Math.abs(x * .93 - y * .37) / (d + 1), e = g * g * g * g, u = q * q * q * q; m[o] = (.72 + .95 * e * e * e * g * g + .3 * e + .45 * u * u * u * u * q * q + rau[d * 1.6 + r & 1023] * .07) * (d < w ? 1.3 : .78 + .3 * Math.max(kranz, nabe));
    }
    const D = G.createImageData(640, 480), P = new Uint32Array(D.data.buffer), F = [[3, 7, 20], [8, 20, 52], [21, 53, 112], [54, 105, 178], [160, 204, 246]], N = 56, C = Array.from({ length: N + 1 }, (_, i) => { const t = i / N * 4, a = Math.min(3, t | 0), m = q => F[a][q] + (F[a + 1][q] - F[a][q]) * (t - a) | 0; return (255 << 24 | m(2) << 16 | m(1) << 8 | m(0)) >>> 0; });
    const bayer = Array.from({ length: 64 }, (_, i) => { let b = 0; for (let k = 0, w = i >> 3, u = i & 7 ^ w; k < 3; k++) b = b << 2 | (u >> k & 1) << 1 | w >> k & 1; return b / 64; });
    for (let Y = 0, o = 0; Y < 480; Y++) { let zug = 0; const z = ((Y - 200) / 370) ** 2, B = (Y & 7) << 3, v = Y * 131, blech = .8 + rau[Y] * .06; for (let X = 0; X < 640; X++, o++) {
      const H = h[o], l = (X - 250) / 470, L = Math.max(0, 1 - Math.sqrt(l * l + z)), rand = X < 2 || Y < 2 || X > 637 || Y > 477 ? 0 : (h[o + 1] - h[o - 1]) * .31 + (h[o + 640] - h[o - 640]) * .45; let sch = 0; if (Y > 14 && H < 9) for (let i = 1; i < 5; i++) { const s = h[o - i * 1922] - H - i * 1.4; if (s > 0) sch += s > 4 ? 1 : s / 4; } zug += (rau[X * 7 + v & 1023] - zug) * .06;
      const t = (.16 + .5 * L) * (H ? m[o] : blech + zug * .55) * (1 - sch * .17) + rand * (.03 + .085 * L), f = t * N + bayer[B | X & 7] | 0; P[o] = C[f < 0 ? 0 : f > N ? N : f];
    } } G.putImageData(D, 0, 0);
    return { grund, wort, setze, balken, stand, fenster, kasten, verlauf };
  })();
  if (!x) return W; const T = (s, X, Y, H, o) => W.setze(x, s, X, Y, H, o), deck = (a, f) => { if (a > .01) { x.globalAlpha = A * a; f(); x.globalAlpha = A; } }, A = x.globalAlpha, [a, b, c] = z === null ? [1, 0, 0] : takt(z, v);
  x.save(); x.drawImage(W.grund, 0, 0);
  if (auf) { x.fillStyle = `rgba(3,9,30,${.52 * (z === null ? 1 : Math.min(1, z / .3))})`; x.fillRect(0, 0, 640, 480);      // die Raeder treten hinter die Aufforderung zurueck
    deck(a, () => { if (w[2]) { T(w[1], 320, 42, 118, { a: .5, breit: 560 }); T(w[2], 320, 204, 118, { a: .5, breit: 592 }); } else T(w[1], 320, 100, 150, { a: .5, breit: 592 }); });
    if (v) { deck(b, () => T(v[0], 320, 50, 100, { a: .5, breit: 592, art: 1 })); deck(c, () => { T(v[1], 320, 208, 108, { a: .5, breit: 592 }); }); }
  }
  if (!auf || z !== null && z < .3) deck(auf ? 1 - a : 1, () => {
    T(w[0], 320, 46, 80, { a: .5, breit: 592 }); const E = w[0][0] === 'S', M = Math.floor(p * 256) * 64, Z = [[E ? 'MEMORY' : 'SPEICHER', .001, 1], [E ? 'DRIVE A' : 'LAUFWERK A', .2, .32], [E ? 'DISKS' : 'PLATTEN', .36, .5], [E ? 'SOUND' : 'KLANG', .56, .7], [E ? 'PRINTER' : 'DRUCKER', .76, .92]];
    W.fenster(x, 400, 162, 216, 152, 8, 0, '#020716', .6, '#071738', 1, '#0c2552'); Z.forEach(([s, von, bis], i) => { if (p < von) return; const Y = 180 + i * 26, da = p >= bis; T(s, 415, Y, 12, { art: '#a9ccf8' }); T(i ? da ? E ? 'READY' : 'BEREIT' : '' : M + ' KB', 582, Y, 12, { a: 1, art: '#dcebfd' }); x.fillStyle = da ? '#eaf5ff' : '#2f62ad'; x.fillRect(592, Y + 1, 10, 10); });
  });
  W.stand(x, p); x.restore();
}
return {FERNTEXT, WECHSEL, takt, fern};
})();
const M19 = (() => {
const {Buehne, NAH} = M5;
const {klemme, weich, abstand, achsen, RAD} = M6;
const {Band} = M20;
const {fern, takt, FERNTEXT, WECHSEL} = M21;
const $ = (s, r = document) => r.querySelector(s), el = (n, k, t) => { const e = document.createElement(n); if (k) e.className = k; if (t) e.textContent = t; return e; };
const warte = ms => new Promise(r => setTimeout(r, ms));
const VORGABE = { umschauen: 'Umschauen: ziehen', anklicken: 'Leuchtende Punkte öffnen einen Gegenstand', links_rechts: 'Links und rechts ist noch mehr', hingehen: 'Anklicken, dann gehen wir hin' };
const anker = () => { const h = location.hash.slice(1); return h === 'raum' ? '' : h; };
const WAND = [[.086, 1.682], [.086, 2.216], [1.421, 1.682], [1.421, 2.216], [.766, 1.076], [.766, 1.468], [1.708, 1.076], [1.708, 1.468]];      // Ecken der beiden Zeilen "Ach" und "so." auf der Westwand [y, z], aus der Maske von schattenspiel_packen.py
const lager = { hole(n) { try { return localStorage.getItem(n); } catch { return null; } }, lege(n, w) { try { localStorage.setItem(n, w); } catch { /* privat */ } } };
const ABSEITS = 50;                                            // Grad: was weiter seitlich liegt, kommt fuer den Tabulator erst nach dem Tisch
const GEBIETE = [['schattenspiel', 'links', ['schattenspiel']], ['regal', 'rechts', ['vcr', 'videokassetten', 'camcorder', 'boombox', 'kassettenreihe', 'fernseher', 'schubladen', 'messgeraet', 'loetstation', 'sammelkarten', 'karton_oben', 'kisten_unten']]];      // Ziel, Standpunkt, was dort haengt oder steht
const DREHORTE = ['stuhl', 'links', 'rechts', 'regal', 'gartentuer', 'fenster'];      // hier steht man frei und dreht nur den Kopf. Den Ort wechselt immer erst ein Klick
const SEITEN = {                                               // dunkel: Lampe ohne Aufnahme, danach: was vom Licht bleibt, wenn man sich abwendet
  links: { film: 'schatten', gruppe: 'projektor', ansage: 'schattenspiel', dunkel: .3, danach: 0, breit: 26, kurz: 'projektor_schalter' },
  rechts: { film: 'regal', gruppe: 'regal', ansage: 'regal', dunkel: .3, danach: .5, zurueck: 'zusammensetzen', breit: 35, kurz: 'wach_relais' },
};
const FILM_ZU = { schattenspiel: 'schatten' };                 // Gegenstand -> Aufnahme, wo die Namen nicht gleich sind
class Ablauf {
  constructor(zimmer, start, inhalt, g) {
    Object.assign(this, { r: zimmer, start0: start, g }); this.wurzel = document.documentElement; this.zustand = 'laden'; this.kapitel = ''; this.nr = 0; this.handler = new Map(); this.takte = new Set(); this.film = null; this.ton = null; this.gesehen = new Set(); this.licht0 = { lampe: true };
    this.nimmTexte(inhalt); this.fassungen = new Map([[this.sprache, inhalt]]); this.seite = ''; this.seiten = {}; this.dunkel = 1; this.aussen = 1; this.zu = false; this.schirmAn = true; this.knoepfe = new Map(); this.buehnen = new Set();
    this.raum = { x0: -2, x1: 2, y0: -1.9, y1: 1.9, ...zimmer.daten.masse?.raum }; const sw = zimmer.daten.masse?.schatten; this.schrift = sw ? [[sw.y0, sw.z0], [sw.y1, sw.z0], [sw.y1, sw.z1], [sw.y0, sw.z1]] : WAND;      // Waende und Schrift kommen aus welt.json, ohne "masse" gelten die Zahlen des ersten Zimmers
    this.teile = new Map(zimmer.daten.geometrie.teile.filter(t => t.anker && t.da !== false && (t.anker[0] || t.anker[1] || t.anker[2])).map(t => [t.name, t.anker]));
    this.anzeigenListe = new Map(); this.baue(); this.verbinde(zimmer); try { Object.defineProperty(window, 'sprache', { configurable: true, get: () => this.sprache, set: v => { this.setzeSprache(v); } }); } catch { /* schon vergeben */ } this.eingaben(); this.quelle(start.canvas); this.probe = Object.assign(document.createElement('canvas'), { width: 8, height: 6 }).getContext('2d', { willReadFrequently: true });
  }
  nimmTexte(d) {
    this.abschnitte = new Map([...d.querySelectorAll('section[id]')].map(s => [s.id, s])); this.leseLinks = [...d.querySelectorAll('.k-nav-liste a')];
    try { this.texte = JSON.parse(d.querySelector('#k-texte').content.textContent); } catch { this.texte = {}; } this.etiketten = this.texte.etiketten || {}; this.sprache = this.texte.sprache || d.documentElement?.lang || 'de';
  }
  t(a, b, c = '') { return this.texte[a]?.[b] ?? c; }
  D(de, en) { return this.sprache === 'en' ? en : de; }
  get leseseite() { return this.sprache === 'de' ? 'lesen.html' : `lesen.${this.sprache}.html`; }
  async setzeSprache(s) {
    if (!/^[a-z]{2}$/.test(s) || s === this.sprache) return s === this.sprache; let d = this.fassungen.get(s); const lauf = this.sprachLauf = {};
    if (!d) { try { const a = await fetch(new URL(s === 'de' ? 'lesen.html' : `lesen.${s}.html`, document.baseURI)); if (!a.ok) throw new Error(a.status); d = new DOMParser().parseFromString(await a.text(), 'text/html'); if (!d.querySelector('#k-texte')) throw new Error('ohne Texte'); this.fassungen.set(s, d); } catch { if (this.sprachLauf === lauf) this.hinweis(s === 'en' ? 'The English version is not here yet.' : 'Diese Fassung fehlt noch.'); return false; } }
    if (this.sprachLauf !== lauf) return false; const steht = ['einstieg', 'einstieg_touch', ...Object.keys(VORGABE)].find(k => this.t('hinweise', k, VORGABE[k]) === this.hinweisEl.textContent); this.nimmTexte(d); if (steht) this.hinweisEl.textContent = this.t('hinweise', steht, VORGABE[steht]);      // ein Hinweis, der gerade im Bild steht, wechselt mit
    lager.lege('sprache', s); this.wurzel.lang = s; this.beschrifte(); this.filmSprache(); this.nah?.sprache?.(s);
    if (this.tafel && this.abschnitte.has(this.kapitel)) this.zeigeAbschnitt(this.abschnitte.get(this.kapitel)); this.sage(this.t('ansagen', 'bereit')); return true;
  }
  verbinde(z) {                                                // auch nach einem Kontextverlust
    this.r = z; for (const b of this.buehnen || []) b.r = z; z.filme.rollladen.zu.setze(this.zu ? 1 : 0); z.vorBild = (dt, t) => this.vorBild(dt, t); z.nachBild = (dt, t) => this.nachBild(dt, t); z.wartend = an => this.hud.classList.toggle('z-wartet', an); z.treffer.kann = id => { const n = z.welt.namen.get(id); return this.heisst(n) === n && this.istZiel(n); }; if (this.eigen) z.roehre.zeige(this.eigen); for (const [n, o] of this.anzeigenListe) z.anzeige(n, o);
  }
  baue() {
    const h = this.hud = $('#hud'); h.hidden = false; this.punkteEl = $('#punkte'); this.leiste = $('#leiste'); this.hinweisEl = $('#hinweis'); this.ansage = $('#ansage'); this.etikett = $('#etikett');
    this.tonKnopf = $('#ton'); this.tonKnopf.addEventListener('click', () => this.stumm(!this.istStumm)); this.istStumm = this.start0.stumm ?? lager.hole('stumm') === '1'; this.start0.leise = an => { this.istStumm = an; this.tonText(); try { this.ton?.stumm(an); } catch { /* still */ } };
    this.fragen = $('#fragen'); this.start0.frage = () => this.frage();      // der Klick darauf kommt aus index.html, er gilt schon beim Laden
    this.zurueck = $('#zurueck'); this.zurueck.addEventListener('click', () => this.nahOffen ? this.nah.schliesse() : this.heim()); h.addEventListener('mousedown', e => { if (this.nahOffen) e.preventDefault(); });      // vor einem Gegenstand bleibt die Leiste bedienbar, die Tasten gehoeren aber weiter ihm
    $('#menue').addEventListener('click', e => { const an = this.leiste.classList.toggle('z-auf'); e.currentTarget.setAttribute('aria-expanded', an); });
    this.raender = {}; for (const s of ['links', 'rechts']) { const b = this.raender[s] = el('button', 'z-rand z-' + s); b.type = 'button'; b.addEventListener('click', () => this.wende(s)); this.hud.insertBefore(b, this.leiste); }
    const pk = this.projektorKnopf = el('button', 'z-schalter'); pk.type = 'button'; pk.dataset.ding = 'projektor'; pk.addEventListener('click', () => this.klicke('projektor')); this.hud.insertBefore(pk, this.leiste);      // der Projektor steht hinter einem und ist im Bild nie zu treffen
    this.marken = []; for (const [id, e] of Object.entries(this.etiketten)) if (e.ziel && this.teile.has(id) && id !== 'monitor' && id !== 'tower') this.marke(id, this.teile.get(id));
    if (!this.teile.has('platte_margin') && this.teile.has('tower')) this.marke('tower', this.teile.get('tower'));
    const fk = this.fahrtKnopf = el('button', 'z-wahl'); fk.type = 'button'; fk.addEventListener('click', () => this.setzeFahrten(!this.g.ohneFahrt));
    const h1 = el('h1', 'nur-ton', $('#titel h1')?.textContent.trim() || document.title); h.prepend(h1);                     // die Startueberschrift verschwindet mit dem Startbild
    this.baueDinge(); this.beschrifte();
    addEventListener('hashchange', () => this.lies());
    document.addEventListener('click', e => { const a = e.target.closest?.('a[href^="#"]'); if (!a || this.zustand !== 'an' || !a.closest('#hud,.tafel')) return; e.preventDefault(); this.leiste.classList.remove('z-auf'); $('#menue').setAttribute('aria-expanded', 'false'); if (this.nahOffen) this.nah.schliesse(); this.oeffne(a.getAttribute('href').slice(1)); });
  }
  setzeFahrten(ohne) { this.g.ohneFahrt = ohne; lager.lege('ohne_fahrt', ohne ? '1' : '0'); this.fahrtText(); this.sage(ohne ? this.D('Ohne Kamerafahrten.', 'No camera moves.') : this.D('Mit Kamerafahrten.', 'With camera moves.')); }
  fahrtText() { const b = this.fahrtKnopf; b.textContent = this.t('knoepfe', 'ohne_fahrt', 'Ohne Kamerafahrten'); b.setAttribute('aria-pressed', String(!!this.g.ohneFahrt)); }
  frageFahrt() {                                               // einmal, und nur wenn das Geraet um weniger Bewegung bittet
    if (!this.g.ruhig || this.g.ohneFahrt || lager.hole('fahrt_gefragt') === '1') return; lager.lege('fahrt_gefragt', '1'); const d = el('div', 'z-frage'), weg = this.fahrtFrageWeg = () => { this.fahrtFrageWeg = null; d.classList.remove('z-da'); setTimeout(() => d.remove(), 400); };
    const ohne = el('button', '', this.t('knoepfe', 'ohne_fahrt', 'Ohne Kamerafahrten')), gut = el('button', '', this.t('knoepfe', 'fahrt_lassen', 'So lassen')); ohne.type = gut.type = 'button'; ohne.addEventListener('click', () => { this.setzeFahrten(true); weg(); }); gut.addEventListener('click', weg);
    d.append(el('p', '', this.t('hinweise', 'fahrt_ruhig', 'Euer Gerät bittet um weniger Bewegung. Die Kamera fährt deshalb ruhiger.')), ohne, gut); $('#zimmer').append(d); d.offsetWidth; d.classList.add('z-da'); setTimeout(weg, 24000);
  }
  beschrifte() {
    const ul = el('ul'); this.leseLinks.forEach(a => { const li = el('li'), b = el('a', '', a.textContent.trim()); b.href = a.getAttribute('href'); li.append(b); ul.append(li); }); const nl = el('a', 'z-lesen', this.t('knoepfe', 'nur_lesen', 'Nur lesen')); nl.href = this.leseseite; const neig = this.g.grob && !this.geneigt && typeof globalThis.DeviceOrientationEvent?.requestPermission === 'function' && this.r.neigung ? el('button', '', this.t('knoepfe', 'neigen', 'Mit dem Handy umschauen')) : ''; if (neig) { neig.type = 'button'; neig.addEventListener('click', async () => { this.geneigt = await this.r.neigung(); if (this.geneigt) neig.remove(); }); this.r.neigtFrei?.then(frei => { if (frei) neig.remove(); }); }      // nur wo das Geraet erst um Erlaubnis fragt, sonst geht es beim ersten Tipp von selbst an
    this.leiste.replaceChildren(ul, nl, neig, this.fahrtKnopf); this.fahrtText(); this.leiste.setAttribute('aria-label', this.D('Inhalt', 'Contents'));
    this.tonText(); this.zurueck.textContent = this.t('knoepfe', 'zurueck', 'Zurück'); $('#menue').textContent = this.D('Inhalt', 'Contents'); this.projektorText(); const l = $('#lesen'); l.textContent = this.t('knoepfe', 'nur_lesen', 'Nur lesen'); l.href = this.leseseite; const sp = $('.sprung'); if (sp) { sp.href = this.leseseite; sp.textContent = this.D('Zur Lesefassung', 'Read the text version'); }
    this.r.canvas.setAttribute('aria-label', this.t('ansagen', 'zimmer', 'Interaktives Zimmer')); this.raender.links.setAttribute('aria-label', this.D('Nach links schauen', 'Look left')); this.raender.rechts.setAttribute('aria-label', this.D('Nach rechts schauen', 'Look right'));
    if (this.texte.seite?.titel) document.title = this.texte.seite.titel; for (const [q, w] of [['#an', this.t('laden', this.g.grob ? 'fertig_touch' : 'fertig')], ['#titel h1', this.t('laden', 'titel')], ['#titel p', this.t('laden', 'zeile').split('\n')[0]], ['#titel .beleg', this.t('laden', 'zeile').split('\n')[1]], ['#leise', this.t('knoepfe', this.istStumm ? 'mit_ton' : 'ohne_ton')], ['#fragen span', this.t('knoepfe', 'fragen')], ['#nurlesen', this.t('knoepfe', 'nur_lesen')], ['#beispiel', this.t('knoepfe', 'direkt_zum_beispiel')]]) { const e = $(q); if (e && w && e.textContent !== w) e.textContent = w; if (e?.tagName === 'A') e.href = this.leseseite + (q === '#beispiel' ? '#margin' : ''); } if (this.fragen) this.fragen.href = this.leseseite + '#kontakt';
    this.dinge.setAttribute('aria-label', this.D('Gegenstände im Zimmer', 'Objects in the room')); for (const [id, b] of this.knoepfe) { const e = this.etiketten[id]; b.textContent = e ? e.titel + (e.zeile ? '. ' + e.zeile : '') : id; } this.ueber = undefined;
  }
  baueDinge() {
    const g = this.dinge = el('div', 'z-dinge'), o = this.r.daten.orte.stuhl || Object.values(this.r.daten.orte)[0], w = p => Math.atan2(p[0] - o.pos[0], p[1] - o.pos[1]) / RAD, reihe = v => v < -ABSEITS ? 2000 + v : v > ABSEITS ? 1000 + v : v; g.setAttribute('role', 'group'); g.hidden = true;
    const L = Object.keys(this.etiketten).filter(id => this.teile.has(id) && id !== 'regal').map(id => [id, w(this.teile.get(id))]).sort((a, b) => reihe(a[1]) - reihe(b[1]));
    for (const [id, winkel] of L) { const b = el('button'); b.type = 'button'; b.dataset.ding = id; b.addEventListener('focus', () => { if (!this.fokusStill) this.steuereAn(id); }); b.addEventListener('blur', () => { if (this.tastFokus === id) this.tastFokus = null; }); b.addEventListener('click', () => this.klicke(id)); this.knoepfe.set(id, b); g.append(b); }
    $('#zimmer').insertBefore(g, this.ansage);
  }
  steuereAn(id) {
    this.tastFokus = this.tastId = id; if (this.zustand !== 'an' || this.nahOffen) return; const c = this.r.kamera, p = this.teile.get(id); if (this.tafel || this.kapitel) { this.kapitel = ''; this.merke(''); this.schliesseTafel(); }
    if (!DREHORTE.includes(c.ort) || !c.sieht(p)) this.nachHause(); c.schaue(p); this.hinweis(null);
  }
  fokussiere(e) { if (!e) return; this.fokusStill = true; e.focus({ preventScroll: true }); this.fokusStill = false; }
  marke(id, p) { const b = el('button', 'z-punkt'); b.type = 'button'; b.tabIndex = -1; b.setAttribute('aria-hidden', 'true'); const unter = e => { const r = b.getBoundingClientRect(), x = e.clientX, y = e.clientY; if (!e.detail && e.type === 'click' || Math.hypot(x - r.x - r.width / 2, y - r.y - r.height / 2) < 11 || !this.r.auf) return id; const n = this.r.teilBei(x, y, 2); return n && n !== id && this.knoepfe.has(n) ? n : id; }; b.addEventListener('click', e => { if (!(this.doppelt(e, true) && this.unterwegs)) this.klicke(unter(e)); }); const ueber = e => { if (e.pointerType === 'touch') return; const r = b.getBoundingClientRect(), c = this.r.canvas.getBoundingClientRect(); this.r.zeigerPx = [e.clientX - c.left, e.clientY - c.top]; this.markeAn = id; this.markeMitte = Math.hypot(e.clientX - r.x - r.width / 2, e.clientY - r.y - r.height / 2) < 11; }; b.addEventListener('pointerenter', ueber); b.addEventListener('pointermove', ueber); b.addEventListener('pointerleave', () => { if (this.markeAn === id) this.markeAn = null; }); b.dataset.marke = id; this.punkteEl.append(b); this.marken.push({ id, p, b, da: 0, frei: true }); }
  tonText() { this.tonKnopf.textContent = this.istStumm ? this.t('knoepfe', 'ton_an', 'Ton an') : this.t('knoepfe', 'ton_aus', 'Ton aus'); }
  sage(t) { this.ansage.textContent = ''; setTimeout(() => { this.ansage.textContent = t; }, 60); }
  hinweis(t, ms = 6500) { clearTimeout(this.hUhr); clearTimeout(this.hFolge); if (!t) { this.hinweisEl.classList.remove('z-da'); return; } this.hinweisEl.textContent = t; this.hinweisEl.classList.add('z-da'); this.hUhr = setTimeout(() => this.hinweisEl.classList.remove('z-da'), ms); }
  klang(n, o) { try { return this.ton?.klang(n, o); } catch { return null; } }
  schleife(n, an, o) { try { this.ton?.schleife(n, an, o); } catch { /* still */ } }
  szene(n) { if (n !== this.szeneJetzt) { this.szeneJetzt = n; try { this.ton?.szene(n); } catch { /* still */ } } }
  stumm(an) { this.istStumm = an; lager.lege('stumm', an ? '1' : '0'); if (!an && !this.tonAn) this.starteTon(); try { this.ton?.stumm(an); } catch { /* still */ } this.tonRechner(); this.tonText(); this.sage(this.t('ansagen', an ? 'ton_aus' : 'ton_an')); }
  starteTon() { if (this.tonAn || !this.ton) return; this.tonAn = true; try { const p = this.ton.starten(); this.ton.stumm(!!this.istStumm); p?.catch?.(() => {}); this.szeneJetzt = null; this.szene(this.szeneName()); this.schleife('raum', true, { blende: 3 }); this.schleife('garten', true, { blende: 5 }); this.schleife('uhr', true, { blende: 4 }); if (this.zustand === 'an') this.folge('rechner_an'); } catch { /* still */ } }
  tonRechner() { const F = this.film; if (F?.sys && F.sys.tonAn === !!this.istStumm) { F.sys.tonAn = !this.istStumm; if (F.W) F.W.dreck = true; } }      // der Schalter in der Leiste des Rechners zeigt dasselbe
  folge(n) { try { this.ton?.ablauf?.(n); } catch { /* still */ } }
  setzeTon(t) { this.ton = t; this.tonVomRechner(); try { t.vorladen?.(); } catch { /* still */ } if (this.zustand === 'an' && this.gestenDa) this.starteTon(); }
  szeneName() { return { monitor: 'monitor', fenster: 'fenster', gartentuer: 'fenster', spieler: 'spieler', regal: 'regal', rechts: 'regal' }[this.r.kamera.ort] || 'zimmer'; }
  quelle(c) { this.r.roehre.zeige(c); this.eigen = c; }
  setzeFilm(f, m) {
    if (!f) { this.start0.filmFehlt = true; this.fernStand = ''; return; } this.film = f; this.filmModul = m || null; this.tonVomRechner(); this.filmSprache(); this.tonRechner();
    try { f.ereignis((n, d) => { try { if (this.vomRechner(n, d || {})) return; if (this.zustand === 'an') this.ton?.signal?.(n, d); } catch (e) { console.warn('Rechner:', n, e.message); } }); } catch { /* ohne Ereignisse */ }
    if (this.wunsch) { const w = this.wunsch; this.wunsch = null; this.zeige(...w); }
  }
  tonVomRechner() { const p = this.filmModul?.tonPuffer; if (p) this.ton?.rezepte?.(p); }      // Klaenge, die der Rechner selbst rechnet (system/toene.js)
  vomRechner(n, d) {
    const um = (w, jetzt) => w === undefined ? !jetzt : !!w; if (n === 'probe') { d.antwort?.(!!this.ton?.probe?.(d)); return true; } if (n === 'sprache') { this.setzeSprache(d.sprache); return true; } if (n === 'stumm') { if (!!d.an !== !!this.istStumm) this.stumm(!!d.an); return true; }
    if (n === 'eingabe') { if (!('text' in d)) return false; this.frage(d.text, d.betreff); return true; } if (n === 'mail') { const a = this.brief(d.text, d.betreff).querySelector('.k-knopf'); a.hidden = true; $('#zimmer').append(a); a.click(); a.remove(); return true; }
    if (n === 'zimmer_stand') { d.antwort?.({ lampe: this.licht('lampe'), rollo: !this.zu, radio: !!this.radioAn }); return true; }
    if (n === 'ziel') { if (d.adresse) return false; const id = d.id; if (id && id !== this.kapitel && this.zustand === 'an') this.spaeter(350, () => this.abschnitte.has(id) && id !== 'start' && this.oeffne(id)); return true; }
    if (n === 'licht') { const g = d.gruppe || 'lampe'; if (g in this.r.L && g !== 'monitor') this.licht(g, um(d.an, this.licht(g))); d.antwort?.(true, this.licht(g)); return true; } if (n === 'rollo') { this.rollladen(!um(d.auf, !this.zu)); d.antwort?.(true, !this.zu); return true; } if (n === 'radio') { this.radio(um(d.an, this.radioAn)); d.antwort?.(true, this.radioAn); return true; }
    if (n === 'woche') { d.antwort?.(this.hatWoche); if (d.los && this.hatWoche) this.spaeter(250, () => this.woche()); return true; } if (n === 'gehe') { this.spaeter(250, () => this.geheZu(d.ort)); return true; } if (n === 'druck' && d.zeilen) { this.drucke(d); return true; } if (n === 'programm') { this.laeuft = d.an ? d.id : this.laeuft === d.id ? '' : this.laeuft; if (d.an) this.gesehen.add(d.id); return true; } if (n === 'aus') { this.rechnerAus(); return true; }
    if (n === 'geraet') { (this.geraete ||= {})[d.teil] = !!d.an; if (d.teil === 'taste') this.klang('taste', { laut: .7 }); else if (d.teil === 'platte' && d.an) this.klang('zugriff', { laut: .6 }); $('#zimmer').dispatchEvent(new CustomEvent('geraet', { detail: { ...d } })); return true; } return false;
  }
  geheZu(o) { if (!o || this.zustand !== 'an') return; if (['zimmer', 'stuhl', 'raum'].includes(o)) this.nachHause(); else if (o === 'gartentuer') this.zurGartentuer(); else if (this.abschnitte.has(o)) this.oeffne(o); else if (o in SEITEN) this.zurSeite(o); else if (this.istZiel(o)) this.klicke(o); else if (o in this.r.daten.orte) { this.nr++; this.kapitel = ''; this.merke(''); this.schliesseTafel(); this.gehe(o); } }
  radio(an) { this.radioAn = an; this.klang('taste'); if (this.nah?.radio) this.nah.radio(an); else this.schleife('musik', an, { blende: 1.2 }); }
  drucke({ titel = '', zeilen = [] }) {
    this.gedruckt = { titel: String(titel), zeilen: zeilen.map(String), neu: true }; const steht = this.teile.has('drucker'), n = Math.min(18, zeilen.length + 2), nr = this.druckNr = (this.druckNr || 0) + 1, gilt = () => this.druckNr === nr;
    for (let i = 0; i < n; i++) setTimeout(() => gilt() && this.klang('s_nadel', steht ? { ort: this.teile.get('drucker') } : {}), 200 + i * 310); if (steht) this.hinweis(this.t('nachricht', this.g.grob ? 'druckt_touch' : 'druckt'), 9000); else setTimeout(() => gilt() && this.zeigeBlatt(), 500 + n * 310);
  }
  zeigeBlatt() { const B = this.gedruckt; if (!B) return; B.neu = false; if (this.nahKann?.drucker?.includes('zeilen') && this.oeffneNah('drucker', { blatt: 3, titel: B.titel, zeilen: B.zeilen })) return; const k = el('div', 'z-brief'); k.append(el('h2', '', B.titel || this.t('nachricht', 'ausdruck', 'Ausdruck')), el('pre', 'z-blatt', B.zeilen.join('\n'))); this.zeigeTafel({ titel: B.titel, knoten: k }); this.tafel.bleib = true; }
  rechnerAus() { if (!this.schirmAn) return; this.rechnerIstAus = true; this.schirmAn = false; this.licht0.monitor = false; this.folge('rechner_aus'); this.r.roehre.schalte(false); this.hinweis(this.t('nachricht', this.g.grob ? 'aus_touch' : 'aus'), 8000); if (this.r.kamera.ort === 'monitor') this.spaeter(1500, () => this.gehe('stuhl')); }
  filmSprache() { const f = this.film; if (!f) return; if (f.sprache) f.sprache(this.sprache); else f.setze?.({ sprache: this.sprache }); }
  kannFilm(k) { return !this.filmModul?.KAPITEL || this.filmModul.KAPITEL.includes(k); }
  zeige(k, o = {}) { if (!k) return; if (!this.film) { this.wunsch = [k, o]; return; } if (!this.kannFilm(k)) k = 'schreibtisch'; this.film.zeige(k, o); if (this.eigen !== this.film.canvas) this.quelle(this.film.canvas); }
  get filmKapitel() { return this.film?.kapitel; }
  spaeter(ms, f) { const nr = this.nr; setTimeout(() => { if (this.nr === nr) f(); }, ms); }
  fernbild() {
    const S = this.start0; if (!S.canvas || this.eigen !== S.canvas || this.zustand === 'laden') return; const los = this.zustand === 'an', jetzt = performance.now() / 1000, z = los || this.g.ruhig ? null : jetzt - (this.fernSeit ||= jetzt), T = FERNTEXT[this.sprache] || FERNTEXT.de, V = WECHSEL[this.sprache] || WECHSEL.de, stand = [this.sprache, los, S.filmFehlt, z === null || takt(z, V)].join(); if (stand === this.fernStand) return; this.fernStand = stand;
    const x = S.canvas.getContext('2d'); if (los && S.filmFehlt) { x.fillStyle = '#000'; x.fillRect(0, 0, 640, 480); } else fern(x, 1, z, this.g.grob ? [T[0], T[3]] : T.slice(0, 3), !los, los, V); S.neu = true;
  }
  async rechnerAn() { await Promise.all([this.start0.holeFilm?.(), warte(this.g.ruhig ? 0 : 550)]); if (this.film?.kapitel === 'laden') this.zeige('schreibtisch'); if (this.eilig) this.ueberspringe(); }
  startet(n) { return this.einstieg ? this.einstieg === this.nr : this.r.kamera.ort === 'monitor' && ['hochfahren', 'einstieg'].includes(this.film?.kapitel) && (!n || n === 'schirm' || n === 'monitor' || !this.istZiel(n)); }
  ueberspringe() { this.eilig = true; const F = this.film; if (!F || !['laden', 'hochfahren', 'einstieg'].includes(F.kapitel)) return; if (F.kapitel === 'laden') this.zeige('schreibtisch'); this.zeige('schreibtisch', { sofort: true }); }
  async schiebe(teil, id, args, hinweis) { if (!this.film?.schiebe) { this.programm(id || 'verzeichnis', hinweis, { args }); return; } this.programm('', hinweis); const nr = this.nr; await this.gang; if (this.nr === nr) this.einlesen(teil, id, args); }
  einlesen(teil, id, args) { const F = this.film; if (!F?.schiebe) { this.zeige(id || 'verzeichnis', { args }); return; } if (this.eigen !== F.canvas) this.quelle(F.canvas); F.schiebe(teil, id, args); }
  programm(k, hinweis, o) {
    this.nr++; this.kapitel = ''; this.merke(''); this.schliesseTafel(); this.r.filme.beende(); this.weckeSchirm(); this.zeige(k, o); if (this.r.kamera.ort !== 'monitor' || this.r.kamera.fahrt) this.gehe('monitor'); else { this.r.kamera.geheZu('monitor'); this.rueckeBild(); } this.hinweis(hinweis, 7000); if (this.g.grob && k === 'eingabe') this.schreibfeld(); else this.r.canvas.focus({ preventScroll: true });
  }
  weckeSchirm() { if (this.schirmAn) return; this.licht('monitor', true); if (this.rechnerIstAus) { this.rechnerIstAus = false; this.folge('rechner_an'); this.zeige('schreibtisch'); } }
  schreibfeld() {
    let f = this.feld; if (!f) {
      f = this.feld = el('input', 'z-feld'); f.type = 'text'; f.autocomplete = 'off'; f.spellcheck = false; f.setAttribute('autocapitalize', 'off'); f.setAttribute('autocorrect', 'off'); f.setAttribute('enterkeyhint', 'send'); f.setAttribute('aria-label', this.D('Text für den Monitor', 'Text for the monitor')); let alt = '';
      const gib = key => this.film?.taste?.({ key, preventDefault() {} }); f.addEventListener('input', () => { const n = f.value; let i = 0; while (i < alt.length && i < n.length && alt[i] === n[i]) i++; for (let j = alt.length; j > i; j--) gib('Backspace'); for (const c of n.slice(i)) gib(c); alt = n; });
      f.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); alt = f.value = ''; gib('Enter'); if (this.film?.schreibt === false) f.blur(); } else if (e.key === 'Escape') f.blur(); else if (e.key === 'Backspace' && !f.value) gib('Backspace'); }); f.addEventListener('focus', () => { alt = f.value = ''; }); f.addEventListener('blur', () => this.rueckeBild()); $('#zimmer').append(f);
    } if (document.activeElement !== f) f.focus({ preventScroll: true });
  }
  async neustart() {
    const nr = ++this.nr, gilt = () => this.nr === nr; this.neustarts = (this.neustarts || 0) + 1; this.hinweis(null); this.schirmAn = true; this.folge('rechner_aus'); this.r.roehre.schalte(false); await warte(1300); if (!gilt()) { this.r.roehre.schalte(true); return; }
    this.folge('rechner_an'); this.rechnerIstAus = false; if (this.kannFilm('schreibtisch')) { this.film?.zeige('laden'); this.zeige('schreibtisch'); this.r.roehre.schalte(true); return; }
    this.zeige('margin', { sofort: true }); this.zeige('laden'); this.film?.fortschritt?.(1); this.r.roehre.schalte(true); await warte(5200); if (gilt()) this.zeige('verzeichnis');
  }
  bandAuf(k) {
    if (!this.film?.baender?.().includes(k) || !this.r.welt.flaechen.has('fernseher')) return false; try { this.band ||= new Band(this.film, { ruhig: this.g.ruhig }); } catch { return false; } this.klang('video_einzug'); this.band.lege(k);
    if (!this.bandAn) { this.bandAn = true; this.tvAlt = this.anzeigenListe.get('fernseher'); this.anzeige('fernseher', { canvas: this.band.canvas, tick: t => this.band.tick(t), takt: 25, kraft: .9, roehre: true }); } if (!this.licht('regal')) this.licht('regal', true); return true;
  }
  bandAb() { if (!this.bandAn) return; this.bandAn = false; this.band.film.halte(); if (this.tvAlt) this.anzeige('fernseher', this.tvAlt); this.bandLeisteUhr?.(); this.bandLeisteUhr = null; }
  bandLeiste() {
    const w = el('div', 'z-band'), D = (a, b) => this.D(a, b), zeit = el('output'), k = (t, a, f) => { const b = el('button', '', t); b.type = 'button'; b.setAttribute('aria-label', a); b.addEventListener('click', () => { f(); this.klang('taste'); male(); }); w.append(b); return b; }, B = this.band; w.setAttribute('role', 'group'); w.setAttribute('aria-label', D('Videorekorder', 'Video recorder'));
    k(D('Rücklauf', 'Rewind'), D('Rücklauf', 'Rewind'), () => { B.tempo = B.tempo === -4 ? 1 : -4; this.klang('spulen'); }); k(D('Bild zurück', 'Frame back'), D('Ein Bild zurück', 'One frame back'), () => B.schritt(-1)); const halt = k('', '', () => { B.tempo = B.tempo ? 0 : 1; }); k(D('Bild vor', 'Frame on'), D('Ein Bild vor', 'One frame forward'), () => B.schritt(1)); w.append(zeit);
    const male = () => { const s = B.tempo ? D('Standbild', 'Pause') : D('Weiter', 'Play'); if (halt.textContent !== s) { halt.textContent = s; halt.setAttribute('aria-label', s); } zeit.textContent = D('Bild ', 'Frame ') + B.bild; }; male(); this.bandLeisteUhr?.(); let n = 0; const ab = this.jedesBild(() => { if (!w.isConnected && n > 60) { ab(); return; } if (++n % 6 === 0) male(); }); this.bandLeisteUhr = ab; return w;
  }
  kassetten() {                                                // Videokassetten: aussuchen, was auf dem Fernseher laeuft
    const D = (a, b) => this.D(a, b), k = el('div', 'z-kassetten'), h = el('h2', '', this.etiketten.videokassetten?.titel || 'Videokassetten'), ul = el('ul'), knopf = []; k.append(h, el('p', '', D('Die ausgesuchte Kassette läuft auf dem Fernseher.', 'The tape you pick plays on the television.')));
    const da = this.film?.baender?.() || [], L = [['einstieg', D('Eine Woche, 30 Minuten', 'One week, 30 minutes')], ...[...this.abschnitte.values()].map(s => ['vorspann_' + s.dataset.film, s.querySelector('h1,h2,h3')?.textContent.trim()])].filter(([n]) => da.includes(n));
    const lege = (f, b) => { if (!this.bandAuf(f)) return; knopf.forEach(q => q.setAttribute('aria-pressed', String(q === b))); if (!leiste.isConnected) { const y = b.getBoundingClientRect().y; leiste = this.bandLeiste(); ul.after(leiste); const r = this.tafel?.getBoundingClientRect(), d = r ? Math.min(y - b.getBoundingClientRect().y, innerHeight - 12 - r.bottom) : 0; if (d > 1) this.tafel.style.translate = `0 ${d}px`; /* die Tafel waechst nach unten, die Liste bleibt unter der Maus stehen */ leiste.scrollIntoView({ block: 'nearest', behavior: this.g.ruhig ? 'auto' : 'smooth' }); } }; let leiste = el('div', 'z-bandplatz'); for (const [f, t] of L) { const li = el('li'), b = el('button', '', t); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', () => lege(f, b)); knopf.push(b); li.append(b); ul.append(li); } k.append(ul); return k;
  }
  fundkiste() {
    const D = (a, b) => this.D(a, b), da = this.angefasst || new Set(), alle = Object.keys(this.etiketten).filter(id => this.teile.has(id) && !['regal', 'kisten_unten'].includes(id) && this.istZiel(id)), offen = alle.filter(id => !da.has(id)), n = alle.length - offen.length, k = el('div', 'z-kassetten'), ul = el('ul');
    k.append(el('h2', '', this.etiketten.kisten_unten?.titel || D('Fundkiste', 'Box of finds')), el('p', '', !offen.length ? D(`Alle ${alle.length} Dinge im Zimmer habt ihr angefasst. Jetzt fehlt nur noch eure Frage.`, `You have touched all ${alle.length} things in the room. Only your question is missing now.`) : n ? D(`${n} von ${alle.length} Dingen im Zimmer habt ihr schon angefasst. Diese hier zum Beispiel noch nicht:`, `You have touched ${n} of the ${alle.length} things in the room. These, for example, not yet:`) : D(`${alle.length} Dinge im Zimmer lassen sich anfassen. Zum Beispiel diese:`, `You can touch ${alle.length} things in the room. These, for example:`)));
    for (let i = offen.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [offen[i], offen[j]] = [offen[j], offen[i]]; } for (const id of offen.slice(0, 6)) { const li = el('li'), b = el('button', '', this.etiketten[id].titel); b.type = 'button'; b.dataset.fund = id; b.addEventListener('click', () => { this.schliesseTafel(); this.klicke(id); }); li.append(b); ul.append(li); }
    if (offen.length) k.append(ul); else { const b = el('button', 'z-kopie', this.t('knoepfe', 'fragen', 'Thomas fragen')); b.type = 'button'; b.addEventListener('click', () => this.frage()); k.append(b); } return k;
  }
  frage(text, betreff) {
    this.leiste.classList.remove('z-auf'); if (this.nahOffen) this.nah.schliesse?.(); const da = this.tafel?.querySelector('.z-brief textarea'); if (da && text === undefined) { da.focus(); return; }
    const k = el('div'); k.append(el('h2', '', this.t('nachricht', 'titel', 'Woran hängt es bei euch?')), el('p', '', this.t('nachricht', 'satz'))); const f = this.brief(text, betreff); f.prepend(...k.childNodes); this.zeigeTafel({ titel: this.t('knoepfe', 'fragen', 'Thomas fragen'), knoten: f }); this.tafel.bleib = true; if (!this.g.grob) f.querySelector('textarea').focus({ preventScroll: true });
  }
  eigenerFall() { let f; try { f = this.nah?.fall?.() || this.film?.eingabe?.(); } catch { /* dann eben leer */ } return String((typeof f === 'object' ? f?.text : f) || '').trim(); }
  nimmFall() { const f = this.eigenerFall(), alt = this.fallAlt, e = this.entwurf || ''; if (!f || f === alt) return; this.fallAlt = f; this.entwurf = alt && e.includes(alt) ? e.replace(alt, () => f) : e.includes(f) ? e : [e.trim(), f].filter(Boolean).join('\n\n'); }
  brief(text, betreff) {
    const N = (n, w = '') => this.t('nachricht', n, w), kn = this.abschnitte.get('kontakt'), adr = decodeURIComponent(kn?.querySelector('a[href^="mailto:"]')?.getAttribute('href').slice(7).split('?')[0] || ''), k = el('div', 'z-brief'), lab = el('label', '', N('feld', 'Eure Nachricht')), feld = el('textarea'), a = el('a', 'k-knopf', this.t('knoepfe', 'mail', 'Als E-Mail öffnen')), b = el('button', 'z-kopie', this.t('knoepfe', 'kopieren', 'E-Mail-Adresse kopieren')), adresse = el('a', '', adr);
    feld.id = lab.htmlFor = 'z-nachricht'; feld.maxLength = 1500; feld.placeholder = kn?.querySelector('.k-beispiele li')?.textContent.trim() || ''; if (text === undefined) this.nimmFall(); feld.value = (text ?? this.entwurf ?? '').trim(); b.type = 'button'; adresse.href = 'mailto:' + adr; const neu = () => { const s = feld.value.trim(); a.href = `mailto:${adr}?subject=${encodeURIComponent(betreff || N('betreff', 'Meine Frage an Thomas'))}` + (s ? '&body=' + encodeURIComponent(s.replace(/\r?\n/g, '\r\n')) : ''); }; neu(); feld.addEventListener('input', () => { this.entwurf = feld.value; neu(); });
    const kopiere = async () => { try { if (document.featurePolicy?.allowsFeature('clipboard-write') === false) throw 0; await navigator.clipboard.writeText(adr); return true; } catch { const f = el('textarea', 'z-feld'); f.value = adr; f.readOnly = true; k.append(f); f.select(); let gut = false; try { gut = document.execCommand('copy'); } catch { /* gesperrt */ } f.remove(); b.focus({ preventScroll: true }); return gut; } };
    b.addEventListener('click', async () => { const gut = await kopiere(); b.textContent = gut ? this.t('knoepfe', 'kopiert', 'Kopiert') : adr; this.sage(b.textContent); }); const p = el('p', 'k-weg'), q = el('p', 'z-klein'); p.append(a); q.append(adresse); k.append(lab, feld, p, el('p', 'z-klein', N('erst_dort')), q, b); return k;
  }
  bereit() { if (this.zustand !== 'laden') return; this.zustand = 'bereit'; this.steht = warte(640); this.wurzel.classList.add('z-bereit');      // so lange loest das gerechnete Zimmer noch das Startbild ab: vorher faehrt niemand los
    this.frageFahrt(); this.sage(this.t('ansagen', 'bereit')); if (this.start0.gefragt) this.frage(); const h = anker(); if (this.start0.gewollt !== undefined) this.schalteEin(this.start0.gewollt); else if (h && this.kenntZiel(h)) this.schalteEin(h, false); }
  kenntZiel(h) { return this.abschnitte.has(h) || h in this.r.daten.orte; }
  async schalteEin(kapitel = '', geste = true, gleich = false) {      // gleich: ohne den Gang zum Monitor (Tests)
    if (this.zustand === 'laden') { this.start0.gewollt = kapitel; return; } if (this.zustand === 'an') { if (kapitel) this.oeffne(kapitel); return; } if (this.tafel) this.schliesseTafel();
    this.zustand = 'an'; this.seitAn = gleich ? -1e4 : performance.now(); this.dinge.hidden = false; this.gestenDa = geste; if (geste) { if (this.tonAn) this.folge('rechner_an'); else this.starteTon(); } this.wurzel.classList.add('z-an'); this.wurzel.classList.remove('z-bereit'); this.start0.halte?.(); const R = this.r, nr = ++this.nr, k = kapitel && this.kenntZiel(kapitel) ? kapitel : '';
    await this.steht; if (this.nr !== nr) return; if (gleich && !k) { this.start0.holeFilm?.(); this.zeige('schreibtisch', { sofort: true }); return this.gehe('stuhl'); } if (k) { this.rechnerAn(); this.oeffne(k, { ersetzen: true }); return; }
    const gilt = () => this.nr === nr; this.einstieg = nr; this.rechnerAn(); const da = await this.gehe('monitor', { dauer: 3 }); if (!gilt()) return; this.einstieg = 0; if (!da) { await this.gehe('stuhl'); return; }
    R.canvas.focus({ preventScroll: true }); for (let i = 0; gilt() && i < 400 && (!this.film ? !this.start0.filmFehlt : ['laden', 'hochfahren', 'einstieg'].includes(this.film.kapitel)); i++) await warte(120); await warte(700); if (gilt() && (!this.film || this.film.kapitel === 'schreibtisch')) { if (this.film) this.hinweis(this.t('hinweise', this.g.grob ? 'einstieg_touch' : 'einstieg'), 9000); else this.ohneRechner(); }
  }
  ohneRechner() { this.hinweis(this.t('hinweise', 'ohne_rechner', this.D('Der Rechner lädt gerade nicht. Dasselbe steht in der Lesefassung.', 'The computer is not loading right now. The reading version says the same.')), 20000); const a = el('a', '', this.t('knoepfe', 'nur_lesen', 'Nur lesen')); a.href = this.leseseite; a.style.cssText = 'pointer-events:auto;color:inherit;display:inline-block;padding:.6rem .5rem;margin:-.6rem 0'; this.hinweisEl.append(' ', a); }
  einstiegAus() { if (!this.einstieg || this.einstieg !== this.nr) return false; this.nr++; this.einstieg = 0; this.hinweis(null); this.gehe('stuhl'); return true; }
  erkunde() {
    const neu = !this.gesehen.has('links_rechts'); this.gesehen.add('links_rechts'); if (!neu || this.gesehen.has('seite')) { if (this.gesehen.has('umschauen')) this.sageAnklicken(); return; } this.hinweis(this.t('hinweise', 'links_rechts', VORGABE.links_rechts), 6000); this.wurzel.classList.add('z-winkt'); setTimeout(() => this.wurzel.classList.remove('z-winkt'), 6000);
    this.hFolge = setTimeout(() => { if (!this.gesehen.has('umschauen') && this.zustand === 'an' && !this.tafel && !this.nahOffen && this.r.kamera.ort === 'stuhl') this.hinweis(this.t('hinweise', 'umschauen', VORGABE.umschauen)); }, 7200);
  }
  licht(g, an) {
    const f = this.r.L[g], w = this.licht0[g]; if (an === undefined) return w === undefined ? !!f && f.ziel > .4 : !!w; this.licht0[g] = an; this.setzeLicht(g);
    if (g === 'lampe') this.klang(an ? 'lampe_an' : 'lampe_aus'); if (g === 'projektor') this.folge(an ? 'projektor_an' : 'projektor_aus'); if (g === 'monitor') { this.schirmAn = !!an; this.r.roehre.schalte(!!an); this.klang(an ? 'monitor_ein' : 'monitor_aus'); } const n = { lampe: this.D('Lampe', 'Lamp'), projektor: this.D('Projektor', 'Projector'), monitor: 'Monitor' }[g]; if (n) this.sage(n + (an ? this.D(' an.', ' on.') : this.D(' aus.', ' off.'))); return !!an;
  }
  setzeLicht(g) { const w = this.licht0[g]; if (g === 'aussen') { this.r.schalte(g, this.zu ? .05 : this.aussen); return; } if (g === 'monitor') { this.r.schalte(g, 1); return; } if (w !== undefined) this.r.schalte(g, (w === true ? 1 : +w) * (g === 'lampe' ? this.dunkel * (this.zu ? .8 : 1) : 1)); }
  dimme(k) { if (k === this.dunkel) return; this.dunkel = k; this.setzeLicht('lampe'); }
  rollladen(zu) { if (zu === !!this.zu) return; this.zu = zu; this.r.filme.rollladen.zu.ziel = zu ? 1 : 0; this.klang(zu ? 'rollladen' : 'rollladen_auf'); try { this.ton?.rollladen?.(zu ? 1 : 0); } catch { /* still */ } this.setzeLicht('aussen'); this.setzeLicht('lampe'); this.sage(zu ? this.D('Das Rollo ist unten.', 'The blind is down.') : this.D('Das Rollo ist oben.', 'The blind is up.')); }
  gehe(ort, o) { ort = this.r.ersatzort(ort); const K = this.r.kamera; if (K.ort?.startsWith(NAH) && K.orte[K.ort]?.eigen) K.orte[K.ort].weg = this.r.nahorte.weg(K.ort.slice(NAH.length), ort); if (!this.r.filme.jetzt) this.r.filme.beende();      // eine Aufnahme, die gerade erst startet, gehoert zum alten Platz: sonst laeuft sie am naechsten los und verdunkelt ihn
    if (this.seite && ort !== this.seite) this.verlasseSeite(); if (ort !== 'monitor' && this.feld) this.feld.blur(); this.szene({ fenster: 'fenster', gartentuer: 'fenster', monitor: 'monitor', spieler: 'spieler', regal: 'regal', rechts: 'regal' }[ort] || 'zimmer'); this.wurzel.dataset.ort = ort; const p = this.gang = this.r.gehe(ort, o); p.then(q => { const da = this.r.kamera.ort; if (q && ort === 'stuhl' && da === ort && !this.tafel && !this.nahOffen) this.erkunde(); if (!q && this.gang === p && da !== ort) this.wurzel.dataset.ort = da; });      // false ohne neueren Auftrag: Bilder liessen sich nicht laden, man steht noch, wo man war
    this.stilleAus(); if (this.tafel || ort === 'monitor') Promise.resolve().then(() => (this.tafel || this.r.kamera.ort === 'monitor') && this.rueckeBild()); return p; }
  stilleAus() { this.r.stille = false; }
  wende(s) { this.gestenDa = true; this.starteTon(); this.tat('umschauen'); this.r.kamera.drehe(s === 'links' ? -.62 : .62, 0, 3.4); }
  loeseSpur() { try { this.tonfilm?.abbruch?.(.5); } catch { /* still */ } this.tonfilm = null; }
  spur(name, mitBild) { this.loeseSpur(); try { this.tonfilm = this.ton?.ablauf?.(name, mitBild ? { film: this.r.filme } : {}); } catch { /* still */ } }
  async zurSeite(s) {
    const R = this.r, S = SEITEN[s]; if (!S || this.seite === s) return; const nr = ++this.nr, gilt = () => this.nr === nr && this.seite === s, ort = R.daten.orte[s] ? s : ''; if (this.seite) this.verlasseSeite(); this.seite = s; const mal = this.seiten[s] = (this.seiten[s] || 0) + 1;
    this.randZu = true; this.gesehen.add('seite'); this.kapitel = ''; this.merke(''); this.schliesseTafel(); this.hinweis(null); const film = ort && R.filme.gibt(S.film) && R.filme.liste[S.film].ort === ort; if (film) R.filme.vorladen(S.film); this.dimme(film && !R.filme.liste[S.film].licht?.lampe ? 1 : .75);      // unterwegs nur etwas dunkler: Bei .3 versank das Zimmer auf halbem Weg im Schwarzen, das wirkte wie eine Blende. Ganz herunter geht die Lampe erst am Ziel (los)
    if (ort) { const da = await this.gehe(ort); if (!gilt()) return; if (!da) { this.verlasseSeite(); return; } } await this.seitenfilm(s, gilt, mal > 1 ? 2 : 1);
  }
  async seitenfilm(s, gilt, tempo = 1) {
    const R = this.r, S = SEITEN[s]; let film = R.filme.gibt(S.film) && R.filme.liste[S.film].ort === R.kamera.ort; this.sage(this.t('ansagen', S.ansage));
    const los = () => { if (!gilt()) return; this.filmLief = s; this.licht0[S.gruppe] = 1; this.setzeLicht(S.gruppe); const z = R.filme.liste[S.film]?.licht?.lampe; this.dimme(film && z !== undefined ? (Array.isArray(z) ? z[z.length - 1][1] : z) : S.dunkel); this.spur(S.film, film); };
    if (!film) { los(); return true; } R.stille = true; const c = R.kamera; if (!c.zieht && !this.tastFokus) { c.nY.w = c.nP.w = 3.2; c.nY.ziel = c.nP.ziel = 0; } await warte(tempo > 1 ? 120 : 260); if (!gilt()) return false;      // wer mit Schwung kam, wird sanft vor das Bild gerueckt
    const uhr = setTimeout(() => gilt() && this.hud.classList.add('z-wartet'), 900), ab = () => { clearTimeout(uhr); this.hud.classList.remove('z-wartet'); };
    const da = await R.filme.spiele(S.film, { tempo, beginnt: () => { ab(); los(); } }); ab(); if (!da && gilt() && !R.filme.jetzt) { film = false; this.stilleAus(); los(); } return da && gilt();
  }
  async zurMitte() {
    const R = this.r, s = this.seite, nr = ++this.nr; this.randZu = true; if (s) this.verlasseSeite(); this.kapitel = ''; this.merke(''); this.schliesseTafel();
    if (R.filme.ziel && R.filme.f?.ort === R.kamera.ort) { if (s === 'rechts') { this.klang(SEITEN.rechts.zurueck); this.sage(this.t('ansagen', 'regal_zu')); } const c = R.kamera, r = s === 'links' ? 1 : -1; c.nY.w = 3; c.nY.ziel = r * Math.max(r * c.nY.ziel, 44 * RAD); c.nP.ziel = 0; await Promise.race([R.filme.beende({ dauer: .8 }), warte(420)]); if (this.nr !== nr) return; } await this.gehe('stuhl');
  }
  projektorText() { const b = this.projektorKnopf; if (!b) return; const an = this.r.L.projektor?.ziel > .4, t = this.etiketten.projektor?.titel || 'Projektor'; if (b.textContent !== (b.neu = t + (an ? this.D(' ausschalten', ' off') : this.D(' einschalten', ' on')))) b.textContent = b.neu; b.hidden = !this.teile.has('projektor'); }
  verlasseSeite() { const S = SEITEN[this.seite]; this.seite = ''; this.loeseSpur(); this.dimme(1); if (S && this.licht0[S.gruppe]) { this.licht0[S.gruppe] = S.danach; this.setzeLicht(S.gruppe); if (S.gruppe === 'projektor') this.folge('projektor_aus'); } }
  heim() { if (this.r.kamera.ort === 'stuhl' && (this.kapitel || this.tafel)) return this.schliesse(); this.bandAb(); return this.nachHause(); }
  nachHause() { if (this.seite) return this.zurMitte(); this.nr++; this.merke(''); this.schliesseTafel(); this.r.filme.beende(); this.kapitel = ''; return this.gehe('stuhl'); }
  merke(k, ersetzen) { if (anker() === k) return; const z = '#' + (k || 'raum'); try { if (ersetzen) location.replace(z); else location.hash = z; } catch { /* dann eben ohne Zuruecktaste */ } }
  lies() {                                                     // Zuruecktaste oder ein Anker von aussen. Eigene Aenderungen sind hier schon erledigt
    if (this.zustand !== 'an') return; const h = anker(), n = /^nah-(\w+)$/.exec(h)?.[1]; if (n) { if (this.nah?.offen !== n) this.oeffneNah(n); return; } if (this.nahOffen) this.nah.schliesse(); if (h === this.kapitel) return; if (h && this.kenntZiel(h)) this.oeffne(h, { ausVerlauf: true }); else if (!h) { this.nr++; this.kapitel = ''; this.schliesseTafel(); this.r.filme.beende(); this.gehe('stuhl'); }
  }
  async oeffne(id, { ausVerlauf = false, ersetzen = false } = {}) {
    if (this.zustand !== 'an') return this.schalteEin(id); const s = this.abschnitte.get(id), R = this.r, nr = ++this.nr, gilt = () => this.nr === nr; this.hinweis(null);
    if (!s) { if (!(id in R.daten.orte)) return; this.kapitel = ''; this.schliesseTafel(); R.filme.beende(); return this.gehe(id); }
    if (!ausVerlauf) this.merke(id, ersetzen); this.kapitel = id; this.gesehen.add(id); const { objekt, film } = s.dataset, ort = R.ersatzort(id === 'freezeframesfinder' && R.daten.orte.rechts ? 'rechts' : s.dataset.ort), aufnahmeName = FILM_ZU[objekt] || objekt; if (id !== 'freezeframesfinder') this.bandAb(); this.marken.forEach(m => m.b.classList.toggle('z-gesehen', this.gesehen.has(this.etiketten[m.id]?.ziel)));
    if (!ort) { this.zeigeAbschnitt(s); return; }                                    // Impressum und Datenschutz: ohne Fahrt
    const wechsel = R.kamera.ort !== ort, faehrt = wechsel && !this.g.ohneFahrt; if (wechsel) { this.wechselT = performance.now(); this.schliesseTafel(); } const zurSeite = objekt === 'schattenspiel' && ort === 'links', aufnahme = !zurSeite && R.filme.gibt(aufnahmeName) && R.filme.liste[aufnahmeName].ort === ort, platte = aufnahme && /^platte/.test(objekt);
    if (R.filme.jetzt) { if (wechsel) R.filme.beende({ dauer: .8 }); else if (R.filme.name !== aufnahmeName) await R.filme.beende({ dauer: .8 }); if (!gilt()) return; }
    if (aufnahme) R.filme.vorladen(objekt); if (!platte && !/platte/.test(objekt)) { this.weckeSchirm(); this.zeige(film); } if (id === 'fenster' && this.zu) this.rollladen(false); this.aussen = id === 'fenster' ? 1.15 : 1; this.setzeLicht('aussen'); if (id === 'freezeframesfinder') this.bandAuf('vorspann_freeze'); if (zurSeite && this.seite !== 'links') { if (this.seite) this.verlasseSeite(); this.seite = 'links'; if (R.filme.liste.schatten?.licht?.lampe) this.dimme(.75); }
    const an = this.gehe(ort); if (id === 'freezeframesfinder') this.zumFernseher(gilt); let angekommen; an.then(q => { angekommen = q; }); const tafel = (async () => {      // kurz vor der Ankunft. Kommen die Bilder des Standpunkts nicht oder erst spaeter, steht der Text nach gut einer Sekunde trotzdem da
      const t = performance.now(), k = R.kamera; if (faehrt) while (gilt() && angekommen === undefined && (k.ort === ort && k.fahrt ? k.t < k.dauer - .65 : performance.now() - t < 1400)) await warte(50); if (gilt()) this.zeigeAbschnitt(s);
    })();
    const da = await an; await tafel; if (!gilt()) return; if (!da) { if (zurSeite) this.verlasseSeite(); if (platte) { this.weckeSchirm(); this.einlesen('platte', film); } return; } if (zurSeite) { this.seitenfilm('links', gilt, (this.seiten.links = (this.seiten.links || 0) + 1) > 1 ? 1.6 : 1); return; }
    if (aufnahme) {
      R.stille = true; await warte(260); if (!gilt()) return; if (platte) setTimeout(() => gilt() && this.klang('platte_rein'), 3300); else if (objekt === 'spieler') this.klang('zerlegen');
      await R.filme.spiele(objekt); if (!gilt()) return;      // laesst sich die Aufnahme nicht laden, geht es ohne sie weiter
      if (platte) { this.weckeSchirm(); this.einlesen('platte', film); await warte(500); if (gilt()) this.gehe('monitor'); }                 // die Platte steckt, jetzt spielt der Monitor
    } else if (platte === false && ort === 'tower' && /platte/.test(objekt)) { this.klang('platte_rein'); this.einlesen('platte', film); await warte(1400); if (gilt()) this.gehe('monitor'); }
    if (id === 'fenster') this.hinweis(this.t('hinweise', 'fenster_still'), 9000);
  }
  async zurGartentuer() {
    const R = this.r, ort = R.ersatzort('gartentuer'), F = R.filme; if (R.kamera.ort === 'gartentuer' && this.aussen > 1) { this.nr++; this.klang('tuer'); this.aussen = 1; R.tuerOffen = false; this.setzeLicht('aussen'); this.hinweis(null); await F.beende(); if (this.r.kamera.ort === 'gartentuer' && this.aussen === 1) this.stilleAus(); return; }
    if (this.seite) this.verlasseSeite(); const nr = ++this.nr, gilt = () => this.nr === nr; this.hinweis(null); this.schliesseTafel(); this.kapitel = ''; this.merke(''); F.vorladen('gartentuer'); if (R.kamera.ort !== ort) { const da = await this.gehe(ort); if (!da || !gilt()) return; }
    if (ort !== 'gartentuer') { const p = this.teile.get('gartentuer'); if (p) R.kamera.schaue(p); return; } const auf = () => { if (!gilt()) return; this.klang('tuer'); this.aussen = 1.15; R.tuerOffen = true; this.setzeLicht('aussen'); }; if (F.gibt('gartentuer')) { R.stille = true; const lief = await F.spiele('gartentuer', { beginnt: auf }); if (!gilt()) return; if (!lief && !F.jetzt) { this.stilleAus(); auf(); } } else auf(); this.hinweis(this.t('hinweise', 'gartentuer', this.D('Draußen wird es Herbst.', 'Outside, autumn is on its way.')), 8000);
  }
  zumFernseher(gilt) { const p = this.teile.get('fernseher'); if (!p) return; const f = () => gilt() && ['rechts', 'regal'].includes(this.r.kamera.ort) && this.r.kamera.schaue(p); f(); for (const t of [900, 1900, 3200]) this.spaeter(t, f); }
  schliesse() {
    if (this.tafel?.bleib) { const s = this.abschnitte.get(this.kapitel); if (s && this.zustand === 'an') this.zeigeAbschnitt(s); else this.schliesseTafel(); return; }      // Nachricht oder Ausdruck: man bleibt, wo man war
    const ort = this.r.kamera.ort; this.bandAb(); if (ort === 'monitor' && this.laeuft && !this.seite) { this.kapitel = ''; this.merke(''); this.schliesseTafel(); return; }      // am Rechner laeuft noch etwas: nur die Tafel geht zu, man bleibt sitzen
    if (this.seite) { this.nr++; this.kapitel = ''; this.merke(''); this.schliesseTafel(); return; } this.nr++; this.schliesseTafel(); this.r.filme.beende(); this.kapitel = ''; this.merke(''); if (['tower', 'spieler', 'monitor', 'fenster', 'gartentuer'].includes(ort)) this.gehe('stuhl');
  }
  zeigeAbschnitt(s) {
    const k = s.cloneNode(true); k.removeAttribute('id'); k.querySelectorAll('[id]').forEach(e => e.removeAttribute('id')); k.querySelectorAll('.k-nur-lesen').forEach(e => e.remove()); const h = k.querySelector('h1,h2,h3'); k.removeAttribute('aria-labelledby');
    if (s.id === 'kontakt') k.querySelector('.k-weg')?.replaceWith(this.brief()); const band = s.id === 'freezeframesfinder' && this.bandAn; if (band) (h?.closest('header') || h || k.firstElementChild).after(this.bandLeiste()); const a = this.teile.get(band ? 'fernseher' : s.dataset.objekt), p = a && this.r.auf ? this.r.ortImBild(a) : null; this.zeigeTafel({ titel: h?.textContent.trim(), knoten: k, seite: band || p && p[0] > this.r.bCss * .56 ? 'links' : 'rechts' });
  }
  zeigeTafel({ titel, knoten, seite = 'rechts' }) {
    this.schliesseTafel(true); const t = this.tafel = el('aside', `tafel ${seite} zu`), i = el('div', 'k-innen'), zu = el('button', 'k-zu', this.t('knoepfe', 'schliessen', 'Schließen')), gr = el('button', 'k-griff', this.t('knoepfe', 'griff', 'Größe ändern')); zu.type = gr.type = 'button'; t.setAttribute('role', 'region'); if (titel) t.setAttribute('aria-label', titel); i.append(knoten); t.append(gr, zu, i); $('#zimmer').append(t); t.dataset.seite = seite;
    zu.addEventListener('click', () => this.schliesse()); this.griff(t, gr); t.offsetWidth; t.classList.remove('zu'); this.wurzel.classList.add('z-tafel'); const h = i.querySelector('h1,h2,h3'); if (h) { h.tabIndex = -1; h.style.outline = 'none'; h.focus({ preventScroll: true }); } this.rueckeBild();
  }
  schliesseTafel(gleich) { const t = this.tafel; if (!t) return; this.tafel = null; t.classList.add('zu'); setTimeout(() => t.remove(), gleich ? 200 : 400); this.wurzel.classList.remove('z-tafel'); if (t.contains(document.activeElement)) this.fokussiere(this.knoepfe.get(this.tastId) || this.r.canvas); if (!gleich) this.rueckeBild(); }
  griff(t, g) {                                                // Blatt auf dem Handy: ziehen, loslassen, schnappen
    let y0 = 0, h0 = 0, v = 0, ly = 0, lt = 0, zog = false; const H = () => innerHeight, setze = h => { t.style.setProperty('--k-blatt', Math.max(60, h) + 'px'); t.style.height = Math.max(60, h) + 'px'; };
    g.addEventListener('pointerdown', e => { y0 = ly = e.clientY; lt = e.timeStamp; h0 = t.offsetHeight; zog = false; v = 0; g.setPointerCapture(e.pointerId); t.style.transition = 'none'; setze(h0); });
    g.addEventListener('pointermove', e => { if (!g.hasPointerCapture(e.pointerId)) return; if (Math.abs(e.clientY - y0) > 4) zog = true; if (e.timeStamp > lt) v = .6 * v + .4 * (e.clientY - ly) / (e.timeStamp - lt); ly = e.clientY; lt = e.timeStamp; if (zog) { setze(klemme(h0 - (e.clientY - y0), 40, H() * .92)); this.rueckeBild(); } });
    const ende = () => { t.style.transition = 'height .3s cubic-bezier(.2,.8,.2,1),transform .3s cubic-bezier(.2,.8,.2,1)'; const h = t.offsetHeight - v * 160; if (!zog) { setze(t.offsetHeight > H() * .7 ? H() * .5 : H() * .88); } else if (h < H() * .22) { this.schliesse(); return; } else setze(h > H() * .72 ? H() * .88 : h > H() * .4 ? H() * .56 : H() * .32); this.rueckeBild(); };
    g.addEventListener('pointerup', ende); g.addEventListener('pointercancel', ende);
  }
  rueckeBild() {                                               // Bildmitte in den freien Teil verschieben
    const k = this.r.kamera; k.seiten = innerWidth / innerHeight; /* beim Drehen des Handys kommt dieser Aufruf vor dem naechsten Bild, sonst gaelte noch das alte Format */ const t = this.tafel, tast = this.feld && document.activeElement === this.feld && window.visualViewport ? innerHeight - visualViewport.height : 0; if (tast > 120 && k.ort === 'monitor') { k.vX.ziel = 0; k.vY.ziel = klemme(tast / innerHeight, 0, .62) * .92; this.passeSchirm(innerHeight - tast); return; } if (!t) { k.vX.ziel = k.vY.ziel = 0; if (k.zoom.ziel < 1) k.zoom.ziel = 1; this.passeSchirm(innerHeight); this.passeWand(); return; } const b = innerWidth, h = innerHeight;
    if (!(b > 520 && h <= 520) && (b <= 760 || b <= 1100 && h >= b)) { const th = Math.min(t.offsetHeight || h * .56, h * .62); k.vX.ziel = 0; k.vY.ziel = klemme(th / h, 0, .62) * .92; this.passeSchirm(h - th); } else { const tb = (t.offsetWidth || 420) + 40; k.vY.ziel = 0; k.vX.ziel = (t.dataset.seite === 'rechts' ? -1 : 1) * klemme(tb / b, 0, .56); this.passeSchirm(h, b - tb); }
    this.passeWand();
  }
  passeWand() {
    const R = this.r, k = R.kamera, t = this.tafel; if (k.ort !== 'links') return; const b = innerWidth, h = innerHeight, o = k.ziel('links'), a = achsen(o[3], o[4], 0), ty = Math.tan(k.fovAus(R.daten.orte.links.fov * RAD) / 2), tx = ty * b / h;
    const P = this.schrift.map(([y, z]) => { const d = [this.raum.x0 - o[0], y - o[1], z - o[2]], s = v => d[0] * v[0] + d[1] * v[1] + d[2] * v[2]; return [s(a.r) / s(a.f) / tx, s(a.u) / s(a.f) / ty]; }), X = P.map(p => p[0]), Y = P.map(p => p[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y);
    let li = 8, re = b - 8, ob = 8, un = h - 8, z = 1, vx = 0; if (t) { if (t.offsetWidth > b * .9) un = t.offsetTop - 56; else if (t.dataset.seite === 'links') li = t.offsetLeft + t.offsetWidth + 54; else re = t.offsetLeft - 54; }      // samt Reiter zum Schliessen
    const q = (min, max, u, v) => u - min > v - max ? (u + v - min - max) / 2 : null, stell = (ist, min, max, u, v) => q(min, max, u, v) ?? klemme(ist, u - min, v - max);      // passt es nicht, dann mittig
    for (let i = 0; i < 2; i++) { z = klemme(Math.min(2 * (re - li) / b / (x1 - x0), 2 * (un - ob) / h / (y1 - y0)), .62, 1); vx = stell(k.vX.ziel, x0 * z, x1 * z, 2 * li / b - 1, 2 * re / b - 1); if (!(t && h <= 520) && (x0 * z + vx + 1) / 2 * b < Math.max(...[...document.querySelectorAll('#oben>div')].map(e => e.getBoundingClientRect()).filter(r => r.left < b / 2).map(r => r.right)) + 8) ob = $('#oben').getBoundingClientRect().bottom + 6; }
    k.vX.ziel = vx; k.vY.ziel = stell(k.vY.ziel, y0 * z, y1 * z, 1 - 2 * un / h, 1 - 2 * ob / h); if (z < 1 || k.zoom.ziel < 1) k.zoom.ziel = z;
  }
  passeSchirm(frei, breit = innerWidth) {
    const R = this.r, m = R.daten.geometrie.schirm?.mitte, k = R.kamera, ort = R.daten.orte.monitor; if (!m || k.ort !== 'monitor') return; const o = k.ziel('monitor'), a = achsen(o[3], o[4], 0), d = [0, 1, 2].map(i => m[i] - o[i]), s = v => d[0] * v[0] + d[1] * v[1] + d[2] * v[2], ty = Math.tan(k.fovAus(ort.fov * RAD) / 2), hoch = .252 / s(a.f) / 2 / ty * innerHeight, quer = innerWidth >= innerHeight && frei === innerHeight;
    const eng = !quer && frei < innerHeight, ob = eng ? $('#oben').getBoundingClientRect().bottom : 0, z = k.zoom.ziel = klemme(Math.min((quer ? frei * .82 : Math.min(frei - 60, frei - ob - 12)) / hoch, (breit - 6) / hoch / 1.34), .62, 1.4); if (quer) k.vY.ziel = klemme(-s(a.u) / s(a.f) / ty * z, -.3, .3); else if (eng) k.vY.ziel = klemme(1 - (ob + frei) / innerHeight - s(a.u) / s(a.f) / ty * z, -.3, .7);
  }
  merkeTipp(e) { if (e.detail) this.tipps = [this.tipps?.[1], [e.timeStamp, e.clientX, e.clientY]]; }
  doppelt(e, istKlick) { const t = this.tipps?.[istKlick && e.detail ? 0 : 1]; return !!t && e.timeStamp - t[0] < 520 && Math.hypot(e.clientX - t[1], e.clientY - t[2]) < (e.pointerType === 'touch' ? 30 : 16); }
  get unterwegs() { return !!this.r.kamera.fahrt || !!this.nahLos || !!this.nahBuehne && !this.nahBuehne.ruht || performance.now() - this.wechselT < 520; }      // wechselT: ohne Kamerafahrten ist man sofort da, der zweite Klick traefe schon den neuen Ort
  bei(id, h) { this.handler.set(id, h); }
  heisst(n) { if (n === 'strickdecke_stuhl') return 'stuhl'; if (n !== 'regalholz') return n; const o = this.r.kamera.ort; if (!DREHORTE.includes(o) || o === 'rechts' || o === 'regal') return n; if (!this.gebiete) this.gegend(0, 0); return 'regal'; }
  istZiel(n) { return !!n && (n === 'schirm' || n === 'monitor' || n in this.einfach || this.nahIds?.has(n) || this.handler.has(n) || (n in this.etiketten && this.teile.has(n))); }
  klicke(n, x, y) {
    n = this.heisst(n); if (this.zustand !== 'an') { if (this.zustand === 'bereit' || this.zustand === 'laden') this.schalteEin(); return; } if (this.wocheNr) { this.wocheAb(); return; } this.gestenDa = true; this.starteTon(); if (x !== undefined) this.tastId = null; const seit = performance.now() - this.seitAn; if (this.startet(n)) { if (seit > 350) this.ueberspringe(); return; } if (seit < 900) return; if (this.istZiel(n)) (this.angefasst ||= new Set()).add(n === 'schirm' ? 'monitor' : n); const h = this.handler.get(n); if (h?.klick && h.klick({ x, y }) !== false) return; const o = this.r.kamera.ort;
    if (n === 'schirm') {
      if (o !== 'monitor') { this.nr++; this.weckeSchirm(); if (this.kapitel && !['tower', 'stuhl'].includes(this.abschnitte.get(this.kapitel)?.dataset.ort)) this.schliesseTafel(); this.gehe('monitor'); return; }
      if (!this.schirmAn) { this.weckeSchirm(); return; } if (this.film?.maus) { this.r.canvas.focus({ preventScroll: true }); return; } const p = x === undefined ? null : this.r.schirmpunkt(x, y); if (p && this.film?.klick(p[0], p[1])) this.klang('maus'); if (this.g.grob && ['eingabe', 'kontakt'].includes(this.filmKapitel)) this.schreibfeld(); return;      // mit maus() ist der Klick schon in eingaben() angekommen
    }
    const tu = this.einfach[n]; if (tu && tu(x, y) !== false) { this.etikett.classList.remove('z-da'); return; } if (this.oeffneNah(n)) { this.etikett.classList.remove('z-da'); return; }
    const z = !n ? '' : this.etiketten[n]?.ziel || [...this.abschnitte.values()].find(s => s.dataset.objekt === n)?.id; if (z) { if (z === this.kapitel && this.tafel) return; this.oeffne(z); return; }
    if (x === undefined) return; const g = n ? '' : this.gegend(x, y); if (g) this.klicke(g); else this.leerKlick(x, y);
  }
  beiTasten(x, y) { const R = this.r, m = R.daten.geometrie.schirm?.mitte, p = m && R.ortImBild(m), q = p && R.schirmpunkt(...p), a = p && R.schirmpunkt(p[0] + 20, p[1]), b = p && R.schirmpunkt(p[0], p[1] + 20); return !!q && !!a && !!b && q[0] + (x - p[0]) * (a[0] - q[0]) / 20 > .68 && q[1] + (y - p[1]) * (b[1] - q[1]) / 20 > 1.02; }
  gegend(x, y) {
    const R = this.r, K = R.kamera, W = R.welt; if (!DREHORTE.includes(K.ort)) return ''; if (!this.gebiete) { this.gebiete = new Map(); const nr = new Map([...W.namen].map(([i, n]) => [n, i])); for (const [n, ort, teile] of GEBIETE) { const L = teile.map(q => W.ausmass.get(nr.get(q))).filter(Boolean); if (!L.length || !R.daten.orte[ort]) continue; const min = [0, 1, 2].map(i => Math.min(...L.map(a => a.min[i]))), max = [0, 1, 2].map(i => Math.max(...L.map(a => a.max[i]))); this.gebiete.set(n, { ort, min, max, anker: [min[0], (min[1] + max[1]) / 2, max[2] - .1] }); } }
    const p = K.pos, d = K.strahl(...R.ndc(x, y)); let best = '', weit = 1e9; for (const [n, g] of this.gebiete) { if (g.ort === K.ort) continue; let a = 0, b = 1e9; for (let i = 0; i < 3; i++) { const u = (g.min[i] - p[i]) / d[i], v = (g.max[i] - p[i]) / d[i]; a = Math.max(a, Math.min(u, v)); b = Math.min(b, Math.max(u, v)); } if (a > 0 && a < b && a < weit) { weit = a; best = n; } } return best;
  }
  scheibe(x, y) {
    const R = this.r, K = R.kamera; if (!R.auf || K.fahrt || !DREHORTE.includes(K.ort)) return ''; const p = K.pos, d = K.strahl(...R.ndc(x, y));
    return ['gartentuer', 'fenster'].find(n => { const g = R.welt.ausmass.get(R.nahorte.nr(n)); if (!g || n === 'fenster' && K.ort === n) return false; let a = 0, b = 1e9; for (let i = 0; i < 3; i++) { const u = (g.min[i] - p[i]) / d[i], v = (g.max[i] - p[i]) / d[i]; a = Math.max(a, Math.min(u, v)); b = Math.min(b, Math.max(u, v)); } return a < b; }) || '';
  }
  wolke(n, x, y) {
    if (n && n !== 'tuer') return n; const R = this.r, W = R.welt; if (x === undefined || !R.auf || !DREHORTE.includes(R.kamera.ort)) return n;
    const weit = Math.max(56, Math.min(R.hCss, R.bCss * 1.4) * .13), nah = weit * .4, L = []; for (const p of W.haengt || []) { const q = R.ortImBild(p); if (!q) continue; const a = q[0] - x, b = q[1] - y, d = Math.hypot(a, b); if (d < nah) return 'schattenspiel'; if (d < weit) L.push(Math.atan2(b, a)); }
    if (L.length < 3) return n; L.sort((a, b) => a - b); let luecke = L[0] + 2 * Math.PI - L[L.length - 1]; for (let i = 1; i < L.length; i++) luecke = Math.max(luecke, L[i] - L[i - 1]); return luecke < Math.PI * .95 ? 'schattenspiel' : n;
  }
  get einfach() {
    const h = (a, b) => this.t('hinweise', a, b), D = (a, b) => this.D(a, b), ort = () => this.r.kamera.ort; return this._einfach ||= {
      monitor: (x, y) => { if (ort() === 'monitor' && !this.r.kamera.fahrt) { if (!this.schirmAn) this.weckeSchirm(); else if (x === undefined || this.beiTasten(x, y)) this.licht('monitor', false); else this.heim(); } else { this.nr++; this.weckeSchirm(); this.gehe('monitor'); } },
      tastatur: () => { this.klang('taste'); this.programm('eingabe', h('tippen', 'Einfach lostippen. Der Text bleibt auf eurem Gerät.')); },
      maus: () => { this.klang('maus'); this.programm(this.kannFilm('schreibtisch') ? 'schreibtisch' : 'verzeichnis', D('Der Zeiger gehört jetzt dem Monitor', 'The pointer now belongs to the monitor')); },
      platten: () => { this.klang('platte_raus'); this.schiebe('platte'); }, disketten: () => { this.klang('diskette_rein'); this.schiebe('diskette', 'umweg'); }, frage: () => this.programm('thomas'), drucker: () => this.gedruckt?.neu ? void this.zeigeBlatt() : false,
      tower: () => { if (ort() === 'tower' || this.r.ersatzort('tower') !== 'tower') { this.neustart(); return; } this.nr++; if (this.tafel || this.kapitel) { this.kapitel = ''; this.merke(''); this.schliesseTafel(); } this.gehe('tower'); this.hinweis(this.g.grob ? D('Platte aussuchen. Ein Tipp auf den Rechner startet ihn neu.', 'Pick a disk. Tapping the computer restarts it.') : D('Platte aussuchen. Klick auf den Rechner startet ihn neu.', 'Pick a disk. Clicking the computer restarts it.'), 8000); },
      lampe: () => { this.licht('lampe', !this.licht('lampe')); }, leselampe: () => { this.licht('lampe', !this.licht('lampe')); }, schraubendreher: () => { this.klang('schraube'); if (this.kapitel === 'werbinich') this.zerlegt(true); else this.oeffne('werbinich'); }, spieler: () => { if (this.kapitel !== 'werbinich') return false; this.zerlegt(); },
      stuhl: () => { this.klang('stuhl'); if (ort() === 'stuhl' && !this.kapitel && !this.tafel) { this.nr++; this.weckeSchirm(); this.gehe('monitor'); } else this.nachHause(); }, fenster: () => { this.oeffne('fenster'); }, gartentuer: () => { this.zurGartentuer(); }, rollladen: () => this.rollladen(!this.zu),
      tuer: () => { const N = this.r.nahorte, hin = () => { location.href = this.leseseite; }; this.klang('tuer'); this.wurzel.classList.add('z-hinaus'); if (!N.gibt('tuer') || (N.ort('tuer'), N.blind.has('tuer'))) { hin(); return; } this.nr++; this.schliesseTafel(); this.gehe(NAH + 'tuer').then(da => { if (da) hin(); else this.wurzel.classList.remove('z-hinaus'); }); },
      projektor: () => { const an = !(this.r.L.projektor?.ziel > .4); if (ort() !== 'links' && this.r.daten.orte.links || an) { this.seite = ''; this.zurSeite('links'); return; } this.nr++; this.loeseSpur(); if (this.r.filme.name === 'schatten') this.r.filme.beende({ dauer: .8 }); if (this.seite || !an) this.dimme(an ? .3 : 1); this.licht('projektor', an); },
      schattenspiel: () => { if (ort() !== 'links' && this.r.daten.orte.links) { this.zurSeite('links'); return; } this.klang('faeden'); if (this.kapitel !== 'achso') { this.oeffne('achso'); return; } const nr = ++this.nr; this.seite = 'links'; this.seitenfilm('links', () => this.nr === nr, 1.6); },
      regal: () => { if (['rechts', 'regal'].includes(ort()) && this.seite) return; this.zurSeite('rechts'); },
      vcr: () => { this.oeffne('freezeframesfinder'); },
      videokassetten: () => { const nr = ++this.nr; this.loeseSpur(); this.r.filme.beende(); if (this.r.kamera.ort !== 'rechts') this.gehe(this.r.ersatzort(this.r.daten.orte.rechts ? 'rechts' : 'regal')); this.kapitel = ''; this.merke(''); this.klang('video_einzug'); if (!this.licht('regal')) { this.licht0.regal = .5; this.setzeLicht('regal'); } this.zeigeTafel({ titel: this.etiketten.videokassetten?.titel, knoten: this.kassetten(), seite: 'links' }); this.zumFernseher(() => this.nr === nr); },
      kisten_unten: () => { this.nr++; this.loeseSpur(); this.r.filme.beende(); if (!['rechts', 'regal'].includes(ort())) this.gehe(this.r.ersatzort(this.r.daten.orte.rechts ? 'rechts' : 'regal')); this.kapitel = ''; this.merke(''); this.klang('klappe_auf'); this.zeigeTafel({ titel: this.etiketten.kisten_unten?.titel, knoten: this.fundkiste(), seite: 'links' }); },
      fernseher: () => { this.bandAb(); return false; },
      lautsprecher: () => this.nahIds?.has('lautsprecher') ? false : this.stumm(!this.istStumm), wecker: () => this.nahIds?.has('wecker') ? false : void this.klang('wecker'),
      kopfhoerer: () => { if (this.nahIds?.has('kopfhoerer')) return false; this.kopf = !this.kopf; this.schleife('musik', true, { blende: 1.5 }); this.szeneJetzt = null; this.szene(this.kopf ? 'kopfhoerer' : this.szeneName()); },
      kassette: () => { if (this.nahIds?.has('kassette')) return false; this.folge('kassette'); setTimeout(() => this.schleife('musik', true, { blende: 1 }), 2500); },
    };
  }
  async zerlegt(immer) {
    const R = this.r, nr = ++this.nr, gilt = () => this.nr === nr; if (R.filme.name === 'spieler' && R.filme.ziel && !immer) { this.klang('zusammensetzen'); await R.filme.beende(); if (gilt()) { this.folge('kassette'); this.spaeter(2500, () => this.schleife('musik', true, { blende: 1 })); } return; }
    this.schleife('musik', false, { blende: .5 }); this.klang('zerlegen'); if (R.filme.gibt('spieler') && R.kamera.ort === R.filme.liste.spieler.ort) { R.stille = true; await warte(200); if (gilt()) R.filme.spiele('spieler', { tempo: 1.6 }); }
  }
  setzeFunktionen(m) {
    const wurzel = $('#zimmer'); this.nahIds = new Set(m.NAHE || []); this.nahKann = m.KANN || {}; const f = this.nah = m.funktionen({ wurzel, ton: this.ton, weg: o => { this.nr++; this.gehe(this.r.ersatzort(o)); }, kapitel: k => this.oeffne(k), film: n => this.zeige(n), licht: (g, v) => this.licht(g, v), messwerte: () => this.messwerte(), brief: (text, betreff) => this.frage(text, betreff), schiebe: (teil, id, args) => this.schiebe(teil, id, args), sprache: s => { this.setzeSprache(s); }, spracheAktuell: this.sprache, wenigerBewegung: this.g.ruhig, nahorte: this.r.daten.nahorte, raum: new Proxy({}, { get: (_, k) => { const N = this.r.nahorte, v = N[k]; return typeof v === 'function' ? v.bind(N) : v; } }), gaerten: this.r.daten.gaerten, woche: this.hatWoche ? () => { this.woche(); } : null, garten: 'welt/' + (this.r.garten.g?.bild || 'garten/bild_{stufe}.webp').replace('{stufe}', this.r.garten.stufe), verlauf: false });
    wurzel.addEventListener('click', e => { const b = this.nahBuehne; if (b && !b.ruht && this.doppelt(e, true) && e.target.closest('.n-buehne:not(.z-rueckweg)')) { e.stopPropagation(); return; } if (!b || b.ruht || !e.detail || !e.target.closest('.n-buehne:not(.z-rueckweg)') || !e.target.matches('.n-grund,.n-sicht,.n-hand,.n-ding')) return; const c = this.r.canvas.getBoundingClientRect(), p = [e.clientX - c.left, e.clientY - c.top]; let n = this.r.teilBei(...p, 4); if (!n) n = this.r.teilBei(...p, 14); if (!n || n === b.id || !this.istZiel(n)) return; e.stopPropagation(); if (!this.nahIds.has(n)) this.nah.schliesse(); this.klicke(n, ...p); }, true);
    wurzel.addEventListener('nah', e => { this.nahOffen = !!e.detail.offen; if (this.nahOffen) { if (this.tafel) { this.bandAb(); this.kapitel = ''; this.schliesseTafel(); } /* sonst laege die Tafel unbedienbar ueber dem Gegenstand. Getipptes bleibt in entwurf */ this.merke('nah-' + e.detail.id); this.nahHin(e.detail.id); } else { if (/^nah-/.test(anker())) this.merke(this.kapitel, true); this.nahWeg(); } this.wurzel.classList.toggle('z-nah', this.nahOffen); this.dinge.inert = this.nahOffen; for (const q of this.hud.children) q.inert = this.nahOffen && q.id !== 'oben' && q !== this.leiste; this.leiste.classList.remove('z-auf'); $('#menue').setAttribute('aria-expanded', 'false'); document.querySelectorAll('.tafel').forEach(t => { t.inert = this.nahOffen; }); this.hinweis(null); }); const L = f?.live || {}; for (const [n, q] of Object.entries(L)) if (q?.canvas) this.anzeige(n, { canvas: q.canvas, tick: q.tick?.bind(q), takt: n === 'fernseher' ? 25 : 12, kraft: { fernseher: .9, taschenrechner: .12 }[n] || .7, roehre: n === 'fernseher', strahl: n === 'fernseher' ? q : undefined });
  }
  oeffneNah(id, opt) { return !!this.nah && !!this.nahIds?.has(id) && !!this.nah.oeffne(id, opt); }
  nahHin(id) {                                                 // funktionen.js hat die Buehne gerade aufgebaut: Sie klebt auf dem Gegenstand, bis die Kamera davor steht
    const R = this.r, K = R.kamera, ort = NAH + id, kasten = [...document.querySelectorAll('.n-sicht:not(.n-geht)')].pop(), alt = this.nahBuehne; alt?.geh(); this.nahBuehne = null; R.drossel = 1; if (!R.nahorte.gibt(id) || !kasten) return; const nr = ++this.nr, o = R.nahorte.ort(id); if (!o) return;
    if (!K.ort.startsWith(NAH)) this.nahVon = K.ort; this.loeseSpur(); const rest = K.ort.startsWith(NAH) && K.ort !== ort ? R.nahorte.lasse(K.ort.slice(NAH.length)) : 0, b = o.ebene ? this.nahBuehne = new Buehne(R, id, o, kasten) : null; if (b) { this.buehnen.add(b); this.wurzel.dataset.ort = 'nah'; }
    const los = () => { if (this.nr === nr) R.gehe(ort).then(() => { if (b && this.nahBuehne === b) b.angekommen = true; }); }; this.nahLos = { t: rest, los }; if (rest < .02) this.nahGeht(1);
  }
  nahWeg() {
    const b = this.nahBuehne, von = this.nahVon || 'stuhl', nr = ++this.nr, R = this.r, K = R.kamera; this.nahBuehne = null; this.nahVon = null; R.drossel = 1; b?.geh(); if (b?.halt) { this.gehe(von === 'monitor' || R.daten.orte[von] ? von : 'stuhl'); return; } if (!K.ort.startsWith(NAH)) return;
    const los = () => { if (this.nr === nr && !this.nahOffen) this.gehe(von === 'monitor' || R.daten.orte[von] ? von : 'stuhl'); }, rest = R.nahorte.lasse(K.ort.slice(NAH.length)); this.nahLos = { t: rest, los }; setTimeout(() => { if (rest < .02) this.nahGeht(1); }, 0);      // der Gegenstand geht sofort zurueck, die Kamera folgt, sobald sie dabei nahe genug bleibt
  }
  tvSchein(dt) {
    const A = this.r.anzeigen.get('fernseher'); this.tvRest = this.zustand === 'an' && (A && !A.ruht || this.nahOffen && this.nah.offen === 'fernseher') ? 4 : Math.max(0, (this.tvRest || 0) - dt); const an = this.tvRest > 0; if (an === !!this.scheint) return; this.scheint = an; if (!this.licht0.regal) this.r.schalte('regal', an ? .4 : 0);
  }
  nahGeht(dt) { const L = this.nahLos; if (L && (L.t -= dt) <= 0) { this.nahLos = null; L.los(); } }      // zaehlt in der Zeit des Zimmers
  raumhell() { const L = this.r.L, h = (.5 + .5 * Math.min(1, .35 * (L.lampe?.ziel ?? 1) + .75 * (L.aussen?.ziel ?? 1))).toFixed(2); if (h === this.hell0) return; this.hell0 = h; this.wurzel.style.setProperty('--raumhell', h); this.wurzel.toggleAttribute('data-dunkel', h < .97); }
  nahAbzug(dt) { this.raumhell(); const b = this.nahBuehne, N = this.r.nahorte; if (!b?.eigen || !b.ruht || this.r.kamera.fahrt || (this.abzugTakt = (this.abzugTakt || 0) - dt) > 0) return; this.abzugTakt = .6; const licht = N.lichtstand(); if (!this.nah.willAbzug?.() && !(b.abzug && b.licht !== licht)) return; b.abzug = true; b.licht = licht; const feld = this.nah.sicht?.abzugfeld; N.abzug(b.id, feld).then(url => { if (!url || !this.nah) return; this.nah.abzug(b.id, url, feld); if (this.nah.offen === b.id) this.nah.sicht?.abzug?.(url, feld); }); }
  schrittNah(dt) { const R = this.r; this.nahGeht(dt); this.nahAbzug(dt); for (const b of this.buehnen) { b.schritt(dt); if (b.fertig) this.buehnen.delete(b); } if (this.nahBuehne?.ruht && !this.nahBuehne.gemeldet) { const b = this.nahBuehne; b.gemeldet = true; this.nah.sicht?.angekommen?.(); if (this.nah.sicht?.schwenk && !R.g.ohneFahrt) { b.loese(); R.gehe('stuhl', { dauer: 3.4 }); } } /* mit dem Camcorder am Auge dreht man sich ins Zimmer */ if (this.nahBuehne) R.drossel = this.nahBuehne.ruht && !R.nahorte.laeuft() && !R.kamera.fahrt ? 2 : 1; }
  leerKlick(x, y) { const o = this.r.kamera.ort; if (o !== 'stuhl') this.heim(); else if (this.tafel) this.schliesse(); else this.bodenKlick(x, y); }
  bodenKlick(x, y) {                                           // Klick auf den Boden: zum naechsten Standpunkt gehen
    const p = this.r.kamera.pos, d = this.r.kamera.strahl(...this.r.ndc(x, y)); if (d[2] > -.05) return; const t = -p[2] / d[2], q = [p[0] + d[0] * t, p[1] + d[1] * t]; const U = this.raum; if (q[0] < U.x0 || q[0] > U.x1 || q[1] < U.y0 || q[1] > U.y1) return; let best = null, bd = .55;
    for (const [n, o] of Object.entries(this.r.daten.orte)) { if (['monitor', 'tower', 'spieler'].includes(n) || n === this.r.kamera.ort) continue; const e = Math.hypot(o.pos[0] - q[0], o.pos[1] - q[1]); if (e < bd) { bd = e; best = n; } } if (best) { this.nr++; this.kapitel = ''; this.merke(''); this.schliesseTafel(); this.r.filme.beende(); if (best in SEITEN) this.zurSeite(best); else this.gehe(best); }
  }
  eingaben() {
    $('#zimmer').addEventListener('click', e => this.merkeTipp(e), true); const c = this.r.canvas, k = this.r.kamera, finger = new Map(); let weg = 0, abstand0 = 0, spur = [], start = null, schirm = null, rad = 0, radT = 0, radMein = null; c.tabIndex = 0;
    const pos = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const fasse = p => { const q = this.amRechner && this.r.schirmpunkt(...p); if (!q) return null; const ab = (x, y) => { for (const s of [14, -14]) { const n = this.r.schirmpunkt(p[0] + x * s, p[1] + y * s); if (n) return [(n[0] - q[0]) / s, (n[1] - q[1]) / s]; } return [0, 0]; }; return { p, q, x: ab(1, 0), y: ab(0, 1) }; };
    const lage = (S, p) => { const n = this.r.schirmpunkt(...p); if (n) { S.p = p; S.q = n; return n; } const a = p[0] - S.p[0], b = p[1] - S.p[1]; return [S.q[0] + S.x[0] * a + S.y[0] * b, S.q[1] + S.x[1] * a + S.y[1] * b]; };
    const lasseLos = () => { const S = schirm; schirm = null; if (!S || S.rechts) return; if (S.mein && weg > 9) { this.gibRechner('auf', S.q, S); return; } this.gibRechner('bewegt', [-1, -1], S); this.gibRechner('auf', [-1, -1], S); };
    c.addEventListener('pointerdown', e => {
      this.film?.sitzt?.(false); const p = pos(e), rechts = e.button === 2; if (e.button > 0 && !(rechts && this.amRechner && this.r.schirmpunkt(...p))) return; try { c.setPointerCapture(e.pointerId); } catch { /* Zeiger schon weg */ } finger.set(e.pointerId, p);
      if (finger.size === 1) { weg = 0; spur = [[e.timeStamp, ...p]]; start = p; schirm = fasse(p); if (schirm) { Object.assign(schirm, { finger: e.pointerType === 'touch', taste: e.button, rechts }); if (!schirm.finger) this.klang('maus'); schirm.mein = this.gibRechner('ab', schirm.q, schirm) || rechts; } } else if (finger.size === 2) { if (schirm) lasseLos(); const [a, b] = [...finger.values()]; abstand0 = Math.hypot(a[0] - b[0], a[1] - b[1]); weg = 99; } this.leiste.classList.remove('z-auf'); });
    c.addEventListener('pointermove', e => {
      const p = pos(e); if (e.pointerType !== 'touch') { this.r.zeigerPx = p; this.fest = !!schirm?.mein; if (!this.fest) k.zeiger(...this.lehnziel(p)); if (!schirm) this.filmZeiger(p); } const a = finger.get(e.pointerId); if (!a) return; const dx = p[0] - a[0], dy = p[1] - a[1]; finger.set(e.pointerId, p);
      if (finger.size === 1) { weg += Math.hypot(dx, dy); if (schirm?.mein) { this.gibRechner('bewegt', lage(schirm, p), schirm); return; } if (schirm && weg > (e.pointerType === 'touch' ? 9 : 5)) lasseLos(); if (this.einstieg && weg > 14) this.einstiegAus(); if (this.zustand === 'an' && weg > (e.pointerType === 'touch' ? 9 : 5)) { if (Math.hypot(p[0] - start[0], p[1] - start[1]) > 40) this.tat('umschauen'); k.ziehe(dx, dy, this.r.hCss); spur.push([e.timeStamp, ...p]); if (spur.length > 6) spur.shift(); c.classList.add('z-zieht'); } }
      else if (finger.size === 2 && this.zustand === 'an') { const [u, v] = [...finger.values()], d = Math.hypot(u[0] - v[0], u[1] - v[1]), m = this.r.ndc((u[0] + v[0]) / 2, (u[1] + v[1]) / 2); if (abstand0 > 0) k.zoome(d / abstand0, ...m); abstand0 = d; k.ziehe(dx / 2, dy / 2, this.r.hCss); }
    });
    const los = (e, ab) => {
      this.fest = false; const p = finger.get(e.pointerId); if (!p) return; finger.delete(e.pointerId); c.classList.remove('z-zieht'); if (finger.size) { spur = [[e.timeStamp, ...[...finger.values()][0]]]; return; }
      if (schirm) { const S = schirm; schirm = null; if (!S.rechts) this.gibRechner('auf', ab ? [-1, -1] : lage(S, pos(e)), S); if (!ab) this.nachGriff(S); return; }
      const s = spur[0], z = spur[spur.length - 1], dt = z && s ? Math.max(8, z[0] - s[0]) / 1000 : 1, frisch = z && e.timeStamp - z[0] < 60; if (k.zieht) k.lasse(frisch ? (z[1] - s[1]) / dt : 0, frisch ? (z[2] - s[2]) / dt : 0, this.r.hCss);
      if (!ab && weg <= (e.pointerType === 'touch' ? 9 : 5) && !(this.doppelt(e) && this.unterwegs)) { const q = pos(e); let n = this.r.auf ? this.wolke(this.r.teilBei(...q, 4), ...q) : 'schirm'; if (e.pointerType === 'touch' && !this.istZiel(n) && (n || !this.gegend(...q))) n = this.r.teilBei(...q, 20); this.klicke(n || this.scheibe(...q), ...q); }      // Finger: erst was genau darunter liegt, dann das Gebiet, dann das Naechste im Umkreis. Sonst fuehrte ein Tipp zwischen die Faeden zur Tuer hinaus
    };
    c.addEventListener('pointerup', e => los(e, false)); c.addEventListener('pointercancel', e => los(e, true)); c.addEventListener('lostpointercapture', e => los(e, true));
    c.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') { this.r.zeigerPx = null; k.zeiger(0, 0); if (this.film?.maus) { if (!schirm) this.gibRechner('weg'); } else this.film?.zeiger?.(null); } });
    c.addEventListener('mousedown', e => { if (this.feld && document.activeElement === this.feld && this.film?.schreibt) e.preventDefault(); });      // nach einem Tipp schickt der Browser eine Maustaste hinterher: Ohne das naehme die Leinwand dem Schreibfeld den Zeiger gleich wieder weg
    c.addEventListener('contextmenu', e => { if (this.zustand === 'an') e.preventDefault(); });
    c.addEventListener('wheel', e => { e.preventDefault(); if (this.zustand !== 'an') return; const d = e.deltaY * (e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? 300 : 1), q = !e.ctrlKey && this.amRechner && this.r.schirmpunkt(...pos(e));
      if (q) { if (e.timeStamp - radT > 400 || rad * d < 0) { rad = 0; radMein = null; } radT = e.timeStamp; rad += d; if (radMein === null || Math.abs(rad) >= 40) { radMein = this.gibRechner('rad', q, { delta: rad }); rad = 0; } if (radMein) return; }      // ein Tastfeld schickt viele kleine Schritte: gesammelt, sonst saust die Liste davon
      k.zoome(Math.exp(-klemme(d, -240, 240) * (e.ctrlKey ? .01 : .0014)), ...this.r.ndc(...pos(e))); this.gesehen.add('zoom'); }, { passive: false });
    for (const n of ['gesturestart', 'gesturechange']) c.addEventListener(n, e => e.preventDefault());
    addEventListener('keydown', e => this.taste(e)); addEventListener('resize', () => this.rueckeBild()); window.visualViewport?.addEventListener('resize', () => this.rueckeBild());
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.r.halte(); else this.r.starte(); });
  }
  get amRechner() { const k = this.r.kamera; return this.zustand === 'an' && k.ort === 'monitor' && !k.fahrt && this.schirmAn && !this.nahOffen && !!this.film?.maus && this.eigen === this.film.canvas; }
  lehnziel(p) {
    const R = this.r, n = R.ndc(...p), G = R.kamera.ort === 'monitor' && R.welt.ausmass?.get(R.daten.geometrie.schirm?.id); if (!G) return n; const a = R.ortImBild([G.min[0], G.min[1], G.min[2]]), b = R.ortImBild([G.max[0], G.min[1], G.max[2]]); if (!a || !b) return n;
    const u = R.ndc(...a), o = R.ndc(...b); return n.map((v, i) => v < u[i] ? (v - u[i]) / Math.max(1 + u[i], .25) : v > o[i] ? (v - o[i]) / Math.max(1 - o[i], .25) : 0);
  }
  gibRechner(art, q, { finger = false, taste = 0, delta = 0 } = {}) { try { return !!this.film.maus({ art, u: q ? q[0] : null, v: q ? q[1] : null, finger, taste, delta }); } catch (e) { console.error(e); return false; } }
  nachGriff(S) { this.gestenDa = true; this.starteTon(); this.tastId = null; this.hinweis(null); if (this.film.schreibt && (S.finger || this.g.grob)) this.schreibfeld(); else { this.feld?.blur(); this.r.canvas.focus({ preventScroll: true }); } }
  filmZeiger(p) {
    const F = this.film, R = this.r, K = R.canvas.classList; if (!F || R.kamera.ort !== 'monitor' || this.zustand !== 'an') { K.remove('z-hand'); return; } const q = R.schirmpunkt(...p); if (!F.maus) { K.toggle('z-hand', !!F.zeiger?.(q ? q[0] : null, q ? q[1] : 0)); return; }
    const am = !!q && this.amRechner; if (am) this.gibRechner('bewegt', q); else if (this.ueberSchirm) this.gibRechner('weg'); this.ueberSchirm = am; K.toggle('z-hand', am && ['hand', 'greif'].includes(F.zeigerart));
  }
  zeigerWeg() { const R = this.r, an = this.zustand === 'an' && R.kamera.ort === 'monitor' && this.schirmAn && !this.nahOffen && !!R.zeigerPx && !!this.film?.eigenerZeiger && this.eigen === this.film.canvas && !!R.schirmpunkt(...R.zeigerPx); if (an !== this.zeigerFort) { this.zeigerFort = an; R.canvas.classList.toggle('z-ohne', an); } }
  taste(e) {
    if (this.nahOffen || this.wurzel.classList.contains('z-hinaus')) return;
    if (e.metaKey || e.altKey || e.ctrlKey) return; const k = e.key, feld = e.target.closest?.('input,textarea,select,[contenteditable]'), knopf = e.target.closest?.('a,button'), c = this.r.kamera; if (feld) { if (k === 'Escape' && this.tafel?.contains(feld)) this.schliesse(); return; }
    if (this.zustand !== 'an') { if (k === 'Escape' && this.tafel) this.schliesse(); if ((k === 'Enter' || k === ' ') && !knopf) { e.preventDefault(); this.schalteEin(); } return; }
    if (k === 'Escape' && this.wocheNr) { e.preventDefault(); this.wocheAb(); return; } if (k === 'Escape') { if (this.leiste.classList.contains('z-auf')) this.leiste.classList.remove('z-auf'); else if (this.tafel?.bleib) this.schliesse(); else if (c.ort === 'monitor' && this.schirmAn && !this.einstieg && !this.tafel?.contains(e.target) && this.film?.taste?.(e)) { e.preventDefault(); return; } else if (!this.einstiegAus()) this.heim(); if (this.tastId && document.activeElement === this.r.canvas) this.fokussiere(this.knoepfe.get(this.tastId)); return; }
    if (this.einstieg && this.einstieg === this.nr && (!knopf || knopf.id === 'an') && !/^(Tab|F\d+|Shift|CapsLock|NumLock|AltGraph)$/.test(k)) { e.preventDefault(); if (!e.repeat) this.ueberspringe(); return; }
    if (c.ort === 'monitor' && this.schirmAn && !knopf && !this.tafel?.contains(e.target) && this.film?.taste?.(e)) { e.preventDefault(); return; } if (this.tafel?.contains(e.target)) return;
    const d = { ArrowLeft: [-.22, 0], ArrowRight: [.22, 0], ArrowUp: [0, .14], ArrowDown: [0, -.14] }[k]; if (d) { e.preventDefault(); c.drehe(...d); this.tat('umschauen'); return; } if (k === '+' || k === '-') { c.zoome(k === '+' ? 1.25 : .8); }
  }
  tat(n) { if (this.gesehen.has(n)) return; this.gesehen.add(n); if (n === 'umschauen') { this.hinweis(null); setTimeout(() => this.sageAnklicken(), 1600); } }
  sageAnklicken() { const c = this.r.kamera, w = Math.abs(c.nY.ziel) > .6 ? 'hingehen' : 'anklicken'; if (this.gesehen.has(w) || this.zustand !== 'an' || this.tafel || this.nahOffen || this.seite || c.ort !== 'stuhl') return; this.gesehen.add(w); this.hinweis(this.t('hinweise', this.g.grob && w === 'hingehen' ? 'hingehen_touch' : w, VORGABE[w]), 7000); }
  get hatWoche() { const R = this.r, f = R?.filme.liste.woche; return !!f && !!(f.plan || f.datei && f.tag) && f.ort in R.daten.orte; }
  async woche() {
    const R = this.r, F = R.filme, D = (a, b) => this.D(a, b); if (!this.hatWoche || this.zustand !== 'an' || this.wocheNr) return false; if (this.nahOffen) this.nah.schliesse(); if (this.seite) this.verlasseSeite(); this.bandAb(); this.kapitel = ''; this.merke(''); this.schliesseTafel(); this.hinweis(null); this.wocheVon = R.kamera.ort;
    const nr = this.wocheNr = ++this.nr, gilt = () => this.nr === nr, K = R.kamera, tage = D(['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'], ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']), b = el('button', 'z-woche', D('Abbrechen', 'Stop')); b.type = 'button'; b.addEventListener('click', () => this.wocheAb()); $('#ton').before(b); let tag = -1, fertig = false; const uhr = this.jedesBild(() => { const t = fertig ? -1 : F.wochentag; if (t >= 0 && t !== tag && gilt()) this.hinweis(tage[tag = t], 9000); });
    const ab = () => { uhr(); b.remove(); if (this.wocheNr === nr) this.wocheNr = 0; }; this.wocheSchirm(); F.vorladen('woche'); this.sage(D('Fünf Tage im Zeitraffer. Escape bricht ab.', 'Five days in time lapse. Escape stops it.'));
    try {
      await this.gehe(F.liste.woche.ort); if (!gilt()) return false; R.stille = true; if (!K.zieht) { K.nY.w = K.nP.w = 3.2; K.nY.ziel = K.nP.ziel = 0; } K.zoom.ziel = 1; for (let i = 0; i < 40 && (this.buehnen.size || Math.abs(K.nY.x) > .04); i++) { await warte(50); if (!gilt()) return false; }
      const da = this.g.ruhig ? await F.standbilder('woche', [18, 91, 191], { dauer: 3.4 }) : await F.spiele('woche'); if (!gilt() || !da) return false; if (!this.g.ruhig) await warte(1300); if (!gilt()) return false;
      fertig = true; this.hinweis(null); await F.beende(); if (!gilt()) return false; const ort = this.teile.get('drucker'); if (ort) for (let i = 0; i < 4; i++) setTimeout(() => gilt() && this.klang('s_nadel', { ort }), i * 310); this.hinweis(D('Jetzt: 30 Minuten.', 'Now: 30 minutes.'), 5000); this.sage(D('Vorher eine Woche, jetzt 30 Minuten.', 'It used to take a week, now it takes 30 minutes.')); return true;
    } finally { ab(); if (this.nr === nr) this.stilleAus(); }
  }
  wocheSchirm() {
    this.wocheTakt?.(); const F = this.r.filme; let lief = false; const nr = this.nr, weg = this.jedesBild(() => {
      const da = F.jetzt && F.name === 'woche' && F.f?.tag && this.film?.woche && this.eigen === this.film.canvas; if (da) { lief = true; this.film.woche(F.f, F.bildnr); } else if (lief || this.nr !== nr) { this.film?.woche?.(null); weg(); this.wocheTakt = null; }
    }); this.wocheTakt = weg;
  }
  wocheAb() { if (!this.wocheNr) return; this.wocheNr = 0; const nr = ++this.nr; this.hinweis(null); this.stilleAus(); this.r.filme.beende().then(() => { if (this.nr === nr && this.wocheVon === 'monitor') this.gehe('monitor'); }); }
  jedesBild(f) { this.takte.add(f); return () => this.takte.delete(f); }
  anzeige(n, o) { this.anzeigenListe.set(n, o); return this.r.anzeige(n, o); }
  async spiele(n) { this.r.stille = true; await warte(260); return this.r.filme.spiele(n); } beende() { this.stilleAus(); return this.r.filme.beende(); }
  messwerte() { return { bilder: Math.round(this.r.fps), mb: +(this.r.lader.bytes / 1e6).toFixed(1), bedienbar: this.start0.bedienbar || 0, breite: this.r.bild.b, hoehe: this.r.bild.h, speicher: Math.round(this.r.welt.speicher() / 1e6) }; }
  vorBild(dt, zeit) { if (this.zustand === 'an') this.r.kamera.hoehe = this.r.hCss;
    if (this.rueckOrt !== this.r.kamera.ort) { this.rueckOrt = this.r.kamera.ort; this.rueckeBild(); if (this.rueckOrt === 'monitor') setTimeout(() => this.fahrtFrageWeg?.(), 4500); if (this.rueckOrt !== 'gartentuer') this.r.tuerOffen = false; if (this.aussen !== 1 && !['fenster', 'gartentuer'].includes(this.rueckOrt)) { this.aussen = 1; this.setzeLicht('aussen'); } }      // die Frage nach den Fahrten laege sonst auf dem Schirm
    const R = this.r; if (R.kamera.ort === 'monitor' && R.zeigerPx && !this.fest && R.auf) R.kamera.zeiger(...this.lehnziel(R.zeigerPx)); if (R.stille) R.kamera.frei.x *= .8; for (const f of this.takte) f(dt, zeit); const ro = R.filme.rollladen; ro.lampe = R.L.lampe.x ** 2; ro.aussen = .35 + .65 * R.stimmung;
    if (this.zustand === 'an') { this.sonne = (this.sonne || 0) + dt; const am = ['fenster', 'gartentuer'].includes(R.kamera.ort) ? 2.2 : 1; R.stimmung = klemme(R.stimmung + dt * am / 420, 0, 1); }
    if (this.film?.fern && this.film.kapitel === 'laden' && this.eigen === this.film.canvas) { const K = R.kamera; this.film.fern(K.ort !== 'monitor' ? 1 : K.fahrt ? 1 - weich(.3, .78, K.fahrt.bei(K.t).s) : 0); }      // vom Stuhl aus die grosse Fassung, am Schirm die feine
    this.film?.sitzt?.(this.amRechner); R.unruhe.ziel = this.eigen === this.start0.canvas && !this.start0.filmFehlt && !this.g.ruhig ? .16 : 0;
    this.filmUhr = (this.filmUhr ?? performance.now() / 1000) + dt;      // schliesst an die Uhr an, mit der haupt.js das Startbild zeichnet, und ueberlebt einen neuen Grafikkontext
    if (this.film && this.eigen === this.film.canvas) { if (this.film.tick(this.filmUhr)) R.roehre.geaendert(); const f = lichtfarbe(this.film.farbe(true)); if (f) for (let i = 0; i < 3; i++) R.schirmfarbe[i] += (f[i] - R.schirmfarbe[i]) * (1 - Math.exp(-dt * 22)); }
    else if (this.film?.bereite && !this.gerechnet) try { this.gerechnet = this.film.bereite(this.zustand === 'an' ? 2 : 4); } catch { this.gerechnet = true; }      // Hintergrund und Karten des Rechners, solange noch niemand davor sitzt
    this.fernbild(); if (this.eigen === this.start0.canvas && (this.start0.neu || this.start0.neu === undefined)) { this.start0.neu = false; R.roehre.geaendert(); this.probe.drawImage(this.eigen, 0, 0, 8, 6); const d = this.probe.getImageData(0, 0, 8, 6).data, m = [0, 0, 0]; for (let i = 0; i < d.length; i += 4) for (let c = 0; c < 3; c++) m[c] += (d[i + c] / 255) ** 2.2 / 48; R.schirmfarbe = lichtfarbe(m); }
    if (this.zustand === 'an') { this.rand(dt); this.wandere(dt); } const tv = this.nah?.live?.fernseher; if (tv) { tv.dunkel = R.filme.mischZiel > 0 && R.filme.name === 'regal'; this.tvSchein(dt); const A = R.anzeigen.get('fernseher'); let hand = 0; for (const b of this.buehnen) if (b.id === 'fernseher' && !b.eigen && !b.fertig) hand = Math.max(hand, Math.min(1, b.heben.x * 1.6)); if (A) A.an = 1 - hand; } this.verdecke();      // die Aufnahme des Regals beginnt und endet mit dunklem Fernseher: Er faellt vorher zum Punkt zusammen und springt danach wieder an. Kommt das Geraet in die Hand, bleibt sein Schirm im Regal dunkel, sonst liefe dieselbe Sendung zweimal nebeneinander
    if (this.tonAn) { try { this.ton.hoerer({ pos: R.kamera.pos, yaw: R.kamera.yaw / RAD, pitch: R.kamera.pitch / RAD }); } catch { /* still */ } const s = Math.floor(R.kamera.schritte / Math.PI); if (s !== this.schritt0) { if (this.schritt0 !== undefined && R.kamera.tempo > .25 && R.kamera.weg > .7) this.klang('schritt', { ort: [R.kamera.pos[0], R.kamera.pos[1], .02], laut: .7 }); this.schritt0 = s; } }
  }
  verdecke() { const R = this.r, L = R.filme, N = R.nahorte; if (!L.jetzt && !this.verdeckt && !N.bilder.size) return; let n = 0; for (const [k, f] of R.welt.flaechen) { if (k === 'schirm') continue; const p = this.teile.get(k), weg = !!p && L.deckt(p, R.kamera.pos) || N.fort(k); if (weg) n++; if (weg === !!f.weg) continue; f.weg = weg; if (weg) { f.voll = f.anzahl; f.anzahl = 0; } else f.anzahl = f.voll; } this.verdeckt = n > 0; }
  wandere(dt) {
    const c = this.r.kamera, S = SEITEN[this.seite]; if (!S || this.g.ohneFahrt || c.zieht || c.fahrt || c.ort !== this.seite || !this.r.filme.jetzt || this.tafel || this.nahOffen) { if (c.zieht || !S) this.wanderZeit = S && c.zieht ? -1 : 0; return; } if (this.wanderZeit < 0 || this.tastFokus) return;
    const mehr = S.breit * RAD - Math.atan(Math.tan(c.fovRoh() / 2) * c.seiten); if (mehr < 1.5 * RAD) return; this.wanderZeit += dt * (this.g.ruhig ? .6 : 1); c.nY.w = 1.3; c.nY.ziel = -Math.sin(this.wanderZeit * .5) * mehr; if (this.seite === 'links') c.zoom.ziel = Math.max(.88, 1 - mehr);
  }
  rand(dt) {
    const R = this.r, c = R.kamera, p = R.zeigerPx, z = Math.max(24, R.bCss * .04), frei = p && !this.tafel && !this.nahOffen && !c.zieht && !c.fahrt && DREHORTE.includes(c.ort) && (c.ort !== 'stuhl' || this.gesehen.has('links_rechts')), n = !frei ? 0 : p[0] < z ? p[0] / z - 1 : p[0] > R.bCss - z ? 1 - (R.bCss - p[0]) / z : 0;
    if (!p || Math.abs(n) === 0 && !c.fahrt) this.randZu = false; this.randV = (this.randV || 0) + ((this.randZu ? 0 : n) - (this.randV || 0)) * (1 - Math.exp(-dt * 3)); if (Math.abs(this.randV) < .03) return; c.nY.w = 9; c.nY.ziel += this.randV * dt * (this.g.ruhig ? .5 : .75); c.begrenze(0); this.tat('umschauen');
  }
  zeigeRaender() { const c = this.r.kamera, an = this.zustand === 'an' && !this.tafel && !this.nahOffen && DREHORTE.includes(c.ort), r = an ? c.amRand() : 0; for (const [s, v] of [['links', -1], ['rechts', 1]]) { const w = an && r !== v; if (w !== this.raender[s].an) { this.raender[s].an = w; this.raender[s].classList.toggle('z-da', w); } } }
  nachBild(dt) {
    const R = this.r; if (!R.auf) return; const frei = R.zeigerPx && !R.kamera.zieht && !R.kamera.fahrt, unter = this.heisst(R.welt.namen.get(R.treffer.id)) || '', liegt = frei ? this.wolke(unter, ...R.zeigerPx) || R.kamera.ort !== 'gartentuer' && this.scheibe(...R.zeigerPx) || this.gegend(...R.zeigerPx) : unter, marke = this.markeAn && (this.markeMitte || !this.knoepfe.has(liegt) ? this.markeAn : liegt); let n = this.zustand === 'an' && !c0(R) && !R.kamera.fahrt ? marke || this.tastFokus || liegt : ''; 
    if (!this.istZiel(n)) n = ''; if (n !== this.ueber) { this.ueber = n; R.hebeHervor(n && n !== 'schirm' ? n : null); R.canvas.classList.toggle('z-zeigt', !!n); this.zeigeEtikett(this.zustand === 'an' ? n : ''); } if (this.etikettOrt) this.setzeEtikett(); if (R.kamera.ort === 'links') this.projektorText();
    this.schrittNah(dt); this.zeichneMarken(dt); this.zeigerWeg(); this.zeigeRaender();
  }
  zeigeEtikett(n) {
    const e = this.handler.get(n)?.etikett || this.etiketten[n], a = this.teile.get(n) || this.gebiete?.get(n)?.anker; if (!n || !e || !a || ((n === 'schirm' || n === 'monitor') && this.r.kamera.ort === 'monitor') || (this.tafel && this.etiketten[n]?.ziel === this.kapitel)) { this.etikett.classList.remove('z-da'); this.etikettOrt = null; return; }
    this.etikett.firstElementChild.textContent = e.titel; this.etikett.lastElementChild.textContent = e.zeile || ''; this.etikettOrt = a; this.etikett.classList.add('z-da'); this.setzeEtikett();
  }
  setzeEtikett() { const p = this.r.ortImBild(this.etikettOrt); if (!p) { this.etikett.classList.remove('z-da'); return; } const b = this.etikett.offsetWidth / 2 + 12; this.etikett.style.transform = `translate3d(${klemme(p[0], b, this.r.bCss - b).toFixed(1)}px,${Math.max(66 + this.etikett.offsetHeight, p[1] - 14).toFixed(1)}px,0) translate(-50%,-100%)`; }
  zeichneMarken(dt) {
    const R = this.r, c = R.kamera, frei = this.zustand === 'an' && !this.tafel && !this.nahOffen && !c.fahrt && R.filme.ruhig() && c.ort !== 'monitor' && c.ort !== 'fenster' && c.ort !== 'gartentuer', ruhig = Math.hypot(c.nY.v, c.nP.v) < .02;
    const lage = [...c.pos, c.yaw * 2, c.pitch * 2]; if (!this.markLage || this.markOrt !== c.ort || lage.some((v, i) => Math.abs(v - this.markLage[i]) > .035)) { if (this.markOrt !== c.ort) for (const m of this.marken) m.frei = false; this.markLage = lage; this.markOrt = c.ort; this.markRest = this.marken.length; }
    if (R.treffer.antworte() && frei && ruhig) while (this.markRest > 0) { const m = this.marken[--this.markRest], p = m.ndc; if (!p) continue; const weit = abstand(c.pos, m.p) - .12; R.treffer.abstandBei(R.auf, p[0], p[1], R.bild.b, R.bild.h, t => { m.frei = t <= 0 || t > weit; }); break; }
    for (const m of this.marken) {
      const p = R.ortImBild(m.p), drin = p && p[0] > 8 && p[0] < R.bCss - 8 && p[1] > 60 && p[1] < R.hCss - 70, will = frei && drin && m.frei ? 1 : 0; m.ndc = drin ? R.ndc(p[0], p[1]) : null; m.da += (will - m.da) * (1 - Math.exp(-dt * (will ? 4 : 14)));
      const s = m.da > .02; if (s !== m.sicht) { m.sicht = s; m.b.style.visibility = s ? 'visible' : 'hidden'; } if (s && p) { m.b.style.transform = `translate3d(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px,0)`; m.b.style.opacity = (m.da * (m.id === this.ueber ? 0 : 1)).toFixed(3); }
    }
  }
}
const lichtfarbe = f => { if (!f) return f; const l = Math.max(.002, f[0] * .25 + f[1] * .6 + f[2] * .15), k = Math.pow(l + .012, .62) / l; return f.map(v => (v * .82 + l * .18) * k); };
const c0 = R => R.kamera.zieht;
return {anker, lichtfarbe, Ablauf};
})();
const M0 = (() => {
const {Lader} = M1;
const {fertig} = M3;
const {Zimmer, geraet} = M4;
const {Ablauf, anker} = M19;
const {anzeigen} = M20;
const S = window.START, basis = document.baseURI, wurzel = document.documentElement, $ = i => document.getElementById(i);
addEventListener('pointerup', e => { const p = S.druck; if (p && S.gewollt === undefined && Math.abs(e.clientX - p[0]) + Math.abs(e.clientY - p[1]) < 24) setTimeout(() => { if (S.gewollt === undefined) $('an').onclick(); }, 350); }, true);
const [, nochmal0, sprache0, ziel0 = ''] = /^(nochmal(?:-|$))?(?:(de|en)(?:-|$))?(.*)$/.exec(anker()); if (nochmal0 || sprache0) { location.replace('#' + (ziel0 || 'raum')); if (nochmal0 && ziel0 === 'raum') S.gewollt ??= ''; }      // wer vor dem Neuladen schon geklickt hatte, muss nicht noch einmal klicken
let sprache = sprache0; if (sprache) try { localStorage.setItem('sprache', sprache); } catch { /* gesperrt */ } else { try { sprache = /^(de|en)$/.exec(localStorage.getItem('sprache') || '')?.[0]; } catch { /* gesperrt */ } sprache ||= 'de'; }
const leseseite = () => (window.zimmer?.sprache || sprache) === 'de' ? 'lesen.html' : `lesen.${window.zimmer?.sprache || sprache}.html`;
const lesen = z => { S.ohne = true; const h = z || anker(); location.replace(leseseite() + (h ? '#' + h : '')); };
const datei = (n, mal = 0) => import(new URL(n + (mal ? '#' + mal : ''), basis).href).catch(async e => { if (mal > 1) throw e; await new Promise(r => setTimeout(r, 1000 * 2 ** mal)); return datei(n, mal + 1); });
async function los() {
  if (sprache !== 'de') { wurzel.lang = sprache; for (const i of ['nurlesen', 'beispiel']) $(i).href = $(i).getAttribute('href').replace('lesen.html', `lesen.${sprache}.html`); }
  const g = geraet(), canvas = $('welt'), gl = Zimmer.kontext(canvas); if (!gl) { lesen(); return; }
  let steht = false, notweg = 0; const nochmal = () => { if (nochmal0) { lesen(); return; } const h = anker() || (S.gewollt === undefined ? '' : S.gewollt || 'raum'); location.replace('#nochmal' + (h ? '-' + h : '')); location.reload(); };
  canvas.addEventListener('webglcontextlost', e => { if (steht) return; e.preventDefault(); notweg = setTimeout(nochmal, 6000); }); canvas.addEventListener('webglcontextrestored', () => { if (steht) return; clearTimeout(notweg); nochmal(); });
  const lader = new Lader(basis, { parallel: g.sparsam ? 4 : 8 }), stil = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: 'inhalt.css' }); document.head.append(stil);
  const teile = new Map(), teil = id => { if (!teile.has(id)) teile.set(id, datei(id === 'start' ? 'system/start.js' : `system/programme/${id}.js`)); return teile.get(id); }, P = BAU.programme || [], reihe = ['margin', 'nachricht', ...P].filter((n, i, l) => n !== 'start' && P.includes(n) && l.indexOf(n) === i); let filmDa = null;
  const holeFilm = () => filmDa ||= (BAU.film ? datei(BAU.film).then(async m => {
    const neu = { breite: 640, hoehe: 480, wenigerBewegung: g.ruhig, handy: g.handy, sparsam: g.sparsam, sprache: ablauf?.sprache || sprache }; if (P.length) Object.assign(neu, { programme: P.includes('start') ? ['start', ...reihe] : reihe, lade: teil, filme: new URL('system/filme/', basis).href });
    const f = m.schirmFilm(neu); if (P.includes('start')) await teil('start').catch(() => {}); f.fern?.(1); if (f.kapitel !== 'laden') f.zeige('laden'); f.fortschritt(1); ablauf.setzeFilm(f, m); S.film = f; return f;
  }) : Promise.reject(new Error('fehlt'))).catch(e => { console.warn('Rechner:', e.message); ablauf.setzeFilm(null); return null; });
  const fortschritt = p => { S.p = Math.max(S.p, p); };
  const textDa = lader.hole(leseseite(), 'blob').catch(() => lader.hole('lesen.html', 'blob')).then(b => b.text()).then(t => new DOMParser().parseFromString(t, 'text/html'));
  setTimeout(() => { if (!S.bedienbar && !S.ohne) textDa.then(d => { const t = JSON.parse(d.querySelector('#k-texte').content.textContent).laden?.langsam; if (t && !S.bedienbar && !S.ohne) $('titel').querySelector('p').textContent = t; }).catch(() => {}); }, 9000);      // langsame Leitung: sagen, dass es dasselbe auch ohne Zimmer gibt. Steht das Zimmer, setzt der Ablauf den alten Satz wieder ein
  let zimmer, ablauf, welt, roh; await S.stil;                 // das Startbild steht schon: diese Datei wird erst nach dem ersten Bild geholt
  try {
    [welt, roh] = await Promise.all([lader.hole('welt/welt.json', 'json'), lader.hole('welt/' + BAU.datei, 'bin', undefined, n => fortschritt(.18 * Math.min(1, n / BAU.raum)))]); fortschritt(.18); lader.nimmMappen(welt);      // die Geometrie ist der groesste Brocken: auf langsamer Leitung soll der Balken dabei laufen
    const baue = () => { const z = new Zimmer(canvas, gl, welt, roh, lader, g); z.normallicht(); return z; }; zimmer = baue(); const inhalt = await textDa;
    const ziel = anker(), abschnitt = ziel && inhalt.getElementById(ziel), ort = zimmer.ersatzort(abschnitt?.dataset?.ort || (welt.orte[ziel] ? ziel : 'stuhl'));
    const anfang = zimmer.ersatzort('stuhl'), schirm = zimmer.ersatzort('monitor'); zimmer.kamera.setze(anfang);      // man kommt herein und sieht das ganze Zimmer
    let gerechnet = 0; const uhr = setInterval(() => fortschritt(.18 + .5 * gerechnet + .31 * (zimmer.welt.klein.get(anfang)?.anteil?.() || 0)), 90);
    zimmer.einLeer = true; const hoch = () => { if (zimmer.einLeer) { zimmer.welt.arbeite(8); requestAnimationFrame(hoch); } }; const uebersetzt = fertig(gl, n => { gerechnet = n; }); fertig(gl, undefined, [zimmer.welt.kopie]).then(hoch);      // hochladen, waehrend der Treiber noch uebersetzt. Gezeichnet wird erst danach (uebersetzt), sonst steht die Seite so lange still
    const erst = zimmer.beginne(anfang), draussen = zimmer.garten.vorab(1), dann = zimmer.welt.holeKlein(schirm, 20).catch(() => {}).then(() => ort !== schirm && ort !== anfang && zimmer.welt.holeKlein(ort, 40)); await erst; zimmer.tuergarten?.vorab(12); await Promise.race([draussen, new Promise(r => setTimeout(r, 2500))]); zimmer.einLeer = false;
    ablauf = window.zimmer = new Ablauf(zimmer, S, inhalt, g); S.holeFilm = holeFilm; anzeigen(ablauf); S.geste = () => ablauf.starteTon(); S.oeffne = k => { geklickt = performance.now(); zeig(true); ablauf.schalteEin(k); };
    let still = Infinity, geklickt = -1e4, gezeigt; const zuSehen = new Promise(r => { gezeigt = r; }); const halte = () => { if (performance.now() < still) { zimmer.kamera.frei.setze(0); requestAnimationFrame(halte); } };      // so lange atmet die Kamera nicht, beide Bilder liegen genau aufeinander
    const frueh = e => { if (e.type !== 'pointermove' || e.buttons) zeig(true); }, WEGE = ['keydown', 'wheel', 'pointermove'], zeig = gleich => {
      if (!S.bedienbar || wurzel.classList.contains('z-da-welt')) return; for (const w of WEGE) removeEventListener(w, frueh, true); lader.allesFrei(); gezeigt(); zimmer.welt.verdeckt = false; const ms = gleich ? 240 : 640; still = gleich ? 0 : performance.now() + ms; if (gleich) wurzel.classList.add('z-gleich'); wurzel.classList.add('z-da-welt'); ablauf.steht = new Promise(r => setTimeout(r, ms));
      setTimeout(() => { removeEventListener('resize', S.passe); $('start').style.visibility = 'hidden'; }, ms); };
    await uebersetzt; zimmer.welt.verdeckt = true; zimmer.starte(); zimmer.uebergang = 3; await new Promise(r => { const f = () => zimmer.bilder >= 2 ? r() : requestAnimationFrame(f); f(); }); clearInterval(uhr); fortschritt(1); S.bedienbar = Math.round(performance.now()); const eilig = S.gewollt !== undefined || !!ziel || !!S.gefragt; ablauf.bereit(); if (eilig) zeig(true); else { for (const w of WEGE) addEventListener(w, frueh, { capture: true, passive: true }); const f = () => { if (wurzel.classList.contains('z-da-welt')) return; if (zimmer.welt.steht() && zimmer.gaerten.every(G => !G.sichtbar || G.da > .98) || zimmer.kamera.fahrt || performance.now() - S.bedienbar > 5000) zeig(!!zimmer.kamera.fahrt); else requestAnimationFrame(f); }; f(); halte(); }
    setTimeout(() => holeFilm().then(() => { const T = globalThis.SYSTEMTEILE || {}, k = T['system/toene.js']?.klang; for (const f of [T['engine/fern.js']?.fern, ...['anfang', 'laufwerk', 'relais'].map(n => () => k?.(n))]) setTimeout(() => { if (!zimmer.kamera.fahrt && performance.now() - geklickt > 600) f?.(); }); }), 250);
    dann.catch(() => {});                                        // der Platz am Monitor laedt weiter: dorthin fuehrt der erste Klick
    steht = true; if (gl.isContextLost()) { steht = false; notweg = setTimeout(nochmal, 6000); }
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); zimmer.halte(); ablauf.hinweis(ablauf.t('laden', 'laeuft', 'Das Zimmer wird geladen'), 20000); ablauf.weg = setTimeout(lesen, 20000); });
    canvas.addEventListener('webglcontextrestored', async () => { clearTimeout(ablauf.weg); const alt = zimmer; lader.leere(); lader.fehler.clear(); let an = true;
      try { zimmer = baue(); zimmer.uebernimm(alt); ablauf.verbinde(zimmer); const f = () => { if (an) { zimmer.welt.arbeite(8); requestAnimationFrame(f); } }; f(); await zimmer.beginne(zimmer.bildort(alt.kamera.ort), true); } catch (e) { console.warn('Neuaufbau:', e.message); if (!gl.isContextLost()) lesen(); return; } finally { an = false; }      // vor einem Gegenstand gelten die Bilder des Standpunkts, der ihn zeigt. Dessen eigene Bilder sind weg, also geht die Nahansicht zu und die Kamera zurueck
      ablauf.hinweis(null); zimmer.starte(); if (ablauf.nahOffen) ablauf.nah.schliesse(); });
    addEventListener('online', () => zimmer.nahorte.nachholen());
    if (BAU.ton) await datei('ton.js').then(m => ablauf.setzeTon(m.tonAnlage({ basis: 'ton/' }))).catch(e => console.warn('ton.js', e.message));
    const ruhe = async () => { for (let i = 0; (zimmer.kamera.fahrt || performance.now() - geklickt < 600) && i < 80; i++) await new Promise(r => setTimeout(r, 100)); };      // Schweres wartet, solange die Kamera faehrt: Aufstellen und Einlesen kosten sonst ein paar Bilder mitten im Gang
    if (BAU.funktionen) zuSehen.then(() => new Promise(r => { const l = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: 'funktionen.css', onload: r, onerror: r }); document.head.append(l); })).then(() => datei('funktionen.js')).then(async m => { await ruhe(); ablauf.setzeFunktionen(m); }).catch(e => console.warn('funktionen.js', e.message));
    await dann.catch(() => {}); vorausladen(zimmer, g, () => zimmer);
    if (!g.sparsam) for (const id of reihe) { await holeFilm(); await ruhe(); await teil(id).catch(() => {}); }      // im Sparmodus holt sie erst der Rechner selbst, wenn jemand davor sitzt
  } catch (e) { console.error(e); if (gl.isContextLost()) return; $('titel').querySelector('p').textContent = sprache === 'en' ? 'The room cannot load right now. Everything important is in the reading version.' : 'Das Zimmer lässt sich gerade nicht laden. Alles Wichtige steht in der Lesefassung.'; S.ohne = true; $('an').onclick = () => lesen(S.gewollt); if (S.gewollt !== undefined) lesen(S.gewollt); }
}
async function vorausladen(z, g, jetzt) {
  z.garten.hole(150); if (g.sparsam) return; const o = z.daten.orte, v = z.daten.vorhanden, da = n => !v || v[n]?.s?.length;
  const reihe = ['tower', 'regal', 'rechts', 'links', 'spieler', 'fenster'].filter(n => o[n] && da(n)); for (const n of reihe) { if (jetzt() !== z) return; if (z.welt.klein.size >= z.welt.kleinMax) break; await z.welt.holeKlein(n, 300).catch(() => {}); }
  await Promise.resolve(z.garten.geholt).catch(() => {}); if (jetzt() !== z) return; for (const n of ['schatten', 'regal']) await z.filme.vorladen(n, g.schwach); z.garten.holeVideo(400);
}
los();
return {};
})();
