/*
 * Kariyer: yıldızlar, puan, rütbe, karanfil izleri ve ana hikâye kilitleri.
 * Kayıt, oyun.js'in kullandığı aynı localStorage nesnesinin "_kariyer" alanındadır.
 *
 * Dava başına 5 yıldız:
 *   1 Kapanış       rapor kabul edildi
 *   2 Delil zinciri bütün çelişkiler ve bütün kilitler/bulmacalar çözüldü
 *   3 Temiz sicil   dava itibar 4 ya da üstüyle kapandı
 *   4 İlk imza      rapor ilk gönderimde kabul edildi
 *   5 Karanfil      yan davada karanfil izi bulundu; ana bölümde "tam açıklama" soruları bilindi
 * Gözetim (itibar sıfıra düştüyse) o oynayışın yıldız tavanını düşürür. En iyi sonuç saklanır.
 */
window.KARIYER = (function () {
  'use strict';
  var KEY = 'arsiv-kayit-1';

  var YILDIZ_ADLARI = ['Kapanış', 'Delil zinciri', 'Temiz sicil', 'İlk imza', 'Karanfil'];
  var YILDIZ_ACIKLAMA = [
    'Savcı raporu kabul etti.',
    'Bütün çelişkileri buldun ve bütün kilitleri açtın.',
    'Dosyayı itibarın 4 ya da üstündeyken kapattın.',
    'Rapor ilk gönderimde kabul edildi.',
    'Gizli karanfil izini buldun (ya da izsiz dosyada “tam açıklama” sorularının hepsini doğru cevapladın).'
  ];
  var RUTBELER = [
    { ad: 'Komiser Yardımcısı', puan: 0 },
    { ad: 'Komiser', puan: 150 },
    { ad: 'Başkomiser', puan: 450 },
    { ad: 'Emniyet Amiri', puan: 900 },
    { ad: 'Şube Müdür Yardımcısı', puan: 1500 },
    { ad: 'Şube Müdürü', puan: 2300 },
    { ad: 'Emniyet Müdürü', puan: 3200 },
    { ad: 'Soğuk Okuyucu', puan: 4000 }
  ];
  // Ana hikâye bölüm kilitleri: toplam yıldız, doğrulanmış iz sayısı ve (varsa) belirli dosyaların izleri
  var BOLUM_KILIT = [
    { y: 3, iz: 0 }, { y: 9, iz: 1 }, { y: 18, iz: 2 }, { y: 28, iz: 3 }, { y: 38, iz: 4 },
    { y: 48, iz: 5 }, { y: 58, iz: 6 }, { y: 68, iz: 7 }, { y: 78, iz: 8 }, { y: 88, iz: 9 },
    { y: 98, iz: 10 }, { y: 108, iz: 11 }, { y: 118, iz: 13 }, { y: 130, iz: 15 }, { y: 142, iz: 17 }
  ];

  function oku() {
    try { var k = JSON.parse(localStorage.getItem(KEY)); return (k && typeof k === 'object' && !Array.isArray(k)) ? k : {}; } catch (e) { return {}; }
  }
  var bagliKayit = null, bagliYaz = null;
  function kayit() { return bagliKayit || oku(); }
  function kar(k) {
    k = k || kayit();
    function n(x) { return x !== null && typeof x === 'object' && !Array.isArray(x); }
    if (!n(k._kariyer)) k._kariyer = { enIyi: {}, iz: {}, uyari: 0, gorulen: {} };
    ['enIyi', 'iz', 'gorulen'].forEach(function (a) { if (!n(k._kariyer[a])) k._kariyer[a] = {}; });
    return k._kariyer;
  }

  function davalar() { return window.DAVALAR || []; }
  function dava(id) { return davalar().filter(function (d) { return d.id === id; })[0]; }
  function zorluk(d) {
    if (d.zorluk) return d.zorluk;
    var l = (window.ARSIV_KLASORLER || []).concat(window.ARSIV_SOGUK || [], window.ARSIV_YAN || []);
    var k = l.filter(function (x) { return x.id === d.id; })[0];
    return (k && k.zorluk) || 1;
  }
  function yildizDegeri(d) {
    if (d.ana) return d.ana <= 5 ? 20 : d.ana <= 10 ? 25 : 30;
    return [10, 10, 15, 20][zorluk(d)] || 10;
  }

  // Bir oynayışın yıldızları (dava durumu st'den)
  function degerlendir(d, st) {
    var kilitler = d.belgeler.filter(function (b) { return b.tur === 'kasa' || b.tur === 'bulmaca'; });
    var kilitTamam = kilitler.every(function (b) { return st.kilit && st.kilit[b.id]; });
    var coz = !!st.cozuldu;
    var b = [
      coz,
      coz && st.celiski.length >= d.celiskiler.length && kilitTamam,
      coz && (st.bitisItibar != null ? st.bitisItibar : st.itibar) >= 4,
      coz && (st.bitisDeneme || st.deneme) === 1,
      coz && (d.iz ? izBulundu(d.id) : !!st.tamAciklama)
    ];
    var n = b.filter(Boolean).length;
    var tavan = st.tavan || 5;
    return { bayrak: b, sayi: Math.min(n, tavan), tavan: tavan };
  }

  // Dava kapandığında en iyi sonucu sakla; dönüş: { onceki, yeni, puanFarki }
  function kaydet(d, st) {
    var k = kar();
    var v = degerlendir(d, st);
    var onceki = k.enIyi[d.id] || { y: 0, b: [false, false, false, false, false] };
    var yeni = { y: Math.max(onceki.y, v.sayi), b: onceki.b.map(function (x, i) { return x || (v.bayrak[i] && i < v.tavan); }) };
    k.enIyi[d.id] = yeni;
    if (bagliYaz) bagliYaz();
    return { onceki: onceki.y, yeni: yeni.y, bu: v, puanFarki: (yeni.y - onceki.y) * yildizDegeri(d) };
  }

  function dosyaYildiz(id) { var e = kar().enIyi[id]; return e ? e.y : 0; }

  function izBulundu(id) { return !!kar().iz[id]; }
  function izEkle(id) {
    var k = kar();
    if (k.iz[id]) return false;
    k.iz[id] = Date.now();
    if (bagliYaz) bagliYaz();
    return true;
  }
  // Doğrulanmış iz: dosyası kapanmış (en az 1 yıldız) ve izi bulunmuş dava
  function dogrulanmisIzler() {
    var k = kar();
    return Object.keys(k.iz).filter(function (id) { return (k.enIyi[id] || {}).y > 0; });
  }

  function ozet() {
    var k = kar(), y = 0, puan = 0;
    davalar().forEach(function (d) {
      var e = k.enIyi[d.id];
      if (!e) return;
      y += e.y;
      puan += e.y * yildizDegeri(d);
    });
    var r = 0;
    RUTBELER.forEach(function (x, i) { if (puan >= x.puan) r = i; });
    var sonraki = RUTBELER[r + 1] || null;
    return {
      yildiz: y, puan: puan, rutbe: RUTBELER[r].ad, rutbeNo: r,
      sonrakiRutbe: sonraki ? sonraki.ad : null, sonrakiPuan: sonraki ? sonraki.puan : null,
      iz: dogrulanmisIzler().length, uyari: k.uyari || 0,
      enCok: davalar().length * 5
    };
  }

  // Ana hikâye bölümü açık mı? d.ana = bölüm no; d.gerekenIz = ['dava-id', ...]
  function bolumDurumu(d) {
    if (!d || !d.ana) return { acik: true };
    var o = ozet();
    var kilit = BOLUM_KILIT[d.ana - 1] || BOLUM_KILIT[BOLUM_KILIT.length - 1];
    var onceki = davalar().filter(function (x) { return x.ana === d.ana - 1; })[0];
    var oncekiTamam = !onceki || dosyaYildiz(onceki.id) > 0;
    var dogrulanan = dogrulanmisIzler();
    var eksikIz = (d.gerekenIz || []).filter(function (id) { return dogrulanan.indexOf(id) === -1; });
    var eksik = [];
    if (!oncekiTamam) eksik.push('Bölüm ' + (d.ana - 1) + ' kapanmalı');
    if (o.yildiz < kilit.y) eksik.push((kilit.y - o.yildiz) + ' yıldız daha');
    if (o.iz < kilit.iz) eksik.push((kilit.iz - o.iz) + ' karanfil izi daha');
    eksikIz.forEach(function (id) { var x = dava(id); eksik.push('“' + (x ? x.baslik : id) + '” dosyasının izi'); });
    return { acik: !eksik.length, eksik: eksik, gereken: kilit };
  }

  // Sıradaki hedef: henüz açılmamış ilk ana bölüm
  function hedef() {
    var ana = davalar().filter(function (d) { return d.ana; }).sort(function (a, b) { return a.ana - b.ana; });
    for (var i = 0; i < ana.length; i++) {
      var d = ana[i];
      if (dosyaYildiz(d.id) > 0) continue;
      var s = bolumDurumu(d);
      return { dava: d, acik: s.acik, eksik: s.eksik };
    }
    return null;
  }

  function uyariEkle() { var k = kar(); k.uyari = (k.uyari || 0) + 1; if (bagliYaz) bagliYaz(); }

  return {
    bagla: function (k, yazFn) { bagliKayit = k; bagliYaz = yazFn; },
    degerlendir: degerlendir,
    kaydet: kaydet,
    dosyaYildiz: dosyaYildiz,
    izBulundu: izBulundu,
    izEkle: izEkle,
    izler: function () { return Object.keys(kar().iz); },
    sonDosya: function () { return kar().son || null; },
    sonDosyaYaz: function (id) { kar().son = id; if (bagliYaz) bagliYaz(); },
    dogrulanmisIzler: dogrulanmisIzler,
    ozet: ozet,
    bolumDurumu: bolumDurumu,
    hedef: hedef,
    uyariEkle: uyariEkle,
    yildizDegeri: yildizDegeri,
    zorluk: zorluk,
    YILDIZ_ADLARI: YILDIZ_ADLARI,
    YILDIZ_ACIKLAMA: YILDIZ_ACIKLAMA,
    RUTBELER: RUTBELER
  };
})();
