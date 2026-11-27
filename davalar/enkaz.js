/* Dosya: enkaz. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'enkaz', zorluk: 2,
    no: 'Dosya 1999/0812',
    baslik: 'Enkaz',
    yer: 'Sahil Mahallesi, Gölcük, Kocaeli (İstanbul’a devredildi)',
    brifing: [
      '12 Ağustos 1999 Perşembe akşamı Belediye Fen İşleri’nde yapı kontrol teknikeri olan Mümtaz Kılıç (51) eve gelmedi; eşi ertesi sabah kayıp ihbarında bulundu. Beş gün sonra, 17 Ağustos 03.02’de Marmara Depremi Gölcük’ü yerle bir etti. Mümtaz Kılıç’ın cesedi, oturduğu Yıldız Apartmanı’nın enkazından 19 Ağustos’ta çıkarıldı ve “deprem ölüsü” diye kaydedildi.',
      'Kayıp dosyası kapanmak üzereyken Adli Tıp, kayıt listesinde yazanla otopsi bulgularının tutmadığını bildirdi. Aynı apartmanda kırkı aşkın kişi ölmüş, yapı sahibi hakkında taksirle ölüme neden olmaktan dava açılmıştı. Mümtaz Kılıç’ın ölümü bu davanın gölgesinde kaldı; dosya İstanbul’a devredildi, faili meçhul kaldı.',
      'Bir felaketin ortasında, tek bir ölünün tarihini kimse sormadı.'
    ],
    supheliler: [
      { id: 'en-cevdet', ad: 'Cevdet Sönmez', rol: '54, Yıldız Apartmanı’nın müteahhidi ve ev sahibi.' },
      { id: 'en-saziye', ad: 'Şaziye Kılıç', rol: '46, ölenin ayrı yaşadığı eşi.' },
      { id: 'en-yusuf', ad: 'Yusuf Ziya Aydın', rol: '44, belediyede ruhsat memuru; ölenin meslektaşı.' },
      { id: 'en-fikret', ad: 'Fikret Duman', rol: '39, Şaziye’nin kardeşi, taksi şoförü.' }
    ],
    belgeler: [
      {
        id: 'en-kayip', grup: 'Olay yeri', tur: 'rapor', ad: 'Kayıp ihbarı (Gölcük Karakolu)',
        alanlar: [['Tarih', '13 Ağustos 1999 Cuma, 08.30'], ['Başvuran', 'Şaziye Kılıç (eşi)'], ['Konu', 'Mümtaz Kılıç’ın bulunamaması']],
        metin: [
          'Başvuran, kocası Mümtaz Kılıç’ın (51, belediye yapı kontrol teknikeri) 12 Ağustos Perşembe akşamından beri bulunamadığını, işe de gelmediğini bildirdi. Çift 1998’den beri ayrı yaşıyor. Mümtaz Kılıç, Sahil Mahallesi’ndeki Yıldız Apartmanı 3. kat 7 numaralı dairede kiracıdır.',
          'Belediye mesai defterine göre Mümtaz Kılıç 12 Ağustos’ta 17.55’te işten çıkmıştır. Daireye 13 Ağustos 11.30’da gidilmiş, zil çalınmış, cevap alınmamıştır; kapı yalnız çekili olup zorlanmamış, içeri girilmemiştir.',
          'Başvuran, 12 Ağustos akşamı hakkında soruya kısa cevap vermiştir. Kayıt, 17 Ağustos depremi nedeniyle ileri işleme alınamamıştır.'
        ]
      },
      {
        id: 'en-iskan', grup: 'Kayıtlar', tur: 'rapor', ad: 'Yapı kontrol ön raporu, Yıldız Apartmanı',
        alanlar: [['Tarih', '11 Ağustos 1999 Çarşamba'], ['Düzenleyen', 'Mümtaz Kılıç, yapı kontrol teknikeri'], ['Yapı sahibi', 'Cevdet Sönmez']],
        metin: [
          'Sahil Mahallesi’ndeki 5 katlı, 20 daireli Yıldız Apartmanı için yapı kullanma izni (iskân) istenmektedir. Kolon kesitleri ruhsat projesindekinden küçüktür; beton numunelerinde deniz kumu tuzu saptanmıştır; döşemelerde demir sayısı eksiktir.',
          'Haziran ve Temmuz’daki ara kontrollerde “uygundur” görüşü yazdım; bu görüş yetersiz incelemeye dayanıyordu ve geri çekiyorum. İskân verilmemesini, yapının oturulmaması gerektiğini öneririm. Fiilen 11 aile yerleşmiştir.',
          'Not: Bu raporun ardından 7 numaralı daireden çıkacağım. Rapor 13 Ağustos Cuma günü Fen İşleri Müdürlüğü’ne ve Bayındırlık İl Müdürlüğü’ne verilecektir.'
        ]
      },
      {
        id: 'en-kayit', grup: 'Kayıtlar', tur: 'tablo', ad: 'Yıldız Apartmanı ölü kayıt listesi (Afet Koordinasyon)',
        aciklama: 'Deprem sonrası, enkazlardan çıkarılan her cenaze için tutulan liste. Ölüm tarihi ve saati cenazelerin çoğunda tahmini olarak yazılmıştır.',
        sutunlar: ['No', 'Ad', 'Yaş', 'Bulunduğu yer', 'Çıkarılış', 'Giysi', 'Ölüm (kayıt)'],
        satirlar: [
          ['41', 'Hatice Yurt', '67', 'Zemin kat 2, yatak odası', '18.08 16.20', 'Gecelik', '17.08 03.02'],
          ['44', 'Serkan Yurt', '9', 'Zemin kat 2, çocuk odası', '18.08 16.20', 'Pijama', '17.08 03.02'],
          ['52', 'Mümtaz Kılıç', '51', '3. kat 7, salon (yüzükoyun)', '19.08 14.10', 'Gömlek, kravat, pantolon, ayakkabı', '17.08 03.02; teşhis: eşi Şaziye Kılıç'],
          ['53', 'Ayşe Tuna', '33', '3. kat 8, yatak odası', '19.08 15.40', 'Gecelik', '17.08 03.02'],
          ['54', 'Nuri Tuna', '35', '3. kat 8, yatak odası', '19.08 15.40', 'Pijama', '17.08 03.02'],
          ['58', 'Ali Rıza Önal', '71', '4. kat 10, yatak odası', '20.08 09.30', 'Pijama', '17.08 03.02']
        ]
      },
      {
        id: 'en-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Otopsi ön bulguları',
        alanlar: [['Tarih', '23 Ağustos 1999 Pazartesi'], ['Kurum', 'Kocaeli Adli Tıp, Gölcük çadır morgu'], ['Cenaze', 'Kayıt no. 52, Mümtaz Kılıç']],
        metin: [
          'Sol şakağın üstünde 4 santim çapında, yuvarlak, kenarları keskin bir çökme kırığı vardır; kırık parçası içeri itilmiştir. Çevresinde ezilme izi yoktur. Gövdede ve uzuvlarda başka kırık bulunmamıştır.',
          'Burun, ağız boşluğu, soluk borusu ve akciğerlerde çimento ve alçı tozu aranmış, bulunmamıştır.',
          'Vücutta çok sayıda sinek larvası (üçüncü evre, 1,5–1,8 cm) vardır. Karında yeşilleşme belirgindir, deri kaymıştır. Ağustos sıcaklığı 28–34 derece olmuştur.',
          'Midede kısmen sindirilmiş pilav, et ve domates bulunmuştur; mide boşalması yarımdır.',
          'Cenazenin üstünde gömlek, kravat, pantolon, ayakkabı; ceplerinde anahtar ve cüzdan vardır. Bileğinde saat yoktur.'
        ]
      },
      {
        id: 'en-es', grup: 'Olay yeri', tur: 'bulmaca', tip: 'eslestir', ad: 'Otopsi bulguları ne söylüyor?',
        aciklama: 'Adli Tıp uzmanı bulguları sıralamış ama yorumlarını ayrı kâğıda yazmış; kâğıtlar karışmış. Her bulguyu, söylediği şeyle eşleştir. Bir yorum fazla: kayıt listesiyle otopsi arasındaki tuzağı kur.',
        solBaslik: 'Bulgu',
        sagBaslik: 'Bulgunun gösterdiği',
        sol: [
          { id: 'b1', t: 'Akciğerde ve soluk yollarında çimento, alçı tozu yok' },
          { id: 'b2', t: 'Karında yeşilleşme, üçüncü evre larvalar, sıcak hava' },
          { id: 'b3', t: 'Şakakta yuvarlak, keskin kenarlı kırık; çevresinde ezilme yok' },
          { id: 'b4', t: 'Midede kısmen sindirilmiş pilav ve et' }
        ],
        sag: [
          { id: 'a1', t: 'Bina çökerken nefes almıyordu; ölüm çöküşten önce' },
          { id: 'a2', t: 'Ölümden bu yana yaklaşık bir hafta ya da fazlası geçmiş' },
          { id: 'a3', t: 'Dar yüzeyli, yuvarlak uçlu bir aletle tek darbe' },
          { id: 'a4', t: 'Son yemekten bir iki saat sonra ölmüş' },
          { id: 'a5', t: 'Cenaze sonradan başka yerden getirilmiş' }
        ],
        dogru: { b1: 'a1', b2: 'a2', b3: 'a3', b4: 'a4' },
        acar: ['en-uzman'],
        basari: 'Eşleşme tutuyor: nefes almadan çöküşü yaşamış bir ölü, yaklaşık bir haftalık, yemekten hemen sonra, bir aletle vurulmuş. Adli Tıp uzman görüşünü dosyaya ekledi.'
      },
      {
        id: 'en-uzman', grup: 'Olay yeri', tur: 'rapor', ad: 'Adli Tıp uzman görüşü', kilitli: true,
        alanlar: [['Tarih', '30 Ağustos 1999'], ['Kurum', 'Kocaeli Adli Tıp Grup Başkanlığı'], ['Konu', 'Ölüm zamanı ve şekli, kayıt no. 52']],
        metin: [
          'Akciğerlerde ve hava yollarında toz bulunmaması, kişinin bina çökerken nefes almadığını gösterir; ölüm çöküşten önce olmuştur.',
          'Larva evresi, karındaki yeşilleşme ve ortam sıcaklığı, ölümün 17 Ağustos’tan en az yedi on gün önce, yani 12–13 Ağustos’ta olduğunu gösterir; cesedin enkazda geçirdiği iki gün bu süreye dahildir.',
          'Şakaktaki yuvarlak, keskin kenarlı çökme kırığı, dar yüzeyli ve yuvarlak uçlu bir aletle (çekiç benzeri) tek darbeyle oluşmuştur. Düşen kiriş ya da plak yaralarında beklenen geniş ezilme yoktur.',
          'Midenin yarım boşalmış olması ve cenazenin gömlek, kravat, ayakkabılı bulunması, ölümün yemekten bir iki saat sonra, gece yatağa girilmeden önce olduğunu gösterir. En olası aralık 12 Ağustos 22.00–23.30’dur.',
          'Sonuç: Mümtaz Kılıç 12 Ağustos Perşembe gecesi öldürülmüştür; “deprem ölüsü” kaydı yanlıştır. Cesedin sonradan taşındığına dair bulgu yoktur; ölüm yeri, bulunduğu daire olabilir.'
        ]
      },
      {
        id: 'en-lokanta', grup: 'Kayıtlar', tur: 'fis', ad: 'Hacı Mahmut Lokantası adisyonu, 12 Ağustos',
        satirlar: [
          'HACI MAHMUT LOKANTASI, Gölcük çarşı. Adisyon no. 4417, 12 Ağustos 1999.',
          'Masa 5, 2 kişi. Açılış 20.35.',
          '2 kuru fasulye, 1 Adana, 1 cacık, 1 şişe rakı (35 cl), 2 su.',
          'Toplam 4.350.000 TL. Nakit.',
          'Kapanış 22.05. Garson Sedat. Ödeyen: C. Sönmez.'
        ]
      },
      {
        id: 'en-durak', grup: 'Kayıtlar', tur: 'tablo', ad: 'Değirmendere taksi durağı vardiya defteri, 12 Ağustos',
        aciklama: 'Durak başı her aracın çıkışını, güzergâhını ve dönüş saatini deftere yazar. Defter 25 Ağustos’ta jandarmaca alınmıştır.',
        sutunlar: ['Araç', 'Şoför', 'Çıkış', 'Güzergâh', 'Dönüş', 'Not'],
        satirlar: [
          ['04', 'A. Polat', '18.00', 'Karamürsel', '20.10', '—'],
          ['07', 'Fikret Duman', '20.30', 'Değirmendere → Sahil Mah., Yıldız Apartmanı; müşteri hanım, bekleme', '21.55', 'Ücret 4.500.000 TL; hanım Değirmendere’de indi'],
          ['09', 'K. Eren', '21.00', 'Devlet Hastanesi', '21.35', '—']
        ]
      },
      {
        id: 'en-vardiya', grup: 'Kayıtlar', tur: 'tablo', ad: 'Yıldız Apartmanı arama kurtarma gönüllü çizelgesi, 18–19 Ağustos',
        aciklama: 'Enkaz başında çalışanların not defteridir. Gönüllüler kendi adlarını yazar.',
        sutunlar: ['Ad', 'Görev', 'Vardiya', 'Not'],
        satirlar: [
          ['Cevdet Sönmez', 'Yapı sahibi', '17.08 04.30 → 19.08 17.00', 'Kesintisiz; bina planını ekiplere gösterdi'],
          ['Y. Z. Aydın', 'Belediye ruhsat memuru, gönüllü', '18.08 01.30 → 07.30', 'Daire numaralarını ekiplere okudu'],
          ['Şaziye Kılıç', 'Aile', '18.08 → 19.08', 'Kocasını aradığını söyledi, çadır kentte bekledi']
        ]
      },
      {
        id: 'en-komsu1', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Bahriye Çetin (zemin kat komşusu)', kisi: 'Bahriye Çetin',
        satirlar: [
          { k: 'G', t: 'Tanık 63 yaşında, depremde bahçedeki sedirde yattığı için sağ kurtulmuş.' },
          { k: 'C', id: 'en-bh1a', t: 'Perşembe akşamı 19.30 sularında Cevdet Bey’in siyah Mercedes’i apartmanın önüne yanaştı. Cevdet Bey üçüncü kata çıktı, Mümtaz Bey’le sesleri yükseldi; yirmi dakika sonra hışımla inip gitti.' },
          { k: 'C', id: 'en-bh1b', t: 'Ben 21.00’de yattım, o geceden sonrasını görmedim.' },
          { k: 'C', id: 'en-bh1c', t: 'Mümtaz Bey sessiz bir adamdı; çoğu gece çalışırdı, ışığı geç sönerdi.' }
        ]
      },
      {
        id: 'en-cevdet1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Cevdet Sönmez', kisi: 'Cevdet Sönmez',
        satirlar: [
          { k: 'C', id: 'en-cv1a', t: 'Perşembe akşamı Mümtaz’ın evine hiç gitmedim; akşam Yusuf’la lokantada yemek yedik.' },
          { k: 'C', id: 'en-cv1b', t: 'Mümtaz’la aramız işten ibaretti; iskân raporu üzerine hiç konuşmadık.' },
          { k: 'C', id: 'en-cv1c', t: 'Yıldız Apartmanı’nın projesinde ve betonunda kusur yoktu; deprem herkese vurdu.' },
          { k: 'C', id: 'en-cv1d', t: 'Mümtaz’a para teklif etmedim, onu tehdit etmedim.' },
          { k: 'G', t: 'Kol saatine bakıyor; parmağındaki yüzüğü çeviriyor.' }
        ]
      },
      {
        id: 'en-saziye1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Şaziye Kılıç', kisi: 'Şaziye Kılıç',
        satirlar: [
          { k: 'C', id: 'en-sz1a', t: 'Perşembe akşamı Değirmendere’de evdeydim, kızımla televizyon izledik. Mümtaz’la son kez Haziran’da telefonda konuştuk.' },
          { k: 'C', id: 'en-sz1b', t: 'Mümtaz’la ayrı yaşıyorduk ama aramızda kavga yoktu; boşanmayı düşünmüyorduk.' },
          { k: 'C', id: 'en-sz1c', t: 'Cuma sabahı kocamı kayıp diye ben bildirdim, çünkü işine gitmemişti.' },
          { k: 'C', id: 'en-sz1d', t: 'Cesedini enkazda tanıdım; “depremde öldü” dediler, ben de inandım.' },
          { k: 'G', t: 'Mendili avucunda buruşturuyor; sesi çok alçak.' }
        ]
      },
      {
        id: 'en-yusuf1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Yusuf Ziya Aydın', kisi: 'Yusuf Ziya Aydın',
        satirlar: [
          { k: 'C', id: 'en-yu1a', t: 'Mümtaz iyi bir meslektaştı; Perşembe 17.55’ten sonra onu görmedim.' },
          { k: 'C', id: 'en-yu1b', t: 'Perşembe akşamı lokantadan 22.10’da çıkıp yürüyerek eve gittim; belediye aracını o gün hiç kullanmadım.' },
          { k: 'C', id: 'en-yu1c', t: 'Ruhsat ve imza işlerimizde Mümtaz’la sorunumuz yoktu; ortak bir derdimiz de yoktu.' },
          { k: 'C', id: 'en-yu1d', t: 'Deprem gecesi enkaz başına koştum; elimden geleni yaptım.' },
          { k: 'G', t: 'Alnını mendille siliyor; sorulardan önce bir an duruyor.' }
        ]
      },
      {
        id: 'en-fikret1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Fikret Duman', kisi: 'Fikret Duman',
        satirlar: [
          { k: 'C', id: 'en-fk1a', t: 'Perşembe günü taksim arızalıydı, hiç çalışmadım; akşam evde yattım.' },
          { k: 'C', id: 'en-fk1b', t: 'Ablam Şaziye’yle aramız iyi; Mümtaz’ı sevmezdim ama ona kötülük istemedim.' },
          { k: 'C', id: 'en-fk1c', t: 'Mümtaz’a borç vermedim, borcum da yok.' },
          { k: 'G', t: 'Direksiyon tutar gibi ellerini masanın üstünde döndürüyor.' }
        ]
      },
      {
        id: 'en-komsu2', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Bahriye Çetin (2)', kisi: 'Bahriye Çetin', kilitli: true,
        satirlar: [
          { k: 'C', id: 'en-bh2a', t: '22.15’te Karabaş havladı, uyandım. Bahçe kapısına mavi bir belediye kamyoneti yanaşmıştı; kapısında belediye yazısı, plakasının başı 41 B, sonu 71 idi. Şişmanca, şapkalı bir adam indi, çantası vardı, apartmana girdi.' },
          { k: 'C', id: 'en-bh2b', t: '22.55’te aynı adam telaşla çıktı, kamyonet gitti. Gece yarısı üçüncü katta ışık yoktu; Mümtaz Bey ışığını hiç bu kadar erken söndürmezdi.' },
          { k: 'C', id: 'en-bh2c', t: 'Ağustos sonunda Cevdet Bey kapıma geldi: “Gördüğünü unut, davalık olursun” dedi. İlk ifademde bu yüzden 22.15’i söylemedim.' },
          { k: 'G', t: 'Bastonunu iki elle tutuyor; gözleri yerde.' }
        ]
      },
      {
        id: 'en-saziye2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Şaziye Kılıç (2)', kisi: 'Şaziye Kılıç', kilitli: true,
        satirlar: [
          { k: 'C', id: 'en-sz2a', t: 'Perşembe akşamı Fikret’in taksisiyle 20.50’de Yıldız Apartmanı’na vardım. Mümtaz yemek yemişti. Nafaka ve evin satışı için tartıştık; boşanma davası açacaktı.' },
          { k: 'C', id: 'en-sz2b', t: 'Bana “Yarın Valiliğe rapor gidiyor, beni de Yusuf’u da yakacak imzalar var; ona son kez haber verdim, saat onda gelecek, kolon raporlarını birlikte okuyup imzamı geri çekeceğim” dedi. 21.40’ta çıktım, kapıda kimseyi görmedim.' },
          { k: 'C', id: 'en-sz2c', t: 'Polise Yusuf’tan ve nafakadan söz etmedim; kızım için boşanma lekesi istemedim. Cesedi tanıdığımda gömlekliydi, ayakkabılıydı; “uyurken öldü” diyenlere bir şey demedim.' },
          { k: 'G', t: 'Gözlerini kapatıyor; elini ağzına götürüyor.' }
        ]
      },
      {
        id: 'en-arac', grup: 'Kayıtlar', tur: 'tablo', ad: 'Belediye araç çıkış-dönüş defteri, Ağustos 1999', kilitli: true,
        aciklama: 'Belediyenin tek mavi kamyonetinin her çıkışı garaj bekçisi tarafından deftere yazılır; sorumlu kişi imzalar.',
        sutunlar: ['Tarih', 'Araç', 'Çıkış', 'Dönüş', 'Kilometre', 'Sorumlu', 'Görev'],
        satirlar: [
          ['11.08', '41 B 2271 (mavi kamyonet)', '08.10', '16.30', '31.220 → 31.248', 'S. Altın', 'Mezarlık yolu'],
          ['12.08 Perşembe', '41 B 2271 (mavi kamyonet)', '17.40', '23.40', '31.248 → 31.286', 'Y. Z. Aydın', '“Şantiye kontrolü”'],
          ['13.08', '41 B 2271 (mavi kamyonet)', '08.00', '12.15', '31.286 → 31.301', 'S. Altın', 'Fen İşleri evrakı']
        ]
      },
      {
        id: 'en-devir', grup: 'Kayıtlar', tur: 'rapor', ad: 'Başsavcılık devir yazısı',
        alanlar: [['Tarih', '20 Ekim 1999'], ['Kurum', 'Kocaeli Cumhuriyet Başsavcılığı'], ['Konu', 'Mümtaz Kılıç ölümü']],
        metin: [
          'Mümtaz Kılıç’ın ölümü, Adli Tıp raporu uyarınca 12 Ağustos 1999 gecesi gerçekleşmiş sayılmış; fail belirlenememiştir.',
          'Yapı sahibinin İstanbul’da ikamet etmesi ve deprem soruşturmalarının İstanbul’da toplanması nedeniyle evrakın İstanbul’a devrine karar verilmiştir.',
          'Ekler: Ek-1 kayıp ihbarı, Ek-2 ölü kayıt listesi, Ek-4 Adli Tıp uzman görüşü, Ek-5 araç defteri fotokopisi. Ek-3 dosyada yoktur.'
        ]
      }
    ],
    celiskiler: [
      { id: 'en-c1', ifade: 'en-cv1a', kanit: 'en-komsu1', satir: 'en-bh1a', acar: ['en-komsu2', 'en-arac'], sonuc: 'Cevdet Sönmez Perşembe akşamı Mümtaz’ın evine hiç gitmediğini söylemişti; zemin kat komşusu onu 19.30’da üçüncü kata çıkarken, kavga ederken gördüğünü söylüyor. Komşu yeniden dinlendi; belediye araç defteri de istendi.' },
      { id: 'en-c2', ifade: 'en-yu1b', kanit: 'en-arac', satir: 'r1', acar: [], sonuc: 'Yusuf Ziya Aydın belediye aracını o gün hiç kullanmadığını söylemişti; araç defteri aracı 12 Ağustos’ta 17.40–23.40 arasında kendi imzasıyla çıkarıldığını gösteriyor.' },
      { id: 'en-c3', ifade: 'en-sz1a', kanit: 'en-durak', satir: 'r1', acar: ['en-saziye2'], sonuc: 'Şaziye Kılıç Perşembe akşamı evde olduğunu söylemişti; durak defteri onu kardeşinin taksisiyle Yıldız Apartmanı’na götürüldüğünü gösteriyor. Şaziye yeniden sorgulandı.' },
      { id: 'en-c4', ifade: 'en-fk1a', kanit: 'en-durak', satir: 'r1', acar: [], sonuc: 'Fikret Duman Perşembe günü araç arızalı olduğu için çalışmadığını söylemişti; durak defterinde 07 numaralı aracın 20.30–21.55 arasında çıktığı yazılı.' }
    ],
    rapor: {
      katil: {
        soru: 'Mümtaz Kılıç’ı kim öldürdü?',
        secenekler: [
          { id: 'en-cevdet', t: 'Cevdet Sönmez' }, { id: 'en-saziye', t: 'Şaziye Kılıç' }, { id: 'en-yusuf', t: 'Yusuf Ziya Aydın' },
          { id: 'en-fikret', t: 'Fikret Duman' }, { id: 'kimse', t: 'Kimse; deprem öldürdü' }
        ],
        dogru: 'en-yusuf'
      },
      yontem: {
        soru: 'Nasıl?',
        secenekler: [
          { id: 'daire', t: 'Mümtaz 12 Ağustos gecesi kendi dairesinde sert bir cisimle vurularak öldürüldü; ceset kapalı dairede kaldı, depremde “deprem ölüsü” sayıldı.' },
          { id: 'deprem', t: 'Mümtaz deprem sırasında çöken tavanın altında kaldı; şakaktaki kırık düşen kiriş darbesidir, ölüm 17 Ağustos 03.02’dedir.' },
          { id: 'tasidi', t: 'Mümtaz başka bir yerde öldürüldü; ceset depremden sonra enkaza bırakılıp “deprem ölüsü” diye kaydettirildi.' },
          { id: 'kaza', t: 'Mümtaz 12 Ağustos akşamı dairesinde düşüp başını çarptı; yardım edecek kimse olmadığı için öldü, olay kazadır.' }
        ],
        dogru: 'daire'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'imza', t: 'Kendi imzasının da bulunduğu hatalı raporlar, ertesi gün resmî makamlara gidecek bir raporla ortaya çıkacaktı.' },
          { id: 'rusvet', t: 'İskân için sunulan rüşvet teklifi reddedildi; reddeden memur sustursun diye yok edilmek istendi.' },
          { id: 'nafaka', t: 'Boşanma ve nafaka kavgası büyüdü; dairede başlayan tartışma bir ölümle sonuçlandı.' },
          { id: 'borc', t: 'Memurun verdiği borç geri istendi, ödenemeyince ağır bir kavga çıktı ve darbe indirildi.' }
        ],
        dogru: 'imza'
      },
      kanit: {
        anahtar: ['en-kayip', 'en-iskan', 'en-kayit', 'en-otopsi', 'en-uzman', 'en-lokanta', 'en-durak', 'en-vardiya', 'en-komsu1', 'en-komsu2', 'en-cevdet1', 'en-saziye1', 'en-yusuf1', 'en-fikret1', 'en-saziye2', 'en-arac', 'en-devir'],
        agirlar: ['en-uzman', 'en-komsu2', 'en-arac', 'en-saziye2', 'en-komsu1', 'en-durak'],
        agir: 3
      }
    },
    iz: {
      belge: 'en-devir', satir: 'm2',
      bulundu: 'Eklerde Ek-1, Ek-2, Ek-4 ve Ek-5 sayılıyor; Ek-3 yok. Ek-2 ile Ek-4’ün arasında kurumuş bir karanfil yaprağı. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: Ek-3, belediyenin yapı kullanma izni defterinden suretti; 2003’te yapı denetim şirketi kuran eski ruhsat memurunun işine yaradı. Sayfa ekim 2003’te çıkarıldı.',
      kart: {
        baslik: 'Dosya zimmet kartı: 1999/0812',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '02.11.1999 | giriş | H. Kalın    | -',
          '14.03.2000 | çıkış | H. Kalın    | V.G.',
          '21.03.2000 | iade  | H. Kalın    | V.G.',
          '09.10.2003 | çıkış | H. Kalın    | R.A.',
          '17.02.2004 | iade  | H. Kalın    | R.A.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle.'
      }
    },
    itiraf: [
      'Yusuf Ziya Aydın (71), emekli yapı denetçisi, 2026’da Gölcük Cumhuriyet Başsavcılığı’na kendi yazdığı bir dilekçeyle başvurdu; bir yıl önce karısını kaybetmişti.',
      '“Mümtaz Perşembe akşamı beni aradı: “Saat onda gel, kolon raporlarını birlikte okuyalım, imzamı geri çekeceğim.” Cevdet’le yemek yerken Cevdet’in rüşvetini reddettiğini anlattı bana. Üç binaya birlikte “uygundur” demiştik, parasını Cevdet vermişti. Belediye kamyonetiyle gittim. Dairede tartıştık; raporu yırtmasını istedim, “yarın Valilik” dedi. Masadaki alçı çekici aldım, bir kez vurdum. Salonda kaldı. Kapıyı çekip çıktım.',
      'Beş gün sonra deprem oldu. İlk gece enkaz başına koştum, üçüncü kata kimseyi çıkarmak için değil, ne olduğuna bakmak için. Cesedi “deprem ölüsü” diye yazdıklarında nefes aldım. Yıldız Apartmanı’nda kırk iki kişi öldü; Mümtaz’ın raporunu okusalardı biri bile ölmezdi. Üç ayı uyumadan geçirdim, sonra uyudum.”',
      'Cevdet Sönmez 2011’de, Bahriye Çetin 2004’te öldü. Şaziye Kılıç (73) hâlâ Değirmendere’de, Fikret Duman (66) taksi durağında. Yıldız Apartmanı’nın yeri bugün park.'
    ]
  });

  var AKS = K.aksam.filter(function (w) { return !/dogrula|kanitla|goren|kim gordu/.test(w); });
  var EN = {
    mumtaz: ['mumtaz', 'maktul', 'kocan', 'kocaniz', 'esiniz', 'teknik', 'memur', 'nasil biri', 'iliskin', 'iliskiniz', 'araniz'],
    iskan: ['iskan', 'ruhsat', 'imza', 'kolon', 'beton', 'deniz kumu', 'kontrol', 'yapi kullanma', 'denetim', 'on rapor', 'demir', 'rapor'],
    rusvet: ['rusvet', 'teklif', 'kapatmak', 'susturmak', 'tehdit'],
    yusuf: ['yusuf', 'ziya', 'aydin', 'ruhsat memur', 'meslektas', 'arkadasi'],
    cevdet: ['cevdet', 'sonmez', 'muteahhit', 'mercedes', 'yapi sahibi', 'ev sahibi'],
    saziye: ['saziye', 'karisi', 'dul ', 'ablan', 'ablam', 'esi '],
    fikret: ['fikret', 'duman', 'kardesi', 'kayinbirader', 'enistesi'],
    lokanta: ['lokanta', 'adisyon', 'yemek', 'raki', 'haci mahmut', 'garson', 'sedat', 'hesap'],
    arac: ['kamyonet', 'belediye arac', 'arac defter', '41 b', 'plaka', 'mavi kamyonet', 'garaj', 'kilometre'],
    durak: ['durak', 'taksi', 'degirmendere', 'sofor', 'vardiya', 'ucret'],
    komsu: ['bahriye', 'komsu', 'karabas', 'kopek', 'zemin kat', 'bahce kapisi'],
    enkaz: ['deprem gecesi', 'deprem', 'enkaz', '17 agustos', 'kurtarma', 'gonullu', 'cokus', 'cokme', 'teshis', 'olu kayit', 'afet', 'tanidin', 'tanidi', 'tanima', 'cesedi'],
    otopsi: ['otopsi', 'adli tip', 'toz', 'larva', 'kirik', 'sakak', 'darbe', 'cekic', 'alet', 'yara', 'uzman'],
    bosanma: ['bosan', 'nafaka', 'mahkeme', 'kira', 'evin satis'],
    kayip: ['kayip', 'ihbar', 'karakol', 'cuma sabah', 'aramadin', '13 agustos'],
    daire: ['daire', 'dairesine', '7 no', 'yildiz apart', 'anahtar', 'cekili', 'salon', 'kapi'],
    kizi: ['kizin', 'kizim', 'cocugun', 'cocugunuz', 'yegen', 'selin'],
    bina: ['bina', 'apartman', 'proje', 'yikil', 'coktu', 'dava', 'taksirle', 'mal sahibi'],
    karar: ['istanbul', 'devredil', 'devir', 'savcilik', 'karar']
  };
  var EN_KONU = 'o akşam, belediye ve iskân raporu, Yıldız Apartmanı, lokanta, taksi ve araç, komşu Bahriye, deprem ve ölü kaydı, otopsi';
  function DOG(t) { return { id: 'dogrula', w: 1.4, k: ['dogrula', 'kim gordu', 'tanigin', 'kanitla', 'seni goren', 'sizi goren', 'tanik', 'gormedi', 'gorenler'], c: t }; }

  S.ornekEkle('enkaz', {
    _: [
      { baslik: 'Deprem ve kayıt', sorular: ['Cenaze nasıl teşhis edildi?', 'Ölü kayıt listesi nasıl tutuldu?', 'Deprem öncesi Mümtaz’ı en son kim gördü?'] },
      { baslik: 'Belge', sorular: [{ q: 'Lokanta adisyonunda kim var?', gerek: { okundu: 'en-lokanta' } }, { q: 'Taksi durağı defteri ne diyor?', gerek: { okundu: 'en-durak' } }, { q: 'Ruhsat raporunda ne yazıyor?', gerek: { okundu: 'en-iskan' } }] }
    ],
    'en-cevdet': [{ baslik: 'Cevdet', sorular: ['Yıldız Apartmanı’nın betonunu kim döktü?', 'Mümtaz’la aranız nasıldı?', 'Yusuf’la ne konuştunuz?'] }],
    'en-saziye': [{ baslik: 'Şaziye', sorular: ['Mümtaz’la neden ayrı yaşıyordunuz?', 'Cesedi nasıl tanıdınız?', 'İhbarı neden Cuma yaptınız?'] }],
    'en-yusuf': [{ baslik: 'Yusuf', sorular: ['Ruhsat işlerinde kim imza atardı?', 'Deprem gecesi ne yaptınız?', 'Belediye aracını kim kullanır?'] }],
    'en-fikret': [{ baslik: 'Fikret', sorular: ['Ablanla aranız nasıl?', 'Taksi hangi saatlerde çalışır?', 'Mümtaz’ı en son ne zaman gördün?'] }]
  });

  /* ---------- Cevdet ---------- */
  S.ekle('en-cevdet', {
    ad: 'Cevdet', konuAdlari: EN_KONU,
    agirlar: ['en-komsu2', 'en-arac', 'en-uzman'],
    serbest: ['İnşaat işlerinden bir şey sorun, ona cevap veririm.', 'Anlamadım. Binayı mı soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Cevdet Sönmez. Elli dört yaşındayım. Yirmi yıldır müteahhidim; Gölcük’te yüzün üstünde ev yaptım.' },
      { id: 'aksam', k: k(AKS, ['mumtazin evine', 'evine gittin', 'ugradin']), ifade: { id: 'en-cv1a', t: 'Perşembe akşamı Mümtaz’ın evine hiç gitmedim; akşam Yusuf’la lokantada yemek yedik.' }, c: function (x) {
          if (x.goster('en-komsu1') || x.celiski('en-c1')) return 'Gittim, 19.30’da. Para teklif ettim, sekiz bin mark; almadı. Bağırdık. 20.10’da çıktım, lokantaya gittim. [Gözlem: Yüzüğünü çevirmeyi bırakıyor.]';
          return 'Perşembe akşamı Mümtaz’ın evine hiç gitmedim; akşam Yusuf’la lokantada yemek yedik.';
        } },
      DOG('Yusuf’la lokantada hesabı ben ödedim; Sedat garson de bilir. Gece yarısına kadar da evdeydim, karım uyuyordu.'),
      { id: 'mumtaz', k: EN.mumtaz, ifade: { id: 'en-cv1b', t: 'Mümtaz’la aramız işten ibaretti; iskân raporu üzerine hiç konuşmadık.' }, c: function (x) {
          if (x.goster('en-iskan')) return 'Rapor yazmış, evet; bana söylemedi, sonra duydum. Konuşmamız o yüzden oldu. Ona kıyamazdım, işi kendi ayağıyla bitirsin istedim. [Gözlem: Boğazını temizliyor.]';
          return 'Mümtaz’la aramız işten ibaretti; iskân raporu üzerine hiç konuşmadık. Düzgün adamdı ama inatçıydı.';
        } },
      { id: 'iskan', k: EN.iskan, ifade: { id: 'en-cv1c', t: 'Yıldız Apartmanı’nın projesinde ve betonunda kusur yoktu; deprem herkese vurdu.' }, c: function (x) {
          if (x.goster('en-iskan')) return 'Kolon ufak çıkmış, kum tuzlu çıkmış, tamam. Ama o zamanki herkes öyle yapıyordu; kırk iki kişi öldü, bunu bilerek mi yaptım? [Gözlem: Gözlerini kapatıyor.]';
          return 'Yıldız Apartmanı’nın projesinde ve betonunda kusur yoktu; deprem herkese vurdu. Ruhsat belediyeden, iskân başvurusu yapıldı.';
        } },
      { id: 'rusvet', k: EN.rusvet, ifade: { id: 'en-cv1d', t: 'Mümtaz’a para teklif etmedim, onu tehdit etmedim.' }, c: function (x) {
          if (x.goster('en-komsu1') || x.goster('en-komsu2')) return 'Teklif ettim. Almadı. Komşuya “gördüğünü unut” dedim, evet; ben bina davası yüzünden korkuyordum, cinayetle ilgisi yok. [Gözlem: Elini alnına götürüyor.]';
          return 'Mümtaz’a para teklif etmedim, onu tehdit etmedim. Böyle şeyler olmaz.';
        } },
      { id: 'yusuf', k: EN.yusuf, c: function (x) {
          if (x.goster('en-arac') || x.celiski('en-c2')) return 'Yusuf lokantaya belediye kamyonetiyle gelmişti. 22.05’te ben Mercedes’e, o kamyonete bindi; Sahil’e doğru saptı. Bunu sormadınız diye söylemedim. [Gözlem: Başını eğiyor.]';
          return 'Yusuf ruhsat memuru, eski arkadaşım. O akşam yemekte hep konuştuk, işten, ruhsattan.';
        } },
      { id: 'lokanta', w: 1.3, k: EN.lokanta.concat(['lokantada']), c: function (x) { return x.goster('en-lokanta') ? 'Adisyon 20.35’te açılmış, 22.05’te kapanmış; ben ödemişim. Yusuf’la o sırada oturuyorduk.' : 'Hacı Mahmut’un lokantası, hep orada yeriz. Adisyonda adım olur.'; } },
      { id: 'saziye', k: EN.saziye, c: 'Şaziye Hanım’ı tanırım; Mümtaz’la ayrıydılar, evi ben kiralamıştım. Kira zamanında gelirdi.' },
      { id: 'fikret', k: EN.fikret, c: 'Taksici Fikret mi? Tanırım; ablasına çok sahip çıkardı, Mümtaz’la hiç anlaşamazdı.' },
      { id: 'komsu', k: EN.komsu, c: function (x) { return x.goster('en-komsu2') ? 'Bahriye Hanım yaşlı bir kadın; hasta olmasın diye gittim. “Konuşma” dedim ama tehdit değildi. [Gözlem: Elleri titriyor.]' : 'Bahriye Hanım zemin katta otururdu, kirasını verirdi, dertsiz kadındı.'; } },
      { id: 'arac', k: EN.arac, c: 'Ben Mercedes’le dolaşırım, kendi aracım var. Belediyenin kamyoneti nerede, kim alır, bilmem.' },
      { id: 'enkaz', k: EN.enkaz, c: 'Deprem gecesinden beri uyumadım. Çocuklar enkaz altındaydı, kırk iki kişi öldü. Sabaha kadar elle kazdım. Yargılandım, hâlâ yargılanıyorum.' },
      { id: 'bina', k: EN.bina, c: 'Yıldız Apartmanı benim ilk beş katlım. Ruhsatlıydı, müşterim çoktu. Şimdi herkes beni suçluyor.' },
      { id: 'otopsi', k: EN.otopsi, c: function (x) { return x.goster('en-uzman') ? 'Çekiçle vurulmuş demek. Ben çekiç tutmam, mühendisim ben. Bunu yapan bir elin işi, bilmem. [Gözlem: Sesini yükseltiyor.]' : 'Otopsi bilgisini bilmem. Mümtaz’ın deprem öncesi öldüğünü duydum, şaşırdım.'; } },
      { id: 'daire', k: EN.daire, c: 'Yedi numara benim dairem; Mümtaz kirayla tutmuştu. Anahtar bende yedek vardı, evet; ama kimseye vermedim.' },
      { id: 'kayip', k: EN.kayip, c: 'Cuma günü Şaziye Hanım’dan duydum, Mümtaz kayıp diye. İş yerinde yoktu.' },
      { id: 'karar', k: EN.karar, c: 'Dosya İstanbul’a gitmiş. İstanbul’da oturuyorum; avukatım çok iyi, birkaç yıldır dava sürüyor.' },
      { id: 'para', k: K.para, c: 'Param var, inşaattan kazandım. Ama kimseye rüşvet vermem demiyorum; çarşıda herkes yapıyordu.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('en-komsu2') ? 'Yusuf. O gece kamyonete binmişti. Ama emin değilim, yanılıyor olabilirim.' : 'Şaziye Hanım’ın kardeşi Fikret, kavgacı çocuktur. Ya da dışarıdan biri.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Ben müteahhidim, katil değilim. [Gözlem: Yüzüğünü çeviriyor.]' }
    ],
    devam: { aksam: true, rusvet: true, yusuf: true, katil: 'Söyledim, yapmadım.' },
    belge: {
      'en-komsu1': '[Gözlem: İfadenin ilk satırında duruyor.] Bahriye Hanım doğru söylemiş.',
      'en-komsu2': '[Gözlem: Üçüncü satırda sessiz kalıyor.] Kadını korkutmak istemedim.',
      'en-arac': 'Belediye defteri... Yusuf’a bakacaksınız.',
      'en-lokanta': 'Adisyon benim; Yusuf’la oradaydık.',
      'en-iskan': '[Gözlem: Raporun ikinci paragrafında duruyor.] Mümtaz bana söylememişti.',
      'en-uzman': 'Adli Tıp... Çekiç diyor. Ben değilim.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  /* ---------- Şaziye ---------- */
  S.ekle('en-saziye', {
    ad: 'Şaziye', konuAdlari: EN_KONU,
    agirlar: ['en-durak', 'en-saziye2', 'en-uzman'],
    serbest: ['Kızımı sorarsanız anlatırım.', 'Anlamadım. Kocamı mı soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Şaziye Kılıç. Kırk altı yaşındayım. Hemşireydim, şimdi evde kızıma bakıyorum.' },
      { id: 'aksam', k: k(AKS, ['degirmendere', 'televizyon']), ifade: { id: 'en-sz1a', t: 'Perşembe akşamı Değirmendere’de evdeydim, kızımla televizyon izledik.' }, c: function (x) {
          if (x.goster('en-durak') || x.celiski('en-c3')) return 'Gittim. Fikret’in taksisiyle 20.50’de. Mümtaz’la konuşmak istedim; evi, parayı. 21.40’ta çıktım. Sağdı, ona bir şey olmadı. [Gözlem: Mendili sıkıyor.]';
          return 'Perşembe akşamı Değirmendere’de evdeydim, kızımla televizyon izledik. Mümtaz’la son kez Haziran’da telefonda konuştuk.';
        } },
      DOG('Kızım Selin yanımdaydı; yatana kadar televizyon izledik. Komşu Fatma da pencereden görmüştür.'),
      { id: 'mumtaz', k: EN.mumtaz, ifade: { id: 'en-sz1b', t: 'Mümtaz’la ayrı yaşıyorduk ama aramızda kavga yoktu; boşanmayı düşünmüyorduk.' }, c: function (x) {
          if (x.goster('en-saziye2') || x.celiski('en-c3')) return 'Boşanma davası açacaktı; nafakayı küçültmek için. Çok kızdım. Ama ona zarar vermedim, o akşam sağdı, yemek yemişti. [Gözlem: Gözlerini kapatıyor.]';
          return 'Mümtaz’la ayrı yaşıyorduk ama aramızda kavga yoktu; boşanmayı düşünmüyorduk. Sessiz, işine düşkün bir adamdı.';
        } },
      { id: 'bosanma', k: EN.bosanma, c: function (x) { return x.goster('en-saziye2') ? 'Dava açacağını o gece söyledi. Evi satıp bana küçük bir daire verecekti. Fikret kızdı bunu duyunca. [Gözlem: Başını yana çeviriyor.]' : 'Boşanmadan söz edilmedi. Ben bir yıldır kiramı kardeşimden alıyorum.'; } },
      { id: 'kayip', k: EN.kayip, ifade: { id: 'en-sz1c', t: 'Cuma sabahı kocamı kayıp diye ben bildirdim, çünkü işine gitmemişti.' }, c: 'Cuma sabahı kocamın işe gitmediğini öğrenince karakola gittim. Daireye ben gitmedim; polis çekili kapıyı çaldı, cevap yok.' },
      { id: 'enkaz', w: 1.5, k: EN.enkaz, ifade: { id: 'en-sz1d', t: 'Cesedini enkazda tanıdım; “depremde öldü” dediler, ben de inandım.' }, c: function (x) {
          if (x.goster('en-kayit') || x.goster('en-uzman')) return 'Cesedi tanıdığımda gömlekliydi, ayakkabılıydı; gecenin üçünde kimse gömlekle yatmaz. Söyleyemedim; kimse sormadı. [Gözlem: Mendili yüzüne bastırıyor.]';
          return 'Cesedini enkazda tanıdım; “depremde öldü” dediler, ben de inandım. O kalabalıkta kim neye bakabilirdi ki?';
        } },
      { id: 'fikret', k: EN.fikret, c: function (x) { return x.goster('en-durak') ? 'Fikret beni götürdü, evet; kapıda bekledi. Beni sorgulamayın diye yalan söylemiş. [Gözlem: Başını eğiyor.]' : 'Fikret kardeşim, taksici. Bana her şeyimde yardım eder.'; } },
      { id: 'durak', k: EN.durak, c: function (x) { return x.goster('en-durak') ? 'Defterde 07 numara kardeşim; benim için yaptı. Kimsenin bilmesini istemedim.' : 'Fikret Değirmendere durağında çalışır, 07 numaralı araç onundur.'; } },
      { id: 'cevdet', k: EN.cevdet, c: 'Cevdet Bey evin sahibi; Mümtaz’la son zamanlarda aralarının bozuk olduğunu söylerdi. Raporlardan ötürü, sanırım.' },
      { id: 'yusuf', k: EN.yusuf, c: function (x) { return x.goster('en-saziye2') ? 'Mümtaz o gece “Yusuf’u bekliyorum” dedi. “Saat onda gelecek, birlikte imzayı geri çekeceğiz.” Ben bilmiyordum, sormadım. [Gözlem: Gözlerini kaçırıyor.]' : 'Yusuf Bey Mümtaz’ın iş arkadaşı; evimize bir iki kez geldi, kibar bir adam.'; } },
      { id: 'iskan', k: EN.iskan, c: function (x) { return x.goster('en-iskan') ? 'Rapor... Mümtaz o dairede oturduğu için ürkmüştü. Çıkacağını söyledi bana. [Gözlem: Yutkunuyor.]' : 'İşinden bahsetmezdi. Rapor yazdığını duydum, o kadar.'; } },
      { id: 'daire', k: EN.daire, c: 'Dairenin anahtarını ben almamıştım. Kapıyı çaldığımda kendisi açtı, yemek yemişti.' },
      { id: 'kizi', k: EN.kizi, c: 'Kızım Selin on dört yaşında. Babasının ölümünü haftalarca anlayamadı.' },
      { id: 'otopsi', k: EN.otopsi, c: function (x) { return x.goster('en-uzman') ? 'Başına çekiçle vurulmuş. Yüzüne bile bakamadım. Kim... Hayır. [Gözlem: Elini ağzına götürüyor.]' : 'Otopsiyi bilmem. Kimse bana söylemedi.'; } },
      { id: 'bina', k: EN.bina, c: 'Yıldız Apartmanı yıkılınca Mümtaz’ın evi de gitti. Eşyalar, belgeler hepsi enkazda.' },
      { id: 'komsu', k: EN.komsu, c: 'Bahriye Hanım’ı tanırım; çok iyi bir kadındır. O akşam görmedim, görünmeden çıktım.' },
      { id: 'para', k: K.para, c: 'Param yok; kardeşim kiramı öder. Mümtaz maaşından bir kısmını bana verirdi.' },
      { id: 'karar', k: EN.karar, c: 'Dosya İstanbul’a gitmiş. Hakkımda kötü bir şey düşünmesinler diye kaçtım.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('en-uzman') ? 'Mümtaz’la çok kişinin derdi vardı. Cevdet Bey belki. Ama o gece “Yusuf geliyor” dedi.' : 'Cevdet Bey olabilir; Mümtaz ondan korkardı. Ya da... bilmiyorum.'; } },
      { id: 'katil', k: K.katil, c: 'Ben kocamı öldürmedim. [Gözlem: Gözleri doluyor.]' }
    ],
    devam: { aksam: true, mumtaz: true, katil: 'Başka bir şey söylemeyeceğim.' },
    belge: {
      'en-durak': '[Gözlem: İkinci satıra bakıyor.] Fikret... Yazmışlar demek.',
      'en-saziye2': 'Bunu ben söyledim. Saklayacak bir şeyim kalmadı.',
      'en-kayit': '[Gözlem: Satırda gözleri duruyor.] Gömlekli yazmışlar. Ben görmüştüm.',
      'en-uzman': '[Gözlem: Raporu okurken dudakları kıpırdıyor.] Demek ki hep biliyordum.',
      'en-kayip': 'Ben ihbarı verdim, doğru.',
      'en-iskan': 'İşinden bahsetmezdi bana.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  /* ---------- Yusuf ---------- */
  S.ekle('en-yusuf', {
    ad: 'Yusuf', konuAdlari: EN_KONU,
    agirlar: ['en-arac', 'en-komsu2', 'en-saziye2', 'en-uzman'],
    serbest: ['Ruhsat işleriyle ilgili bir şey sorun, ona cevap veririm.', 'Anlamadım. Meslektaşım Mümtaz’ı mı soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Yusuf Ziya Aydın. Kırk dört yaşındayım. Belediyede ruhsat memuruyum; yirmi yıllık memurum.' },
      { id: 'aksam', k: k(AKS, ['lokantadan', 'yuruyerek']), ifade: { id: 'en-yu1b', t: 'Perşembe akşamı lokantadan 22.10’da çıkıp yürüyerek eve gittim; belediye aracını o gün hiç kullanmadım.' }, c: function (x) {
          if (x.goster('en-arac') || x.celiski('en-c2')) return 'Kamyoneti aldım, evet; lokantaya onunla gittim. Sonra bir şantiyeye baktım, geç kaldım. [Gözlem: Mendille alnını siliyor.]';
          return 'Perşembe akşamı lokantadan 22.10’da çıkıp yürüyerek eve gittim; belediye aracını o gün hiç kullanmadım.';
        } },
      DOG('Evde karım uyuyordu; komşular da yürürken beni görmüş olabilir.'),
      { id: 'mumtaz', k: EN.mumtaz, ifade: { id: 'en-yu1a', t: 'Mümtaz iyi bir meslektaştı; Perşembe 17.55’ten sonra onu görmedim.' }, c: function (x) {
          if (x.goster('en-saziye2') || x.goster('en-komsu2')) return 'Mümtaz beni o akşam aradı, evet; “saat onda gel” dedi. Gitmedim, dedim, ama... [Gözlem: Konuşurken sesi kısılıyor.]';
          return 'Mümtaz iyi bir meslektaştı; Perşembe 17.55’ten sonra onu görmedim. İşini çok ciddiye alırdı.';
        } },
      { id: 'iskan', k: EN.iskan, ifade: { id: 'en-yu1c', t: 'Ruhsat ve imza işlerimizde Mümtaz’la sorunumuz yoktu; ortak bir derdimiz de yoktu.' }, c: function (x) {
          if (x.goster('en-saziye2')) return 'Mümtaz haziranda bir “uygundur” yazmıştı; ben de yanına imza atmıştım, ruhsatı hızlandırmak için. Üç binada. [Gözlem: Gözlerini kaçırıyor.]';
          return 'Ruhsat ve imza işlerimizde Mümtaz’la sorunumuz yoktu; ortak bir derdimiz de yoktu. Her işi kendi imzasıyla yapardık.';
        } },
      { id: 'cevdet', k: EN.cevdet, c: 'Cevdet Bey’i yıllardır tanırım; işleri iyidir, ruhsatı da çabuk alırdı. O akşam beni yemeğe çağırdı.' },
      { id: 'lokanta', k: EN.lokanta, c: function (x) { return x.goster('en-lokanta') ? 'Adisyon doğru: 20.35’te açıldı, 22.05’te kapandı. Cevdet Bey iş konuştu, rakı içti; Mümtaz’ın raporundan şikâyet etti.' : 'Hacı Mahmut’un lokantası. Cevdet Bey ısmarladı, kuru fasulye yedik.'; } },
      { id: 'arac', k: EN.arac, c: function (x) { return x.goster('en-arac') ? 'Kamyonet defterde imzamla görünüyor. “Şantiye kontrolü” yazdım. 23.40’ta geri verdim. [Gözlem: Gözlerini defterden ayırmıyor.]' : 'Belediyenin mavi kamyoneti hep garajda durur; ben memurum, şoför değilim.'; } },
      { id: 'komsu', k: EN.komsu, c: function (x) { return x.goster('en-komsu2') ? 'Bahriye Hanım yaşlı, karanlıkta yanlış görmüş olabilir. Plaka 41 B 2271 belediyenindir, doğru; ama gece görmüş. [Gözlem: Terliyor.]' : 'Yıldız Apartmanı’nın zemin kat komşusu mu? Tanımam.'; } },
      { id: 'saziye', k: EN.saziye, c: 'Şaziye Hanım’ı iki kez gördüm; Mümtaz’ın eşi. Sessiz bir kadın.' },
      { id: 'fikret', k: EN.fikret, c: 'Taksici Fikret’i tanımam. Ablasının kocası Mümtaz’la pek anlaşamadığını duydum.' },
      { id: 'enkaz', w: 1.5, k: EN.enkaz, ifade: { id: 'en-yu1d', t: 'Deprem gecesi enkaz başına koştum; elimden geleni yaptım.' }, c: function (x) {
          if (x.goster('en-vardiya') && x.goster('en-uzman')) return 'Enkaz başına gittim; ne olduğuna bakmak için. Üçüncü katı gösterdim ekiplere. Cesedin bulunacağını, “deprem ölüsü” yazılacağını bekledim. [Gözlem: Başını öne eğiyor.]';
          return 'Deprem gecesi enkaz başına koştum; elimden geleni yaptım. Üçüncü katı ekiplere gösterdim, bina planına hâkimdim.';
        } },
      { id: 'otopsi', k: EN.otopsi, c: function (x) { return x.goster('en-uzman') ? 'Çekiç diyor. Çekiç... [Gözlem: Gözlerini kapatıyor.] Ben memurum; çekiç tutmam.' : 'Otopsi hakkında bir şey bilmem. Duyduğuma göre deprem ölüsü değilmiş.'; } },
      { id: 'daire', k: EN.daire, c: 'Mümtaz’ın dairesine hiç girmedim; kapısına bile bakmadım.' },
      { id: 'rusvet', k: EN.rusvet, c: 'Rüşvet? Memur olarak elim temizdir. Cevdet Bey’in bir şeyi varsa o bilir.' },
      { id: 'bina', k: EN.bina, c: 'Yıldız Apartmanı’nın ruhsatını ben hazırladım; sorumluluğum olduğunu düşünmüyorum. Davada tanık oldum.' },
      { id: 'para', k: K.para, c: 'Maaşım yeter; evim kira. Çocuğum yok, karım hasta.' },
      { id: 'karar', k: EN.karar, c: 'Dosya İstanbul’a gitmiş. Hayırlısı. Ben hep burada çalıştım.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('en-komsu2') ? 'Cevdet Bey komşuyu tehdit etmiş; belki o. Kendisi zaten Mümtaz’la kavga ediyordu.' : 'Cevdet Bey. Mümtaz’ın raporu ona zarar veriyordu. Ya da kıskançlıkla eşi.'; } },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Mendili masaya bırakıyor.] Mümtaz o akşam beni aradı; “saat onda gel, imzalarımızı geri çekeceğim” dedi. Üç binaya birlikte “uygundur” demiştik.',
            'Kamyonetle gittim. Dairede tartıştık; “raporu yırt” dedim, “yarın Valilik” dedi. Masada alçı çekici vardı, bir kez vurdum. Salonda kaldı.',
            'Kapıyı çekip çıktım. Deprem olunca enkaz başına gittim; cesedi “deprem ölüsü” yazdılar. Rahatladım, bunu söylemek bile ağır.'
          ], 'Ben mi? Mümtaz’la yıllarca çalıştım. [Gözlem: Mendili buruşturuyor.]');
        }
      }
    ],
    devam: { aksam: true, arac: true, iskan: true, katil: true },
    belge: {
      'en-arac': '[Gözlem: İkinci satırda gözü kalıyor.] Evet, benim imzam.',
      'en-komsu2': '[Gözlem: Üçüncü satıra bakıyor.] Yaşlı kadın karanlıkta yanılmış olabilir.',
      'en-saziye2': 'Şaziye Hanım yanlış hatırlıyor olabilir; üzgün bir kadın.',
      'en-uzman': '[Gözlem: Raporu uzun süre okuyor.] Çekiç...',
      'en-lokanta': 'Adisyon doğru. Cevdet Bey ısmarladı.',
      'en-vardiya': 'Gönüllü yazılmışım; deprem gecesi herkes yardıma koştu.',
      'en-iskan': '[Gözlem: İkinci paragrafta gözleri duruyor.] Mümtaz’ın raporu... Bunu bilmiyordum.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  /* ---------- Fikret ---------- */
  S.ekle('en-fikret', {
    ad: 'Fikret', konuAdlari: EN_KONU,
    agirlar: ['en-durak', 'en-saziye2'],
    serbest: ['Taksiyle ilgili bir şey sorun, ona cevap veririm.', 'Anlamadım. Ablamı mı soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Fikret Duman. Otuz dokuz yaşındayım. Değirmendere durağında taksi şoförüyüm; 07 numara benim.' },
      { id: 'aksam', k: k(AKS, ['taksiyle', 'durakta']), ifade: { id: 'en-fk1a', t: 'Perşembe günü taksim arızalıydı, hiç çalışmadım; akşam evde yattım.' }, c: function (x) {
          if (x.goster('en-durak') || x.celiski('en-c4')) return 'Çalıştım. Ablamı 20.30’da Yıldız Apartmanı’na götürdüm, kapıda bekledim, 21.55’te geri getirdim. Yalan söyledim; ablam suçlanmasın istedim. [Gözlem: Ellerini direksiyon tutar gibi döndürüyor.]';
          return 'Perşembe günü taksim arızalıydı, hiç çalışmadım; akşam evde yattım.';
        } },
      DOG('Evde karım vardı; komşular da araç sesi duymamıştır, çünkü taksi hiç çalışmadı.'),
      { id: 'saziye', k: EN.saziye, c: 'Ablam Şaziye benim bir tanem; kocası ona kötü davrandı, yalnız bıraktı. Ona bakarım.' },
      { id: 'mumtaz', k: EN.mumtaz, ifade: { id: 'en-fk1b', t: 'Ablamla aram iyi; Mümtaz’ı sevmezdim ama ona kötülük istemedim.' }, c: function (x) {
          if (x.goster('en-saziye2')) return 'Mümtaz dava açacaktı; ablamın kirası, harcı benim üstüme kalacaktı. Çok kızdım, ama o akşam kapıda bekledim, çıkmadım. [Gözlem: Gözlerini kısıyor.]';
          return 'Mümtaz’ı sevmezdim; ablamı yalnız bıraktı, nafaka da kısıyordu. Ama ona kötülük istemedim.';
        } },
      { id: 'durak', k: EN.durak, c: function (x) { return x.goster('en-durak') ? 'Defterde 07 benim aracım; 20.30 çıkış, 21.55 dönüş. Doğru. Durak başı Hasan yazdırır.' : 'Durağın defterini durak başı Hasan tutar; her araç saatini yazdırır.'; } },
      { id: 'para', k: K.para, ifade: { id: 'en-fk1c', t: 'Mümtaz’a borç vermedim, borcum da yok.' }, c: 'Mümtaz’a borç vermedim, borcum da yok. Taksi parasıyla geçinirim; ablamın kirasını ben öderim, o kadar.' },
      { id: 'bosanma', k: EN.bosanma, c: function (x) { return x.goster('en-saziye2') ? 'Ablam bana dava konusunu söylemişti; kızdım ama “bırak” dedi. Mümtaz’ın dairesinin önünde bekledim, bir sigara yaktım, çıkmadım.' : 'Boşanma konusu hiç konuşulmadı. Ablam anlatsa bana söylerdi.'; } },
      { id: 'cevdet', k: EN.cevdet, c: 'Cevdet Bey’i tanımam; ama Mümtaz’ın evinin sahibi olduğunu duydum.' },
      { id: 'yusuf', k: EN.yusuf, c: function (x) { return x.goster('en-saziye2') ? 'Ablam o gece kapıda Yusuf adında birinden bahsetti; Mümtaz “geliyor” demiş. Ben bir şey görmedim.' : 'Yusuf Bey’i tanımam. Belediyede çalışırmış.'; } },
      { id: 'komsu', k: EN.komsu, c: 'Bahriye Hanım’ı tanırım, ablamla selamlaşırlardı. O akşam görmedim, taksiyi köşeye çekmiştim.' },
      { id: 'arac', k: EN.arac, c: function (x) { return x.goster('en-durak') ? 'Kamyonet mi? Taksi bekleme yerinden bir an belediye kamyonetini gördüm, 22.00’ye doğru; çok bakmadım.' : 'Taksiyle kamyonet karıştırmam. Belediye kamyoneti köyün her yerinde durur.'; } },
      { id: 'daire', k: EN.daire, c: 'Dairenin kapısına ben çıkmadım. Ablam çıktı, 21.40’ta indi, aracıma bindi.' },
      { id: 'enkaz', w: 1.5, k: EN.enkaz, c: 'Deprem gecesi ailemle sokaktaydım. Ertesi gün ablam “cesedi bulundu” dedi; ben tanımaya gittim, yüzüne bakamadım.' },
      { id: 'otopsi', k: EN.otopsi, c: function (x) { return x.goster('en-uzman') ? 'Çekiç... Bu bir erkek işi. Ablam değil, o bir sineği bile öldüremez. Ben de değilim. [Gözlem: Başını iki yana sallıyor.]' : 'Otopsiyi bilmem; deprem ölüsüydü sandım.'; } },
      { id: 'kayip', k: EN.kayip, c: 'Cuma sabahı ablam karakola gitti. Ben de gittim. Daireye çıkmadılar.' },
      { id: 'kizi', k: EN.kizi, c: 'Yeğenim Selin. Babasının ölümünü kolay kabul etmedi; ben ona bakıyorum.' },
      { id: 'bina', k: EN.bina, c: 'Yıldız Apartmanı’nın çöktüğünü sabah duydum. Kırk kişi ölmüş. Mümtaz da orada...' },
      { id: 'karar', k: EN.karar, c: 'Dosya İstanbul’a gitmiş. Bizi bir daha çağırmadılar.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('en-komsu2') ? 'Komşu belediye kamyonetini görmüş. O halde Mümtaz’ın iş arkadaşlarından biri.' : 'Cevdet Bey olabilir; Mümtaz’ın raporu onu batıracaktı diyorlar.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Ben bir taksiciyim, ablama bakarım. [Gözlem: Direksiyon tutar gibi elini sıkıyor.]' }
    ],
    devam: { aksam: true, mumtaz: true, katil: 'Söyledim, yapmadım.' },
    belge: {
      'en-durak': '[Gözlem: İkinci satıra bakıyor.] Doğru. Bunu söylemediğim için pişmanım.',
      'en-saziye2': 'Ablam anlatmış demek. Haklı.',
      'en-uzman': '[Gözlem: Uzun süre sessiz kalıyor.] Ablam bunu duymasın.',
      'en-komsu2': 'Komşu kamyonet görmüş... Ben görmedim.',
      'en-arac': 'Belediye defteri. Beni ilgilendirmez.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });
})();
