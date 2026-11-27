/*
 * Giriş kutusu: Giriş Yap / Kayıt Ol, misafir devam, oturum durumu, ilerleme eşitleme.
 * Mantık sunucu.js'te; burası yalnız arayüz. #kapi-btn akışına dokunmaz:
 *   - alanlar boşsa ya da oturum açıksa kapı düğmesi doğrudan kapıyı açar (misafir)
 *   - alanlar doluysa önce giriş/kayıt yapılır, sonra kapı açılır
 */
(function () {
  'use strict';
  var S = window.Sunucu;
  function $(s) { return document.querySelector(s); }
  var kutu = $('#giris-kutu');
  if (!kutu) return;
  var kapi = $('#kapi-btn'), ad = $('#gk-ad'), sifre = $('#gk-sifre'), goster = $('#gk-goster');
  var msg = $('#gk-mesaj'), form = $('#gk-form'), hesap = $('#gk-hesap'), cakismaEl = $('#gk-cakisma');
  var sekmeG = $('#gk-sek-giris'), sekmeK = $('#gk-sek-kayit'), not = $('#gk-not'), alt = $('#gk-alt');
  var mod = 'giris', mesgul = false, gecis = false, sureBitti = false;
  var yerelMod = !S || S.tur() === 'yerel';

  function mesaj(t, tur) {
    msg.textContent = t || '';
    msg.className = 'gk-mesaj' + (tur ? ' ' + tur : '');
  }
  function oturumVar() { return !!(S && S.oturumHemen() && !sureBitti); }

  function ciz() {
    var o = S && S.oturumHemen();
    var acik = !!o && !sureBitti;
    form.hidden = acik; $('#gk-sekmeler').hidden = acik; alt.hidden = acik;
    hesap.hidden = !acik;
    if (acik) { $('#gk-hesap-ad').textContent = o.ad; esitYaz(); }
    var kayit = mod === 'kayit';
    sekmeG.classList.toggle('aktif', !kayit); sekmeK.classList.toggle('aktif', kayit);
    sekmeG.setAttribute('aria-selected', String(!kayit)); sekmeK.setAttribute('aria-selected', String(kayit));
    sifre.setAttribute('autocomplete', kayit ? 'new-password' : 'current-password');
    sifre.placeholder = kayit ? 'Şifre (en az 6 karakter)' : 'Şifre';
    if (kayit && yerelMod) { not.hidden = false; not.textContent = 'Hesabın şimdilik bu tarayıcıda saklanır; başka cihazda açılmaz.'; }
    else if (kayit && S && S.tur() === 'supabase') { not.hidden = false; not.textContent = 'Şifreni unutursan sıfırlanamaz; bir yere not et. Hesabın her cihazda açılır.'; }
    else { not.hidden = true; }
  }

  function esitYaz() {
    var el = $('#gk-esit');
    if (!el || !S) return;
    var d = S.durum();
    var t = yerelMod ? 'İlerlemen bu cihazda saklanıyor.'
      : d.durum === 'eslendi' ? 'İlerlemen sunucuyla eşitlendi.'
      : d.durum === 'bekliyor' ? 'İlerlemen sunucuya gönderilecek.'
      : d.durum === 'hata' ? 'Sunucuya gönderilemedi; ilerlemen bu cihazda duruyor.'
      : 'İlerlemen hesabına kaydedilir.';
    el.textContent = t;
    el.className = 'gk-esit' + (d.durum === 'hata' ? ' uyari' : '');
  }

  /* ---------- sekmeler ---------- */
  kutu.addEventListener('click', function (e) {
    var t = e.target.closest('[data-sekme]');
    if (t) { mod = t.getAttribute('data-sekme'); mesaj(''); ciz(); ad.focus(); }
  });
  goster.addEventListener('click', function () {
    var gor = sifre.type === 'password';
    sifre.type = gor ? 'text' : 'password';
    goster.setAttribute('aria-pressed', String(gor));
    goster.textContent = gor ? 'gizle' : 'göster';
    goster.setAttribute('aria-label', gor ? 'Şifreyi gizle' : 'Şifreyi göster');
  });
  [ad, sifre].forEach(function (i) {
    i.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); kapi.click(); } });
    i.addEventListener('input', function () { if (msg.classList.contains('hata')) mesaj(''); });
  });
  kutu.addEventListener('submit', function (e) { e.preventDefault(); });

  /* ---------- kapı düğmesi: giriş/kayıt sonra kapı ---------- */
  function kapiyiAc() { gecis = true; try { kapi.click(); } finally { gecis = false; } }

  // Döngüye girmesin: bir oturumda en çok 3 kez kendiliğinden yenile
  function yenileIzin() {
    try {
      var n = +(sessionStorage.getItem('arsiv-yenileme') || 0);
      if (n >= 3) return false;
      sessionStorage.setItem('arsiv-yenileme', String(n + 1));
    } catch (e) { /* yok say */ }
    return true;
  }
  function yenidenYukle(metin) {
    mesaj(metin || 'İlerlemen yükleniyor…', 'iyi');
    if (yenileIzin()) setTimeout(function () { location.reload(); }, 650);
  }

  function esitleVeDevam(oturumAd, yeniHesap) {
    mesaj('İlerlemen eşitleniyor…', '');
    return S.esitle(true).then(function (r) {
      if (r.sonuc === 'cakisma') { cakismaGoster(r); return; }
      if (r.yenidenYukle) { yenidenYukle(r.sonuc === 'yeni' ? 'Hesabına geçildi, sayfa yenileniyor…' : 'İlerlemen hesabından yüklendi, sayfa yenileniyor…'); return; }
      mesaj((yeniHesap ? 'Hesabın açıldı. Hoş geldin, ' : 'Hoş geldin, ') + oturumAd + '.', 'iyi');
      ciz();
      setTimeout(kapiyiAc, 350);
    });
  }

  function cakismaGoster(r) {
    var y = r.yerel || {}, s = r.sunucu || {};
    form.hidden = true; $('#gk-sekmeler').hidden = true; alt.hidden = true; kapi.hidden = true;
    cakismaEl.hidden = false;
    cakismaEl.innerHTML = '<p><b>Hangi ilerlemeyle devam edelim?</b></p>' +
      '<p>Bu cihazda misafir olarak kaydedilmiş ilerleme var (' + (Number(y.dosya) || 0) + ' dosya, ' + (Number(y.yildiz) || 0) + ' yıldız). Hesabında da ilerleme var (' + (Number(s.dosya) || 0) + ' dosya, ' + (Number(s.yildiz) || 0) + ' yıldız).</p>' +
      '<button type="button" class="gk-sec" data-sec="sunucu">Hesabımdakiyle devam et</button>' +
      '<button type="button" class="gk-sec" data-sec="yerel">Bu cihazdakini hesabıma yaz</button>' +
      '<p class="gk-ince">Seçmediğin ilerleme silinmez: bu cihazda yedek olarak durur (hesaptaki üzerine yazılırsa o gider).</p>';
    mesaj('');
    var ilk = cakismaEl.querySelector('button'); if (ilk) ilk.focus();
  }
  cakismaEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-sec]');
    if (!b) return;
    var sec = b.getAttribute('data-sec');
    cakismaEl.querySelectorAll('button').forEach(function (x) { x.disabled = true; });
    S.cakismaSec(sec).then(function (r) {
      if (r.yenidenYukle) { yenidenYukle(); return; }
      cakismaEl.hidden = true; kapi.hidden = false; ciz(); mesaj('Tamam. İlerlemen hesabına yazıldı.', 'iyi');
      setTimeout(kapiyiAc, 350);
    });
  });

  kutu.addEventListener('click', function (e) {
    if (!e.target.closest('#kapi-btn') || gecis) return;
    if (mesgul) { e.stopPropagation(); e.preventDefault(); return; }
    if (!S || oturumVar()) return;                 // oturum açık ya da sunucu katmanı yok: doğrudan kapı
    var a = ad.value.trim(), p = sifre.value;
    if (!a && !p) return;                          // boş: misafir olarak kapıyı aç
    e.stopPropagation(); e.preventDefault();
    if (!a || !p) { mesaj(!a ? 'Kullanıcı adını yaz.' : 'Şifreni yaz.', 'hata'); (!a ? ad : sifre).focus(); return; }
    mesgul = true; kapi.disabled = true;
    mesaj(mod === 'kayit' ? 'Hesap açılıyor…' : 'Giriş yapılıyor…', '');
    var is = mod === 'kayit' ? S.kayitOl(a, p) : S.girisYap(a, p);
    is.then(function (o) {
      sureBitti = false; sifre.value = '';
      return esitleVeDevam(o.ad, mod === 'kayit');
    }, function (err) {
      mesaj((err && err.message) || 'Bir şey ters gitti. Yeniden dene.', 'hata');
      if (err && (err.kod === 'GECERSIZ_SIFRE' || err.kod === 'HATALI_GIRIS')) { sifre.focus(); sifre.select && sifre.select(); }
      else if (err && (err.kod === 'GECERSIZ_AD' || err.kod === 'AD_ALINMIS')) { ad.focus(); }
    }).then(function () { mesgul = false; kapi.disabled = false; });
  }, true);

  $('#gk-misafir').addEventListener('click', function () { ad.value = ''; sifre.value = ''; mesaj(''); kapiyiAc(); });

  $('#gk-cikis').addEventListener('click', function () {
    var b = this; b.disabled = true; mesaj('Çıkış yapılıyor…', '');
    S.cikisYap().then(function (r) {
      mesaj(r.yedek ? 'Çıkış yapıldı. Gönderilemeyen ilerlemen bu cihazda yedeklendi.' : 'Çıkış yapıldı.', 'iyi');
      setTimeout(function () { location.reload(); }, r.yedek ? 1600 : 500);
    }, function () { b.disabled = false; mesaj('Çıkış yapılamadı.', 'hata'); });
  });

  /* ---------- durum olayları ---------- */
  var bildirim = null;
  function bildirimGoster(metin, dugme, fn) {
    if (!bildirim) {
      bildirim = document.createElement('div');
      bildirim.className = 'hesap-bildirim'; bildirim.setAttribute('role', 'status');
      document.body.appendChild(bildirim);
    }
    bildirim.innerHTML = '<span></span><button type="button" class="hud-btn"></button>';
    bildirim.firstChild.textContent = metin;
    var b = bildirim.querySelector('button'); b.textContent = dugme; b.onclick = fn;
    bildirim.hidden = false;
  }
  if (S) {
    S.dinle(function (o) {
      if (o.tip === 'durum') esitYaz();
      else if (o.tip === 'oturum-bitti') { sureBitti = true; mod = 'giris'; ciz(); mesaj('Oturum süresi doldu. Yeniden giriş yap; ilerlemen bu cihazda duruyor.', 'hata'); }
      else if (o.tip === 'yeniden-yukle') bildirimGoster('Hesabında daha ileri bir kayıt bulundu ve uygulandı.', 'Yeniden yükle', function () { location.reload(); });
    });
  }

  /* ---------- açılışta ---------- */
  ciz();
  var o0 = S && S.oturumHemen();
  if (o0 && !yerelMod) {
    // sunucu hesabıyla açıldı: kapıdan önce kısa bir eşitleme
    var bekle = true;
    kapi.disabled = true; mesaj('İlerlemen eşitleniyor…', '');
    var zaman = setTimeout(function () { if (bekle) { bekle = false; kapi.disabled = false; mesaj(''); } }, 5000);
    S.esitle(false).then(function (r) {
      clearTimeout(zaman);
      if (r.yenidenYukle) {
        if (bekle) { yenidenYukle('İlerlemen hesabından yüklendi, sayfa yenileniyor…'); return; }
        bildirimGoster('Hesabında daha yeni bir ilerleme bulundu.', 'Yeniden yükle', function () { location.reload(); });
      }
      bekle = false; kapi.disabled = false; mesaj(''); esitYaz();
    });
  } else if (o0 && S) {
    S.esitle(false).then(function (r) { if (r.yenidenYukle && yenileIzin()) location.reload(); });
  }

  window.Hesap = { mod: function (m) { mod = m; ciz(); }, ciz: ciz };
})();
