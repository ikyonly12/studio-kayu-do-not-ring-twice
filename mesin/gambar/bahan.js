import * as THREE from 'three';
// Pola serat, pahatan, dan sapuan kuas disimpan di satu tekstur 3D berulang (64^3) yang dihitung sekali per proses dari benih tetap.
// R: awan, G: cekungan pahat, B: butir halus, A: awan kedua. Satu bacaan menggantikan belasan hitungan derau per piksel.
let simpan; function pola3() { if (simpan) return simpan; const N = 64, D = new Uint8Array(N * N * N * 4), jepit = (x) => Math.max(0, Math.min(255, Math.round(x * 255)));
  const acak = (x, y, z, s) => { let h = (Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177) ^ Math.imul(s, 974711)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h = Math.imul(h ^ (h >>> 16), 2246822519); return ((h ^ (h >>> 13)) >>> 0) / 4294967296; };
  const kisi = (n, s) => { const G = new Float32Array(n * n * n), H = N / n, F = Array.from({ length: N }, (_, i) => { const u = i / H, a = Math.floor(u), f = u - a; return [a, (a + 1) % n, f * f * (3 - 2 * f)]; }); for (let z = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) G[(z * n + y) * n + x] = acak(x, y, z, s);
    return (x, y, z) => { const [a, b, u] = F[x], [c, d, v] = F[y], [e, f, w] = F[z], g = (X, Y, Z) => G[(Z * n + Y) * n + X], L = (p, q, k) => p + (q - p) * k; return L(L(L(g(a, c, e), g(b, c, e), u), L(g(a, d, e), g(b, d, e), u), v), L(L(g(a, c, f), g(b, c, f), u), L(g(a, d, f), g(b, d, f), u), v), w); }; };
  const a1 = kisi(8, 1), a2 = kisi(16, 2), a3 = kisi(32, 3), b1 = kisi(4, 4), b2 = kisi(8, 5), b3 = kisi(16, 6), C = 8, S = N / C, P = Array.from({ length: C ** 3 }, (_, i) => [0, 1, 2].map((k) => (0.15 + 0.7 * acak(i, k, 7, 9)) * S));
  for (let z = 0, o = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let d = 1e9; const cx = Math.floor(x / S), cy = Math.floor(y / S), cz = Math.floor(z / S);
    for (let k = cz - 1; k <= cz + 1; k++) for (let j = cy - 1; j <= cy + 1; j++) for (let i = cx - 1; i <= cx + 1; i++) { const p = P[(((k + C) % C) * C + ((j + C) % C)) * C + ((i + C) % C)], e = (i * S + p[0] - x) ** 2 + (j * S + p[1] - y) ** 2 + (k * S + p[2] - z) ** 2; if (e < d) d = e; }
    D[o++] = jepit(0.5 + 0.9 * (0.55 * a1(x, y, z) + 0.3 * a2(x, y, z) + 0.15 * a3(x, y, z) - 0.5)); D[o++] = jepit(d / (S * S * 0.9)); D[o++] = jepit(acak(x, y, z, 11)); D[o++] = jepit(0.5 + 1.1 * (0.5 * b1(x, y, z) + 0.32 * b2(x, y, z) + 0.18 * b3(x, y, z) - 0.5)); }
  const t = new THREE.Data3DTexture(D, N, N, N); t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.colorSpace = THREE.NoColorSpace; t.needsUpdate = true; return (simpan = t); }
