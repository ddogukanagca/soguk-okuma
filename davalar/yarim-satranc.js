/* Dosya: yarim-satranc. Dava verisi ve şüphelilerin sorgu profilleri. */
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

  // Satranç tahtası fotoğrafı (800×500): taşlar { kare: 'g6', h: 'Ş', b: true (beyaz) }
  function tahtaSahne(taslar, etiket) {
    var l = [{ t: 'kutu', x: 0, y: 0, w: 800, h: 500, renk: 'acik' }, { t: 'kutu', x: 190, y: 40, w: 420, h: 420, renk: 'ahsap' }];
    var harf = 'abcdefgh';
    for (var f = 0; f < 8; f++) {
      for (var r = 1; r <= 8; r++) l.push({ t: 'kutu', x: 200 + 50 * f, y: 50 + 50 * (8 - r), w: 50, h: 50, renk: (f + r) % 2 === 1 ? 'orta' : 'kagit' });
      l.push({ t: 'yazi', x: 225 + 50 * f, y: 478, yazi: harf[f], boy: 12, renk: 'koyu', orta: true });
    }
    for (var n = 1; n <= 8; n++) l.push({ t: 'yazi', x: 178, y: 80 + 50 * (8 - n), yazi: String(n), boy: 12, renk: 'koyu' });
    taslar.forEach(function (s) {
      var cx = 225 + 50 * harf.indexOf(s.kare[0]), cy = 75 + 50 * (8 - +s.kare[1]);
      l.push({ t: 'daire', x: cx, y: cy, r: 19, renk: s.b ? 'beyaz' : 'koyu' });
      l.push({ t: 'yazi', x: cx, y: cy + 7, yazi: s.h, boy: 19, renk: s.b ? 'koyu' : 'beyaz', orta: true });
    });
    l.push({ t: 'kagit', x: 625, y: 60, w: 165, h: 64, boy: 9, satirlar: etiket });
    return l;
  }
  var ORTAK = [
    { kare: 'f7', h: 'V', b: true }, { kare: 'e1', h: 'K', b: true }, { kare: 'b3', h: 'F', b: true },
    { kare: 'a2', h: 'P', b: true }, { kare: 'g2', h: 'P', b: true }, { kare: 'h2', h: 'P', b: true },
    { kare: 'h8', h: 'Ş' }, { kare: 'd8', h: 'K' }, { kare: 'b4', h: 'A' }, { kare: 'c8', h: 'F' },
    { kare: 'a6', h: 'P' }, { kare: 'b5', h: 'P' }, { kare: 'h6', h: 'P' }
  ];

  window.DAVALAR = window.DAVALAR || [];
  window.DAVALAR.push({
    id: 'yarim-satranc', zorluk: 3,
    no: 'Dosya 2022/0211',
    baslik: 'Yarım Kalan Satranç',
    brifing: [
      '11 Şubat 2022 sabahı Beyoğlu’ndaki Kale Satranç Kulübü’nün arka odasında kulüp başkanı Tarık Ergin (69) ölü bulundu. Başına bronz bir kupayla vurulmuş.',
      'Önündeki tahtada bir oyun yarım kalmış. Olay yerindeki memurlar taşlara bakıp rakibi Kerem Aslan’ın kazanmak üzere olduğunu yazdı. Kerem o akşam Tarık’la bağıra çağıra kavga ettiğini kabul ediyor. Dosya o kavgada kaldı.',
      'Tahtaya bir de sen bak. Taşlar yalan söylemez; ama her tahta o akşam oynanmış olmayabilir.'
    ],
    supheliler: [
      { id: 'kerem', ad: 'Kerem Aslan', rol: '31, kulübün en güçlü oyuncusu. Tarık’la o akşam kavga etti.' },
      { id: 'melek', ad: 'Melek Ergin', rol: '42, Tarık’ın kızı, cerrah. Kulübün binası ona kalıyor.' },
      { id: 'nilay', ad: 'Nilay Demir', rol: '47, kulübün saymanı. On yıldır hesapları tutuyor.' },
      { id: 'dogan', ad: 'Doğan Usta', rol: '60, kulübün çaycısı ve kâhyası.' }
    ],
    belgeler: [
      {
        id: 'ys-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '11 Şubat 2022, 08.50'], ['Yer', 'Kale Satranç Kulübü, arka oda'], ['Düzenleyen', 'Kom. Sinan Erol']],
        metin: [
          'Maktul Tarık Ergin, satranç masasının yanında yerde. Başının sağ arka kısmında darbe izi. Yanında bronz bir kupa: “1987 İstanbul Şampiyonu”. Kupa silinmiş.',
          'Masada satranç tahtası, bir satranç saati (durdurulmuş) ve bir notasyon kâğıdı. Tahtadaki pozisyon ayrı tutanağa geçirildi.',
          'Masada üç çay bardağı ve bir su bardağı. Üç tabaktan ikisinde şeker yok; birinde iki küp şeker dokunulmamış duruyor.',
          'Bardaklar parmak izi incelemesine gönderildi; sonuç raporu Ek-4 olarak dosyaya konmuştur.',
          'Masada üst yaprağı koparılmış bir bloknot ve bir kurşun kalem. Koparılan yaprak odada bulunamadı.',
          'Tarık Ergin’in ceket cebinde katlanmış bir not bulundu (ayrı belge).',
          'Pencere kapalı. Arka oda kapısı kilitsiz. Kulübün ana kapısı çekince kendiliğinden kilitlenir; sabah kapalı bulundu.'
        ]
      },
      {
        id: 'ys-tahta', grup: 'Olay yeri', tur: 'tablo', ad: 'Tahtadaki pozisyon (fotoğraftan)',
        aciklama: 'Olay yeri fotoğrafından çıkarıldı. Olay yerindeki memurun notu: “Beyaz açıkça kazanıyor, siyah mat olmak üzere.”',
        sutunlar: ['Renk', 'Taş', 'Kare'],
        satirlar: [
          ['Beyaz', 'Şah', 'g7'], ['Beyaz', 'Vezir', 'f7'], ['Beyaz', 'Kale', 'e1'], ['Beyaz', 'Fil', 'b3'],
          ['Beyaz', 'Piyonlar', 'a2, g2, h2'],
          ['Siyah', 'Şah', 'h8'], ['Siyah', 'Kale', 'd8'], ['Siyah', 'At', 'b4'], ['Siyah', 'Fil', 'c8'],
          ['Siyah', 'Piyonlar', 'a6, b5, h6']
        ]
      },
      {
        id: 'ys-fark', grup: 'Kulüpten', tur: 'bulmaca', tip: 'isaretle', mod: 'fark', ad: 'Salondaki diyagram ile tahta',
        aciklama: 'Kulüp salonunda, arka oda kapısının tam karşısında çerçeveli bir diyagram asılı. Kom. Erol’un çektiği iki fotoğraf: solda duvardaki diyagram, sağda olay sabahı arka odadaki tahta. Benzerlik tesadüf mü? Sağdaki fotoğrafta diyagramdan ayrılan yeri bul.',
        solAd: 'Kulüp salonundaki çerçeveli diyagram',
        sagAd: 'Arka odadaki tahta, 11.02.2022 08.50',
        sahne: tahtaSahne(ORTAK.concat([{ kare: 'g6', h: 'Ş', b: true }]), ['1987 İstanbul', 'Şampiyonası, final', 'Beyaz: T. Ergin', 'Beyaz oynar, mat eder']),
        sahneB: tahtaSahne(ORTAK.concat([{ kare: 'g7', h: 'Ş', b: true }]), ['Kale S.K. arka oda', 'olay yeri fotoğrafı', '11.02.2022', 'K. Erol']),
        hedefler: [
          { id: 'sah', x: 525, y: 125, r: 30, t: 'Beyaz şah tahtada g7’de; diyagramda g6’da. Tahtada iki şah yan yana duruyor.' },
          { id: 'bos', x: 525, y: 175, r: 26, t: 'Diyagramda beyaz şahın durduğu g6 karesi tahtada boş.' }
        ],
        gerekli: 1,
        acar: ['ys-diyagram'],
        basari: 'Duvardaki diyagram ile tahta karşılaştırma tutanağına geçirildi.'
      },
      {
        id: 'ys-diyagram', grup: 'Kulüpten', tur: 'rapor', ad: 'Diyagram karşılaştırma tutanağı', kilitli: true,
        alanlar: [['Tarih', '11 Şubat 2022'], ['Yer', 'Kulüp salonu ve arka oda'], ['Düzenleyen', 'Kom. Sinan Erol']],
        metin: [
          'Salonda, arka oda kapısının karşısındaki duvarda çerçeveli diyagram: “1987 İstanbul Şampiyonası, final. Beyaz: T. Ergin. Beyaz oynar ve tek hamlede mat eder.”',
          'Arka odadaki tahtada bulunan on dört taşın on üçü diyagramdaki karelerde duruyor. Tek fark: beyaz şah diyagramda g6’da, tahtada g7’de.',
          'Çerçevenin camında taze parmak lekeleri var; kullanılabilir iz alınamadı.'
        ]
      },
      {
        id: 'ys-notasyon', grup: 'Olay yeri', tur: 'el', ad: 'Notasyon kâğıdı',
        satirlar: [
          { t: 'Kale Satranç Kulübü. 10 Şubat 2022. Beyaz: K. Aslan. Siyah: T. Ergin.' },
          { t: '1.e4 c5 2.Af3 d6 3.d4 cxd4 4.Axd4 Af6 5.Ac3 a6 ...' },
          { t: '...22.Ke1 Fd6 23.Fc4 Ac6 24.Kf1 Vh4' },
          { t: '24. hamleden sonra: Beyaz beraberlik teklif etti, Siyah kabul etmedi. Oyun ertelendi, yarın devam.' },
          { t: 'Erteleme pozisyonu (T. Ergin’in el yazısıyla): Beyaz Şg1, Ve2, Kf1, Fc4, piyonlar b3, f2, g2, h2. Siyah Şg8, Vh4, Ka8, Ac6, Fd6, piyonlar a7, b7, g7, h7.' },
          { t: 'İmzalar: K. Aslan, T. Ergin. Saat 22.05.' }
        ]
      },
      {
        id: 'ys-kurallar', grup: 'Kulüpten', tur: 'fis', ad: 'Yeni başlayanlar broşürü',
        satirlar: [
          'KALE SATRANÇ KULÜBÜ', 'Yeni başlayanlar için temel kurallar',
          '1. İki şah hiçbir zaman yan yana duramaz.',
          '2. Şah, tehdit altındaki bir kareye gidemez.',
          '3. Her oyuncunun bir fili açık, bir fili koyu karededir.',
          '4. Resmî oyunlarda her hamle notasyon kâğıdına yazılır. Kâğıtta olmayan hamle oynanmamıştır.'
        ]
      },
      {
        id: 'ys-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Adli tıp ön raporu',
        alanlar: [['Rapor', 'Ön rapor, 12 Şubat 2022'], ['Hekim', 'Dr. Aylin Sezer'], ['Maktul', 'Tarık Ergin, 69']],
        metin: [
          'Ölüm nedeni: Kafatası kırığı. Tek bir ağır darbe, sağ arkadan.',
          'Tahmini ölüm zamanı: 10 Şubat 22.30 ile 23.30 arası.',
          'Sağ elin tırnaklarının altında pembe, parlak bir boya kırıntısı bulundu. Oje olabilir; analiz sürüyor. Maktul oje sürmüyor.'
        ]
      },
      {
        id: 'ys-cay', grup: 'Kulüpten', tur: 'tablo', ad: 'Çay ocağı defteri',
        aciklama: 'Doğan Usta’nın el yazısıyla. 10 Şubat 2022.',
        sutunlar: ['Saat', 'Yer', 'Not'],
        satirlar: [
          ['21.40', 'Arka oda', '2 çay (Tarık Bey, Kerem Bey)'],
          ['22.10', 'Kapı', 'Kerem Bey çıktı, kapıyı çarptı'],
          ['22.35', 'Arka oda', '1 çay (misafir), 1 su (Tarık Bey)'],
          ['22.45', 'Kapı', 'Ben çıktım. Tarık Bey içeride']
        ]
      },
      {
        id: 'ys-otopark', grup: 'Kayıtlar', tur: 'tablo', ad: 'Otopark giriş çıkış kaydı',
        aciklama: 'Beyoğlu, kulübe 200 metre. 10 Şubat 2022. Plakalar kameradan okunmuştur.',
        sutunlar: ['Plaka', 'Giriş', 'Çıkış'],
        satirlar: [['34 KA 3107', '19.50', '22.20'], ['34 ME 2210', '22.05', '22.30'], ['34 ND 0812', '22.15', '23.20']]
      },
      {
        id: 'ys-aidat', grup: 'Kulüpten', tur: 'tablo', ad: 'Aidat defteri özeti',
        aciklama: 'Sayman Nilay Demir’in tuttuğu defterden. Her dönemin sonunda denetim kurulu adına “E. Demir” parafı var.',
        sutunlar: ['Dönem', 'Tahsil edilen aidat'],
        satirlar: [['2021 ilk yarı', '154.000 TL'], ['2021 ikinci yarı', '158.000 TL'], ['Toplam', '312.000 TL']]
      },
      {
        id: 'ys-banka', grup: 'Kayıtlar', tur: 'tablo', ad: 'Kulüp banka hesabı ekstresi',
        aciklama: 'Kale Satranç Kulübü Derneği, 2021.',
        sutunlar: ['Dönem', 'Hesaba yatan aidat'],
        satirlar: [['2021 ilk yarı', '94.000 TL'], ['2021 ikinci yarı', '92.000 TL'], ['Toplam', '186.000 TL']]
      },
      {
        id: 'ys-not', grup: 'Olay yeri', tur: 'el', ad: 'Tarık Ergin’in cebindeki not',
        satirlar: [
          { t: 'Perşembe, maçtan sonra: defterler.' },
          { t: 'Rakamlar tutmuyor. Bir kere daha bakacağım, sonra pazartesi yönetime.' },
          { t: 'Kızım yine bina için gelecek. Satmayacağım.' }
        ]
      },
      {
        id: 'ys-tarama', grup: 'Olay yeri', tur: 'bulmaca', tip: 'tarama', ad: 'Masadaki bloknot',
        aciklama: 'Arka odadaki masada kalan bloknot. Üst yaprak koparılmış; alttaki sayfada kalemin bastırma izi var. Kurşun kalemi yan yatırıp sayfayı tara.',
        metin: ['Perşembe, 22.30', 'N.D. defterleri getirsin', 'Aidat 312 / banka 186', 'Açık 126. Pazartesi yönetime.'],
        acar: ['ys-bloknot'],
        basari: 'Bastırma izi tutanağa geçirildi.'
      },
      {
        id: 'ys-bloknot', grup: 'Olay yeri', tur: 'el', ad: 'Bloknottaki bastırma izi', kilitli: true,
        satirlar: [
          { t: 'Bloknotun ikinci yaprağı, kurşun kalemle taranarak okundu. Tarık Ergin’in el yazısı.' },
          { t: '“Perşembe, 22.30. N.D. defterleri getirsin.”' },
          { t: '“Aidat 312 / banka 186. Açık 126.”' },
          { t: '“Pazartesi yönetime.”' }
        ]
      },
      {
        id: 'ys-kerem1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Kerem Aslan', kisi: 'Kerem',
        satirlar: [
          { k: 'C', id: 'k1a', t: 'Oyunu 24. hamlede bıraktık, beraberlik teklif ettim. Kabul etmedi, kavga ettik. Saat onu on geçe çıktım.' },
          { k: 'C', id: 'k1b', t: 'Tahtadaki pozisyonu ben oynamadım. Ama kimse bana inanmıyor.' },
          { k: 'G', t: 'Pozisyondan söz ederken masada parmağıyla kareleri sayıyor.' },
          { k: 'C', id: 'k1c', t: 'Tarık Bey’le aram kötüydü, saklamayacağım. Bahis yüzünden beni kulüpten atmak istiyordu.' },
          { k: 'C', id: 'k1d', t: 'O gece notasyonu ikimiz de imzaladık. 24. hamleden sonra tek taş oynanmadı.' }
        ]
      },
      {
        id: 'ys-melek1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Melek Ergin (1)', kisi: 'Melek',
        satirlar: [
          { k: 'C', id: 'me1a', t: 'O akşam kulübe hiç gelmedim. Şişli’de, hastanede nöbetteydim; arabam da sabaha kadar hastanenin otoparkındaydı.' },
          { k: 'S', t: 'Aracınızın plakası?' },
          { k: 'C', id: 'me1d', t: '34 ME 2210.' },
          { k: 'C', id: 'me1b', t: 'Babam binayı satmayı reddediyordu, evet. Ama ben cerrahım, insan kurtarırım, öldürmem.' },
          { k: 'G', t: 'Elleri masanın üstünde; tırnakları kısa kesilmiş, cilasız.' },
          { k: 'C', id: 'me1c', t: 'Satranç bilmem. Babam yıllarca öğretmeye çalıştı, sıkıldım.' }
        ]
      },
      {
        id: 'ys-nilay1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Nilay Demir (1)', kisi: 'Nilay',
        satirlar: [
          { k: 'C', id: 'n1a', t: 'Perşembe akşamı Ataköy’deki evimdeydim. Arabam bütün akşam evin önündeydi; kulübe uğramadım.' },
          { k: 'S', t: 'Aracınızın plakası?' },
          { k: 'C', id: 'n1d', t: '34 ND 0812, gri bir araba.' },
          { k: 'C', id: 'n1b', t: 'Aidat defteri bankayla kuruşu kuruşuna tutar. On yıldır tek hata yok.' },
          { k: 'C', id: 'n1c', t: 'Satranç mı? Hiç oynamam. Taşların adını bile karıştırırım.' },
          { k: 'G', t: 'Konuşurken çantasını kucağında, iki eliyle tutuyor.' }
        ]
      },
      {
        id: 'ys-dogan1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Doğan Usta', kisi: 'Doğan',
        satirlar: [
          { k: 'C', id: 'd1a', t: 'Arka odaya dokuz kırkta iki çay götürdüm. Onu on geçe Kerem Bey kapıyı çarpıp çıktı.' },
          { k: 'C', id: 'd1b', t: 'On buçuğu beş geçe Tarık Bey bir çay bir su istedi, misafiri vardı. Kadın sesiydi. Tepsiyi kapıdan aldı, içeri bakmadım.' },
          { k: 'C', id: 'd1c', t: 'On biri çeyrek kala çıktım. Arka odanın kapısı kapalıydı, içeriden konuşma geliyordu. Ana kapı çekince kilitlenir.' },
          { k: 'C', id: 'd1e', t: 'Her tabağa iki şeker koyarım. Tarık Bey iki şekerle içer, Kerem Bey de. Kulüpte şekersiz içen iki kişi var: Nilay Hanım, bir de ben. Melek Hanım çay içmez, su ister.' },
          { k: 'C', id: 'd1d', t: 'Tarık Bey hiçbir oyunu notasyonsuz oynamazdı. “Kâğıda yazılmayan hamle oynanmamıştır” derdi.' },
          { k: 'G', t: 'Kırk yıldır kulübün çaycısı. Cevap verirken gözü duvardaki saate gidiyor.' }
        ]
      },
      {
        id: 'ys-melek2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Melek Ergin (2)', kisi: 'Melek', kilitli: true,
        satirlar: [
          { k: 'C', id: 'me2a', t: 'Tamam, gittim. Binayı satması için son kez yalvaracaktım. Kerem’in kapıyı çarpıp çıktığını duydum, sonra içeri girdim.' },
          { k: 'C', id: 'me2b', t: 'Babam yine reddetti. Onu yirmi geçe çıktım, sinirliydim. Babam o sırada sağdı.' },
          { k: 'C', id: 'me2c', t: 'Merdivende Nilay Hanım’la karşılaştım. Elinde kalın bir dosya vardı. Beni görünce yüzünü çevirdi.' }
        ]
      },
      {
        id: 'ys-nilay2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Nilay Demir (2)', kisi: 'Nilay', kilitli: true,
        satirlar: [
          { k: 'C', id: 'n2a', t: 'Rakamlar... evet, tutmuyor. Geçici bir borçtu. Annemin ameliyatı vardı, geri koyacaktım.' },
          { k: 'C', id: 'n2b', t: 'O akşam kulübe kendim uğradım, defterleri bırakmak için. Tarık Bey beni çağırmadı; neye baktığını bilmiyordu.' },
          { k: 'G', t: 'Sağ elini masanın altına çekiyor. Sağ işaret parmağındaki pembe ojede bir parça kopuk.' }
        ]
      },
      {
        id: 'ys-oje', grup: 'Olay yeri', tur: 'rapor', ad: 'Oje karşılaştırma tutanağı', kilitli: true,
        alanlar: [['Tarih', '14 Şubat 2022'], ['Konu', 'Tırnak altı kırıntısı'], ['Laboratuvar', 'Kriminal Büro']],
        metin: [
          'Maktulün tırnak altındaki pembe kırıntı, Nilay Demir’in çantasından alınan “Gül Kurusu 214” ojesiyle kimyasal olarak aynıdır.',
          'Nilay Demir’in sağ işaret parmağındaki ojede kopma var; kopan parçanın biçimi kırıntıyla uyumlu.'
        ]
      }
    ],
    celiskiler: [
      { id: 'ys-c1', ifade: 'me1a', kanit: 'ys-otopark', satir: 'r1', acar: ['ys-melek2'], sonuc: 'Melek kulübe hiç gelmediğini, arabasının hastanede olduğunu söylemişti; 34 ME 2210 plakalı aracı 22.05’te kulübün yanındaki otoparka girmiş. Melek yeniden sorgulandı.' },
      { id: 'ys-c2', ifade: 'n1b', kanit: 'ys-banka', satir: ['r0', 'r1', 'r2'], acar: ['ys-nilay2'], sonuc: 'Nilay defterin bankayla kuruşu kuruşuna tuttuğunu söylemişti; defterde 312.000, bankada 186.000 TL var. Nilay yeniden sorgulandı.' },
      { id: 'ys-c3', ifade: 'n1a', kanit: ['ys-melek2', 'ys-otopark'], satir: { 'ys-melek2': 'me2c', 'ys-otopark': 'r2' }, acar: ['ys-oje'], sonuc: 'Nilay kulübe uğramadığını, arabasının bütün akşam Ataköy’de evin önünde olduğunu söylemişti. Melek onu merdivende gördüğünü söylüyor; otopark kaydına göre de 34 ND 0812 plakalı aracı 22.15’te kulübün yanındaki otoparka girmiş, 23.20’de çıkmış. Nilay’ın çantası ve ojesi incelemeye alındı.' },
      { id: 'ys-c5', ifade: 'n2b', kanit: 'ys-bloknot', satir: ['s1', 's2'], acar: [], sonuc: 'Nilay, Tarık Ergin’in kendisini çağırmadığını ve neye baktığını bilmediğini söylemişti. Bloknottaki bastırma izinde “22.30. N.D. defterleri getirsin” ve “Aidat 312 / banka 186” yazıyor.' }
    ],
    rapor: {
      katil: {
        soru: 'Tarık Ergin’i kim öldürdü?',
        secenekler: [
          { id: 'kerem', t: 'Kerem Aslan' }, { id: 'melek', t: 'Melek Ergin' }, { id: 'nilay', t: 'Nilay Demir' },
          { id: 'dogan', t: 'Doğan Usta' }, { id: 'kimse', t: 'Kimse. Düştü, başını kupaya çarptı.' }
        ],
        dogru: 'nilay'
      },
      yontem: {
        soru: 'Ne oldu?',
        secenekler: [
          { id: 'kavga', t: 'Ertelenen oyun yüzünden çıkan kavgada kupayla vuruldu; tahtadaki taşlar o akşamki oyundan kaldı.' },
          { id: 'dizildi', t: 'Kupayla vuruldu; ardından taşlar, duvardaki eski bir diyagramdan bakılarak tahtaya yeniden dizildi.' },
          { id: 'kaza', t: 'Odada tek başınayken ayağa kalkarken düştü; başını kupaya çarptı, taşlar tahtada öylece kaldı.' },
          { id: 'ilac', t: 'Misafirin getirdiği çaya ilaç katıldı; başı dönüp yere düşerken başını bronz kupaya çarptı.' }
        ],
        dogru: 'dizildi'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'bina', t: 'Kulüp binasını satmayı reddediyordu; o ölünce bina hemen satılabilecekti.' },
          { id: 'atilma', t: 'Bahis yüzünden bir üyeyi kulüpten atmaya hazırlanıyordu; karar pazartesiydi.' },
          { id: 'aidat', t: 'Tutmayan aidat hesaplarını fark etmişti; pazartesi yönetime götürecekti.' },
          { id: 'kin', t: 'Yıllar önce kazandığı şampiyonluk yüzünden ona hâlâ kin besleniyordu.' }
        ],
        dogru: 'aidat'
      },
      kanit: {
        anahtar: ['ys-tahta', 'ys-notasyon', 'ys-kurallar', 'ys-otopsi', 'ys-cay', 'ys-nilay2', 'ys-oje', 'ys-melek2', 'ys-banka', 'ys-aidat', 'ys-not', 'ys-otopark', 'ys-diyagram', 'ys-bloknot', 'ys-dogan1', 'ys-olay'],
        agirlar: ['ys-oje', 'ys-melek2', 'ys-nilay2', 'ys-diyagram', 'ys-bloknot', 'ys-otopark', 'ys-banka'],
        agir: 2
      }
    },
    iz: {
      belge: 'ys-olay', satir: 'm3',
      bulundu: 'Ek-4’ün olması gereken yerde, iki sayfa arasında kurumuş bir karanfil yaprağı. Bardakların parmak izi raporu dosyada yok. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: Ek-4, şekersiz çay bardağındaki izi Nilay Demir’e bağlıyordu. Sayfa çıkınca dosya Kerem Aslan’ın kavgasında kaldı. Parayı, on yıl boyunca tutmayan aidat defterlerini denetim kurulu adına paraflayan E. Demir, Nilay’ın eşi ödedi.',
      kart: {
        baslik: 'Dosya zimmet kartı: 2022/0211',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '14.02.2022 | giriş | H. Kalın    | -',
          '15.02.2022 | çıkış | H. Kalın    | M.Ö.',
          '15.02.2022 | iade  | H. Kalın    | M.Ö.',
          '17.02.2022 | çıkış | H. Kalın    | S.E.',
          '21.02.2022 | iade  | H. Kalın    | S.E.',
          '11.11.2022 | devir | H. Kalın    | -'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle. Son satırın yanında daktiloyla: “Dijital arsive devredildi.”'
      }
    },
    itiraf: [
      'Nilay Demir (51), oje tutanağı ve bloknottaki bastırma izi önüne konunca, Kasım 2026’da konuştu.',
      '“Defterleri getirmemi istedi. Rakamları tek tek okudu, bloknotuna yazdı, sonra ‘Pazartesi yönetime söyleyeceğim’ dedi. Arkasını döndü, kupaya bakıyordu; hep bakardı.',
      'Sonra Kerem’in kavgasını hatırladım, bütün kulüp duymuştu. Kapının karşısındaki diyagram aklıma geldi: Tarık Bey’in kazandığı oyun, “beyaz mat eder” yazıyor. Taşları ona bakarak dizdim. Satranç bilmem. Bir şahı bir kare yanlış koymuşum.',
      'Bloknotun yaprağını kopardım, çantama koydum. Eve gidince Ercan’a anlattım. “Kimseye bir şey söyleme” dedi. Sonra ne yaptığını hiç sormadım.”',
      'Kale Satranç Kulübü’nün aidat hesapları 2026’da yeniden denetlendi. Dosya savcılığa gönderildi.'
    ]
  });

  var YS = {
    tahta: ['tahta', 'pozisyon', 'taslar', 'taslari', 'satranc', 'mat', 'hamle', 'sahlar', 'sahi', 'vezir', 'dizil', 'dizdin', 'dizdiniz'],
    diyagram: ['diyagram', 'cerceve', 'duvar', '1987', 'final'],
    notasyon: ['notasyon', 'imza', 'erteleme', 'ertelen'],
    kupa: ['kupa', 'vurdu', 'darbe'],
    aidat: ['aidat', 'defter', 'banka', 'hesap', 'zimmet', 'rakam', 'para', 'makbuz'],
    bina: ['bina', 'satis', 'satmak', 'muteahhit'],
    oje: ['oje', 'tirnak', 'pembe'],
    cay: ['cay', 'misafir', 'tepsi', 'seker', 'sekersiz', 'bardak'],
    otopark: ['otopark', 'araba', 'arac', 'park', 'plaka'],
    merdiven: ['merdiven', 'karsilas'],
    bloknot: ['bloknot', 'yaprak', 'kopar', 'bastirma'],
    kavga: ['kavga', 'tartis', 'bagir', 'kapiyi carp'],
    bahis: ['bahis', 'kulupten at'],
    kadin: ['kadin ses', 'sesi', 'misafir kim', 'misafiri kim', 'kim geldi'],
    tarik: ['tarik', 'baban', 'babaniz', 'baskan', 'nasil biri'],
    gelmek: ['kulube', 'geldin', 'geldiniz', 'ugradin', 'ugradiniz', 'evdeydin', 'evdeydiniz'],
    ercan: ['ercan', 'esin', 'esiniz', 'kocan', 'kocaniz', 'denetim', 'e demir']
  };
  S.ornekEkle('yarim-satranc', {
    _: [
      { baslik: 'Tahta', sorular: ['Tahtadaki pozisyon kimin lehine?', 'Satranç biliyor musunuz?', { q: 'Duvardaki diyagramı kim bilir?', gerek: { belge: 'ys-diyagram' } }] },
      { baslik: 'O akşam', sorular: ['Arka odadaki misafir kimdi?', 'Kulübe kaçta geldiniz?', { q: 'Şekersiz çayı kim içti?', gerek: { okundu: 'ys-dogan1' } }] }
    ],
    nilay: [{ baslik: 'Nilay', sorular: ['Perşembe akşamı neredeydiniz?', 'Aidat defteri bankayla tutuyor mu?', { q: 'Arabanız neden Beyoğlu’ndaydı?', gerek: { okundu: 'ys-otopark' } }, { q: 'Tarık Bey sizi kaçta çağırdı?', gerek: { belge: 'ys-bloknot' } }] }],
    kerem: [{ baslik: 'Kerem', sorular: ['Kaçıncı hamlede kaldınız?', 'Tarık Bey’le neden kavga ettiniz?', { q: 'Erteleme pozisyonu neydi?', gerek: { okundu: 'ys-notasyon' } }] }],
    melek: [{ baslik: 'Melek', sorular: ['O akşam hastanede miydiniz?', 'Bina neden satılmıyordu?', { q: 'Merdivende kimi gördünüz?', gerek: { celiski: 'ys-c1' } }] }],
    dogan: [{ baslik: 'Doğan Usta', sorular: ['Arka odaya kaçta çay götürdünüz?', 'Misafirin sesini tanıdınız mı?', 'Kim şekersiz içer?'] }]
  });
  var YS_KONU = 'o akşam, tahtadaki pozisyon, notasyon, aidat, bina, otopark, misafir, diğerleri';

  S.ekle('nilay', {
    ad: 'Nilay', konuAdlari: YS_KONU,
    agirlar: ['ys-oje', 'ys-melek2', 'ys-nilay2', 'ys-diyagram', 'ys-bloknot', 'ys-banka', 'ys-otopark'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Nilay Demir. On yıldır kulübün saymanıyım. Muhasebeciyim.' },
      {
        id: 'aksam', k: k(K.aksam, YS.otopark, YS.merdiven, YS.gelmek),
        ifade: function (x) { return (x.goster('ys-melek2') || x.goster('ys-otopark') || x.celiski('ys-c3') || x.celiski('ys-c4')) ? { id: 'n2b', t: 'Defterleri bırakmak için kendim uğradım.' } : { id: 'n1a', t: 'Evdeydim, kulübe uğramadım.' }; },
        c: function (x) {
          if (x.goster('ys-melek2') || x.goster('ys-otopark') || x.celiski('ys-c3') || x.celiski('ys-c4')) return 'Tamam, uğradım. Defterleri bırakmak için. Kısa kaldım. Tarık Bey beni çağırmadı. [Gözlem: “Kısa” derken parmaklarını sayar gibi oynatıyor.]';
          return 'Perşembe akşamı Ataköy’deydim, evimde. Arabam kapının önündeydi. Kulübe uğramadım.';
        }
      },
      {
        id: 'aidat', k: YS.aidat,
        ifade: function (x) { return (x.goster('ys-banka') || x.celiski('ys-c2')) ? null : { id: 'n1b', t: 'Aidat defteri bankayla kuruşu kuruşuna tutar.' }; },
        c: function (x) {
          if (x.goster('ys-banka') || x.celiski('ys-c2')) return 'Rakamlar tutmuyor, biliyorum. Geçici bir borçtu. Annemin ameliyatı vardı, geri koyacaktım.';
          return 'Aidat defteri bankayla kuruşu kuruşuna tutar. On yıldır tek hata yok.';
        }
      },
      {
        id: 'tahta', k: k(YS.tahta, YS.diyagram), ifade: { id: 'n1c', t: 'Satranç hiç oynamam.' },
        c: function (x) {
          if (x.goster('ys-diyagram') && x.agir() >= 2) return 'O diyagram herkesin gözü önünde... [Gözlem: Dudağını ısırıyor.] Ben satranç bilmem ki.';
          return 'Satranç bilmem. Taşların adını bile karıştırırım.';
        }
      },
      { id: 'oje', k: YS.oje, c: function (x) { return x.goster('ys-oje') ? 'Bu... oje herkeste var. [Gözlem: Sağ elini masanın altına çekiyor.]' : 'Ojem mi? Kapıya sıkıştırdım, kırıldı. [Gözlem: Elini çantasına sokuyor.]'; } },
      { id: 'cay', k: YS.cay, c: function (x) { return x.agir() >= 2 ? 'Bir çay içtim, evet. Şekersiz içerim. Defterlere baktık.' : 'Misafir mi? Bilmem.'; } },
      { id: 'bloknot', k: YS.bloknot, c: function (x) { return x.goster('ys-bloknot') ? '[Gözlem: Uzun süre kâğıda bakıyor.] N.D. herkes olabilir.' : 'Bloknot mu? Tarık Bey her şeyi bir yere yazardı.'; } },
      { id: 'tarik', k: YS.tarik, c: 'Tarık Bey kulübün babasıydı. Herkese karşı adildi. Fazla adildi.' },
      { id: 'ercan', k: YS.ercan, c: 'Eşim Ercan denetim kurulundadır. Defterleri o da görür. [Gözlem: Konuyu değiştirmek ister gibi çantasını düzeltiyor.]' },
      { id: 'kerem', w: 2, k: ['kerem'], c: 'Kerem’le kavga ettiklerini herkes duydu. Ben olsam ona bakardım.' },
      { id: 'melek', w: 2, k: ['melek', 'kizi'], c: 'Melek Hanım binayı satmak istiyordu. Babasıyla hep kavga ederdi.' },
      { id: 'dogan', w: 2, k: ['dogan', 'cayci', 'usta'], c: 'Doğan Usta kulüpte yaşar, her şeyi görür. Bazen fazlasını.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Kerem. Kaybedeceğini anlayınca neler yapar, kim bilir?' },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            'Defterleri getirmemi istedi. Rakamları tek tek okudu. “Pazartesi yönetime söyleyeceğim” dedi.',
            'Arkasını döndü. Kupa oradaydı, hep oradaydı. [Gözlem: Sesi neredeyse duyulmuyor.]',
            'Kerem’in kavgasını hatırladım. Kapının karşısındaki diyagrama bakıp taşları dizdim. Bir şahı bir kare yanlış koymuşum.'
          ], 'Ben mi? Ben rakamlarla uğraşırım Komiser, kupalarla değil.');
        }
      },
      { id: 'yalan', k: K.yalan, c: 'Ben muhasebeciyim. Yalan değil, yuvarlama yaparım. [Gözlem: Gülümsemeye çalışıyor; yüzü gergin.]' }
    ],
    devam: { aksam: true, aidat: 'Tarık Bey bilmiyordu. Bilseydi söylerdi.', tahta: true, katil: true },
    belge: {
      'ys-banka': 'Bunu nereden buldunuz? [Gözlem: Kâğıda bakmıyor.] Geri koyacaktım.',
      'ys-oje': 'Bu... oje herkeste var. [Gözlem: Sağ elini masanın altına çekiyor.]',
      'ys-melek2': 'Melek Hanım yanlış görmüş olmalı. Merdiven karanlıktır.',
      'ys-tahta': 'Bana ne anlatıyor bu? Taşlar işte.',
      'ys-diyagram': '[Gözlem: Uzun bir sessizlik; gözü tutanağın ikinci paragrafında.] Tesadüf.',
      'ys-otopark': 'Arabam mı? Yakına park etmiş olabilirim, alışveriş yaptım.',
      'ys-bloknot': '“N.D.”... [Gözlem: Kâğıdı tutan eli titriyor.] Herkesin baş harfi bir şeydir.',
      'ys-not': '“Rakamlar tutmuyor”... [Gözlem: Kâğıdı tutan eli titriyor.]',
      'ys-aidat': 'Defter benim, paraf eşimin. Her şey usulüne uygun.',
      _: 'Bu belge bana bir şey söylemiyor.'
    }
  });

  S.ekle('kerem', {
    ad: 'Kerem', konuAdlari: YS_KONU,
    agirlar: ['ys-cay', 'ys-otopark'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Kerem Aslan. Uluslararası usta. Bu kulübün en iyisi, kimse söylemese de.' },
      { id: 'aksam', k: k(K.aksam, YS.otopark), ifade: { id: 'k1a', t: 'Onu on geçe çıktım.' }, c: 'Onu on geçe çıktım. Arabamı onu yirmi geçe otoparktan aldım, eve gittim.' },
      {
        id: 'tahta', k: YS.tahta, ifade: { id: 'k1b', t: 'Tahtadaki pozisyonu ben oynamadım.' },
        c: function (x) {
          if (x.goster('ys-tahta') || x.goster('ys-kurallar')) return 'Bakın: beyaz şah g7, siyah şah h8. Yan yana! Kural dışı. Bunu ne ben dizerim ne Tarık Bey.';
          return 'O pozisyonu ben oynamadım. Kâğıda bakın, orada ne yazıyorsa o oynandı.';
        }
      },
      { id: 'diyagram', k: YS.diyagram, c: function (x) { return x.goster('ys-diyagram') ? 'Tarık Bey’in 1987 finali! [Gözlem: Gözleri büyüyor.] Tahtayı o diyagrama bakıp dizmişler. Satranç bilen biri şahı yanlış kareye koymazdı.' : 'Salondaki diyagram mı? Tarık Bey’in gururu. Herkes önünden geçer, kimse bakmaz.'; } },
      { id: 'notasyon', k: YS.notasyon, ifade: { id: 'k1d', t: '24. hamleden sonra tek taş oynanmadı.' }, c: '24. hamlede bıraktık, ikimiz de imzaladık. Erteleme pozisyonunu Tarık Bey kendi eliyle yazdı. Fazlası oynanmadı.' },
      { id: 'kavga', k: k(YS.kavga, YS.bahis), ifade: { id: 'k1c', t: 'Bahis yüzünden beni kulüpten atmak istiyordu.' }, c: 'Bağırdık, evet. Beraberliği kabul etmedi. Bir de bahis meselesi yüzünden beni atmak istiyordu.' },
      { id: 'tarik', k: YS.tarik, c: 'İnatçı ama dürüst adamdı. Kulübün her kuruşunu bilmek isterdi.' },
      { id: 'aidat', k: YS.aidat, c: 'Aidatımı Doğan Usta’ya veririm, makbuzu sayman keser. Gerisini bilmem.' },
      { id: 'kupa', k: YS.kupa, c: 'O kupa 1987’nin kupası. Tarık Bey o finali anlatmaktan hiç bıkmazdı.' },
      { id: 'nilay', w: 2, k: ['nilay', 'sayman'], c: 'Nilay Hanım satranç bilmez. Bir keresinde bana atın nasıl gittiğini sordu.' },
      { id: 'melek', w: 2, k: ['melek', 'kizi'], c: 'Melek Hanım babasıyla bina yüzünden kavgalıydı. O da satranç bilmez.' },
      { id: 'dogan', w: 2, k: ['dogan', 'cayci', 'usta'], c: 'Doğan Usta benden iyi oynar, kimse bilmez.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Satranç bilmeyen biri. Benim bildiğim tek şey bu.' },
      { id: 'katil', k: K.katil, c: 'Ben satranççıyım Komiser. Bana bu kadar kötü bir pozisyon yakıştırdıkları için bile kızarım.' }
    ],
    devam: { tahta: true, notasyon: 'Doğan Usta’ya sorun. Tarık Bey kâğıda yazılmayan hamleyi saymazdı.', diyagram: true },
    belge: {
      'ys-tahta': 'Şah g7, şah h8. Yan yana! Kural dışı. Bunu ne ben dizerim ne Tarık Bey.',
      'ys-notasyon': 'İmzam. 24. hamle. Erteleme pozisyonu da yazılı; tahtadakiyle hiç benzemiyor, bakın.',
      'ys-kurallar': 'Birinci kural, görüyor musunuz? İki şah yan yana duramaz.',
      'ys-diyagram': 'Tarık Bey’in finali... Tahta ona bakılarak dizilmiş. [Gözlem: Kâğıdı masaya bırakıp arkasına yaslanıyor.]',
      _: 'Bu kâğıtla benim bir ilgim yok.'
    }
  });

  S.ekle('melek', {
    ad: 'Melek', konuAdlari: YS_KONU,
    agirlar: ['ys-otopark', 'ys-melek2'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Melek Ergin. Genel cerrahım. Tarık Ergin’in kızıyım.' },
      {
        id: 'aksam', k: k(K.aksam, YS.otopark, YS.gelmek),
        ifade: function (x) { return (x.goster('ys-otopark') || x.celiski('ys-c1')) ? { id: 'me2b', t: 'Onu yirmi geçe çıktım; babam sağdı.' } : { id: 'me1a', t: 'Kulübe hiç gelmedim, nöbetteydim.' }; },
        c: function (x) {
          if (x.goster('ys-otopark') || x.celiski('ys-c1')) { x.isaretle('geldi'); return 'Tamam, geldim. Binayı satması için son kez yalvaracaktım. Babam yine reddetti. Onu yirmi geçe çıktım; o sırada sağdı.'; }
          return 'Hastanedeydim, nöbetim vardı. Arabam da hastanenin otoparkındaydı. [Gözlem: Cevabı nefes almadan söylüyor.]';
        }
      },
      { id: 'merdiven', w: 1.5, k: YS.merdiven, c: function (x) { return (x.bayrak('geldi') || x.goster('ys-otopark') || x.celiski('ys-c1')) ? 'Merdivende Nilay Hanım’la karşılaştım. Elinde kalın bir dosya vardı. Beni görünce yüzünü çevirdi.' : 'Merdiven mi? Ben orada değildim ki.'; } },
      { id: 'bina', k: YS.bina, ifade: { id: 'me1b', t: 'Babam binayı satmayı reddediyordu.' }, c: 'Babam satmayı reddediyordu. Müteahhit yüklü para veriyor, kulüp her ay zarar ediyor.' },
      { id: 'tahta', k: k(YS.tahta, YS.diyagram), ifade: { id: 'me1c', t: 'Satranç bilmem.' }, c: 'Satranç bilmem. Babam yıllarca öğretmeye çalıştı, sıkıldım. Salondaki o diyagramın önünde bana kaç kez ders verdi, bilemezsiniz.' },
      { id: 'oje', k: YS.oje, c: 'Oje mi? Cerrahım. Tırnaklarım hep kısa ve çıplak. Bakın.' },
      { id: 'cay', k: YS.cay, c: 'Çay içmem, su içerim. O akşam babam bana bir şey ikram etmedi bile.' },
      { id: 'aidat', k: YS.aidat, c: function (x) { return (x.bayrak('geldi') || x.celiski('ys-c1')) ? 'Babam son haftalarda hesaplardan şikâyet ediyordu. “Rakamlar tutmuyor” dedi bana.' : 'Kulübün hesaplarına karışmam.'; } },
      { id: 'nilay', w: 2, k: ['nilay', 'sayman'], c: function (x) { return (x.bayrak('geldi') || x.goster('ys-otopark') || x.celiski('ys-c1')) ? 'Merdivende gördüm onu, dosyayla. Babam ondan hiç şüphelenmezdi.' : 'Nilay Hanım babamın sağ koluydu.'; } },
      { id: 'kerem', w: 2, k: ['kerem'], c: 'Kerem’in babamla kavgasını duydum. Kapıyı çarptı.' },
      { id: 'dogan', w: 2, k: ['dogan', 'cayci', 'usta'], c: 'Doğan Usta babamın gölgesiydi. Kırk yıl.' },
      { id: 'tarik', k: YS.tarik, c: 'Babam satrancı beni sevdiğinden çok severdi. [Gözlem: Gülümsüyor; gözleri dolu.]' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Kerem. Babamı herkesin önünde rezil ettiği için kızgındı.' },
      { id: 'katil', k: K.katil, c: 'Ben insan kurtarırım Komiser.' }
    ],
    devam: { aksam: true, merdiven: 'Dosyanın üstünde “Aidat” yazıyordu. Babamın el yazısıyla.', nilay: true },
    belge: {
      'ys-otopark': 'Tamam. [Gözlem: Derin bir nefes.] Geldim. Ama ben çıkarken babam yaşıyordu.',
      'ys-oje': 'Gördüğünüz gibi benim değil. Pembe oje mi? Ben hayatımda sürmedim.',
      'ys-diyagram': 'O diyagram... babamın en sevdiği oyun. Önünden geçerken hep “bir gün öğreneceksin” derdi.',
      _: 'Bununla ilgili bilgim yok.'
    }
  });

  S.ekle('dogan', {
    ad: 'Doğan Usta', konuAdlari: YS_KONU,
    agirlar: ['ys-cay'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Doğan. Kırk yıldır bu kulübün çaycısı, kâhyası. Bir de kimse bilmez, iyi oynarım.' },
      { id: 'kadin', w: 1.5, k: YS.kadin, ifade: { id: 'd1b', t: 'Misafir kadındı; içeri bakmadım.' }, c: 'Kadın sesiydi. Tepsiyi kapıdan aldı Tarık Bey, ben içeri bakmadım. Kim olduğunu yemin edip söyleyemem.' },
      { id: 'aksam', k: k(K.aksam, YS.cay), ifade: { id: 'd1a', t: 'Dokuz kırkta iki çay götürdüm; Kerem Bey onu on geçe çıktı.' }, c: 'Dokuz kırkta iki çay götürdüm. Onu on geçe Kerem Bey kapıyı çarptı. On buçuğu beş geçe Tarık Bey bir çay bir su istedi, misafiri vardı. On biri çeyrek kala çıktım.' },
      { id: 'seker', w: 1.6, k: ['seker', 'sekersiz', 'sekerli'], ifade: { id: 'd1e', t: 'Kulüpte şekersiz içen iki kişi var.' }, c: 'Her tabağa iki şeker koyarım. Tarık Bey iki şekerle içer, Kerem Bey de. Kulüpte şekersiz içen iki kişi var: Nilay Hanım, bir de ben. Melek Hanım çay içmez, su ister.' },
      { id: 'tahta', k: YS.tahta, c: 'Ben de baktım o tahtaya. Şahlar yan yana. Tarık Bey bunu görse kalpten giderdi.' },
      { id: 'diyagram', k: YS.diyagram, c: 'Salondaki diyagram mı? Tarık Bey’in 1987 finali. Her sabah çerçevesinin tozunu ben alırım.' },
      { id: 'notasyon', k: YS.notasyon, ifade: { id: 'd1d', t: 'Kâğıda yazılmayan hamle oynanmamıştır.' }, c: 'Tarık Bey hiçbir oyunu notasyonsuz oynamazdı. “Kâğıda yazılmayan hamle oynanmamıştır” derdi.' },
      { id: 'aidat', k: YS.aidat, c: function (x) { return (x.goster('ys-banka') || x.celiski('ys-c2')) ? 'Aidatları ben toplarım, Nilay Hanım’a veririm. Son aylarda makbuzları bana göstermeden kendisi kesiyordu.' : 'Aidatları ben toplarım, Nilay Hanım’a veririm. Makbuzu o keser, bankaya o yatırır.'; } },
      { id: 'kupa', k: YS.kupa, c: 'O kupa Tarık Bey’in en büyük gururuydu. Her sabah ben silerdim.' },
      { id: 'kapi', k: ['kapi', 'kilit', 'anahtar'], ifade: { id: 'd1c', t: 'On biri çeyrek kala çıktım; içeriden konuşma geliyordu.' }, c: 'On biri çeyrek kala çıktım. Arka odadan konuşma geliyordu. Ana kapı çekince kilitlenir.' },
      { id: 'ercan', k: YS.ercan, c: 'Ercan Bey Nilay Hanım’ın eşidir, denetim kurulunda. Yılda bir gelir, defterleri imzalar, gider.' },
      { id: 'kerem', w: 2, k: ['kerem'], c: 'Kerem Bey kaba ama satranççıdır. Satranççı tahtayı bozmaz.' },
      { id: 'nilay', w: 2, k: ['nilay', 'sayman'], c: 'Nilay Hanım on yıldır sayman. Satranca hiç bakmaz.' },
      { id: 'melek', w: 2, k: ['melek', 'kizi'], c: 'Melek Hanım babasıyla hep bina yüzünden kavgalıydı.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Bilmem Komiserim. Ama o tahtayı bir satranççı dizmedi.' },
      { id: 'katil', k: K.katil, c: 'Kırk yıllık çaycıyım ben Komiser.' }
    ],
    devam: { kadin: 'Sesini tanıdım mı? Kulübe her gün gelen bir kadın sesi gibiydi. Ama yemin edemem.', aidat: true, tahta: 'Satranç bilen biri o tahtayı öyle bırakmaz. Elini bile süremez.' },
    belge: {
      'ys-cay': 'Benim defterim. Ne yazdıysam o.',
      'ys-tahta': 'Şahlar yan yana. Satranç bilen dizmez bunu.',
      'ys-olay': 'Bir tabakta iki şeker dokunulmamış mı? [Gözlem: Kaşlarını kaldırıyor.] O çayı şekersiz içen içmiş.',
      'ys-diyagram': 'Benim her sabah sildiğim çerçeve... [Gözlem: Kâğıda uzun uzun bakıyor.]',
      _: 'Bu kâğıt hakkında bir şey diyemem.'
    }
  });
})();
