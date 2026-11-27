/* Dosya: alfabe. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'alfabe', zorluk: 2,
    no: 'Dosya 1989/0404',
    baslik: 'Alfabe',
    yer: 'Sirkeci, İstanbul',
    brifing: [
      '14 Şubat 1989 salı akşamı Sirkeci’de büro makineleri ithalatçısı Aziz Aksoy (58) kendi dükkânının deposunda ölü bulundu. Ertesi gün Gece Postası gazetesine daktiloyla yazılmış, “A” harfiyle başlayan bir mektup geldi: “A. Aziz Aksoy. Alfabe başladı.” Sonraki yedi salı günü yedi mektup daha geldi; B’den H’ye, ölen yedi kişinin adıyla. 4 Nisan’daki H’den sonra mektuplar kesildi.',
      'Polis “Alfabe Katili” adını koydu ve sekiz ölümü tek elden saydı. Dizi Ç’yi ve Ğ’yi atlıyordu; mektuplar İtalyan klavyeli bir Olivetti’yle yazılmıştı. Şüphe gazeteciye ve cenaze görevlilerine kaydı, kimse tutuklanamadı. Dosya fail bilinmeyen sekiz cinayet olarak soğuk arşive girdi.',
      'Mektuplar harfleri sayar. Kimse hangi harfin hangi saatte yazıldığını saymamış.'
    ],
    supheliler: [
      { id: 'af-vedat', ad: 'Vedat Gençer', rol: '41, Aksoy Büro Makineleri’nin ortağı, muhasebe ve ithalat sorumlusu.' },
      { id: 'af-fikret', ad: 'Fikret Ayan', rol: '37, Gece Postası adliye muhabiri. Mektupların adresi.' },
      { id: 'af-meral', ad: 'Meral Aksoy', rol: '46, Aziz Aksoy’un eşi. İtalyanca öğretmeni.' },
      { id: 'af-sedat', ad: 'Sedat Pamuk', rol: '33, belediye cenaze işleri görevlisi. Ölülerin altısında nakli yapan.' }
    ],
    belgeler: [
      {
        id: 'af-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı (Aziz Aksoy)',
        alanlar: [['Tarih', '14 Şubat 1989, 18.10'], ['Yer', 'Sirkeci, Büro Han, Aksoy Büro Makineleri deposu'], ['Düzenleyen', 'Eminönü Karakolu, Komiser Yardımcısı Nusret Aydemir']],
        metin: [
          'Dükkânı temizleyen Fatma Kılıç (52) 17.40’ta kepengi anahtarla açıp depoya girdi, Aziz Aksoy’u yüzüstü ölü buldu. Dükkân sabahtan beri kapalıydı; kepenk dışarıdan asma kilitle kilitliydi. Kilidin anahtarlarından biri maktulün cebinde, biri ortak Vedat Gençer’de, biri Fatma Kılıç’tadır.',
          'Ensede ezik; yanında dökme demir, 4 kiloluk bir yazı makinesi kaidesi bulundu. Deponun yan kapısı içeriden sürgülü. Raflarda yirmi kadar daktilo, hesap makinesi ve karbon kâğıdı kolileri var.',
          'Doktor muayenesi: ölüm “06.00 ile 12.00 arası”; depo soğuktur, ölü sertliği ve lekeleri gecikmiştir. Maktulün 13.00 sularında dükkânda görüldüğüne dair bir bilgi yoktur.',
          'Ortak Vedat Gençer ifadesinde sabah Bursa’ya gittiğini bildirmiştir. Gece Postası’na ertesi gün (15 Şubat) “A” harfli bir mektup gelmiştir (bkz. dizi tablosu).'
        ]
      },
      {
        id: 'af-dizi', grup: 'Olay yeri', tur: 'tablo', ad: 'Alfabe dizisi: sekiz ölüm ve sekiz mektup',
        aciklama: 'Polisin derlediği tablo. Ölenlerin adları baş harfleriyle sıralıdır; mektupların damgası hepsinde Sirkeci PTT’dir. Yaşlar ve resmî nedenler olay tutanaklarındandır.',
        sutunlar: ['Harf', 'Ölüm ya da bulunma', 'Ölen', 'Resmî neden', 'Mektup damgası'],
        satirlar: [
          ['A', '14 Şubat, bulunma 17.40, Sirkeci', 'Aziz Aksoy (58)', 'Ensede ezik, saldırı', '14 Şubat, sabah vardiyası (08–12)'],
          ['B', '21 Şubat, Fatih', 'Behçet Başaran', 'Evinde kalp krizi', '22 Şubat'],
          ['C', '28 Şubat, Kadıköy', 'Cemile Cömert', 'Hastanede yaşlılık', '1 Mart'],
          ['D', '7 Mart, E-5, Bakırköy', 'Davut Doğan (35)', 'Trafik kazası', '8 Mart'],
          ['E', '14 Mart, Üsküdar', 'Ercüment Eken', 'Merdivenden düşme', '15 Mart'],
          ['F', '21 Mart, Kadıköy sahil', 'Fehime Fırat', 'Denizde boğulma', '22 Mart'],
          ['G', '28 Mart, Tuzla', 'Gökhan Gül (27)', 'Tersanede iş kazası', '29 Mart'],
          ['H', '4 Nisan, Şişli', 'Hamdi Halıcı', 'Hastanede kalp', '5 Nisan']
        ]
      },
      {
        id: 'af-mektup', grup: 'Olay yeri', tur: 'el', daktilo: true, ad: 'Mektuplardan örnekler (Gece Postası’na gelenler)',
        satirlar: [
          { t: 'A. 14 SUBAT. AZIZ AKSOY. SIRKECI. DEPODA. ALFABE BASLADI. SIRADAKI B.' },
          { t: 'B. 21 SUBAT. BEHCET BASARAN, 63 YASINDA. FATIH. SESSIZ. SIRADAKI C.' },
          { t: 'E. 14 MART. ERCUMENT EKEN, 68 YASINDA. USKUDAR. MERDIVEN. SIRADAKI F.' },
          { t: 'F. 21 MART. FEHMI FIRAT. KADIKOY. DENIZ. SIRADAKI G.' },
          { t: 'H. 4 NISAN. HAMDI HALICI. CERRAHPASA. BUGUNLUK ALFABE BU KADAR.' }
        ]
      },
      {
        id: 'af-ilan', grup: 'Olay yeri', tur: 'tablo', ad: 'Gece Postası vefat ilanları (yayımlanan hâlleri)',
        aciklama: 'Gazetenin ilan sayfasında, ölümden bir gün sonra yayımlanan vefat ilanlarından seçmeler.',
        sutunlar: ['Gazete tarihi', 'İlanda yazan'],
        satirlar: [
          ['22 Şubat', 'Behçet Başaran (63), Fatih. Aziz Fatih’te toprağa verilecektir.'],
          ['1 Mart', 'Cemile Cömert (79), Kadıköy.'],
          ['8 Mart', 'Davut Doğan (35), Bakırköy.'],
          ['15 Mart', 'Ercüment Eken (68), Üsküdar.'],
          ['22 Mart', 'Fehmi Fırat, Kadıköy.'],
          ['5 Nisan', 'Hamdi Halıcı, Cerrahpaşa Hastanesi’nde vefat etmiştir.']
        ]
      },
      {
        id: 'af-eslestir', grup: 'Olay yeri', tur: 'bulmaca', tip: 'eslestir', ad: 'Mektup ve ilan',
        aciklama: 'Mektupların dört satırı, gazetenin ilan sayfasındaki dört ilanla aynı ayrıntıları taşıyor. Her mektup satırını, ayrıntısının geçtiği ilanla eşleştir.',
        solBaslik: 'Mektuptaki ayrıntı', sagBaslik: 'Gece Postası ilanı',
        sol: [
          { id: 'l1', t: 'B mektubu: “63 yaşında”' },
          { id: 'l2', t: 'E mektubu: “68 yaşında”' },
          { id: 'l3', t: 'F mektubu: “Fehmi Fırat”' },
          { id: 'l4', t: 'H mektubu: “Cerrahpaşa”' }
        ],
        sag: [
          { id: 'i1', t: '22 Şubat ilanı: Behçet Başaran (63)' },
          { id: 'i2', t: '15 Mart ilanı: Ercüment Eken (68)' },
          { id: 'i3', t: '22 Mart ilanı: Fehmi Fırat' },
          { id: 'i4', t: '5 Nisan ilanı: Hamdi Halıcı, Cerrahpaşa Hastanesi’nde' },
          { id: 'i5', t: '1 Mart ilanı: Cemile Cömert (79)' },
          { id: 'i6', t: '8 Mart ilanı: Davut Doğan (35)' }
        ],
        dogru: { l1: 'i1', l2: 'i2', l3: 'i3', l4: 'i4' },
        acar: ['af-nufus'],
        basari: 'Mektuplardaki yaşlar, ad ve hastane gazete ilanındaki yazımla birebir. Mektubu yazan bu ayrıntıları ilandan almış. Nüfus ve sağlık kayıtları istendi.'
      },
      {
        id: 'af-nufus', grup: 'Kayıtlar', tur: 'tablo', ad: 'Nüfus ve sağlık kayıtları: B’den H’ye ölenler', kilitli: true,
        aciklama: 'Nüfus Müdürlüğü ve hastane kayıtlarından derlenen gerçek bilgiler.',
        sutunlar: ['Harf', 'Ölen', 'Gerçek yaş / bilgi', 'Sağlık kaydı özeti'],
        satirlar: [
          ['B', 'Behçet Başaran', '61 yaşında', 'Evinde kalp krizi, doktor raporlu; şüpheli bulgu yok'],
          ['C', 'Cemile Cömert', '79 yaşında', 'Uzun süreli hastalık; hastanede öldü'],
          ['D', 'Davut Doğan', '35 yaşında', 'E-5’te kamyonla çarpışma; sürücü tutuklu, kaza'],
          ['E', 'Ercüment Eken', '66 yaşında', 'Merdivenden düşme, tanıklı; şüpheli bulgu yok'],
          ['F', 'Fehime Fırat (adı “Fehmi” değil)', '54 yaşında', 'Depresyon tedavisi görüyordu, intihar notu var'],
          ['G', 'Gökhan Gül', '27 yaşında', 'Tersanede çalışma sırasında düşen halat makarası'],
          ['H', 'Hamdi Halıcı', '70 yaşında', 'Haseki Hastanesi’nde öldü (Cerrahpaşa değil); kalp yetmezliği']
        ]
      },
      {
        id: 'af-sezar', grup: 'Evden', tur: 'bulmaca', tip: 'sezar', mod: 'anahtar', anahtar: 'AKSOY', ad: 'Aziz Aksoy’un kasa defterinin son satırı',
        aciklama: 'Aziz Aksoy’un kasa defterinin son sayfasında, 13 Şubat tarihli anlamsız harflerden oluşan bir satır var. Satırın başında “anahtar: dükkânın adı” yazıyor. Dükkânın adı Aksoy Büro Makineleri. Anahtar sözcük adın ilk sözcüğüdür; her harf anahtarın sıradaki harfi kadar kaydırılmış.',
        sifreli: 'VÖÜOS OA ÜEÖT ZSBĞNÖPY CEPMŞÖ DTKY PAGMY',
        cevap: 'VEDAT ON DORT MAKINEYI DEFTER DISI SATTI',
        acar: ['af-defter'],
        basari: 'Aziz Aksoy ölümünden bir gün önce ortağının on dört makineyi defter dışı sattığını kendi şifresiyle yazmış. Gizli stok defteri açıldı.'
      },
      {
        id: 'af-defter', grup: 'Evden', tur: 'el', ad: 'Aziz Aksoy’un gizli stok defteri, 13 Şubat', kilitli: true,
        satirlar: [
          { t: '13 Şubat. Stok sayımı bitti. 1987 ve 1988’de 14 makine defterde yok. Vedat’ın elinden geçmiş, parası bana gelmemiş.' },
          { t: 'Lettera 32 İtalyan klavyeli üç makine: biri İtalyan Lisesi’ne (4410), biri Fikret Bey’e (4413), biri depoda demo (4417). Demo makine depodan kayboldu; Vedat “tamire götürdüm” diyor.' },
          { t: 'Yarın sabah dükkâna erken gelip Vedat’la hesaplaşacağım. Ortaklığı bitireceğim, savcıya gideceğim.' },
          { t: 'Meral’e söylemedim. Evin tapusunu kendi adıma geri alacağım.' }
        ]
      },
      {
        id: 'af-ptt', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Kadir Aras (Sirkeci PTT memuru)', kisi: 'Kadir', kilitli: true,
        satirlar: [
          { k: 'C', id: 'pt1a', t: '14 Şubat sabahı 08.40’ta Aksoy Büro’nun ortağı Vedat Gençer pullu bir zarfla gişeme geldi. Gece Postası adresli, daktilo yazılı zarfı kendi elimden damgalattı. Vedat Bey sık gelir, tanırım.' },
          { k: 'C', id: 'pt1b', t: 'O sabah vardiya 08.00’de başlamıştı. Kutu 09.00’da boşaltılır; zarf o boşaltmayla gazeteye gitti.' },
          { k: 'C', id: 'pt1c', t: 'Polis bana hiç sormadı. Aksoy öldü haberini akşam duydum; sabah ortağının zarfını hatırlayınca “bu mu?” demedim, ilgisi yoktur sandım.' }
        ]
      },
      {
        id: 'af-komsu', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Zehra Yıldız (Aksoy’ların komşusu)', kisi: 'Zehra',
        satirlar: [
          { k: 'C', id: 'kz1a', t: '14 Şubat sabahı 07.20’de Meral Hanım topuklu ayakkabılarıyla, paltosunu giyerek apartmandan çıktı. “Sirkeci’ye, Aziz’e gidiyorum” dedi, taksi çevirdi.' },
          { k: 'C', id: 'kz1b', t: 'Aziz Bey o sabah evden 06.30’da çıkmıştı, “erken açacağım” demişti. Meral Hanım öğleye doğru dönmüş, odasına kapanmıştı.' },
          { k: 'C', id: 'kz1c', t: 'Aralarında son aylarda kavga eksik olmuyordu. Tapu meselesi diye duydum.' }
        ]
      },
      {
        id: 'af-daktilo', grup: 'Kayıtlar', tur: 'rapor', ad: 'Daktilo karşılaştırma raporu', kilitli: true,
        alanlar: [['Tarih', '10 Nisan 1989'], ['Kurum', 'Emniyet Kriminal Laboratuvarı'], ['Konu', 'Mektupların yazıldığı daktilonun belirlenmesi']],
        metin: [
          'Sekiz mektubun hepsi İtalyan klavyeli, Olivetti Lettera 32 marka bir makineyle yazılmıştır. Makinede Ç, Ğ, Ş, İ, Ö, Ü, I harfleri yoktur; küçük “e”nin ortası çukur, büyük “R”nin bacağı kırıktır.',
          'Fikret Ayan’ın makinesinden alınan örnek mektuplarla uyuşmuyor: harf yükseklikleri ve çukur “e” yoktur.',
          'Aksoy Büro Makineleri’nin deposundaki demo makineden (seri no 4417) alınan örnek, mektuplarla her bakımdan uyuşmaktadır. Makine olay gününden sonra depoda bulunamamıştır; örnek, aynı model ve numaralı başka bir makineden alınmıştır.',
          'Satış kayıtlarına göre 1988’de İtalyan klavyeli Lettera 32 satışı iki adettir: seri 4410 (İtalyan Lisesi) ve seri 4413 (Fikret Ayan, Ocak 1988). 4417 stokta görünür.'
        ]
      },
      {
        id: 'af-vedat1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Vedat Gençer (1)', kisi: 'Vedat',
        satirlar: [
          { k: 'C', id: 'vd1a', t: 'Aziz’le yirmi yıllık ortaklığımız vardı. Büro makineleri ithal ederiz; ben muhasebe ve ithalata bakarım.' },
          { k: 'C', id: 'vd1b', t: '14 Şubat sabahı 07.30’da Kabataş’tan Yalova feribotuna bindim, Bursa’da bir toptancıya gittim. Akşama kadar Bursa’daydım, 20.00 gibi döndüm.' },
          { k: 'C', id: 'vd1c', t: 'Aziz o sabah evden beni aradı: “dükkânı ben açarım” dedi. Sonra konuşmadık. Akşam Fatma Hanım’ın bağırdığını duyunca koştum.' },
          { k: 'C', id: 'vd1d', t: 'Mektuplar bir delinin işi. Daktilo konusunda bilgim yok; dükkânda İtalyan klavyeli yüzlerce makine satarız.' },
          { k: 'G', t: 'Cebindeki anahtar demetini şıngırdatıyor.' }
        ]
      },
      {
        id: 'af-fikret1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Fikret Ayan (1)', kisi: 'Fikret',
        satirlar: [
          { k: 'C', id: 'fk1a', t: 'Gece Postası’nda adliye muhabiriyim. Mektuplar bana adreslendiği için gazetede ilk ben okudum.' },
          { k: 'C', id: 'fk1b', t: 'Mektupların hiçbirini ben yazmadım. Benim makinem Türkçe klavyelidir; İtalyan klavyeli makinem olmadı.' },
          { k: 'C', id: 'fk1c', t: 'Mektupları geldiği gün polise haber verdim, kimseden saklamadım.' },
          { k: 'C', id: 'fk1d', t: 'Haberleri benim imzamla çıktı, evet; ama bu ölümleri fırsat bilmedim, görevimi yaptım.' },
          { k: 'G', t: 'Kalemini parmakları arasında çevirip duruyor.' }
        ]
      },
      {
        id: 'af-meral1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Meral Aksoy (1)', kisi: 'Meral',
        satirlar: [
          { k: 'C', id: 'ml1a', t: 'Aziz’le yirmi dört yıl evliydik. Son yıllarda aramız soğumuştu ama boşanmayı düşünmedik.' },
          { k: 'C', id: 'ml1b', t: 'Aziz’in işlerine karışmazdım. Ortağı Vedat’ı hiç sevmezdim, ama iş bilmem.' },
          { k: 'C', id: 'ml1c', t: '14 Şubat sabahı evden hiç çıkmadım. Moda’daki evde dikiş dikiyordum; Aziz’i en son kahvaltıda gördüm.' },
          { k: 'C', id: 'ml1d', t: 'Aziz’in vasiyeti ya da sigortasından haberim yok. Evin tapusu bizim adımıza.' },
          { k: 'G', t: 'Mendilini avucunda katlayıp açıyor.' }
        ]
      },
      {
        id: 'af-sedat1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Sedat Pamuk (1)', kisi: 'Sedat',
        satirlar: [
          { k: 'C', id: 'sd1a', t: 'Belediye cenaze işlerinde on iki yıldır çalışırım. Ölenlerin nakli, yıkama, kefen işleri bana düşer.' },
          { k: 'C', id: 'sd1b', t: 'Sekiz ölümün altısında ben vardım; ama hepsi doktor raporlu doğal ya da kaza ölümleriydi. Polis beni bu yüzden sorguladı.' },
          { k: 'C', id: 'sd1c', t: 'Mektuplarla işim yok. Daktilo kullanmayı bilmem. İlanları ben vermem, aileler verir.' },
          { k: 'C', id: 'sd1d', t: 'Cenazelerden hiçbir şey almadım. Gazetecilerle de konuşmam.' },
          { k: 'G', t: 'Ellerini pantolonunun üstüne koyup parmaklarını açıp kapatıyor.' }
        ]
      },
      {
        id: 'af-meral2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Meral Aksoy (2)', kisi: 'Meral', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ml2a', t: 'Yalan söyledim. 07.20’de Sirkeci’ye gittim; Aziz’le tapu için konuşacaktım. 08.10’da dükkâna vardım, kepenk inikti, kapıyı çaldım, açılmadı. Aziz içerideydi, sesi gelmiyordu.' },
          { k: 'C', id: 'ml2b', t: 'Karşıdaki kahvede 08.50’ye kadar oturdum. 08.40’ta PTT’den Vedat’ın çıktığını gördüm; elinde bir şey yoktu, hızla Büro Han’ın arkasına yürüdü. Seslenmedim; Aziz’in beni gördüğünü sanırdı.' },
          { k: 'C', id: 'ml2c', t: 'Eve döndüm, hiçbir şey söylemedim. Polis beni suçlar diye korktum. Aziz’i öldürmedim.' }
        ]
      },
      {
        id: 'af-karar', grup: 'Kayıtlar', tur: 'rapor', ad: 'Soruşturma özeti ve kapanış tutanağı',
        alanlar: [['Tarih', '3 Ağustos 1989'], ['Düzenleyen', 'İstanbul Cumhuriyet Başsavcılığı'], ['Karar', 'Fail bilinmeyen sekiz cinayet. Dosya zamanaşımı beklemek üzere arşive.']],
        metin: [
          '14 Şubat–4 Nisan 1989 arasında sekiz kişinin sırayla ölümü “Alfabe Katili”ne atfedilmiş, mektuplar tek faile ait sayılmıştır.',
          'Gece Postası muhabiri Fikret Ayan ile belediye cenaze görevlisi Sedat Pamuk’un ifadeleri alınmış, ikisi de yeterli delil bulunamadığından serbest bırakılmıştır.',
          'Ortak Vedat Gençer ve eş Meral Aksoy’un ifadeleri Aziz Aksoy cinayetiyle ilgili olarak ayrıca dosyaya konmuştur; mektuplarla ilgisi kurulamamıştır.',
          'Ekler: Ek-1 olay tutanağı. Ek-2 mektup sureti. Ek-3 daktilo raporu. Ek-4 Aksoy Büro Makineleri satış ve stok defterinin 1987–88 sayfaları (ekte sunulmuştur). Ek-5 ifadeler.'
        ]
      }
    ],
    celiskiler: [
      { id: 'af-c1', ifade: 'ml1c', kanit: 'af-komsu', satir: 'kz1a', acar: ['af-meral2', 'af-ptt'], sonuc: 'Meral 14 Şubat sabahı evden hiç çıkmadığını söylemişti; komşusu onu 07.20’de “Sirkeci’ye, Aziz’e gidiyorum” diyerek taksiye binerken görmüş. Meral yeniden sorgulandı; o sabah Sirkeci’deki PTT memuru da dinlendi.' },
      { id: 'af-c2', ifade: 'vd1b', kanit: 'af-ptt', satir: 'pt1a', acar: ['af-daktilo'], sonuc: 'Vedat 07.30’da Yalova feribotuyla Bursa’ya gittiğini söylemişti; PTT memuru onu 08.40’ta Sirkeci’de, Gece Postası adresli daktilo yazılı zarfı postalarken görmüş. Mektup A, ölüm bulunmadan önce atılmış. Daktilo karşılaştırma raporu açıldı.' },
      { id: 'af-c3', ifade: 'fk1b', kanit: 'af-daktilo', satir: 'm3', acar: [], sonuc: 'Fikret İtalyan klavyeli makinesi olmadığını söylemişti; satış kayıtlarında Ocak 1988’de dükkândan 4413 numaralı İtalyan klavyeli Lettera 32 almış. Ama kriminal örnek mektuplarla uyuşmuyor; mektuplar depodaki demo makineyle yazılmış.' }
    ],
    rapor: {
      katil: {
        soru: 'Aziz Aksoy’u kim öldürdü ve mektupları kim yazdı?',
        secenekler: [
          { id: 'af-vedat', t: 'Vedat Gençer' }, { id: 'af-fikret', t: 'Fikret Ayan' }, { id: 'af-meral', t: 'Meral Aksoy' },
          { id: 'af-sedat', t: 'Sedat Pamuk' }, { id: 'kimse', t: 'Kimse. Sekiz kişiyi öldüren, kimliği belirsiz bir seri katil.' }
        ],
        dogru: 'af-vedat'
      },
      yontem: {
        soru: 'Ne oldu?',
        secenekler: [
          { id: 'bir', t: 'Aziz depoda arkadan vurularak öldürüldü; sonraki yedi doğal ölüm gazeteden izlenip onlara sahip çıkılarak cinayet bir seriye gömüldü.' },
          { id: 'sekiz', t: 'Sekiz kişi sırayla öldürüldü; her ölüm doğal ya da kaza gibi gösterilip arkasından mektupla duyuruldu.' },
          { id: 'zehir', t: 'Aziz depoda öldürüldü, sonra seçilen yedi kişi zehirlenerek harf sırası tamamlandı; mektuplar cenazelerle birlikte geçirildi.' },
          { id: 'ortak', t: 'Aziz’in ölümü iki kişi arasında kurgulandı; yedi ölüm ise aralarındaki bir ceset kaçakçılığı yüzünden duyuruldu.' }
        ],
        dogru: 'bir'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'defter', t: 'Defter dışı satışların ortaya çıkıp ortaklığın bitecek olması; cinayetin bir delinin işi gibi görünmesini istemek.' },
          { id: 'sansasyon', t: 'Sansasyonel haberlerle ünlenip tirajı yükseltmek için bir cinayet dizisi uydurmak ve kendini öne çıkarmak.' },
          { id: 'tapu', t: 'Boşanma ve ev tapusu yüzünden eşinden kurtulmak; kimsenin kuşkulanmayacağı bir cinayet dizisi kurmak.' },
          { id: 'kefen', t: 'Ölülerin eşyalarından ve cenazelerden gelen küçük kârı korumak ve polisin ilgisini başka yöne çekmek.' }
        ],
        dogru: 'defter'
      },
      kanit: {
        anahtar: ['af-ptt', 'af-daktilo', 'af-defter', 'af-nufus', 'af-meral2', 'af-komsu', 'af-ilan', 'af-mektup', 'af-dizi', 'af-olay'],
        agirlar: ['af-ptt', 'af-daktilo', 'af-defter', 'af-nufus', 'af-meral2', 'af-komsu'],
        agir: 3
      }
    },
    iz: {
      belge: 'af-karar', satir: 'm3',
      bulundu: 'Ek-4’ün yerinde, Ek-3 ile Ek-5 arasında kurumuş bir karanfil yaprağı. Aksoy Büro Makineleri’nin stok defteri sayfaları dosyada yok. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: stok defteri kaybolunca demo makinenin 4417 numaralı Olivetti olduğu ve on dört makinenin defter dışı satıldığı kanıtlanamaz oldu. Aksoy Büro’yu tek başına devralan Vedat Gençer’in.',
      kart: {
        baslik: 'Dosya zimmet kartı: 1989/0404',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '17.01.1990 | giriş | H. Kalın    | -',
          '08.06.1990 | çıkış | H. Kalın    | M.A.',
          '22.06.1990 | iade  | H. Kalın    | M.A.',
          '09.10.1991 | çıkış | H. Kalın    | T.B.',
          '15.04.1992 | iade  | H. Kalın    | T.B.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle. 1990 satırlarında paraf başka kalem.'
      }
    },
    itiraf: [
      'Vedat Gençer (78) Eylül 2026’da, PTT memurunun ifadesi ve gizli stok defteri önüne konunca konuştu.',
      '“Aziz depoya o sabah erken geldi; yedi buçukta. Defteri açtı, on dört makineyi saydı. ‘Savcıya gidiyorum’ dedi. Kaidenin dökme demiri elimin altındaydı. Sonra aklım başıma geldi: bu bir ortak cinayeti olarak görünecek, ben ilk şüpheliyim. Kepengi indirdim, zarfı daktilodan çektim, postaladım.',
      'Mektuplarla kendi cinayetimi bir çılgının işi gibi gösterecektim. Her hafta bir ölenin adını gazeteden seçtim; ölümlerin hiçbirini ben yapmadım. Ç ve Ğ’yi yazamadığım için atladım. Daktilo, depoda, benim makinemdi; onu kaybetmeyi unuttum.”'
    ]
  });

  var AF = {
    mektup: ['mektup', 'zarf', 'gazete', 'gece postasi', 'yazdi', 'yazan', 'imza', 'kimin yazdi'],
    harf: ['harf', 'alfabe', 'sira', 'siradaki', 'atla', 'eksik', 'c ve g', 'neden yok', 'tek tek'],
    daktilo: ['daktilo', 'olivetti', 'lettera', 'klavye', 'italyan', 'makine', 'yazi makine', 'demo', '4417', '4413'],
    ptt: ['ptt', 'pul', 'posta', 'damga', 'postala', 'sirkeci'],
    ilan: ['ilan', 'vefat', 'olum haber', 'ilan sayfa', 'yas', 'hata'],
    ibre: ['bursa', 'yalova', 'feribot', 'kabatas', 'toptanci', 'otobus'],
    dukkan: ['dukkan', 'depo', 'kepenk', 'kilit', 'anahtar', 'kaide', 'bury', 'buro han'],
    ortak: ['ortak', 'ortaklik', 'stok', 'sayim', 'defter', 'ithalat', 'muhasebe', 'makineyi', 'satis'],
    tapu: ['tapu', 'bosan', 'miras', 'sigorta', 'vasiyet', 'ev '],
    cenaze: ['cenaze', 'nakil', 'kefen', 'yikama', 'gassal', 'belediye', 'morg', 'olu'],
    aziz: ['aziz', 'aksoy', 'maktul', 'kocan', 'kocaniz', 'esiniz', 'ortagin'],
    vedat: ['vedat', 'gencer', 'ortagi'],
    fikret: ['fikret', 'ayan', 'muhabir', 'gazeteci'],
    meral: ['meral', 'dul', 'esi ', 'karisi'],
    sedat: ['sedat', 'pamuk', 'cenazeci', 'cenaze haber', 'kimden aldin', 'kaynak'],
    komsu: ['komsu', 'zehra', 'apartman', 'moda'],
    fatma: ['fatma', 'temizlik', 'kilic']
  };
  var AF_AGIR = ['af-ptt', 'af-daktilo', 'af-defter', 'af-nufus', 'af-meral2'];
  var AF_KONU = '14 Şubat sabahı, mektuplar ve harfler, daktilo, PTT ve damga, ilanlar, Aksoy Büro ve depo, ortaklık ve stok, tapu ve miras, cenaze işleri';
  S.ornekEkle('alfabe', {
    _: [
      { baslik: 'Sabah', sorular: ['14 Şubat sabahı neredeydin?', 'Aziz’i en son ne zaman gördün?', 'Dükkânın anahtarı kimde?', 'Kepengi kim indirdi?'] },
      { baslik: 'Mektuplar', sorular: ['Mektupları kim yazmış olabilir?', 'Hangi daktilo yazdı?', { q: 'Mektupta yaş neden yanlış?', gerek: { okundu: 'af-ilan' } }, { q: 'A mektubu ne zaman postalanmış?', gerek: { okundu: 'af-dizi' } }] }
    ],
    'af-vedat': [{ baslik: 'Vedat', sorular: ['Bursa’da kimi gördün?', 'Stok sayımı ne zaman yapıldı?', 'Demo makine nerede?'] }],
    'af-fikret': [{ baslik: 'Fikret', sorular: ['Makineni nereden aldın?', 'Mektuplar sana neden geldi?', 'Ölüm haberlerini kimden aldın?'] }],
    'af-meral': [{ baslik: 'Meral', sorular: ['Aziz’le tapu için kavga mı ettiniz?', 'İtalyanca öğretmenisin, İtalyan daktilosu kullanır mısın?', 'Sabah kaçta uyandın?'] }],
    'af-sedat': [{ baslik: 'Sedat', sorular: ['Altı cenazede nasıl bulundun?', 'Gazetecilerle konuşur musun?', 'Belediyede kimle çalışıyorsun?'] }]
  });

  S.ekle('af-vedat', {
    ad: 'Vedat', konuAdlari: AF_KONU, agirlar: AF_AGIR,
    serbest: ['İş konuşalım isterseniz. [Gözlem: Anahtar demetini şıngırdatıyor.]', 'Sorunuz net değil.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Vedat Gençer. Kırk bir yaşındayım. Aksoy Büro Makineleri’nin ortağıyım, muhasebe ve ithalata bakarım.' },
      {
        id: 'aksam', k: k(K.aksam, ['14 subat', 'sabah', 'bursa', 'yalova', 'feribot']), ifade: { id: 'vd1b', t: '14 Şubat sabahı 07.30’da Yalova feribotuyla Bursa’ya gitti; 20.00 gibi döndü.' }, c: function (x) {
          if (x.celiski('af-c2') || x.goster('af-ptt')) return 'Bursa’ya gitmedim. Sirkeci’deydim... Aziz’le tartıştık. Gerisini söylemek istemiyorum. [Gözlem: Anahtarları masaya bırakıyor.]';
          return '14 Şubat sabahı 07.30’da Kabataş’tan Yalova feribotuna bindim, Bursa’da bir toptancıya gittim. Akşama kadar Bursa’daydım, 20.00 gibi döndüm.';
        }
      },
      { id: 'dogr', w: 3, k: ['tek miydin', 'dogrula', 'kim gordu', 'kim gormus', 'goren', 'sahit', 'tanik', 'kanitla', 'bilet'], c: function (x) { return x.celiski('af-c2') ? 'Bursa’daki toptancı beni görmedi, çünkü gitmedim. Bilet de almadım.' : 'Feribotta kalabalıktı, kimseyi tanımam. Bursa’daki toptancıyla da öğleden sonra buluştuk; adını veririm.'; } },
      { id: 'ortak', k: AF.ortak, ifade: { id: 'vd1a', t: 'Aziz’le yirmi yıllık ortaklık; muhasebe ve ithalata o bakıyor.' }, c: function (x) { return x.goster('af-defter') ? 'Defterdeki on dört makine... evet, sattım. Aziz öğrenmişti; ama öldürmem için bir sebep değildi. [Gözlem: Parmakları titriyor.]' : 'Aziz’le yirmi yıllık ortaklığımız vardı. Büro makineleri ithal ederiz; ben muhasebe ve ithalata bakarım.'; } },
      { id: 'aziz', k: AF.aziz, ifade: { id: 'vd1c', t: 'Aziz o sabah evden aradı, “dükkânı ben açarım” dedi.' }, c: 'Aziz sert ama dürüst bir adamdı. O sabah evden beni aradı: “dükkânı ben açarım” dedi. Sonra konuşmadık. Akşam Fatma Hanım’ın bağırdığını duyunca koştum.' },
      { id: 'daktilo', k: AF.daktilo, ifade: { id: 'vd1d', t: 'Mektuplar bir delinin işi; dükkânda İtalyan klavyeli yüzlerce makine satılır.' }, c: function (x) { return x.goster('af-daktilo') ? 'Demo makine depodaydı, evet; 4417. Tamire götürdüm demiştim. [Gözlem: Gözlerini kaçırıyor.] Kimsenin hesabını tutmazdım.' : 'Dükkânda İtalyan klavyeli makine satarız; yüzlerce. Ben daktilo bilmem; mektuplar bir delinin işi.'; } },
      { id: 'mektup', k: AF.mektup, c: 'Mektupları gazetede okudum. Bir hasta aklın yazısı. Aziz’in adı da içinde olunca elim ayağım titredi.' },
      { id: 'harf', k: AF.harf, c: 'Alfabe diye bir şey varmış; polis öyle diyor. Ç’yi ve Ğ’yi atlamış, doğru; ama bunun ne anlama geldiğini bilmem.' },
      { id: 'ptt', k: AF.ptt, c: function (x) { return x.goster('af-ptt') ? 'PTT’ye zarf bıraktım, doğru. Yani... bir mektup postaladım. [Gözlem: Başını eğiyor.]' : 'Sirkeci PTT’sini bilirim; pul alırım, ihracat evrakı gönderirim. O gün gitmedim.'; } },
      { id: 'dukkan', k: AF.dukkan, c: 'Kepenkte asma kilit var; anahtardan üç tane. Aziz’de, bende, Fatma Hanım’da. Depoyu ben nadiren açarım.' },
      { id: 'ilan', k: AF.ilan, c: 'Vefat ilanlarını bilmem. Gazeteyi sabahları okurum, işime bakarım.' },
      { id: 'meral', w: 2.2, k: AF.meral, c: 'Meral Hanım kibar bir kadın. Aziz’le aralarında tapu meselesi vardı, Aziz bana anlatmıştı.' },
      { id: 'fikret', w: 2.2, k: AF.fikret, c: 'Fikret Bey gazeteci. Birkaç kez dükkâna geldi, makine aldı. Polis onu çok sorguladı.' },
      { id: 'sedat', w: 2.2, k: AF.sedat, c: 'Cenaze görevlisi. Tanımam; polis onun da peşindeydi.' },
      { id: 'tapu', k: AF.tapu, c: 'Aziz evin tapusunu karısından geri alacağını söylerdi. Benim işim değil.' },
      { id: 'fatma', k: AF.fatma, c: 'Fatma Hanım yıllardır dükkânı temizler. 17.40’ta cesedi o buldu, zavallı kadın.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.celiski('af-c1') ? 'Meral Hanım o sabah Sirkeci’deymiş... Bilmem, belki. Ya da Fikret; mektupları o yazmış olabilir.' : 'Fikret Bey. Mektuplar ona geliyordu, haberleriyle şöhret oldu. Ya da Sedat; ölülerin hepsinde onun eli var.'; } },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Uzun süre sessiz kalıyor.] Aziz’le tartıştık. Defteri bulmuştu. Savcıya gideceğini söyledi.',
            'Kaide elimdeydi. Vurdum. Kepengi indirdim, kapıyı kilitledim. 08.40’ta PTT’ye gittim.',
            'Mektubu daktiloda yazmıştım. Seri katil ayrıntısını sonradan ekledim, ölümleri gazeteden izledim; kendim kimseye dokunmadım.'
          ], 'Ben mi? Yirmi yıllık ortağımı mı? [Gözlem: Anahtarları sıkıca tutuyor.]');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Bursa’ya gitmedim, evet. Başka bir yalan yok.' : 'Yalan söylemedim.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukatım var, ama şimdilik sorun.' }
    ],
    devam: { aksam: true, ortak: true, katil: true },
    belge: {
      'af-ptt': '[Gözlem: İlk satırda parmağı duruyor.] Kadir Bey beni tanır; evet gittim. Yani... bir zarf verdim.',
      'af-daktilo': '[Gözlem: Dördüncü paragrafı okuyor.] 4417 demo makine... tamire göndermiştim.',
      'af-defter': '[Gözlem: İkinci satırda duruyor.] Aziz bunu yazmış. Bilmiyordum.',
      'af-nufus': 'Ölenleri tanımam. Kayıtlar bizi ilgilendirmez.',
      'af-meral2': '[Gözlem: İkinci satıra bakıyor.] Meral beni görmüş demek.',
      _: 'Bununla ilgim yok.'
    }
  });

  S.ekle('af-fikret', {
    ad: 'Fikret', konuAdlari: AF_KONU, agirlar: AF_AGIR,
    serbest: ['Habercilik üzerine konuşuruz. [Gözlem: Kalemini çeviriyor.]', 'Anlamadım.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Fikret Ayan. Otuz yedi yaşındayım. Gece Postası’nda adliye muhabiriyim.' },
      {
        id: 'aksam', k: k(K.aksam, ['14 subat', 'sabah', 'gazete']), c: 'Sabah 10.00’da gazetedeydim; ilk mektup ertesi gün geldi. Aziz Aksoy’u tanımam; dükkânından bir makine almıştım.'
      },
      { id: 'dogr', w: 3, k: ['dogrula', 'kim gordu', 'kim gormus', 'goren', 'sahit', 'tanik', 'kanitla'], c: 'Gazetede yirmi kişi vardır; hepsi görmüştür.' },
      { id: 'mektup', k: AF.mektup, ifade: { id: 'fk1a', t: 'Mektuplar kendisine adreslendiği için gazetede ilk o okudu.' }, c: 'Mektuplar bana adreslendiği için gazetede ilk ben okurdum. Polise hemen haber verirdim. Hepsini sakladım.' },
      { id: 'daktilo', k: AF.daktilo, ifade: { id: 'fk1b', t: 'Mektupları yazmadı; makinesi Türkçe klavyeli, İtalyan klavyeli makinesi olmadı.' }, c: function (x) { return x.goster('af-daktilo') || x.celiski('af-c3') ? 'Olivetti aldım, evet; Ocak 1988. Evde duruyor, hiç mektup yazmadım. Polis örnek almıştı, tutmadı. Türkçe klavye derken... yanlış söylemişim. [Gözlem: Gözünü kapatıp açıyor.]' : 'Mektupların hiçbirini ben yazmadım. Benim makinem Türkçe klavyelidir; İtalyan klavyeli makinem olmadı.'; } },
      { id: 'haber', k: ['haber', 'imza', 'manset', 'firsat', 'tiraj', 'seri', 'katil haber'], ifade: { id: 'fk1d', t: 'Haberleri kendi imzasıyla çıktı; ama ölümleri fırsat bilmedi.' }, c: 'Haberleri benim imzamla çıktı, evet. Alfabe Katili adını bir okur koydu. Tirajımız yükseldi, patron memnundu; ama ben fırsat bilmedim.' },
      { id: 'polis', k: ['polise', 'polis', 'savci', 'karakol'], ifade: { id: 'fk1c', t: 'Mektupları geldiği gün polise haber verdi.' }, c: 'Mektupları geldiği gün polise haber verdim, kimseden saklamadım.' },
      { id: 'harf', k: AF.harf, c: 'Alfabe Ç’yi ve Ğ’yi atlıyordu; İtalyan klavyeli bir makinede o harfler yok. Bunu ben yazdım, ilk haber buydu.' },
      { id: 'ilan', k: AF.ilan, c: function (x) { return x.goster('af-ilan') || x.goster('af-nufus') ? 'İlan sayfası hatalı çıkmış olabilir; ilan acentesi ucuz çalışır. Mektuptaki yaşların ilanla aynı olması... ben fark etmedim. [Gözlem: Kalemi bırakıyor.]' : 'İlanları gazetenin ilan servisi yazar. Ben okumam.'; } },
      { id: 'sedat', w: 2.2, k: AF.sedat, c: function (x) { return x.goster('af-nufus') ? 'Sedat Bey bana ölüm haberlerini bazen önceden verirdi; ilan çıkmadan. Hiçbir şeyi bozmadı. [Gözlem: Omuzlarını kısıyor.]' : 'Cenaze görevlisi. Bir iki kez konuştum, haberler için.'; } },
      { id: 'cenaze', k: AF.cenaze, c: 'Cenaze işlerinden anlamam. Sedat Bey bir ara bilgi verdi, o kadar.' },
      { id: 'ptt', k: AF.ptt, c: 'Mektuplar hepsi Sirkeci damgalı. Gazetemiz de Cağaloğlu’nda, yakın. Bu yüzden benden şüphelendiler.' },
      { id: 'aziz', k: AF.aziz, c: 'Aziz Aksoy’u iki kez gördüm, makine alırken. Nazik bir adamdı. Ölüm haberini akşam duydum.' },
      { id: 'vedat', w: 2.2, k: AF.vedat, c: 'Vedat Gençer ortağı. Satış yaparken o hep yanındaydı, paraya çok meraklı bir adam.' },
      { id: 'meral', w: 2.2, k: AF.meral, c: 'Meral Hanım’la hiç konuşmadım. Gazetede “eşi dükkâna gelmedi” diye bir not vardı.' },
      { id: 'ortak', k: AF.ortak, c: 'İşleri bilmem. Alfabe benim haberimdi; makine satışları değil.' },
      { id: 'sence', k: K.sence, c: 'Vedat Gençer olabilir; dükkânda makine çok. Ya da Sedat; ölülerin hepsinde o vardı.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Habercinin işi katil aramak, olmak değil. [Gözlem: Kalemini sıkıyor.]' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Makine konusunda yanlış konuştum. Başka yalan yok.' : 'Yalan söylemedim.'; } },
      { id: 'avukat', k: K.avukat, c: 'Gazete avukatı beni korur, ama şimdilik soru sorabilirsiniz.' }
    ],
    devam: { aksam: true, daktilo: true },
    belge: {
      'af-daktilo': '[Gözlem: Üçüncü paragrafta duruyor.] Benim makinem tutmuyor. Demek depodaki makineymiş.',
      'af-ilan': 'İlan sayfasını gazetemiz yapar. Bu hatalar bizim ilan servisinin.',
      'af-nufus': '[Gözlem: Yaş sütununa bakıyor.] Yaşlar farklı... ben bunu görmemiştim.',
      _: 'Bununla ilgim yok.'
    }
  });

  S.ekle('af-meral', {
    ad: 'Meral', konuAdlari: AF_KONU, agirlar: AF_AGIR,
    serbest: ['Aziz’i sorarsanız anlatırım. [Gözlem: Mendilini katlayıp açıyor.]', 'Anlamadım.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Meral Aksoy. Kırk altı yaşındayım. İtalyanca öğretmenliği yaparım; Aziz’in karısıyım.' },
      {
        id: 'aksam', k: k(K.aksam, ['14 subat', 'sabah', 'dikis', 'evden', 'moda', 'sirkeci']), ifade: { id: 'ml1c', t: '14 Şubat sabahı evden hiç çıkmadı; Moda’da dikiş dikti.' }, c: function (x) {
          if (x.celiski('af-c1') || x.goster('af-meral2')) return 'Sirkeci’ye gittim, yalan söyledim. Aziz’le tapuyu konuşacaktım. [Gözlem: Gözlerini kapatıyor.]';
          if (x.goster('af-komsu')) return 'Zehra Hanım yanılıyor olabilir... [Gözlem: Mendili avucunda kıvırıyor.] Evdeydim, dikiş dikiyordum.';
          return '14 Şubat sabahı evden hiç çıkmadım. Moda’daki evde dikiş dikiyordum; Aziz’i en son kahvaltıda gördüm.';
        }
      },
      { id: 'dogr', w: 3, k: ['dogrula', 'kim gordu', 'kim gormus', 'goren', 'sahit', 'tanik', 'kanitla'], c: 'Evde yalnızdım; kimse görmedi. Komşular belki duymuştur.' },
      { id: 'aziz', k: AF.aziz, ifade: { id: 'ml1a', t: 'Aziz’le yirmi dört yıl evliydi; aralarında soğukluk vardı ama boşanmayı düşünmedi.' }, c: 'Aziz’le yirmi dört yıl evliydik. Son yıllarda aramız soğumuştu ama boşanmayı düşünmedik. Kötü bir adam değildi.' },
      { id: 'ortak', k: AF.ortak, ifade: { id: 'ml1b', t: 'Aziz’in işlerine karışmazdı; ortağı Vedat’ı sevmezdi ama iş bilmezdi.' }, c: function (x) { return x.goster('af-defter') ? 'Defterde Vedat’ın hırsızlığı yazıyor; Aziz bana hiç söylemedi. Ama Vedat’ı hep güvenilmez bulurdum. [Gözlem: Gözleri doluyor.]' : 'Aziz’in işlerine karışmazdım. Ortağı Vedat’ı hiç sevmezdim, ama iş bilmem.'; } },
      { id: 'tapu', k: AF.tapu, ifade: { id: 'ml1d', t: 'Vasiyetten ya da sigortadan haberi yok; evin tapusu ikisinin adına.' }, c: function (x) { return x.goster('af-defter') || x.goster('af-meral2') ? 'Aziz tapuyu kendi adına geri alacaktı, kavga ediyorduk. O sabah konuşmaya gittim. [Gözlem: Ellerini yüzüne götürüyor.]' : 'Aziz’in vasiyeti ya da sigortasından haberim yok. Evin tapusu bizim adımıza.'; } },
      { id: 'daktilo', k: AF.daktilo, c: 'İtalyanca öğretirim; İtalyan klavyeli makineyi görmüşlüğüm var, ama evde bir Remington’ım var. Mektupları yazmadım.' },
      { id: 'mektup', k: AF.mektup, c: 'Mektupları gazetelerden okudum. Aziz’in adının geçtiğini görünce bayıldım.' },
      { id: 'harf', k: AF.harf, c: 'Alfabe... İtalyan alfabesi de yirmi bir harf; K, J, W, X, Y yoktur. Türkçe daha fazlası. Ç, Ğ’yi atlamış, doğru.' },
      { id: 'ptt', k: AF.ptt, c: function (x) { return x.goster('af-ptt') || x.celiski('af-c1') ? 'PTT’nin karşısındaki kahvede oturdum; 08.40’ta Vedat’ın çıktığını gördüm. [Gözlem: Sesi kısılıyor.]' : 'Sirkeci PTT’sine gitmem. Mektup yazacak kimsem yok.'; } },
      { id: 'vedat', w: 2.2, k: AF.vedat, c: function (x) { return x.goster('af-meral2') ? 'Vedat’ı dükkânın arkasında görmüştüm, 08.40’ta. Yanında kimse yoktu.' : 'Vedat Bey Aziz’le ortaktı. Çok kibar, ama gözleri paraya bakardı.'; } },
      { id: 'fikret', w: 2.2, k: AF.fikret, c: 'Gazeteci. Polis onunla uğraştı. Ben tanımam.' },
      { id: 'sedat', w: 2.2, k: AF.sedat, c: 'Cenazeci. Bilmem; polis anlattı.' },
      { id: 'komsu', k: AF.komsu, c: function (x) { return x.celiski('af-c1') ? 'Zehra Hanım her şeyi görür. Ona bir şey söylememiştim, ama gördü demek.' : 'Zehra Hanım komşumuz. Çok meraklıdır.'; } },
      { id: 'dukkan', k: AF.dukkan, c: 'Dükkânın kepengi inikti, o sabah... bir şey bilmiyorum. [Gözlem: Dudağını ısırıyor.]' },
      { id: 'sence', k: K.sence, c: function (x) { return x.celiski('af-c1') ? 'Vedat. Aziz’in yanında hep o vardı. Başkası olamaz.' : 'Mektupları yazan delidir. Vedat’tan hiç hoşlanmadım ama öldürür mü, bilmem.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Aziz’i ben mi? Yirmi dört yıllık kocamı? [Gözlem: Gözleri dolu dolu.]' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Sirkeci’ye gittiğimi sakladım. Korktum.' : 'Yalan söylemedim.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukatım yok ama gerekirse çağırırım.' }
    ],
    devam: { aksam: true, tapu: true },
    belge: {
      'af-komsu': '[Gözlem: İlk satırda duruyor.] Zehra Hanım yanılıyor. Hayır, görmüş olabilir.',
      'af-meral2': 'Ben söyledim bunu. Aziz’i ben öldürmedim.',
      'af-ptt': '[Gözlem: Üçüncü satırı atlıyor.] Vedat Bey’in postaladığı zarf... Bilmiyorum.',
      'af-defter': '[Gözlem: Dördüncü satırda duruyor.] Evin tapusu... Aziz bana söylemedi.',
      _: 'Bununla ilgim yok.'
    }
  });

  S.ekle('af-sedat', {
    ad: 'Sedat', konuAdlari: AF_KONU, agirlar: AF_AGIR,
    serbest: ['Cenaze işlerini sorarsanız anlatırım. [Gözlem: Parmaklarını açıp kapatıyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Sedat Pamuk. Otuz üç yaşındayım. Fatih Belediyesi cenaze işlerinde çalışırım.' },
      {
        id: 'aksam', k: k(K.aksam, ['14 subat', 'sabah', 'ceset', 'nakil']), c: '14 Şubat sabahı Fatih’te iki cenazeyle meşguldüm; Sirkeci’deki ceset belediyeye gelmedi, karakol aldı.'
      },
      { id: 'dogr', w: 3, k: ['dogrula', 'kim gordu', 'kim gormus', 'goren', 'sahit', 'tanik', 'kanitla'], c: 'Belediyede iş defteri var; hangi cenazeyi kaçta aldığım yazıyor.' },
      { id: 'cenaze', k: AF.cenaze, ifade: { id: 'sd1a', t: 'On iki yıldır belediye cenaze işlerinde çalışıyor; nakil, yıkama, kefen onun işi.' }, c: 'Belediye cenaze işlerinde on iki yıldır çalışırım. Ölenlerin nakli, yıkama, kefen işleri bana düşer. Fatih’in bütün cenazeleri bende.' },
      { id: 'altisi', k: ['alti', 'sekiz', 'polis', 'sorgu', 'sorguladi', 'neden sen'], ifade: { id: 'sd1b', t: 'Sekiz ölümün altısında bulundu; hepsi doktor raporlu doğal ya da kaza.' }, c: 'Sekiz ölümün altısında ben vardım; ama hepsi doktor raporlu doğal ya da kaza ölümleriydi. Polis beni bu yüzden sorguladı. Bölgem Fatih ve Üsküdar; tesadüf.' },
      { id: 'mektup', k: AF.mektup, ifade: { id: 'sd1c', t: 'Mektuplarla işi yok; daktilo bilmez; ilanları ailenin verdiğini söyler.' }, c: 'Mektuplarla işim yok. Daktilo kullanmayı bilmem. İlanları ben vermem, aileler verir.' },
      { id: 'gazeteci', k: AF.fikret.concat(['gazeteci', 'gazetecilerle']), ifade: { id: 'sd1d', t: 'Cenazelerden bir şey almadı; gazetecilerle de konuşmaz.' }, c: function (x) { return x.goster('af-nufus') || x.celiski('af-c3') ? 'Fikret Bey’e ölüm haberlerini ilan çıkmadan bir iki saat önce söylerdim, evet. Çay parası verirdi. Başka bir şey almadım. [Gözlem: Sesi kısılıyor.]' : 'Cenazelerden hiçbir şey almadım. Gazetecilerle de konuşmam.'; } },
      { id: 'ilan', k: AF.ilan, c: 'İlanı aile verir. Acente hata yaparsa gazete düzeltmez; çoğu kez yaşlar yanlış çıkar.' },
      { id: 'daktilo', k: AF.daktilo, c: 'Ben okuma yazma bilirim, daktilo bilmem. Dükkânlarda görmüşlüğüm var.' },
      { id: 'harf', k: AF.harf, c: 'Harf sırası mı? Cenazeler harf sırasına göre gelmez ki; ölen ölür, ben kaldırırım.' },
      { id: 'ptt', k: AF.ptt, c: 'PTT’ye mektup atmam. Sirkeci’ye de nadir giderim.' },
      { id: 'aziz', k: AF.aziz, c: 'Aksoy’u tanımam. O ceset karakola gitti, bana gelmedi.' },
      { id: 'vedat', w: 2.2, k: AF.vedat, c: 'Vedat Gençer’i tanımam. Gazeteden duydum.' },
      { id: 'fikret', w: 2.2, k: AF.fikret, c: 'Fikret Ayan gazeteci. Birkaç kez konuştuk, haber için.' },
      { id: 'meral', w: 2.2, k: AF.meral, c: 'Meral Hanım’ı tanımam.' },
      { id: 'sence', k: K.sence, c: 'Bilmem. Belki gazeteci; adı hep dilde. Ya da dükkândaki ortak.' },
      { id: 'borc', k: k(K.para, ['kazanc', 'cay parasi']), c: 'Memur maaşıyla geçinirim. Borcum yok, ama çok da param yok.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Ölülerle yaşarım, ölüm yapmam. [Gözlem: Gözlerini yere indiriyor.]' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Gazeteciye haber verdiğimi söylemedim, evet. Başka bir şey yok.' : 'Yalan söylemedim.'; } },
      { id: 'avukat', k: K.avukat, c: 'Sendika avukatı var, ama şimdilik sorun.' }
    ],
    devam: { aksam: true, altisi: true },
    belge: {
      'af-nufus': '[Gözlem: Yaş sütununa bakıyor.] Kayıtlar doğru. Altısında ben vardım, evet; hepsi doğal.',
      'af-ilan': 'İlan sayfası. Hatalar çoktur, acente yapar.',
      'af-dizi': '[Gözlem: Satırları bir bir sayıyor.] Altısı Fatih ve Üsküdar; benim bölgem.',
      _: 'Bununla ilgim yok.'
    }
  });
})();
