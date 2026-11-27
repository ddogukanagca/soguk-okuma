/*
 * Giriş: karakol koridoru → arşiv kapısı → dosya odası → çekmece.
 * Her şey kodla üretiliyor (dokular dahil), dışarıdan model yok.
 */
(async function () {
'use strict';
const THREE = window.THREE;
if (!THREE) {
  document.getElementById('yuk-yazi').textContent = '3B kütüphane yüklenemedi. Düz dosya listesi açılıyor.';
  // Çevrimdışı yedek: 3B sahne olmadan düz dosya listesi (dava kapanınca liste geri gelir)
  setTimeout(function () {
    var ds = (window.DAVALAR || []).filter(function (d) { return !d.ana; });
    if (!ds.length || !window.Oyun) return;
    var yk = document.getElementById('yukleme'); if (yk) yk.classList.add('bitti');
    document.body.classList.add('yedek-liste');
    var k = document.createElement('div'); k.className = 'yedek-liste-kutu';
    k.innerHTML = '<h1>Soğuk Okuma</h1><p>3B arşiv yüklenemedi (internet ya da WebGL yok). Dosyalar düz listeden açılır.</p>';
    var ul = document.createElement('ul');
    ds.forEach(function (d) {
      var li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.textContent = d.baslik || d.id;
      b.addEventListener('click', function () { window.Oyun.dosyaAc(d.id, { x: innerWidth / 2, y: innerHeight / 2 }, null); });
      li.appendChild(b); ul.appendChild(li);
    });
    k.appendChild(ul); document.body.appendChild(k);
  }, 1200);
  return;
}

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s) => document.querySelector(s);
const canvas = $('#sahne');
const yukleme = $('#yukleme'), yukBar = $('#yuk-bar'), yukYazi = $('#yuk-yazi');
const kapiBtn = $('#kapi-btn'), atlaBtn = $('#atla'), ipucu = $('#cekmece-ipucu'), etiket = $('#etiket');
const sesBtn = $('#ses');
const girisKutu = $('#giris-kutu'), ogrBtn = $('#ogretici-btn');
function girisArayuzu(goster) {
  [girisKutu, ogrBtn].forEach((e) => {
    if (!e) return;
    e.classList.toggle('gizli', !goster);
    // gizliyken klavye/ekran okuyucu odağına kapalı
    if (goster) { e.removeAttribute('inert'); e.removeAttribute('aria-hidden'); } else { e.setAttribute('inert', ''); e.setAttribute('aria-hidden', 'true'); }
  });
}
if (ogrBtn) ogrBtn.addEventListener('click', () => { if (window.Ogretici) { try { window.Ogretici.ac(); } catch (err) {} } });

// Zayıf cihaz: dokunmatik ve az çekirdek/bellek ya da küçük ekran → gölge ve kenar yumuşatma kapalı, çözünürlük düşük
const dokunmatik = matchMedia('(pointer: coarse)').matches;
const dusukGuc = (dokunmatik && ((navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) || Math.min(innerWidth, innerHeight) < 520)) ||
  (/[?&]dusukguc\b/.test(location.search));
let pixelOran = Math.min(devicePixelRatio || 1, dusukGuc ? 1.1 : dokunmatik ? 1.5 : 1.75);

function ilerle(p, t) { yukBar.style.transform = 'scaleX(' + p + ')'; if (t) yukYazi.textContent = t; }

// Dokulara yazılan etiketler daktilo fontuyla çizilsin diye önce font beklenir
ilerle(0.08, 'Arşiv anahtarı aranıyor');
if (document.fonts) {
  await Promise.race([
    Promise.all([document.fonts.load('bold 40px "Courier Prime"'), document.fonts.load('40px "Courier Prime"')]),
    new Promise((r) => setTimeout(r, 2500))
  ]).catch(() => {});
}

/* ---------------- renderer ---------------- */
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !dusukGuc, preserveDrawingBuffer: true, powerPreference: dusukGuc ? 'default' : 'high-performance' });
renderer.setPixelRatio(pixelOran);
renderer.setSize(innerWidth, innerHeight, false);
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.physicallyCorrectLights = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = !dusukGuc;
renderer.shadowMap.type = dusukGuc ? THREE.BasicShadowMap : THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x07080a);
scene.fog = new THREE.Fog(0x07080a, 7, 19);

const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.03, 60);

function boyutla() {
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  // dar ekranda görüş alanını genişlet ki dolap kadrajdan taşmasın
  camera.fov = camera.aspect < 0.8 ? 78 : camera.aspect < 1.2 ? 68 : 60;
  camera.updateProjectionMatrix();
}
addEventListener('resize', boyutla);
boyutla();

/* ---------------- dokular ---------------- */
function tuval(w, h, ciz) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  ciz(c.getContext('2d'), w, h);
  return c;
}
function doku(c, rx = 1, ry = 1, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.encoding = THREE.sRGBEncoding;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
}
function kumlu(g, w, h, miktar) {
  const img = g.getImageData(0, 0, w, h), d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * miktar;
    d[i] += n; d[i + 1] += n; d[i + 2] += n;
  }
  g.putImageData(img, 0, 0);
}
function leke(g, w, h, adet, renk, rmin, rmax) {
  for (let i = 0; i < adet; i++) {
    const x = Math.random() * w, y = Math.random() * h, r = rmin + Math.random() * (rmax - rmin);
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, renk); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
}

// Kurum duvarı: üstte soluk yeşil boya, altta koyu lambri
const duvarC = tuval(512, 1024, (g, w, h) => {
  g.fillStyle = '#9aa492'; g.fillRect(0, 0, w, h);
  const lamb = h * 0.62;
  g.fillStyle = '#3f4e46'; g.fillRect(0, lamb, w, h - lamb);
  g.fillStyle = '#2b3530'; g.fillRect(0, lamb - 10, w, 14);
  g.fillStyle = '#1e2420'; g.fillRect(0, h - 40, w, 40);
  leke(g, w, h, 22, 'rgba(70,60,40,0.045)', 20, 100);
  leke(g, w, lamb, 10, 'rgba(255,255,240,0.05)', 40, 160);
  for (let i = 0; i < 30; i++) { // sürtme izleri
    g.strokeStyle = 'rgba(20,20,15,' + (0.05 + Math.random() * 0.1) + ')';
    g.lineWidth = 1 + Math.random() * 2;
    const y = lamb + 40 + Math.random() * (h - lamb - 90), x = Math.random() * w;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + 20 + Math.random() * 60, y + (Math.random() - 0.5) * 6); g.stroke();
  }
  kumlu(g, w, h, 16);
});

// Linolyum karo
const zeminC = tuval(512, 512, (g, w, h) => {
  const n = 4, s = w / n;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    g.fillStyle = (x + y) % 2 ? '#6c685d' : '#4c4942';
    g.fillRect(x * s, y * s, s, s);
  }
  leke(g, w, h, 30, 'rgba(0,0,0,0.12)', 20, 90);
  leke(g, w, h, 12, 'rgba(255,255,255,0.05)', 30, 120);
  g.strokeStyle = 'rgba(15,15,12,0.55)'; g.lineWidth = 2;
  for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, h); g.stroke(); g.beginPath(); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke(); }
  kumlu(g, w, h, 22);
});

// Asma tavan
const tavanC = tuval(256, 256, (g, w, h) => {
  g.fillStyle = '#b9b8b0'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 400; i++) { g.fillStyle = 'rgba(60,60,55,0.25)'; g.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5); }
  g.strokeStyle = '#8f8e86'; g.lineWidth = 4; g.strokeRect(0, 0, w, h);
  leke(g, w, h, 3, 'rgba(120,90,40,0.15)', 20, 60);
});

// Boyalı çelik
const celikC = tuval(256, 256, (g, w, h) => {
  g.fillStyle = '#5c675f'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 160; i++) {
    g.strokeStyle = 'rgba(255,255,255,' + Math.random() * 0.05 + ')';
    const x = Math.random() * w;
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (Math.random() - 0.5) * 4, h); g.stroke();
  }
  for (let i = 0; i < 25; i++) { // çizikler
    g.strokeStyle = 'rgba(200,205,200,' + (0.1 + Math.random() * 0.2) + ')';
    const x = Math.random() * w, y = Math.random() * h;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (Math.random() - 0.5) * 30, y + (Math.random() - 0.5) * 6); g.stroke();
  }
  kumlu(g, w, h, 12);
});

// Kapı: koyu vernikli ahşap
const ahsapC = tuval(256, 512, (g, w, h) => {
  g.fillStyle = '#5a3c27'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) {
    g.strokeStyle = 'rgba(30,15,5,' + (0.08 + Math.random() * 0.18) + ')';
    g.lineWidth = 1 + Math.random() * 2;
    let x = Math.random() * w;
    g.beginPath(); g.moveTo(x, 0);
    for (let y = 0; y < h; y += 16) { x += (Math.random() - 0.5) * 3; g.lineTo(x, y); }
    g.stroke();
  }
  kumlu(g, w, h, 14);
});

// Buzlu cam ve üstündeki yazı
const camC = tuval(512, 512, (g, w, h) => {
  g.fillStyle = 'rgba(205,215,205,0.88)'; g.fillRect(0, 0, w, h);
  leke(g, w, h, 30, 'rgba(255,255,255,0.15)', 30, 120);
  g.fillStyle = '#1b1d1f';
  g.textAlign = 'center';
  g.font = 'bold 76px "Courier Prime", "Courier New", monospace';
  g.fillText('ARŞİV', w / 2, 210);
  g.font = 'bold 34px "Courier Prime", "Courier New", monospace';
  g.fillText('DOSYA ODASI', w / 2, 270);
  g.font = '28px "Courier Prime", "Courier New", monospace';
  g.fillText('Oda 014', w / 2, 330);
  kumlu(g, w, h, 10);
});

