/* Dosya: uc-anlati. Dava verisi ve şüphelilerin sorgu profilleri. */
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

  var KROKI = [
    { t: 'kutu', x: 60, y: 40, w: 680, h: 420, renk: 'acik' },
    { t: 'kutu', x: 80, y: 60, w: 640, h: 380, renk: 'beyaz' },
    { t: 'yazi', x: 300, y: 36, yazi: 'KARINCALI ORMAN KULÜBESİ, KROKİ (ek-1)', boy: 12, renk: 'koyu' },
    { t: 'kutu', x: 90, y: 90, w: 70, h: 70, renk: 'koyu', yazi: 'soba', boy: 11 },
    { t: 'kutu', x: 340, y: 210, w: 140, h: 80, renk: 'ahsap', yazi: 'masa', boy: 12 },
    { t: 'kutu', x: 90, y: 330, w: 120, h: 80, renk: 'orta', yazi: 'karyola', boy: 11 },
    { t: 'kutu', x: 570, y: 330, w: 100, h: 70, renk: 'ahsap', yazi: 'sandık', boy: 11 },
    { t: 'kutu', x: 630, y: 80, w: 70, h: 20, renk: 'orta' },
    { t: 'cizgi', x1: 720, y1: 250, x2: 720, y2: 340, kalin: 6, renk: 'kirmizi' },
    { t: 'nokta', id: 'n-soba', x: 125, y: 125, ad: 'Soba' },
    { t: 'nokta', id: 'n-masa', x: 410, y: 250, ad: 'Masa' },
    { t: 'nokta', id: 'n-kilif', x: 665, y: 90, ad: 'Duvardaki kılıf' },
    { t: 'nokta', id: 'n-yatak', x: 150, y: 370, ad: 'Karyola' },
    { t: 'nokta', id: 'n-sandik', x: 620, y: 365, ad: 'Sandık' },
    { t: 'nokta', id: 'n-kapi', x: 720, y: 295, ad: 'Kapı' },
    { t: 'nokta', id: 'n-pencere', x: 400, y: 65, ad: 'Pencere' }
  ];

  window.DAVALAR = window.DAVALAR || [];
  window.DAVALAR.push({
    id: 'uc-anlati', zorluk: 3,
    no: 'Dosya 1977/0612',
    baslik: 'Üç Anlatı',
    yer: 'Karıncalı, Zeytinli, Edremit, Balıkesir (İstanbul’a devredildi)',
    brifing: [
      '11 Haziran 1977 Cumartesi gecesi Kazdağı’nın Zeytinli yamacındaki Karıncalı orman kulübesinde, Orman Mühendisi Kemalettin Arıkan (47) göğsünden tek kurşunla öldü. Ertesi sabah 06.40’ta işletmenin şoförü onu masanın başında buldu; yanındaki yerde kendi tabancası duruyordu. İlk akşam kulübenin çevresinde dört kişi vardı ve üçü ifadesinde anlattı: müteahhit, bekçi ve bir yayla kadını. Üç ifade, aynı saatler için üç ayrı hikâye çıkardı.',
      'Kayıtlarda “intihar mı, cinayet mi” sorusu aylarca tartışıldı. Müteahhit İstanbul’da oturduğundan dosya İstanbul’a devredildi; tanıklar dağıldı, delil birleşmedi, dosya faili meçhul kaldı. Ölenin cebinden çıkan, postalanmamış bir mektup ise yıllar sonra arşiv rafında okunmadan kaldı.',
      'Üç anlatı bir olayı anlatıyor; dördüncüsü, ölenin kendisinin anlattığı.'
    ],
    supheliler: [
      { id: 'ua-selami', ad: 'Selami Ünsal', rol: '50, kereste müteahhidi; Kazdağı kesim ihalesinin sahibi.' },
      { id: 'ua-rasim', ad: 'Rasim Tosun', rol: '52, Karıncalı bölgesinin orman muhafaza memuru.' },
      { id: 'ua-fadime', ad: 'Fadime Aslan', rol: '39, yaylada hayvan otlatan Yörük kadını.' },
      { id: 'ua-ahmet', ad: 'Ahmet Fikri Doğan', rol: '25, orman fakültesi stajyeri; ölenin yanında staj yapıyordu.' }
    ],
    belgeler: [
      {
        id: 'ua-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri tutanağı',
        alanlar: [['Tarih', '12 Haziran 1977 Pazar, 08.30'], ['Yer', 'Kazdağı, Karıncalı orman kulübesi (Zeytinli köyünün 7 km yukarısı)'], ['Düzenleyen', 'Jandarma Başçavuş Sabit Orhan, Edremit']],
        metin: [
          'Orman mühendisi Kemalettin Arıkan (47), kulübenin içinde masanın başında, sandalyede, öne doğru düşmüş bulunmuştur. Göğsünün sol yanında tek kurşun girişi vardır. Kol saati camı çatlak, 21.34’te durmuştur. Cesedi 06.40’ta işletmenin şoförü Hamit Turan bulmuştur.',
          'Ölenin ruhsatlı Browning 7.65 mm tabancası, masanın altında, yerde bulunmuştur. Kovan kulübenin içindedir. Duvardaki kılıf kancadadır. Mühendisin zimmetli Mobylette’i kulübe önünde bulunamamış, aranmaktadır.',
          'Masada iki bardak çay, boş bir bakır yoğurt kabı ve iki kaşık vardır. Sobada yarı yanmış defter sayfaları bulunmuştur. Kapı ve pencerelerde zorlama izi yoktur. Cesedin ceketine sonradan bakılacaktır.',
          'Yayladaki çadırlardan Veli Aslan (11), Fadime Aslan’ın akşam 20.50’den sabaha kadar çadırdan çıkmadığını söylemiştir. Kulübeye en yakın ev, Rasim Tosun’un bekçi kulübesidir (üç yüz metre aşağıda).',
          'Ekler: Ek-1 kulübe krokisi, Ek-2 otopsi raporu, Ek-4 devriye defteri sureti, Ek-5 kesim sayım özeti. Ek-3 dosyada yoktur.'
        ]
      },
      {
        id: 'ua-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Otopsi raporu',
        alanlar: [['Tarih', '13 Haziran 1977'], ['Kurum', 'Balıkesir Devlet Hastanesi, adli tabip'], ['Maktul', 'Kemalettin Arıkan']],
        metin: [
          'Ölüm nedeni, sol göğse giren tek kurşunun kalbi parçalamasıdır. Giriş yarasında yanık ve barut tozlanması yoktur; atış en az bir buçuk iki metre uzaktan yapılmıştır.',
          'Midede yoğurt, ekmek ve çay vardır; son yemekten bir saat sonra ölmüştür. Ölüm saati 21.15–22.00 arasındadır; saat 21.34’te durmuştur.',
          'Sağ elde ve kolda barut kalıntısı bulunmamıştır.'
        ]
      },
      {
        id: 'ua-envanter', grup: 'Olay yeri', tur: 'fis', ad: 'Kulübe eşya envanteri',
        satirlar: [
          'KARINCALI KULÜBESİ, 12 Haziran 1977, Jandarma envanter listesi.',
          'Masa: 2 çay bardağı (biri yarım), boş bakır yoğurt kabı, 2 kaşık, gaz lambası (söndürülmüş).',
          'Duvar: boş tabanca kılıfı (kancada). Masa altı: Browning 7.65, sap sağa dönük.',
          'Soba: yarı yanmış, ciltli bir defterin sayfaları; kapak kenarında “Sayım defteri” yazısı okunuyor.',
          'Ceket: sandalye arkasında; cüzdan, 410 lira, nüfus cüzdanı.',
          'Karyola: düzgün; Mühendis o gece yatmamış.'
        ]
      },
      {
        id: 'ua-sayim', grup: 'Kayıtlar', tur: 'tablo', ad: 'Karıncalı 7. bölme kesim ve sayım özeti',
        aciklama: 'Orman İşletme Şefliği’nin dosyasından. Rakamlar metreküptür; farklı kaynaklardan derlenmiştir.',
        sutunlar: ['Kaynak', 'Tarih', 'Kesilmiş kütük (m³)', 'Not'],
        satirlar: [
          ['Kesim ruhsatı (ihale şartnamesi)', '1 Mart 1977', '3.100', 'Selami Ünsal’a verilmiş izin'],
          ['Stajyer A. F. Doğan’ın sayım defteri', 'Mayıs 1977', '3.180', 'Bölme bölme yazılmış'],
          ['Muhafaza memuru R. Tosun’un aylık raporu', 'Mayıs 1977', '“Fazla kesim görülmedi”', ''],
          ['Mühendis K. Arıkan’ın kütük sayımı', '11 Haziran 1977, öğleden sonra', '5.040', 'Kendi el yazısı, kâğıt cepte bulundu; fark 1.860 m³']
        ]
      },
      {
        id: 'ua-devriye', grup: 'Kayıtlar', tur: 'tablo', ad: 'Edremit Jandarma devriye defteri, 11–12 Haziran',
        aciklama: 'Devriye erleri, yol üzerinde gördüklerini saat ve yerle birlikte deftere yazar.',
        sutunlar: ['Saat', 'Yer', 'Not'],
        satirlar: [
          ['21.10', 'Zeytinli girişi', 'Köy kahvesi kapanmak üzere; üç kişi oturuyor.'],
          ['22.30', 'Zeytinli çıkışı, Karıncalı yolu', 'Yürüyerek yukarı çıkan bir kişi; sarhoş görünüyor. Sorulunca “Orman muhafaza memuru Rasim Tosun’um, kahveden geliyorum, mühendise çay götüreceğim” dedi.'],
          ['23.45', 'Altınoluk girişi', 'Olağan dışı bir şey yok.']
        ]
      },
      {
        id: 'ua-defter', grup: 'Kayıtlar', tur: 'bulmaca', tip: 'sezar', mod: 'kaydir', kaydir: 3, ad: 'Land Rover’ın torpido gözündeki şifreli defter',
        aciklama: 'Selami Ünsal’ın aracında, torpido gözünde küçük bir cep defteri bulundu. Yazılar anlamsız harflerden oluşuyor; kapağın içine kurşun kalemle “3” yazılmış. Harfler üçer kaydırılmış olabilir. Çarkı çevirip okunur hâle getir.',
        sifreli: 'PLUÇP AĞ ÖÇBKU TÇULÖ BLTÖLÜĞT DLP JÇCLTÇP ÇJÖĞV RP LNL DLP UÇBKÖ GĞHVĞTL',
        cevap: 'NİSAN VE MAYIS RASİM YİRMİŞER BİN HAZİRAN AHMET ON İKİ BİN SAYIM DEFTERİ',
        acar: ['ua-rusvet'],
        basari: 'Defterin çözümü tutuyor: Nisan ve Mayıs’ta yirmişer bin, Haziran’da on iki bin, “sayım defteri”. Jandarma Kriminal defterin çözümünü dosyaya ekledi.'
      },
      {
        id: 'ua-rusvet', grup: 'Kayıtlar', tur: 'rapor', ad: 'Şifreli cep defterinin çözümü', kilitli: true,
        alanlar: [['Tarih', '4 Temmuz 1977'], ['Kurum', 'Edremit Jandarma Komutanlığı'], ['Konu', 'Selami Ünsal’ın aracından çıkan defter']],
        metin: [
          'Defter, harfleri üç kaydırılmış bir yazıyla tutulmuştur. Çözülen satır: “Nisan ve Mayıs Rasim yirmişer bin; Haziran Ahmet on iki bin; sayım defteri.”',
          'Satırın Rasim Tosun’a Nisan ve Mayıs’ta yirmişer bin lira, “Ahmet” adlı bir kişiye Haziran’da on iki bin lira ödendiğini, ödemenin “sayım defteri” karşılığı olduğunu gösterdiği değerlendirilmiştir.',
          'Defterde başka bir kayıt yoktur. “Ahmet” kişisinin kimliği belirtilmemiştir; bölgedeki Ahmet adlı kişilerden biri stajyerdir.'
        ]
      },
      {
        id: 'ua-ozet', grup: 'Tanıklar', tur: 'bulmaca', tip: 'isaretle', mod: 'metin', ad: 'Dört anlatı yan yana',
        aciklama: 'Jandarma, dört kişinin ifadesini aynı sayfada özetledi. Yan yana okuyunca birbirini tutmayan ayrıntılar ortaya çıkıyor: biri duyması gereken sesi duymamış, biri döndüğünü söylememiş, biri bir şeyi başka yerde görmüş. Tutmayan sözcükleri bul; Savcılık, yolu denetleyen bariyerin defterini bu farklar üzerine istedi.',
        metin: [
          'Rasim: Selami Bey sekize on kala ayrıldı. Ben sekizde bekçi kulübeme çekildim, sabaha kadar çıkmadım. Gece silah sesi duymadım, rüzgâr vardı. Sabah mühendisi masada ölü buldum.',
          'Selami: Sekize on kala ayrıldım ve bir daha dönmedim. Kampa gidip yattım. Kulübede mühendis, Rasim ve stajyer vardı, hepsi sağdı.',
          'Fadime: Dokuza yirmi kala yoğurdu mühendisin eline verdim. Rasim’in kulübesinde ışık yoktu. Dokuz buçuk civarı yoldan aşağı inen bir araba gördüm, sonra bir silah sesi geldi; sonra yukarıdan bir motor sesi indi.',
          'Ahmet: Mühendis beni yedide Altınoluk’a gönderdi. Motosikleti ona bıraktım, yürüyerek indim; pansiyona gece yattım.'
        ],
        hedefler: [
          { id: 'h-duymadim', paragraf: 0, kelime: 'duymadım', t: 'Rasim, üç yüz metre ötede silah sesini duymamış; Fadime ise kilometrelerce uzaktan duymuş' },
          { id: 'h-donmedim', paragraf: 1, kelime: 'dönmedim', t: 'Selami dönmediğini söylüyor; Fadime yoldan aşağı inen bir araba görmüş' },
          { id: 'h-isik', paragraf: 2, kelime: 'ışık', t: 'Fadime Rasim’in kulübesinde ışık olmadığını söylüyor; Rasim içeride yattığını söylüyor' },
          { id: 'h-yedide', paragraf: 3, kelime: 'yedide', t: 'Ahmet yedide ayrıldığını söylüyor; Rasim ve Selami onu kulübede görüyor' },
          { id: 'h-motor', paragraf: 2, kelime: 'motor', t: 'Fadime silahtan sonra bir motor sesi duymuş; Ahmet motosikleti kulübede bıraktığını söylüyor' }
        ],
        gerekli: 4,
        acar: ['ua-bariyer'],
        basari: 'Dört anlatı tutmuyor: sesler, saatler ve aracın yönü uyuşmuyor. Savcılık, Karıncalı yolunun tek geçidi olan Orman Yolu bariyerinin defterini istedi; defter dosyaya girdi.'
      },
      {
        id: 'ua-bariyer', grup: 'Kayıtlar', tur: 'tablo', ad: 'Orman Yolu bariyeri geçiş defteri, 11 Haziran', kilitli: true,
        aciklama: 'Zeytinli çıkışındaki bariyerin bekçisi Cabbar Dalgıç, geçen her motorlu aracı saat ve yönle deftere yazar. Bariyer, kulübeden dört kilometre aşağıdadır; yukarı çıkan tek yoldur.',
        sutunlar: ['Saat', 'Araç', 'Yön', 'Not'],
        satirlar: [
          ['18.50', 'Land Rover (S. Ünsal)', 'yukarı', '“Mühendisle konuşacağım.”'],
          ['20.05', 'Land Rover (S. Ünsal)', 'aşağı', 'Yüzü asık.'],
          ['21.00', 'Land Rover (S. Ünsal)', 'yukarı', '“Bir şey unuttum.”'],
          ['21.31', 'Land Rover (S. Ünsal)', 'aşağı', 'Konuşmadı.'],
          ['21.47', 'Mobylette (Orman İşletmesi)', 'aşağı', 'Kask takılı, el kaldırdı; “Mühendis Bey sandım, ışığı gözüme tuttu.”'],
          ['06.35', 'Orman İşletmesi jipi (H. Turan)', 'yukarı', 'İşletme şoförü.']
        ]
      },
      {
        id: 'ua-kroki', grup: 'Olay yeri', tur: 'bulmaca', tip: 'isaretle', mod: 'plan', ad: 'Kulübe krokisi: yerinde olmayan üç şey',
        aciklama: 'Jandarmanın kulübe krokisi ve envanter listesi elinde. Kroki üzerindeki noktalardan üçü ölüm gecesinin hikâyesini taşıyor: yarım bırakılmış, yakılmak istenmiş bir iş; iki kişilik bir sofra; olması gereken yerde olmayan, ama başka yerde duran bir şey. Üçünü işaretle.',
        sahne: KROKI,
        hedefler: [
          { id: 'soba', nokta: 'n-soba', t: 'Soba: sayım defteri yakılmaya çalışılmış, yarım yanmış' },
          { id: 'masa', nokta: 'n-masa', t: 'Masa: iki bardak çay, iki kaşık: ölenle birlikte biri yemek yemiş' },
          { id: 'kilif', nokta: 'n-kilif', t: 'Duvardaki kılıf: boş ve kansız; tabanca masa altında. Atan, tabancayı oradan almış' }
        ],
        acar: ['ua-balistik'],
        basari: 'Üç iz tutuyor: yakılmaya çalışılan defter, iki kişilik sofra, boş kılıf. Tabanca ve kovan ayrıntılı balistik incelemeye gönderildi.'
      },
      {
        id: 'ua-balistik', grup: 'Olay yeri', tur: 'rapor', ad: 'Balistik ve parmak izi raporu', kilitli: true,
        alanlar: [['Tarih', '28 Haziran 1977'], ['Kurum', 'İzmir Kriminal Polis Laboratuvarı'], ['Konu', 'Tabanca, kovan, kılıf, giysi']],
        metin: [
          'Kovan 7.65 mm Browning’dir; tabanca ölenin kendi ruhsatlı silahıdır. Silah normalde kapı yanındaki kılıfta asılı durur. Kılıf boştur ve kanlanmamıştır.',
          'Tabancanın sapı ve tetik koruyucusu bezle silinmiştir; hiçbir parmak izi yoktur. Ölenin sağ elinde ve kolunda barut kalıntısı bulunmamıştır.',
          'Atış, ölenin karşısından, tahmini 1,8–2 metre mesafeden, ayakta duran birinden yapılmıştır; giysilerde yanık ve tozlanma yoktur. Kendi eliyle atış ihtimali ortadan kalkmıştır.',
          'Kapı ve pencerelerde zorlama yoktur; atıcı, tabancanın kılıfta durduğunu bilen ve kulübeye rahatça girip çıkabilen biridir.'
        ]
      },
      {
        id: 'ua-mektup', grup: 'Olay yeri', tur: 'rapor', ad: 'Cebinden çıkan postalanmamış mektup', kilitli: true,
        alanlar: [['Tarih', '12 Haziran 1977 (yazılış), laboratuvar çözümü 20 Haziran'], ['Kurum', 'Edremit Jandarma Komutanlığı'], ['Konu', 'Ceket astarındaki dikişli cepten çıkan kâğıt']],
        metin: [
          'Kâğıt, ceketin sol astarındaki dikişli cepten, ceset muayenesinin ikinci gününde çıkarılmıştır; terden ıslanmış, kurutulmuştur. Ölenin el yazısıdır; eşi Nazmiye Arıkan’a hitap eder.',
          'Nazmiye’m, Cumartesi akşamı, saat 21.15. Kulübedeyim. Selami az önce ikinci kez geldi; gene para uzattı, gene reddettim. Pazartesi tutanak Edremit’e gidiyor: yedinci bölmede 5.040 metreküp kütük var, ruhsat 3.100.',
          'Rasim aşağı, köy kahvesine indi; yarım aydır gözü kapalı bakıyor, Selami’nin adamı olmuş. Ona güvenmiyorum.',
          'Ahmet yanımda; çocuk korkmuş. Fadime yoğurt getirdi, Ahmet kapıdan aldı, birlikte yedik. Yarın sayımı baştan, onun defteriyle birlikte yapacağız; defterdeki rakamlar bana Rasim’in telkini gibi geliyor, Ahmet’e güvenim tam.',
          'Selami’den, Rasim’den korkuyorum. Bana bir şey olursa çocuklara bunu anlat. Yarın akşam dönüyorum. Seni çok özledim. K.'
        ]
      },
      {
        id: 'ua-pansiyon', grup: 'Kayıtlar', tur: 'tablo', ad: 'Altınoluk Yuvam Pansiyon yatak defteri, 11 Haziran', kilitli: true,
        aciklama: 'Pansiyonun gece bekçisi Neşe, odaya geçen her misafirin saatini ve anahtar teslimini deftere yazar.',
        sutunlar: ['Oda', 'Ad', 'Geliş', 'Ayrılış', 'Not'],
        satirlar: [
          ['3', 'A. Fikri Doğan (stajyer)', '22.15', '12 Haziran 06.20', 'Çamurlu ayakkabıyla geldi; motosikleti bahçeye çekti, “mühendisin, bana bıraktı” dedi. Sabah motoru bırakıp yürüyerek ayrıldı.'],
          ['5', 'T. Kılıç (tüccar)', '20.30', '12 Haziran 08.00', 'Olağan.']
        ]
      },
      {
        id: 'ua-selami1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Selami Ünsal', kisi: 'Selami Ünsal',
        satirlar: [
          { k: 'C', id: 'ua-sl1a', t: 'Saat 19.00’da kulübeye geldim, 19.50’de ayrıldım; bir daha dönmedim. Kampa gidip yattım.' },
          { k: 'C', id: 'ua-sl1b', t: 'Kulübede mühendis, Rasim ve stajyer vardı; ben ayrılırken hepsi sağdı.' },
          { k: 'C', id: 'ua-sl1c', t: 'Mühendisle aramızda kesim ruhsatının süresi konuşuldu; para meselesi geçmedi.' },
          { k: 'G', t: 'Pipo kutusunu açıp kapatıyor; sorulardan önce nefes alıyor.' }
        ]
      },
      {
        id: 'ua-rasim1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Rasim Tosun', kisi: 'Rasim Tosun',
        satirlar: [
          { k: 'C', id: 'ua-rs1a', t: 'Selami Bey gittikten sonra saat sekizde bekçi kulübeme çekildim, sabaha kadar çıkmadım.' },
          { k: 'C', id: 'ua-rs1b', t: 'O gece silah sesi duymadım; kulübem mühendisinkinden üç yüz metre ötededir, rüzgâr vardı.' },
          { k: 'C', id: 'ua-rs1c', t: 'Rüşvet, para; bunlar iftiradır. Ben devletin maaşıyla geçinirim.' },
          { k: 'G', t: 'Kasketini ellerinde çeviriyor; ağzında alkol kokusu yok, ama gözleri kızarık.' }
        ]
      },
      {
        id: 'ua-fadime1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Fadime Aslan', kisi: 'Fadime Aslan',
        satirlar: [
          { k: 'C', id: 'ua-fd1a', t: 'Akşam 20.40’ta yoğurdu mühendisin eline verdim; kapıdan kendisi aldı, “sağ ol Fadime Bacı” dedi.' },
          { k: 'C', id: 'ua-fd1b', t: 'Çadıra dönüp sabaha kadar çıkmadım.' },
          { k: 'C', id: 'ua-fd1c', t: '21.30 sularında yayladan, yoldan aşağı inen bir arabanın farlarını gördüm; ardından bir silah sesi duydum, avcı sandım.' },
          { k: 'G', t: 'Yazmasını çenesine çekiyor; Türkçeyi yavaş ve dikkatle konuşuyor.' }
        ]
      },
      {
        id: 'ua-ahmet1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Ahmet Fikri Doğan', kisi: 'Ahmet Fikri Doğan',
        satirlar: [
          { k: 'C', id: 'ua-ah1a', t: 'Mühendis beni akşam yedide Altınoluk’a gönderdi; yürüyerek indim, pansiyona 22.00 gibi vardım ve yattım.' },
          { k: 'C', id: 'ua-ah1b', t: 'Mühendisin motosikletini kulübede bıraktım; ben yürüdüm.' },
          { k: 'C', id: 'ua-ah1c', t: 'Mühendis bana babalık ederdi; ona kıyılacağını hayal bile edemem.' },
          { k: 'G', t: 'Gözlüğünü çıkarıp siliyor; konuşurken avuçlarına bakıyor.' }
        ]
      },
      {
        id: 'ua-selami2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Selami Ünsal (2)', kisi: 'Selami Ünsal', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ua-sl2a', t: '21.00’de geri döndüm; ikinci kez altmış bin lira uzattım, mühendis yine kabul etmedi. Kulübede mühendisle stajyer Ahmet vardı; masada yoğurt kabı duruyordu. 21.25’te çıktım.' },
          { k: 'C', id: 'ua-sl2b', t: 'Rasim’e Nisan’dan beri ayda yirmi bin veriyordum; Ahmet’e Haziran’ın başında on iki bin, “sayımı ruhsata yakın yaz” dedim. Çocuk kabul etti.' },
          { k: 'C', id: 'ua-sl2c', t: 'Aşağı inerken arkamdan bir silah sesi duymadım; motorun gürültüsü vardı. Kampa varınca şoförüm Cemal’le 22.00’de çay içtim.' },
          { k: 'G', t: 'Elleri dizlerinde; piposunu bırakmış.' }
        ]
      },
      {
        id: 'ua-fadime2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Fadime Aslan (2)', kisi: 'Fadime Aslan', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ua-fd2a', t: 'Yoğurdu mühendise vermedim; kapıyı genç stajyer açtı, “mühendis yazı yazıyor, ver bana” dedi, aldı. İçeriden mühendisin sesi geldi: “Sağ ol Fadime Bacı.” İlk ifadede stajyeri söylemedim; çocuğumuza şeker verirdi, mahcup oldum.' },
          { k: 'C', id: 'ua-fd2b', t: 'Silah sesinden on dakika kadar sonra, kulübenin önünden aşağıya bir motor sesi indi. Mühendisin motoru, sesini tanırım; onun indiğini düşündüm.' },
          { k: 'C', id: 'ua-fd2c', t: 'Sabah mühendisin öldüğünü duyunca anladım ki motorla inen o değildi. Korktum; Rasim Tosun “konuşma, işin içinden çıkamazsın” demişti.' },
          { k: 'G', t: 'Başını önüne eğiyor; yazmasını iki elle tutuyor.' }
        ]
      },
      {
        id: 'ua-karar', grup: 'Kayıtlar', tur: 'rapor', ad: 'Savcılık devir kararı',
        alanlar: [['Tarih', '3 Ekim 1977'], ['Kurum', 'Edremit Cumhuriyet Savcılığı'], ['Konu', 'Kemalettin Arıkan ölümü']],
        metin: [
          'Delil yetersizliğinden faili belirlenememiş; müteahhidin İstanbul’da ikamet etmesi ve bölgedeki ihale dosyalarının İstanbul’a toplanması nedeniyle evrakın İstanbul’a devrine karar verilmiştir.',
          'Ölenin cebinden çıkan kâğıdın ayrıntılı incelemesine gerek görülmemiştir.'
        ]
      }
    ],
    celiskiler: [
      { id: 'ua-c1', ifade: 'ua-rs1a', kanit: 'ua-devriye', satir: 'r1', acar: ['ua-mektup'], sonuc: 'Rasim Tosun sabaha kadar kulübesinden çıkmadığını söylemişti; devriye defteri onu 22.30’da Zeytinli çıkışından yukarı yürürken, “kahveden geliyorum” derken gösteriyor. Ölenin ceketi yeniden arandı; astardaki dikişli cepten mektup çıktı.' },
      { id: 'ua-c2', ifade: 'ua-sl1a', kanit: 'ua-bariyer', satir: ['r2', 'r3'], acar: ['ua-selami2'], sonuc: 'Selami Ünsal 19.50’de ayrıldığını ve bir daha dönmediğini söylemişti; bariyer defterine göre aracı 21.00’de yukarı çıkmış, 21.31’de aşağı inmiş. Selami yeniden dinlendi.' },
      { id: 'ua-c3', ifade: 'ua-fd1a', kanit: 'ua-mektup', satir: 'm3', acar: ['ua-fadime2'], sonuc: 'Fadime Aslan yoğurdu mühendisin kendisine verdiğini söylemişti; mühendis mektubunda yoğurdu kapıdan Ahmet’in aldığını yazmış. Fadime yeniden dinlendi.' },
      { id: 'ua-c4', ifade: 'ua-ah1a', kanit: 'ua-mektup', satir: 'm3', acar: ['ua-pansiyon'], sonuc: 'Ahmet Fikri Doğan, yedide Altınoluk’a gönderildiğini söylemişti; mühendis 21.15’te yazdığı mektupta “Ahmet yanımda” diyor. Pansiyon defteri istendi.' },
      { id: 'ua-c5', ifade: 'ua-ah1b', kanit: 'ua-bariyer', satir: 'r4', acar: [], sonuc: 'Ahmet, motosikleti kulübede bıraktığını söylemişti; bariyer defteri 21.47’de mühendisin Mobylette’inin aşağı indiğini gösteriyor; pansiyon defteri motoru onun bahçeye çektiğini yazıyor.' },
      { id: 'ua-c6', ifade: 'ua-rs1c', kanit: 'ua-rusvet', satir: 'm1', acar: [], sonuc: 'Rasim Tosun rüşvet iddiasını iftira diye geçmişti; Selami Ünsal’ın defterinde Nisan ve Mayıs’ta yirmişer bin lira Rasim’e yazılmış.' }
    ],
    rapor: {
      katil: {
        soru: 'Kemalettin Arıkan’ı kim öldürdü?',
        secenekler: [
          { id: 'ua-selami', t: 'Selami Ünsal' }, { id: 'ua-rasim', t: 'Rasim Tosun' }, { id: 'ua-fadime', t: 'Fadime Aslan' },
          { id: 'ua-ahmet', t: 'Ahmet Fikri Doğan' }, { id: 'kimse', t: 'Kimse; intihar' }
        ],
        dogru: 'ua-ahmet'
      },
      yontem: {
        soru: 'Nasıl?',
        secenekler: [
          { id: 'uzak', t: 'Kendi tabancasıyla karşısından vuruldu; silah silinip bırakıldı, ölenin motosikletiyle inen kişi onu yaşıyor gösterdi.' },
          { id: 'intihar', t: 'Tabancasıyla kendi hayatına son verdi; sonradan gelenler olayı örtmek için kulübeden eşya aldı.' },
          { id: 'ikinci', t: 'İkinci görüşmeden çıkarken vuran biri tabancayı kılıftan alıp bariyeri aracıyla geçerek uzaklaştı.' },
          { id: 'avci', t: 'Dışarıdan gelen bir avcı kurşunu pencereden girdi; kulübedekiler korkup olayı intihar gibi gösterdi.' }
        ],
        dogru: 'uzak'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'sayim', t: 'Ertesi gün baştan yapılacak sayım, aldığı parayla düzenlediği hatalı rakamları ortaya çıkaracaktı.' },
          { id: 'ihale', t: 'Fazla kesimi bildirecekti; ihale iptal olacak, ağır bir tazminat borcu doğacaktı.' },
          { id: 'rusvet', t: 'Aylardır alınan paranın rapora yazılması, memuriyetini ve özgürlüğünü kaybettirecekti.' },
          { id: 'otlak', t: 'Yayladaki otlatma izni iptal edilip hayvanlar sürülecekti; öfke bir cinayete dönüştü.' }
        ],
        dogru: 'sayim'
      },
      kanit: {
        anahtar: ['ua-olay', 'ua-otopsi', 'ua-envanter', 'ua-sayim', 'ua-devriye', 'ua-rusvet', 'ua-bariyer', 'ua-balistik', 'ua-mektup', 'ua-pansiyon', 'ua-selami1', 'ua-rasim1', 'ua-fadime1', 'ua-ahmet1', 'ua-selami2', 'ua-fadime2', 'ua-karar'],
        agirlar: ['ua-mektup', 'ua-bariyer', 'ua-balistik', 'ua-pansiyon', 'ua-rusvet', 'ua-devriye'],
        agir: 3
      }
    },
    iz: {
      belge: 'ua-olay', satir: 'm4',
      bulundu: 'Eklerde Ek-1, Ek-2, Ek-4 ve Ek-5 sayılıyor; Ek-3 yok. Ek-2 ile Ek-4’ün arasında kurumuş bir karanfil yaprağı. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: Ek-3, mühendisin elle yazdığı sayım kâğıdının suretiydi; 1984’te orman şefliğine atanan eski stajyerin işine yaradı. Sayfa ekim 1983’te çıkarıldı.',
      kart: {
        baslik: 'Dosya zimmet kartı: 1977/0612',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '20.06.1977 | giriş | Ş. Ayhan    | -',
          '09.02.1978 | çıkış | Ş. Ayhan    | N.Y.',
          '16.02.1978 | iade  | Ş. Ayhan    | N.Y.',
          '05.10.1983 | çıkış | H. Kalın    | T.B.',
          '11.04.1984 | iade  | H. Kalın    | T.B.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle.'
      }
    },
    itiraf: [
      'Ahmet Fikri Doğan (74), emekli orman mühendisi, 2026’da Ankara’dan Edremit Cumhuriyet Başsavcılığı’na kendi yazdığı bir mektupla başvurdu; Fadime Aslan (88) duruşmaya gelip bir kenarda oturdu.',
      '“Selami’nin on iki bin lirasını annemin ameliyatı için almıştım. Sayım defterindeki rakamları Rasim’in anlattığı gibi yazmıştım. Kemalettin Abi o akşam “yarın baştan sayacağız” dedi; defter ortaya çıkarsa okuldan atılır, hapse girerdim. Fadime’den yoğurdu ben aldım; birlikte yedik. Kemalettin Abi masada mektup yazarken duvardaki kılıftan tabancayı aldım, iki metre kadar uzaktan bir kez ateş ettim. Tabancayı bezle silip masanın altına bıraktım, defteri sobaya attım, yanmadı.',
      'Kapıda Mobylette’i gördüm; kask taktım, aşağı indim. Bariyerde el kaldırdım; bekçi “mühendis” sandı. Pansiyonda yattım. Bütün ömrüm sulara karıştırdığım bu geceyi bir kez bile anlatmadım; mektubu bulunca kimin anlattığını bildim. Kemalettin Abi’nin anlatısı bizden iyi.”',
      'Selami Ünsal 1999’da, Rasim Tosun 1996’da öldü. Nazmiye Arıkan 2003’te öldü; mektubu hiç görmedi. Karıncalı kulübesi bugün milli park yürüyüş güzergâhında.'
    ]
  });

  var AKS = K.aksam.filter(function (w) { return !/dogrula|kanitla|goren|kim gordu/.test(w); });
  var UA = {
    muhendis: ['kemalettin', 'arikan', 'muhendis', 'maktul', 'nasil biri', 'iliskin', 'iliskiniz', 'araniz'],
    selami: ['selami', 'unsal', 'muteahhit', 'kereste', 'land rover', 'landrover'],
    rasim: ['rasim', 'tosun', 'bekci', 'muhafaza'],
    fadime: ['fadime', 'yoruk', 'yayla', 'cadir', 'cobani'],
    ahmet: ['ahmet', 'stajyer', 'fikri', 'dogan'],
    sayim: ['sayim', 'kutuk', 'metrekup', 'ruhsat', 'ihale', 'fazla kesim', 'kesim', 'tomruk', 'agac', 'bolme'],
    rusvet: ['rusvet', 'zarf', 'altmis bin', 'teklif', 'tehdit', 'yirmi bin', 'on iki bin', 'para verdin'],
    bariyer: ['bariyer', 'cabbar', 'gecis defter', 'gecis', 'orman yolu', 'yol bekci'],
    mobylet: ['mobylet', 'motor', 'motosiklet', 'kask'],
    silah: ['tabanca', 'silah', 'browning', 'kovan', 'kilif', 'vurul', 'kursun', 'ates', 'silah sesi', 'barut'],
    mektup: ['mektup', 'nazmiye', 'astar', 'dikisli', 'postalan'],
    pansiyon: ['pansiyon', 'altinoluk', 'yuvam', 'nese', 'anahtar'],
    devriye: ['devriye', 'jandarma', 'karakol', 'zeytinli', 'kahve'],
    kamp: ['kamp', 'iscil', 'cemal', 'sofor'],
    soba: ['soba', 'yanmis', 'yakilmak', 'defter yak', 'yaktin', 'yakil'],
    yogurt: ['yogurt', 'ekmek', 'bardak', 'cay ', 'sofra', 'kasik'],
    otlak: ['otlak', 'mera', 'otlatma', 'hayvan', 'koyun', 'suru'],
    otopsi: ['otopsi', 'durdu', 'kacta durdu', 'adli tabip', 'olum saati', 'saat durdu', 'kol saati', '21 34'],
    karar: ['istanbul', 'devredil', 'savcilik', 'balikesir', 'edremit']
  };
  var UA_KONU = 'o akşam, kesim ihalesi ve sayım, silah ve kılıf, bariyer ve araçlar, yoğurt ve sofra, motosiklet, rüşvet, Altınoluk ve köy';
  function DOG(t) { return { id: 'dogrula', w: 1.4, k: ['dogrula', 'kim gordu', 'tanigin', 'kanitla', 'seni goren', 'sizi goren', 'gormedi', 'gorenler'], c: t }; }

  S.ornekEkle('uc-anlati', {
    _: [
      { baslik: 'Dört anlatı', sorular: ['O akşam kulübede kimler vardı?', 'Silah sesini duydun mu?', 'Mühendis nasıl biriydi?'] },
      { baslik: 'Belge', sorular: [{ q: 'Kesim sayım özetinde ne yazıyor?', gerek: { okundu: 'ua-sayim' } }, { q: 'Devriye defteri kimi gördü?', gerek: { okundu: 'ua-devriye' } }, { q: 'Kulübede bulunan eşyalar neler?', gerek: { okundu: 'ua-envanter' } }] }
    ],
    'ua-selami': [{ baslik: 'Selami', sorular: ['Kesim ruhsatı nasıl alındı?', 'Kampa kaçta vardın?', 'Mühendisle neden tartıştınız?'] }],
    'ua-rasim': [{ baslik: 'Rasim', sorular: ['Bekçi kulübesinden kulübe görünür mü?', 'Kahveye kaçta indin?', 'Mühendisle aran nasıldı?'] }],
    'ua-fadime': [{ baslik: 'Fadime', sorular: ['Yoğurdu her akşam mı götürürsün?', 'Hayvanların otlağı nerede?', 'Silah sesinden sonra ne yaptın?'] }],
    'ua-ahmet': [{ baslik: 'Ahmet', sorular: ['Sayım defterini kim tutuyordu?', 'Altınoluk’a nasıl gittin?', 'Mühendis seni neden gönderdi?'] }]
  });

  /* ---------- Selami ---------- */
  S.ekle('ua-selami', {
    ad: 'Selami', konuAdlari: UA_KONU,
    agirlar: ['ua-bariyer', 'ua-rusvet', 'ua-mektup'],
    serbest: ['Kereste işinden bir şey sorun, ona cevap veririm.', 'Anlamadım. İhaleyi mi soruyorsunuz?'],
    konular: [
      { id: 'kim', k: k(K.kim, ['calisiyor', 'nerede calis', 'isin ne', 'gorevin']), c: 'Selami Ünsal. Elli yaşındayım. Yirmi yıldır kereste işindeyim; Kazdağı ihalesi bu yılın en büyük işimdi.' },
      { id: 'aksam', k: k(AKS, ['dondun', 'tekrar gittin', 'ikinci kez']), ifade: { id: 'ua-sl1a', t: 'Saat 19.00’da kulübeye geldim, 19.50’de ayrıldım; bir daha dönmedim.' }, c: function (x) {
          if (x.goster('ua-bariyer') || x.celiski('ua-c2')) return 'Döndüm, 21.00’de. Bir daha teklif ettim. 21.25’te çıktım; mühendis sağdı, yanında çocuk vardı. [Gözlem: Pipo kutusunu kapatıyor.]';
          return 'Saat 19.00’da kulübeye geldim, 19.50’de ayrıldım; bir daha dönmedim. Kampa gidip yattım.';
        } },
      DOG('Kampta işçilerim var, şoförüm Cemal bilir; ama gece geç saatte kimse beni saymadı.'),
      { id: 'muhendis', k: UA.muhendis, c: function (x) { return x.goster('ua-mektup') ? 'Kemalettin bana “ikinci kez geldi, para uzattı” demiş. Dürüst adamdı; bu yüzden ters düşüyorduk. [Gözlem: Başını eğiyor.]' : 'Kemalettin Bey dürüst, inatçı bir mühendis. Bu iş onun elinden çıkıyordu.'; } },
      { id: 'sayim', k: UA.sayim, ifade: { id: 'ua-sl1c', t: 'Mühendisle aramızda kesim ruhsatının süresi konuşuldu; para meselesi geçmedi.' }, c: function (x) {
          if (x.goster('ua-sayim')) return 'Ruhsat 3.100 metreküp; ben 5.000’i biraz geçtim. Hafif sayılır; orman her yıl kendini yeniler. Mühendis bunu tutanağa geçirecekti. [Gözlem: Gözlerini kısıyor.]';
          return 'Mühendisle aramızda kesim ruhsatının süresi konuşuldu; para meselesi geçmedi. Ben ruhsata uyarım.';
        } },
      { id: 'rusvet', k: UA.rusvet, c: function (x) {
          if (x.goster('ua-rusvet') || x.goster('ua-selami2') || x.goster('ua-mektup')) return 'Verdim. Rasim’e yirmişer bin, çocuğa on iki bin. Çocuğa “sayımı ruhsata yakın yaz” dedim; kabul etti. [Gözlem: Sesi alçalıyor.]';
          return 'Rüşvet mi? Ben iş adamıyım; böyle şeylerle uğraşmam.';
        } },
      { id: 'rasim', w: 1.3, k: UA.rasim, c: function (x) { return x.goster('ua-rusvet') ? 'Rasim bana yardım ederdi, evet; para aldı. O gece kahveye indiğini bilmiyordum. [Gözlem: Omuz silkiyor.]' : 'Rasim bekçi; ona selam verir, çay içerdik. Kulübede o gece vardı.'; } },
      { id: 'ahmet', w: 1.3, k: UA.ahmet, c: function (x) { return x.goster('ua-selami2') || x.goster('ua-mektup') ? 'Çocuk korkuyordu. Ben ayrılırken yoğurdun başında oturuyorlardı; mühendisle o ikisi. [Gözlem: Gözlerini kapatıyor.]' : 'Stajyer çocuk akşam kulübedeydi, yoğurt yiyorlardı.'; } },
      { id: 'fadime', w: 1.3, k: UA.fadime, c: 'Fadime Yörük kadını, hayvanları var; mühendis otlatma iznini kesecekti, duydum.' },
      { id: 'bariyer', k: UA.bariyer, c: function (x) { return x.goster('ua-bariyer') ? 'Bariyer defteri doğru. 18.50, 20.05, 21.00, 21.31. Üç yıl sonra bunu hatırlamam kolay mı? [Gözlem: Sabırsızlanıyor.]' : 'Bariyerden iki kez geçerim; bekçi Cabbar beni tanır, her geçişte yazar.'; } },
      { id: 'silah', k: UA.silah, c: function (x) { return x.goster('ua-balistik') ? 'Tabanca kılıfta asılıydı, bilirdim; ben ona dokunmadım. 21.25’te çıktığımda mühendis sağdı. [Gözlem: Kaşları çatılıyor.]' : 'Mühendisin tabancasını bilirim; kapı yanında kılıfta durur. Kimse dokunmazdı.'; } },
      { id: 'mobylet', k: UA.mobylet, c: function (x) { return x.goster('ua-bariyer') ? 'Ben inerken yukarıdan inen bir ışık görmedim. Arkamdan motor sesi geldi mi, hatırlamıyorum.' : 'Mühendisin Mobylette’i vardı, kulübenin önünde dururdu.'; } },
      { id: 'yogurt', k: UA.yogurt, c: 'Masada yoğurt kabı gördüm; iki kaşıklıydı. Fadime her Cumartesi getirirdi.' },
      { id: 'otlak', k: UA.otlak, c: 'Yayla meraları orman idaresinindir; Fadime’nin koyunlarına izin veren mühendisti. Ben meraya karışmam.' },
      { id: 'kamp', k: UA.kamp, c: 'Zeytinli’nin aşağısındaki kampımda altı işçi, bir de şoförüm Cemal var. 22.00’de çay içtik, sonra yattım.' },
      { id: 'mektup', k: UA.mektup, c: function (x) { return x.goster('ua-mektup') ? 'Mektup... Eşine yazmış. “Selami’den korkuyorum” demiş. Evet, ona korkmak gerekti. [Gözlem: Gözlerini kaçırıyor.]' : 'Mühendis mektup mu yazmış? Bilmem.'; } },
      { id: 'otopsi', k: UA.otopsi, c: 'Saat 21.34’te durmuş diyorlar. O saatte ben bariyerin dibindeydim.' },
      { id: 'devriye', k: UA.devriye, c: 'Jandarma devriyesini hiç görmedim o gece. Zeytinli kahvesi erken kapanır.' },
      { id: 'karar', k: UA.karar, c: 'Dosya İstanbul’a gelmiş. İstanbul’da oturuyorum, avukatım Edremit’e gidip gelir.' },
      { id: 'para', k: K.para, c: 'Paraya ihtiyacım yok; ihale kârlı, ama risk büyük. Tazminat çıkarsa batarım.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('ua-mektup') ? 'Çocuk, yoğurdu birlikte yedikleri çocuk. Ama ona kendim para verdim, sustursa kendini kurtarırdı. Bilmiyorum.' : 'Rasim. Para alıyordu, mühendisle arası bozulmuştu. Ya da kimse; mühendis kendini vurmuş olabilir.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Kereste işindeyim, katil değilim. [Gözlem: Pipo kutusunu sıkıyor.]' }
    ],
    devam: { aksam: true, rusvet: true, sayim: true, katil: 'Söyledim, yapmadım.' },
    belge: {
      'ua-bariyer': '[Gözlem: Üçüncü ve dördüncü satırlarda duruyor.] Cabbar yazmış. Doğru.',
      'ua-selami2': 'Bunu ben söyledim. İnkâr etmiyorum.',
      'ua-rusvet': '[Gözlem: Çözümü okurken dudakları kıpırdıyor.] Cep defterim... Bulmuşlar.',
      'ua-mektup': '[Gözlem: Mektubun ikinci paragrafında gözleri duruyor.] Bana korkmuş. Ben ona kıymadım.',
      'ua-balistik': 'Tabanca silinmiş... Ben silmedim.',
      'ua-sayim': 'Rakamlar doğru. Aradaki farkı ben tazminatla kapatırdım.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  /* ---------- Rasim ---------- */
  S.ekle('ua-rasim', {
    ad: 'Rasim', konuAdlari: UA_KONU,
    agirlar: ['ua-devriye', 'ua-rusvet', 'ua-mektup'],
    serbest: ['Orman işlerinden bir şey sorun, ona cevap veririm.', 'Anlamadım. Mühendisi mi soruyorsunuz?'],
    konular: [
      { id: 'kim', k: k(K.kim, ['calisiyor', 'nerede calis', 'isin ne', 'gorevin']), c: 'Rasim Tosun. Elli iki yaşındayım. Yirmi bir yıldır orman muhafaza memuruyum; Karıncalı benim bölgem.' },
      { id: 'aksam', k: k(AKS, ['kulubenden', 'cikmadin', 'kahveye', 'isik', 'isigi', 'lamba', 'yaniyor']), ifade: { id: 'ua-rs1a', t: 'Selami Bey gittikten sonra saat sekizde bekçi kulübeme çekildim, sabaha kadar çıkmadım.' }, c: function (x) {
          if (x.goster('ua-devriye') || x.celiski('ua-c1')) return 'Kahveye indim. Zeytinli’de bir saat oturdum, sonra yukarı çıktım. Mühendise çay götürecektim, 22.50 gibi vardım; ölü buldum. Korktum, sabaha kadar yanında oturdum. [Gözlem: Kasketini sıkıyor.]';
          return 'Selami Bey gittikten sonra saat sekizde bekçi kulübeme çekildim, sabaha kadar çıkmadım.';
        } },
      DOG('Karım Nazlı evdeydi; ama o gece benim kulübem yukarıda, karım köyde.'),
      { id: 'silah', k: UA.silah, ifade: { id: 'ua-rs1b', t: 'O gece silah sesi duymadım; kulübem üç yüz metre ötededir, rüzgâr vardı.' }, c: function (x) {
          if (x.goster('ua-balistik') || x.celiski('ua-c1')) return 'Silah sesi duymadım, çünkü kahvedeydim; yukarıda değildim. 22.50’de tabanca yerdeydi. Dokunmadım. [Gözlem: Elleri titriyor.]';
          return 'O gece silah sesi duymadım; kulübem üç yüz metre ötededir, rüzgâr vardı. Tabancayı duvarda bilirdim.';
        } },
      { id: 'rusvet', k: UA.rusvet, ifade: { id: 'ua-rs1c', t: 'Rüşvet, para; bunlar iftiradır. Ben devletin maaşıyla geçinirim.' }, c: function (x) {
          if (x.goster('ua-rusvet') || x.celiski('ua-c6')) return 'Aldım. Nisan’da yirmi, Mayıs’ta yirmi bin. Çocuklarım okuyor. Ama cinayetle ilgisi yok. [Gözlem: Başını eğiyor.]';
          return 'Rüşvet, para; bunlar iftiradır. Ben devletin maaşıyla geçinirim.';
        } },
      { id: 'muhendis', k: UA.muhendis, c: function (x) { return x.goster('ua-mektup') ? 'Mühendis benim için “Selami’nin adamı” yazmış. Doğru; para aldım. Ama onu seviyordum, ağlayarak yanında oturdum. [Gözlem: Gözlerini ovuşturuyor.]' : 'Mühendis bey iyi adamdı ama katıydı; sayımı Pazartesi göndermek istiyordu.'; } },
      { id: 'selami', w: 1.3, k: UA.selami, c: 'Selami Bey ihale sahibi; bölgeye gelir giderdi. Bana çay ısmarlardı.' },
      { id: 'ahmet', w: 1.3, k: UA.ahmet, c: function (x) { return x.goster('ua-mektup') ? 'Stajyer çocuk yoğurdu mühendisle yemiş. 22.50’de ben vardığımda kulübede yoktu. [Gözlem: Omuz silkiyor.]' : 'Stajyer Ahmet iyi çocuk; akşam kulübedeydi, mühendis onu hep yanında tutardı.'; } },
      { id: 'fadime', w: 1.3, k: UA.fadime, c: function (x) { return x.goster('ua-fadime2') ? 'Fadime’ye “konuşma” dedim, doğru. Çocuklarının izni tehlikedeydi; mühendis kesecekti. [Gözlem: Gözlerini kaçırıyor.]' : 'Fadime’nin çadırı yukarıda, koyunları otlar. Cumartesi yoğurt getirirdi.'; } },
      { id: 'devriye', k: UA.devriye, c: function (x) { return x.goster('ua-devriye') ? 'Devriye beni 22.30’da yolda görmüş. Kahveden geliyordum, doğru. [Gözlem: Yutkunuyor.]' : 'Jandarma devriyesi genelde Zeytinli’ye kadar gelir; yukarı çıkmazlar.'; } },
      { id: 'sayim', k: UA.sayim, c: function (x) { return x.goster('ua-sayim') ? 'Raporuma “fazla kesim yok” yazdım; Selami’nin parası vardı. Mühendis sayınca açığı buldu. [Gözlem: Başını eğiyor.]' : 'Aylık raporuma “fazla kesim görülmedi” yazdım. Orman büyük, her ağacı ben mi sayayım?'; } },
      { id: 'mektup', k: UA.mektup, c: 'Mektup mu? Mühendisin cebinden çıkmış, duydum. Benim elimden geçmedi.' },
      { id: 'soba', k: UA.soba, c: function (x) { return x.goster('ua-kroki') || x.goster('ua-envanter') ? 'Sobada defter yarı yanıktı. Ben o akşam görmedim; sabah gördüm. Kim yakmaya çalıştı, bilmem.' : 'Soba kulübenin içindedir; ben içeri çok girmem.'; } },
      { id: 'yogurt', k: UA.yogurt, c: 'Fadime her Cumartesi yoğurt getirir; mühendis hep kapıdan alır, bazen de çocuk alır.' },
      { id: 'bariyer', k: UA.bariyer, c: 'Bariyer Zeytinli çıkışında; Cabbar bekler. Ben yaya inip çıkarım, bariyerden geçmem.' },
      { id: 'mobylet', k: UA.mobylet, c: function (x) { return x.goster('ua-bariyer') ? 'O gece kulübenin önünde Mobylette yoktu. Gelince fark ettim; mühendis motorsuz kalmaz, dedim kendime.' : 'Mobylette hep kulübenin önünde dururdu; o gece de orada olmalıydı.'; } },
      { id: 'otopsi', k: UA.otopsi, c: 'Saat 21.34’te durmuş diyorlar. O saatte ben kahvedeydim.' },
      { id: 'kamp', k: UA.kamp, c: 'Selami Bey’in kampında altı işçi vardır; ben hiç gitmem.' },
      { id: 'otlak', k: UA.otlak, c: 'Fadime’nin koyunları mera izni olmadan otluyordu; mühendis yaz sonu kesecekti. Benden değil, mühendisten çıkardı.' },
      { id: 'karar', k: UA.karar, c: 'Dosya İstanbul’a gitmiş, haber verdiler. Ben burada emeklilik bekliyorum.' },
      { id: 'para', k: K.para, c: function (x) { return x.goster('ua-rusvet') ? 'Evde dört çocuk var; maaş yetmiyordu. Selami’nin parası evi döndürdü. [Gözlem: Başını eğiyor.]' : 'Memur maaşı yetmez ama kimseden bir şey istemem. Evde dört çocuk var.'; } },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('ua-mektup') ? 'Selami Bey. Ya da çocuk... bilmem. Mühendisin “Ahmet’e güvenim tam” demesi beni korkutuyor.' : 'Selami Bey. Mühendisi sıkıştırıyordu. Ya da Fadime’nin akrabaları, otlak yüzünden.'; } },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Kasketi masaya bırakıyor.] Ben vurmadım. 22.50’de gelince mühendis masada ölüydü, tabanca yerdeydi. Dokunmadım, sabaha kadar yanında oturdum.',
            'Rüşvet aldığımı söylemek istemedim; korktum. Kahveye inmeden önce mühendisle çocuk sayım defterinden söz ediyorlardı; çocuk rakamlar yüzünden ezik duruyordu.',
            'Ben kıyamam; mühendis bana yardım etmişti, bir kez bile bağırmadı. Selami’den para aldım, suç bende, katillik değil.'
          ], 'Ben mi? Yirmi bir yıllık memurum, kıyar mıyım? [Gözlem: Kasketini ellerinde çeviriyor.]');
        }
      }
    ],
    devam: { aksam: true, rusvet: true, silah: true, katil: true },
    belge: {
      'ua-devriye': '[Gözlem: İkinci satırda duruyor.] Evet, beni görmüşler.',
      'ua-rusvet': '[Gözlem: Çözümü okurken yüzü sararıyor.] Defter... Selami yazmış.',
      'ua-mektup': '[Gözlem: İkinci paragrafta gözleri duruyor.] Beni de yazmış. Haklı.',
      'ua-fadime2': 'Fadime ağzı kapalı değil.',
      'ua-bariyer': 'Bariyer defteri araçlar içindir; yaya gitmem.',
      'ua-sayim': 'Rakamlar doğru; mühendis sayınca gördü.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  /* ---------- Fadime ---------- */
  S.ekle('ua-fadime', {
    ad: 'Fadime', konuAdlari: UA_KONU,
    agirlar: ['ua-mektup', 'ua-bariyer'],
    serbest: ['Hayvanlardan sorarsanız anlatırım.', 'Anlamadım. Yaylayı mı soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Fadime Aslan. Otuz dokuz yaşındayım. Kocam öldü, iki çocuğumla yaylada koyun otlatıyorum.' },
      { id: 'aksam', k: k(AKS, ['yogurt', 'yoğurdu', 'cadira']), ifade: { id: 'ua-fd1a', t: 'Akşam 20.40’ta yoğurdu mühendisin eline verdim; kapıdan kendisi aldı.' }, c: function (x) {
          if (x.goster('ua-mektup') || x.celiski('ua-c3')) return 'Kapıyı mühendis açmadı; stajyer çocuk açtı. “Mühendis yazı yazıyor, ver bana” dedi. İçeriden mühendis “sağ ol Fadime Bacı” dedi. [Gözlem: Başını eğiyor.]';
          return 'Akşam 20.40’ta yoğurdu mühendisin eline verdim; kapıdan kendisi aldı, “sağ ol Fadime Bacı” dedi. Başka kimseyi görmedim.';
        } },
      DOG('Çadırda çocuklarım var; komşu çocuk Veli de görmüştür, ışığımız sabaha kadar yandı.'),
      { id: 'silah', k: UA.silah, ifade: { id: 'ua-fd1c', t: '21.30 sularında yoldan aşağı inen bir arabanın farlarını gördüm; sonra silah sesi duydum.' }, c: function (x) {
          if (x.goster('ua-fadime2') || x.goster('ua-bariyer')) return 'Önce Land Rover’ın farları, aşağı. Sonra bir silah sesi. Sonra on dakika kadar sonra motor sesi aşağı indi. Mühendisin motoru sandım. [Gözlem: Gözlerini kapatıyor.]';
          return '21.30 sularında yoldan aşağı inen bir arabanın farlarını gördüm; ardından bir silah sesi duydum, avcı sandım. Bu dağda avcı çok olur.';
        } },
      { id: 'mobylet', k: UA.mobylet, c: function (x) { return x.goster('ua-fadime2') ? 'Motor sesi silahtan on dakika sonra indi. Sesini tanırım; mühendisin Mobylette’i. Ama o ölmüştü. [Gözlem: Yutkunuyor.]' : 'Mühendisin motosikleti kulübenin önünde durur. O gece sesini duydum ama ne zaman, söyleyemem.'; } },
      { id: 'muhendis', k: UA.muhendis, c: 'Mühendis bey iyi adamdı; çocuklarıma şeker verirdi. Ama meradan söz ederse kızardık, otlatma izni onun elindeydi.' },
      { id: 'ahmet', w: 1.3, k: UA.ahmet, c: function (x) { return x.goster('ua-fadime2') || x.goster('ua-mektup') ? 'Genç stajyer yoğurdu aldı; benim çocuklarıma şeker verir. Mahcup oldum onu söylemeye. [Gözlem: Gözlerini kaçırıyor.]' : 'Stajyer çocuk iyi biri; ona karşı bir şey diyemem.'; } },
      { id: 'rasim', w: 1.3, k: UA.rasim, c: function (x) { return x.goster('ua-fadime2') ? 'Rasim Tosun o akşam ışıksızdı, kulübesi karanlıktı. Sonra bana “konuşma” dedi. [Gözlem: Başını yana çeviriyor.]' : 'Rasim Tosun bekçi; kulübesi aşağıdadır. O akşam ışığını görmedim.'; } },
      { id: 'selami', w: 1.3, k: UA.selami, c: 'Selami Bey’in Land Rover’ını bilirim; yoldan çıkarken sesi gürültülüdür, farı sarıdır.' },
      { id: 'yogurt', k: UA.yogurt, c: 'Her Cumartesi akşamı yoğurt ve ekmek götürürüm; mühendis karşılığında şeker, un verir.' },
      { id: 'otlak', k: UA.otlak, c: function (x) { return x.goster('ua-sayim') || x.goster('ua-fadime2') ? 'Otlatma izni yaz sonu bitiyordu; yenilenmeyecekti diye duydum. Ama onun için kimseyi öldürmem. [Gözlem: Yazmasını sıkıyor.]' : 'Koyunlarımızın mera izni vardı; mühendis yenilemeyeceğini söylemişti.'; } },
      { id: 'cadir', k: ['cadir', 'veli', 'komsu cocuk', 'cocuk'], c: 'Çadır kulübenin dört yüz metre doğusunda. Komşu Veli’nin çadırı yanımızda; çocuklar erken yatar.' },
      { id: 'bilmem', k: k(UA.sayim, UA.rusvet, UA.soba, UA.pansiyon), c: 'Kütük, sayım, para teklifi, pansiyon... Bunlar benim işim değil; ben koyun sayarım, çocuk büyütürüm. [Gözlem: Omuz silkiyor.]' },
      { id: 'bariyer', k: UA.bariyer, c: 'Ben bariyerden geçmem, patikadan inerim. Land Rover’ın yoldan indiğini yaylanın üstünden gördüm.' },
      { id: 'mektup', k: UA.mektup, c: function (x) { return x.goster('ua-mektup') ? 'Mühendis benim yoğurdumu yazmış, mektuba. “Ahmet kapıdan aldı” demiş. Doğrusunu ancak o yazar. [Gözlem: Gözleri doluyor.]' : 'Mektup mu? Ben okuma yazma bilmem.'; } },
      { id: 'otopsi', k: UA.otopsi, c: 'Saati bilmem; güneşe bakarım. Yoğurdu götürdüğümde akşamın yarısıydı.' },
      { id: 'devriye', k: UA.devriye, c: 'Jandarma yaylaya zaten çıkmaz; ilk gün geldiler, sorular sordular.' },
      { id: 'karar', k: UA.karar, c: 'Dosya İstanbul’a gitmiş. İstanbul’u bilmem; Edremit’e iki yılda bir inerim.' },
      { id: 'para', k: K.para, c: 'Paramız yok; koyun, yün, süt. Mühendis para teklif etmez, ben de almam.' },
      { id: 'kamp', k: UA.kamp, c: 'Selami Bey’in kampı Zeytinli’nin aşağısında; ben hiç gitmedim.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('ua-mektup') ? 'Mühendis “Ahmet’e güvenim tam” demiş; ben o çocukla yoğurdu geçirdim. Kimseyi suçlamam.' : 'Selami Bey, mühendise kızgındı; ya da Rasim, para yüzünden.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Ben koyun keserim, insana kıymam. [Gözlem: Yazmasını iki elle tutuyor.]' }
    ],
    devam: { aksam: true, silah: true, mektup: true, katil: 'Başka bir şey söylemeyeceğim.' },
    belge: {
      'ua-mektup': '[Gözlem: Metni dinlerken başını sallıyor.] Mühendis bunu yazmış demek. Bilmiyordum.',
      'ua-fadime2': 'Bunu ben söyledim. Korkum geçmedi.',
      'ua-bariyer': 'Defter araçları yazar; ben bilmem.',
      'ua-devriye': 'Rasim’i yolda görmüşler. Doğru.',
      'ua-envanter': '[Gözlem: Listeyi dinlerken “yoğurt kabı” sözcüğünde duruyor.] O kabı ben getirmiştim.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  /* ---------- Ahmet ---------- */
  S.ekle('ua-ahmet', {
    ad: 'Ahmet', konuAdlari: UA_KONU,
    agirlar: ['ua-mektup', 'ua-bariyer', 'ua-pansiyon', 'ua-balistik', 'ua-rusvet'],
    serbest: ['Orman fakültesi ve staj konusunda sorulara cevap veririm.', 'Anlamadım. Mühendisi mi soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Ahmet Fikri Doğan. Yirmi beş yaşındayım. Orman Fakültesi son sınıf; bu yaz Kemalettin Bey’in yanında staj yapıyorum.' },
      { id: 'aksam', k: k(AKS, ['altinoluk', 'yuruyerek', 'pansiyona']), ifade: { id: 'ua-ah1a', t: 'Mühendis beni akşam yedide Altınoluk’a gönderdi; yürüyerek indim, pansiyona 22.00 gibi vardım ve yattım.' }, c: function (x) {
          if (x.goster('ua-mektup') || x.goster('ua-pansiyon') || x.celiski('ua-c4')) return 'Gitmedim. Kulübedeydim; mühendis mektup yazıyordu, ben yoğurdu aldım. 21.45 gibi çıktım. [Gözlem: Gözlüğünü çıkarıyor.]';
          return 'Mühendis beni akşam yedide Altınoluk’a gönderdi; yürüyerek indim, pansiyona 22.00 gibi vardım ve yattım.';
        } },
      DOG('Pansiyon bekçisi Neşe Hanım beni görmüştür; anahtar onun elindeydi.'),
      { id: 'mobylet', k: UA.mobylet, ifade: { id: 'ua-ah1b', t: 'Mühendisin motosikletini kulübede bıraktım; ben yürüdüm.' }, c: function (x) {
          if (x.goster('ua-bariyer') || x.goster('ua-pansiyon') || x.celiski('ua-c5')) return 'Motora ben bindim. Kulübeden inerken bariyerde el kaldırdım; bekçi mühendis sandı. Pansiyonun bahçesine bıraktım. [Gözlem: Avuçlarına bakıyor.]';
          return 'Mühendisin motosikletini kulübede bıraktım; ben yürüdüm. Motor kulübenin önünde olmalı.';
        } },
      { id: 'muhendis', k: UA.muhendis, ifade: { id: 'ua-ah1c', t: 'Mühendis bana babalık ederdi; ona kıyılacağını hayal bile edemem.' }, c: function (x) {
          if (x.goster('ua-mektup')) return 'Bana “Ahmet’e güvenim tam” yazmış. Ben ona babam gibi bakıyordum. [Gözlem: Sesi çatallanıyor.]';
          return 'Mühendis bana babalık ederdi; ona kıyılacağını hayal bile edemem. Her sabah yürüyüşe beraber çıkardık.';
        } },
      { id: 'sayim', k: UA.sayim, c: function (x) {
          if (x.goster('ua-rusvet') || x.goster('ua-sayim')) return 'Sayım defterindeki rakamlar kötü; Rasim’in anlattığı gibi yazdım. Mühendis “yarın baştan sayacağız” dedi. [Gözlem: Gözlerini kapatıyor.]';
          return 'Sayım defteri benim; bölme bölme, gördüğümü yazdım. Rakamlar mühendisle tutmadı, onu baştan sayacaktık.';
        } },
      { id: 'rusvet', k: UA.rusvet, c: function (x) { return x.goster('ua-rusvet') || x.goster('ua-selami2') ? 'Selami Bey bana bir zarf uzattı: on iki bin. Annemin ameliyatı için aldım. Rakamları yumuşatmak için. [Gözlem: Elleri titriyor.]' : 'Rüşvet mi? Ben öğrenciyim; harçlığım babamın gönderdiğidir.'; } },
      { id: 'silah', k: UA.silah, c: function (x) { return x.goster('ua-balistik') ? 'Tabanca kapı yanında asılıydı, evet; hepimiz bilirdik. Ben dokunmadım. [Gözlem: Gözlüğünü takıyor.]' : 'Mühendisin tabancası kılıftaydı; ben hiç dokunmadım.'; } },
      { id: 'yogurt', k: UA.yogurt, c: function (x) { return x.goster('ua-mektup') || x.goster('ua-fadime2') ? 'Yoğurdu Fadime Hanım verdi, ben aldım; mühendisle birlikte yedik. Kaşıkları ben koydum. [Gözlem: Başını eğiyor.]' : 'Yoğurt yedik mi? O akşam ben yoktum, bilmem.'; } },
      { id: 'selami', w: 1.3, k: UA.selami, c: function (x) { return x.goster('ua-selami2') ? 'Selami Bey 21.00’de ikinci kez geldi, zarf uzattı. Mühendis reddetti. Ben yanındaydım. [Gözlem: Gözlüğünü çıkarıyor.]' : 'Selami Bey ihale sahibi; öğleden sonra geldi, tartışıp gitti.'; } },
      { id: 'rasim', w: 1.3, k: UA.rasim, c: 'Rasim Bey bekçi; akşam kahveye indiğini söyledi. Bana “yoğurdu yiyin” dedi.' },
      { id: 'fadime', w: 1.3, k: UA.fadime, c: 'Fadime Hanım Cumartesi akşamları yoğurt getirir. Çocuklarına şeker veririm.' },
      { id: 'pansiyon', k: UA.pansiyon, c: function (x) { return x.goster('ua-pansiyon') ? 'Pansiyona 22.15’te vardım, motosikleti bahçeye çektim. Sabah yürüyerek ayrıldım. [Gözlem: Omuzları düşüyor.]' : 'Altınoluk’ta Yuvam Pansiyon’da kalırım; odam 3 numara.'; } },
      { id: 'mektup', k: UA.mektup, c: function (x) { return x.goster('ua-mektup') ? 'Mektup... Mühendis eşine yazmış. “Ahmet yanımda” demiş. Ben... kulübedeydim. [Gözlem: Gözleri doluyor.]' : 'Mühendisin yazı yazdığını gördüm; eşine mi, işletmeye mi, bilmem.'; } },
      { id: 'soba', k: UA.soba, c: function (x) { return x.goster('ua-kroki') || x.goster('ua-envanter') ? 'Sobada defter... Bunu ben yakmadım. Bilmiyorum kim. [Gözlem: Boğazını temizliyor.]' : 'Soba kulübenin içinde; akşam hava soğuk olunca yakılır.'; } },
      { id: 'otopsi', k: UA.otopsi, c: 'Saat 21.34 diyorlar. O saatte pansiyona yürüyordum, diyorum ya.' },
      { id: 'bariyer', k: UA.bariyer, c: 'Ben yaya inerim, bariyerden geçmem. Cabbar Amca beni tanır.' },
      { id: 'devriye', k: UA.devriye, c: 'Devriye mi? Altınoluk’a vardığımda kimseyi görmedim.' },
      { id: 'otlak', k: UA.otlak, c: 'Fadime Hanım’ın koyunları orada otlardı; mühendis meradan söz eder, Fadime Hanım üzülürdü. Ben karışmazdım.' },
      { id: 'karar', k: UA.karar, c: 'Dosya İstanbul’a gitmiş. Okulumu bitirdim, görevime başladım; unutmak istiyorum.' },
      { id: 'para', k: K.para, c: 'Paramız yok; annem hasta, babam çiftçi. Stajyer maaşı küçük.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('ua-mektup') ? 'Selami Bey ya da Rasim; mühendis onlardan korkuyordu. Ben inanmak istemiyorum.' : 'Selami Bey. İhale tazminatı onu batırırdı; ya da Rasim.'; } },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Gözlüğünü masaya bırakıyor.] Selami’nin parasını annemin ameliyatı için aldım. Sayım defterini yumuşattım. Mühendis o akşam “yarın baştan sayacağız” dedi.',
            'Mühendis masada mektup yazıyordu. Duvardaki kılıftan tabancayı aldım; iki metre kadar uzaktan bir kez ateş ettim. Tabancayı bezle silip masanın altına bıraktım, defteri sobaya attım.',
            'Mobylette’e bindim, kask taktım; bariyerde el kaldırdım, bekçi mühendis sandı. Pansiyona 22.15’te vardım. Kimseye anlatmadım.'
          ], 'Ben mi? Ben ona babam gibi bakıyordum. [Gözlem: Gözlüğünü çıkarıp siliyor.]');
        }
      }
    ],
    devam: { aksam: true, mobylet: true, muhendis: true, katil: true },
    belge: {
      'ua-mektup': '[Gözlem: Mektubun dördüncü paragrafında gözleri duruyor.] Mühendis... Bana yazmış.',
      'ua-bariyer': '[Gözlem: Beşinci satırda gözleri kalıyor.] Cabbar “mühendis” sanmış.',
      'ua-pansiyon': 'Neşe Hanım yazmış demek. Doğru yazılmış.',
      'ua-balistik': '[Gözlem: Raporu okurken duruyor.] Parmak izi yok diyor.',
      'ua-rusvet': '[Gözlem: Çözümü okurken yüzü beyazlıyor.] Selami Bey’in defteri.',
      'ua-selami2': 'Selami Bey ikinci kez geldiğini söylemiş. Ben yanındaydım.',
      'ua-sayim': 'Rakamlar benim defterimdekilerle tutmuyor.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });
})();
