/*
 * Soğuk Okuma: dava ekranı.
 * Belgeler, itiraz ve çelişki, şifreli kasa, dedektif defteri, savcılık raporu
 * ve arşivden dosyaya büyüteç geçişi.
 */
(function () {
  'use strict';

  var DAV = window.DAVALAR || [];
  // Sorgu tutanaklarındaki (1), (2) numaraları, kimin yalan söylediğini belli ettiği için gösterilmez
  // Bulmaca ve kasa deneme hakları: kolay dosyada geniş, zor dosyada dar (belgede 'hak' yazılıysa o geçerli)
  DAV.forEach(function (d) { var h = d.ana ? 4 : ({ 1: 6, 2: 5, 3: 4 }[d.zorluk] || 5); d.belgeler.forEach(function (b) { if ((b.tur === 'bulmaca' || b.tur === 'kasa') && !b.hak) b.hak = b.tur === 'kasa' ? h + 3 : h; }); });
  // (1)/(2) eki hiçbir durumda gösterilmez: "2. görüşme" yazısı çelişki olduğunu ele verir
  DAV.forEach(function (d) {
    d.belgeler.forEach(function (b) {
      if (b.tur !== 'sorgu' || typeof b.ad !== 'string') return;
      b.ad = b.ad.replace(/\s*\(\d\)\s*$/, '');
    });
  });
  var KEY = 'arsiv-kayit-1';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, r) { return (r || document).querySelector(s); }

  var caseEl = $('#dava'), modal = $('#modal'), modalIc = $('#modal-ic');
  var selBtn = $('#secim-btn'), duyuru = $('#duyuru');

  /* ---------- kayıt ---------- */
  function nesneMi(x) { return x !== null && typeof x === 'object' && !Array.isArray(x); }
  // Depodaki kayıt: nesne değilse ya da çözülemezse bozuk yedeğe kopyalanır, temiz başlangıca düşülür
  var kayit = (function () {
    var ham = null;
    try { ham = localStorage.getItem(KEY); } catch (e) { return {}; }
    if (ham == null || ham === '') return {};
    var k = null;
    try { k = JSON.parse(ham); } catch (e) { k = null; }
    if (!nesneMi(k)) {
      try { localStorage.setItem(KEY + '-bozuk', ham); } catch (e) { /* yedek yazılamadı */ }
      window.ARSIV_KAYIT_BOZUK = true;
      return {};
    }
    if (k._kariyer !== undefined && !nesneMi(k._kariyer)) { delete k._kariyer; window.ARSIV_KAYIT_BOZUK = true; }
    return k;
  })();
  var sifirlanan = {};
  var DIZI_ALAN = ['acik', 'yeniler', 'celiski', 'denenen', 'kirpi'];
  // Diğer sekmenin yazdıklarını koruyarak yaz: yıldız/iz/itibar gibi alanlarda büyük olan kalır
  function birlestir(depo, bellek) {
    if (!nesneMi(depo)) return;
    var kd = depo._kariyer, kb = bellek._kariyer;
    if (nesneMi(kd) && nesneMi(kb)) {
      ['enIyi', 'iz', 'gorulen'].forEach(function (a) {
        var x = kd[a]; if (!nesneMi(x)) return;
        kb[a] = nesneMi(kb[a]) ? kb[a] : {};
        Object.keys(x).forEach(function (id) {
          var u = x[id], v = kb[a][id];
          if (v === undefined) kb[a][id] = u;
          else if (a === 'enIyi' && nesneMi(u) && nesneMi(v)) {
            if ((u.y || 0) > (v.y || 0)) v.y = u.y;
            v.b = (v.b || []).map(function (z, i) { return z || !!(u.b && u.b[i]); });
          } else if (a === 'iz' && typeof u === 'number' && typeof v === 'number') kb[a][id] = Math.min(u, v);
        });
      });
      if ((kd.uyari || 0) > (kb.uyari || 0)) kb.uyari = kd.uyari;
    } else if (nesneMi(kd) && kb === undefined) bellek._kariyer = kd;
    Object.keys(depo).forEach(function (id) {
      if (id.charAt(0) === '_' || sifirlanan[id]) return;
      var u = depo[id], v = bellek[id];
      if (!nesneMi(u)) return;
      if (!nesneMi(v)) { bellek[id] = u; return; }
      if (u.cozuldu && !v.cozuldu) { bellek[id] = u; return; }
      (u.acik || []).forEach(function (x) { if (v.acik && v.acik.indexOf(x) === -1) v.acik.push(x); });
      (u.celiski || []).forEach(function (x) { if (v.celiski && v.celiski.indexOf(x) === -1) v.celiski.push(x); });
      if (u.kilit && nesneMi(u.kilit)) { v.kilit = v.kilit || {}; Object.keys(u.kilit).forEach(function (q) { if (u.kilit[q]) v.kilit[q] = u.kilit[q]; }); }
    });
  }
  function yaz() {
    try {
      var h = localStorage.getItem(KEY);
      if (h) { try { birlestir(JSON.parse(h), kayit); } catch (e) { /* depo bozuk: üstüne yaz */ } }
      localStorage.setItem(KEY, JSON.stringify(kayit));
    } catch (e) { /* kayıt yok, oyun sürer */ }
  }
  if (window.KARIYER) window.KARIYER.bagla(kayit, yaz);
  function durum(d) {
    var sablon = {
      acik: d.belgeler.filter(function (b) { return !b.kilitli; }).map(function (b) { return b.id; }),
      yeniler: [], celiski: [], denenen: [], itibar: 5, kirpi: [], notum: '', sup: {},
      kasa: false, deneme: 0, cozuldu: false, brifing: false, son: null
    };
    if (!nesneMi(kayit[d.id])) kayit[d.id] = sablon;
    var st = kayit[d.id];
    Object.keys(sablon).forEach(function (a) { if (st[a] === undefined || st[a] === null) st[a] = sablon[a]; });
    DIZI_ALAN.forEach(function (a) { if (!Array.isArray(st[a])) st[a] = sablon[a]; });
    if (!nesneMi(st.sup)) st.sup = {};
    if (typeof st.itibar !== 'number' || isNaN(st.itibar)) st.itibar = 5;
    if (typeof st.notum !== 'string') st.notum = '';
    if (window.GORSEL) window.GORSEL.kayitUyar(d, st);
    return st;
  }

  /* ---------- yardımcılar ---------- */
  // Ana hikâyedeki Karanfil notları için: {{defter}}, {{sonDosya}}, {{izSayisi}}
  function defterCumlesi() {
    var adaylar = [];
    Object.keys(kayit).forEach(function (id) {
      var st = kayit[id];
      if (!st || id.charAt(0) === '_') return;
      String(st.notum || '').split(/[\n.!?]+/).forEach(function (c) { c = c.trim(); if (c.length >= 8 && c.length <= 110) adaylar.push(c); });
      (st.kirpi || []).forEach(function (k) { var c = String(k.t || '').trim(); if (c.length >= 8 && c.length <= 110) adaylar.push(c); });
    });
    if (!adaylar.length) return 'Saatlere bak. Herkes saatlerde yalan söylüyor.';
    return adaylar[adaylar.length - 1];
  }
  function dinamik(t) {
    if (t.indexOf('{{') === -1) return t;
    return t.replace(/\{\{defter\}\}/g, function () { return defterCumlesi(); })
      .replace(/\{\{sonDosya\}\}/g, function () {
        var id = window.KARIYER && window.KARIYER.sonDosya();
        var d = id && DAV.filter(function (x) { return x.id === id; })[0];
        return d ? d.baslik : 'Son dosya';
      })
      .replace(/\{\{izSayisi\}\}/g, function () { return String(window.KARIYER ? window.KARIYER.izler().length : 0); });
  }
  function esc(s) {
    return dinamik(String(s == null ? '' : s)).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, reduce ? 0 : ms); }); }
  function tween(ms, ease, fn) {
    return new Promise(function (done) {
      if (reduce) { fn(1); done(); return; }
      var t0 = null;
      function f(t) {
        if (t0 === null) t0 = t;
        var k = Math.min(1, (t - t0) / ms);
        fn(ease(k));
        if (k < 1) requestAnimationFrame(f); else done();
      }
      requestAnimationFrame(f);
    });
  }
  var easeInOut = function (k) { return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
  var easeIn = function (k) { return k * k * (2.2 * k - 1.2 * k * k); };
  var spring = function (k) { var c = 1.7; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };

  var aktif = null;          // { d, st }
  var secim = { ifade: null, kanit: null };
  var sekme = 'notlar';
  var sonCevap = null;
  var kasaHane = [0, 0, 0, 0];
  var busy = false;

  function belge(id) { return aktif.d.belgeler.filter(function (b) { return b.id === id; })[0]; }
  function buyukHarf(t) { return t.charAt(0).toLocaleUpperCase('tr') + t.slice(1); }
  function kisiAdi(b) { return b.kisi || ''; }

  /* ---------- çelişki veri biçimi: tek değer ya da alternatifler ----------
     ifade: 'id' | ['id1','id2']   kanit: 'belge' | ['belgeA','belgeB']
     satir: 'r3' | ['r3','s2'] | { belgeA: 'r3', belgeB: ['s1','s2'] }  (nesne: kanıt başına satır) */
  function liste(x) { return x == null ? [] : [].concat(x); }
  function cIfade(c) { return liste(c.ifade); }
  function cKanit(c) { return liste(c.kanit); }
  function cSatir(c, kid) {
    var s = c.satir;
    if (s == null) return null;
    if (typeof s === 'object' && !Array.isArray(s)) return s[kid] == null ? null : liste(s[kid]);
    return liste(s);
  }
  function satirUyar(c, kid, k) { var s = cSatir(c, kid); return s === null || s.indexOf(k) !== -1; }
  function ifadeBelgesi(id) {
    return aktif.d.belgeler.filter(function (b) { return b.tur === 'sorgu' && b.satirlar.some(function (r) { return r.id === id; }); })[0];
  }
  function ifadeKisisi(id) { var b = ifadeBelgesi(id); return b ? (b.kisi || b.id) : null; }
  function celiskiKisisi(c) { return ifadeKisisi(cIfade(c)[0]); }

  /* ---------- simgeler, vesikalıklar, bildirim ---------- */
  function svg(ic, vb) { return '<svg viewBox="' + (vb || '0 0 16 16') + '" aria-hidden="true" focusable="false">' + ic + '</svg>'; }
  var CIZGI = 'fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"';
  var TUR_IKON = {
    rapor: svg('<path ' + CIZGI + ' d="M4 1.5h5.5L12.5 4.5v10h-8.5z M9.5 1.5v3h3 M6 8h4.5 M6 10.5h4.5 M6 13h3"/>'),
    tablo: svg('<path ' + CIZGI + ' d="M2.5 3h11v10h-11z M2.5 6.5h11 M2.5 9.8h11 M6.5 3v10"/>'),
    el: svg('<path ' + CIZGI + ' d="M3 13.5l1-3.5 7.5-7.5 2.5 2.5-7.5 7.5z M10 4l2.5 2.5"/>'),
    fis: svg('<path ' + CIZGI + ' d="M4 1.5h8v13l-1.3-1-1.4 1-1.3-1-1.3 1-1.4-1-1.3 1z M6 5h4 M6 7.5h4 M6 10h2.5"/>'),
    sorgu: svg('<path ' + CIZGI + ' d="M2 3.5h12v7H8l-3 2.5v-2.5H2z M5 6.5h6 M5 8.5h3.5"/>'),
    kasa: svg('<path ' + CIZGI + ' d="M2 2.5h12v11H2z"/><circle cx="8" cy="8" r="2.6" ' + CIZGI + '/><path ' + CIZGI + ' d="M8 5.4v1 M8 9.6v1 M5.4 8h1 M9.6 8h1"/>'),
    bulmaca: svg('<circle cx="6.5" cy="6.5" r="4" ' + CIZGI + '/><path ' + CIZGI + ' d="M9.5 9.5l4.5 4.5"/>')
  };
  var OK_SOL = svg('<path ' + CIZGI + ' d="M10 3L5 8l5 5"/>');
  var OK_SAG = svg('<path ' + CIZGI + ' d="M6 3l5 5-5 5"/>');

  // Şüpheli vesikalıkları: boy çizelgesi önünde silüet
  var SAC = {
    defne: '<path d="M31 46 C28 18 72 18 69 46 L73 92 L63 90 L64 56 C58 42 42 42 36 56 L37 90 L27 92 Z" fill="#14110f"/>',
    nermin: '<circle cx="50" cy="19" r="9" fill="#14110f"/><path d="M32 42 C31 22 69 22 68 42 C62 33 38 33 32 42 Z" fill="#14110f"/>',
    kaan: '<path d="M31 40 C29 17 71 15 69 40 C66 31 61 35 57 28 C52 34 45 27 41 33 C38 29 34 34 31 40 Z" fill="#14110f"/>',
    husnu: '<path d="M33 38 C36 27 64 27 67 38 C60 33 40 33 33 38 Z" fill="#14110f"/><circle cx="43" cy="46" r="5" fill="none" stroke="#8d8778" stroke-width="1.6"/><circle cx="57" cy="46" r="5" fill="none" stroke="#8d8778" stroke-width="1.6"/><path d="M48 46h4" stroke="#8d8778" stroke-width="1.6"/><path d="M42 60 C46 57 54 57 58 60" stroke="#14110f" stroke-width="3" fill="none"/>'
  };
  // Diğer şüpheliler için parçalardan kurulan silüetler: saç biçimi + renk + aksesuar
  (function () {
    var P = {
      uzun: 'M31 46 C28 18 72 18 69 46 L73 92 L63 90 L64 56 C58 42 42 42 36 56 L37 90 L27 92 Z',
      omuz: 'M31 46 C28 18 72 18 69 46 L71 72 L64 70 L64 54 C58 40 42 40 36 54 L36 70 L29 72 Z',
      topuz: 'M32 42 C31 22 69 22 68 42 C62 33 38 33 32 42 Z M50 10 a9 9 0 1 0 .1 0 Z',
      kisa: 'M32 42 C30 20 70 20 68 42 C64 32 36 32 32 42 Z',
      yan: 'M31 44 C29 19 71 18 69 42 C62 30 50 34 44 28 C40 33 34 36 31 44 Z',
      daginik: 'M31 40 C29 17 71 15 69 40 C66 31 61 35 57 28 C52 34 45 27 41 33 C38 29 34 34 31 40 Z',
      at: 'M32 42 C30 20 70 20 68 42 C64 32 36 32 32 42 Z M66 32 C82 40 80 70 71 80 C73 63 71 49 64 40 Z',
      seyrek: 'M33 38 C36 27 64 27 67 38 C60 33 40 33 33 38 Z',
      geri: 'M32 40 C31 21 69 21 68 40 C63 27 37 27 32 40 Z'
    };
    var EK = {
      gozluk: '<circle cx="43" cy="46" r="5" fill="none" stroke="#8d8778" stroke-width="1.6"/><circle cx="57" cy="46" r="5" fill="none" stroke="#8d8778" stroke-width="1.6"/><path d="M48 46h4" stroke="#8d8778" stroke-width="1.6"/>',
      biyik: '<path d="M42 59 C46 56 54 56 58 59 C54 62 46 62 42 59 Z" fill="#14110f"/>',
      sakal: '<path d="M34 52 C35 72 45 71 50 71 C55 71 65 72 66 52 C62 64 38 64 34 52 Z" fill="#14110f"/>',
      kirliSakal: '<path d="M35 54 C37 70 46 69 50 69 C54 69 63 70 65 54 C61 64 39 64 35 54 Z" fill="#14110f" opacity=".45"/>',
      kupe: '<circle cx="33" cy="54" r="1.8" fill="#b5ab95"/><circle cx="67" cy="54" r="1.8" fill="#b5ab95"/>',
      kravat: '<path d="M47 86 L53 86 L55 104 L50 110 L45 104 Z" fill="#4a423a"/>'
    };
    var KOYU = '#14110f', KUL = '#8d8778', KUMRAL = '#3a2a1e';
    function f(tip, renk) { var e = ''; for (var i = 2; i < arguments.length; i++) e += EK[arguments[i]]; return '<path d="' + P[tip] + '" fill="' + renk + '"/>' + e; }
    var L = {
      ece: f('at', KOYU), levent: f('yan', KOYU, 'kravat'), gonul: f('omuz', KUL, 'kupe'), riza: f('seyrek', KUL, 'biyik'),
      selda: f('omuz', KUMRAL), murat: f('kisa', KOYU, 'kirliSakal'), aylin: f('uzun', KUMRAL, 'kupe'), hasan: f('seyrek', KUL, 'biyik'),
      nilay: f('topuz', KOYU, 'kupe'), kerem: f('daginik', KUMRAL, 'gozluk'), melek: f('omuz', KOYU), dogan: f('geri', KUL, 'sakal'),
      suna: f('uzun', KOYU), bora: f('daginik', KOYU, 'kirliSakal'), halit: f('geri', KUL, 'gozluk', 'kravat'), peri: f('at', KUMRAL, 'kupe'),
      ferhat: f('yan', KOYU, 'kravat'), gizem: f('at', '#6b5a3e'), nuri: f('seyrek', KUL, 'gozluk', 'biyik'), tulay: f('omuz', KOYU, 'gozluk'),
      emre: f('kisa', KOYU, 'kirliSakal'), cem: f('geri', KUMRAL, 'gozluk'), remzi: f('seyrek', KUL, 'biyik'), selin: f('omuz', KUMRAL, 'kupe'),
      okan: f('geri', KOYU, 'kravat'), deniz: f('daginik', KOYU, 'kirliSakal'), sule: f('topuz', KUMRAL, 'kupe'), mahmut: f('seyrek', KUL, 'sakal'),
      selami: f('yan', KUL, 'gozluk', 'kravat'), kazim: f('seyrek', KUL, 'biyik', 'kravat'), elif: f('uzun', KOYU), tolga: f('kisa', KOYU, 'sakal'),
      hayri: f('geri', KUL, 'gozluk'), bal: f('kisa', KUL, 'biyik', 'kravat'), nur: f('omuz', KOYU, 'kupe'), 'sinan-erol': f('yan', KOYU, 'kravat'), muzeyyen: f('topuz', KUL, 'gozluk'), sakir: f('seyrek', KUL, 'biyik'),
      ahmet: f('geri', KUL, 'biyik', 'kravat'), nevzat: f('daginik', KOYU, 'biyik'), kemal: f('seyrek', KOYU, 'biyik', 'kravat'), saadet: f('topuz', KOYU)
    };
    Object.keys(L).forEach(function (id) { if (!SAC[id]) SAC[id] = L[id]; });
    // Tanımsız şüpheliler için kimlikten türetilen kalıcı bir silüet
    var TIP = ['uzun', 'omuz', 'topuz', 'kisa', 'yan', 'daginik', 'at', 'seyrek', 'geri'];
    var RENKLER = [KOYU, KOYU, KUMRAL, KUL];
    var EKLER_L = [[], [], ['gozluk'], ['biyik'], ['kupe'], ['kirliSakal'], ['kravat'], ['gozluk', 'kravat']];
    SAC._turet = function (id) {
      var h = 0; for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
      var tip = TIP[h % TIP.length], renk = RENKLER[(h >>> 4) % RENKLER.length], ek = EKLER_L[(h >>> 8) % EKLER_L.length];
      return f.apply(null, [tip, renk].concat(ek));
    };
  })();
  function vesikalik(s, buyuk) {
    var olcek = '';
    for (var y = 10; y < 120; y += 10) olcek += '<path d="M0 ' + y + 'h' + (y % 20 ? 6 : 12) + '" stroke="#7d776b" stroke-width=".8"/>';
    return '<figure class="vesika' + (buyuk ? ' buyuk' : '') + '" aria-hidden="true">' +
      '<svg viewBox="0 0 100 120">' +
      '<rect width="100" height="120" fill="#cfc8b6"/>' + olcek +
      '<path d="M10 120 C12 93 30 84 50 84 C70 84 88 93 90 120 Z" fill="#25211d"/>' +
      '<rect x="43" y="64" width="14" height="22" fill="#25211d"/>' +
      '<ellipse cx="50" cy="48" rx="17" ry="21" fill="#4a423a"/>' +
      (SAC[s.id] || (SAC._turet ? SAC._turet(s.id) : '')) +
      '</svg><figcaption>' + esc(s.ad.split(' ')[0].charAt(0) + '. ' + s.ad.split(' ').slice(1).join(' ')) + '</figcaption></figure>';
  }

  function bildirim(metin, tur) {
    var t = document.createElement('div');
    t.className = 'not-kagidi ' + (tur || '');
    t.setAttribute('role', 'status');
    t.textContent = metin;
    document.body.appendChild(t);
    var raf = window.requestAnimationFrame || function (f) { setTimeout(f, 16); };
    raf(function () { t.classList.add('gor'); });
    setTimeout(function () { t.classList.remove('gor'); setTimeout(function () { t.remove(); }, 500); }, 4200);
  }

  // belgeye ataş, mühür ve sayfa altı ekler
  var MUHUR = { rapor: 'Aslı gibidir', sorgu: 'Gizli', tablo: 'Delil', el: 'Delil' };
  function suslu(h, b) {
    if (h.indexOf('<article') !== 0) return h;
    var i = h.indexOf('>') + 1;
    var ust = '<span class="atas" aria-hidden="true"></span>' +
      (MUHUR[b.tur] && !b.daktilo ? '<span class="muhur-kucuk" aria-hidden="true">' + MUHUR[b.tur] + '</span>' : '');
    var alt = b.tur === 'fis' ? '' : '<footer class="sayfa-alti">' + esc(aktif.d.no) + '. ' + esc(b.grup) + '. Sayfa 1/1</footer>';
    return h.slice(0, i) + ust + h.slice(i).replace(/<\/article>$/, alt + '</article>');
  }

  function siraliBelgeler() {
    var st = aktif.st, l = [];
    gruplar().forEach(function (g) {
      aktif.d.belgeler.forEach(function (b) { if (b.grup === g && st.acik.indexOf(b.id) !== -1) l.push(b.id); });
    });
    return l;
  }

  // Dosya başlığında beşinci yıldız göstergesi: karanfil izi (var/bulundu) ya da tam açıklama
  function izPill(d, st) {
    if (d.iz) {
      if (window.KARIYER && window.KARIYER.izBulundu(d.id)) return '<span class="iz-pill bulundu" title="Karanfil izini buldun; panoya iliştirildi."><b>Karanfil izi</b> bulundu</span>';
      return '<button type="button" class="iz-pill" data-act="izbilgi" title="Bu dosyada gizli bir karanfil izi var. Nasıl aranır?"><b>Karanfil izi</b> var, bulunmadı <i>?</i></button>';
    }
    if (d.rapor && d.rapor.ekSorular && d.rapor.ekSorular.length) {
      if (st.tamAciklama) return '<span class="iz-pill bulundu"><b>Tam açıklama</b> tamam</span>';
      return '<button type="button" class="iz-pill" data-act="izbilgi" title="Beşinci yıldız şartı nedir?"><b>★5</b> tam açıklama <i>?</i></button>';
    }
    return '';
  }

  function ilerlemeYenile() {
    var el = $('#ilerleme', caseEl);
    if (!el) return;
    var st = aktif.st, d = aktif.d, okunan = (st.okunan || []).filter(function (id) { return st.acik.indexOf(id) !== -1; }).length;
    el.innerHTML = '<span class="il-belge" title="Açılan belge sayısı ve dosyadaki toplam belge"><b>' + st.acik.length + '</b> belge açık · toplam <b>' + d.belgeler.length + '</b></span>' +
      '<span title="Okuduğun belgeler (şu an açık olanlar içinde)."><b>' + okunan + '/' + st.acik.length + '</b> okundu</span>' +
      '<span title="Bulduğun çelişkiler"><b>' + st.celiski.length + '/' + d.celiskiler.length + '</b> çelişki</span>' +
      (function () {
        var k = d.belgeler.filter(function (b) { return kilitTuru(b) && st.acik.indexOf(b.id) !== -1; });
        if (!k.length) return '';
        return '<span title="Açılan kilitler ve çözülen bulmacalar"><b>' + k.filter(kilitAcik).length + '/' + k.length + '</b> kilit</span>';
      })() + izPill(d, st);
  }

  /* =========================================================
     ÇİZİM
     ========================================================= */
  // Belge grupları davanın kendi belge sırasından çıkar
  function gruplar() {
    var l = [];
    aktif.d.belgeler.forEach(function (b) { if (l.indexOf(b.grup) === -1) l.push(b.grup); });
    // sorgular her zaman en sonda
    var i = l.indexOf('Sorgular');
    if (i !== -1) { l.splice(i, 1); l.push('Sorgular'); }
    return l;
  }
  function kilitAcik(b) { return !!((aktif.st.kilit && aktif.st.kilit[b.id]) || (b.id === 'kasa' && aktif.st.kasa)); }
  function kilitTuru(b) { return b.tur === 'kasa' || b.tur === 'bulmaca'; }

  function itibarHTML() {
    var h = '<span>İtibar</span>';
    for (var i = 0; i < 5; i++) h += '<i class="' + (i < aktif.st.itibar ? 'dolu' : '') + '"></i>';
    return h;
  }

  function ciz() {
    var d = aktif.d;
    caseEl.innerHTML =
      '<header class="bar">' +
      '<button type="button" class="bar-back" data-act="geri">Arşive dön</button>' +
      '<div class="bar-title"><small>' + esc(d.no) + '</small><h1 tabindex="-1">' + esc(d.baslik) + '</h1></div>' +
      '<div class="bar-right">' +
      (aktif.st.tavan ? '<span class="gozetim-damga" title="Bu oynayışta yıldız tavanı düştü">Gözetim altında</span>' : '') +
      '<span class="itibar" id="itibar" title="Yanlış çelişki ve yanlış rapor itibarını düşürür. Sıfıra düşerse dosya gözetim altına girer.">' + itibarHTML() + '</span>' +
      (aktif.st.cozuldu ? '' : '<button type="button" class="bar-ipucu" data-act="ipucu" title="Komiser Bal’a danış. Kademeli ipucu: ilk ikisi bedava, açık olanlar itibar yüksekken 1 puana mal olur; itibarın düşükken hep bedava.">İpucu</button>') +
      '<button type="button" class="bar-report" data-act="rapor">' + (aktif.st.cozuldu ? 'Dosya kapandı' : 'Savcıya rapor yaz') + '</button></div>' +
      '</header>' +
      '<div class="cols">' +
      '<aside class="index" aria-label="Dosya içeriği"><h2>Dosya içeriği</h2><div class="ilerleme" id="ilerleme"></div><nav id="liste"></nav></aside>' +
      '<main class="viewer" id="viewer"></main>' +
      '<aside class="notebook" aria-label="Dedektif defteri"><div class="tabs" id="tabs"></div><div class="nb-page" id="nb"></div></aside>' +
      '</div>';
    listeCiz();
    belgeAc(aktif.st.son || 'olay', true);
    defterCiz();
  }

  function listeCiz() {
    var st = aktif.st, h = '';
    gruplar().forEach(function (g) {
      var bs = aktif.d.belgeler.filter(function (b) { return b.grup === g && st.acik.indexOf(b.id) !== -1; });
      if (!bs.length) return;
      h += '<h3>' + esc(g) + '</h3>';
      bs.forEach(function (b) {
        var okundu = (st.okunan || []).indexOf(b.id) !== -1;
        var ek = st.yeniler.indexOf(b.id) !== -1 ? '<span class="yeni">yeni</span>'
          : (kilitTuru(b) && !kilitAcik(b) ? '<span class="kilit">' + (b.tur === 'kasa' ? 'şifreli' : 'bulmaca') + '</span>'
          : (!okundu ? '<span class="okunmadi" title="Henüz okunmadı"></span>' : ''));
        h += '<button type="button" class="doc-btn' + (st.son === b.id ? ' aktif' : '') + (okundu ? ' okundu' : '') + '" data-act="ac" data-doc="' + b.id + '">' +
          '<span class="tur">' + (TUR_IKON[b.tur] || (window.GORSEL ? window.GORSEL.ikon(b.tur) : '') || '') + '</span><span class="ad">' + esc(b.ad) + '</span>' + ek + '</button>';
      });
    });
    $('#liste', caseEl).innerHTML = h;
    ilerlemeYenile();
    var akt = $('#liste .doc-btn.aktif', caseEl);
    if (akt && window.matchMedia('(max-width: 860px)').matches) akt.scrollIntoView({ inline: 'center', block: 'nearest' });
  }

  function kurum(b) {
    if (b.tur === 'sorgu') return 'Asayiş Şube, Cinayet Büro. Sorgu tutanağı';
    if (b.grup === 'Şüphelilerden') return 'Şüphelinin teslim ettiği belge';
    return 'Asayiş Şube, Cinayet Büro';
  }

  // Satır anahtarı: kanıt olarak sunulan belgede oyuncu yalanlayan satırı işaretler
  function sk(b, k) {
    if (secim.kanit !== b.id) return ' data-s="' + k + '"';
    return ' data-s="' + k + '" data-sec="1"' + (secim.satir === k ? ' data-secili="1"' : '');
  }
  function kagitHTML(b) {
    var st = aktif.st, h = '';
    if (b.tur === 'rapor') {
      h = '<article class="paper"><div class="p-head"><p class="kurum">' + kurum(b) + '</p><h2>' + esc(b.ad) + '</h2></div>';
      if (b.alanlar) h += '<dl class="alanlar">' + b.alanlar.map(function (a, i) { return '<dt>' + esc(a[0]) + '</dt><dd' + sk(b, 'a' + i) + '>' + esc(a[1]) + '</dd>'; }).join('') + '</dl>';
      h += '<div class="metin">' + b.metin.map(function (p, i) { return '<p' + sk(b, 'm' + i) + '>' + esc(p) + '</p>'; }).join('') + '</div></article>';
    } else if (b.tur === 'tablo') {
      h = '<article class="paper"><div class="p-head"><p class="kurum">' + kurum(b) + '</p><h2>' + esc(b.ad) + '</h2></div>' +
        (b.aciklama ? '<p class="aciklama">' + esc(b.aciklama) + '</p>' : '') +
        '<table class="kayit"><thead><tr>' + b.sutunlar.map(function (s) { return '<th>' + esc(s) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        b.satirlar.map(function (r, i) { return '<tr' + sk(b, 'r' + i) + '>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') +
        '</tbody></table></article>';
    } else if (b.tur === 'el') {
      if (b.daktilo) {
        h = '<article class="paper daktilo"><div class="p-head"><p class="kurum">' + kurum(b) + '</p><h2>' + esc(b.ad) + '</h2></div><div class="metin">' +
          b.satirlar.map(function (s, i) { return '<p' + sk(b, 's' + i) + '>' + esc(s.t) + '</p>'; }).join('') + '</div></article>';
      } else {
        h = '<article class="paper el" aria-label="' + esc(b.ad) + '">' + b.satirlar.map(function (s, i) {
          return '<p class="satir"' + sk(b, 's' + i) + '>' + (s.titrek ? '<span class="titrek">' + esc(s.t) + '</span>' : esc(s.t)) + '</p>';
        }).join('') + '</article>';
      }
    } else if (b.tur === 'fis') {
      h = '<article class="paper fis">' + b.satirlar.map(function (s, i) { return '<p class="' + (i ? '' : 'ilk') + '"' + sk(b, 's' + i) + '>' + esc(s) + '</p>'; }).join('') + '</article>';
    } else if (b.tur === 'sorgu') {
      h = '<article class="paper sorgu"><div class="p-head"><p class="kurum">' + kurum(b) + '</p><h2>' + esc(b.ad) + '</h2></div>' + (window.GORSEL ? window.GORSEL.portreHTML(b, aktif.d) : '');
      b.satirlar.forEach(function (s, i) {
        if (s.k === 'S') h += '<p class="satir s"' + sk(b, 's' + i) + '>' + esc(s.t) + '</p>';
        else if (s.k === 'G') h += '<p class="satir g"' + sk(b, 's' + i) + '>' + esc(s.t) + '</p>';
        else {
          var sec = secim.ifade && secim.ifade.id === s.id;
          h += '<p class="satir c' + (sec ? ' itiraz' : '') + '" data-id="' + s.id + '"' + sk(b, s.id) + '><span class="kim">' + esc(kisiAdi(b)) + ': </span>' +
            '<span class="cumle">' + esc(s.t) + '</span>' +
            '<button type="button" class="itiraz-btn" data-act="itiraz" data-doc="' + b.id + '" data-id="' + s.id + '">' + (sec ? 'İtiraz edildi (geri al)' : 'İtiraz et') + '</button></p>';
        }
      });
      h += '</article>';
    } else if (b.tur === 'bulmaca') {
      h = kilitAcik(b) ? window.BULMACA.cozuldu(b, st.bulmaca && st.bulmaca[b.id]) + '<p class="bl-ac">' + b.acar.map(function (a) { return '<button type="button" class="sun-btn" data-act="ac" data-doc="' + a + '">' + esc(belge(a).ad) + '</button>'; }).join(' ') + '</p>'
        : '<div id="bl-kok"></div>';
    } else if (b.tur === 'kasa') {
      if (kilitAcik(b)) {
        h = '<div class="kasa-wrap"><div class="kasa acildi" aria-hidden="true"></div>' +
          '<p class="kasa-not">' + esc(buyukHarf(b.kisa || 'kasa')) + ' açık. İçindekiler tutanağa geçirildi.</p>' +
          '<p style="margin-top:12px"><button type="button" class="sun-btn" data-act="ac" data-doc="' + b.acar[0] + '">' + esc(belge(b.acar[0]).ad) + '</button></p></div>';
      } else {
        h = '<div class="kasa-wrap"><p class="kasa-not">' + esc(b.aciklama) + '</p>' +
          '<div class="kasa" id="kasa"><div><div class="carklar">' + kasaHane.map(function (n, i) {
            return '<div class="cark"><button type="button" data-act="cark" data-i="' + i + '" data-y="1" aria-label="' + (i + 1) + '. hane artır">▲</button>' +
              '<output aria-live="polite" aria-label="' + (i + 1) + '. hane">' + n + '</output>' +
              '<button type="button" data-act="cark" data-i="' + i + '" data-y="-1" aria-label="' + (i + 1) + '. hane azalt">▼</button></div>';
          }).join('') + '</div>' +
          '<button type="button" class="kasa-kol" data-act="kasa">Çevir</button></div></div>' +
          '<p class="kasa-not" id="kasa-not">Klavyeyle de girebilirsin: kilide tıkla, rakamları yaz.</p></div>';
      }
    } else if (window.GORSEL) {
      h = window.GORSEL.belgeHTML(b, aktif.d);
    }
    return h;
  }

  function belgeAc(id, ilk) {
    var st = aktif.st;
    if (st.acik.indexOf(id) === -1) id = st.acik[0];
    var b = belge(id);
    st.son = id;
    var y = st.yeniler.indexOf(id);
    if (y !== -1) st.yeniler.splice(y, 1);
    st.okunan = st.okunan || [];
    if (st.okunan.indexOf(id) === -1) st.okunan.push(id);
    yaz();
    var sunuldu = secim.kanit === id;
    var sira = siraliBelgeler(), no = sira.indexOf(id);
    var gez = '<div class="gez"><button type="button" class="gez-btn" data-act="ac" data-doc="' + sira[(no - 1 + sira.length) % sira.length] + '" aria-label="Önceki belge">' + OK_SOL + '</button>' +
      '<p><span>' + esc(b.grup) + '</span>Belge ' + (no + 1) + ' / ' + sira.length + '</p>' +
      '<button type="button" class="gez-btn" data-act="ac" data-doc="' + sira[(no + 1) % sira.length] + '" aria-label="Sonraki belge">' + OK_SAG + '</button></div>';
    var bar = '<div class="view-bar">' + gez + (kilitTuru(b) ? '' :
      '<button type="button" class="sun-btn' + (sunuldu ? ' secili' : '') + '" data-act="sun" data-doc="' + id + '">' +
        '<span class="etiket-delik" aria-hidden="true"></span>' + (sunuldu ? 'Kanıt olarak seçildi' : 'Kanıt olarak sun') + '</button>') + '</div>';
    var satirNot = sunuldu ? '<p class="satir-not" role="status">' + (secim.satir ? 'Yalanlayan satır işaretlendi. Komisere götürebilirsin.' : 'Bu belgede ifadeyi yalanlayan satıra tıkla.') + '</p>' : '';
    var v = $('#viewer', caseEl);
    v.innerHTML = bar + satirNot + suslu(kagitHTML(b), b);
    if (b.tur === 'bulmaca' && !kilitAcik(b) && window.BULMACA) {
      st.bulmaca = st.bulmaca || {};
      st.bulmaca[b.id] = st.bulmaca[b.id] || {};
      window.BULMACA.kur($('#bl-kok', v), b, st.bulmaca[b.id], function (sonuc) { bulmacaCozuldu(b, sonuc === 'uzman'); }, yaz);
    }
    if (!ilk) v.scrollTop = 0;
    listeCiz();
    selBtn.hidden = true;
    if (window.BOLME) window.BOLME.yenile(v); // yan yana belge (bolme.js)
  }

  /* ---------- defter ---------- */
  function defterCiz() {
    var st = aktif.st, d = aktif.d;
    var tabs = [['notlar', 'Notlar', st.kirpi.length], ['celiski', 'Çelişki', st.celiski.length], ['supheli', 'Şüpheliler', 0]];
    $('#tabs', caseEl).innerHTML = tabs.map(function (t) {
      return '<button type="button" class="tab' + (sekme === t[0] ? ' aktif' : '') + '" data-act="sekme" data-s="' + t[0] + '" aria-pressed="' + (sekme === t[0]) + '">' +
        t[1] + (t[2] ? '<span class="say">' + t[2] + '</span>' : '') + '</button>';
    }).join('');
    var h = '';
    if (sekme === 'notlar') {
      h += '<h3>Kırpıntılar</h3>';
      h += st.kirpi.length ? st.kirpi.map(function (k, i) {
        return '<div class="kirp' + (k.sabit ? ' sabit' : '') + '">' + esc(k.t) + '<small>' + esc(k.etiket || (belge(k.doc) ? belge(k.doc).ad : '')) + '</small>' +
          (k.doc && belge(k.doc) && st.acik.indexOf(k.doc) !== -1 ? '<button type="button" class="kirp-yan" data-act="bolme-kirp" data-i="' + i + '" title="Bu belgeyi (varsa ilgili satırı) ikinci bölmede aç">Yan yana aç</button>' : '') +
          '<button type="button" data-act="kirpsil" data-i="' + i + '" aria-label="Kırpıntıyı sil">×</button></div>';
      }).join('') : '<p class="bos">Bir belgede önemli bulduğun yeri fareyle seç, çıkan “Deftere ekle” düğmesine bas.</p>';
      h += '<h4>Kendi notların</h4><textarea class="not-alani" id="notum" placeholder="Saatler, kim nerede, kim yalan söylüyor...">' + esc(st.notum) + '</textarea>';
    } else if (sekme === 'celiski') {
      h += '<h3>Çelişki bildir</h3>' +
        '<details class="aciklama-kutu"><summary>Çelişki nedir, nasıl bulunur?</summary>' +
        '<p>Çelişki, bir şüphelinin sorgudaki sözüyle dosyadaki bir belgenin aynı anda doğru olamamasıdır. Biri “akşam hiç konuşmadık” der, telefon dökümü 21.25’te konuştuklarını gösterir: ikisinden biri yalan söylüyor, belge yalan söylemez.</p>' +
        '<p><b>1.</b> Sorgu tutanaklarını oku. Yalan olduğunu düşündüğün cümlenin üstüne gel, “İtiraz et”e bas.</p>' +
        '<p><b>2.</b> O cümleyi yalanlayan belgeyi aç, üstteki “Kanıt olarak sun” etiketine bas, sonra belgede yalanlayan satıra tıkla.</p>' +
        '<p><b>3.</b> “Komisere götür”. Doğruysa şüpheli yeniden sorgulanır, dosyaya yeni belgeler eklenir.</p>' +
        '<p><b>Yanlış çıkarsa:</b> cümle ve belge doğru yoldaysa ama işaretlediğin yer yanlışsa itibarın düşmez; yalnız ' + YAKIN_HAK + ' “serbest yanlış yer” hakkın vardır, bittikten sonra her ikinci yanlış yer bir itibar götürür. Alakasız bir belgeyle gidersen itibarın bir puan düşer.</p>' +
        '<p>Aynı çelişkiyi çürüten birden çok belge olabilir (aynı saat başka bir kâğıtta da yazar). Hangisini sunduğun fark etmez; yalanı çürüten her belge kabul edilir.</p>' +
        '<p>Her yalan çelişki değildir: bazı yalanlar katili değil, masum birinin utandığı bir sırrı saklar.</p></details>' +
        '<div class="slot' + (secim.ifade ? ' dolu' : '') + '"><b>İfade</b>' +
        (secim.ifade ? esc(secim.ifade.kisi) + ': “' + esc(secim.ifade.t) + '”' : '<span class="bos">Henüz itiraz edilen bir cümle yok.</span>') + '</div>' +
        '<div class="ip' + (secim.ifade && secim.kanit ? ' gergin' : '') + '" aria-hidden="true"><span>birbirini yalanlıyor mu?</span></div>' +
        '<div class="slot' + (secim.kanit ? ' dolu' : '') + '"><b>Kanıt</b>' +
        (secim.kanit ? esc(belge(secim.kanit).ad) + (secim.satir ? '<span class="satir-isaret">satır işaretlendi</span>' : '<span class="satir-isaret eksik">belgede yalanlayan satıra tıkla</span>') : '<span class="bos">Henüz sunulan bir belge yok.</span>') + '</div>' +
        '<button type="button" class="bildir" data-act="bildir"' + (secim.ifade && secim.kanit ? '' : ' disabled') + '>Komisere götür</button>' + yakinHakHTML();
      if (sonCevap) h += '<div class="cevap ' + (sonCevap.iyi ? 'iyi' : (sonCevap.yakin ? 'yakin' : 'kotu')) + '" role="status">' + esc(sonCevap.t) + '</div>';
      h += '<h4>Bulunan çelişkiler</h4>';
      h += st.celiski.length ? '<ul class="bulunan">' + st.celiski.map(function (id) {
        var c = d.celiskiler.filter(function (x) { return x.id === id; })[0];
        return '<li>' + esc(c.sonuc) + '</li>';
      }).join('') + '</ul>' : '<p class="bos">Henüz yok.</p>';
    } else {
      h += '<h3>Şüpheliler</h3>' +
        '<details class="aciklama-kutu"><summary>Neden, Fırsat, İmkân ne demek?</summary>' +
        '<p>Dedektiflerin klasik üçlüsü. Bir kişinin katil olabilmesi için üçünün de olması gerekir.</p>' +
        '<p><b>Neden:</b> Öldürmek için bir sebebi var mı? Para, miras, intikam, ortaya çıkacak bir sır.</p>' +
        '<p><b>Fırsat:</b> O saatte olay yerinde olabilir miydi? Mazereti sağlam mı, kayıtlar onu nerede gösteriyor?</p>' +
        '<p><b>İmkân:</b> Bunu yapabilecek araca ve bilgiye sahip miydi? İlaca ulaşabilir, kapıyı açabilir, kasanın şifresini bilebilir miydi?</p>' +
        '<p>Bu işaretler senin notun; oyun bunları puanlamaz. Üçü de işaretli olan kişi katil olmak zorunda değildir, ama üçünden biri kesin olarak eksikse büyük ihtimalle katil o değildir.</p></details>';
      d.supheliler.forEach(function (s) {
        var v = st.sup[s.id] || {};
        var n = (st.canli && st.canli[s.id] ? st.canli[s.id].length : 0) >> 1;
        h += '<div class="supheli"><div class="sup-ust">' + vesikalik(s) + '<div><h4>' + esc(s.ad) + '</h4><p>' + esc(s.rol) + '</p></div></div>' +
          '<button type="button" class="sorgu-btn" data-act="sorguodasi" data-s="' + s.id + '">Sorgu odasına al' + (n ? '<span>' + n + ' soru</span>' : '') + '</button>' +
          '<div class="isaret">' +
          [['motif', 'Neden'], ['firsat', 'Fırsat'], ['arac', 'İmkân']].map(function (x) {
            return '<button type="button" data-act="isaret" data-s="' + s.id + '" data-k="' + x[0] + '" aria-pressed="' + !!v[x[0]] + '">' + x[1] + '</button>';
          }).join('') + '</div><textarea data-sup="' + s.id + '" aria-label="' + esc(s.ad) + ' hakkında not" placeholder="Not...">' + esc(v.not || '') + '</textarea></div>';
      });
    }
    $('#nb', caseEl).innerHTML = h;
  }

  function yakinHakHTML() {
    var k = yakinKalan(), h = '<p class="yakin-hak" title="Doğru belge ve doğru cümle ama yanlış yer işaretlersen itibarın düşmez; bu haklar biter bitmez her ikinci yanlış yer itibar götürür."><span>Serbest yanlış yer hakkı</span>';
    for (var i = 0; i < YAKIN_HAK; i++) h += '<i class="' + (i < k ? 'dolu' : '') + '"></i>';
    return h + '</p>';
  }

  function itibarYenile(dustu) {
    var el = $('#itibar', caseEl);
    if (!el) return;
    el.innerHTML = itibarHTML();
    if (dustu && !reduce) { el.classList.remove('dustu'); void el.offsetWidth; el.classList.add('dustu'); }
  }

  /* =========================================================
     OYUN EYLEMLERİ
     ========================================================= */
  function itiraz(docId, sid) {
    var b = belge(docId);
    var s = b.satirlar.filter(function (x) { return x.id === sid; })[0];
    if (secim.ifade && secim.ifade.id === sid) secim.ifade = null;
    else secim.ifade = { id: sid, doc: docId, t: s.t, kisi: b.kisi };
    sonCevap = null;
    sekme = 'celiski';
    belgeAc(yerindeKal(docId), true);
    defterCiz();
    duyuru.textContent = secim.ifade ? 'İtiraz edilecek ifade seçildi.' : 'İtiraz geri alındı.';
    if (!secim.ifade) bildirim('İtirazı geri aldın; ifade seçimi kalktı. Yeniden “İtiraz et”e basarak seç.');
  }

  // ikinci bölmede açık olan belge için işlem yapılırsa birinci bölmedeki belge değişmesin
  function yerindeKal(id) { return window.BOLME && window.BOLME.ikinciMi(id) ? aktif.st.son : id; }

  function sun(docId) {
    secim.kanit = secim.kanit === docId ? null : docId;
    secim.satir = null;
    sonCevap = null;
    sekme = 'celiski';
    belgeAc(yerindeKal(docId), true);
    defterCiz();
    duyuru.textContent = secim.kanit ? 'Belge kanıt olarak seçildi.' : 'Kanıt seçimi geri alındı.';
  }

  function ac(ids) {
    var st = aktif.st, eklenen = [];
    ids.forEach(function (id) {
      if (st.acik.indexOf(id) === -1) { st.acik.push(id); st.yeniler.push(id); eklenen.push(belge(id).ad); }
    });
    return eklenen;
  }

  // Serbest "yakın yanlış" hakkı: doğru kişi/belge/cümle ama yanlış yer. İtibar gitmez; hak bitince yalnız her ikinci yanlış götürür.
  var YAKIN_HAK = 3;
  function yakinKalan() { return Math.max(0, YAKIN_HAK - ((aktif.st.yakin) || 0)); }

  // Sunulan (ifade, kanıt, satır) üçlüsünü bütün çelişkilere karşı tart: tam / satır / belge / yanlış
  function celiskiSinifla(ifadeId, kanitId, satirK) {
    var kisi = ifadeKisisi(ifadeId), tam = null, satir = null, belge = null;
    aktif.d.celiskiler.forEach(function (c) {
      var ifOk = cIfade(c).indexOf(ifadeId) !== -1, knOk = cKanit(c).indexOf(kanitId) !== -1;
      if (ifOk && knOk) {
        if (satirUyar(c, kanitId, satirK)) tam = tam || c; else satir = satir || c;
      } else if (knOk && kisi && celiskiKisisi(c) === kisi) belge = belge || c;
    });
    if (tam) return { tur: 'tam', c: tam };
    if (satir) return { tur: 'satir', c: satir };
    if (belge) return { tur: 'belge', c: belge };
    return { tur: 'yanlis' };
  }

  function bildir() {
    var d = aktif.d, st = aktif.st;
    if (!secim.ifade || !secim.kanit) return;
    if (!secim.satir) { sonCevap = { iyi: false, t: 'Kanıt belgede yalanlayan satırı işaretle: belgeyi aç ve o satıra tıkla.' }; defterCiz(); duyuru.textContent = sonCevap.t; return; }
    var cift = secim.ifade.id + '|' + secim.kanit + '|' + secim.satir;
    var r = celiskiSinifla(secim.ifade.id, secim.kanit, secim.satir), c = r.tur === 'tam' ? r.c : null;
    if (c) {
      if (st.celiski.indexOf(c.id) !== -1) {
        sonCevap = { iyi: true, t: 'Bu çelişkiyi zaten bulmuştun.' };
      } else {
        st.celiski.push(c.id);
        var yeni = ac(c.acar || []);
        sonCevap = { iyi: true, t: c.sonuc + (yeni.length ? ' Dosyaya eklendi: ' + yeni.join(', ') + '.' : '') };
        bildirim('Çelişki kabul edildi. ' + (yeni.length ? 'Dosyaya eklendi: ' + yeni.join(', ') + '.' : ''), 'iyi');
      }
    } else if (st.denenen.indexOf(cift) !== -1) {
      sonCevap = { iyi: false, t: 'Bu üçlüyü zaten götürmüştün. Kom. Bal aynı cevabı veriyor.' };
    } else if (r.tur === 'satir' || r.tur === 'belge') {
      // doğru yolda ama yanlış yer: itibar değil, küçük hak kaybı
      st.denenen.push(cift);
      st.yakin = (st.yakin || 0) + 1;
      var ek = st.yakin - YAKIN_HAK, ceza = ek > 0 && ek % 2 === 0, say = yakinKalan();
      var ana = r.tur === 'satir'
        ? 'Doğru cümle, doğru belge. Ama yalanlayan yer burası değil; belgeyi bir daha satır satır oku.'
        : 'Bu belge bu kişinin bir sözünü gerçekten çürütüyor, ama seçtiğin cümleyi ya da satırı değil. Aynı kişinin tutanağını bir daha oku.';
      var son = ceza ? ' Dikkat hakkın bitmişti; bu yanlış itibarından 1 götürdü.'
        : (say > 0 ? ' Serbest yanlış yer hakkın: ' + say + '/' + YAKIN_HAK + ' kaldı.'
          : (ek === 0 ? ' Serbest haklar bitti; bundan sonra her ikinci yanlış yer itibarına mal olur.' : ' Bir sonraki yanlış yer itibarından 1 götürür.'));
      sonCevap = { iyi: false, yakin: true, t: 'Kom. Bal: “' + ana + '”' + son };
      if (ceza) { st.itibar = Math.max(0, st.itibar - 1); itibarYenile(true); bildirim('Kom. Bal: doğru yoldasın ama yer yanlış. İtibarın bir puan düştü.', 'kotu'); if (st.itibar <= 0) setTimeout(gozetim, 600); }
      else bildirim('Doğru yoldasın ama yer yanlış. İtibarın düşmedi.');
    } else {
      st.denenen.push(cift);
      st.itibar = Math.max(0, st.itibar - 1);
      sonCevap = { iyi: false, t: 'Kom. Bal: “' + sec(RET_CELISKI, st.denenen.length) + '” İtibarın bir puan düştü.' };
      itibarYenile(true);
      bildirim('Kom. Bal ikna olmadı. İtibarın bir puan düştü.', 'kotu');
      if (st.itibar <= 0) setTimeout(gozetim, 600);
    }
    secim = { ifade: null, kanit: null, satir: null };
    yaz();
    belgeAc(aktif.st.son, true);
    defterCiz();
    duyuru.textContent = sonCevap.t;
  }

  function bulmacaCozuldu(b, uzman) {
    var st = aktif.st;
    st.kilit = st.kilit || {};
    st.kilit[b.id] = true;
    var yeni = ac(b.acar);
    if (uzman) { st.itibar = Math.max(0, st.itibar - 1); itibarYenile(true); }
    yaz();
    bildirim(b.ad + (uzman ? ': uzman çözümü getirdi (−1 itibar).' : ': çözüldü.') + (yeni.length ? ' Dosyaya eklendi: ' + yeni.join(', ') + '.' : ''), uzman ? '' : 'iyi');
    if (uzman && st.itibar <= 0) setTimeout(gozetim, 900);
    duyuru.textContent = 'Bulmaca çözüldü.';
    belgeAc(b.id, true);
  }

  function cark(i, y) {
    kasaHane[i] = (kasaHane[i] + y + 10) % 10;
    var o = document.querySelectorAll('#kasa output')[i];
    if (o) o.textContent = kasaHane[i];
  }

  function kasaDene() {
    var b = belge(aktif.st.son), st = aktif.st;
    if (!b || b.tur !== 'kasa') return;
    var kasa = $('#kasa', caseEl), not = $('#kasa-not', caseEl);
    if (kasaHane.join('') === b.sifre) {
      st.kilit = st.kilit || {};
      st.kilit[b.id] = true;
      if (b.id === 'kasa') st.kasa = true;
      var yeni = ac(b.acar);
      yaz();
      kasa.classList.add('acildi');
      not.classList.remove('hata');
      not.textContent = 'Kilit açıldı. Dosyaya eklendi: ' + yeni.join(', ') + '.';
      bildirim(b.ad + ' açıldı. Dosyaya eklendi: ' + yeni.join(', ') + '.', 'iyi');
      duyuru.textContent = not.textContent;
      setTimeout(function () { belgeAc(b.id, true); }, reduce ? 0 : 1100);
    } else {
      st.kasaYanlis = st.kasaYanlis || {};
      st.kasaYanlis[b.id] = (st.kasaYanlis[b.id] || 0) + 1;
      var kalan = (b.hak || 8) - st.kasaYanlis[b.id];
      kasa.classList.remove('yanlis'); void kasa.offsetWidth; kasa.classList.add('yanlis');
      if (kalan <= 0) {
        // haklar bitti: çilingir açar, sicilden 1 itibar düşer
        st.kilit = st.kilit || {}; st.kilit[b.id] = true;
        if (b.id === 'kasa') st.kasa = true;
        var yeni2 = ac(b.acar);
        st.itibar = Math.max(0, st.itibar - 1); itibarYenile(true);
        yaz();
        not.classList.add('hata');
        not.textContent = 'Deneme hakkın bitti. Çilingir çağrıldı, kilit açıldı (−1 itibar). Dosyaya eklendi: ' + yeni2.join(', ') + '.';
        bildirim(b.ad + ': çilingir açtı (−1 itibar).', '');
        duyuru.textContent = not.textContent;
        if (st.itibar <= 0) setTimeout(gozetim, 900);
        setTimeout(function () { belgeAc(b.id, true); }, reduce ? 0 : 1400);
        return;
      }
      yaz();
      not.classList.add('hata');
      not.textContent = 'Şifre tutmadı. ' + buyukHarf(b.kisa || 'kasa') + ' açılmadı. Kalan hak: ' + kalan + '.';
      duyuru.textContent = not.textContent;
    }
  }

  /* ---------- seçim → deftere ekle ---------- */
  function secimKontrol() {
    if (!aktif) return;
    var sel = window.getSelection();
    var t = sel && sel.toString().trim();
    if (!t || t.length < 3 || !sel.rangeCount) { selBtn.hidden = true; return; }
    var r = sel.getRangeAt(0);
    var kagit = r.commonAncestorContainer.nodeType === 1 ? r.commonAncestorContainer : r.commonAncestorContainer.parentElement;
    if (!kagit || !kagit.closest('.paper')) { selBtn.hidden = true; return; }
    var rect = r.getBoundingClientRect();
    selBtn.hidden = false;
    selBtn.style.left = Math.max(8, Math.min(innerWidth - 130, rect.left + rect.width / 2 - 55)) + 'px';
    selBtn.style.top = Math.max(8, rect.top - 40) + 'px';
    selBtn._t = t.slice(0, 500);
    var satirEl = kagit.closest('[data-s]');
    selBtn._satir = satirEl ? satirEl.getAttribute('data-s') : null;
    var bolmeKutu = kagit.closest('[data-pane-doc]');
    selBtn._belge = sorguOdasi ? null : (bolmeKutu ? bolmeKutu.getAttribute('data-pane-doc') : aktif.st.son);
    var iz = aktif.d.iz;
    var izGoster = !!(iz && window.KARIYER && !window.KARIYER.izBulundu(aktif.d.id) && !sorguOdasi);
    panoBtn.hidden = !izGoster;
    if (izGoster) {
      panoBtn.style.left = (parseFloat(selBtn.style.left) + 122) + 'px';
      panoBtn.style.top = selBtn.style.top;
    }
  }
  var panoBtn = document.createElement('button');
  panoBtn.type = 'button';
  panoBtn.className = 'sel-pop pano-pop';
  panoBtn.hidden = true;
  panoBtn.textContent = 'Panoya iliştir';
  document.body.appendChild(panoBtn);
  panoBtn.addEventListener('mousedown', function (e) { e.preventDefault(); });
  panoBtn.addEventListener('click', function () {
    var d = aktif && aktif.d, iz = d && d.iz;
    panoBtn.hidden = true; selBtn.hidden = true;
    if (!iz) return;
    var dogru = selBtn._belge === iz.belge && [].concat(iz.satir).indexOf(selBtn._satir) !== -1;
    window.getSelection().removeAllRanges();
    if (dogru) {
      window.KARIYER.izEkle(d.id);
      if (aktif.st.cozuldu) { var kz = window.KARIYER.kaydet(d, aktif.st); if (kz && kz.puanFarki > 0) setTimeout(function () { bildirim('Beşinci yıldız işlendi: +' + kz.puanFarki + ' puan.', 'iyi'); }, 1200); }
      ilerlemeYenile();
      bildirim((iz.bulundu || 'Bir karanfil izi. Kopyası arşivdeki panoya iliştirildi.'), 'iyi');
      duyuru.textContent = 'Karanfil izi bulundu.';
    } else {
      aktif.st.izDeneme = (aktif.st.izDeneme || 0) + 1;
      yaz();
      bildirim('Bunu panoya asmaya değmez. Panoya yalnızca dosyada yeri olmayan, sonradan eklenmiş ya da eksik bırakılmış şeyler girer.');
    }
  });
  document.addEventListener('mouseup', function () { setTimeout(secimKontrol, 0); });
  document.addEventListener('touchend', function () { setTimeout(secimKontrol, 60); });
  document.addEventListener('keyup', function (e) { if (e.shiftKey) secimKontrol(); });
  document.addEventListener('selectionchange', function () {
    var s = window.getSelection();
    if (!s || !s.toString().trim()) { selBtn.hidden = true; panoBtn.hidden = true; }
  });
  selBtn.addEventListener('mousedown', function (e) { e.preventDefault(); });
  selBtn.addEventListener('click', function () {
    if (!aktif || !selBtn._t) return;
    var canliKayit = sorguOdasi ? sorguOdasi.supheli.ad + ', sorgu odası' : null;
    aktif.st.kirpi.push({ doc: sorguOdasi ? null : (selBtn._belge || aktif.st.son), sorgu: sorguOdasi ? sorguOdasi.supheli.id : null, t: selBtn._t, etiket: canliKayit, satir: sorguOdasi ? null : selBtn._satir });
    yaz();
    selBtn.hidden = true;
    window.getSelection().removeAllRanges();
    sekme = 'notlar';
    defterCiz();
    duyuru.textContent = 'Deftere eklendi.';
    bildirim('Deftere eklendi.');
  });

  /* =========================================================
     MODALLER: brifing, rapor, sonuç
     ========================================================= */
  function modalAc(html) {
    modalIc.innerHTML = html;
    modal.hidden = false;
    var f = modalIc.querySelector('h2');
    if (f) { f.setAttribute('tabindex', '-1'); f.focus(); }
  }
  function modalKapat() {
    if (sorguOdasi) {
      if (sorguOdasi.istek) sorguOdasi.istek.abort();
      sorguOdasi = null;
      if (aktif && sekme === 'supheli') defterCiz();
    }
    modal.hidden = true;
    modalIc.innerHTML = '';
    modalIc.classList.remove('genis', 'sorgu-oda');
  }

  /* =========================================================
     SORGU ODASI: sunucusuz, kural tabanlı sohbet (sorgu.js)
     ========================================================= */
  var sorguOdasi = null;

  var BANT = 120;

  function stresHTML(n) {
    var ad = ['Sakin', 'Tedirgin', 'Gergin', 'Köşeye sıkışmış'][n || 0];
    return '<span class="stres s' + (n || 0) + '" title="Gerginlik: ' + ad + '"><i></i><i></i><i></i></span><span class="stres-ad">' + ad + '</span>';
  }

  function sorguOdasiAc(sid) {
    var d = aktif.d, st = aktif.st;
    var s = d.supheliler.filter(function (x) { return x.id === sid; })[0];
    st.canli = st.canli || {};
    st.canli[sid] = st.canli[sid] || [];
    st.sorguDurum = st.sorguDurum || {};
    st.sorguDurum[sid] = st.sorguDurum[sid] || {};
    st.ifadeler = st.ifadeler || {};
    st.ifadeler[sid] = st.ifadeler[sid] || [];
    st.sup[sid] = st.sup[sid] || {};
    sorguOdasi = { supheli: s, istek: null };
    modalIc.classList.add('genis', 'sorgu-oda');
    modalAc(
      '<header class="so-bas">' + vesikalik(s, false) +
        '<div class="so-kim"><h2 id="modal-baslik">' + esc(s.ad) + '</h2><p class="sorgu-rol">' + esc(s.rol) + '</p></div>' +
        '<div class="so-gosterge"><p class="so-stres" id="so-stres">' + stresHTML(st.sorguDurum[sid].stres) + '</p>' +
        '<p class="so-bant" id="so-bant"></p></div>' +
        '<button type="button" class="m-btn so-cik" data-act="kapat">Sorgu odasından çık</button>' +
      '</header>' +
      '<div class="so-duzen">' +
        '<aside class="so-masa" aria-label="Masaya konabilecek belgeler"><h3>Dosyadan</h3><p class="so-not">Bir belgeyi masaya koymak için tıkla. Soru alanına yazdığın şey de onunla birlikte sorulur.</p><div id="so-belgeler"></div></aside>' +
        '<section class="so-orta">' +
          '<div class="paper sorgu akis" id="akis" aria-live="polite"></div>' +
          '<form id="sorgu-form" class="sorgu-form">' +
            '<textarea id="soru" maxlength="300" rows="2" placeholder="Sorunu yaz. Enter gönderir."></textarea>' +
            '<div class="sorgu-gonder"><button type="button" class="so-takildin" id="so-takildin" aria-expanded="false">Takıldın mı?</button>' +
            '<p class="sorgu-durum" id="sorgu-durum" role="status"></p><button type="submit" class="m-btn ana" id="sor-btn">Sor</button></div>' +
            '<div class="ornek-kutu" id="ornek-kutu" hidden></div>' +
          '</form>' +
        '</section>' +
        '<aside class="so-defter" aria-label="Bu sorgudaki ifadeler"><h3>İfadeleri</h3><p class="so-not">Canlı sorguda söylediği iddialar burada birikir. Bir belgeyle yalanlıyorsa itiraz et.</p><div id="so-ifadeler"></div>' +
          '<label class="so-notlbl" for="so-notum">' + esc(s.ad.split(' ')[0]) + ' hakkında notum</label><textarea id="so-notum" rows="4" placeholder="Not…">' + esc(st.sup[sid].not || '') + '</textarea>' +
        '</aside>' +
      '</div>');
    soBelgeCiz();
    soIfadeCiz();
    soBantCiz();
    akisCiz();
    var form = $('#sorgu-form'), soru = $('#soru');
    soru.focus();
    soru.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); }
    });
    form.addEventListener('submit', function (e) { e.preventDefault(); sor(null); });
    $('#so-notum').addEventListener('input', function (e) { st.sup[sid].not = e.target.value; yaz(); });
    $('#so-takildin').addEventListener('click', function () {
      var k = $('#ornek-kutu'), ac = k.hidden;
      if (ac) k.innerHTML = ornekHTML();
      k.hidden = !ac;
      this.setAttribute('aria-expanded', String(ac));
    });
    $('#ornek-kutu').addEventListener('click', function (e) {
      var o = e.target.closest('[data-ornek]');
      if (!o) return;
      var q = o.getAttribute('data-ornek').replace(/^\(Masaya bir belge koy ve sor:\)\s*/, '');
      soru.value = q;
      soru.focus();
      soru.setSelectionRange(q.length, q.length);
    });
    $('#so-belgeler').addEventListener('click', function (e) {
      var b = e.target.closest('[data-masa]');
      if (b) sor(b.getAttribute('data-masa'));
      var on = e.target.closest('[data-onizle]');
      if (on) soOnizle(on.getAttribute('data-onizle'));
    });
    $('#so-ifadeler').addEventListener('click', function (e) {
      var b = e.target.closest('[data-ifade]');
      if (!b) return;
      var id = b.getAttribute('data-ifade');
      var f = st.ifadeler[sid].filter(function (x) { return x.id === id; })[0];
      if (!f) return;
      if (secim.ifade && secim.ifade.id === id) secim.ifade = null;
      else secim.ifade = { id: id, doc: null, t: f.t, kisi: s.ad.split(' ')[0] };
      soIfadeCiz();
      duyuru.textContent = secim.ifade ? 'İfadeye itiraz edilecek. Kanıtı dosyadan seç ve Komisere götür.' : 'İtiraz geri alındı.';
    });
    $('#akis').addEventListener('click', function () { if (sorguOdasi && sorguOdasi.istek) sorguOdasi.istek.abort(); });
  }

  function ornekHTML() {
    var d = aktif.d, st = aktif.st, s = sorguOdasi.supheli;
    var l = window.SORGU ? window.SORGU.ornekler(d.id, s.id, { acik: st.acik, okunan: st.okunan || [], celiski: st.celiski }) : [];
    return '<p class="ornek-not">Soru kalıpları. Tıklayınca yazı alanına gelir; dilediğin gibi değiştir. Dosyayı okudukça yeni sorular eklenir.</p>' +
      l.map(function (g) {
        return '<div class="ornek-grup"><h4>' + esc(g.baslik) + '</h4>' + g.sorular.map(function (q) {
          return '<button type="button" class="ornek" data-ornek="' + esc(q) + '">' + esc(q) + '</button>';
        }).join('') + '</div>';
      }).join('');
  }

  function soBelgeCiz() {
    var el = $('#so-belgeler');
    if (!el) return;
    var d = aktif.d, st = aktif.st, durum = st.sorguDurum[sorguOdasi.supheli.id] || {};
    var gosterilen = durum.gosterilen || [];
    var belgeler = siraliBelgeler().map(belge).filter(function (b) { return b && b.tur !== 'kasa' && b.tur !== 'bulmaca'; });
    el.innerHTML = belgeler.map(function (b) {
      var g = gosterilen.indexOf(b.id) !== -1;
      return '<div class="so-belge' + (g ? ' gosterildi' : '') + '"><button type="button" class="so-koy" data-masa="' + b.id + '">' +
        '<span class="so-btur">' + esc(b.grup) + '</span>' + esc(b.ad) + (g ? '<span class="so-isaret">gösterildi</span>' : '') + '</button>' +
        '<button type="button" class="so-goz" data-onizle="' + b.id + '" aria-label="' + esc(b.ad) + ': oku">Oku</button></div>';
    }).join('');
  }

  function soOnizle(id) {
    var b = belge(id), orta = $('.so-orta');
    if (!b || !orta) return;
    var eski = $('#so-onizle'); if (eski) eski.remove();
    var kutu = document.createElement('div');
    kutu.id = 'so-onizle';
    kutu.className = 'so-onizle';
    kutu.innerHTML = '<div class="so-onizle-bar"><span>' + esc(b.ad) + '</span><button type="button" class="m-btn" id="so-onizle-kapat">Kapat</button></div>' + kagitHTML(b);
    orta.appendChild(kutu);
    $('#so-onizle-kapat').addEventListener('click', function () { kutu.remove(); $('#soru').focus(); });
    $('#so-onizle-kapat').focus();
  }

  function soIfadeCiz() {
    var el = $('#so-ifadeler');
    if (!el) return;
    var st = aktif.st, sid = sorguOdasi.supheli.id, l = st.ifadeler[sid] || [];
    var h = l.length ? l.map(function (f) {
      var sec = secim.ifade && secim.ifade.id === f.id;
      var bulundu = aktif.d.celiskiler.some(function (c) { return cIfade(c).indexOf(f.id) !== -1 && st.celiski.indexOf(c.id) !== -1; });
      return '<div class="so-ifade' + (sec ? ' secili' : '') + (bulundu ? ' curudu' : '') + '"><p>“' + esc(f.t) + '”</p>' +
        (bulundu ? '<span class="so-damga">Çürütüldü</span>' :
          '<button type="button" class="itiraz-btn gorunur" data-ifade="' + esc(f.id) + '">' + (sec ? 'İtiraz edildi (geri al)' : 'İtiraz et') + '</button>') + '</div>';
    }).join('') : '<p class="so-bos">Henüz kayda geçen bir iddia yok.</p>';
    if (secim.ifade && !secim.ifade.doc) {
      h += '<div class="so-gotur"><p>Kanıt: ' + (secim.kanit ? esc(belge(secim.kanit).ad) : 'dosyadan bir belge seçmedin') + '</p>' +
        '<label class="so-kanitsec">Kanıt belge <select id="so-kanit"><option value="">Seç…</option>' +
        siraliBelgeler().map(belge).filter(function (b) { return b && b.tur !== 'kasa' && b.tur !== 'bulmaca'; }).map(function (b) {
          return '<option value="' + b.id + '"' + (secim.kanit === b.id ? ' selected' : '') + '>' + esc(b.ad) + '</option>';
        }).join('') + '</select></label>' +
        '<button type="button" class="m-btn kirmizi" id="so-bildir">Komisere götür</button></div>';
    }
    el.innerHTML = h;
    var ks = $('#so-kanit');
    if (ks) ks.addEventListener('change', function () { secim.kanit = ks.value || null; });
    var bb = $('#so-bildir');
    if (bb) bb.addEventListener('click', function () {
      if (!secim.kanit) { $('#sorgu-durum').textContent = 'Önce kanıt belgeyi seç.'; return; }
      bildir();
      soIfadeCiz();
      $('#sorgu-durum').textContent = sonCevap ? sonCevap.t : '';
    });
  }

  function soBantCiz() {
    var el = $('#so-bant');
    if (!el || !sorguOdasi) return;
    var n = Math.floor(aktif.st.canli[sorguOdasi.supheli.id].length / 2);
    el.innerHTML = '<span class="bant-cubuk"><i style="width:' + Math.min(100, n / (BANT / 2) * 100) + '%"></i></span>Bant ' + n + ' / ' + (BANT / 2);
  }

  function akisSatiri(m, ad) {
    if (m.role === 'user') {
      var b = m.kanit ? belge(m.kanit) : null;
      return (b ? '<p class="satir belge-koy">Masaya konan belge: ' + esc(b.ad) + '</p>' : '') +
        (m.content.trim() ? '<p class="satir s">' + esc(m.content) + '</p>' : '');
    }
    return '<p class="satir c canli"><span class="kim">' + esc(ad) + ': </span>' + cevapHTML(m.content) + '</p>';
  }
  function cevapHTML(t) {
    // [Gözlem: ...] parçaları tutanaktaki gibi ayrı yazılır
    return esc(t).replace(/\[Gözlem:\s*([^\]]+)\]/g, '</span><span class="g-ic">[Gözlem: $1]</span><span>')
      .replace(/^/, '<span>') + '</span>';
  }

  function akisCiz(canliMetin) {
    var el = $('#akis');
    if (!el || !sorguOdasi) return;
    var s = sorguOdasi.supheli, kayitlar = aktif.st.canli[s.id];
    var ad = s.ad.split(' ')[0];
    var gosterilen = canliMetin != null ? kayitlar.slice(0, -1) : kayitlar;
    var h = gosterilen.length ? gosterilen.map(function (m) { return akisSatiri(m, ad); }).join('')
      : '<p class="satir g">' + esc(ad) + ' masaya oturdu. Kayıt cihazı çalışıyor.</p>';
    if (canliMetin != null) {
      h += '<p class="satir c canli"><span class="kim">' + esc(ad) + ': </span>' +
        (canliMetin ? cevapHTML(canliMetin) : '<span class="bekle" aria-label="cevap bekleniyor"><i></i><i></i><i></i></span>') + '</p>';
    }
    el.innerHTML = h;
    el.scrollTop = el.scrollHeight;
  }

  // kanit: masaya konan belge (belge kartından), yoksa yalnız soru
  function sor(kanit) {
    if (!sorguOdasi || !window.SORGU) return;
    if (sorguOdasi.istek) sorguOdasi.istek.abort();
    var s = sorguOdasi.supheli, st = aktif.st, kayit = st.canli[s.id];
    var soru = $('#soru'), durumEl = $('#sorgu-durum');
    var metin = soru.value.trim();
    if (!metin && !kanit) { durumEl.textContent = 'Bir soru yaz ya da masaya bir belge koy.'; return; }
    if (kayit.length >= BANT) { durumEl.textContent = 'Kayıt cihazının bandı doldu. Yeni bir şey öğrenmek için dosyaya dön.'; return; }

    var a = window.SORGU.cevaplaAyrinti(s.id, metin, kanit, st.sorguDurum[s.id], st.celiski, { dava: aktif.d.id, belge: kanit ? belge(kanit) : null });
    var cevap = a.metin;
    st.sorguDurum[s.id].stres = a.stres;
    if (a.ifade && !st.ifadeler[s.id].some(function (f) { return f.id === a.ifade.id; })) st.ifadeler[s.id].push({ id: a.ifade.id, t: a.ifade.t });
    kayit.push({ role: 'user', content: metin, kanit: kanit });
    kayit.push({ role: 'assistant', content: cevap });
    yaz();
    soru.value = '';
    durumEl.textContent = '';
    $('#so-stres').innerHTML = stresHTML(a.stres);
    soBelgeCiz();
    soIfadeCiz();
    soBantCiz();
    if (reduce) { akisCiz(); soru.focus(); return; }

    // önce kısa bir duraksama, sonra cevap daktiloyla yazılıyormuş gibi. Tutanağa tıklamak bitirir.
    var zaman = [], bitti = false;
    function bitir() {
      if (bitti) return;
      bitti = true;
      zaman.forEach(clearTimeout);
      if (sorguOdasi) sorguOdasi.istek = null;
      akisCiz();
    }
    sorguOdasi.istek = { abort: bitir };
    akisCiz('');
    var bekleme = 350 + Math.min(700, cevap.length * 4);
    zaman.push(setTimeout(function () {
      var i = 0;
      (function yazdir() {
        if (bitti || !sorguOdasi) return;
        i = Math.min(cevap.length, i + 3);
        akisCiz(cevap.slice(0, i));
        if (i < cevap.length) zaman.push(setTimeout(yazdir, 16));
        else bitir();
      })();
    }, bekleme));
    soru.focus();
  }

  // Ana hikâye: şimdiye kadar öğrenilenler (ana-ozet.js). n. girdi = n. bölüm kapandığında bilinenler.
  function anaOzetHTML(n, baslik, acik) {
    var o = window.ANA_OZET && window.ANA_OZET[n];
    if (!o) return '';
    var bl = [['Kişiler', o.kisiler], ['Tarihler', o.tarihler], ['İzler ve ipuçları', o.izler], ['Açık sorular', o.acik]];
    return '<details class="ana-ozet"' + (acik ? ' open' : '') + '><summary>' + esc(baslik) + (n ? ' <small>(Bölüm ' + n + ' sonu)</small>' : '') + '</summary>' + bl.map(function (b) {
      return b[1] && b[1].length ? '<h4>' + b[0] + '</h4><ul>' + b[1].map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul>' : '';
    }).join('') + '</details>';
  }

  function brifing() {
    var d = aktif.d;
    modalAc('<p class="ust">Asayiş Şube, Cinayet Büro. Görevlendirme yazısı</p>' +
      '<h2 id="modal-baslik">' + esc(d.no) + ': ' + esc(d.baslik) + '</h2>' +
      d.brifing.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
      (d.ana > 1 ? anaOzetHTML(d.ana - 1, 'Önceki bölümlerden hatırlatma', false) : '') +
      '<div class="imza-blok"><span class="muhur-buyuk" aria-hidden="true">Görevlendirme<br><small>Cinayet Büro</small></span>' +
      '<div><svg viewBox="0 0 150 46" aria-hidden="true"><path d="M8 30 C14 12, 30 12, 28 32 C26 44, 44 36, 50 20 C56 8, 62 40, 76 28 C88 18, 100 34, 112 26 C124 18, 132 30, 148 22" fill="none" stroke="#2c3a66" stroke-width="1.8" stroke-linecap="round"/></svg><p>Kom. Tahsin Bal</p></div></div>' +
      '<div class="m-actions"><button type="button" class="m-btn ana" data-act="kapat">Dosyayı incele</button></div>');
  }

  /* ---------- rapor, gözetim, dava sonu ---------- */
  var RET_CELISKI = [
    'Bu ikisi birbirini yalanlamıyor. Bana sağlam bir şey getir.',
    'Aynı şeyden bahsetmiyorlar. Saatlere, kişilere bir daha bak.',
    'Belge doğru olabilir, ifade de. İkisi birden doğru olamıyorsa gel.',
    'Bununla kimseyi yeniden sorguya çekemem.',
    'Yakın bile değil. Tutanakları baştan oku.'
  ];
  var RET_RAPOR = {
    katil: 'Savcı: “Kimi suçladığınızdan emin değilim. Bu kişinin o saatte orada olabileceğini dosyada göremiyorum, ya da başka birinin olamayacağını.”',
    yontem: 'Savcı: “Kişi belki doğru, ama anlattığınız gibi olmamış. Olay yerine ve zaman çizelgesine bir daha bakın.”',
    neden: 'Savcı: “Bunu neden yapsın? Mahkeme bir neden ister; gösterdiğiniz yetmiyor.”',
    kanit: 'Savcı: “Hikâye tutarlı, ama seçtiğiniz belgeler bunu kanıtlamıyor. Savunma bunu bir günde dağıtır.”'
  };
  function sec(l, n) { return l[n % l.length]; }
  function tohum(t) { var h = 2166136261; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function karistir(l, t) {
    var a = l.slice(), h = tohum(t);
    for (var i = a.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; var j = h % (i + 1); var x = a[i]; a[i] = a[j]; a[j] = x; }
    return a;
  }
  function raporSorulari(r) {
    if (r.sorular) return r.sorular;
    return ['katil', 'yontem', 'neden'].map(function (k) { var q = r[k]; return { id: k, soru: q.soru, secenekler: q.secenekler, dogru: q.dogru }; });
  }
  function gerekenCeliski(d) {
    var n = d.celiskiler.length, z = window.KARIYER ? window.KARIYER.zorluk(d) : 2;
    if (d.ana) return Math.max(1, n - 1);
    return Math.min(n, z === 1 ? 1 : z === 2 ? 2 : Math.max(2, n - 1));
  }

  function yildizSatiri(b, i, gecikme) {
    var ad = window.KARIYER.YILDIZ_ADLARI[i], ac = window.KARIYER.YILDIZ_ACIKLAMA[i];
    if (i === 4 && !aktif.d.iz) { ad = 'Tam açıklama'; ac = 'Dosyanın bütün yan sırlarını doğru açıkladın.'; }
    return '<li class="yd' + (b ? ' kazandi' : '') + '" style="--g:' + gecikme + 'ms"><span class="yd-ikon" aria-hidden="true">' + (b ? '★' : '☆') + '</span>' +
      '<span><b>' + esc(ad) + '</b> ' + esc(b ? ac : yildizEksik(i)) + '</span></li>';
  }
  function yildizEksik(i) {
    var d = aktif.d, st = aktif.st;
    if (i === 1) return 'Bulunmayan: ' + (d.celiskiler.length - st.celiski.length) + ' çelişki' + (d.belgeler.some(function (b) { return (b.tur === 'kasa' || b.tur === 'bulmaca') && !(st.kilit && st.kilit[b.id]); }) ? ', açılmamış bir kilit' : '') + '.';
    if (i === 2) return 'İtibarın ' + (st.bitisItibar != null ? st.bitisItibar : st.itibar) + ' ile kapattın; 4 gerekiyordu.';
    if (i === 3) return 'Rapor ' + (st.bitisDeneme || st.deneme) + '. denemede kabul edildi.';
    if (i === 4) {
      if (d.iz) return 'Bu dosyada gizli bir karanfil izi var; henüz bulmadın. Belgelerde olması gerekip olmayan bir şeyi ara (İpucu düğmesinden yardım alabilirsin).';
      var l = (d.rapor.ekSorular || []), dur = st.tamDurum || [], yan = [];
      dur.forEach(function (x, n) { if (x === 'yanlis') yan.push(n + 1); });
      return 'Dosya kapandıktan sonra çıkan ' + l.length + ' “tam açıklama” sorusunun hepsini doğru cevaplamalısın (3 hak)' + (yan.length ? '; tutmayanlar: ' + yan.join(', ') : '') + '.';
    }
    return 'Rapor kabul edilmedi.';
  }

  function raporAc() {
    var d = aktif.d, r = d.rapor, st = aktif.st;
    if (st.cozuldu) { kapaliDosya(); return; }
    var gerek = gerekenCeliski(d);
    if (st.celiski.length < gerek) {
      modalAc('<p class="ust">' + esc(d.no) + '. Kom. Tahsin Bal’ın odası</p>' +
        '<h2 id="modal-baslik">Bal raporu paraflamıyor</h2>' +
        '<p>Kom. Bal dosyanı kapattı, kalemini masaya bıraktı: “Erken. Savcıya bu hâliyle gidersen ilk duruşmada dağılır. Elinde en az ' + gerek + ' çelişki olsun; şu an ' + st.celiski.length + ' tane var. İfadeleri bir daha oku.”</p>' +
        '<p class="kucuk">Bu bir ceza değil; itibarın düşmedi.</p>' +
        '<div class="m-actions"><button type="button" class="m-btn ana" data-act="kapat">Dosyaya dön</button></div>');
      return;
    }
    function grup(q) {
      return '<fieldset><legend>' + esc(q.soru) + '</legend>' + karistir(q.secenekler, d.id + q.id).map(function (o) {
        return '<label class="secenek"><input type="radio" name="q-' + q.id + '" value="' + o.id + '"><span>' + esc(o.t) + '</span></label>';
      }).join('') + '</fieldset>';
    }
    var belgeler = d.belgeler.filter(function (b) { return st.acik.indexOf(b.id) !== -1 && b.tur !== 'kasa' && b.tur !== 'bulmaca'; });
    var kanitHTML = gruplar().map(function (g) {
      var bs = belgeler.filter(function (b) { return b.grup === g; });
      if (!bs.length) return '';
      return '<p class="kanit-grup">' + esc(g) + '</p>' + bs.map(function (b) {
        return '<label class="secenek"><input type="checkbox" name="kanit" value="' + b.id + '"><span>' + esc(b.ad) + '</span></label>';
      }).join('');
    }).join('');
    modalAc('<p class="ust">' + esc(d.no) + ', ' + esc(d.baslik) + '. Savcı reddettiği raporun yalnızca ilk zayıf halkasını söyler. Reddedilen her rapor itibarına mal olur.</p>' +
      '<h2 id="modal-baslik">Savcılığa sunulacak rapor</h2>' +
      '<form id="rapor-form" style="margin-top:18px">' +
      raporSorulari(r).map(grup).join('') +
      '<fieldset><legend>Bunu hangi üç belge kanıtlıyor?</legend><p class="kanit-say" id="ksay">0 / 3 seçildi</p>' + kanitHTML + '</fieldset>' +
      '<p class="red" id="rapor-hata" role="alert"></p>' +
      '<div class="m-actions"><button type="button" class="m-btn" data-act="kapat">Vazgeç</button>' +
      '<button type="submit" class="m-btn kirmizi">Raporu savcıya gönder</button></div></form>');
    var form = $('#rapor-form');
    form.addEventListener('change', function (e) {
      if (e.target.name !== 'kanit') return;
      var s = form.querySelectorAll('input[name="kanit"]:checked');
      if (s.length > 3) e.target.checked = false;
      $('#ksay').textContent = Math.min(3, s.length) + ' / 3 seçildi';
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(form), cev = {}, eksik = false;
      raporSorulari(r).forEach(function (q) { cev[q.id] = fd.get('q-' + q.id); if (!cev[q.id]) eksik = true; });
      var kn = fd.getAll('kanit');
      if (eksik || kn.length !== 3) { $('#rapor-hata').textContent = 'Her bölümü doldur ve tam üç belge seç.'; return; }
      raporDegerlendir(cev, kn);
    });
  }

  function raporDegerlendir(cev, kn) {
    var d = aktif.d, r = d.rapor, st = aktif.st;
    // Ağır belgeler: veride listelenenler + çelişkilerde kanıt olarak sunulan belgeler; en çok 3 aranır
    var agirKume = (r.kanit.agirlar || []).slice();
    d.celiskiler.forEach(function (c) { cKanit(c).forEach(function (id) { var b = belge(id); if (b && b.tur !== 'kasa' && b.tur !== 'bulmaca' && agirKume.indexOf(id) === -1) agirKume.push(id); }); });
    var gerekAgir = Math.min(r.kanit.agir || 0, 3, agirKume.length);
    var anahtarDisi = kn.filter(function (id) { return r.kanit.anahtar.indexOf(id) === -1 && agirKume.indexOf(id) === -1; });
    var agirSecilen = kn.filter(function (id) { return agirKume.indexOf(id) !== -1; }).length;
    var kanitOk = !anahtarDisi.length && agirSecilen >= gerekAgir;
    var kanitIpucu = '';
    if (!kanitOk) {
      if (anahtarDisi.length) kanitIpucu = 'Seçtiğin belgelerden en az biri bu sonucu kanıtlamıyor.';
      else {
        var eksikB = agirKume.filter(function (id) { return kn.indexOf(id) === -1; }).map(belge).filter(Boolean);
        if (eksikB.some(function (b) { return st.acik.indexOf(b.id) === -1; })) kanitIpucu = 'Kanıtın bir parçası elinde değil: kilitli bir belgeyi açmadın.';
        else if (eksikB.some(function (b) { return b.kilitli; })) kanitIpucu = 'Kilitten açtığın bir belge kanıt zincirinde eksik.';
        else if (eksikB.some(function (b) { return b.tur === 'sorgu'; })) kanitIpucu = 'Zincirde bir sorgu tutanağı eksik.';
        else kanitIpucu = 'Zincirde dosyadaki resmî bir kayıt eksik.';
      }
    }
    var ilkYanlis = null, dogruSay = 0, puanli = 0;
    raporSorulari(r).forEach(function (q) {
      if (q.serbest) return;
      puanli++;
      if (cev[q.id] === q.dogru) dogruSay++;
      else if (!ilkYanlis) ilkYanlis = q;
    });
    st.deneme++;
    // Birden çok son (final): doğru sayısına göre bir son seçilir; "kapanmaz" son dosyayı açık bırakır
    if (r.sonlar && kanitOk) {
      var son = r.sonlar.slice().sort(function (a, b) { return b.enAz - a.enAz; }).filter(function (x) { return dogruSay >= x.enAz; })[0];
      if (son) {
        var ek = [];
        raporSorulari(r).forEach(function (q) {
          if (!q.serbest) return;
          var o = q.secenekler.filter(function (x) { return x.id === cev[q.id]; })[0];
          if (o && o.itiraf) ek = ek.concat(o.itiraf);
        });
        st.son = son.ad; st.secimler = cev;
        if (son.kapanmaz) {
          st.itibar = Math.max(0, st.itibar - 1); yaz(); itibarYenile(true);
          if (st.itibar <= 0) setTimeout(gozetim, 900);
          modalAc('<p class="ust">' + esc(d.no) + '</p><h2 id="modal-baslik">' + esc(son.ad) + '</h2>' +
            son.itiraf.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
            (son.itiraf.some(function (p) { return /Dosya kapanmadı/.test(p); }) ? '' : '<p class="red">Dosya kapanmadı. Bulduklarını yeniden gözden geçir ve tekrar dene.</p>') +
            '<div class="m-actions"><button type="button" class="m-btn ana" data-act="kapat">Dosyaya dön</button></div>');
          return;
        }
        d._itiraf = son.itiraf.concat(ek);
        ilkYanlis = null;
      }
    }
    if (!ilkYanlis && kanitOk) {
      st.cozuldu = true;
      if (!d.ana && window.KARIYER) window.KARIYER.sonDosyaYaz(d.id);
      st.bitisItibar = st.itibar;
      st.bitisDeneme = st.deneme;
      yaz();
      var once = window.KARIYER ? window.KARIYER.ozet() : null;
      var k = window.KARIYER ? window.KARIYER.kaydet(d, st) : null;
      var sonra = window.KARIYER ? window.KARIYER.ozet() : null;
      davaSonu(k, once, sonra);
      return;
    }
    var ceza = 1;
    st.itibar = Math.max(0, st.itibar - ceza);
    yaz();
    itibarYenile(true);
    var mesaj = ilkYanlis ? (ilkYanlis.ret || RET_RAPOR[ilkYanlis.id] || 'Savcı: “' + ilkYanlis.soru + ' Bu kısım tutmuyor.”') : (RET_RAPOR.kanit + ' ' + kanitIpucu);
    sonRet = mesaj;
    modalAc('<p class="ust">' + esc(d.no) + '. Savcılık kararı</p>' +
      '<h2 id="modal-baslik">Rapor geri çevrildi</h2>' +
      '<p>' + esc(mesaj) + '</p>' +
      '<p class="red">İtibarın ' + (ceza === 2 ? 'iki puan' : 'bir puan') + ' düştü.</p>' +
      '<div class="m-actions"><button type="button" class="m-btn ana" data-act="kapat">Dosyaya dön</button></div>');
    if (st.itibar <= 0) setTimeout(gozetim, 900);
  }

  function davaSonu(k, once, sonra) {
    var d = aktif.d, st = aktif.st;
    var v = window.KARIYER ? window.KARIYER.degerlendir(d, st) : { bayrak: [true, false, false, false, false], sayi: 1, tavan: 5 };
    var ydz = v.bayrak.map(function (b, i) { return yildizSatiri(b && i < v.tavan, i, 500 + i * 380); }).join('');
    var puanHTML = '';
    if (k && sonra) {
      puanHTML = '<p class="dava-puan">' + (k.puanFarki > 0 ? '+' + k.puanFarki + ' puan. ' : (k.onceki >= k.yeni ? 'Önceki sonucun daha iyiydi; o saklandı. ' : '')) +
        'Toplam ' + sonra.puan + ' puan, ' + sonra.yildiz + ' yıldız.</p>';
      if (once && sonra.rutbeNo > once.rutbeNo) puanHTML += '<p class="terfi">Terfi: <b>' + esc(sonra.rutbe) + '</b></p>';
      var h = window.KARIYER.hedef();
      if (h && h.acik) puanHTML += '<p class="hedef-not">Karanfil dosyasında yeni bir bölüm seni bekliyor: <b>' + esc(h.dava.baslik) + '</b>.</p>';
    }
    modalAc('<p class="ust">' + esc(d.no) + '. Savcılık kararı</p>' +
      '<h2 id="modal-baslik">Rapor kabul edildi</h2><div class="muhur">Dava kapandı</div>' +
      (d._itiraf || d.itiraf).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
      '<h3 class="yd-baslik">Sicil kaydı' + (v.tavan < 5 ? ' <span class="gozetim-k">Gözetim: en çok ' + v.tavan + ' yıldız</span>' : '') + '</h3>' +
      '<ul class="yildizlar">' + ydz + '</ul>' + puanHTML + (d.ana ? anaOzetHTML(d.ana, 'Şimdiye kadar öğrendiklerin', true) : '') + tamAciklamaHTML() +
      '<div class="m-actions"><button type="button" class="m-btn" data-act="kapat">Dosyada kal</button><button type="button" class="m-btn ana" data-act="geri">Arşive dön</button></div>');
    tamAciklamaBagla();
    var bar = $('.bar-report', caseEl);
    if (bar) bar.textContent = 'Dosya kapandı';
    if (window.Degerlendirme) { try { window.Degerlendirme.sor(d); } catch (e) { /* oyunu bozma */ } }
  }

  // İzsiz dosyalarda beşinci yıldız: davanın yan sırlarını açıklayan ek sorular (3 hak).
  // Her denemeden sonra hangi soruların tuttuğu / tutmadığı gösterilir; doğru olanlar kilitlenir.
  function tamAciklamaHTML() {
    var d = aktif.d, st = aktif.st, l = d.rapor.ekSorular;
    if (d.iz || !l || !l.length || st.tamAciklama) return '';
    var hak = 3 - (st.tamDeneme || 0);
    if (hak <= 0) return '<p class="kucuk">Tam açıklama hakların bitti. Dosyayı yeniden açıp deneyebilirsin.</p>';
    var dur = st.tamDurum || [], dogruSay = dur.filter(function (x) { return x === 'dogru'; }).length;
    return '<form id="tam-form" class="tam-form"><h3 class="yd-baslik">Tam açıklama <span class="gozetim-k">beşinci yıldız, ' + hak + ' hak</span></h3>' +
      '<p class="kucuk">Dava kapandı ama dosyada açıklanmamış şeyler kaldı. <b>' + l.length + ' sorunun hepsini</b> doğru cevaplarsan beşinci yıldızı alırsın' + (dogruSay ? ' (şimdiye dek ' + dogruSay + '/' + l.length + ' doğru)' : '') + '. Her denemeden sonra hangi sorunun tutmadığı işaretlenir.</p>' +
      l.map(function (q, i) {
        var kilit = dur[i] === 'dogru';
        var rozet = kilit ? '<span class="tam-rozet dogru">doğru</span>' : (dur[i] === 'yanlis' ? '<span class="tam-rozet yanlis">tutmuyor, bir daha bak</span>' : '<span class="tam-rozet">cevaplanmadı</span>');
        return '<fieldset class="' + (kilit ? 'tam-dogru' : (dur[i] === 'yanlis' ? 'tam-yanlis' : '')) + '"><legend>' + (i + 1) + '. ' + esc(q.soru) + ' ' + rozet + '</legend>' + karistir(q.secenekler, d.id + 'ek' + i).map(function (o) {
          return '<label class="secenek"><input type="radio" name="ek-' + i + '" value="' + o.id + '"' + (kilit ? (o.id === q.dogru ? ' checked' : '') + ' disabled' : '') + '><span>' + esc(o.t) + '</span></label>';
        }).join('') + '</fieldset>';
      }).join('') + '<p class="red" id="tam-hata" role="alert"></p><button type="submit" class="m-btn ana">Açıklamayı gönder</button></form>';
  }
  function tamAciklamaBagla() {
    var f = $('#tam-form');
    if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = aktif.d, st = aktif.st, l = d.rapor.ekSorular, fd = new FormData(f), dogru = 0, bos = false, dur = (st.tamDurum || []).slice(), yanlis = [];
      l.forEach(function (q, i) {
        var v = dur[i] === 'dogru' ? q.dogru : fd.get('ek-' + i);
        if (!v) bos = true;
        else if (v === q.dogru) { dogru++; dur[i] = 'dogru'; }
        else { dur[i] = 'yanlis'; yanlis.push(i + 1); }
      });
      if (bos) { $('#tam-hata').textContent = 'Her soruyu cevapla.'; return; }
      if (dogru === l.length) {
        st.tamAciklama = true; st.tamDurum = dur; yaz();
        var k = window.KARIYER ? window.KARIYER.kaydet(d, st) : null;
        var yl = modalIc.querySelectorAll('ul.yildizlar li.yd')[4];
        if (yl) { yl.classList.add('kazandi'); var ik = yl.querySelector('.yd-ikon'); if (ik) ik.textContent = '★'; }
        f.outerHTML = '<p class="terfi">Tam açıklama kabul edildi. Beşinci yıldız' + (k && k.puanFarki > 0 ? ': +' + k.puanFarki + ' puan' : '') + '.</p>';
        return;
      }
      st.tamDeneme = (st.tamDeneme || 0) + 1; st.tamDurum = dur; yaz();
      var hak = 3 - st.tamDeneme;
      if (hak <= 0) { f.outerHTML = '<p class="kucuk">Açıklama eksik kaldı (tutmayan sorular: ' + yanlis.join(', ') + ') ve hakların bitti. Dosyayı yeniden açıp deneyebilirsin.</p>'; return; }
      var tamKapsayici = f.parentNode, kaydir = tamKapsayici ? tamKapsayici.scrollTop : 0;
      f.outerHTML = tamAciklamaHTML();
      tamAciklamaBagla();
      var yeniF = $('#tam-form');
      if (yeniF) { $('#tam-hata').textContent = 'Tutmayan sorular: ' + yanlis.join(', ') + '. Kalan hak: ' + hak + '.'; }
      if (tamKapsayici) tamKapsayici.scrollTop = kaydir;
    });
  }

  function kapaliDosya() {
    var d = aktif.d, st = aktif.st;
    var en = window.KARIYER ? window.KARIYER.dosyaYildiz(d.id) : 0;
    var v = window.KARIYER ? window.KARIYER.degerlendir(d, st) : { bayrak: [true], tavan: 5 };
    modalAc('<p class="ust">' + esc(d.no) + '. Kapanmış dosya</p>' +
      '<h2 id="modal-baslik">Bu dosya kapandı</h2>' +
      '<p>En iyi sonucun: ' + '★'.repeat(en) + '☆'.repeat(5 - en) + '. Bu oynayışın sicili:</p>' +
      '<ul class="yildizlar durgun">' + v.bayrak.map(function (b, i) { return yildizSatiri(b && i < v.tavan, i, 0); }).join('') + '</ul>' +
      (d.ana ? anaOzetHTML(d.ana, 'Şimdiye kadar öğrendiklerin', false) : '') + tamAciklamaHTML() +
      '<p class="kucuk">Dosyayı yeniden açarsan bütün belgeler ve çelişkiler sıfırlanır; en iyi sonucun ve bulduğun izler saklanır.</p>' +
      '<div class="m-actions"><button type="button" class="m-btn" data-act="kapat">Kapat</button><button type="button" class="m-btn kirmizi" id="yeniden-ac">Dosyayı yeniden aç</button></div>');
    tamAciklamaBagla();
    $('#yeniden-ac').addEventListener('click', function () {
      delete kayit[d.id];
      sifirlanan[d.id] = true;
      aktif.st = durum(d);
      aktif.st.brifing = true;
      yaz();
      secim = { ifade: null, kanit: null, satir: null };
      sonCevap = null;
      modalKapat();
      ciz();
      brifing();
    });
  }

  // İtibar sıfırlanınca: Kom. Bal'ın odası. Oyuncu takılmaz, ama bu oynayışın yıldız tavanı düşer.
  /* ---------- ipucu: Komiser Bal'a danış (v2) ----------
     Dosyanın durumuna bakar ve bir sonraki mantıklı adımı kademeli anlatır.
     Her durumun kademeleri vardır (yön, kişi/tutanak, belge çifti, satır); kademe kademe açılır.
     İlk iki kademe her zaman bedavadır. Üçüncü ve dördüncü kademe 1 itibar götürür, AMA itibar 3 ve altındaysa bedavadır:
     ipucu hiçbir zaman itibarı 3'ün altına indirmez, gözetime sokmaz. Bulmaca ve iz ipuçları bedavadır. */
  var REHBER = {
    saat: 'Saat arıyorsun: ifadede geçen saati, başka bir belgede aynı olayın saatiyle karşılaştır. Biri “onda evdeydim” derken bir makbuz, defter ya da döküm onu başka yerde gösterebilir.',
    yer: 'Yer arıyorsun: kişinin “şuradaydım” dediği yeri, başka bir belgenin onu gösterdiği yerle karşılaştır. İfade ile kayıt aynı anda iki ayrı yeri söylüyorsa biri yanlıştır.',
    kisi: 'Kişi arıyorsun: “kimse girmedi, yalnızdım, hiç görüşmedik” gibi mutlak sözleri ara; bir defter, döküm ya da tanık o sırada başka birinin orada olduğunu yazıyor olabilir.',
    sayi: 'Sayı arıyorsun: ifadedeki miktarı, günü ya da adedi (para, kez, kilo, gün) makbuz, tablo ya da deftere karşı sına. Rakamlar belge türleri arasında genellikle tutmaz.',
    genel: 'İki belgeyi yan yana koy ve “ikisi aynı anda doğru olabilir mi?” diye sor. Olamıyorsa çelişki bulmuşsun demektir; saat, yer, kişi ve sayı en sık kırılan dört şeydir.'
  };
  var TUR_AD = { rapor: 'yazılı rapor ya da tutanak', tablo: 'tablo ya da liste', el: 'el yazısı sayfa ya da defter', fis: 'fiş', sorgu: 'sorgu tutanağı' };
  function satirMetni(b, k) {
    if (!b) return '';
    if (b.tur === 'rapor') return k.charAt(0) === 'a' ? (b.alanlar[+k.slice(1)] || []).join(': ') : (b.metin[+k.slice(1)] || '');
    if (b.tur === 'tablo') return (b.satirlar[+k.slice(1)] || []).join(' | ');
    if (b.tur === 'el') return (b.satirlar[+k.slice(1)] || {}).t || '';
    if (b.tur === 'fis') return b.satirlar[+k.slice(1)] || '';
    if (b.tur === 'sorgu') { var s = b.satirlar.filter(function (x) { return x.id === k; })[0] || b.satirlar[+k.slice(1)]; return s ? s.t : ''; }
    return '';
  }
  function satirKonum(b, k) {
    if (b.tur === 'rapor') return k.charAt(0) === 'a' ? 'üstteki bilgi alanlarının ' + (+k.slice(1) + 1) + '. satırı' : (+k.slice(1) + 1) + '. paragrafı';
    if (b.tur === 'tablo') return (+k.slice(1) + 1) + '. satırı';
    if (b.tur === 'sorgu') { var i = -1; b.satirlar.forEach(function (x, n) { if (x.id === k) i = n; }); return ((i < 0 ? +k.slice(1) : i) + 1) + '. satırı'; }
    return (+k.slice(1) + 1) + '. satırı';
  }
  function celiskiTuru(txt) {
    if (/\d{1,2}[.:]\d{2}|saat|sularında|gece yarı|sabaha|akşam/i.test(txt)) return 'saat';
    if (/(^|\s)(hiç|kimse|kimseyi|yalnız|tek başıma|görüşmedik|konuşmadık|bilmiyorum)(\s|$|[.,])/i.test(txt)) return 'kisi';
    if (/\d+\s*(lira|tl|kez|defa|gün|kişi|adet|kilo|bin)|para|borç/i.test(txt)) return 'sayi';
    if (/evde|dükkân|kahve|otel|oda|sokak|yolda|oradaydım|gitmedim|uğramadım/i.test(txt)) return 'yer';
    return 'genel';
  }
  function ilkKelimeler(t, n) { var w = String(t).replace(/\s+/g, ' ').trim().split(' '); return w.slice(0, n).join(' ') + (w.length > n ? '…' : ''); }

  function ipucuDurumu(st, d) {
    var bulunan = st.celiski || [], okunan = st.okunan || [];
    st.ipucuSay = st.ipucuSay || {};
    var okunmamis = st.acik.filter(function (id) { return okunan.indexOf(id) === -1 && belge(id) && !kilitTuru(belge(id)); });
    var kilit = d.belgeler.filter(function (b) { return kilitTuru(b) && st.acik.indexOf(b.id) !== -1 && !kilitAcik(b); })[0];
    var hazir = d.celiskiler.filter(function (c) {
      if (bulunan.indexOf(c.id) !== -1) return false;
      var ib = ifadeBelgesi(cIfade(c)[0]);
      return ib && st.acik.indexOf(ib.id) !== -1 && cKanit(c).some(function (k) { return st.acik.indexOf(k) !== -1; });
    })[0];
    var kalanC = d.celiskiler.filter(function (c) { return bulunan.indexOf(c.id) === -1; });
    var T = function (m, ucretli) { return { m: m, ucretli: !!ucretli }; };

    if (okunmamis.length) {
      var adlar = okunmamis.slice(0, 2).map(function (id) { return '“' + belge(id).ad + '”'; }).join(' ve ');
      return { anahtar: 'okunmamis', baslik: 'Okunmamış belgeler', kademeler: [
        T('Henüz okumadığın ' + okunmamis.length + ' belge var. Önce onları oku; çoğu şey oradan çıkar. Sol listede belgenin yanındaki küçük nokta okunmadığını gösterir.'),
        T('Sırada şunlar var: ' + adlar + (okunmamis.length > 2 ? ' ve ' + (okunmamis.length - 2) + ' belge daha' : '') + '. Okurken saat, yer ve isimleri defterine ya da Notlar sekmesine yaz.')
      ] };
    }
    if (kilit && (!hazir || kilit.tur === 'bulmaca')) {
      var tip = kilit.tur === 'kasa' ? 'kasa' : (kilit.tip || 'bulmaca') + (kilit.mod ? '/' + kilit.mod : '');
      var T0 = {
        kasa: 'Kasanın şifresi dosyanın içinde bir yerde geçiyor: bir tarih, oda numarası ya da plaka olabilir. Dört haneli bir sayı arıyorsun; açıklamayı bir daha oku.',
        sezar: 'Şifreli yazıda her harf alfabede belli sayıda kaydırılmış. Kaç harf kaydırıldığı (ya da anahtar sözcük) dosyadaki bir belgede ya da bulmacanın açıklamasında yazıyor.',
        sirala: 'Kartları zamana göre diz. Her kartta bir olay ya da saat var; bunları tutanaklardaki saatlerle karşılaştır, önce ilk ve son olayı yerine koy.',
        eslestir: 'Kolay eşleşenlerden başla; her kartın karşılığını dosyadaki bir belgede bulacaksın. Kalan kartlar kendiliğinden yerine oturur.',
        izgara: 'Kesin bilgiyle başla: ipuçlarından biri tek bir olasılığa indiriyorsa onu işaretle, sonra elemeye devam et. İpuçları başka belgelerde de olabilir.',
        tarama: 'Sayfayı kurşun kalemle karala; bastırma izi okunur hâle gelir. Bütün sayfayı taramak gerekebilir.',
        'isaretle/buyutec': 'Büyüteçle sahnenin köşelerini gez; küçük yazılar (tarih, etiket, plaka) en çok işine yarayan ayrıntılardır.',
        'isaretle/fark': 'İki görüntüyü yan yana karşılaştır; sonrakinde değişen, eksilen ya da eklenen şeyleri işaretle.',
        'isaretle/plan': 'Planı belgelerdeki yer tarifleriyle karşılaştır; tarifin söylediği noktayı işaretle.',
        'isaretle/metin': 'Açıklamada hangi tür sözcüğü aradığın yazıyor (yazım biçimi ya da o döneme uymayan bir sözcük olabilir). Metni sözcük sözcük oku ve tarife uyanları işaretle.'
      };
      var t0 = T0[tip] || T0[kilit.tip] || 'Bulmacanın girdisi dosyanın içinden geliyor; açıklamayı bir daha oku ve ne istediğini bul.';
      var uzman = window.BULMACA && window.BULMACA.ipucu ? window.BULMACA.ipucu(kilit, (st.bulmaca || {})[kilit.id], 1) : null;
      var data = liste(kilit.ipucu);
      var kd = [T('“' + kilit.ad + '” hâlâ kapalı. ' + t0),
        T(data[0] || uzman || ('Açıklamada şöyle deniyor: “' + ilkKelimeler(String(kilit.aciklama || '').split(/[.!?]s/)[0], 28) + '” Onu cümle cümle oku. Yanlış denemenin bedeli yok, rahatça dene.'))];
      if (data[1]) kd.push(T(data[1]));
      kd.push(T(kilit.tur === 'kasa' ? 'Takılırsan: deneme hakların bitince çilingir kapıyı açar (1 itibar). Oyun burada kilitli kalmaz, acele etme.' : 'Takılırsan: deneme hakların bitince uzman çözümü açar (1 itibar). Oyun burada kilitli kalmaz, acele etme.'));
      return { anahtar: 'kilit-' + kilit.id, baslik: 'Kapalı: ' + kilit.ad, kademeler: kd };
    }
    if (hazir) {
      var ib = ifadeBelgesi(cIfade(hazir)[0]);
      var kb = belge(cKanit(hazir).filter(function (k) { return st.acik.indexOf(k) !== -1; })[0]);
      var ifT = (ib.satirlar.filter(function (r) { return r.id === cIfade(hazir)[0]; })[0] || {}).t || '';
      var kn = cSatir(hazir, kb.id), ksat = kn ? satirMetni(kb, kn[0]) : '';
      var tur = celiskiTuru(ifT + ' ' + ksat);
      return { anahtar: hazir.id, baslik: 'Çelişki aranıyor', rehber: tur, kademeler: [
        T('Dosyada bir tutanak cümlesi var ki başka bir kâğıtla aynı anda doğru olamıyor. ' + REHBER[tur]),
        T('“' + ib.ad + '” tutanağına bir daha dön. ' + (ib.kisi || 'Şüpheli') + ' orada bir şey söylüyor ve açık olan belgelerden biri onu yalanlıyor. Cümleyi bulunca yanındaki “İtiraz et”e bas.'),
        T('“' + ib.ad + '” ile “' + kb.ad + '” belgesini yan yana oku. Biri yanlış söylüyor; belge yalan söylemez. İstersen belge başlığındaki “Yan yana aç” ile ikisini birlikte görebilirsin.', true),
        T('Tutanaktaki cümle şöyle başlıyor: “' + ilkKelimeler(ifT, 7) + '”. “' + kb.ad + '” belgesinin ' + (kn ? satirKonum(kb, kn[0]) : 'ilgili satırı') + ' onu yalanlıyor. Kur: cümleye itiraz et, belgeyi “Kanıt olarak sun” de, o satıra tıkla, “Komisere götür”.', true)
      ] };
    }
    if (kalanC.length) {
      var sup = d.supheliler.filter(function (s) { return !(st.canli && st.canli[s.id] && st.canli[s.id].length); }).map(function (s) { return s.ad; });
      return { anahtar: 'sorgu', baslik: 'Sorgu odası', kademeler: [
        T('Elindeki kâğıtlarla yeni bir çelişki kurulamıyor. Sorgu odasına dön: şüpheliye bir belgeyi masaya koyup sor. Kimsenin kendiliğinden vazgeçmediği bir şey var.'),
        T(sup.length ? 'Henüz sorguya almadığın biri var: ' + sup.slice(0, 3).join(', ') + '. Sorgu odasında “Takıldın mı?” düğmesi soru önerir.' : 'Herkesi en az bir kez sorguladın. Bu kez hangi şüphelinin hangi belgeye tepki verdiğine bak: bir belgeyi masaya koymak başka bir cevap açabilir.'),
        T('Bal’ın kalemi: bir şüpheli bir saat ya da yer söylemişse o saati ya da yeri taşıyan her belgeyi ona göster.')
      ] };
    }
    if (d.iz && window.KARIYER && !window.KARIYER.izBulundu(d.id)) return izDurumu(d, st);
    return { anahtar: 'rapor', baslik: 'Rapor zamanı', kademeler: [
      T('Yeterince şey topladın; bütün çelişkileri buldun. “Savcıya rapor yaz” demeden önce bir düşün: katil, yöntem ve neden birbirini tutuyor mu?'),
      T('Raporda üç belge seçeceksin. Katili, yöntemi ya da nedeni en çok belirleyenleri seç; çoğu zaman çelişkiyle açılan belgeler ağır basar.'),
      T('Rapor reddedilirse savcı yalnız ilk zayıf halkayı söyler. Emin olmadığın bir yerde ilgili belgeyi bir daha oku; kâğıtlar değişmez.')
    ] };
  }

  // Karanfil izi: dosyaya özgü kademeler (bedava)
  function izDurumu(d, st) {
    var iz = d.iz, b = belge(iz.belge), acik = st.acik.indexOf(iz.belge) !== -1, k = liste(iz.satir)[0];
    var T = function (m) { return { m: m, ucretli: false }; };
    return { anahtar: 'iz', baslik: 'Karanfil izi', iz: true, kademeler: [
      T('Bu dosyada arşivden bir şey eksik. Sayfaları sonradan çıkarılmış dosyalarda yerinde kurumuş bir karanfil yaprağı kalır. Belgelerde olması gerekip olmayan bir şeyi ara: listede yazıp dosyada bulunmayan bir ek, sayfa numarasında atlama, “ekte sunulmuştur” denip eklenmemiş bir kâğıt.'),
      T('İz bir ' + (TUR_AD[b.tur] || 'belge') + ' içinde. Bu türün belgelerinde “ek”, “sayfa” ya da “sıra” sözlerine dikkat et.'),
      T(acik ? 'Belge: “' + b.ad + '”. Satırları tek tek oku; arada yeri tuhaf biri var.' : 'Belge: “' + b.ad + '”. Bu belge dosyaya henüz girmedi; çelişkiler ve bulmacalar açtıkça gelir.'),
      T('“' + b.ad + '” belgesinin ' + satirKonum(b, k) + ' yerinde. Satırı fareyle seç (dokunmatikte basılı tut) ve çıkan “Panoya iliştir”e bas. Yanlış seçimin cezası yok.')
    ] };
  }

  var ipucuMevcut = null;
  function ipucuUcretli(t, st) { return t.ucretli && st.itibar >= 4; }
  function ipucuDurumSeridi(st, d) {
    var okunmamis = st.acik.filter(function (id) { return (st.okunan || []).indexOf(id) === -1 && belge(id) && !kilitTuru(belge(id)); }).length;
    var kil = d.belgeler.filter(function (b) { return kilitTuru(b) && st.acik.indexOf(b.id) !== -1; });
    var ac = kil.filter(kilitAcik).length;
    var g = gerekenCeliski(d);
    var s = '<span class="ip-ch' + (okunmamis ? ' dikkat' : '') + '">Okunmamış belge: <b>' + okunmamis + '</b></span>';
    if (kil.length) s += '<span class="ip-ch' + (ac < kil.length ? ' dikkat' : '') + '">Kilit ve bulmaca: <b>' + ac + '/' + kil.length + '</b></span>';
    s += '<span class="ip-ch">Çelişki: <b>' + st.celiski.length + '/' + d.celiskiler.length + '</b>' + (st.celiski.length >= g ? ' (rapor için yeterli)' : ' (rapor için en az ' + g + ')') + '</span>';
    if (d.iz) s += '<span class="ip-ch">Karanfil izi: <b>' + (window.KARIYER && window.KARIYER.izBulundu(d.id) ? 'bulundu' : 'aranıyor') + '</b></span>';
    return '<div class="ip-serit" aria-label="Dosya durumu">' + s + '</div>';
  }
  function ipucuCiz(h) {
    var st = aktif.st, d = aktif.d;
    ipucuMevcut = h;
    var n = Math.min(h.kademeler.length, Math.max(1, st.ipucuSay[h.anahtar] || 1));
    var sonraki = h.kademeler[n];
    var fiyat = sonraki ? (ipucuUcretli(sonraki, st) ? '−1 itibar' : (sonraki.ucretli ? 'bedava: itibarın düşük, Bal acıyor' : 'bedava')) : '';
    var izVar = d.iz && !h.iz && window.KARIYER && !window.KARIYER.izBulundu(d.id);
    modalAc('<p class="ust">' + esc(d.no) + '. Kom. Tahsin Bal’a danıştın</p><h2 id="modal-baslik">Komiser ne diyor?</h2>' +
      ipucuDurumSeridi(st, d) +
      '<p class="ip-baslik">' + esc(h.baslik) + ' <small>ipucu ' + n + '/' + h.kademeler.length + '</small></p>' +
      '<div class="ip-liste">' + h.kademeler.slice(0, n).map(function (t, i) {
        return '<p class="ip-k' + (i === n - 1 ? ' son' : '') + '"><b>' + (i + 1) + '.</b> ' + esc(t.m) + '</p>';
      }).join('') + '</div>' +
      (h.rehber ? '<details class="aciklama-kutu ip-rehber"><summary>Ne aranır? Çelişki türleri</summary>' +
        ['saat', 'yer', 'kisi', 'sayi'].map(function (k) { return '<p>' + esc(REHBER[k]) + '</p>'; }).join('') + '</details>' : '') +
      '<div class="m-actions">' +
      (sonraki ? '<button type="button" class="m-btn" data-act="ipucu-ileri">Daha açık ipucu <small>(' + fiyat + ')</small></button>' : '') +
      (izVar ? '<button type="button" class="m-btn" data-act="ipucu-iz">Karanfil izi için ipucu</button>' : '') +
      '<button type="button" class="m-btn ana" data-act="kapat">Dosyaya dön</button></div>');
  }
  function ipucuVer() {
    var st = aktif.st, d = aktif.d;
    if (st.cozuldu) return;
    st.ipucuKullanilan = (st.ipucuKullanilan || 0) + 1;
    var h = ipucuDurumu(st, d);
    st.ipucuSay[h.anahtar] = Math.max(1, st.ipucuSay[h.anahtar] || 0);
    yaz();
    ipucuCiz(h);
  }
  function ipucuIleri() {
    var st = aktif.st, d = aktif.d;
    var h = ipucuMevcut && ipucuMevcut.iz ? izDurumu(d, st) : ipucuDurumu(st, d);
    var n = Math.max(1, st.ipucuSay[h.anahtar] || 1), t = h.kademeler[n];
    if (!t) { ipucuCiz(h); return; }
    if (ipucuUcretli(t, st)) { st.itibar = Math.max(3, st.itibar - 1); itibarYenile(true); }
    st.ipucuSay[h.anahtar] = n + 1;
    st.ipucuKullanilan = (st.ipucuKullanilan || 0) + 1;
    yaz();
    ipucuCiz(h);
  }
  function ipucuIz() {
    var st = aktif.st, d = aktif.d;
    st.ipucuSay = st.ipucuSay || {};
    st.ipucuSay.iz = Math.max(1, st.ipucuSay.iz || 0);
    yaz();
    ipucuCiz(izDurumu(d, st));
  }

  /* ---------- Karanfil izi ve ★5 rehberi ---------- */
  function izBilgiAc() {
    var d = aktif.d, st = aktif.st, l = d.rapor.ekSorular || [];
    var bulundu = d.iz && window.KARIYER && window.KARIYER.izBulundu(d.id);
    var h;
    if (d.iz) {
      h = '<p class="ust">' + esc(d.no) + '. Beşinci yıldız</p><h2 id="modal-baslik">Karanfil izi nedir, nasıl aranır?</h2>' +
        '<p>Arşivde bazı dosyalardan sayfalar sonradan çıkarılmış; yerinde kurumuş bir karanfil yaprağı kalmış. Bu dosyada böyle bir iz <b>var</b> ve ' + (bulundu ? '<b>zaten buldun</b>' : 'henüz <b>bulunmadı</b>') + '. İzi bulursan beşinci yıldızı alırsın; iz arşivdeki panoya gider ve ana hikâyenin bölümlerini açmaya yarar.</p>' +
        '<h3 class="yd-baslik">Nasıl aranır?</h3>' +
        '<ul class="iz-liste">' +
        '<li><b>Olması gerekip olmayan şeyi ara.</b> İz fazlalık değil, eksiklik olarak görünür.</li>' +
        '<li>Ek listeleri: “Ek-1, Ek-2, Ek-3” yazıyor ama dosyada hepsi yoksa ya da “ekte sunulmuştur” denip ek verilmemişse.</li>' +
        '<li>Sayfa ve sıra numaraları: 1, 2, 4 gibi atlayan bir numara; kayıtlarda eksik bir sıra.</li>' +
        '<li>Dosyanın geri kalanıyla oturmayan tek bir satır: tabloda, tutanakta ya da defterde.</li>' +
        '<li>İz dosyanın herhangi bir belgesinde olabilir; kilitli bir belgede ya da bir bulmacanın arkasında da.</li></ul>' +
        '<h3 class="yd-baslik">Bulunca ne yapılır?</h3>' +
        '<p>Şüpheli satırı fareyle seç (dokunmatik ekranda parmağını basılı tutarak seç). Çıkan <b>Panoya iliştir</b> düğmesine bas. Yanlış seçersen bir şey kaybetmezsin; Bal yalnız “bunu panoya asmaya değmez” der. Takılırsan İpucu düğmesinden <b>Karanfil izi için ipucu</b> iste (bedava ve kademeli).</p>';
    } else {
      var durum = st.tamAciklama ? 'Tamamladın.' : (st.cozuldu ? 'Şimdi dosya kapanış ekranındaki formdan cevaplayabilirsin.' : 'Dosya kapanınca açılır.');
      h = '<p class="ust">' + esc(d.no) + '. Beşinci yıldız</p><h2 id="modal-baslik">Tam açıklama: beşinci yıldızın şartı</h2>' +
        '<p>Bu dosyada karanfil izi aranmaz (dijital çağın dosyaları ve ana hikâye bölümleri). Beşinci yıldız için <b>“tam açıklama”</b> soruları vardır: ' + l.length + ' soru. Rapor kabul edilip dosya kapandıktan sonra çıkarlar ve savcıya gitmeyen yan sırları sorarlar (bir eşyanın kime ait olduğu, bir yalanın neden söylendiği gibi).</p>' +
        '<p><b>Şart:</b> sorulardan hiçbirini yanlış bırakmadan hepsini doğru cevaplamak. ' + (l.length ? 'Üç hakkın var; her denemeden sonra hangi soruların tutmadığı gösterilir, doğru olanlar kalır.' : '') + '</p>' +
        '<p><b>Durum:</b> ' + durum + '</p>' +
        '<p class="kucuk">Cevaplar belgelerde duruyor. Raporda sorulmayan ayrıntıları da okumaya özen göster; şimdiden not tut: kim, ne zaman, neden.</p>';
    }
    modalAc(h + '<div class="m-actions"><button type="button" class="m-btn ana" data-act="kapat">Tamam</button></div>');
  }

  var sonRet = '';
  function gozetim() {
    var d = aktif.d, st = aktif.st;
    if (st.itibar > 0 || st.cozuldu) return;
    st.gozetim = (st.gozetim || 0) + 1;
    st.tavan = st.gozetim > 1 ? 2 : 3;
    st.itibar = 2;
    if (window.KARIYER) window.KARIYER.uyariEkle();
    yaz();
    itibarYenile();
    var eksik = d.celiskiler.filter(function (c) { return st.celiski.indexOf(c.id) === -1; })[0];
    var ipucu = '';
    if (eksik) {
      var ib = ifadeBelgesi(cIfade(eksik)[0]);
      if (ib && st.acik.indexOf(ib.id) !== -1) ipucu = '‘' + ib.ad + '’ tutanağını bir daha oku. Orada bir cümle, dosyadaki bir kâğıtla aynı anda doğru olamıyor.';
      else ipucu = 'Elindeki tutanaklarda yalanı ara; kilitli kâğıtlar ancak bir yalanı çürütünce açılır.';
    }
    modalAc('<p class="ust">' + esc(d.no) + '. Kom. Tahsin Bal’ın odası</p>' +
      '<h2 id="modal-baslik">Gözetim altında</h2>' +
      (sonRet ? '<p class="kucuk">Son ret nedeni: ' + esc(sonRet) + '</p>' : '') +
      '<p>Bal çayını karıştırıyor, sana bakmıyor. “Dosyayı elinden almayacağım. Ama bundan sonra imzanın yanına benimki de girecek.”</p>' +
      (ipucu ? '<p>Kalkarken bir şey daha söylüyor: “' + esc(ipucu) + '”</p>' : '') +
      '<p class="kucuk">İtibarın 2’ye döndü. Bu oynayışta dosyadan en çok ' + st.tavan + ' yıldız alabilirsin. Dosyayı sonra yeniden açıp tam puan için tekrar deneyebilirsin.</p>' +
      '<div class="m-actions"><button type="button" class="m-btn ana" data-act="kapat">Dosyaya dön</button></div>');
    var bar = $('#itibar', caseEl);
    if (bar && !$('.gozetim-damga', caseEl)) bar.insertAdjacentHTML('beforebegin', '<span class="gozetim-damga" title="Bu oynayışta yıldız tavanı düştü">Gözetim altında</span>');
  }

  /* =========================================================
     OLAYLAR
     ========================================================= */
  caseEl.addEventListener('click', function (e) {
    var sat = e.target.closest('[data-sec][data-s]');
    if (sat && !e.target.closest('button') && aktif && secim.kanit) {
      var k = sat.getAttribute('data-s');
      secim.satir = secim.satir === k ? null : k;
      belgeAc(aktif.st.son, true); defterCiz();
      duyuru.textContent = secim.satir ? 'Satır işaretlendi.' : 'Satır işareti kaldırıldı.';
      return;
    }
    var t = e.target.closest('[data-act]');
    if (!t || busy) return;
    var a = t.getAttribute('data-act');
    if (a === 'geri') kapat();
    else if (a === 'ac') belgeAc(t.getAttribute('data-doc'));
    else if (a === 'itiraz') itiraz(t.getAttribute('data-doc'), t.getAttribute('data-id'));
    else if (a === 'sun') sun(t.getAttribute('data-doc'));
    else if (a === 'bildir') bildir();
    else if (a === 'sekme') { sekme = t.getAttribute('data-s'); defterCiz(); }
    else if (a === 'kirpsil') { aktif.st.kirpi.splice(+t.getAttribute('data-i'), 1); yaz(); defterCiz(); }
    else if (a === 'isaret') {
      var s = t.getAttribute('data-s'), k = t.getAttribute('data-k');
      var v = aktif.st.sup[s] = aktif.st.sup[s] || {};
      v[k] = !v[k];
      t.setAttribute('aria-pressed', String(v[k]));
      yaz();
    }
    else if (a === 'cark') cark(+t.getAttribute('data-i'), +t.getAttribute('data-y'));
    else if (a === 'kasa') kasaDene();
    else if (a === 'ipucu') ipucuVer();
    else if (a === 'izbilgi') izBilgiAc();
    else if (a.indexOf('bolme-') === 0 && window.BOLME) window.BOLME.eylem(a, t);
    else if (a === 'rapor') raporAc();
    else if (a === 'sorguodasi') sorguOdasiAc(t.getAttribute('data-s'));
  });

  caseEl.addEventListener('input', function (e) {
    if (!aktif) return;
    if (e.target.id === 'notum') aktif.st.notum = e.target.value;
    else if (e.target.dataset.sup) {
      var s = e.target.dataset.sup;
      (aktif.st.sup[s] = aktif.st.sup[s] || {}).not = e.target.value;
    }
    clearTimeout(caseEl._k);
    caseEl._k = setTimeout(yaz, 400);
  });

  // ok tuşlarıyla belgeler arasında gezinme
  document.addEventListener('keydown', function (e) {
    if (!aktif || busy || caseEl.hidden || !modal.hidden) return;
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    var t = e.target.tagName;
    if (t === 'TEXTAREA' || t === 'INPUT' || t === 'SELECT') return;
    var sira = siraliBelgeler(), no = sira.indexOf(aktif.st.son);
    belgeAc(sira[(no + (e.key === 'ArrowRight' ? 1 : -1) + sira.length) % sira.length]);
  });

  // kasaya rakam yazma
  var kasaImlec = 0;
  caseEl.addEventListener('keydown', function (e) {
    if (!aktif || !$('#kasa', caseEl) || !/^[0-9]$/.test(e.key)) return;
    if (e.target.tagName === 'TEXTAREA') return;
    kasaHane[kasaImlec] = +e.key;
    kasaImlec = (kasaImlec + 1) % 4;
    document.querySelectorAll('#kasa output').forEach(function (o, i) { o.textContent = kasaHane[i]; });
  });

  modal.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]');
    if (!t) return;
    var a = t.getAttribute('data-act');
    if (a === 'kapat') modalKapat();
    if (a === 'geri') { modalKapat(); kapat(); }
    if (a === 'ipucu-ileri') ipucuIleri();
    if (a === 'ipucu-iz') ipucuIz();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!modal.hidden) { modalKapat(); return; }
    if (aktif && !busy && !caseEl.hidden && (secim.ifade || secim.kanit)) {
      secim = { ifade: null, kanit: null, satir: null };
      belgeAc(aktif.st.son, true); defterCiz();
      duyuru.textContent = 'Seçim bırakıldı.';
    }
  });

  /* =========================================================
     BÜYÜTEÇ GEÇİŞİ
     ========================================================= */
  var R0 = 49, M = 1.8;
  function far(p) { return Math.hypot(Math.max(p.x, innerWidth - p.x), Math.max(p.y, innerHeight - p.y)) + 50; }

  function flyOlustur(img) {
    var view = document.createElement('div');
    view.className = 'fly fly-view';
    view.setAttribute('aria-hidden', 'true');
    view.innerHTML = '<div class="lens-view"><div class="lens-content"></div></div>';
    var content = view.querySelector('.lens-content');
    if (img) {
      var im = new Image();
      im.src = img;
      im.alt = '';
      im.style.width = innerWidth + 'px';
      im.style.height = innerHeight + 'px';
      content.appendChild(im);
    }
    var frame = document.createElement('div');
    frame.className = 'fly fly-frame';
    frame.setAttribute('aria-hidden', 'true');
    frame.innerHTML = '<svg viewBox="0 0 120 270"><use href="#loupe"/></svg>';
    document.body.appendChild(view);
    document.body.appendChild(frame);
    function set(x, y, s, rot, freeze, op) {
      var t = 'translate3d(' + x + 'px,' + y + 'px,0) rotate(' + (rot || 0) + 'deg) scale(' + s + ')';
      view.style.transform = frame.style.transform = t;
      if (op != null) view.style.opacity = frame.style.opacity = op;
      var ls = freeze ? 1 : s, cx = freeze ? freeze.x : x, cy = freeze ? freeze.y : y, k = M / ls;
      content.style.transform = 'translate(' + (49 - cx * k) + 'px,' + (49 - cy * k) + 'px) scale(' + k + ')';
    }
    return { set: set, remove: function () { view.remove(); frame.remove(); } };
  }
  function clip(p, r) { caseEl.style.clipPath = 'circle(' + r + 'px at ' + p.x + 'px ' + p.y + 'px)'; }

  function dosyaAc(id, p, img) {
    var d = DAV.filter(function (x) { return x.id === id; })[0];
    if (!d || busy) return;
    busy = true;
    aktif = { d: d, st: durum(d) };
    secim = { ifade: null, kanit: null };
    sekme = 'notlar';
    sonCevap = null;
    kasaHane = [0, 0, 0, 0];
    ciz();
    if (reduce) { gosterildi(); return; }
    var fly = flyOlustur(img);
    caseEl.hidden = false;
    caseEl.style.opacity = '0';
    clip(p, 0);
    var S = far(p) / R0;
    tween(420, spring, function (k) {
      fly.set(p.x, p.y, lerp(0.3, 1, k), lerp(-25, 0, k), null, Math.min(1, k * 3));
    }).then(function () { return wait(280); }).then(function () {
      return tween(1050, easeIn, function (k) {
        var s = lerp(1, S, k);
        fly.set(p.x, p.y, s, 0, p);
        clip(p, R0 * s);
        caseEl.style.opacity = String(Math.min(1, k * 2.4));
      });
    }).then(function () { fly.remove(); gosterildi(); });
  }

  function gosterildi() {
    caseEl.hidden = false;
    caseEl.style.clipPath = '';
    caseEl.style.opacity = '';
    if (window.Arsiv) window.Arsiv.durdur();
    busy = false;
    if (!aktif.st.brifing) { aktif.st.brifing = true; yaz(); brifing(); }
    else { var h = $('h1', caseEl); if (h) h.focus({ preventScroll: true }); }
  }

  function kapat() {
    if (busy || !aktif) return;
    busy = true;
    modalKapat();
    selBtn.hidden = true;
    var id = aktif.d.id;
    function bitir() {
      caseEl.hidden = true;
      caseEl.innerHTML = '';
      caseEl.style.clipPath = '';
      caseEl.style.opacity = '';
      aktif = null;
      busy = false;
      if (window.Arsiv) window.Arsiv.devam();
    }
    if (reduce || !window.Arsiv) {
      if (window.Arsiv) window.Arsiv.goruntu();
      bitir();
      return;
    }
    var img = window.Arsiv.goruntu();
    var p = window.Arsiv.dosyaNoktasi(id);
    var S = far(p) / R0;
    var fly = flyOlustur(img);
    fly.set(p.x, p.y, S, 0, p);
    clip(p, R0 * S);
    tween(950, easeInOut, function (k) {
      var s = lerp(S, 1, k);
      fly.set(p.x, p.y, s, 0, p);
      clip(p, R0 * s);
      caseEl.style.opacity = String(k < 0.55 ? 1 : 1 - (k - 0.55) / 0.45);
    }).then(function () {
      caseEl.hidden = true;
      if (window.Arsiv) window.Arsiv.devam();
      return wait(180);
    }).then(function () {
      return tween(380, easeIn, function (k) { fly.set(p.x, p.y, lerp(1, 0.3, k), lerp(0, 25, k), p, 1 - k); });
    }).then(function () { fly.remove(); bitir(); });
  }

  if (window.ARSIV_KAYIT_BOZUK) setTimeout(function () { try { bildirim('Kayıt dosyası bozuktu; temiz başlangıç yapıldı. Eski veri "arsiv-kayit-1-bozuk" anahtarında saklandı.'); } catch (e) { /* sessiz */ } }, 1500);

  window.Oyun = {
    dosyaAc: dosyaAc, aktif: function () { return aktif; },
    // bolme.js için bağlam (yan yana belge)
    baglam: {
      aktif: function () { return aktif; }, esc: esc, belge: belge, sira: siraliBelgeler, yaz: yaz, bildirim: bildirim, OK_SOL: OK_SOL, OK_SAG: OK_SAG,
      secim: function () { return secim; }, sinifla: function (i, k, s) { return celiskiSinifla(i, k, s); },
      kagit: function (b) { return suslu(kagitHTML(b), b); },
      okundu: function (id) { var st = aktif.st; st.okunan = st.okunan || []; if (st.okunan.indexOf(id) === -1) st.okunan.push(id); var y = st.yeniler.indexOf(id); if (y !== -1) st.yeniler.splice(y, 1); yaz(); listeCiz(); },
      yeniden: function () { belgeAc(aktif.st.son, true); defterCiz(); },
      notlarGoster: function () { sekme = 'notlar'; defterCiz(); },
      sunKal: function (id) { sun(id); }
    }
  };

  // 3B sahne yüklenemezse (WebGL yok, internet yok) oyun yine de oynanabilsin
  setTimeout(function () {
    if (window.Arsiv) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'yedek-giris';
    b.textContent = 'Arşiv yüklenemedi. Dosyayı doğrudan aç';
    b.addEventListener('click', function () {
      b.remove();
      var y = $('#yukleme'); if (y) y.classList.add('bitti');
      dosyaAc(DAV[0].id, { x: innerWidth / 2, y: innerHeight / 2 }, null);
    });
    document.body.appendChild(b);
  }, 12000);
})();
