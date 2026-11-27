/*
 * Oyun içi koçluk ("Nasıl oynanır?"): Karanfil 01 (ana-01) GERÇEK oyun ekranında açılır; ekranda ilgili
 * öğeyi çerçeveleyen (spot ışığı) küçük bir balon oyuncuyu adım adım yönlendirir.
 *
 *   OgrKoc.baslat()    Karanfil 01'i açar ve koçu başlatır (Ogretici.ac çağırır)
 *   OgrKoc.durdur()    koçu kapatır
 *   OgrKoc.calisiyor() koç açık mı
 *
 * Oyun mantığına dokunmaz: yalnız window.Oyun.aktif() / Oyun.baglam.secim() durumunu okur ve DOM'u dinler.
 * Adım ilerlemesi oyuncunun GERÇEK eylemine bağlıdır (belge okuma, itiraz, kanıt sunma, satır işaretleme,
 * çelişki bildirme...). Her adımda Geri / Atla vardır.
 * Bitişte (oyuncu "Kapanmış say" derse) Karanfil 01 kayda bir kez, ★1-3 ile işlenir (bkz. otomatikKapat).
 */
(function () {
  'use strict';
  var DAVA_ID = 'ana-01', AYAR_KEY = 'arsiv-ayar';
  var CELISKI = 'a1-c1', IFADE = 'ha1a', KANIT = 'a1-kamera', SIFIR = 'a1-hamdi1', YENI = 'a1-hamdi2';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function gorunur(e) { return !!(e && (e.offsetWidth || e.offsetHeight || e.getClientRects().length)); }
  function ayarOku() { try { return JSON.parse(localStorage.getItem(AYAR_KEY)) || {}; } catch (e) { return {}; } }
  function ayarYaz(k, v) { var a = ayarOku(); a[k] = v; try { localStorage.setItem(AYAR_KEY, JSON.stringify(a)); } catch (e) { /* kayıt yok */ } }

  /* ---------- oyun durumu (yalnız okuma) ---------- */
  function oyun() { return window.Oyun; }
  function A() { var o = oyun(); return o && o.aktif && o.aktif(); }
  function ST() { var a = A(); return a ? a.st : null; }
  function SEC() { var o = oyun(); try { return (o && o.baglam && o.baglam.secim()) || {}; } catch (e) { return {}; } }
  function modalAcik() { var m = $('#modal'); return !!(m && !m.hidden); }
  function dava() { var a = A(); return a ? a.d : null; }
  function davaEl() { return $('#dava'); }
  function okundu(id) { var st = ST(); return !!(st && (st.okunan || []).indexOf(id) !== -1); }
  function celiskiBulundu(id) { var st = ST(); return !!(st && st.celiski.indexOf(id) !== -1); }
  function supheliId(ad) {
    var d = dava(), r = null;
    if (d) (d.supheliler || []).forEach(function (s) { if (!r && String(s.ad).indexOf(ad) !== -1) r = s.id; });
    return r;
  }

  /* ---------- hedef bulucular ---------- */
  function gor(sel) { var l = $$(sel, davaEl()).filter(gorunur); return l[0] || null; }
  function belgeDugme(id) { return gor('#liste .doc-btn[data-doc="' + id + '"]'); }
  function tabDugme(s) { return gor('.notebook .tab[data-s="' + s + '"]'); }
  function satirlar(belge, anahtarlar) {
    return anahtarlar.map(function (k) { return gor('#viewer [data-s="' + k + '"]'); }).filter(Boolean);
  }
  function kameraSatirlari() {
    var c = dava() && dava().celiskiler.filter(function (x) { return x.id === CELISKI; })[0];
    var k = c ? [].concat(c.satir) : [];
    if (SEC().kanit !== KANIT && ST() && ST().son !== KANIT) return [];
    return satirlar(KANIT, k);
  }

  /* ---------- adımlar ---------- */
  var ADIMLAR = [
    {
      ad: 'Görevlendirme',
      baslik: 'Dosya açıldı',
      metin: 'Bu gerçek bir dosya: Karanfil 01. Her dosya amirinin yazısıyla başlar. Yazıyı oku, sonra “Dosyayı incele”ye bas.',
      hedef: function () { return modalAcik() ? $('#modal .m-btn.ana') : null; },
      tamam: function () { var st = ST(); return !!(st && st.brifing && !modalAcik() && davaEl() && !davaEl().hidden); },
      ok: 'Güzel. Şimdi belgelere geçelim.'
    },
    {
      ad: 'Belgeler',
      baslik: 'Belgeleri oku',
      metin: function () {
        var st = ST(), n = st ? Math.min(3, (st.okunan || []).length) : 0;
        return 'Dosyanın bütün belgeleri solda (dar ekranda üstte) duruyor. Birine tıkla, oku. Okumadıkların yanında küçük bir nokta var. Üç belge oku (' + n + '/3); Olay yeri ve Otopsi iyi bir başlangıç.';
      },
      hedef: function () { return gor('.index'); },
      tamam: function () { var st = ST(); return !!(st && (st.okunan || []).length >= 3); },
      ok: 'Üç belge okundu.',
      defter: 'kapat'
    },
    {
      ad: 'Sorgu',
      baslik: 'Şüphelinin sözünü bul',
      metin: 'Sorgu tutanakları, şüphelilerin söylediklerini içerir. Kapıcı Hamdi’nin tutanağını aç: “Hamdi” adlı belge.',
      hedef: function () { return belgeDugme(SIFIR); },
      tamam: function () { var st = ST(); return !!(st && (st.son === SIFIR || okundu(SIFIR) && SEC().ifade)); },
      ok: 'Tutanak açık.',
      defter: 'kapat'
    },
    {
      ad: 'İtiraz',
      baslik: 'Şüpheli cümleye itiraz et',
      metin: function () {
        var s = SEC();
        var yanlis = s.ifade && s.ifade.id !== IFADE ? ' Öğretici için şu cümleyi seç: “Akşam sekizden sonra apartmana kimse girmedi…”.' : '';
        if (!gor('#viewer .itiraz-btn[data-id="' + IFADE + '"]')) return 'Önce Hamdi’nin sorgu tutanağını aç (listede “İfade: Hamdi”); sonra şüpheli cümleye itiraz edeceksin.';
        return 'Hamdi “Akşam sekizden sonra apartmana kimse girmedi” diyor. Böyle kesin sözler başka bir belgeyle çelişebilir. Cümlenin yanındaki “İtiraz et”e bas.' + yanlis;
      },
      hedef: function () { return gor('#viewer .itiraz-btn[data-id="' + IFADE + '"]') || gor('#viewer .satir.c[data-id="' + IFADE + '"]') || belgeDugme(SIFIR); },
      tamam: function () { var s = SEC(); return !!(s.ifade && s.ifade.id === IFADE) || celiskiBulundu(CELISKI); },
      ok: 'İfade defterdeki “İfade” kutusuna girdi.',
      defter: 'kapat'
    },
    {
      ad: 'Kanıt',
      baslik: 'Sözü yalanlayan belgeyi aç',
      metin: 'Şimdi bu sözü hangi belge yalanlayabilir? Apartmanın karşısındaki bakkalın kamera kayıtlarına bak: “Bakkal kamerası” belgesini aç.',
      hedef: function () { return belgeDugme(KANIT); },
      tamam: function () { var st = ST(); return !!(st && (st.son === KANIT || SEC().kanit === KANIT)) || celiskiBulundu(CELISKI); },
      ok: 'Kayıt açık.',
      onkosul: 'ifade',
      defter: 'kapat'
    },
    {
      ad: 'Sun',
      baslik: 'Belgeyi kanıt olarak sun',
      metin: 'Belgenin üstündeki “Kanıt olarak sun” düğmesi, bu belgeyi sözü çürütmek için seçer.',
      hedef: function () { return gor('#viewer .sun-btn[data-act="sun"][data-doc="' + KANIT + '"]') || belgeDugme(KANIT); },
      tamam: function () { return SEC().kanit === KANIT || celiskiBulundu(CELISKI); },
      ok: 'Belge kanıt olarak seçildi.',
      onkosul: 'ifade',
      defter: 'kapat'
    },
    {
      ad: 'Satır',
      baslik: 'Yalanlayan satırı işaretle',
      metin: 'Belgenin tamamı değil, tek bir satır yalanlıyor. Çerçevelenen satırlardan birine tıkla: o gece apartmana girip çıkan biri var. Sözle satır aynı renkte (A) eşleşir.',
      hedef: function () { var l = kameraSatirlari(); return l.length ? l : gor('#viewer'); },
      tamam: function () {
        var c = dava() && dava().celiskiler.filter(function (x) { return x.id === CELISKI; })[0], s = SEC();
        return !!(c && s.satir && [].concat(c.satir).indexOf(s.satir) !== -1) || celiskiBulundu(CELISKI);
      },
      ok: 'Satır işaretlendi. Defterde iki taraf aynı renkte.',
      onkosul: 'kanit',
      defter: 'kapat'
    },
    {
      ad: 'Bildir',
      baslik: 'Komisere götür',
      metin: 'İfade, kanıt ve satır hazır; defterde de aynı renkte. “Komisere götür”e bas. Doğruysa şüpheli yeniden sorgulanır. Yanlışsa itibarın gider (ilk yanlış yer hakların ücretsiz).',
      hedef: function () { return gor('.notebook .bildir'); },
      tamam: function () { return celiskiBulundu(CELISKI); },
      ok: 'Çelişki kabul edildi.',
      onkosul: 'satir',
      defter: 'ac'
    },
    {
      ad: 'Yeni belge',
      baslik: 'Kilitli belge açıldı',
      metin: 'Hamdi yeniden sorgulandı: listeye yeni bir belge düştü (“yeni” etiketi). Çelişkiler ve bulmacalar yeni belgeleri açar. Aç ve oku.',
      hedef: function () { return belgeDugme(YENI); },
      tamam: function () { return okundu(YENI); },
      ok: 'Yeni ifade okundu.',
      defter: 'kapat'
    },
    {
      ad: 'Bulmaca',
      baslik: 'Bulmacalar',
      metin: 'Bazı belgeler “bulmaca” etiketli: dosyanın başka belgelerine bakarak çözülür, çözünce yeni belge açılır. Birini aç ve yönergesini oku (çözmen şart değil).',
      hedef: function () { return belgeDugme('a1-tarama') || belgeDugme('a1-sirala'); },
      tamam: function () { var st = ST(); return !!(st && (st.son === 'a1-tarama' || st.son === 'a1-sirala' || (st.kilit && (st.kilit['a1-tarama'] || st.kilit['a1-sirala'])))); },
      ok: 'Bulmaca açık.',
      defter: 'kapat'
    },
    {
      ad: 'Sorgu odası',
      baslik: 'Sorgu odası',
      metin: function () {
        if (modalAcik() && $('#modal-ic.sorgu-oda')) return 'Sorgu odasındasın: şüpheliye soru sor, elindeki belgeleri göster. Konuşman bitince pencereyi kapat.';
        var t = tabDugme('supheli');
        if (t && !t.classList.contains('aktif')) return 'Defterde “Şüpheliler” sekmesine geç.';
        return '“Sorgu odasına al” ile şüpheliyi yüz yüze sorgularsın. Hamdi ile dene.';
      },
      hedef: function () {
        if (modalAcik()) return null;
        var t = tabDugme('supheli');
        if (t && !t.classList.contains('aktif')) return t;
        var id = supheliId('Hamdi');
        return gor('.notebook .sorgu-btn[data-s="' + id + '"]') || gor('.notebook .sorgu-btn');
      },
      tamam: function () { return !!(S && S.f.oda && !modalAcik()); },
      ok: 'Sorgu odasından çıktın.',
      defter: 'ac'
    },
    {
      ad: 'İpucu',
      baslik: 'Takılırsan: İpucu',
      metin: 'Komiser Bal’a danışabilirsin. İlk iki kademe bedava; ipucu yön verir, cevabı söylemez. Düğmeye bas, oku ve kapat.',
      hedef: function () { return modalAcik() ? null : gor('.bar-ipucu'); },
      tamam: function () { return !!(S && S.f.ipucu && !modalAcik()) || !!(ST() && ST().cozuldu); },
      ok: 'Gerektiğinde yine danışabilirsin.',
      defter: 'kapat'
    },
    {
      ad: 'Rapor',
      baslik: 'Savcıya rapor',
      metin: 'Çelişkileri bulunca “Savcıya rapor yaz”ı kullanırsın: kimin, nasıl, hangi belgelerle suçlandığını seçersin. Kabul edilirse dosya kapanır ve yıldız kazanırsın. Şimdi raporu aç, göz at ve kapat; göndermek zorunda değilsin.',
      hedef: function () { return modalAcik() ? null : gor('.bar-report'); },
      tamam: function () { return !!(S && S.f.rapor && !modalAcik()) || !!(ST() && ST().cozuldu); },
      ok: 'Rapor böyle yazılır.',
      defter: 'kapat'
    },
    { ad: 'Bitiş', baslik: 'Öğretici bitti', son: true, hedef: function () { return null; }, tamam: function () { return false; }, defter: 'kapat' }
  ];

  /* ---------- durum ---------- */
  var S = null;   // { idx, inceleme, f:{}, okBitis, anahtar, zaman, obs, kapali }
  var halka = null, balon = null;

  function kur() {
    halka = document.createElement('div'); halka.className = 'koc-halka'; halka.hidden = true; halka.setAttribute('aria-hidden', 'true');
    balon = document.createElement('div'); balon.className = 'koc-balon'; balon.hidden = true;
    balon.setAttribute('role', 'status'); balon.setAttribute('aria-live', 'polite');
    document.body.appendChild(halka); document.body.appendChild(balon);
    balon.addEventListener('click', function (e) {
      var b = e.target.closest('[data-k]');
      if (!b || !S) return;
      var k = b.getAttribute('data-k');
      if (k === 'geri') git(S.idx - 1, true);
      else if (k === 'atla') { if (!S.inceleme) S.atlanan = Math.max(S.atlanan || 0, S.idx + 1); git(S.idx + 1, S.inceleme); }
      else if (k === 'kapat') durdur();
      else if (k === 'kapat-say') bitir(true);
      else if (k === 'kendim') bitir(false);
      else if (k === 'kal') durdur();
      else if (k === 'don') { durdur(); var g = $('#dava .bar-back'); if (g) g.click(); }
    });
  }

  function belgeTikGozle(e) {
    if (!S) return;
    var t = e.target;
    if (t.closest && t.closest('.bar-ipucu')) S.f.ipucu = true;
    if (t.closest && t.closest('.bar-report')) S.f.rapor = true;
  }

  function git(i, inceleme) {
    if (!S) return;
    S.idx = Math.max(0, Math.min(ADIMLAR.length - 1, i));
    S.inceleme = !!inceleme;
    S.okBitis = 0; S.anahtar = ''; S.girdi = false;
    adimaGirdi();
    ciz();
  }

  // adıma girerken: defteri aç/kapat (dar ekran çekmecesi), hedefi görünür kıl
  function adimaGirdi() {
    var a = ADIMLAR[S.idx];
    S.girdi = true;
    var nb = $('.notebook'), tut = $('.cz-tutamac');
    if (a.defter && nb && tut && gorunur(tut)) {
      var acik = nb.classList.contains('cz-acik');
      if ((a.defter === 'ac') !== acik) tut.click();
    }
    S.kaydir = true;
  }

  function onkosulBozuk(a) {
    var s = SEC();
    if (celiskiBulundu(CELISKI)) return null;
    if (a.onkosul === 'ifade' && !(s.ifade && s.ifade.id === IFADE)) return 3;
    if (a.onkosul === 'kanit' && !(s.ifade && s.ifade.id === IFADE)) return 3;
    if (a.onkosul === 'kanit' && s.kanit !== KANIT) return 5;
    if (a.onkosul === 'satir') {
      if (!(s.ifade && s.ifade.id === IFADE)) return 3;
      if (s.kanit !== KANIT) return 5;
      if (!s.satir) return 6;
    }
    return null;
  }

  /* ---------- renkli eşleşme (A): ifade, kanıt satırları ---------- */
  function isaretle() {
    var kok = davaEl();
    if (!kok) return;
    $$('.koc-es', kok).forEach(function (e) { e.classList.remove('koc-es'); });
    if (!S || S.idx < 3 || S.idx > 7) return;
    var s = SEC();
    if (!(s.ifade && s.ifade.id === IFADE)) return;
    var c = $('#viewer .satir.c[data-id="' + IFADE + '"]', kok); if (c) c.classList.add('koc-es');
    var slots = $$('.notebook .slot', kok);
    if (slots[0]) slots[0].classList.add('koc-es');
    if (S.idx >= 6 && ST() && (SEC().kanit === KANIT || ST().son === KANIT)) kameraSatirlari().forEach(function (e) { e.classList.add('koc-es'); });
    if (s.satir && slots[1]) slots[1].classList.add('koc-es');
  }

  /* ---------- çizim ---------- */
  function birlesikRect(h) {
    var l = [].concat(h).filter(Boolean), r = null;
    l.forEach(function (e) {
      var b = e.getBoundingClientRect();
      if (!b.width && !b.height) return;
      r = r ? { l: Math.min(r.l, b.left), t: Math.min(r.t, b.top), r: Math.max(r.r, b.right), b: Math.max(r.b, b.bottom) } : { l: b.left, t: b.top, r: b.right, b: b.bottom };
    });
    return r;
  }

  function adimMetni(a) { return typeof a.metin === 'function' ? a.metin() : a.metin; }

  function ciz() {
    if (!S) return;
    var a = ADIMLAR[S.idx], toplam = ADIMLAR.length - 1;
    var ok = S.okBitis && Date.now() < S.okBitis;
    var metin = a.son ? sonMetni() : (ok ? a.ok : adimMetni(a));
    var bozuk = !a.son && !ok && !(S.atlanan >= S.idx) ? onkosulBozuk(a) : null;
    if (bozuk != null && !S.inceleme) { git(bozuk, false); return; }
    var anahtar = S.idx + '|' + (ok ? 1 : 0) + '|' + metin + '|' + (S.sonuc ? 1 : 0) + '|' + S.inceleme;
    if (anahtar !== S.anahtar) {
      S.anahtar = anahtar;
      var alt;
      if (S.sonuc) alt = '<button type="button" class="koc-btn" data-k="kal">Dosyada kal</button><button type="button" class="koc-btn ana" data-k="don">Arşive dön</button>';
      else if (a.son) alt = '<button type="button" class="koc-btn" data-k="geri">Geri</button><button type="button" class="koc-btn" data-k="kendim">Kendim çözeceğim</button><button type="button" class="koc-btn ana" data-k="kapat-say">Kapanmış say</button>';
      else alt = (S.idx > 0 ? '<button type="button" class="koc-btn" data-k="geri">Geri</button>' : '') +
        '<button type="button" class="koc-btn" data-k="atla">' + (S.inceleme ? 'İleri' : 'Bu adımı atla') + '</button>';
      var nokta = '';
      for (var i = 0; i < toplam; i++) nokta += '<i class="' + (i < S.idx ? 'bitti' : (i === S.idx ? 'su' : '')) + '"></i>';
      balon.innerHTML = '<div class="koc-ust"><span class="koc-sayac">' + (a.son ? 'Bitti' : 'Adım ' + (S.idx + 1) + ' / ' + toplam) + '</span>' +
        '<span class="koc-noktalar" aria-hidden="true">' + nokta + '</span>' +
        '<button type="button" class="koc-x" data-k="kapat" aria-label="Öğreticiyi kapat" title="Öğreticiyi kapat">×</button></div>' +
        '<h3>' + esc(S.sonuc ? S.sonuc.baslik : (ok ? 'Tamam' : a.baslik)) + '</h3>' +
        '<p>' + (S.sonuc ? S.sonuc.html : esc(metin)) + '</p>' +
        '<div class="koc-alt">' + alt + '</div>';
      balon.classList.toggle('ok', !!ok);
      balon.hidden = false;
    }
    konumla();
  }

  function konumla() {
    if (!S) return;
    var a = ADIMLAR[S.idx];
    var h = (S.sonuc || a.son) ? null : a.hedef();
    var r = h ? birlesikRect(h) : null;
    var W = innerWidth, H = innerHeight;
    if (r && S.kaydir) {
      S.kaydir = false;
      var ilk = [].concat(h)[0];
      if (r.t < 0 || r.b > H || r.l < 0 || r.r > W) { try { ilk.scrollIntoView({ block: 'center', inline: 'center', behavior: 'auto' }); } catch (e) { /* eski tarayıcı */ } r = birlesikRect(h); }
    }
    if (r) {
      var p = 6;
      halka.style.left = (r.l - p) + 'px'; halka.style.top = (r.t - p) + 'px';
      halka.style.width = (r.r - r.l + 2 * p) + 'px'; halka.style.height = (r.b - r.t + 2 * p) + 'px';
      halka.hidden = false;
    } else halka.hidden = true;

    var bw = balon.offsetWidth, bh = balon.offsetHeight, m = 10, x, y;
    balon.classList.remove('dar-alt', 'dar-ust');
    if (W <= 860) {
      // dar ekran: hedef alt yarıdaysa balon üstte, değilse altta (defter çekmecesinin üstünde)
      var altta = !r || (r.t + r.b) / 2 < H * 0.5;
      balon.style.left = m + 'px'; balon.style.right = m + 'px'; balon.style.width = 'auto';
      if (altta) { balon.style.top = 'auto'; balon.style.bottom = 'calc(58px + env(safe-area-inset-bottom, 0px))'; }
      else { balon.style.bottom = 'auto'; balon.style.top = 'calc(8px + env(safe-area-inset-top, 0px))'; }
      return;
    }
    balon.style.right = 'auto'; balon.style.bottom = 'auto'; balon.style.width = '';
    bw = balon.offsetWidth; bh = balon.offsetHeight;
    if (!r) { // hedefsiz: sağ alt köşe, sorgu odası/rapor penceresini örtmesin
      x = W - bw - 18; y = H - bh - 18;
    } else if (r.b + 14 + bh < H) { x = r.l; y = r.b + 14; }
    else if (r.t - 14 - bh > 0) { x = r.l; y = r.t - 14 - bh; }
    else if (r.r + 14 + bw < W) { x = r.r + 14; y = Math.max(m, r.t); }
    else if (r.l - 14 - bw > 0) { x = r.l - 14 - bw; y = Math.max(m, r.t); }
    else { x = W - bw - 18; y = H - bh - 18; }
    // hedefi örtüyorsa: köşe/kenar adayları arasından en az örtüşeni seç
    function ort(px, py) {
      if (!r) return 0;
      var ox = Math.max(0, Math.min(px + bw, r.r) - Math.max(px, r.l)), oy = Math.max(0, Math.min(py + bh, r.b) - Math.max(py, r.t));
      return ox * oy;
    }
    x = Math.max(m, Math.min(W - bw - m, x)); y = Math.max(m, Math.min(H - bh - m, y));
    if (r && ort(x, y) > 0) {
      var ad = [[W - bw - 18, H - bh - 18], [18, H - bh - 18], [W - bw - 18, m], [m, m], [W - bw - 18, (H - bh) / 2], [m, (H - bh) / 2]];
      var en = ort(x, y);
      ad.forEach(function (c) { var o = ort(c[0], c[1]); if (o < en) { en = o; x = c[0]; y = c[1]; } });
    }
    balon.style.left = x + 'px'; balon.style.top = y + 'px';
  }

  /* ---------- döngü ---------- */
  function tik() {
    if (!S) return;
    var a0 = A();
    if (!a0 || a0.d.id !== DAVA_ID) {
      // dosya henüz açılıyor mu, yoksa kapandı mı?
      if (S.acildi) { durdur(); return; }
      if (Date.now() - S.basladi > 15000) durdur();
      return;
    }
    var kok = davaEl();
    if (!kok || kok.hidden) return;
    S.acildi = true;
    if (!S.girdi) { git(S.idx, false); }
    // sorgu odası görüldü mü?
    if (modalAcik() && $('#modal-ic.sorgu-oda')) S.f.oda = true;
    var a = ADIMLAR[S.idx];
    if (S.sonuc) { isaretle(); ciz(); return; }
    if (!a.son) {
      if (S.okBitis) {
        if (Date.now() >= S.okBitis) { S.okBitis = 0; ilerle(); return; }
      } else if (a.tamam()) {
        if (S.inceleme) { /* gözden geçirme: oyuncu İleri der */ }
        else { S.okBitis = Date.now() + (reduce ? 300 : 800); S.anahtar = ''; }
      } else if (S.inceleme) S.inceleme = false;
    }
    isaretle();
    ciz();
  }

  // sıradaki adım; oyuncunun zaten yaptığı adımlar atlanır
  function ilerle() {
    var i = S.idx + 1;
    while (i < ADIMLAR.length - 1 && ADIMLAR[i].tamam() && !ADIMLAR[i].olay) i++;
    // bulmaca adımı bitti: ekranda açık kalan bulmaca belgesini kapat (yeni sorgu belgesine dön)
    if (ADIMLAR[S.idx] && ADIMLAR[S.idx].ad === 'Bulmaca') {
      var st0 = ST();
      if (st0 && (st0.son === 'a1-tarama' || st0.son === 'a1-sirala')) { var yb = belgeDugme(YENI); if (yb) { try { yb.click(); } catch (e) { /* sessiz */ } } }
    }
    git(i, false);
  }

  /* ---------- bitiş: Karanfil 01'i kayda işle ---------- */
  function otomatikKapat() {
    var d = dava(), st = ST();
    if (!d || !st || !window.KARIYER) return null;
    if (d.id !== DAVA_ID) return null;
    var KR = window.KARIYER;
    if (st.cozuldu || KR.dosyaYildiz(d.id) > 0 || ayarOku().ogrKapandi) { ayarYaz('ogrKapandi', true); return { zaten: true, y: KR.dosyaYildiz(d.id) }; }
    // dosya durumu: bütün çelişkiler bulundu, bütün kilitler açıldı, savcı raporu kabul etti
    st.celiski = d.celiskiler.map(function (c) { return c.id; });
    st.kilit = st.kilit || {};
    d.belgeler.forEach(function (b) {
      if (b.tur === 'kasa' || b.tur === 'bulmaca') st.kilit[b.id] = true;
      if (st.acik.indexOf(b.id) === -1) st.acik.push(b.id);
    });
    st.yeniler = [];
    st.cozuldu = true;
    st.bitisItibar = Math.max(st.itibar, 4);   // temiz sicil: öğreticide yapılan yanlışlar cezalandırılmaz
    st.bitisDeneme = Math.max(2, st.deneme || 0); // "ilk imza" yıldızı öğreticiyle verilmez
    var once = KR.ozet();
    var k = KR.kaydet(d, st);                  // kayıt yazılır (oyun.js yaz kancası)
    var sonra = KR.ozet();
    ayarYaz('ogrKapandi', true);
    ayarYaz('ders', true);
    try { oyun().baglam.yaz(); } catch (e) { /* kayıt yok */ }
    return { yeni: true, y: k.yeni, puan: k.puanFarki, toplam: sonra.puan, onceki: once.puan, rutbe: sonra.rutbe };
  }

  function arayuzuYenile() {
    var bar = $('#dava .bar-report'); if (bar) bar.textContent = 'Dosya kapandı';
    var ip = $('#dava .bar-ipucu'); if (ip) ip.remove();
    try { oyun().baglam.yeniden(); } catch (e) { /* yok say */ }
  }

  function bitir(kapat) {
    ayarYaz('ders', true);
    if (!kapat) { durdur(); return; }
    var r = otomatikKapat();
    if (!r) { durdur(); return; }
    arayuzuYenile();
    var yil = '★'.repeat(r.y || 0) + '☆'.repeat(5 - (r.y || 0));
    S.sonuc = r.zaten ?
      { baslik: 'Dosya zaten kapalı', html: 'Karanfil 01 sicilinde daha önce işlendi (' + esc(yil) + '); puan ikinci kez verilmedi.' } :
      { baslik: 'Karanfil 01 kapandı sayıldı', html: esc(yil) + ' &middot; +' + r.puan + ' puan, toplam ' + r.toplam + ' puan (' + esc(r.rutbe) + '). “İlk imza” ve “Karanfil” yıldızları için dosyayı yeniden açıp kendin çözebilirsin; en iyi sonucun saklanır.' };
    S.anahtar = ''; ciz();
  }

  function sonMetni() {
    var d = dava(), st = ST();
    if (st && st.cozuldu) return 'Dosyayı gerçekten kapattın; öğretici tamam. Arşive dönüp yeni bir dosya seçebilirsin.';
    return 'Temel döngü bu: oku, itiraz et, kanıt sun, satırı işaretle, yeniden sorgula, rapor yaz. Kalan çelişkileri ve raporu kendin çözmek istersen dosyada kal. İstersen Karanfil 01 sicilinde ★★★ ile kapanmış sayılsın (puan bir kez verilir) ve sıradaki dosyaya geç.';
  }

  /* ---------- giriş / çıkış ---------- */
  function baslat() {
    if (S) durdur();
    var o = oyun();
    if (!o || !o.dosyaAc) return false;
    if (!balon) kur();
    S = { idx: 0, inceleme: false, f: {}, okBitis: 0, anahtar: '', basladi: Date.now(), acildi: false, girdi: false, sonuc: null, kaydir: true };
    var a = A();
    if (!a) {
      var p = { x: innerWidth / 2, y: innerHeight / 2 };
      try { if (window.Arsiv && window.Arsiv.dosyaNoktasi) p = window.Arsiv.dosyaNoktasi(DAVA_ID) || p; } catch (e) { /* ortada aç */ }
      o.dosyaAc(DAVA_ID, p, null);
    }
    document.addEventListener('click', belgeTikGozle, true);
    window.addEventListener('resize', konumla);
    window.addEventListener('scroll', konumla, true);
    var kok = davaEl();
    if (kok && window.MutationObserver) {
      S.obs = new MutationObserver(function () { if (S && !S.bekliyor) { S.bekliyor = true; requestAnimationFrame(function () { if (S) { S.bekliyor = false; isaretle(); konumla(); } }); } });
      S.obs.observe(kok, { childList: true, subtree: true });
    }
    S.zaman = setInterval(tik, 160);
    return true;
  }

  function durdur() {
    if (!S) return;
    clearInterval(S.zaman);
    if (S.obs) S.obs.disconnect();
    document.removeEventListener('click', belgeTikGozle, true);
    window.removeEventListener('resize', konumla);
    window.removeEventListener('scroll', konumla, true);
    var kok = davaEl();
    if (kok) $$('.koc-es', kok).forEach(function (e) { e.classList.remove('koc-es'); });
    S = null;
    if (halka) halka.hidden = true;
    if (balon) { balon.hidden = true; balon.innerHTML = ''; }
  }

  window.OgrKoc = { baslat: baslat, durdur: durdur, calisiyor: function () { return !!S; }, otomatikKapat: otomatikKapat };
})();
