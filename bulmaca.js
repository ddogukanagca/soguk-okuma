/*
 * Mini bulmacalar. Belge türü 'bulmaca', alan 'tip':
 *   sezar     harf kaydırma ya da anahtar sözcüklü şifre (29 harfli Türk alfabesi)
 *   sirala    kartları doğru sıraya dizme (zaman çizelgesi; stil:'yirtik' ise yırtık kâğıt şeritleri)
 *   eslestir  iki sütunu eşleştirme (numara-kişi, fiş-şişe, el yazısı-kişi...)
 *   isaretle  sahnede ya da metinde doğru yerleri bulma
 *             mod:'buyutec' (büyüteçle fotoğraf), 'fark' (iki fotoğraf), 'plan' (kat planı/harita), 'metin' (sözcük)
 *   tarama    boş bloknot sayfasını kurşun kalemle tarayıp bastırma izini okuma (çözülünce bütün sayfa karalanır)
 *   izgara    mantık ızgarası (her satıra tek bir değer)
 * Ortak alanlar: { id, grup, tur:'bulmaca', ad, tip, aciklama, acar:[belge], basari:'çözülünce görünen not' }
 * Çözülünce oyun st.kilit[id] = true yapar ve acar belgelerini açar.
 *
 * İnsancıl bulmaca alanları (hepsi isteğe bağlı; yoksa türe göre varsayılan Görev kutusu yazılır.
 * `bulmaca-ek.js` dosyası bunları dava dosyalarına dokunmadan bulmacalara ekler):
 *   gorev     'ne yapılacak' cümlesi ya da { ne, nasil }  (bulmacanın en üstündeki "Görev" kutusu)
 *   nereden   ['belge-id', ...]  Görev kutusunda bağlantı olarak gösterilen, bakılacak belgeler
 *   uc        ['en erken', 'en geç']  sirala kartlarının üst/alt etiketi
 *   esit      sirala: [['k1','k2']]  yerleri birbirine geçebilen (eşzamanlı) kartlar
 *   dogruAlt  sirala: [[...], ...]   kabul edilen başka tam sıralar
 *   dogru     eslestir/izgara: değer bir kimlik ya da kabul edilen kimlikler dizisi olabilir
 *   cevaplar  sezar: kabul edilen başka çözüm metinleri
 *   hedefler[].ara    isaretle: aranan şeyin spoiler vermeyen kısa adı ("Bandın girdiği kesik")
 *   hedefler[].yerler isaretle/metin: [{paragraf, kelime:'sözcük'|[...]|'*'}]  kabul edilen bütün yerler
 *   hedefler[].ipucu  isaretle: yakına dokunulunca gösterilen yönlendirme
 *
 * Sahne dili (isaretle için), viewBox 0 0 800 500:
 *   { t:'kutu', x,y,w,h, renk, yazi, boy }   { t:'yazi', x,y, yazi, boy, renk, aci }
 *   { t:'cizgi', x1,y1,x2,y2, kalin, renk }  { t:'daire', x,y,r, renk }
 *   { t:'kagit', x,y,w,h, satirlar:[...], boy, aci }   { t:'nokta', id, x,y, ad }  (plan modunda tıklanabilir aday)
 *   renkler: koyu, orta, acik, kagit, ahsap, cam, kirmizi, beyaz
 */
