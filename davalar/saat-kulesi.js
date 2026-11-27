/* Dosya: saat-kulesi. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'saat-kulesi', zorluk: 1,
    no: 'Dosya 1981/0911',
    baslik: 'Saat Kulesi',
    yer: 'Safranbolu, Zonguldak',
    brifing: [
      '12 Eylül 1981 cumartesi sabahı Safranbolu Çarşı’daki Saat Kulesi’nin dibinde kuleci ve saatçi Şükrü Karadeniz (66) ölü bulundu. Çan katının merdiveninden düşmüştü. Kule saatinin ibreleri yediyi on geçede durmuştu.',
      'Cuma akşamı çarşı kalabalıktı; bir nişan alayı meydandan geçmişti. Safranbolu ilçe emniyeti ibrelerin gösterdiği 19.10’u olay saati saydı, o saatte meydanda kimin olduğuna baktı ve kimseyi suçlayamadı. Dosya kaza diye kapandı, çan analizinin İstanbul’da yapılması gerektiği için devredildi.',
      'Saat durmuş, ama saatin ne zaman durduğu ile ne zaman çaldığı ayrı şeyler. Meydanı o gece dinleyenlere kulak ver.'
    ],
    supheliler: [
      { id: 'st-nuri', ad: 'Nuri Aksu', rol: '44, belediye fen işleri müdürü. Kulenin onarım ihalesini o verdi.' },
      { id: 'st-selim', ad: 'Selim Duman', rol: '47, kulenin karşısındaki kahvenin sahibi.' },
      { id: 'st-fehmi', ad: 'Fehmi Kurt', rol: '29, Ankara’dan gelmiş, Şükrü’nün çırağı.' },
      { id: 'st-hatice', ad: 'Hatice Karadeniz', rol: '38, Şükrü’nün yeğeni ve tek mirasçısı.' }
    ],
    belgeler: [
      {
        id: 'st-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '12 Eylül 1981, 06.55'], ['Yer', 'Safranbolu, Çarşı Saat Kulesi, zemin kat'], ['Düzenleyen', 'Safranbolu İlçe Emniyeti, Pol. Memuru Hilmi Çolak']],
        metin: [
          'Kapıyı 06.30’da çırak Fehmi Kurt anahtarla açtı. Kuleci Şükrü Karadeniz merdiven dibinde, sırtüstü, ölü. Boynunda kırık, başında yara. Çan katından (üçüncü kat) düşmüş.',
          'Kule saatinin ibreleri yediyi on geçede durmuş. Mekanizma odasında ağırlık zinciri kopmuş, kurşun ağırlık zemine inmiş. Çan katında çanın tokmağı yerinde değil, yanında duruyor.',
          'Kapı kilitli değildi; zorlama yok. Kulenin iki anahtarı vardır: kuleci Şükrü Karadeniz’de ve Belediye Fen İşleri’nde (Müdür Nuri Aksu). Çırak Fehmi Kurt’ta da usta tarafından verilmiş üçüncü bir anahtar bulunmaktadır.',
          'Doktor muayenesi: ölü soğuk kulede bulunduğundan ölü lekeleri ve sertlik gecikmiş; ölüm zamanı “dört ile on dört saat önce”. Emniyetin kabulü: ibrelerin durduğu saatte, yani Cuma 19.10’da.'
        ]
      },
      {
        id: 'st-vakit', grup: 'Kayıtlar', tur: 'tablo', ad: 'Safranbolu vakit cetveli, 11–12 Eylül 1981',
        aciklama: 'Diyanet vakit cetveli. Saatler günlük (alafranga) saattir.',
        sutunlar: ['Vakit', '11 Eylül (Cuma)', '12 Eylül (Cumartesi)'],
        satirlar: [
          ['Sabah ezanı', '04.40', '04.41'],
          ['Öğle', '12.16', '12.15'],
          ['İkindi', '15.45', '15.44'],
          ['Akşam ezanı', '19.04', '19.02'],
          ['Yatsı', '20.31', '20.29']
        ]
      },
      {
        id: 'st-defter', grup: 'Olay yeri', tur: 'el', ad: 'Şükrü Karadeniz’in kule defteri',
        satirlar: [
          { t: 'Kule saati alaturkadır. Her akşam ezan okununca kolu kırk kere çevirir, ibreleri on ikiye getiririm. Ezanı beklemeden kurarsam gün içinde sapar.' },
          { t: 'Vuruşlar: ezan anında on iki; ezandan bir saat sonra bir; iki saat sonra iki... Ezandan yedi saat sonra yedi.' },
          { t: 'Çan: 1980 onarımından beri sesi “tın”. Eskisi “gong” idi, mahalle uyanırdı. Nuri Bey’e üç kez söyledim, “bakarız” dedi.' },
          { t: '11 Eylül Cuma. Ezan 19.04, saati kurdum, on ikiye getirdim. Fehmi’ye öğrettim. Yarın sabah ilk iş mekanizmayı yağlayacağız.' },
          { t: 'Müze Müdürlüğü’ne mektup yazdım: çan değişmiş, bronz değil. Pazartesi postaya veririm. Nuri Bey bilmesin.' }
        ]
      },
      {
        id: 'st-cevat', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Cevat Yılmaz (fırıncı)', kisi: 'Cevat',
        satirlar: [
          { k: 'C', id: 'cv1a', t: 'Kuleye iki sokak ötede fırınım var. Cuma gecesi fırını 01.30’da yaktım, hamuru 02.00’de tavaya almaya başladım.' },
          { k: 'C', id: 'cv1b', t: 'Hamuru tavaya alırken kule yediyi vurdu. Yedi vuruşu saydım. Bir iki dakika sonra kuleden büyük bir gümbürtü geldi, sonra çan bir kere daha, kısa kısa öttü.' },
          { k: 'C', id: 'cv1c', t: 'Dışarı baktım, kimse yoktu. Meydana bakan sokakta bir araba motoru çalıştı, uzaklaştı. Rengini göremedim.' },
          { k: 'C', id: 'cv1d', t: 'Akşam ezanı vaktinde fırında değildim, nişan alayını seyrediyordum. Orada kule on iki vurdu, ben de alkışlıyordum.' }
        ]
      },
      {
        id: 'st-sirala', grup: 'Olay yeri', tur: 'bulmaca', tip: 'sirala', ad: 'Gecenin sesleri',
        aciklama: 'Cuma akşamından cumartesi sabahına meydanda duyulan sesler. Kule alaturka çalıyor: Şükrü’nün defterinde vuruşların akşam ezanına göre nasıl sayıldığı yazıyor. Vakit cetveline bak, sesleri günlük saate göre sıraya dizerek hangisinin ne zaman olduğunu bul.',
        kartlar: [
          { id: 'z1', t: 'Akşam ezanı okunur; kule on iki vurur', alt: 'vakit cetveli' },
          { id: 'z2', t: 'Yatsı ezanı okunur', alt: 'vakit cetveli' },
          { id: 'z3', t: 'Kule üç vurur', alt: 'akşam ezanından üç saat sonra' },
          { id: 'z4', t: 'Cevat fırını yakar', alt: '01.30, Cevat’ın ifadesi' },
          { id: 'z5', t: 'Kule yedi vurur; ardından kuleden gümbürtü', alt: 'akşam ezanından yedi saat sonra' },
          { id: 'z6', t: 'Kule sekiz vurur', alt: 'akşam ezanından sekiz saat sonra' },
          { id: 'z7', t: 'Sabah ezanı okunur', alt: 'vakit cetveli' }
        ],
        dogru: ['z1', 'z2', 'z3', 'z4', 'z5', 'z6', 'z7'],
        acar: ['st-devriye'],
        basari: 'Kule yedi vurduğunda saat 19.04’ün yedi saat sonrası, yani 02.04. Gümbürtü gece yarısından sonra. Emniyet, ibrelerin 7.10’unu 19.10 sanmış. Jandarma devriye defteri istendi.'
      },
      {
        id: 'st-devriye', grup: 'Kayıtlar', tur: 'tablo', ad: 'Jandarma devriye defteri, 11–12 Eylül', kilitli: true,
        aciklama: 'Safranbolu çarşı devriyesi. 12 Eylül’ün yıldönümü öncesi sıkı devriye. Saatler günlük saattir.',
        sutunlar: ['Saat', 'Not'],
        satirlar: [
          ['19.20', 'Meydan kalabalık, nişan alayı geçiyor. Kule saatinin ibreleri on ikiyi on altı geçeyi gösteriyor; saat işliyor.'],
          ['23.50', 'Meydan boşaldı. Kule dibinde ışık yok.'],
          ['01.50', 'Duman Kahvesi: kepenk yarı inik, ışık yanıyor, içeriden iskambil ve konuşma sesleri. Uyarılmadı.'],
          ['02.25', 'Kule sokağından beyaz Murat 124, plaka 67 TC 312 çıkıp Kıranköy yönüne gitti. Sürücü seçilemedi.'],
          ['03.10', 'Cevat fırınında ışık yanıyor, normal.']
        ]
      },
      {
        id: 'st-nuri1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Nuri Aksu (1)', kisi: 'Nuri',
        satirlar: [
          { k: 'C', id: 'na1a', t: 'Belediye Fen İşleri Müdürüyüm. Kulenin onarım ihalesini geçen yıl biz verdik.' },
          { k: 'C', id: 'na1b', t: 'Cuma akşamı kızım Fadime’nin nişanıydı. 18.30’dan 23.30’a kadar salondan çıkmadım. Yüz kişi şahit.' },
          { k: 'C', id: 'na1c', t: 'Nişandan sonra eve gidip yattım. Arabam beyaz Murat 124, plakası 67 TC 312, sabaha kadar garajdaydı.' },
          { k: 'C', id: 'na1d', t: 'Şükrü Usta’yla aram iyiydi. Çan işini konuşurduk, dostane.' },
          { k: 'G', t: 'Kol düğmesini ağır ağır çeviriyor.' }
        ]
      },
      {
        id: 'st-selim1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Selim Duman (1)', kisi: 'Selim',
        satirlar: [
          { k: 'C', id: 'sl1a', t: 'Cuma gecesi kahveyi 23.00’te kapattım, eve gittim, sabaha kadar yattım.' },
          { k: 'C', id: 'sl1b', t: 'Cuma öğleden sonra Şükrü Usta’yla tartıştık, doğru. Kulenin gölgesi kahveme düşüyor, çan da sabahın köründe çalıyor diye.' },
          { k: 'C', id: 'sl1c', t: 'Kule anahtarı bende yok. Kimde var bilmem.' },
          { k: 'G', t: 'Gözlerini sık sık kapıya çeviriyor.' }
        ]
      },
      {
        id: 'st-fehmi1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Fehmi Kurt (1)', kisi: 'Fehmi',
        satirlar: [
          { k: 'C', id: 'fh1a', t: 'Cuma akşamı ezanla beraber kule yediyi vurdu, ben duydum. Demek saat yediydi, Şükrü Usta o sırada kulede olmalıydı.' },
          { k: 'C', id: 'fh1b', t: 'Ankara’lıyım, bir yıldır buradayım. Usta’dan saatçiliği öğreniyorum.' },
          { k: 'C', id: 'fh1c', t: 'Cuma akşamı 19.30’da Usta’yla vedalaştım. O yukarı, mekanizmaya çıkıyordu. Ben nişan alayına gittim.' },
          { k: 'C', id: 'fh1d', t: 'Cumartesi sabahı 06.30’da kuleyi açtım, Usta aşağıda yatıyordu.' }
        ]
      },
      {
        id: 'st-hatice1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Hatice Karadeniz (1)', kisi: 'Hatice',
        satirlar: [
          { k: 'C', id: 'ht1a', t: 'Amcamın kimseyle derdi yoktu. Kulesini severdi, son aylarda sakindi.' },
          { k: 'C', id: 'ht1b', t: 'Cuma akşamı Kıranköy’de halamdaydım, cumartesi sabahı haber geldi.' },
          { k: 'C', id: 'ht1c', t: 'Amcamın tek akrabası benim, ev ve birikim bana kalır. Kocam işsiz, borcumuz var, bunu herkes bilir.' },
          { k: 'C', id: 'ht1d', t: 'Kule anahtarı bende yok.' }
        ]
      },
      {
        id: 'st-selim2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Selim Duman (2)', kisi: 'Selim', kilitli: true,
        satirlar: [
          { k: 'C', id: 'sl2a', t: 'Kahveyi 23.00’te kapattım dedim, yalandı. Cuma gecesi sabaha kadar arka odada kâğıt oynadık. Altı kişiydik; kumar yasak, korktum.' },
          { k: 'C', id: 'sl2b', t: '02.00 sularında kule yedi vurdu, ben içerden “ihtiyar yine tamir ediyor” dedim. Sonra büyük bir gümbürtü oldu, kimse çıkmadı.' },
          { k: 'C', id: 'sl2c', t: 'Arkadaşların adı: Cevdet, Naci, Bekir, Doğan, Ziya. İsterseniz sorun.' }
        ]
      },
      {
        id: 'st-nuri2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Nuri Aksu (2)', kisi: 'Nuri', kilitli: true,
        satirlar: [
          { k: 'C', id: 'na2a', t: 'Araba benimdi. 02.00’de kuleye gittim, anahtarım var. Şükrü Usta Müze’ye mektup yazmıştı, sabah bana dedi. Konuşmak istedim.' },
          { k: 'C', id: 'na2b', t: 'Çan katında bağırdık. Mektubu istedim, vermedi. İtiştik, ayağı kaydı, düştü. Ben itmedim dedim kendime.' },
          { k: 'C', id: 'na2c', t: 'Mektubu cebinden aldım, çanı bir kere vurdum, kapıyı çekip çıktım. Polisi aramadım.' }
        ]
      },
      {
        id: 'st-can', grup: 'Kayıtlar', tur: 'rapor', ad: 'Çan bilirkişi raporu (Müze ve laboratuvar)', kilitli: true,
        alanlar: [['Tarih', '2 Ekim 1981'], ['Kurum', 'Zonguldak Müze Müdürlüğü, metal analiz laboratuvarı'], ['Konu', 'Safranbolu Çarşı Saat Kulesi çanı']],
        metin: [
          'Kuledeki çan, 1892 yapımı Alman bronz çan değildir. Alüminyum-çinko alaşımlı, 1980 tarihli bir dökümdür. Tokmak ucu da değiştirilmiştir.',
          '1980 onarım faturasında “1892 çan yenilemesi ve bronz döküm” kalemi 480.000 TL olarak ödenmiş görünüyor. Faturayı onaylayan: Fen İşleri Müdürü N. Aksu.',
          'Aslî çanın izi bulunamamıştır. Müze kayıtlarına göre kuleci Şükrü Karadeniz, 10 Eylül’de çanın değiştiğini şifahen bildirmiştir.'
        ]
      },
      {
        id: 'st-devir', grup: 'Kayıtlar', tur: 'rapor', ad: 'Karar ve devir tutanağı',
        alanlar: [['Tarih', '10 Kasım 1981'], ['Düzenleyen', 'Safranbolu İlçe Emniyeti'], ['Karar', 'Kaza. Dosya İstanbul’a devredildi.']],
        metin: [
          'Kuleci Şükrü Karadeniz’in 11 Eylül 1981 akşamı, ibrelerin durduğu 19.10’da, çan katında mekanizmayı onarırken ayağı kayarak düştüğü değerlendirilmiştir.',
          'Meydanda o saatte yüzlerce kişi bulunduğu hâlde bir şüpheli saptanamamıştır. Kahve sahibi Selim Duman’ın ve çırak Fehmi Kurt’un ifadeleri yetersiz bulunmuştur.',
          'Çanın alaşım analizi ve sahte döküm iddiası İstanbul’da laboratuvar ve Müze uzmanlığı gerektirdiğinden dosya İstanbul’a devredilmiştir.',
          'Ekler: Ek-1 olay yeri tutanağı. Ek-2 vakit cetveli. Ek-3 Şükrü Karadeniz’in Müze Müdürlüğü’ne yazdığı mektubun sureti (ekte sunulmuştur). Ek-4 ifadeler.'
        ]
      }
    ],
    celiskiler: [
      { id: 'st-c1', ifade: 'na1c', kanit: 'st-devriye', satir: 'r3', acar: ['st-nuri2'], sonuc: 'Nuri arabasının sabaha kadar garajda durduğunu söylemişti; devriye defterine göre 02.25’te beyaz Murat 124, 67 TC 312, kule sokağından çıkıp gitmiş. Nuri yeniden sorgulandı.' },
      { id: 'st-c2', ifade: 'sl1a', kanit: 'st-devriye', satir: 'r2', acar: ['st-selim2'], sonuc: 'Selim kahveyi 23.00’te kapatıp yattığını söylemişti; devriye 01.50’de kahvenin ışığının yandığını, içeriden iskambil sesi geldiğini yazmış. Selim yeniden sorgulandı.' },
      { id: 'st-c3', ifade: 'fh1a', kanit: 'st-defter', satir: 's1', acar: ['st-can'], sonuc: 'Fehmi ezanla birlikte kulenin yedi vurduğunu söylemişti; kuleci defterine göre ezan anında kule on iki vurur, yedi vuruş ezandan yedi saat sonradır. Fehmi’nin saati yanlış; defterdeki çan notları dikkat çekti, Müze’den bilirkişi raporu istendi.' }
    ],
    rapor: {
      katil: {
        soru: 'Şükrü Karadeniz’i kim öldürdü?',
        secenekler: [
          { id: 'st-nuri', t: 'Nuri Aksu' }, { id: 'st-selim', t: 'Selim Duman' }, { id: 'st-fehmi', t: 'Fehmi Kurt' },
          { id: 'st-hatice', t: 'Hatice Karadeniz' }, { id: 'kimse', t: 'Kimse. Mekanizmayı yağlarken kendi düştü.' }
        ],
        dogru: 'st-nuri'
      },
      yontem: {
        soru: 'Ne oldu?',
        secenekler: [
          { id: 'gece', t: 'Şükrü gece 02.00 sularında çan katında yapılan itişmede düştü; kule saatinin vuruşları ve devriye kayıtları ölümü akşama değil sabaha karşıya yerleştiriyor.' },
          { id: 'aksam', t: 'Şükrü Cuma akşamı ezandan kısa süre sonra, ibrelerin durduğu 19.10’da çan katından atıldı ve ceset sabaha kadar kuleden hiç fark edilmedi.' },
          { id: 'kaza', t: 'Şükrü mekanizmayı yağlarken akşam saatlerinde ayağı kaydı, kendi kendine düştü; çanın sesinin bozuk olması yalnız bir tesadüf sayıldı.' },
          { id: 'itme', t: 'Biri Şükrü’yü kapıda boğup cesedi merdivenden aşağı attı, sonra ibreleri 7.10’a getirip saati bozarak olayı akşam saatine çekmeye çalıştı.' }
        ],
        dogru: 'gece'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'can', t: 'Şükrü, onarımda kule çanının değiştirildiğini ve yerine ucuz alaşım konduğunu fark edip Müze’ye yazmıştı; katil sahte faturanın ortaya çıkmasını önlemek istedi.' },
          { id: 'arsa', t: 'Şükrü, kuleye bitişik arsayı vakfa bağışlamak üzereydi; katil orada kazanç sağlayacak bir yapı planının bozulmasını istemiyordu.' },
          { id: 'kahve', t: 'Şükrü yıllardır işyerinin kule gölgesinde kalmasına ve sabah çanına ilişkin şikâyetlerini sürdürmüştü; katil bunlara artık dayanamıyordu.' },
          { id: 'miras', t: 'Şükrü’nün evi ve birikimi tek mirasçıya kalacaktı; katil mirası hızla almak ve borçlarını kapatmak istiyordu.' }
        ],
        dogru: 'can'
      },
      kanit: {
        anahtar: ['st-defter', 'st-cevat', 'st-devriye', 'st-nuri2', 'st-can', 'st-selim2', 'st-vakit', 'st-sirala', 'st-olay'],
        agirlar: ['st-devriye', 'st-nuri2', 'st-can', 'st-defter', 'st-cevat'],
        agir: 3
      }
    },
    iz: {
      belge: 'st-devir', satir: 'm3',
      bulundu: 'Ek-3’ün yerinde, Ek-2 ile Ek-4 arasında kurumuş bir karanfil yaprağı. Şükrü’nün Müze’ye yazdığı mektubun sureti dosyada yok. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: mektup sureti kaybolunca çan yolsuzluğunun ilk yazılı ihbarı da kayboldu. Aksu İnşaat’la ihaleyi paylaşan Nuri Aksu’nun.',
      kart: {
        baslik: 'Dosya zimmet kartı: 1981/0911',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '16.11.1981 | giriş | H. Kalın    | -',
          '04.05.1982 | çıkış | H. Kalın    | O.G.',
          '25.05.1982 | iade  | H. Kalın    | O.G.',
          '30.01.1984 | çıkış | H. Kalın    | T.B.',
          '03.09.1984 | iade  | H. Kalın    | T.B.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle. 1982 satırlarında paraf başka kalem.'
      }
    },
    itiraf: [
      'Nuri Aksu 2015’te, doksan yaşına yaklaşırken öldü. Kızı Fadime Aksu (66) Ağustos 2026’da babasının çekmecesindeki bir mektubu ve Şükrü Karadeniz’in Müze’ye yazdığı mektubun aslını emniyete getirdi.',
      '“Çanı sattım, yerine alüminyum döktürdüm. Fatura benim imzamdı. Şükrü Usta sesten anladı, Müze’ye yazmış. Gece 02.00’de kuleye çıktım, mektubu istedim. İtiştik. Ayağı kaydı, saat o anda yediyi vuruyordu. Gümbürtüyü ben de duydum. Mektubu cebinden aldım, çanı bir kere vurdum, kimse bakmasın diye.',
      'Sabah ibrelerin yedide durduğunu görünce rahatladım. Herkes akşam yedi sandı. O gece nişan vardı, alibim yüz kişiydi. Kimse saatin alaturka olduğunu düşünmedi. Ben bile unutmuştum, Şükrü Usta’nın defterini görene kadar.”'
    ]
  });

  var ST = {
    kule: ['kule', 'saat', 'ibre', 'mekanizma', 'cark', 'zincir', 'agirlik', 'yedi', 'yedi vur', 'vurdu', 'vuruş', 'vurus'],
    alaturka: ['alaturka', 'alafranga', 'ezan', 'on iki', 'defter', 'kuru', 'kurma'],
    can: ['can', 'tokmak', 'bronz', 'gong', 'tin', 'alasim', 'onarim', 'ihale', 'fatura', 'muze'],
    anahtar: k(K.anahtar, ['anahtar', 'kapi', 'giris']),
    arac: ['araba', 'murat', 'plaka', 'garaj', 'motor', 'kiranköy', 'kirankoy', '312'],
    nisan: ['nisan', 'fadime', 'dugun', 'davul', 'zurna', 'alay', 'salon'],
    kahve: ['kahve', 'iskambil', 'kagit', 'kumar', 'arka oda', 'kepenk', 'golge'],
    devriye: ['devriye', 'jandarma', 'defteri', 'gece', 'ceset', 'sabah'],
    miras: k(K.miras, ['ev ', 'birikim', 'borc', 'isiz', 'mirasci']),
    mektup: ['mektup', 'muze', 'postaya', 'ihbar', 'bilmesin'],
    sirrim: ['ankara', 'ogren', 'cirak', 'usta'],
    sukru: ['sukru', 'amca', 'amcan', 'kuleci', 'maktul', 'saatci', 'usta', 'ihtiyar'],
    nuri: ['nuri', 'fen isleri', 'mudur', 'belediye'],
    selim: ['selim', 'kahveci'],
    fehmi: ['fehmi', 'cirak'],
    hatice: ['hatice', 'yegen', 'mirasci']
  };
  var ST_AGIR = ['st-devriye', 'st-nuri2', 'st-can', 'st-defter', 'st-cevat'];
  var ST_KONU = 'Cuma gecesi, kule saati ve vuruşlar, çan, anahtar, nişan, kahve, devriye, mektup, Şükrü Usta';
  S.ornekEkle('saat-kulesi', {
    _: [
      { baslik: 'Gece', sorular: ['Cuma gecesi neredeydin?', 'Kule yedi vurduğunda neredeydin?', 'Gümbürtüyü duydun mu?', 'Meydanda kimi gördün?'] },
      { baslik: 'Kule', sorular: ['Kule saati nasıl çalışır?', 'Kule anahtarı kimde var?', 'Çanın sesi neden değişti?', { q: 'Beyaz Murat kimin?', gerek: { okundu: 'st-devriye' } }] }
    ],
    'st-nuri': [{ baslik: 'Nuri', sorular: ['Çan ihalesini kim aldı?', 'Nişanda sabaha kadar mıydınız?', 'Arabanız o gece nerede?'] }],
    'st-selim': [{ baslik: 'Selim', sorular: ['Arka odada kimler vardı?', 'Şükrü Usta’yla neden tartıştınız?', 'Kahveyi kaçta kapattın?'] }],
    'st-fehmi': [{ baslik: 'Fehmi', sorular: ['Ezanda kule kaç vurdu?', 'Usta’yı en son ne zaman gördün?', 'Kuleyi sabah kim açtı?'] }],
    'st-hatice': [{ baslik: 'Hatice', sorular: ['Amcan ne işle uğraşırdı?', 'Borcun kime?', 'Mektuptan haberin var mı?'] }]
  });

  S.ekle('st-nuri', {
    ad: 'Nuri', konuAdlari: ST_KONU, agirlar: ST_AGIR,
    serbest: ['Belediye işlerini sorarsanız anlatırım. [Gözlem: Kol düğmesini çeviriyor.]', 'Sorunuz net değil.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Nuri Aksu. Kırk dört yaşındayım. Belediye Fen İşleri Müdürüyüm.' },
      {
        id: 'aksam', k: k(K.aksam, ['cuma gece', 'cuma aksam', 'sabaha kadar']), ifade: { id: 'na1c', t: 'Arabası sabaha kadar garajdaydı; nişandan sonra eve gidip yattı.' }, c: function (x) {
          if (x.celiski('st-c1') || x.goster('st-nuri2')) return '02.00’de kuleye gittim. Konuşmaya. Sonra olanlar... [Gözlem: Kol düğmesi parmaklarında duruyor.]';
          return 'Nişan 23.30’da bitti, eve gidip yattım. Arabam beyaz Murat 124, sabaha kadar garajdaydı.';
        }
      },
      { id: 'nisan', k: ST.nisan, c: 'Kızım Fadime’nin nişanıydı. 18.30’dan 23.30’a kadar salondaydım. Yüz kişi şahit, davetli listesi var.' },
      {
        id: 'can', k: ST.can, c: function (x) {
          if (x.goster('st-can')) return 'Bilirkişi raporu... [Gözlem: Uzun süre nefes alıyor.] Çan yenileme faturasını ben onayladım. Alaşım meselesi müteahhidin işiydi, ben imzaladım sadece.';
          return 'Çanı bir yıl önce yeniledik. Müteahhit işini yaptı, ben ihaleyi verdim. Sesi bence güzel.';
        }
      },
      {
        id: 'mektup', k: ST.mektup, c: function (x) {
          if (x.goster('st-defter') || x.celiski('st-c3')) return 'Müze’ye mektup mu? Şükrü Usta bana söylemedi. [Gözlem: Gözlerini kaçırıyor.]';
          return 'Mektup mu? Bilmiyorum, hangi mektup?';
        }
      },
      { id: 'anahtar', k: ST.anahtar, c: 'Kule anahtarı Fen İşleri’nde, bende. İhale denetimi için lazım olur.' },
      { id: 'arac', k: ST.arac, c: function (x) { return x.goster('st-devriye') ? 'Murat 124 benim, doğru. Gece biri araba almış olabilir. [Gözlem: Boynunu kaşıyor.]' : 'Arabam beyaz Murat 124, plakası 67 TC 312. Garajda durur.'; } },
      { id: 'kule', k: k(ST.kule, ['ezan']), c: 'Kule saati eski bir mekanizma. Şükrü Usta kurardı, bilirdi. Ben mekanizmadan anlamam.' },
      { id: 'sukru', k: ST.sukru, c: 'Şükrü Usta kırk yıllık kuleci. Dürüst adamdı ama inatçıydı. Çan sesine takmıştı.' },
      { id: 'selim', k: ST.selim, c: 'Selim’le Şükrü Usta sık kavga ederdi. Kahve gürültü yapar diye şikâyet ederdi.' },
      { id: 'fehmi', k: ST.fehmi, c: 'Çırak Fehmi Ankara’dan gelmiş, iyi çocuk. Kulenin anahtarı ondaymış.' },
      { id: 'hatice', k: ST.hatice, c: 'Hatice Hanım mirasçı. Kocası da işsiz, borçludur diye duydum.' },
      { id: 'devriye', k: ST.devriye, c: 'O gece jandarma devriye gezmiş mi, bilmem. Ben yatıyordum.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('st-selim2') ? 'Kahvedekiler... bilmem. Selim’in suçu yok anlaşılan.' : 'Selim. Şükrü Usta’yla kavgalıydı, ya da Fehmi. Son görenin o olduğunu söylüyor.'; } },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Kol düğmesi masaya düşüyor.] Mektubu istedim. Çanın değiştiğini yazmış. Fatura benim imzamdı.',
            'Çan katında bağırdık. İtiştik, ayağı kaydı. Ben itmedim dedim kendime. Saat o sırada yedi vurdu.',
            'Mektubu cebinden aldım, çanı bir kere vurdum, kimse bakmasın diye. Sabah ibreler yedide durmuştu; herkes akşam yedi sandı. Alibim yüz kişiydi.'
          ], 'Ben mi? Yüz kişi nişanda yanımdaydı. [Gözlem: Kol düğmesini sıkıca tutuyor.]');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Gece kuleye gittim, evet. Söylemedim. Hepsi bu.' : 'Yalan söylemem.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukatımla gelirim.' }
    ],
    devam: { aksam: true, can: true, katil: true },
    belge: {
      'st-devriye': '[Gözlem: 02.25 satırında parmağı duruyor.] Arabam... bir başkası da kullanmış olabilir.',
      'st-nuri2': 'Bu benim ağzımdan çıkmış gibi yazılmış... [Gözlem: Sesi çatallanıyor.]',
      'st-can': '[Gözlem: Fatura satırında duruyor.] Faturayı imzaladım. Alaşım meselesi bana sorulmadı.',
      'st-defter': 'Şükrü Usta’nın defteri. Her şeyi yazarmış, bilmezdim.',
      _: 'Bu belgeyle bir ilgim yok.'
    }
  });

  S.ekle('st-selim', {
    ad: 'Selim', konuAdlari: ST_KONU, agirlar: ST_AGIR,
    serbest: ['Kahve sorarsanız anlatırım. [Gözlem: Kapıya bakıyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Selim Duman. Kırk yedi yaşındayım. Meydandaki kahvenin sahibiyim, on altı yıldır.' },
      {
        id: 'aksam', k: k(K.aksam, ST.kahve), ifade: { id: 'sl1a', t: 'Kahveyi 23.00’te kapatıp eve gitti, sabaha kadar yattı.' }, c: function (x) {
          if (x.celiski('st-c2') || x.goster('st-selim2')) return 'Kapatmadım, yalan söyledim. Sabaha kadar arka odada kâğıt oynadık, altı kişiydik. Kumar yasak, korktum. [Gözlem: Omuzları düşüyor.]';
          return 'Kahveyi 23.00’te kapattım, eve gittim, sabaha kadar yattım.';
        }
      },
      {
        id: 'kule', k: ST.kule, c: function (x) {
          if (x.goster('st-selim2') || x.celiski('st-c2')) return '02.00 sularında kule yedi vurdu, içerden “ihtiyar yine tamir ediyor” dedik. Sonra gümbürtü oldu, kimse çıkmadı.';
          return 'Kule hep çalar, uyku girmez, sabahın köründe çan öter. Alıştık.';
        }
      },
      { id: 'sukru', k: ST.sukru, c: 'Şükrü Usta’yla Cuma öğleden sonra tartıştık. Kule gölgesi kahveme düşüyor, çan da sabaha karşı çalıyor. Ama öldürecek kadar değil. [Gözlem: Gözleri doluyor.]' },
      { id: 'anahtar', k: ST.anahtar, c: 'Kule anahtarı bende yok. Fen İşleri’nde, Şükrü Usta’da, bir de çırakta.' },
      { id: 'nisan', k: ST.nisan, c: 'Nişan alayı akşam kahvenin önünden geçti. Davul zurna, herkes dışarıdaydı. Çok kazandım o akşam.' },
      { id: 'can', k: ST.can, c: 'Çanın sesi değişti, herkes söyledi. Şükrü Usta Nuri Bey’e söylemiş. Ben karışmam.' },
      { id: 'arac', k: ST.arac, c: function (x) { return x.goster('st-devriye') ? 'Gece arka odadan beyaz bir araba gördüm sokaktan çıkarken. Plakasına bakmadım.' : 'Arabalar çarşıdan geçer, kim bakar.'; } },
      { id: 'nuri', k: ST.nuri, c: 'Nuri Bey Fen İşleri Müdürü. Kuleyi o onarttı. Çok toplantı yaparız, bizi sevmez ama.' },
      { id: 'fehmi', k: ST.fehmi, c: 'Çırak Fehmi, Ankara’lı. Akşam kahveye gelir, çay içer. Kule saatine hayrandır.' },
      { id: 'hatice', k: ST.hatice, c: 'Hatice Hanım kule dibindeki evde otururdu hep. Kocası işsiz.' },
      { id: 'devriye', k: ST.devriye, c: 'Jandarma devriyesi geçer, kahveye bakmaz. O gece de bakmadılar sanırım. [Gözlem: Gülümsemeye çalışıyor.]' },
      { id: 'sence', k: K.sence, c: 'Bilmem. Nuri Bey’in suçu olabilir, çan konusunda hep tuhaftı.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Öğlen tartıştık, o kadar. [Gözlem: Elleri titriyor.]' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Kumarı söylemedim, evet. Bütün yalanım bu.' : 'Yalan söylemedim.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukata gerek yok. Soru sorun.' }
    ],
    devam: { aksam: true },
    belge: {
      'st-devriye': '[Gözlem: 01.50 satırında duruyor.] Işık yanıyordu, evet.',
      'st-selim2': '[Gözlem: İsimleri okuyup başını eğiyor.] Arkadaşlar doğru söylerler.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  S.ekle('st-fehmi', {
    ad: 'Fehmi', konuAdlari: ST_KONU, agirlar: ST_AGIR,
    serbest: ['Ben Ankara’lıyım, buranın âdetlerini bilmem. [Gözlem: Ellerini pantolonuna siliyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Fehmi Kurt. Yirmi dokuz. Ankara’dan geldim, bir yıldır Şükrü Usta’nın yanındayım.' },
      {
        id: 'aksam', k: k(K.aksam, ST.alaturka), ifade: { id: 'fh1a', t: 'Cuma akşamı ezanla beraber kule yediyi vurdu.' }, c: function (x) {
          if (x.goster('st-defter') || x.celiski('st-c3')) return 'Ezanda on iki vurur, yediyi vurmaz... Kule alaturka diye hiç anlatmamıştı usta. O zaman duyduğum yedi vuruş başka bir saatteydi, ama hangisi bilmiyorum. [Gözlem: Alnını ovuyor.]';
          return 'Cuma akşamı ezanla beraber kule yediyi vurdu. Ben duydum. Saat yediydi. Sonra nişan alayına gittim, gece evde uyudum.';
        }
      },
      { id: 'sukru', k: ST.sukru, c: 'Usta bana çok şey öğretti. Saat tamiri, yağlama, kurma. Dedim ya, bana babam gibi.' },
      { id: 'gor', k: ['son gor', 'vedalas', 'en son', '19 30', 'yukari'], c: '19.30’da vedalaştık. O yukarı, mekanizmaya çıkıyordu. Ben nişan alayına gittim, gece de evime.' },
      { id: 'anahtar', k: ST.anahtar, c: 'Anahtarı usta verdi, sabahları açmam için. Cumartesi 06.30’da açtım, usta aşağıda yatıyordu.' },
      { id: 'can', k: ST.can, c: function (x) { return x.goster('st-defter') ? 'Çanın sesi değişmişti. Usta üzülüyordu, Müze’ye yazacaktı. [Gözlem: Gözleri doluyor.]' : 'Çanın sesi bir şey ama ben saatten anlarım.'; } },
      { id: 'nuri', k: ST.nuri, c: 'Nuri Bey kuleye uğrardı. Çan konusunu usta ona açmıştı, “bakarız” demişti.' },
      { id: 'selim', k: ST.selim, c: 'Selim Abi usta ile hep sorun yaşardı ama kötülük etmez.' },
      { id: 'hatice', k: ST.hatice, c: 'Hatice Hanım amcasını sevmezdi pek. Kocası borçlu.' },
      { id: 'kule', k: ST.kule, c: 'Mekanizma bir ağırlık zinciriyle çalışır. Zincir kopmuşsa ibre durur. Ben de bunu sabah gördüm.' },
      { id: 'arac', k: ST.arac, c: 'Gece kule sokağında bir araba motoru duymadım. Evde uyudum.' },
      { id: 'sence', k: K.sence, c: 'Çanı değiştirenler olabilir. Usta fark etmişti.' },
      { id: 'katil', k: K.katil, c: 'Ben ustayı öldürür müyüm? [Gözlem: Gözleri dolu dolu.]' },
      { id: 'yalan', k: K.yalan, c: 'Yalan söylemedim. Yanlış duymuş olabilirim ama yalan değil.' },
      { id: 'avukat', k: K.avukat, c: 'Avukat bilmem, kim tutar?' }
    ],
    devam: { aksam: true },
    belge: {
      'st-defter': '[Gözlem: Birinci satırı okurken dudakları kıpırdıyor.] Alaturka... Bana söylememişti.',
      'st-vakit': '19.04. Ezan o saatte. O zaman on iki vurmuş.',
      _: 'Bunu bilmiyorum.'
    }
  });

  S.ekle('st-hatice', {
    ad: 'Hatice', konuAdlari: ST_KONU, agirlar: ST_AGIR,
    serbest: ['Bilmiyorum, bana amcamı sorun. [Gözlem: Mendilini buruşturuyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Hatice Karadeniz. Otuz sekiz yaşındayım. Amcamın yeğeni, tek akrabası.' },
      { id: 'aksam', k: k(K.aksam, ['kiranköy', 'kirankoy', 'hala']), c: 'Cuma akşamı Kıranköy’de halamdaydım, cumartesi sabahı haber geldi. Otobüsle indim.' },
      {
        id: 'sukru', k: k(ST.sukru, ST.can), ifade: { id: 'ht1a', t: 'Amcasının kimseyle derdi yoktu, son aylarda sakindi.' }, c: function (x) {
          if (x.goster('st-defter') || x.celiski('st-c3')) return 'Çan için dertliydi aslında, bana söylemezdi. Nuri Bey’e üç kez gitmiş, “bakarız” demişler. Defterde varmış demek.';
          return 'Amcamın kimseyle derdi yoktu. Kulesini severdi, son aylarda sakindi.';
        }
      },
      { id: 'miras', k: ST.miras, c: 'Evet ev ve birikim bana kalır. Kocam işsiz, borcumuz var. Herkes bilir. Ama amcamı öldürmem, o bana babalık yaptı.' },
      { id: 'anahtar', k: ST.anahtar, c: 'Kule anahtarı bende yok. Hiç olmadı, amcam vermezdi.' },
      { id: 'mektup', k: ST.mektup, c: function (x) { return x.goster('st-defter') ? 'Müze’ye mektup yazacağını bilmiyordum. Ama son günlerde kimseye güvenmiyordu.' : 'Mektup mu? Bilmem.'; } },
      { id: 'nuri', k: ST.nuri, c: 'Nuri Bey çan ihalesini verdi. Amcam ondan hoşlanmazdı. Ama Nuri Bey iyi adamdır sanırım.' },
      { id: 'selim', k: ST.selim, c: 'Selim’le amcam hep tartışırdı. Selim sert adamdır.' },
      { id: 'fehmi', k: ST.fehmi, c: 'Fehmi iyi çocuk. Amcam ona çok güvenirdi.' },
      { id: 'kule', k: ST.kule, c: 'Kule saatini amcam kırk yıl kurdu. Ben içine hiç girmedim.' },
      { id: 'nisan', k: ST.nisan, c: 'Nişanı duydum, gelmedim. Kıranköy’deydim.' },
      { id: 'sence', k: K.sence, c: 'Çanı değiştirenler. Amcam bir şey fark etmişti derlerdi.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Amcamı mı? [Gözlem: Mendilini yüzüne bastırıyor.]' },
      { id: 'yalan', k: K.yalan, c: 'Yalan söylemedim.' },
      { id: 'avukat', k: K.avukat, c: 'Avukat tutacak param yok.' }
    ],
    devam: { aksam: true },
    belge: {
      'st-defter': '[Gözlem: Üçüncü satırda duruyor.] Amcam bana söylemedi. Neden söylemedi?',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });
})();