function etiketC(yazi, alt, kirmizi) {
  return tuval(256, 112, (g, w, h) => {
    const koyu = kirmizi === 'koyu', yrd = kirmizi === 'yardim';
    g.fillStyle = yrd ? '#2f4a3a' : koyu ? '#1d1a18' : kirmizi ? '#a3261f' : '#e9e1cb'; g.fillRect(0, 0, w, h);
    leke(g, w, h, 4, 'rgba(120,90,40,0.18)', 10, 50);
    if (kirmizi) { g.strokeStyle = yrd ? '#cfe0c4' : koyu ? '#b8433a' : '#f1e3c8'; g.lineWidth = 4; g.strokeRect(7, 7, w - 14, h - 14); }
    g.fillStyle = yrd ? '#f4f0dc' : koyu ? '#e8c9b9' : kirmizi ? '#fbf1df' : '#222';
    g.textAlign = 'center';
    g.font = 'bold ' + (yazi.length > 12 ? 27 : 38) + 'px "Courier Prime", "Courier New", monospace';
    g.fillText(yazi, w / 2, alt ? 52 : 68);
    if (alt) { g.font = '24px "Courier Prime", "Courier New", monospace'; g.fillStyle = yrd ? '#d5e3cc' : kirmizi ? '#f1dcc0' : '#444'; g.fillText(alt, w / 2, 88); }
    kumlu(g, w, h, 10);
  });
}

function levhaC() {
  return tuval(512, 128, (g, w, h) => {
    g.fillStyle = '#16191b'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#c9c4b2'; g.lineWidth = 4; g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = '#e8e2cf'; g.textAlign = 'center';
    g.font = 'bold 44px "Courier Prime", "Courier New", monospace';
    g.fillText('ASAYİŞ ŞUBE · ARŞİV', w / 2, 62);
    g.font = '24px "Courier Prime", "Courier New", monospace';
    g.fillText('Yetkisiz personelin girmesi yasaktır', w / 2, 98);
  });
}

function sekmeC(yazi, renk) {
  return tuval(256, 64, (g, w, h) => {
    const zemin = { kirmizi: '#b8433a', yesil: '#4f6e45', kilitli: '#3b3631', koyu: '#1d1a18' }[renk] || '#dcc58f';
    g.fillStyle = zemin; g.fillRect(0, 0, w, h);
    g.fillStyle = renk === 'kilitli' ? '#bdb3a4' : renk ? '#fff3e6' : '#2a2016';
    g.textAlign = 'center';
    g.font = 'bold 34px "Courier Prime", "Courier New", monospace';
    g.fillText(yazi, w / 2, 44);
  });
}

/* ---------------- malzemeler ---------------- */
const M = {
  duvar: new THREE.MeshStandardMaterial({ map: doku(duvarC), roughness: 0.93 }),
  zemin: new THREE.MeshStandardMaterial({ map: doku(zeminC), roughness: 0.55, metalness: 0.02 }),
  tavan: new THREE.MeshStandardMaterial({ map: doku(tavanC), roughness: 1 }),
  celik: new THREE.MeshStandardMaterial({ map: doku(celikC), roughness: 0.48, metalness: 0.45 }),
  celikKoyu: new THREE.MeshStandardMaterial({ color: 0x2d3430, roughness: 0.6, metalness: 0.4 }),
  krom: new THREE.MeshStandardMaterial({ color: 0xc9cdd0, roughness: 0.22, metalness: 0.95 }),
  ahsap: new THREE.MeshStandardMaterial({ map: doku(ahsapC), roughness: 0.55 }),
  kasa: new THREE.MeshStandardMaterial({ color: 0x2c1d13, roughness: 0.6 }),
  cam: new THREE.MeshStandardMaterial({ map: doku(camC), roughness: 0.25, transparent: true, opacity: 0.94 }),
  manila: new THREE.MeshStandardMaterial({ color: 0xd8bf86, roughness: 0.9 }),
  manilaKoyu: new THREE.MeshStandardMaterial({ color: 0xc4a96e, roughness: 0.9 }),
  mantar: new THREE.MeshStandardMaterial({ color: 0x8a6a45, roughness: 1 }),
  kagit: new THREE.MeshStandardMaterial({ color: 0xe8e3d4, roughness: 1 }),
  masa: new THREE.MeshStandardMaterial({ map: doku(ahsapC, 2, 1), roughness: 0.45 })
};

function uvOlcek(geo, su, sv) {
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv);
  uv.needsUpdate = true;
  return geo;
}
function kutu(w, h, d, mat, x, y, z, ebeveyn = scene, golge = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = golge; m.receiveShadow = true;
  ebeveyn.add(m);
  return m;
}
function duzlem(w, h, mat, x, y, z, rx = 0, ry = 0, su = 1, sv = 1, ebeveyn = scene) {
  const m = new THREE.Mesh(uvOlcek(new THREE.PlaneGeometry(w, h), su, sv), mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, 0);
  m.receiveShadow = true;
  ebeveyn.add(m);
  return m;
}
function etiketMat(c) { return new THREE.MeshStandardMaterial({ map: doku(c), roughness: 0.9 }); }

/* ---------------- ışıklar ---------------- */
scene.add(new THREE.HemisphereLight(0xc8d2d8, 0x2a2622, 0.3));

const floresanMat = () => new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xe9f3ee, emissiveIntensity: 2.2 });
function floresan(x, z, guc, golge, ebeveyn = scene) {
  const g = new THREE.Group();
  const govde = kutu(0.34, 0.06, 1.25, M.celikKoyu, 0, 0, 0, g, false);
  govde.castShadow = false;
  const tupMat = floresanMat();
  const tup = kutu(0.24, 0.02, 1.15, tupMat, 0, -0.035, 0, g, false);
  tup.castShadow = false;
  const isik = new THREE.PointLight(0xe8f1ea, guc, 9, 1.6);
  isik.position.set(0, -0.2, 0);
  if (golge) {
    isik.castShadow = true;
    isik.shadow.mapSize.set(1024, 1024);
    isik.shadow.bias = -0.002;
    isik.shadow.radius = 4;
  }
  g.add(isik);
  g.position.set(x, 2.76, z);
  ebeveyn.add(g);
  return { isik, tupMat, guc };
}

/* ---------------- koridor (z 0 → 7) ---------------- */
ilerle(0.2, 'Koridor çiziliyor');
duzlem(2.5, 7, M.zemin, 0, 0, 3.5, -Math.PI / 2, 0, 2, 5.6);
duzlem(2.5, 7, M.tavan, 0, 2.8, 3.5, Math.PI / 2, 0, 4, 11);
duzlem(7, 2.8, M.duvar, -1.25, 1.4, 3.5, 0, Math.PI / 2, 3);
duzlem(7, 2.8, M.duvar, 1.25, 1.4, 3.5, 0, -Math.PI / 2, 3);
duzlem(2.5, 2.8, M.duvar, 0, 1.4, 7, 0, Math.PI, 1);
const korIsik1 = floresan(0, 5.4, 4.2, false);
const korIsik2 = floresan(0, 2.4, 4.6, true);

// İlan panosu
// "NASIL OYNANIR?" panosu: kâğıdına tıklayınca öğretici açılır (bkz. ogretici.js)
function panoLevhaC() {
  return tuval(512, 112, (g, w, h) => {
    g.fillStyle = '#2a1c11'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) { g.strokeStyle = 'rgba(0,0,0,' + (0.1 + Math.random() * 0.2) + ')'; g.lineWidth = 1 + Math.random() * 2; g.beginPath(); g.moveTo(0, Math.random() * h); g.lineTo(w, Math.random() * h); g.stroke(); }
    g.strokeStyle = '#5d4126'; g.lineWidth = 5; g.strokeRect(5, 5, w - 10, h - 10);
    g.fillStyle = '#f0e4c4'; g.textAlign = 'center';
    g.font = 'bold 54px "Courier Prime", "Courier New", monospace';
    g.fillText('NASIL OYNANIR?', w / 2, 72);
    kumlu(g, w, h, 10);
  });
}
function panoKagitC() {
  return tuval(512, 640, (g, w, h) => {
    g.fillStyle = '#ece8dc'; g.fillRect(0, 0, w, h);
    leke(g, w, h, 8, 'rgba(120,100,60,0.10)', 40, 160);
    g.fillStyle = '#8a8474'; g.textAlign = 'left';
    g.font = '22px "Courier Prime", "Courier New", monospace';
    g.fillText('ARŞİV İNCELEME BİRİMİ', 36, 56);
    g.fillRect(36, 70, w - 72, 2);
    g.fillStyle = '#1c1a17';
    g.font = 'bold 54px "Courier Prime", "Courier New", monospace';
    [1, 2, 3, 4].forEach((n, i) => {
      const y = 190 + i * 108;
      g.fillText(n + '.', 36, y);
      g.strokeStyle = '#1c1a17'; g.lineWidth = 6; g.setLineDash([16, 7]);
      g.beginPath(); g.moveTo(120, y - 8); g.lineTo(w - 36, y - 8 + (i % 2 ? 3 : -2)); g.stroke(); g.setLineDash([]);
    });
    kumlu(g, w, h, 12);
  });
}
function panoNotC() {
  return tuval(256, 320, (g, w, h) => {
    g.fillStyle = '#efeadc'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#9a9484';
    for (let i = 0; i < 9; i++) g.fillRect(24, 46 + i * 26, w - 48 - (i % 3) * 24, 4);
    kumlu(g, w, h, 12);
  });
}
const panoKagitMat = new THREE.MeshStandardMaterial({ map: doku(panoKagitC()), roughness: 0.95, emissive: 0xfff3d0, emissiveIntensity: 0 });
const panoNotMat = new THREE.MeshStandardMaterial({ map: doku(panoNotC()), roughness: 0.95 });
const pano = new THREE.Group();
const panoHedefler = [];
const PW = 1.28, PH = 0.92;
panoHedefler.push(kutu(0.05, PH, PW, M.ahsap, 0, 0, 0, pano));
panoHedefler.push(kutu(0.02, PH - 0.08, PW - 0.08, M.mantar, 0.02, 0, 0, pano, false));
{
  const ana = duzlem(0.56, 0.7, panoKagitMat, 0.037, -0.01, 0.3, 0, Math.PI / 2, 1, 1, pano);
  ana.rotation.z = 0.012; panoHedefler.push(ana);
  const n1 = duzlem(0.22, 0.3, panoNotMat, 0.034, 0.16, -0.34, 0, Math.PI / 2, 1, 1, pano); n1.rotation.z = -0.05; panoHedefler.push(n1);
  const n2 = duzlem(0.2, 0.27, panoNotMat, 0.036, -0.2, -0.43, 0, Math.PI / 2, 1, 1, pano); n2.rotation.z = 0.09; panoHedefler.push(n2);
  [[0.34, 0.3], [-0.34, 0.3], [0.2, -0.34], [-0.04, -0.43]].forEach(([y, z]) => {
    const t = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8), new THREE.MeshStandardMaterial({ color: 0xa3261f, roughness: 0.4 }));
    t.position.set(0.05, y, z); pano.add(t);
  });
  const plaka = kutu(0.05, 0.19, 0.92, M.ahsap, 0.005, PH / 2 + 0.2, 0.0, pano);
  plaka.rotation.x = -0.04;
  const levha = duzlem(0.86, 0.19, etiketMat(panoLevhaC()), 0.03, 0, 0, 0, Math.PI / 2, 1, 1, plaka);
  panoHedefler.push(plaka, levha);
  [-0.34, 0.34].forEach((z) => kutu(0.012, 0.18, 0.012, M.celikKoyu, 0.0, PH / 2 + 0.07, z, pano, false));
}
panoHedefler.forEach((m) => { m.userData.pano = true; });
pano.position.set(-1.2, 1.45, 3.15);
scene.add(pano);

