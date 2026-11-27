/* Dosya: ana-12 (Karanfil 12, Dördüncü Karanfil). Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'ana-12', ana: 12, zorluk: 3,
    no: 'Karanfil 12', tarih: '8 Mayıs 2026',
    baslik: 'Dördüncü Karanfil',
    yer: 'Arşiv, bodrum kat, kazan dairesi, İstanbul',
    brifing: [
      'Kom. Sinan Erol bu gece 00.20’de binanın bodrumundaki kazan dairesinde ölü bulundu. Kapı içeriden kilitliydi, kilitte Kom. Tahsin Bal’ın etiketli yedek anahtarı vardı; masanın üstünde Bal’ın parmak izlerini taşıyan bir dosya, bardağın dibinde bir karanfil tanesi. Bal 02.10’da gözaltına alındı; tutuklama talebi hazır.',
      'Masanız bu sabah toplanmamıştı; çay gelmemişti, kalemler dünden kalmış. Hayri Kalın dün öğleden sonra rapor alıp eve gitmiş. Kazan dairesi, arşiv ve eski yük asansörü geçidiyle ilgili sorular için binanın ustalarını ve eski şefini yeniden çağırdım; Hayri Kalın da arşiv memuru ve tanık olarak dinlenecek. Savcı Ferda Aral.',
      'Bir şey var ki bu gece değişmiş olmalı: ya anahtar, ya saat, ya yol. Üçü bir arada Bal’ı gösteriyorsa, birinin sözünü kâğıtla sınayın.'
    ],
    supheliler: [
      { id: 'bal', ad: 'Tahsin Bal', rol: '64, komiser; görevden uzaklaştırılmış, gözaltında. Anahtar ve parmak izi onda.' },
      { id: 'muzeyyen', ad: 'Müzeyyen Öz', rol: '72, emekli arşiv şefi; eski geçidi bilen.' },
      { id: 'sakir', ad: 'Şakir Usta', rol: '63, binanın kalorifercisi; kazan dairesinin anahtarı onda.' },
      { id: 'hayri', ad: 'Hayri Kalın', rol: '64, arşiv memuru. Tanık: dosyanın kayıt memuru.' }
    ],
    belgeler: [
      {
        id: 'b12-emir', grup: 'Savcılık', tur: 'rapor', ad: 'Savcılık yazısı ve gözaltı tutanağı',
        alanlar: [['Tarih', '9 Mayıs 2026, 02.10'], ['Yazan', 'Savcı Ferda Aral'], ['Konu', 'Kom. Sinan Erol’un ölümü; Kom. Tahsin Bal’ın gözaltına alınması']],
        metin: [
          'Kom. Sinan Erol 5 Mayıs sabahından beri kayıptı (arabası Ataşehir’de, telefonu kapalı). 8 Mayıs’ı 9 Mayıs’a bağlayan gece 00.20’de binanın kazan dairesinde ölü bulundu.',
          'Kapı içeriden kilitliydi; kilitteki yedek anahtarın etiketinde “K.D. yedek / T. BAL” yazıyor. Masadaki dosyanın kapağında Kom. Tahsin Bal’ın parmak izleri var. Bal 02.10’da gözaltına alındı.',
          'Dosyanın numarası ve adı olay yeri tutanağına yazılmamıştır; kapak sayfası delil torbasına alınmış, numarayı yalnız savcılık ve Kriminal Laboratuvar bilir. Basına ve personele bildirilmemiştir.'
        ]
      },
      {
        id: 'b12-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı (kazan dairesi)',
        alanlar: [['Tarih', '9 Mayıs 2026, 00.40'], ['Yer', 'Bodrum kat, kazan dairesi'], ['Düzenleyen', 'Polis Memuru Burak Aslan']],
        metin: [
          'Kom. Sinan Erol, kazanın yanındaki sehpanın önünde sandalyede oturur halde bulundu. Sehpada bir termos ve bir cam bardak; bardağın dibinde bir karanfil tanesi. Bardağın yanında üstü boş bir A4 kâğıt ve kapağı açık bir tükenmez kalem var. Ayakucunda eski bir dosya; kapak sayfası ters, numarası ve adı tutanağa yazılmadı.',
          'Kazanın ana kapısı içeriden anahtarla kilitliydi; anahtar kilitte, etiketi “K.D. yedek / T. BAL”. Kapı 00.20’de zorlanarak açıldı.',
          'Kazanın arka duvarında, 2004’te mühürlenen çelik bir kapı var. Mühür bandı kopuk; kapı kuyu tarafına aralık. Kuyu eski yük asansörü kuyusudur.',
          'Sinan Erol’un ceket cebinden el yazısıyla bir not ve içi boş küçük bir zarf çıkmıştır (not ayrı belgede).'
        ]
      },
      {
        id: 'b12-adli', grup: 'Olay yeri', tur: 'rapor', ad: 'Adli tıp ve kimya ön raporu',
        alanlar: [['Rapor', '9 Mayıs 2026'], ['Hekim', 'Dr. Gülsüm Aktaş'], ['Kimya', 'Emniyet Kriminal Laboratuvarı']],
        metin: [
          'Ölüm nedeni: solunum durması. Kanda ve mide içeriğinde lorazepam, yüksek konsantrasyonda. Tahmini ölüm zamanı: 8 Mayıs 22.40 ile 23.30.',
          'Termostaki çay demlikte demlenmiş siyah çaydır; içinde karanfil tanesi eugenol kalıntılıdır, lorazepam çözünmüştür. Termos binadaki hiçbir mutfak, kantin ya da kazan dairesi envanterinde kayıtlı değildir.',
          'Çayın içilmesinden ölüme 45-90 dakika geçer; çay 21.10 ile 22.45 arasında içilmiştir.'
        ]
      },
      {
        id: 'b12-kamera', grup: 'Kayıtlar', tur: 'tablo', ad: 'Bina giriş defteri ve kazan koridoru kamerası (8 Mayıs)',
        aciklama: 'Nöbetçi amirliğin giriş-çıkış defteri ile bodrum kazan koridorunun kamerası. Arka avluda kamera yoktur.',
        sutunlar: ['Saat', 'Kayıt'],
        satirlar: [
          ['14.20', 'Kart 0061 (H. Kalın): çıkış. Defter notu: “revirden rapor aldı, eve gitti.”'],
          ['17.45', 'Kart 0007 (Ş. Usta): çıkış, mesai bitti; kazan koridoru kilitlendi. (Ş. Usta binanın içindeki lojmanda oturur.)'],
          ['21.31', 'Kom. Sinan Erol, personel kimliğini göstererek turnikeden nöbetçi Kenan Eren eşliğinde giriş: “Amir Bal’ın odasında evrak var.” (Adı personel listesinden henüz düşülmemişti; kimlik geçerli göründü.)'],
          ['21.47', 'Kazan koridoru kamerası: Sinan Erol kazan dairesinin kapısına yürüyor, elindeki bir anahtarla kapıyı açıp içeri giriyor, kapı kapanıyor.'],
          ['22.10', 'Devriye: kazan koridorunda kimse yok, kapı kapalı.'],
          ['23.52', 'Devriye: kapıdan sızan ışık ve karanfil kokusu; cevap yok. Nöbetçi “amir bekliyoruz” diyerek kapıyı kırmadı; kırma izni 00.10’da geldi.'],
          ['—', '21.47 ile 00.20 arasında koridor kamerasında başka kimse görünmüyor; bina turnikesinden başka giriş yok.']
        ]
      },
      {
        id: 'b12-kahve', grup: 'Kayıtlar', tur: 'tablo', ad: 'Yıldız Kıraathanesi: maç gecesi hesap defteri (8 Mayıs)',
        aciklama: 'Binanın karşı sokağındaki kıraathanenin maç akşamı hesap defteri ve garson Ramiz’in notları. Kıraathane binaya yürüyerek dört dakikadır.',
        sutunlar: ['Saat', 'Kayıt'],
        satirlar: [
          ['20.45', 'Maç başladı. Ş. Usta masaya geldi, çay istedi.'],
          ['21.10', 'Ş. Usta “telefonumu lojmanda unuttum, hemen geliyorum” diyerek çıktı; çayı yarım kaldı.'],
          ['21.52', 'Ş. Usta döndü; ilk yarı bitmişti. Çayı soğumuştu, yenisi istendi.'],
          ['23.10', 'Maç bitti. Ş. Usta hesabı ödeyip çıktı.']
        ]
      },
      {
        id: 'b12-anahtar', grup: 'Kayıtlar', tur: 'tablo', ad: 'Kazan dairesi anahtar defteri',
        aciklama: 'Binadaki anahtarların dağılımını gösteren defter.',
        sutunlar: ['Anahtar', 'Kimde', 'Teslim eden', 'Tarih'],
        satirlar: [
          ['Kazan dairesi asıl', 'Şakir Usta', '—', '1996'],
          ['Kazan dairesi yedek-1', 'Nöbetçi amirlik', 'Ş. Usta', '2012'],
          ['Kazan dairesi yedek-2 (etiket: T. BAL)', 'Komiserlik çekmecesi (Bal’ın masası; bugün birim amiri odasında)', 'Ş. Usta', '14.03.2019'],
          ['Avlu kapısı', 'Şakir Usta; yedek: arşiv anahtar kutusu', 'Ş. Usta', '2015']
        ]
      },
      {
        id: 'b12-not', grup: 'Olay yeri', tur: 'el', ad: 'Sinan Erol’un cebinden çıkan not',
        satirlar: [
          { t: 'Birim bloknotunun başlıklı kâğıdına, mavi tükenmez kalemle:' },
          { t: 'Sinan, kazan dairesine in. Kapıyı içeriden kilitle, anahtar zarfta. Çay termosta, soğuk geçmesin.' },
          { t: 'Ben arkadan, eski geçitten gelirim, şaşırma. 14. sayfa bende. Cuma, 22.00; 7’den sonra bina boştur.' },
          { t: 'T. Bal' }
        ]
      },
      {
        id: 'b12-hastane', grup: 'Kayıtlar', tur: 'tablo', ad: 'Özel Ataşehir Kalp Hastanesi: gözlem kaydı (8 Mayıs)',
        aciklama: 'Hastanenin Gülseren Bal’ın başvurusuyla savcılığa gönderdiği kayıt.',
        sutunlar: ['Saat', 'Kayıt'],
        satirlar: [
          ['20.55', 'Tahsin Bal, 64: göğüs ağrısı; kardiyoloji acil gözlem. Dr. Murat Ilgaz.'],
          ['21.00', 'Sürekli EKG monitörü bağlandı; yatak başı kayıt başlıyor.'],
          ['23.30', 'Tetkikler tamam; hasta kendi isteğiyle çıkıyor. Monitör kaydı 21.00-23.30 kesintisiz.'],
          ['—', 'Hasta eşine ve işyerine haber verilmemesini istemiş.']
        ]
      },
      {
        id: 'b12-oda', grup: 'Kayıtlar', tur: 'tablo', ad: 'Birim oda ve anahtar kullanım defteri (Nisan-Mayıs)',
        aciklama: 'Birim amirinin odası, görevden uzaklaştırmadan beri mühürsüzdür; temizlik için anahtar birim anahtar kutusundadır.',
        sutunlar: ['Tarih', 'İş', 'Yapan'],
        satirlar: [
          ['15 Nisan-8 Mayıs', 'Amir odası günlük toplama ve havalandırma', 'H. Kalın'],
          ['7 Mayıs', 'Amir masası çekmeceleri silindi; dosya düzeltildi', 'H. Kalın'],
          ['22 Nisan, 29 Nisan, 6 Mayıs', 'Haftalık yer silme ve cam temizliği', 'Temizlik görevlisi N. Doğan'],
          ['30 Nisan', 'Radyatör vanası bakımı (oda iki saat açık kaldı)', 'Ş. Usta'],
          ['—', 'Oda mühürlenmemiştir; anahtar birim anahtar kutusundadır.', '—']
        ]
      },
      {
        id: 'b12-nobet', grup: 'Kayıtlar', tur: 'rapor', ad: 'Nöbetçi Kenan Eren’in yazılı beyanı ve savcı notu',
        alanlar: [['Tarih', '9 Mayıs 2026, 09.40'], ['Yazan', 'Nöbetçi memur Kenan Eren'], ['Konu', 'Sinan Erol’un girişi ve olaydan sonrası']],
        metin: [
          'Sinan Erol’u 21.31’de kimlikle içeri aldım; Bal’ın emriyle geldiğini sandım. 00.20’de kapı kırılınca ben de oradaydım. Sabah vardiyasına dosya numarası ya da adı söylemedim; zaten ben de bilmiyorum, kapak ters duruyordu.',
          'Savcı notu: Dosya numarası yalnız bana ve kriminal laboratuvara bildirilmiştir. Bugün 07.00-12.00 arası hiçbir tanığa, memura ya da basına dosyanın adı ya da numarası söylenmemiştir.'
        ]
      },
      {
        id: 'b12-sirala', grup: 'Zaman', tur: 'bulmaca', tip: 'sirala', ad: 'Cuma gününün saatleri',
        aciklama: 'Giriş defteri, bakım kaydı, hastane kaydı ve olay yeri tutanağı aynı günün parçalarını tutuyor. Hepsini tek bir çizelgeye diz; çizelge, Bal’ın o gece nerede olabileceğini ve çayın hangi saatlerde içilmiş olabileceğini gösterecek.',
        kartlar: [
          { id: 'a', t: 'Hayri Kalın rapor alıp binadan çıkıyor', alt: '14.20, giriş defteri' },
          { id: 'b', t: 'Şakir Usta bina ve kazan koridorunu kilitleyip çıkıyor', alt: '17.45, giriş defteri' },
          { id: 'c', t: 'Tahsin Bal hastanede kardiyoloji gözlemine alınıyor', alt: '20.55, hastane kaydı' },
          { id: 'd', t: 'Sinan Erol kimlik göstererek binaya giriyor', alt: '21.31, giriş defteri' },
          { id: 'e', t: 'Sinan Erol kazan dairesine girip kapıyı içeriden kilitliyor', alt: '21.47, kamera' },
          { id: 'f', t: 'Devriye kazan koridorundan geçiyor, kapı kapalı', alt: '22.10, devriye' },
          { id: 'g', t: 'Tahsin Bal hastaneden çıkıyor', alt: '23.30, hastane kaydı' },
          { id: 'h', t: 'Devriye kapıdan ışık ve karanfil kokusu alıyor', alt: '23.52, devriye' },
          { id: 'i', t: 'Kapı kırılıyor, Sinan Erol ölü bulunuyor', alt: '00.20, olay yeri' }
        ],
        dogru: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'],
        acar: ['b12-yazi'],
        basari: 'Çizelge tamam: Bal 20.55’ten 23.30’a kadar hastanede, Sinan Erol 21.47’de içeride. Notun yazısı için Bal’ın gerçek yazı örnekleri laboratuvardan geldi.'
      },
      {
        id: 'b12-yazi', grup: 'El yazısı', tur: 'el', ad: 'Yazı bilirkişisi: Bal’ın örnekleri ile Sinan’ın cebindeki not', kilitli: true,
        satirlar: [
          { t: 'Örnek A (Bal’ın 1994, 2019 ve 2026 tutanakları): “t” harfi her zaman ayrı çizilir, çaprazı kendi başına bir hamledir; “Tahsin”in T’si çubuk kalem gibi tek vuruş.' },
          { t: 'Örnek B (cebinden çıkan not): “t” harfleri bitişik ve ilmeklidir; “Bal”ın B’si iki ayrı hamle. Bu, bir taklitçinin “gerçek yazıyı çizmeye çalışması”dır: harfler yavaş, kalem basıncı düzensiz.' },
          { t: 'Taklitçi kendi kalıplarını tam gizleyememiştir: “ş” harfinin kuyruğunu geriye kıvırıyor (“şaşırma”), “7” gibi rakamları ortasından çizgiyle yazıyor. Bu iki özellik Bal’ın örneklerinde yoktur.' },
          { t: 'Sonuç: not Bal’ın elinden çıkmamıştır.' }
        ]
      },
      {
        id: 'b12-plan', grup: 'Eski plan', tur: 'bulmaca', tip: 'isaretle', mod: 'plan', ad: 'Eski kat kesiti (Teknik Büro, 1996)',
        aciklama: 'Teknik Büro’nun 1996 kesiti. Yük asansörü kuyusu, kömür ve evrak koliyi taşımak için binanın üç seviyesini birleştiriyordu: rampa seviyesinde arka avluda bir kapak, arşiv deposunda bir kapı, kazan dairesinde bir kapı. Üç seviyede de kuyunun ağzı bir yerde işaretli. Kuyunun üç ağzını bul.',
        sahne: [
          { t: 'kutu', x: 0, y: 0, w: 800, h: 500, renk: 'kagit' },
          { t: 'kutu', x: 60, y: 40, w: 680, h: 100, renk: 'acik' },
          { t: 'yazi', x: 80, y: 70, yazi: 'Avlu / zemin', boy: 12 },
          { t: 'kutu', x: 60, y: 160, w: 680, h: 140, renk: 'beyaz' },
          { t: 'yazi', x: 80, y: 185, yazi: '-1: arşiv, evrak, ortak oda (daktilo B)', boy: 12 },
          { t: 'kutu', x: 60, y: 320, w: 680, h: 140, renk: 'acik' },
          { t: 'yazi', x: 80, y: 345, yazi: '-2: kazan dairesi', boy: 12 },
          { t: 'kutu', x: 520, y: 40, w: 24, h: 420, renk: 'orta' },
          { t: 'yazi', x: 555, y: 255, yazi: 'yük asansörü kuyusu', boy: 11 },
          { t: 'nokta', id: 'avlu', x: 532, y: 60, ad: 'Avlu rampa kapağı' },
          { t: 'nokta', id: 'arsiv', x: 532, y: 235, ad: 'Arşiv deposu (D-44 arkası)' },
          { t: 'nokta', id: 'kazan', x: 532, y: 405, ad: 'Kazan arka duvarı' },
          { t: 'nokta', id: 'kazanana', x: 220, y: 405, ad: 'Kazan ana kapısı' },
          { t: 'nokta', id: 'ortak', x: 330, y: 235, ad: 'Ortak oda' },
          { t: 'nokta', id: 'nobet', x: 150, y: 90, ad: 'Nöbetçi girişi' }
        ],
        hedefler: [
          { id: 'h1', nokta: 'avlu', t: 'Kuyunun üst ağzı: arka avlunun rampa kapağı. Bina turnikesinin ve kameraların dışında.' },
          { id: 'h2', nokta: 'arsiv', t: 'Kuyunun ara ağzı: arşiv deposunun D-44 rafının arkası.' },
          { id: 'h3', nokta: 'kazan', t: 'Kuyunun alt ağzı: kazan dairesinin arka duvarındaki çelik kapı.' }
        ],
        acar: ['b12-gecit'],
        basari: 'Kuyunun üç ağzı işaretlendi. Kriminal laboratuvarın geçit raporu dosyaya girdi.'
      },
      {
        id: 'b12-gecit', grup: 'Eski plan', tur: 'rapor', ad: 'Kriminal laboratuvar: yük asansörü kuyusu incelemesi', kilitli: true,
        alanlar: [['Rapor', '9 Mayıs 2026'], ['Hazırlayan', 'Dr. Ayten Korkmaz'], ['Konu', 'Kuyunun üç ağzı ve kuyunun içi']],
        metin: [
          'Kuyuyu bilenler: Bal (1984’ten beri bu binada), Müzeyyen Öz, Şakir Usta ve arşiv memuru Hayri Kalın. Teknik Büro’nun 2001 revizyonunda kuyu için şu not var: “Yük asansörü kuyusu tamir ve evrak taşıma için kullanılmaktadır. Arşiv Şefi M. Öz.”',
          'Arşiv ucu (D-44 arkası): 2008’de tahta panoyla kapatılmış. Panonun alt kenarında bir haftayla on gün arasında eski bir sürtünme izi var; 8 Mayıs’a ait taze iz yok. Kuyunun basamaklarında beyaz pamuk lifleri bulunmuştur.',
          'Kazan ucu: çelik kapı, mühür bandı kopuk; kapı iki yandan açılır. Kuyu tabanında yeni bir toz bozulması var.',
          'Avlu ucu: rampa kapağı çelik, asma kilit anahtarla açılmış, zorlama yok; menteşeleri Nisan sonunda yağlanmış. 8 Mayıs akşamı kapağın bu ucundan kuyuya inilmiştir.'
        ]
      },
      {
        id: 'b12-bal1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Tahsin Bal (1)', kisi: 'Bal',
        satirlar: [
          { k: 'C', id: 'ba1a', t: 'Dün akşam evdeydim; hiçbir yere çıkmadım.' },
          { k: 'C', id: 'ba1b', t: 'Odamı ve çekmecemi görevden uzaklaştırıldığımdan beri kilitli tutuyorum; kimse girmedi.' },
          { k: 'C', id: 'ba1c', t: 'Sinan’ı 5 Mayıs’tan beri görmedim, aramadım, ona not yazmadım.' },
          { k: 'G', t: 'Sol elini cebinde tutuyor; sesi çok yorgun.' }
        ]
      },
      {
        id: 'b12-bal2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Tahsin Bal (2)', kisi: 'Bal', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ba2a', t: 'Hastanedeydim. Göğüs ağrısı vardı; kimseye söylemedim, çünkü emekliliğime aylar var, rapor çıkarsa elimden alırlar diye korktum.' },
          { k: 'C', id: 'ba2b', t: 'O notu ben yazmadım. “t”lerimi ayrı yazarım; bu yazı bana benziyor ama ben değilim.' },
          { k: 'C', id: 'ba2c', t: 'Kazan yedeği çekmecedeydi; bu sabah çekmece bir parmak açıktı. Temizleyenin mi, benim mi unuttuğumu bilmiyorum.' }
        ]
      },
      {
        id: 'b12-muz1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Müzeyyen Öz (1)', kisi: 'Müzeyyen',
        satirlar: [
          { k: 'C', id: 'mu1a', t: 'Eski yük asansörü geçidi 1996’da kapandı; ben şef olduğumda zaten yoktu, kimse kullanmazdı.' },
          { k: 'C', id: 'mu1b', t: 'Cuma akşamı Bursa’daydım, kızımda; 18.00 otobüsüyle çıktım.' },
          { k: 'C', id: 'mu1c', t: 'Sinan Bey’in nerede saklandığını bilmiyorum.' },
          { k: 'G', t: 'Çantasını dizinin üstünde sıkıca tutuyor.' }
        ]
      },
      {
        id: 'b12-muz2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Müzeyyen Öz (2)', kisi: 'Müzeyyen', kilitli: true,
        satirlar: [
          { k: 'C', id: 'mu2a', t: 'Geçit açıktı; 2001 revizyonunu ben imzaladım. Tamirciler, ben, bazen Hayri kullanırdı; 2008’de arşiv ucunu tahta panoyla kapattırdım.' },
          { k: 'C', id: 'mu2b', t: 'Bilmediğimi söyledim çünkü “bilen dört kişi” deyince ilk beni sayacaklar sandım. Bursa’daydım; otobüs biletim cebimde.' },
          { k: 'C', id: 'mu2c', t: 'Kuyuyu bu dört kişi bilir; başka kimse bilmez, ona emin olabilirsiniz. Üçümüz ağzımızı açmadık, otuz yıl.' }
        ]
      },
      {
        id: 'b12-sak1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Şakir Usta (1)', kisi: 'Şakir',
        satirlar: [
          { k: 'C', id: 'sk1a', t: 'Kazan dairesinin anahtarı yalnız bende; yedeği yoktur.' },
          { k: 'C', id: 'sk1b', t: 'Cuma 17.45’te mesaiyi bitirdim, lojmandan çıkıp avlu kapısını 19.00’da kilitledim; sonra kahvehaneye, maç 20.45’ten 23.10’a kadar, orada herkes beni gördü.' },
          { k: 'C', id: 'sk1c', t: 'Kazanın arkasındaki çelik kapı mühürlü; mührü her sabah yoklarım, Cuma sabahı da sağlamdı.' },
          { k: 'G', t: 'Ellerini yağlı bir bezle siliyor.' }
        ]
      },
      {
        id: 'b12-sak2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Şakir Usta (2)', kisi: 'Şakir', kilitli: true,
        satirlar: [
          { k: 'C', id: 'sk2a', t: '2019’da kazan patladı; hepimiz telaşlandık, yedeği Komiserin çekmecesine ben bırakmıştım, yazılmış, unutmuşum.' },
          { k: 'C', id: 'sk2b', t: 'Avlu kapağını Cuma 19.00’da kilitledim; sabah asma kilit açıktı, zorlanmamıştı. Kilit anahtarla açılmış.' },
          { k: 'C', id: 'sk2c', t: 'Kuyuyu bilen dörtten biriyim. Maçta olduğuma kahvehanedeki on kişi şahit; yalnız telefonumu almaya lojmana çıktığım kırk dakikayı saymayın. Kuyuya inmedim, yemin ederim.' }
        ]
      },
      {
        id: 'b12-hayri1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Hayri Kalın (9 Mayıs, tanık)', kisi: 'Hayri',
        satirlar: [
          { k: 'C', id: 'hy1a', t: 'Cuma öğleden sonra rahatsızlandım, 14.20’de revirden rapor alıp eve gittim; geceyi evde, yalnız geçirdim.' },
          { k: 'C', id: 'hy1b', t: 'Zavallı Sinan Bey, yanında o 2014 dosyası... Allah rahmet eylesin. Numarayı sabah nöbetçi Kenan Bey’den duydum.' },
          { k: 'C', id: 'hy1c', t: 'Kazan dairesine yıllardır inmem; eski geçidi de kapalı bilirim.' },
          { k: 'G', t: 'Sol elindeki beyaz pamuk eldivenle ceket cebinin düğmesini ilikliyor.' }
        ]
      },
      {
        id: 'b12-hayri2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Hayri Kalın (ikinci)', kisi: 'Hayri', kilitli: true,
        satirlar: [
          { k: 'C', id: 'hy2a', t: 'Kenan Bey söylemedi sanırım; bir yerden duydum, Komiserim. Yaşlandım, karıştırıyorum.' },
          { k: 'C', id: 'hy2b', t: 'Geçidi bilirim, herkes bilir sanırdım. Perşembe sayımlarında oraya bakardım, o kadar.' },
          { k: 'C', id: 'hy2c', t: 'Rapor kâğıdım var, evdeydim. Beni yalnız yaşamakla suçlayamazsınız.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'b12-c1', ifade: 'ba1a', kanit: 'b12-hastane', satir: ['r0', 'r2'], acar: ['b12-bal2'], sonuc: 'Bal akşam evde olduğunu söylemişti; hastane kaydı 20.55’te göğüs ağrısıyla kardiyoloji gözlemine girdiğini, monitörün 21.00-23.30 kesintisiz yazdığını gösteriyor. Bal yeniden ifade verdi.' },
      { id: 'b12-c2', ifade: 'mu1a', kanit: 'b12-gecit', satir: 'm0', acar: ['b12-muz2'], sonuc: 'Müzeyyen geçidin 1996’da kapandığını söylemişti; Teknik Büro’nun 2001 revizyonunda, kendi imzasıyla, “kuyu tamir ve evrak taşıma için kullanılmaktadır” yazıyor. Müzeyyen yeniden ifade verdi.' },
      { id: 'b12-c3', ifade: 'sk1a', kanit: 'b12-anahtar', satir: 'r2', acar: ['b12-sak2'], sonuc: 'Şakir kazan dairesinin yedeği olmadığını söylemişti; anahtar defterinde 14.03.2019’da “T. BAL” etiketiyle Bal’ın komiserlik çekmecesine bıraktığı yedek yazılı. Şakir yeniden ifade verdi.' },
      { id: 'b12-c4', ifade: 'hy1b', kanit: 'b12-nobet', satir: 'm1', acar: ['b12-hayri2'], sonuc: 'Hayri dosya numarasını Kenan Eren’den duyduğunu söylemişti; Kenan’ın beyanı ve savcı notu o gün hiçbir tanığa numaranın söylenmediğini gösteriyor. Hayri yeniden ifade verdi.' },
      { id: 'b12-c5', ifade: 'ba1b', kanit: 'b12-oda', satir: ['r0', 'r1', 'r2', 'r3'], acar: [], sonuc: 'Bal odasının ve çekmecesinin kilitli, kimsenin girmediğini söylemişti; oda defterinde amir odasının her gün toplandığı, temizlik görevlisi ile kalorifer ustasının da girdiği, 7 Mayıs’ta çekmecelerin silindiği yazıyor. Oda mühürsüzdü, anahtar birim kutusundaydı.' },
      { id: 'b12-c6', ifade: 'sk1b', kanit: 'b12-kahve', satir: ['r1', 'r2'], acar: ['b12-sak2'], sonuc: 'Şakir maç boyunca kahvehanede olduğunu, herkesin onu gördüğünü söylemişti; kıraathanenin hesap defterine göre 21.10’da “telefonumu unuttum” diyerek çıkmış, 21.52’de dönmüş. Şakir yeniden ifade verdi.' }
    ],
    rapor: {
      sorular: [
        {
          id: 'bal', soru: 'Bal 8 Mayıs akşamı, Sinan Erol’un öldüğü saatlerde neredeydi?',
          secenekler: [
            { id: 'hastane', t: 'Özel bir hastanede kardiyoloji gözlemindeydi; kimseye haber vermemişti.' },
            { id: 'evde', t: 'Evinde eşiyle birlikteydi; eşi evden hiç çıkmadığını doğruladı.' },
            { id: 'kazan', t: 'Bodrumdaydı; kameranın kör noktasından kazan dairesine inmişti.' },
            { id: 'savcilik', t: 'Savcılıkta, kapalı bir oturumda ifade vermekle meşguldü.' }
          ],
          dogru: 'hastane',
          ret: 'Savcı: “Hastane kaydının saatleriyle ölüm saatini yan yana koyun. Bal’ın ‘evdeydim’ sözü hangi belgeyle tutuyor?”'
        },
        {
          id: 'cagri', soru: 'Sinan Erol’u kazan dairesine ne çağırdı?',
          secenekler: [
            { id: 'taklit', t: 'Bal’ın el yazısını taklit eden bir not; Sinan notu Bal’dan sandı.' },
            { id: 'gercek', t: 'Bal’ın kendi eliyle yazdığı, Sinan’ı yakalamak için kurduğu bir tuzak.' },
            { id: 'telefon', t: 'Telefonla gelen, Bal’ın sesini taklit eden bir mesaj.' },
            { id: 'kendi', t: 'Sinan’ın kendi kararı; yazılı hiçbir çağrı yok.' }
          ],
          dogru: 'taklit',
          ret: 'Savcı: “Notun “t”leri ile Bal’ın tutanaklarındaki “t”leri, bir de “ş” ve “7” kalıplarını bilirkişi raporunda okuyun.”'
        },
        {
          id: 'giris', soru: 'Katil kazan dairesine nereden girdi?',
          secenekler: [
            { id: 'avlu', t: 'Arka avludaki rampa kapağından, eski yük asansörü kuyusuna inip kazan ucundan.' },
            { id: 'kapi', t: 'Ana kapıdan, “T. BAL” etiketli yedek anahtarla.' },
            { id: 'arsiv', t: 'Arşiv deposundaki tahta panodan, kuyuyu arşiv tarafından aşağı inerek.' },
            { id: 'nobet', t: 'Bina girişinden, nöbetçiyi kimlikle atlatarak ve koridordan.' }
          ],
          dogru: 'avlu',
          ret: 'Savcı: “Kapı içeriden kilitliydi, koridor kamerasında kimse yok; kuyunun üç ağzından hangisi 8 Mayıs akşamı açılmış? Laboratuvar raporunu okuyun.”'
        },
        {
          id: 'tanik', soru: 'Tanıklardan hangisi açıklanmamış bir bilgiyi biliyordu?',
          secenekler: [
            { id: 'hayri', t: 'Dosyanın numarasını, kimse söylemeden ve kaynağı doğrulanmadan söyleyen tanık.' },
            { id: 'sakir', t: 'Kapının içeriden kilitli olduğunu daha duymadan söyleyen kalorifer ustası.' },
            { id: 'muz', t: 'Geçidin 2001’de açık olduğunu hatırlayan emekli şef.' },
            { id: 'kenan', t: 'Sinan’ı kimlikle geçirdiğini ilk anda saklayan nöbetçi.' }
          ],
          dogru: 'hayri',
          ret: 'Savcı: “Hangi ifadede, hangi bilgi, o sabah kimseye söylenmediği hâlde dile geldi? Nöbetçinin beyanını bir daha okuyun.”'
        }
      ],
      kanit: {
        anahtar: ['b12-hastane', 'b12-yazi', 'b12-gecit', 'b12-nobet', 'b12-oda', 'b12-kahve', 'b12-anahtar', 'b12-bal2', 'b12-hayri2', 'b12-muz2', 'b12-sak2', 'b12-adli', 'b12-kamera'],
        agirlar: ['b12-hastane', 'b12-yazi', 'b12-gecit', 'b12-hayri2', 'b12-anahtar', 'b12-nobet', 'b12-oda', 'b12-kahve'],
        agir: 2
      },
      ekSorular: [
        {
          soru: 'Sinan Erol kazan dairesine hangi yolla girdi ve kapıyı nasıl kilitledi?',
          secenekler: [
            { id: 'kimlik', t: 'Nöbetçiye kimliğini gösterip girdi; kapıyı notla gelen anahtarla açıp içeriden kilitledi.' },
            { id: 'kuyu', t: 'Arka avlu kapağından kuyuya indi; ana kapıyı hiç kullanmadı.' },
            { id: 'zor', t: 'Kapıyı zorlayarak açtı, kilidi sonradan başka biri taktı.' },
            { id: 'bal', t: 'Bal onu kapıdan içeri aldı ve kilitledi.' }
          ],
          dogru: 'kimlik'
        },
        {
          soru: 'Bal hastane kaydını neden saklamıştı?',
          secenekler: [
            { id: 'emeklilik', t: 'Emekliliğine aylar kalmıştı; sağlık raporu çıkarsa elinden alınacağından korktu.' },
            { id: 'utanc', t: 'Hastanede neden bulunduğunu açıklayamayacak bir suçu vardı.' },
            { id: 'es', t: 'Eşini endişelendirmek istemedi; başka bir nedeni yoktu.' },
            { id: 'sinan', t: 'Sinan’ı yalnız bırakmak için yalan söyledi.' }
          ],
          dogru: 'emeklilik'
        },
        {
          soru: 'Laboratuvara göre kuyunun arşiv ucundaki panoda ne bulundu?',
          secenekler: [
            { id: 'eski', t: 'Bir haftayla on gün arasında eski bir sürtünme izi; 8 Mayıs’a ait taze iz yok.' },
            { id: 'taze', t: '8 Mayıs akşamına ait taze bir sürtünme izi ve parmak izleri.' },
            { id: 'toz', t: 'Hiç iz yok; pano 2008’den beri dokunulmamış.' },
            { id: 'kirik', t: 'Panonun menteşesi kırık, panel zorlanarak açılmış.' }
          ],
          dogru: 'eski'
        }
      ]
    },
    itiraf: [
      'Dosya 9 Mayıs’ta kapandı: Kom. Sinan Erol’u Kom. Tahsin Bal öldürmedi. Bal 20.55’ten 23.30’a kadar Ataşehir’de bir kalp hastanesinde monitör altındaydı; emekliliğine aylar kaldığı için kimseye, eşine bile söylememişti. Bu yüzden “evdeydim” dedi ve gözaltına alındı.',
      'Sinan Erol, Bal’ın el yazısını taklit eden bir notla kazan dairesine çağrıldı: kapıyı içeriden kilitledi, termostaki çayı içti, çayda lorazepam ve bir karanfil tanesi vardı. Ölüm 22.40-23.30 arasında oldu. Anahtar Şakir Usta’nın 2019’da Bal’ın çekmecesine bıraktığı yedekti; odaya giren birden çok el vardı, çekmeceyi kimin açtığı cevapsız kaldı. Dosya, Sinan’ın 14. sayfa için tuttuğu 2014/0611’di; numarası kimseye söylenmemişti.',
      'Katil kazan dairesine kapıdan girmedi. Arka avludaki rampa kapağından, kilidi anahtarla açıp eski yük asansörü kuyusuna indi; mühür kazanın arka duvarında koptu. Kuyunun arşiv ucundaki pano o gece açılmadı, bir hafta öncesinden kalma bir iz taşıyordu; basamaklarda beyaz pamuk lifleri bulundu. Kuyuyu bilen dört kişi vardı: Bal hastanede, Müzeyyen Öz (72) Bursa’da, Şakir Usta (63) kahvehanede, Hayri Kalın (64) “raporlu, evde” idi.',
      'Hayri Kalın dosyanın numarasını “nöbetçi Kenan Bey’den duydum” dedi; Kenan o gün kimseye numarayı söylememişti. Hayri “yaşlandım, karıştırıyorum” dedi. Bal 9 Mayıs akşamı serbest bırakıldı.',
      'Ertesi sabah masan ilk kez toplanmamıştı. Kalemler dağınık, çay yok, çiçek yok. Hayri Kalın’ın kartı okuyucuda görünmüyordu.'
    ]
  });

  // ---- sorgu profilleri ----
  var B12 = {
    kim: K.kim,
    aksam: k(K.aksam, ['dun gece', 'cuma', 'bu sabah', 'o gece']),
    kazan: ['kazan', 'kazan daire', 'kapi', 'kilit', 'icerden', 'kamera'],
    anahtar: ['anahtar', 'yedek', 'cekmece', 'etiket'],
    gecit: ['gecit', 'gecid', 'kuyu', 'asansor', 'rampa', 'avlu', 'panel', 'pano', 'muhur'],
    not: ['not', 'yazi', 'el yazi', 'taklit', 'cagri', 'zarf', 'bloknot'],
    dosya: ['dosya', '2014', '0611', 'numara', 'kapak', 'kuyumcu', 'sayfa'],
    cay: ['cay', 'termos', 'bardak', 'demlik', 'ilac', 'lorazepam', 'karanfil tane'],
    hastane: ['hastane', 'kalp', 'goguz', 'doktor', 'rapor', 'monitor', 'ekg'],
    bal: ['=bal', 'tahsin', 'amir'],
    sinan: ['sinan', 'erol', 'kayip', 'saklan', 'kutu'],
    hayri: ['hayri', 'memur', 'eldiven', 'revir'],
    muz: ['muzeyyen', 'sef', 'bursa'],
    eldiven: ['eldiven', 'kagit kes', 'pamuk'],
    anne: ['anne', 'annen', 'ailen'],
    sakir: ['sakir', 'usta', 'kalorifer', 'kahve', 'mac'],
    nobet: ['nobet', 'kenan', 'devriye', 'turnike', 'giris defter'],
    savci: ['savci', 'aral', 'ifade', 'gozalti', 'tutukla'],
    karanfil: ['karanfil', 'gazete', 'yaprak', 'dorduncu'],
    para: ['para', 'borc', 'mirass', 'rusvet', 'maas'],
    sence: K.sence, katil: K.katil, yalan: K.yalan
  };
  var B12_KONU = 'kazan dairesi, anahtar, eski geçit, not, çay ve termos, 2014/0611, hastane';

  S.ornekEkle('ana-12', {
    _: [
      { baslik: 'Gece', sorular: ['Cuma akşamı saat saat neredeydin?', 'Sinan’ı en son ne zaman gördün?', { q: 'Kazan dairesinin anahtarı kimde?', gerek: { belge: 'b12-anahtar' } }] },
      { baslik: 'Geçit', sorular: ['Eski yük asansörü kuyusunu kimler bilir?', { q: 'Kuyunun üç ağzı nerede?', gerek: { belge: 'b12-plan' } }] }
    ],
    bal: [{ baslik: 'Bal', sorular: ['Akşam neredeydin?', 'Kazan yedeği nerede dururdu?', { q: 'Notun yazısı senin mi?', gerek: { belge: 'b12-not' } }] }],
    muzeyyen: [{ baslik: 'Müzeyyen', sorular: ['Geçidi ne zaman kapattınız?', 'Bursa’ya hangi otobüsle gittin?', { q: 'Revizyon notunu kim imzaladı?', gerek: { belge: 'b12-gecit' } }] }],
    sakir: [{ baslik: 'Şakir', sorular: ['Yedek anahtarlar kimde?', 'Avlu kapısını kim kilitler?', { q: 'Yedek-2 etiketini kim yazdı?', gerek: { belge: 'b12-anahtar' } }] }],
    hayri: [{ baslik: 'Hayri', sorular: ['Cuma neden raporlu çıktın?', 'Dosyayı nerede gördün?', { q: 'Numarayı kim söyledi?', gerek: { belge: 'b12-nobet' } }] }]
  });

  S.ekle('ana-12/bal', {
    ad: 'Bal', konuAdlari: B12_KONU, serbest: ['Bunu açıklamayacağım.', 'Sorunu düzgün sor.', 'Anlamadım. Kısa ve net.'],
    agirlar: ['b12-hastane', 'b12-yazi', 'b12-gecit', 'b12-oda'],
    konular: yap(B12, {
      kim: 'Tahsin Bal. Altmış dört yaşındayım; gözaltındayım.',
      aksam: {
        w: 2, ifade: function (x) { return (x.goster('b12-hastane') || x.celiski('b12-c1')) ? null : { id: 'ba1a', t: 'Dün akşam evdeydim; hiçbir yere çıkmadım.' }; },
        c: function (x) { return (x.goster('b12-hastane') || x.celiski('b12-c1')) ? 'Hastanedeydim. Göğsüm ağrıdı; kimseye söylemedim. Emekliliğime aylar var; kalp raporu çıkarsa elimden alırlar diye korktum. [Gözlem: Elini göğsüne götürüyor.]' : 'Dün akşam evdeydim, hiçbir yere çıkmadım.'; }
      },
      anahtar: {
        w: 1.8, ifade: function (x) { return (x.goster('b12-oda') || x.celiski('b12-c5')) ? null : { id: 'ba1b', t: 'Odamı ve çekmecemi kilitli tutuyorum; kimse girmedi.' }; },
        c: function (x) { return (x.goster('b12-oda') || x.celiski('b12-c5')) ? 'Oda mühürlenmedi, doğru; Hayri her sabah toplar. Çekmece bir parmak açıktı bu sabah. Yedek anahtar içindeydi; orada olduğunu bile unutmuştum. [Gözlem: Gözlerini kapıyor.]' : 'Odamı ve çekmecemi kilitli tutuyorum. Kimse girmedi.'; }
      },
      not: {
        w: 1.8, ifade: { id: 'ba1c', t: 'Sinan’ı 5 Mayıs’tan beri görmedim, aramadım, ona not yazmadım.' },
        c: function (x) { return (x.goster('b12-yazi') || x.goster('b12-not')) ? 'O not benim değil. “t”lerim ayrı olur; bunlar bitişik, yavaş çizilmiş. Biri bana benzemeye çalışmış.' : 'Sinan’a not yazmadım. Onunla işim bitti.'; }
      },
      kazan: 'Kazan dairesinin ana kapısını bilirim; içeriden kilitli, kamerada Sinan yalnız. Ben o saatte orada değildim.',
      gecit: function (x) { return x.celiski('b12-c2') ? 'Geçidi 1984’ten bilirim; gençken kazandan arşive kâğıt taşırdık. Mühürlendi, sonra unuttuk. Bu gece biri unutmamış.' : 'Eski yük asansörü kapalı, mühürlü. Yıllar oldu.'; },
      dosya: 'Dosya ne? Bana söylenmedi. Savcı numarayı kimseye vermemiş, öyle dediler.',
      cay: 'Çay termosu bende yok; kazanda çay içmem.',
      hastane: function (x) { return x.goster('b12-hastane') ? 'Dr. Ilgaz, 21.00’de monitör bağladı. Çıkarken saat 23.30’du. Kaydı eşim istemiş, ben istemedim.' : 'Hastane mi? Sağlığım iyi.'; },
      bal: 'Bal ailesi bu odada ikinci kez zan altında.',
      sinan: 'Sinan korunma istemişti. Vermedik. Şimdi ölü; bunun yükü bende.',
      hayri: function (x) { return x.celiski('b12-c4') ? 'Hayri odamı topluyordu; çekmecem açıksa... Hayır, ona yakıştıramam. [Gözlem: Başını eğiyor.]' : 'Hayri çayımı getirir, odamı toplar; yıllardır.'; },
      muz: function (x) { return (x.goster('b12-gecit') || x.celiski('b12-c2')) ? 'Müzeyyen Hanım geçidi bilir. Şakir de. Hayri de. Dört kişi sayıyoruz.' : 'Müzeyyen Hanım arşivin hafızasıdır.'; },
      sakir: 'Şakir kazanı bilir, kapıyı bilir, mührü bilir.',
      nobet: 'Nöbetçi Kenan genç çocuk. Sinan’ı geçirmesi kusur sayılmaz.',
      savci: 'Savcı Aral beni dinledi; hastanenin kaydı gelince yüzü değişti.',
      karanfil: 'Dördüncü Karanfil, diyorlar. Dördüncüsünün anahtarı benimdi; hayatımın alay konusu bu.',
      para: 'Para yok, rüşvet yok. Bu işlerden bir kuruş görmedim.',
      sence: 'Geçidi ve beni bilen biri. Daha fazlasını söylemem.',
      katil: { c: function (x) { return itiraf(x, 3, ['Ben öldürmedim. Hastanedeydim; saat 21.00’den 23.30’a kadar bir makineye bağlıydım. [Gözlem: Kolunu açıp bileğindeki bandı gösteriyor.]', 'Beni bir kez daha yakmaya çalışmışlar; ilk kez babam yaptı, bu kez bir başkası. [Gözlem: Gülüyor ama sesi çıkmıyor.]', 'Daha ne söyleyeyim? Kâğıtlar konuşuyor. [Gözlem: Sandalyede geri çekiliyor.]'], 'Beni mi suçluyorsun? Kâğıtlarla gel.'); } },
      yalan: function (x) { return x.agir() >= 2 ? 'Evde olduğumu söylemiştim; yalandı. Hastanede olduğumu söylemeye utandım.' : 'Yalan söylemem.'; }
    }),
    devam: { aksam: true, anahtar: true, not: true, katil: true },
    belge: {
      'b12-hastane': 'Hastane kaydı. [Gözlem: Kâğıdı elinde uzun süre tutuyor.] Eşim göndermiş.',
      'b12-yazi': 'Yazı bilirkişisi. Demek benim “t”lerim ayrı.',
      'b12-oda': 'Oda defteri. Yıllardır Hayri topluyor, doğru.',
      'b12-gecit': 'Kuyu raporu. Biri aşağı inmiş.',
      'b12-anahtar': 'Şakir’in defteri. 2019’da... evet, hatırlıyorum.',
      _: 'Bu belgeye bir şey diyemem.'
    }
  });

  S.ekle('ana-12/muzeyyen', {
    ad: 'Müzeyyen', konuAdlari: B12_KONU, serbest: ['Bilmiyorum evladım.', 'Hatırlamıyorum.', 'Anlamadım, bir daha söyler misin?'],
    agirlar: ['b12-gecit', 'b12-kamera', 'b12-anahtar', 'b12-yazi'],
    konular: yap(B12, {
      kim: 'Müzeyyen Öz. Yetmiş iki yaşındayım. 2000’den 2012’ye arşiv şefiydim; şimdi gönüllüyüm.',
      aksam: { w: 1, ifade: { id: 'mu1b', t: 'Cuma akşamı Bursa’daydım, kızımda; 18.00 otobüsüyle çıktım.' }, c: 'Cuma akşamı Bursa’daydım, kızımda; 18.00 otobüsüyle çıktım. Bilet cebimde, kızım şahit.' },
      gecit: {
        w: 2, ifade: function (x) { return (x.goster('b12-gecit') || x.celiski('b12-c2')) ? null : { id: 'mu1a', t: 'Eski yük asansörü geçidi 1996’da kapandı; ben şefken zaten yoktu.' }; },
        c: function (x) { return (x.goster('b12-gecit') || x.celiski('b12-c2')) ? 'İmzam bende, 2001 revizyonu. Geçit açıktı; kâğıt taşırdık, tamirciler girerdi. 2008’de arşiv ucuna panoyu ben kapattırdım. Bilmediğimi söylemem korkudandı. [Gözlem: Mendilini sıkıyor.]' : 'Eski yük asansörü geçidi 1996’da kapandı. Ben şef olduğumda zaten yoktu; kimse bilmezdi.'; }
      },
      sinan: { ifade: { id: 'mu1c', t: 'Sinan Bey’in nerede saklandığını bilmiyorum.' }, c: 'Sinan Bey’in nerede saklandığını bilmiyorum. Onunla aram yoktu.' },
      kazan: 'Kazan dairesine inmem; yaşım geçti.',
      anahtar: 'Anahtarlar Şakir’de ve nöbetçide. Benim yalnız arşiv kartım var.',
      not: 'Bal’ın yazısını tanırım: “t”leri ayrıdır, çubuk gibi. Notu görmeden bir şey demem.',
      dosya: '2014 dosyaları benim zamanımdan sonra gömüldü. Numaralarını bilmem.',
      cay: 'Çayı Hayri koyar; benim çayım sadedir, karanfilsiz içerim.',
      hastane: 'Bal’ın kalbi mi? Bilmiyordum. Zavallı.',
      bal: 'Bal Bey kötü adam değildir; sustu, ama kötü değil.',
      hayri: function (x) { return (x.goster('b12-gecit') || x.celiski('b12-c2')) ? 'Hayri perşembe sayımında kuyuya bakar; kâğıt taşırken derdi ki “şuradan aşağı bir kapı varmış, değil mi?” Ben ona “kapalı” derdim. [Gözlem: Gözlerini kaçırıyor.]' : 'Hayri benim eski yardımcım; nazik, sessiz.'; },
      muz: 'Ben mi? Yaşlı bir kadınım. Bursa’daydım.',
      sakir: 'Şakir kazanın adamı. Geçidi o bilir.',
      nobet: 'Nöbetçiyi tanımam; çocuk gibi geliyorlar.',
      savci: 'Savcı Hanım nazik. Geçit konusunu sorunca ilk sustuğumu fark etti.',
      karanfil: 'Karanfil gazetelerde. Ben çiçek sevmem, balkonda sardunya var.',
      para: 'Para aldığım yok.',
      sence: 'Geçidi bilen dört kişiyi söylersem birini suçlamış olurum. Ben suçlamam.',
      katil: 'Ben Bursa’daydım.',
      yalan: function (x) { return x.agir() >= 2 ? 'Geçidi bilmediğimi söylemiştim; yalandı. Başka yalanım yok.' : 'Doğruyu söylüyorum.'; }
    }),
    devam: { aksam: true, gecit: true, hayri: true },
    belge: {
      'b12-gecit': 'Kuyu raporu. [Gözlem: Gözlüğünü takıp 2001 satırına bakıyor.] İmzam.',
      'b12-kamera': 'Bina defteri. Hayri’nin çıkışı... rapor demişler.',
      'b12-anahtar': 'Şakir’in defteri. Ben anahtar tutmam.',
      'b12-muz2': 'Benim sözlerim.',
      _: 'Bu belgeyi bilmiyorum.'
    }
  });

  S.ekle('ana-12/sakir', {
    ad: 'Şakir', konuAdlari: B12_KONU, serbest: ['Bilmem abi.', 'Anlamadım.', 'Ne diyorsun bilmem.'],
    agirlar: ['b12-anahtar', 'b12-gecit', 'b12-kamera', 'b12-plan'],
    konular: yap(B12, {
      kim: 'Şakir. Altmış üç yaşındayım, otuz yıldır bu binanın kalorifercisiyim.',
      aksam: { ifade: { id: 'sk1b', t: 'Cuma 17.45’te çıktım, avlu kapısını 19.00’da kilitledim; sonra kahvehane, maç 20.45’ten 23.10’a kadar.' }, c: function (x) { return (x.goster('b12-kahve') || x.celiski('b12-c6')) ? 'Telefonum lojmanda kalmıştı, almaya gittim; kırk dakika sürdü, doğru. Kuyuya inmedim, yemin ederim. [Gözlem: Yağlı bezi iki elinde buruşturuyor.]' : 'Cuma 17.45’te çıktım, avlu kapısını 19.00’da kilitledim, kahvehaneye gittim; maç 20.45’ten 23.10’a kadar. On kişi şahit.'; } },
      anahtar: {
        w: 2, ifade: function (x) { return (x.goster('b12-anahtar') || x.celiski('b12-c3')) ? null : { id: 'sk1a', t: 'Kazan dairesinin anahtarı yalnız bende; yedeği yoktur.' }; },
        c: function (x) { return (x.goster('b12-anahtar') || x.celiski('b12-c3')) ? 'Doğru, 2019’da kazan patlayınca yedeğe etiket koyup Komiser’in çekmecesine bıraktım. Unutmuşum, defterde duruyor. [Gözlem: Yağlı bezi yüzüne bastırıyor.]' : 'Kazan dairesinin anahtarı yalnız bende; yedeği yoktur.'; }
      },
      gecit: {
        w: 1.8, ifade: { id: 'sk1c', t: 'Kazanın arkasındaki çelik kapı mühürlü; mührü her sabah yoklarım, Cuma sabahı da sağlamdı.' },
        c: function (x) { return (x.goster('b12-gecit') || x.celiski('b12-c3')) ? 'Mühür Cuma sabahı sağlamdı. Avlu kapağını ben kilitlerim; Cuma 19.00’da kilitledim, sabah açık buldum, zorlanmamıştı. [Gözlem: Başını sallıyor.]' : 'Kazanın arkasındaki çelik kapı mühürlü; mührü her sabah yoklarım, Cuma sabahı da sağlamdı.'; }
      },
      kazan: 'Kazan dairesi ısıtma sezonunda benimdir; Mayıs’ta çalışmaz, ama her sabah bakarım.',
      not: 'Yazı bilmem abi; ben yalnız bakım defterini tutarım.',
      dosya: 'Dosya? Bana bir şey söylenmedi.',
      cay: 'Çay termosu? Benim termosum bakım odasında, mavi.',
      hastane: function (x) { return (x.goster('b12-hastane') || x.celiski('b12-c1')) ? 'Komiser hastaneye mi gitmiş? Bilmiyordum.' : 'Hastane mi? Kimin, ne için? Ben bilmem abi.'; },
      bal: 'Komiser iyi adamdır; ceketini yere asar.',
      sinan: 'Sinan Bey beni bir kez azarlamıştı, yağ kokusu için. Şimdi ölü.',
      hayri: function (x) { return x.celiski('b12-c3') ? 'Hayri Efendi bana bir kez “kapak gıcırdıyor, bir yağlasan” demişti; Nisan sonuydu, galiba. [Gözlem: Duruyor, sonra omuz silkiyor.] Önemsemedim.' : 'Hayri Efendi çok kibar; herkese çay.'; },
      muz: function (x) { return (x.goster('b12-gecit') || x.celiski('b12-c2')) ? 'Müzeyyen Hanım geçidi bilir, ben bilirim, Hayri bilir.' : 'Müzeyyen Hanım eski şeftir; arşivin her köşesini bilir.'; },
      sakir: 'Ben mi? Maçtaydım.',
      nobet: 'Nöbetçi çocuk iyi çocuk.',
      savci: 'Savcı hanım beni uzun dinledi, sesi yumuşak.',
      karanfil: 'Karanfil çiçeğini sevmem, kokusu baş ağrıtır.',
      para: 'Maaş yeter; borcum yok.',
      sence: 'Kimsenin adını ağzıma almam abi. Bu bina herkese bir şey saklatır.',
      katil: 'Ben kimseyi öldürmem; kazanı bile kıyıp yakmam.',
      yalan: function (x) { return x.agir() >= 2 ? 'Yedeği olmadığını söylemiştim; unutmuşum, yanlış söyledim.' : 'Yalan söylemem abi.'; }
    }),
    devam: { aksam: true, anahtar: true, gecit: true },
    belge: {
      'b12-anahtar': 'Defterim. [Gözlem: Parmağını üçüncü satırda gezdiriyor.] Evet, bu.',
      'b12-gecit': 'Kuyu raporu. Avlu kilidi anahtarla açılmış, yazıyor.',
      'b12-plan': 'Kesit. Yirmi yıldır yok sayardım, ama bu.',
      'b12-kamera': 'Bina defteri. 17.45 çıkışım, doğru.',
      'b12-kahve': 'Kıraathanenin defteri. Evet, bir ara çıkmıştım.',
      _: 'Bu belgeyi bilmem abi.'
    }
  });

  S.ekle('ana-12/hayri', {
    ad: 'Hayri', konuAdlari: B12_KONU, serbest: ['Bunu bilemem Komiserim.', 'Bu konuda yardımcı olamam efendim.', 'Anlayamadım efendim, bir daha söyler misiniz?'],
    agirlar: ['b12-nobet', 'b12-gecit', 'b12-oda', 'b12-yazi'],
    konular: yap(B12, {
      kim: 'Hayri Kalın, efendim. Altmış dört yaşındayım. 1979’dan beri bu arşivdeyim.',
      aksam: { ifade: { id: 'hy1a', t: 'Cuma öğleden sonra rahatsızlandım, 14.20’de revirden rapor alıp eve gittim; geceyi evde, yalnız geçirdim.' }, c: 'Cuma öğleden sonra rahatsızlandım efendim; revirden rapor aldım, 14.20’de çıktım, geceyi evde yalnız geçirdim. Rapor kâğıdım duruyor.' },
      dosya: {
        w: 2, ifade: function (x) { return (x.goster('b12-nobet') || x.celiski('b12-c4')) ? null : { id: 'hy1b', t: 'Zavallı Sinan Bey, yanında o 2014 dosyası... Allah rahmet eylesin. Numarayı sabah Kenan Bey’den duydum.' }; },
        c: function (x) { return (x.goster('b12-nobet') || x.celiski('b12-c4')) ? 'Kenan Bey söylemedi sanırım efendim; bir yerden duydum. Yaşlandım, karıştırıyorum. [Gözlem: Eldivenli sol elini göğsüne bastırıyor.]' : 'Zavallı Sinan Bey, yanında o 2014 dosyası... Allah rahmet eylesin. Numarayı sabah Kenan Bey’den duydum.'; }
      },
      gecit: {
        w: 1.8, ifade: { id: 'hy1c', t: 'Kazan dairesine yıllardır inmem; eski geçidi de kapalı bilirim.' },
        c: function (x) { return (x.goster('b12-gecit') || x.celiski('b12-c2')) ? 'Bilirim efendim; perşembe sayımında kâğıt taşırken raflara bakarım, kuyuyu da görürüm. Herkes bilir sanırdım. [Gözlem: Kâğıdı kenara çekiyor.]' : 'Kazan dairesine yıllardır inmem; eski geçidi de kapalı bilirim.'; }
      },
      anahtar: function (x) { return x.goster('b12-oda') ? 'Komiserim’in odasını her sabah toplarım efendim. Çekmecesini 7 Mayıs’ta sildim; içinde bir anahtar vardı, yerine koydum, bir şey almadım.' : 'Komiserim’in odasının anahtarı birim kutusunda durur efendim.'; },
      eldiven: 'Kâğıt kesmesin diye efendim; yıllar önce bir kesik kötü iyileşti.',
      anne: 'Annem rahmetli oldu efendim, yıllar önce.',
      kazan: 'Kazan dairesi benim işim değil efendim; Şakir Usta’nındır.',
      not: 'Yazı bilmem efendim. Komiserimin yazısı düzgündür, hep ayrı yazar “t”leri.',
      cay: 'Çayı ben demlerim; içine bir karanfil tanesi atarım, annemin yolu.',
      hastane: function (x) { return (x.goster('b12-hastane') || x.celiski('b12-c1')) ? 'Komiserim hastaneye gitmiş mi? Allah şifa versin.' : 'Hastane mi efendim? Ben raporluydum, haber almadım.'; },
      bal: 'Komiserim iyi insandır; böyle bir şey yapmaz.',
      sinan: 'Sinan Bey beni bir keresinde sert uyarmıştı; küsmedim.',
      hayri: 'Ben mi efendim? Raporluydum, evdeydim.',
      muz: 'Müzeyyen Hanım Bursa’ymış. Allah yardımcısı olsun.',
      sakir: 'Şakir Usta kahvehanedeymiş; maç varmış.',
      nobet: 'Kenan Bey genç, iyi çocuk. Yanlış anlamış olabilir.',
      savci: 'Savcı Hanım beni çağırdı; hasta olduğum için kısa tuttu.',
      karanfil: 'Gazeteler Karanfil diyor efendim; ben gazete okumam.',
      para: 'Paraya ihtiyacım yok efendim.',
      sence: 'Benim yerim değil efendim. Ben kayıt tutarım.',
      katil: 'Estağfurullah. Kâğıt bile kesmez bu el. [Gözlem: Eldivenli sol elini göğsüne bastırıyor.]',
      yalan: 'Yalan söylemem efendim; her şeyi kayda geçiririm.'
    }),
    devam: { aksam: true, dosya: true, gecit: true },
    belge: {
      'b12-nobet': 'Kenan Bey’in beyanı. [Gözlem: Uzun süre yazıya bakıyor.] Yanılmış olabilirim.',
      'b12-gecit': 'Kuyu raporu. [Gözlem: Eldivenli eliyle kâğıdı çevirmeden tutuyor.] Eski bir yer efendim.',
      'b12-oda': 'Oda defteri. Yazım, her sabah.',
      'b12-yazi': 'Bilirkişi raporu. Komiserim hiç “t”yi bitiştirmez.',
      'b12-kamera': 'Giriş defteri. 14.20, doğru, rapor.',
      _: 'Bu belge bana bir şey söylemiyor efendim.'
    }
  });
})();