(function () {
  'use strict';
  var ALFABE = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ';
  var RENK = { koyu: '#2b2a27', orta: '#77746c', acik: '#bdb9ae', kagit: '#ece7da', ahsap: '#6e5640', cam: '#a9b6b8', kirmizi: '#8f2a22', beyaz: '#f7f5ef', siyah: '#141311' };
  var ROZET = ['#b5483a', '#2c6e8f', '#5f8a2d', '#8a5fb0', '#c08a1e', '#2f7f6f', '#a0527c', '#5d6b78', '#9a5a2b', '#3f4fa0'];
  var YAZI_AD = '"Kalam", "Segoe Print", "Comic Sans MS", cursive';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function buyuk(s) { return String(s).toLocaleUpperCase('tr'); }
  function karistir(l, tohum) {
    var a = l.slice(), h = 0;
    for (var i = 0; i < tohum.length; i++) h = (h * 31 + tohum.charCodeAt(i)) >>> 0;
    for (var j = a.length - 1; j > 0; j--) { h = (h * 1103515245 + 12345) >>> 0; var k = h % (j + 1); var x = a[j]; a[j] = a[k]; a[k] = x; }
    return a;
  }
  function liste(v) { return v == null ? [] : (Array.isArray(v) ? v : [v]); }
  function tohumRng(s) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return function () { h = (Math.imul(h, 1103515245) + 12345) >>> 0; return ((h >>> 8) & 0xffff) / 0x10000; };
  }

  /* ---------- sahne çizimi ---------- */
  function sahneSVG(sahne, ek) {
    ek = ek || {};
    var h = '<svg class="bl-sahne" viewBox="0 0 800 500" role="img" aria-label="' + esc(ek.etiket || 'Fotoğraf') + '"' + (ek.id ? ' id="' + ek.id + '"' : '') + '>' +
      '<rect width="800" height="500" fill="' + (ek.zemin || '#d6d2c7') + '"/>';
    (sahne || []).forEach(function (o) {
      var r = RENK[o.renk] || o.renk || RENK.orta;
      var don = o.aci ? ' transform="rotate(' + o.aci + ' ' + (o.x + (o.w || 0) / 2) + ' ' + (o.y + (o.h || 0) / 2) + ')"' : '';
      if (o.t === 'kutu') {
        h += '<rect x="' + o.x + '" y="' + o.y + '" width="' + o.w + '" height="' + o.h + '" fill="' + r + '"' + don + '/>';
        if (o.yazi) h += '<text x="' + (o.x + o.w / 2) + '" y="' + (o.y + o.h / 2 + (o.boy || 14) / 3) + '" font-size="' + (o.boy || 14) + '" text-anchor="middle" fill="' + (o.yaziRenk ? RENK[o.yaziRenk] || o.yaziRenk : '#f2eee4') + '" font-family="Courier Prime, Courier New, monospace"' + don + '>' + esc(o.yazi) + '</text>';
      } else if (o.t === 'yazi') {
        h += '<text x="' + o.x + '" y="' + o.y + '" font-size="' + (o.boy || 14) + '" fill="' + (RENK[o.renk] || o.renk || RENK.koyu) + '" font-family="Courier Prime, Courier New, monospace"' + (o.aci ? ' transform="rotate(' + o.aci + ' ' + o.x + ' ' + o.y + ')"' : '') + (o.orta ? ' text-anchor="middle"' : '') + '>' + esc(o.yazi) + '</text>';
      } else if (o.t === 'cizgi') {
        h += '<line x1="' + o.x1 + '" y1="' + o.y1 + '" x2="' + o.x2 + '" y2="' + o.y2 + '" stroke="' + r + '" stroke-width="' + (o.kalin || 2) + '"/>';
      } else if (o.t === 'daire') {
        h += '<circle cx="' + o.x + '" cy="' + o.y + '" r="' + o.r + '" fill="' + r + '"/>';
      } else if (o.t === 'kagit') {
        var boy = o.boy || 8;
        h += '<g' + don + '><rect x="' + o.x + '" y="' + o.y + '" width="' + o.w + '" height="' + o.h + '" fill="' + RENK.kagit + '" stroke="#9c968a" stroke-width="1"/>';
        (o.satirlar || []).forEach(function (s, i) {
          h += '<text x="' + (o.x + 6) + '" y="' + (o.y + 6 + boy * 1.35 * (i + 1)) + '" font-size="' + boy + '" fill="#2a2824" font-family="Courier Prime, Courier New, monospace">' + esc(s) + '</text>';
        });
        h += '</g>';
      } else if (o.t === 'nokta') {
        var bulundu = (ek.bulunanNokta || []).indexOf(o.id) !== -1;
        var lw = o.ad ? o.ad.length * 7.4 + 12 : 0;
        h += '<g class="bl-nokta' + (bulundu ? ' bulundu' : '') + '" data-nokta="' + esc(o.id) + '" tabindex="0" role="button" aria-label="' + esc(o.ad || o.id) + '"><circle cx="' + o.x + '" cy="' + o.y + '" r="30" fill="transparent"/>' +
          '<circle class="bl-nokta-ic" cx="' + o.x + '" cy="' + o.y + '" r="15" fill="' + (bulundu ? 'rgba(47,93,58,.28)' : 'rgba(247,245,239,.18)') + '" stroke="' + (bulundu ? '#2f5d3a' : '#8f2a22') + '" stroke-width="3"' + (bulundu ? '' : ' stroke-dasharray="5 3"') + '/>' +
          (o.ad ? '<rect x="' + (o.x - lw / 2) + '" y="' + (o.y + 19) + '" width="' + lw + '" height="20" rx="3" fill="#f7f5ef" fill-opacity=".92" stroke="#8f2a22" stroke-opacity=".5"/><text x="' + o.x + '" y="' + (o.y + 33) + '" font-size="13" text-anchor="middle" fill="#2b2a27" font-family="Courier Prime, Courier New, monospace">' + esc(o.ad) + '</text>' : '') + '</g>';
      }
    });
    (ek.isaretler || []).forEach(function (m) {
      h += '<circle class="bl-bulundu" cx="' + m.x + '" cy="' + m.y + '" r="' + (m.r || 22) + '" fill="none" stroke="#c0392b" stroke-width="3"/>';
    });
    return h + '</svg>';
  }

  /* ---------- şifre yardımcıları ---------- */
  function sezarCoz(metin, kaydir, anahtar) {
    var j = 0;
    return Array.from(buyuk(metin)).map(function (h) {
      var i = ALFABE.indexOf(h);
      if (i === -1) return h;
      var k = anahtar ? ALFABE.indexOf(anahtar[j++ % anahtar.length]) : kaydir;
      if (k < 0) k = 0;
      return ALFABE[(i - k + ALFABE.length * 4) % ALFABE.length];
    }).join('');
  }
  function sadelestir(t) { return buyuk(t).replace(/[^A-ZÇĞIİÖŞÜ0-9]/g, ''); }
  // Türkçe harfleri ve şapkaları yok sayan karşılaştırma biçimi: tabletle ı/i, ş/s karışıklığı hak götürmesin
  function katla(t) {
    return buyuk(t).replace(/Â/g, 'A').replace(/Î/g, 'İ').replace(/Û/g, 'U')
      .replace(/Ç/g, 'C').replace(/Ğ/g, 'G').replace(/[Iİ]/g, 'I').replace(/Ö/g, 'O').replace(/Ş/g, 'S').replace(/Ü/g, 'U')
      .replace(/[^A-Z0-9]/g, '');
  }
  function uzaklik(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    var p = [], i, j;
    for (j = 0; j <= n; j++) p[j] = j;
    for (i = 1; i <= m; i++) {
      var onceki = p[0]; p[0] = i;
      for (j = 1; j <= n; j++) {
        var tmp = p[j];
        p[j] = Math.min(p[j] + 1, p[j - 1] + 1, onceki + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
        onceki = tmp;
      }
    }
    return p[n];
  }
  function cevapKabul(b, girilen) {
    var c = katla(girilen);
    if (!c) return false;
    return [b.cevap].concat(b.cevaplar || []).some(function (d) {
      var k = katla(d);
      if (c === k) return true;
      return k.length >= 20 && uzaklik(c, k) <= Math.max(1, Math.floor(k.length * 0.04));
    });
  }

  /* ---------- sirala / eslestir / izgara denetimi ---------- */
  function esitGrup(b, id) {
    var g = (b.esit || []).filter(function (l) { return l.indexOf(id) !== -1; })[0];
    return g ? 'g:' + g.join(',') : id;
  }
  function siraDogru(b, sira) {
    var tum = [b.dogru].concat(b.dogruAlt || []);
    var en = 0, enSira = b.dogru;
    tum.forEach(function (d) {
      var n = 0;
      sira.forEach(function (id, i) { if (esitGrup(b, id) === esitGrup(b, d[i])) n++; });
      if (n > en) { en = n; enSira = d; }
    });
    var yerinde = sira.map(function (id, i) { return esitGrup(b, id) === esitGrup(b, enSira[i]); });
    return { n: en, yerinde: yerinde };
  }
  function eslesmeDogru(b, solId, sagId) { return liste(b.dogru[solId]).indexOf(sagId) !== -1; }
  function izgaraDogru(b, satir, sutun) { return liste(b.dogru[satir]).indexOf(sutun) !== -1; }

  // Her bulmacanın sınırlı denemesi vardır; haklar bitince bulmaca kapanır, uzman çözümü getirir (1 itibar)
  function hakKalan(b, dur) { return (b.hak || 5) - (dur.yanlisDeneme || 0) - Math.floor((dur.yanlis || 0) / 3); }

  /* ---------- Görev kutusu ---------- */
  function gerekenSayi(b) { return b.tip === 'isaretle' ? (b.gerekli || b.hedefler.length) : 0; }
  function varsayilanGorev(b) {
    var n;
    var kucuk = ' ı/i, ş/s gibi küçük yazım farkları sorun değil.';
    if (b.tip === 'sezar') {
      if (b.mod === 'anahtar') return { ne: 'Anahtar sözcüğü yaz; doğruysa şifreli metin okunur hâle gelir. Okuduğunu deftere yaz.', nasil: 'Yanlış anahtar anlamsız harf çıkarır.' + kucuk };
      return { ne: 'Çarkı çevirip şifreli metni okunur Türkçe yap, sonra okuduğunu kutuya yaz.', nasil: '“Okunanı yaz” düğmesi çarkın gösterdiğini kutuya aktarır.' + kucuk };
    }
    if (b.tip === 'sirala') {
      n = b.kartlar.length;
      return { ne: n + ' kartı doğru sıraya diz: en üstte ilk olan olsun.', nasil: 'Kartı ▲ ▼ ile taşı ya da karta, sonra gideceği yere dokun. “Sırayı dene” kaç kartın yerinde olduğunu söyler; yanlış denemede 1 hak gider.' };
    }
    if (b.tip === 'eslestir') {
      return { ne: 'Soldaki ' + b.sol.length + ' öğenin her birini sağdaki karşılığıyla eşleştir.', nasil: 'Soldan, sonra sağdan dokun. İstediğin kadar değiştirebilirsin; eksik eşleşmeyle denemek hak götürmez.' };
    }
    if (b.tip === 'izgara') {
      return { ne: b.satirlar.length + ' satırın her birine tek bir değer düşer: doğru hücreyi ✓ yap.', nasil: 'Bir dokunuş ✗ (olamaz), iki dokunuş ✓ (bu), üç dokunuş boş. Her satırda tek ✓ olmalı; eksik ya da fazla ✓ ile denersen hak gitmez.' };
    }
    if (b.tip === 'tarama') {
      return { ne: 'Kalemi sayfada gezdirerek karala; kalem izinden yazı belirecek.', nasil: 'Parmağını ya da fareyi basılı tutup sürükle. Hak gitmez.' };
    }
    if (b.tip === 'isaretle') {
      var gn = gerekenSayi(b), top = b.hedefler.length;
      var say = gn < top ? top + ' ayrıntıdan en az ' + gn + ' tanesini' : gn + ' ayrıntıyı';
      if (b.mod === 'metin') return { ne: 'Metinde ' + say + ' bul: sözcüğe dokun.', nasil: 'Yanlış sözcük küçük bir hak götürür (3 yanlış dokunuş 1 hak); doğru satırdayken yanlış sözcüğe dokunursan yalnız uyarılırsın.' };
      if (b.mod === 'fark') return { ne: 'Sağdaki fotoğrafta, soldakinden farklı ' + say + ' işaretle.', nasil: 'Farkı sağdaki fotoğrafta işaretle. Boş dokunuş küçük bir hak götürür (3 boş dokunuş 1 hak); çok yakınsan yalnız uyarılırsın.' };
      if (b.mod === 'plan') return { ne: 'Planda ' + say + ' doğru noktayı seç.', nasil: 'Halkalara dokun. Yanlış nokta küçük bir hak götürür (3 yanlış dokunuş 1 hak).' };
      return { ne: 'Fotoğrafı büyüteçle gezip ' + say + ' bul.', nasil: 'Ayrıntının üstüne dokun. Boş dokunuş küçük bir hak götürür (3 boş dokunuş 1 hak); çok yakınsan yalnız uyarılırsın.' };
    }
    return { ne: '', nasil: '' };
  }
  function gorevOku(b) {
    var v = varsayilanGorev(b), g = b.gorev;
    if (typeof g === 'string') return { ne: g, nasil: v.nasil };
    if (g) return { ne: g.ne || v.ne, nasil: g.nasil || v.nasil };
    return v;
  }
  function sayacMetni(b, dur) {
    if (b.tip === 'isaretle') return 'Bulunan: ' + (dur.bulunan || []).length + ' / ' + gerekenSayi(b);
    if (b.tip === 'eslestir') return 'Eşleşen: ' + Object.keys(dur.eslesme || {}).length + ' / ' + b.sol.length;
    if (b.tip === 'izgara') {
      var d = 0; b.satirlar.forEach(function (r, ri) { if (b.sutunlar.some(function (s, si) { return (dur.hucre || {})[ri + ':' + si] === 2; })) d++; });
      return 'Seçilen: ' + d + ' / ' + b.satirlar.length;
    }
    if (b.tip === 'sirala') return dur.son ? 'Son deneme: ' + dur.son.n + ' / ' + b.kartlar.length + ' yerinde' : b.kartlar.length + ' kart';
    return '';
  }
  function gorevHTML(b, dur) {
    var g = gorevOku(b);
    var h = '<section class="bl-gorev" aria-label="Görev"><div class="bl-gorev-ust"><b>Görev</b><span class="bl-sayac-chip" aria-live="polite">' + esc(sayacMetni(b, dur)) + '</span></div>' +
      '<p class="bl-gorev-ne">' + esc(g.ne) + '</p>';
    if (b.tip === 'isaretle' && b.hedefler.every(function (t) { return t.ara; })) {
      h += '<ul class="bl-aranan" aria-label="Aranan ayrıntılar">' + b.hedefler.map(function (t) {
        var bul = (dur.bulunan || []).indexOf(t.id) !== -1;
        return '<li class="' + (bul ? 'tamam' : '') + '"><span class="bl-kutu" aria-hidden="true">' + (bul ? '✓' : '') + '</span><span>' + esc(bul ? t.t : t.ara) + '</span></li>';
      }).join('') + '</ul>';
    }
    if (g.nasil) h += '<p class="bl-gorev-nasil">' + esc(g.nasil) + '</p>';
    return h + '</section>';
  }

  /* ---------- tarama: sayfa, kalem izi, bütün sayfa karalama ---------- */
  var TW = 560;
  function taramaBoy(b) { return Math.max(340, 130 + b.metin.length * 34 + 90); }
  function taramaKagit(W, H) {
    var c = document.createElement('canvas'); c.width = W; c.height = H;
    var g = c.getContext('2d');
    g.fillStyle = '#f3efe2'; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(110,140,180,.28)'; g.lineWidth = 1;
    for (var y = 66; y < H; y += 34) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    g.strokeStyle = 'rgba(170,80,70,.35)'; g.beginPath(); g.moveTo(26, 0); g.lineTo(26, H); g.stroke();
    return c;
  }
  function taramaMaske(b, W, H) {
    var c = document.createElement('canvas'); c.width = W; c.height = H;
    var g = c.getContext('2d');
    var boy = 24;
    g.fillStyle = '#000'; g.strokeStyle = '#000'; g.lineWidth = 1.7; g.lineJoin = 'round';
    g.textBaseline = 'alphabetic';
    // satırlar kâğıdın alt kısmına kadar sığsın, genişliğe sığmayan satırın yazısı küçülsün
    b.metin.forEach(function (s, i) {
      var pt = boy;
      g.font = pt + 'px ' + YAZI_AD;
      while (pt > 13 && g.measureText(s).width > W - 76) { pt -= 1; g.font = pt + 'px ' + YAZI_AD; }
      g.fillText(s, 44, 62 + i * 34 + 6); g.strokeText(s, 44, 62 + i * 34 + 6);
    });
    return c;
  }
  // Kâğıt grenine uyan tohum dokusu (markörün kâğıt lifleri arasında kalan boşlukları)
  var GREN = null;
  function grenDokusu() {
    if (GREN) return GREN;
    var c = document.createElement('canvas'); c.width = 128; c.height = 128;
    var g = c.getContext('2d'), im = g.createImageData(128, 128), r = tohumRng('gren'), i;
    for (i = 0; i < im.data.length; i += 4) {
      var v = r();
      im.data[i] = im.data[i + 1] = im.data[i + 2] = 255;
      im.data[i + 3] = v < 0.16 ? 30 + r() * 60 : (v < 0.4 ? 8 + r() * 20 : 0);
    }
    g.putImageData(im, 0, 0);
    GREN = g.createPattern(c, 'repeat');
    return GREN;
  }
  // Dar ekranda tuval küçülerek gösterilir; markör kalınlığı görünen genişliğe göre büyütülür (geniş ekranda 1)
  function taramaOlcek(cv) {
    var w = 0;
    try { w = cv ? cv.getBoundingClientRect().width : 0; } catch (e) { w = 0; }
    if (!w) w = Math.min(TW * 1.2, (window.innerWidth || 1200) - 70);
    return Math.max(1, Math.min(1.8, TW / w));
  }
  // Bütün sayfayı dolduran kalın markör darbeleri: ileri geri, değişken kalınlıkta, hafif saydam (tohumlu, her çizim aynı)
  function taramaDarbeleri(W, H, tohum, olcek) {
    olcek = olcek || 1;
    var r = tohumRng(tohum), L = [], p, y, yon;
    var gecisler = [
      { egim: 0.16, aralik: 17, w: 34, a: 0.9 },
      { egim: -0.34, aralik: 26, w: 30, a: 0.82 }
    ];
    for (p = 0; p < gecisler.length; p++) {
      var G = { egim: gecisler[p].egim, aralik: gecisler[p].aralik * olcek, w: gecisler[p].w * olcek, a: gecisler[p].a }, egim = G.egim * (0.85 + r() * 0.3);
      var y0 = egim > 0 ? -W * egim - 30 : -30, yS = egim > 0 ? H + 30 : H + W * -egim + 30;
      yon = 1;
      for (y = y0; y < yS; y += G.aralik * (0.9 + r() * 0.2)) {
        var xs = -14 - r() * 10, xe = W + 14 + r() * 10;
        var a0 = yon > 0 ? xs : xe, a1 = yon > 0 ? xe : xs, pts = [], n = 7 + Math.floor(r() * 4);
        for (var k = 0; k <= n; k++) {
          var t = k / n, x = a0 + (a1 - a0) * t;
          pts.push([x, y + (x - xs) * egim + Math.sin(t * 6.3 + r() * 3) * 3.2 + (r() - 0.5) * 5]);
        }
        L.push({ pts: pts, w: G.w * (0.82 + r() * 0.36), a: G.a - r() * 0.12, s: r() });
        yon = -yon;
      }
    }
    return L;
  }
  // markör darbesi: yumuşak kenar + gövde + kâğıt lifini andıran açık/koyu iz çizgileri
  function darbeCiz(g, d) {
    g.lineCap = 'round'; g.lineJoin = 'round';
    function yol(dx, dy) {
      g.beginPath();
      d.pts.forEach(function (p, i) { if (i) g.lineTo(p[0] + dx, p[1] + dy); else g.moveTo(p[0] + dx, p[1] + dy); });
      g.stroke();
    }
    g.strokeStyle = 'rgba(38,36,33,' + (d.a * 0.35) + ')'; g.lineWidth = d.w * 1.18; yol(0, 0);
    g.strokeStyle = 'rgba(26,25,23,' + d.a + ')'; g.lineWidth = d.w; yol(0, 0);
    g.strokeStyle = 'rgba(70,67,62,' + (d.a * 0.32) + ')'; g.lineWidth = Math.max(1.5, d.w * 0.12);
    yol(0, -d.w * 0.26); yol(0, d.w * 0.2);
    g.strokeStyle = 'rgba(8,8,7,' + (d.a * 0.4) + ')'; g.lineWidth = Math.max(1.5, d.w * 0.16); yol(0, d.w * 0.04);
  }
  // grafit katmanı + metin maskesi → görünen sayfa (yazı, markörün altında açık kalan bastırma izidir)
  function taramaBirlestir(hedef, kagit, grafit, maske, tmp) {
    var t = tmp.getContext('2d');
    t.globalCompositeOperation = 'source-over';
    t.clearRect(0, 0, tmp.width, tmp.height);
    t.drawImage(grafit, 0, 0);
    t.globalCompositeOperation = 'destination-out';
    t.fillStyle = grenDokusu(); t.fillRect(0, 0, tmp.width, tmp.height);
    t.globalAlpha = 0.96; t.drawImage(maske, 0, 0); t.globalAlpha = 1;
    t.globalCompositeOperation = 'source-over';
    var g = hedef.getContext('2d');
    g.clearRect(0, 0, hedef.width, hedef.height);
    g.drawImage(kagit, 0, 0);
    g.drawImage(tmp, 0, 0);
  }
  // Çözülmüş sayfanın tam karalanmış görüntüsü (eski kayıtlarda yalnız bir şerit olsa bile bütün sayfa gelir)
  function taramaTamResim(b, olcek) {
    try {
      var W = TW, H = taramaBoy(b);
      var kagit = taramaKagit(W, H), maske = taramaMaske(b, W, H);
      var grafit = document.createElement('canvas'); grafit.width = W; grafit.height = H;
      var gg = grafit.getContext('2d');
      taramaDarbeleri(W, H, 'tam:' + b.id, olcek).forEach(function (d) { darbeCiz(gg, d); });
      var sonuc = document.createElement('canvas'); sonuc.width = W; sonuc.height = H;
      var tm = document.createElement('canvas'); tm.width = W; tm.height = H;
      taramaBirlestir(sonuc, kagit, grafit, maske, tm);
      return sonuc.toDataURL('image/jpeg', 0.82);
    } catch (e) { return ''; }
  }

  /* ---------- tür başına HTML ---------- */
  function sirayiKur(b, dur) {
    if (!dur.sira) {
      var ilk = karistir(b.kartlar.map(function (k) { return k.id; }), b.id);
      if (siraDogru(b, ilk).n === ilk.length && ilk.length > 1) { var x = ilk[0]; ilk[0] = ilk[1]; ilk[1] = x; }
      dur.sira = ilk;
    }
  }

  function html(b, dur) {
    if (dur.kapandi) {
      return '<div class="bulmaca bl-kapali" data-bulmaca="' + b.id + '"><p class="bl-aciklama">' + esc(b.aciklama) + '</p>' +
        '<div class="bl-damga kapali">Hakkın bitti</div>' +
        '<p class="bl-not">Bu bulmacada deneme hakkın kalmadı. Bir uzman çözümü getirebilir; bu dosyaya yazılır ve sicilinden 1 itibar düşer.</p>' +
        '<button type="button" class="bl-dugme" data-bl="uzman">Uzmana gönder</button></div>';
    }
    var h = '<div class="bulmaca bl-tip-' + b.tip + (b.mod ? ' bl-mod-' + b.mod : '') + (b.stil ? ' bl-stil-' + b.stil : '') + '" data-bulmaca="' + b.id + '">' +
      gorevHTML(b, dur) +
      '<p class="bl-aciklama"><span class="bl-etiket">Dosyadan</span> ' + esc(b.aciklama) + '</p>';
    if (b.tip === 'sezar') {
      h += '<pre class="bl-sifreli" aria-label="Şifreli metin">' + esc(buyuk(b.sifreli)) + '</pre>';
      if (b.mod === 'anahtar') {
        h += '<label class="bl-satir">Anahtar sözcük <input type="text" class="bl-anahtar" maxlength="24" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Anahtar sözcüğü yaz"></label>';
      } else {
        var u = '', a = '';
        for (var i = 0; i < ALFABE.length; i++) { u += '<span>' + ALFABE[i] + '</span>'; a += '<span></span>'; }
        h += '<div class="bl-cark"><button type="button" data-bl="geri" aria-label="Çarkı geri çevir">◀</button>' +
          '<div class="bl-alfabe" aria-hidden="true"><div class="bl-ust">' + u + '</div><div class="bl-alt">' + a + '</div></div>' +
          '<button type="button" data-bl="ileri" aria-label="Çarkı ileri çevir">▶</button></div>' +
          '<div class="bl-kaydirma"><label>Kaydırma: <output class="bl-kaydir">0</output></label>' +
          '<input type="range" class="bl-kaydirici" min="0" max="28" step="1" value="0" aria-label="Kaydırma sayısı"></div>' +
          '<p class="bl-not">Üstteki şifreli harf, çarkta altındaki harfe dönüşür.</p>';
      }
      h += '<p class="bl-cozulen" aria-live="polite"></p>';
      h += '<label class="bl-satir">Okuduğun mesaj <input type="text" class="bl-cevap" autocomplete="off" spellcheck="false" placeholder="Çözdüğün metni yaz"></label>' +
        '<div class="bl-dugmeler"><button type="button" class="bl-dugme ikinci" data-bl="aktar">Okunanı yaz</button>' +
        '<button type="button" class="bl-dugme" data-bl="dene">Mesajı not et</button></div>';
    } else if (b.tip === 'sirala') {
      sirayiKur(b, dur);
      var sira = dur.sira, yer = dur.yerinde || [];
      var uc = b.uc || ['İlk', 'Son'];
      h += '<p class="bl-uc ust">▲ ' + esc(uc[0]) + '</p><ol class="bl-kartlar">' + sira.map(function (id, i) {
        var k = b.kartlar.filter(function (x) { return x.id === id; })[0];
        var sec = dur.secKart === id;
        return '<li class="bl-kart' + (sec ? ' secili' : '') + (yer[i] === true ? ' yerinde' : '') + '" data-bl="kart" data-kart="' + id + '"' + (b.stil === 'yirtik' ? ' style="--egim:' + ((i * 37 % 7) - 3) + 'deg"' : '') + '>' +
          '<span class="bl-kart-ic">' + esc(k.t) + (k.alt ? '<small>' + esc(k.alt) + '</small>' : '') + '</span>' +
          (yer[i] === true ? '<span class="bl-yerinde" title="Doğru yerde">✓</span>' : '') +
          '<span class="bl-ok"><button type="button" data-bl="yukari" data-i="' + i + '" aria-label="Yukarı taşı">▲</button><button type="button" data-bl="asagi" data-i="' + i + '" aria-label="Aşağı taşı">▼</button></span></li>';
      }).join('') + '</ol><p class="bl-uc alt">▼ ' + esc(uc[1]) + '</p>' +
        '<div class="bl-dugmeler"><button type="button" class="bl-dugme ikinci" data-bl="geri-al"' + ((dur.gecmis || []).length ? '' : ' disabled') + '>↶ Geri al</button>' +
        '<button type="button" class="bl-dugme" data-bl="dene">Sırayı dene</button></div>';
    } else if (b.tip === 'eslestir') {
      dur.eslesme = dur.eslesme || {};
      var sag = karistir(b.sag, b.id + 's');
      h += '<div class="bl-eslestir"><div class="bl-es-kol"><h4>' + esc(b.solBaslik || '') + '</h4>' + b.sol.map(function (o, oi) {
        var e = dur.eslesme[o.id];
        var es = e && b.sag.filter(function (x) { return x.id === e; })[0];
        return '<div class="bl-es-satir"><button type="button" class="bl-es-sol' + (dur.secili === o.id ? ' secili' : '') + (e ? ' bagli' : '') + '" data-bl="sol" data-id="' + o.id + '" style="--rozet:' + ROZET[oi % ROZET.length] + '">' +
          '<span class="bl-rozet">' + (oi + 1) + '</span><span class="bl-es-metin">' + esc(o.t) + (es ? '<small>→ ' + esc(es.t) + '</small>' : '') + '</span></button>' +
          (e ? '<button type="button" class="bl-es-coz" data-bl="coz" data-id="' + o.id + '" aria-label="Eşleşmeyi kaldır">×</button>' : '') + '</div>';
      }).join('') + '</div><div class="bl-es-kol"><h4>' + esc(b.sagBaslik || '') + '</h4>' + sag.map(function (o) {
        var bagliSol = b.sol.map(function (s, si) { return dur.eslesme[s.id] === o.id ? si : -1; }).filter(function (x) { return x >= 0; });
        return '<button type="button" class="bl-es-sag' + (dur.seciliSag === o.id ? ' secili' : '') + (bagliSol.length ? ' bagli' : '') + '" data-bl="sag" data-id="' + o.id + '">' +
          bagliSol.map(function (si) { return '<span class="bl-rozet" style="--rozet:' + ROZET[si % ROZET.length] + '">' + (si + 1) + '</span>'; }).join('') + '<span class="bl-es-metin">' + esc(o.t) + '</span></button>';
      }).join('') + '</div></div>' +
        '<div class="bl-dugmeler"><button type="button" class="bl-dugme ikinci" data-bl="geri-al"' + ((dur.gecmis || []).length ? '' : ' disabled') + '>↶ Geri al</button>' +
        '<button type="button" class="bl-dugme ikinci" data-bl="temizle"' + (Object.keys(dur.eslesme).length ? '' : ' disabled') + '>Hepsini temizle</button>' +
        '<button type="button" class="bl-dugme" data-bl="dene">Eşleşmeleri dene</button></div>';
    } else if (b.tip === 'isaretle') {
      dur.bulunan = dur.bulunan || [];
      var isaretler = b.hedefler.filter(function (t) { return dur.bulunan.indexOf(t.id) !== -1 && t.x != null; });
      var yerS = dur.bulunanYer || {};
      if (b.mod === 'metin') {
        h += '<div class="bl-metin" role="group" aria-label="Metin. Sözcüklere dokunarak işaretle.">' + b.metin.map(function (p, pi) {
          return '<p>' + p.split(/(\s+)/).map(function (w, wi) {
            if (/^\s+$/.test(w) || !w) return w;
            var sade = w.replace(/[.,;:!?“”"’()]/g, '');
            var bul = b.hedefler.filter(function (t) {
              if (dur.bulunan.indexOf(t.id) === -1) return false;
              var y = yerS[t.id];
              return y ? y === pi + ':' + wi : (t.paragraf === pi && t.kelime === sade);
            })[0];
            return '<span class="bl-soz' + (bul ? ' bulundu' : '') + '" data-bl="soz" data-p="' + pi + '" data-w="' + wi + '" data-k="' + esc(sade) + '">' + esc(w) + '</span>';
          }).join('') + '</p>';
        }).join('') + '</div>';
      } else if (b.mod === 'fark') {
        h += '<div class="bl-fark"><figure class="bl-sol-foto" data-bl="solfoto"><figcaption>' + esc(b.solAd || 'İlk fotoğraf') + '</figcaption>' + sahneSVG(b.sahne, { etiket: b.solAd }) + '</figure>' +
          '<figure><figcaption>' + esc(b.sagAd || 'İkinci fotoğraf') + ' (farkları burada işaretle)</figcaption><div class="bl-tikla">' + sahneSVG(b.sahneB, { etiket: b.sagAd, isaretler: isaretler }) + '</div></figure></div>';
      } else if (b.mod === 'plan') {
        var bn = b.hedefler.filter(function (t) { return dur.bulunan.indexOf(t.id) !== -1; }).map(function (t) { return t.nokta; });
        h += '<div class="bl-plan">' + sahneSVG(b.sahne, { etiket: b.ad, isaretler: isaretler, zemin: '#e9e5da', bulunanNokta: bn }) + '</div>';
      } else {
        h += '<div class="bl-foto bl-tikla" tabindex="0" aria-label="Fotoğraf. Büyüteci gezdirip ayrıntıya dokun.">' + sahneSVG(b.sahne, { etiket: b.ad, isaretler: isaretler }) +
          '<div class="bl-mercek" aria-hidden="true">' + sahneSVG(b.sahne, { isaretler: isaretler }) + '</div></div>';
      }
      h += '<ul class="bl-bulunanlar">' + b.hedefler.filter(function (t) { return dur.bulunan.indexOf(t.id) !== -1 && !t.ara; }).map(function (t) { return '<li>' + esc(t.t) + '</li>'; }).join('') + '</ul>';
    } else if (b.tip === 'tarama') {
      var TH = taramaBoy(b);
      h += '<div class="bl-tarama"><canvas width="' + TW + '" height="' + TH + '" aria-label="Boş bloknot sayfası. Kalemle karalamak için üzerinde sürükle."></canvas></div>' +
        '<div class="bl-ilerleme" aria-hidden="true"><i style="width:' + Math.round((dur.ilerleme || 0) * 100) + '%"></i></div>' +
        '<p class="bl-not bl-tarama-not">Kurşun kalemi yan yatırıp sayfanın üzerinde gezdir. Okunan: <b class="bl-yuzde">%' + Math.round((dur.ilerleme || 0) * 100) + '</b></p>' +
        '<div class="bl-dugmeler"><button type="button" class="bl-dugme ikinci" data-bl="sayfa-sifirla">Sayfayı temizle</button></div>';
    } else if (b.tip === 'izgara') {
      dur.hucre = dur.hucre || {};
      h += '<div class="bl-izgara-sar"><table class="bl-izgara"><thead><tr><th></th>' + b.sutunlar.map(function (s) { return '<th scope="col">' + esc(s) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        b.satirlar.map(function (r, ri) {
          return '<tr><th scope="row">' + esc(r) + '</th>' + b.sutunlar.map(function (s, si) {
            var v = dur.hucre[ri + ':' + si] || 0;
            return '<td class="v' + v + '"><button type="button" data-bl="hucre" data-h="' + ri + ':' + si + '" aria-label="' + esc(r) + ', ' + esc(s) + ': ' + ['boş', 'olamaz', 'bu'][v] + '">' + ['', '✗', '✓'][v] + '</button></td>';
          }).join('') + '</tr>';
        }).join('') + '</tbody></table></div>' +
        (b.ipuclari ? '<ol class="bl-ipuclari">' + b.ipuclari.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ol>' : '') +
        '<div class="bl-dugmeler"><button type="button" class="bl-dugme ikinci" data-bl="temizle">Tabloyu temizle</button><button type="button" class="bl-dugme" data-bl="dene">Izgarayı dene</button></div>';
    }
    if (b.tip !== 'tarama') {
      h += '<p class="bl-hak">Kalan hak: ' + hakKalan(b, dur) + (b.tip === 'isaretle' ? ' <span>· boş dokunuş: ' + ((dur.yanlis || 0) % 3) + '/3</span>' : '') + '</p>';
    }
    h += '<p class="bl-durum" role="status">' + (dur.mesaj ? esc(dur.mesaj) : '') + '</p></div>';
    return h;
  }

  // Çözülen bulmaca, çözümün kendisini gösterir: birleşen mektup, okunan not, bulunan ayrıntılar
  function cozumMetni(b, dur) {
    if (b.tip === 'sezar') return [buyuk(b.cevap)];
    if (b.tip === 'sirala') return b.dogru.map(function (id, i) { var k = b.kartlar.filter(function (x) { return x.id === id; })[0]; return (i + 1) + '. ' + k.t + (k.alt ? ' (' + k.alt + ')' : ''); });
    if (b.tip === 'eslestir') return b.sol.map(function (o) { var s = b.sag.filter(function (x) { return x.id === liste(b.dogru[o.id])[0]; })[0]; return o.t + ' → ' + s.t; });
    if (b.tip === 'isaretle') {
      var bulunan = (dur && dur.bulunan) || [];
      var sirali = b.hedefler.filter(function (t) { return bulunan.indexOf(t.id) !== -1; }).concat(b.hedefler.filter(function (t) { return bulunan.indexOf(t.id) === -1; }));
      return sirali.map(function (t) { return t.t; });
    }
    if (b.tip === 'tarama') return b.metin;
    if (b.tip === 'izgara') return b.satirlar.map(function (r) { return r + ': ' + liste(b.dogru[r])[0]; });
    return [];
  }
  function cozuldu(b, dur) {
    var tarama = '';
    if (b.tip === 'tarama') {
      var olcek = taramaOlcek(null);
      var tutarli = dur && dur.resim && dur.resimTam && dur.resimSurum === 2 && Math.abs((dur.resimOlcek || 1) - olcek) < 0.3;
      var resim = tutarli ? dur.resim : taramaTamResim(b, olcek);
      if (dur && resim && !tutarli) { dur.resim = resim; dur.resimTam = true; dur.resimSurum = 2; dur.resimOlcek = olcek; }
      var norm = '<div class="bl-sayfa-normal el-yazisi" role="img" aria-label="Normal sayfa">' + b.metin.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div>';
      tarama = '<div class="bl-tarama bl-tarama-bitti" data-gorunum="karali">' +
        '<div class="bl-gecis" role="group" aria-label="Sayfa görünümü">' +
        '<button type="button" class="bl-dugme ikinci" data-gecis="normal" onclick="window.BULMACA.sayfaGec(this,\'normal\')">Normal sayfaya geç</button>' +
        '<button type="button" class="bl-dugme ikinci" data-gecis="karali" onclick="window.BULMACA.sayfaGec(this,\'karali\')">Karalamalı sayfaya dön</button></div>' +
        '<div class="bl-sayfa bl-sayfa-karali">' + (resim ? '<img src="' + resim + '" alt="Bütünüyle karalanmış sayfa; yazı açık renkli izlerle okunuyor: ' + esc(b.metin.join(' ')) + '">' : '') + '</div>' +
        '<div class="bl-sayfa bl-sayfa-duz">' + norm + '</div></div>';
    }
    return '<div class="bulmaca bl-tamam"><p class="bl-aciklama">' + esc(b.aciklama) + '</p><div class="bl-damga">Çözüldü</div>' + tarama +
      '<div class="bl-cozum' + (b.stil === 'yirtik' || b.tip === 'tarama' ? ' el-yazisi' : '') + '">' + cozumMetni(b, dur).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div>' +
      (b.basari ? '<p class="bl-basari">' + esc(b.basari) + '</p>' : '') + '</div>';
  }
  function sayfaGec(dugme, gorunum) {
    var kap = dugme.closest('.bl-tarama-bitti');
    if (kap) kap.setAttribute('data-gorunum', gorunum);
  }

  /* ---------- etkileşim ---------- */
  // kur(kap, b, dur, bitti, kaydet): kap içine çizer; dur oyunun kayıt nesnesi; bitti() çözülünce çağrılır
  function kur(kap, b, dur, bitti, kaydet) {
    function kaydirilan() {
      var e = kap.parentNode;
      while (e && e !== document.body) { if (e.scrollHeight > e.clientHeight + 4 && /(auto|scroll)/.test(getComputedStyle(e).overflowY)) return e; e = e.parentNode; }
      return null;
    }
    function ciz() {
      var sc = kaydirilan(), y = sc ? sc.scrollTop : 0;
      kap.innerHTML = html(b, dur);
      sonra();
      if (sc) sc.scrollTop = y;
    }
    function durum(t, iyi) {
      dur.mesaj = t;
      var e = kap.querySelector('.bl-durum'); if (e) { e.textContent = t; e.className = 'bl-durum' + (iyi === true ? ' iyi' : iyi === false ? ' kotu' : ' not'); }
    }
    function bitir() { dur.mesaj = ''; kaydet(); bitti(); }
    function hakYaz() {
      var e = kap.querySelector('.bl-hak');
      if (e) e.innerHTML = 'Kalan hak: ' + hakKalan(b, dur) + (b.tip === 'isaretle' ? ' <span>· boş dokunuş: ' + ((dur.yanlis || 0) % 3) + '/3</span>' : '');
    }
    function sayacYaz() { var e = kap.querySelector('.bl-sayac-chip'); if (e) e.textContent = sayacMetni(b, dur); }
    // yanlış bir denemeden sonra: hak bittiyse bulmacayı kapat
    function hakKontrol() {
      if (hakKalan(b, dur) <= 0) { dur.kapandi = true; dur.mesaj = ''; kaydet(); ciz(); return true; }
      kaydet(); hakYaz(); return false;
    }
    function gecmisEkle() {
      dur.gecmis = dur.gecmis || [];
      dur.gecmis.push(JSON.stringify(b.tip === 'sirala' ? dur.sira : dur.eslesme));
      if (dur.gecmis.length > 40) dur.gecmis.shift();
    }

    function sonra() {
      if (b.tip === 'sezar') {
        var cik = kap.querySelector('.bl-cozulen');
        if (b.mod !== 'anahtar') {
          dur.k = dur.k || 0;
          var alt = kap.querySelector('.bl-alt'), o = kap.querySelector('.bl-kaydir'), sl = kap.querySelector('.bl-kaydirici');
          var g = function () {
            var sp = alt.children;
            for (var i = 0; i < 29; i++) sp[i].textContent = ALFABE[(i - dur.k + 29 * 2) % 29];
            o.textContent = dur.k; sl.value = dur.k;
            cik.textContent = sezarCoz(b.sifreli, dur.k);
          };
          g();
          kap._g = g;
          sl.addEventListener('input', function () { dur.k = +sl.value; g(); kaydet(); });
        } else {
          var inp = kap.querySelector('.bl-anahtar');
          inp.value = dur.anahtar || '';
          var g2 = function () {
            var a = buyuk(inp.value).replace(/[^A-ZÇĞIİÖŞÜ]/g, '');
            dur.anahtar = inp.value;
            cik.textContent = a ? sezarCoz(b.sifreli, 0, a) : '';
          };
          inp.addEventListener('input', g2); g2();
        }
      }
      if (b.tip === 'isaretle' && b.mod === 'buyutec') {
        var foto = kap.querySelector('.bl-foto'), mercek = kap.querySelector('.bl-mercek'), ic = mercek.querySelector('svg');
        var Z = b.yakinlik || 3;
        var tasi = function (e) {
          var r = foto.getBoundingClientRect();
          var x = e.clientX - r.left, y = e.clientY - r.top;
          // dokunmatikte parmak büyüteci kapatmasın: mercek parmağın üstünde durur
          mercek.style.display = 'block';
          var m = mercek.offsetWidth / 2;
          var kay = e.pointerType === 'touch' || e.pointerType === 'pen' ? -(m + 34) : 0;
          mercek.style.left = x + 'px'; mercek.style.top = Math.max(m, y + kay) + 'px';
          ic.style.width = (r.width * Z) + 'px'; ic.style.height = (r.height * Z) + 'px';
          ic.style.transform = 'translate(' + (m - x * Z) + 'px,' + (m - y * Z) + 'px)';
        };
        foto.addEventListener('pointermove', tasi);
        foto.addEventListener('pointerdown', tasi);
        foto.addEventListener('pointerleave', function () { mercek.style.display = 'none'; });
        foto.addEventListener('pointerup', function (e) { if (e.pointerType === 'touch') setTimeout(function () { mercek.style.display = 'none'; }, 600); });
      }
      if (b.tip === 'tarama') taramaKur();
    }

    function sahneNoktasi(svg, e) {
      var r = svg.getBoundingClientRect();
      return { x: (e.clientX - r.left) / r.width * 800, y: (e.clientY - r.top) / r.height * 500 };
    }
    function bulunmayan() { return b.hedefler.filter(function (t) { return dur.bulunan.indexOf(t.id) === -1; }); }
    function hedefBul(p) {
      return bulunmayan().filter(function (t) { return t.x != null && Math.hypot(t.x - p.x, t.y - p.y) <= (t.r || 26); })[0];
    }
    function hedefYakin(p) {
      return bulunmayan().filter(function (t) { return t.x != null && Math.hypot(t.x - p.x, t.y - p.y) <= (t.r || 26) * 2.3; })[0];
    }
    function isaretKontrol(t, yakin, yer) {
      if (!t) {
        if (yakin) { durum(yakin.ipucu || yakin, null); return; }   // yakın dokunuş: yönlendir, hak gitmesin
        dur.yanlis = (dur.yanlis || 0) + 1;
        durum((b.bosMesaj || 'Burada dikkat çeken bir şey yok.') + ' (Boş dokunuş: ' + (dur.yanlis % 3 || 3) + '/3, her üçü 1 hak götürür.)', false);
        hakKontrol(); return;
      }
      dur.bulunan.push(t.id);
      if (yer) { dur.bulunanYer = dur.bulunanYer || {}; dur.bulunanYer[t.id] = yer; }
      dur.mesaj = '';
      kaydet();
      if (dur.bulunan.length >= gerekenSayi(b)) { bitir(); return; }
      ciz(); sayacYaz();
      durum('Doğru: ' + t.t, true);
    }
    // metin modunda tıklanan sözcük hangi hedefe uyar
    function sozHedefi(p, k) {
      var kl = k.toLocaleLowerCase('tr');
      return bulunmayan().filter(function (t) {
        var yl = t.yerler || [{ paragraf: t.paragraf, kelime: t.kelime }];
        return yl.some(function (y) {
          if (y.paragraf !== p) return false;
          if (y.kelime == null || y.kelime === '*') return true;
          return liste(y.kelime).some(function (w) { return String(w).toLocaleLowerCase('tr') === kl; });
        });
      })[0];
    }
    function sozYakin(p) {
      return bulunmayan().filter(function (t) { return (t.yerler || [{ paragraf: t.paragraf }]).some(function (y) { return y.paragraf === p; }); })[0];
    }

    /* tarama: bütün sayfa karalanır, yazı bastırma izinden açılır */
    function taramaKur() {
      var cv = kap.querySelector('canvas'), W = cv.width, Hh = cv.height;
      var kagit = taramaKagit(W, Hh), maske = taramaMaske(b, W, Hh);
      var grafit = document.createElement('canvas'); grafit.width = W; grafit.height = Hh;
      var gg = grafit.getContext('2d');
      var tmp = document.createElement('canvas'); tmp.width = W; tmp.height = Hh;
      var CELL = 3, cw = Math.ceil(W / CELL), ch = Math.ceil(Hh / CELL);
      var mv = maske.getContext('2d').getImageData(0, 0, W, Hh).data;
      var yaziHucre = new Uint8Array(cw * ch), toplam = 0;
      for (var cy = 0; cy < ch; cy++) for (var cx = 0; cx < cw; cx++) {
        var vr = false;
        for (var yy = 0; yy < CELL && !vr; yy++) for (var xx = 0; xx < CELL; xx++) {
          var px = cx * CELL + xx, py = cy * CELL + yy;
          if (px < W && py < Hh && mv[(py * W + px) * 4 + 3] > 80) { vr = true; break; }
        }
        if (vr) { yaziHucre[cy * cw + cx] = 1; toplam++; }
      }
      var kapli = new Uint8Array(cw * ch), acilan = 0, bitti2 = !!dur.tamam, cizili = false;
      var olcek = taramaOlcek(cv), R = 14 * olcek;
      function yenile() { cizili = false; taramaBirlestir(cv, kagit, grafit, maske, tmp); }
      function iste() { if (!cizili) { cizili = true; (window.requestAnimationFrame || function (f) { setTimeout(f, 16); })(yenile); } }
      yenile();
      function ilerlemeYaz() {
        var oran = Math.min(1, acilan / (toplam * (b.esik || 0.55)));
        dur.ilerleme = oran;
        var bar = kap.querySelector('.bl-ilerleme i'), y = kap.querySelector('.bl-yuzde');
        if (bar) bar.style.width = Math.round(oran * 100) + '%';
        if (y) y.textContent = '%' + Math.round(oran * 100);
      }
      // canlı markör izi: hıza göre değişen kalınlık, hafif saydam gövde, kâğıt lifi çizgileri
      var rng = tohumRng('kalem:' + b.id);
      function kalem(x1, y1, x2, y2) {
        var hiz = Math.hypot(x2 - x1, y2 - y1), w = R * 2 * (1 - Math.min(0.3, hiz / 120));
        gg.lineCap = 'round'; gg.lineJoin = 'round';
        function cizgi(dx, dy) { gg.beginPath(); gg.moveTo(x1 + dx, y1 + dy); gg.lineTo(x2 + dx, y2 + dy); gg.stroke(); }
        gg.strokeStyle = 'rgba(38,36,33,.12)'; gg.lineWidth = w * 1.16; cizgi(0, 0);
        gg.strokeStyle = 'rgba(26,25,23,' + (0.8 + rng() * 0.1) + ')'; gg.lineWidth = w; cizgi(0, 0);
        gg.strokeStyle = 'rgba(70,67,62,.26)'; gg.lineWidth = Math.max(1.3, w * 0.1); cizgi((rng() - 0.5) * w * 0.4, -w * 0.25); cizgi((rng() - 0.5) * w * 0.4, w * 0.2);
        // kapsanan hücreler
        var ax = Math.max(0, Math.floor((Math.min(x1, x2) - R) / CELL)), bx = Math.min(cw - 1, Math.ceil((Math.max(x1, x2) + R) / CELL));
        var ay = Math.max(0, Math.floor((Math.min(y1, y2) - R) / CELL)), by = Math.min(ch - 1, Math.ceil((Math.max(y1, y2) + R) / CELL));
        var dx = x2 - x1, dy = y2 - y1, ll = dx * dx + dy * dy, rr = (R - 2) * (R - 2);
        for (var yc = ay; yc <= by; yc++) for (var xc = ax; xc <= bx; xc++) {
          var i = yc * cw + xc;
          if (kapli[i]) continue;
          var pxx = xc * CELL + 1, pyy = yc * CELL + 1;
          var t = ll ? Math.max(0, Math.min(1, ((pxx - x1) * dx + (pyy - y1) * dy) / ll)) : 0;
          var qx = x1 + t * dx - pxx, qy = y1 + t * dy - pyy;
          if (qx * qx + qy * qy > rr) continue;
          kapli[i] = 1;
          if (yaziHucre[i]) acilan++;
        }
      }
      function bastir(x1, y1, x2, y2) {
        var d = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.ceil(d / (R * 0.45)));
        var px = x1, py = y1;
        for (var i = 1; i <= n; i++) { var x = x1 + (x2 - x1) * i / n, y = y1 + (y2 - y1) * i / n; kalem(px, py, x, y); px = x; py = y; }
        iste(); ilerlemeYaz();
        if (!bitti2 && acilan > toplam * (b.esik || 0.55)) bittiTarama();
      }
      // yeterince okununca kalan sayfanın tamamı doğal darbelerle karalanır
      function bittiTarama() {
        bitti2 = true; dur.tamam = true; dur.ilerleme = 1;
        var darbeler = taramaDarbeleri(W, Hh, 'son:' + b.id, olcek);
        var azalt = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var i = 0;
        function bitisYaz() {
          taramaBirlestir(cv, kagit, grafit, maske, tmp);
          try { dur.resim = cv.toDataURL('image/jpeg', 0.82); dur.resimTam = true; dur.resimSurum = 2; dur.resimOlcek = olcek; } catch (e) { /* kaydedilemezse yeniden üretilir */ }
          setTimeout(bitir, azalt ? 0 : 650);
        }
        function adim() {
          var n = azalt ? darbeler.length : 3;
          for (var k = 0; k < n && i < darbeler.length; k++, i++) darbeCiz(gg, darbeler[i]);
          taramaBirlestir(cv, kagit, grafit, maske, tmp);
          if (i < darbeler.length) (window.requestAnimationFrame || function (f) { setTimeout(f, 16); })(adim); else bitisYaz();
        }
        adim();
      }
      var basili = false, son = null;
      function nokta(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * Hh]; }
      cv.addEventListener('pointerdown', function (e) {
        if (bitti2) return;
        basili = true; try { cv.setPointerCapture(e.pointerId); } catch (x) { /* eski tarayıcı */ }
        son = nokta(e); bastir(son[0], son[1], son[0] + 0.1, son[1] + 0.1);
        e.preventDefault();
      });
      cv.addEventListener('pointermove', function (e) {
        if (!basili || bitti2) return;
        var p = nokta(e); bastir(son[0], son[1], p[0], p[1]); son = p;
      });
      var birak = function () { basili = false; son = null; };
      cv.addEventListener('pointerup', birak); cv.addEventListener('pointercancel', birak);
      // klavye erişimi: Enter ile satır satır karalama
      cv.tabIndex = 0;
      cv.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        dur.klavye = (dur.klavye || 0) + 1;
        var satir = (dur.klavye - 1) % b.metin.length;
        for (var x = 20; x < W; x += 12) bastir(x, 56 + satir * 34, x + 12, 56 + satir * 34);
      });
      kap._sifirla = function () {
        gg.clearRect(0, 0, W, Hh); kapli.fill(0); acilan = 0; dur.ilerleme = 0; dur.klavye = 0;
        ilerlemeYaz(); yenile(); kaydet();
      };
    }

    kap.addEventListener('click', function (e) {
      if (e.target.closest('[data-bl="uzman"]')) { dur.uzman = true; kaydet(); bitti('uzman'); return; }
      var t = e.target.closest('[data-bl]');
      if (b.mod === 'plan') {
        var nk0 = e.target.closest('[data-nokta]');
        if (!nk0) return;
        var nid = nk0.getAttribute('data-nokta');
        var ht = bulunmayan().filter(function (x) { return x.nokta === nid; })[0];
        isaretKontrol(ht, null);
        return;
      }
      var tik = e.target.closest('.bl-tikla');
      if (!t && tik && b.tip === 'isaretle') {
        var svg = tik.querySelector('svg');
        var p = sahneNoktasi(svg, e);
        var hh = hedefBul(p);
        isaretKontrol(hh, hh ? null : (function () { var y = hedefYakin(p); return y ? { ipucu: y.ipucu || 'Çok yakınsın. Biraz daha dikkatle bak: aradığın ayrıntı bu civarda.' } : null; })());
        return;
      }
      if (!t) return;
      var a = t.getAttribute('data-bl');
      if (a === 'solfoto') { durum('Farkları sağdaki fotoğrafta işaretle: soldaki ilk hâl, sağdaki sonraki hâl.', null); return; }
      if (a === 'ileri' || a === 'geri') { dur.k = (dur.k + (a === 'ileri' ? 1 : 28)) % 29; kap._g(); kaydet(); return; }
      if (a === 'aktar') {
        var oku = kap.querySelector('.bl-cozulen').textContent;
        if (!oku || !/\S/.test(oku)) { durum('Önce anahtarı ya da çarkı ayarla; çözülen metin belirince aktarabilirsin.', null); return; }
        kap.querySelector('.bl-cevap').value = oku;
        durum('Çarkın gösterdiği metin kutuya yazıldı. Anlamlıysa “Mesajı not et”e bas.', null);
        return;
      }
      if (a === 'kart') {
        if (e.target.closest('.bl-ok')) return;
        var kid = t.getAttribute('data-kart');
        if (!dur.secKart) { dur.secKart = kid; ciz(); durum('Şimdi bu kartın gideceği yerdeki karta dokun.', null); return; }
        if (dur.secKart === kid) { dur.secKart = null; ciz(); return; }
        gecmisEkle();
        var a1 = dur.sira.indexOf(dur.secKart), a2 = dur.sira.indexOf(kid);
        var tas = dur.sira.splice(a1, 1)[0]; dur.sira.splice(a2, 0, tas);
        dur.secKart = null; dur.yerinde = []; dur.son = null; kaydet(); ciz(); return;
      }
      if (a === 'yukari' || a === 'asagi') {
        var i = +t.getAttribute('data-i'), j = a === 'yukari' ? i - 1 : i + 1;
        if (j < 0 || j >= dur.sira.length) return;
        gecmisEkle();
        var x = dur.sira[i]; dur.sira[i] = dur.sira[j]; dur.sira[j] = x;
        dur.secKart = null; dur.yerinde = []; dur.son = null;
        kaydet(); ciz();
        var btn = kap.querySelectorAll('[data-bl="' + a + '"]')[j]; if (btn) btn.focus();
        return;
      }
      if (a === 'geri-al') {
        if (!(dur.gecmis || []).length) return;
        var onceki = JSON.parse(dur.gecmis.pop());
        if (b.tip === 'eslestir') { dur.eslesme = onceki; dur.secili = null; dur.seciliSag = null; dur.mesaj = ''; }
        else { dur.sira = onceki; dur.yerinde = []; dur.son = null; dur.secKart = null; }
        kaydet(); ciz(); return;
      }
      if (a === 'sol' || a === 'sag') {
        var id = t.getAttribute('data-id');
        if (a === 'sol') {
          if (dur.seciliSag) { gecmisEkle(); dur.eslesme[id] = dur.seciliSag; dur.seciliSag = null; dur.secili = null; dur.mesaj = ''; kaydet(); ciz(); sayacYaz(); return; }
          dur.secili = dur.secili === id ? null : id; dur.mesaj = dur.secili ? 'Şimdi sağdan karşılığını seç.' : ''; ciz(); return;
        }
        if (dur.secili) { gecmisEkle(); dur.eslesme[dur.secili] = id; dur.secili = null; dur.seciliSag = null; dur.mesaj = ''; kaydet(); ciz(); return; }
        dur.seciliSag = dur.seciliSag === id ? null : id; dur.mesaj = dur.seciliSag ? 'Şimdi soldan karşılığını seç.' : ''; ciz(); return;
      }
      if (a === 'coz') { gecmisEkle(); delete dur.eslesme[t.getAttribute('data-id')]; kaydet(); ciz(); return; }
      if (a === 'temizle') {
        if (b.tip === 'eslestir') { gecmisEkle(); dur.eslesme = {}; dur.secili = null; dur.seciliSag = null; }
        if (b.tip === 'izgara') dur.hucre = {};
        dur.mesaj = ''; kaydet(); ciz(); return;
      }
      if (a === 'sayfa-sifirla') { if (kap._sifirla) kap._sifirla(); return; }
      if (a === 'hucre') { var h = t.getAttribute('data-h'); dur.hucre[h] = ((dur.hucre[h] || 0) + 1) % 3; dur.mesaj = ''; kaydet(); ciz(); return; }
      if (a === 'soz') {
        var pp = +t.getAttribute('data-p'), kk = t.getAttribute('data-k'), ww = t.getAttribute('data-w');
        var ht2 = sozHedefi(pp, kk);
        isaretKontrol(ht2, ht2 ? null : (function () {
          var y = sozYakin(pp);
          return y ? { ipucu: y.ipucu || 'Bu satırda aradığın bir ayrıntı var, ama bu sözcük değil. Satırı bir daha oku.' } : null;
        })(), ht2 ? pp + ':' + ww : null);
        return;
      }
      if (a === 'dene') {
        dur.deneme = (dur.deneme || 0) + 1;
        var dogru = 0, toplam = 0;
        if (b.tip === 'sezar') {
          var kutu = kap.querySelector('.bl-cevap'), girilen = kutu.value;
          if (!/\S/.test(girilen)) { durum('Önce okuduğun mesajı yaz. Çözülen metni görüyorsan “Okunanı yaz” düğmesi onu kutuya aktarır.', null); return; }
          if (cevapKabul(b, girilen)) { bitir(); return; }
          var benzer = katla(b.cevap).indexOf(katla(girilen).slice(0, 6)) === 0;
          dur.yanlisDeneme = (dur.yanlisDeneme || 0) + 1;
          durum(benzer ? 'Başı doğru, ama mesajın tamamı bu değil. Metni olduğu gibi aktar.' : 'Bu, şifreli notun söylediği şey değil. Çarkı/anahtarı değiştirip anlamlı bir metin bulduktan sonra yaz.', false); hakKontrol(); return;
        }
        if (b.tip === 'sirala') {
          var sd = siraDogru(b, dur.sira);
          toplam = dur.sira.length; dogru = sd.n;
          dur.yerinde = sd.yerinde;
          if (dogru === toplam) { dur.yerinde = []; kaydet(); bitir(); return; }
          dur.son = { n: dogru };
          dur.yanlisDeneme = (dur.yanlisDeneme || 0) + 1;
          dur.mesaj = dogru + ' kart doğru yerde (✓ ile işaretli). Kalanları belgelere bakarak yeniden sırala.';
          hakKontrol();
          if (!dur.kapandi) ciz();
          return;
        }
        if (b.tip === 'eslestir') {
          toplam = b.sol.length;
          var bos = b.sol.filter(function (o) { return !dur.eslesme[o.id]; }).length;
          if (bos) { durum(bos + ' öğe henüz eşleşmedi. Hepsini eşleştirdikten sonra dene; eksik denemek hak götürmez.', null); dur.deneme--; return; }
          b.sol.forEach(function (o) { if (eslesmeDogru(b, o.id, dur.eslesme[o.id])) dogru++; });
        }
        if (b.tip === 'izgara') {
          toplam = b.satirlar.length;
          var eksik = 0, fazla = 0;
          b.satirlar.forEach(function (r, ri) {
            var sec = b.sutunlar.filter(function (s, si) { return dur.hucre[ri + ':' + si] === 2; });
            if (!sec.length) eksik++;
            else if (sec.length > 1) fazla++;
            else if (izgaraDogru(b, r, sec[0])) dogru++;
          });
          if (eksik || fazla) {
            dur.deneme--;
            durum((eksik ? eksik + ' satırda henüz ✓ yok. ' : '') + (fazla ? fazla + ' satırda birden fazla ✓ var; her satıra tek değer düşer. ' : '') + 'Tamamlayıp yeniden dene; bu uyarı hak götürmez.', null); return;
          }
        }
        if (dogru === toplam) { dur.mesaj = ''; kaydet(); bitir(); return; }
        dur.yanlisDeneme = (dur.yanlisDeneme || 0) + 1;
        durum(toplam - dogru <= 1 ? 'Neredeyse: ' + toplam + ' öğeden ' + dogru + '’i doğru, bir tanesi yerinde değil.' : toplam + ' öğeden ' + dogru + ' tanesi doğru. Belgelere bir daha bak.', false);
        hakKontrol();
      }
    });
    kap.addEventListener('keydown', function (e) {
      var nk = e.target.closest && e.target.closest('[data-nokta]');
      if (nk && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); nk.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
    });
    ciz();
  }

  /* ---------- doğrulama (araçlar için) ---------- */
  function dogrula(b, d) {
    var h = [], ids = d.belgeler.map(function (x) { return x.id; });
    var T = ['sezar', 'sirala', 'eslestir', 'isaretle', 'tarama', 'izgara'];
    if (T.indexOf(b.tip) === -1) h.push('bulmaca tipi bilinmiyor: ' + b.id + ' ' + b.tip);
    if (!b.aciklama) h.push('bulmaca açıklaması yok: ' + b.id);
    (b.acar || []).forEach(function (a) { if (ids.indexOf(a) === -1) h.push('bulmacanın açtığı belge yok: ' + a); });
    (b.nereden || []).forEach(function (a) { if (ids.indexOf(a) === -1) h.push('bulmaca nereden belgesi yok: ' + b.id + ' → ' + a); });
    if (b.tip === 'sezar') {
      if (!b.sifreli || !b.cevap) h.push('sezar: sifreli ve cevap gerekli: ' + b.id);
      else {
        var c = b.mod === 'anahtar' ? sezarCoz(b.sifreli, 0, buyuk(b.anahtar || '')) : sezarCoz(b.sifreli, b.kaydir || 0);
        if (sadelestir(c) !== sadelestir(b.cevap)) h.push('sezar: şifreli metin cevaba çözülmüyor: ' + b.id + ' → ' + c);
      }
    }
    if (b.tip === 'sirala') {
      var k = (b.kartlar || []).map(function (x) { return x.id; });
      if ((b.dogru || []).slice().sort().join() !== k.slice().sort().join()) h.push('sirala: dogru listesi kartlarla aynı değil: ' + b.id);
      (b.dogruAlt || []).forEach(function (l) { if (l.slice().sort().join() !== k.slice().sort().join()) h.push('sirala: dogruAlt kartlarla aynı değil: ' + b.id); });
      (b.esit || []).forEach(function (g) { g.forEach(function (i) { if (k.indexOf(i) === -1) h.push('sirala: esit grubunda olmayan kart: ' + i); }); });
    }
    if (b.tip === 'eslestir') {
      (b.sol || []).forEach(function (o) {
        var l = liste(b.dogru[o.id]);
        if (!l.length || !l.every(function (v) { return (b.sag || []).some(function (s) { return s.id === v; }); })) h.push('eslestir: eşi yok: ' + o.id);
      });
    }
    if (b.tip === 'isaretle') {
      if (!b.hedefler || !b.hedefler.length) h.push('isaretle: hedef yok: ' + b.id);
      if (b.gerekli && b.hedefler && b.gerekli > b.hedefler.length) h.push('isaretle: gerekli, hedef sayısından fazla: ' + b.id);
      var araVar = (b.hedefler || []).filter(function (t) { return t.ara; }).length;
      if (araVar && araVar !== b.hedefler.length) h.push('isaretle: bazı hedeflerde "ara" yok: ' + b.id);
      if (b.mod === 'metin') b.hedefler.forEach(function (t) {
        (t.yerler || [{ paragraf: t.paragraf, kelime: t.kelime }]).forEach(function (y) {
          var p = (b.metin || [])[y.paragraf] || '';
          var sozler = p.split(/\s+/).map(function (w) { return w.replace(/[.,;:!?“”"’()]/g, ''); });
          if (y.kelime == null || y.kelime === '*') { if (!p) h.push('isaretle/metin: paragraf yok: ' + t.id); return; }
          liste(y.kelime).forEach(function (w) { if (sozler.map(function (z) { return z.toLocaleLowerCase('tr'); }).indexOf(String(w).toLocaleLowerCase('tr')) === -1) h.push('isaretle/metin: sözcük paragrafta yok: ' + w); });
        });
      });
      if (b.mod === 'fark' && !b.sahneB) h.push('isaretle/fark: sahneB yok: ' + b.id);
      if (b.mod === 'plan') b.hedefler.forEach(function (t) { if (!(b.sahne || []).some(function (o) { return o.t === 'nokta' && o.id === t.nokta; })) h.push('isaretle/plan: nokta yok: ' + t.nokta); });
    }
    if (b.tip === 'tarama' && !(b.metin || []).length) h.push('tarama: metin yok: ' + b.id);
    if (b.tip === 'izgara') (b.satirlar || []).forEach(function (r) { if (!liste(b.dogru[r]).length || !liste(b.dogru[r]).every(function (v) { return (b.sutunlar || []).indexOf(v) !== -1; })) h.push('izgara: doğru değer sütunlarda yok: ' + r); });
    return h;
  }

  window.BULMACA = { kur: kur, html: html, cozuldu: cozuldu, sahneSVG: sahneSVG, ALFABE: ALFABE, sezarCoz: sezarCoz, sayfaGec: sayfaGec, gorevOku: gorevOku, cevapKabul: cevapKabul, siraDogru: siraDogru };
  window.BULMACA_DOGRULA = dogrula;
})();