// Duvar dibinde bir bank
const bank = new THREE.Group();
kutu(0.42, 0.04, 1.4, M.ahsap, 0, 0.46, 0, bank);
kutu(0.04, 0.44, 1.3, M.celikKoyu, 0.16, 0.22, 0, bank);
kutu(0.04, 0.44, 1.3, M.celikKoyu, -0.16, 0.22, 0, bank);
bank.position.set(1.0, 0, 4.6);
scene.add(bank);

/* ---------------- ön duvar ve kapı (z = 0) ---------------- */
kutu(0.75, 2.8, 0.16, M.duvar, -0.875, 1.4, 0);
kutu(0.75, 2.8, 0.16, M.duvar, 0.875, 1.4, 0);
kutu(1.0, 0.7, 0.16, M.duvar, 0, 2.45, 0);
kutu(0.06, 2.14, 0.2, M.kasa, -0.53, 1.07, 0);
kutu(0.06, 2.14, 0.2, M.kasa, 0.53, 1.07, 0);
kutu(1.12, 0.06, 0.2, M.kasa, 0, 2.13, 0);
duzlem(0.86, 0.21, etiketMat(levhaC()), 0, 2.42, 0.085);

const kapiPivot = new THREE.Group();
kapiPivot.position.set(-0.49, 0, 0);
scene.add(kapiPivot);
const kapi = new THREE.Group();
kapiPivot.add(kapi);
kutu(0.98, 0.95, 0.045, M.ahsap, 0.49, 0.475, 0, kapi);
kutu(0.98, 0.32, 0.045, M.ahsap, 0.49, 1.92, 0, kapi);
kutu(0.19, 0.83, 0.045, M.ahsap, 0.095, 1.365, 0, kapi);
kutu(0.19, 0.83, 0.045, M.ahsap, 0.885, 1.365, 0, kapi);
const camOn = duzlem(0.6, 0.83, M.cam, 0.49, 1.365, 0.0, 0, 0, 1, 1, kapi);
const camArka = duzlem(0.6, 0.83, M.cam, 0.49, 1.365, 0.0, 0, Math.PI, 1, 1, kapi);
camOn.castShadow = camArka.castShadow = false;

const kol = new THREE.Group();
kutu(0.04, 0.16, 0.012, M.krom, 0, 0, 0.03, kol, false);
const kolKol = new THREE.Group();
kutu(0.13, 0.022, 0.022, M.krom, -0.055, 0, 0, kolKol, false);
kolKol.position.set(0, 0.04, 0.05);
kol.add(kolKol);
const kolArka = kolKol.clone();
kolArka.position.z = -0.05;
kol.add(kolArka);
kol.position.set(0.88, 1.0, 0);
kapi.add(kol);

/* ---------------- arşiv odası (z 0 → -9.2) ---------------- */
ilerle(0.45, 'Arşiv odası kuruluyor');
const ODA_W = 7.2, ODA_D = 9.2;
duzlem(ODA_W, ODA_D, M.zemin, 0, 0, -ODA_D / 2, -Math.PI / 2, 0, 6, 7.6);
duzlem(ODA_W, ODA_D, M.tavan, 0, 3.0, -ODA_D / 2, Math.PI / 2, 0, 11, 14);
duzlem(ODA_D, 3.0, M.duvar, -ODA_W / 2, 1.5, -ODA_D / 2, 0, Math.PI / 2, 3.6, 1.07);
duzlem(ODA_D, 3.0, M.duvar, ODA_W / 2, 1.5, -ODA_D / 2, 0, -Math.PI / 2, 3.6, 1.07);
duzlem(ODA_W, 3.0, M.duvar, 0, 1.5, -ODA_D, 0, 0, 3, 1.07);
duzlem(ODA_W, 3.0, M.duvar, 0, 1.5, -0.081, 0, Math.PI, 3, 1.07);

const odaIsiklari = [
  floresan(0, -2.2, 0, false),
  floresan(0, -5.2, 0, true),
  floresan(0, -7.9, 0, false)
];
odaIsiklari.forEach((l) => { l.isik.intensity = 0; l.tupMat.emissiveIntensity = 0; l.hedef = 16; l.isik.distance = 12; l.isik.decay = 1.3; });
odaIsiklari[2].hedef = 22;
odaIsiklari.forEach((l) => { l.isik.parent.position.y = 2.96; });

// Masa ve yeşil banker lambası: oda karanlıkken bile yanık
const masa = new THREE.Group();
kutu(1.3, 0.05, 0.7, M.masa, 0, 0.76, 0, masa);
[[-0.6, -0.3], [0.6, -0.3], [-0.6, 0.3], [0.6, 0.3]].forEach(([x, z]) => kutu(0.05, 0.74, 0.05, M.celikKoyu, x, 0.37, z, masa));
for (let i = 0; i < 4; i++) {
  const k = kutu(0.24, 0.012, 0.32, i % 2 ? M.manila : M.manilaKoyu, -0.25 + i * 0.03, 0.79 + i * 0.012, 0.02 - i * 0.02, masa);
  k.rotation.y = (Math.random() - 0.5) * 0.4;
}
const lamba = new THREE.Group();
kutu(0.14, 0.02, 0.1, M.krom, 0, 0, 0, lamba);
kutu(0.015, 0.3, 0.015, M.krom, 0, 0.15, 0, lamba);
const abajur = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.32, 20, 1, true, 0, Math.PI), new THREE.MeshStandardMaterial({ color: 0x1f5b3a, roughness: 0.3, metalness: 0.2, side: THREE.DoubleSide, emissive: 0x0c2a1a }));
abajur.rotation.z = Math.PI / 2; abajur.rotation.x = Math.PI;
abajur.position.set(0, 0.32, 0.02);
lamba.add(abajur);
const lambaIsik = new THREE.PointLight(0xffc27a, 2.4, 4.5, 1.8);
lambaIsik.position.set(0, 0.24, 0.06);
lambaIsik.castShadow = true;
lambaIsik.shadow.mapSize.set(512, 512);
lamba.add(lambaIsik);
lamba.position.set(0.35, 0.79, -0.12);
masa.add(lamba);
masa.position.set(-2.55, 0, -4.35);
masa.rotation.y = Math.PI / 2;
scene.add(masa);

/* ---------------- dosya dolapları ---------------- */
ilerle(0.65, 'Dolaplar diziliyor');
const ETIKET_METIN = [
  ['1971–1975', 'Cinayet'], ['1976–1979', 'Cinayet'], ['1980–1984', 'Kayıp şahıs'], ['1985–1989', 'Hırsızlık'],
  ['1990–1993', 'Cinayet'], ['1994–1997', 'Dolandırıcılık'], ['1998–2001', 'Cinayet'], ['2002–2006', 'Kayıp şahıs'],
  ['2007–2011', 'Kundaklama'], ['2012–2016', 'Cinayet'], ['2017–2020', 'Gasp'], ['ARŞİV', 'Kapanmış']
];
const ETIKETLER = ETIKET_METIN.map(([a, b]) => etiketMat(etiketC(a, b)));

