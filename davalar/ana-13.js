/* Dosya: ana-13 (Karanfil 13, Soğuk Okuma). Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'ana-13', ana: 13, zorluk: 3,
    gerekenIz: ['medyum', 'ayna-odasi', 'yardimsever-tanik'],
    no: 'Karanfil 13', tarih: '10 Mayıs 2026',
    baslik: 'Soğuk Okuma',
    yer: 'Arşiv, bodrum kat, İstanbul',
    brifing: [
      'Panonun karşısında bir masa boş duruyor. Arşiv memuru Hayri Kalın 9 Mayıs’tan beri işe gelmiyor; dört günlük bel fıtığı raporu var, 12 Mayıs’a kadar. Bu birimde onsuz çay demlenmiyor, kalem hizalanmıyor. Bugün masanıza kimse dokunmadı; çay yok, not yok. İlk kez, hiç kimse sizi beklemiyor.',
      'Elinizde üç şey var: panonun kartları, dört aydır üst üste gelen daktilo notları, bir de dört kişinin söylediği tarihler. Kriminal laboratuvar kartların mürekkebini, daktiloları ve bir yazı örneğini inceledi. Savcılık henüz kimse hakkında karar vermedi. Bu dosyada sorulacak tek soru, her dosyanın en başında sorulmuş olan: kayıtları kim tutuyor?',
      'Notları okurken bir şeye dikkat edin: yazanın sizi tanıdığına inandınız. Tanımıyordu. Savcı Ferda Aral.'
    ],
    supheliler: [
      { id: 'muzeyyen', ad: 'Müzeyyen Öz', rol: '72, emekli arşiv şefi; cumartesi mesailerini paraflayan.' },
      { id: 'sakir', ad: 'Şakir Usta', rol: '63, kalorifer ustası; bakım defteri ve avlu kapısı onda.' },
      { id: 'bal', ad: 'Tahsin Bal', rol: '64, komiser; serbest bırakıldı, görevden uzak.' },
      { id: 'ana13-uzman', ad: 'Dr. Ayten Korkmaz', rol: '51, Kriminal Laboratuvar; mürekkep ve daktilo incelemesini yapan uzman.' }
    ],
    belgeler: [
      {
        id: 'b13-emir', grup: 'Savcılık', tur: 'rapor', ad: 'Savcılık yazısı: sorulacaklar',
        alanlar: [['Tarih', '10 Mayıs 2026'], ['Yazan', 'Savcı Ferda Aral'], ['Konu', 'Karanfil’in kimliği; zimmet kartları ve notlar']],
        metin: [
          'Birim panosundaki on üç izin kartı, masaya bırakılan daktilo notları ve 2 Mayıs’taki “arşivdeydim” mazereti birlikte incelenecektir. Arşiv memuru Hayri Kalın 9 Mayıs’tan beri raporludur; hakkında arama kararı yoktur.',
          'Dosyada cevaplanacaklar: (1) kayıtları ve notları yazan el kimin; (2) 1995’ten sonraki “T.B.” paraflarını kim attı; (3) 2 Mayıs’taki kapı kaydı ve iç işlem defteri kimi nerede gösteriyor.'
        ]
      },
      {
        id: 'b13-notlar', grup: 'Masandan', tur: 'el', ad: 'Masana bırakılan daktilo notları (Ocak-Mayıs)', daktilo: true,
        satirlar: [
          { t: '15 Ocak: Bir dosya eve döndü. Otuz iki yıl sonra. Sıradaki sende.' },
          { t: '18 Şubat: Herkesin baktıgı yere degil, baktıgı kişiye bakıyorsun.' },
          { t: '3 Mart: Her isim bir kapı. Hangisini açmadıgını sen biliyorsun.' },
          { t: '24 Mart: Ayvaz benim degildi. Ama dosyası dogruydu.' },
          { t: '8 Nisan: Defterine şöyle yazmışsın: “{{defter}}” Dogru yoldasın.' },
          { t: '14 Nisan: Bal’ı kâgıtla sıkıştırdın. Ogul, babasının yalanını da miras alır. Sen kimden ne miras aldın?' },
          { t: '28 Nisan: Üç dönemi saydın, üç ismi buldun. O üç dönemin kayıtlarını kim tuttu, sormadın; sorulmaz, dogal sayılır.' },
          { t: '2 Mayıs: {{sonDosya}} kapandı. Bu da kapandı. Sıra gelen sıraya girer.' },
          { t: '4 Mayıs: Sahteyi dogrudan ayırdın. Herkes yalan söylerken kendini yazıyor, biliyor muydun?' },
          { t: '6 Mayıs: Otuz iki yıl bir kutuda durdu. Yırtılan kâgıdın karbonu yırtılmaz.' },
          { t: '10 Mayıs (bu sabah, boş masanda): Ben seni tanımazdım. Sen kendini yazdın: “{{defter}}”' }
        ]
      },
      {
        id: 'b13-kartlar', grup: 'Kartlar', tur: 'tablo', ad: 'Panodaki kartlardan: 1998/0606 (Ayna Odası) zimmet kartı',
        aciklama: 'Panodaki kartlar arasında 1995’ten sonra tarihli bir “T.B.” paraf satırı taşıyan tek kart budur. Kartın tamamı yeşil mürekkeple doldurulmuş görünür; satırların yaşını ayırt etmek kriminal laboratuvarın işi.',
        sutunlar: ['Tarih', 'İşlem', 'Teslim eden', 'Paraf'],
        satirlar: [
          ['23.06.1998', 'giriş', 'H. Kalın', '-'],
          ['14.09.1999', 'çıkış', 'H. Kalın', 'R.A.'],
          ['17.03.2000', 'iade', 'H. Kalın', 'R.A.'],
          ['09.11.2001', 'çıkış', 'H. Kalın', 'N.A.'],
          ['16.11.2001', 'iade', 'H. Kalın', 'N.A.'],
          ['21.03.2005 23.00', 'çıkış', 'H. Kalın', 'T.B.'],
          ['28.03.2005', 'iade', 'H. Kalın', 'R.A.']
        ]
      },
      {
        id: 'b13-yt', grup: 'Kartlar', tur: 'tablo', ad: 'Dosya 2005/0321 (Yardımsever Tanık): olay yeri saatleri, 21 Mart 2005',
        aciklama: 'Moda’daki olay yerinin tutanak saatleri. Emniyet binası ile Moda arası, gece, araçla en az kırk dakikadır.',
        sutunlar: ['Saat', 'Kayıt'],
        satirlar: [
          ['22.48', 'İhbar: Moda’da bir apartman dairesi.'],
          ['23.05', 'Kom. Yrd. Tahsin Bal olay yerine ulaştı; tutanağı imzaladı. (Kom. Yrd. T. Bal)'],
          ['23.40', 'Adli tabip geldi.']
        ]
      },
      {
        id: 'b13-daktilo', grup: 'Daktilo', tur: 'tablo', ad: 'Emniyet binasındaki dört daktilo (B10 raporu özeti)',
        aciklama: 'Kriminal laboratuvarın dört daktilo için hazırladığı özet; ayrıntı B10 raporunda.',
        sutunlar: ['Daktilo', 'Yer', 'Kusur'],
        satirlar: [
          ['A', 'Şube Müdürlüğü', '“a” satırın altında'],
          ['B', 'Bodrum kat ortak makine (arşiv, evrak, kalorifer dairesi yazışmaları)', '“ğ” sapı kırık, “g” gibi basar; “a” hafif yukarıda'],
          ['C', 'Komiserlik odası', '“ş” çengelsiz'],
          ['D', 'Nöbetçi amirlik', '“e” dolu']
        ]
      },
      {
        id: 'b13-eslestir', grup: 'Daktilo', tur: 'bulmaca', tip: 'eslestir', ad: 'Notlar, kartlar ve daktilolar',
        aciklama: 'Notlar “ğ”yi “g” basıyor; daktilo raporunda hangi makine bunu yapıyor? Kartlardaki daktilo satırlarında “a” harfleri hafif yukarıda. Sol sütundaki yazıları, onları yazan makineyle eşleştir. Unutma: ölçüt harf kusuru, imza ya da kâğıt değil.',
        solBaslik: 'Yazı', sagBaslik: 'Makine',
        sol: [
          { id: 'n3', t: 'Karanfil notu, 3 Mart (“Hangisini açmadıgını...”)' },
          { id: 'n10', t: 'Karanfil notu, 4 Mayıs (“dogrudan”)' },
          { id: 'kart', t: 'Ayna Odası kartının 2005 satırı' },
          { id: 'makbuz', t: 'Sinan’ın sahte makbuzları' },
          { id: 'sav', t: 'Savcılık yazısı (Şube Müdürlüğü)' }
        ],
        sag: [{ id: 'A', t: 'A: Şube Müdürlüğü' }, { id: 'B', t: 'B: Bodrum ortak makine' }, { id: 'C', t: 'C: Komiserlik odası' }, { id: 'D', t: 'D: Nöbetçi amirlik' }],
        dogru: { n3: 'B', n10: 'B', kart: 'B', makbuz: 'C', sav: 'A' },
        acar: ['b13-daktilo2'],
        basari: 'Notların ve kartın 2005 satırının aynı makinede, B’de yazıldığı anlaşıldı. Laboratuvarın sonuç yazısı dosyaya girdi.'
      },
      {
        id: 'b13-daktilo2', grup: 'Daktilo', tur: 'rapor', ad: 'Kriminal laboratuvar: notlar ve kart satırı', kilitli: true,
        alanlar: [['Tarih', '10 Mayıs 2026'], ['Hazırlayan', 'Dr. Ayten Korkmaz'], ['Konu', 'Onbir not ve 2005 kart satırı']],
        metin: [
          'Onbir notun tamamı ve Ayna Odası kartının 21.03.2005 satırı B daktilosunda yazılmıştır: “ğ” harfleri “g”, “a” harfleri hafif yukarıda.',
          'B daktilosu bodrum kattaki ortak makinedir; arşiv, evrak ve kalorifer dairesi çalışanları kullanır. Yalnız makineye bakarak kimin yazdığı söylenemez.'
        ]
      },
      {
        id: 'b13-murekkep-b', grup: 'Mürekkep', tur: 'bulmaca', tip: 'isaretle', mod: 'buyutec', ad: 'Fotoğraf: Ayna Odası kartının büyütülmüş görüntüsü',
        aciklama: 'Kartın laboratuvar fotoğrafı. Altı satır eski, biri yeni mürekkeple yazılmış; yeni satır üç yerinden belli: neden bu satır, kimin yazısı, hangi para? Satırdaki üç ayrıntıyı büyüteçle bul: saat, yazının sahibi, paraf.',
        yakinlik: 3,
        sahne: [
          { t: 'kutu', x: 60, y: 40, w: 680, h: 360, renk: 'ahsap' },
          { t: 'kagit', x: 80, y: 60, w: 640, h: 320, boy: 11, satirlar: [
            'Tarih             | İşlem | Teslim eden | Paraf',
            '23.06.1998        | giriş | H. Kalın    | -',
            '14.09.1999        | çıkış | H. Kalın    | R.A.',
            '17.03.2000        | iade  | H. Kalın    | R.A.',
            '09.11.2001        | çıkış | H. Kalın    | N.A.',
            '16.11.2001        | iade  | H. Kalın    | N.A.',
            '21.03.2005 23.00  | çıkış | H. Kalın    | T.B.',
            '28.03.2005        | iade  | H. Kalın    | R.A.'
          ] }
        ],
        hedefler: [
          { id: 'saat', x: 175, y: 167, r: 26, t: 'Saat yazılı tek satır: “23.00”. Ötekilerde yalnız gün var.' },
          { id: 'tb', x: 376, y: 167, r: 24, t: 'Paraf “T.B.”: 1995’ten sonra bir satırda T.B., bu kartta tek.' },
          { id: 'hk', x: 297, y: 167, r: 28, t: '“H. Kalın” satırı: paraf ile aynı kalemle yazılmış görünüyor.' }
        ],
        gerekli: 3,
        acar: ['b13-murekkep'],
        basari: 'Satırın üç ayrıntısı işaretlendi. Laboratuvarın mürekkep raporu dosyaya girdi.'
      },
      {
        id: 'b13-murekkep', grup: 'Mürekkep', tur: 'rapor', ad: 'Kriminal laboratuvar: kart mürekkebi incelemesi', kilitli: true,
        alanlar: [['Tarih', '10 Mayıs 2026'], ['Hazırlayan', 'Dr. Ayten Korkmaz'], ['Konu', 'Kart 1998/0606 ve panodaki diğer on iki kart']],
        metin: [
          'Ayna Odası kartının 21.03.2005 satırındaki “T.B.” parafı ile aynı satırdaki “H. Kalın” yazısı aynı kalemle, aynı yeşil mürekkep partisiyle yazılmıştır.',
          'Satırın mürekkep yaşı bir yıldan azdır (Eylül-Ekim 2025). Kartın öteki satırları yirmi beş yıldan eskidir. 1980-1994 arasındaki “T.B.” parafları mavi tükenmez kalemledir; 1995’ten sonra yeşil kalemle atılmış tek “T.B.” bu satırdadır.',
          'Panodaki kartlarda 1994’ten itibaren hiçbir yılın 12 Mayıs’ında işlem yoktur.'
        ]
      },
      {
        id: 'b13-ankesor', grup: 'Hayri’nin kayıtları', tur: 'tablo', ad: 'Hatırlatma: ankesörlü hat ve arşiv kapı kaydı (Karanfil 01 ve 06 dosyalarından)',
        aciklama: 'Emniyet binasının karşı kaldırımındaki tek ankesörlü telefonun (0212 *** 09 31) operatör kaydı ile aynı günlerin arşiv kapı kaydı. Kartla çıkıp telefona gidip dönmek on beş dakika sürer.',
        sutunlar: ['Tarih ve saat', 'Ankesörlü hattın araması', 'Arşiv iç kapısı, kart 0061'],
        satirlar: [
          ['6 Ocak 2026, 11.20', 'Vedat Karaca’nın sabit hattına, 3 dk (Karanfil 01 dökümü)', '11.12 çıkış, 11.37 giriş'],
          ['9 Ekim 2025, 18.42', 'Nur Sezer’in telefonuna, 3 dk 12 sn (Karanfil 06 dökümü)', '18.38 çıkış, ertesi gün 08.21 giriş'],
          ['—', 'Aynı hat bu iki aramanın dışında kayıtlıdır; hiçbir resmî kullanımı yoktur.', '—']
        ]
      },
      {
        id: 'b13-mesai', grup: 'Hayri’nin kayıtları', tur: 'tablo', ad: 'Gönüllü cumartesi mesai çizelgesi (Nisan-Mayıs)',
        aciklama: 'Cumartesi arşiv mesaisi gönüllüdür; başvuru yazılı yapılır, arşiv sorumlusu (Müzeyyen Öz) paraflar.',
        sutunlar: ['Tarih', 'Başvuran', 'Başvuru', 'Onay'],
        satirlar: [
          ['2 Mayıs 2026', 'H. Kalın', '30 Nisan, kendi el yazısıyla: “son aylar”', 'M. Öz (paraf)'],
          ['25 Nisan 2026', 'Başvuru yok', '—', '—'],
          ['9 Mayıs 2026', 'Başvuru yok', '—', '—']
        ]
      },
      {
        id: 'b13-kapi', grup: 'Hayri’nin kayıtları', tur: 'tablo', ad: 'Hatırlatma: 2 Mayıs arşiv kapı kaydı ve iç işlem defteri',
        aciklama: 'B9 dosyasından özet. Okuyucu yalnız giriş ve çıkışı yazar. İç işlem defteri tek elden tutulur, karşı imza gerekmez.',
        sutunlar: ['Saat', 'Kayıt'],
        satirlar: [
          ['15.30', 'Kart 0061 giriş'],
          ['16.20', 'İç işlem: 2008/0715, raf D-21 → D-22 düzeltmesi (H. Kalın)'],
          ['16.45', 'İç işlem: 2017/0306, sayfa sayısı yeniden sayıldı: 97 (H. Kalın)'],
          ['18.00', 'Kart 0061 çıkış']
        ]
      },
      {
        id: 'b13-sayim', grup: 'Hayri’nin kayıtları', tur: 'tablo', ad: 'Haftalık raf sayımı (perşembe, 7 Mayıs)',
        aciklama: 'Müzeyyen Öz ve Polis Memuru Serkan Yücel’in perşembe sayımı. Haftalık sayım yalnız D-21 koridorunun raflarını kapsar; D-22 aylık sayılır (son aylık sayım 22 Nisan). Sayılan her dosyanın sırtına tarihli bir sayım bandı yapıştırılır; yeniden sayılırsa bant kırılır.',
        sutunlar: ['Dosya', 'İç işlem kaydı (2 Mayıs)', 'Sayımda görülen', 'Not'],
        satirlar: [
          ['2008/0715', '16.20: raf D-21 → D-22', 'D-21 rafında, 7 Mayıs sayımında yerinde görüldü; raf kartı 2012’den beri aynı', 'Dosya yerinden oynamamış.'],
          ['2017/0306', '16.45: sayfa sayısı yeniden sayıldı (97)', 'D-22’de; sayım bandı 22 Nisan (aylık sayım) tarihli, kırılmamış', 'Yeniden sayılsaydı bant kırılırdı.']
        ]
      },
      {
        id: 'b13-bakim', grup: 'Bakım', tur: 'tablo', ad: 'Bina bakım kayıt defteri (Nisan)',
        aciklama: 'Şakir Usta’nın tuttuğu defterden Nisan satırları.',
        sutunlar: ['Tarih', 'İş', 'Yapan', 'Talep'],
        satirlar: [
          ['30 Nisan', 'Avlu rampa kapağı menteşeleri yağlandı', 'Ş. Usta', 'Arşiv memuru H. Kalın: “koli indireceğiz, gıcırdıyor”'],
          ['14 Nisan', 'Kazan koridoru lambası değiştirildi', 'Ş. Usta', '—']
        ]
      },
      {
        id: 'b13-ozluk', grup: 'Hayri’nin kayıtları', tur: 'tablo', ad: 'Hayri Kalın: hizmet, izin ve rapor özeti (Personel Dairesi)',
        aciklama: 'Hizmet 1979’dan beri. Yıllık izin kullanılmamış; kullanılmayan izin birikmiş.',
        sutunlar: ['Tarih', 'Kayıt', 'Not'],
        satirlar: [
          ['1979-2026', 'Yıllık izin: 0 gün', 'Hakkı birikmiş (1.250 gün)'],
          ['8 Ocak 2026', 'Öğleden sonra “evrak teslimi” diye çıkış, 13.10’dan 16.40’a kadar', 'Hiç izin ya da rapor yazılmamış'],
          ['14 Ocak 2026', 'Hastalık raporu, 1 gün', 'Mide; evde istirahat'],
          ['2 Mayıs 2026', 'Gönüllü mesai 15.30-18.00', 'Kart 0061'],
          ['8 Mayıs 2026', 'Revirden rapor, 14.20’den itibaren', 'Evde istirahat'],
          ['9-12 Mayıs 2026', 'Rapor, 4 gün', 'Bel fıtığı'],
          ['12 Mayıs günleri', '1995’ten beri her yıl: öğleden sonra “evrak teslimi” diye çıkış', 'Hiç izin ya da rapor yazılmamış']
        ]
      },
      {
        id: 'b13-gecit', grup: 'Kuyu', tur: 'rapor', ad: 'Kriminal laboratuvar: kuyu ve meteoroloji ek raporu', kilitli: true,
        alanlar: [['Tarih', '10 Mayıs 2026'], ['Hazırlayan', 'Dr. Ayten Korkmaz'], ['Konu', 'Kuyunun basamakları, avlu menteşeleri ve hava durumu']],
        metin: [
          'Meteoroloji: 2 Mayıs 14.30-17.00 arası İstanbul’da hafif yağış; 3-8 Mayıs yağışsız.',
          'Arşiv ucundaki panonun sürtünme izi 6-10 günlük. Rampa kapağı menteşeleri Nisan sonunda yağlanmış, kapak 2 Mayıs’ta açılıp kapanmış (yağda iki ayrı sıyrık).',
          'Kuyunun üst basamaklarında kurumuş çamurlu ayakkabı izleri vardır: yağışlı güne (2 Mayıs) ait iki seri iz (iniş ve çıkış), 41 numara. 8 Mayıs’a ait izler kurudur.',
          'Kuyunun üç ağzından hiçbiri okuyucudan ya da kameradan geçmez. Avlu kapısı hafta sonu kilitlidir; yedek anahtarı arşiv anahtar kutusundadır (anahtar defteri, 2015) ve kutuya cumartesi gönüllü mesaisinde arşiv memuru erişir. Arşiv ucundaki panodan kuyuya giren biri rampa kapağından çıkıp bu anahtarla avlu kapısından sokağa ulaşabilir.'
        ]
      },
      {
        id: 'b13-yazi', grup: 'El yazısı', tur: 'rapor', ad: 'Yazı bilirkişisi: dört yazının karşılaştırılması', kilitli: true,
        alanlar: [['Tarih', '10 Mayıs 2026'], ['Hazırlayan', 'Yazı İnceleme Bürosu'], ['Konu', 'Huzurevi imzası, iç işlem defteri, B12 notu, kart yazısı']],
        metin: [
          'Karşılaştırılanlar: (1) Florya huzurevi ziyaretçi defterindeki silik, sola yatık imza; (2) arşiv iç işlem defterinin 2 Mayıs sayfası; (3) 8 Mayıs’ta Sinan Erol’un cebinden çıkan taklit not; (4) Ayna Odası kartının “H. Kalın” ve “T.B.” yazıları.',
          'Eğim ve boyut değişse de dört özellik her dört yazıda ortaktır: büyük “K”nin ilk hamlesi ayrı ve sola ilmekli; “y”nin kuyruğu açık ilmek; “ş”nin kuyruğu geriye kıvrık; rakam “7”nin ortasında çizgi. Bu özelliklerin hiçbiri Bal’ın yazı örneklerinde bulunmaz.',
          'Sonuç: dört yazının kalemi aynı elden çıkmıştır; (1) bilinçli olarak sola yatırılmıştır.'
        ]
      },
      {
        id: 'b13-hayri9', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Hayri Kalın (2 Mayıs tanık ifadesi)', kisi: 'Hayri',
        satirlar: [
          { k: 'C', id: 'h9a', t: '2 Mayıs cumartesi gönüllü mesaiye geldim; 15.30’da girdim, 18.00’de çıktım. O saatler arşivdeydim.' },
          { k: 'C', id: 'h9b', t: 'Huzurevine hiç gitmedim, gitmeyi de düşünmedim.' },
          { k: 'C', id: 'h9c', t: 'Zimmet ve iç işlem defterine cumartesi günleri işlemleri saat saat yazarım.' },
          { k: 'G', t: 'Sol elindeki beyaz pamuk eldivenle çay tepsisini tutuyor. (2 Mayıs tutanağından)' }
        ]
      },
      {
        id: 'b13-muz1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Müzeyyen Öz (1)', kisi: 'Müzeyyen',
        satirlar: [
          { k: 'C', id: 'mu1a', t: 'Hayri’nin cumartesi mesaisi için bana başvuru gelmedi; hiçbir cumartesiyi imzalamadım.' },
          { k: 'C', id: 'mu1b', t: 'Zimmet kartlarındaki “teslim eden” yazısının kimin olduğuna dikkat etmedim; hepsi arşivin işi.' },
          { k: 'C', id: 'mu1c', t: '2 Mayıs’ta evimdeydim; cumartesi arşive uğramam.' },
          { k: 'G', t: 'Çantasını dizinin üstünde sıkıca tutuyor.' }
        ]
      },
      {
        id: 'b13-muz2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Müzeyyen Öz (2)', kisi: 'Müzeyyen', kilitli: true,
        satirlar: [
          { k: 'C', id: 'mu2a', t: 'İmzaladım. Hayri “son aylar Komiserim” dedi; otuz yıldır başvurularını gözü kapalı paraflarım. Aklıma bile gelmedi.' },
          { k: 'C', id: 'mu2b', t: 'Teslim eden yazısı hep dikti, hep düzgündü; “H” ve “K”nin ilk hamlesini kimse bozmadı. Bu yazıyı yıllarca saymadım, dolayısıyla tanıdım da demedim.' },
          { k: 'C', id: 'mu2c', t: 'Sayımı Cuma değil perşembe yaparız; 7 Mayıs’ta D-21’de 2008/0715’i kendi gözümle saydım, yerinde duruyordu.' }
        ]
      },
      {
        id: 'b13-sak1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Şakir Usta (1)', kisi: 'Şakir',
        satirlar: [
          { k: 'C', id: 'sk1a', t: 'Avlu rampa kapağını yağlamadım, yağlatan da olmadı; yalnız akşamları kilitlerim.' },
          { k: 'C', id: 'sk1b', t: '2 Mayıs cumartesi bina kapalıydı; ben Kocaeli’de torunun sünnet düğünündeydim, akşama kadar.' },
          { k: 'C', id: 'sk1c', t: 'Kuyuya inen biri olursa ilk ben fark ederim; mührü her sabah yoklarım.' },
          { k: 'G', t: 'Ellerini yağlı bir bezle siliyor.' }
        ]
      },
      {
        id: 'b13-sak2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Şakir Usta (2)', kisi: 'Şakir', kilitli: true,
        satirlar: [
          { k: 'C', id: 'sk2a', t: '30 Nisan’da yağladım; Hayri Efendi “koli indireceğiz, kapak gıcırdıyor” demişti. Cumartesi bina kapalıydı, hiç aklıma gelmedi.' },
          { k: 'C', id: 'sk2b', t: 'Mühür kazanın arkasında; avlu ucuna ben bakmam, çünkü yağlı kapak benim değil.' },
          { k: 'C', id: 'sk2c', t: '2 Mayıs’ta düğündeydim; video var, kamera. Hayri Efendi’ye gönülsüz yardım ettiğimi sandım.' }
        ]
      },
      {
        id: 'b13-bal1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Tahsin Bal', kisi: 'Bal',
        satirlar: [
          { k: 'C', id: 'ba1a', t: 'Defterimdeki H.E.’yi tanıyorum; ondan hiç şüphelenmedim, şimdi de şüphelenmek istemiyorum.' },
          { k: 'C', id: 'ba1b', t: '12 Mayıs’ta her yıl pasajın yerine gider, bir süre durup dönerim.' },
          { k: 'C', id: 'ba1c', t: 'Telefonum kapalı değil; Savcı Hanım ulaşamazsa, o telefonla uğraşmaz.' },
          { k: 'G', t: 'Sol elini ilk kez masanın üstüne koyuyor.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'b13-c1', ifade: 'sk1a', kanit: 'b13-bakim', satir: 'r0', acar: ['b13-sak2', 'b13-gecit'], sonuc: 'Şakir avlu rampa kapağını yağlamadığını, kimsenin yağlatmadığını söylemişti; kendi defterinde 30 Nisan’da menteşeleri yağladığı, talebin arşiv memuru H. Kalın’dan geldiği yazıyor. Şakir yeniden ifade verdi; kuyunun ek incelemesi istendi.' },
      { id: 'b13-c2', ifade: 'mu1a', kanit: 'b13-mesai', satir: 'r0', acar: ['b13-muz2'], sonuc: 'Müzeyyen Hayri’nin cumartesi mesaisini imzalamadığını söylemişti; çizelgede 2 Mayıs başvurusu “M. Öz (paraf)” ile onaylı. Müzeyyen yeniden ifade verdi.' },
      { id: 'b13-c3', ifade: 'h9c', kanit: 'b13-sayim', satir: ['r0', 'r1'], acar: ['b13-yazi'], sonuc: 'Hayri iç işlem defterine cumartesi günleri işlemleri saat saat yazdığını söylemişti; 16.20’de “raf D-21 → D-22” dediği dosya D-21’de duruyor, 16.45’te “yeniden sayıldı” dediği dosyanın sayım bandı kırılmamış. İki iç işlem hiç yapılmamış. Defterlerin yazı karşılaştırması istendi.' },
      { id: 'b13-c4', ifade: 'h9b', kanit: 'b13-yazi', satir: 'm1', acar: [], sonuc: 'Hayri huzurevine hiç gitmediğini söylemişti; huzurevi defterindeki sola yatık imzanın harf kalıpları (K, y, ş, 7) onun iç işlem defterindeki yazısıyla birebir ortak.' },
      { id: 'b13-c5', ifade: 'h9a', kanit: 'b13-gecit', satir: 'm2', acar: [], sonuc: 'Hayri 15.30’dan 18.00’e kadar arşivde olduğunu söylemişti; kuyu basamaklarındaki çamurlu izler 2 Mayıs yağmurundan kalma, kuyunun avlu ucu kart okuyucusundan geçmiyor. Kart yalnız giriş ve çıkışı yazar.' }
    ],
    rapor: {
      sorular: [
        {
          id: 'karanfil', soru: 'Karanfil kimdir?',
          secenekler: [
            { id: 'hayri', t: 'Hayri Kalın: kayıtları ve zimmeti tutan arşiv memuru.' },
            { id: 'muz', t: 'Müzeyyen Öz: eski arşiv şefi, otuz yıl kayıt paraflayan.' },
            { id: 'sakir', t: 'Şakir Usta: kuyuyu, kapıları ve kartları bilen kalorifer ustası.' },
            { id: 'bal', t: 'Tahsin Bal: sol eli yanık, kuyuyu ve dosyaları bilen komiser.' }
          ],
          dogru: 'hayri',
          ret: 'Savcı: “Mürekkep, yazı, daktilo ve 2 Mayıs aynı kişiyi göstermeli. Hangi kişi hepsinin kesiştiği yerde duruyor?”'
        },
        {
          id: 'tb', soru: '1995’ten sonraki “T.B.” satırlarını kim attı?',
          secenekler: [
            { id: 'teslim', t: 'Teslim eden sütununu yazan el, 2025’te, aynı kalem ve mürekkeple.' },
            { id: 'turgut', t: 'Turgut Bal, ölmeden önce kartları önceden doldurmuştu.' },
            { id: 'tahsin', t: 'Tahsin Bal, babasının parafını 2005’te kendisi atmıştı.' },
            { id: 'rauf', t: 'Rauf Ateşli, ortaklığı sürerken ölmüş ortağının adını yazdı.' }
          ],
          dogru: 'teslim',
          ret: 'Savcı: “Satırın mürekkep yaşı, parafın kalemi ve Bal’ın o saatte nerede olduğu üç ayrı belgede. Üçünü okuyun.”'
        },
        {
          id: 'not', soru: 'Karanfil notları nerede yazıldı?',
          secenekler: [
            { id: 'B', t: 'Bodrum kat ortak daktiloda: “ğ”si “g” basan, “a”sı hafif yukarıda makinede.' },
            { id: 'C', t: 'Komiserlik odasının daktilosunda: “ş”si “s” basan makinede.' },
            { id: 'A', t: 'Şube Müdürlüğü’nün daktilosunda: “a”sı satırın altında kalan makinede.' },
            { id: 'D', t: 'Nöbetçi amirliğin daktilosunda: “e”leri dolu basan makinede.' }
          ],
          dogru: 'B',
          ret: 'Savcı: “Notlardaki “ğ”nin yerine ne basıldığına ve laboratuvarın dört makine tablosuna bir daha bakın.”'
        },
        {
          id: 'mazeret', soru: '2 Mayıs’taki “arşivdeydim” mazereti neden geçersiz?',
          secenekler: [
            { id: 'gecit', t: 'Kart yalnız giriş-çıkışı yazar; iki iç işlem yapılmamış, kuyu okuyucuya girmez.' },
            { id: 'sahte', t: 'Kart kaydı sonradan değiştirilmiş; kapı günlüğü yeniden düzenlenmiş görünüyor.' },
            { id: 'mesai', t: 'Cumartesi mesaisi hiç onaylanmamış; kart o gün arşiv kapısında hiç okutulmamış.' },
            { id: 'defter', t: 'İç işlem defteri sonradan, başka birinin yazısıyla doldurulmuş; satırlar sahte.' }
          ],
          dogru: 'gecit',
          ret: 'Savcı: “Kart kaydı gerçek; sorun, kartın neyi göstermediği. Sayım defteri ve kuyu raporu aynı cümleyi söylüyor.”'
        }
      ],
      kanit: {
        anahtar: ['b13-murekkep', 'b13-daktilo2', 'b13-yazi', 'b13-gecit', 'b13-sayim', 'b13-mesai', 'b13-ozluk', 'b13-kartlar', 'b13-yt', 'b13-notlar', 'b13-bakim'],
        agirlar: ['b13-murekkep', 'b13-yazi', 'b13-gecit', 'b13-daktilo2', 'b13-bakim', 'b13-mesai', 'b13-sayim'],
        agir: 2
      },
      ekSorular: [
        {
          soru: 'Ayna Odası kartındaki 21.03.2005 “T.B.” çıkışı neden imkânsız?',
          secenekler: [
            { id: 'iki', t: 'Turgut Bal 1995’te ölmüştü; Tahsin Bal aynı saatte Moda’daki olay yerindeydi; satırın mürekkebi de yeni.' },
            { id: 'saat', t: 'Gece 23.00’te arşiv kapalıdır; hiçbir çıkış o saatte yazılamaz.' },
            { id: 'imza', t: 'Paraf çok küçük yazılmış, “T.B.” okunamaz.' },
            { id: 'kart', t: 'Kartın bu satırı iade tarihinden önce yazılamaz.' }
          ],
          dogru: 'iki'
        },
        {
          soru: 'Müzeyyen Öz Hayri’nin cumartesi başvurusunu neden hiç sorgulamadı?',
          secenekler: [
            { id: 'alisti', t: 'Otuz yıldır başvurularını gözü kapalı paraflıyordu; aklına bile gelmedi.' },
            { id: 'ortak', t: 'Hayri’yle birlikte çalışıp ona yardım ediyordu.' },
            { id: 'rusvet', t: 'Hayri ona para verip imzalattı.' },
            { id: 'unuttu', t: 'Başvuruyu hiç görmedi; imza sonradan atıldı.' }
          ],
          dogru: 'alisti'
        },
        {
          soru: 'Panodaki kartlarda 1994’ten sonraki hiçbir 12 Mayıs’ta işlem olmaması ne anlama geliyor?',
          secenekler: [
            { id: 'ayirdi', t: 'Kartları işleyen el o günü ayırıyordu; her yıl aynı tarihte arşivden çıkıyordu.' },
            { id: 'tatil', t: 'O gün arşiv her yıl kapatılıyordu.' },
            { id: 'rastgele', t: 'Hiçbir şey; rastlantıdır.' },
            { id: 'bal', t: 'Bal’ın izin günü olduğu için işlem yapılmıyordu.' }
          ],
          dogru: 'ayirdi'
        }
      ]
    },
    itiraf: [
      'Dosya 10 Mayıs’ta kapandı: Karanfil, arşiv memuru Hayri Kalın (64). Ayna Odası kartının 21.03.2005 23.00 “T.B.” çıkışı imkânsızdı: Turgut Bal 1995’te ölmüştü, Tahsin Bal aynı saatte Moda’daki olay yerindeydi ve satırın mürekkebi bir yıldan genç, “H. Kalın” yazısıyla aynı kalem ve aynı yeşil partidendi. Kartı Eylül 2025’te yazan, kartları tutan eldi.',
      'Karanfil notlarının hepsi bodrum kattaki ortak B daktilosundaydı; “ğ” yerine “g”, “a” hafif yukarıda. Makine arşivin, evrakın ve kalorifercinin ortak makinesi olduğundan tek başına kimseyi göstermiyordu; yazı bilirkişisi huzurevi defterindeki sola yatık imzanın, Sinan Erol’un cebindeki taklit notun ve zimmet yazısının aynı elden olduğunu bildirdi (K, y, ş, 7).',
      '2 Mayıs mazereti kaydın kendisiydi: kapı kaydı yalnız 15.30 girişi ve 18.00 çıkışı yazıyordu; iç işlem defterindeki 16.20 ve 16.45 satırları hiç yapılmamıştı (2008/0715 yerinde, 2017/0306’nın sayım bandı kırılmamış). Yük asansörü kuyusunun üç ağzından hiçbiri okuyucudan geçmiyor; kuyunun üst basamaklarında 2 Mayıs yağmurundan kalma iki seri çamurlu iz vardı. Şakir Usta (63) avlu kapağını Hayri’nin isteğiyle 30 Nisan’da yağlamıştı; Müzeyyen Öz (72) Hayri’nin mesai başvurusunu otuz yıllık alışkanlıkla paraflamıştı. İkisi de suçsuzdu; ikisi de kullanıldı.',
      'Hayri Kalın bir yıldır yalnız kayıtlarla mazeret kuruyordu: 14 Ocak raporlu, 2 Mayıs mesaide, 8 Mayıs raporlu. Her 12 Mayıs’ta aynı saatte arşivden çıkıyordu. Bu hafta panoda çiçek, masada not yok.',
      'Akşam, boş masasında senin defterinin bir fotokopisini buldun. Sayfanın kenarında yeşil mürekkeple tek satır: “En dikkatli okuyan.”'
    ]
  });

  // ---- sorgu profilleri ----
  var B13 = {
    kim: K.kim,
    aksam: k(K.aksam, ['bugun', 'dun', '10 mayis', 'bu sabah']),
    kart: ['kart', 'zimmet', 'paraf', 'teslim eden', 'ayna odasi', 'pano', 'satir'],
    murekkep: ['murekkep', 'yesil', 'kalem', 'taze', 'yas'],
    daktilo: ['daktilo', 'makine', 'harf', 'not', 'notlar', 'masana'],
    mesai: ['mesai', 'cumartesi', 'basvuru', 'onay', 'gonullu'],
    kasik: ['kasik', 'bardak sesi', 'metal ses', 'ses kayd', 'ankesor', 'telefon kulubesi', 'tin tin'],
    mayis2: ['2 mayis', 'iki mayis', 'huzurevi', 'florya', 'rauf', 'kapi kayd', 'kapi'],
    gecit: ['gecit', 'gecid', 'kuyu', 'asansor', 'avlu', 'rampa', 'kapak', 'pano', 'muhur'],
    yazi: ['yazi', 'el yazi', 'imza', 'bilirkisi', 'sola yatik'],
    sayim: ['sayim', 'raf', 'iç islem', 'ic islem', 'defter', 'band'],
    hayri: ['hayri', 'memur', 'eldiven', 'cay', 'kalin', 'efendi'],
    rapor: ['rapor', 'revir', 'izin', 'hasta', 'fitik'],
    bal: ['=bal', 'tahsin', 'komiser'],
    muz: ['muzeyyen', 'sef'],
    sakir: ['sakir', 'usta', 'kalorifer'],
    sinan: ['sinan', 'erol'],
    savci: ['savci', 'aral', 'ifade'],
    karanfil: ['karanfil', 'yaprak', 'gazete', 'cicek'],
    mayis12: ['12 mayis', 'yildonum', 'her yil', 'pasaj', 'avm'],
    para: ['para', 'borc', 'rusvet', 'maas'],
    anne: ['anne', 'annen', 'ailen', 'firdevs'],
    sence: K.sence, katil: K.katil, yalan: K.yalan
  };
  var B13_KONU = 'zimmet kartları, mürekkep, daktilo notları, 2 Mayıs, kuyu, mesai ve sayım, el yazısı';

  S.ornekEkle('ana-13', {
    _: [
      { baslik: 'Kartlar', sorular: ['Zimmet kartlarındaki “teslim eden” kim?', { q: 'Bu 2005 satırı kimin elinden?', gerek: { belge: 'b13-kartlar' } }, { q: '12 Mayıs günleri neden işlem yok?', gerek: { belge: 'b13-murekkep' } }] },
      { baslik: '2 Mayıs', sorular: ['Cumartesi arşive kim gelirdi?', { q: 'İç işlem satırları saat saat yazılmış mı?', gerek: { belge: 'b13-kapi' } }] }
    ],
    muzeyyen: [{ baslik: 'Müzeyyen', sorular: ['Cumartesi mesaisini kim onaylar?', 'Teslim eden yazısını tanır mısın?', { q: 'Sayımda 2008/0715 nerede durdu?', gerek: { belge: 'b13-sayim' } }] }],
    sakir: [{ baslik: 'Şakir', sorular: ['Avlu kapağını kim kullanır?', 'Kuyuya kim iner?', { q: 'Nisan sonunda neyi yağladın?', gerek: { belge: 'b13-bakim' } }] }],
    bal: [{ baslik: 'Bal', sorular: ['Hayri hakkında ne düşünüyorsun?', '12 Mayıs’ta ne yaparsın?', { q: 'T.B. satırını sen mi attın?', gerek: { belge: 'b13-kartlar' } }] }],
    'ana13-uzman': [{ baslik: 'Dr. Korkmaz', sorular: ['Mürekkep yaşı nasıl ölçülür?', 'Daktilo tek başına kimi gösterir?', { q: 'Dört yazının ortak harf kalıbı ne?', gerek: { belge: 'b13-yazi' } }] }]
  });

  S.ekle('ana-13/muzeyyen', {
    ad: 'Müzeyyen', konuAdlari: B13_KONU, serbest: ['Bilmiyorum evladım.', 'Hatırlamıyorum.', 'Anlamadım, bir daha söyler misin?'],
    agirlar: ['b13-mesai', 'b13-sayim', 'b13-murekkep', 'b13-yazi'],
    konular: yap(B13, {
      kim: 'Müzeyyen Öz. Yetmiş iki yaşındayım. 2000’den 2012’ye arşiv şefiydim; şimdi gönüllüyüm.',
      aksam: 'Bugün pazar; evdeydim, kızım aradı. Bugün arşive uğramam.',
      mesai: {
        w: 2, ifade: function (x) { return (x.goster('b13-mesai') || x.celiski('b13-c2')) ? null : { id: 'mu1a', t: 'Hayri’nin cumartesi mesaisi için bana başvuru gelmedi; hiçbir cumartesiyi imzalamadım.' }; },
        c: function (x) { return (x.goster('b13-mesai') || x.celiski('b13-c2')) ? 'İmzaladım. Hayri “son aylar Komiserim” dedi; otuz yıldır gözü kapalı paraflarım. [Gözlem: Gözlerini kaçırıyor.]' : 'Hayri’nin cumartesi mesaisi için bana başvuru gelmedi. Hiçbir cumartesiyi imzalamadım.'; }
      },
      kart: {
        w: 1.6, ifade: { id: 'mu1b', t: 'Zimmet kartlarındaki “teslim eden” yazısının kimin olduğuna dikkat etmedim.' },
        c: function (x) { return (x.goster('b13-yazi') || x.celiski('b13-c3')) ? 'Teslim eden yazısı hep dikti, hep düzgün; “H” ve “K”nin ilk hamlesi hiç bozulmadı. Yıllarca saymadım. [Gözlem: Elleri titriyor.]' : 'Teslim eden yazısına dikkat etmedim. Hepsi arşivin işi.'; }
      },
      mayis2: { ifade: { id: 'mu1c', t: '2 Mayıs’ta evimdeydim; cumartesi arşive uğramam.' }, c: '2 Mayıs’ta evimdeydim; cumartesi arşive uğramam. Rauf Bey’in öldüğünü akşam duydum.' },
      sayim: function (x) { return x.goster('b13-sayim') ? 'Perşembe sayımını Serkan’la ben yaptım. 7 Mayıs’ta D-21’de 2008/0715 yerindeydi; 2017/0306’nın bandı 22 Nisan’dı, kırık değildi. Hayri’nin “yeniden saydım” dediğini şimdi anlıyorum.' : 'Perşembe sayımını ben yaparım; defteri hazır.'; },
      murekkep: 'Yeşil kalemi Hayri kullanır; yıllardır. Bir kalem kutusu çekmecesinde, bence üç tane.',
      kasik: { w: 2, c: function (x) { return x.goster('b13-ankesor') ? 'Ses kaydında bardak sesi mi? Hayri çayı karıştırırken kaşığı bardağın kenarına iki kez vurur, “tın tın”; otuz yıldır duyarım. Bunu yıllar önce de duymuş olmalıydım. [Gözlem: Gözlüğünü çıkarıp siliyor.]' : 'Kaşık sesi mi? Hangi kayıt?'; } },
      daktilo: function (x) { return x.goster('b13-daktilo') ? 'Bodrumdaki makineyi ben, evrak memuru, Şakir kullanır. “ğ”si bozuk, bilirsin.' : 'Bodrumda ortak bir makine var; kimin hangi yazıyı yazdığını makineden çıkaramam. Notları görmedim.'; },
      gecit: function (x) { return x.goster('b13-gecit') ? 'Kuyuyu biliyorum, söylemiştim. Rampa kapağı avluda; oradan gelen çıkar. Ben çıkmam, dizlerim.' : 'Eski yük asansörü; arşiv ucu 2008’den beri kapalı.'; },
      yazi: 'Hayri’nin yazısı tanınır; kimse onu taklit etmez, öğrenemez.',
      hayri: function (x) { return x.agir() >= 2 ? 'Hayri... benim eski yardımcım. Annesini çok severdi; ben ona çay dökerken çocuk gibi bakardı. [Gözlem: Başını eğiyor.] Hayır. Bunu o yapmaz.' : 'Hayri Kalın otuz yıldır yanımda çalıştı; nazik, sessiz.'; },
      rapor: 'Hayri izin almaz, rapor almaz. Bu yüzden şaşırdım.',
      bal: 'Bal Bey’i tanırım; kötü adam değil.',
      muz: 'Ben mi? Yaşlı bir kadınım.',
      sakir: 'Şakir kuyuyu bilir, kazanı bilir. Başka bilmez.',
      sinan: 'Sinan Bey ölmeden önce arşivde sayfa arıyordu; ben görmedim.',
      savci: 'Savcı Hanım ikinci kez çağırdı; her seferinde biraz yaşlanıyorum.',
      karanfil: 'Karanfil gazetelerde; arşivde yaprak vardı, aylar sonra baktım.',
      mayis12: function (x) { return x.celiski('b13-c3') ? 'Her 12 Mayıs’ta Hayri “evrak teslimi” diye öğleden sonra çıkardı. Hiç sormadım.' : '12 Mayıs mı? Özel bir günümüz yok.'; },
      para: 'Para benim işim değil; emekli maaşım var.',
      anne: 'Hayri’nin ailesini hiç sormadım; sormazdım.',
      sence: 'Kimseyi suçlamam; ama kayıt tutan kayıt yazar.',
      katil: 'Ben mi? Elimde yalnız parafım var.',
      yalan: function (x) { return x.agir() >= 2 ? 'İmzalamadığımı söylemiştim; yalandı. Başka yalanım yok.' : 'Doğruyu söylüyorum.'; }
    }),
    devam: { aksam: true, mesai: true, kart: true, sayim: true },
    belge: {
      'b13-mesai': 'Mesai çizelgesi. [Gözlem: Parmağıyla paraf satırına dokunuyor.] Benim parafım.',
      'b13-sayim': 'Sayım defteri. Ben yazdım; 7 Mayıs.',
      'b13-murekkep': 'Mürekkep raporu. [Gözlem: Gözlüğünü takıp okuyor.] Yeşil kalem.',
      'b13-yazi': 'Yazı bilirkişisi. Hayri’nin “K”sı... evet.',
      'b13-kartlar': 'Ayna Odası kartı. O satırı hiç görmedim.',
      _: 'Bu belgeyi bilmiyorum.'
    }
  });

  S.ekle('ana-13/sakir', {
    ad: 'Şakir', konuAdlari: B13_KONU, serbest: ['Bilmem abi.', 'Anlamadım.', 'Ne diyorsun bilmem.'],
    agirlar: ['b13-bakim', 'b13-gecit', 'b13-daktilo2', 'b13-ozluk'],
    konular: yap(B13, {
      kim: 'Şakir. Altmış üç yaşındayım, otuz yıldır bu binanın kalorifercisiyim.',
      aksam: 'Bugün pazar, evdeyim. Torunla oyun oynadım.',
      gecit: {
        w: 2, ifade: function (x) { return (x.goster('b13-bakim') || x.celiski('b13-c1')) ? null : { id: 'sk1a', t: 'Avlu rampa kapağını yağlamadım, yağlatan da olmadı; yalnız akşamları kilitlerim.' }; },
        c: function (x) { return (x.goster('b13-bakim') || x.celiski('b13-c1')) ? '30 Nisan’da yağladım; Hayri Efendi “koli indireceğiz, kapak gıcırdıyor” demişti. Koli... koli indirdiğini görmedim. [Gözlem: Yağlı bezi bırakıp ellerine bakıyor.]' : 'Avlu rampa kapağını yağlamadım, yağlatan da olmadı. Yalnız akşamları kilitlerim.'; }
      },
      mayis2: { ifade: { id: 'sk1b', t: '2 Mayıs cumartesi bina kapalıydı; ben Kocaeli’de torunun sünnet düğünündeydim, akşama kadar.' }, c: '2 Mayıs cumartesi bina kapalıydı; ben Kocaeli’de torunun sünnet düğünündeydim, akşama kadar. Videosu var.' },
      kuyu: { c: 'Kuyuya inen olursa ilk ben fark ederim; mührü her sabah yoklarım.', ifade: { id: 'sk1c', t: 'Kuyuya inen biri olursa ilk ben fark ederim; mührü her sabah yoklarım.' } },
      daktilo: function (x) { return x.goster('b13-daktilo') ? 'Bodrumdaki makineye bakım yazılarını ben yazarım, “a”sı yukarı. Notları ben yazmadım abi.' : 'Bodrumdaki ortak makineye bakım yazılarını ben yazarım. Notları ben yazmadım abi.'; },
      kart: 'Kartları ben basmam; okuyucuyu onarırım, hepsi.',
      murekkep: 'Mürekkep bilmem; defterlerimi mavi kalemle yazarım.',
      mesai: 'Cumartesi bina kapalıdır; kimse mesai yapmaz derdim, Hayri yapıyormuş.',
      yazi: 'Benim yazım tahta gibi; bakım defterini yalnız ben okurum.',
      sayim: 'Raf sayımı arşivin işi; ben karışmam.',
      hayri: function (x) { return x.celiski('b13-c1') ? 'Hayri Efendi bana hiç kötü davranmadı; çay getirirdi, ben bu kapağı sormadım bile. Utanıyorum. [Gözlem: Başını eğiyor.]' : 'Hayri Efendi çok kibar; herkese çay ayrı ayrı sorar.'; },
      rapor: 'Rapor? Hayri hiç hasta olmaz, yanılmış olmalılar.',
      bal: 'Komiser iyidir; ceketini yere asar.',
      muz: 'Müzeyyen Hanım kuyuyu bilir.',
      sakir: 'Ben mi? Düğündeydim.',
      sinan: 'Sinan Bey ölü. Allah rahmet eylesin.',
      savci: 'Savcı Hanım nazik; ama sözüm tutmaz diye korkuyorum.',
      karanfil: 'Karanfil kokusu baş ağrıtır.',
      mayis12: '12 Mayıs günü ne olur, bilmem.',
      para: 'Paraya ihtiyacım yok.',
      anne: 'Hayri annesini anmaz; bir şişe var masasında.',
      gecit2: 'Kuyuyu bilen dört kişiyiz, saydık.',
      sence: 'Ben suçlamam; defterime yazarım.',
      katil: { c: function (x) { return itiraf(x, 3, ['Ben kimseyi öldürmedim abi. Kapağı yağladım, o kadar. [Gözlem: Gözleri doluyor.]', 'Yağlamasaydım kapak gıcırdardı, belki komşu duyardı... Suç bende mi? [Gözlem: Ellerini yüzüne kapıyor.]', 'Sorun bitti mi? [Gözlem: Kalkıp pencereye bakıyor.]'], 'Beni mi suçluyorsun? Defterim ortada.'); } },
      yalan: function (x) { return x.agir() >= 2 ? 'Yağlatılmadığını söylemiştim; unutmuşum, yalan oldu.' : 'Yalan söylemem abi.'; }
    }),
    devam: { aksam: true, gecit: true, mayis2: true },
    belge: {
      'b13-bakim': 'Defterim. [Gözlem: Parmağını ilk satırda gezdiriyor.] Evet, benim yazım.',
      'b13-gecit': 'Kuyu raporu. İzler çamurlu... yağmurlu gündü.',
      'b13-daktilo2': 'B bodrumdaki makine. Ortak.',
      'b13-ozluk': 'Hayri’nin özlüğü. İzin kullanmaz, doğru.',
      _: 'Bu belgeyi bilmem abi.'
    }
  });

  S.ekle('ana-13/bal', {
    ad: 'Bal', konuAdlari: B13_KONU, serbest: ['Bunu açıklamayacağım.', 'Sorunu düzgün sor.', 'Anlamadım. Kısa ve net.'],
    agirlar: ['b13-kartlar', 'b13-yt', 'b13-murekkep', 'b13-yazi'],
    konular: yap(B13, {
      kim: 'Tahsin Bal. Altmış dört yaşındayım; serbest bırakıldım, görevden uzaktayım.',
      aksam: 'Bugün evdeyim; ekip kapıda nöbet tutuyor. Gülseren çorba yaptı.',
      hayri: {
        w: 2, ifade: { id: 'ba1a', t: 'Defterimdeki H.E.’yi tanıyorum; ondan hiç şüphelenmedim, şimdi de şüphelenmek istemiyorum.' },
        c: function (x) { return x.agir() >= 2 ? 'Hayri Efendi çayımı otuz yıl getirdi. Bardağın dibinde bir karanfil... [Gözlem: Gözlerini kapıyor.] Ondan şüphelenmek istemiyorum. Ama kayıtlar...' : 'Hayri Efendi çayımı getirir. Ondan şüphelenmem.'; }
      },
      mayis12: { ifade: { id: 'ba1b', t: '12 Mayıs’ta her yıl pasajın yerine gider, bir süre durup dönerim.' }, c: '12 Mayıs’ta her yıl pasajın yerine gider, bir süre durup dönerim. Kapıcı bir adamın kırmızı bir çiçek bıraktığını söylemişti.' },
      kart: function (x) { return x.goster('b13-kartlar') ? 'O 2005 satırı: T.B. Babam o yıl yoktu; ben o gece Moda’daydım, tutanağım var. Beni yaktılar. [Gözlem: Sol eli sıkılıyor.]' : 'Zimmet kartlarında T.B. babamdır; ben henüz çocuktum.'; },
      murekkep: 'Mürekkep işi laboratuvarın.',
      daktilo: function (x) { return x.goster('b13-daktilo') ? 'Notları bodrumdaki makine yazmış; makine ortaktır.' : 'Notlar benim masamda duruyordu; hangi makineden çıktığını bilmem.'; },
      mesai: 'Cumartesi mesaisi çizelgesine bakmam; sorumlu Müzeyyen Hanım.',
      mayis2: 'Rauf Bey’i öğleden önce görmeye gittim, çıktım. Sonra olanlara dahil değilim.',
      gecit: 'Kuyuyu 1984’ten beri bilirim. Bu bilgi suç olsa elli yıl çekerdim.',
      yazi: 'Benim “t”lerim ayrıdır.',
      sayim: 'Sayımla ilgim yok.',
      rapor: 'Hayri hiç hasta olmazdı; bu raporu duyunca bile şaşırdım.',
      bal: 'Benim evim ve emekliliğim kaldı.',
      muz: 'Müzeyyen Hanım dürüsttür; yorgun.',
      sakir: 'Şakir kuyuyu bilir; yağ sormam.',
      sinan: 'Sinan ölünce yalnız beni suçladılar. Hayri yalnız “Allah rahmet eylesin” dedi.',
      savci: 'Savcı Aral kararlı; ona güvenirim.',
      karanfil: 'Karanfil kim olursa olsun, bana yaprak bırakmış olacak.',
      para: 'Paraya ihtiyacım yok; babamın borcunu ödüyorum.',
      anne: 'Annem erken öldü. Hayri’nin annesi kimdi, hiç sormadım.',
      sence: 'Sence’yi sormak benim işim değil. Kayıtlar ne diyorsa o.',
      katil: 'Ben mi? Hastanedeydim, kayıtlar duruyor.',
      yalan: function (x) { return x.agir() >= 2 ? 'Kimseden şüphelenmediğimi söylemiştim; yalandı, kendimi kandırıyordum.' : 'Yalan söylemem.'; }
    }),
    devam: { aksam: true, hayri: true, kart: true },
    belge: {
      'b13-kartlar': 'Kart. [Gözlem: Altıncı satıra uzun uzun bakıyor.] Babam yoktu.',
      'b13-yt': 'Moda tutanağı. Benim imzam, 23.05.',
      'b13-murekkep': 'Mürekkep raporu. Yeni satır. Biri bu yaprağı bana yakıştırmış.',
      'b13-yazi': 'Yazı bilirkişisi. [Gözlem: Elini kapağa koyuyor.] K’yi biliyorum. O K.',
      _: 'Bu belgeye bir şey diyemem.'
    }
  });

  S.ekle('ana-13/ana13-uzman', {
    ad: 'Dr. Korkmaz', konuAdlari: B13_KONU, serbest: ['Bu benim alanım değil.', 'Biraz daha teknik sorar mısınız?', 'Soruyu anlamadım.'],
    agirlar: ['b13-murekkep', 'b13-daktilo2', 'b13-yazi', 'b13-gecit'],
    konular: yap(B13, {
      kim: 'Dr. Ayten Korkmaz. Elli bir yaşındayım, Kriminal Laboratuvar’da mürekkep ve daktilo incelemesi yaparım.',
      aksam: 'Bu hafta üç gece laboratuvarda kaldım; kartlar bitmeden çıkmam.',
      murekkep: function (x) { return x.goster('b13-murekkep') ? 'Yeşil mürekkebin yaşını çözücü kaybıyla ölçerim. 2005 satırı bir yıldan genç; kartın kalanı yirmi beş yaşında. Üstelik “T.B.” ile “H. Kalın” aynı kalem.' : 'Mürekkep yaşı ölçülebilir; kartı masaya koy.'; },
      daktilo: function (x) { return x.goster('b13-daktilo2') ? 'Notlar B daktilosunda. B ortak makine: arşiv, evrak, kalorifer. Makine tek başına kimseyi göstermez.' : 'Daktilo kusuru parmak izi gibidir, ama ortak makinede herkesin izi karışır.'; },
      yazi: function (x) { return x.goster('b13-yazi') ? 'Taklit eden elin kalıpları sızar: K’nin ilmeği, y’nin kuyruğu, ş’nin geriye kıvrığı, 7’nin çizgisi. Bu dört özellik dört yazıda da var.' : 'El yazısı karşılaştırması için dört örnek gerek.'; },
      kart: 'Panodaki on üç kartın on ikisi doğal yaşlı; Ayna Odası’ndaki tek satır tazedir.',
      mayis2: function (x) { return x.goster('b13-gecit') ? 'Çamurlu izler 2 Mayıs yağmurundan; 8 Mayıs kurudur. Yağmur o gün 14.30’dan 17.00’e kadar sürdü.' : 'İki tarihin izlerini ayırmak için meteoroloji kaydı gerek.'; },
      gecit: function (x) { return x.goster('b13-gecit') ? 'Kuyu üç ağızlı; hiçbiri okuyucuya bağlı değil. Panoyu açan, avludan çıkar.' : 'Kuyu raporu ayrı bir belge.'; },
      mesai: 'Mesai çizelgesi benim işim değil.',
      sayim: 'Sayım bandı sayfa sayımının mührüdür; kırılmamış band, yeniden sayılmadığını söyler.',
      hayri: 'Hayri Bey bana her sabah çay getirirdi; kimya laboratuvarına bile. Şimdi mürekkeplerini konuşuyoruz.',
      rapor: 'Rapor? Doktor raporu başka birimde.',
      bal: 'Bal’ın yazı örnekleri tutarlı; “t”leri ayrı.',
      muz: 'Müzeyyen Hanım’ın defter yazısı mavi, eğik; ayrı bir el.',
      sakir: 'Şakir Usta’nın yazısı kare; ayrı el.',
      sinan: 'Sinan Erol’un cebindeki not B12 dosyasında; yazı Bal’ın değil.',
      savci: 'Savcı Hanım sonucumu ayrıntılı yazmamı istedi.',
      karanfil: 'Karanfil tanesi baharat; kimya labında bir yağ.',
      mayis12: 'Bu tarihleri biz değil, kartlar söyler.',
      para: 'Beni ilgilendirmez.',
      anne: 'Bu soru laboratuvar sorusu değil.',
      sence: 'Ben tahmin etmem; ölçerim. Mürekkep bir kişiye çıkıyor.',
      katil: 'Ben mi? Ben ölçerim, suçlamam.',
      yalan: 'Rapora yazdığım her şey ölçümdür.'
    }),
    devam: { aksam: true, murekkep: true, daktilo: true },
    belge: {
      'b13-murekkep': 'Benim raporum. Yeni satır, yeşil kalem.',
      'b13-yazi': 'Yazı bürosu. Dört özellik ortak.',
      'b13-daktilo2': 'Daktilo sonucu. B ortak makine.',
      'b13-gecit': 'Kuyu ek raporu. Yağmur tarihi sağlam.',
      _: 'Bu belge laboratuvardan geçmedi.'
    }
  });
})();
