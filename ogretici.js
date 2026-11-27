/*
 * Görev brifingi + "Nasıl oynanır?" girişi.
 *
 *   Ogretici.brifing()            görev brifingi kartı (kimsin, arşiv, Karanfil)
 *   Ogretici.ac()                 "Nasıl oynanır?": kısa karşılama kartı, sonra Karanfil 01 GERÇEK oyun
 *                                 ekranında açılır ve ogretici-koc.js (OgrKoc) balonlarla yönlendirir
 *   Ogretici.ilkGirisBrifingi()   boş (brifing kendiliğinden açılmaz)
 *   Ogretici.goruldu()            ders daha önce açıldı mı
 *
 * Koçluk oyun mantığına dokunmaz; bitişte Karanfil 01 sicile bir kez kapanmış yazılır (bkz. ogretici-koc.js).
 */
(function () {
  'use strict';
  var KR = window.KARIYER;
  var AYAR_KEY = 'arsiv-ayar';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/\{\{[^}]*\}\}/g, '…').replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function davalar() { return window.DAVALAR || []; }
  function dava(id) { return davalar().filter(function (d) { return d.id === id; })[0]; }

  /* ---------- tercihler (yalnız görüldü bayrakları) ---------- */
  function ayarOku() { try { return JSON.parse(localStorage.getItem(AYAR_KEY)) || {}; } catch (e) { return {}; } }
  function ayarYaz(k, v) {
    var a = ayarOku(); a[k] = v;
    try { localStorage.setItem(AYAR_KEY, JSON.stringify(a)); } catch (e) { /* kayıt yok, ders sürer */ }
  }

  /* ---------- katman ---------- */
  var katman = document.createElement('div');
  katman.className = 'ogr-katman'; katman.id = 'ogr'; katman.hidden = true;
  katman.setAttribute('role', 'dialog'); katman.setAttribute('aria-modal', 'true'); katman.setAttribute('aria-labelledby', 'ogr-baslik');
  katman.innerHTML = '<div class="ogr-kart" id="ogr-kart"></div>';
  document.body.appendChild(katman);
  var kart = katman.firstChild;
  var onceki = null, tur = null;   // tur: 'brifing' | 'ders'

  function ac(html, sinif, turAd) {
    if (katman.hidden) onceki = document.activeElement;
    kart.className = 'ogr-kart' + (sinif ? ' ' + sinif : '');
    kart.innerHTML = html;
    katman.hidden = false; tur = turAd;
    katman.scrollTop = 0;
    var h = $('#ogr-baslik', kart); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }
  function kapat() {
    if (katman.hidden) return;
    katman.hidden = true; kart.innerHTML = ''; tur = null;
    if (onceki && onceki.focus) { try { onceki.focus({ preventScroll: true }); } catch (e) { /* yok say */ } }
    var o = window.HedefKart; if (o && o.yenile && window.Arsiv) { /* hedef kartı durumu değişmedi */ }
  }
  document.addEventListener('keydown', function (e) {
    if (katman.hidden) return;
    if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); kapat(); return; }
    if (e.key === 'Tab') { // odak katmanda kalsın
      var f = Array.prototype.slice.call(katman.querySelectorAll('button:not([disabled]), input:not([disabled]), summary, [href]')).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      var i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && (i === f.length - 1 || i === -1)) { e.preventDefault(); f[0].focus(); }
    }
  }, true);
  katman.addEventListener('click', function (e) {
    if (e.target === katman && tur === 'brifing') { kapat(); return; }
    var b = e.target.closest('[data-o]');
    if (!b || b.disabled) return;
    var a = b.getAttribute('data-o');
    if (a === 'kapat') { kapat(); if (tur === null && b.getAttribute('data-sonra') === 'ders') ders(); }
    else if (a === 'ders') { kapat(); ders(); }
    else if (a === 'brifing') { kapat(); brifing(); }
    else if (a === 'bitir') { ayarYaz('ders', true); kapat(); }
    else if (a === 'dosya-ac') {
      kapat();
      var p = { x: innerWidth / 2, y: innerHeight / 2 };
      try { if (window.Arsiv && window.Arsiv.dosyaNoktasi) p = window.Arsiv.dosyaNoktasi('ana-01') || p; } catch (err) { /* ortada aç */ }
      if (window.Oyun) window.Oyun.dosyaAc('ana-01', p, null);
    }
    else if (a === 'koc-ac') { kapat(); if (window.OgrKoc) setTimeout(function () { window.OgrKoc.baslat(); }, reduce ? 0 : 120); }
  });

  /* =========================================================
     GÖREV BRİFİNGİ
     ========================================================= */
  function oynanisVerisi() {
    var ana = davalar().filter(function (d) { return d.ana; }).sort(function (a, b) { return a.ana - b.ana; });
    var satirlar = ana.map(function (d) {
      var s = KR ? KR.bolumDurumu(d) : { acik: true, gereken: { y: 0, iz: 0 } };
      var ek = (d.gerekenIz || []).map(function (id) { var x = dava(id); return x ? x.baslik : id; });
      return { no: d.ana, baslik: d.baslik, y: s.gereken ? s.gereken.y : 0, iz: s.gereken ? s.gereken.iz : 0, ek: ek,
        kapandi: !!(KR && KR.dosyaYildiz(d.id) > 0), acik: !!s.acik };
    });
    var yanSayi = davalar().filter(function (d) { return !d.ana; }).length;
    return { satirlar: satirlar, yanSayi: yanSayi, anaSayi: ana.length };
  }


  function brifing(ops) {
    ops = ops || {};
    var o = KR ? KR.ozet() : { rutbe: 'Komiser Yardımcısı' };
    var html =
      '<button type="button" class="ogr-kapat" data-o="kapat" aria-label="Kapat">×</button>' +
      '<p class="ogr-ust">Asayiş Şube, Cinayet Büro. Arşiv İnceleme Birimi</p>' +
      '<h2 id="ogr-baslik">Görev brifingi</h2>' +
      '<span class="br-muhur" aria-hidden="true">GÖREVLENDİRME 2026</span>' +
      '<h3>Kısaca nasıl oynanır?</h3>' +
      '<ol><li>Arşivde bir çekmece, sonra bir dosya seç.</li><li>Belgeleri oku; sorgu tutanaklarındaki iddiaları dosyadaki kayıtlarla karşılaştır.</li><li>Birbirini yalanlayan satırları bulunca “İtiraz et” de, kanıtı sun.</li><li>Şüphelileri sorgula, bulmacaları çöz.</li><li>Savcıya rapor yaz; yıldız, puan ve rütbe kazan.</li></ol>' +
      '<h3>Sen kimsin?</h3>' +
      '<p>Yeni kurulan Arşiv İnceleme Birimi’nin ilk görevlisisin (rütben <b>' + esc(o.rutbe) + '</b>, amirin Komiser Tahsin Bal). Çözülememiş “soğuk” dosyalar burada bekler: belgeler söylemez ama yalan da söylemez.</p>' +
      '<h3>Asıl bahis: Karanfil</h3>' +
      '<p>Ocak 2026’da emekli bir tapu müdürü evinde ölü bulundu; masasında otuz iki yıldır dönmemiş bir yangın dosyası, arasında kurutulmuş bir karanfil vardı. Cevap on beş bölümlük <b>Karanfil</b> hikâyesinde; bölümler yan davalarda bulduğun izlerle açılır (durumu arşivdeki panodan görürsün).</p>' +
      '<div class="ogr-aksiyon">' +
      '<button type="button" class="ogr-btn" data-o="ders" data-a="0">Nasıl oynanır? Adım adım ders</button>' +
      '<button type="button" class="ogr-btn ana" data-o="kapat">' + (ops.ilk ? 'Anladım, göreve başla' : 'Tamam') + '</button></div>';
    ac(html, 'dar', 'brifing');
    ayarYaz('brifing', true);
  }

  // Brifing zorunlu değil: kendiliğinden açılmaz, yalnız arşivdeki "Görev brifingi" çekmecesinden açılır.
  function ilkGirisBrifingi() { /* kapatıldı */ }
  /* =========================================================
     DERS: oyun içi koçluk (ogretici-koc.js). Karanfil 01 gerçek oyun ekranında açılır.
     ========================================================= */
  function ders() {
    ayarYaz('ders', true);
    var kapali = false, d = dava('ana-01');
    try { kapali = !!(KR && KR.dosyaYildiz('ana-01') > 0); } catch (e) { /* yok say */ }
    if (!d || !window.OgrKoc || !window.Oyun) {
      ac('<button type="button" class="ogr-kapat" data-o="kapat" aria-label="Kapat">×</button><h2 id="ogr-baslik">Nasıl oynanır?</h2>' +
        '<p>Ders dosyası bu sürümde yüklenemedi. Arşivde bir çekmece, sonra bir dosya seç; belgeleri oku, ifadelerdeki çelişkileri bul, savcıya rapor yaz.</p>' +
        '<div class="ogr-aksiyon"><button type="button" class="ogr-btn ana" data-o="kapat">Tamam</button></div>', 'dar', 'ders');
      return;
    }
    var h = '<button type="button" class="ogr-kapat" data-o="kapat" aria-label="Kapat">×</button>' +
      '<p class="ogr-ust">Asayiş Şube, Cinayet Büro. Arşiv İnceleme Birimi</p>' +
      '<h2 id="ogr-baslik">Nasıl oynanır?</h2>';
    if (kapali) {
      h += '<p>Karanfil 01 sicilinde zaten kapalı. Dosyayı açıp gezebilirsin; baştan oynamak için dosyadaki “Savcıya rapor yaz” bölümünden “Dosyayı yeniden aç”ı seç (en iyi sonucun saklanır).</p>' +
        '<div class="ogr-aksiyon"><button type="button" class="ogr-btn" data-o="kapat">Kapat</button><button type="button" class="ogr-btn ana" data-o="dosya-ac">Dosyayı aç</button></div>';
    } else {
      h += '<p>Öğrenmenin en iyi yolu oynamak. <b>Karanfil 01</b> dosyasını gerçek oyun ekranında açacağım; balonlar ekrandaki doğru yeri gösterecek ve sen yaptıkça ilerleyecek: belge oku, şüpheli cümleye itiraz et, kanıt sun, satırı işaretle, yeniden sorgula, ipucu al, rapor yaz.</p>' +
        '<p class="ince">Her adımı atlayabilir ya da geri dönebilirsin. Bitirince Karanfil 01 sicilinde kapanmış sayılır (bir kez; ★★★ ve puan). İstersen dosyayı kendin çözmek için de bırakabilirsin.</p>' +
        '<div class="ogr-aksiyon"><button type="button" class="ogr-btn" data-o="kapat">Şimdi değil</button><button type="button" class="ogr-btn ana" data-o="koc-ac">Başla</button></div>';
    }
    ac(h, 'dar', 'ders');
  }


  /* ---------- dışa ---------- */
  window.Ogretici = {
    ac: function () { ders(); },
    brifing: brifing,
    ilkGirisBrifingi: ilkGirisBrifingi,
    goruldu: function () { return !!ayarOku().ders; },
    kapat: kapat,
    oynanisVerisi: oynanisVerisi
  };
})();
