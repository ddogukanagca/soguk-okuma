/*
 * Arşiv odasındaki oyun çekmeceleri. Davalar yüklendikten sonra çalışır ve listeyi DAVALAR'dan kurar:
 *   yan davalar on yıllarına göre (1970'ler … 2020'ler), ana hikâye üç "Karanfil" çekmecesinde.
 * Yerleşim: arka duvardaki dolaplar (x), çekmece sırası (0 alt, 3 üst).
 */
(function () {
  'use strict';
  var D = window.DAVALAR || [];
  function yil(d) { var m = /(\d{4})\//.exec(d.no || ''); return m ? +m[1] : 0; }
  function klasor(d) { return { id: d.id, etiket: (d.no || '').replace(/^Dosya\s+/, ''), ad: d.baslik, zorluk: d.zorluk || 1, ana: d.ana || 0 }; }

  var ON_YIL = [
    { bas: 1970, etiket: '1970’LER', x: -0.95, sira: 3 },
    { bas: 1980, etiket: '1980’LER', x: -0.95, sira: 2 },
    { bas: 1990, etiket: '1990’LAR', x: -0.95, sira: 1 },
    { bas: 2000, etiket: '2000’LER', x: 0.95, sira: 3 },
    { bas: 2010, etiket: '2010’LAR', x: 0.95, sira: 2 },
    { bas: 2020, etiket: '2020’LER', x: 0.95, sira: 1 }
  ];
  var cekmeceler = ON_YIL.map(function (o) {
    var l = D.filter(function (d) { return !d.ana && yil(d) >= o.bas && yil(d) < o.bas + 10; })
      .sort(function (a, b) { return yil(a) - yil(b) || (a.no < b.no ? -1 : 1); }).map(klasor);
    return { etiket: o.etiket, alt: 'Soğuk dosyalar', x: o.x, sira: o.sira, tur: 'yan', klasorler: l };
  });

  var ana = D.filter(function (d) { return d.ana; }).sort(function (a, b) { return a.ana - b.ana; }).map(klasor);
  var PERDE = [
    { etiket: 'KARANFİL I', alt: 'İz', sira: 3, bas: 1, son: 5 },
    { etiket: 'KARANFİL II', alt: 'Gömü', sira: 2, bas: 6, son: 10 },
    { etiket: 'KARANFİL III', alt: 'Soğuk okuma', sira: 1, bas: 11, son: 15 }
  ];
  PERDE.forEach(function (p) {
    cekmeceler.push({ etiket: p.etiket, alt: p.alt, x: 0, sira: p.sira, tur: 'ana',
      klasorler: ana.filter(function (k) { return k.ana >= p.bas && k.ana <= p.son; }) });
  });

  // Yardım çekmeceleri: sol ve sağ dolabın en alt (boş) çekmecesi. İçinde tek belge vardır;
  // tıklanınca görev brifingi ya da "Nasıl oynanır" dersi açılır (bkz. giris.js, k.yardim).
  cekmeceler.push({ etiket: 'Görev brifingi', alt: 'İsteğe bağlı', x: -0.95, sira: 0, tur: 'yardim',
    klasorler: [{ id: null, yardim: 'brifing', etiket: 'Brifing', ad: 'Görev brifingi', zorluk: 1, ana: 0 }] });
  cekmeceler.push({ etiket: 'Nasıl oynanır', alt: 'Adım adım ders', x: 0.95, sira: 0, tur: 'yardim',
    klasorler: [{ id: null, yardim: 'ders', etiket: 'Ders', ad: 'Nasıl oynanır?', zorluk: 1, ana: 0 }] });

  window.ARSIV_CEKMECELER = cekmeceler.filter(function (c) { return c.klasorler.length; });
  // Eski listeler (geri uyum)
  window.ARSIV_KLASORLER = D.filter(function (d) { return !d.ana; }).map(klasor);
  window.ARSIV_SOGUK = [];
})();
