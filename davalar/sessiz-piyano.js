/* Dosya: sessiz-piyano. Dava verisi ve şüphelilerin sorgu profilleri. */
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

  window.DAVALAR = window.DAVALAR || [];
  window.DAVALAR.push({
    id: 'sessiz-piyano', zorluk: 2,
    no: 'Dosya 2024/1127',
    baslik: 'Sessiz Piyano',
    brifing: [
      '27 Kasım 2024 sabahı 08.15’te piyanist Selim Ateş (58), Kandilli’deki evinin çalışma odasında, piyanonun yanında ölü bulundu. Başının arkasında ağır bir darbe var; yanında kanlı, bronz bir metronom.',
      'Yan komşusu, gece 22.30’dan 23.10’a kadar onun piyano çaldığını duyduğuna yemin ediyor. Ekip ölüm saatini bu yüzden 23.10’dan sonraya koydu. O saatlerde kapıda görülen menajerini gözaltına almak üzereler.',
      'Acele etme. Komşunun kulağına güveniyorum; senin de güvenmen gereken tek şey o değil.'
    ],
    supheliler: [
      { id: 'ece', ad: 'Ece Kara', rol: '24, Selim’in öğrencisi, piyanist. O akşam yemeğe gelmişti.' },
      { id: 'levent', ad: 'Levent Soylu', rol: '49, Selim’in yirmi yıllık menajeri.' },
      { id: 'gonul', ad: 'Gönül Ateş', rol: '55, Selim’in eşi. O gece Bursa’daydı.' },
      { id: 'riza', ad: 'Rıza Usta', rol: '67, piyano akortçusu. Öğleden sonra evdeydi.' }
    ],
    belgeler: [
      {
        id: 'sp-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '27 Kasım 2024, 09.10'], ['Yer', 'Kandilli, Ateş evi, çalışma odası'], ['Düzenleyen', 'Kom. Sinan Erol']],
        metin: [
          'Maktul Selim Ateş, piyano taburesinin yanında yüzüstü yatıyor. Başının arka kısmında darbe izi. Yanındaki bronz metronomda kan ve saç var; metronomun gövdesi silinmiş, parmak izi alınamadı.',
          'Kuyruklu piyanonun kapağı açık. Nota sehpasında Erik Satie’nin “Gymnopédie No.1” notası duruyor.',
          'Odanın köşesindeki rafta bir müzik seti; ön paneldeki ışık yanık. Cihaz teknik incelemeye alındı (fotoğraf: müzik seti).',
          'Mutfakta iki kişilik yemek artığı (ızgara levrek, pilav), bir balıkçının paket servis kutuları, iki tabak ve iki şarap kadehi. Bulaşık makinesi çalıştırılmamış.',
          'Pencereler kapalı. Dış kapı çekince kendiliğinden kilitlenen tipte; zorlama izi yok.'
        ]
      },
      {
        id: 'sp-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Adli tıp ön raporu',
        alanlar: [['Rapor', 'Ön rapor, 28 Kasım 2024'], ['Hekim', 'Dr. Aylin Sezer'], ['Maktul', 'Selim Ateş, 58']],
        metin: [
          'Ölüm nedeni: Kafatası kırığına bağlı beyin kanaması. Darbe, arkadan ve tek sefer vurulmuş ağır bir cisimle uyumlu.',
          'Tahmini ölüm zamanı: 26 Kasım 21.00 ile 23.30 arası. Oda sıcak olduğundan vücut ısısıyla daha dar bir aralık verilemiyor.',
          'Mide içeriği: balık ve pirinç. Sindirim çok az ilerlemiş; ölüm, yemeğe oturulduktan yaklaşık bir ila bir buçuk saat sonra gerçekleşmiş olmalı.',
          'Not: Yemeğin saati kesinleştirilirse ölüm saati buna göre daraltılabilir.'
        ]
      },
      {
        id: 'sp-akort', grup: 'Evden', tur: 'fis', ad: 'Akort servis fişi',
        satirlar: [
          'RIZA USTA AKORT VE BAKIM',
          'Tarih: 26 Kasım 2024 · Saat 16.30–17.20',
          'Müşteri: Selim Ateş, Kandilli',
          'Yapılan iş: genel akort',
          'NOT: Re5 tuşunun (orta Re’nin bir oktav üstü) çekici kırık.',
          'Tuş keçeyle susturuldu, SES VERMEZ.',
          'Yedek parça pazartesi gelecek.',
          'Müşteriye bilgi verildi. İmza: S. Ateş'
        ]
      },
      {
        id: 'sp-nota', grup: 'Evden', tur: 'el', ad: 'Nota sehpasındaki sayfa',
        satirlar: [
          { t: 'Erik Satie, Gymnopédie No.1. Lent et douloureux.' },
          { t: 'Kenarda Selim’in kurşun kalem notları:' },
          { t: 'Sağ el melodisi: Fa diyez, La, Sol, Fa diyez, Do diyez, Si, Do diyez, Re, La...' },
          { t: 'Cümle Re5’e varıp orada durur. O tuşa yumuşak bas, acele etme!' },
          { t: 'Sol el baştan sona aynı salınım. Nefes al.' }
        ]
      },
      {
        id: 'sp-balik', grup: 'Evden', tur: 'fis', ad: 'Balıkçı paket servis fişi',
        satirlar: [
          'KANDİLLİ İSKELE BALIKÇISI',
          'Paket servis · 26 Kasım 2024',
          'Sipariş 19.20 · Teslim 19.55',
          '2 x Levrek ızgara',
          '1 x Pilav · 1 x Roka',
          'Adres: Yamaç Evleri, Ateş',
          'Kapıda ödeme · Kart · S. ATEŞ'
        ]
      },
      {
        id: 'sp-guvenlik', grup: 'Kayıtlar', tur: 'tablo', ad: 'Site güvenlik kayıtları',
        aciklama: 'Kandilli Yamaç Evleri, giriş kulübesi. Site sakinleri kaydedilmez; ziyaretçiler, araçlar ve kuryeler elle yazılır.',
        sutunlar: ['Tarih', 'Saat', 'Kayıt'],
        satirlar: [
          ['26 Kasım', '19.40', 'Yaya giriş: Ece Kara (Ateş evi)'],
          ['26 Kasım', '19.52', 'Motosikletli kurye giriş (Kandilli İskele Balıkçısı, Ateş evi)'],
          ['26 Kasım', '20.01', 'Motosikletli kurye çıkış'],
          ['26 Kasım', '21.39', 'Taksi giriş (Ateş evi çağırdı)'],
          ['26 Kasım', '21.41', 'Taksi çıkış, yolcu: Ece Kara'],
          ['26 Kasım', '22.56', 'Araç giriş: 34 LS 4919, sürücü Levent Soylu (Ateş evi)'],
          ['26 Kasım', '23.14', 'Araç çıkış: 34 LS 4919'],
          ['27 Kasım', '08.10', 'Yaya giriş: Hacer Yıldız (temizlik)']
        ]
      },
      {
        id: 'sp-ajans', grup: 'Kayıtlar', tur: 'tablo', ad: 'Ajans hesap dökümü',
        aciklama: 'Selim Ateş’in sanatçı hesabından menajer şirketine (Soylu Organizasyon) yapılan ödemeler, son altı ay.',
        sutunlar: ['Tarih', 'Açıklama', 'Tutar'],
        satirlar: [
          ['Haziran', 'Organizasyon gideri', '180.000 TL'], ['Temmuz', 'Organizasyon gideri', '210.000 TL'],
          ['Ağustos', 'Organizasyon gideri', '190.000 TL'], ['Eylül', 'Organizasyon gideri', '230.000 TL'],
          ['Ekim', 'Organizasyon gideri', '200.000 TL'], ['Kasım', 'Organizasyon gideri', '190.000 TL'],
          ['', 'Dökümün kenarında Selim’in notu:', '“Hangi organizasyon? Levent’le konuş.”']
        ]
      },
      {
        id: 'sp-ecedefter', grup: 'Konservatuvardan', tur: 'el', ad: 'Ece Kara’nın nota defteri',
        satirlar: [
          { t: 'Konservatuvar dolabından alındı. Ece Kara’nın el yazısı.' },
          { t: 'Mart 2023. “Boğaz Sonatı”, ilk taslak. Açılış: sol elde Mi bemol, sağda inen üç nota. Kandilli’de sabah gibi.' },
          { t: 'Haziran 2023. İkinci bölüm bitti. Kimseye göstermedim.' },
          { t: 'Ekim 2024. Selim hocaya gösterdim. “Çok ham” dedi. “Defteri iki hafta bende bırak.”' },
          { t: 'Kasım 2024. Defterimi hâlâ geri vermedi. 4 Aralık resitalinin broşüründe “Sonat No.3 Kandilli, dünya prömiyeri” yazıyor.' },
          { t: 'Kriminal laboratuvar notu: Ateş evinde bulunan “Sonat No.3 Kandilli” el yazmasının ilk 32 ölçüsü bu defterdeki taslakla notası notasına aynı.' }
        ]
      },
      {
        id: 'sp-seti', grup: 'Olay yeri', tur: 'bulmaca', tip: 'isaretle', mod: 'buyutec', ad: 'Fotoğraf: müzik seti',
        aciklama: 'Olay yeri fotoğrafçısının çalışma odasındaki rafı çektiği kare. Hacer Hanım, Selim Bey’in bu cihazı hiç açmadığını söylüyor; ama sabah ışığı yanıyormuş. Büyüteçle cihazın ve çevresinin ayrıntılarına bak.',
        sahne: [
          { t: 'kutu', x: 0, y: 0, w: 800, h: 500, renk: 'acik' },
          { t: 'kutu', x: 80, y: 300, w: 640, h: 26, renk: 'ahsap' },
          { t: 'kutu', x: 230, y: 205, w: 340, h: 95, renk: 'koyu' },
          { t: 'yazi', x: 248, y: 228, yazi: 'CD · TUNER · AUX', boy: 10, renk: 'acik' },
          { t: 'kutu', x: 400, y: 232, w: 150, h: 30, renk: 'orta' },
          { t: 'yazi', x: 410, y: 251, yazi: 'STANDBY   TIMER', boy: 6, renk: 'beyaz' },
          { t: 'daire', x: 270, y: 270, r: 12, renk: 'orta' },
          { t: 'kutu', x: 110, y: 268, w: 90, h: 32, renk: 'beyaz' },
          { t: 'yazi', x: 115, y: 282, yazi: 'S. Ateş · Satie: Gymnopédies', boy: 4, renk: 'koyu' },
          { t: 'yazi', x: 115, y: 292, yazi: 'canlı kayıt, Lyon 1998', boy: 4, renk: 'koyu' },
          { t: 'kutu', x: 600, y: 285, w: 70, h: 14, renk: 'koyu' },
          { t: 'kutu', x: 0, y: 380, w: 800, h: 120, renk: 'koyu' },
          { t: 'kutu', x: 40, y: 400, w: 720, h: 70, renk: 'beyaz' },
          { t: 'cizgi', x1: 100, y1: 400, x2: 100, y2: 470, kalin: 1, renk: 'orta' },
          { t: 'cizgi', x1: 160, y1: 400, x2: 160, y2: 470, kalin: 1, renk: 'orta' },
          { t: 'cizgi', x1: 220, y1: 400, x2: 220, y2: 470, kalin: 1, renk: 'orta' },
          { t: 'cizgi', x1: 280, y1: 400, x2: 280, y2: 470, kalin: 1, renk: 'orta' },
          { t: 'cizgi', x1: 340, y1: 400, x2: 340, y2: 470, kalin: 1, renk: 'orta' },
          { t: 'cizgi', x1: 400, y1: 400, x2: 400, y2: 470, kalin: 1, renk: 'orta' },
          { t: 'cizgi', x1: 460, y1: 400, x2: 460, y2: 470, kalin: 1, renk: 'orta' },
          { t: 'cizgi', x1: 520, y1: 400, x2: 520, y2: 470, kalin: 1, renk: 'orta' },
          { t: 'cizgi', x1: 580, y1: 400, x2: 580, y2: 470, kalin: 1, renk: 'orta' },
          { t: 'cizgi', x1: 640, y1: 400, x2: 640, y2: 470, kalin: 1, renk: 'orta' },
          { t: 'cizgi', x1: 700, y1: 400, x2: 700, y2: 470, kalin: 1, renk: 'orta' },
          { t: 'kutu', x: 586, y: 404, w: 48, h: 14, renk: 'acik' },
          { t: 'yazi', x: 590, y: 414, yazi: 'keçe · Re5', boy: 5, renk: 'koyu' },
          { t: 'kagit', x: 560, y: 30, w: 210, h: 40, boy: 9, satirlar: ['Ateş evi, çalışma odası', '27.11.2024  09.25'] }
        ],
        hedefler: [
          { id: 'timer', x: 470, y: 248, r: 32, t: 'Ekranın köşesinde küçük bir “TIMER” yazısı yanıyor: cihaz zamanlanmış.' },
          { id: 'cd', x: 155, y: 284, r: 36, t: 'Rafta açık bir CD kutusu: “S. Ateş · Satie: Gymnopédies, canlı kayıt, Lyon 1998.”' },
          { id: 'kece', x: 610, y: 411, r: 26, t: 'Piyanoda Re5 tuşunun arasında keçe takozu hâlâ duruyor.' }
        ],
        gerekli: 2,
        acar: ['sp-muzikseti'],
        basari: 'Müzik seti Teknik Büro’ya gönderildi.'
      },
      {
        id: 'sp-muzikseti', grup: 'Evden', tur: 'rapor', ad: 'Müzik seti teknik inceleme', kilitli: true,
        alanlar: [['Tarih', '28 Kasım 2024'], ['Cihaz', 'Müzik seti, CD çalar'], ['İnceleyen', 'Teknik Büro']],
        metin: [
          'Zamanlayıcı: açılış 22.30, kapanış 23.10. Tekrar modu açık.',
          'Cihaz hafızası: zamanlayıcı en son 26 Kasım 21.34’te ayarlanmış. Aynı akşam 21.36 ile 21.39 arasında CD elle çalıştırılmış ve durdurulmuş (1. parça).',
          'İçindeki CD: “Selim Ateş, Satie: Gymnopédies, canlı kayıt, Lyon 1998”. İlk üç parça toplam 9 dakika 50 saniye; kırk dakikada dört kez tekrar eder.',
          'Kayıtta Gymnopédie No.1’in ikinci dakikasında seyirciden gelen bir öksürük duyuluyor. Her parçanın sonunda 6–8 saniyelik alkış var.',
          'Ön panelde ve kumandada kullanılabilir parmak izi yok; yüzeyler silinmiş.'
        ]
      },
      {
        id: 'sp-komsu', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Nesrin Ulu (komşu)', kisi: 'Nesrin',
        satirlar: [
          { k: 'S', t: 'Dün gece ne duydunuz?' },
          { k: 'C', id: 'ko1', t: 'Saat on buçuktan on bir on’a kadar Selim Bey çaldı. Hep aynı parçalar, dört kez.' },
          { k: 'C', id: 'ko2', t: 'O parçanın en güzel yeri o uzun Re. Her seferinde tertemiz çıktı. Selim Bey hiç hata yapmaz.' },
          { k: 'G', t: 'Emekli koro şefi. Nota adlarını rahatça söylüyor.' },
          { k: 'C', id: 'ko3', t: 'On bire doğru, müzik sürerken bir araba geldi. Biri zile bastı, kimse açmadı; bir süre sonra gitti.' }
        ]
      },
      {
        id: 'sp-nesrin2', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Nesrin Ulu (2)', kisi: 'Nesrin', kilitli: true,
        satirlar: [
          { k: 'S', t: 'Duyduğunuz çalışı bir daha, ayrıntısıyla anlatır mısınız?' },
          { k: 'C', id: 'nu2a', t: 'Her seferinde aynı yerde biri öksürdü. Dört seferde de, aynı notada. Misafiri vardı herhalde, nezle olmuş.' },
          { k: 'C', id: 'nu2b', t: 'Parçalar bitince kısa bir hışırtı oluyordu, yağmur gibi. Radyo mu açık, dedim.' },
          { k: 'G', t: 'Anlatırken parmaklarıyla dizinin üstünde tempo tutuyor.' },
          { k: 'C', id: 'nu2c', t: 'Dokuz buçuk sularında da bir kez aynı parça başladı, iki üç dakika sürdü, kesildi. Prova yapıyor sandım.' }
        ]
      },
      {
        id: 'sp-hacer', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Hacer Yıldız (temizlikçi)', kisi: 'Hacer',
        satirlar: [
          { k: 'S', t: 'Sabah ne gördünüz?' },
          { k: 'C', id: 'ha1', t: 'Sekizi on geçe geldim, Selim Bey yerdeydi. Hemen aradım.' },
          { k: 'C', id: 'ha2', t: 'Müzik setinin ışığı yanıyordu, bu tuhafıma gitti. Selim Bey o cihazı hiç açmazdı, kendi kayıtlarını dinlemekten nefret ederdi.' },
          { k: 'S', t: 'Evin anahtarları kimlerde?' },
          { k: 'C', id: 'ha3', t: 'Selim Bey’de, Gönül Hanım’da, bende. Bir de Rıza Usta’da, akort için verilmişti.' }
        ]
      },
      {
        id: 'sp-ece1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Ece Kara', kisi: 'Ece',
        satirlar: [
          { k: 'S', t: 'O akşam ne yaptınız?' },
          { k: 'C', id: 'e1a', t: 'Sekizde birlikte yemek yedik, sonra çalıştık. Yeni sonatına baktık.' },
          { k: 'S', t: 'Kaçta çıktınız?' },
          { k: 'C', id: 'e1b', t: 'Dokuz kırk gibi. Hocam müzik setini hiç açmaz; çıkarken kendisi piyanoda Satie çalıyordu, kapıdan duydum.' },
          { k: 'G', t: '“Satie” derken sesi bir an inceliyor.' },
          { k: 'S', t: 'Piyano nasıldı?' },
          { k: 'C', id: 'e1c', t: 'Gayet iyiydi. O akşam birlikte dört el çaldık, her tuş tıkır tıkırdı.' },
          { k: 'S', t: 'Selim Bey’le aranız nasıldı?' },
          { k: 'C', id: 'e1d', t: 'O benim hocamdı. Her şeyimi ona borçluyum.' },
          { k: 'G', t: '“Her şeyimi” derken çenesini sıkıyor.' },
          { k: 'S', t: 'Yeni sonatı biliyor musunuz?' },
          { k: 'C', id: 'e1e', t: 'Hocamın en güzel eseri. 4 Aralık’taki prömiyerde sayfa çevirecektim.' }
        ]
      },
      {
        id: 'sp-levent1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Levent Soylu (1)', kisi: 'Levent',
        satirlar: [
          { k: 'S', t: 'O gece neredeydiniz?' },
          { k: 'C', id: 'l1a', t: 'Nişantaşı’ndaki evimde. Kandilli’ye hiç gitmedim.' },
          { k: 'S', t: 'Selim Bey’le aranız?' },
          { k: 'C', id: 'l1b', t: 'Yirmi yıldır menajeriyim. Aramız iyiydi.' },
          { k: 'S', t: 'Para işleri?' },
          { k: 'C', id: 'l1c', t: 'Her şey kayıtlı. İsterseniz muhasebeciyle görüşün.' },
          { k: 'G', t: 'Konuşurken kol saatine iki kez bakıyor.' }
        ]
      },
      {
        id: 'sp-gonul1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Gönül Ateş (1)', kisi: 'Gönül',
        satirlar: [
          { k: 'S', t: 'O gece neredeydiniz?' },
          { k: 'C', id: 'g1a', t: 'Bursa’da, kız kardeşim Nevin’de. Sabah haber verdiler.' },
          { k: 'S', t: 'Yeni sonat hakkında ne biliyorsunuz?' },
          { k: 'C', id: 'g1b', t: 'Selim onu kendisi yazdı. Aylardır gece gündüz onunla uğraşıyordu.' },
          { k: 'G', t: '“Kendisi” kelimesini vurgulayarak söylüyor.' },
          { k: 'C', id: 'g1c', t: 'Selim kendi kayıtlarını hiç dinlemezdi. “Ölü bir adamın sesi gibi” derdi.' },
          { k: 'S', t: 'Miras?' },
          { k: 'C', id: 'g1d', t: 'Ev benim adıma zaten. Selim’in parası yoktu, borcu vardı.' }
        ]
      },
      {
        id: 'sp-riza1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Rıza Usta', kisi: 'Rıza',
        satirlar: [
          { k: 'S', t: 'O gün ne yaptınız?' },
          { k: 'C', id: 'r1a', t: 'Dört buçukta geldim, akort ettim. Re5’in çekici kırıktı, keçeyle susturdum. Fişi Selim Bey imzaladı. Beş yirmide çıktım.' },
          { k: 'S', t: 'Evin anahtarı sizde var mı?' },
          { k: 'C', id: 'r1b', t: 'Var. Akort için vermişlerdi, yirmi yıldır bende. Ama o gece Üsküdar’da, torunumun sünnet düğünündeydim; sekizden gece bire kadar.' },
          { k: 'G', t: 'Anahtar sorusunda ellerini dizlerinin arasına sokuyor.' },
          { k: 'C', id: 'r1c', t: 'O tuş olmadan o piyanoda düzgün bir şey çalınmaz. Selim Bey “pazartesiye kadar ellemem” dedi.' }
        ]
      },
      {
        id: 'sp-levent2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Levent Soylu (2)', kisi: 'Levent', kilitli: true,
        satirlar: [
          { k: 'S', t: 'Aracınız 22.56’da siteye girmiş, 23.14’te çıkmış.' },
          { k: 'C', id: 'l2a', t: 'Tamam, gittim. Hesaplardan haberi olmuştu; “organizasyon gideri” diye para çektiğimi biliyordu. Konuşacaktık.' },
          { k: 'C', id: 'l2b', t: 'Zili çaldım, açan olmadı. İçeriden Satie geliyordu; beni duymazdan geliyor sandım. Arabada biraz bekledim, gittim.' },
          { k: 'C', id: 'l2c', t: 'Ama tuhaftı. Ses cızırtılıydı, eski bir kayıt gibi. Bir yerde biri öksürdü. Selim yalnız yaşar.' },
          { k: 'G', t: 'Bu kez gözlerini kaçırmıyor.' }
        ]
      },
      {
        id: 'sp-gonul2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Gönül Ateş (2)', kisi: 'Gönül', kilitli: true,
        satirlar: [
          { k: 'S', t: 'Sonatın ilk 32 ölçüsü Ece Kara’nın 2023 tarihli defteriyle aynı.' },
          { k: 'C', id: 'g2a', t: 'Biliyordum. Selim bana söyledi: “Ece’nin defterinden aldım. O çocuk benim sayemde var, kimse bilmez.”' },
          { k: 'C', id: 'g2b', t: 'Ece geçen hafta beni aradı, ağlıyordu. Defterini geri istiyordu. Ben karışmadım. Otuz yıllık evliliğin utancını bir de gazetede okumak istemedim.' },
          { k: 'G', t: 'Konuşurken sesi yükseliyor; ellerini masaya bastırıyor.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'sp-c1', ifade: 'e1c', kanit: 'sp-akort', satir: ['s4', 's5'], acar: ['sp-nesrin2'], sonuc: 'Ece o akşam dört el çaldıklarını ve her tuşun sağlam olduğunu söylemişti. Akortçunun fişine göre Re5 saat beşten beri ses vermiyordu. Komşu Nesrin Ulu, duyduğu çalış için yeniden dinlendi.' },
      { id: 'sp-c2', ifade: 'l1a', kanit: 'sp-guvenlik', satir: ['r5', 'r6'], acar: ['sp-levent2'], sonuc: 'Levent Kandilli’ye hiç gitmediğini söylemişti; aracı 22.56’da siteye girmiş, 23.14’te çıkmış. Levent yeniden sorgulandı.' },
      { id: 'sp-c3', ifade: 'g1b', kanit: 'sp-ecedefter', satir: 's5', acar: ['sp-gonul2'], sonuc: 'Gönül sonatı Selim’in yazdığını söylemişti; ilk 32 ölçü Ece’nin iki yıl önceki defterinde. Gönül yeniden sorgulandı.' },
      { id: 'sp-c4', ifade: 'e1b', kanit: 'sp-muzikseti', satir: 'm1', acar: [], sonuc: 'Ece o akşam müzik setinin açılmadığını, duyduğu Satie’yi hocasının piyanoda çaldığını söylemişti. Cihazın hafızasına göre 21.34’te zamanlayıcı kurulmuş, 21.36–21.39 arasında CD çalıştırılmış; evde o saatte yalnız Ece ve Selim vardı.' }
    ],
    rapor: {
      katil: {
        soru: 'Selim Ateş’i kim öldürdü?',
        secenekler: [
          { id: 'ece', t: 'Ece Kara' }, { id: 'levent', t: 'Levent Soylu' }, { id: 'gonul', t: 'Gönül Ateş' },
          { id: 'riza', t: 'Rıza Usta' }, { id: 'kimse', t: 'Kimse. Düştü, başını metronoma çarptı.' }
        ],
        dogru: 'ece'
      },
      yontem: {
        soru: 'Ne oldu?',
        secenekler: [
          { id: 'gec', t: '23.10’dan sonra kapıya gelen biri içeri alındı ve metronomla vurdu; o saate dek piyano çalıyordu.' },
          { id: 'kayit', t: 'Yemekten sonra metronomla vuruldu; komşunun 22.30’da duyduğu çalış zamanlayıcıyla açılan bir kayıttı.' },
          { id: 'kaza', t: 'Gece geç saatte şarap içmişken taburesinden düştü; başını yerdeki metronomun keskin kenarına çarptı.' },
          { id: 'anahtar', t: 'Anahtarı olan biri gece müzik sürerken sessizce içeri girdi; o çalarken arkadan metronomla vurdu.' }
        ],
        dogru: 'kayit'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'para', t: 'Ajans hesabından aylardır çekilen para ortaya çıkmıştı; o gece hesap sorulacaktı.' },
          { id: 'miras', t: 'Ev ve sanatçının kalan hakları ölümüyle el değiştirecek, borçlar da kapanacaktı.' },
          { id: 'beste', t: 'Başkasının yazdığı bir sonat, bir hafta sonra onun adıyla prömiyere çıkacaktı.' },
          { id: 'anahtar', t: 'Akort ücreti ve evin anahtarı yüzünden aylardır süren tartışma o gün büyümüştü.' }
        ],
        dogru: 'beste'
      },
      kanit: {
        anahtar: ['sp-akort', 'sp-nota', 'sp-komsu', 'sp-olay', 'sp-otopsi', 'sp-balik', 'sp-guvenlik', 'sp-ecedefter', 'sp-muzikseti', 'sp-nesrin2', 'sp-gonul2', 'sp-levent2', 'sp-hacer'],
        agirlar: ['sp-akort', 'sp-muzikseti', 'sp-nesrin2', 'sp-gonul2', 'sp-guvenlik', 'sp-ecedefter'],
        agir: 2
      },
      ekSorular: [
        {
          soru: 'Levent Soylu o gece Kandilli’ye gittiğini neden sakladı?',
          secenekler: [
            { id: 'para', t: 'Ajans hesabından çektiği para yüzünden ilk şüpheli olacağını bildiği için.' },
            { id: 'kadin', t: 'O gece Kandilli’de evli bir kadınla buluştuğunu saklamak istediği için.' },
            { id: 'ece', t: 'Öğrencinin o gece evden çıktığını görmüş, onu korumak istediği için.' },
            { id: 'sozlesme', t: 'Selim’le yeni sözleşmeyi imzalayamadığını kimse bilmesin istediği için.' }
          ],
          dogru: 'para'
        },
        {
          soru: 'Gönül Ateş sonatı kocasının yazdığını neden söyledi?',
          secenekler: [
            { id: 'utanc', t: 'Kocasının bir öğrenciden çaldığını biliyordu; duyulmasını istemedi.' },
            { id: 'hak', t: 'Sonatın telif gelirinin ve adının kendisine kalmasını istediği için.' },
            { id: 'bilmiyordu', t: 'Defterden gerçekten haberi yoktu; Selim ona öyle anlatmıştı.' },
            { id: 'ece', t: 'Öğrenciyi şüpheden uzak tutmak için hikâyeyi kendisi sahiplendi.' }
          ],
          dogru: 'utanc'
        },
        {
          soru: 'Komşunun dört seferde de aynı yerde duyduğu öksürük neydi?',
          secenekler: [
            { id: 'kayit', t: 'Lyon’daki canlı konser kaydında seyirciden gelen bir öksürük.' },
            { id: 'misafir', t: 'O gece evde gizlenen, nezle olmuş ikinci bir kişinin öksürüğü.' },
            { id: 'levent', t: 'Zili çalıp bekleyen menajerin kapının önünde öksürmesi.' },
            { id: 'selim', t: 'Darbeden sonra bir süre daha yaşayan Selim’in öksürüğü.' }
          ],
          dogru: 'kayit'
        }
      ]
    },
    itiraf: [
      'Ece Kara (26), müzik setinin hafızası ve komşunun ikinci ifadesi önüne konunca, Kasım 2026’da konuştu.',
      '“Yemekten sonra defterimi geri istedim. Güldü. ‘Senin adını kim bilir ki?’ dedi. Arkasını döndü, nota sehpasına eğildi. Metronom elimin yanındaydı.',
      'Sonra oturdum, ellerim titriyordu. Herkes onu geç saate kadar çalarken duysun istedim. Hocamın kendi kaydını müzik setine koydum, bir kez deneyip durdurdum, saati kurdum, taksiyi çağırdım. Çıkarken kapıyı çektim.',
      'Re tuşunu unuttum. Bir piyanistin unutmaması gereken tek şeyi. Komşu kadın o notayı her seferinde tertemiz duymuş. O piyano o gece o notayı çalamazdı.”',
      'Selim Ateş’in 4 Aralık resitali iptal edildi. Sonatın ilk otuz iki ölçüsü bugün dosyada, Ece Kara’nın defterinde duruyor.'
    ]
  });

  var SP = {
    piyano: ['piyano', 'tuslar', 'tusu', 'akort', 're5', 're tus', 'dort el', 'calistiniz', 'caldiniz', 'keceyle', 'kece'],
    satie: ['satie', 'gymnop', 'parca', 'melodi', 'muzik', 'uzun re', 'notalar'],
    kayit: ['muzik seti', 'cd ', 'kayit', 'plak', 'zamanlayici', 'timer', 'cihaz', 'kumanda'],
    sonat: ['sonat', 'beste', 'promiyer', 'eser', 'defter', 'taslak', 'resital'],
    metronom: ['metronom', 'vurdu', 'darbe', 'bronz'],
    yemek: ['yemek', 'balik', 'levrek', 'sarap', 'kacta yed', 'paket', 'kurye'],
    taksi: ['taksi', 'bebek', 'arkadaslar'],
    gitmek: ['kandilli', 'siteye', 'gittin', 'gittiniz', 'zili', 'zil', 'kapiya', 'araban', 'arabaniz', 'plaka'],
    selim: ['selim', 'hocan', 'hocaniz', 'kocan', 'kocaniz', 'nasil biri', 'iliski', 'araniz'],
    para: k(K.para, ['hesap', 'organizasyon', 'ajans', 'cektin', 'cektiniz']),
    komsu: ['komsu', 'nesrin', 'oksur', 'alkis'],
    alibi: K.alibi.filter(function (w) { return w !== 'metro'; }),
    anahtar: ['anahtar', 'kilit', 'anahtari']
  };
  S.ornekEkle('sessiz-piyano', {
    _: [
      { baslik: 'O akşam', sorular: ['Akşam yemeğini kaçta yediniz?', 'Selim Bey’i en son ne zaman gördünüz?', { q: 'Yemeği kim getirdi?', gerek: { okundu: 'sp-balik' } }] },
      { baslik: 'Müzik', sorular: ['Selim Bey kendi kayıtlarını dinler miydi?', { q: 'Re5 tuşu o akşam çalışıyor muydu?', gerek: { okundu: 'sp-akort' } }, { q: 'Müzik setini kim kurdu?', gerek: { belge: 'sp-muzikseti' } }] }
    ],
    ece: [{ baslik: 'Ece', sorular: ['Kaçta çıktın?', 'Piyano nasıldı?', 'Sonatı kim yazdı?', { q: 'Defterini neden geri istedin?', gerek: { okundu: 'sp-ecedefter' } }] }],
    levent: [{ baslik: 'Levent', sorular: ['O gece neredeydiniz?', 'Ajans hesabı ne durumda?', { q: 'Zili çaldığınızda ne duydunuz?', gerek: { celiski: 'sp-c2' } }] }],
    gonul: [{ baslik: 'Gönül', sorular: ['O gece neredeydiniz?', 'Selim kayıtlarını dinler miydi?', { q: 'Sonatın kime ait olduğunu biliyor muydunuz?', gerek: { okundu: 'sp-ecedefter' } }] }],
    riza: [{ baslik: 'Rıza Usta', sorular: ['O gün piyanoda ne yaptınız?', 'Anahtar sizde mi?', { q: 'Re5 olmadan Gymnopédie çalınır mı?', gerek: { okundu: 'sp-nota' } }] }]
  });
  var SP_KONU = 'o akşam, yemek, piyano, Satie, müzik seti, sonat, para, diğer şüpheliler';

  S.ekle('ece', {
    ad: 'Ece', konuAdlari: SP_KONU,
    agirlar: ['sp-akort', 'sp-nota', 'sp-balik', 'sp-muzikseti', 'sp-nesrin2', 'sp-ecedefter', 'sp-gonul2', 'sp-komsu'],
    serbest: ['Bunu bilmiyorum. Bana hocamla o akşamı sorun.', '[Gözlem: Parmak uçlarıyla masaya hafifçe vuruyor, bir ritim tutar gibi.] Anlamadım.'],
    konular: [
      { id: 'selam', w: 0.6, k: K.selam, c: 'İyi günler. [Gözlem: Ellerini kucağına alıyor.]' },
      { id: 'kim', k: K.kim, c: 'Ece Kara. Konservatuvar son sınıf. Dört yıldır Selim hocanın öğrencisiyim.' },
      {
        id: 'aksam', k: k(K.aksam, K.cikis, ['kandilli', 'evden']), ifade: { id: 'e1b', t: 'Çıkarken hocam piyanoda Satie çalıyordu.' },
        c: function (x) {
          if (x.goster('sp-muzikseti') || x.celiski('sp-c4')) return 'Dokuz kırkta çıktım. Taksi kaydı var. [Gözlem: Gözü masadaki teknik rapora gidiyor, hemen başka yöne dönüyor.] Ne çaldığını... kapıdan pek ayırt edemedim.';
          return 'Sekizde yemek yedik, sonra çalıştık. Dokuz kırkta taksiyle çıktım. Çıkarken hocam piyanoda Satie çalıyordu, kapıdan duydum.';
        }
      },
      { id: 'yemek', k: SP.yemek, ifade: { id: 'e1a', t: 'Sekizde birlikte yemek yedik.' }, c: 'Sekizde. Hocam balıkçıdan levrek söyledi, misafire hep levrek ısmarlar.' },
      { id: 'taksi', k: SP.taksi, c: 'Dokuz otuz üç gibi çağırdım, kırk birde bindim. Bebek’te arkadaşlarla buluştum.' },
      {
        id: 'piyano', k: SP.piyano, ifade: function (x) { return (x.goster('sp-akort') || x.celiski('sp-c1')) ? null : { id: 'e1c', t: 'Dört el çaldık, her tuş tıkır tıkırdı.' }; },
        c: function (x) {
          if (x.goster('sp-akort') || x.celiski('sp-c1')) return 'Tamam, bir tuş susturulmuştu. Dört el çalmadık. Ben dinledim. [Gözlem: Parmaklarını yumruk yapıyor.]';
          return 'Gayet iyiydi. Birlikte dört el çaldık, her tuş tıkır tıkırdı. [Gözlem: Cevabı soru bitmeden veriyor.]';
        }
      },
      {
        id: 'satie', k: SP.satie, c: function (x) {
          if (x.goster('sp-akort') && (x.goster('sp-nota') || x.goster('sp-komsu'))) return 'Gymnopédie... Re olmadan... [Gözlem: Uzun bir sessizlik. Gözleri nota sayfasında, tek bir satırda.] Belki başka bir parça çalıyordu.';
          return 'Çıkarken hocam Satie çalıyordu. Gymnopédie, en sevdiği parça.';
        }
      },
      {
        id: 'kayit', k: SP.kayit, c: function (x) {
          if (x.goster('sp-muzikseti')) return '21.34... [Gözlem: Uzun bir sessizlik.] O saatte ben çıkmak üzereydim. Bir şey ayarlamadım. Avukatımı istiyorum.';
          return 'Hocam o cihazı hiç açmazdı. Kendi kayıtlarını dinlemekten nefret ederdi.';
        }
      },
      {
        id: 'sonat', k: SP.sonat, ifade: function (x) { return x.goster('sp-ecedefter') ? null : { id: 'e1e', t: 'Sonat hocamın en güzel eseri.' }; },
        c: function (x) {
          if (x.goster('sp-ecedefter') || x.goster('sp-gonul2')) return 'O sonatın ilk sayfaları benim. [Gözlem: Gözleri doluyor.] Defterimi istedim, vermedi.';
          return 'Hocamın en güzel eseri. Prömiyerde sayfa çevirecektim. [Gözlem: “Hocamın” derken dudakları geriliyor.]';
        }
      },
      { id: 'selim', k: SP.selim, ifade: { id: 'e1d', t: 'Her şeyimi ona borçluyum.' }, c: 'Benim hocamdı. “Her şeyini bana borçlusun” derdi. [Gözlem: Son cümleyi neredeyse fısıldıyor.]' },
      { id: 'metronom', k: SP.metronom, c: 'O metronom yüz yıllık. Hocam onu hiç elinden bırakmazdı. [Gözlem: “Metronom” kelimesinde gözlerini kapatıyor.]' },
      { id: 'komsu', k: SP.komsu, c: 'Nesrin Hanım mı? Duvar duvara oturuyorlar. Her şeyi duyar.' },
      { id: 'para', k: SP.para, c: 'Para işlerini Levent Bey bilir. Ben öğrenciyim, bana ders ücreti bile almazdı. [Gözlem: “Bile” derken sesi sertleşiyor.]' },
      { id: 'anahtar', k: SP.anahtar, c: 'Benim anahtarım yok. Zille girerdim. Çıkarken kapıyı çektim, kendiliğinden kilitlenir.' },
      { id: 'levent', w: 2, k: ['levent', 'menajer'], c: 'Levent Bey hocamın parasını yönetirdi. Son zamanlarda tartışıyorlardı.' },
      { id: 'gonul', w: 2, k: ['gonul', 'karisi', 'esi '], c: 'Gönül Hanım iyi bir insandır. Bursa’daydı sanırım.' },
      { id: 'riza', w: 2, k: ['riza', 'akortcu', 'usta'], c: 'Rıza Usta öğleden sonra gelmiş, ben geldiğimde çoktan gitmişti.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Levent Bey o gece oradaymış, değil mi? Para meselesi... Ben bilemem.' },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Uzun süre masaya bakıyor.] Defterimi geri istedim. Güldü. “Senin adını kim bilir ki?” dedi.',
            'Metronom elimin yanındaydı. Bir saniye... sadece bir saniye sürdü.',
            'Sonra müzik setini kurdum. Herkes onu geç saate kadar çalarken duysun diye. Re tuşunu unuttum. [Gözlem: Yüzünü ellerine gömüyor.]'
          ], 'Ben mi? Hocamı mı? [Gözlem: Elleri titriyor; sesi sabit.] Hayır.');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? '[Gözlem: Derin bir nefes alıyor.] Bazı şeyleri eksik söylemiş olabilirim.' : 'Yalan söylemiyorum.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukatımı istiyorum. Ama sorun, cevaplayabildiğimi cevaplarım.' }
    ],
    devam: { piyano: true, satie: true, sonat: true, katil: true, aksam: 'Bebek’te üç arkadaşımla oturdum, gece yarısına kadar.' },
    belge: {
      'sp-akort': 'Re5... [Gözlem: Fişi iki kez okuyor.] Bunu bilmiyordum.',
      'sp-nota': 'Hocamın notları. [Gözlem: Gözü “Re5” yazan satırda duruyor.]',
      'sp-muzikseti': '21.34... [Gözlem: Uzun bir sessizlik.] O saatte ben çıkmak üzereydim. Bir şey ayarlamadım.',
      'sp-ecedefter': 'Defterim! Nerede buldunuz? [Gözlem: Defteri göğsüne bastırmak ister gibi uzanıyor.] Bu benim sonatım.',
      'sp-guvenlik': 'Gördüğünüz gibi dokuz kırk birde çıktım.',
      'sp-balik': 'Yemek geldi, yedik. Ne var bunda?',
      'sp-komsu': '“O uzun Re tertemiz”... [Gözlem: Yüzünün rengi değişiyor.]',
      'sp-nesrin2': '[Gözlem: “Dokuz buçuk sularında” satırında okumayı bırakıyor.] Hocam prova yapıyordu.',
      'sp-levent2': 'Cızırtılı mı? Levent Bey ne duyduğunu bilmez.',
      'sp-otopsi': 'Yemekten bir buçuk saat sonra mı? [Gözlem: Parmaklarıyla masada bir şey sayıyor.]',
      'sp-gonul2': 'Gönül Hanım biliyormuş... [Gözlem: Dudakları titriyor.] Kimse bir şey demedi bana.',
      _: 'Bu belge bana bir şey söylemiyor.'
    }
  });

  S.ekle('levent', {
    ad: 'Levent', konuAdlari: SP_KONU,
    agirlar: ['sp-guvenlik', 'sp-ajans', 'sp-levent2'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Levent Soylu. Yirmi yıldır Selim’in menajeriyim. Sözleşmeler, turneler, para.' },
      {
        id: 'aksam', k: k(K.aksam, SP.gitmek), ifade: function (x) { return (x.goster('sp-guvenlik') || x.celiski('sp-c2')) ? null : { id: 'l1a', t: 'Kandilli’ye hiç gitmedim.' }; },
        c: function (x) {
          if (x.goster('sp-guvenlik') || x.celiski('sp-c2')) { x.isaretle('gitti'); return 'Tamam. On bire doğru gittim. Zili çaldım, açan olmadı. İçeriden Satie geliyordu; beni duymazdan geliyor sandım, biraz bekleyip döndüm.'; }
          return 'Nişantaşı’ndaydım. Kandilli’ye gitmedim. [Gözlem: Kol saatine bakıyor.]';
        }
      },
      {
        id: 'para', k: SP.para, ifade: function (x) { return (x.goster('sp-ajans') || x.celiski('sp-c2')) ? null : { id: 'l1c', t: 'Para işlerinde her şey kayıtlı.' }; },
        c: function (x) {
          if (x.goster('sp-ajans') || x.goster('sp-levent2') || x.celiski('sp-c2')) return 'Tamam. “Organizasyon gideri” diye para çektim, borçlarım vardı. Selim fark etmişti, o gece bunu konuşacaktık. Ama onu öldürmedim; kapıyı bile açmadı.';
          return 'Her şey kayıtlı. Muhasebeciyle görüşün.';
        }
      },
      {
        id: 'muzik', w: 1.2, k: k(SP.satie, SP.kayit, ['piyano', 'sesi', 'ses ']), c: function (x) {
          if (x.bayrak('gitti') || x.goster('sp-guvenlik') || x.celiski('sp-c2')) return 'Garip bir sesti. Cızırtılı, eski bir kayıt gibi. Bir ara biri öksürdü. Selim yalnız yaşar; kim öksürdü?';
          return 'Ben müzikten anlamam, sözleşmeden anlarım.';
        }
      },
      { id: 'selim', k: SP.selim, ifade: { id: 'l1b', t: 'Aramız iyiydi.' }, c: 'Dahi bir piyanist, berbat bir iş adamıydı. Aramız iyiydi.' },
      { id: 'ece', w: 2, k: ['ece', 'ogrenci'], c: 'Selim’in gözdesi. Son haftalarda aralarında bir soğukluk vardı, bir defter meselesi galiba.' },
      { id: 'gonul', w: 2, k: ['gonul', 'karisi', 'esi '], c: 'Gönül Hanım Selim’i çoktan bırakmıştı. Kâğıt üstünde evliydiler.' },
      { id: 'riza', w: 2, k: ['riza', 'akortcu', 'usta'], c: 'Rıza Usta mı? Yaşlı, iyi adam. Evin anahtarı ondadır, herkes bilir.' },
      { id: 'sonat', k: SP.sonat, c: 'Prömiyerin biletleri tükendi. Kimin bestesi olduğunu ben sormadım.' },
      { id: 'anahtar', k: SP.anahtar, c: 'Benim anahtarım yok. Olsaydı o gece içeri girer, yüzüne söylerdim.' },
      { id: 'metronom', k: SP.metronom, c: 'O bronz metronom mu? Selim’in en sevdiği eşyası. Konserlere bile götürürdü.' },
      { id: 'yemek', k: SP.yemek, c: 'Yemek mi? Ben akşam Nişantaşı’nda bir şey atıştırdım. Selim’in kimle yediğini bilmem.' },
      { id: 'komsu', k: SP.komsu, c: 'Komşu kadın mı? Beni görmüş, değil mi? Arabayı görmüştür.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Anahtarı olan birine bakın. Ben kapıdan içeri bile giremedim.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Selim ölünce bana kimse para kazandırmayacak Komiser. Ölüsü bana dirisinden pahalı.' },
      { id: 'yalan', k: K.yalan, c: function (x) { return (x.bayrak('gitti') || x.goster('sp-guvenlik')) ? 'Kandilli konusunda yalan söyledim, evet. Korktum.' : 'Menajerim ben; yalan değil, pazarlık yaparım.'; } }
    ],
    devam: { aksam: 'Kapının önünde birkaç dakika durdum. Işık yanıyordu ama perde kapalıydı.', para: true, muzik: true },
    belge: {
      'sp-guvenlik': 'Plakam... [Gözlem: Omuzları düşüyor.] Evet, gittim. Zili çaldım, açan olmadı.',
      'sp-ajans': 'Bunu da buldunuz demek. Borçlarım vardı. Geri koyacaktım.',
      'sp-komsu': 'Arabayı o kadın görmüş. Evet, bendim.',
      'sp-muzikseti': 'Kayıt mıymış? [Gözlem: Raporu bırakıp arkasına yaslanıyor.] Ben de onu içeride sanıp zile basmışım.',
      _: 'Bu kâğıt bana ne anlatıyor, bilmiyorum.'
    }
  });

  S.ekle('gonul', {
    ad: 'Gönül', konuAdlari: SP_KONU,
    agirlar: ['sp-ecedefter', 'sp-gonul2'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Gönül Ateş. Selim’le otuz yıllık evliyiz. Yani evliydik.' },
      { id: 'aksam', k: k(K.aksam, SP.alibi, SP.gitmek), ifade: { id: 'g1a', t: 'Bursa’da kız kardeşimdeydim.' }, c: 'Bursa’da kız kardeşim Nevin’deydim, iki gündür. Telefonla arayın.' },
      { id: 'selim', k: SP.selim, c: 'Dahi bir adamdı. Bencil bir dahi.' },
      {
        id: 'sonat', k: SP.sonat, ifade: function (x) { return (x.goster('sp-ecedefter') || x.celiski('sp-c3')) ? null : { id: 'g1b', t: 'Sonatı Selim kendisi yazdı.' }; },
        c: function (x) {
          if (x.goster('sp-ecedefter') || x.celiski('sp-c3')) return 'Biliyordum. Selim bana söyledi: “Ece’nin defterinden aldım. O çocuk benim sayemde var, kimse bilmez.”';
          return 'Selim onu kendisi yazdı. Aylardır uğraşıyordu. [Gözlem: “Kendisi” kelimesini vurgulayarak söylüyor.]';
        }
      },
      { id: 'kayit', k: k(SP.kayit, SP.satie), ifade: { id: 'g1c', t: 'Selim kendi kayıtlarını hiç dinlemezdi.' }, c: 'Selim kendi kayıtlarını hiç dinlemezdi. “Ölü bir adamın sesi gibi” derdi. O cihazı o açmaz.' },
      { id: 'para', k: k(SP.para, K.miras), ifade: { id: 'g1d', t: 'Ev benim adıma; Selim’in borcu vardı.' }, c: 'Ev benim adıma zaten. Selim’in parası değil, borcu vardı.' },
      {
        id: 'ece', w: 2, k: ['ece', 'ogrenci'], c: function (x) {
          if (x.goster('sp-ecedefter') || x.celiski('sp-c3')) return 'Geçen hafta beni aradı, ağlıyordu. Defterini istiyordu. Ben karışmadım. [Gözlem: Çenesi kasılıyor.]';
          return 'Çok yetenekli bir kız.';
        }
      },
      { id: 'levent', w: 2, k: ['levent', 'menajer'], c: 'Levent Selim’in parasını yer, herkes bilir.' },
      { id: 'riza', w: 2, k: ['riza', 'akortcu', 'usta'], c: 'Rıza Usta yirmi yıldır bu evin akortçusu. Anahtarı da var.' },
      { id: 'piyano', k: SP.piyano, c: 'Piyanoya ben dokunmam. Rıza Usta bakar. Selim o tuşlara benden çok dokunurdu.' },
      { id: 'metronom', k: SP.metronom, c: 'Annesinden kalmaydı o metronom. Masadan hiç kaldırmazdı.' },
      { id: 'komsu', k: SP.komsu, c: 'Nesrin Hanım iyi kadındır. Selim’in her notasını duyar, sabah bana anlatırdı.' },
      { id: 'anahtar', k: SP.anahtar, c: 'Anahtar bende, Hacer’de, Rıza Usta’da var. Selim’in kendisinde de.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Levent. Parası olan adamın etrafında hep bir Levent olur.' },
      { id: 'katil', k: K.katil, c: 'Bursa’daydım Komiser. Kız kardeşime sorun.' }
    ],
    devam: { sonat: 'Ece’ye bunu söylemedim. Söyleseydim belki...', ece: true, kayit: 'Otuz yılda bir kez bile kendi kaydını açtığını görmedim.' },
    belge: {
      'sp-ecedefter': 'Demek defter buymuş. [Gözlem: Sayfaları çevirmeden ilk satıra bakıyor.] Selim bana anlatmıştı.',
      'sp-muzikseti': 'Selim bu cihazın zamanlayıcısını kurmayı bilmezdi bile.',
      'sp-ajans': 'Levent... Söylemiştim.',
      _: 'Bunun bana ne ilgisi var?'
    }
  });

  S.ekle('riza', {
    ad: 'Rıza Usta', konuAdlari: SP_KONU,
    agirlar: ['sp-akort', 'sp-hacer'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Kırk yıllık akortçuyum. Selim Bey’in piyanosuna yirmi yıldır ben bakarım.' },
      {
        id: 'satie', k: SP.satie, c: function (x) {
          if (x.goster('sp-komsu') || x.goster('sp-nesrin2')) return 'Komşu o Re’yi tertemiz duyduysa, Komiserim, o gece o Re’yi o piyano vermedi. Keçeyi ben koydum.';
          if (x.goster('sp-nota')) return 'Notada yazıyor işte: cümle Re5’e varır. O tuş bende sessiz.';
          return 'Gymnopédie mi? Güzel parçadır. Selim Bey çok çalardı.';
        }
      },
      { id: 'piyano', k: SP.piyano, ifade: { id: 'r1a', t: 'Re5’in çekici kırıktı, keçeyle susturdum.' }, c: 'Re5’in çekici kırıktı, keçeyle susturdum. O tuş ses vermez, istesen de çalamazsın. Parçası pazartesi gelecekti.' },
      { id: 'aksam', k: k(K.aksam, SP.alibi, SP.gitmek), ifade: { id: 'r1b', t: 'O gece torunumun sünnet düğünündeydim.' }, c: 'Beş yirmide çıktım. Akşam Üsküdar’da torunumun sünnet düğünündeydim, gece bire kadar. Yüz kişi gördü, fotoğraflar var.' },
      { id: 'anahtar', k: K.anahtar, c: 'Anahtar bende, saklamadım. Yirmi yıldır akort için bende durur. [Gözlem: Ellerini dizlerinin arasına sokuyor.]' },
      { id: 'komsu', k: SP.komsu, c: 'Nesrin Hanım’ın kulağı keskindir, koro şefiydi. Ne duyduysa doğrudur.' },
      { id: 'kayit', k: SP.kayit, c: 'Ben teknolojiden anlamam. Ama Selim Bey o cihazı açmazdı, tozlanırdı.' },
      { id: 'ece', w: 2, k: ['ece', 'ogrenci'], c: 'Ece Hanım çok iyi çalar. Akşam gelecekti, ben çıkarken.' },
      { id: 'levent', w: 2, k: ['levent', 'menajer'], c: 'Menajer beyi pek tanımam. Selim Bey ondan şikâyet ederdi.' },
      { id: 'gonul', w: 2, k: ['gonul', 'karisi', 'esi '], c: 'Gönül Hanım bu evde pek durmazdı son yıllarda.' },
      { id: 'metronom', k: SP.metronom, c: 'Metronomu ben de bilirim, eski bir Alman malı. Akorttan sonra hep onu kurar, bir tur dinlerdi.' },
      { id: 'sonat', k: SP.sonat, c: 'Yeni bir sonat yazıyormuş. Ben notadan anlarım ama besteden anlamam.' },
      { id: 'selim', k: SP.selim, c: 'Titiz adamdı. Akortta tek bir sentin kaymasına kızardı.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Bilmem Komiserim. Ben piyanoyu bilirim, insanları değil.' },
      { id: 'katil', k: K.katil, c: 'Allah korusun. O piyanoyu çocuğum gibi severim, sahibini de.' }
    ],
    devam: { satie: true, piyano: 'Keçeyi ben koydum. Olay yeri fotoğrafına bakın, yerinde mi?', anahtar: 'Düğün fotoğraflarını getiririm, saat yazıyor üstlerinde.' },
    belge: {
      'sp-akort': 'Benim fişim, imzası Selim Bey’in. Re5 sessiz, yazdığım gibi.',
      'sp-nota': 'Bakın, Selim Bey de yazmış: Re5. O gece o tuştan ses çıkmaz.',
      'sp-komsu': '“O uzun Re her seferinde tertemiz çıktı” mı demiş? [Gözlem: Kaşlarını çatıyor.] Olamaz.',
      'sp-hacer': 'Hacer Hanım söylemiş, evet, anahtar bende. Ben de saklamadım.',
      _: 'Ben bu kâğıtlardan anlamam Komiserim.'
    }
  });
})();
