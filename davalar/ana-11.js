/* Dosya: ana-11 (Karanfil 11, Karbon Kopya). Dava verisi ve şüphelilerin sorgu profilleri. */
(function () {
  'use strict';
  var S = window.SORGU;
  var K = S.K;
  function k() { var l = []; for (var i = 0; i < arguments.length; i++) l = l.concat(arguments[i]); return l; }
  function itiraf(x, esik, adimlar, red) {
    if (x.agir() < esik) return red;
    var a = x.bayrak('i2') ? 2 : x.bayrak('i1') ? 1 : 0;
    if (a === 0) x.isaretle('i1');
    if (a === 1) x.isaretle('i2');
    return adimlar[a];
  }
  // cevap tablosundan konu listesi kurar: { konuId: metin | işlev | { c, w, ifade } }
  function yap(KW, cevap) {
    var l = [];
    Object.keys(cevap).forEach(function (id) {
      var v = cevap[id];
      var o = (v && typeof v === 'object' && !Array.isArray(v) && v.c !== undefined) ? v : { c: v };
      var kon = { id: id, k: KW[id] || [id], c: o.c };
      if (o.w) kon.w = o.w;
      if (o.ifade) kon.ifade = o.ifade;
      l.push(kon);
    });
    return l;
  }

  window.DAVALAR = window.DAVALAR || [];
  window.DAVALAR.push({
    id: 'ana-11', ana: 11, zorluk: 3,
    no: 'Karanfil 11', tarih: '6 Mayıs 2026',
    baslik: 'Karbon Kopya',
    yer: 'Ataşehir, İstanbul',
    brifing: [
      'Kom. Tahsin Bal görevden uzaklaştırıldığından beri evinde. Bu sabah savcılığa, Ataşehir’deki evine gelecek bir ekip istediğini bildirdi: babasının ölümünden sonra sakladığı bir kutuyu teslim edecekmiş. Bunu yazılı bir ifadeyle değil, “bir kâğıt göstermek istiyorum” diye istedi. Kutuyu sizin açmanızı şart koştu.',
      'Hayri Kalın, sabah masanızı toplamış, çayı koymuş, kalemlerinizi hizalamıştı; 1994/0512 dosyasının arşiv nüshasını da evrak çantasıyla Ataşehir’e kendisi getirdi, çünkü kutudaki bir şeyle kıyaslanacak. Kutuda karbon kâğıdıyla çıkmış soluk bir nüsha, bir cep defteri ve eski bir zarf var; nüshanın okunması ve defterin çözülmesi gerekiyor. Savcı Ferda Aral.',
      'Bal’ın 1994 gecesi için daha önce söylediği her şey dosyada duruyor; şimdi kendi eliyle sakladığı kâğıt bunları nasıl sınayacak, bilmiyorum. Kutuyu ona kim verdi diye sormayın; sorun: kutudan ne eksildi, kime ne söylendi.'
    ],
    supheliler: [
      { id: 'bal', ad: 'Tahsin Bal', rol: '64, komiser; görevden uzaklaştırılmış. Kutunun sahibi.' },
      { id: 'ana11-gulseren', ad: 'Gülseren Bal', rol: '61, emekli öğretmen; Bal’ın eşi (1996’dan beri).' },
      { id: 'ana11-itfaiye', ad: 'Yaşar Tunç', rol: '71, emekli itfaiye çavuşu; 1994’te Beyoğlu 1. ekibinde.' },
      { id: 'hayri', ad: 'Hayri Kalın', rol: '64, arşiv memuru. Tanık: 1994/0512 dosyasını getiren.' }
    ],
    belgeler: [
      {
        id: 'b11-tutanak', grup: 'Kutu', tur: 'rapor', ad: 'Kutu teslim tutanağı (Ataşehir, 6 Mayıs)',
        alanlar: [['Tarih', '6 Mayıs 2026, 10.20'], ['Yer', 'Ataşehir, Bal’ın evi'], ['Düzenleyen', 'Polis Memuru Serkan Yücel']],
        metin: [
          'Kom. Tahsin Bal evindeki gri bir demir kutuyu ekibe elden teslim etti. Kutuda: (1) “karbon nüsha” denen soluk bir daktilo çıktısı; (2) mavi kapaklı, kısaltmalarla tutulmuş bir cep defteri; (3) 1995 tarihli bir taziye zarfı.',
          'Bal teslimden önce 5 Mayıs’ta savcılığa verdiği ifadeyi (ayrı belge) yinelemiştir. Kutunun yirmi yıldır açılmadığını, içinde “aleyhine ya da lehine” bir şey olmadığını söylemiştir.',
          'Nüsha o kadar soluktur ki okunması ancak kurşun kalem taramasıyla mümkün olmuştur; defterin kısaltmaları Bal tarafından açıklanmamıştır.'
        ]
      },
      {
        id: 'b11-resmi', grup: '1994 kayıtları', tur: 'rapor', ad: 'Kristal Pasajı olay yeri tutanağı özeti (12 Mayıs 1994, 04.30)',
        alanlar: [['Tarih', '12 Mayıs 1994, 04.30'], ['Düzenleyen', 'Kom. Mua. Tahsin Bal'], ['Onay', 'Şube Müdür V. Kom. Turgut Bal']],
        metin: [
          'Pasaj 01.40 sularında yanmaya başlamıştır. Üç kişi ölmüştür: Firdevs Durmaz, Yusuf Demirci, Şaban Kılıç. İki kişi dumandan çıkarılarak hastaneye sevk edilmiştir.',
          'KARAR: Elektrik kontağı. Kasıt şüphesi görülmemiştir. Dosyanın kapatılması önerilir. Tutanak tek nüsha olup başka bir yazı eklenmemiştir.'
        ]
      },
      {
        id: 'b11-ihbar', grup: '1994 kayıtları', tur: 'tablo', ad: 'İtfaiye grup amirliği resmî defteri (12 Mayıs 1994)',
        aciklama: 'Beyoğlu itfaiye grup amirliği resmî seyir defterinden seçili satırlar.',
        sutunlar: ['Saat', 'Kayıt'],
        satirlar: [
          ['01.44', 'Pasaj yangını ihbarı.'],
          ['01.53', 'Dört araçlık ekip olay yerinde. Ekip çavuşu: Y. Tunç.'],
          ['02.05', 'Dumanlı bölgeden iki kişi çıkarıldı. Kurtaran: itfaiye ekibi.'],
          ['02.40', 'İki yaralı Beyoğlu Devlet Hastanesi acil servisine sevk edildi.']
        ]
      },
      {
        id: 'b11-saglik', grup: '1994 kayıtları', tur: 'tablo', ad: 'Emniyet Sağlık Kurulu raporu: Kom. Mua. Tahsin Bal (Mayıs 1994)',
        aciklama: 'Sağlık Kurulu’nun “iş kazası” sayılan yaralanmalar için düzenlediği rapordan.',
        sutunlar: ['Alan', 'Kayıt'],
        satirlar: [
          ['Tarih', '16 Mayıs 1994'],
          ['Hasta', 'Tahsin Bal, 32, Kom. Mua.'],
          ['Tanı', 'Sol el sırt yüzü ikinci derece yanık; duman maruziyeti.'],
          ['Yanığın nedeni', 'Kristal Pasajı yangını, 12 Mayıs 1994: hasta beyanı ve acil servis kaydıyla uyumludur.'],
          ['Sonuç', 'Yanık izi kalıcıdır; 10 gün istirahat.']
        ]
      },
      {
        id: 'b11-defter', grup: 'Kutu', tur: 'el', ad: 'Bal’ın cep defteri (kısaltmalı)',
        satirlar: [
          { t: 'Mavi kapaklı cep defteri; mavi tükenmez kalemle, kısaltmalarla. Tarihler roma rakamıyla.' },
          { t: '12.V.94. TB: “kontak”. Ben yazdım, itiraz ettim. Yırttı. Karbon bende.' },
          { t: 'III.95. TB gitti. Cenazede kimse konuşmadı.' },
          { t: '12.V.25. Pasajın yeri bugün bir AVM. Kapıcı: her yıl bir adam gelirmiş, kırmızı bir çiçek bırakırmış. Kim, demedi.' },
          { t: 'IX.25. Birim. H.E. çayı koyarken yine: “Ölü dosyalar açılmayı bekler, Komiserim.” Yıllardır söyler. Kurdum.' },
          { t: 'I.26. Yeni çocuk saatlere bakıyor. Ona saatli dosyalar ver.' },
          { t: 'II.26. Arşivde biri yaprak bırakıyor. H.E.’ye sordum, bilmiyor dedi. M.Ö. de bilmiyor.' },
          { t: 'III.26. K. gazetelerde. Ş.U.: “kazanın arkasındaki kapı mühürlü, mühür sağlam.”' }
        ]
      },
      {
        id: 'b11-tarama', grup: 'Kutu', tur: 'bulmaca', tip: 'tarama', ad: 'Soluk nüsha: kurşun kalemle tarama',
        aciklama: 'Karbon kâğıdıyla çıkan üçüncü nüsha otuz iki yılda neredeyse silinmiş; yalnız daktilonun bastırma izi kâğıtta kalmış. Kurşun kalemi yan yatırıp sayfayı tara.',
        metin: ['12 Mayıs 1994, 03.50', 'Şube Müdürlüğü’ne. İTİRAZ.', 'Kontak değil. Gaz yağı kokusu, iki ayrı odak.', 'İlk çıkardığım kişi: saatçi Y. Demirci.', 'Çıkardığım ikinci kişi: tezgâhtaki genç adam,', 'Firdevs Hanım’ın oğlu, şuursuz.', 'Kararın değişmesini talep ederim. T. Bal'],
        acar: ['b11-karbon'],
        basari: 'Nüsha okundu ve dosyaya girdi: 12 Mayıs 1994, 03.50’de, tutanaktan kırk dakika önce yazılmış bir itiraz.'
      },
      {
        id: 'b11-eslestir', grup: 'Kutu', tur: 'bulmaca', tip: 'eslestir', ad: 'Cep defterindeki kısaltmalar',
        aciklama: 'Bal birimdeki herkese kendi usulüyle baş harf takmış: “efendi” dediği kişiye E., “usta” dediğine U. Defterin satırlarındaki bağlama bak: kim çayı koyuyor, kim mührü yokluyor, kim rafın başında, kim gazetelerde? Kısaltmaları kişilerle eşleştir.',
        solBaslik: 'Kısaltma', sagBaslik: 'Kim ya da ne',
        sol: [{ id: 'tb', t: 'TB' }, { id: 'he', t: 'H.E.' }, { id: 'kk', t: 'K.' }, { id: 'su', t: 'Ş.U.' }, { id: 'mo', t: 'M.Ö.' }],
        sag: [
          { id: 'turgut', t: 'Turgut Bal, babası' }, { id: 'hayri', t: 'Hayri Efendi, çayı koyan arşiv memuru' },
          { id: 'karanfil', t: 'Karanfil, gazetelerin verdiği ad' }, { id: 'sakir', t: 'Şakir Usta, kalorifercide mührü yoklayan' },
          { id: 'muz', t: 'Müzeyyen Öz, arşiv şefi' }, { id: 'sinan', t: 'Sinan Erol, komiser' }, { id: 'aral', t: 'Savcı Ferda Aral' }
        ],
        dogru: { tb: 'turgut', he: 'hayri', kk: 'karanfil', su: 'sakir', mo: 'muz' },
        acar: ['b11-defter2'],
        basari: 'Kısaltmalar çözüldü; defterin açık metni dosyaya girdi.'
      },
      {
        id: 'b11-karbon', grup: 'Kutu', tur: 'el', ad: 'Karbon nüsha: itiraz yazısı (12 Mayıs 1994)', kilitli: true, daktilo: true,
        satirlar: [
          { t: 'KARBON NÜSHA (üçüncü nüsha; asıl ve ikinci nüsha Şube Müdürlüğü’ne verildi)' },
          { t: 'Tarih: 12 Mayıs 1994, 03.50. Yer: Şube Müdürlüğü, Cinayet Büro.' },
          { t: 'Konu: Kristal Pasajı yangınının nedeni hakkında İTİRAZ.' },
          { t: 'Pasajda gördüklerim: iki ayrı odak, gaz yağı kokusu. Bu bir elektrik kontağı değildir.' },
          { t: 'İlk çıkardığım kişi saatçi Yusuf Demirci’ydi; kapıda yatıyordu, nefesi yoktu.' },
          { t: 'Çıkardığım ikinci kişi: tezgâhtaki genç adam, Firdevs Hanım’ın oğlu, şuursuz.' },
          { t: 'Kontak kararına katılmıyorum; itfaiye raporu beklenmelidir. Kom. Mua. T. Bal' },
          { t: 'Kenarda sonradan, mavi tükenmez: “Aslı yırtıldı, 04.05. Tutanağı yine ben yazdım.”' }
        ]
      },
      {
        id: 'b11-defter2', grup: 'Kutu', tur: 'el', ad: 'Cep defteri: açık metin (kısaltmalar çözülmüş)', kilitli: true,
        satirlar: [
          { t: '12 Mayıs 1994. Babam “kontak” dedi. Ben yazdım, itiraz ettim. Yırttı. Karbon bende.' },
          { t: 'Mart 1995. Babam öldü. Cenazede kimse konuşmadı.' },
          { t: '12 Mayıs 2025. Pasajın yeri bugün bir AVM. Kapıcı: her yıl bir adam gelirmiş, kırmızı bir çiçek bırakırmış. Kim, demedi.' },
          { t: 'Eylül 2025. Birim kuruldu. Hayri Efendi çayı koyarken yine: “Ölü dosyalar açılmayı bekler, Komiserim.” Yıllardır söyler. Fikir onun cümlesiydi; ben kendimin sandım.' },
          { t: 'Ocak 2026. Yeni çocuk saatlere bakıyor. Ona saatli dosyalar ver.' },
          { t: 'Şubat 2026. Arşivde biri yaprak bırakıyor. Hayri Efendi’ye sordum, bilmiyor dedi. Müzeyyen Öz de bilmiyor.' },
          { t: 'Mart 2026. Karanfil gazetelerde. Şakir Usta: “kazanın arkasındaki kapı mühürlü, mühür sağlam.”' }
        ]
      },
      {
        id: 'b11-seyir', grup: 'İtfaiye', tur: 'el', ad: 'Çavuş Y. Tunç’un cep defteri (12 Mayıs 1994)', kilitli: true,
        satirlar: [
          { t: 'Beyoğlu 1. ekip, 12.05.94, çavuş Y.T. Resmî deftere yazılmayanlar için.' },
          { t: '01.53 olay yerinde. Pasaj alev içinde; güney kol ve bodrum kapısı.' },
          { t: '02.05 Kapıdan polis komiser muavini (T. Bal) sol eli yanık, sırtında genç bir adamı sürükleyerek çıktı; bir de yaşlı saatçiyi çıkarmıştı, ölüydü. Biz ikisini sedyeye aldık. İçeri o girdi, biz değil.' },
          { t: '02.07 Telsiz: Şube Müdür V. Turgut Bal: “Kurtaran itfaiyedir, deftere öyle yazılacak.” Emir yerine getirildi.' },
          { t: 'Resmî deftere “kurtaran: itfaiye ekibi” yazdım. Gerçeği buraya not ediyorum. Y.T.' }
        ]
      },
      {
        id: 'b11-bal1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Tahsin Bal (5 Mayıs)', kisi: 'Bal',
        satirlar: [
          { k: 'C', id: 'ba1a', t: 'Babamın verdiği kontak kararına itiraz etmedim; tutanağı kendi elimle yazdım. 1994 gecesine dair başka yazılı belgem yok.' },
          { k: 'C', id: 'ba1b', t: 'O gece pasajda kimseyi dışarı çıkarmadım; beni çıkardılar.' },
          { k: 'C', id: 'ba1c', t: 'Birimi Eylül’de ben kurdum; fikir bana aittir, kimseden almadım.' },
          { k: 'G', t: 'Sol elini cebinde tutuyor.' }
        ]
      },
      {
        id: 'b11-bal2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Tahsin Bal (6 Mayıs, ikinci)', kisi: 'Bal', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ba2a', t: 'İtiraz ettim, yazdım, babam yırttı. Karbonu sakladım; yirmi yıl babamın elinde kalan tek kâğıt, benim elimde kalan tek kâğıt oldu.' },
          { k: 'C', id: 'ba2b', t: 'İki kişi çıkardım: birinin nefesi yoktu, ötekini sırtımda taşıdım. İtfaiye “biz çıkardık” yazsın diye babam telsizden emir verdi.' },
          { k: 'C', id: 'ba2c', t: 'Genç adamın adını bilmiyorum. Yüzü kurum içindeydi, seçemedim. “Firdevs Hanım’ın oğlu” dediler; kayıtta yalnız baş harfleri var.' }
        ]
      },
      {
        id: 'b11-gul1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Gülseren Bal (1)', kisi: 'Gülseren',
        satirlar: [
          { k: 'C', id: 'gu1a', t: 'Tahsin’in sol elindeki yanık mutfak kazasıdır; evlenmeden önce yağ dökmüş.' },
          { k: 'C', id: 'gu1b', t: 'Tahsin evden bir kutu çıkarmaz, benden saklayacağı bir şey yoktur.' },
          { k: 'C', id: 'gu1c', t: 'Mayıs ayında hiçbir yere gitmeyiz; Tahsin evde oturur.' },
          { k: 'G', t: 'Dikiş kutusunun kapağını açıp kapatıyor.' }
        ]
      },
      {
        id: 'b11-gul2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Gülseren Bal (2)', kisi: 'Gülseren', kilitli: true,
        satirlar: [
          { k: 'C', id: 'gu2a', t: 'Yanığın nedenini ona sordum, “mutfak” dedi; otuz yıl inandım. Her Mayıs’ın on ikisinde elini ovar, gece uyanıp pencereye bakar.' },
          { k: 'C', id: 'gu2b', t: 'Kutu dolabın üstündeydi, haberim vardı; açmadım, çünkü açmamamı ister gibi bakardı.' },
          { k: 'C', id: 'gu2c', t: 'Geçen Mayıs 12’sinde sabah erken çıktı, akşam çiçek kokusuyla döndü. Nereye gittiğini sormadım.' }
        ]
      },
      {
        id: 'b11-yas1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Yaşar Tunç (1)', kisi: 'Yaşar',
        satirlar: [
          { k: 'C', id: 'yt1a', t: 'Pasajda ilk içeri giren, iki kişiyi dumandan çıkaran bizim ekipti; polis dışarıda bekliyordu.' },
          { k: 'C', id: 'yt1b', t: 'Resmî deftere ne yazıldıysa odur; başka bir kayıt tutmam.' },
          { k: 'C', id: 'yt1c', t: 'Bu otuz iki yıl bir daha o geceyi konuşmadık.' },
          { k: 'G', t: 'Emekli maaşı cüzdanını masaya koyup elini üstünden çekmiyor.' }
        ]
      },
      {
        id: 'b11-yas2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Yaşar Tunç (2)', kisi: 'Yaşar', kilitli: true,
        satirlar: [
          { k: 'C', id: 'yt2a', t: 'İçeri komiser girdi, biz değil. Gence “Önce bunu bakın” dedi; elinden yanıktı, kendi yarasına bakmadı.' },
          { k: 'C', id: 'yt2b', t: 'Telsizden Turgut Komiser “itfaiye çıkardı yazın” dedi. Yedi gün sonra terfi listesi vardı; yazdım, cep defterime gerçeği geçtim.' },
          { k: 'C', id: 'yt2c', t: 'Genç otuz otuz beş yaşlarındaydı; çiçekçi kadının oğlu, dediler. Adını sormadık.' }
        ]
      },
      {
        id: 'b11-hayri1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Hayri Kalın', kisi: 'Hayri',
        satirlar: [
          { k: 'C', id: 'hy1a', t: '1994/0512’nin arşiv nüshasını sabah ben çıkardım; zimmet kartı ve kapak değişmemiş, kenarındaki yeşil yazıyı ben yazmadım.' },
          { k: 'C', id: 'hy1b', t: 'Komiserim bana geçen kış yaprak bırakan birini sormuştu; bilmediğimi söyledim.' },
          { k: 'C', id: 'hy1c', t: 'Çayı her sabah ben koyarım Komiserim. Kutuyu ben görmedim.' },
          { k: 'G', t: 'Sol elindeki beyaz pamuk eldivenle dosya çantasının kayışını tutuyor.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'b11-c1', ifade: 'ba1a', kanit: 'b11-karbon', satir: ['s2', 's3', 's6'], acar: ['b11-bal2'], sonuc: 'Bal kontak kararına itiraz etmediğini, 1994’e dair belgesi olmadığını söylemişti; kutudaki karbon nüsha, tutanaktan kırk dakika önce yazılmış “İTİRAZ” başlıklı bir yazı. Bal yeniden ifade verdi.' },
      { id: 'b11-c2', ifade: 'ba1b', kanit: 'b11-karbon', satir: ['s4', 's5'], acar: ['b11-seyir'], sonuc: 'Bal pasajda kimseyi çıkarmadığını söylemişti; nüshada iki kişiyi kendisinin çıkardığını yazmış. İtfaiyenin resmî kaydına karşı çıkan bir cep defteri dosyaya girdi.' },
      { id: 'b11-c3', ifade: 'ba1c', kanit: 'b11-defter2', satir: 's3', acar: [], sonuc: 'Bal birimi kurma fikrinin kendisine ait olduğunu söylemişti; defterinde Eylül 2025’te çayı koyan kişinin yıllardır tekrarladığı cümleyi yazmış ve “fikir onun cümlesiydi” demiş.' },
      { id: 'b11-c4', ifade: 'gu1a', kanit: 'b11-saglik', satir: 'r3', acar: ['b11-gul2'], sonuc: 'Gülseren yanığın mutfak kazası olduğunu söylemişti; Sağlık Kurulu raporu yanığın nedenini Kristal Pasajı yangını olarak kaydetmiş. Gülseren yeniden ifade verdi.' },
      { id: 'b11-c5', ifade: 'yt1a', kanit: 'b11-seyir', satir: 's2', acar: ['b11-yas2'], sonuc: 'Yaşar iki kişiyi ekibin çıkardığını söylemişti; kendi cep defterinde içeri komiserin girdiğini, ekibin yalnız sedyeye aldığını yazmış. Yaşar yeniden ifade verdi.' }
    ],
    rapor: {
      sorular: [
        {
          id: 'gece', soru: 'Tahsin Bal 12 Mayıs 1994 gecesi pasajda ne yaptı?',
          secenekler: [
            { id: 'kurtardi', t: 'İçeri girip iki kişiyi dışarı çıkardı, sonra yangının kontak olmadığını yazıp itiraz etti.' },
            { id: 'tutanak', t: 'Yalnız kontak tutanağını tuttu; yanığı sonradan, olay yerinde bir kazayla oluştu.' },
            { id: 'itfaiye', t: 'Ekiple birlikte geldi, söndürmeye yardım etti, itirazını yıllar sonra yazdı.' },
            { id: 'cikarildi', t: 'İçeride kaldı ve itfaiye tarafından çıkarıldı; itiraz yazmadı.' }
          ],
          dogru: 'kurtardi',
          ret: 'Savcı: “Karbon nüshada kim kimi çıkarmış? İtfaiyenin cep defteriyle yan yana okuyun.”'
        },
        {
          id: 'nota', soru: 'İtiraz yazısına ne oldu?',
          secenekler: [
            { id: 'yirtildi', t: 'Şube müdürü yırttı; yalnız karbon nüshası Bal’ın elinde kaldı.' },
            { id: 'gitti', t: 'Savcılığa gitti ve dosyadan sonradan çıkarıldı.' },
            { id: 'verilmedi', t: 'Hiç teslim edilmedi; Bal yazıp vazgeçti.' },
            { id: 'evrak', t: 'Evrak defterine girdi, arşivde yanlış rafa konup kayboldu.' }
          ],
          dogru: 'yirtildi',
          ret: 'Savcı: “Nüshanın kenarındaki sonradan eklenmiş satırı ve defterin 12.V.94 satırını bir daha okuyun.”'
        },
        {
          id: 'fikir', soru: 'Birimi kurma fikri nereden geldi?',
          secenekler: [
            { id: 'cumle', t: 'Yıllardır aynı cümleyi tekrarlayan bir iş arkadaşından; Bal kendi fikri sandı.' },
            { id: 'savci', t: 'Savcılığın 2025 yılı çalışma planından; Bal yalnızca uyguladı.' },
            { id: 'vicdan', t: 'Babasının ölümünden sonra yıllar içinde biriken vicdan azabından.' },
            { id: 'mudur', t: 'Emniyet Müdürlüğü’nün 2025 kadro ve yapı revizyonundan.' }
          ],
          dogru: 'cumle',
          ret: 'Savcı: “Defterin Eylül 2025 satırında çayı koyan kişi ne diyor? Bal bunu nasıl yazmış?”'
        },
        {
          id: 'ikinci', soru: 'Bal’ın çıkardığı ikinci kişi kimdi?',
          secenekler: [
            { id: 'oglu', t: 'Çiçekçinin oğlu; tezgâhta bayılmış genç adam.' },
            { id: 'bekci', t: 'Pasajın gece bekçisi; kulübesinde yarı baygın bulunmuş.' },
            { id: 'cirak', t: 'Saatçinin çırağı; dükkânda dumana kapılmış.' },
            { id: 'itfaiyeci', t: 'Yanık içinde kalmış genç bir itfaiye eri.' }
          ],
          dogru: 'oglu',
          ret: 'Savcı: “Nüshanın beşinci satırı ve çavuşun defteri aynı kişiyi tarif ediyor: kim, kaç yaşında?”'
        }
      ],
      kanit: {
        anahtar: ['b11-karbon', 'b11-defter2', 'b11-seyir', 'b11-saglik', 'b11-bal2', 'b11-yas2', 'b11-gul2', 'b11-resmi', 'b11-tutanak', 'b11-ihbar'],
        agirlar: ['b11-karbon', 'b11-defter2', 'b11-seyir', 'b11-bal2', 'b11-saglik'],
        agir: 2
      },
      ekSorular: [
        {
          soru: 'İtfaiyenin resmî kaydındaki “kurtaran: itfaiye ekibi” satırı nasıl yazılmış?',
          secenekler: [
            { id: 'emir', t: 'Şube müdürünün telsiz emriyle; çavuş gerçeği kendi cep defterine geçmiş.' },
            { id: 'yanlis', t: 'Ekip karışıklıkta yanlış anlamış, kimse düzeltmemiş.' },
            { id: 'para', t: 'Bir sigorta şirketinin isteğiyle sonradan yazılmış.' },
            { id: 'bal', t: 'Bal’ın kendi isteğiyle, adının geçmemesi için.' }
          ],
          dogru: 'emir'
        },
        {
          soru: 'Gülseren Bal yanığın nedenini otuz yıl neden “mutfak kazası” sandı?',
          secenekler: [
            { id: 'soyledi', t: 'Bal ona böyle söylemişti; sormayı da bıraktı.' },
            { id: 'hekim', t: 'Doktor raporunda böyle yazıyordu.' },
            { id: 'bilirdi', t: 'Gerçeği biliyordu, yalan söylediğini sonradan itiraf etti.' },
            { id: 'baba', t: 'Turgut Bal bunu gelinine anlatmıştı.' }
          ],
          dogru: 'soyledi'
        },
        {
          soru: 'Bal’ın defterine göre “yaprak bırakan kişi”yi kime sordu ve ne cevap aldı?',
          secenekler: [
            { id: 'hayri', t: 'Çayı koyan arşiv memuruna sordu; “bilmiyorum” dedi.' },
            { id: 'muz', t: 'Müzeyyen Öz’e sordu; “Rauf biliyordur” dedi.' },
            { id: 'sinan', t: 'Sinan Erol’a sordu; cevap vermedi.' },
            { id: 'sakir', t: 'Şakir Usta’ya sordu; “mühür sağlam” dedi.' }
          ],
          dogru: 'hayri'
        }
      ]
    },
    itiraf: [
      'Dosya 6 Mayıs’ta kapandı: Kom. Tahsin Bal 12 Mayıs 1994 gecesi pasajda yalnız bir tutanak yazmadı. Yangın başlamışken geldi, iki kişiyi dumandan çıkardı: önce kapıda nefessiz yatan saatçi Yusuf Demirci’yi, sonra tezgâhtaki genç bir adamı, sırtında. Sol eli o gece yandı; “mutfak kazası” demesi eşine söylediği ilk yalandı.',
      'Hastaneden çıkınca saat 03.50’de yazdığı itiraz notu (“Kontak değil. Gaz yağı kokusu, iki ayrı odak.”) babası Şube Müdür V. Turgut Bal tarafından yırtıldı; Bal tutanağı yine kendi eliyle yazmak zorunda kaldı. Karbonun üçüncü nüshasını otuz iki yıl saklayan, bundan başka bir kâğıtla yaşamadı. İtfaiye çavuşu Yaşar Tunç (71), “kurtaran itfaiye” satırını telsiz emriyle yazdığını, gerçeği kendi cep defterine geçirdiğini anlattı; ikinci kişi için yalnız “çiçekçi kadının oğlu, otuz otuz beş yaşlarında” diyebildi.',
      'Bal’ın defterinden çıkan başka bir şey de var: birimi kurma fikri Bal’ın değildi. Eylül 2025’te çayı koyan arşiv memurunun yıllardır söylediği bir cümleydi: “Ölü dosyalar açılmayı bekler, Komiserim.” Aynı defterde “arşivde biri yaprak bırakıyor, sordum, bilmiyor dedi” satırı var. Gülseren Bal (61) her 12 Mayıs’ta eşinin elini ovduğunu ve gece pencereye baktığını anlattı. Hayri Kalın (64) 1994/0512’nin arşiv nüshasını getirdi; nüshaya bakarken yalnız dosyanın sayfalarını saydı.',
      'Çıkardığı ikinci kişinin adını Bal hiç öğrenmedi. “Firdevs Hanım’ın oğlu.” Pasajdaki çiçekçinin bir oğlu vardı, bir de çırağı.',
      'Akşam masanda daktiloyla yazılmış küçük bir kâğıt vardı: “Otuz iki yıl bir kutuda durdu. Yırtılan kâgıdın karbonu yırtılmaz.”'
    ]
  });

  // ---- sorgu profilleri ----
  var B11 = {
    kim: K.kim,
    aksam: k(K.aksam, ['bu sabah', 'bugun', 'dun gece']),
    itiraz: ['itiraz', 'kontak karar', 'karara', 'yazdin', 'tutanak'],
    kutu: ['kutu', 'demir', 'dolap', 'sakla', 'saklad', 'yirmi yil', 'teslim'],
    karbon: ['karbon', 'nusha', 'soluk', 'itiraz', 'yirt', 'kagit', 'yazi'],
    defter: ['defter', 'kisaltma', 'cep defter', 'not defter', 'mavi kapak'],
    pasaj: ['pasaj', 'kristal', 'avm', 'dukkan', 'tezgah', 'bodrum', 'cicekci'],
    yangin: ['pasaja kim', 'ilk giren', 'ilk gir', 'icheri', 'yangin', 'duman', 'alev', 'kontak', 'gaz yagi', 'odak', 'kurtar', 'cikar'],
    hayri: ['hayri', 'cay', 'memur', 'arsiv memur', 'sirri'],
    turgut: ['turgut', 'babam', 'baban', 'sube mudur', 'telsiz', 'emir'],
    bal: ['=bal', 'tahsin', 'kocan'],
    gulseren: ['gulseren', 'esin', 'karin', 'esiniz', 'hanim'],
    itfaiye: ['itfaiye', 'yasar', 'tunc', 'cavus', 'ekip', 'seyir'],
    yanik: ['eldiven', 'kagit kes', 'yanik', 'yanig', 'sol el', 'eldeki iz', 'cep', 'mutfak', 'kaza', 'ovus', 'ag'],
    birim: ['birim', 'inceleme', 'eylul', 'kurdun', 'fikir', 'olu dosya'],
    karanfil: ['karanfil', 'yaprak', 'cicek', 'gazete', 'gomucu'],
    savci: ['savci', 'aral', 'ifade', 'tutanak'],
    para: ['para', 'maas', 'emekli', 'borc', 'tazminat', 'ceza'],
    zarf: ['zarf', 'taziye', '1995', 'cenaze', 'ilan'],
    genc: ['genc', 'oglu', 'firdevs', 'ikinci kisi', 'tezgahtaki', 'yas'],
    mayis: ['mayis', '12 mayis', 'yildonum', 'her yil', 'kirmizi', 'mezar'],
    anne: ['anne', 'annen', 'ailen', 'baban'],
    nerede: ['nerede', 'nerdesin', 'neredesin'],
    sence: K.sence, katil: K.katil, yalan: K.yalan
  };
  var B11_KONU = 'kutu, karbon nüsha, cep defteri, 1994 gecesi, yanık, birim, itfaiye kaydı';

  S.ornekEkle('ana-11', {
    _: [
      { baslik: 'Kutu', sorular: ['Kutuyu neden şimdi veriyorsun?', 'Kutuya en son ne zaman baktın?', { q: 'Karbon nüshayı kimler biliyordu?', gerek: { belge: 'b11-tutanak' } }] },
      { baslik: '1994', sorular: ['O gece pasajda kim kimi çıkardı?', { q: 'İtfaiyenin kaydıyla nüsha neden tutmuyor?', gerek: { belge: 'b11-ihbar' } }] }
    ],
    bal: [{ baslik: 'Bal', sorular: ['İtiraz ettin mi?', 'Yanığın nasıl oldu?', { q: 'Defterdeki H.E. kim?', gerek: { belge: 'b11-defter' } }] }],
    'ana11-gulseren': [{ baslik: 'Gülseren', sorular: ['Eşinin yanığını nasıl öğrendin?', 'Her Mayıs ne olur?', { q: 'Kutu nerede dururdu?', gerek: { belge: 'b11-tutanak' } }] }],
    'ana11-itfaiye': [{ baslik: 'Yaşar', sorular: ['Pasaja ilk kim girdi?', 'Resmî deftere kim yazdırdı?', { q: 'Cep defterin var mı?', gerek: { belge: 'b11-ihbar' } }] }],
    hayri: [{ baslik: 'Hayri', sorular: ['Dosya nüshasını ne zaman çıkardın?', 'Bal sana ne sormuştu?', { q: 'H.E. kim olabilir?', gerek: { belge: 'b11-defter' } }] }]
  });

  S.ekle('ana-11/bal', {
    ad: 'Bal', konuAdlari: B11_KONU, serbest: ['Bunu açıklamayacağım.', 'Sorunu düzgün sor.', 'Anlamadım. Kısa ve net.'],
    agirlar: ['b11-karbon', 'b11-defter2', 'b11-seyir', 'b11-saglik'],
    konular: yap(B11, {
      kim: 'Tahsin Bal. Altmış dört yaşında, görevden uzaklaştırılmış bir komiser. Kutunun sahibiyim.',
      aksam: { c: 'Bu sabah dokuzdan beri evdeyim; kutuyu dolaptan indirdim, ekibi bekledim. Dün gece de evdeydim.', w: 1 },
      itiraz: {
        w: 2, ifade: function (x) { return (x.goster('b11-karbon') || x.celiski('b11-c1')) ? null : { id: 'ba1a', t: 'Kontak kararına itiraz etmedim; tutanağı kendi elimle yazdım. Başka belgem yok.' }; },
        c: function (x) { return (x.goster('b11-karbon') || x.celiski('b11-c1')) ? 'Yazdım. 03.50’de, hastaneden çıkınca. Babam okudu, ikiye yırttı, “yaz” dedi; yazdım. Karbonu çekmeceye sakladım. [Gözlem: Sol elini cebinden çıkarıp masaya koyuyor.]' : 'Babamın kararına itiraz etmedim. Tutanağı kendi elimle yazdım. 1994’e dair elimde başka kâğıt yok.'; }
      },
      yangin: {
        w: 1.8, ifade: function (x) { return (x.goster('b11-karbon') || x.celiski('b11-c2')) ? null : { id: 'ba1b', t: 'O gece pasajda kimseyi çıkarmadım; beni çıkardılar.' }; },
        c: function (x) { return (x.goster('b11-karbon') || x.goster('b11-seyir') || x.celiski('b11-c2')) ? 'İkisini çıkardım. Saatçi ölüydü. Gençte nefes vardı, sırtımda taşıdım; kapıda itfaiyeye bıraktım. Sonra “itfaiye çıkardı” yazıldı. Yazmasını ben istemedim.' : 'O gece pasajda kimseyi çıkarmadım; beni çıkardılar. Dumandan bir şey hatırlamam.'; }
      },
      birim: {
        w: 1.8, ifade: function (x) { return (x.goster('b11-defter2') || x.celiski('b11-c3')) ? null : { id: 'ba1c', t: 'Birimi Eylül’de ben kurdum; fikir bana aittir.' }; },
        c: function (x) { return (x.goster('b11-defter2') || x.celiski('b11-c3')) ? 'Cümle onundu: “Ölü dosyalar açılmayı bekler, Komiserim.” Yıllarca çayla birlikte duydum. Bir gün fikir bana ait gibi geldi. [Gözlem: Gülümsemeye çalışıp vazgeçiyor.]' : 'Birimi Eylül’de ben kurdum. Fikir bana aittir, kimseden almadım.'; }
      },
      kutu: 'Babamın ölümünden sonra eve getirdiğim kâğıtlardan yalnız bu kaldı. Yirmi yıl dolapta durdu. Sana vermem gerekiyordu; savcılığa değil.',
      karbon: function (x) { return x.goster('b11-karbon') ? 'O benim yazım. Son satırda imzam var. O gece yazdığım tek doğru kâğıt.' : 'Bir karbon nüsha var kutuda; okunması gerek. Kalemle tara.'; },
      defter: function (x) { return x.goster('b11-defter2') ? 'Defter benim; kısaltmalar da. Hayri Efendi çayı koyan, Şakir Usta mührü yoklayan. Adlarını tam yazmak istemedim.' : 'Cep defterimi kendi alışkanlığımla tutarım; kısaltmalarını sen çöz.'; },
      pasaj: 'Pasajın yerinde bugün bir alışveriş merkezi var. Her Mayıs’ta önünden geçerim, içeri girmem.',
      hayri: function (x) { return x.celiski('b11-c3') ? 'Hayri Efendi bu sabah dosyayı getirdi; elindeki kâğıda baktı, bir şey demedi. Otuz yıllık adam. [Gözlem: Başını eğiyor.]' : 'Hayri Efendi çayımı getirir. Yıllardır.'; },
      turgut: 'Babam telsizden “itfaiye çıkardı yazın” dedi; kimse itiraz etmedi. Ben de etmedim, sonradan.',
      bal: 'Bal ailesi adını taşır; ben taşıdım.',
      gulseren: 'Eşim yanığı mutfak kazası sanır. Ona böyle söyledim. [Gözlem: Gözlerini kaçırıyor.]',
      itfaiye: 'İtfaiye çavuşunun adı Tunç. Görmedim, yalnız “biz çıkardık” dediklerini duydum.',
      anne: 'Babam öldü, annem erken gitti. Ailemden geriye bir kutu kaldı.',
      nerede: 'Evdeyim; çıkmam yasak değil ama çıkmıyorum.',
      yanik: 'Sol elimdeki izin yaşı otuz iki. Cebimde tutarım; insanlar bakınca sormak ister.',
      karanfil: function (x) { return x.celiski('b11-c3') ? 'Yaprak bırakan kimse, hem dosyaları hem beni biliyor. Defterde sordum; “bilmiyorum” dediler.' : 'Karanfil gazetelerin adı. Yaprak da ayrı bir dert.'; },
      savci: 'Savcı Aral iyi hukukçu. Kutuyu ona vermeyip sana vermemi garip karşıladı.',
      para: 'Babamın payına dokunmadım. Bu kutuda para yok.',
      zarf: 'Bir taziye zarfı; babamın cenazesinden. İçinde iki satır var, babamı bilen birinden.',
      genc: function (x) { return x.celiski('b11-c2') ? 'Genç adamın yüzünü hatırlamam; yüzü kıpkırmızıydı. “Firdevs Hanım’ın oğlu”, dediler. Adını sormadım.' : 'Kimseyi çıkarmadım dedim.'; },
      mayis: 'On iki Mayıs günü kimseyle konuşmam.',
      sence: 'Yaprağı bırakan, karanfili bırakanla aynı adam olmayabilir. Ben bilmiyorum.',
      katil: { c: function (x) { return itiraf(x, 3, ['Kimseyi öldürmedim. Susmak da bir suçtur, ona razıyım. [Gözlem: Başını eğiyor.]', 'Babamın adını korumak için yirmi yıl yanlış yaptım. [Gözlem: Gözlerini kapatıyor.]', 'Sorun bitti mi? [Gözlem: Elini cebine sokup çıkarıyor.]'], 'Beni mi suçluyorsun? Kâğıtlarla gel.'); } },
      yalan: function (x) { return x.agir() >= 2 ? 'Belgem olmadığını söylemiştim; yalandı. Başka bir şey söylemedim.' : 'Yalan söylemem.'; }
    }),
    devam: { aksam: true, itiraz: true, yangin: true, birim: true, katil: true },
    belge: {
      'b11-karbon': 'Benim itirazım. [Gözlem: Kâğıdın kenarındaki kendi yazısına parmağıyla dokunuyor.]',
      'b11-defter2': 'Defterim. [Gözlem: Üçüncü satıra uzun uzun bakıyor.]',
      'b11-seyir': 'Çavuşun defteri. Demek yazmış. [Gözlem: Sesi kısılıyor.]',
      'b11-saglik': 'Sağlık Kurulu raporu. Gülseren’e hiç göstermedim.',
      'b11-resmi': 'Tutanak. Kendi elim; imzam altında.',
      _: 'Bu belgeye bir şey diyemem.'
    }
  });

  S.ekle('ana-11/ana11-gulseren', {
    ad: 'Gülseren', konuAdlari: B11_KONU, serbest: ['Bilmiyorum Komiserim.', 'Hatırlamıyorum.', 'Anlamadım, bir daha söyler misiniz?'],
    agirlar: ['b11-saglik', 'b11-tutanak', 'b11-bal2', 'b11-defter2'],
    konular: yap(B11, {
      kim: 'Gülseren Bal. Altmış bir yaşındayım, emekli öğretmenim. Tahsin’le 1996’dan beri evliyiz.',
      aksam: 'Dün akşam evdeydik; çorba yaptım, Tahsin erkenden yattı. Bu sabah ekibi ben karşıladım.',
      anne: 'Annem Tahsin’i çok sevdi; babası ölünce bizimle yaşadı.',
      nerede: 'Evdeyim, bu evde. Kapıyı kimseye kapatmadım.',
      yanik: {
        w: 2, ifade: function (x) { return (x.goster('b11-saglik') || x.celiski('b11-c4')) ? null : { id: 'gu1a', t: 'Tahsin’in sol elindeki yanık mutfak kazasıdır; evlenmeden önce yağ dökmüş.' }; },
        c: function (x) { return (x.goster('b11-saglik') || x.celiski('b11-c4')) ? 'Rapor öyle diyorsa öyle. Ben otuz yıl “mutfak” dedim, çünkü ona sordum, o “mutfak” dedi. [Gözlem: Mendilini avucunda bükerek susuyor.]' : 'Tahsin’in sol elindeki yanık mutfak kazasıdır. Evlenmeden önce yağ dökmüş, bana öyle anlattı.'; }
      },
      kutu: {
        w: 1.6, ifade: { id: 'gu1b', t: 'Tahsin evden bir kutu çıkarmaz, benden saklayacağı bir şey yoktur.' },
        c: function (x) { return (x.goster('b11-tutanak') || x.celiski('b11-c4')) ? 'Kutu dolabın üstündeydi, biliyordum. Açmadım; açmamamı ister gibi bakardı.' : 'Tahsin evden kutu çıkarmaz. Benden saklayacağı bir şey yoktur.'; }
      },
      mayis: {
        w: 1.6, ifade: { id: 'gu1c', t: 'Mayıs ayında hiçbir yere gitmeyiz; Tahsin evde oturur.' },
        c: function (x) { return x.celiski('b11-c4') ? 'On iki Mayıs’ta elini ovar, gece pencereye bakar. Geçen yıl sabah erken çıktı, akşam çiçek kokusuyla döndü. Sormadım. [Gözlem: Gözleri doluyor.]' : 'Mayıs’ta hiçbir yere gitmeyiz; Tahsin evde oturur.'; }
      },
      karbon: 'Karbon nüsha mı? Eşimin elinde kâğıt gördüğüm tek şey kutuyu açtığı gündü.',
      defter: 'Defterini hiç görmedim; mavi bir şey tutardı, cebinden çıkarmazdı.',
      pasaj: 'Pasajı eşim anlatmaz. İçinde çiçekçi bir kadın öldü, onu duydum.',
      yangin: 'Yangını ben bilmem; Tahsin o gece hastanede kalmış, Emniyet Sağlık Kurulu’ndan yazı gelmiş, kaldı.',
      hayri: 'Hayri Bey birkaç kez eve evrak getirdi; eldivenli, kibar. Eşimin çayını nasıl istediğini bilir.',
      turgut: 'Turgut Bey’i tanımadım; evlendiğimizde ölmüştü. Tahsin ondan hiç söz etmez.',
      bal: 'Tahsin sessizdir; sol elini ceplerinden çıkarmaz. Otuz yıl alıştım.',
      gulseren: 'Benim hakkımda sormayın; öğretmenliği bıraktım, ev kaldı.',
      itfaiye: 'İtfaiyeci mi? Eşim iki kez “itfaiyeciler hep yalan söyler” dedi, gerisini anlatmadı.',
      birim: 'Eşim birimi kurunca iki gün gülümsedi. Sonra gene sustu.',
      karanfil: 'Eşim gazetede Karanfil’i okumaz; sayfayı katlar.',
      savci: 'Savcı Hanım nazik. Evimize kimse bu kadar kibar girmemişti.',
      para: 'Paramız yok, emekli maaşı. Kutuda para yok, söyleyebilirim.',
      zarf: 'Zarf mı? Babasının cenaze ilanı; bir de iki satır, kimden bilmiyorum.',
      genc: 'Kimseyi çıkardığını bilmiyordum. Şimdi anlıyorum, elini neden ovduğunu.',
      birimi: 'Birim hakkında bir şey bilmem.',
      sence: 'Karanfil kim olursa olsun, benim eşimin kılına zarar gelmesin. Yaşlandı.',
      katil: 'Eşim kimseyi öldürmez. Öldürmek için fazla yorgun.',
      yalan: function (x) { return x.agir() >= 2 ? 'Mutfak kazası diye söylediğim yalan değil, bana söylenen yalandı. Ama ben onu otuz yıl taşıdım.' : 'Yalan söylemem.'; }
    }),
    devam: { aksam: true, yanik: true, kutu: true, mayis: true },
    belge: {
      'b11-saglik': 'Sağlık Kurulu raporu. [Gözlem: Kâğıdı iki elle tutup uzun uzun okuyor.] Yanığın nedeni... pasaj.',
      'b11-tutanak': 'Kutuyu teslim ederken yanındaydım. Elleri titremiyordu.',
      'b11-gul2': 'Benim sözlerim.',
      _: 'Bunu bilmiyorum.'
    }
  });

  S.ekle('ana-11/ana11-itfaiye', {
    ad: 'Yaşar', konuAdlari: B11_KONU, serbest: ['Hatırlamam evlat.', 'Anlamadım, yüksek sesle söyle.', 'O konuda bir şey diyemem.'],
    agirlar: ['b11-seyir', 'b11-ihbar', 'b11-karbon', 'b11-bal2'],
    konular: yap(B11, {
      kim: 'Yaşar Tunç. Yetmiş bir yaşındayım, emekli itfaiye çavuşuyum; 1994’te Beyoğlu 1. ekibin çavuşuydum.',
      aksam: 'O gece pasaja 01.53’te vardık. Alev içindeydi. 02.05’te iki kişiyi çıkardık demedim: ikisini sedyeye aldık.',
      yangin: {
        w: 2, ifade: function (x) { return (x.goster('b11-seyir') || x.celiski('b11-c5')) ? null : { id: 'yt1a', t: 'Pasajda ilk içeri giren, iki kişiyi çıkaran bizim ekipti; polis dışarıda bekliyordu.' }; },
        c: function (x) { return (x.goster('b11-seyir') || x.celiski('b11-c5')) ? 'Yazmışım demek. Evet: içeri komiser girdi, biz değil. Alev bizi geri çevirdi; ben emir bekliyordum. [Gözlem: Gözlerini kaçırıyor.]' : 'Pasajda ilk içeri giren bizim ekipti. Polis dışarıda bekliyordu. Resmî defterde yazar.'; }
      },
      itfaiye: {
        w: 1.6, ifade: { id: 'yt1b', t: 'Resmî deftere ne yazıldıysa odur; başka bir kayıt tutmam.' },
        c: function (x) { return (x.goster('b11-seyir') || x.celiski('b11-c5')) ? 'Cep defteri tutarım, yirmi yıldır. Resmî deftere emirle yazılanı yazarım, gerçeği cep defterime. Eşim bilir.' : 'Resmî deftere ne yazıldıysa odur. Başka bir kayıt tutmam.'; }
      },
      turgut: function (x) { return (x.goster('b11-seyir') || x.celiski('b11-c5')) ? 'Telsizden Turgut Komiser dedi: “Kurtaran itfaiyedir.” Yedi gün sonra terfi listesi vardı. Yazdım. [Gözlem: Başını eğiyor.]' : 'Turgut Komiser iyi bir amirdi.'; },
      genc: function (x) { return x.celiski('b11-c5') ? 'Otuz üç otuz beş yaşlarındaydı; çiçekçi kadının oğlu, dediler. Adını sormadık. Yüzü kıpkırmızıydı, nefes alıyordu.' : 'Kimdi, bilmem. Çok kişi vardı.'; },
      anne: 'Ailemi sorma evlat, yalnız yaşarım.',
      nerede: 'Evdeydim; bu saatte uykum olur.',
      yanik: 'Komiserin eli yanıktı; kendi yarasına bakmadı. Gence “önce bunu bakın” dedi.',
      bal: function (x) { return x.celiski('b11-c5') ? 'Komiser muavini Bal içeri girdi, çıktı; kimse ona “aferin” demedi. Otuz iki yıl sonra söylüyorum.' : 'Komiser muavini Bal oradaydı.'; },
      kutu: 'Kutuyu bilmem, evlat.',
      karbon: 'Karbon mu? Bizde kâğıt komiserlerde olur.',
      defter: 'Benim cep defterim bir çekmecede; eşim bulur, getiririm.',
      pasaj: 'Pasajın kuzey kolu sağlamdı, güney kolu bodruma kadar yandı. Gaz yağı kokusu vardı; raporda yazılmadı.',
      hayri: 'Hayri kim? Tanımam, evlat.',
      gulseren: 'Bal’ın eşini tanımam.',
      birim: 'Birimden haberim yok. Gazetede okudum.',
      karanfil: 'Karanfil’i gazetede okudum; yangında karanfil kokusu duymadım, çiçekçi tezgâhı yanmıştı.',
      savci: 'Savcı Hanım kibar; defteri isterken kızmadı.',
      para: 'O günden sonra terfim hızlandı. Para vermediler, ama sustum.',
      zarf: 'Zarfı bilmem.',
      mayis: 'Her Mayıs benim için ağır geçer; eşim yangını kutlar gibi baktığımı söyler.',
      sence: 'Komiseri suçlayan olursa karşısında dururum. İçeri o girdi.',
      katil: 'Ben mi? Otuz yıl alev söndürdüm, yakmadım.',
      yalan: function (x) { return x.agir() >= 2 ? 'Resmî kayda uydum; gerçeği saklamıştım. Başka bir şey saklamadım.' : 'Yalan söylemem.'; }
    }),
    devam: { aksam: true, yangin: true, itfaiye: true, genc: true },
    belge: {
      'b11-seyir': 'Benim defterim. [Gözlem: Sayfaları çevirip yumuşak bir sesle konuşuyor.] Her şey yazılı.',
      'b11-ihbar': 'Resmî defter. “Kurtaran: itfaiye ekibi.” Ben yazdım, emirle.',
      'b11-karbon': 'Komiserin yazısı mı? [Gözlem: Kâğıdı gözlerine yaklaştırıyor.]',
      _: 'Bu belgeyi görmedim.'
    }
  });

  S.ekle('ana-11/hayri', {
    ad: 'Hayri', konuAdlari: B11_KONU, serbest: ['Bunu bilemem Komiserim.', 'Bu konuda yardımcı olamam efendim.', 'Anlayamadım efendim, bir daha söyler misiniz?'],
    agirlar: ['b11-karbon', 'b11-defter2', 'b11-seyir'],
    konular: yap(B11, {
      kim: 'Hayri Kalın, efendim. Altmış dört yaşındayım. 1979’dan beri bu arşivdeyim.',
      aksam: 'Sabah masanızı topladım, çayı koydum, kalemleri hizaladım. Öğleye doğru 1994/0512’nin nüshasını çıkardım, çantayla Ataşehir’e getirdim.',
      kutu: 'Kutuyu ben görmedim Komiserim; ekip içeri girerken ben kapıda bekledim.',
      karbon: function (x) { return x.goster('b11-karbon') ? '[Gözlem: Kâğıdı okuyor; beşinci satırda gözleri duruyor, eldivenli sol eli kenara düşüyor.] Eski bir yazı efendim. Soluk.' : 'Karbon nüshayı görmedim efendim.'; },
      defter: { c: function (x) { return x.goster('b11-defter') ? 'Komiserim kısaltma tutar, hep öyleydi. Ben okumasını bilmem efendim.' : 'Komiserimin defterini görmedim.'; }, ifade: function (x) { return x.celiski('b11-c3') ? null : { id: 'hy1b', t: 'Komiserim bana geçen kış yaprak bırakan birini sormuştu; bilmediğimi söyledim.' }; } },
      pasaj: 'Pasaj yangınında arşivdeydim efendim; ertesi gün duydum.',
      yangin: 'O yangın dosyası eski. Ben yalnızca kayıtları tutarım.',
      hayri: 'Çayı ben demlerim efendim; bir karanfil tanesi atarım, annemin yolu.',
      turgut: 'Turgut Bey’i hatırlarım; arşive girip çıkardı. Allah rahmet eylesin.',
      bal: 'Komiserim iyi insandır. Zor zamanlardan geçiyor.',
      gulseren: 'Hanımefendi nazik; evrak götürdüğümde çay ikram etti.',
      itfaiye: 'İtfaiye çavuşunu tanımam.',
      yanik: 'Eldiven kâğıt kesmesin diye efendim. Komiserimin sol eli de Mayıs’ta ağrır, bilirim.',
      anne: 'Annem rahmetli oldu efendim, yıllar önce.',
      nerede: 'Bugün Komiserim’in evrakıyla buradayım efendim.',
      birim: 'Birim iyi bir fikir efendim. Ölü dosyalar açılmayı bekler.',
      karanfil: function (x) { return x.celiski('b11-c3') ? 'Komiserim yaprak bırakanı sormuştu; bilmediğimi söyledim. Doğrusu, bilmem de efendim.' : 'Gazetelerin Karanfil’i beni ilgilendirmez efendim.'; },
      savci: 'Savcı Hanım dosyanın nüshasını görmek istedi, getirdim.',
      para: 'Benim ihtiyacım yok efendim; maaşım yeter, annemden kalan evim var.',
      zarf: 'Zarfı bilmem efendim.',
      genc: function (x) { return x.celiski('b11-c2') ? '[Gözlem: Uzun bir sessizlik; çay tepsisini kenara bırakıyor.] Efendim, bilmem. Çok kişi vardı herhalde.' : 'Kimden söz ediyorsunuz efendim?'; },
      mayis: 'On iki Mayıs arşivde yoğun geçmez efendim.',
      sence: 'Benim yerim değil efendim. Ben kayıt tutarım.',
      katil: 'Estağfurullah. Kâğıt bile kesmez bu el. [Gözlem: Eldivenli sol elini göğsüne bastırıyor.]',
      yalan: 'Yalan söylemem efendim; her şeyi kayda geçiririm.'
    }),
    devam: { aksam: true, karbon: true, defter: true },
    belge: {
      'b11-karbon': '[Gözlem: Satırları tek tek okuyor.] Komiserimin yazısı, efendim. Eski.',
      'b11-defter2': 'Komiserimin özel defteri. [Gözlem: Kâğıdı dokunmadan, eldivenin ucuyla yerine itiyor.]',
      'b11-seyir': 'İtfaiyeciler tutar bunları. Bilmem efendim.',
      'b11-defter': 'Mavi defter. Komiserim hep cebinde taşırdı.',
      _: 'Bu belge bana bir şey söylemiyor efendim.'
    }
  });
})();