// h31, vn, dan fbm tetap tersedia untuk GLSL `pola` buatan cerita
const NOISE = `
varying vec3 vP,vQ; varying vec2 vCiri; uniform highp sampler3D uPola; uniform float uCat; uniform vec3 uNada; uniform vec4 uSerat;
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
uniform vec3 uBare,uCA,uCB; uniform float uBump,uWear;`;
// Tiap permukaan mengisi: h (tinggi, meter), col (warna), rgh (kekasaran). Sumbu serat = q.y
const SURF = {
  // Lingkar tahun mengelilingi empulur di luar benda, jadi garisnya melengkung mengikuti bentuk. uCat 0: kayu telanjang; 1: dicat tangan, terkelupas di sudut.
  kayu: `vec4 A=texture(uPola,q*vec3(2.7,1.3,2.7)); float aw=A.r-.5; vec4 B=texture(uPola,vec3(q.x+aw*.02,q.y*.055+.37,q.z)*9.5);
    float x=(length(q.xz-uSerat.xy)+.02*aw+.06*(A.a-.5))*uSerat.z, px=fwidth(x), f=fract(x); float lt=mix(smoothstep(.05,.82,f)*smoothstep(1.,.9,f),.42,smoothstep(.45,1.1,px)); float fi=B.b-.5,k=uSerat.w;
    vec3 by=mix(uBare,col,1.-uCat); vec3 kayu=by*mix(vec3(1.09,1.07,1.04),vec3(.71,.59,.48),lt*k)*(1.+.2*k*fi)*(1.+.22*(A.a-.5)); float hk=.00022*lt*k+.00016*fi, rk=mix(.6,rgh,1.-uCat)-.1*lt;
    float sp=B.a-.5; vec3 ct=col*(1.+.3*sp+.1*fi+.16*(A.a-.5)); ct*=1.-.07*lt; float hc=.0004*sp+.00012*fi;
    float n=A.r*.62+B.a*.2+B.r*.18+vCiri.x*.34, w=smoothstep(-.012,.012,n-mix(.86,.56,sqrt(clamp(uWear,0.,1.))))*step(.001,uWear)*uCat, rim=smoothstep(-.05,-.012,n-mix(.86,.56,sqrt(clamp(uWear,0.,1.))))*uCat*step(.001,uWear)-w;
    col=mix(ct*(1.+.16*max(rim,0.)),kayu*.8,max(w,1.-uCat)); rgh=mix(rgh+.22*sp,rk,max(w,1.-uCat)); h=mix(hc+.0003*uCat,hk,max(w,1.-uCat))+.0013*A.g*(1.-.45*uCat); col*=1.+.1*vCiri.x*(1.-uCat); col=mix(col,uNada*(1.+.25*fi-.2*lt),vCiri.y);`,
  // Tenunan: uv dalam meter bila bendanya dibuat alat kain, selain itu diproyeksikan dari bentuk. Benang sengaja besar supaya terasa boneka.
  kain: `vec2 u=vKu; vec4 A=texture(uPola,vec3(u*2.1,.3)); if(u.y<uJahit.w) col=uCB; vec2 a=u/uKain.x,s=sin(a*3.14159265),c=abs(s); float pd=1.-smoothstep(.15,.42,max(fwidth(a.x),fwidth(a.y))),b=.62;
    if(uKain.y<.5){ b=s.x*s.y>0.?c.x*(.6+.4*c.y):c.y*(.6+.4*c.x); } else if(uKain.y<1.5){ float d=fract((a.x+a.y)*.5); b=smoothstep(0.,.3,d)*smoothstep(1.,.55,d)*(.8+.2*c.x); } else { float g=abs(fract(a.x*.5)-.5)*2.,d=fract(a.y*.5+g*.75); b=sin(3.14159265*d)*(.35+.65*sin(3.14159265*g)); }
    float th=texture(uPola,vec3(floor(a.x)*.137,u.y*1.7,.11)).a+texture(uPola,vec3(floor(a.y)*.171,u.x*1.7,.61)).a-1.; b=mix(.62,b,pd); h=uKain.x*.3*b+.0006*A.a; col*=(.6+.62*b)*(1.+.3*th*uKain.z+.24*(A.a-.5)); col=mix(col,col*1.25+.03,vCiri.x*.5);
    vec2 j=abs(vec2(u.y)-uJahit.xy); float jl=min(j.x,j.y),ds=smoothstep(.62,.5,abs(fract(u.x/.0105)-.5)*2.); float jt=smoothstep(.0014,.0007,jl)*ds; h-=.0011*smoothstep(.0045,0.,jl); h+=.0011*jt; col=mix(col*(1.-.22*smoothstep(.004,.001,jl)),uCA,jt*uJahit.z); rgh=.94;`,
  lempung: `vec4 A=texture(uPola,q*1.12); float a=A.r; vec3 c=floor(q*13.)+.5; vec3 r=vec3(h31(c),h31(c+9.),h31(c+17.))-.5; float d=length(q*13.-c-r*.5);
    float pr=sin(d*42.+a*5.)*smoothstep(.55,.15,d)*step(.5,h31(c+3.)); float m=A.b;
    h=.006*a+.00022*pr+.0004*m; col*=.88+.22*a+.03*m; rgh+=.15*(a-.5);`,
  felt: `vec4 A=texture(uPola,q*5.16),B=texture(uPola,q*2.34+.31); float a=A.b,b=B.b,c=B.r,fb=A.r;
    h=.0005*a+.0006*b+.0004*fb+.0018*c; col*=.72+.2*a+.2*b+.18*fb; rgh=1.;`,
  polos: `h=0.;`,
};
export const TENUN = { polos: 0, kepar: 1, rajut: 2 };
// Kayu telanjang atau cat? Rona kuning-cokelat yang tidak mencolok dibaca sebagai kayu; selain itu cat. `cat: 0|1` menimpa tebakan ini.
const tebak = (c) => { const q = {}; new THREE.Color(c).getHSL(q, THREE.SRGBColorSpace); return q.h > 0.045 && q.h < 0.12 && q.s > 0.2 && q.s < 0.68 && q.l > 0.14 && q.l < 0.78 ? 0 : 1; };
// kind: kayu | kain | lempung | felt | polos. o.pola: potongan GLSL buatanmu sendiri yang mengubah `col` dari titik lokal vP (meter), dengan warna uCA dan uCB (o.a, o.b).
// Kayu: o.cat 0|1, o.serat (kuat garis tahun, 1 biasa), o.lingkar (jarak garis tahun, meter), o.empulur [x, z]. Kain: o.tenun, o.benang (meter), o.jahit [jarak dari keliman], o.belang.
export function surface(kind, color, o = {}) {
  if (!SURF[kind]) throw new Error(`jenis bahan "${kind}" tidak ada. Pakai: ${Object.keys(SURF).join(', ')}`); if (kind === 'kain' && o.tenun && TENUN[o.tenun] === undefined) throw new Error(`tenun "${o.tenun}" tidak ada. Pakai: ${Object.keys(TENUN).join(', ')}`);
  const M = kind === 'felt' ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial, cat = o.cat ?? (kind === 'kayu' ? tebak(color) : 1);
  const m = new M({ color, roughness: o.rough ?? { kayu: cat ? 0.42 : 0.66, kain: 0.94, lempung: 0.62, felt: 1, polos: 0.35 }[kind], metalness: o.metal ?? 0, side: o.side ?? THREE.FrontSide, envMapIntensity: o.env ?? (kind === 'felt' || kind === 'kain' ? 0.25 : 0.7) });
  if (kind === 'felt') { m.sheen = 0.7; m.sheenRoughness = 0.7; m.sheenColor = new THREE.Color(color).lerp(new THREE.Color('#fff'), 0.35); }
  if (o.emissive) { m.emissive = new THREE.Color(o.emissive); m.emissiveIntensity = o.glow ?? 1; }
  const dasar = new THREE.Color(color), U = { uPola: { value: kind === 'polos' ? null : pola3() }, uCat: { value: cat }, uNada: { value: new THREE.Color(o.nada ?? '#7a4e30') }, uSerat: { value: new THREE.Vector4(...(o.empulur ?? [-0.17, -0.2]), 1 / (o.lingkar ?? 0.0125), o.serat ?? 1) }, uBare: { value: new THREE.Color(o.bare ?? '#cfa277') }, uCA: { value: new THREE.Color(o.a ?? (kind === 'kain' ? dasar.clone().lerp(new THREE.Color(dasar.r + dasar.g + dasar.b > 1.2 ? '#6b5a48' : '#e8dcc4'), 0.4) : '#fff')) }, uCB: { value: new THREE.Color(o.b ?? '#000') }, uBump: { value: o.bump ?? 1 }, uWear: { value: o.wear ?? 0.5 },
    uKain: { value: new THREE.Vector3(o.benang ?? 0.0034, TENUN[o.tenun ?? 'polos'], o.belang ?? 1) }, uJahit: { value: new THREE.Vector4(o.jahit?.[0] ?? -9, o.jahit?.[1] ?? -9, 0.9, o.tepi || -9) } };
  const f = o.freq ?? 1, kain = kind === 'kain'; m.userData.jenis = kind;
  m.onBeforeCompile = (s) => {
    if (kind !== 'polos' || o.pola) Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vP,vQ; varying vec2 vCiri; attribute vec2 ciri; ${kain ? 'varying vec2 vKu; attribute vec2 kuv;' : ''}`).replace('#include <begin_vertex>', `#include <begin_vertex>
      vP=position; vQ=position; vCiri=ciri; ${kain ? `{ vec3 an=abs(normal); vKu=${o.uvMeter ? 'kuv' : '(an.y>an.x&&an.y>an.z?position.xz:an.x>an.z?position.zy:position.xy)'}; }` : ''} ${o.fixed ? `
      #ifdef USE_INSTANCING
        vec3 gs=instanceMatrix[3].xyz; vP=mat3(instanceMatrix)*vP; vQ=vP; vP+=gs*3.7;
      #else
        vec3 gs=modelMatrix[3].xyz; vP+=gs*3.7;
      #endif
      vQ+=(fract(gs*vec3(3.7,2.3,3.1)+.5)-.5)*vec3(.5,3.,.5);` : ''}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + NOISE + (kain ? '\nvarying vec2 vKu; uniform vec3 uKain; uniform vec4 uJahit;' : '') + '\nfloat gH; float gR;')
      .replace('#include <color_fragment>', `#include <color_fragment>
      { vec3 q=${o.axis === 'x' ? 'vQ.yxz' : o.axis === 'z' ? 'vQ.xzy' : 'vQ'}*${f.toFixed(3)}; float h=0.; float rgh=roughness; vec3 col=diffuseColor.rgb; ${o.pola ? '{' + o.pola + '}' : ''} ${SURF[kind]} diffuseColor.rgb=col; gH=h*uBump/${f.toFixed(3)}; gR=rgh; }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(gR,.05,1.);');
    if (kind !== 'polos') s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition); vec3 R1=cross(sy,normal), R2=cross(normal,sx); float det=dot(sx,R1)*faceDirection;
        vec3 gr=sign(det)*(dFdx(gH)*R1+dFdy(gH)*R2); normal=normalize(abs(det)*normal-gr); }`);
  };
  m.customProgramCacheKey = () => [kind, o.pola, o.fixed, o.axis, f, o.uvMeter].join('|');
  return m;
}
// Tandai tepi tumpul yang menonjol (atribut `ciri`.x) supaya cat aus di sana. Bidang besar yang semua sudutnya tepi dilewati, karena ausnya akan melebar ke seluruh bidang.
export function tandaiTepi(g) {
  if (g.attributes.ciri || !g.index || !g.attributes.normal || g.attributes.position.count > 9000) return g; const P = g.attributes.position, N = g.attributes.normal, ix = g.index.array, n = P.count, peta = new Map(), w = new Int32Array(n); g.computeBoundingBox(); const b = g.boundingBox, kecil = Math.min(b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z) / 2;
  let m = 0; for (let i = 0; i < n; i++) { const k = `${Math.round(P.getX(i) * 2e4)},${Math.round(P.getY(i) * 2e4)},${Math.round(P.getZ(i) * 2e4)}`; if (!peta.has(k)) peta.set(k, m++); w[i] = peta.get(k); }
  const nr = new Float32Array(m * 3), ps = new Float32Array(m * 3), K = new Float32Array(m), C = new Float32Array(m); for (let i = 0; i < n; i++) { const j = w[i] * 3; nr[j] += N.getX(i); nr[j + 1] += N.getY(i); nr[j + 2] += N.getZ(i); ps[j] = P.getX(i); ps[j + 1] = P.getY(i); ps[j + 2] = P.getZ(i); }
  for (let j = 0; j < m; j++) { const l = Math.hypot(nr[j * 3], nr[j * 3 + 1], nr[j * 3 + 2]) || 1; for (let k = 0; k < 3; k++) nr[j * 3 + k] /= l; }
  const sisi = (a, c) => { const A = a * 3, B = c * 3, x = ps[B] - ps[A], y = ps[B + 1] - ps[A + 1], z = ps[B + 2] - ps[A + 2], d = x * x + y * y + z * z; if (d < 1e-12) return; K[a] += Math.max(0, -(x * nr[A] + y * nr[A + 1] + z * nr[A + 2]) * 2 / d); C[a]++; };
  for (let t = 0; t < ix.length; t += 3) for (let k = 0; k < 3; k++) { const a = w[ix[t + k]], c = w[ix[t + (k + 1) % 3]]; sisi(a, c); sisi(c, a); }
  const A = new Float32Array(m); for (let j = 0; j < m; j++) A[j] = Math.min(1, Math.max(0, ((K[j] / (C[j] || 1)) * kecil - 1.3) / 1.6)); const buang = new Uint8Array(m), luas = kecil * 0.7;
  for (let t = 0; t < ix.length; t += 3) { const q = [0, 1, 2].map((k) => w[ix[t + k]]); if (q.some((j) => A[j] < 0.2)) continue; const L = [0, 1, 2].map((k) => Math.hypot(...[0, 1, 2].map((c) => ps[q[k] * 3 + c] - ps[q[(k + 1) % 3] * 3 + c]))).sort((a, c) => a - c); if (L[1] > luas) for (const j of q) buang[j] = 1; }
  const o = new Float32Array(n * 2); for (let i = 0; i < n; i++) o[i * 2] = buang[w[i]] ? 0 : A[w[i]]; g.setAttribute('ciri', new THREE.BufferAttribute(o, 2)); return g;
}