// Oyun dosyalarının bulunduğu çekmeceler: arka duvardaki dolaplar
const OZEL = (window.ARSIV_CEKMECELER || [
  { etiket: 'AÇIK DOSYALAR', alt: 'Çözülmedi', x: 0, sira: 2, klasorler: window.ARSIV_KLASORLER || [] }
]).filter((o) => o.klasorler.length);
const KR = window.KARIYER || null;
function yildizi(id) { return KR && id ? KR.dosyaYildiz(id) : 0; }
function kilitli(k) {
  if (!k.ana || !KR) return null;
  const d = (window.DAVALAR || []).find((x) => x.id === k.id);
  const s = KR.bolumDurumu(d);
  return s.acik ? null : s.eksik;
}
const DERECE = ['', 'Derece I', 'Derece II', 'Derece III'];
function yildizMetni(n) { return '★'.repeat(n) + '☆'.repeat(5 - n); }

const DY = [0.21, 0.52, 0.83, 1.14];
const cekmeceler = [];
const cekmeceOnleri = [];
const dosyalar = [];

function cozulmus(id) { return yildizi(id) > 0; }

function dolap(x, z, ry, arkaDuvar) {
  const g = new THREE.Group();
  kutu(0.9, 1.32, 0.7, M.celik, 0, 0.68, 0, g);
  kutu(0.84, 0.05, 0.64, M.celikKoyu, 0, 0.025, 0, g, false);
  const kilit = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.02, 16), M.krom);
  kilit.rotation.x = Math.PI / 2; kilit.position.set(0.35, 1.29, 0.355);
  g.add(kilit);
  for (let i = 0; i < 4; i++) {
    const c = new THREE.Group();
    const ozel = arkaDuvar ? OZEL.find((o) => o.x === x && o.sira === i) : null;
    const idx = Math.floor(Math.random() * ETIKET_METIN.length);
    kutu(0.84, 0.29, 0.024, M.celik, 0, 0, 0, c);
    kutu(0.22, 0.03, 0.03, M.krom, 0, -0.045, 0.028, c, false);
    if (ozel) {
      kutu(0.26, 0.11, 0.008, M.krom, 0, 0.07, 0.014, c, false);
      duzlem(0.24, 0.094, etiketMat(etiketC(ozel.etiket, ozel.alt, ozel.tur === 'ana' ? 'koyu' : ozel.tur === 'yardim' ? 'yardim' : true)), 0, 0.07, 0.0185, 0, 0, 1, 1, c);
    } else {
      kutu(0.15, 0.08, 0.008, M.krom, 0, 0.07, 0.014, c, false);
      duzlem(0.13, 0.058, ETIKETLER[idx], 0, 0.07, 0.0185, 0, 0, 1, 1, c);
    }
    c.position.set(0, DY[i], 0.362);
    g.add(c);
    const obj = { c, ry, ozel, metin: ozel ? [ozel.etiket, ozel.alt] : ETIKET_METIN[idx], acik: false, anim: false, kuruldu: false, klasorler: [] };
    c.children.forEach((m) => { m.userData.cekmece = obj; cekmeceOnleri.push(m); });
    cekmeceler.push(obj);
  }
  g.position.set(x, 0, z);
  g.rotation.y = ry;
  scene.add(g);
  return g;
}

function sekmeDurum(k) {
  if (!k.id) return '';
  if (cozulmus(k.id)) return 'yesil';
  if (k.ana) return kilitli(k) ? 'kilitli' : 'koyu';
  return 'kirmizi';
}
function sekmeMat(k) {
  return etiketMat(sekmeC(k.ana ? 'Bölüm ' + k.ana : k.etiket, sekmeDurum(k)));
}

// Oyun dışı çekmecelerin kapanmış dosyaları
function dolguKlasorler(obj) {
  const m = /^(\d{4})–(\d{4})$/.exec(obj.metin[0]);
  const bas = m ? +m[1] : 1960, son = m ? +m[2] : 2000;
  const n = 3 + Math.floor(Math.random() * 3), l = [];
  for (let i = 0; i < n; i++) {
    const yil = bas + Math.floor(Math.random() * (son - bas + 1));
    const ay = 1 + Math.floor(Math.random() * 12), gun = 1 + Math.floor(Math.random() * 28);
    l.push({ id: null, kapali: true, etiket: yil + '/' + String(ay).padStart(2, '0') + String(gun).padStart(2, '0'), ad: obj.metin[1] + ' dosyası' });
  }
  return l;
}

// çekmecenin içini ilk açılışta kur
function icKur(obj) {
  if (obj.kuruldu) return;
  obj.kuruldu = true;
  const c = obj.c, ic = new THREE.Group();
  kutu(0.78, 0.012, 0.64, M.celikKoyu, 0, -0.13, -0.33, ic, false);
  kutu(0.012, 0.26, 0.64, M.celikKoyu, -0.39, 0, -0.33, ic, false);
  kutu(0.012, 0.26, 0.64, M.celikKoyu, 0.39, 0, -0.33, ic, false);
  kutu(0.78, 0.26, 0.012, M.celikKoyu, 0, 0, -0.65, ic, false);
  c.add(ic);
  const KL = obj.ozel ? obj.ozel.klasorler : dolguKlasorler(obj);
  const xs = [-0.22, 0.04, 0.24, -0.08, 0.16, -0.14];
  const ara = Math.min(0.105, 0.5 / KL.length);
  KL.forEach((k, j) => {
    const f = new THREE.Group();
    const govde = kutu(0.72, 0.27, 0.006, j % 2 ? M.manilaKoyu : M.manila, 0, 0, 0, f, false);
    const sekme = kutu(0.2, 0.045, 0.006, M.manila, xs[j % xs.length], 0.157, 0, f, false);
    const coz = sekmeDurum(k);
    const yazi = duzlem(0.18, 0.04, sekmeMat(k), xs[j % xs.length], 0.157, 0.0035, 0, 0, 1, 1, f);
    f.position.set(0, -0.005, -0.1 - j * ara);
    f.rotation.x = -0.08 + Math.random() * 0.06;
    f.userData = { klasor: k, tabanY: -0.005, kalk: 0, yazi, cozuldu: coz };
    [govde, sekme, yazi].forEach((m) => { m.userData.dosya = f; });
    c.add(f);
    obj.klasorler.push(f);
    dosyalar.push(f);
  });
}

[-2.85, -1.9, -0.95, 0, 0.95, 1.9, 2.85].forEach((x) => dolap(x, -8.83, 0, true));
[-1.3, -2.25, -3.2, -5.5, -6.45, -7.4].forEach((z) => dolap(-3.22, z, Math.PI / 2, false));
[-1.3, -2.25, -3.2, -4.15, -5.1, -6.05, -7.0].forEach((z) => dolap(3.22, z, -Math.PI / 2, false));

/* ---------------- ses (tarayıcıda üretilir) ---------------- */
let ac = null, anaSes = null, sesAcik = true, ugultu = null;
function sesBaslat() {
  if (ac) return;
  const A = window.AudioContext || window.webkitAudioContext;
  if (!A) return;
  ac = new A();
  anaSes = ac.createGain();
  anaSes.gain.value = sesAcik ? 1 : 0;
  anaSes.connect(ac.destination);
  // floresan uğultusu
  ugultu = ac.createGain(); ugultu.gain.value = 0.012;
  [100, 200, 300].forEach((f, i) => {
    const o = ac.createOscillator(); o.frequency.value = f;
    const g = ac.createGain(); g.gain.value = [1, 0.4, 0.15][i];
    o.connect(g); g.connect(ugultu); o.start();
  });
  ugultu.connect(anaSes);
}
function gurultu(sure) {
  const b = ac.createBuffer(1, Math.max(1, Math.floor(ac.sampleRate * sure)), ac.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = ac.createBufferSource(); s.buffer = b; return s;
}
function zarf(g, t, a, tepe, s) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(tepe, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + s);
}
function adimSesi() {
  if (!ac) return;
  const t = ac.currentTime, s = gurultu(0.2), f = ac.createBiquadFilter(), g = ac.createGain();
  f.type = 'lowpass'; f.frequency.value = 380 + Math.random() * 120;
  zarf(g, t, 0.008, 0.5, 0.16);
  s.connect(f); f.connect(g); g.connect(anaSes); s.start(t);
  const s2 = gurultu(0.05), f2 = ac.createBiquadFilter(), g2 = ac.createGain();
  f2.type = 'bandpass'; f2.frequency.value = 2400;
  zarf(g2, t + 0.02, 0.003, 0.08, 0.04);
  s2.connect(f2); f2.connect(g2); g2.connect(anaSes); s2.start(t + 0.02);
}
function klikSesi() {
  if (!ac) return;
  const t = ac.currentTime, s = gurultu(0.06), f = ac.createBiquadFilter(), g = ac.createGain();
  f.type = 'bandpass'; f.frequency.value = 3200; f.Q.value = 4;
  zarf(g, t, 0.002, 0.5, 0.05);
  s.connect(f); f.connect(g); g.connect(anaSes); s.start(t);
}
function gicirti() {
  if (!ac) return;
  const t = ac.currentTime, o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
  o.type = 'sawtooth';
  o.frequency.setValueAtTime(140, t);
  for (let i = 0; i < 14; i++) o.frequency.linearRampToValueAtTime(130 + Math.random() * 90, t + 0.08 + i * 0.09);
  f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 6;
  zarf(g, t, 0.15, 0.05, 1.2);
  o.connect(f); f.connect(g); g.connect(anaSes); o.start(t); o.stop(t + 1.5);
}
function cekmeceSesi() {
  if (!ac) return;
  const t = ac.currentTime, s = gurultu(0.9), f = ac.createBiquadFilter(), g = ac.createGain();
  f.type = 'bandpass'; f.frequency.setValueAtTime(1800, t); f.frequency.linearRampToValueAtTime(2600, t + 0.7); f.Q.value = 2;
  zarf(g, t, 0.05, 0.12, 0.75);
  s.connect(f); f.connect(g); g.connect(anaSes); s.start(t);
  setTimeout(() => { // sona dayanma
    if (!ac) return;
    const t2 = ac.currentTime, s2 = gurultu(0.2), f2 = ac.createBiquadFilter(), g2 = ac.createGain();
    f2.type = 'lowpass'; f2.frequency.value = 700;
    zarf(g2, t2, 0.004, 0.6, 0.18);
    s2.connect(f2); f2.connect(g2); g2.connect(anaSes); s2.start(t2);
  }, 850);
}
function tinkSesi() {
  if (!ac) return;
  const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
  o.frequency.value = 1900 + Math.random() * 400;
  zarf(g, t, 0.002, 0.03, 0.12);
  o.connect(g); g.connect(anaSes); o.start(t); o.stop(t + 0.2);
}
function kagitSesi() {
  if (!ac) return;
  const t = ac.currentTime, s = gurultu(0.35), f = ac.createBiquadFilter(), g = ac.createGain();
  f.type = 'highpass'; f.frequency.value = 2500;
  zarf(g, t, 0.02, 0.12, 0.3);
  s.connect(f); f.connect(g); g.connect(anaSes); s.start(t);
}
sesBtn.addEventListener('click', () => {
  sesAcik = !sesAcik;
  sesBtn.setAttribute('aria-pressed', String(sesAcik));
  sesBtn.querySelector('span').textContent = sesAcik ? 'Ses açık' : 'Ses kapalı';
  if (anaSes) anaSes.gain.setTargetAtTime(sesAcik ? 1 : 0, ac.currentTime, 0.1);
});

