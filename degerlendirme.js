/*
 * Dosya sonu değerlendirmesi: "Bu dosyayı nasıl buldun?" kartı.
 * Oyuncu yalnız yıldız verir (yorum isteğe bağlı: girilirse 30–50 karakter). Gönderilen kayıt
 * oyuncuya geri gösterilmez; yalnız oyun sahibi (yonetim.html) okur.
 *
 *   Degerlendirme.sor(dava)   oyun.js davaSonu'dan çağrılır; dava = { id, no, baslik }
 *
 * Gönderim: oturum açık ve sunucu Supabase/rest ise sunucuya; değilse ya da hata olursa
 * localStorage kuyruğunda bekler, oturum açılınca/bağlantı gelince gönderilir. Hata oyuna yansımaz.
 * Dosya başına en çok bir değerlendirme (sunucuda da unique). "Şimdi değil" en çok 2 kez sorulur.
 */
(function () {
  'use strict';
  var K_YAPILDI = 'arsiv-degerlendirme-yapildi';   // { davaId: { y: yıldız, t: ISO, atla: n } }
  var K_KUYRUK = 'arsiv-degerlendirme-kuyruk';     // [ { dava, yildiz, yorum, tarih } ]
  var MIN = 0, MAX = 50, KUYRUK_TAVAN = 60, EN_COK_ATLA = 2;

  function oku(k, yedek) { try { var v = JSON.parse(window.localStorage.getItem(k)); return v == null ? yedek : v; } catch (e) { return yedek; } }
  function yaz(k, v) { try { window.localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function uzunluk(s) { return Array.from(s).length; }
  function temizle(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }

  /* ---------- kuyruk ve gönderim ---------- */
  var gidiyor = false;
  function gonder() {
    var S = window.Sunucu;
    if (gidiyor || !S) return Promise.resolve();
    var o = S.oturumHemen && S.oturumHemen();
    if (!o || !oku(K_KUYRUK, []).length) return Promise.resolve();
    gidiyor = true;
    function sonraki() {
      var l = oku(K_KUYRUK, []);
      if (!l.length) return Promise.resolve();
      var k = l[0];
      var p; try { p = Promise.resolve(S.degerlendirmeGonder(k)); } catch (e) { p = Promise.reject(e); }
      return p.then(function () { return true; }, function (e) {
        // Kalıcı red (biçim/kural ihlali): kuyrukta takılmasın. Ağ, oturum, sunucu hatası: sakla, sonra dene.
        return !!(e && (e.http === 400 || e.http === 422 || e.http === 409));
      }).then(function (bitti) {
        if (!bitti) return;
        yaz(K_KUYRUK, oku(K_KUYRUK, []).filter(function (x) { return !(x.dava === k.dava && x.tarih === k.tarih); }));
        return sonraki();
      });
    }
    return sonraki().then(function () { gidiyor = false; }, function () { gidiyor = false; });
  }
  function kuyrugaAl(k) {
    var l = oku(K_KUYRUK, []).filter(function (x) { return x.dava !== k.dava; });
    l.push(k);
    while (l.length > KUYRUK_TAVAN) l.shift();
    yaz(K_KUYRUK, l);
  }

  /* ---------- kart ---------- */
  var kart = null, zamanlayici = null;
  function kapat() {
    clearTimeout(zamanlayici);
    if (kart && kart.parentNode) kart.parentNode.removeChild(kart);
    kart = null;
  }
  function el(ad, sinif, metin) {
    var e = document.createElement(ad);
    if (sinif) e.className = sinif;
    if (metin != null) e.textContent = metin;
    return e;
  }

  function sor(dava) {
    if (!dava || !dava.id) return;
    var y = oku(K_YAPILDI, {})[dava.id];
    if (y && (y.y || (y.atla || 0) >= EN_COK_ATLA)) return;
    kapat();
    clearTimeout(zamanlayici);
    zamanlayici = setTimeout(function () { ac(dava); }, 5000);
  }

  function ac(dava) {
    if (kart) return;
    var secili = 0;
    kart = el('section', 'dg-kart');
    kart.setAttribute('role', 'dialog');
    kart.setAttribute('aria-label', 'Dosya değerlendirmesi');
    var baslik = el('h3', 'dg-baslik', 'Bu dosyayı nasıl buldun?');
    var alt = el('p', 'dg-alt', (dava.no ? dava.no + ' · ' : '') + (dava.baslik || ''));
    var yildizlar = el('div', 'dg-yildizlar');
    yildizlar.setAttribute('role', 'radiogroup');
    yildizlar.setAttribute('aria-label', 'Yıldız (1–5)');
    var dugmeler = [];
    for (var i = 1; i <= 5; i++) (function (n) {
      var b = el('button', 'dg-y', '★');
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', 'false');
      b.setAttribute('aria-label', n + ' yıldız');
      b.addEventListener('click', function () { sec(n); });
      b.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); sec(Math.min(5, (secili || 0) + 1)); dugmeler[Math.min(5, secili) - 1].focus(); }
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); sec(Math.max(1, (secili || 2) - 1)); dugmeler[Math.max(1, secili) - 1].focus(); }
      });
      dugmeler.push(b); yildizlar.appendChild(b);
    })(i);
    var alan = el('textarea', 'dg-yorum');
    alan.rows = 2;
    alan.placeholder = 'Yorum yazmak istersen (en çok ' + MAX + ' karakter)';
    alan.setAttribute('aria-label', 'Yorum (isteğe bağlı)');
    var sayac = el('p', 'dg-sayac', '');
    sayac.setAttribute('aria-live', 'polite');
    var dugmeSatiri = el('div', 'dg-dugmeler');
    var atla = el('button', 'dg-btn', 'Şimdi değil');
    atla.type = 'button';
    var gonderB = el('button', 'dg-btn ana', 'Gönder');
    gonderB.type = 'button';
    gonderB.disabled = true;
    dugmeSatiri.appendChild(atla); dugmeSatiri.appendChild(gonderB);
    var not = el('p', 'dg-not', 'Yalnızca oyunun yapımcısı görür.');
    [baslik, alt, yildizlar, alan, sayac, dugmeSatiri, not].forEach(function (x) { kart.appendChild(x); });
    document.body.appendChild(kart);

    function sec(n) {
      secili = n;
      kart.classList.toggle('secildi', n > 0);
      dugmeler.forEach(function (b, i) {
        b.classList.toggle('acik', i < n);
        b.setAttribute('aria-checked', String(i + 1 === n));
        b.tabIndex = (i + 1 === n || (!n && i === 0)) ? 0 : -1;
      });
      denetle();
    }
    function denetle() {
      var t = temizle(alan.value), n = uzunluk(t), uyari = '';
      if (n === 0) sayac.textContent = 'Yorum isteğe bağlı (en çok ' + MAX + ' karakter); yıldız yeterli.';
      else if (n > MAX) { uyari = 'Biraz kısalt: en çok ' + MAX + ' karakter (şu an ' + n + ').'; sayac.textContent = uyari; }
      else sayac.textContent = n + ' / ' + MAX;
      sayac.classList.toggle('uyari', !!uyari);
      gonderB.disabled = !secili || !!uyari;
      return !uyari;
    }
    alan.addEventListener('input', denetle);
    atla.addEventListener('click', function () {
      var m = oku(K_YAPILDI, {}), e = m[dava.id] || {};
      e.atla = (e.atla || 0) + 1; m[dava.id] = e; yaz(K_YAPILDI, m);
      kapat();
    });
    gonderB.addEventListener('click', function () {
      if (!secili || !denetle()) return;
      var yorum = temizle(alan.value), tarih = new Date().toISOString();
      var m = oku(K_YAPILDI, {});
      m[dava.id] = { y: secili, t: tarih, atla: (m[dava.id] && m[dava.id].atla) || 0 };
      yaz(K_YAPILDI, m);
      kuyrugaAl({ dava: dava.id, yildiz: secili, yorum: yorum || null, tarih: tarih });
      gonder();
      while (kart.firstChild) kart.removeChild(kart.firstChild);
      kart.appendChild(el('h3', 'dg-baslik', 'Teşekkürler.'));
      kart.appendChild(el('p', 'dg-alt', 'Görüşün yapımcıya ulaşacak.'));
      zamanlayici = setTimeout(kapat, 2200);
    });
    sec(0);
    sayac.textContent = 'Yorum isteğe bağlı (en çok ' + MAX + ' karakter); yıldız yeterli.';
    dugmeler[0].focus({ preventScroll: true });
  }

  /* ---------- tetikler ---------- */
  function baslat() {
    gonder();
    if (window.Sunucu && window.Sunucu.dinle) {
      window.Sunucu.dinle(function (o) { if (o && (o.tip === 'oturum' || (o.tip === 'durum' && o.durum === 'eslendi'))) gonder(); });
    }
    window.addEventListener('online', gonder);
    setInterval(gonder, 60000);
  }
  window.Degerlendirme = { sor: sor, gonder: gonder, kuyruk: function () { return oku(K_KUYRUK, []); }, yapildi: function () { return oku(K_YAPILDI, {}); }, kapat: kapat };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', baslat); else setTimeout(baslat, 0);
})();
