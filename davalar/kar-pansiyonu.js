/* Dosya: kar-pansiyonu. Dava verisi ve şüphelilerin sorgu profilleri. */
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

  /* Telgraf formları (fark bulmacası): el yazısı harf biçimleri. Monospace genişliği 0,6 em. */
  function form(satirlar, ek) {
    var sahne = [{ t: 'kutu', x: 70, y: 50, w: 660, h: 400, renk: 'beyaz' }, { t: 'yazi', x: 90, y: 90, yazi: ek.baslik, boy: 18, renk: 'orta' }, { t: 'cizgi', x1: 90, y1: 104, x2: 710, y2: 104, kalin: 1, renk: 'orta' }];
    var kesikler = [];
    satirlar.forEach(function (s) {
      sahne.push({ t: 'yazi', x: 90, y: s.y, yazi: s.m, boy: s.boy || 24, renk: 'koyu' });
      (s.kes || []).forEach(function (c) {
        var boy = s.boy || 24, cx = 90 + (c.i + 0.5) * boy * 0.6, cy = s.y - boy * 0.3;
        if (!ek.duz) {
          if (c.tur === 'orta') sahne.push({ t: 'cizgi', x1: cx - boy * 0.26, y1: cy, x2: cx + boy * 0.26, y2: cy, kalin: 2, renk: 'koyu' });
          if (c.tur === 'alt') sahne.push({ t: 'cizgi', x1: cx - boy * 0.3, y1: s.y + 1, x2: cx + boy * 0.3, y2: s.y + 1, kalin: 2, renk: 'koyu' });
        }
        kesikler.push({ id: c.id, x: cx, y: cy, r: 30 });
      });
    });
    sahne.push({ t: 'yazi', x: 90, y: 430, yazi: ek.alt, boy: 14, renk: 'orta' });
    return { sahne: sahne, kesikler: kesikler };
  }
  var CUMA = form([
    { y: 150, m: 'ISTANBUL - NAZIM ERDEM LTD.' },
    { y: 200, m: 'HESAPLAR 7 SUBAT’A KADAR HAZIR.', kes: [{ i: 9, id: 'yedi', tur: 'orta' }] },
    { y: 250, m: 'SALI GUNU DONUYORUM.' },
    { y: 310, m: '25.1.1980      NAZIM ERDEM', kes: [{ i: 3, id: 'bir', tur: 'alt' }, { i: 17, id: 'zet', tur: 'orta' }] }
  ], { baslik: 'TELGRAF YAZISI · Uludağ PTT · kayıt nüshası', alt: 'Ücret: 11 kelime. Verilen: 25 Ocak 1980, 11.05.', duz: true });
  var PAZAR = form([
    { y: 150, m: 'BURSA EMNIYET MUDURLUGU' },
    { y: 200, m: 'AKSAM 7 DEN SONRA OLDURULEBILIRIM.', kes: [{ i: 6, id: 'yedi', tur: 'orta' }] },
    { y: 250, m: 'POLIS GONDERIN. KAR PANSIYONU.' },
    { y: 310, m: '27.1.1980      NAZIM ERDEM', kes: [{ i: 3, id: 'bir', tur: 'alt' }, { i: 17, id: 'zet', tur: 'orta' }] }
  ], { baslik: 'TELGRAF YAZISI · Uludağ PTT · kayıt nüshası', alt: 'Ücret: 11 kelime. Verilen: 27 Ocak 1980, 14.50.' });

  window.DAVALAR = window.DAVALAR || [];
  window.DAVALAR.push({
    id: 'kar-pansiyonu', zorluk: 3,
    no: 'Dosya 1980/0129',
    baslik: 'Kar Pansiyonu',
    yer: 'Uludağ, Bursa',
    brifing: [
      '27 Ocak 1980 pazar gecesi, kardan yolu kapanan Uludağ’daki Kar Pansiyonu’nda İstanbullu iş adamı Nâzım Erdem (59) odasında, kendi ipek eşarbıyla boğulmuş bulundu. O öğleden sonra Bursa Emniyeti’ne, aynı adın imzasını taşıyan bir telgraf gelmişti: “Bu akşam öldürülebilirim, polis gönderin.”',
      'Komiser Muavini Recep Taşkın, jandarmanın paletli aracıyla akşam yedi buçukta pansiyona ulaştı; kimlikleri tek tek kontrol etti, kimseyi dışarı bırakmadı. Üç saat sonra cinayet işlendi. Gelen polis gerçektir, kimliği Bursa Emniyeti’nce doğrulandı. Akşam yasağı yürürlükte, yol kapalı: dışarıdan kimse gelip gidememişti.',
      'Dosya, mağdur ve şüphelilerin İstanbul’da oturması nedeniyle İstanbul’a devredildi, faili meçhul kaldı. Polisi çağıran kişi, polisin hangi geceye geleceğini bilen kişidir. Ama telgrafın altındaki imzaya bakıp yetinme.'
    ],
    supheliler: [
      { id: 'ka-mazhar', ad: 'Mazhar Demirci', rol: '60, Kar Pansiyonu’nun sahibi. Pansiyon Nâzım’a ipotekli.' },
      { id: 'ka-sevim', ad: 'Sevim Erdem', rol: '44, maktulün ikinci eşi. On dört yıllık evli.' },
      { id: 'ka-kenan', ad: 'Kenan Aydıner', rol: '35, maktulün avukatı ve mali vekili. Cenevre’de okumuş.' },
      { id: 'ka-umit', ad: 'Ümit Tosun', rol: '24, maktulün yeğeni, mirasçılardan biri. Kayak meraklısı.' }
    ],
    belgeler: [
      {
        id: 'ka-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '27 Ocak 1980, 22.55'], ['Yer', 'Uludağ, Oteller Bölgesi, Kar Pansiyonu, Oda 4'], ['Düzenleyen', 'Bursa Emniyeti, Kom. Muavini Recep Taşkın']],
        metin: [
          'Nâzım Erdem yatakta sırtüstü. Boğazında kendi ipek eşarbı iki tur sarılı, arkadan sıkılmış. Pencere sonuna kadar açık, oda dondurucu soğuk. Kapı kilitli değil; kapı kolu dışarıdan kilitlenmiyor.',
          'Ceset 22.40’ta, pansiyoncu Mazhar Demirci ile benim huzurumda Sevim Erdem’in “akşam yemeğine de inmedi” demesi üzerine bulundu. Cesedin soğuğu ve odanın hâli nedeniyle ölüm zamanını yerinde belirleyemedim; tahminen birkaç saat önce.',
          'Maktulün kabanı odanın askısında, kasketi ve kar gözlüğü kabanın yanında, atkısı sandalyede. Kaban cebinde Uludağ PTT’nin 27.01.1980 14.50 tarihli telgraf makbuzu ve nüfus cüzdanı (Seri B, No 481236, Bursa doğumlu, 1921). Maktul bastonla yürürdü; baston yatağın yanında.',
          'Pansiyonun salonu iki kat; salon penceresi ön bahçeye bakar. Pansiyon 22.00’den sonra dışarı çıkılamaz; ilde akşam yasağı yürürlükte. Yol 25 Ocak’tan beri kapalı, teleferik durmuş.'
        ]
      },
      {
        id: 'ka-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Adli Tıp otopsi raporu', kilitli: true,
        alanlar: [['Tarih', '31 Ocak 1980'], ['Kurum', 'Bursa Adli Tıp Şubesi'], ['Maktul', 'Nâzım Erdem, 59']],
        metin: [
          'Ölüm nedeni: boğulma. Ligatür izi eşarpla uyumlu.',
          'Ölüm zamanı: 27 Ocak, 12.30 ile 14.30 arası. Ölü lekeleri sırt bölgesinde yerleşmiş ve parmakla basmakla geçmiyor; kasılma tüm eklemlerde tam. Bu bulgular ölümün 22.40’dan en az sekiz saat önce gerçekleştiğini gösterir. Soğuk oda bulguları geciktirmiş olabilir, ama 14.30’dan sonrasına izin vermez.',
          'Mide içeriği: yarı sindirilmiş çorba ve ekmek; son yemek ölümden en çok bir saat önce.',
          'Ölüm zamanını dayandıran ölü lekesi ve sertlik tablosu raporun ikinci sayfasındadır (Ek-4).'
        ]
      },
      {
        id: 'ka-misafir', grup: 'Kayıtlar', tur: 'tablo', ad: 'Pansiyon misafir defteri (fotokopi)',
        aciklama: 'Kar Pansiyonu’nun misafir defteri, 24–27 Ocak 1980. Misafirlerin kendi el yazısıyla yazdığı satırların fotokopisi; kimlik bilgileri nüfus cüzdanlarından alındı. Son sütun fotokopiyi çeken memurun ön notu.',
        sutunlar: ['Misafir', 'Geliş', 'Oda', 'Kimlik / boy', 'Yazı notu'],
        satirlar: [
          ['Nâzım Erdem', '24 Ocak', '4', 'Seri B 481236, 1921 Bursa; boy 1,62; sağ bacağı kısa', 'Düz, dik yazı'],
          ['Sevim Erdem', '24 Ocak', '5', 'Seri C 227041, 1936 İzmit; boy 1,64', 'Yuvarlak, sağa yatık'],
          ['Kenan Aydıner, Av.', '25 Ocak', '7', 'Seri A 903318, 1945 İstanbul; boy 1,84. Adres: Kadıköy Moda Cad. No 27/1', 'Rakamları Avrupa usulü yazmış: yedilerin ortasında çizgi, birlerin altı çizili, Z’ler çapraz. Cenevre’de okumuş.'],
          ['Ümit Tosun', '25 Ocak', '8', 'Seri B 118502, 1955 Bursa; boy 1,78', 'Dik, acele yazı'],
          ['Mazhar Demirci (sahibi)', '—', '1', 'Seri A 334907, 1919 Bursa; boy 1,70', 'Düz, okunaklı']
        ]
      },
      {
        id: 'ka-tel-cuma', grup: 'Kayıtlar', tur: 'fis', ad: 'Uludağ PTT: 25 Ocak telgraf kaydı',
        satirlar: [
          'ULUDAĞ PTT ŞUBESİ · TELGRAF KAYIT NÜSHASI',
          'Tarih: 25.01.1980   Saat: 11.05   Memur: C. Bilgin',
          'Gönderen: Nâzım Erdem · Nüfus cüzdanı Seri B 481236',
          'Alıcı: Nâzım Erdem Ltd., Mahmutpaşa, İstanbul',
          'Metin: HESAPLAR 7 SUBAT’A KADAR HAZIR. SALI GUNU DONUYORUM. NAZIM ERDEM',
          'Ücret: 11 kelime. Ödenen: 88 lira.',
          'Memur notu: Gönderen bastonlu ve topallıyor; sohbet etti, pipo içiyor.'
        ]
      },
      {
        id: 'ka-tel-pazar', grup: 'Kayıtlar', tur: 'fis', ad: 'Uludağ PTT: 27 Ocak telgraf kaydı',
        satirlar: [
          'ULUDAĞ PTT ŞUBESİ · TELGRAF KAYIT NÜSHASI',
          'Tarih: 27.01.1980   Saat: 14.50   Memur: C. Bilgin',
          'Gönderen: Nâzım Erdem · Nüfus cüzdanı Seri B 481236',
          'Alıcı: Bursa Emniyet Müdürlüğü, Bursa',
          'Metin: AKSAM 7 DEN SONRA OLDURULEBILIRIM. POLIS GONDERIN. KAR PANSIYONU. NAZIM ERDEM',
          'Ücret: 11 kelime. Ödenen: 88 lira. Makbuz verildi.',
          'Memur notu: Gönderen konuşmadı; formu kendisi doldurdu. Bastonu yoktu. Gözlüğünü çıkarmadı.'
        ]
      },
      {
        id: 'ka-fark', grup: 'Kayıtlar', tur: 'bulmaca', tip: 'isaretle', mod: 'fark', ad: 'İki telgraf, iki el',
        aciklama: 'Uludağ PTT iki telgrafın kayıt nüshasını sakladı. İkisi de “Nâzım Erdem” imzalı. Soldaki cuma günü Nâzım’ın bastonla gelip yazdığı, sağdaki pazar günküsü. Aynı el mi yazmış? Harflerin ve rakamların biçimine bak: 7, Z ve 1.',
        sahne: CUMA.sahne, sahneB: PAZAR.sahne, solAd: 'Cuma 25 Ocak (Nâzım’ın kendi yazısı)', sagAd: 'Pazar 27 Ocak (“Nâzım Erdem” imzalı)',
        hedefler: [
          { id: 'yedi', x: PAZAR.kesikler[0].x, y: PAZAR.kesikler[0].y, r: 34, t: 'Yedinin ortasından çizgi geçiyor' },
          { id: 'bir', x: PAZAR.kesikler[1].x, y: PAZAR.kesikler[1].y, r: 34, t: 'Birin altı çizili' },
          { id: 'zet', x: PAZAR.kesikler[2].x, y: PAZAR.kesikler[2].y, r: 34, t: 'Z ortadan çapraz kesilmiş' }
        ],
        acar: ['ka-ptt'],
        basari: 'Pazar telgrafını yazan, yedileri çizgili, birleri altı çizili, Z’leri çapraz yazan biri: Avrupa usulü. Nâzım’ın kendi yazısı düz ve dik. Pazar günü PTT’ye gelen adam Nâzım Erdem değil. Kayıt memuru Cemal Bilgin’in ifadesi dosyaya eklendi.'
      },
      {
        id: 'ka-ptt', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Cemal Bilgin (Uludağ PTT memuru)', kisi: 'Cemal', kilitli: true,
        satirlar: [
          { k: 'C', id: 'cb1a', t: 'Nâzım Bey’i cuma günü tanıdım. Bastonla geldi, sağ bacağı kısa. Pipo içer, konuşkandı. Kendi el yazısıyla telgraf yazdı.' },
          { k: 'C', id: 'cb1b', t: 'Pazar 14.50’de gelen kasketliydi, atkısı ağzının üstündeydi, kar gözlüğünü hiç çıkarmadı. Tek kelime etmedi. Bastonu yoktu, adımları hızlıydı.' },
          { k: 'C', id: 'cb1c', t: 'Nüfus cüzdanına baktım, numara tuttu. Fotoğrafa kar gözlüğü yüzünden dikkat etmedim. Boyu bana cuma günkünden uzun geldi, ama kalın kaban vardı.' },
          { k: 'C', id: 'cb1d', t: 'Pazar günü başka gelen yoktu. Makbuzu cebine koyup pansiyon yönüne yürüdü.' }
        ]
      },
      {
        id: 'ka-defter-mz', grup: 'Kayıtlar', tur: 'el', ad: 'Mazhar Demirci’nin gün defteri, 27 Ocak',
        satirlar: [
          { t: 'Pazar. Kar yeniden başladı 11.00. 12.15 çorba. 13.10 sofra kalktı, Nâzım Bey merdivenden çıktı.' },
          { t: '14.00 kar küremeye çıktım, ön bahçe, kazan dairesi. 14.00–15.20 hep dışarıdaydım.' },
          { t: 'Salonun camı ön bahçeye bakar. Işık yanmadı, kimse oturmadı, perde açık. Soba sönmüş.' },
          { t: '15.20 Nâzım Bey dışarıdan geldi. Kasketliydi, atkılı. Kapıda ayaklarını silkeledi, odasına çıktı. Bu karda nereye gitmiş, hayret.' },
          { t: '15.40 çay: salonda Sevim Hanım, Kenan Bey, Ümit. 19.35 polis geldi.' }
        ]
      },
      {
        id: 'ka-kayak', grup: 'Kayıtlar', tur: 'tablo', ad: 'Kayak kulübesi ödünç defteri, 27 Ocak',
        aciklama: 'Oteller Bölgesi kayak kulübesinin defteri. Kar durunca açılır.',
        sutunlar: ['Alış', 'Ad', 'Çift no', 'İade'],
        satirlar: [
          ['10.20', 'Hasan Sayar (bekçi)', '3', '11.00'],
          ['13.40', 'Ümit Tosun', '12', '16.10'],
          ['—', 'Başka kayıt yok', '—', '—']
        ]
      },
      {
        id: 'ka-senet', grup: 'Kayıtlar', tur: 'tablo', ad: 'Noter ipotek senedi (Bursa 2. Noterliği)',
        aciklama: 'Kar Pansiyonu’nun tapu ve senet kaydı.',
        sutunlar: ['Alacaklı', 'Borçlu', 'Tutar', 'Vade', 'Teminat'],
        satirlar: [['Nâzım Erdem', 'Mazhar Demirci', '800.000 TL', '1 Şubat 1980', 'Kar Pansiyonu, ipotek']]
      },
      {
        id: 'ka-arama', grup: 'Olay yeri', tur: 'tablo', ad: 'Oda arama tutanağı, 28 Ocak',
        aciklama: 'Ortak izinle yapılan oda araması. Not: tüm odalarda nüfus cüzdanları kontrol edildi.',
        sutunlar: ['Oda', 'Kişi', 'Bulunan'],
        satirlar: [
          ['5', 'Sevim Erdem', 'Mektup tomarı (Kenan Aydıner’den), üç gün önce kaleme alınmış kısa notlar'],
          ['7', 'Kenan Aydıner', 'Dosya çantası: vekâletnameler, hesap özetleri; ıslak bot'],
          ['8', 'Ümit Tosun', 'İki paket yasaklı broşür, el yazması liste; kayak botu'],
          ['1', 'Mazhar Demirci', 'Senet suretleri, ipotek ödeme planı']
        ]
      },
      {
        id: 'ka-yol', grup: 'Kayıtlar', tur: 'tablo', ad: 'Bursa Emniyeti: telgraf ve yol kaydı',
        aciklama: 'Telgrafın Emniyet’e ulaşmasından olay yerine varışa kadar.',
        sutunlar: ['Saat', 'Olay'],
        satirlar: [
          ['27 Ocak 15.10', 'Uludağ PTT’den telgraf Emniyet’e ulaştı'],
          ['16.05', 'Kom. Muavini Recep Taşkın görevlendirildi (kimlik kartı sicil ile eşleştirildi)'],
          ['16.30', 'Jandarmanın paletli aracıyla yola çıkıldı; yol kapalı, araç yavaş ilerliyor'],
          ['19.35', 'Pansiyona varış'],
          ['19.50–20.30', 'Bütün misafirlerin nüfus cüzdanları kontrol edildi; kimse dışarı çıkarılmadı'],
          ['20.10', 'Jandarma aracı geri döndü; 29 Ocak 11.00’e dek geri gelmedi']
        ]
      },
      {
        id: 'ka-sirala', grup: 'Kayıtlar', tur: 'bulmaca', tip: 'sirala', ad: '27 Ocak: saat saat',
        aciklama: 'Pazar günü olanları kayıtlara göre sırala. Her kartın altında hangi kayıttan çıktığı yazıyor; saatleri o kayıtlarda bul.',
        kartlar: [
          { id: 'k1', t: 'Öğle yemeği biter; Nâzım merdivenden çıkar', alt: 'Mazhar’ın defteri' },
          { id: 'k2', t: 'Ümit kayağı alıp çıkar', alt: 'kayak kulübesi defteri' },
          { id: 'k3', t: 'Mazhar kar küremeye çıkar; salon boş', alt: 'Mazhar’ın defteri' },
          { id: 'k4', t: 'Kasketli, bastonsuz biri telgrafı verir', alt: 'PTT kaydı' },
          { id: 'k5', t: 'Kasketli biri pansiyona girer, Nâzım’ın odasına çıkar', alt: 'Mazhar’ın defteri' },
          { id: 'k6', t: 'Çay: Sevim, Kenan, Ümit salonda; Nâzım yok', alt: 'Mazhar’ın defteri' },
          { id: 'k7', t: 'Polis pansiyona varır; kimlikler kontrol edilir', alt: 'Emniyet kaydı' },
          { id: 'k8', t: 'Ceset bulunur', alt: 'olay yeri tutanağı' }
        ],
        dogru: ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8'],
        acar: ['ka-otopsi'],
        basari: 'Nâzım’ı en son 13.10’da yüzüyle gören var; ondan sonra yalnız kaban, kasket ve atkı gören var. Ölümü cesedin bulunduğu saate bağlamak yetmez. Adli Tıp’ın ölüm zamanı tablosu istendi.'
      },
      {
        id: 'ka-mazhar1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Mazhar Demirci (1)', kisi: 'Mazhar',
        satirlar: [
          { k: 'C', id: 'mz1a', t: 'Bu pansiyon yirmi yıldır benim. On iki oda; yol kapanmadan herkes indi, dört misafir kaldı.' },
          { k: 'C', id: 'mz1b', t: 'Nâzım Bey’le aramız iyiydi, bir borç meselemiz yoktu. Yıllardır buraya gelir.' },
          { k: 'C', id: 'mz1c', t: 'Pazar öğleden sonra 14.00’ten 15.20’ye kadar kar küredim. Hep dışarıdaydım.' },
          { k: 'C', id: 'mz1d', t: '15.20’de Nâzım Bey dışarıdan geldi, kapıda ayaklarını silkeledi, odasına çıktı. Gördüm, kasketini tanırım.' },
          { k: 'G', t: 'Kuruyan ellerini pantolonuna silip duruyor.' }
        ]
      },
      {
        id: 'ka-sevim1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Sevim Erdem (1)', kisi: 'Sevim',
        satirlar: [
          { k: 'C', id: 'sv1a', t: 'Nâzım’la on dört yıldır evliydik. Hasta, huysuz, ama iyi bir adamdı.' },
          { k: 'C', id: 'sv1b', t: 'Öğle yemeğinden sonra 14.00’ten çay saatine kadar salonda örgü ördüm. Kimse gelmedi, kimse gitmedi.' },
          { k: 'G', t: 'Mendilini avucunda büküp duruyor.' },
          { k: 'C', id: 'sv1c', t: 'Sabah Nâzım pansiyoncuyla bağırıştı. Ne konuştuklarını bilmiyorum, para meselesi.' },
          { k: 'C', id: 'sv1d', t: 'Akşam yemeğine inmedi, rahatsızım dedi sandım. O yüzden polise söyledim.' }
        ]
      },
      {
        id: 'ka-kenan1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Kenan Aydıner (1)', kisi: 'Kenan',
        satirlar: [
          { k: 'C', id: 'kn1a', t: 'Nâzım Bey’in avukatı ve mali vekiliyim. On iki yıldır işlerine bakarım.' },
          { k: 'C', id: 'kn1b', t: 'Telgrafı Nâzım Bey kendisi çekti. Sabah “tehdit alıyorum, polis çağıracağım” demişti. İkna etmeye çalıştım, dinlemedi.' },
          { k: 'C', id: 'kn1c', t: 'Öğleden sonra pansiyondan hiç çıkmadım. 14.00’ten 15.30’a kadar odamda yalnızdım, Nâzım Bey’in dosyalarını okudum.' },
          { k: 'C', id: 'kn1d', t: '15.00 gibi evrak için Nâzım Bey’in kapısına gittim. İçeriden “sonra konuşuruz” diye bir ses geldi. Israr etmedim.' },
          { k: 'G', t: 'Parmaklarını dizine düzenli aralıklarla vuruyor.' }
        ]
      },
      {
        id: 'ka-umit1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Ümit Tosun (1)', kisi: 'Ümit',
        satirlar: [
          { k: 'C', id: 'ut1a', t: 'Pazar öğleden sonra odamdaydım, kitap okudum. Kayağa hiç binmedim, bu fırtınada çılgınlık olur.' },
          { k: 'C', id: 'ut1b', t: 'Amcamla aram iyiydi. O bana okul parası verirdi, borçluyum ona.' },
          { k: 'G', t: 'Montunun iç cebini sık sık yokluyor.' },
          { k: 'C', id: 'ut1c', t: 'Odamda kitaplar var, yasak bir şey yok. Aramak isterseniz arayın.' }
        ]
      },
      {
        id: 'ka-umit2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Ümit Tosun (2)', kisi: 'Ümit', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ut2a', t: 'Kayağa bindim. 13.40’tan 16.10’a kadar. Odamda broşür vardı, kayakla çıkınca polis bulmaz sandım.' },
          { k: 'C', id: 'ut2b', t: '14.45 gibi PTT’nin önünden geçtim. Kapıdan kasketli, kar gözlüklü biri çıktı, amcamın kabanı. Ama amcam topallardı; bu adam uzun adımlarla gidiyordu. Benden yarım baş uzundu.' },
          { k: 'C', id: 'ut2c', t: 'O zaman anlamadım. Sonra amcam öldü, kimseye söyleyemedim; broşürler yüzünden zaten şüpheliydim.' }
        ]
      },
      {
        id: 'ka-sevim2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Sevim Erdem (2)', kisi: 'Sevim', kilitli: true,
        satirlar: [
          { k: 'C', id: 'sv2a', t: 'Salonda olmadım. 13.40’tan 14.20’ye kadar Kenan’ın odasındaydım. Aramızda bir şey var, yıllardır. Nâzım bilmiyordu.' },
          { k: 'C', id: 'sv2b', t: '14.20’de “Nâzım’a evrakları imzalatacağım” dedi, çıktı. Ben odama geçtim. Salonda olduğumu söyledim, çünkü yanındaydım diyemezdim.' },
          { k: 'C', id: 'sv2c', t: '15.25’te Kenan odama uğradı. Omuzlarında kar vardı, saçları ıslaktı. “Balkona çıktım” dedi. Nâzım’ın uyuduğunu, rahatsız etmemek lazım olduğunu söyledi.' }
        ]
      },
      {
        id: 'ka-devir', grup: 'Kayıtlar', tur: 'rapor', ad: 'Karar ve devir tutanağı',
        alanlar: [['Tarih', '5 Şubat 1980'], ['Düzenleyen', 'Bursa Emniyet Müdürlüğü Cinayet Masası'], ['Karar', 'Faili meçhul. Dosya İstanbul’a devredildi.']],
        metin: [
          'Olay Uludağ’da meydana gelmiştir. Maktul ve üç şüpheli İstanbul’da ikamet etmektedir. Maktulün mal varlığı ve vekâlet ilişkileri İstanbul’da bulunduğundan ve soruşturmanın bir bölümü orada yürütülecek olduğundan dosya İstanbul’a devredilmiştir.',
          'Sevk edilen telgrafın Nâzım Erdem tarafından çekildiği, maktulün tehdit altında olduğu, ancak tehdit eden kişinin tespit edilemediği değerlendirilmiştir.',
          'Pansiyonda bulunan ve dışarıyla bağlantısı olmayan dört kişinin hiçbiri hakkında yeterli delil elde edilememiştir. Telgrafın kendi varlığı, olayın önceden bilindiğini göstermekle birlikte kimseyi işaret etmemektedir.',
          'Ekler: Ek-1 olay yeri tutanağı. Ek-2 oda arama tutanağı. Ek-3 misafir defteri fotokopisi. Ek-4 Adli Tıp raporu (ölüm zamanı tablosu). Ek-5 Uludağ PTT telgraf kayıt defteri sayfaları (iki gün) ekte sunulmuştur. Ek-6 ifadeler.'
        ]
      }
    ],
    celiskiler: [
      { id: 'ka-c1', ifade: 'ut1a', kanit: 'ka-kayak', satir: 'r1', acar: ['ka-umit2'], sonuc: 'Ümit pazar öğleden sonra kayağa hiç binmediğini söylemişti; kayak kulübesi defterine göre 13.40’ta 12 numaralı kayağı alıp 16.10’da geri vermiş. Ümit yeniden sorgulandı.' },
      { id: 'ka-c2', ifade: 'sv1b', kanit: 'ka-defter-mz', satir: 's2', acar: ['ka-sevim2'], sonuc: 'Sevim 14.00’ten çay saatine kadar salonda örgü ördüğünü söylemişti; Mazhar’ın defterine göre salonun camı ön bahçeye bakıyor ve o saatlerde salonda ışık yanmamış, kimse oturmamış. Sevim yeniden sorgulandı.' },
      { id: 'ka-c3', ifade: 'mz1b', kanit: 'ka-senet', satir: 'r0', acar: [], sonuc: 'Mazhar Nâzım’a borcu olmadığını söylemişti; Bursa 2. Noterliği senedine göre pansiyon, 800.000 liralık ve 1 Şubat vadeli bir ipotekle Nâzım’a bağlı.' },
      { id: 'ka-c4', ifade: 'kn1d', kanit: 'ka-otopsi', satir: 'm1', acar: [], sonuc: 'Kenan 15.00’te Nâzım’ın kapısından içeriden bir ses duyduğunu söylemişti; Adli Tıp’a göre Nâzım en geç 14.30’da ölmüştü. O sesin sahibi Nâzım olamaz.' },
      { id: 'ka-c5', ifade: 'kn1c', kanit: 'ka-sevim2', satir: 'sv2c', acar: [], sonuc: 'Kenan öğleden sonra pansiyondan hiç çıkmadığını ve odasında yalnız olduğunu söylemişti; Sevim 14.20’ye kadar onunla birlikte olduğunu, 15.25’te omuzlarında karla ve ıslak saçla döndüğünü söylüyor.' }
    ],
    rapor: {
      katil: {
        soru: 'Nâzım Erdem’i kim öldürdü?',
        secenekler: [
          { id: 'ka-mazhar', t: 'Mazhar Demirci' }, { id: 'ka-sevim', t: 'Sevim Erdem' }, { id: 'ka-kenan', t: 'Kenan Aydıner' },
          { id: 'ka-umit', t: 'Ümit Tosun' }, { id: 'kimse', t: 'Pansiyon dışından kar yolunu aşıp gelen bir yabancı' }
        ],
        dogru: 'ka-kenan'
      },
      yontem: {
        soru: 'Ne oldu?',
        secenekler: [
          { id: 'erken', t: 'Nâzım öğleden sonra erken saatte boğuldu; katil onun kaban ve kasketiyle PTT’ye gidip telgrafı onun adıyla verdi, ölümü geceye kaydırıp polis varken olmuş gibi gösterdi.' },
          { id: 'gece', t: 'Nâzım telgrafı kendisi verdi; katil polis geldikten sonra, akşam 22.30 sularında odasında eşarpla boğdu ve dışarıdan kimsenin girmediğini bildiği için kendine güvendi.' },
          { id: 'yabanci', t: 'Kapanan yoldan gelen bir yabancı pansiyonun arka kapısından girdi, geceleyin Nâzım’ı boğdu; telgrafı Nâzım kendisi çekmiş ve tehdidin kaynağı dışarıdaydı.' },
          { id: 'ortak', t: 'Telgrafı bir kişi, cinayeti başka biri işledi; ikisi polis gelmeden önce anlaşmıştı ve sorguda birbirlerinin alibisini örtmeye çalıştılar.' }
        ],
        dogru: 'erken'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'zimmet', t: 'Yıllardır Nâzım’ın mal varlığından yapılan zimmet, 7 Şubat’a hazırlanan muhasebe incelemesinde ortaya çıkacak ve katil sorumlu tutulacaktı.' },
          { id: 'miras', t: 'Nâzım’ın büyük mirası, ölümünden hemen sonra paylaşılacaktı; katil payını artırmak için ve vasiyet değişmeden harekete geçti.' },
          { id: 'borc', t: 'Pansiyonun ipotek vadesi 1 Şubat’ta doluyordu; katil senedi ve ipoteği ortadan kaldırmak, mülkü kaybetmemek istiyordu.' },
          { id: 'ihbar', t: 'Nâzım, yasaklı yayın taşıyan birini yetkililere bildirecekti; katil, bu ihbarın kendisini ve çevresini yok edeceğinden korkuyordu.' }
        ],
        dogru: 'zimmet'
      },
      kanit: {
        anahtar: ['ka-fark', 'ka-misafir', 'ka-tel-cuma', 'ka-tel-pazar', 'ka-ptt', 'ka-otopsi', 'ka-sevim2', 'ka-umit2', 'ka-defter-mz', 'ka-sirala', 'ka-olay', 'ka-kayak', 'ka-senet'],
        agirlar: ['ka-otopsi', 'ka-umit2', 'ka-sevim2', 'ka-ptt', 'ka-misafir', 'ka-kayak', 'ka-defter-mz', 'ka-senet'],
        agir: 3
      }
    },
    iz: {
      belge: 'ka-devir', satir: 'm3',
      bulundu: 'Ek-5’in yerinde, Ek-4 ile Ek-6 arasında kurumuş bir karanfil yaprağı. Uludağ PTT telgraf kayıt defteri sayfaları dosyada yok. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: iki telgraf nüshası dosyadan çıkınca el yazısı farkı da, telgrafı yazanın Nâzım olmadığı da bir daha kimsenin eline geçmedi. Avukat Kenan Aydıner’in.',
      kart: {
        baslik: 'Dosya zimmet kartı: 1980/0129',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '10.03.1980 | giriş | H. Kalın    | -',
          '08.12.1980 | çıkış | H. Kalın    | A.D.',
          '15.12.1980 | iade  | H. Kalın    | A.D.',
          '21.02.1983 | çıkış | H. Kalın    | T.B.',
          '04.10.1983 | iade  | H. Kalın    | T.B.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle. 1980 satırlarının parafı başka kalem.'
      }
    },
    itiraf: [
      'Kenan Aydıner (81), PTT’nin iki kayıt nüshasının karşılaştırmasını ve Sevim Erdem’in ikinci ifadesinin suretini okuyunca bastonunu yere bıraktı.',
      '“Nâzım, 7 Şubat’ta muhasebecileri getirtecekti. On iki yıllık hesapları bilirim; üç yüz bin liralık açık vardı, kâğıtta değil, kasada. Kapısına gittim, evrak imzalatacaktım. Dönüp bana baktı, ‘Yarın hesabı göreceğim’ dedi. Eşarp elimdeydi.',
      'Kasketi, kabanı, gözlüğü giydim. Nüfus cüzdanı cebindeydi. Bastonsuz yürüdüm, topallamak aklıma gelmedi. Telgrafı verirken bir an kadın memurun yüzüne baktım, tanımadı sandım. Polis gelirse kimse Nâzım’ın ölüm saatini sorgulamaz diye düşündüm; hepsi geceyi bekler.',
      'Yedilerimi çizgili yazdığımı Cenevre’de öğrendim. Hiç aklıma gelmedi.”'
    ]
  });

  var KA = {
    telgraf: ['telgraf', 'ptt', 'cemal', 'makbuz', 'imza', 'polis gonder', 'tehdit', 'endise'],
    yazi: ['el yazi', 'yedi', 'cizgi', 'avrupa', 'rakam', 'zet', 'capraz', 'cenevre', 'defter'],
    baston: ['baston', 'topal', 'bacak', 'adim', 'yuru'],
    kaban: ['kaban', 'kasket', 'atki', 'gozluk', 'giysi', 'kar gozlugu'],
    kayak: ['kayak', 'kulube', 'ski', 'patika', 'dis', 'disari', 'cik'],
    salon: ['salon', 'orgu', 'cay', 'pencere', 'bahce', 'soba', 'isik'],
    borc: k(K.para, ['senet', 'ipotek', 'vade', '800', 'tapu', 'noter']),
    vekil: ['vekalet', 'hesap', 'zimmet', 'muhasebe', 'acik', 'subat', 'mali', 'sirket', 'mahmutpasa', 'zimmet var', 'zimmeti', 'usulsuz', 'aciklari'],
    miras: ['miras', 'vasiyet', 'mirasci', 'servet', 'pay'],
    brosur: ['brosur', 'yasakli', 'yayin', 'kitap', 'liste', 'siyas', 'arama', 'ihbar'],
    polis: ['polis', 'taskin', 'komiser', 'kimlik', 'nufus', 'yasak', 'sokaga'],
    otopsi: ['otopsi', 'adli tip', 'olum zaman', 'olum saati', 'lekeler', 'sogu', 'eksi'],
    mektup: ['mektup', 'ask', 'iliski', 'aranizda', 'sevgili', 'balkon'],
    kapi: ['kapi', 'oda', 'ses', 'sonra konus', 'imza', 'evrak', 'ceset', 'buldu'],
    nazim: ['nazim', 'maktul', 'eviniz', 'esin', 'esiniz', 'kocan', 'kocaniz', 'amcan', 'amcaniz', 'patron', 'muvekkil', 'musteri'],
    mazhar: ['mazhar', 'pansiyoncu', 'pansiyon sahib', 'demirci'],
    sevim: ['sevim', 'hanim', 'dul'],
    kenan: ['kenan', 'aydiner', 'avukat bey'],
    umit: ['umit', 'yegen', 'tosun', 'genc']
  };
  var KA_AGIR = ['ka-otopsi', 'ka-umit2', 'ka-sevim2', 'ka-ptt', 'ka-misafir'];
  var KA_KONU = 'pazar öğleden sonra, telgraf ve PTT, kaban ve kasket, kayak, salon, senet, vekâlet ve hesaplar, yasaklı broşür, polis ve kimlik, Nâzım Bey';
  S.ornekEkle('kar-pansiyonu', {
    _: [
      { baslik: 'Pazar', sorular: ['Pazar öğleden sonra neredeydiniz?', 'Nâzım Bey’i en son ne zaman gördünüz?', 'Telgrafı kim çekti?', 'Polis gelince ne yaptınız?'] },
      { baslik: 'Pansiyon', sorular: ['Salonda kimler vardı?', 'Nâzım Bey’le aranız nasıldı?', 'Kimin odası kimin yanında?', { q: 'PTT’ye kim gitti?', gerek: { okundu: 'ka-tel-pazar' } }] }
    ],
    'ka-mazhar': [{ baslik: 'Mazhar', sorular: ['Kar küremeye çıktığınızda salona baktınız mı?', 'Senet kimde?', '15.20’de kimi gördünüz?'] }],
    'ka-sevim': [{ baslik: 'Sevim', sorular: ['Kenan Bey’le aranızda ne var?', 'Nâzım’ın mirası kime kalacak?', 'Sabah kimle bağırıştı?'] }],
    'ka-kenan': [{ baslik: 'Kenan', sorular: ['Nâzım Bey’in hesapları nerede?', 'Telgraf makbuzu kimin cebindeydi?', 'Cenevre’de ne okudunuz?'] }],
    'ka-umit': [{ baslik: 'Ümit', sorular: ['Kayakla nereye gittin?', 'Odandaki broşürler ne?', 'Amcanla neden kavga ettiniz?'] }]
  });

  S.ekle('ka-mazhar', {
    ad: 'Mazhar', konuAdlari: KA_KONU, agirlar: KA_AGIR,
    serbest: ['Ben pansiyoncuyum, soba kazan işini bilirim. [Gözlem: Başını eğip önüne bakıyor.]', 'Anlamadım. Kar yağıyordu, çok bir şey görmedim.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Mazhar Demirci. Altmış yaşındayım. Yirmi yıldır Kar Pansiyonu bende.' },
      {
        id: 'aksam', k: k(K.aksam, KA.kayak, KA.salon), c: function (x) {
          if (x.goster('ka-defter-mz') || x.celiski('ka-c2')) return '14.00’ten 15.20’ye kadar kar küredim. Salon penceresi ön bahçeye bakar. Ne ışık yandı, ne perde kapandı. Kimse oturmadı. Bunu kimseye söylemedim, sormadılar.';
          return '14.00’ten 15.20’ye kadar kar küredim. Hep dışarıdaydım. Salonda kimin oturduğunu görmem mümkün değildi.';
        }
      },
      {
        id: 'borc', k: KA.borc, ifade: { id: 'mz1b', t: 'Nâzım’a borcu yok, aralarının iyi olduğunu söylüyor.' }, c: function (x) {
          if (x.goster('ka-senet') || x.celiski('ka-c3')) return 'Doğru, borçluyum. Sekiz yüz bin lira, vadesi 1 Şubat. Söylersem şüphelenirsiniz diye söylemedim. [Gözlem: Ellerini pantolonuna siliyor.] Ama bu yüzden adam öldürmem, nasıl öderim sonra?';
          return 'Nâzım Bey’le aramız iyiydi. Bir borç meselemiz yoktu.';
        }
      },
      {
        id: 'nazim', k: KA.nazim, c: function (x) {
          if (x.goster('ka-senet')) return 'O sabah bağırıştık, para yüzünden. “Vade geliyor, uzatamam” dedi. Sonra yumuşadı, öğle yemeğinde bile şakalaştık.';
          return 'Nâzım Bey yıllardır müşterim. Hasta, huysuz, ama kibar.';
        }
      },
      {
        id: 'gordum', k: k(KA.kaban, KA.baston, ['15 20', 'dondu', 'dışarıdan']), c: function (x) {
          if (x.goster('ka-otopsi') || x.celiski('ka-c4')) return '15.20’de bir adam girdi, kabanı ve kasketi Nâzım Bey’inkiydi. Yüzünü görmedim, atkısı yukarıdaydı. Ben Nâzım Bey sandım. [Gözlem: Gözlerini kırpıştırıyor.] Bastonu yoktu... şimdi aklıma geldi.';
          return '15.20’de Nâzım Bey dışarıdan geldi. Kasketini tanırım. Kapıda ayaklarını silkeledi, odasına çıktı. Bu karda nereye gittiğine şaştım.';
        }
      },
      { id: 'telgraf', k: KA.telgraf, c: 'Telgraftan haberim yoktu. Polis gelince öğrendim. Nâzım Bey bana hiçbir şey söylemedi.' },
      { id: 'polis', k: KA.polis, c: 'Komiser Bey yedi buçukta geldi. Herkesin kimliğine baktı, yasak diye kimseyi bırakmadı. Ben anahtarımla kapıyı açtım, cesedi birlikte bulduk.' },
      { id: 'kayak', k: KA.kayak, c: 'Ümit Bey kayağı sever, kulübeden alır. Pazar da aldı mı bilmem, ben kar kürüyordum.' },
      { id: 'sevim', k: KA.sevim, c: 'Sevim Hanım kocasıyla geçinirdi, ama son günlerde huzursuzdu. Kenan Bey’le çok konuşurlardı.' },
      { id: 'kenan', k: KA.kenan, c: 'Avukat Bey eski müşteridir, yaz kış gelir. Çok kibar. Çay saatinde hep o kaldırır bardağı.' },
      { id: 'umit', k: KA.umit, c: 'Ümit Bey sessiz çocuk. Odasına kitap yığmış. Benden kayak parası da almadı.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('ka-umit2') ? 'Kasketli adam topallamıyormuş. Kim Nâzım Bey’in kabanını giyer de bu kara çıkar... Bilmem.' : 'Dışarıdan biri olamaz, yol kapalı. İçerideki biri. Kim, bilmem.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Ben onun yıllık müşterisini öldürür müyüm? [Gözlem: Yutkunuyor.]' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Borcu söylemedim, evet. Başka yalanım yok.' : 'Yalan söylemem.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukat tutacak param yok.' }
    ],
    devam: { aksam: true, borc: true, gordum: true },
    belge: {
      'ka-senet': '[Gözlem: “Vade” sütununa bakıyor.] Evet. O benim senedim.',
      'ka-defter-mz': 'Benim defterim. Gün gün yazarım.',
      'ka-otopsi': '[Gözlem: Rapor sayfasında “14.30” satırında duruyor.] Ben... 15.20’de gördüm...',
      'ka-arama': 'Odama giren oldu, ben izin verdim.',
      _: 'Bu kâğıt hakkında bir şey bilmiyorum.'
    }
  });

  S.ekle('ka-sevim', {
    ad: 'Sevim', konuAdlari: KA_KONU, agirlar: KA_AGIR,
    serbest: ['Çok yorgunum, kısa sorun. [Gözlem: Mendili parmağına dolayıp açıyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Sevim Erdem. Kırk dört yaşındayım. Nâzım’ın ikinci eşiyim; on dört yıl oldu.' },
      {
        id: 'aksam', k: k(K.aksam, KA.salon), ifade: { id: 'sv1b', t: 'Öğleden sonra salonda örgü ördü; kimse gelmedi, kimse gitmedi.' }, c: function (x) {
          if (x.celiski('ka-c2') || x.goster('ka-sevim2')) return 'Salonda değildim. 13.40’tan 14.20’ye kadar Kenan’ın odasındaydım. Sonra kendi odama geçtim. [Gözlem: Gözleri doluyor.]';
          return '14.00’ten çay saatine kadar salonda örgü ördüm. Kimse gelmedi, kimse gitmedi.';
        }
      },
      {
        id: 'mektup', k: KA.mektup, c: function (x) {
          if (x.goster('ka-arama') || x.celiski('ka-c2')) return 'Kenan’la yıllardır bir şey var, evet. Nâzım bilmiyordu. Bu yüzden sustum. [Gözlem: Mendili sıkıca avucuna alıyor.]';
          return 'Kenan Bey ailenin avukatıdır. Çok yardımcı olur bize.';
        }
      },
      { id: 'kavga', k: ['bagirdi', 'bagis', 'kavga', 'sabah', 'para meselesi'], c: 'Sabah Nâzım pansiyoncuyla bağırıştı. “Vade geliyor” falan diyordu. Ben duymak istemedim.' },
      { id: 'miras', k: KA.miras, c: 'Nâzım’ın vasiyetini bilmem. Kenan Bey’de olmalı. Ümit de mirasçıdır, yeğeni.' },
      {
        id: 'kenan', k: KA.kenan, c: function (x) {
          if (x.goster('ka-sevim2') || x.celiski('ka-c5')) return 'Kenan 14.20’de “Nâzım’a evrak imzalatacağım” dedi, çıktı. 15.25’te geldi, omuzlarında kar vardı. “Balkona çıktım” dedi. [Gözlem: Sesi kısılıyor.]';
          return 'Kenan Bey Nâzım’ın bütün işlerine bakar. Güvenirdi ona.';
        }
      },
      { id: 'kaban', k: KA.kaban, c: 'Nâzım’ın kabanını, kasketini herkes tanır. Pansiyonda herkes aynı yere asar.' },
      { id: 'telgraf', k: KA.telgraf, c: 'Telgraftan haberim yoktu. Nâzım bana söylemezdi, tehdit aldığını da bilmiyordum.' },
      { id: 'nazim', k: KA.nazim, c: 'Nâzım sert adamdı. Son aylarda hesaplar yüzünden gergindi. “Biri çalıyor” demişti bir kez, kimin olduğunu söylemedi.' },
      { id: 'umit', k: KA.umit, c: 'Ümit iyi çocuk. Sürekli kayağa gider; ama pazar çıktı mı bilmem.' },
      { id: 'mazhar', k: KA.mazhar, c: 'Mazhar Bey’e borcu vardı Nâzım’ın alacağı. Sabah bağırışmaları ondandı.' },
      { id: 'borc', k: KA.borc, c: 'Mazhar Bey’in borcu vardı, sabah bağırışmaları ondandı. Başka senet bilmem.' },
      { id: 'kayak', k: KA.kayak, c: 'Ümit sürekli kayağa gider, ama pazar çıkmış mı, bilmiyorum. Ben içerdeydim.' },
      { id: 'polis', k: KA.polis, c: 'Komiser Bey yedi buçukta geldi, herkesin kimliğine baktı. Kimse dışarı çıkamadı, yasak vardı.' },
      { id: 'kapi', k: KA.kapi, c: 'Akşam yemeğine inmeyince polise söyledim. Komiser kapıyı açtı, Nâzım yatakta, boğazında eşarp. [Gözlem: Gözlerini kapatıyor.]' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('ka-sevim2') ? 'Kenan... Bilmiyorum. Bilmek istemiyorum.' : 'Mazhar Bey. Borcu vardı.'; } },
      { id: 'katil', k: K.katil, c: 'Kocamı mı? On dört yıl... [Gözlem: Sesi kırılıyor.]' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Salon konusunda yalan söyledim. Kenan’ı korumak için.' : 'Yalan söylemem.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukatım Kenan Bey’dir.' }
    ],
    devam: { aksam: true, kenan: true },
    belge: {
      'ka-defter-mz': '[Gözlem: “Işık yanmadı” satırında duruyor.] Salon boştu, evet...',
      'ka-sevim2': '[Gözlem: İki eliyle yüzünü kapıyor.] Bunu söylemek istemezdim.',
      'ka-arama': 'Mektuplar bana ait, özel.',
      _: 'Bunu bilmiyorum.'
    }
  });

  S.ekle('ka-kenan', {
    ad: 'Kenan', konuAdlari: KA_KONU, agirlar: KA_AGIR,
    serbest: ['Hukuki bir soru sorarsanız cevaplarım. [Gözlem: Parmaklarını dizine vuruyor.]', 'Sorunuzu açar mısınız?'],
    konular: [
      { id: 'nazim', k: KA.nazim, c: 'Nâzım Bey’in on iki yıllık vekiliyim. Aramız mesleki; hesaplar da vekâlet de bende.' },
      { id: 'kim', k: k(K.kim, ['cenevre', 'okudun', 'mezun']), c: 'Kenan Aydıner, avukat. Otuz beş yaşındayım. Cenevre’de okudum, İstanbul’da çalışırım.' },
      {
        id: 'aksam', k: k(K.aksam, KA.kayak, ['idin', 'nerede idin', 'ogleden', 'ogleden sonra']), ifade: { id: 'kn1c', t: 'Öğleden sonra pansiyondan çıkmadı; 14.00–15.30 odasında yalnızdı.' }, c: function (x) {
          if (x.celiski('ka-c5') || x.goster('ka-sevim2')) return '[Gözlem: Parmak tıkırtısı duruyor.] Sevim Hanım’ın odasındaydım ilk yarım saat. Yanlış anlaşılmasın diye söylemedim. Sonra Nâzım Bey’in kapısına gittim.';
          return 'Öğleden sonra pansiyondan hiç çıkmadım. 14.00’ten 15.30’a kadar odamda yalnızdım, dosyaları okudum.';
        }
      },
      {
        id: 'telgraf', k: KA.telgraf, c: function (x) {
          if (x.goster('ka-ptt') || x.goster('ka-fark')) return 'Nâzım Bey’in kimseyle konuşmak istemediği günlerdi. Telgrafı kendisi çekti. PTT memuru yanlış gördü olabilir; kar var, kasket var.';
          return 'Telgrafı Nâzım Bey kendisi çekti. Sabah “tehdit alıyorum, polis çağıracağım” demişti. İkna etmeye çalıştım, dinlemedi.';
        }
      },
      {
        id: 'kapi', k: k(KA.kapi, ['15 00', 'sonra konus']), ifade: { id: 'kn1d', t: '15.00’te Nâzım’ın kapısından “sonra konuşuruz” sesi duydu.' }, c: function (x) {
          if (x.goster('ka-otopsi') || x.celiski('ka-c4')) return '[Gözlem: Rapora bakmıyor.] Bir ses duydum. Nâzım Bey’inki sandım. Belki yanılmışım, kar sesleri değiştirir.';
          return '15.00 gibi evrak için kapısına gittim. İçeriden “sonra konuşuruz” diye bir ses geldi. Israr etmedim.';
        }
      },
      {
        id: 'vekil', k: KA.vekil, c: function (x) {
          if (x.goster('ka-misafir') || x.goster('ka-sirala')) return 'Nâzım Bey 7 Şubat’ta muhasebecileri getirtecekti. Normal bir denetim. Benim hesaplarım temizdir. [Gözlem: Gözlerini kırpmadan bakıyor.]';
          return 'Nâzım Bey’in on iki yıllık vekiliyim. İstanbul’daki hesaplar bende. Yıllık denetim olur.';
        }
      },
      { id: 'yazi', k: KA.yazi, c: function (x) { return x.goster('ka-fark') || x.goster('ka-misafir') ? 'Cenevre’de öğrendim bu yazıyı. Yedileri çizgili yazarım, evet. Ama bir sürü kişi öyle yazar. [Gözlem: Boğazını temizliyor.]' : 'Yazım düzgündür. Avukatlık bunu gerektirir.'; } },
      { id: 'sevim', k: KA.sevim, c: function (x) { return x.goster('ka-sevim2') ? 'Sevim Hanım’la... evet. Yıllardır. Nâzım Bey bilmezdi.' : 'Sevim Hanım ailemizin dostudur.'; } },
      { id: 'kaban', k: KA.kaban, c: 'Nâzım Bey’in kabanını odasında gördüm, askıda.' },
      { id: 'umit', k: KA.umit, c: function (x) { return x.goster('ka-arama') ? 'Ümit’in broşürleri Nâzım Bey’in dikkatini çekmişti. İhbar edecekti belki. Düşünün.' : 'Ümit Bey tembel, kayakçı, siyasi işlere bulaştığını duydum.'; } },
      { id: 'mazhar', k: KA.mazhar, c: 'Mazhar Bey’in Nâzım Bey’e borcu vardı. Vade yaklaşıyordu. Düşünülmesi gereken biri.' },
      { id: 'borc', k: KA.borc, c: 'Senet bende değil. Noter kaydına bakarsınız.' },
      { id: 'polis', k: KA.polis, c: 'Komiser Bey’i ben çağırttım denebilir. Telgraf Nâzım Bey’indi ama polisin gelmesini ben de istemiştim.' },
      { id: 'sence', k: K.sence, c: 'Pansiyoncu ya da Ümit. İkisinin de nedeni vardı.' },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Uzun süre tıkırtı yok.] Nâzım 7 Şubat’ta muhasebecileri getirtecekti. Kasada üç yüz bin açık vardı. Evrak imzalatmaya gittim. “Yarın hesabı göreceğim” dedi.',
            'Eşarp elimdeydi. Kasketi, kabanı, gözlüğü giydim. Cüzdanı cebindeydi. PTT’ye bastonsuz yürüdüm. Telgrafı onun adıyla verdim.',
            'Polis geldiğinde kimse ölüm saatini sorgulamaz diye düşündüm. Yedilerimi çizgili yazdığımı unuttum. Cenevre’den kalma.'
          ], 'Ben ona avukatlık ettim, ne diyorsunuz? [Gözlem: Boynunu düzeltiyor.]');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Sevim Hanım’ı korumak için bir yeri söylemedim. Gerisi doğru.' : 'Avukat yalan söylemez, eksik söyler.'; } },
      { id: 'avukat', k: K.avukat, c: 'Kendi avukatımım. Ama bir meslektaş çağırırım.' }
    ],
    devam: { aksam: true, kapi: true, katil: true },
    belge: {
      'ka-fark': '[Gözlem: Yedilerin üstünde çizgilere bakıyor.] Ben yazmadım. Pek çok kişi böyle yazar.',
      'ka-misafir': '[Gözlem: Üçüncü satırın notunu okurken sağ eli duruyor.] Memurun ön notu. Hükmü yok.',
      'ka-otopsi': '14.30... Kar, soğuk... uzmanlar yanılır.',
      'ka-sevim2': '[Gözlem: Gözlerini kapatıyor.] Sevim yanlış hatırlıyor. Balkona çıktım.',
      'ka-ptt': 'Memur pansiyonun ortağı sandı herhalde.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  S.ekle('ka-umit', {
    ad: 'Ümit', konuAdlari: KA_KONU, agirlar: KA_AGIR,
    serbest: ['Ne desem bilmiyorum. [Gözlem: Montunun iç cebini yokluyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Ümit Tosun. Yirmi dört yaşındayım. Nâzım Erdem amcamdı. Bursa’da okuyorum.' },
      {
        id: 'aksam', k: k(K.aksam, KA.kayak), ifade: { id: 'ut1a', t: 'Öğleden sonra odasındaydı; kayağa hiç binmedi.' }, c: function (x) {
          if (x.goster('ka-kayak') || x.celiski('ka-c1')) return 'Kayağa bindim. 13.40’tan 16.10’a kadar. Odamda broşür vardı, kayakla çıkınca polis bulmaz sandım. [Gözlem: Omuzları düşüyor.]';
          return 'Odamdaydım, kitap okudum. Kayağa hiç binmedim, bu fırtınada çılgınlık olur.';
        }
      },
      {
        id: 'ptt', k: k(KA.telgraf, KA.baston), c: function (x) {
          if (x.goster('ka-umit2') || x.celiski('ka-c1')) return '14.45’te PTT’nin önünden geçtim. Kapıdan kasketli, kar gözlüklü biri çıktı. Amcamın kabanı. Ama amcam topallardı; bu adam uzun adımlarla gidiyordu, benden yarım baş uzundu.';
          return 'PTT’ye gitmedim. Telgrafın amcamdan olduğunu söylüyorlar.';
        }
      },
      { id: 'brosur', k: KA.brosur, c: function (x) { return x.goster('ka-arama') ? 'Broşürler arkadaşların. Okuduk, dağıtmadık. Hapse girmek istemem, o yüzden sustum. [Gözlem: Başını öne eğiyor.]' : 'Odamda kitap var, yasak bir şey yok. Aramak isterseniz arayın.'; } },
      { id: 'nazim', k: KA.nazim, c: 'Amcam bana okul parası verirdi. Borçluyum ona. Kavga ettiysek bile, küçük şeylerdi.' },
      { id: 'miras', k: KA.miras, c: 'Mirastan haberim yok. Kenan Bey vasiyetin bir kopyasında benim payım küçük diyordu, razıydım.' },
      { id: 'kenan', k: KA.kenan, c: function (x) { return x.goster('ka-sevim2') ? 'Kenan Bey... boyu benden uzun. Aklıma geldi şimdi.' : 'Kenan Bey Amcamın avukatı. Çok kibar.'; } },
      { id: 'sevim', k: KA.sevim, c: 'Sevim Yenge hep sessizdi. Amcamla pek konuşmazlardı.' },
      { id: 'mazhar', k: KA.mazhar, c: 'Mazhar Bey ipotek yüzünden amcama sinirliydi. Çay saatinde bile bakmazdı.' },
      { id: 'kaban', k: KA.kaban, c: function (x) { return (x.goster('ka-umit2') || x.celiski('ka-c1')) ? 'Amcamın kabanı koyu yeşil, kasketi tüvit. İkisini de PTT’nin önünde görmüştüm.' : 'Amcamın kabanı koyu yeşil, kasketi tüvit. Herkes tanır.'; } },
      { id: 'borc', k: KA.borc, c: 'Pansiyoncunun amcama borcu vardı, sabah bağırıştıklarını duydum. Benim borcum yalnız okul parası.' },
      { id: 'polis', k: KA.polis, c: 'Komiser Bey kimliklere baktı. Bende başka kimlik yok, yasak da yok demiştim. Yalandı.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('ka-umit2') ? 'Boyu benden uzun biri. Kenan Bey ya da... bilmiyorum.' : 'Pansiyoncu. Borcu vardı.'; } },
      { id: 'katil', k: K.katil, c: 'Amcamı ben öldürmedim. [Gözlem: Ellerini dizlerinin arasına sıkıştırıyor.]' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Kayağı söylemedim, broşürleri saklamak için.' : 'Yalan söylemiyorum.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukatım yok. Kenan Bey’e güvenmem gerekir ama...' }
    ],
    devam: { aksam: true, ptt: true },
    belge: {
      'ka-kayak': '[Gözlem: 13.40 satırına bakıyor.] Benim imzam.',
      'ka-arama': '[Gözlem: Yasaklı broşür satırında duruyor.] Bunlar benim değil, arkadaşların.',
      'ka-umit2': '[Gözlem: Gözleri doluyor.] Bunu söylemek istemedim.',
      'ka-misafir': 'Boyumu yazmışlar, 1,78. Kenan Bey benden uzun.',
      _: 'Bu belge bana bir şey söylemiyor.'
    }
  });
})();