/* ---------------- kamera ve hareket ---------------- */
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const kam = { pos: V(0, 1.62, 5.6), bak: V(0, 1.42, 0), bob: 0, salla: 0 };
// odaya girince durulan yer: arka duvardaki dolapların karşısı
const ODA_KAM = { pos: V(0, 1.66, -5.6), bak: V(-0.3, 1.45, -8.8) };

let atlandi = false;
const easeInOut = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const easeOut = (k) => 1 - Math.pow(1 - k, 3);
const sine = (k) => -(Math.cos(Math.PI * k) - 1) / 2;
function tween(sure, fn, ease = easeInOut) {
  return new Promise((bitti) => {
    if (atlandi || reduce) { fn(1); bitti(); return; }
    const t0 = performance.now();
    (function f(now) {
      if (atlandi) { fn(1); bitti(); return; }
      const k = Math.min(1, (now - t0) / sure);
      fn(ease(k));
      if (k < 1) requestAnimationFrame(f); else bitti();
    })(t0);
  });
}
const bekle = (ms) => new Promise((r) => setTimeout(r, atlandi || reduce ? 0 : ms));

function yuru(pos, bak, sure, adim = true) {
  const p0 = kam.pos.clone(), b0 = kam.bak.clone();
  let sonAdim = 0;
  return tween(sure, (k) => {
    kam.pos.lerpVectors(p0, pos, k);
    kam.bak.lerpVectors(b0, bak, k);
    if (adim) {
      const faz = (k * sure) / 1000 * 1.85;           // saniyede ~1.85 adım
      const guc = Math.sin(k * Math.PI);              // başta ve sonda yavaş
      kam.bob = Math.abs(Math.sin(faz * Math.PI)) * 0.035 * guc;
      kam.salla = Math.sin(faz * Math.PI) * 0.012 * guc;
      const n = Math.floor(faz);
      if (n > sonAdim && guc > 0.25) { sonAdim = n; adimSesi(); }
    } else { kam.bob = 0; kam.salla = 0; }
  }, sine);
}

function isiklariYak() {
  if (reduce || atlandi) {
    odaIsiklari.forEach((l) => { l.isik.intensity = l.hedef; l.tupMat.emissiveIntensity = 2.2; });
    return;
  }
  odaIsiklari.forEach((l, i) => {
    const desen = [1, 0, 1, 0, 0, 1, 0, 1];
    desen.forEach((v, j) => {
      setTimeout(() => {
        l.isik.intensity = v ? l.hedef : 0;
        l.tupMat.emissiveIntensity = v ? 2.2 : 0.05;
        if (v) tinkSesi();
      }, 180 + i * 260 + j * (60 + Math.random() * 70));
    });
  });
}

/* ---------------- odadaki gerçek pano (arka duvar, dolapların üstü) ---------------- */
const OP_W = 2.2, OP_H = 0.95, OP_CW = 1584, OP_CH = 684;
const odaPanoHedef = [];
const odaPanoC = tuval(OP_CW, OP_CH, () => {});
const odaPanoDoku = doku(odaPanoC);
const odaPanoMantar = tuval(OP_CW, OP_CH, (g, w, h) => {
  let s = 7;
  const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  g.fillStyle = '#9a7143'; g.fillRect(0, 0, w, h);
  leke(g, w, h, 70, 'rgba(110,70,35,0.22)', 20, 90);
  leke(g, w, h, 50, 'rgba(235,195,140,0.20)', 15, 60);
  for (let i = 0; i < 3600; i++) {
    g.fillStyle = r() < 0.5 ? 'rgba(85,50,22,0.38)' : 'rgba(240,206,156,0.42)';
    g.fillRect(r() * w, r() * h, 1.5 + r() * 3.5, 1.5 + r() * 3);
  }
  kumlu(g, w, h, 20);
});
const IZ_TOPLAM = (window.DAVALAR || []).filter((d) => d.iz).length;

