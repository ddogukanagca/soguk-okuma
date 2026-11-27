/* Dosya: islak-izler. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'islak-izler', zorluk: 2,
    no: 'Dosya 2023/0819',
    baslik: 'Islak Ayak İzleri',
    brifing: [
      '19 Ağustos 2023 sabahı Arnavutköy’deki Sarıca Yalısı’nda armatör Kenan Sarıca (74), çalışma odasındaki koltuğunda ölü bulundu. Bahçe kapısı aralık, duvar kasası boş, halıda bahçe kapısından kasaya gidip dönen ıslak ayak izleri var.',
      'Gece boyunca yağmur yağdı. Ekip “hırsızlık sırasında kalp krizi” diyor; yalıdakiler de öyle düşünüyor. Dosya, hırsızı bulmak için bekletiliyor.',
      'Her şey yerli yerinde: kapı, kasa, izler. Bir sahne bu kadar düzgün durunca, kimin için kurulduğunu sormak gerekir.'
    ],
    supheliler: [
      { id: 'selda', ad: 'Selda Sarıca', rol: '39, Kenan’ın ikinci eşi. O gece yalıdaydı.' },
      { id: 'murat', ad: 'Murat Sarıca', rol: '45, Kenan’ın oğlu, kalp cerrahı.' },
      { id: 'esra', ad: 'Esra Tan', rol: '31, Kenan’ın hemşiresi. Yalıda kalıyor.' },
      { id: 'hasan', ad: 'Hasan Kaya', rol: '62, bahçıvan ve bekçi. Karabaş’a o bakar.' }
    ],
    belgeler: [
      {
        id: 'ii-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '19 Ağustos 2023, 08.30'], ['Yer', 'Sarıca Yalısı, zemin kat'], ['Düzenleyen', 'Kom. Sinan Erol']],
        metin: [
          'Maktul Kenan Sarıca, çalışma masasının arkasındaki koltukta oturur hâlde. Görünür bir yara ya da boğuşma izi yok. Masada bir bardak su ve ilaç kutusu.',
          'Bahçeye açılan cam kapı aralık. Kilit dili sağlam; kapı içeriden açılmış. Dış camda zorlama izi yok.',
          'Duvar kasası açık ve boş. Eksikler: mücevher kutusu ve “belgeler” yazılı bir dosya. Kasada zorlama izi yok; şifreyle açılmış.',
          'Halıda bahçe kapısından kasaya, oradan tekrar kapıya giden ıslak ayak izleri. Galoş tabanı deseni, 44 numara. Adımlar kısa, topuk izleri silik. İzlerde çamur ya da toprak yok.',
          'Kenan Bey’in 44 numara galoşları bahçe kapısının içinde, paspasın üstünde duruyor; ıslak.',
          'Bahçe yolu toprak; yağmurdan çamur olmuş. Köpek kulübesi kapının on beş metre ilerisinde.',
          'Koridor yolluğunda, yatak odası kapısından çalışma odasına uzanan iki paralel sürtünme izi; yolluğun saçakları aynı yöne yatmış. Yatak odasında yatak açık, yastık yerde, başucundaki panik düğmesinin kapağı kalkık.'
        ]
      },
      {
        id: 'ii-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Adli tıp ön raporu',
        alanlar: [['Rapor', 'Ön rapor, 20 Ağustos 2023'], ['Hekim', 'Dr. Aylin Sezer'], ['Maktul', 'Kenan Sarıca, 74']],
        metin: [
          'Ölüm nedeni: Akut kalp krizi. Darp, boğma, zehirlenme bulgusu yok. Kalp ilaçlarının kandaki düzeyi tedavi aralığında.',
          'Tahmini ölüm zamanı: 18 Ağustos 21.30 ile 23.00 arası.',
          'Ölü lekeleri sırtta ve bacakların arka yüzünde toplanmış; bulunduğu oturur pozisyonla uyumsuz.',
          'Her iki topukta ve baldırların arka yüzünde, ölümden sonra oluşmuş yüzeysel sürtünme sıyrıkları var.'
        ]
      },
      {
        id: 'ii-su', grup: 'Olay yeri', tur: 'rapor', ad: 'Ayak izi numune analizi',
        alanlar: [['Tarih', '20 Ağustos 2023'], ['Numune', 'Halıdaki ıslak izler'], ['Laboratuvar', 'Kriminal Büro']],
        metin: [
          'İzlerdeki su klorlu şebeke suyudur. Yağmur suyu değildir.',
          'Suda lavanta kokulu sıvı sabun kalıntısı tespit edildi.',
          'İzlerde toprak, kum ya da bitki kalıntısı yok.'
        ]
      },
      {
        id: 'ii-plan', grup: 'Olay yeri', tur: 'bulmaca', tip: 'isaretle', mod: 'plan', ad: 'Zemin kat planı ve su kaynakları',
        aciklama: 'Yalının zemin kat planı. Kom. Erol evdeki bütün su kaynaklarını ve yanlarında ne bulunduğunu not etmiş. Laboratuvar halıdaki suyun ne olduğunu söylüyor; o suyun alınmış olabileceği tek yeri işaretle.',
        sahne: [
          { t: 'kutu', x: 40, y: 40, w: 300, h: 190, renk: 'acik' },
          { t: 'yazi', x: 60, y: 70, yazi: 'ÇALIŞMA ODASI', boy: 14, renk: 'koyu' },
          { t: 'yazi', x: 60, y: 92, yazi: 'kasa · koltuk', boy: 11, renk: 'orta' },
          { t: 'kutu', x: 340, y: 40, w: 110, h: 420, renk: 'kagit' },
          { t: 'yazi', x: 352, y: 260, yazi: 'KORİDOR', boy: 13, renk: 'koyu' },
          { t: 'kutu', x: 450, y: 40, w: 150, h: 130, renk: 'acik' },
          { t: 'yazi', x: 462, y: 66, yazi: 'MİSAFİR BANYOSU', boy: 11, renk: 'koyu' },
          { t: 'kutu', x: 450, y: 180, w: 310, h: 150, renk: 'acik' },
          { t: 'yazi', x: 470, y: 210, yazi: 'KENAN BEY’İN YATAK ODASI', boy: 12, renk: 'koyu' },
          { t: 'kutu', x: 40, y: 250, w: 300, h: 210, renk: 'acik' },
          { t: 'yazi', x: 60, y: 280, yazi: 'MUTFAK', boy: 14, renk: 'koyu' },
          { t: 'kutu', x: 610, y: 40, w: 150, h: 130, renk: 'cam' },
          { t: 'yazi', x: 624, y: 66, yazi: 'BAHÇE', boy: 13, renk: 'koyu' },
          { t: 'cizgi', x1: 340, y1: 130, x2: 340, y2: 170, kalin: 6, renk: 'beyaz' },
          { t: 'yazi', x: 60, y: 215, yazi: 'bahçe kapısı ↑', boy: 10, renk: 'orta' },
          { t: 'nokta', id: 'mutfak', x: 190, y: 360, ad: 'mutfak lavabosu' },
          { t: 'kagit', x: 80, y: 395, w: 230, h: 46, boy: 9, satirlar: ['limonlu bulaşık deterjanı', 'şebeke suyu'] },
          { t: 'nokta', id: 'misafir', x: 525, y: 110, ad: 'lavabo' },
          { t: 'kagit', x: 455, y: 135, w: 140, h: 32, boy: 8, satirlar: ['lavanta sıvı sabun', 'şebeke suyu'] },
          { t: 'nokta', id: 'bahce', x: 685, y: 105, ad: 'bahçe musluğu' },
          { t: 'kagit', x: 615, y: 135, w: 140, h: 32, boy: 8, satirlar: ['sabun yok', 'kuyu suyu'] },
          { t: 'nokta', id: 'kulube', x: 685, y: 420, ad: 'köpek su kabı' },
          { t: 'kagit', x: 600, y: 445, w: 160, h: 32, boy: 8, satirlar: ['yağmur suyu dolmuş', 'kulübenin önünde'] },
          { t: 'nokta', id: 'ust', x: 560, y: 290, ad: 'üst kata merdiven' },
          { t: 'kagit', x: 470, y: 300, w: 270, h: 24, boy: 8, satirlar: ['üst kat banyosu: gül kokulu sabun, şebeke suyu'] }
        ],
        hedefler: [
          { id: 'kaynak', nokta: 'misafir', t: 'Halıdaki lavantalı şebeke suyu, misafir banyosunun lavabosundan alınmış. Banyo yeniden incelendi.' }
        ],
        acar: ['ii-lavabo'],
        basari: 'Misafir banyosu ikinci kez, ayrıntılı incelendi.'
      },
      {
        id: 'ii-lavabo', grup: 'Olay yeri', tur: 'rapor', ad: 'Misafir banyosu ek tutanağı', kilitli: true,
        alanlar: [['Tarih', '19 Ağustos 2023'], ['Yer', 'Zemin kat misafir banyosu'], ['Düzenleyen', 'Kom. Sinan Erol']],
        metin: [
          'Lavabo süzgecinde siyah, yanık kâğıt kırıntıları ve yanmış bir kibrit çöpü bulundu.',
          'Kırıntılardan birinde mürekkeple yazılmış “...asiyetna...” harfleri okunuyor. El yazısı.',
          'Lavabonun yanında lavanta kokulu sıvı sabun. Banyo, çalışma odasına altı adım.'
        ]
      },
      {
        id: 'ii-hava', grup: 'Kayıtlar', tur: 'tablo', ad: 'Meteoroloji kaydı',
        aciklama: 'Arnavutköy istasyonu, 18–19 Ağustos 2023.',
        sutunlar: ['Saat', 'Durum'],
        satirlar: [['20.40', 'Yağmur başladı'], ['22.00–23.30', 'Kuvvetli yağış'], ['01.10', 'Yağmur durdu']]
      },
      {
        id: 'ii-alarm', grup: 'Kayıtlar', tur: 'tablo', ad: 'Alarm sistemi kayıtları',
        aciklama: 'Sarıca Yalısı, 18 Ağustos 2023. Her kullanıcının kendi kodu vardır. Kullanıcılar (firmanın müşteri dosyasından): 1 Kenan Sarıca, 2 Selda Sarıca, 3 Murat Sarıca, 4 Hasan Kaya, 5 Esra Tan.',
        sutunlar: ['Saat', 'Olay'],
        satirlar: [
          ['21.02', 'Sistem kuruldu, ev modu (kod 4)'],
          ['22.36', 'Panik düğmesi basıldı: yatak odası (başucu)'],
          ['22.36', 'Panik alarmı iptal edildi (kod 2)'],
          ['22.52', 'Bahçe kapısı bölgesi devre dışı (kod 2)'],
          ['22.58', 'Bahçe kapısı açıldı'],
          ['23.07', 'Bahçe kapısı bölgesi kurulamadı: kapı açık (kod 2)'],
          ['23.40', 'Ana kapı açıldı (kod 4)']
        ]
      },
      {
        id: 'ii-telefon', grup: 'Kayıtlar', tur: 'tablo', ad: 'Yalının sabit hat dökümü',
        aciklama: '18 Ağustos 2023.',
        sutunlar: ['Saat', 'Yön', 'Kişi', 'Durum'],
        satirlar: [
          ['21.10', 'Giden', 'Av. Ziya Erdem', '6 dk'],
          ['21.45', 'Gelen', 'Murat Sarıca', 'Cevapsız'],
          ['22.20', 'Gelen', 'Murat Sarıca', 'Cevapsız'],
          ['22.37', 'Gelen', 'Boğaz Alarm (firma geri araması)', '41 sn']
        ]
      },
      {
        id: 'ii-kahve', grup: 'Kayıtlar', tur: 'fis', ad: 'Kahvehane tanık notu',
        satirlar: ['ARNAVUTKÖY İSKELE KAHVESİ', 'Kahveci Rıfat Bey’in ifadesinden:', '“Hasan Ağabey 21.15’te geldi, okey oynadı.', 'Yağmur dinsin diye bekledi.', '23.30’da şemsiyemi alıp gitti.”']
      },
      {
        id: 'ii-ajanda', grup: 'Yalıdan', tur: 'el', ad: 'Kenan Sarıca’nın ajandası',
        satirlar: [
          { t: 'İç kapakta: Çekmece: Karabaş’ın doğduğu yıl.' },
          { t: '9 Ağustos. Vasiyetnameyi kendi elimle yeniden yazdım. İki şahit. Kasaya koydum.' },
          { t: '12 Ağustos. Kasanın şifresini değiştirmedim. Selda yirmi yıldır biliyor; değiştirirsem anlar.' },
          { t: '15 Ağustos. Selda kasanın önünde duruyordu. Bir şey sormadı, ben de söylemedim.' },
          { t: '18 Ağustos. Göğsümde yine o ağrı. Esra’ya söylemeyeyim, telaş eder. Erken yatacağım. Düğme başucumda.', titrek: true }
        ]
      },
      {
        id: 'ii-asi', grup: 'Yalıdan', tur: 'fis', ad: 'Veteriner aşı kartı',
        satirlar: ['BEBEK VETERİNER KLİNİĞİ', 'Hasta: Karabaş · Irk: Kangal', 'Doğum: 2016', 'Sahibi: Kenan Sarıca', 'Kuduz aşısı: Mart 2023 ✓']
      },
      {
        id: 'ii-cekmece', grup: 'Yalıdan', tur: 'kasa', ad: 'Masanın şifreli çekmecesi', kisa: 'çekmece',
        aciklama: 'Kenan Bey’in masasının orta çekmecesi. Dört haneli şifreli kilit.',
        sifre: '2016',
        acar: ['ii-avukat']
      },
      {
        id: 'ii-avukat', grup: 'Yalıdan', tur: 'rapor', ad: 'Avukat mektubu (çekmeceden)', kilitli: true,
        alanlar: [['Gönderen', 'Av. Ziya Erdem'], ['Tarih', '10 Ağustos 2023'], ['Alıcı', 'Kenan Sarıca']],
        metin: [
          'Kenan Bey, elinizle yazdığınız yeni vasiyetnameyi kasanızda saklamaya karar verdiniz. Bir nüshası yoktur. Hemşireniz Esra Hanım ve ben şahidiz.',
          'Yeni vasiyete göre yalı Esra Hanım’a, servetinizin kalanı kuracağınız vakfa kalacaktır. Selda Hanım’a yalnızca evlilik sözleşmesindeki pay düşer. Murat Bey’in payı iki vasiyette de aynıdır: yasal saklı payı.',
          'Selda Hanım’ın şimdilik bundan haberdar olmamasını istediniz. Vasiyetnamenin aslı kaybolursa eski vasiyetiniz geçerli olur; bu durumda servetin büyük kısmı Selda Hanım’a geçer.'
        ]
      },
      {
        id: 'ii-selda1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Selda Sarıca (1)', kisi: 'Selda',
        satirlar: [
          { k: 'S', t: 'Dün gece ne yaptınız?' },
          { k: 'C', id: 's1a', t: 'Saat on gibi yattım. Sabaha kadar odamdan çıkmadım. Uykum ağırdır.' },
          { k: 'S', t: 'Sizce ne oldu?' },
          { k: 'C', id: 's1c', t: 'Hırsız bahçeden girdi, belli değil mi? İzler orada. Kenan’ı görünce kalbi dayanmadı.' },
          { k: 'G', t: 'İzlerden söz ederken sesi yükseliyor; cümleleri hızlı ve kesintisiz.' },
          { k: 'S', t: 'Vasiyet?' },
          { k: 'C', id: 's1d', t: 'Kenan vasiyetinden hiç söz etmezdi. Eskisi notere kayıtlıdır, gidin bakın.' }
        ]
      },
      {
        id: 'ii-murat1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Murat Sarıca (1)', kisi: 'Murat',
        satirlar: [
          { k: 'S', t: 'Babanızla en son ne zaman konuştunuz?' },
          { k: 'C', id: 'm1a', t: 'Onu çeyrek kala aradım, konuştuk. İyiydi.' },
          { k: 'G', t: 'Telefon sorusunda alyansını parmağında çeviriyor.' },
          { k: 'S', t: 'O gece neredeydiniz?' },
          { k: 'C', id: 'm1b', t: 'Moda’daki evimde.' },
          { k: 'C', id: 'm1c', t: 'Babamın kalbi zayıftı. Ben kalp cerrahıyım, biliyorum. Ama böyle gitmesini beklemezdim.' }
        ]
      },
      {
        id: 'ii-esra1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Esra Tan (1)', kisi: 'Esra',
        satirlar: [
          { k: 'S', t: 'Akşam neler oldu?' },
          { k: 'C', id: 'a1a', t: 'Dokuzda ilaçlarını verdim, iyiydi. On gibi yatağına geçti. Odama çıktım, kulaklıkla film izledim.' },
          { k: 'S', t: 'Kenan Bey’in vasiyetinden haberiniz var mı?' },
          { k: 'C', id: 'a1b', t: 'Vasiyetten haberim yok. Benim ne işim olur?' },
          { k: 'G', t: '“Vasiyet” kelimesinde gözleri bir an kapıya kayıyor.' },
          { k: 'S', t: 'Yalıda başka hayvan var mı?' },
          { k: 'C', id: 'a1c', t: 'Bir tek Karabaş var, o da bahçede yatar. Bahçeye kedi sokmaz; iki yıldır burada tek bir kedi görmedim.' }
        ]
      },
      {
        id: 'ii-hasan1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Hasan Kaya', kisi: 'Hasan',
        satirlar: [
          { k: 'C', id: 'h1a', t: 'Dokuzu iki geçe alarmı kurup çıktım, kahveye gittim. On biri kırk geçe döndüm.' },
          { k: 'C', id: 'h1b', t: 'Karabaş yabancıyı görünce yeri göğü inletir, Komiserim. O gece hiç havlamamış. Komşu Necdet Bey de “gece hiç sesi çıkmadı” dedi.' },
          { k: 'C', id: 'h1e', t: 'Evdekilere havlamaz. Bir tek Murat Bey’e havlar; onu yavruyken bir kez itmiş, unutmadı.' },
          { k: 'G', t: 'Köpekten söz ederken yüzü gülümsüyor.' },
          { k: 'C', id: 'h1c', t: 'Bahçe yolu çamur deryasıydı. Benim çizmeler hâlâ kurumadı.' },
          { k: 'C', id: 'h1d', t: 'Bahçe kapısının anahtarı bende ve Kenan Bey’de var. Ama içeriden herkes açabilir.' }
        ]
      },
      {
        id: 'ii-selda2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Selda Sarıca (2)', kisi: 'Selda', kilitli: true,
        satirlar: [
          { k: 'S', t: 'Alarm kaydına göre o gece 22.36’da ve 22.52’de sizin kodunuz kullanılmış.' },
          { k: 'C', id: 's2a', t: 'Panel ötüyordu, kalkıp susturdum. Firma aradı, “yanlışlıkla basılmış” dedim. Kenan uykusunda o düğmeye çarpar bazen.' },
          { k: 'C', id: 's2b', t: 'Sonra bahçede bir kedi miyavladı. İçeri almak için kapıyı açtım, alarmı kapatıp geri kurmaya çalıştım. Kedi kaçtı.' },
          { k: 'G', t: '“Kedi” derken gözleri bir an tavana kayıyor.' },
          { k: 'C', id: 's2c', t: 'Kenan’ı görmedim. Odası kapalıydı.' }
        ]
      },
      {
        id: 'ii-murat2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Murat Sarıca (2)', kisi: 'Murat', kilitli: true,
        satirlar: [
          { k: 'C', id: 'm2a', t: 'Konuşmadım. İki kez aradım, açmadı. Ben de gitmedim.' },
          { k: 'C', id: 'm2b', t: 'O gece Bebek’te biriyle birlikteydim. Evli biri. Babamın ölümüyle bir ilgisi yok, lütfen dosyaya böyle yazın.' }
        ]
      },
      {
        id: 'ii-esra2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Esra Tan (2)', kisi: 'Esra', kilitli: true,
        satirlar: [
          { k: 'C', id: 'a2a', t: 'Evet, vasiyete şahit oldum. Söylemedim, çünkü yalı bana kalıyor. İlk benden şüphelenirsiniz sandım.' },
          { k: 'C', id: 'a2b', t: 'Bir şey daha var. On beş ağustosta Selda Hanım’ı Kenan Bey’in masasındaki avukat mektubunu okurken gördüm. Beni görünce katlayıp yerine koydu.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'ii-c1', ifade: 's1a', kanit: 'ii-alarm', satir: ['r2', 'r3', 'r5'], acar: ['ii-selda2'], sonuc: 'Selda sabaha kadar odasından çıkmadığını söylemişti. Alarm panelinde onun kodu 22.36’da panik alarmını iptal etmiş, 22.52’de bahçe kapısını devre dışı bırakmış. Selda yeniden sorgulandı.' },
      { id: 'ii-c2', ifade: 'm1a', kanit: 'ii-telefon', satir: ['r1', 'r2'], acar: ['ii-murat2'], sonuc: 'Murat babasıyla telefonda konuştuğunu söylemişti; sabit hat dökümünde iki cevapsız arama var. Murat yeniden sorgulandı.' },
      { id: 'ii-c3', ifade: 'a1b', kanit: 'ii-avukat', satir: 'm0', acar: ['ii-esra2'], sonuc: 'Esra vasiyetten haberi olmadığını söylemişti; avukat mektubunda şahit olarak onun adı geçiyor. Esra yeniden sorgulandı.' },
      { id: 'ii-c4', ifade: 's2b', kanit: 'ii-esra1', satir: 'a1c', acar: [], sonuc: 'Selda bahçede miyavlayan bir kediyi içeri almak için kapıyı açtığını söylüyor. İki yıldır yalıda kalan hemşire, Karabaş’ın bahçeye kedi sokmadığını ve orada tek bir kedi görmediğini söylemişti.' }
    ],
    rapor: {
      katil: {
        soru: 'Kenan Sarıca’nın ölümünden kim sorumlu?',
        secenekler: [
          { id: 'selda', t: 'Selda Sarıca' }, { id: 'murat', t: 'Murat Sarıca' }, { id: 'esra', t: 'Esra Tan' },
          { id: 'hasan', t: 'Hasan Kaya' }, { id: 'kimse', t: 'Kimse. Kalbi durdu; o gece yalıya bir hırsız girdi.' }
        ],
        dogru: 'selda'
      },
      yontem: {
        soru: 'Kenan Sarıca nasıl öldü?',
        secenekler: [
          { id: 'hirsiz', t: 'Bahçeden giren bir hırsızla çalışma odasında karşılaştı; korku ve boğuşma kalbini durdurdu.' },
          { id: 'dogal', t: 'Gece yatağında kriz geçirdi; yardım çağrısı iptal edildi, ölünce taşındı ve hırsızlık kuruldu.' },
          { id: 'ilac', t: 'Akşam verilen kalp ilaçlarıyla oynandı; ilacın tetiklediği kriz onu masasının başında öldürdü.' },
          { id: 'kendi', t: 'Gece kasayı kendisi açıp kâğıtlarını yaktı; banyodan dönerken kalbi durdu, koltuğa çöktü.' }
        ],
        dogru: 'dogal'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'mucevher', t: 'Kasadaki mücevherleri alıp kayboluşlarını gece bahçeden giren bir yabancının üstüne atmak için.' },
          { id: 'vasiyet', t: 'Kasadaki el yazısı vasiyeti yok edip kayboluşunu bahçeden giren bir yabancıya yüklemek için.' },
          { id: 'sigorta', t: 'Kasa ve içindekiler için yapılmış yüklü hırsızlık sigortasından tazminat almak için.' },
          { id: 'bekci', t: 'Gece bahçe kapısını açık bırakan birinin ihmalini örtüp onu işten atılmaktan korumak için.' }
        ],
        dogru: 'vasiyet'
      },
      kanit: {
        anahtar: ['ii-su', 'ii-hava', 'ii-olay', 'ii-otopsi', 'ii-alarm', 'ii-telefon', 'ii-lavabo', 'ii-avukat', 'ii-selda2', 'ii-esra2', 'ii-ajanda', 'ii-esra1'],
        agirlar: ['ii-alarm', 'ii-lavabo', 'ii-avukat', 'ii-selda2', 'ii-esra2', 'ii-telefon', 'ii-esra1'],
        agir: 2
      },
      ekSorular: [
        {
          soru: 'Murat Sarıca babasıyla telefonda konuştuğunu neden söyledi?',
          secenekler: [
            { id: 'iliski', t: 'O gece evli biriyle birlikteydi ve bunu saklamak istedi.' },
            { id: 'yalida', t: 'O gece gizlice yalıya gelmişti ve bunu saklamak istedi.' },
            { id: 'vasiyet', t: 'Vasiyeti babasıyla son kez konuştuğunu göstermek istedi.' },
            { id: 'vicdan', t: 'Babası telefonu açmayınca gitmediği için utanıyordu.' }
          ],
          dogru: 'iliski'
        },
        {
          soru: 'Esra Tan vasiyetten haberi olmadığını neden söyledi?',
          secenekler: [
            { id: 'suphe', t: 'Yalı ona kalacağı için ilk ondan şüphelenileceğini düşündü.' },
            { id: 'selda', t: 'Selda Hanım’dan korktuğu için o gece ağzını açmak istemedi.' },
            { id: 'avukat', t: 'Avukat, vasiyetten hiç kimseye söz etmemesini istemişti.' },
            { id: 'yakti', t: 'Vasiyeti kendisi yaktığı için konuyu uzak tutmak istedi.' }
          ],
          dogru: 'suphe'
        },
        {
          soru: 'Halıdaki izler neden kısa adımlı ve topuksuzdu?',
          secenekler: [
            { id: 'buyuk', t: 'İzleri, ayağına büyük gelen galoşlarla yürüyen biri bıraktı.' },
            { id: 'kosu', t: 'İzleri, kasadan bahçeye koşarak kaçan bir yabancı bıraktı.' },
            { id: 'yasli', t: 'İzleri, yaşlı ve hasta olan ev sahibinin kendisi bıraktı.' },
            { id: 'yuk', t: 'İzleri, sırtında ağır bir yükle yürüyen biri bıraktı.' }
          ],
          dogru: 'buyuk'
        }
      ]
    },
    itiraf: [
      'Selda Sarıca (42), avukatıyla birlikte, Kasım 2026’da ifade verdi.',
      '“On buçuğa doğru panelin öttüğünü duydum. Odasına gittim. Göğsünü tutuyordu, başucundaki düğmeye basmıştı. Paneli susturdum. Telefon çaldı, firmaya ‘yanlışlıkla’ dedim. Yanına oturdum. Ona bir şey yapmadım; yalnız kimseyi çağırmadım.',
      'Esra’nın gördüğü mektubu okumuştum. Yeni vasiyet bulunursa yirmi yılım bir hemşireye ve bir vakfa gidecekti. Kasanın şifresini biliyordum; yirmi yıllık karısıyım.',
      'Vasiyeti banyoda yaktım. Hırsız gelmiş gibi olsun diye Kenan’ı çalışma odasına sürükledim, mücevherleri aldım, alarmı kapatıp bahçe kapısını açtım. Galoşlarını giydim, lavabodan ıslattım, kapıyla kasa arasında yürüdüm.',
      'Çamuru düşünmedim. Karabaş’ı da. Yabancı biri gelseydi havlardı, değil mi?”',
      'Mücevherler Selda’nın arabasının stepne bölmesinde bulundu. Dosya 2026’da savcılığa gönderildi.'
    ]
  });

  var II = {
    alarm: ['alarm', 'kod', 'kodun', 'kodunuz', 'panel', 'panik', 'dugme', 'firma'],
    kopek: ['kopek', 'karabas', 'havla'],
    iz: ['ayak iz', 'izler', 'izleri', 'galos', 'camur', 'islak', 'halida', 'haliya', 'halidaki'],
    kasa: ['kasa', 'mucevher', 'sifre'],
    vasiyet: ['vasiyet', 'avukat', 'ziya', 'mektup'],
    banyo: ['banyo', 'lavabo', 'yakti', 'yaktin', 'yaktiniz', 'kibrit', 'kagit', 'sabun', 'lavanta'],
    kedi: ['kedi', 'miyav'],
    yatak: ['yatak', 'yattin', 'yattiniz', 'uyudun', 'uyudunuz', 'odandan', 'odanizdan'],
    kalp: ['kalp', 'gogus', 'agri', 'hasta', 'ilac', 'kriz'],
    tasinma: ['tasin', 'olu leke', 'yer degis', 'koltuk', 'oturur', 'oynat', 'yerinden', 'kaldir', 'surukle', 'surtun', 'yolluk'],
    bahce: ['bahce', 'cam kapi'],
    telefon: k(K.telefon, ['cevapsiz']),
    kenan: ['kenan', 'baban', 'babaniz', 'kocan', 'kocaniz', 'nasil biri', 'iliski', 'araniz'],
    selda: ['selda', 'uvey', 'karisi', 'hanimefendi'],
    murat: ['murat', 'oglu', 'oglun', 'cerrah'],
    esra: ['esra', 'hemsire'],
    hasan: ['hasan', 'bahcivan', 'bekci']
  };
  S.ornekEkle('islak-izler', {
    _: [
      { baslik: 'O gece', sorular: ['Kenan Bey kaçta yattı?', 'Gece bir ses duydunuz mu?', { q: 'Panik düğmesine kim bastı?', gerek: { okundu: 'ii-alarm' } }] },
      { baslik: 'İzler', sorular: ['Bahçe yolu çamurlu muydu?', 'Karabaş kime havlar?', { q: 'Halıdaki su nereden geldi?', gerek: { okundu: 'ii-su' } }] }
    ],
    selda: [{ baslik: 'Selda', sorular: ['Odanızdan çıktınız mı?', 'Kasanın şifresini biliyor muydunuz?', { q: 'Firma aradığında ne dediniz?', gerek: { celiski: 'ii-c1' } }] }],
    murat: [{ baslik: 'Murat', sorular: ['Babanızla en son ne konuştunuz?', 'Babanızın kalbi nasıldı?', { q: 'Ölü lekeleri ne anlatıyor?', gerek: { okundu: 'ii-otopsi' } }] }],
    esra: [{ baslik: 'Esra', sorular: ['Akşam ilaçlarını kaçta verdiniz?', 'Gece bir şey duydunuz mu?', { q: 'Avukat mektubunda neden adınız var?', gerek: { belge: 'ii-avukat' } }] }],
    hasan: [{ baslik: 'Hasan', sorular: ['Alarmı kim kurdu?', 'Karabaş o gece havladı mı?', 'Döndüğünüzde ne gördünüz?'] }]
  });
  var II_KONU = 'o gece, alarm, köpek, ayak izleri, kasa, vasiyet, banyo, Kenan Bey’in kalbi, diğerleri';

  S.ekle('selda', {
    ad: 'Selda', konuAdlari: II_KONU,
    agirlar: ['ii-su', 'ii-alarm', 'ii-lavabo', 'ii-avukat', 'ii-esra2', 'ii-otopsi', 'ii-ajanda', 'ii-selda2'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Selda Sarıca. Kenan’ın eşiyim. Yirmi yıldır.' },
      {
        id: 'aksam', k: k(K.aksam, II.yatak),
        ifade: function (x) { return (x.goster('ii-alarm') || x.celiski('ii-c1')) ? { id: 's2b', t: 'Kediyi içeri almak için kapıyı açtım.' } : { id: 's1a', t: 'Sabaha kadar odamdan çıkmadım.' }; },
        c: function (x) {
          if (x.goster('ii-alarm') || x.celiski('ii-c1')) return 'Kalktım. Panel ötüyordu, susturdum. Sonra bahçede bir kedi... içeri almak için kapıyı açtım. O kadar. [Gözlem: “Kedi” derken gözleri bir an tavana kayıyor.]';
          return 'Saat on gibi yattım. Sabaha kadar odamdan çıkmadım. Uykum ağırdır.';
        }
      },
      {
        id: 'alarm', k: II.alarm, c: function (x) {
          if (x.goster('ii-alarm') || x.celiski('ii-c1')) return 'Panel ötünce susturdum. Firma aradı, “yanlışlıkla basılmış” dedim. Kenan uykusunda o düğmeye çarpar bazen. [Gözlem: Ellerini kucağında kenetliyor.]';
          return 'Alarmı Hasan kurar. Ben o paneli hiç bilmem.';
        }
      },
      { id: 'kedi', k: II.kedi, c: function (x) { return x.goster('ii-esra1') ? 'Bir kedi sesiydi işte. Belki komşunun. [Gözlem: Hikâyeyi bu kez daha kısa anlatıyor.]' : 'Bahçede bir kedi miyavlıyordu.'; } },
      { id: 'kasa', k: II.kasa, c: function (x) { return (x.goster('ii-ajanda') || x.agir() >= 2) ? 'Yirmi yıllık karısıyım Komiser. [Gözlem: Kısa bir sessizlik.] Şifreyi biliyordum, evet.' : 'Şifreyi bilmem. Kenan bana hiç söylemezdi.'; } },
      {
        id: 'iz', k: II.iz, ifade: { id: 's1c', t: 'Hırsız bahçeden girdi, izler orada.' },
        c: function (x) {
          if (x.goster('ii-su') || x.goster('ii-hava')) return 'Çamur... belki yağmur dinmişti. [Gözlem: Sesi alçalıyor.]';
          return 'İzler bahçeden geliyor, görmüyor musunuz? Hırsız girmiş işte.';
        }
      },
      { id: 'kopek', k: II.kopek, c: 'Karabaş yaşlandı. Uyuyordur.' },
      { id: 'vasiyet', k: II.vasiyet, ifade: function (x) { return (x.goster('ii-avukat') || x.goster('ii-esra2')) ? null : { id: 's1d', t: 'Kenan vasiyetinden hiç söz etmezdi.' }; }, c: function (x) { return (x.goster('ii-avukat') || x.goster('ii-esra2')) ? 'O mektubu okudum, evet. Yirmi yılımı bir hemşireye mi bırakacaktı?' : 'Kenan vasiyetinden hiç söz etmezdi. Eskisi notere kayıtlıdır.'; } },
      { id: 'banyo', k: II.banyo, c: function (x) { return x.goster('ii-lavabo') ? 'Banyoda kâğıt yakan ben değilim. [Gözlem: Ellerini kucağında kenetliyor; sağ başparmağında küçük bir yanık var.]' : 'Misafir banyosunu kullanmam.'; } },
      { id: 'kalp', k: II.kalp, c: 'Kalbi zayıftı. Son günlerde göğsü ağrıyordu, kimseye söylemiyordu.' },
      { id: 'tasinma', k: II.tasinma, c: function (x) { return x.goster('ii-otopsi') ? 'Taşınmış mı? Saçmalık. [Gözlem: Yüzünün rengi atıyor.]' : 'Kenan o koltukta otururdu, her gece.'; } },
      { id: 'kenan', k: II.kenan, c: 'Kenan iyi bir adamdı. Yaşlıydı, inatçıydı. Yirmi yılda bana bir kez bile vasiyetinden söz etmedi.' },
      { id: 'esra', w: 2, k: II.esra, c: 'Hemşire mi? Kenan’ın gözdesi. Hep bir şeylerin peşindeydi.' },
      { id: 'murat', w: 2, k: II.murat, c: 'Murat babasını aylardır görmüyordu.' },
      { id: 'hasan', w: 2, k: II.hasan, c: 'Hasan kahvedeydi, her zamanki gibi.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Bahçeden gelen biri. Ya da o hemşire; yalının anahtarlarını benden iyi bilir.' },
      {
        id: 'katil', k: k(K.katil, ['sahne', 'kurdun', 'kurdunuz']), c: function (x) {
          return itiraf(x, 3, [
            'Öldürmedim. On buçuğa doğru panel öttü, odasına gittim. Göğsünü tutuyordu. [Gözlem: Uzun bir sessizlik.] Kimseyi çağırmadım.',
            'Mektubu okumuştum. Vasiyeti kasadan aldım, banyoda yaktım.',
            'Galoşlarını giydim, lavabodan ıslattım. Hırsız gelmiş gibi olsun diye. Çamuru düşünmedim. Karabaş’ı da. [Gözlem: İlk kez ağlıyor.]'
          ], 'Kenan’ı ben öldürmedim! Kalbi... [Gözlem: Cümleyi yarıda bırakıyor.]');
        }
      },
      { id: 'yalan', k: K.yalan, c: 'Ben yalan söylemem Komiser. [Gözlem: Sesi bir ton yükseliyor.]' }
    ],
    devam: { aksam: true, kedi: true, alarm: 'Firmanın adamı kibar biriydi. Bir şey sormadı.', iz: 'Yağmur... çok yağıyordu, evet.', katil: true, vasiyet: 'Bir vakfa! Tanımadığı insanlara!' },
    belge: {
      'ii-alarm': 'Kod 2... [Gözlem: Kâğıdı kendinden uzaklaştırıyor.] Paneli susturdum, kediyi içeri aldım, söyledim ya.',
      'ii-telefon': '22.37, firma aradı. Yanlışlıkla basılmış dedim.',
      'ii-su': 'Şebeke suyu mu? Bundan ne anlarım ben?',
      'ii-lavabo': 'Benimle ne ilgisi var? [Gözlem: Başparmağını avucunun içine saklıyor.]',
      'ii-avukat': 'Okudum, evet. Her kadın okurdu.',
      'ii-ajanda': '“Selda yirmi yıldır biliyor”... [Gözlem: Satırı okurken dudakları kıpırdıyor.]',
      'ii-otopsi': 'Ölü lekesi mi? Bilmem ben bunları. [Gözlem: Yüzünün rengi atıyor.]',
      'ii-esra2': 'O kız yalan söylüyor. Her şey ona kalacaktı, unutmayın.',
      'ii-esra1': 'Kedi görmemiş... İki yıl gördüğünü kimse sormadı ona.',
      _: 'Bu kâğıt bana bir şey söylemiyor.'
    }
  });

  S.ekle('murat', {
    ad: 'Murat', konuAdlari: II_KONU,
    agirlar: ['ii-telefon', 'ii-murat2'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Murat Sarıca. Kalp cerrahıyım. Kenan Sarıca’nın oğluyum.' },
      {
        id: 'telefon', k: II.telefon, ifade: function (x) { return (x.goster('ii-telefon') || x.celiski('ii-c2')) ? null : { id: 'm1a', t: 'Çeyrek kala aradım, konuştuk.' }; },
        c: function (x) {
          if (x.goster('ii-telefon') || x.celiski('ii-c2')) { x.isaretle('ac'); return 'Açmadı. İki kez aradım. Ben de gitmedim.'; }
          return 'Onu çeyrek kala konuştuk, iyiydi. [Gözlem: Alyansını parmağında çeviriyor.]';
        }
      },
      {
        id: 'aksam', k: K.aksam, ifade: function (x) { return x.bayrak('ac') ? null : { id: 'm1b', t: 'Moda’daki evimdeydim.' }; },
        c: function (x) { return (x.bayrak('ac') || x.goster('ii-murat2')) ? 'Bebek’teydim. Biriyle. Evli biri, adını vermeyeceğim.' : 'Moda’daydım, evimde.'; }
      },
      { id: 'kalp', k: II.kalp, ifade: { id: 'm1c', t: 'Babamın kalbi zayıftı.' }, c: 'Babamın damarları tıkalıydı. Bypass önerdim, reddetti. Bu kalp her an durabilirdi.' },
      { id: 'tasinma', k: II.tasinma, c: function (x) { return x.goster('ii-otopsi') ? 'Ölü lekeleri sırtındaysa uzanırken ölmüş. Bir cerrah olarak söylüyorum: o koltukta ölmedi.' : 'Raporu görmeden bir şey söyleyemem.'; } },
      { id: 'vasiyet', k: II.vasiyet, c: function (x) { return x.goster('ii-avukat') ? 'Benim payım değişmiyormuş. Babam bana hep saklı payı bıraktı; şaşırmadım.' : 'Vasiyetten haberim yok. Babamla para konuşmazdık.'; } },
      { id: 'alarm', k: II.alarm, c: 'Benim de kodum var, 3. O gece kullanmadım. Yalıya gitmedim.' },
      { id: 'kenan', k: II.kenan, c: 'Babam sert, cömert olmayan bir adamdı. Bana tıp okuttu, gerisini kendim yaptım.' },
      { id: 'kasa', k: II.kasa, c: 'Kasanın şifresini bilmem. Babam bana o odada su bile içirmezdi.' },
      { id: 'banyo', k: II.banyo, c: 'Yalıda neyin yandığını bilmem. Ben o gece orada değildim.' },
      { id: 'selda', w: 2, k: II.selda, c: 'Selda babamın parasıyla evlendi. Kimse söylemez, ben söylüyorum.' },
      { id: 'esra', w: 2, k: II.esra, c: 'Esra iyi bir hemşire. Babam ona güvenirdi.' },
      { id: 'hasan', w: 2, k: II.hasan, c: 'Hasan Usta otuz yıldır bahçede. Babama sadıktır.' },
      { id: 'kopek', k: II.kopek, c: 'Karabaş beni hâlâ yabancı sayar, görünce havlar. Yavruyken bir kez ittim, unutmadı.' },
      { id: 'iz', k: II.iz, c: 'İzleri ben görmedim. Ama yağmurda bahçeden gelen halıya çamur getirir.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Selda. Bunu herkes düşünüyor, ben söylüyorum.' },
      { id: 'katil', k: K.katil, c: 'Babam kalbinden öldü, raporu okudunuz. Biri bir sahne kurdu. Ben değilim.' }
    ],
    devam: { tasinma: function (x) { return x.goster('ii-otopsi') ? 'Lekeler ölümden sonraki ilk saatlerde oluşur. Topuklardaki sıyrıklara da bakın.' : 'Bilmiyorum.'; }, telefon: true, aksam: true },
    belge: {
      'ii-telefon': 'Tamam. Konuşmadık. [Gözlem: Gözlerini kaçırıyor.] Başka bir yerdeydim.',
      'ii-otopsi': 'Ölü lekeleri sırtta. Uzanırken ölmüş. Topuklarda da sürtünme var.',
      'ii-avukat': 'Payım aynı. Gördünüz mü? Benim bir vasiyeti yakmam için hiçbir sebep yok.',
      _: 'Bu belgeyle ilgili bir yorumum yok.'
    }
  });

  S.ekle('esra', {
    ad: 'Esra', konuAdlari: II_KONU,
    agirlar: ['ii-avukat', 'ii-esra2'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Esra Tan. İki yıldır Kenan Bey’in hemşiresiyim, yalıda kalıyorum.' },
      { id: 'aksam', k: k(K.aksam, II.yatak), ifade: { id: 'a1a', t: 'Kenan Bey on gibi yattı; ben kulaklıkla film izledim.' }, c: 'Dokuzda ilaçlarını verdim. Kenan Bey on gibi yatağına geçti, kapısını kapattı. Ben odama çıktım, kulaklıkla film izledim.' },
      {
        id: 'vasiyet', k: II.vasiyet, ifade: function (x) { return (x.goster('ii-avukat') || x.celiski('ii-c3')) ? null : { id: 'a1b', t: 'Vasiyetten haberim yok.' }; },
        c: function (x) {
          if (x.goster('ii-avukat') || x.celiski('ii-c3')) return 'Evet, şahit oldum. Söylemedim, çünkü yalı bana kalıyor; ilk benden şüphelenirsiniz sandım.';
          return 'Vasiyetten haberim yok. [Gözlem: Gözleri bir an kapıya kayıyor.]';
        }
      },
      { id: 'kalp', k: II.kalp, c: 'Dozlar doğruydu, ben ölçerim. Ama göğüs ağrısını benden saklamış olabilir.' },
      { id: 'alarm', k: II.alarm, c: 'Başucunda panik düğmesi vardı, ben taktırdım. Basarsa panel öter, firma arar. O gece ben bir şey duymadım; kulaklığım takılıydı.' },
      { id: 'kedi', k: II.kedi, ifade: { id: 'a1c', t: 'Yalıda kedi yok; Karabaş bahçeye kedi sokmaz.' }, c: 'Kedi mi? Yalıda kedi yok. Karabaş bahçeye kedi sokmaz.' },
      { id: 'kopek', k: II.kopek, c: 'Karabaş yabancıya havlar, bize havlamaz.' },
      { id: 'banyo', k: II.banyo, c: 'Misafir banyosunu kimse kullanmaz pek. Lavanta sabununu Kenan Bey severdi.' },
      {
        id: 'selda', w: 2, k: II.selda, c: function (x) {
          if (x.goster('ii-avukat') || x.celiski('ii-c3')) return 'On beş ağustosta onu masada avukat mektubunu okurken gördüm. Beni görünce katlayıp yerine koydu.';
          return 'Selda Hanım beni sevmez.';
        }
      },
      { id: 'kenan', k: II.kenan, c: 'Kenan Bey bana kızı gibi davranırdı. Hastalığını herkesten saklardı, benden bile.' },
      { id: 'kasa', k: II.kasa, c: 'Kasanın şifresini bilmem. Açarken hep sırtını dönerdi.' },
      { id: 'tasinma', k: II.tasinma, c: function (x) { return x.goster('ii-otopsi') ? 'Ölü lekeleri sırtta... [Gözlem: Raporu okurken elini ağzına götürüyor.] Yatağında ölmüş demek.' : 'Kenan Bey geceleri çalışma odasına inmezdi; yatağından kalkmazdı.'; } },
      { id: 'murat', w: 2, k: II.murat, c: 'Murat Bey babasını sık aramaz. O gece aradığını sonradan duydum.' },
      { id: 'hasan', w: 2, k: II.hasan, c: 'Hasan Ağabey her akşam kahveye gider, alarmı o kurar.' },
      { id: 'sence', w: 0.9, k: K.sence, c: function (x) { return (x.goster('ii-avukat') || x.celiski('ii-c3')) ? 'Mektubu okuyan biri vardı. Ben söyledim, gerisini siz bilirsiniz.' : 'Bilmiyorum. Bir hırsız diyorlar.'; } },
      { id: 'katil', k: K.katil, c: 'Ben ona dokunmadım. Yalı bana kalacaksa vasiyetin yanmasını en son ben isterdim, değil mi?' }
    ],
    devam: { vasiyet: 'Vasiyet kasadaydı. Kasa boşsa vasiyet de yok demektir.', selda: true, aksam: 'Gece bir ara banyodan su sesi geldi sanki, ama kulaklık takılıydı.' },
    belge: {
      'ii-avukat': 'Adım geçiyor, evet. Şahittim.',
      'ii-ajanda': '“Esra’ya söylemeyeyim, telaş eder”... [Gözlem: Gözleri doluyor.]',
      'ii-alarm': 'Kod 2 Selda Hanım’ın kodu. Benimki 5. Panik düğmesine basmış... [Gözlem: Kâğıdı bırakıyor.] Ben duymadım.',
      _: 'Bu belge hakkında bir şey bilmiyorum.'
    }
  });

  S.ekle('hasan', {
    ad: 'Hasan', konuAdlari: II_KONU,
    agirlar: ['ii-kahve', 'ii-alarm'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Hasan Kaya. Otuz yıldır bu yalının bahçıvanı, bekçisiyim.' },
      { id: 'aksam', k: k(K.aksam, K.alibi), ifade: { id: 'h1a', t: 'Dokuzu iki geçe alarmı kurup çıktım, on biri kırk geçe döndüm.' }, c: 'Dokuzu iki geçe alarmı kurup çıktım, kahveye gittim. Rıfat’ın kahvesi. On biri kırk geçe döndüm.' },
      { id: 'kopek', k: II.kopek, ifade: { id: 'h1b', t: 'Karabaş o gece hiç havlamamış.' }, c: 'Karabaş yabancıyı görünce yeri göğü inletir. O gece hiç havlamamış. Komşu Necdet Bey de öyle dedi. Evdekilere havlamaz; bir tek Murat Bey’e havlar.' },
      { id: 'galos', w: 2, k: ['galos'], c: 'Kenan Bey’in galoşları hep kapının içinde durur. 44 numara; Kenan Bey iri adamdı.' },
      { id: 'iz', k: II.iz, ifade: { id: 'h1c', t: 'Bahçe yolu çamur deryasıydı.' }, c: 'Bahçe yolu çamur deryasıydı. Oradan geçen halıya çamur taşır, ben her sabah silerim.' },
      { id: 'bahce', k: k(II.bahce, K.anahtar), ifade: { id: 'h1d', t: 'Bahçe kapısının anahtarı bende ve Kenan Bey’de.' }, c: 'Bahçe kapısının anahtarı bende ve Kenan Bey’de var. Ama içeriden düğmeyle herkes açar.' },
      { id: 'alarm', k: II.alarm, c: 'Alarmı çıkarken ben kurdum, ev modunda. Benim kodum 4. Döndüğümde ana kapıdan girdim.' },
      { id: 'kalp', k: II.kalp, c: 'Kenan Bey son günlerde merdiveni zor çıkıyordu. Yatak odasını aşağı ben taşıdım.' },
      { id: 'kenan', k: II.kenan, c: 'Velinimetimdi. Otuz yıl bana bir kez sesini yükseltmedi.' },
      {
        id: 'selda', w: 2, k: II.selda, c: function (x) {
          if (x.goster('ii-alarm') || x.goster('ii-lavabo')) return 'Döndüğümde misafir banyosunun ışığı yanıyordu. Hanımefendinin odasının ışığı da. Söylemedim, sormadınız.';
          return 'Hanımefendi hakkında bir şey demem.';
        }
      },
      { id: 'kasa', k: II.kasa, c: 'Kasayı bilmem Komiserim. Ben bahçenin adamıyım.' },
      { id: 'vasiyet', k: II.vasiyet, c: 'Vasiyet işinden anlamam. Avukat bey ayın başında geldi, uzun konuştular.' },
      { id: 'banyo', k: II.banyo, c: function (x) { return x.goster('ii-lavabo') ? 'Kâğıt mı yakılmış? Döndüğümde o banyonun ışığı yanıyordu. Bir koku vardı; yağmur kokusuna karışmıştı, emin olamadım.' : 'Döndüğümde misafir banyosunun ışığı yanıyordu. Kim yaktı bilmem.'; } },
      { id: 'tasinma', k: II.tasinma, c: 'Kenan Bey o koltukta hiç uyumazdı. Yatağı aşağıdaydı, ben taşıdım.' },
      { id: 'murat', w: 2, k: II.murat, c: 'Murat Bey bu bahçeye gelse Karabaş bütün Arnavutköy’ü ayağa kaldırırdı.' },
      { id: 'esra', w: 2, k: II.esra, c: 'Esra Hanım iyi kızdır. Kenan Bey’e kızı gibi baktı.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Ben bahçeden kimsenin gelmediğini bilirim, Komiserim. Gerisini siz bulun.' },
      { id: 'katil', k: K.katil, c: 'Kenan Bey benim velinimetimdi.' }
    ],
    devam: { kopek: 'Karabaş bu evdekilere havlamaz. Murat Bey hariç.', selda: true, iz: 'Halıda tek bir çamur lekesi yoktu Komiserim. Ben baktım.' },
    belge: {
      'ii-kahve': 'Rıfat söylemiş işte, bütün akşam okey oynadım.',
      'ii-alarm': 'Dokuzu iki geçe ben kurdum, on biri kırkta ana kapıdan ben girdim. Kod 2... o hanımefendinin kodu.',
      'ii-su': 'Musluk suyu mu? Bahçeden gelen musluk suyu getirmez.',
      'ii-olay': 'Yollukta sürtünme mi? Ben o yolluğu her sabah düzeltirim; o sabah düzeltmedim, polis vardı.',
      _: 'Ben okuma yazmayı az bilirim Komiserim, siz söyleyin.'
    }
  });
})();
