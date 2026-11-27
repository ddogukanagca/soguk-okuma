/*
 * Arşiv odası arayüzü: hedef kartı (rütbe, puan, sıradaki ana bölüm) ve karanfil panosu.
 * Hedef kartı yalnız oda görünümündeyken görünür. Pano, bulunan izlerin zimmet kartlarını gösterir.
 */
(function () {
  'use strict';
  var KR = window.KARIYER;
  function $(s) { return document.querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function dava(id) { return (window.DAVALAR || []).filter(function (d) { return d.id === id; })[0]; }

  var hud = document.createElement('aside');
  hud.className = 'hedef-kart';
  hud.id = 'hedef-kart';
  hud.hidden = true;
  hud.setAttribute('aria-label', 'Sicil ve sıradaki hedef');
  document.body.appendChild(hud);

  function yenile() {
    if (!KR) return;
    var o = KR.ozet(), h = KR.hedef();
    var ileri = o.sonrakiPuan ? Math.min(100, Math.round((o.puan - KR.RUTBELER[o.rutbeNo].puan) / (o.sonrakiPuan - KR.RUTBELER[o.rutbeNo].puan) * 100)) : 100;
    var hedefHTML = '';
    if (h) {
      hedefHTML = '<div class="hk-hedef"><p class="hk-k">Sıradaki Karanfil dosyası</p><p class="hk-b">Bölüm ' + h.dava.ana + ': ' + esc(h.dava.baslik) + '</p>' +
        (h.acik ? '<p class="hk-acik">Açık. Önerimiz: önce bu bölümü oyna (siyah etiketli çekmece).</p>'
          : '<p class="hk-gerek">Açmak için: ' + esc(h.eksik.join(', ')) + '.</p><p class="hk-oneri">Önerimiz: kırmızı etiketli yan davalardan yıldız ve iz topla.</p>') + '</div>';
    } else if ((window.DAVALAR || []).some(function (d) { return d.ana; })) {
      hedefHTML = '<div class="hk-hedef"><p class="hk-b">Karanfil dosyası kapandı.</p></div>';
    }
    hud.innerHTML =
      '<p class="hk-rutbe">' + esc(o.rutbe) + '</p>' +
      '<p class="hk-sayi"><span><b>' + o.puan + '</b> puan</span><span><b>' + o.yildiz + '</b>/' + o.enCok + ' yıldız</span><span><b>' + o.iz + '</b> iz</span></p>' +
      (o.sonrakiRutbe ? '<p class="hk-ilerle"><span class="hk-cubuk"><i style="width:' + ileri + '%"></i></span>' + esc(o.sonrakiRutbe) + ': ' + o.sonrakiPuan + '</p>' : '') +
      hedefHTML +
      // brifing ve ders artık odadaki çekmecelerde, pano duvarda; dar ekranda yalnız küçük yedek bağlantılar görünür
      '<p class="hk-yedek"><button type="button" id="pano-ac">Pano</button><button type="button" id="brifing-ac">Brifing</button><button type="button" id="ders-ac">Nasıl oynanır?</button></p>';
    hud.hidden = !$('#dava').hidden ? true : false;
  }

  /* ---------- pano ---------- */
  var pano = document.createElement('div');
  pano.className = 'pano-katman';
  pano.id = 'pano';
  pano.hidden = true;
  pano.setAttribute('role', 'dialog');
  pano.setAttribute('aria-modal', 'true');
  pano.setAttribute('aria-labelledby', 'pano-baslik');
  document.body.appendChild(pano);

  // sicil, sıradaki hedef, kurutulmuş yaprak sayacı ve Karanfil bölümleri
  function ozetHTML(izler) {
    if (!KR) return '';
    var o = KR.ozet(), hd = KR.hedef(), tum = window.DAVALAR || [];
    var toplam = tum.filter(function (d) { return d.iz; }).length;
    var bulunan = izler.filter(function (id) { var d = dava(id); return d && d.iz; });
    var dogru = KR.dogrulanmisIzler();
    var ileri = o.sonrakiPuan ? Math.min(100, Math.round((o.puan - KR.RUTBELER[o.rutbeNo].puan) / (o.sonrakiPuan - KR.RUTBELER[o.rutbeNo].puan) * 100)) : 100;
    var yaprak = '';
    for (var i = 0; i < Math.max(toplam, bulunan.length); i++) {
      yaprak += i < bulunan.length
        ? '<i class="py' + (dogru.indexOf(bulunan[i]) === -1 ? ' bekliyor' : '') + (i % 4 === 3 ? ' cicek' : '') + '" title="' + esc((dava(bulunan[i]) || {}).baslik || '') + '"></i>'
        : '<i class="py bos"></i>';
    }
    var hedefH = hd
      ? '<p class="pk-b">Bölüm ' + hd.dava.ana + ': ' + esc(hd.dava.baslik) + '</p>' +
        (hd.acik ? '<p class="pk-acik">Açık. İstediğinde siyah etiketli çekmeceden oynayabilirsin.</p>' : '<p class="pk-gerek">Açmak için: ' + esc(hd.eksik.join(', ')) + '.</p>')
      : '<p class="pk-b">Karanfil dosyası kapandı.</p>';
    var bolumler = tum.filter(function (d) { return d.ana; }).sort(function (a, b) { return a.ana - b.ana; }).map(function (d) {
      var s = KR.bolumDurumu(d), kapandi = KR.dosyaYildiz(d.id) > 0;
      return '<li class="' + (kapandi ? 'tamam' : s.acik ? 'acik' : 'kilit') + '"><b>' + d.ana + '</b><span>' + esc(d.baslik) + '</span><em>' +
        (kapandi ? 'kapandı' : s.acik ? 'açık' : 'kilitli') + '</em></li>';
    }).join('');
    return '<section class="pk-ozet">' +
      '<div class="pk-kutu"><p class="pk-k">Sicil</p><p class="pk-b">' + esc(o.rutbe) + '</p><p>' + o.puan + ' puan · ' + o.yildiz + '/' + o.enCok + ' yıldız</p>' +
      (o.sonrakiRutbe ? '<p class="pk-cubuk"><span><i style="width:' + ileri + '%"></i></span>' + esc(o.sonrakiRutbe) + ': ' + o.sonrakiPuan + '</p>' : '') + '</div>' +
      '<div class="pk-kutu"><p class="pk-k">Sıradaki hedef</p>' + hedefH + '</div>' +
      '<div class="pk-kutu pk-yaprak"><p class="pk-k">Kurutulmuş yaprak</p><p class="pk-sayi"><b>' + bulunan.length + '</b> / ' + toplam + '</p><div class="pk-yaprakl" role="img" aria-label="' + bulunan.length + ' yaprak bulundu, toplam ' + toplam + '">' + yaprak + '</div></div>' +
      (bolumler ? '<div class="pk-kutu pk-bolum"><p class="pk-k">Karanfil bölümleri</p><ol>' + bolumler + '</ol></div>' : '') +
      '</section>';
  }

  function panoAc() {
    var izler = KR ? KR.izler() : [];
    var kartlar = izler.map(dava).filter(function (d) { return d && d.iz; });
    var h = '<div class="pano-ic"><header class="pano-bas"><h2 id="pano-baslik">Pano</h2>' +
      '<p>Dosyalardan çıkan kurumuş çiçekler ve zimmet kartları. Hayri Efendi panoyu ilk gün asmıştı: “Eski dosyalardan kuru çiçek çıkarsa buraya iğneleyin.”</p>' +
      '<button type="button" class="m-btn" id="pano-kapat">Kapat</button></header>';
    h += ozetHTML(izler);
    if (!kartlar.length) {
      h += '<p class="pano-bos">Pano boş. Kapanan soğuk dosyaların bazılarında, bir sayfanın olması gereken yerde kurumuş bir yaprak var. Bulduğunda o satırı seçip “Panoya iliştir”e bas.</p>';
    } else {
      h += '<div class="pano-kartlar">' + kartlar.map(function (d, i) {
        var dogru = KR.dogrulanmisIzler().indexOf(d.id) !== -1;
        return '<article class="pano-kart' + (dogru ? '' : ' bekliyor') + '" style="--aci:' + ((i * 47 % 7) - 3) + 'deg">' +
          '<span class="pano-igne" aria-hidden="true"></span><span class="pano-yaprak" aria-hidden="true"></span>' +
          '<h3>' + esc(d.no.replace(/^Dosya\s+/, '')) + ' · ' + esc(d.baslik) + '</h3>' +
          '<p class="pano-k">' + esc(d.iz.kart.baslik || 'Zimmet kartı') + '</p>' +
          '<pre>' + esc((d.iz.kart.satirlar || []).join('\n')) + '</pre>' +
          (d.iz.kart.not ? '<p class="pano-not">' + esc(d.iz.kart.not) + '</p>' : '') +
          (d.iz.gomdurdu ? '<p class="pano-not">' + esc(d.iz.gomdurdu) + '</p>' : '') +
          (dogru ? '' : '<p class="pano-bekle">Dosya kapanınca doğrulanacak.</p>') +
          '</article>';
      }).join('') + '</div>';
    }
    pano.innerHTML = h + '</div>';
    pano.hidden = false;
    $('#pano-kapat').focus();
  }
  function panoKapat() {
    if (pano.hidden) return;
    pano.hidden = true;
    var b = $('#pano-ac'); if (b && b.offsetParent !== null) b.focus();
    if (window.Pano && typeof window.Pano.onKapat === 'function') window.Pano.onKapat();
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('#pano-ac')) panoAc();
    else if (e.target.closest('#brifing-ac')) { if (window.Ogretici) window.Ogretici.brifing(); }
    else if (e.target.closest('#ders-ac')) { if (window.Ogretici) window.Ogretici.ac(0); }
    else if (e.target.closest('#pano-kapat') || e.target === pano) panoKapat();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pano.hidden) { e.stopPropagation(); panoKapat(); } }, true);

  // dava ekranı açılınca kartı gizle, kapanınca göster
  var izleyici = new MutationObserver(function () { hud.hidden = !$('#dava').hidden || !hud.dataset.hazir; });
  window.addEventListener('load', function () { var d = $('#dava'); if (d) izleyici.observe(d, { attributes: true, attributeFilter: ['hidden'] }); });

  window.HedefKart = { yenile: function () { hud.dataset.hazir = '1'; yenile(); hud.hidden = !$('#dava').hidden; } };
  window.Pano = { ac: panoAc, kapat: panoKapat };
})();