function odaPanoVeri() {
  const dav = window.DAVALAR || [];
  const bulunan = KR ? KR.izler().filter((id) => dav.some((d) => d.id === id && d.iz)) : [];
  const dogru = KR ? KR.dogrulanmisIzler() : [];
  return { bulunan, dogru };
}
function odaPanoImza() {
  const v = odaPanoVeri();
  let s = v.bulunan.length + ':' + v.dogru.length;
  if (KR) { const o = KR.ozet(), h = KR.hedef(); s += '|' + o.puan + '|' + o.yildiz + '|' + (h ? h.dava.id + h.acik + h.eksik.length : '-'); }
  return s;
}
function sarYaz(g, metin, x, y, genis, satir, maks) {
  const kelimeler = String(metin).split(' ');
  let l = '', n = 0;
  for (let i = 0; i < kelimeler.length; i++) {
    const t = l ? l + ' ' + kelimeler[i] : kelimeler[i];
    if (g.measureText(t).width > genis && l) { g.fillText(l, x, y + n * satir); n++; l = kelimeler[i]; if (n >= maks) return n; }
    else l = t;
  }
  if (l) { g.fillText(l, x, y + n * satir); n++; }
  return n;
}
function kagitPano(g, x, y, w, h, aci) {
  g.save();
  g.translate(x + w / 2, y + h / 2); g.rotate(aci);
  g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 14; g.shadowOffsetX = 4; g.shadowOffsetY = 6;
  g.fillStyle = '#e2dac3'; g.fillRect(-w / 2, -h / 2, w, h);
  g.shadowColor = 'transparent';
  g.fillStyle = 'rgba(120,100,60,0.10)'; g.fillRect(-w / 2, -h / 2, w, 8);
  return () => { // raptiye ve restore
    g.fillStyle = '#7a1a14'; g.beginPath(); g.arc(0, -h / 2 + 14, 9, 0, 7); g.fill();
    g.fillStyle = '#e9644f'; g.beginPath(); g.arc(-2.5, -h / 2 + 11, 3.5, 0, 7); g.fill();
    g.restore();
  };
}
function yaprakCiz(g, cx, cy, boy, aci, soluk, cicek) {
  g.save(); g.translate(cx, cy); g.rotate(aci);
  g.shadowColor = 'rgba(0,0,0,0.4)'; g.shadowBlur = 6; g.shadowOffsetX = 2; g.shadowOffsetY = 3;
  if (cicek) {
    g.fillStyle = soluk ? '#a8706a' : '#8c2a2a';
    for (let i = 0; i < 12; i++) { g.save(); g.rotate(i * Math.PI / 6); g.beginPath(); g.ellipse(0, -boy * 0.2, boy * 0.1, boy * 0.2, 0, 0, 7); g.fill(); g.restore(); }
    g.shadowColor = 'transparent';
    g.fillStyle = soluk ? '#8a5a4e' : '#5b1616'; g.beginPath(); g.arc(0, 0, boy * 0.12, 0, 7); g.fill();
    g.strokeStyle = 'rgba(255,220,200,0.35)'; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, boy * 0.22, 0, 7); g.stroke();
  } else {
    g.fillStyle = soluk ? '#a58a60' : '#7b3f24';
    g.beginPath(); g.moveTo(0, -boy / 2);
    g.bezierCurveTo(boy * 0.36, -boy * 0.18, boy * 0.3, boy * 0.26, 0, boy / 2);
    g.bezierCurveTo(-boy * 0.3, boy * 0.26, -boy * 0.36, -boy * 0.18, 0, -boy / 2); g.fill();
    g.shadowColor = 'transparent';
    g.strokeStyle = 'rgba(30,12,5,0.55)'; g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(0, -boy / 2 + 4); g.lineTo(0, boy / 2 - 2); g.stroke();
    g.lineWidth = 1.5;
    for (let i = 0; i < 5; i++) { const y = -boy * 0.3 + i * boy * 0.15; g.beginPath(); g.moveTo(0, y + 8); g.lineTo(boy * 0.2, y - 4); g.moveTo(0, y + 8); g.lineTo(-boy * 0.2, y - 4); g.stroke(); }
  }
  g.restore();
  g.save(); g.fillStyle = '#a3261f'; g.beginPath(); g.arc(cx, cy - boy * 0.5 + 4, 6.5, 0, 7); g.fill();
  g.fillStyle = '#f08572'; g.beginPath(); g.arc(cx - 2, cy - boy * 0.5 + 2, 2.2, 0, 7); g.fill(); g.restore();
}
function odaPanoCiz() {
  const g = odaPanoC.getContext('2d'), w = OP_CW, h = OP_CH;
  g.drawImage(odaPanoMantar, 0, 0);
  const T = '"Courier Prime", "Courier New", monospace';
  g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  const o = KR ? KR.ozet() : null, hd = KR ? KR.hedef() : null;
  // hedef kâğıdı
  let son = kagitPano(g, 36, 34, 400, 300, -0.02);
  g.fillStyle = '#3a352b'; g.font = 'bold 24px ' + T; g.fillText('SIRADAKİ HEDEF', -170, -96);
  g.fillStyle = '#1c1a17';
  if (hd) {
    g.font = 'bold 38px ' + T; g.fillText('Bölüm ' + hd.dava.ana, -170, -50);
    g.font = 'bold 27px ' + T; const n = sarYaz(g, hd.dava.baslik, -170, -14, 340, 32, 2);
    g.font = 'bold 28px ' + T; g.fillStyle = hd.acik ? '#2f6a35' : '#9a2a20';
    g.fillText(hd.acik ? 'AÇIK, OYNA' : 'KİLİTLİ', -170, 20 + n * 32);
    if (!hd.acik) { g.font = 'bold 24px ' + T; g.fillStyle = '#2a261f'; sarYaz(g, hd.eksik.join(', '), -170, 52 + n * 32, 340, 28, 3); }
  } else { g.font = 'bold 30px ' + T; sarYaz(g, 'Karanfil dosyası kapandı.', -170, -40, 340, 36, 3); }
  son();
  // sicil kâğıdı
  son = kagitPano(g, 40, 360, 396, 290, 0.025);
  g.fillStyle = '#3a352b'; g.font = 'bold 24px ' + T; g.fillText('SİCİL', -168, -92);
  g.fillStyle = '#1c1a17';
  if (o) {
    g.font = 'bold 29px ' + T; sarYaz(g, o.rutbe, -168, -52, 340, 32, 2);
    g.font = 'bold 30px ' + T; g.fillText(o.puan + ' puan', -168, 22);
    g.fillText(o.yildiz + '/' + o.enCok + ' yıldız', -168, 62);
    if (o.sonrakiRutbe) {
      const ilk = KR.RUTBELER[o.rutbeNo].puan, ileri = Math.max(0, Math.min(1, (o.puan - ilk) / (o.sonrakiPuan - ilk)));
      g.fillStyle = '#cfc7b2'; g.fillRect(-168, 86, 336, 14);
      g.fillStyle = '#b8873a'; g.fillRect(-168, 86, 336 * ileri, 14);
    }
  }
  son();
  // yaprak başlığı ve sayaç
  const v = odaPanoVeri();
  son = kagitPano(g, 486, 28, 1062, 96, 0.004);
  g.fillStyle = '#1c1a17'; g.font = 'bold 38px ' + T; g.fillText('KURUTULMUŞ KARANFİL İZLERİ', -505, 12);
  g.textAlign = 'right'; g.fillStyle = '#9a2a20'; g.font = 'bold 60px ' + T;
  g.fillText(v.bulunan.length + ' / ' + IZ_TOPLAM, 505, 20);
  g.textAlign = 'left';
  son();
  // yaprak ızgarası
  const kol = 11, hx = 486, hy = 150, cw = 1062 / kol, ch = 168;
  let s = 11;
  const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < Math.max(IZ_TOPLAM, v.bulunan.length); i++) {
    const cx = hx + (i % kol + 0.5) * cw, cy = hy + (Math.floor(i / kol) + 0.5) * ch + 4;
    const aci = (r() - 0.5) * 0.7, rr = r();
    if (i < v.bulunan.length) {
      yaprakCiz(g, cx, cy, 112, aci, v.dogru.indexOf(v.bulunan[i]) === -1, i % 4 === 3);
    } else {
      g.fillStyle = 'rgba(40,22,8,0.6)'; g.beginPath(); g.arc(cx, cy - 50, 5, 0, 7); g.fill();
      g.strokeStyle = 'rgba(40,22,8,0.5)'; g.lineWidth = 2.5; g.setLineDash([7, 7]);
      g.beginPath(); g.ellipse(cx, cy, 24 + rr * 2, 50, 0, 0, 7); g.stroke(); g.setLineDash([]);
    }
  }
  odaPanoDoku.needsUpdate = true;
}
{
  const g = new THREE.Group();
  odaPanoHedef.push(kutu(OP_W + 0.14, OP_H + 0.14, 0.06, M.ahsap, 0, 0, 0, g));
  const yuz = duzlem(OP_W, OP_H, new THREE.MeshStandardMaterial({ map: odaPanoDoku, color: 0x7d7d7d, roughness: 1 }), 0, 0, 0.032, 0, 0, 1, 1, g);
  odaPanoHedef.push(yuz);
  const lev = duzlem(0.42, 0.184, etiketMat(etiketC('PANO', 'Hedef ve izler', 'koyu')), 0, OP_H / 2 + 0.15, 0.036, 0, 0, 1, 1, g);
  odaPanoHedef.push(lev);
  [-0.18, 0.18].forEach((x) => kutu(0.012, 0.1, 0.012, M.celikKoyu, x, OP_H / 2 + 0.1, 0.02, g, false));
  g.position.set(0, 2.05, -ODA_D + 0.04);
  scene.add(g);
  const pi = new THREE.PointLight(0xffe4b8, 0.8, 5, 1.8);
  pi.position.set(0, 2.45, -ODA_D + 1.1);
  scene.add(pi);
}
let odaPanoSon = '';
function odaPanoYenile(zorla) {
  const im = odaPanoImza();
  if (!zorla && im === odaPanoSon) return;
  odaPanoSon = im;
  odaPanoCiz();
}
odaPanoYenile(true);
function odaPanoSec(e) { isin(e); return !!ray.intersectObjects(odaPanoHedef, false)[0]; }

let durum = 'bekliyor';
let secili = null;      // açık çekmece
let cekUstunde = null;   // fareyle üzerine gelinen çekmece
const cekKapatBtn = $('#cekmece-kapat');

function ipucuGoster(t) {
  ipucu.textContent = t;
  ipucu.hidden = false;
  ipucu.style.animation = 'none'; void ipucu.offsetWidth; ipucu.style.animation = '';
}

async function gir() {
  if (durum !== 'bekliyor') return;
  durum = 'yuruyor';
  sesBaslat();
  if (ac) ac.resume();
  kapiBtn.classList.add('gizli');
  girisArayuzu(false);
  panoUstunde = false; yawHedef = 0; yaw = 0; tut = null; canvas.style.cursor = 'default';
  const bk = document.getElementById('baslik-kart'); if (bk) bk.classList.add('gizli');
  setTimeout(() => { if (durum === 'yuruyor') atlaBtn.hidden = false; }, 400);

  await yuru(V(0, 1.62, 1.15), V(0.15, 1.15, 0), 2600);
  await tween(380, (k) => { kolKol.rotation.z = kolArka.rotation.z = -0.65 * k; }, easeOut);
  klikSesi();
  gicirti();
  await tween(1900, (k) => {
    kapiPivot.rotation.y = 1.95 * k;
    kolKol.rotation.z = kolArka.rotation.z = -0.65 * (1 - Math.min(1, k * 3));
    kam.pos.z = 1.15 - 0.15 * k;
  }, easeOut);
  isiklariYak();
  await bekle(500);
  await yuru(V(0, 1.62, -1.3), V(0, 1.35, -8.6), 2200);
  await yuru(ODA_KAM.pos, ODA_KAM.bak, 3600);
  odayaVar();
}

function odayaVar() {
  durum = 'oda';
  atlandi = false;
  atlaBtn.hidden = true;
  cekKapatBtn.hidden = true;
  ipucuGoster('Bir çekmece seç ya da panoya bak. Yeşil etiketli alt çekmecelerde brifing ve ders var.');
  if (window.HedefKart) window.HedefKart.yenile();
  odaPanoYenile(true);
  try { sessionStorage.setItem('arsiv-girildi', '1'); } catch (e) { /* yok say */ }
  // brifing artık kendiliğinden açılmaz: yalnız "Görev brifingi" çekmecesinden açılır
}

function atla() {
  if (durum !== 'bekliyor' && durum !== 'yuruyor') return;
  const bekliyordu = durum === 'bekliyor';
  atlandi = true;
  sesBaslat();
  kapiBtn.classList.add('gizli');
  girisArayuzu(false);
  panoUstunde = false; yawHedef = 0; yaw = 0; tut = null; canvas.style.cursor = 'default';
  const bk2 = document.getElementById('baslik-kart'); if (bk2) bk2.classList.add('gizli');
  kapiPivot.rotation.y = 1.95;
  isiklariYak();
  kam.pos.copy(ODA_KAM.pos); kam.bak.copy(ODA_KAM.bak); kam.bob = kam.salla = 0;
  if (bekliyordu) odayaVar();
}

function cekmeceKam(obj) {
  const n = V(Math.sin(obj.ry), 0, Math.cos(obj.ry));
  const dar = innerWidth / innerHeight < 0.9;
  const g = obj.c.parent;
  const on = g.localToWorld(V(0, obj.c.position.y, 0.882));
  const ic = g.localToWorld(V(0, obj.c.position.y + 0.03, 0.552));
  const pos = on.clone().addScaledVector(n, dar ? 0.66 : 0.53);
  pos.y = on.y + (dar ? 0.89 : 0.67);
  return { pos, bak: ic };
}

