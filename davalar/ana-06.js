/* Dosya: ana-06 (Karanfil 06, Faili Meçhul). Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'ana-06', ana: 6, zorluk: 2,
    no: 'Karanfil 06', tarih: '8 Nisan 2026',
    baslik: 'Faili Meçhul',
    yer: 'Karaköy, İstanbul',
    brifing: [
      'Nur Sezer’in Karaköy’deki stüdyosuna dün gece girilmiş. On bir yıllık ham kayıt arşivi, yani üç harici disk ve sunucunun iki diski gitmiş; bilgisayar, mikrofonlar ve para kutusu yerinde. Kapıda zorlama yok. Savcı Aral dosyaya bir not düşmüş: programın logosunda kırmızı bir karanfil var, gazeteler de “Karanfil” diyor; bu giriş sunucunun kendi yaptırdığı bir sahne olabilirmiş. Ben inanmıyorum. Ama not dosyada.',
      'Hayri çayı koydu, kalemleri hizaladı, “Gazeteci kızın stüdyosu mu, Komiserim?” diye sordu ve cevap beklemeden çıktı.',
      'Çalınan şey para etmiyor. Para etmeyen bir şeyi biri neden alır? Kimin neye ihtiyacı olduğuna bak; Nur’a da, onun yanındakilere de, bizim kendi koridorlarımıza da.'
    ],
    supheliler: [
      { id: 'sinan-erol', ad: 'Sinan Erol', rol: '48, komiser; Bal’ın yardımcısı.' },
      { id: 'ana6-yapimci', ad: 'Emre Talu', rol: '39, “Faili Meçhul”ün yapımcısı ve stüdyonun ortağı.' },
      { id: 'ana6-komsu', ad: 'Cemal Dinç', rol: '67, hanın zemin katında oturan emekli matbaacı; hanın yedek anahtarlarını saklar.' },
      { id: 'nur', ad: 'Nur Sezer', rol: '46, stüdyonun sahibi ve programın sunucusu. Savcı Aral’ın notuna konu.' }
    ],
    belgeler: [
      {
        id: 'b6-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '8 Nisan 2026, 09.40'], ['Yer', 'Karaköy, Yelkenci Han, 2. kat, 7 numara (“Faili Meçhul” stüdyosu)'], ['Düzenleyen', 'Polis Memuru Burak Aslan']],
        metin: [
          'Stüdyonun kapısı sağlam; kilit zorlanmamış, kapı kilitli bulunmuş. Kapı hem kodlu kilitle hem mekanik anahtarla açılabiliyor. Kodlu kilidin günlüğü ayrı belgededir; mekanik anahtarla yapılan girişler günlüğe yazılmaz.',
          'İçeride dağınıklık yok. Kayıt masasının altındaki sunucunun iki diski ile rafta duran üç harici disk alınmış; toplam on bir yıllık ham ses kaydı. Bilgisayar, iki mikrofon (yaklaşık 80.000 TL), mikser ve masadaki para kutusu (1.200 TL) yerinde. Rafın en alt gözündeki dördüncü bir disk (2016-2018 kayıtları) yerinde bırakılmış.',
          'Hanın zemin katındaki kapıcı odasında, yedek anahtarların durduğu ahşap kutunun mühür bandı kopuk; üstüne farklı türde, yeni bir bant yapıştırılmış. Kutuda 2. kat 7 numaranın ve han kapısının yedek anahtarları yerinde. Kutunun sorumlusu Cemal Dinç’tir.',
          'Han kapısının önünde resmî kamera yoktur; karşıdaki büfenin kamerası sokağı gösterir (ayrı belge). Han içinde kamera yok.',
          'Nur Sezer olayı 8 Nisan sabahı 09.10’da fark etmiş, 09.14’te 155’i aramıştır.'
        ]
      },
      {
        id: 'b6-kilit', grup: 'Olay yeri', tur: 'tablo', ad: 'Stüdyo kodlu kilit günlüğü (7-8 Nisan)',
        aciklama: 'Kodlu kilit her kod girişini ve kilitlenmeyi yazar. Kod 01: Nur Sezer; kod 02: Emre Talu; kod 03: temizlik görevlisi (yalnız Cuma). Mekanik anahtarla yapılan girişler yazılmaz.',
        sutunlar: ['Tarih', 'Saat', 'Kod', 'İşlem'],
        satirlar: [
          ['7 Nisan', '18.05', '01 (Nur Sezer)', 'Açıldı'],
          ['7 Nisan', '22.30', '01 (Nur Sezer)', 'Kilitlendi'],
          ['7 Nisan', '23.40', '02 (Emre Talu)', 'Açıldı'],
          ['7 Nisan', '23.52', '02 (Emre Talu)', 'Kilitlendi'],
          ['8 Nisan', '09.10', '01 (Nur Sezer)', 'Açıldı'],
          ['—', '—', '—', '7 Nisan 23.52 ile 8 Nisan 09.10 arasında kodla giriş ya da çıkış yok.']
        ]
      },
      {
        id: 'b6-kamera', grup: 'Olay yeri', tur: 'tablo', ad: 'Karşı büfenin kamera kaydı (7-8 Nisan)',
        aciklama: 'Hanın kapısı ve sokak; saniyede iki kare, gece görüntüsü grenli. Plaka okumada far yansıması sorunu var.',
        sutunlar: ['Saat', 'Görülen', 'Not'],
        satirlar: [
          ['22.31', 'Nur Sezer han kapısından çıkıyor, çantası omzunda', 'Yaya; köşede taksiye biniyor (22.34)'],
          ['23.38', 'Sakallı bir erkek (Emre Talu olarak tanındı) hana giriyor', 'Yaya, sırtında çanta'],
          ['23.54', 'Aynı kişi hanı terk ediyor', 'Yaya; 23.57’de taksiye biniyor'],
          ['01.43', 'Koyu renk bir sedan han karşısına park ediyor', 'Plaka kısmen okunuyor: 34 E? 4187 (ikinci harf yansımadan okunamadı)'],
          ['01.46', 'Sürücü araçtan iniyor: uzun boylu, ince, koyu renk uzun palto, sakalsız', 'Zile basmıyor; hana kendi açarak giriyor'],
          ['02.31', 'Aynı erkek hanı terk ediyor: sırtında dolu bir sırt çantası, elinde bir kutu', 'Kapıda bir an durup yakasını düzeltiyor, saatine bakıyor'],
          ['02.34', 'Sedan hareket ediyor, Tersane yönüne gidiyor', '—'],
          ['09.08', 'Nur Sezer yaya olarak hana giriyor', '02.34 ile 09.08 arasında hana giren çıkan yok']
        ]
      },
      {
        id: 'b6-savcilik', grup: 'Savcılık', tur: 'rapor', ad: 'Savcı Aral’ın dosya notu',
        alanlar: [['Tarih', '8 Nisan 2026'], ['Yazan', 'Savcı Ferda Aral'], ['Konu', 'Nur Sezer’in stüdyosuna giriş: değerlendirme']],
        metin: [
          'Faili Meçhul programının logosu, sunucunun yedi yaşında çizdiği kırmızı karanfil resmidir. Kamuoyunda “Karanfil” adıyla anılan ölümlerden Ayvaz’ınkinde sunucu, o günkü röportajla son görüşen kişidir; gözaltına alınmış, serbest bırakılmıştır.',
          'Bu nedenle stüdyoya “girilmiş” olması üç biçimde okunabilir: gerçek bir hırsızlık; ortaklar arasında bir anlaşmazlık; sunucunun kendi elindeki bir şeyi kayıp göstermesi. Üçüncüsü ispatlanmış değildir, yalnız dışlanmamıştır.',
          'İfadelerin saat çizelgesiyle birlikte okunmasını ve çalınan arşivin içeriğinin Nur Sezer’in kendi dizininden çıkarılmasını rica ediyorum.'
        ]
      },
      {
        id: 'b6-teaser', grup: 'Savcılık', tur: 'rapor', ad: 'Program duyurusu: sezon finali (12 Mart 2026)',
        alanlar: [['Tarih', '12 Mart 2026'], ['Kaynak', '“Faili Meçhul” resmî yayın hesabı'], ['Konu', 'Sezon finali duyurusu']],
        metin: [
          'Sezon finali Mayıs’ta. Kapanmış, unutulmuş, gömülmüş bir dosyayı baştan sona anlatacağım.',
          'Ve ilk kez bir ses dinleteceğim: geçen Ekim’de bana gelen kısa bir telefon. Yaşlı, çok kibar bir erkek sesi. Kaydı aldım; bir yerde sakladım, yalnız telefonumda duruyor. Finalde herkes duyacak.'
        ]
      },
      {
        id: 'b6-dizin', grup: 'Kayıtlar', tur: 'tablo', ad: 'Ham kayıt dizini (Nur Sezer’in bilgisayarından)',
        aciklama: 'Ham kayıtlar yalnız harici disklerde ve sunucudadır. Bilgisayardaki dizin, kayıtların başlığını ve Nur’un kendi notunu taşır.',
        sutunlar: ['Kayıt', 'Tarih', 'Konu', 'Dosya no', 'Nur’un notu'],
        satirlar: [
          ['R-011', 'Mart 2022', 'Kapalı Oda, komşu röportajı', '2016/0102', 'Yayımlandı (bölüm 9).'],
          ['R-019', 'Ekim 2022', 'Karşı Pencere, eski bekçi', '2019/0614', 'Yayımlanmadı: tanık konuşmayı yarıda kesti.'],
          ['R-024', 'Nisan 2023', 'Vapurdaki Yabancı, şahit görüşmesi', '2011/0909', 'Yayımlandı (bölüm 14).'],
          ['R-031', 'Şubat 2024', 'Kız Kaçırma, ailenin avukatı', '2014/0422', 'Yayımlanmadı: avukat konuşmayı geri çekti.'],
          ['R-037', 'Eylül 2024', 'Pastırma Deposu, işçi', '2008/0715', 'Yayımlandı (bölüm 22).'],
          ['R-041', '14 Mart 2025', 'Bakırköy Kuyumcu Hanı, esnaf röportajı (2 sa 10 dk)', '2014/0611', 'Yayımlanmadı. Esnaf, dosya kapanırken bir komiser yardımcısının “zarfla” geldiğini anlatıyor; adı yok, kendisini tarif ediyor. Bu kaydın yedeği yok.'],
          ['R-044', 'Haziran 2025', 'Hafıza, uzman görüşmesi', '2017/0306', 'Yayımlandı (bölüm 29).'],
          ['R-048', 'Kasım 2025', 'Yarım Kalan Satranç, mahalle kahvesi', '2022/0211', 'Yayımlanmadı.']
        ]
      },
      {
        id: 'b6-kapanis', grup: 'Kayıtlar', tur: 'tablo', ad: 'Arşiv kapanış kayıtları: dizinde adı geçen dosyalar',
        aciklama: 'Arşivin dosya kapanış defterinden, Nur’un dizininde adı geçen sekiz dosyanın kapanış satırı.',
        sutunlar: ['Dosya no', 'Ad', 'Kapanış', 'Kapanış raporunu hazırlayan'],
        satirlar: [
          ['2008/0715', 'Pastırma Deposu', 'Şubat 2009', 'Kom. M. Yıldız'],
          ['2011/0909', 'Vapurdaki Yabancı', 'Ekim 2011', 'Kom. Y. Tekin'],
          ['2014/0422', 'Kız Kaçırma', 'Ağustos 2014', 'Kom. Yrd. M. Çetin'],
          ['2014/0611', 'Bakırköy Kuyumcu Hanı', 'Haziran 2015', 'Kom. Yrd. S. Erol'],
          ['2016/0102', 'Kapalı Oda', 'Şubat 2016', 'Kom. B. Özkan'],
          ['2017/0306', 'Hafıza', 'Mayıs 2017', 'Kom. Yrd. T. Aksoy'],
          ['2019/0614', 'Karşı Pencere', 'Temmuz 2019', 'Kom. Yrd. A. Yılmaz'],
          ['2022/0211', 'Yarım Kalan Satranç', 'Şubat 2022', 'Kom. M. Özgür']
        ]
      },
      {
        id: 'b6-pts', grup: 'Kayıtlar', tur: 'tablo', ad: 'Plaka tanıma sistemi: han çevresi (7-8 Nisan)', kilitli: true,
        aciklama: 'Belediyenin sabit plaka okuma kameraları; han karşısındaki kavşağı da kapsar. Okunan plakalar EGM tescil kaydıyla birleştirilmiştir. Büfenin kamerasındaki saatlerle eşitlenmiştir.',
        sutunlar: ['Saat', 'Nokta', 'Plaka', 'Tescil sahibi'],
        satirlar: [
          ['01.43', 'Han karşısı kavşağı (giriş)', '34 EY 4187', 'Sinan Erol (tescil adresi: Ataşehir)'],
          ['02.34', 'Han karşısı kavşağı (çıkış)', '34 EY 4187', 'Sinan Erol (tescil adresi: Ataşehir)'],
          ['—', 'Araç', 'Koyu gri sedan', 'Tescil 2019; başkasına devir kaydı yok']
        ]
      },
      {
        id: 'b6-eslestir', grup: 'Ses kaydı', tur: 'bulmaca', tip: 'eslestir', ad: 'Ekim 2025 kayıt parçaları ve operatör dökümü', kilitli: true,
        aciklama: 'Nur’un telefonu görüşmeleri otomatik kaydeder. Ekim 2025’ten kalan altı kayıt parçasının süresi saniye cinsinden; operatör dökümünde ise aynı ayın aramaları dakika ve saniye olarak yazılı. Her kayıt parçasını, hangi aramaya ait olduğunu bularak eşleştir. Dökümde bir fazla satır var.',
        solBaslik: 'Kayıt parçası', sagBaslik: 'Operatör dökümündeki arama',
        sol: [
          { id: 'p1', t: 'Parça 1 · 94 sn · “Nur Hanım, yarınki çekimi öne alabilir miyiz?”' },
          { id: 'p2', t: 'Parça 2 · 251 sn · “Anne, ilacını içtin mi? Akşama gelirim.”' },
          { id: 'p3', t: 'Parça 3 · 62 sn · “Paketiniz şubede, yarın teslim alabilirsiniz.”' },
          { id: 'p4', t: 'Parça 4 · 192 sn · “Nur Hanım? Rahatsız ediyorum efendim...”' },
          { id: 'p5', t: 'Parça 5 · 138 sn · “Mecra’dan arıyorum; kayıtların lisansı için Emre Bey’le konuştuk, sizi de aramam söylendi.”' },
          { id: 'p6', t: 'Parça 6 · 77 sn · “Hayırdır Nur, sesin kötü geliyor.”' }
        ],
        sag: [
          { id: 'a', t: '2 Ekim 10.12 · kayıtlı: “Emre T.” · 1 dk 34 sn' },
          { id: 'b', t: '3 Ekim 19.02 · kayıtlı: “Annem” · 4 dk 11 sn' },
          { id: 'c', t: '6 Ekim 15.40 · kargo şirketinin kurumsal hattı · 1 dk 02 sn' },
          { id: 'd', t: '9 Ekim 18.42 · 0212 *** 09 31, abone: ankesörlü telefon · 3 dk 12 sn' },
          { id: 'e', t: '14 Ekim 12.20 · 0850 *** ** 20, kurumsal hat · 2 dk 18 sn' },
          { id: 'f', t: '20 Ekim 21.10 · kayıtlı: “Gülay A.” · 1 dk 17 sn' },
          { id: 'g', t: '11 Ekim 09.05 · kayıtsız numara · cevapsız (0 sn)' }
        ],
        dogru: { p1: 'a', p2: 'b', p3: 'c', p4: 'd', p5: 'e', p6: 'f' },
        acar: ['b6-ses'],
        basari: 'Altı parçanın altısı da dökümdeki aramalarla eşleşti. Dördüncü parçanın hattı bir ankesörlü telefon; operatörün kaydı ve parçanın dökümü dosyaya girdi.'
      },
      {
        id: 'b6-ses', grup: 'Ses kaydı', tur: 'rapor', ad: '9 Ekim 2025 telefon kaydı: operatör kaydı ve döküm', kilitli: true,
        alanlar: [['Tarih', '9 Ekim 2025, 18.42'], ['Kaynak', 'Nur Sezer’in telefonu, otomatik arama kaydı; operatör dökümü'], ['Süre', '3 dk 12 sn']],
        metin: [
          'Operatör dökümü: arayan hat 0212 *** 09 31. Abone kaydı: ankesörlü telefon. Kurulu olduğu yer: Emniyet Müdürlüğü binasının karşısı, kaldırım. Arama 18.42’de başlamış, 18.45’te bitmiştir.',
          'ARAYAN (yaşlı, yumuşak, kibar bir erkek sesi): Nur Hanım? Rahatsız ediyorum efendim.',
          'NUR: Buyurun. Kimsiniz?',
          'ARAYAN: Önemi yok efendim. Babanızı severdim. Bir şey söyleyeceğim, bir yere yazın, kayda geçsin. Babanızın çiçekçisini sorun. Kristal Pasajı’nı.',
          'NUR: Hangi çiçekçi? Siz kimsiniz? Alo?',
          'ARAYAN: Gerisini siz bulursunuz. Siz bulmayı bilirsiniz. İyi akşamlar efendim.',
          '[Hat kapandı. Kaydın son saniyesinde, hat kapanmadan hemen önce: ince bir metal sesi, bardak.]'
        ]
      },
      {
        id: 'b6-nur1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Nur Sezer (1)', kisi: 'Nur',
        satirlar: [
          { k: 'C', id: 'nu1a', t: 'Çalınan kayıtlar yalnız eski röportajlar. Beni tehdit eden ya da bana bilgi veren kimse olmadı; ne bir telefon, ne bir mektup.' },
          { k: 'C', id: 'nu1b', t: 'Dün akşam stüdyodan 22.30’da çıktım, kodla kilitledim. Geceyi annemin yanında, Kadıköy’de geçirdim; sabah vapurla geldim.' },
          { k: 'C', id: 'nu1c', t: 'Logodaki karanfil yedi yaşımda babama çizdiğim resimden. Karanfil cinayetleriyle ilgim yok.' },
          { k: 'G', t: 'Telefonunu avucunda kapatıp açıyor.' }
        ]
      },
      {
        id: 'b6-nur2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Nur Sezer (2)', kisi: 'Nur', kilitli: true,
        satirlar: [
          { k: 'C', id: 'nu2a', t: 'Ekim’in ortasında, akşamüstü telefonum çaldı. Yaşlı bir erkek sesi, çok kibar, bana “efendim” diye hitap etti. Kaydı sakladım; finalde kullanacaktım.' },
          { k: 'C', id: 'nu2b', t: '“Babanızın çiçekçisini sorun. Kristal Pasajı’nı” dedi. O gün Kristal Pasajı’nı bilmiyordum; babamın defterini ancak Mart’ta çözdük.' },
          { k: 'C', id: 'nu2c', t: 'Kayıt disklerde değil, yalnız telefonumda. Polise güvenmediğim için ilk ifademde söylemedim; savcı zaten beni Karanfil sanıyor.' }
        ]
      },
      {
        id: 'b6-emre1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Emre Talu (1)', kisi: 'Emre',
        satirlar: [
          { k: 'C', id: 'em1a', t: 'Dün akşam stüdyoya hiç uğramadım. Gün boyu dışarıdaydım, eve gittim.' },
          { k: 'C', id: 'em1b', t: 'Bu arşivin sigortası yok, satışa da konu değil; çalınması bana yalnız zarar verir.' },
          { k: 'C', id: 'em1c', t: 'Programın ham kayıtları değerlidir ama bir platforma satılacak türden değil. Nur onları kimseye vermez.' },
          { k: 'G', t: 'Sakalını sıvazlıyor.' }
        ]
      },
      {
        id: 'b6-emre2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Emre Talu (2)', kisi: 'Emre', kilitli: true,
        satirlar: [
          { k: 'C', id: 'em2a', t: 'Uğradım: 23.40’ta girdim, 23.52’de çıktım. Son üç bölümün master dosyalarını kendi diskime kopyalamak için.' },
          { k: 'C', id: 'em2b', t: 'Mecra’yla ham arşivin lisansı için, Nur’a haber vermeden bir devir görüşmesi yürütüyordum. Çıkışta Beşiktaş’a, bir otelin lobisine gittim; Mecra’dan Burcu Han’la sabaha karşı üçe kadar oradaydık.' },
          { k: 'C', id: 'em2c', t: 'Ham arşive dokunmadım; zaten benim zararıma. Dizinin yedeği bende ama bulutta yalnız Ocak 2025’e kadar var, sonrası yok.' }
        ]
      },
      {
        id: 'b6-komsu1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Cemal Dinç (1)', kisi: 'Cemal',
        satirlar: [
          { k: 'C', id: 'kn1a', t: 'Yedek anahtar kutusu benim odamda, mühürlü. Kimse dokunmadı; mührü her Cuma ben kontrol ederim.' },
          { k: 'C', id: 'kn1b', t: 'O gece on birde yattım, hiçbir ses duymadım.' },
          { k: 'C', id: 'kn1c', t: 'Hana gelip gidenleri bilirim; o gece yabancı kimse girmedi.' },
          { k: 'G', t: 'Tespihini hızlı hızlı çeviriyor.' }
        ]
      },
      {
        id: 'b6-komsu2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Cemal Dinç (2)', kisi: 'Cemal', kilitli: true,
        satirlar: [
          { k: 'C', id: 'kn2a', t: '6 Nisan öğleden sonra bir komiser geldi; “ihbar var, Nur Hanım’ın kapısına bakacağız” dedi. Kimliğini gösterdi, yedek anahtarları istedi. Yirmi beş dakika sonra getirdi. Mührü o zaman kendim yeniden bantladım.' },
          { k: 'C', id: 'kn2b', t: 'Uzun boylu, ince, gri takım elbiseli; durmadan kravatını düzeltiyor, saatine bakıyordu. Kimliğe iyi bakmadım, gözlüğüm yoktu; adını sormadım.' },
          { k: 'C', id: 'kn2c', t: 'O gece iki sularında merdivende ayak sesi duydum; biri iniyordu, bir şey taşıyordu. Anahtarı verdiğim için kimseye söyleyemedim.' }
        ]
      },
      {
        id: 'b6-sinan1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Sinan Erol', kisi: 'Sinan',
        satirlar: [
          { k: 'C', id: 'sn1a', t: 'Dün gece evdeydim, Ataşehir’de. Yalnız yaşıyorum; sabaha kadar çıkmadım.' },
          { k: 'C', id: 'sn1b', t: 'Arabam gece garajdaydı. Karaköy tarafına haftalardır gitmedim.' },
          { k: 'C', id: 'sn1c', t: 'Faili Meçhul’ün hiçbir bölümünde adı geçen bir dosyayla ilgim olmadı; o dosyaların hiçbirinin kapanış raporunu ben hazırlamadım.' },
          { k: 'G', t: 'Kravatını düzeltiyor, saatine bakıyor.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'b6-c1', ifade: 'nu1a', kanit: 'b6-teaser', satir: 'm1', acar: ['b6-nur2', 'b6-eslestir'], sonuc: 'Nur kendisini kimsenin aramadığını söylemişti; kendi yayın hesabındaki duyuruda geçen Ekim’de gelen bir telefonu kaydedip sakladığını yazmış. Nur yeniden ifade verdi; Ekim kaydı dökümleri istendi.' },
      { id: 'b6-c2', ifade: 'em1a', kanit: 'b6-kilit', satir: ['r2', 'r3'], acar: ['b6-emre2', 'b6-pts'], sonuc: 'Emre dün akşam stüdyoya hiç uğramadığını söylemişti; kodlu kilit günlüğü 02 numaralı kodun 23.40’ta açıp 23.52’de kilitlediğini gösteriyor. Emre yeniden ifade verdi; han çevresindeki plaka tanıma kayıtları da istendi.' },
      { id: 'b6-c3', ifade: 'kn1a', kanit: 'b6-olay', satir: 'm2', acar: ['b6-komsu2'], sonuc: 'Cemal yedek anahtar kutusunun mühürlü olduğunu ve kimsenin dokunmadığını söylemişti; olay yeri tutanağında mühür bandının kopuk, üstüne yeni bir bant yapıştırılmış olduğu yazıyor. Cemal yeniden ifade verdi.' },
      { id: 'b6-c4', ifade: 'sn1b', kanit: 'b6-pts', satir: ['r0', 'r1'], acar: [], sonuc: 'Sinan arabasının gece garajda durduğunu, Karaköy’e haftalardır gitmediğini söylemişti; plaka tanıma kayıtlarında 34 EY 4187, yani onun arabası, 01.43’te han karşısına girmiş, 02.34’te çıkmış.' },
      { id: 'b6-c5', ifade: 'sn1c', kanit: 'b6-kapanis', satir: 'r3', acar: [], sonuc: 'Sinan, programın hiçbir bölümünde adı geçen dosyanın kapanış raporunu hazırlamadığını söylemişti; kapanış defterinde 2014/0611 Bakırköy Kuyumcu Hanı’nın raporunu hazırlayan “Kom. Yrd. S. Erol”.' }
    ],
    rapor: {
      sorular: [
        {
          id: 'katil', soru: 'Stüdyodaki arşivi kim çaldı?',
          secenekler: [
            { id: 'sinan-erol', t: 'Kom. Sinan Erol' },
            { id: 'ana6-yapimci', t: 'Emre Talu' },
            { id: 'ana6-komsu', t: 'Cemal Dinç' },
            { id: 'nur', t: 'Nur Sezer; soygunu kendisi sahneledi' }
          ],
          dogru: 'sinan-erol',
          ret: 'Savcı: “Sokak kamerasındaki sedan kimin? Çalan kapıyı nasıl açtı, o sırada kim başka yerdeydi? Bunları yan yana koymadan isim yazmayın.”'
        },
        {
          id: 'yontem', soru: 'Hırsız stüdyoya nasıl girdi?',
          secenekler: [
            { id: 'yedek', t: 'Hanın yedek anahtarının günler önce kopyalanmış nüshasıyla; kodlu kilit hiç devreye girmedi.' },
            { id: 'kod', t: 'Nur’un kodunu öğrenen biri kodlu kilitten girdi; günlük kayıtları sabaha karşı düzeltildi.' },
            { id: 'emrekod', t: 'Yapımcının 02 numaralı koduyla gece ikide girildi; kilit günlüğünün o satırları sonradan silindi.' },
            { id: 'zor', t: 'Kapı zorlanarak açıldı; kilit olaydan sonra bir çilingirle onarılıp sağlammış gibi gösterildi.' }
          ],
          dogru: 'yedek',
          ret: 'Savcı: “Kodlu kilit günlüğü o saatte bir giriş yazmıyor. Kapı zorlanmamış. Anahtar kutusunun mührüne ve komşunun ikinci ifadesine bakın.”'
        },
        {
          id: 'neden', soru: 'Neden çalındı?',
          secenekler: [
            { id: 'kuyumcu', t: 'Eski bir dosyanın kapanışında bir komiser yardımcısını tarif eden ham röportajı yok etmek için.' },
            { id: 'telefon', t: 'Sunucunun Ekim’de aldığı gizemli telefonun kaydını, diskleri alarak ele geçirmek için.' },
            { id: 'platform', t: 'Arşivi bir yayın platformuna sattırıp devir bedelini ve sigorta parasını kazanmak için.' },
            { id: 'resmi', t: 'Karanfil ile ilişkilendirilen kayıtları resmî yetkiyle, kimseye haber vermeden toplamak için.' }
          ],
          dogru: 'kuyumcu',
          ret: 'Savcı: “Hırsız neyi aldı, neyi bıraktı? Telefon kaydı disklerde miydi? Dizindeki satırları kapanış tablosuyla yan yana okuyun.”'
        },
        {
          id: 'arama', soru: 'Nur’u Ekim’de arayan nereden aradı?',
          secenekler: [
            { id: 'ankesorlu', t: 'Emniyet binasının karşısındaki ankesörlü telefondan.' },
            { id: 'han', t: 'Yelkenci Han’ın zemin katındaki ortak telefondan.' },
            { id: 'mecra', t: 'Mecra’nın Beşiktaş’taki ofisinin sabit hattından.' },
            { id: 'ev', t: 'Kadıköy’de Nur’un annesinin evindeki sabit telefondan.' }
          ],
          dogru: 'ankesorlu',
          ret: 'Savcı: “Operatör dökümünde arayan hat kime kayıtlı? Kayıt parçalarını dökümdeki aramalarla eşleştirdiniz mi?”'
        }
      ],
      kanit: {
        anahtar: ['b6-pts', 'b6-komsu2', 'b6-ses', 'b6-nur2', 'b6-emre2', 'b6-kilit', 'b6-kamera', 'b6-olay', 'b6-kapanis', 'b6-dizin', 'b6-teaser'],
        agirlar: ['b6-pts', 'b6-komsu2', 'b6-ses', 'b6-nur2', 'b6-teaser', 'b6-kilit', 'b6-olay', 'b6-kapanis'],
        agir: 2
      },
      ekSorular: [
        {
          soru: 'Emre Talu gece stüdyoya uğradığını neden saklamıştı?',
          secenekler: [
            { id: 'mecra', t: 'Nur’a haber vermeden yürüttüğü devir görüşmesini ve master dosyaları kopyalamasını gizlemek için.' },
            { id: 'hirsiz', t: 'Diskleri kendisi aldığı için.' },
            { id: 'kod', t: 'Kodu başkasına verdiğini örtmek için.' },
            { id: 'nur', t: 'Nur’un kendi ifadesiyle çelişmemek için.' }
          ],
          dogru: 'mecra'
        },
        {
          soru: 'Cemal Dinç yedek anahtarı verdiğini neden söylememişti?',
          secenekler: [
            { id: 'korku', t: 'Kimlik gösteren bir polise karşı çıkamamış, sonra da kendini suçlu hissetmişti.' },
            { id: 'para', t: 'Anahtar karşılığında para almıştı.' },
            { id: 'unuttu', t: 'Olayı önemsiz bulup unutmuştu.' },
            { id: 'nur', t: 'Nur’la arası bozuk olduğu için onu zor durumda bırakmak istemişti.' }
          ],
          dogru: 'korku'
        },
        {
          soru: 'Nur Sezer Ekim’deki telefonu ilk ifadesinde neden saklamıştı?',
          secenekler: [
            { id: 'savci', t: 'Savcı onu zaten Karanfil sanıyordu; kaydın polisin eline geçmesinden çekindi.' },
            { id: 'emre', t: 'Aramanın Emre Talu’dan geldiğini sandığı için.' },
            { id: 'silindi', t: 'Kaydın silindiğini düşündüğü için.' },
            { id: 'tehdit', t: 'Arayan kişi onu tehdit ettiği için.' }
          ],
          dogru: 'savci'
        }
      ]
    },
    itiraf: [
      'Dosya 8 Nisan’da kapandı: Faili Meçhul stüdyosundaki ham kayıt arşivini Kom. Sinan Erol çaldı. Hanın yedek anahtarlarını 6 Nisan’da “ihbar var” diyerek yirmi beş dakikalığına ödünç aldı, kopyalattı; 8 Nisan gecesi 01.46’da kendi arabasıyla geldi, 02.31’de çıktı.',
      'Sinan Erol (48) çalmayı kabul etmedi; plaka kaydı ve komşunun tarifi karşısında yalnız avukatını istedi. Çalıntı diskler bulunamadı. Bakırköy Kuyumcu Hanı esnafıyla yapılan röportajın tek kopyası onlarla birlikte gitti; yayımlanmamış, yedeği alınmamıştı. Dosyanın kapanış raporunu 2015’te hazırlayan oydu.',
      'Emre Talu (39), gece stüdyoya master dosyaları kopyalamak için uğradığını söyledi; Mecra’yla Nur’a haber vermeden devir görüşmesi sürüyordu. Cemal Dinç (67) anahtarı ödünç verdiğini anlattı. Savcı Aral, Nur Sezer (46) hakkındaki notu dosyadan çıkardı; Nur Ekim’deki telefonun kaydını savcılığa teslim etti.',
      'Kayıt şöyle: bir ankesörlü telefon, Emniyet Müdürlüğü binasının karşısından; yaşlı, kibar bir ses, “Babanızın çiçekçisini sorun, Kristal Pasajı’nı.” Hat kapanmadan hemen önce, kaydın son saniyesinde, ince bir metal sesi duyuluyor: bir bardağın kenarında.',
      'Akşam masanda daktiloyla yazılmış bir kâğıt vardı: “Defterine şöyle yazmışsın: “{{defter}}” Dogru yoldasın.”'
    ]
  });

  // ---- sorgu profilleri ----
  var B6 = {
    studyo: ['studyo', 'yelkenci', 'kapi', 'kilit', 'anahtar', 'kod', 'mekanik', 'muhur', 'kutu'],
    disk: ['disk', 'nas', 'sunucu', 'arsiv', 'harici', 'ham kayit', 'calindi', 'calinan', 'hirsiz', 'hirsizlik', 'gitmis', 'yedek', 'yedeg', 'bulut'],
    kamera: ['kamera', 'buf', 'sedan', 'plaka', 'arac', 'araba', 'garaj', 'park', 'koyu renk'],
    dizin: ['dizin', 'liste', 'envanter', 'kayit no', 'r 041'],
    kuyumcu: ['kuyumcu', 'bakirkoy', '2014', 'kapanis', 'esnaf', 'roportaj', 'zarf', 'dosya'],
    ekim: ['ekim', 'telefon', 'arayan', 'yasli', 'kibar', 'efendim', 'ankesorlu', 'santral', 'ses kayd'],
    kristal: ['kristal', 'pasaj', 'cicekci', 'cicek', 'haldun', 'babanizin'],
    logo: ['logo', 'karanfil', 'resim', 'pastel', 'cinayet'],
    savci: ['savci', 'aral', 'sahne', 'supheli', 'dosya notu', 'saniyor', 'suphelen'],
    emre: ['emre', 'yapimci', 'ortak', 'talu'],
    nur: ['nur', 'sunucu', 'sezer', 'gazeteci', 'program'],
    cemal: ['cemal', 'komsu', 'dinc', 'kapici', 'yonetici'],
    sinan: ['sinan', 'erol', 'komiser', 'yardimci'],
    mecra: ['mecra', 'platform', 'burcu', 'devir', 'satis', 'sigorta', 'lisans', 'para'],
    podcast: ['podcast', 'faili', 'bolum', 'final', 'yayin'],
    bal: ['bal', 'amir', 'tahsin'],
    hayri: ['hayri', 'arsiv memur', 'cay']
  };
  var B6_KONU = 'o gece, stüdyo, kayıtlar, anahtar, telefon, dizin, kamera, komşular';
  var SERBEST6 = ['Bunu bilmiyorum.', 'O konuda söyleyeceğim bir şey yok.', 'Anlamadım. Başka türlü sorar mısınız?'];

  S.ornekEkle('ana-06', {
    _: [
      { baslik: '7 Nisan gecesi', sorular: ['Stüdyoya en son ne zaman girdin?', 'Çalınan disklerde ne vardı?', { q: 'Kapı kodla mı açıldı?', gerek: { belge: 'b6-kilit' } }] },
      { baslik: 'Kayıtlar', sorular: ['Arşivin yedeği var mıydı?', 'Bu kayıtlar kimin işine yarar?', { q: 'Dizindeki satırlardan hangisi kime dokunur?', gerek: { belge: 'b6-dizin' } }] }
    ],
    'sinan-erol': [{ baslik: 'Sinan', sorular: ['Faili Meçhul’ü dinler misin?', 'Arabanı gece nerede tutarsın?', { q: 'Bakırköy Kuyumcu Hanı dosyasını hatırlıyor musun?', gerek: { belge: 'b6-kapanis' } }] }],
    'ana6-yapimci': [{ baslik: 'Emre', sorular: ['Nur’la ortaklığınız nasıl?', 'Ham kayıtların bir değeri var mı?', { q: 'Kapı kodunu kimler biliyor?', gerek: { belge: 'b6-kilit' } }] }],
    'ana6-komsu': [{ baslik: 'Cemal', sorular: ['Hanın anahtarlarını kim ister, kim alır?', 'Gece han kapısı kilitli mi olur?', { q: 'Kutunun mührünü ne zaman bantladın?', gerek: { belge: 'b6-olay' } }] }],
    nur: [{ baslik: 'Nur', sorular: ['Kayıtların içinde ne vardı?', 'Gözaltı ve Karanfil sorusu seni nasıl etkiledi?', { q: 'Telefon kaydı kimin elinde olabilir?', gerek: { celiski: 'b6-c1' } }] }]
  });

  S.ekle('ana-06/sinan-erol', {
    ad: 'Sinan', konuAdlari: B6_KONU, serbest: SERBEST6,
    agirlar: ['b6-pts', 'b6-kapanis', 'b6-komsu2', 'b6-kamera', 'b6-dizin'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Sinan Erol. Kırk sekiz yaşında bir komiserim. Komiser Bal’ın yardımcısıyım.' },
      { id: 'aksam', k: k(K.aksam, ['7 nisan', 'dun gece', 'o gece', 'evde']), ifade: { id: 'sn1a', t: 'Dün gece evdeydim, Ataşehir’de; sabaha kadar çıkmadım.' }, c: 'Evdeydim. Ataşehir’de, yalnız yaşıyorum; kimse doğrulayamaz ama hiçbir yere çıkmadım.' },
      {
        id: 'arac', w: 2.5, k: k(B6.kamera, ['karakoy', 'arabani', 'arabanin', 'arabayi']), ifade: function (x) { return (x.goster('b6-pts') || x.celiski('b6-c4')) ? null : { id: 'sn1b', t: 'Arabam gece garajdaydı; Karaköy tarafına haftalardır gitmedim.' }; },
        c: function (x) {
          if (x.goster('b6-pts') || x.celiski('b6-c4')) return 'Plaka benim, evet. [Gözlem: Kravatını gevşetiyor.] Arabamı yanımda taşıyan tek kişi benim; ama bunu kimin kullandığı başka mesele, kopya plaka diye bir şey vardır.';
          if (x.goster('b6-kamera')) return 'Kamerada koyu renk bir sedan. Her ikinci araç koyu renk sedan. Plakanın yarısı bile okunmuyor.';
          return 'Arabam gece garajdaydı. Karaköy tarafına haftalardır gitmedim.';
        }
      },
      { id: 'studyo', w: 1.6, k: B6.studyo, c: function (x) { return x.celiski('b6-c3') ? 'Han yöneticisinin anahtarı... Bana ne anlatıyorsunuz? Ben o hana bir kez bile girmedim. [Gözlem: Boynunu ovuşturuyor.]' : 'O stüdyonun kapısını bilmem. Han mı, kod mu, kilit mi; benim işim değil.'; } },
      {
        id: 'kuyumcu', w: 2, k: B6.kuyumcu, ifade: function (x) { return (x.goster('b6-kapanis') || x.celiski('b6-c5')) ? null : { id: 'sn1c', t: 'Faili Meçhul’ün hiçbir bölümünde adı geçen dosyanın kapanış raporunu ben hazırlamadım.' }; },
        c: function (x) {
          if (x.goster('b6-kapanis') || x.celiski('b6-c5')) return 'Kuyumcu Hanı’nın kapanışını ben yazdım, evet. Delil yetmiyordu; her kapanış raporu bir imzadır, her imza bir suç değildir. [Gözlem: Saatine bakıyor.]';
          return 'Faili Meçhul’ün hiçbir bölümünde adı geçen bir dosyayla ilgim olmadı. O dosyaların kapanış raporunu ben hazırlamadım.';
        }
      },
      { id: 'dizin', k: B6.dizin, c: function (x) { return x.goster('b6-dizin') ? 'Bir kayıt listesi. Kimin hangi satıra bakacağı belli değil, Savcı hanım iki satır arası kurar. Ben satır okumam.' : 'Hangi dizin? Ben görmedim.'; } },
      { id: 'ekim', w: 1.4, k: B6.ekim, c: function (x) { return (x.goster('b6-ses') || x.goster('b6-teaser')) ? 'O telefon... Kadının programda söylediği ses mi? Dinlemek isterdim, evet; ama merak ile hırsızlık aynı şey değildir.' : 'Hangi telefon? Anlamadım.'; } },
      { id: 'disk', w: 1.4, k: B6.disk, c: 'Disklerin kimde olduğunu bilmiyorum. On bir yıllık ses kaydını kim ne yapsın, onu da bilmiyorum.' },
      { id: 'nur', w: 1.4, k: B6.nur, c: 'Nur Sezer’i televizyondan tanırım. Komiser Bal’a yazı yazan, polise güvenmeyen bir kadın. Onu kimse sevmez, o da bunu bilir.' },
      { id: 'emre', w: 1.4, k: B6.emre, c: 'Yapımcısını bilmem. Ortaklık kavgaları genelde bir kapıdan çıkar, bir kapıdan girer.' },
      { id: 'komsu', w: 1.4, k: B6.cemal, c: 'Hanın bekçisi mi? Ne bileyim, emekli bir matbaacı derler. Onunla konuşmadım.' },
      { id: 'bal', w: 1.4, k: B6.bal, c: 'Komiser Bal’ın yardımcısıyım. Savcı Hanım’ın Nur Sezer hakkındaki notunu duydum; Komiser ona çok kızdı.' },
      { id: 'savci', k: B6.savci, c: 'Savcı Hanım her şeyi üç biçimde okur. İnsan bazen bir biçimde okunmak ister.' },
      { id: 'podcast', k: B6.podcast, c: 'Programı bilirim, adı kulağıma gelir. Dinleyecek vaktim olmadı.' },
      { id: 'kristal', k: B6.kristal, c: 'Kristal Pasajı eski bir dosya. Karaca’dan beri herkes ağzına alıyor, ben almıyorum.' },
      { id: 'logo', k: B6.logo, c: 'Kırmızı karanfil, dosyadan dosyaya. Kimi saat kurar, kimi çiçek. Ben ikisini de sevmem.' },
      { id: 'mecra', k: B6.mecra, c: 'Platform, devir, sigorta, bunlar benim alanım değil. Parayı soran, paraya bakar.' },
      { id: 'rusvet', k: ['rusvet', 'zarf al', 'para aldin', 'ceplik', 'hediye', 'kapanis bedeli'], c: 'Rüşvet mi? İsim verin, tarih verin, makbuz verin. Boş laf ile komiser itham edilmez.' },
      { id: 'hayri', k: B6.hayri, c: 'Hayri Efendi çayı iyi demler, kayıtları iyi tutar. Fazlasını bilmem.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Ortakların arasına bakın. Bu tür işler hep ortaklar arasında biter.' },
      {
        id: 'katil', k: k(K.katil, ['sen mi caldin', 'sen caldin', 'sen girdin', 'sen mi girdin', 'sen mi aldin', 'sen aldin', 'sen mi cikardin']), c: function (x) {
          return itiraf(x, 3, [
            'Çaldığımı kimse kanıtlayamaz. Plakayı gördüm, görmedim demedim; yalnız ben değildim demek istedim. [Gözlem: Gözlerini kaçırıyor.]',
            'Hana gittim, doğru. Bir anahtar istedim, komşu verdi; bir şey almadım. Alınan şeyi bilmiyorum. [Gözlem: Sol dizini hızlı hızlı sallıyor.]',
            'Orada olduğumu inkâr etmiyorum. Gerisini avukatımla konuşurum. [Gözlem: Ayağa kalkıp sandalyeyi itiyor.]'
          ], 'Beni mi suçluyorsunuz? Kanıt getirin; kamera yarım plakadan fazlasını söylemiyor.');
        }
      },
      { id: 'sebep', w: 2, k: ['neden caldin', 'niye caldin', 'neden aldin', 'neden girdin', 'ne istedin', 'ne ariyordun', 'sebebi', 'amacin'], c: function (x) { return x.celiski('b6-c5') ? 'Neden? Neden diye sormayın. Her kapanışın bir şahidi olur; şahidin sesini kimse sevmez.' : 'Neden için önce ortada bir iş olması lazım.'; } },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Karaköy’e gitmediğimi söylemiştim. Başka bir şey saklamadım.' : 'Yalan söylemiyorum.'; } }
    ],
    devam: { aksam: true, arac: true, kuyumcu: true, katil: true },
    belge: {
      'b6-pts': 'Plaka tanıma. [Gözlem: Kâğıdı iki parmağıyla tutup uzak tutuyor.] Plakanın benim olması, sürücünün ben olduğum anlamına gelmez.',
      'b6-kapanis': 'Kapanış defteri. Bir imza. [Gözlem: Kravatını düzeltiyor.] İki bin on beşte yazmış olabilirim.',
      'b6-komsu2': 'Gözlüksüz bir adamın hatıraları. Kravat düzeltmek meslekî alışkanlık.',
      'b6-kamera': 'Karanlık, grenli. Böyle bir görüntüyle hiç kimseyi suçlayamazsınız.',
      'b6-dizin': 'Bir dizin. Bana ne söylüyor?',
      _: 'Bu belgenin bana bir faydası yok.'
    }
  });

  S.ekle('ana-06/ana6-yapimci', {
    ad: 'Emre', konuAdlari: B6_KONU, serbest: SERBEST6,
    agirlar: ['b6-kilit', 'b6-emre2', 'b6-kamera', 'b6-pts'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Emre Talu. Otuz dokuz yaşındayım, Faili Meçhul’ün yapımcısıyım. Stüdyoda yüzde kırk benim, yüzde altmış Nur’un.' },
      {
        id: 'aksam', w: 2, k: k(K.aksam, ['7 nisan', 'dun aksam', 'studyoya ugra']), ifade: function (x) { return (x.goster('b6-kilit') || x.celiski('b6-c2')) ? null : { id: 'em1a', t: 'Dün akşam stüdyoya hiç uğramadım; gün boyu dışarıdaydım, eve gittim.' }; },
        c: function (x) {
          if (x.goster('b6-kilit') || x.celiski('b6-c2')) return 'Uğradım, doğru. 23.40’ta girdim, 23.52’de çıktım. Master dosyaları kendi diskime kopyaladım. [Gözlem: Sakalını sıvazlıyor.]';
          return 'Dün akşam stüdyoya hiç uğramadım. Gün boyu dışarıdaydım, eve gittim.';
        }
      },
      { id: 'studyo', w: 1.6, k: B6.studyo, c: function (x) { return x.goster('b6-kilit') ? 'Kod benim, 02. Nur’unki 01. Anahtar da var, yedeği hanın kapıcısında. Gece giren kodla girmiş olsa günlükte olurdu; yok.' : 'Kodlu bir kilit var, bir de anahtar. Kimin kodu kimde, onu Nur bilir.'; } },
      { id: 'master', w: 1.6, k: ['master', 'kopya', 'kopyala', 'diskine', 'son uc bolum', 'dosya al'], c: function (x) { return (x.goster('b6-kilit') || x.celiski('b6-c2')) ? 'Son üç bölümün master dosyalarını kendi diskime kopyaladım. Nur’a söylemedim; yarın söyleyecektim. Yedek de bir güvencedir. [Gözlem: Gözlerini kısıyor.]' : 'Master dosyalar Nur’un bilgisayarında durur. Kopyası ne için?'; } },
      {
        id: 'mecra', w: 1.6, k: ['mecra', 'platform', 'burcu', 'devir', 'lisans', 'gorusme'],
        c: function (x) { return (x.goster('b6-kilit') || x.celiski('b6-c2')) ? 'Mecra’yla görüştüm: ham arşivin lisansı için, Nur’a haber vermeden. Beşiktaş’ta bir otelin lobisinde sabaha kadar. Çalınması işimi bitirdi; arşivi satamam artık.' : 'Mecra büyük bir yayın platformu. Sektörde herkes herkesle tanışır; ötesini sormayın.'; }
      },
      { id: 'sigorta', w: 1.6, k: ['sigorta', 'tazminat', 'para', 'zarar', 'prim'], ifade: { id: 'em1b', t: 'Bu arşivin sigortası yok, satışa da konu değil; çalınması bana yalnız zarar verir.' }, c: 'Bu arşivin sigortası yok, satışa da konu değil. Çalınması bana yalnız zarar verir.' },
      { id: 'tanik', k: ['kimse gordu', 'kim gordu', 'tanik', 'dogrulayan', 'dogrula', 'kimle'], c: function (x) { return (x.goster('b6-kilit') || x.celiski('b6-c2')) ? 'Gördüler: otel lobisinde güvenlik, Burcu Han, kamera. Taksi şoförünü de bulursunuz, uygulamadan.' : 'Eve gittim, tek başıma.'; } },
      { id: 'kamera', w: 1.4, k: B6.kamera, c: function (x) { return x.goster('b6-kamera') ? 'Kamera beni 23.38’de görmüş, 23.54’te çıkarken. Orada sedan olmadığını biliyorum; ben yayayım, taksiyle gittim.' : 'Büfenin kamerası bir şey çekmiş mi? Bilmiyordum.'; } },
      { id: 'otel', k: ['otel', 'beşiktas', 'besiktas', 'burcu', 'taksi', 'sabaha kadar', 'lobi'], c: function (x) { return (x.goster('b6-kilit') || x.celiski('b6-c2')) ? 'Otelin adını yazayım: otel lobisinde Burcu Han’la sabaha karşı üçe kadar kaldık; kamerası var, kayıtlarına bakabilirsiniz.' : 'Gece nerede olduğumu söyledim; eve gittim.'; } },
      { id: 'disk', w: 1.4, k: B6.disk, ifade: { id: 'em1c', t: 'Ham kayıtlar bir platforma satılacak türden değil; Nur onları kimseye vermez.' }, c: 'On bir yıllık ham ses. Nur’un hayatı. Bir kısmı bulutta olmalıydı, ama bulut Ocak 2025’te durmuş; sonrasını yedeklemedik.' },
      { id: 'dizin', k: B6.dizin, c: function (x) { return x.goster('b6-dizin') ? 'Dizin yedeği bende de var. Ham kayıtlar yok: yalnız başlıklar. Kuyumcu Hanı kaydının kopyası yok; o Mart 2025’te Bakırköy’de çekildi, buluta çıkmadı.' : 'Dizin Nur’un bilgisayarında durur.'; } },
      { id: 'kuyumcu', w: 1.4, k: B6.kuyumcu, c: 'Bakırköy esnafının kaydını hatırlıyorum; Nur yayımlamak istemedi. “Adı yok, yüzü var, yeterli değil” dedi.' },
      { id: 'nur', w: 1.4, k: B6.nur, c: 'Nur zordur ama dürüsttür. Ona hiç yalan söylemedim, diyemem; ama zarar vermedim.' },
      { id: 'komsu', w: 1.4, k: B6.cemal, c: 'Cemal Amca iyi adam, hanın yöneticisi. Yedek anahtarlar ondadır.' },
      { id: 'sinan', w: 1.4, k: B6.sinan, c: function (x) { return (x.goster('b6-kapanis') || x.celiski('b6-c5')) ? 'Komiser Erol Nisan’ın başında stüdyoyu aradı; ham kayıtlara resmen ihtiyaçları olduğunu söyledi. Hangi kayıt dediğini bilmiyorum, Nur reddetti.' : 'Komiser Erol mu? Adını duydum, tanımam.'; } },
      { id: 'savci', k: B6.savci, c: 'Savcı Hanım Nur’u Karanfil mi sandı? Nur karınca bile incitmez.' },
      { id: 'ekim', k: B6.ekim, c: function (x) { return x.goster('b6-teaser') ? 'Ekim’deki telefondan haberim yok. Nur final için sakladığını söyledi, nedir bilmem.' : 'Hangi telefon?'; } },
      { id: 'podcast', k: B6.podcast, c: 'Programı ben kurdum, Nur anlatır. Fikir benim, sesi onun.' },
      { id: 'logo', k: B6.logo, c: 'Logo Nur’un yedi yaşında çizdiği resim. Karanfil. Biz programı o yüzden ne yapacağımızı bilerek açtık.' },
      { id: 'hayri', k: B6.hayri, c: 'Arşivin memuru mu? Hiç görmedim.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Polis ya da polis kadar kapı açan biri. Kapıyı zorlamadan açıyor.' },
      { id: 'katil', k: k(K.katil, ['sen mi caldin', 'sen caldin', 'sen mi aldin', 'sen mi girdin']), c: 'Ben mi? Ben o arşivi hiç göremedim. Çaldıysam neden gece gelip master dosyalarını kopyalayayım?' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Stüdyoya uğradığımı saklamıştım. Başka bir şey saklamadım.' : 'Yalan söylemiyorum.'; } }
    ],
    devam: { aksam: true, mecra: true, master: true },
    belge: {
      'b6-kilit': 'Kodlu kilit günlüğü. [Gözlem: Gözlerini kapatıyor.] 23.40, 23.52. Doğru.',
      'b6-kamera': 'Kamera beni yaya gösteriyor; sedanda başkası var.',
      'b6-pts': 'O plaka benim değil. [Gözlem: Rahatlayarak geriye yaslanıyor.]',
      'b6-emre2': 'Benim sözlerim.',
      'b6-dizin': 'Kendi şirketimin dizini.',
      _: 'Bu belgeyle bir işim yok.'
    }
  });

  S.ekle('ana-06/ana6-komsu', {
    ad: 'Cemal', konuAdlari: B6_KONU, serbest: ['Bilmem evladım.', 'Gözlüğüm yok, görmedim.', 'Anlamadım, bir daha söyler misin?'],
    agirlar: ['b6-olay', 'b6-komsu2', 'b6-kamera', 'b6-kilit'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Cemal Dinç. Altmış yedi yaşındayım, emekli matbaacıyım. Yelkenci Han’ın zemin katında otururum; kapıcılık, yöneticilik, ne iş çıkarsa.' },
      { id: 'aksam', k: k(K.aksam, ['7 nisan', 'o gece', 'dun gece', 'uyudun']), ifade: { id: 'kn1b', t: 'O gece on birde yattım, hiçbir ses duymadım.' }, c: function (x) { return (x.goster('b6-komsu2') || x.celiski('b6-c3')) ? 'On birde yattım, doğru; ama iki sularında merdivende bir ayak sesi duydum. Biri iniyordu, bir şey taşıyordu. [Gözlem: Tespihi elinden düşüyor.]' : 'O gece on birde yattım, hiçbir ses duymadım. Kulağım da iyi duymaz.'; } },
      {
        id: 'anahtar', w: 2, k: B6.studyo, ifade: function (x) { return (x.goster('b6-olay') || x.celiski('b6-c3')) ? null : { id: 'kn1a', t: 'Yedek anahtar kutusu mühürlü; kimse dokunmadı, mührü her Cuma ben kontrol ederim.' }; },
        c: function (x) {
          if (x.goster('b6-olay') || x.celiski('b6-c3')) return 'Verdim. 6 Nisan’da bir komiser geldi, “ihbar var” dedi, kimliğini gösterdi. Yirmi beş dakika sonra getirdi; mührü ben yeniden bantladım. Söyleyemedim, evladım. [Gözlem: Gözlerini siliyor.]';
          return 'Yedek anahtar kutusu benim odamda, mühürlü. Kimse dokunmadı; mührü her Cuma ben kontrol ederim.';
        }
      },
      { id: 'polis', w: 1.8, k: ['polis', 'komiser', 'kimlik', 'ihbar', 'emniyet', 'gelen', 'gri takim', 'tarif', 'kravat', 'kimdi'], c: function (x) { return (x.goster('b6-komsu2') || x.celiski('b6-c3')) ? 'Uzun boylu, ince, gri takım elbiseli. Kravatını düzeltip duruyor, saatine bakıyordu. Adını sormadım, kimliği de okuyamadım; gözlüğüm cebimdeydi.' : 'Bu hana polis gelmedi, ben bilmem.'; } },
      { id: 'sakla', w: 1.6, k: ['soylemedin', 'sakladin', 'neden soyle', 'neden saklad', 'niye soyle'], c: function (x) { return (x.goster('b6-komsu2') || x.celiski('b6-c3')) ? 'Korktum evladım. Kimlik gösteren bir polise “hayır” denir mi? Sonra bir şey çıkınca anahtarı veren ben olurum. Utandım. [Gözlem: Gözlerini kaçırıyor.]' : 'Neyi söylemedim? Her şeyi söyledim.'; } },
      { id: 'ses', w: 1.4, k: ['ses', 'ayak', 'merdiven', 'gurultu', 'indi', 'cikti'], c: function (x) { return (x.goster('b6-komsu2') || x.celiski('b6-c3')) ? 'Saat iki sularında. Biri iniyordu, bir çanta ya da kutu taşıyordu. Aşağıdan kapı sesi geldi; han kapısı gıcırdar.' : 'Gece ses duymam, kulağım ağırdır.'; } },
      { id: 'yabanci', ifade: { id: 'kn1c', t: 'Hana gelip gidenleri bilirim; o gece yabancı kimse girmedi.' }, k: ['yabanci', 'giren', 'giren cikan', 'gelip giden', 'ziyaretci'], c: 'Hana gelip gidenleri bilirim. O gece yabancı kimse girmedi; ben görmedim.' },
      { id: 'muhur', w: 1.4, k: ['muhur', 'bant', 'kopuk', 'bantladim', 'kutu'], c: function (x) { return x.goster('b6-olay') ? 'Mühür bandı kopmuştu, evet. Ben yeni bir bant yapıştırdım. Eski bantım bitmişti, ne bulduysam.' : 'Mühür? Her Cuma bakarım.'; } },
      { id: 'han', k: ['han', 'yelkenci', 'kat', 'kapi', 'kira'], c: 'Han yüz yıllık. Zemin katta ben, birinci kat bir tekstilci, ikincide stüdyo ve bir avukat. Kapı sürgülüdür, anahtar bende ve kutuda.' },
      { id: 'nur', w: 1.4, k: B6.nur, c: 'Nur kızım iyi komşudur; geceleri geç çalışır, bazen çay ister. Babası gazeteciymiş.' },
      { id: 'emre', w: 1.4, k: B6.emre, c: 'Emre Bey sakallı delikanlı. Kodu ona vermiş Nur Hanım. Bazen geç gelir, hep çabuk gider.' },
      { id: 'sinan', w: 1.4, k: B6.sinan, c: 'Hangi komiser? Bir tane geldi, adını bilmem.' },
      { id: 'matbaa', k: ['matbaa', 'meslek', 'emekli', 'gecmis', 'eski is'], c: 'Kırk yıl matbaada kurşun dizdim. Bu yüzden gözlüğüm yoktur, çıplak gözle okurdum; şimdi yaşlandım.' },
      { id: 'disk', k: B6.disk, c: 'Nur Hanım’ın kayıtları, evet, duydum. Üç dört çanta dolusu şey, derler.' },
      { id: 'kamera', k: B6.kamera, c: function (x) { return x.goster('b6-kamera') ? 'Büfeci Kasım’ın kamerası. Sokakta kameralar çoğaldı ama hanın içinde yok, ben istemedim.' : 'Büfeci kamera taktırmıştı; ne çektiğini bilmem.'; } },
      { id: 'savci', k: B6.savci, c: 'Savcı Hanım mı? Beni dinlediler, tanık dediler. Tanıklık nedir, bilmem.' },
      { id: 'logo', k: B6.logo, c: 'Karanfil mi? Annem çiçekçiydi. Ben çiçek sevmem, kâğıt severim.' },
      { id: 'hayri', k: B6.hayri, c: 'Hayri kim? Tanımadım.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Ben kimseyi suçlamam evladım. Kapıyı bilen biri, belli.' },
      { id: 'katil', k: k(K.katil, ['sen mi aldin', 'sen mi caldin', 'sen caldin', 'sen mi girdin']), c: function (x) { return x.agir() >= 3 ? 'Ben hiçbir şey almadım. Yalnız anahtarı verdim, kimse bana inanmasın diye söylemedim. [Gözlem: Başını eğiyor.]' : 'Ben mi? Kırk yıl kâğıt kokusuyla yaşadım, çalmam.'; } },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Anahtarı verdiğimi saklamıştım. Başka bir şey saklamadım.' : 'Yalan söylemem evladım.'; } }
    ],
    devam: { aksam: true, anahtar: true, polis: true },
    belge: {
      'b6-olay': 'Mührün kopuk olduğunu yazmışlar. [Gözlem: Tespihini sıkıyor.] Doğru yazmışlar.',
      'b6-komsu2': 'Benim sözlerim. Ben söyledim.',
      'b6-kamera': 'Büfecinin kamerası. İyi ki varmış.',
      'b6-kilit': 'Kodlu kilit benim değil, ben kodu bilmem.',
      _: 'Gözlüğümü getirmedim, okuyamam.'
    }
  });

  S.ekle('ana-06/nur', {
    ad: 'Nur', konuAdlari: B6_KONU, serbest: SERBEST6,
    agirlar: ['b6-teaser', 'b6-nur2', 'b6-ses', 'b6-dizin', 'b6-savcilik'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Nur Sezer. Kırk altı yaşındayım. Faili Meçhul’ü yapıyorum; kapanmış dosyaları kayıt cihazıyla açıyorum.' },
      { id: 'aksam', k: k(K.aksam, ['7 nisan', 'dun aksam', 'annem', 'kadikoy', 'sabah ne zaman', 'sabah geldin']), ifade: { id: 'nu1b', t: 'Dün akşam stüdyodan 22.30’da çıktım, kodla kilitledim; geceyi annemin yanında geçirdim.' }, c: 'Stüdyodan 22.30’da çıktım, kodla kilitledim. Gece annemin yanında, Kadıköy’de kaldım. Sabah vapurla geldim, 09.08’de han kapısındaydım.' },
      {
        id: 'ekim', w: 2, k: k(B6.ekim, ['=ses', 'sesi', 'sesini']), ifade: function (x) { return (x.goster('b6-teaser') || x.celiski('b6-c1')) ? null : { id: 'nu1a', t: 'Beni tehdit eden ya da bana bilgi veren kimse olmadı; ne bir telefon, ne bir mektup.' }; },
        c: function (x) {
          if (x.goster('b6-teaser') || x.celiski('b6-c1')) return 'Evet, Ekim’de bir telefon aldım. Yaşlı bir erkek sesi, çok kibar, bana “efendim” dedi. Kaydı sakladım. [Gözlem: Telefonu masaya bırakıyor.]';
          return 'Beni tehdit eden ya da bana bilgi veren kimse olmadı. Ne bir telefon, ne bir mektup.';
        }
      },
      { id: 'cumle', w: 1.6, k: ['ne dedi', 'cumle', 'soyledi', 'ne soyle', 'tam olarak'], c: function (x) { return (x.goster('b6-nur2') || x.celiski('b6-c1')) ? '“Babanızın çiçekçisini sorun. Kristal Pasajı’nı.” O kadar. Sonra “gerisini siz bulursunuz” dedi. O günden beri o iki kelime beynimde. [Gözlem: Elleriyle yüzünü kapatıyor.]' : 'Kimse bana bir şey söylemedi.'; } },
      { id: 'kayit', w: 1.4, k: k(B6.disk, ['kayit', 'telefonda', 'dinlet']), c: function (x) { return (x.goster('b6-nur2') || x.celiski('b6-c1')) ? 'Telefondaki kayıt disklerde değil. Telefonumu hep yanımda taşırım; onu yalnız savcılığa vereceğim.' : 'Ham kayıtlar disklerde, sunucuda. On bir yıl. Çalınanın tek değeri benim için duygusal.'; } },
      { id: 'studyo', w: 1.4, k: B6.studyo, c: function (x) { return x.goster('b6-kilit') ? 'Kod bende 01, Emre’de 02. Yedek anahtar hanın kapıcısında. Mekanik anahtar günlüğe yazılmaz; bunu bilmem gerekirdi.' : 'Kodlu kilit, bir de anahtar. Yedek anahtar komşuda, Cemal Amca’da.'; } },
      { id: 'dizin', w: 1.4, k: B6.dizin, c: function (x) { return x.goster('b6-dizin') ? 'Dizin benim. Her kayıtta bir not tutarım; en değerlisi Bakırköy’deki esnafla yaptığım röportaj. Kimseye açmadım, yedeği yok.' : 'Her kaydı dizinler, not düşerim; bilgisayarımda.'; } },
      { id: 'kuyumcu', w: 1.4, k: B6.kuyumcu, c: function (x) { return x.goster('b6-dizin') ? 'Esnaf adamı hatırlıyorum: “Dosya kapanırken zarflı bir komiser yardımcısı geldi” dedi. Adı yoktu, bir de yüzü. Yayımlamadım. Adı, yüzü, tarihi yoktu; kanıt yetmedi.' : 'Bir esnaf röportajı. Hangisini soruyorsunuz?'; } },
      { id: 'baba', w: 1.4, k: ['baba', 'defter', 'haldun', 'defterini'], c: 'Babam Haldun Sezer, gazeteci. Yedi yaşımdayken öldürüldü. Defterini mart ayında çözdük; çiçekçiyi o gösterdi.' },
      { id: 'anne', w: 1.4, k: ['anne', 'annem', 'saadet'], c: 'Annem Saadet seksen iki yaşında, Kadıköy’de. Dün gece yanındaydım; ilaçlarını verdim, erken yattı.' },
      { id: 'emre', w: 1.4, k: B6.emre, c: 'Emre ortağım; şirketi o kurdu, ses benden. Para konusunda baskıcı ama bana zarar verecek biri değil.' },
      { id: 'komsu', w: 1.4, k: B6.cemal, c: 'Cemal Amca. Yıllardır yedek anahtarı onda tutarım; çay getirir bazen. Ona kıyamam.' },
      { id: 'sinan', w: 1.4, k: B6.sinan, c: function (x) { return (x.goster('b6-kapanis') || x.celiski('b6-c5')) ? 'Komiser Sinan Erol, Bal’ın yardımcısı. Nisan’ın başında Emre’yi aramış, ham kayıtları resmen istemiş; reddettik. Yüz yüze hiç görmedim.' : 'Komiser Sinan Erol, Bal’ın yardımcısı. Yüz yüze görmedim.'; } },
      { id: 'bal', w: 1.4, k: B6.bal, c: 'Bal beni 2019’da kapıdan çevirdi. Şimdi bu birimin amiri. İlişkimiz buz gibi.' },
      { id: 'savci', k: B6.savci, c: function (x) { return x.goster('b6-savcilik') ? 'Savcı Hanım beni Karanfil sanıyor. Doğru değil; ama sormaya hakkı var.' : 'Savcı hanım beni Ayvaz davasında gözaltına aldırdı; bir daha bu masada oturuyoruz.'; } },
      { id: 'logo', k: B6.logo, c: 'Logo benim yedi yaşımdaki resmim. Karanfil, babama. Karanfil olduğumu düşünenler babamı da düşünsün.' },
      { id: 'kristal', k: B6.kristal, c: function (x) { return (x.goster('b6-nur2') || x.celiski('b6-c1')) ? 'Kristal Pasajı’nı o telefon söyledikten sonra aradım. Mart’ta babamın defteri açıldı, çiçekçi orada çıktı. Tesadüf değil.' : 'Kristal Pasajı’nı Mart’ta defterden öğrendim.'; } },
      { id: 'mecra', k: B6.mecra, c: 'Mecra’dan bir kadın aradı, ham arşivin lisansını sordu. “Hayır” dedim. Emre’nin bunda parmağı olduğunu o zaman anladım, sormadım.' },
      { id: 'podcast', k: B6.podcast, c: 'Faili Meçhul on bir yıldır çıkıyor. Final mayısta; Ekim’deki sesle birlikte.' },
      { id: 'polis', k: ['polis', 'guven', 'polise', 'emniyet'], c: 'Polise güvenmem. Sizi sevdiğim için değil, mecbur olduğum için konuşuyorum.' },
      { id: 'hayri', k: B6.hayri, c: 'Bodrumdaki memur mu? Çay getirmişti bir gün, o kadar. Adını bile bilmiyorum.' },
      { id: 'sence', w: 0.9, k: K.sence, c: function (x) { return (x.goster('b6-pts') || x.celiski('b6-c2')) ? 'Çalan kapıyı anahtarla açan, beni tanıyan biri. Saatleri okuyun, bir plaka çıkacak.' : 'Kimin neye ihtiyacı olduğuna bakın. Ham kayıtlar bazı insanlar için bir çekmece dolusu sır.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Kendi stüdyoma kendim mi girdim, kendi kayıtlarımı kendim mi çaldım? Bunu yazan savcıya sorun.' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Ekim’deki telefonu saklamıştım. Başka bir şey saklamadım.' : 'Yalan söylemiyorum.'; } }
    ],
    devam: { aksam: true, ekim: true, kuyumcu: true },
    belge: {
      'b6-teaser': 'Kendi yazım. [Gözlem: Gözlerini kapatıp açıyor.] Evet, final duyurusu.',
      'b6-nur2': 'Benim sözlerim. Doğru.',
      'b6-ses': 'Dökümü okuyun... [Gözlem: Boğazı düğümleniyor.] “Bardak.” Kaydın sonunda bir bardak sesi var. Hep onu düşünüyorum.',
      'b6-dizin': 'Dizin. Her satırı hatırlıyorum.',
      'b6-savcilik': 'Savcının notu. Beni Karanfil sanıyor. [Gözlem: Hafifçe gülüyor.]',
      'b6-pts': 'Bu plakayı tanımıyorum.',
      _: 'Bu belgeyi daha önce görmedim.'
    }
  });
})();
