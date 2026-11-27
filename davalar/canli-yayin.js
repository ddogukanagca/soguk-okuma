/* Dosya: canli-yayin. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'canli-yayin', zorluk: 1,
    no: 'Dosya 1971/0302',
    baslik: 'Canlı Yayın',
    yer: 'Ankara Radyosu, Ankara',
    brifing: [
      '2 Mart 1971 Salı akşamı Ankara Radyosu’nda “Kıyıdaki Ev” adlı radyo oyunu saat dokuzdan ona kadar canlı yayınlanırken, Radyo Tiyatrosu Şefi Sadi Karaman (54) birinci kattaki plak arşivinde, boynunda bir mikrofon kablosuyla ölü bulundu. Ölüm saati yayının ortasına düşüyordu.',
      'Oyunun bütün oyuncuları yayın boyunca mikrofon başındaydı; sesleri yüz binlerce radyoda duyulmuştu. Savcılık bunu “bütün binanın alibisi” saydı ve fail, dışarıdan gelen biri olarak kayda geçti. On gün sonra 12 Mart muhtırası geldi; dosya raflara kalktı.',
      'Senden istenen sade: ölüm saatinde (21.05-21.35) kimin gerçekte nerede olduğunu çıkarmak. “Sesi radyodaydı” demek, “o dakikada mikrofondaydı” demek değildir. Üç kayda bak: yayın akış çizelgesi (hangi bölüm canlı, hangisi değil), santral defteri (kim kimi aradı) ve bina nöbet defteri (kim koridora girdi). Çelişki, bu kayıtlardan birinin bir şüphelinin “hiç ayrılmadım, hiç inmedim” sözüyle uyuşmadığı yerdir.'
    ],
    supheliler: [
      { id: 'cy-lutfu', ad: 'Lütfü Berkan', rol: '44, oyunun yazarı ve yönetmeni; yayın sırasında kontrol odasındaydı.' },
      { id: 'cy-nurettin', ad: 'Nurettin Soylu', rol: '47, oyunun başrol oyuncusu.' },
      { id: 'cy-aysel', ad: 'Aysel Perçin', rol: '38, oyuncu; ölenin eski sevgilisi.' },
      { id: 'cy-cevat', ad: 'Cevat Ünal', rol: '45, yayın ses teknisyeni.' }
    ],
    belgeler: [
      {
        id: 'cy-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '2 Mart 1971 Salı, 22.35'], ['Yer', 'Ankara Radyosu, birinci kat plak arşivi'], ['Düzenleyen', 'Kom. Muavini Orhan Ekmen']],
        metin: [
          'Sadi Karaman (54) arşiv odasının zemininde, plak raflarının dibinde sırtüstü yatıyor. Boynunda dolanmış 6 metrelik mikrofon kablosu; kablonun ucundaki etikette “KO-3” yazıyor. Cesedi 22.10’da gece odacısı Mustafa Dinç bulmuştur.',
          'Ölüm saati hekime göre 21.05 ile 21.35 arasıdır. Oda dağınık; Karaman’ın ceketinin iç cebi dışarı çevrilmiş. Cebinde kâğıt ya da mektup yok.',
          'Kablonun etiketi, kontrol odasının yedek malzeme kutusundaki üç kablodan birinin etiketidir; kutuda iki kablo kalmıştır.',
          'Yayın sırasında stüdyodaki oyuncuların tamamı yayında olduğundan, olay yerinde ve çevresinde dışarıdan giren biri aranmasına karar verilmiştir.',
          'Ekler: Ek-1 kroki; Ek-2 otopsi; Ek-3 kablo fotoğrafı; Ek-5 bina nöbet defteri. Dosyada Ek-4 (kontrol odası kablo çizelgesi) yok.'
        ]
      },
      {
        id: 'cy-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Otopsi raporu',
        alanlar: [['Tarih', '3 Mart 1971'], ['Kurum', 'Ankara Adli Tıp'], ['Maktul', 'Sadi Karaman']],
        metin: [
          'Ölüm nedeni, yumuşak ve kalın bir bağla yapılan boğmadır. Boyunda çapraz kıvrım izi; saldırgan arkadan, güçlü ve hızlı davranmıştır.',
          'Ölüm saati 21.05–21.35 arasıdır; tırnak altında yabancı doku yoktur.'
        ]
      },
      {
        id: 'cy-ozet', grup: 'Olay yeri', tur: 'tablo', ad: 'Gecenin özeti: bilinenler ve sorulacaklar',
        aciklama: 'Dosyayı açan kom. muavininin ilk özeti. Yalnız kesin bilinenler yazılı; geri kalanını belgeler ve ifadeler dolduracak.',
        sutunlar: ['Saat', 'Ne biliniyor', 'Nereden'],
        satirlar: [
          ['20.55', 'Sadi Karaman binanın birinci katına, plak arşivine indi.', 'Bina nöbet defteri'],
          ['21.00', '“Kıyıdaki Ev” canlı yayını başladı; 22.00’ye kadar sürecek.', 'Yayın akış çizelgesi'],
          ['21.05-21.35', 'Hekime göre Sadi Karaman bu yarım saatte, mikrofon kablosuyla arkadan boğuldu.', 'Otopsi raporu'],
          ['22.10', 'Gece odacısı arşivde cesedi buldu.', 'Olay yeri tutanağı'],
          ['?', 'Sorulacaklar: Ölüm aralığında kim nerede? Yayında sesi duyulan herkes gerçekten mikrofon başında mıydı? Kim yerinden kalktı, kim arşive indi?', 'Çelişkiler ve ifadeler']
        ]
      },
      {
        id: 'cy-akis', grup: 'Kayıtlar', tur: 'tablo', ad: 'Yayın akış çizelgesi: “Kıyıdaki Ev”, 2 Mart 1971',
        aciklama: 'Kontrol odası akış kâğıdı. Her satır bir bölümün yayına girdiği saati (saat.dakika:saniye), kimin konuştuğunu ve sesin nereden geldiğini gösterir. Kaynak sütunu: C stüdyodan canlı, B önceden kaydedilmiş bant, P plak.',
        sutunlar: ['Saat', 'Sahne', 'Konuşan', 'Kaynak'],
        satirlar: [
          ['21.00:00', 'Anons ve giriş müziği', 'Spiker, plak', 'P'],
          ['21.02:30', 'Sahne 1', 'Nurettin, Aysel', 'C'],
          ['21.12:10', 'Sahne 3, monolog', 'Nurettin', 'B'],
          ['21.24:20', 'Sahne 4', 'Nurettin, Aysel', 'C'],
          ['21.38:00', 'Sahne 5 ve final', 'Nurettin, Aysel, figüranlar', 'C'],
          ['21.58:30', 'Kapanış anonsu', 'Spiker', 'C']
        ]
      },
      {
        id: 'cy-santral', grup: 'Kayıtlar', tur: 'tablo', ad: 'Dahili santral kaydı, 2 Mart 1971 akşamı',
        aciklama: 'Radyo binası santralinin dahili arama defteri. Dahili 118 plak arşivi, 214 kontrol odası, 301 müdür odası, 105 kapı nöbetçisidir. Süre, görüşmenin ne kadar sürdüğüdür.',
        sutunlar: ['Saat', 'Arayan', 'Aranan', 'Süre'],
        satirlar: [
          ['20.12', 'Dahili 118 (plak arşivi)', 'Dahili 301 (müdür odası)', '2 dk'],
          ['21.09', 'Dahili 118 (plak arşivi)', 'Dahili 214 (kontrol odası)', '40 sn'],
          ['21.58', 'Dahili 214 (kontrol odası)', 'Dahili 118 (plak arşivi)', 'cevap yok'],
          ['22.12', 'Dahili 105 (kapı nöbetçisi)', 'Dahili 301 (müdür odası)', '1 dk']
        ]
      },
      {
        id: 'cy-nobet', grup: 'Kayıtlar', tur: 'tablo', ad: 'Bina nöbet defteri, birinci kat koridoru',
        aciklama: 'Gece odacısı Mustafa Dinç’in birinci kat koridoruna kimin ne zaman girip çıktığını yazdığı kayıt. Arşiv bu koridorun sonundadır.',
        sutunlar: ['Saat', 'Kim', 'Yön', 'Not'],
        satirlar: [
          ['20.55', 'Sadi Karaman', 'giriş', 'Arşive indi.'],
          ['21.18', 'Aysel Perçin (oyuncu)', 'giriş', 'Kırmızı eşarplı; arşive doğru yürüdü.'],
          ['21.22', 'Aysel Perçin', 'çıkış', 'Hızlı adımla stüdyoya döndü.'],
          ['22.10', 'M. Dinç', '-', 'Arşiv kapısı aralık; cesedi gördü, kapıdan haber verdi.']
        ]
      },
      {
        id: 'cy-bantdefter', grup: 'Kayıtlar', tur: 'tablo', ad: 'Bant odası makara defteri',
        aciklama: 'Kontrol odasının yanındaki bant odasının makara (bant) çıkış kaydı. Bant odasından makara alan imzalar; yani imzalı satırda imza sahibi o dakikada bant odasındadır.',
        sutunlar: ['Saat', 'Makara', 'İş', 'İmza'],
        satirlar: [
          ['19.30', 'M-1', 'Sahne 3 monolog kaydı (deneme)', 'C. Ünal, S. Karaman'],
          ['21.12', 'M-1', 'Yayına verildi', 'C. Ünal'],
          ['21.15', 'M-2', 'Final efektleri çekildi', 'C. Ünal'],
          ['21.24', 'M-1', 'Yayından alındı', 'C. Ünal']
        ]
      },
      {
        id: 'cy-lutfu1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Lütfü Berkan', kisi: 'Lütfü Berkan',
        satirlar: [
          { k: 'C', id: 'cy-lb1a', t: 'Yayın boyunca kontrol odasından hiç çıkmadım; o saatlerde telefon da çalmadı.' },
          { k: 'C', id: 'cy-lb1b', t: 'Sadi Bey’le aram iyiydi; son görüşmemiz öğleden sonra provadaydı.' },
          { k: 'C', id: 'cy-lb1c', t: 'Cevat bütün yayın boyunca yanımdaydı; ikimiz de masadan kalkmadık.' },
          { k: 'C', id: 'cy-lb1d', t: 'Kıyıdaki Ev benim eserimdir, hiçbir yabancı metinden alıntı değildir.' },
          { k: 'G', t: 'Kravatını gevşetip yeniden bağlıyor; boğazını sık sık temizliyor.' }
        ]
      },
      {
        id: 'cy-nurettin1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Nurettin Soylu', kisi: 'Nurettin Soylu',
        satirlar: [
          { k: 'C', id: 'cy-nt1a', t: 'Yayın boyunca stüdyodaydım, mikrofonun başından ayrılmadım. Sesimi bütün Türkiye duydu.' },
          { k: 'C', id: 'cy-nt1b', t: 'Sadi Bey’le aram işten ibaretti; bana sert davranırdı ama kin tutmazdım.' },
          { k: 'C', id: 'cy-nt1c', t: 'İçki içmem; bir yıldır bırakmıştım.' },
          { k: 'G', t: 'Parmakları hafifçe titriyor; ellerini cebine sokuyor.' }
        ]
      },
      {
        id: 'cy-aysel1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Aysel Perçin', kisi: 'Aysel Perçin',
        satirlar: [
          { k: 'C', id: 'cy-ay1a', t: 'Sadi Bey’i o akşam hiç görmedim; birinci kata, arşive hiç inmedim.' },
          { k: 'C', id: 'cy-ay1b', t: 'Sahne 4 ve 5’te stüdyodaydım; aralarda yeşil odada bekledim.' },
          { k: 'C', id: 'cy-ay1c', t: 'Sadi Bey’le ilişkimiz sadece işti.' },
          { k: 'G', t: 'Kırmızı eşarbının ucunu bükerek soruları dinliyor.' }
        ]
      },
      {
        id: 'cy-cevat1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Cevat Ünal', kisi: 'Cevat Ünal',
        satirlar: [
          { k: 'C', id: 'cy-cv1a', t: 'Yayın boyunca ses masamdan hiç ayrılmadım; işimin kuralı bu.' },
          { k: 'C', id: 'cy-cv1b', t: 'Lütfü Bey yanımdaydı. Telefon çalmadı, çalsa ben açardım.' },
          { k: 'C', id: 'cy-cv1c', t: 'Kablo yedek kutusu benim sorumluluğumdadır; üç kablo vardı, ne zaman biri eksildi bilmiyorum.' },
          { k: 'G', t: 'Gözleri sürekli saatinde; ellerini masaya düz koymuş.' }
        ]
      },
      {
        id: 'cy-dokum', grup: 'Olay yeri', tur: 'bulmaca', tip: 'isaretle', mod: 'metin', ad: 'Yayın kontrol bandı dökümü',
        aciklama: 'Yayın, kontrol odasında bir banda daha kaydedilmiş. Teknisyenin döküm notları: canlı bölümlerde stüdyonun oda sesi (saat tıkırtısı, ayak sesi, uğultu) vardır; bantta ise oda sesi yalnız bir kez ve değişmeden akar. Bandın yayına girdiği ve çıktığı kesik yerleri ile oda sesindeki farkı işaretle.',
        metin: [
          '21.11:40 Nurettin canlı: Kapıyı açtım, rüzgâr içeri doldu. Oda sesi: saat tıkırtısı, hafif uğultu, mikrofon önünde ayak sesi.',
          '21.12:10 ÇIT. Nurettin: Karanlık bir odaydı, kimse yoktu. Oda sesi: şşş bant gürültüsü, saat tıkırtısı yok.',
          '21.18:00 Nurettin: Yağmur dinmişti, sokak ıslaktı. Oda sesi: aynı bant gürültüsü, aynı ritim.',
          '21.24:20 ÇIT. Nurettin canlı: Kapıyı kapattım. Oda sesi: saat tıkırtısı döndü, ayak sesi, uğultu.'
        ],
        hedefler: [
          { id: 'k1', paragraf: 1, kelime: 'ÇIT', t: 'Birinci kesik, 21.12:10: canlı ses biter, bant girer.' },
          { id: 'k2', paragraf: 1, kelime: 'yok', t: 'Oda sesinde saat tıkırtısı yok: bantta stüdyonun canlı sesi yok.' },
          { id: 'k3', paragraf: 3, kelime: 'ÇIT', t: 'İkinci kesik, 21.24:20: bant biter, canlı ses geri gelir.' }
        ],
        acar: ['cy-bant'],
        basari: '21.12:10 ile 21.24:20 arasında yayındaki ses canlı değil; on iki dakikalık bir bant akmış. Bant laboratuvara gönderildi.'
      },
      {
        id: 'cy-bant', grup: 'Olay yeri', tur: 'rapor', ad: 'Yayın bandı laboratuvar raporu', kilitli: true,
        alanlar: [['Tarih', '5 Mart 1971'], ['Kurum', 'Ankara Radyosu Teknik Daire Başkanlığı'], ['Konu', 'Sahne 3, monolog bölümü']],
        metin: [
          'Yayına 21.12:10’da girip 21.24:20’de çıkan bölüm, aynı gün 19.30’da stüdyo 2’de kaydedilmiş, 12 dakika 10 saniyelik bir banttır. Bandın başında Sadi Karaman’ın sesi duyulur: “Nurettin, bunu bana bir daha yaptırma. Deneme kaydı, saat 19.32. Sigorta.”',
          'Bölümün oda sesi bir kez kaydedilmiştir ve 12 dakika boyunca birebir tekrar eder; stüdyonun canlı oda sesi yoktur. Yayını dinleyen biri canlı sansa da bölüm banttır.',
          'Sonuç: 21.12:10 ile 21.24:20 arasında başrol oyuncusu mikrofon başında bulunmak zorunda değildi. Bant, kontrol odasındaki makineden verilmiş; makine masadan kumanda edilebilir, ayrıca çalıştırmaya gerek yoktur.'
        ]
      },
      {
        id: 'cy-cevat2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Cevat Ünal (2)', kisi: 'Cevat Ünal', kilitli: true,
        satirlar: [
          { k: 'C', id: 'cy-cv2a', t: 'Şef 21.09’da aradı, Lütfü Bey’i istedi. Telefonu ben açtım. Lütfü Bey “iki dakikalığına” deyip arka merdivenden çıktı.' },
          { k: 'C', id: 'cy-cv2b', t: '21.12’de bandı başlattım, ikinci makarayı çekmek için bant odasına geçtim. 21.13’ten 21.22’ye kadar kapı kapalıydı.' },
          { k: 'C', id: 'cy-cv2c', t: 'Döndüğümde Lütfü Bey yerindeydi; ceketini çıkarmıştı, nefes nefeseydi, “sıcak” dedi.' },
          { k: 'C', id: 'cy-cv2d', t: 'Masadan hiç ayrılmadım dedim, çünkü ayrılmak yasak; işimi kaybetmekten korktum. Kablo kutusuna o akşam kimse dokunmadı sanıyordum.' },
          { k: 'G', t: 'Ellerini masaya bastırıyor; sesi kısık.' }
        ]
      },
      {
        id: 'cy-kantin', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Rasim Işık, kantin görevlisi', kisi: 'Rasim Işık', kilitli: true,
        satirlar: [
          { k: 'G', t: 'Tanık 51 yaşında. İfade 4 Mart’ta alınmış, dosyaya işlenmemiş.' },
          { k: 'C', id: 'cy-kn1a', t: '2 Mart akşamı 21.13 sularında Nurettin Bey kantine geldi, iki duble rakı içti; kimseye söylemememi rica etti.' },
          { k: 'C', id: 'cy-kn1b', t: '21.23’te bardağı bırakıp koşarak çıktı, yayına yetişecekmiş. Elleri titriyordu.' },
          { k: 'C', id: 'cy-kn1c', t: 'Nurettin Bey o sırada hiçbir yere gitmedi, yalnız kantindeydi. Başka kimse yoktu.' }
        ]
      },
      {
        id: 'cy-aysel2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Aysel Perçin (2)', kisi: 'Aysel Perçin', kilitli: true,
        satirlar: [
          { k: 'C', id: 'cy-ay2a', t: 'İndim. Monolog sırasında 21.18’de arşive indim; Sadi’yi eski mektuplarım için görecektim. Yerde yatıyordu, boynunda kablo vardı, ölmüştü.' },
          { k: 'C', id: 'cy-ay2b', t: 'Ceketinin iç cebinde eski mektuplarımı aldım, kimse okumasın diye. Sonra koştum, 21.24’te sahneye yetiştim.' },
          { k: 'C', id: 'cy-ay2c', t: 'Arşive yaklaşırken arka merdivenden biri çıkıyordu; ayak seslerini duydum, yüzünü görmedim. Erkekti, ayakkabısı sertti.' },
          { k: 'C', id: 'cy-ay2d', t: 'Sadi dün akşam bana “Lütfü’nün oyunu bir İtalyan radyo oyununun çevirisi, yayından sonra müdüre götüreceğim” demişti.' },
          { k: 'G', t: 'Eşarbını boynundan çıkarıp dizine bırakıyor.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'cy-c1', ifade: 'cy-lb1a', kanit: 'cy-santral', satir: 'r1', acar: ['cy-cevat2'], sonuc: 'Lütfü Berkan kontrol odasından hiç çıkmadığını ve o saatlerde telefonun çalmadığını söylemişti. Santral kaydına göre 21.09’da arşivden (118) kontrol odasına (214) 40 saniyelik bir arama yapılmış: telefon çalmış. Aramayı Sadi Karaman yapmıştı ve ölüm aralığı o sırada başlıyordu. Telefonu kimin açtığı sorusuyla Cevat Ünal yeniden sorgulandı.' },
      { id: 'cy-c2', ifade: 'cy-nt1a', kanit: ['cy-akis', 'cy-bantdefter'], satir: { 'cy-akis': 'r2', 'cy-bantdefter': ['r0', 'r1', 'r3'] }, acar: ['cy-kantin'], sonuc: 'Nurettin Soylu yayın boyunca mikrofon başında olduğunu, sesini bütün Türkiye’nin duyduğunu söylemişti. Akış çizelgesinde 21.12:10’da başlayan Sahne 3 monoloğunun kaynağı “B”, yani bant; bant odası defteri de aynı bandın 19.30’da kaydedildiğini, 21.12’de yayına verilip 21.24’te alındığını yazıyor. O on iki dakikada radyodaki ses canlı değildi; Nurettin mikrofon başında bulunmak zorunda değildi. Nerede olduğu sorusuyla kantin görevlisinin ifadesi dosyaya girdi.' },
      { id: 'cy-c3', ifade: 'cy-ay1a', kanit: 'cy-nobet', satir: ['r1', 'r2'], acar: ['cy-aysel2'], sonuc: 'Aysel Perçin birinci kata, arşive hiç inmediğini söylemişti. Nöbet defterine göre kırmızı eşarplı Aysel Perçin 21.18’de arşive doğru yürümüş, 21.22’de hızlı adımla stüdyoya dönmüş. Ölüm aralığının tam ortasında arşiv koridorundaydı. Aysel yeniden sorgulandı.' },
      { id: 'cy-c4', ifade: 'cy-cv1a', kanit: 'cy-bantdefter', satir: 'r2', acar: [], sonuc: 'Cevat Ünal yayın boyunca ses masasından hiç ayrılmadığını söylemişti. Bant odası defterinde 21.15’te ikinci makarayı (final efektleri) çektiği kendi imzasıyla kayıtlı: o dakikada masada değil, bant odasındaydı.' },
      { id: 'cy-c5', ifade: 'cy-lb1c', kanit: 'cy-bantdefter', satir: 'r2', acar: [], sonuc: 'Lütfü Berkan Cevat’ın bütün yayın boyunca yanında olduğunu, ikisinin de masadan kalkmadığını söylemişti. Defter, Cevat’ın 21.15’te bant odasında olduğunu gösteriyor; yani o dakikada Lütfü kontrol odasında yalnızdı ya da orada değildi. İkisinin sözü birbirini tutmuyor.' }
    ],
    rapor: {
      katil: {
        soru: 'Sadi Karaman’ı kim öldürdü?',
        secenekler: [
          { id: 'cy-lutfu', t: 'Lütfü Berkan' }, { id: 'cy-nurettin', t: 'Nurettin Soylu' }, { id: 'cy-aysel', t: 'Aysel Perçin' },
          { id: 'cy-cevat', t: 'Cevat Ünal' }, { id: 'kimse', t: 'Kimse; dışarıdan gelen biri' }
        ],
        dogru: 'cy-lutfu'
      },
      yontem: {
        soru: 'Nasıl?',
        secenekler: [
          { id: 'bant', t: 'Önceden kaydedilmiş bölüm yayında akarken yerinden sessizce çıkıp arşive indi, kabloyla boğdu ve geri döndü.' },
          { id: 'dis', t: 'Yayın sürerken dışarıdan biri arka merdivenden girip kabloyla boğdu; bina içindekiler yayında sayıldığı için kimse sorgulanmadı.' },
          { id: 'sonra', t: 'Cinayet yayından sonra, 22.00’den sonra işlendi; ölüm saati sonradan geriye çekilerek yayın saatine uydurulmuş gösterildi.' },
          { id: 'intihar', t: 'Adam kablo ile kendi yaşamına son verdi; yayın biter bitmez bulunduğu için polis cinayet sandı.' }
        ],
        dogru: 'bant'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'intihal', t: 'Ölen, bir eserin yabancı bir metinden çevrildiğini belgelemişti ve ertesi sabah müdüre bildirecekti; itibar ve görev kaybı yaklaşıyordu.' },
          { id: 'ask', t: 'Ölen, eski sevgilisinin yeni dizideki rolünü elinden almıştı; kadın bunun öcünü almak istedi.' },
          { id: 'icki', t: 'Ölen, içki yüzünden bir sanatçıyı kadrodan çıkaracaktı; sanatçı geçimini ve adını kaybedecekti.' },
          { id: 'cihaz', t: 'Ölen, yayın cihazlarının satıldığını fark etmişti ve soruşturma açtıracaktı; cihazları satan kişi işini kaybetmekten korktu.' }
        ],
        dogru: 'intihal'
      },
      kanit: {
        anahtar: ['cy-olay', 'cy-otopsi', 'cy-akis', 'cy-santral', 'cy-nobet', 'cy-bantdefter', 'cy-lutfu1', 'cy-nurettin1', 'cy-aysel1', 'cy-cevat1', 'cy-bant', 'cy-cevat2', 'cy-kantin', 'cy-aysel2'],
        agirlar: ['cy-bant', 'cy-cevat2', 'cy-kantin', 'cy-aysel2', 'cy-santral', 'cy-akis', 'cy-bantdefter', 'cy-nobet'],
        agir: 3
      }
    },
    iz: {
      belge: 'cy-olay', satir: 'm4',
      bulundu: 'Ekler satırında Ek-3 ve Ek-5 var, Ek-4 yok. Dosyada Ek-3 ile Ek-5 yan yana; arada kurumuş bir karanfil yaprağı. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: kontrol odası kablo çizelgesi, 1984’te kurumun üst düzey yöneticisi olan eski yönetmenin işine yaradı. Sayfa şubat 1984’te çıkarıldı.',
      kart: {
        baslik: 'Dosya zimmet kartı: 1971/0302',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '11.03.1971 | giriş | Ş. Ayhan    | -',
          '22.09.1971 | çıkış | Ş. Ayhan    | K.S.',
          '29.09.1971 | iade  | Ş. Ayhan    | K.S.',
          '06.02.1984 | çıkış | H. Kalın    | T.B.',
          '21.08.1984 | iade  | H. Kalın    | T.B.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle.'
      }
    },
    itiraf: [
      'Dosya kapandı. Kısaca: Sadi Karaman’ı oyunun yazarı ve yönetmeni Lütfü Berkan öldürdü. Yayın sürerken, saat 21.09’dan sonra, kontrol odasından “iki dakikalığına” diyerek ayrıldı. Başrol oyuncusunun monoloğu o sırada önceden kaydedilmiş bantla veriliyordu (21.12-21.24), ses teknisyeni bandı başlatıp bant odasına geçmişti; Lütfü arka merdivenden arşive indi, yedek kablo kutusundan aldığı kabloyla Sadi’yi boğdu ve dönüp masasına oturdu. Herkesin sesi radyoda duyulduğu için “bütün bina yayındaydı” sanıldı.',
      'Kim ne zaman nerede? 21.09: Sadi arşivden aradı, Lütfü kalkıp indi. 21.12: bant başladı, Nurettin kantine geçip içki içti, Cevat bant odasına gitti (21.13-21.22). 21.18: Aysel eski mektupları için arşive indi ve Sadi’yi ölü buldu; arka merdivenden çıkan sert ayakkabılı bir erkek duydu. 21.22: Lütfü kontrol odasına döndü, ceketi terden ıslaktı. 21.24: canlı yayın geri geldi. Nedeni: Sadi, “Kıyıdaki Ev”in bir İtalyan radyo oyunundan çeviri olduğunu belgelemişti ve ertesi sabah müdüre gidecekti.',
      'Lütfü Berkan 2009’da, seksen iki yaşında öldü. Kızı Nesrin Berkan (66), babasının çalışma masasında mühürlü bir zarf buldu; üzerinde “Ankara Radyosu Sadi Karaman dosyası için” yazıyordu. Zarfı kendisi dosyaya getirdi.',
      '“Sadi 21.09’da aradı. “Kıyıdaki Ev’in İtalyan oyununun çevirisi olduğunu biliyorum, yayından sonra müdüre gidiyorum” dedi. Cevat’a iki dakikalığına gidiyorum dedim, arka merdivenden indim. Bant on iki dakikaydı, Cevat’ın masadan kalkacağını biliyordum. Arşivde yedek kutudan aldığım kabloyla arkadan boğdum.',
      'Yukarı çıkarken ceketim terden sırılsıklamdı. Kimse benden şüphelenmedi, çünkü herkes yayını dinlemişti. Aysel’in bana baktığını sandım, ama göz göze gelmedik. Otuz sekiz yıl sonra bile Kıyıdaki Ev’i her duyduğumda arşivin kapısını görürüm.”',
      'Nurettin Soylu 1990’da, Aysel Perçin (93) Ankara’da bir huzurevinde, Cevat Ünal 2001’de öldü. Sadi Karaman’ın adı bugün radyo ödüllerinden birine verilmiştir.'
    ]
  });

  var AKS = K.aksam.filter(function (w) { return !/dogrula|kanitla|goren|kim gordu/.test(w); });
  var CY = {
    yayin: ['yayin', 'canli', 'oyun', 'kiyidaki', 'sahne', 'studyo', 'anons', 'spiker'],
    bant: ['bant', 'makara', 'kayit', 'monolog', 'prova', 'teyp', 'kesik', 'deneme', 'sigorta'],
    telefon: ['telefon', 'dahili', 'santral', 'aradi', 'arama', 'zil'],
    kablo: ['kablo', 'mikrofon kablo', 'bogul', 'bogma', 'ko-3', 'yedek', 'kutu', 'alet', 'etiket'],
    arsiv: ['arsiv', 'plak', 'merdiven', 'koridor', 'birinci kat', 'arka merdiven', 'odaci'],
    kontrol: ['kontrol odasi', 'kontrol', 'ses masasi', 'teknisyen', 'masadan', 'masa ', 'yonetmen'],
    sadi: ['sadi', 'karaman', 'dram sefi', 'maktul', 'sef '],
    lutfu: ['lutfu', 'berkan', 'yazar'],
    nurettin: ['nurettin', '=soylu', 'basrol'],
    aysel: ['aysel', 'percin', 'oyuncu', 'aktris'],
    cevat: ['cevat', 'unal', 'ses teknisyeni'],
    intihal: ['intihal', 'alinti', 'italyan', 'mudur', 'eser', 'telif', 'cevirisi', 'cevir', 'ceviri', 'yabanci', 'kimden', 'kopya', 'calinti', 'tercume'],
    icki: ['icki', 'raki', 'kantin', 'titrem', 'bardak', 'duble', 'ayik'],
    ask: ['sevgili', 'mektup', 'eski', 'iliski', 'ask'],
    para: k(K.para, ['zimmet', 'cihaz', 'envanter', 'maas', 'terfi']),
    nobet: ['nobet', 'mustafa', 'defter', 'giris cikis', 'kapi nobetcisi'],
    muhtira: ['muhtira', '12 mart', 'siyaset', 'savcilik', 'karar']
  };
  var CY_AGIR = ['cy-bant', 'cy-cevat2', 'cy-kantin', 'cy-aysel2'];
  var CY_KONU = 'o akşam, canlı yayın ve bant, kontrol odası ve telefon, plak arşivi, mikrofon kablosu, Sadi Karaman, içki ve kantin, oyunun yazarı';
  function DOG(t) { return { id: 'dogrula', w: 1.4, k: ['dogrula', 'kim gordu', 'tanigin', 'kanitla', 'seni goren', 'sizi goren', 'tanik'], c: t }; }

  S.ornekEkle('canli-yayin', {
    _: [
      { baslik: 'Gece', sorular: ['Yayın sırasında kimler stüdyodaydı?', 'Kontrol odasında kimler vardı?', 'Sadi Bey arşive neden indi?', 'Kablo nereden gelmişti?'] },
      { baslik: 'Belge', sorular: [{ q: 'Sahne 3 canlı mıydı?', gerek: { okundu: 'cy-akis' } }, { q: 'Santral kaydında ne var?', gerek: { okundu: 'cy-santral' } }, { q: 'Nöbet defterinde adınız neden var?', gerek: { okundu: 'cy-nobet' } }] }
    ],
    'cy-lutfu': [{ baslik: 'Lütfü', sorular: ['Oyunu nereden esinlendiniz?', 'Sadi Bey’le tartıştınız mı?', 'Cevat yanınızda mıydı?'] }],
    'cy-nurettin': [{ baslik: 'Nurettin', sorular: ['Monolog sırasında neredeydiniz?', 'Sadi Bey sizden memnun muydu?', 'İçki içer misiniz?'] }],
    'cy-aysel': [{ baslik: 'Aysel', sorular: ['Sadi Bey’le ilişkiniz neydi?', 'Yeşil odada kimler vardı?', 'Kırmızı eşarp sizin mi?'] }],
    'cy-cevat': [{ baslik: 'Cevat', sorular: ['Bandı kim başlattı?', 'Yedek kablo kutusu kimdeydi?', 'Bant odasına ne zaman girdiniz?'] }]
  });

  S.ekle('cy-lutfu', {
    ad: 'Lütfü', konuAdlari: CY_KONU, agirlar: CY_AGIR,
    serbest: ['Yazarlıktan başka bir şey sorun, anlamadım.', 'Bilmiyorum. [Gözlem: Kravatını düzeltiyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Lütfü Berkan. Kırk dört yaşındayım. Radyo oyunları yazar, yönetirim; Kıyıdaki Ev benim.' },
      { id: 'aksam', k: k(AKS, ['kontrol odasi', 'yayin boyunca']), ifade: { id: 'cy-lb1a', t: 'Yayın boyunca kontrol odasından hiç çıkmadım; telefon da çalmadı.' }, c: function (x) {
          if (x.goster('cy-santral') || x.celiski('cy-c1')) return 'Telefon... çaldı, evet. Sadi aradı, “bir şey konuşalım” dedi. Ona yayın sırasında gidemeyeceğimi söyledim. [Gözlem: Boğazını temizliyor.]';
          return 'Yayın boyunca kontrol odasından hiç çıkmadım; o saatlerde telefon da çalmadı.';
        } },
      DOG('Cevat Ünal yanımdaydı. Bütün yayın boyunca masa başında ikimiz de vardık.'),
      { id: 'kontrol', k: CY.kontrol, ifade: { id: 'cy-lb1c', t: 'Cevat bütün yayın boyunca yanımdaydı.' }, c: function (x) {
          if (x.goster('cy-bantdefter') || x.celiski('cy-c5')) return 'Cevat bir ara bant odasına gitmiş olabilir; ben iş yaparken her şeye bakamam. [Gözlem: Gözlerini kısıyor.]';
          return 'Cevat bütün yayın boyunca yanımdaydı; ikimiz de masadan kalkmadık.';
        } },
      { id: 'sadi', k: CY.sadi, ifade: { id: 'cy-lb1b', t: 'Sadi Bey’le aram iyiydi.' }, c: function (x) { return x.goster('cy-aysel2') ? 'Sadi benimle konuşmak istedi, evet. Oyunun kaynağını sormak istiyordu. Reddettim. [Gözlem: Kravatını sıkıyor.]' : 'Sadi Bey’le aram iyiydi. Zor biriydi ama işini bilirdi.'; } },
      { id: 'intihal', k: CY.intihal, ifade: { id: 'cy-lb1d', t: 'Kıyıdaki Ev benim eserimdir, yabancı metinden alıntı değildir.' }, c: function (x) {
          if (x.goster('cy-aysel2')) return 'İtalyan bir oyundan ilham aldım, doğru. Çeviri demek ağır olur. Ama hayır, Sadi’yi bu yüzden öldürecek değildim. [Gözlem: Gözlüğünü çıkarıyor.]';
          return 'Kıyıdaki Ev benim eserimdir, hiçbir yabancı metinden alıntı değildir. Üç ay yazdım.';
        } },
      { id: 'yayin', k: CY.yayin, c: 'Yayın kusursuz gitti. Nurettin’in monoloğu yayının en güzel yeriydi, mektuplar yağdı.' },
      { id: 'bant', k: CY.bant, c: function (x) { return x.goster('cy-bant') ? 'Monolog bant mı? Sadi öyle istedi; Nurettin’in sesi titriyordu. Bunu yönetmen olarak ben de biliyordum. Gizlemedim ki.' : 'Bant mı? Radyoda efekt bantları, plaklar hep kullanılır. Canlı bir oyunun bütününü anlatamam.'; } },
      { id: 'kablo', k: CY.kablo, c: function (x) { return x.goster('cy-olay') ? 'Yedek kablo kutusu kontrol odasındadır; herkes ulaşır. Bu bir şey kanıtlamaz.' : 'Mikrofon kablosu mu? Radyoda yüzlercesi vardır.'; } },
      { id: 'nurettin', k: CY.nurettin, c: 'Nurettin iyi oyuncudur ama içkiye düşkündü. O gece de... bilmiyorum.' },
      { id: 'aysel', k: CY.aysel, c: function (x) { return x.goster('cy-nobet') ? 'Aysel’in o saatte aşağıda olması... Sadi’yle bir geçmişleri vardı. Ben karışmam.' : 'Aysel Hanım değerli bir oyuncu. Sadi’yle eski arkadaşlardı.'; } },
      { id: 'cevat', k: CY.cevat, c: 'Cevat çok sorumlu bir teknisyendir; masasından kalkmaz.' },
      { id: 'arsiv', k: CY.arsiv, c: 'Plak arşivi birinci kattadır; yayın sırasında bir şey almak için inen olur. Ben hiç inmedim.' },
      { id: 'icki', k: CY.icki, c: 'Nurettin’in içkisini bütün radyo bilir. Sadi onu kadrodan çıkarmayı düşünürdü.' },
      { id: 'nobet', k: CY.nobet, c: 'Odacı Mustafa her şeyi deftere geçirir; ben defterlere bakmam.' },
      { id: 'para', k: CY.para, c: 'Telif ücretleri kuruşuna kadar ödenirdi. Para benim derdim değil, eser derdim.' },
      { id: 'muhtira', k: CY.muhtira, c: 'On gün sonra muhtıra geldi, herkes başka şeylerle meşgul oldu. Dosya da bu yüzden uyudu, bence.' },
      { id: 'telefon', k: CY.telefon, c: function (x) { return x.goster('cy-santral') ? 'Kontrol odasının telefonu çaldı, doğru; Sadi’ydi. Konuşmamız kısa sürdü, gidemeyeceğimi söyledim.' : 'Kontrol odasında telefon vardır ama yayında susturulur; çalan olmadı.'; } },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('cy-kantin') ? 'Nurettin değil, o kantinde sızmış. Aysel mi olabilir? Bilmem.' : 'Nurettin, bence. İçkiliydi, Sadi’yle arası bozuktu.'; } },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Kravatını çözüp masaya bırakıyor.] Sadi yayından sonra müdüre gidecekti. Bir kez aradı, “her şeyi biliyorum” dedi.',
            'Cevat’a iki dakikalığına dedim, arka merdivenden indim. Monolog bandı on iki dakikaydı, biliyordum. Yedek kutudan bir kablo almıştım.',
            'Arşivde arkadan boğdum. Aysel’in gelip beni görmediğini sonradan anladım. Kontrol odasına döndüğümde ceketim ıslaktı; “sıcak” dedim.'
          ], 'Ben mi? Radyoya yirmi yıl hizmet ettim. [Gözlem: Gözlüğünü çıkarıp siliyor.]');
        }
      }
    ],
    devam: { aksam: true, kontrol: true, intihal: true, katil: true },
    belge: {
      'cy-santral': '[Gözlem: İkinci satıra bakıyor.] Evet. Şef aradı. Cevat açtı.',
      'cy-bantdefter': 'Cevat’ın imzası. Makara çekmek işi onundur.',
      'cy-cevat2': '[Gözlem: Belgeyi kendinden uzaklaştırıyor.] Cevat korkmuş, saçmalamış.',
      'cy-aysel2': 'Aysel hanım yüreğini yormuş. Hayal gördü.',
      'cy-bant': 'Bant... Sadi’nin fikriydi.',
      'cy-olay': '[Gözlem: Kablo satırında duruyor.] KO-3... Kutu açıktı herkese.',
      _: 'Bununla ilgili bir şey söyleyemem.'
    }
  });

  S.ekle('cy-nurettin', {
    ad: 'Nurettin', konuAdlari: CY_KONU, agirlar: CY_AGIR,
    serbest: ['Replik verin, cevaplayayım. Bu bir soru muydu?', 'Anlamadım. Oyunu mu soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Nurettin Soylu. Kırk yedi yaşındayım. Yirmi yıldır radyo tiyatrosunun sesiyim.' },
      { id: 'aksam', k: k(AKS, ['monolog', 'studyo']), ifade: { id: 'cy-nt1a', t: 'Yayın boyunca stüdyodaydım, mikrofondan ayrılmadım.' }, c: function (x) {
          if (x.goster('cy-akis') || x.celiski('cy-c2')) return 'Monolog bantmış, evet. Sadi öyle yaptırdı. Ben o sırada kantine indim. İki duble. [Gözlem: Ellerini cebinden çıkarıp bakıyor.]';
          return 'Yayın boyunca stüdyodaydım, mikrofonun başından ayrılmadım. Sesimi bütün Türkiye duydu.';
        } },
      DOG('Stüdyoda herkes beni gördü; Aysel yanımdaydı, figüranlar vardı.'),
      { id: 'bant', k: CY.bant, c: function (x) { return (x.goster('cy-bant') || x.celiski('cy-c2')) ? 'Sadi “bir gün sesin titrerse yayın çöker” dedi, bunu bana yaptırdı. Gururum kırıldı.' : 'Bant mı? Radyo oyununda efektler bantla gelir. Benim sesimi kimse bantlamaz.'; } },
      { id: 'icki', k: CY.icki, ifade: { id: 'cy-nt1c', t: 'İçki içmem; bir yıldır bıraktım.' }, c: function (x) {
          if (x.goster('cy-kantin') || x.celiski('cy-c2')) return 'Bırakmadım. Bir bardak daha dedim kendime; Rasim’e “söyleme” dedim.';
          return 'İçki içmem. Bir yıldır bıraktım.';
        } },
      { id: 'sadi', k: CY.sadi, ifade: { id: 'cy-nt1b', t: 'Sadi Bey’le aram işten ibaretti.' }, c: 'Sadi Bey’le aram işten ibaretti. Sert davranırdı. Bana iki kez “bir daha içersen kadrodan çıkarırım” dedi.' },
      { id: 'yayin', k: CY.yayin, c: 'Kıyıdaki Ev güzel bir oyundu. Ben başrolü seviyordum; monolog en zor yeriydi.' },
      { id: 'lutfu', k: CY.lutfu, c: 'Lütfü Bey yazar ve yönetmen. Sakin biridir, kontrol odasında olurdu.' },
      { id: 'aysel', k: CY.aysel, c: 'Aysel Hanım sahne arkadaşım. Kırmızı eşarbıyla gelir, kimseyle fazla konuşmaz.' },
      { id: 'cevat', k: CY.cevat, c: 'Cevat Bey ses masasındadır. Beni dinlerken bile kalemini bırakmaz.' },
      { id: 'kablo', k: CY.kablo, c: 'Kablo mu? Ben kablodan anlamam; bana mikrofon verin, sesim yeter.' },
      { id: 'arsiv', k: CY.arsiv, c: 'Plak arşivine pek inmem. Müzik işini Cevat’a bırakırım.' },
      { id: 'telefon', k: CY.telefon, c: 'Stüdyoda telefon yoktur; çalsa duyulmaz zaten.' },
      { id: 'intihal', k: CY.intihal, c: function (x) { return x.goster('cy-aysel2') ? 'Lütfü’nün oyunu İtalyan mıymış? Duymuştum, ama söylemedim. Kimse inanmazdı bana.' : 'Oyunun metnine karışmam. Ben yalnız okurum.'; } },
      { id: 'nobet', k: CY.nobet, c: 'Odacı Mustafa Bey her kapıyı bilir, ama beni kantin tarafında görmüş olabilir.' },
      { id: 'kontrol', k: CY.kontrol, c: 'Kontrol odası camlıdır, stüdyodan içeri bakılabilir ama ses geçmez. Lütfü Bey ve Cevat Bey orada olurdu.' },
      { id: 'para', k: CY.para, c: 'Maaşım küçük, ama borcum yok. Para meselesi çıkarsa Sadi Bey bilirdi.' },
      { id: 'muhtira', k: CY.muhtira, c: 'Muhtıra günlerinde gerginlik vardı. Herkes söyleyeceğini yutardı.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('cy-nobet') ? 'Aysel o saatte aşağıdaydı demek. Bir şey gördü mü, bilmem.' : 'Dışarıdan biri olmalı. Muhtıra günlerinde kimler kimleri öldürmezdi ki.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Sadi beni kadrodan çıkarmayı düşünüyordu, bunu saklamam; ama boğmak mı? [Gözlem: Ellerini yüzünün önünde birleştiriyor.]' }
    ],
    devam: { aksam: true, icki: true, bant: true, katil: 'Ben kantindeydim, dedim. O kadar.' },
    belge: {
      'cy-akis': '[Gözlem: Üçüncü satıra bakıyor.] Evet, monolog bant. Sadi’nin kararıydı.',
      'cy-kantin': 'Rasim konuşmuş demek. İyi çocuktur, suç onda değil.',
      'cy-bant': 'Sadi’nin sesi... Hâlâ kulağımda.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  S.ekle('cy-aysel', {
    ad: 'Aysel', konuAdlari: CY_KONU,
    serbest: ['Replik mi, soru mu? Anlayamadım.', 'Bilmiyorum. [Gözlem: Eşarbını düzeltiyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Aysel Perçin. Otuz sekiz yaşındayım. Radyo ve sahne oyuncusuyum.' },
      { id: 'aksam', k: k(AKS, ['yesil oda', 'aralarda']), ifade: { id: 'cy-ay1a', t: 'Sadi Bey’i o akşam hiç görmedim; arşive hiç inmedim.' }, c: function (x) {
          if (x.goster('cy-nobet') || x.celiski('cy-c3')) return 'İndim. Monolog sırasında, bir an. Sadi’ye bir şey soracaktım. Orada... yatıyordu. [Gözlem: Eşarbını boynundan çıkarıp dizine koyuyor.]';
          return 'Sadi Bey’i o akşam hiç görmedim; birinci kata, arşive hiç inmedim. Sahne 4 ve 5’te stüdyodaydım, aralarda yeşil odada bekledim.';
        } },
      DOG('Yeşil odada o anda kimse yoktu. Figüranlar sahne 5’te geldi.'),
      { id: 'sadi', k: CY.sadi, ifade: { id: 'cy-ay1c', t: 'Sadi Bey’le ilişkimiz sadece işti.' }, c: function (x) {
          if (x.goster('cy-aysel2') || x.celiski('cy-c3')) return 'Üç yıl sevgiliydik. Bitti, ama mektuplarım onda kaldı. Onları geri almak istedim; bir şey daha: kimse okumasın.';
          return 'Sadi Bey’le ilişkimiz sadece işti. Çok iyi bir şefti, öğretirdi.';
        } },
      { id: 'ask', k: CY.ask, c: function (x) { return x.goster('cy-aysel2') ? 'Mektuplar çok kişisel şeylerdi. Aldım, yaktım. Bunu saklamayacağım.' : 'Eski dostluklar vardır, ama bunun dosyayla ilgisi yok.'; } },
      { id: 'arsiv', k: CY.arsiv, c: function (x) { return x.goster('cy-aysel2') ? 'Arşive indim, o saat arka merdivenden biri çıkıyordu. Ayak sesleri sertti, bir erkek. Yüzünü görmedim.' : 'Arşive hiç inmedim. Plakları Cevat Bey getirir.'; } },
      { id: 'yayin', k: CY.yayin, c: 'Kıyıdaki Ev’de ben Nurettin’in karısıyım. Sahne 1’de ve 4’te birlikteydik.' },
      { id: 'bant', k: CY.bant, c: 'Sahne 3 monolog, Nurettin’indir. O sırada ben dışarıda beklerdim.' },
      { id: 'nurettin', k: CY.nurettin, c: function (x) { return x.goster('cy-kantin') ? 'Nurettin monolog sırasında kantine inmiş demek. Haberim yoktu.' : 'Nurettin canlı bir oyuncudur, sesine güvenirdi.'; } },
      { id: 'lutfu', k: CY.lutfu, c: function (x) { return x.goster('cy-aysel2') ? 'Lütfü’nün oyunu intihalmiş. Sadi bana söylemişti. Müdüre gidecekti.' : 'Lütfü Bey yazarımız. Sakin bir adamdır.'; } },
      { id: 'cevat', k: CY.cevat, c: 'Cevat Bey ses teknisyeni; sahne arasında bize bakar, hep saatine.' },
      { id: 'kablo', k: CY.kablo, c: 'Kablo mu? Ben cesedi görünce kabloyu gördüm. Etiketine bakmadım.' },
      { id: 'telefon', k: CY.telefon, c: 'Stüdyodan telefonla konuşulmaz. Zil yayına karışır.' },
      { id: 'intihal', k: CY.intihal, c: function (x) { return x.goster('cy-aysel2') ? 'Sadi bana, “Lütfü’nün oyunu İtalyan radyo oyununun çevirisi” demişti. Önceki akşam.' : 'Oyunun nereden geldiğini bilmem. Rolümü ezberlerim, o kadar.'; } },
      { id: 'nobet', k: CY.nobet, c: 'Mustafa Dinç tatlı biri, bana çay getirirdi. Defterini bilmem.' },
      { id: 'icki', k: CY.icki, c: 'Nurettin’in içkisini herkes bilir; ben karışmam.' },
      { id: 'kontrol', k: CY.kontrol, c: 'Kontrol odasına girmem; cam arkasından yalnız el hareketleri görürüm.' },
      { id: 'para', k: CY.para, c: 'Para derdim yok; sahne ve radyo beni geçindirir.' },
      { id: 'muhtira', k: CY.muhtira, c: 'Muhtıra günlerinde herkes sustu. Bu dosya da sustu, belki.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('cy-aysel2') ? 'Arka merdivenden çıkan erkek... Sadi’nin yayından sonra konuşacağı kişi olmalı. Yazar, ya da Cevat; ikisi de kontrol odasındaydı.' : 'Bilmiyorum. Dışarıdan biri olmalı, herkes yayındaydı.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Sadi’yi yedi yıl tanıdım. [Gözlem: Gözlerini yumuyor.]' }
    ],
    devam: { aksam: true, sadi: true, katil: 'Başka bir şey bilmiyorum.' },
    belge: {
      'cy-nobet': '[Gözlem: İkinci satıra bakıyor.] Mustafa görmüş demek.',
      'cy-aysel2': 'Bunu ben söyledim. Artık saklayacak bir şey yok.',
      'cy-santral': 'Santral kaydı. Beni ilgilendirmez.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  S.ekle('cy-cevat', {
    ad: 'Cevat', konuAdlari: CY_KONU, agirlar: CY_AGIR,
    serbest: ['Teknik bir şey sorun, ona cevap veririm.', 'Anlamadım. Hangi makaraydı?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Cevat Ünal. Kırk beş yaşındayım. Yirmi yıldır Ankara Radyosu’nda ses teknisyeniyim.' },
      { id: 'aksam', k: k(AKS, ['masamdan', 'masa basi']), ifade: { id: 'cy-cv1a', t: 'Yayın boyunca ses masamdan hiç ayrılmadım.' }, c: function (x) {
          if (x.goster('cy-bantdefter') || x.celiski('cy-c4')) return 'Ayrıldım, bir dakika, ikinci makara için bant odasına geçtim. Defter doğru yazmış. Ayrılmak yasak olduğu için söylemedim. [Gözlem: Ellerini masaya bastırıyor.]';
          return 'Yayın boyunca ses masamdan hiç ayrılmadım. İşimin kuralı bu.';
        } },
      DOG('Kontrol odası kapalıdır; içeride benden başka yalnız Lütfü Bey vardı, bir de akış kâğıdı.'),
      { id: 'telefon', k: CY.telefon, ifade: { id: 'cy-cv1b', t: 'Lütfü Bey yanımdaydı. Telefon çalmadı.' }, c: function (x) {
          if (x.goster('cy-santral') || x.celiski('cy-c1')) return 'Telefon çaldı, ben açtım. Şef Lütfü Bey’i istedi. Lütfü Bey “iki dakikalığına” dedi, arka merdivenden çıktı. Bunu söylemedim çünkü... bilmiyorum.';
          return 'Lütfü Bey yanımdaydı. Telefon çalmadı, çalsa ben açardım.';
        } },
      { id: 'bant', k: CY.bant, c: function (x) { return (x.goster('cy-akis') || x.goster('cy-bant')) ? 'Monolog bandını Sadi Bey yaptırdı, 19.30’da. 21.12’de yayına verdim. Başrolün sesi titriyordu, bilirdim.' : 'Radyoda bant kullanımı olağandır. Efektler, müzik, kimi zaman bir oyuncunun yedeği.'; } },
      { id: 'kablo', k: CY.kablo, ifade: { id: 'cy-cv1c', t: 'Kablo yedek kutusu benim sorumluluğumdadır; üç kablo vardı.' }, c: 'Kablo yedek kutusu benim sorumluluğumdadır; üç kablo vardı, ne zaman biri eksildi bilmiyorum. KO-3’ün yeri boştu, dün sayım yapmadım.' },
      { id: 'kontrol', k: CY.kontrol, c: 'Kontrol odasında ben, Lütfü Bey bir de akış kâğıdı. Yönetmen cue verir, ben uygularım.' },
      { id: 'sadi', k: CY.sadi, c: 'Sadi Bey işinde mükemmeliyetçiydi. Hata yapanı affetmezdi; ben de bir kez uyarı almıştım.' },
      { id: 'lutfu', k: CY.lutfu, c: function (x) { return x.goster('cy-cevat2') ? 'Lütfü Bey ceketini çıkarıp, “sıcak” dedi. O akşam hava soğuktu. Dikkat etmedim.' : 'Lütfü Bey benim yönetmenim. Sakin ve işine düşkündür.'; } },
      { id: 'nurettin', k: CY.nurettin, c: 'Nurettin Bey’in sesi harika; ama titreme zaman zaman olurdu. Sadi Bey bunu çözmeye çalışmıştı.' },
      { id: 'aysel', k: CY.aysel, c: 'Aysel Hanım stüdyoda yazıldığı yerdeydi; çıkıp çıkmadığını görmem, camın arkası kapalı.' },
      { id: 'arsiv', k: CY.arsiv, c: 'Plakları arşivden çıkaran odacıdır. Ben arşive pek inmem.' },
      { id: 'yayin', k: CY.yayin, c: 'Yayın aksaksız gitti. Tek bir kesinti olmadı, ben bunun için çalışırım.' },
      { id: 'nobet', k: CY.nobet, c: 'Mustafa’nın defteri ayrı iştir, ben kontrol odasının defterini tutarım.' },
      { id: 'intihal', k: CY.intihal, c: 'Oyunun metniyle ilgilenmem. Ben ses mühendisiyim, yazar değil.' },
      { id: 'icki', k: CY.icki, c: function (x) { return (x.goster('cy-akis') || x.goster('cy-bant')) ? 'Nurettin’in içkisini ben de biliyorum. Bu yüzden Sadi Bey o monoloğu yaptırdı.' : 'Nurettin’in içkisini herkes bilir; ben karışmam.'; } },
      { id: 'para', k: CY.para, c: 'Maaşımla geçinirim. Cihazlar bende sayımla durur, bir zimmet çıkmaz.' },
      { id: 'muhtira', k: CY.muhtira, c: 'Muhtıra haberini kontrol odasında duyduk, yayın o gün de aksamadı.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('cy-santral') ? 'Şef Lütfü Bey’i istedi. Gitti. Sonra... hayır, daha fazla söylemeyeceğim.' : 'Dışarıdan biri, belki. Ben hiç görmedim.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Ben ses masasındaydım. [Gözlem: Gözü saatine kayıyor.]' }
    ],
    devam: { aksam: true, telefon: true, kablo: true, katil: 'Başka bir şey söylemeyeceğim.' },
    belge: {
      'cy-bantdefter': '[Gözlem: İkinci satırdaki imzaya bakıyor.] Bu benim imzam.',
      'cy-santral': '[Gözlem: Gözlerini yumuyor.] Bu doğru.',
      'cy-cevat2': 'Bunu ben söyledim. Korktum.',
      'cy-bant': 'Bant... Ben başlattım.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });
})();