async function cekmeceAc(obj) {
  if (durum !== 'oda') return;
  durum = 'aciliyor';
  cekUstunde = null;
  etiket.hidden = true;
  ipucu.hidden = true;
  canvas.style.cursor = 'default';
  icKur(obj);
  obj.anim = true;
  cekmeceSesi();
  const z0 = obj.c.position.z;
  await tween(1000, (k) => { obj.c.position.z = z0 + (0.882 - z0) * k; }, easeOut);
  obj.acik = true; obj.anim = false;
  secili = obj;
  const h = cekmeceKam(obj);
  await yuru(h.pos, h.bak, 1300, false);
  durum = 'cekmece';
  cekKapatBtn.hidden = false;
  ipucuGoster(obj.ozel ? (obj.ozel.tur === 'yardim' ? 'Belgeye tıkla: açılır. Boş bir yere tıklarsan çekmece kapanır.' : obj.ozel.tur === 'ana' ? 'Karanfil dosyası. Kilitli bölümler için yıldız ve iz gerekir.' : 'Bir dosya seç') : 'Bu çekmecedeki dosyalar yıllar önce kapanmış. Kırmızı ya da siyah etiketli çekmecelere bak.');
}

async function cekmeceKapa() {
  if (durum !== 'cekmece' || dosyaAcik || !secili) return;
  durum = 'kapaniyor';
  cekKapatBtn.hidden = true;
  ipucu.hidden = true;
  etiket.hidden = true;
  uzerinde = null;
  await yuru(ODA_KAM.pos, ODA_KAM.bak, 1200, false);
  const obj = secili;
  obj.anim = true;
  cekmeceSesi();
  const z0 = obj.c.position.z;
  await tween(800, (k) => { obj.c.position.z = z0 + (0.362 - z0) * k; }, easeInOut);
  obj.acik = false; obj.anim = false;
  secili = null;
  odayaVar();
}

/* panoya yaklaş: kamera duvara gider, sonra pano penceresi (pano.js) açılır; kapanınca geri döner */
async function panoyaYaklas() {
  if (durum !== 'oda') return;
  durum = 'panoya';
  cekUstunde = null; etiket.hidden = true; ipucu.hidden = true; canvas.style.cursor = 'default';
  odaPanoYenile(true);
  const vf = camera.fov * Math.PI / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect);
  const d = Math.max(1.35, Math.min(3.4, OP_W * 0.62 / Math.tan(hf / 2)));
  await yuru(V(0, 2.0, -ODA_D + 0.1 + d), V(0, 2.05, -ODA_D), 1100, false);
  durum = 'pano';
  if (window.Pano && window.Pano.ac) window.Pano.ac(); else panodanDon();
}
function panodanDon() {
  if (durum !== 'pano') return;
  durum = 'donuyor';
  yuru(ODA_KAM.pos, ODA_KAM.bak, 900, false).then(odayaVar);
}
if (window.Pano) window.Pano.onKapat = panodanDon;

/* yardım çekmeceleri: belge tıklanınca brifing ya da ders penceresi açılır, kapanınca çekmeceye dönülür */
let yardimDosya = null, ogrAcildi = false;
function yardimAc(f, tur) {
  if (!window.Ogretici) return;
  dosyaAcik = true; yardimDosya = f; ogrAcildi = false;
  etiket.hidden = true; ipucu.hidden = true; cekKapatBtn.hidden = true;
  kagitSesi();
  f.userData.cek = true;
  setTimeout(() => {
    try { if (tur === 'brifing') window.Ogretici.brifing(); else window.Ogretici.ac(0); } catch (err) { yardimBitti(); }
  }, reduce ? 0 : 380);
}
function yardimBitti() {
  if (!yardimDosya) return;
  yardimDosya.userData.cek = false; yardimDosya = null; ogrAcildi = false; dosyaAcik = false;
  if (durum === 'cekmece') { ipucuGoster('Belgeye tıkla: açılır. Boş bir yere tıklarsan çekmece kapanır.'); cekKapatBtn.hidden = false; }
}
{
  const ogrKatman = document.getElementById('ogr');
  if (ogrKatman) new MutationObserver(() => {
    if (!ogrKatman.hidden) { ogrAcildi = true; return; }
    if (ogrAcildi) yardimBitti();
  }).observe(ogrKatman, { attributes: true, attributeFilter: ['hidden'] });
}

kapiBtn.addEventListener('click', gir);
atlaBtn.addEventListener('click', atla);
cekKapatBtn.addEventListener('click', cekmeceKapa);
addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (durum === 'yuruyor') atla();
  else if (durum === 'cekmece' && !dosyaAcik && document.getElementById('dava').hidden) cekmeceKapa();
});

/* ---------------- çekmece ve dosya seçimi ---------------- */
const ray = new THREE.Raycaster();
const fare = new THREE.Vector2();
let uzerinde = null;
let dosyaAcik = false;

function isin(e) {
  const r = canvas.getBoundingClientRect();
  fare.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(fare, camera);
}
function sec(e) {
  if (!secili) return null;
  isin(e);
  const hit = ray.intersectObjects(secili.klasorler, true)[0];
  return hit ? hit.object.userData.dosya || hit.object.parent.userData.dosya || null : null;
}
function cekmeceSec(e) {
  isin(e);
  const hit = ray.intersectObjects(cekmeceOnleri, false)[0];
  return hit ? hit.object.userData.cekmece : null;
}

function konumla(e) {
  const w = etiket.offsetWidth || 250, h = etiket.offsetHeight || 100;
  let x = e.clientX + 18, y = e.clientY + 18;
  if (x + w > innerWidth - 8) x = Math.max(8, e.clientX - w - 18);
  if (y + h > innerHeight - 8) y = Math.max(8, innerHeight - 8 - h);
  etiket.style.transform = 'translate(' + x + 'px,' + y + 'px)';
}

function cekmeceEtiket(o, e) {
  if (!o) { etiket.hidden = true; return; }
  if (o.ozel && o.ozel.tur === 'yardim') {
    etiket.innerHTML = '<b>' + o.ozel.etiket + '</b><span>' + o.ozel.alt + '</span><em>İsteğe bağlı. Açmak için tıkla.</em>';
  } else if (o.ozel) {
    const l = o.ozel.klasorler, c = l.filter((k) => cozulmus(k.id)).length;
    const y = l.reduce((t, k) => t + yildizi(k.id), 0);
    etiket.innerHTML = '<b>' + o.ozel.etiket + '</b><span>' + o.ozel.alt + '</span>' +
      '<ul class="et-liste">' + l.map((k) => '<li><span>' + (k.ana ? 'Bölüm ' + k.ana + '. ' : '') + k.ad + '</span><i>' + (k.ana && kilitli(k) ? 'kilitli' : yildizMetni(yildizi(k.id))) + '</i></li>').join('') + '</ul>' +
      '<em>' + l.length + ' dosya, ' + c + ' kapandı, ' + y + '/' + l.length * 5 + ' yıldız. Açmak için tıkla.</em>';
  } else {
    etiket.innerHTML = '<b>' + o.metin[0] + '</b><span>' + o.metin[1] + '</span><em>Kapanmış dosyalar</em>';
  }
  etiket.hidden = false;
  konumla(e);
}

function etiketGoster(f, e) {
  if (!f) { etiket.hidden = true; return; }
  const k = f.userData.klasor;
  const eksik = kilitli(k);
  const y = yildizi(k.id);
  const durumMetni = k.yardim ? 'Açmak için tıkla'
    : k.kapali ? 'Bu dosya kapanmış. Okumak için değil.'
    : !k.id ? 'Bu dosya henüz arşive girmedi'
    : eksik ? 'Kilitli. Gerekenler: ' + eksik.join(', ') + '.'
    : y ? 'Kapandı. Yeniden incelemek için tıkla.' : 'Açmak için tıkla';
  etiket.innerHTML = '<b>' + (k.ana ? 'Karanfil, Bölüm ' + k.ana : k.etiket) + '</b><span>' + k.ad + '</span>' +
    (k.id ? '<span class="et-yildiz" aria-label="' + y + ' yıldız">' + yildizMetni(y) + (k.ana ? '' : ' · ' + DERECE[k.zorluk || 1]) + '</span>' : '') +
    '<em>' + durumMetni + '</em>';
  etiket.hidden = false;
  konumla(e);
}

/* ---------------- koridorda bakınma (sürükle) ve pano ---------------- */
let yaw = 0, yawHedef = 0, panoUstunde = false, tut = null, sonHareket = 0;
const yawSinir = () => (innerWidth / innerHeight < 0.8 ? 0.75 : 0.5);
function panoSec(e) { isin(e); return !!ray.intersectObjects(panoHedefler, false)[0]; }
function panoEtiket(e) {
  etiket.innerHTML = '<b>Pano</b><span>Nasıl oynanır?</span><em>Tıkla: adım adım ders</em>';
  etiket.hidden = false; konumla(e);
}
canvas.addEventListener('pointerdown', (e) => {
  if (durum !== 'bekliyor') return;
  tut = { x: e.clientX, y: e.clientY, yaw0: yawHedef, hareket: 0, id: e.pointerId };
  try { canvas.setPointerCapture(e.pointerId); } catch (_) { /* yok say */ }
});
function tutBirak(e) {
  if (tut && (!e || e.pointerId === tut.id)) {
    sonHareket = tut.hareket; tut = null;
    if (durum === 'bekliyor') canvas.style.cursor = panoUstunde ? 'pointer' : 'default';
    setTimeout(() => { sonHareket = 0; }, 60);
  }
}
canvas.addEventListener('pointerup', tutBirak);
canvas.addEventListener('pointercancel', tutBirak);
function bekleHareket(e) {
  if (tut && e.pointerId === tut.id) {
    const dx = e.clientX - tut.x;
    tut.hareket = Math.max(tut.hareket, Math.abs(dx) + Math.abs(e.clientY - tut.y));
    if (tut.hareket > 8) {
      yawHedef = Math.max(-yawSinir(), Math.min(yawSinir(), tut.yaw0 + dx / innerWidth * 1.4));
      canvas.style.cursor = 'grabbing';
      etiket.hidden = true;
    }
    return;
  }
  if (e.pointerType === 'touch') return;
  const u = panoSec(e);
  panoUstunde = u;
  canvas.style.cursor = u ? 'pointer' : 'default';
  if (u) panoEtiket(e); else etiket.hidden = true;
}

