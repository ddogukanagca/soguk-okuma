/* Dosya: karsi-pencere. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'karsi-pencere', zorluk: 1,
    no: 'Dosya 2019/0614',
    baslik: 'Karşı Pencere',
    yer: 'Cihangir, İstanbul',
    brifing: [
      'Cihangir’de bacağı alçıda, evden çıkamayan emekli fotoğrafçı Nuri Tan, 14 Haziran 2019’da karşı apartmandaki komşusu Sevim Arslan’ın on gündür görünmediğini ihbar etti. Kocası Ferhat’ı bir gece büyük bir bavulla gördüğünü söyledi.',
      'Ferhat’a göre Sevim, Ramazan Bayramı’nın ilk günü, 5 Haziran sabahı otobüsle İzmir’e annesinin yanına gitti. Otobüs firmasının kamerası kırmızı kabanlı bir kadının otobüse bindiğini gösteriyordu. Dosya “kendi isteğiyle ayrılmış, ihbar asılsız” notuyla kapandı. 2025’te mahkeme Sevim Arslan hakkında gaiplik kararı verdi.',
      'Ortada bir ceset yok; bir kaban, bir otobüs ve karşı pencereden çekilmiş fotoğraflar var. Kimse yüzünü kameraya göstermeyen o kadına bir isim koymamış.'
    ],
    supheliler: [
      { id: 'ferhat', ad: 'Ferhat Arslan', rol: '41, Sevim’in kocası, sigorta acentesi.' },
      { id: 'gizem', ad: 'Gizem Er', rol: '33, Ferhat’ın gittiği spor kulübünde voleybol antrenörü.' },
      { id: 'nuri', ad: 'Nuri Tan', rol: '68, karşı apartmanda oturan emekli gazete fotoğrafçısı. İhbarı yapan.' },
      { id: 'tulay', ad: 'Tülay Kaya', rol: '38, Sevim’in kız kardeşi, Bursa’da öğretmen.' }
    ],
    belgeler: [
      {
        id: 'kp-ev', grup: 'Olay yeri', tur: 'rapor', ad: 'Arslan evi inceleme tutanağı',
        alanlar: [['Tarih', '15 Haziran 2019'], ['Yer', 'Cihangir, Arslan dairesi, 2. kat'], ['Düzenleyen', 'Kom. Yrd. Sinan Erol'], ['Ekler', 'Ek-1: daire fotoğrafları (18 adet). Ek-2: apartman girişi güvenlik kamerası kaydı, 4–5 Haziran (1 CD).']],
        metin: [
          'Evde düzen var; yatak odası yeni temizlenmiş, halı kaldırılmış. Ferhat Arslan’a göre halı “yıkamaya” gitmiş; bölgedeki halı yıkamacılarda kayıt bulunamadı.',
          'Banyoda Sevim Hanım’ın diş fırçası, yüz kremleri ve her gün kullandığı astım spreyi duruyor. Gardıropta büyük bavulun yeri boş.',
          'Balkonda kurumuş saksılar ve bir sulama defteri. Defterde her akşam bir işaret var; son işaret 4 Haziran, sonrası boş.',
          'Sevim Hanım’ın el çantasında Cihangir Terzisi fişi: “Kırmızı yün kaban, kol ve boy kısaltma. Müşteri boyu 158 cm. Kol boyu 56 cm’e alındı. Teslim: 2 Haziran 2019.”',
          'Apartman girişindeki güvenlik kamerasının 4–5 Haziran kaydı yöneticiden teslim alındı, dosyaya eklendi (Ek-2).'
        ]
      },
      {
        id: 'kp-foto', grup: 'Olay yeri', tur: 'tablo', ad: 'Nuri Tan’ın fotoğraf kaydı',
        aciklama: 'İhbar eden, penceresinden çektiği fotoğrafları teslim etti. Saatler fotoğraf makinesinin kaydından.',
        sutunlar: ['Tarih', 'Saat', 'Fotoğrafta'],
        satirlar: [
          ['2 Haziran', '18.40', 'Sevim apartman kapısında; terziden aldığı kırmızı kabanı üstüne geçirmiş, kapıcıya gösteriyor.'],
          ['4 Haziran', '16.50', 'Arslanların balkonunda Sevim ve uzun boylu, kısa saçlı bir kadın. El kol hareketleriyle konuşuyorlar.'],
          ['4 Haziran', '19.20', 'Sevim balkonda saksıları suluyor, mavi ev elbisesiyle.'],
          ['4 Haziran', '23.45', 'Yatak odasının ışığı yanık, perde kapalı. Perdede iki gölge.'],
          ['5 Haziran', '02.10', 'Ferhat Arslan büyük bir bavulu iki eliyle zorlanarak arabasının bagajına taşıyor.'],
          ['5 Haziran', '06.15', 'Ferhat’ın arabası dönüyor; tekerlekler ve çamurluklar çamurlu.'],
          ['5 Haziran', '06.35', 'Uzun boylu, şapkalı bir kadın yürüyerek gelip apartmana giriyor. Yüzü şapkanın gölgesinde.'],
          ['5 Haziran', '07.25', 'Kapıya bir taksi geliyor. Kırmızı kabanlı, güneş gözlüklü, eşarplı bir kadın biniyor; taksinin tavanından bir baş uzun.'],
          ['6–13 Haziran', 'her akşam', 'Balkon boş, saksılar kuruyor.']
        ]
      },
      {
        id: 'kp-fark', grup: 'Olay yeri', tur: 'bulmaca', tip: 'isaretle', mod: 'fark', ad: 'Aynı kapı, iki kare',
        aciklama: 'Nuri Tan’ın iki fotoğrafı aynı açıdan, aynı kapıdan çekilmiş: 2 Haziran akşamı ve 5 Haziran sabahı. İkisinde de kırmızı kaban var. Kapının üstündeki numara levhası yerinden oynamaz; onu cetvel gibi kullan. Sağdaki karede, soldakinde olmayan üç şeyi bul.',
        solAd: '2 Haziran, 18.40', sagAd: '5 Haziran, 07.25',
        sahne: [
          { t: 'kutu', x: 0, y: 0, w: 800, h: 420, renk: 'acik' },
          { t: 'kutu', x: 0, y: 420, w: 800, h: 80, renk: 'orta' },
          { t: 'kutu', x: 290, y: 150, w: 120, h: 270, renk: 'ahsap' },
          { t: 'kutu', x: 320, y: 110, w: 60, h: 24, renk: 'kagit', yazi: 'No 14', boy: 11, yaziRenk: 'koyu' },
          { t: 'kutu', x: 120, y: 90, w: 110, h: 140, renk: 'cam' },
          { t: 'kutu', x: 520, y: 90, w: 110, h: 140, renk: 'cam' },
          { t: 'kutu', x: 330, y: 250, w: 40, h: 120, renk: 'kirmizi' },
          { t: 'daire', x: 350, y: 232, r: 16, renk: 'orta' },
          { t: 'kutu', x: 316, y: 255, w: 13, h: 100, renk: 'kirmizi' },
          { t: 'kutu', x: 371, y: 255, w: 13, h: 100, renk: 'kirmizi' },
          { t: 'kutu', x: 336, y: 370, w: 11, h: 50, renk: 'koyu' },
          { t: 'kutu', x: 353, y: 370, w: 11, h: 50, renk: 'koyu' },
          { t: 'yazi', x: 600, y: 485, yazi: '02.06.2019 18:40', boy: 14, renk: 'beyaz' }
        ],
        sahneB: [
          { t: 'kutu', x: 0, y: 0, w: 800, h: 420, renk: 'acik' },
          { t: 'kutu', x: 0, y: 420, w: 800, h: 80, renk: 'orta' },
          { t: 'kutu', x: 290, y: 150, w: 120, h: 270, renk: 'ahsap' },
          { t: 'kutu', x: 320, y: 110, w: 60, h: 24, renk: 'kagit', yazi: 'No 14', boy: 11, yaziRenk: 'koyu' },
          { t: 'kutu', x: 120, y: 90, w: 110, h: 140, renk: 'cam' },
          { t: 'kutu', x: 520, y: 90, w: 110, h: 140, renk: 'cam' },
          { t: 'kutu', x: 470, y: 340, w: 210, h: 66, renk: 'kagit', yazi: 'TAKSİ', boy: 16, yaziRenk: 'koyu' },
          { t: 'daire', x: 510, y: 410, r: 14, renk: 'koyu' },
          { t: 'daire', x: 640, y: 410, r: 14, renk: 'koyu' },
          { t: 'kutu', x: 330, y: 175, w: 42, h: 150, renk: 'kirmizi' },
          { t: 'daire', x: 351, y: 148, r: 16, renk: 'orta' },
          { t: 'kutu', x: 339, y: 142, w: 24, h: 6, renk: 'koyu' },
          { t: 'kutu', x: 333, y: 163, w: 36, h: 9, renk: 'acik' },
          { t: 'kutu', x: 316, y: 180, w: 13, h: 92, renk: 'kirmizi' },
          { t: 'kutu', x: 316, y: 272, w: 13, h: 30, renk: 'beyaz' },
          { t: 'kutu', x: 373, y: 180, w: 13, h: 92, renk: 'kirmizi' },
          { t: 'kutu', x: 373, y: 272, w: 13, h: 30, renk: 'beyaz' },
          { t: 'kutu', x: 373, y: 280, w: 13, h: 7, renk: 'orta' },
          { t: 'kutu', x: 336, y: 325, w: 11, h: 95, renk: 'koyu' },
          { t: 'kutu', x: 355, y: 325, w: 11, h: 95, renk: 'koyu' },
          { t: 'yazi', x: 600, y: 485, yazi: '05.06.2019 07:25', boy: 14, renk: 'beyaz' }
        ],
        hedefler: [
          { id: 'bas', x: 351, y: 145, r: 28, t: 'Kadının başı numara levhasının hizasına çıkıyor. 2 Haziran’da Sevim’in başı levhanın bir karış altında.' },
          { id: 'kol', x: 322, y: 287, r: 20, t: 'Kaban kolları bileğin dört parmak yukarısında bitiyor. 2 Haziran’da aynı kaban Sevim’in ellerine kadar iniyor.' },
          { id: 'bant', x: 379, y: 284, r: 14, t: 'Sağ bileğinde koyu bir şerit: sarılmış bir bant.' }
        ],
        bosMesaj: 'Bu iki karede aynı. Kapı, levha, pencereler yerinde.',
        acar: ['kp-negatif'],
        basari: 'Üç fark not edildi. Nuri Tan’ın 07.25 karesinin özgün dosyası Kriminal Büro’ya büyütmeye gönderildi.'
      },
      {
        id: 'kp-negatif', grup: 'Olay yeri', tur: 'rapor', ad: 'Fotoğraf büyütmesi: 5 Haziran 07.25 karesi', kilitli: true,
        alanlar: [['Tarih', '17 Kasım 2026'], ['Kaynak', 'Nuri Tan’ın makinesinden 2019’da alınan özgün dosya'], ['İnceleyen', 'Kriminal Büro, fotoğraf birimi']],
        metin: [
          'Kapı üstündeki numara levhasının alt kenarı yerden 1,72 m. Kadının başı levhanın alt kenarını geçiyor; boyu en az 1,76 m. Aynı kapıdaki 2 Haziran karesinde Sevim Arslan’ın boyu 1,58–1,60 m ölçüldü.',
          'Kaban kolları bileğin 6–7 cm üstünde bitiyor. Sağ el bileğinde ten rengi, yaklaşık 4 cm eninde, sporcuların kullandığı türden elastik bir bant.',
          'Taksi sarı, plaka okunuyor: 34 T 8127. Kadının sol elinde küçük bir el çantası var; bavul yok.'
        ]
      },
      {
        id: 'kp-otobus', grup: 'Kayıtlar', tur: 'rapor', ad: 'Otobüs firması kamera ve bilet kaydı',
        alanlar: [['Firma', 'Ege Yıldızı Turizm'], ['Sefer', '5 Haziran 2019, 08.00, Esenler–İzmir (Ramazan Bayramı, 1. gün)'], ['Koltuk', '17']],
        metin: [
          'Bilet internetten, Sevim Arslan’ın adı ve kimlik numarasıyla 4 Haziran 23.58’de alınmış. Ödeme Ferhat Arslan’ın kredi kartıyla yapılmış.',
          'Kamera görüntüsü: kırmızı kaban, büyük güneş gözlüğü, başta eşarp. Kadın otobüs kapısından eğilerek giriyor; kapı yüksekliği 1,85 m, kadının başı kapının üst kenarına yakın. O saatte hava 27°C; kabanın düğmeleri boğaza kadar kapalı.',
          'Muavin ifadesi: “Uzun boylu bir hanımdı. Bursa molasında indi, bir daha binmedi. Bavulu yoktu, küçük bir el çantası vardı. Kimseyle konuşmadı.”'
        ]
      },
      {
        id: 'kp-anne', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Meliha Kaya (Sevim’in annesi, İzmir)', kisi: 'Meliha',
        satirlar: [
          { k: 'S', t: 'Sevim 5 Haziran’da yanınıza geldi mi?' },
          { k: 'C', id: 'an1', t: 'Gelmedi. Bayramda geleceğini bile bilmiyordum.' },
          { k: 'C', id: 'an2', t: 'Damadımla ne o beni aradı ne ben onu; yıllardır konuşmayız. Sevim’le en son 4 Haziran öğlen konuştum: “Bu akşam Ferhat’la konuşacağım, artık bitiriyorum” dedi.' },
          { k: 'G', t: 'Telefonda sesi titriyor; kızının adını her söylediğinde duruyor.' }
        ]
      },
      {
        id: 'kp-telefon', grup: 'Kayıtlar', tur: 'rapor', ad: 'Operatör yazısı: telefon kayıtları',
        alanlar: [['Tarih', '19 Haziran 2019'], ['Kapsam', 'Ferhat Arslan ve Sevim Arslan hatları, 1 Mayıs–14 Haziran 2019']],
        metin: [
          'Ferhat Arslan ile Gizem Er arasında 47 arama. Son arama: 5 Haziran 06.10, Ferhat Arslan’dan Gizem Er’e, 8 dakika.',
          'Ferhat Arslan ile Sevim Arslan arasında 3 arama. Son arama: 4 Haziran 18.02.',
          'Ferhat Arslan ile Meliha Kaya’nın İzmir’deki hattı arasında gelen ya da giden hiçbir arama yok.',
          'Sevim Arslan’ın hattı: 4 Haziran 22.40’ta ve 5 Haziran 01.50’de Cihangir baz istasyonundan sinyal. 01.51’den sonra sinyal yok; telefon kapalı.'
        ]
      },
      {
        id: 'kp-hgs', grup: 'Kayıtlar', tur: 'tablo', ad: 'Köprü ve otoyol geçişleri',
        aciklama: 'Ferhat Arslan’ın aracı (34 FA 0614) ve Tülay Kaya’nın aracı (16 TK 3807). 4–5 Haziran 2019.',
        sutunlar: ['Araç', 'Tarih ve saat', 'Geçiş'],
        satirlar: [
          ['34 FA 0614', '5 Haziran 02.38', 'FSM Köprüsü, Avrupa’dan Asya’ya'],
          ['34 FA 0614', '5 Haziran 03.30', 'Şile yolu akaryakıt istasyonu (kartla ödeme)'],
          ['34 FA 0614', '5 Haziran 05.55', 'FSM Köprüsü, Asya’dan Avrupa’ya'],
          ['16 TK 3807', '4 Haziran 11.20', 'Osmangazi Köprüsü, Bursa yönünden İstanbul yönüne'],
          ['16 TK 3807', '4 Haziran 18.05', 'Osmangazi Köprüsü, İstanbul yönünden Bursa yönüne'],
          ['16 TK 3807', '5 Haziran', 'Geçiş yok']
        ]
      },
      {
        id: 'kp-kulup', grup: 'Kayıtlar', tur: 'fis', ad: 'Kulüp sağlık kartı',
        satirlar: ['CİHANGİR SPOR KULÜBÜ · SAĞLIK KARTI', 'Ad: Gizem Er (antrenör)', 'Doğum: 1986, Bursa', 'Boy: 179 cm · Kilo: 66 kg', 'Sakatlık: sağ el bileği bağ zorlanması, 20 Mayıs 2019', 'Öneri: üç hafta elastik bantla çalışsın', 'Yakını: annesi, Bursa (Nilüfer)']
      },
      {
        id: 'kp-ferhat1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Ferhat Arslan', kisi: 'Ferhat',
        satirlar: [
          { k: 'C', id: 'f1a', t: 'Sevim bayramın ilk günü sabah otobüsle İzmir’e gitti, annesinin yanına. Biraz küstük, o kadar.' },
          { k: 'C', id: 'f1b', t: 'Annesi dün beni aradı. Sevim iyiymiş, merak etmeyin dedi.' },
          { k: 'G', t: 'Cevaplarına soru bitmeden başlıyor.' },
          { k: 'C', id: 'f1c', t: 'O gece evden hiç çıkmadım. Bavul mu? Eski kıyafetleri yardım kutusuna götürüyordum, gündüz.' },
          { k: 'C', id: 'f1d', t: 'Nuri Bey bütün gün pencereden bizi gözetler. Eşime takıntılıdır, sorun bakalım.' }
        ]
      },
      {
        id: 'kp-gizem1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Gizem Er', kisi: 'Gizem',
        satirlar: [
          { k: 'C', id: 'gz1a', t: 'Ferhat Bey’i kulüpten tanırım. Salona gelir, selamlaşırız, o kadar.' },
          { k: 'C', id: 'gz1b', t: 'Bayramda İstanbul’daydım, evdeydim. Kimseye gitmedim.' },
          { k: 'G', t: 'Sandalyeye oturunca dizleri masanın altına sığmıyor; sandalyeyi geri çekiyor.' }
        ]
      },
      {
        id: 'kp-nuri1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Nuri Tan', kisi: 'Nuri',
        satirlar: [
          { k: 'C', id: 'nu1a', t: 'Bacağım kırık, iki aydır evdeyim. Pencereden bakmaktan başka işim yok, utanmıyorum.' },
          { k: 'C', id: 'nu1b', t: 'Sevim Hanım her akşam yediye doğru saksılarını sular. On gündür yok. Çiçekler ölüyor.' },
          { k: 'C', id: 'nu1c', t: 'Taksiye binen kadın Sevim değildi. Taksinin tavanından bir baş uzundu; Sevim o tavana ancak yetişir.' },
          { k: 'G', t: 'Fotoğrafları tarih sırasıyla masaya diziyor, her birinin köşesine saatini yazmış.' }
        ]
      },
      {
        id: 'kp-tulay1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Tülay Kaya', kisi: 'Tülay',
        satirlar: [
          { k: 'C', id: 'tu1a', t: 'Babamdan kalan İzmir’deki evi satalım diyordum, ablam istemiyordu. Tartıştık, evet. Ama kardeşimi severim.' },
          { k: 'C', id: 'tu1b', t: 'Ablam astımlıdır. Spreyi olmadan bir gün bile bir yere gitmez.' },
          { k: 'C', id: 'tu1c', t: '4 Haziran’da Bursa’daydım, evimdeydim. Ablamı bir aydır görmemiştim.' },
          { k: 'G', t: 'Ablasından bir baş uzun. Konuşurken sandalyesine yan oturuyor.' }
        ]
      },
      {
        id: 'kp-gizem2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Gizem Er (2)', kisi: 'Gizem', kilitli: true,
        satirlar: [
          { k: 'S', t: '(Tutanak 21 Haziran 2019 tarihli; arşivde başka bir kayıp dosyasının içinde bulundu.)' },
          { k: 'C', id: 'gz2a', t: 'Tamam, Ferhat’la bir yıldır birlikteyiz. Söyleyemedim, evli bir adam.' },
          { k: 'C', id: 'gz2b', t: '5 Haziran sabahı altı buçukta evlerine gittim. Ferhat aramıştı, yalnız kalmak istemiyormuş. Sevim’i görmedim; “erkenden çıktı” dedi.' },
          { k: 'C', id: 'gz2c', t: 'Sonra Bursa’ya, aileme gittim. Otobüsle. Bileti gişeden nakit aldım, firmasını hatırlamıyorum.' },
          { k: 'G', t: 'Sağ bileğindeki ten rengi bandı parmaklarıyla düzeltiyor.' }
        ]
      },
      {
        id: 'kp-tulay2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Tülay Kaya (2)', kisi: 'Tülay', kilitli: true,
        satirlar: [
          { k: 'S', t: '(Tutanak 24 Haziran 2019 tarihli; dosyaya eklenmemiş, kayıp kişi bürosunun klasöründe kalmış.)' },
          { k: 'C', id: 'tu2a', t: 'Gittim. 4 Haziran öğlen ablamın evine gittim, ev meselesini konuşmaya. Balkonda bağırıştık. Altıya doğru çıktım, Bursa’ya döndüm. Son konuşmamız kavga oldu, bunu söyleyemedim.' },
          { k: 'C', id: 'tu2b', t: 'Ablam bana bir poliçe gösterdi. Ferhat iki ay önce onun adına büyük bir hayat sigortası yapmış. “İmza benim değil” dedi. “Bu akşam ona söyleyeceğim, avukatla da konuştum.”' },
          { k: 'C', id: 'tu2c', t: 'Bayram sabahı Bursa’daydım, annemi aradım, ablamı sordum. Annem “gelmedi” dedi. O gün anladım.' }
        ]
      },
      {
        id: 'kp-yazlik', grup: 'Kayıtlar', tur: 'rapor', ad: 'Şile yazlığı arama tutanağı', kilitli: true,
        alanlar: [['Tarih', '18 Kasım 2026'], ['Yer', 'Şile, Arslan ailesine ait yarım kalmış yazlık'], ['Düzenleyen', 'Olay Yeri İnceleme Şube, 4. ekip']],
        metin: [
          'Yazlığın bodrumundaki beton zemin kırıldı. Betonun 40 cm altında, mıcır serili zeminde, halıya sarılı bir kadın iskeleti ve giysi kalıntıları bulundu. Yanında içi boş, büyük bir bavul.',
          'Adli tıp ön bulgusu: dil kemiğinde iki taraflı kırık; elle boğmayla uyumlu. Kafatasında kırık ya da darbe izi yok.',
          'Müteahhit irsaliyesi: bodrum zeminine 6 Haziran 2019 sabahı 08.15’te 3 m³ hazır beton dökülmüş. Sipariş 5 Haziran 10.40’ta Ferhat Arslan tarafından telefonla verilmiş; nota “bayram sonrasını beklemesin, çift ücret” yazılmış.',
          'Kardeş Tülay Kaya’dan alınan örnekle yapılan DNA karşılaştırması kimliği doğruladı: Sevim Arslan.'
        ]
      }
    ],
    celiskiler: [
      { id: 'kp-c1', ifade: 'f1b', kanit: ['kp-anne', 'kp-telefon'], satir: { 'kp-anne': 'an2', 'kp-telefon': 'm2' }, acar: [], sonuc: 'Ferhat kayınvalidesinin onu aradığını söylemişti. Meliha Kaya damadıyla yıllardır konuşmadığını, Sevim’in hiç gelmediğini söylüyor; operatör kaydında da Ferhat ile kayınvalidesinin hattı arasında tek bir arama yok. “Annesi aradı” sözü iki ayrı kayıtla çürüyor.' },
      { id: 'kp-c3', ifade: 'gz1a', kanit: 'kp-telefon', satir: 'm0', acar: ['kp-gizem2'], sonuc: 'Gizem, Ferhat’la yalnızca selamlaştığını söylemişti; bir buçuk ayda 47 arama var, sonuncusu 5 Haziran sabahı 06.10’da. Gizem’in yeniden alınmış ifadesi başka bir klasörden çıktı.' },
      { id: 'kp-c4', ifade: 'f1c', kanit: ['kp-hgs', 'kp-foto'], satir: { 'kp-hgs': ['r0', 'r1', 'r2'], 'kp-foto': 'r4' }, acar: ['kp-yazlik'], sonuc: 'Ferhat o gece evden çıkmadığını, bavulu gündüz götürdüğünü söylemişti. Aracı 02.38’de köprüden Asya yakasına geçmiş, 03.30’da Şile yolunda yakıt almış, 05.55’te dönmüş; ayrıca fotoğraf onu gece 02.10’da bavulu iki eliyle bagaja taşırken gösteriyor. Gece çıkmadığı sözü iki ayrı kayıtla çürüyor. Arslan ailesinin Şile’deki yazlığı arandı.' },
      { id: 'kp-c6', ifade: 'tu1c', kanit: 'kp-hgs', satir: ['r3', 'r4'], acar: ['kp-tulay2'], sonuc: 'Tülay 4 Haziran’da Bursa’dan çıkmadığını söylemişti; aracı o gün 11.20’de İstanbul yönüne, 18.05’te Bursa yönüne Osmangazi Köprüsü’nden geçmiş. Tülay’ın ikinci ifadesi bulundu.' }
    ],
    rapor: {
      katil: {
        soru: 'Sevim Arslan’ın ölümünden kim sorumlu?',
        secenekler: [
          { id: 'ferhat', t: 'Ferhat Arslan' }, { id: 'gizem', t: 'Gizem Er' }, { id: 'nuri', t: 'Nuri Tan' },
          { id: 'tulay', t: 'Tülay Kaya' }, { id: 'kimse', t: 'Kimse; Sevim kendi isteğiyle evden ayrıldı' }
        ],
        dogru: 'ferhat'
      },
      yontem: {
        soru: 'Ne oldu?',
        secenekler: [
          { id: 'izmir', t: 'Sevim sabah otobüse kendisi bindi, Bursa molasında indi ve orada onu bekleyen biriyle gidip izini kaybettirdi.' },
          { id: 'takas', t: 'Sevim gece evde boğuldu, halıya sarılıp yazlığın bodrumuna kondu; sabah kabanını giyen başka bir kadın otobüse bindi.' },
          { id: 'kaza', t: 'Sevim gece spreyine ulaşamadan astım kriziyle öldü; panik içinde ceset saklandı, sabahki yolculuk sonradan kuruldu.' },
          { id: 'kavga', t: 'Sevim öğleden sonraki bir aile kavgasında düşüp başını çarptı; ölümü örtmek için ertesi sabah bir yolculuk düzenlendi.' }
        ],
        dogru: 'takas'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'miras', t: 'Babadan kalan evin satışı; ev, satışa karşı çıkan tek mirasçı ortadan kalkmadan elden çıkarılamazdı.' },
          { id: 'bosanma', t: 'Boşanma kapıdaydı; ayrılık hem gizli bir ilişkiyi açığa çıkaracak hem yeni yapılmış bir poliçeyi boşa çıkaracaktı.' },
          { id: 'takinti', t: 'Yıllardır karşı pencereden süren bir takıntı; geri çevrilen bir yakınlaşma ve sonunda kapıda bir yüzleşme.' },
          { id: 'kiskanclik', t: 'Evli bir adamı paylaşmak istemeyen birinin kıskançlığı; eşi aradan çıkarmak için bayram tenhalığı kollandı.' }
        ],
        dogru: 'bosanma'
      },
      kanit: {
        anahtar: ['kp-hgs', 'kp-foto', 'kp-otobus', 'kp-ev', 'kp-anne', 'kp-telefon', 'kp-kulup', 'kp-negatif', 'kp-gizem2', 'kp-tulay2', 'kp-yazlik', 'kp-ferhat1'],
        agirlar: ['kp-yazlik', 'kp-gizem2', 'kp-negatif', 'kp-hgs', 'kp-anne', 'kp-telefon', 'kp-foto'],
        agir: 2
      }
    },
    iz: {
      belge: 'kp-ev', satir: ['a3', 'm4'],
      bulundu: 'Ek-2’nin CD zarfı dosyada var ama boş. Zarfın içinde, CD’nin yerinde kurumuş bir karanfil yaprağı. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: Ek-2, o sabah apartmandan çıkan kadının yüzünü gösteriyordu. Kayıt olmayınca dosya “kendi isteğiyle ayrıldı” notuyla kapanabildi; beş yıl sonra gaiplik kararı geldi.',
      kart: {
        baslik: 'Dosya zimmet kartı: 2019/0614',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '17.06.2019 | giriş | H. Kalın    | -',
          '08.07.2019 | çıkış | H. Kalın    | A.Y.',
          '10.07.2019 | iade  | H. Kalın    | A.Y.',
          '23.09.2019 | çıkış | H. Kalın    | S.E.',
          '14.02.2020 | iade  | H. Kalın    | S.E.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle.'
      }
    },
    itiraf: [
      'Ferhat Arslan (48), Şile’deki arama tutanağını kendi otoyol geçişlerinin yanına koyunca avukatını beklemeden konuştu.',
      '“4 Haziran akşamı ‘bitti’ dedi. Poliçeyi, imzayı, avukatın adını; hepsini sıraladı. Bağırıyordu. Komşular duyacak dedim. Susması için boğazını tuttum. Bıraktığımda nefes almıyordu.',
      'Telefonunu kapattım, halıya sardım. Yazlığın bodrumunda kalıp hazırdı. Sabah Gizem’i aradım: kabanı giyecek, otobüse binecekti. Bayram sabahı, herkes yolda, kimse yüzüne bakmaz dedim.',
      'Beş yıl bekledim. Gaiplik kararı çıktı, poliçe ödendi. O paradan bir kuruş harcayamadım.”',
      'Gizem Er (40) aynı gün ifade verdi: “Kollarım kabandan dışarıdaydı, bileğim bantlıydı. Bursa’da indim, kabanı bir çöp konteynerine attım. Bana ‘düştü’ demişti. Yedi yıl buna inanmayı seçtim.”'
    ]
  });

  var KP = {
    sevim: ['sevim', '=karin', '=kariniz', '=esin', '=esiniz', 'kayip', 'ablan', 'ablaniz', 'nerede o'],
    otobus: ['otobus', 'izmir', 'bilet', 'muavin', 'koltuk', 'sefer', 'esenler', 'mola', 'firma', 'taksi'],
    kaban: ['kaban', 'kirmizi', 'terzi', 'gozluk', 'esarp', 'kollari', 'kol boy', 'levha'],
    boy: ['=boy', 'boyu', 'boyun', 'boyunuz', 'uzun boy', 'kisa boy', 'kac cm', 'santim'],
    bavul: ['bavul', 'valiz', 'bagaj', 'yardim kutu', 'kiyafet'],
    gece: ['kopru', 'sile', 'hgs', 'benzin', 'akaryakit', 'arabayla', 'araba', 'gece iki', 'disari cik', 'evden cik', 'cikmadin', 'cikmadiniz'],
    yazlik: ['yazlik', 'beton', 'bodrum', 'muteahhit', 'insaat', 'kalip', 'iskelet', 'ceset'],
    anne: ['anne', 'meliha', 'kayinvalide'],
    gizem: ['gizem', 'antrenor', 'voleybol', 'spor salon', 'kulup', 'sevgili', 'aldat', 'metres'],
    nuri: ['nuri', 'komsu', 'pencere', 'fotograf', 'gozetl', 'ihbar', 'karsi apartman'],
    tulay: ['tulay', 'kiz kardes', 'baldiz', 'kardesi'],
    para: k(K.miras, ['police', 'bosan', 'ayrilik', 'gaiplik', 'hayat sigorta', 'imza']),
    astim: ['astim', 'sprey', 'nefes'],
    cicek: ['cicek', 'balkon', 'sulama', 'saksi', 'sardunya'],
    hali: ['=hali', 'haliyi', 'halinin', 'yikamaci', 'temizlik', 'temizled'],
    telefon: k(K.telefon, ['sinyal', 'baz istasyon', 'kapaliydi', '06 10', 'alti on']),
    bant: ['bant', 'bandi', 'bilek', 'bileg', 'sakat', 'bandaj'],
    bursa: ['bursa', 'osmangazi', 'nilufer'],
    ev: ['satis', 'satmak', 'satalim', 'babanizdan', 'babandan', 'izmirdeki ev']
  };
  var KP_AGIR = ['kp-hgs', 'kp-foto', 'kp-otobus', 'kp-gizem2', 'kp-yazlik', 'kp-negatif'];
  var KP_KONU = 'Sevim, otobüs, kırmızı kaban, bavul, o gece, annesi, Gizem, komşu, sigorta';
  S.ornekEkle('karsi-pencere', {
    _: [
      { baslik: 'Sevim', sorular: ['Sevim’i en son ne zaman gördünüz?', 'Sevim neden İzmir’e gidecekti?', 'Sevim’in çiçeklerini kim sulardı?', { q: 'Astım spreyi neden evde kalmış?', gerek: { okundu: 'kp-ev' } }] },
      { baslik: 'Kaban', sorular: ['Kırmızı kabanı kim aldı, kim kısalttı?', 'Boyunuz kaç?', { q: 'Otobüse binen kadın kaç boyundaydı?', gerek: { okundu: 'kp-otobus' } }, { q: 'Bileğindeki bant ne?', gerek: { okundu: 'kp-negatif' } }] }
    ],
    ferhat: [
      { baslik: 'O gece', sorular: ['4 Haziran akşamı evde ne konuştunuz?', 'Bavulda ne vardı?', 'Halıyı nereye verdiniz?', { q: 'Gece üçte Şile yolunda ne işiniz vardı?', gerek: { okundu: 'kp-hgs' } }] },
      { baslik: 'Sonrası', sorular: ['Sevim’e hiç ulaşmaya çalıştınız mı?', { q: 'Bileti neden siz aldınız?', gerek: { okundu: 'kp-otobus' } }, { q: 'Sabah altıda kimi aradınız?', gerek: { okundu: 'kp-telefon' } }, { q: 'Yazlığın betonunu kim döktü?', gerek: { okundu: 'kp-yazlik' } }] }
    ],
    gizem: [
      { baslik: 'Bayram', sorular: ['Bayramda neredeydin?', 'Ferhat’ı ne kadar tanırsın?', { q: 'Ferhat seni sabah neden aradı?', gerek: { okundu: 'kp-telefon' } }, { q: 'Bursa’ya hangi otobüsle gittin?', gerek: { okundu: 'kp-gizem2' } }] }
    ],
    nuri: [
      { baslik: 'Pencere', sorular: ['Pencereden neler gördünüz?', 'Makinenin saati doğru mu?', 'Taksiye binen kadını tarif eder misiniz?', { q: 'Sabah apartmana giren kadın kimdi?', gerek: { okundu: 'kp-foto' } }] }
    ],
    tulay: [
      { baslik: 'Abla', sorular: ['Ablanla en son ne zaman konuştun?', 'Ev meselesi neydi?', 'Ablan Ferhat’tan ayrılmak istiyor muydu?', { q: '4 Haziran’da İstanbul’a neden geldin?', gerek: { okundu: 'kp-hgs' } }] }
    ]
  });

  S.ekle('ferhat', {
    ad: 'Ferhat', konuAdlari: KP_KONU, agirlar: KP_AGIR,
    serbest: ['Bunun Sevim’le ne ilgisi var? [Gözlem: Telefonuna bakıyor.]', 'Bilmiyorum. Bana karımı sorun, anlatayım.'],
    konular: [
      { id: 'selam', w: 0.6, k: K.selam, c: 'Merhaba. Sevim’i bulacak mısınız, onu söyleyin. [Gözlem: Kravatını düzeltiyor, sesi düz.]' },
      { id: 'kim', k: K.kim, c: 'Ferhat Arslan. Sigorta acentem var, Cihangir’de. Sevim’le on iki yıllık evliyiz.' },
      {
        id: 'aksam', k: k(K.aksam, ['4 haziran', 'bayram gece', 'arife']), ifade: { id: 'f1c', t: 'O gece evden hiç çıkmadım.' }, c: function (x) {
          if (x.goster('kp-yazlik')) return '[Gözlem: Uzun süre konuşmuyor. Ellerini masanın altına çekiyor.]';
          if (x.goster('kp-hgs') || x.celiski('kp-c4')) return 'Tamam, çıktım. Uyuyamadım, arabayla dolaştım. Şile yoluna kadar gittim, deniz havası aldım. Suç mu?';
          return 'Arife akşamıydı. Yemek yedik, biraz atıştık, Sevim erken yattı. Ben televizyon izledim. O gece evden hiç çıkmadım.';
        }
      },
      {
        id: 'sevim', w: 1.2, k: KP.sevim, ifade: { id: 'f1a', t: 'Sevim sabah otobüsle İzmir’e gitti.' }, c: function (x) {
          if (x.goster('kp-yazlik')) return '[Gözlem: Gözleri tutanakta, tek bir kelimede duruyor: “halıya”.]';
          if (x.goster('kp-anne') || x.celiski('kp-c1') || x.celiski('kp-c2')) return 'Bilmiyorum! İzmir’e gitmediyse başka bir yere gitti. Benden kaçıyordu belki.';
          return 'İzmir’de, annesinin yanında. Bayram için gitti. Küstü, telefonunu kapattı. Sevim böyledir, döner.';
        }
      },
      {
        id: 'otobus', k: KP.otobus, c: function (x) {
          if (x.goster('kp-negatif') || x.goster('kp-otobus')) return 'Kamera... [Gözlem: Görüntü kaydına bakmıyor.] Gözlük taktı, eşarp taktı. Belli olmaz ki.';
          return 'Bileti gece ben aldım, internetten. Kendisi istedi. Sabah yedi buçuğa doğru taksiyle Esenler’e gitti.';
        }
      },
      {
        id: 'kaban', k: KP.kaban, c: function (x) {
          if (x.goster('kp-negatif')) return 'Kollar kısa mı? Kabanlar esner. [Gözlem: Yutkunuyor.]';
          if (x.goster('kp-ev')) return 'Terziye vermişti, evet. Kısalttırdı. Ne olmuş?';
          return 'Kırmızı kabanını giydi, en sevdiği. Yeni yaptırmıştı.';
        }
      },
      { id: 'boy', k: KP.boy, c: 'Sevim mi? Ufak tefektir. Ben bir seksen ikiyim. Neden sordunuz?' },
      {
        id: 'bavul', k: KP.bavul, ifade: { id: 'f1c', t: 'Bavulu gündüz yardım kutusuna götürdüm.' }, c: function (x) {
          if (x.goster('kp-foto') || x.celiski('kp-c4')) return 'Gece ikide mi? Nuri Bey’in makinesinin saati yanlıştır. [Gözlem: Fotoğrafı ters çeviriyor.]';
          return 'Eski kıyafetler. Yardım kutusuna götürdüm. Gündüz.';
        }
      },
      {
        id: 'gece', w: 1.1, k: KP.gece, ifade: { id: 'f1c', t: 'O gece evden hiç çıkmadım.' }, c: function (x) {
          if (x.goster('kp-yazlik')) return '[Gözlem: Ellerini masanın altına çekiyor.] Avukatım gelsin.';
          if (x.goster('kp-hgs') || x.celiski('kp-c4')) return 'Çıktım, tamam. Arabayla dolaştım. Kafamı toplamam lazımdı.';
          return 'O gece evden hiç çıkmadım. Araba sokakta duruyordu.';
        }
      },
      {
        id: 'yazlik', k: KP.yazlik, c: function (x) {
          if (x.goster('kp-yazlik')) return '[Gözlem: Konuşmuyor. Dudakları kuruyor; su istiyor.]';
          return 'Şile’de yarım kalmış bir yazlığımız var. Babamdan kaldı, yıllardır bitiremedim. Ne alaka?';
        }
      },
      {
        id: 'anne', w: 1.8, k: KP.anne, ifade: { id: 'f1b', t: 'Annesi beni aradı, Sevim iyiymiş dedi.' }, c: function (x) {
          if (x.goster('kp-anne') || x.goster('kp-telefon') || x.celiski('kp-c1') || x.celiski('kp-c2')) return 'Tamam, aramadı. Kayınvalidem beni sevmez. Sevim’in küs olduğunu bilsin istemedim.';
          return 'Dün aradı. Sevim iyiymiş, merak etmeyin dedi.';
        }
      },
      {
        id: 'gizem', k: KP.gizem, c: function (x) {
          if (x.goster('kp-gizem2')) return 'Gizem’le... evet. Bir yıldır. Sevim’in bundan haberi yoktu. [Gözlem: “Bursa” satırına gelince okumayı bırakıyor.]';
          if (x.goster('kp-telefon') || x.celiski('kp-c3')) return 'Kırk yedi arama mı? Antrenman saatleri. Sigortasını da ben yaptım. [Gözlem: “Sigorta” derken sesi inceliyor.]';
          return 'Kulüpteki antrenör. Tanırım, selamlaşırız.';
        }
      },
      {
        id: 'telefon', k: KP.telefon, c: function (x) {
          if (x.goster('kp-telefon')) return 'Sabah altıda Gizem’i aradım, evet. Uyuyamamıştım, biriyle konuşmak istedim. Sevim’in telefonu mu? Küsünce kapatır.';
          return 'Sevim telefonunu kapattı, küskün. Ben de çok aramadım, gururum var.';
        }
      },
      { id: 'nuri', k: KP.nuri, ifade: { id: 'f1d', t: 'Nuri Bey eşime takıntılıdır.' }, c: 'Nuri Bey bütün gün pencereden bizi gözetler. Bacağı kırılınca daha da beter oldu. Takıntılı bir ihtiyar.' },
      {
        id: 'tulay', k: KP.tulay, c: function (x) {
          if (x.goster('kp-tulay2')) return 'Tülay o gün gelmiş mi? [Gözlem: Kaşları kalkıyor.] Sevim bana söylemedi. Kavga etmişler demek. Ona da sorun.';
          return 'Tülay hep aramızı bozmaya çalıştı. Babasından kalan evi satmak istiyor, Sevim istemiyordu.';
        }
      },
      {
        id: 'para', k: KP.para, c: function (x) {
          if (x.goster('kp-tulay2')) return 'Poliçeyi ben düzenledim, işim bu. İmza onun. [Gözlem: Kalemi parmakları arasında çeviriyor.] Herkes kavga eder, kimse boşanmıyordu.';
          return 'Sevim adına bir hayat poliçesi var, evet. Herkese yaparım, kendime de var. Boşanma mı? Kim söyledi?';
        }
      },
      {
        id: 'astim', k: KP.astim, c: function (x) {
          if (x.goster('kp-ev')) return 'Spreyi... [Gözlem: Susuyor.] Yedeği vardır. Çantasında hep bir tane taşır.';
          return 'Hafif astımı var, evet. Ne alaka?';
        }
      },
      { id: 'hali', k: KP.hali, c: 'Yıkamaya verdim. Hangi yıkamacı? [Gözlem: Gözlerini tavana kaldırıyor.] Kapıdan alan bir adamdı, kartını almadım.' },
      { id: 'cicek', k: KP.cicek, c: 'Saksılar mı? Onları Sevim sulardı. Benim aklıma gelmez.' },
      { id: 'bant', k: KP.bant, c: function (x) { return x.goster('kp-negatif') ? '[Gözlem: Büyütmedeki bileğe bakıyor, sonra gözünü kaçırıyor.] Ben ne bileyim kimin bileği.' : 'Bant mı? Ne bandı?'; } },
      { id: 'bursa', k: KP.bursa, c: function (x) { return (x.goster('kp-otobus') || x.goster('kp-gizem2')) ? 'Bursa’da inmiş... Belki fikrini değiştirdi. Sevim’in orada kimsesi yok ama. [Gözlem: Cümlenin sonunda duraksıyor.]' : 'Bursa mı? Bizim Bursa’yla bir işimiz yok.'; } },
      { id: 'sence', k: K.sence, c: 'Bana sorarsanız Sevim birine gitti. Ya da Tülay bir şey biliyor da söylemiyor. Bana bakmayın.' },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Uzun süre masaya bakıyor.] O akşam konuştuk. “Bitti” dedi. Poliçeyi gördüğünü, avukatla konuştuğunu söyledi.',
            'Bağırdı. Komşular duyacak dedim. Susması için... sadece susması için boğazını tuttum. Bıraktığımda nefes almıyordu.',
            'Yazlıkta kalıp hazırdı. Sabah Gizem’i aradım. Kabanı giyecek, otobüse binecekti. Kimse yüzüne bakmaz dedim. Kırmızı kaban yeter.'
          ], 'Ben karımı seviyorum. [Gözlem: Cümleyi ikinci kez, aynı vurguyla söylüyor.]');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Bazı şeyleri söylemedim. Gizem’i mesela. Bu, karıma bir şey yaptım demek değil.' : 'Yalan söylemiyorum. Karım gitti, o kadar.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukatımı arayacağım. Ama sorun, saklayacak bir şeyim yok.' }
    ],
    devam: { sevim: true, gece: true, katil: true, aksam: true, otobus: 'Sabah yedi buçuğa doğru taksiye bindi. Ben pencereden el salladım.' },
    belge: {
      'kp-ev': 'Halıyı yıkamaya verdim dedim ya. [Gözlem: Banyo maddesini okurken gözünü kırpmıyor.]',
      'kp-foto': '[Gözlem: 02.10 yazan satıra bakıyor, sonra kâğıdı kendinden uzağa itiyor.] Bunlar izinsiz çekilmiş.',
      'kp-negatif': '[Gözlem: Büyütmeye uzun süre bakıyor.] Bu benim karım değil mi? Değilse kim?',
      'kp-otobus': 'Görüyorsunuz işte, bindi.',
      'kp-anne': 'Meliha Hanım beni hiç sevmedi.',
      'kp-telefon': '[Gözlem: İlk satırı okuyup kâğıdı çeviriyor.] Arkadaşız.',
      'kp-hgs': '[Gözlem: Köprü kaydına bakıyor, sonra size.] Dolaştım dedim ya.',
      'kp-kulup': 'Bu Gizem’in kartı. Bana ne gösteriyorsunuz?',
      'kp-gizem2': 'Bursa’ya gitti... [Gözlem: Rengi atıyor.] Bunu bana söylemedi.',
      'kp-tulay2': 'Poliçe mi göstermiş? [Gözlem: Dudaklarını ısırıyor.] Sevim hiçbir şeyi okumadan imzalardı.',
      'kp-yazlik': '[Gözlem: Konuşmuyor. Gözleri doluyor.]',
      _: 'Bu belge bana bir şey söylemiyor.'
    }
  });

  S.ekle('gizem', {
    ad: 'Gizem', konuAdlari: KP_KONU, agirlar: KP_AGIR,
    serbest: ['Bunu bilmiyorum. [Gözlem: Bileğini ovuşturuyor.]', 'Ben antrenörüm, polis değil. Ne sorduğunuzu anlamadım.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Gizem Er. Voleybol antrenörüyüm, Cihangir Spor’da. Eskiden ligde oynadım.' },
      {
        id: 'aksam', k: k(K.aksam, ['5 haziran', 'bayram', 'sabah']), ifade: { id: 'gz1b', t: 'Bayramda İstanbul’daydım, evdeydim.' }, c: function (x) {
          if (x.goster('kp-gizem2') || x.goster('kp-negatif')) return 'Sabah altı buçukta evlerine gittim, sonra Bursa’ya aileme. Bunu söyledim. Başka bir şey yok.';
          return 'Bayramda İstanbul’daydım, evdeydim. Kimseye gitmedim. Kulüp kapalıydı.';
        }
      },
      {
        id: 'ferhat', k: ['ferhat', 'birlikte', 'sevgili', 'iliskiniz', 'iliskin'], ifade: { id: 'gz1a', t: 'Ferhat Bey’le yalnızca selamlaşırız.' }, c: function (x) {
          if (x.goster('kp-gizem2') || x.celiski('kp-c3')) return 'Bir yıldır birlikteyiz. Sevim’den ayrılacağını söylüyordu, hep “yakında” diyordu.';
          return 'Salona gelir, selamlaşırız. O kadar.';
        }
      },
      {
        id: 'otobus', k: KP.otobus, c: function (x) {
          if (x.goster('kp-negatif')) return '[Gözlem: Dizlerini birleştiriyor.] Bursa’ya otobüsle gittim dedim. Hangi otobüs olduğunu hatırlamıyorum.';
          if (x.goster('kp-gizem2')) return 'Gişeden bilet aldım, nakit. Bayram sabahı, her otobüs dolu. Firmayı hatırlamıyorum.';
          return 'Otobüs mü? Arabam var benim.';
        }
      },
      {
        id: 'kaban', k: KP.kaban, c: function (x) {
          if (x.agir() >= 3) return 'Kollarım dışarıda kaldı. Hava sıcaktı, düğmeleri boğazıma kadar kapattım. [Gözlem: Bileklerini ovuyor.]';
          if (x.goster('kp-negatif')) return 'Benim kırmızı kabanım yok. [Gözlem: Büyütmedeki bileğe bakıp kendi bileğini kolunun altına çekiyor.]';
          return 'Kırmızı giymem. Bana yakışmaz.';
        }
      },
      { id: 'sevim', k: KP.sevim, c: 'Hiç tanımadım. Bir kere kulübün önünde gördüm, kısacık bir kadındı. [Gözlem: “Kısacık” derken bir an duruyor.]' },
      {
        id: 'telefon', k: KP.telefon, c: function (x) {
          if (x.goster('kp-telefon')) return 'Sabah altıda aradı, evet. “Gelebilir misin” dedi. Sesi kötüydü. Gittim. Bunu söyledim.';
          return 'Arada bir arar, antrenman saatlerini sorar.';
        }
      },
      { id: 'boy', k: KP.boy, c: 'Bir yetmiş dokuz. Voleybolcuyum, ne bekliyordunuz?' },
      {
        id: 'bant', k: KP.bant, c: function (x) {
          if (x.goster('kp-negatif')) return '[Gözlem: Uzun bir sessizlik. Bileğini masanın üstüne koyuyor, sonra geri çekiyor.] O fotoğraftaki bilek benimkine benziyor. Benzemek bir şey kanıtlamaz.';
          return 'Mayısta bileğimi zorladım. Bantlı çalışıyorum. Sporcularda olur.';
        }
      },
      { id: 'bursa', k: KP.bursa, c: function (x) { return x.goster('kp-gizem2') ? 'Ailem Bursa’da. Bayramda gittim, annemin elini öptüm. Bunda ne var?' : 'Ailem Bursa’da. Bu bayram gitmedim.'; } },
      { id: 'tulay', k: KP.tulay, c: 'Kız kardeşi mi? Tanımam. Ferhat ondan pek hoşlanmazdı.' },
      { id: 'nuri', k: KP.nuri, c: 'Karşıdaki ihtiyar mı? Ferhat “bizi gözetler” derdi. Ben evin önüne hiç gitmezdim.' },
      { id: 'para', k: KP.para, c: function (x) { return x.goster('kp-tulay2') ? 'Poliçe mi? [Gözlem: Yüzü kızarıyor.] Benim sigortamı da o yaptı. Benden yana bir şey yazmadı ki.' : 'Ferhat’ın işiyle ilgilenmem.'; } },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('kp-yazlik') ? '[Gözlem: Gözlerini kapatıyor.] Bana “düştü” dedi. Düştü dedi.' : 'Sevim gitti, herkes öyle söylüyor. Ben bir şey bilmiyorum.'; } },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            'Ben kimseyi öldürmedim. [Gözlem: Gözleri doluyor.] Sabah altıda aradı, ağlıyordu. “Kavga ettik, düştü” dedi. “Bir iyilik yapacaksın.”',
            'Kabanı, gözlüğü, eşarbı bir poşette verdi. Giydim. Taksiye bindim, otobüse bindim. Kimse yüzüme bakmadı. Kollarım dışarıdaydı.',
            'Bursa’da indim, kabanı çöpe attım. Öldürmedim. Ama yardım ettim. Bunu bilerek mi yaptım, bilmiyorum.'
          ], 'Ben mi? Ben o kadını hayatımda bir kere gördüm.');
        }
      },
      { id: 'avukat', k: K.avukat, c: 'Avukatımla konuşmam lazım.' }
    ],
    devam: { katil: true, aksam: true, telefon: '“Gelebilir misin” dedi. Ben de gittim. Bu kadar.' },
    belge: {
      'kp-otobus': '[Gözlem: Kameradaki kadının boyuna bakıyor, sonra kendi bileklerine.]',
      'kp-negatif': '[Gözlem: Büyütmeyi masaya ters kapatıyor.]',
      'kp-kulup': 'Benim kartım. Evet, 179. Bileğim de yazıyor işte, saklamadım.',
      'kp-telefon': 'Konuşuyorduk, yasak mı?',
      'kp-foto': 'Taksiye binen kadın... [Gözlem: 06.35 satırında parmağı duruyor.]',
      'kp-gizem2': 'Bunu ben söyledim. Arkasındayım.',
      'kp-yazlik': '[Gözlem: Ağlamaya başlıyor.] Düştü dedi. Düştü dedi bana.',
      _: 'Bunu bilmiyorum.'
    }
  });

  S.ekle('nuri', {
    ad: 'Nuri', konuAdlari: KP_KONU,
    serbest: ['Ben gördüğümü söylerim, gerisini siz bilirsiniz.', 'Bunu bilmem. Bana saat sorun, ışık sorun.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Nuri Tan. Kırk yıl gazete fotoğrafçılığı. Şimdi emekliyim, bir de bacağım alçıda.' },
      { id: 'aksam', k: K.aksam, ifade: { id: 'nu1b', t: 'Sevim her akşam yediye doğru saksılarını sular.' }, c: 'Dört Haziran akşamı yedi buçukta saksılarını suladı. Gece yatak odalarının ışığı yanıktı, perde kapalı. Perdede iki gölge. Sonra ışık söndü.' },
      { id: 'pencere', k: ['pencere', 'gozetl', 'bakiyor', 'takinti', 'izliyor', 'gozluyor'], c: 'Takıntılı mıyım? Fotoğrafçıyım. Bakmak işim. Bu sokakta kimin kaçta çöp çıkardığını bilirim.' },
      { id: 'otobus', k: k(KP.otobus, KP.kaban, KP.boy), ifade: { id: 'nu1c', t: 'Taksiye binen kadın Sevim değildi.' }, c: function (x) {
          if (x.goster('kp-negatif')) return 'Büyütmeyi görüyor musunuz? Levha cetveldir. Ben söylemiştim.';
          return 'Taksiye binen kadın Sevim değildi. Taksinin tavanından bir baş uzundu. Sevim o tavana ancak yetişir; terziden döndüğü gün kabanın kolları ellerini örtüyordu.';
        }
      },
      { id: 'bavul', k: KP.bavul, c: 'İki eliyle kaldırıyordu. Tekerlekleri vardı ama yerde sürüklemedi. Boş bavulu öyle taşımazsın. Ağırlık bir duruşta görünür.' },
      { id: 'cicek', k: KP.cicek, ifade: { id: 'nu1b', t: 'Sevim her akşam saksılarını sular.' }, c: 'Her akşam yediye doğru suluyordu. Sardunyalar, fesleğen. On gündür kuruyorlar. Bir kadın gidecekse komşusuna “çiçeklerime bak” der.' },
      { id: 'sevim', k: KP.sevim, c: 'Sessiz bir kadındı. Son zamanlarda balkonda ağlıyordu bazen.' },
      { id: 'ferhat', k: ['ferhat', 'kocasi'], c: 'Ferhat mı? Kibar adam. Fazla kibar. Kavga ettikleri gecelerin sabahı çiçek getirirdi.' },
      {
        id: 'gizem', k: KP.gizem, c: function (x) {
          if (x.goster('kp-kulup') || x.goster('kp-gizem2') || x.celiski('kp-c3')) return 'Bu kadını görmüşlüğüm var. Haftada bir Ferhat’ı köşede arabadan indirirdi, evin önüne kadar gelmezdi.';
          return 'Kimden bahsediyorsunuz? Ben Arslanların kapısını bilirim, kulüplerini bilmem.';
        }
      },
      { id: 'kadin', k: ['kadin', 'apartmana gir', 'sapka', '06 35', 'alti otuz bes'], c: 'Altı otuz beşte uzun boylu, şapkalı bir kadın yürüyerek geldi, içeri girdi. Yüzünü göremedim, şapka gölge yapıyordu. Yediyi yirmi beş geçe kırmızı kabanlı kadın çıktı. Arada kimse çıkmadı.' },
      {
        id: 'tulay', k: KP.tulay, c: function (x) {
          if (x.goster('kp-tulay2') || x.celiski('kp-c6')) return 'Demek balkondaki oydu. Öğleden sonra iki kadın balkonda konuşuyordu, el kol hareketleriyle. Sesleri gelmiyordu bana.';
          return 'Kız kardeşini tanımam. Bayramlarda gelen giden olurdu.';
        }
      },
      { id: 'gece', k: KP.gece, c: 'Gece ikiyi on geçe çıktı, bagajı kapattı, gitti. Altıyı çeyrek geçe döndü. Araba çamurluydu; Cihangir’de çamur yok.' },
      { id: 'saat', k: ['makine', 'saati dogru', 'saat ayar', 'saatler'], c: 'Makinemin saatini her yıl ayarlarım. Gazetede saat yanlış olursa haber yanlış olur.' },
      { id: 'sence', k: K.sence, c: 'Ben kimseyi suçlamam. Fotoğraflar ortada. Bavulu kim taşıdıysa ona sorun.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Bacağım alçıda, merdiveni bile inemiyorum. [Gözlem: Gülümsüyor; dudakları gerili.]' }
    ],
    belge: {
      'kp-otobus': 'Gördünüz mü? Başı kapının üst kenarına yakın. Sevim’in başı oraya hiç yetişmez.',
      'kp-ev': 'Spreyi banyoda bırakıp gidecek kadın değildi.',
      'kp-negatif': 'Levha. Ben de levhaya bakmıştım. İyi büyütmüşler.',
      'kp-kulup': 'Bu kadın. Arabadan Ferhat’ı indiren kadın.',
      'kp-foto': 'Benim fotoğraflarım. Saatler makinenin saati, her yıl ayarlarım.',
      _: 'Bunun hakkında bir şey bilmiyorum.'
    }
  });

  S.ekle('tulay', {
    ad: 'Tülay', konuAdlari: KP_KONU,
    serbest: ['Ablamı sorun bana. [Gözlem: Çantasının sapını sıkıyor.]', 'Bunu bilmiyorum.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Tülay Kaya. Sevim’in küçük kız kardeşiyim. Bursa’da edebiyat öğretmeniyim.' },
      {
        id: 'aksam', k: k(K.aksam, ['4 haziran', 'istanbul', 'gelmedin', 'geldin']), ifade: { id: 'tu1c', t: '4 Haziran’da Bursa’daydım, ablamı bir aydır görmemiştim.' }, c: function (x) {
          if (x.goster('kp-tulay2') || x.goster('kp-hgs') || x.celiski('kp-c6')) return 'Gittim. Öğlen ablama gittim, balkonda bağırıştık. Altıya doğru çıktım, Bursa’ya döndüm. Son konuşmamız kavga oldu.';
          return '4 Haziran’da Bursa’daydım, evimdeydim. Ablamı bir aydır görmemiştim. Bayramda arayacaktım.';
        }
      },
      { id: 'sevim', k: KP.sevim, c: 'Ablam İzmir’e annemin yanına gitmedi. Gitse önce beni arardı. Hep öyle yapardı.' },
      { id: 'anne', k: k(KP.anne, KP.ev), ifade: { id: 'tu1a', t: 'Ev meselesinde tartıştık, ama kardeşimi severim.' }, c: 'Babamdan kalan İzmir’deki ev üçümüzün. Satalım diyordum, ablam istemiyordu. Tartıştık, evet. Ama kardeşimi severim.' },
      { id: 'astim', k: KP.astim, ifade: { id: 'tu1b', t: 'Ablam spreyi olmadan bir yere gitmez.' }, c: 'Astımı çocukluğundan beri var. Spreyini her yere götürür; gece başucunda, gündüz çantasında.' },
      {
        id: 'bosanma', w: 1.2, k: KP.para, c: function (x) {
          if (x.goster('kp-tulay2') || x.celiski('kp-c6')) return 'Bana poliçeyi gösterdi. Ferhat iki ay önce onun adına yapmış. “İmza benim değil” dedi. O akşam söyleyecekti.';
          return 'Ablam Ferhat’tan ayrılmak istiyordu, bunu biliyorum. Ayrıntısını sorarsanız... [Gözlem: Gözlerini kaçırıyor.] Son zamanlarda pek görüşmedik.';
        }
      },
      { id: 'ferhat', k: ['ferhat', 'eniste'], c: 'Ferhat hep kibar. Kibarlığı bir perde gibi. [Gözlem: Yumruklarını sıkıyor.]' },
      {
        id: 'gizem', k: KP.gizem, c: function (x) {
          if (x.goster('kp-gizem2') || x.goster('kp-kulup')) return 'Ablam bir kadından şüpheleniyordu. “Uzun boylu, sporcu biri” demişti. Bu mu?';
          return 'Ablamın özel hayatını bana sormayın, o konuşmazdı.';
        }
      },
      { id: 'kaban', k: KP.kaban, c: 'Kırmızı kabanı yeni kısalttırmıştı. Ablamın kolları kısadır, her şeyi terziye verir.' },
      { id: 'otobus', k: KP.otobus, c: 'Ablam otobüse binmez, midesi bulanır. İzmir’e hep uçakla ya da annemin arabasıyla gider. Bunu Ferhat da bilir.' },
      { id: 'telefon', k: KP.telefon, c: 'Bayram sabahı ablamı aradım, telefonu kapalıydı. Ablam telefonunu hiç kapatmaz; astımı var, gece bile açık durur.' },
      { id: 'boy', k: KP.boy, c: 'Bir yetmiş altı. Babama çekmişim; ablam anneme. Yan yana durunca kimse kardeş demezdi.' },
      { id: 'bursa', k: KP.bursa, c: function (x) { return x.goster('kp-tulay2') ? 'Bayram sabahı Bursa’daydım, annemi aradım. “Gelmedi” dedi. O gün anladım.' : 'Bursa’da oturuyorum. Bayramda evdeydim.'; } },
      { id: 'nuri', k: KP.nuri, c: 'Karşıdaki fotoğrafçı mı? İyi ki varmış. Kimse ablamı merak etmedi, bir o etti.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('kp-tulay2') ? 'O akşam Ferhat’la konuşacaktı. Ondan sonra kimse ablamı görmedi. Siz söyleyin.' : 'Ablam gitmedi. Birinin onu gönderdiğini düşünüyorum. Kim olduğunu siz bulun.'; } },
      { id: 'katil', k: K.katil, c: 'Ben ablamı bulmak için buradayım. [Gözlem: Sesi titriyor.]' }
    ],
    devam: { aksam: true },
    belge: {
      'kp-ev': 'Spreyi orada mı? [Gözlem: Yüzünü elleriyle kapatıyor.]',
      'kp-anne': 'Annem o günden beri uyumuyor.',
      'kp-hgs': '[Gözlem: Kendi plakasını görünce omuzları düşüyor.] Evet. O benim arabam.',
      'kp-foto': '[Gözlem: 16.50 satırında gözleri duruyor. Bir şey söylemeden kâğıdı geri veriyor.]',
      'kp-yazlik': '[Gözlem: Uzun süre konuşmuyor.] Örneği ben verdim. Bunun için verdim demek.',
      _: 'Bunu ilk kez görüyorum.'
    }
  });
})();
