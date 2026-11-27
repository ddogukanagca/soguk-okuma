/*
 * Cihaz uyumu: dava ekranında defter çekmecesi (dar ekran), yatay ekran ipucu.
 * Düzen kuralları stil-cihaz.css'te; burası yalnız tutamacı ekler ve açma/kapamayı yönetir.
 * oyun.js'e dokunmaz: #dava içindeki değişimi izler.
 */
(function () {
  'use strict';
  var dava = document.getElementById('dava');
  if (!dava) return;
  var dar = window.matchMedia('(max-width: 860px), ((max-width: 1100px) and (max-height: 540px))');
  var nb = null, tut = null, nokta = null, sonKur = 0, gozlem = null;

  function acik() { return !!(nb && nb.classList.contains('cz-acik')); }
  function ayarla(v) {
    if (!nb || !tut) return;
    nb.classList.toggle('cz-acik', v);
    tut.setAttribute('aria-expanded', String(v));
    if (v && nokta) nokta.hidden = true;
  }
  function etiketYaz() {
    if (!tut) return;
    var t = nb.querySelector('.tab.aktif');
    var ad = tut.querySelector('.cz-ad');
    ad.textContent = 'Defter' + (t ? ': ' + t.textContent.replace(/\s+/g, ' ').trim() : '');
  }

  function kur() {
    var yeni = dava.querySelector('.notebook');
    if (!yeni) { nb = null; return; }
    if (yeni === nb && yeni.querySelector('.cz-tutamac')) return;
    nb = yeni;
    tut = document.createElement('button');
    tut.type = 'button'; tut.className = 'cz-tutamac'; tut.setAttribute('aria-expanded', 'false');
    tut.setAttribute('aria-controls', 'nb');
    tut.innerHTML = '<span class="cz-ad">Defter</span><span class="cz-nokta" hidden></span><span class="cz-ok" aria-hidden="true">▲</span>';
    nokta = tut.querySelector('.cz-nokta');
    nb.insertBefore(tut, nb.firstChild);
    tut.addEventListener('click', function () { ayarla(!acik()); });
    sonKur = Date.now();
    etiketYaz();
    if (gozlem) gozlem.disconnect();
    // defter içeriği değişince (itiraz, kırpıntı...) kapalıysa nokta yan
    gozlem = new MutationObserver(function () {
      etiketYaz();
      if (!acik() && dar.matches && Date.now() - sonKur > 800 && nokta) nokta.hidden = false;
    });
    gozlem.observe(nb.querySelector('#nb') || nb, { childList: true, subtree: true });
    var tabs = nb.querySelector('#tabs'); if (tabs) gozlem.observe(tabs, { childList: true, subtree: true });
    ipucuGoster();
  }
  new MutationObserver(kur).observe(dava, { childList: true });
  kur();

  // belge alanına dokununca çekmece kapanır
  document.addEventListener('click', function (e) {
    if (!acik() || !dar.matches) return;
    if (e.target.closest('.notebook') || e.target.closest('.modal') || e.target.closest('#secim-btn')) return;
    ayarla(false);
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && acik() && dar.matches && document.getElementById('modal').hidden) { ayarla(false); e.stopPropagation(); }
  }, true);
  // dosya değişince/ekran büyüyünce kapat
  dar.addEventListener && dar.addEventListener('change', function () { ayarla(false); });

  /* ---------- dik telefonda yatay ipucu (oturumda bir kez) ---------- */
  var ip = null;
  function ipucuGoster() {
    var dikTelefon = window.matchMedia('(max-width: 600px) and (orientation: portrait)').matches;
    if (!dikTelefon || dava.hidden) return;
    try { if (sessionStorage.getItem('arsiv-yatay-ipucu')) return; sessionStorage.setItem('arsiv-yatay-ipucu', '1'); } catch (e) { /* yok say */ }
    if (!ip) {
      ip = document.createElement('div');
      ip.className = 'cz-ipucu'; ip.setAttribute('role', 'status');
      ip.innerHTML = '<span class="cz-donus" aria-hidden="true">⟳</span><span>Telefonu yatay çevirirsen belgeler ve defter yan yana, daha geniş görünür.</span><button type="button" aria-label="İpucunu kapat">Tamam</button>';
      document.body.appendChild(ip);
      ip.querySelector('button').addEventListener('click', function () { ip.hidden = true; });
    }
    ip.hidden = false;
    setTimeout(function () { if (ip) ip.hidden = true; }, 9000);
  }
  window.addEventListener('orientationchange', function () { if (ip) ip.hidden = true; });
})();