canvas.addEventListener('pointermove', (e) => {
  if (dosyaAcik) return;
  if (durum === 'bekliyor') { bekleHareket(e); return; }
  if (durum === 'oda') {
    const o = cekmeceSec(e);
    cekUstunde = o;
    const p = !o && odaPanoSec(e);
    canvas.style.cursor = o || p ? 'pointer' : 'default';
    if (p) {
      etiket.innerHTML = '<b>Pano</b><span>Hedef, sicil ve kurutulmuş yapraklar</span><em>Yaklaşmak için tıkla</em>';
      etiket.hidden = false; konumla(e);
    } else cekmeceEtiket(o, e);
    return;
  }
  if (durum !== 'cekmece') return;
  const f = sec(e);
  if (f !== uzerinde) {
    uzerinde = f;
    if (f) kagitSesi();
  }
  canvas.style.cursor = f && f.userData.klasor.id ? 'pointer' : 'default';
  etiketGoster(f, e);
});
canvas.addEventListener('pointerleave', () => { uzerinde = null; cekUstunde = null; panoUstunde = false; etiket.hidden = true; });

canvas.addEventListener('click', (e) => {
  if (dosyaAcik) return;
  if (durum === 'bekliyor') {
    if (sonHareket > 8) return;
    if (panoSec(e) && window.Ogretici) { etiket.hidden = true; window.Ogretici.ac(); }
    return;
  }
  if (durum === 'oda') {
    const o = cekmeceSec(e);
    if (o) cekmeceAc(o);
    else if (odaPanoSec(e)) panoyaYaklas();
    return;
  }
  if (durum !== 'cekmece') return;
  const f = sec(e);
  // dosya olmayan herhangi bir yere (çekmeceye, duvara, boşluğa) dokununca çekmece kapanır
  if (!f) { cekmeceKapa(); return; }
  uzerinde = f;
  const k = f.userData.klasor;
  if (k.yardim) { yardimAc(f, k.yardim); return; }
  if (!k.id || kilitli(k)) {
    etiketGoster(f, e);
    f.userData.sars = 1;
    return;
  }
  dosyaAcik = true;
  etiket.hidden = true;
  ipucu.hidden = true;
  cekKapatBtn.hidden = true;
  kagitSesi();
  // dosyayı çekmeceden biraz yukarı çek, sonra büyüteç
  f.userData.cek = true;
  setTimeout(() => {
    renderer.render(scene, camera);
    const goruntu = canvas.toDataURL('image/jpeg', 0.9);
    window.Oyun.dosyaAc(k.id, { x: e.clientX, y: e.clientY }, goruntu);
  }, reduce ? 0 : 520);
});

// oyun ekranından geri dönüş: dosyayı yerine bırak, sahnenin anlık görüntüsünü ver
window.Arsiv = {
  goruntu() {
    dosyalar.forEach((f) => { f.userData.cek = false; f.userData.kalk = 0; f.position.y = f.userData.tabanY; });
    // çözülen dosyaların sekmesi yeşile döner
    dosyalar.forEach((f) => {
      const k = f.userData.klasor;
      if (!k.id) return;
      const c = sekmeDurum(k);
      if (c !== f.userData.cozuldu) { f.userData.cozuldu = c; f.userData.yazi.material = sekmeMat(k); }
    });
    uzerinde = null;
    renderer.render(scene, camera);
    return canvas.toDataURL('image/jpeg', 0.9);
  },
  devam() {
    dosyaAcik = false;
    durdur = false;
    if (durum === 'cekmece') { ipucuGoster('Bir dosya seç'); cekKapatBtn.hidden = false; }
    if (window.HedefKart) window.HedefKart.yenile();
    odaPanoYenile(true);
  },
  durdur() { durdur = true; },
  dosyaNoktasi(id) {
    const f = dosyalar.find((d) => d.userData.klasor.id === id);
    if (!f) return { x: innerWidth / 2, y: innerHeight / 2 };
    const p = new THREE.Vector3();
    f.getWorldPosition(p);
    p.y += 0.1;
    p.project(camera);
    return { x: (p.x + 1) / 2 * innerWidth, y: (1 - p.y) / 2 * innerHeight };
  }
};

/* ---------------- döngü ---------------- */
let durdur = false;
let fpsSay = 0, fpsToplam = 0, fpsSon = performance.now(), fpsDusus = 0;
const saat = new THREE.Clock();
function dongu() {
  requestAnimationFrame(dongu);
  if (durdur) return;
  const t = saat.getElapsedTime();
  // bekleme: hafif nefes
  const nefes = durum === 'bekliyor' && !reduce ? Math.sin(t * 1.1) * 0.012 : 0;
  yaw += (yawHedef - yaw) * (reduce ? 1 : 0.14);
  camera.position.set(kam.pos.x + kam.salla, kam.pos.y + kam.bob + nefes, kam.pos.z);
  let bx = kam.bak.x, bz = kam.bak.z;
  if (Math.abs(yaw) > 0.0005) {
    const fx = kam.bak.x - kam.pos.x, fz = kam.bak.z - kam.pos.z;
    bx = kam.pos.x + fx * Math.cos(yaw) + fz * Math.sin(yaw);
    bz = kam.pos.z - fx * Math.sin(yaw) + fz * Math.cos(yaw);
  }
  camera.lookAt(bx + kam.salla * 0.5, kam.bak.y + nefes * 0.5, bz);

  // pano: öğreticiyi henüz açmadıysan hafifçe nabız atar, üstüne gelince parlar
  if (durum === 'bekliyor') {
    const gor = window.Ogretici && window.Ogretici.goruldu && window.Ogretici.goruldu();
    const hedefP = panoUstunde ? 0.22 : (gor || reduce ? 0 : 0.05 + 0.045 * Math.sin(t * 2.2));
    panoKagitMat.emissiveIntensity += (hedefP - panoKagitMat.emissiveIntensity) * 0.2;
  } else if (panoKagitMat.emissiveIntensity) panoKagitMat.emissiveIntensity = 0;

  // pano: bulunan iz sayısı vb. değişince canlı yenile
  if (durum !== 'bekliyor' && fpsSay % 30 === 0) odaPanoYenile(false);

  // düşük kare hızında çözünürlüğü kademeli azalt
  if (!reduce) {
    fpsSay++; fpsToplam += Math.min(200, performance.now() - fpsSon); fpsSon = performance.now();
    if (fpsSay >= 90) {
      const ort = fpsToplam / fpsSay;
      if (t > 4 && ort > 48 && pixelOran > 0.8 && fpsDusus < 3) {
        pixelOran = Math.max(0.75, pixelOran - 0.3); fpsDusus++;
        renderer.setPixelRatio(pixelOran); renderer.setSize(innerWidth, innerHeight, false);
      }
      fpsSay = 0; fpsToplam = 0;
    }
  }

  // koridordaki eskimiş floresan ara sıra titrer
  if (!reduce && Math.random() < 0.012) {
    korIsik1.isik.intensity = 1.2; korIsik1.tupMat.emissiveIntensity = 0.4;
    setTimeout(() => { korIsik1.isik.intensity = korIsik1.guc; korIsik1.tupMat.emissiveIntensity = 2.2; }, 50 + Math.random() * 90);
  }

  // fareyle üzerine gelinen çekmece hafifçe dışarı çıkar
  cekmeceler.forEach((o) => {
    if (o.anim || o.acik) return;
    const h = o === cekUstunde && durum === 'oda' ? 0.41 : 0.362;
    o.c.position.z += (h - o.c.position.z) * (reduce ? 1 : 0.2);
  });

  // dosyaların kalkması
  dosyalar.forEach((f) => {
    const ud = f.userData;
    const hedef = ud.cek ? 0.2 : (f === uzerinde && durum === 'cekmece' ? (ud.klasor.id ? 0.07 : 0.03) : 0);
    ud.kalk += (hedef - ud.kalk) * (reduce ? 1 : 0.16);
    let sars = 0;
    if (ud.sars) { ud.sars -= 0.04; sars = Math.sin(ud.sars * 30) * 0.008 * ud.sars; if (ud.sars <= 0) ud.sars = 0; }
    f.position.y = ud.tabanY + ud.kalk;
    f.position.x = sars;
  });

  renderer.render(scene, camera);
}

/* ---------------- yükleme ---------------- */
ilerle(0.85, 'Işıklar kontrol ediliyor');
Promise.resolve().then(() => {
  renderer.compile(scene, camera);
  ilerle(1, 'Hazır');
  window.__arsivHazir = true;
  dongu();
  setTimeout(() => {
    yukleme.classList.add('bitti');
    let girildi = false;
    try { girildi = sessionStorage.getItem('arsiv-girildi') === '1'; } catch (e) { /* yok say */ }
    if (girildi) { atlaBtn.hidden = true; kapiBtn.querySelector('span').textContent = 'Kapıyı aç'; }
    kapiBtn.classList.remove('gizli');
    girisArayuzu(true);
    { const yb = document.querySelector('.yedek-giris'); if (yb) yb.remove(); } // yavaş yüklemede çıkan yedek düğme
    if (!dokunmatik) kapiBtn.focus({ preventScroll: true });
  }, reduce ? 0 : 450);
});
})();
