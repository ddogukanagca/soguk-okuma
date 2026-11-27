/*
 * Sorgu odası: sunucusuz, kural tabanlı sohbet.
 * Oyuncunun yazdığı cümle sadeleştirilir (küçük harf, Türkçe harfler düz harfe), içindeki
 * anahtar kelimelere göre en uygun konu seçilir. Cevaplar, o sorguda masaya konan belgelere,
 * bulunan çelişkilere ve aynı şeyin kaçıncı kez sorulduğuna göre değişir.
 *
 * Yeni cevap eklemek: ilgili şüphelinin `konular` listesine { id, k: [kelimeler], c: cevap } ekle.
 *   k : sadeleştirilmiş anahtar kelimeler (ı→i, ş→s, ğ→g, ü→u, ö→o, ç→c). Kelimenin başı yeter: 'aradi' → 'aradiniz' da tutar.
 *   c : metin, metin listesi (sırayla söylenir) ya da function (x) { return metin; }
 * Belgeye tepki: `belge` nesnesinde belge kimliği → cevap. `_` varsayılan tepkidir.
 */
window.SORGU = (function () {
  'use strict';

  function norm(s) {
    return ' ' + String(s || '').toLocaleLowerCase('tr')
      .replace(/ı/g, 'i').replace(/i̇/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g')
      .replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[âàá]/g, 'a').replace(/î/g, 'i').replace(/û/g, 'u')
      .replace(/[^a-z0-9]+/g, ' ') + ' ';
  }

  /* Ortak konu kelimeleri */
  var K = {
    selam: ['merhaba', 'selam', 'iyi gun', 'iyi aksam', 'gunaydin'],
    kim: ['kimsin', 'kendini tanit', 'kendinizi tanit', 'ne is yap', 'kac yas', 'meslegin', 'mesleginiz', 'ne yaparsin', 'ne yaparsiniz'],
    aksam: ['dun aksam', 'o aksam', 'o gece', 'dun gece', 'neredeydin', 'nerdeydin', 'neredeydiniz', 'nerdeydiniz', 'nerede miydin', 'ne yaptin', 'ne yaptiniz', 'ne yapiyordun', 'aksam ne', 'olay gecesi', 'olay saati', 'evde mi', 'evdeydin', 'evdeydiniz', 'eve kacta', 'eve ne zaman', 'eve mi gittin', 'en son ne zaman', 'en son gor', 'son kez', 'ne zaman gord', 'neler oldu', 'gece ne', 'kacta cik', 'kacta ayril', 'ne zaman cik', 'ne zaman ayril', 'kim dogrula', 'dogrulayabilir', 'kanitlayabilir', 'seni goren', 'sizi goren', 'kim gordu'],
    cikis: ['kacta cik', 'ne zaman cik', 'ayrildin', 'ayrildiniz', 'kacta ayril', 'dukkandan cik', 'cikti', 'ciktin', 'ciktiniz'],
    geri: ['geri don', 'geri dondu', 'tekrar gel', 'geri gel', 'dukkana don', 'sonra dukkan', 'gece dukkan', 'geri git', 'tekrar git', 'dondun', 'dondunuz', 'tekrar dukkan'],
    telefon: ['telefon', 'aradi', 'aramis', 'aradin', 'aradiniz', 'konustunuz', 'gorustunuz', 'konustun', 'arama', '21 25', 'kiminle konus'],
    ne_dedi: ['ne dedi', 'tam olarak', 'nasil konustu', 'kime dedi', 'kimi aradi', 'kim aradi', 'kimdi'],
    kizim: ['kizim', 'kimden bahs', 'kim o kisi', 'kimi kastet', 'kimi kast', 'adini soyle', 'adi ne'],
    kart: ['kart', 'yedek', 'kapi', 'giris', 'kayit'],
    ihlamur: ['ihlamur', 'fincan', 'demlik', 'tortu', 'demle'],
    cay: [' cay', 'tavla'],
    ilac: ['ilac', 'digoksin', ' hap ', ' hapi ', ' hapin', ' haplar', 'eczane', 'recete', 'ilac kutu', 'haftalik'],
    tablet: ['eksik', 'kac tablet', 'tablet say', 'saydin', 'saydiniz', 'on tablet', 'tablet'],
    saat: ['breguet', 'mekanizma', 'sahte', 'kopya', 'saatler', 'saatleri', 'koleksiyon', 'degistir'],
    zemberek: ['zemberek', 'internet', 'ilan', 'satici', 'kargo', 'muzayede', 'z ar', 'moda subesi'],
    numara: ['numara', '47 12', '4712', 'cep telefon'],
    para: ['para', 'borc', 'maas', 'kredi', 'tefeci', 'zengin', 'pahali'],
    orhan: ['orhan', 'patron', 'iliski', 'araniz', 'nasil biri', 'iliskiniz', 'maktul', 'kocan', 'kocaniz', 'baban', 'babaniz', 'arkadasin'],
    defne: ['defne', 'cirak'],
    husnu: ['husnu', 'eczaci'],
    kaan: ['kaan', 'oglu', 'oglun', 'oglunuz'],
    nermin: ['nermin', ' esi ', ' esin', 'karisi', 'annen', 'anneniz'],
    miras: ['miras', 'sigorta', 'vasiyet', 'lehdar'],
    mesaj: ['mesaj', 'sesli', 'dinledin', 'dinlediniz', 'dinlemedin'],
    anahtar: ['anahtar', 'kilit'],
    yalan: ['yalan', 'dogruyu', 'kandir', 'sakli', 'gercegi', 'durust'],
    katil: ['oldurdun', 'oldurdunuz', 'katil sen', 'katil siz', 'katilsin', 'katilsiniz', 'zehirledin', 'zehirlediniz', 'sen mi yaptin', 'siz mi yaptiniz', 'sen yaptin', 'siz yaptiniz', 'sensin', 'itiraf', 'zarar ver', 'bu is sende'],
    sence: ['kimden suphelen', 'sence kim', 'sizce kim', 'kim oldurdu', 'kim oldurmus', 'kim oldurmus olabilir', 'kim yapmis', 'kim yapti', 'kim yapabilir', 'kim olabilir', 'supheli kim', 'kimden sup', 'kim yapmis olabilir'],
    sabah: ['sabah', 'ceset', 'buldun', 'buldunuz', '112', 'nasil buldu', '08 40', 'ilk gor'],
    alibi: [' bar', 'vapur', 'istanbulkart', ' fis', 'tanik', 'metro', 'kiz kardes', 'bostanci', 'gulten', 'sisane', 'sishane', 'karakoy', 'kim gordu', 'kanitla', 'dogrula'],
    avukat: ['avukat', 'tehdit', 'hapis', 'tutukla', 'gozalti', 'ceza'],
    ev: ['evin', 'eviniz', 'nerede otur', 'adres', 'moda'],
    neden: ['neden', 'niye', 'sebep', 'nicin']
  };

  var P = {};

  var SOHBET = {
    bassagligi: ['basin sag', 'basiniz sag', 'bas sagligi', 'uzgunum', 'rahmet', 'mekani cennet', 'kaybin', 'allah rahmet'],
    tesekkur: ['tesekkur', 'sagol', 'sag ol', 'eyvallah', 'minnettar'],
    ozur: ['ozur', 'kusura bakma', 'pardon'],
    hakaret: ['aptal', 'salak', 'gerizekal', 'pislik', 'ahmak', 'defol', 'serefsiz', 'kahrol'],
    nasilsin: ['nasilsin', 'nasilsiniz', 'iyi misin', 'iyi misiniz', 'nasil hissed', 'iyi gorun'],
    ikram: ['cay ister', 'su ister', 'kahve ister', 'sigara ister', 'bir sey ister', 'aci mi', 'ac misin', 'susadin'],
    veda: ['gorusuruz', 'hosca kal', 'gidebilirsin', 'gidebilirsiniz', 'cikabilirsin', 'bu kadar yeter', 'simdilik bu kadar', 'simdilik yeter']
  };
  // Takip kelimeleri: kısa mesajlarda bir önceki konuya bağlanır
  var DEVAM = ['neden', 'niye', 'nicin', 'nasil yani', 'emin mi', 'kesin mi', 'baska', 'sonra ne', 'devam', 'anlat', 'acikla', 'ne demek', 'yani', 'gercekten', 'peki', 'ciddi mi', 'oyle mi', 'sonra', 'detay', 'biraz daha', 'inanmiyorum', 'inanayim', 'hadi', 'bekliyorum'];
  var DOLGU = ['bana', 'bunu', 'onu', 'biraz', 'daha', 'mi', 'mu', 'misin', 'misiniz', 'musun', 'musunuz', 'bir', 've', 'ama', 'su', 'o', 'bu', 'sen', 'siz', 'lutfen', 'simdi', 'hemen', 'tam', 'olarak', 'ne'];
  // Bulanık eşleşmede yanlış yakalanan sözcükler
  var BULANIK_YASAK = ['simdi', 'simdilik', 'bana', 'hava', 'sever', 'basin', 'yapti', 'yaptin', 'kimden', 'defter', 'ciktin', 'kapiyi', 'kapida', 'sonra', 'neden', 'nerede', 'nasil', 'kimse', 'kimdi', 'cevirdin', 'cevirdiniz', 'cevirdi', 'ceviri', 'kimin', 'zaten', 'bence', 'sence'];
  // Kısa köklerden sonra gelebilecek ekler (ör. "iz" → "izi", "izler")
  var EKLER = ['', 'i', 'u', 'e', 'a', 'in', 'un', 'ini', 'unu', 'de', 'da', 'den', 'dan', 'te', 'ta', 'ler', 'lar', 'leri', 'lari', 'ye', 'ya', 'yi', 'yu', 'nin', 'nun', 'si', 'su', 'n', 'ni', 'nu', 'im', 'um', 'imiz'];
  var TEKRAR = ['Dedim ya.', 'Bunu söyledim.', '[Gözlem: Sabırsızlanıyor.] Aynı şeyi soruyorsunuz.', 'Kaç kez söyleyeceğim?', '[Gözlem: Gözlerini tavana dikiyor.] Söyledim.'];

  /* ---------- Örnek sorular ----------
     Genel kalıplar her zaman görünür; davaya özel sorular ancak koşulları sağlanınca açılır.
     Öğe: 'metin' ya da { q: 'metin', gerek: { belge: id | celiski: id | okundu: id } } */
  var GENEL = [
    { baslik: 'Zaman ve yer', sorular: ['O akşam neredeydin?', 'Saat kaçta ayrıldın?', 'Onu en son ne zaman gördün?', 'Bunu kim doğrulayabilir?'] },
    { baslik: 'İlişkiler', sorular: ['Onunla aranız nasıldı?', 'Kendini tanıtır mısın?', 'Sence bunu kim yaptı?'] },
    { baslik: 'Baskı', sorular: ['Emin misin?', 'Neden?', 'Yalan söylüyorsun.'] },
    { baslik: 'Belge', sorular: ['(Masaya bir belge koy ve sor:) Bunu nasıl açıklarsın?'] }
  ];

  /* ---------- Motor ---------- */
  function sec(liste, n) { return liste[n % liste.length]; }

  // küçük yazım hatalarını tolere etmek için: iki kelime arasında en çok 1 harf farkı
  function yakin(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    var i = 0, j = 0, fark = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++fark > 1) return false;
      if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
    }
    return fark + (a.length - i) + (b.length - j) <= 1;
  }

  // Bir anahtar kelime mesajda geçiyor mu? Kelime başına bağlı; kısa kökler tam kelime ister.
  //  '=kelime' : yalnız tam kelime (ya da ekli hâli)   'kelime ' : sonunda boşluk, kelime sonu şart
  function gecer(n, sozcukler, ham) {
    var tam = ham.charAt(0) === '=';
    var kel = tam ? ham.slice(1) : ham;
    var sonda = /\s$/.test(kel);
    var k = kel.trim();
    if (!k) return false;
    if (k.indexOf(' ') !== -1) return n.indexOf(' ' + k + (sonda ? ' ' : '')) !== -1;
    if (sonda) return sozcukler.indexOf(k) !== -1;
    if (tam || k.length <= 3) {
      return sozcukler.some(function (w) { return w.indexOf(k) === 0 && EKLER.indexOf(w.slice(k.length)) !== -1; });
    }
    return sozcukler.some(function (w) { return w.indexOf(k) === 0; });
  }

  function puanla(n, kelimeler, sozcukler) {
    var s = 0;
    kelimeler.forEach(function (kelime) {
      var k = kelime.replace(/^=/, '').trim();
      if (gecer(n, sozcukler, kelime)) { s += k.length > 6 ? 2 : 1; return; }
      if (kelime.charAt(0) === '=' || k.indexOf(' ') !== -1 || k.length < 6) return;
      for (var i = 0; i < sozcukler.length; i++) {
        var w = sozcukler[i];
        if (w.length < 5 || w.slice(0, 2) !== k.slice(0, 2) || BULANIK_YASAK.indexOf(w) !== -1) continue;
        if (yakin(w.slice(0, k.length), k)) { s += 0.7; return; }
      }
    });
    return s;
  }

  /* Eş anlamlı ifadeler: oyuncunun cümlesinde bu kökler geçerse, profillerin bildiği kalıplar da eklenir.
     Böylece "kızgın mıydın" ile "aranız nasıldı" ya da "alibin ne" ile "o gece neredeydin" aynı konuya düşer. */
  var ES = [
    { k: ['husumet', 'dusman', 'kavga', 'tartis', 'kizgin', 'kizdi', 'sinirli', 'anlasmaz', 'sorunu', 'sorun ', 'hosnut', 'nefret', 'kin ', 'gergin', 'bozuk', 'kirgin', 'kiskan'], e: ' iliski araniz nasil biri ' },
    { k: ['zarar ver', 'incit', 'oldurmek', 'parmagin', 'isin icinde', 'karisik', 'bulasik', 'sorumlu', 'suclu', 'elin var', 'senin isin', 'yaptirdin', 'bu is sende'], e: ' sen yaptin ' },
    { k: ['alibi', 'bastan anlat', 'tekrar anlat', 'ifadeni', 'ifadenizi', 'nasil gecti', 'saat saat'], e: ' o gece neredeydin ' },
    { k: ['yalan soyledin', 'yalan soyledi', 'neden yalan', 'niye yalan', 'yalan soylemissin', 'bunu soyledi', 'bizi kandir'], e: ' yalan soyluyorsun baştan anlat o gece neredeydin ' },
    { k: ['inanmiyorum', 'inanmiyoruz', 'guvenmiyorum', 'sacma', 'tutarsiz', 'olmaz boyle', 'bence yalan', 'yutmuyor'], e: ' yalan soyluyorsun ' },
    { k: ['sirri', 'sirlar', 'gizl', 'sakladi', 'sakladin', 'saklayan', 'bilmedigimiz'], e: ' sakli gercegi ' },
    { k: ['kimden supheleni', 'kimden korkuyor', 'kimi suclu', 'kimi sucla', 'kim yapmis', 'kim yapar'], e: ' sence kim ' }
  ];
  function genislet(n) {
    var ek = '';
    ES.forEach(function (g) { if (g.k.some(function (k) { return n.indexOf(k) !== -1; })) ek += g.e; });
    return ek ? n + ek : n;
  }

  // Her profile bir kez: eksik varsayılanları ve ortak konuları ekle
  function hazirla(p) {
    if (p._hazir) return p;
    p._hazir = true;
    p.agirlar = p.agirlar || [];
    p.belge = p.belge || {};
    if (p.belge._ === undefined) p.belge._ = 'Bu belge bana bir şey söylemiyor.';
    p.devam = p.devam || {};
    p.devamYok = p.devamYok || VARSAYILAN.devamYok;
    p.anlamadim = (p.anlamadim || []).concat(VARSAYILAN.anlamadim).filter(function (v, i, a) { return a.indexOf(v) === i; });
    p.serbest = p.serbest || VARSAYILAN.serbest;
    var sb = {};
    Object.keys(VARSAYILAN.sohbet).forEach(function (k) { sb[k] = (p.sohbet && p.sohbet[k]) || VARSAYILAN.sohbet[k]; });
    p.sohbet = sb;
    var var_ = {};
    p.konular.forEach(function (k) { var_[k.id] = true; });
    VARSAYILAN.konular.forEach(function (k) { if (!var_[k.id]) p.konular.push(k); });
    return p;
  }

  function profil(sid, davaId) {
    var p = (davaId && P[davaId + '/' + sid]) || P[sid];
    return p ? hazirla(p) : null;
  }

  /* cevapla(sid, metin, kanit, durum, bulunanCeliskiler, ek)
     ek: { dava: davaId, belge: gösterilen belgenin nesnesi } (isteğe bağlı)
     Dönüş: metin. Ayrıntı için cevaplaAyrinti kullanılır. */
  function cevaplaAyrinti(sid, metin, kanit, durum, bulunanCeliskiler, ek) {
    ek = ek || {};
    bulunanCeliskiler = bulunanCeliskiler || [];
    var p = profil(sid, ek.dava);
    if (!p) return { metin: 'Sorgu odasında kimse yok.', stres: 0 };
    durum.gosterilen = durum.gosterilen || [];
    durum.gosterSay = durum.gosterSay || {};
    durum.sayac = durum.sayac || {};
    durum.bayrak = durum.bayrak || {};
    durum.anlamadi = durum.anlamadi || 0;
    durum.baski = durum.baski || 0;
    durum.sonlar = durum.sonlar || [];
    durum.tur = (durum.tur || 0) + 1;
    var ifade = null, konuId = null;
    if (kanit) {
      if (durum.gosterilen.indexOf(kanit) === -1) durum.gosterilen.push(kanit);
      durum.gosterSay[kanit] = (durum.gosterSay[kanit] || 0) + 1;
    }

    function celiskiSay() { return bulunanCeliskiler.length; }
    // Ağır belgeler ancak en az bir çelişki bulunduysa tam sayılır; aksi hâlde şüpheli dayanır.
    function agir() {
      var n = p.agirlar.filter(function (id) { return durum.gosterilen.indexOf(id) !== -1; }).length;
      return celiskiSay() ? n : Math.min(n, 1);
    }
    function x(say) {
      // "İki kez sor, açılsın" kapıları: tekrar sayısı ancak masaya belge kondukça ya da çelişki bulundukça ilerler
      var kapak = durum.gosterilen.length + celiskiSay();
      return {
        say: Math.min(say, kapak),
        goster: function (id) { return durum.gosterilen.indexOf(id) !== -1; },
        celiski: function (id) { return bulunanCeliskiler.indexOf(id) !== -1; },
        celiskiSay: celiskiSay,
        agir: agir,
        bayrak: function (b) { return !!durum.bayrak[b]; },
        isaretle: function (b) { durum.bayrak[b] = true; }
      };
    }
    function coz(c, say) {
      if (typeof c === 'function') return c(x(say));
      if (Array.isArray(c)) return sec(c, Math.min(say, durum.gosterilen.length + celiskiSay()));
      return c;
    }
    function konuCevabi(konu) {
      var say = durum.sayac[konu.id] || 0;
      durum.sayac[konu.id] = say + 1;
      durum.son = konu.id;
      durum.sonTur = durum.tur;
      konuId = konu.id;
      if (konu.ifade) ifade = typeof konu.ifade === 'function' ? konu.ifade(x(say)) : konu.ifade;
      if (konu.id === 'katil' || konu.id === 'yalan') durum.baski++;
      return coz(konu.c, say);
    }
    function tekrarSuz(c) {
      if (!c) return c;
      if (durum.sonlar.indexOf(c) !== -1) c = sec(TEKRAR, durum.tur) + ' ' + c;
      durum.sonlar = durum.sonlar.concat([c.replace(/^(Dedim ya\.|Bunu söyledim\.|Kaç kez söyleyeceğim\?) /, '')]).slice(-3);
      return c;
    }
    function bitir(parcalar) {
      var stres = Math.min(3, Math.floor((agir() * 2 + celiskiSay() * 2 + durum.baski) / 3));
      return { metin: parcalar.filter(Boolean).join(' '), stres: stres, ifade: ifade, konu: konuId };
    }

    var parcalar = [];
    if (kanit) {
      var tepki = p.belge[kanit];
      var b = ek.belge;
      if (tepki === undefined) {
        if (b && b.tur === 'sorgu' && b.kisi && norm(b.kisi).indexOf(norm(p.ad).trim()) !== -1) tepki = 'Bunu ben söyledim. Arkasındayım. [Gözlem: Kendi ifadesini okurken dudakları kıpırdıyor.]';
        else if (b && b.tur === 'sorgu' && b.kisi) tepki = b.kisi + ' ne derse desin. Ben bildiğimi söyledim.';
        else if (p.agirlar.indexOf(kanit) !== -1) tepki = '[Gözlem: Belgeye uzun süre bakıyor; bir şey söylemiyor.]';
        else tepki = p.belge._;
      }
      var t = coz(tepki, 0);
      if (durum.gosterSay[kanit] > 1) t = sec(['Bunu az önce gösterdiniz.', 'Aynı kâğıt.', '[Gözlem: Belgeye bakmıyor bile.] Gördüm onu.'], durum.gosterSay[kanit]) + (typeof tepki === 'function' ? ' ' + t : '');
      parcalar.push(t);
      durum.son = 'belge:' + kanit;
      durum.sonTur = durum.tur;
    }

    var n = genislet(norm(metin));
    var sozcukler = n.trim() ? n.trim().split(' ') : [];
    if (!sozcukler.length) { if (!parcalar.length) parcalar.push('Bir şey mi sordunuz? Sorunuzu tam söyleyin.'); return bitir(parcalar); }

    // 1) en iyi konu
    var en = null, puan = 0;
    p.konular.forEach(function (k) {
      var s = puanla(n, k.k, sozcukler) * (k.w || 1);
      if (s > puan) { puan = s; en = k; }
    });

    // 2) gündelik konuşma, konu zayıfsa önce gelir
    var sohbetId = null;
    if (puan < 1.5) {
      Object.keys(SOHBET).some(function (id) {
        if (puanla(n, SOHBET[id], sozcukler) > 0) { sohbetId = id; return true; }
        return false;
      });
    }
    if (sohbetId && p.sohbet[sohbetId] && (!en || puan < 1.5)) {
      durum.son = null;
      parcalar.push(p.sohbet[sohbetId]);
      durum.anlamadi = 0;
      return bitir(parcalar);
    }

    // 3) takip sorusu mu? ("neden?", "emin misin?", "başka?") Yalnız kısa ve konusu belirsiz mesajlarda
    var anlamli = sozcukler.filter(function (w) {
      return DOLGU.indexOf(w) === -1 && !DEVAM.some(function (d) { return d.indexOf(' ') === -1 && w.indexOf(d) === 0; });
    });
    var devamMi = DEVAM.some(function (d) { return gecer(n, sozcukler, d); }) && (sozcukler.length <= 3 || anlamli.length === 0);
    var tazeSon = durum.son && durum.tur - (durum.sonTur || 0) <= 2;
    if (devamMi && tazeSon && (!en || en.id === 'neden' || puan < 1)) {
      var cevap;
      if (durum.son.indexOf('belge:') === 0) {
        var bid = durum.son.slice(6);
        cevap = p.belge[bid] !== undefined && typeof p.belge[bid] === 'function' ? coz(p.belge[bid], 1) : sec(['Söyledim ne diyeceğimi.', '[Gözlem: Belgeyi masada kendinden uzağa itiyor.] Başka bir şey bilmiyorum.', 'O kâğıt hakkında bu kadar.'], durum.tur);
      } else {
        var d = p.devam[durum.son];
        if (d === true) {
          cevap = konuCevabi(p.konular.filter(function (k) { return k.id === durum.son; })[0]);
        } else if (d) {
          var dsay = durum.sayac['devam:' + durum.son] || 0;
          durum.sayac['devam:' + durum.son] = dsay + 1;
          cevap = dsay === 0 ? coz(d, 0) : sec(p.devamYok, dsay);
          durum.sonTur = durum.tur;
        } else {
          durum.sayac.devam = (durum.sayac.devam || 0) + 1;
          cevap = sec(p.devamYok, durum.sayac.devam);
        }
      }
      durum.anlamadi = 0;
      parcalar.push(tekrarSuz(cevap));
      return bitir(parcalar);
    }

    if (en) {
      var c = tekrarSuz(konuCevabi(en));
      if (parcalar.indexOf(c) === -1) parcalar.push(c);
      durum.anlamadi = 0;
      return bitir(parcalar);
    }

    if (sozcukler.length <= 2 && /^(evet|hayir|hm+|tamam|olur|anladim|peki|ok|yok)$/.test(sozcukler[0])) {
      parcalar.push(sec(['Evet?', 'Sorunuzu bekliyorum.', '[Gözlem: Başını kaldırıp bekliyor.]'], durum.anlamadi++));
      return bitir(parcalar);
    }

    // 4) anlaşılmadı: karakterin serbest cevabı; bir kez genel bir yön gösterilir
    durum.son = null;
    if (!kanit) {
      var liste = (p.serbest || []).concat(p.anlamadim);
      var a = sec(liste, durum.anlamadi);
      durum.anlamadi++;
      if (durum.anlamadi === 2 && !durum.ipucuVerildi) {
        durum.ipucuVerildi = true;
        a += ' (Zamanı, yeri ya da kişileri sorabilir, masaya bir belge koyabilirsin.)';
      }
      parcalar.push(a);
    }
    return bitir(parcalar);
  }

  function cevapla(sid, metin, kanit, durum, bulunanCeliskiler, ek) {
    return cevaplaAyrinti(sid, metin, kanit, durum, bulunanCeliskiler, ek).metin;
  }

  /* ---------- Varsayılanlar ---------- */
  var VARSAYILAN = {
    devamYok: ['Söyleyecek başka bir şeyim yok.', 'Bildiğim bu kadar.', 'Başka ne diyeyim?'],
    anlamadim: ['Sorunuzu anlayamadım.', 'Ne demek istediğinizi anlamadım.', '[Gözlem: Soruyu düşünür gibi yapıp susuyor.]', 'Neyi soruyorsunuz?', '[Gözlem: Omuz silkiyor.] Bilmiyorum ki.'],
    serbest: ['Bunu bilemem. Bana o geceyi sorun.', 'Bu konuda size yardımcı olamam.'],
    sohbet: {
      tesekkur: 'Rica ederim.', bassagligi: 'Sağ olun.', hakaret: 'Bana böyle konuşmayın.',
      ozur: 'Önemli değil.', nasilsin: 'Nasıl olayım? Bu odada oturuyorum.', veda: 'İyi günler.',
      ikram: 'Bir bardak su yeter.'
    },
    konular: [
      { id: 'selam', w: 0.6, k: K.selam, c: ['İyi günler.', 'Merhaba.'] },
      { id: 'yalan', w: 0.9, k: K.yalan, c: function (x) { return x.agir() >= 2 ? '[Gözlem: Uzun bir sessizlik.] Bazı şeyleri eksik söylemiş olabilirim.' : 'Yalan söylemiyorum.'; } },
      { id: 'avukat', w: 0.9, k: K.avukat, c: 'Avukat istersem söylerim. Şimdilik sorun.' },
      { id: 'sence', w: 0.9, k: K.sence, c: ['Bilmiyorum. Bu sizin işiniz.', 'Kimseyi suçlamam. Ben kendi bildiğimi söylerim.'] },
      { id: 'katil', w: 0.9, k: K.katil, c: 'Hayır. [Gözlem: Gözünü kaçırmıyor.]' }
    ]
  };
  var DAVA_ORNEK = {};

  function ekle(id, p) { P[id] = p; }

  // Davaya ve şüpheliye göre örnek sorular; ctx: { belgeler: [gösterilen/açık], okunan: [], celiski: [] }
  function ornekler(davaId, sid, ctx) {
    ctx = ctx || {};
    var kayit = DAVA_ORNEK[davaId];
    var ozel = [];
    if (Array.isArray(kayit)) ozel = kayit;
    else if (kayit) ozel = (kayit._ || []).concat(sid && kayit[sid] ? kayit[sid] : []);
    function uygun(o) {
      if (typeof o === 'string') return true;
      var g = o.gerek || {};
      if (g.belge && (ctx.acik || []).indexOf(g.belge) === -1) return false;
      if (g.okundu && (ctx.okunan || []).indexOf(g.okundu) === -1) return false;
      if (g.celiski && (ctx.celiski || []).indexOf(g.celiski) === -1) return false;
      return true;
    }
    var ozelAcik = ozel.map(function (grup) {
      return { baslik: grup.baslik, sorular: grup.sorular.filter(uygun).map(function (o) { return typeof o === 'string' ? o : o.q; }) };
    }).filter(function (g) { return g.sorular.length; });
    return GENEL.concat(ozelAcik);
  }

  return {
    cevapla: cevapla,
    cevaplaAyrinti: cevaplaAyrinti,
    ornekler: ornekler,
    ornekEkle: function (davaId, liste) { DAVA_ORNEK[davaId] = liste; },
    ekle: ekle,
    K: K,
    norm: norm,
    var: function (sid, davaId) { return !!((davaId && P[davaId + '/' + sid]) || P[sid]); }
  };
})();
