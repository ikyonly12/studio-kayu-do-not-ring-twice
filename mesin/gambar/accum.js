import * as THREE from 'three';
import { lerp } from '../inti/util.js';
// Tiap frame = gabungan N lintasan kecil. Posisi lampu, arah langit, lensa, waktu, dan piksel digeser per lintasan
// sehingga bayangan lembut, oklusi langit, bokeh, motion blur, dan anti-alias berasal dari geometri. Deterministik per frame.
// Biayanya hampir semua di pewarnaan piksel, maka: kedalaman digambar lebih dulu supaya piksel tertutup tidak diwarnai; lintasan digambar sedikit lebih kecil
// lalu disusun ulang ke ukuran penuh lewat geseran pikselnya; celah antar titik lensa diisi pengumpulan berpandu kedalaman, bukan ditambah lintasan.
// Rana membuka MAJU dari t, supaya frame di potongan kamera tidak tercampur shot sebelumnya.
const quad = (frag, uniforms, extra = {}) => { const m = new THREE.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 vUv;' + frag, ...extra }); const s = new THREE.Scene(); const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; s.add(q); return { s, u: uniforms }; };
// Bayangan: tiga ketukan yang berputar per piksel dan per lintasan, bukan lima ketukan yang sama di semua lintasan
const CK = THREE.ShaderChunk, SB = 'shadowmap_pars_fragment'; if (!CK[SB].includes('uPutar')) { CK[SB] = CK[SB].replace(/shadow = \(\s*texture\( shadowMap, vec3\( shadowCoord\.xy \+ vogel[\s\S]*?\) \* 0\.2;/, 'float pj = PI2 * fract( uPutar + interleavedGradientNoise( gl_FragCoord.xy ) ); vec2 pa = vec2( cos( pj ), sin( pj ) ) * radius, pb = vec2( - pa.y, pa.x ) * 0.866; shadow = ( texture( shadowMap, vec3( shadowCoord.xy + pa * 0.95, shadowCoord.z ) ) + texture( shadowMap, vec3( shadowCoord.xy + ( pb - pa * 0.5 ) * 0.75, shadowCoord.z ) ) + texture( shadowMap, vec3( shadowCoord.xy - ( pb + pa * 0.5 ) * 0.5, shadowCoord.z ) ) ) / 3.0;').replace('float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;', '').replace('#ifdef USE_SHADOWMAP', '#ifdef USE_SHADOWMAP\n\tuniform float uPutar;'); }
const Z = 'uniform sampler2D z;uniform vec2 nf;float dz(vec2 p){return nf.x*nf.y/(nf.y-texture2D(z,p).r*(nf.y-nf.x));}uniform vec3 lk;float cc(float d){return lk.x*abs(lk.y-1./d);}'; // cc: jari-jari celah antar titik lensa, piksel
const GOLD = 2.399963229728653, TITIK = Array.from({ length: 8 }, (_, i) => { const a = i * GOLD, r = Math.sqrt((i + 0.6) / 8); return new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r); });
const pecah = (x) => x - Math.floor(x), fpb = (a, b) => (b ? fpb(b, a % b) : a), langkahAcak = (n, k) => { let a = Math.max(1, Math.round(n * k)); while (fpb(a, n) !== 1) a++; return a; };
export class Accum {
  constructor(r, w, h, { skala = w >= 600 ? 0.72 : 1, ao = {} } = {}) {
    const t = (a, b, o = {}) => new THREE.WebGLRenderTarget(a, b, { type: THREE.HalfFloatType, ...o }), W = Math.round(w * skala), H = Math.round(h * skala); Object.assign(this, { r, w, h, W, H, ao: { jari: 0.12, kuat: 1.6, ...ao } });
    this.rt = t(W, H, { depthTexture: new THREE.DepthTexture(W, H, THREE.UnsignedIntType) }); this.ol = null; this.at = t(W >> 1, H >> 1, { depthBuffer: false }); this.vt = t(W >> 1, H >> 1, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); this.pt = t(Math.ceil(W / 8), Math.ceil(H / 8), { depthBuffer: false }); this.pt2 = this.pt.clone(); this.sum = t(w, h, { depthBuffer: false }); this.b1 = t(w >> 2, h >> 2, { depthBuffer: false }); this.b2 = t(w >> 2, h >> 2, { depthBuffer: false }); this.cam = new THREE.Camera();
    const px = { value: new THREE.Vector2(1 / W, 1 / H) }, gk = { value: 0 }, zu = { v: { value: this.vt.texture }, gk, z: { value: this.rt.depthTexture }, nf: { value: new THREE.Vector2() }, lk: { value: new THREE.Vector3() }, px };
    // Petak 8 piksel: gerak tercepat, dan kabur terbesar milik benda yang lebih dekat dari fokus, supaya tepinya boleh melebar ke atas latar tajam
    this.ptk = quad(`${Z}uniform sampler2D v;uniform float gk;uniform vec2 px;void main(){float m=0.,l=0.;vec2 g=vec2(0.);if(gk>0.)for(int i=0;i<2;i++)for(int j=0;j<2;j++){vec2 e=texture2D(v,vUv+(vec2(float(i),float(j))*4.-2.)*px).xy;float n=dot(e,e);if(n>l){l=n;g=e;}}for(int i=0;i<4;i++)for(int j=0;j<4;j++){float d=dz(vUv+(vec2(float(i),float(j))*2.-3.)*px);if(1./d>lk.y)m=max(m,cc(d));}gl_FragColor=vec4(m,g,1.);}`, { ...zu });
    this.lbr = quad('uniform sampler2D t;uniform vec2 px;void main(){float m=0.,l=0.;vec2 g=vec2(0.);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec3 e=texture2D(t,vUv+vec2(float(i),float(j))*px*8.).rgb;m=max(m,e.r);float n=dot(e.gb,e.gb);if(n>l){l=n;g=e.gb;}}gl_FragColor=vec4(m,g,1.);}', { t: { value: this.pt.texture }, px });
    // Bayangan celah: setengah ukuran, pola 4x4 yang berputar tiap lintasan, lalu diratakan berpandu kedalaman saat dikumpulkan. Hanya yang lebih dekat dari ao.x meter yang dihitung, jadi benda jauh tidak dilingkari gelap.
    const ua = { value: new THREE.Vector2() }; this.cel = quad(`${Z}uniform vec2 px,sp,ao,pt;vec3 ps(vec2 q){q=(floor(q/px+.001)+.5)*px;return vec3((q-.5)*sp,-1.)*dz(q);}
      void main(){vec3 P=ps(vUv);float d=-P.z,a=0.,ra=ao.x/(d*sp.y*px.y);if(ra>1.5&&d<30.){vec2 ex=vec2(px.x,0.),ey=vec2(0.,px.y);vec3 l1=ps(vUv+ex)-P,l2=P-ps(vUv-ex),m1=ps(vUv+ey)-P,m2=P-ps(vUv-ey),n=normalize(cross(abs(l1.z)<abs(l2.z)?l1:l2,abs(m1.z)<abs(m2.z)?m1:m2));vec2 k=mod(gl_FragCoord.xy-.5,4.);float f=mod(k.x*5.+k.y*7.+4.*floor(k.y*.5),16.)/16.,g=6.2831853*(f+pt.x);ra=min(ra,70.);
        for(int i=0;i<5;i++){float u=(float(i)+fract(f*5.+pt.y))/5.,b=g+float(i)*2.3999632;vec3 v=ps(vUv+vec2(cos(b),sin(b))*(ra*(.06+.94*u*u)+1.)*px)-P;float l=length(v)+1e-5;a+=max(dot(v,n)/l-.16,0.)*smoothstep(1.,.35,l/ao.x);}a*=smoothstep(.05,.5,dot(n,-normalize(P)));}
      gl_FragColor=vec4(a*.4,d,0.,1.);}`, { ...zu, sp: { value: new THREE.Vector2() }, ao: ua, pt: { value: new THREE.Vector2() } });
    this.kum = quad(`${Z}uniform sampler2D t,p,v;uniform float gk;uniform sampler2D at;uniform vec2 px;uniform vec2 ao;uniform vec2 T[8];uniform mat2 pr;
      // Titik kumpul = cakram celah lensa + garis celah waktu. Garisnya hanya berlaku bila piksel ini atau tetangganya bergerak, dan yang diam di depan tidak ditimpa yang bergerak di belakang.
      void main(){vec3 c=min(texture2D(t,vUv).rgb,vec3(5.));vec4 pp=texture2D(p,vUv);float d=dz(vUv),r=cc(d),R=max(r,pp.r),w=1.,lv=length(pp.gb),lc=0.;bool ge=gk>0.&&lv>.7;if(ge)lc=length(texture2D(v,vUv).xy)/lv;float kn=R;
      if(R>.6||ge){vec2 g=mod(gl_FragCoord.xy-.5,2.);float u2=g.x+2.*abs(g.x-g.y),f=.196*u2,ap=0.;mat2 m=pr*mat2(cos(f),sin(f),-sin(f),cos(f))*R;for(int i=0;i<8;i++){vec2 o=m*T[i],q=vUv+o*px;float e;bool ok=false;
        if(ge){float s=fract((float(i)*5.+u2*.25)/8.+.0625)-.5;vec2 q2=q+pp.gb*s*px;float lt=length(texture2D(v,q2).xy)/lv,e2=dz(q2);if(max(lt,lc)>.3&&!(lc<.3&&e2>d*1.01)){q=q2;e=e2;ok=true;ap+=.125;}}
        if(!ok)e=dz(q);float s=cc(e);if(e>d*1.01)s=min(s,r);float k=ok&&R<.6?1.:clamp(s-length(o)+.8,0.,1.);c+=min(texture2D(t,q).rgb,vec3(5.))*k;w+=k;}
        if(ge)kn=max(R,ap*min(lv*.3,1.6));}
      c/=w;
      if(ao.y>0.&&d<30.){float a=0.,n=1e-4;for(int i=0;i<4;i++){vec2 e=texture2D(at,vUv+vec2(i<2?2.:-2.,(i==1||i==3)?2.:-2.)*px).rg;float g=max(0.,1.-abs(e.g-d)/(.02+.015*d));a+=e.r*g;n+=g;}
        c*=1.-min(.6,ao.y*a/n)*(1.-smoothstep(.8,2.,max(c.r,max(c.g,c.b))));}
      gl_FragColor=vec4(c,kn);}`, { ...zu, t: { value: this.rt.texture }, p: { value: this.pt2.texture }, at: { value: this.at.texture }, ao: ua, T: { value: TITIK }, pr: { value: new THREE.Matrix2() } });
    // Menyusun ukuran penuh dari semua lintasan sekaligus. a: titik terdekat berbobot jarak (tajam). b: rata-rata polos (cahaya halus). c: versi lembut berbobot sama dengan a.
    // Hasil = a * b / c: ketajaman dari a, sedangkan bayangan dan kabur tidak berbintik karena beda bobot antar lintasan saling meniadakan.
    this.susun = quad(`precision highp sampler2DArray;uniform sampler2DArray t;uniform vec2 ls,hs,js[32];uniform int N;out vec4 o0;
      void main(){vec3 A=vec3(0.),B=vec3(0.),C=vec3(0.);float W=0.;vec2 c0=vUv*ls;for(int n=0;n<N;n++){float z=float(n);vec2 c=c0+js[n],q=floor(c)+.5,d=(q-c)*hs/ls;vec4 k=texture(t,vec3(c/ls,z));vec3 a=texelFetch(t,ivec3(q,n),0).rgb;float w=exp(-2.6*dot(d,d))+.002;
      if(k.a>.35){float b=smoothstep(.35,1.1,k.a),R=k.a*.42,m=0.;vec3 v=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?R:-R,(i==1||i==3)?R:-R);o=vec2(o.x*.8+o.y*.6,o.y*.8-o.x*.6);vec4 e=texture(t,vec3((c+o)/ls,z));float g=smoothstep(.72,.97,e.a/k.a)+1e-3;v+=e.rgb*g;m+=g;}v/=m;k.rgb=mix(k.rgb,v,b);a=mix(a,v,b);}
      A+=a*w;W+=w;B+=k.rgb;C+=k.rgb*w;}o0=vec4(A/W*clamp((B/float(N)+1e-4)/(C/W+1e-4),.4,2.5),1.);}`, { t: { value: null }, N: { value: 1 }, ls: { value: new THREE.Vector2(W, H) }, hs: { value: new THREE.Vector2(w, h) }, js: { value: Array.from({ length: 32 }, () => new THREE.Vector2()) } }, { glslVersion: THREE.GLSL3 });
    this.bright = quad('uniform sampler2D t;uniform float k;void main(){vec3 c=texture2D(t,vUv).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(k,k*2.2,l),1.);}', { t: { value: this.sum.texture }, k: { value: 1 } });
    this.blur = quad('uniform sampler2D t;uniform vec2 d;void main(){vec3 c=vec3(0.);float s=0.;for(int i=-10;i<=10;i++){float x=float(i);float g=exp(-x*x/40.);c+=texture2D(t,vUv+d*x).rgb*g;s+=g;}gl_FragColor=vec4(c/s,1.);}', { t: { value: null }, d: { value: new THREE.Vector2() } });
    this.fin = quad(`uniform sampler2D t,b;uniform float ex,bl,sat,vig,gr,seed;uniform vec3 sh,hi;
      float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+seed)*43758.5453);}
      void main(){vec3 c=(texture2D(t,vUv).rgb+texture2D(b,vUv).rgb*bl)*ex;vec2 q=vUv-.5;c*=1.-vig*dot(q,q)*1.6;
      c=c*mix(sh,hi,smoothstep(0.,.8,dot(c,vec3(.3,.6,.1)))); c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
      float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c=pow(clamp(c,0.,1.),vec3(1./2.2));c+=(n(gl_FragCoord.xy)-.5)*gr;gl_FragColor=vec4(c,1.);}`,
      { t: { value: this.sum.texture }, b: { value: this.b1.texture }, ex: { value: 1 }, bl: { value: 0.25 }, sat: { value: 1 }, vig: { value: 0.5 }, gr: { value: 0.018 }, seed: { value: 0 }, sh: { value: new THREE.Color(1, 1, 1) }, hi: { value: new THREE.Color(1, 1, 1) } });
  }
  pass(q, target, lapis = 0) { this.r.setRenderTarget(target, lapis); this.r.render(q.s, this.cam); }
  // gerak: { t, rana, langkah, pose }; pose(t) memindahkan tokoh, dunia, DAN kamera bersama. putar: uniform bersama untuk pola bayangan. prapass: (kamera, gambar) => void
  render(scene, cam, L, { samples: N = 12, aperture = 0.02, focus, seed = 0, grade, onSample, gerak, putar, prapass, lempar }) {
    const { r, W, H } = this, base = cam.position.clone(), key0 = L.key.position.clone(), dome0 = L.dome.position.clone(), warna0 = L.dome.color.clone(), X = new THREE.Vector3(), Y = new THREE.Vector3(), K = this.kum.u; let F, fpx, tadi = null;
    const siap = (fk) => { cam.clearViewOffset(); cam.updateMatrixWorld(); base.copy(cam.position); key0.copy(L.key.position); X.setFromMatrixColumn(cam.matrixWorld, 0); Y.setFromMatrixColumn(cam.matrixWorld, 1); F = base.distanceTo(fk); fpx = H / 2 / Math.tan((cam.fov * Math.PI) / 360); };
    siap(focus); r.autoClear = false; r.info.autoReset = false; r.shadowMap.autoUpdate = false;
    if (!(this.ol?.depth >= N)) { this.ol?.dispose(); this.ol = new THREE.WebGLArrayRenderTarget(W, H, N, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); this.susun.u.t.value = this.ol.texture; }
    const kl = gerak?.langkah > 1 ? gerak.langkah - 1 : 0, cepat = kl ? gerak.laju.maks(cam, W / 2 / kl, H / 2 / kl) : 0, ukurLaju = (n) => gerak.laju.gambar(cam, this.vt, W / 2 / n, H / 2 / n); this.kum.u.gk.value = cepat > 0.5 ? 1 : 0; if (cepat > 0.5) ukurLaju(kl);
    const urut = (i, k, g) => ((i * langkahAcak(N, k) + g) % N + 0.5) / N, langkah = gerak ? Math.min(gerak.langkah, N) : 1;
    for (let i = 0; i < N; i++) { const u = (a) => pecah((i + 0.5) * a + 0.31);
      if (gerak) { const k = Math.floor((i * langkah) / N); if (k !== tadi) { tadi = k; siap(gerak.pose(gerak.t + ((k + 0.5) / langkah) * gerak.rana) ?? focus); if (cepat > 1.5 && k > 0 && k === langkah >> 1) ukurLaju(kl - k); } }
      // Tiap besaran memakai urutan acaknya sendiri, semuanya terbagi rata walau N kecil
      const j = urut(i, 0.6180339887, 0) * N - 0.5, la = GOLD * j, lr = Math.sqrt((j + 0.5) / N) * aperture, dx = Math.cos(la) * lr, dy = Math.sin(la) * lr, jx = u(0.7548776662) - 0.5, jy = u(0.5698402910) - 0.5;
      cam.position.copy(base).addScaledVector(X, dx).addScaledVector(Y, dy); cam.setViewOffset(W, H, jx - (dx * fpx) / F, jy + (dy * fpx) / F, W, H);
      const ks = urut(i, 0.381966, 1), ka = 6.28318 * u(0.8191725134), kr = Math.sqrt(ks) * L.keyRadius; L.key.position.set(key0.x + Math.cos(ka) * kr, key0.y + Math.sin(ka) * kr * 0.8, key0.z + Math.sin(ka * 1.7) * kr * 0.6);
      const ys = urut(i, 0.2763932, 2), y = lerp(0.08, 1, ys), a = GOLD * ys * N, q = Math.sqrt(1 - y * y); L.dome.position.copy(L.dome.target.position).add(new THREE.Vector3(q * Math.cos(a), y, q * Math.sin(a)).multiplyScalar(6));
      L.dome.color.copy(L.low).lerp(L.high, y); const side = Math.max(0, Math.cos(a) * L.sunDir.x + Math.sin(a) * L.sunDir.z) * q; L.dome.color.lerp(L.warm, side * 0.6);
      if (onSample) onSample(i, N); if (putar) putar.value = (i + 0.5) / N;
      r.setRenderTarget(this.rt); r.setClearColor(0, 1); r.clear(); r.info.reset(); prapass?.(cam, () => r.render(scene, cam)); lempar?.(); r.shadowMap.needsUpdate = true; r.render(scene, cam);
      if (i === 0) this.stat = { tri: r.info.render.triangles, calls: r.info.render.calls, prog: r.info.programs.length };
      K.nf.value.set(cam.near, cam.far); K.lk.value.set((aperture * fpx * 1.15) / Math.sqrt(N), 1 / F, 0); this.cel.u.sp.value.set((2 * Math.tan((cam.fov * Math.PI) / 360) * W) / H, 2 * Math.tan((cam.fov * Math.PI) / 360)); this.cel.u.pt.value.set((i + 0.5) / N, u(0.3247179572)); K.ao.value.set(this.ao.jari, this.ao.kuat); const ra = i * 1.1, c = Math.cos(ra), s = Math.sin(ra); K.pr.value.set(c, -s, s, c);
      this.pass(this.ptk, this.pt); this.pass(this.lbr, this.pt2); if (this.ao.kuat > 0) this.pass(this.cel, this.at); this.pass(this.kum, this.ol, i); this.susun.u.js.value[i].set(-jx, jy);
    }
    cam.position.copy(base); cam.clearViewOffset(); L.key.position.copy(key0); L.dome.position.copy(dome0); L.dome.color.copy(warna0); this.susun.u.N.value = N; this.pass(this.susun, this.sum); this.akhir(grade, seed);
  }
  // Mekar, warna, dan butiran. Dipisah supaya gambar yang isinya sama cukup mengulang bagian ini.
  akhir(grade, seed) {
    const { w, h } = this;
    this.bright.u.k.value = grade.bloomAt ?? 0.9; this.pass(this.bright, this.b1);
    for (let k = 1; k <= 3; k++) { this.blur.u.t.value = this.b1.texture; this.blur.u.d.value.set(k / (w >> 2), 0); this.pass(this.blur, this.b2); this.blur.u.t.value = this.b2.texture; this.blur.u.d.value.set(0, k / (h >> 2)); this.pass(this.blur, this.b1); }
    const g = this.fin.u; g.ex.value = grade.exposure; g.bl.value = grade.bloom; g.sat.value = grade.sat; g.vig.value = grade.vignette; g.gr.value = grade.grain; g.seed.value = seed % 97; g.sh.value.setRGB(...grade.shadow); g.hi.value.setRGB(...grade.light);
    this.pass(this.fin, null);
  }
}
