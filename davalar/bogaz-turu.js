/* Dosya: bogaz-turu. Dava verisi ve şüphelilerin sorgu profilleri. */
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

  /* Tekne planı: iki kat yan yana. Sancak sağda, kıç sağ uçta. */
  var PLAN = [
    { t: 'kutu', x: 30, y: 20, w: 740, h: 215, renk: 'acik' },
    { t: 'yazi', x: 42, y: 40, yazi: 'ÜST KAT', boy: 14, renk: 'orta' },
    { t: 'kutu', x: 50, y: 55, w: 150, h: 165, renk: 'orta', yazi: 'köprü', boy: 13 },
    { t: 'kutu', x: 210, y: 55, w: 250, h: 165, renk: 'koyu', yazi: 'salon', boy: 13 },
    { t: 'kutu', x: 470, y: 55, w: 190, h: 165, renk: 'ahsap', yazi: 'kıç güverte', boy: 13 },
    { t: 'kutu', x: 670, y: 85, w: 90, h: 105, renk: 'cam', yazi: 'platform', boy: 12, yaziRenk: 'koyu' },
    { t: 'kutu', x: 30, y: 265, w: 740, h: 215, renk: 'acik' },
    { t: 'yazi', x: 42, y: 285, yazi: 'ALT KAT', boy: 14, renk: 'orta' },
    { t: 'kutu', x: 50, y: 300, w: 150, h: 165, renk: 'orta', yazi: 'baş kamara', boy: 13 },
    { t: 'kutu', x: 210, y: 300, w: 110, h: 165, renk: 'koyu', yazi: 'mutfak', boy: 13 },
    { t: 'kutu', x: 330, y: 300, w: 130, h: 165, renk: 'orta', yazi: 'motor', boy: 13 },
    { t: 'kutu', x: 470, y: 300, w: 190, h: 165, renk: 'ahsap', yazi: 'kıç kamara', boy: 13 },
    { t: 'nokta', id: 'kopru', x: 125, y: 165, ad: 'Köprü' },
    { t: 'nokta', id: 'salon', x: 335, y: 165, ad: 'Salon' },
    { t: 'nokta', id: 'kicguverte', x: 565, y: 165, ad: 'Kıç güverte' },
    { t: 'nokta', id: 'platform', x: 715, y: 150, ad: 'Platform' },
    { t: 'nokta', id: 'baskamara', x: 125, y: 410, ad: 'Baş kamara' },
    { t: 'nokta', id: 'mutfak', x: 265, y: 410, ad: 'Mutfak' },
    { t: 'nokta', id: 'motor', x: 395, y: 410, ad: 'Motor dairesi' },
    { t: 'nokta', id: 'kickamara', x: 565, y: 410, ad: 'Kıç kamara' }
  ];

  window.DAVALAR = window.DAVALAR || [];
  window.DAVALAR.push({
    id: 'bogaz-turu', zorluk: 2,
    no: 'Dosya 2003/0728',
    baslik: 'Boğaz Turu',
    yer: 'Kandilli, İstanbul Boğazı',
    brifing: [
      '27 Temmuz 2003 pazar gecesi, Kandilli açığında demirli “Gümüş Dalga” adlı motoryatta armatör Haldun Emirhan (61) denize düştü. Cesedini ertesi sabah bir balıkçı Anadolu Hisarı açığında buldu. Gece yarısına varmadan, kıç güvertede herkesin duyduğu bir kavga yaşanmıştı: Emirhan ile iş ortağı Cavit Arısoy’un.',
      'Mali müşavir Doruk Ünsal, Emirhan’ın kavgadan sonra güvertede sigara içerken Boğaz’dan geçen bir vapurun dalgasıyla denize düştüğünü, kendisinin ise tam yanında bulunduğunu anlattı. Liman Başkanlığı olayı kaza saydı, kavgayı “gece sohbeti” diye geçti. Dosya kapandı.',
      'Kavga ortada. Ölümün hikâyesi ise tek bir ağızdan çıkma.'
    ],
    supheliler: [
      { id: 'bt-cavit', ad: 'Cavit Arısoy', rol: '52, Emirhan Denizcilik’in ortağı. Kavgayı eden ve tehdidi savuran.' },
      { id: 'bt-lale', ad: 'Lale Emirhan', rol: '41, Haldun Emirhan’ın ikinci eşi. O gece salondaydı.' },
      { id: 'bt-rifki', ad: 'Rıfkı Tezel', rol: '57, tekne kaptanı. Maaşı iki aydır ödenmemiş.' },
      { id: 'bt-doruk', ad: 'Doruk Ünsal', rol: '34, mali müşavir. Düşüşü “gören” tek kişi.' }
    ],
    belgeler: [
      {
        id: 'bt-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Sahil Güvenlik olay tutanağı',
        alanlar: [['Tarih', '28 Temmuz 2003, 06.30'], ['Yer', 'Anadolu Hisarı açığı, İstanbul Boğazı'], ['Düzenleyen', 'Sahil Güvenlik İstanbul Boğazı Grup Komutanlığı, Astsubay Bülent Çağlar']],
        metin: [
          '05.40’ta balıkçı Hamdi Erdem, Anadolu Hisarı açığında yüzen bir cesedi fark edip bildirdi. Ceset, Emirhan Denizcilik sahibi Haldun Emirhan (61) olarak teşhis edildi. Emirhan 27 Temmuz Pazar akşamı “Gümüş Dalga” adlı motoryatla yemekli gezintiye çıkmıştı.',
          'Teknede altı kişi vardı: Haldun Emirhan; ortağı Cavit Arısoy (52); eşi Lale Emirhan (41); mali müşavir Doruk Ünsal (34); kaptan Rıfkı Tezel (57); garson ve aşçı Nesrin Soylu (29). Tekne 21.30’dan beri Kandilli açığında demirliydi.',
          'Bildirim: Doruk Ünsal 00.20’de Sahil Güvenlik’i telsizle aradı, Emirhan’ın “kavgadan sonra güvertede sigara içerken vapur dalgasıyla denize düştüğünü” bildirdi. Gece aramasında ceset bulunamadı.',
          'Ceset muayenesi: başın sol arkasında ezik; akciğerde su. Ölüm zamanı “23.00 ile 01.00 arası”. Ezik, düşerken korkuluğa ya da platform kenarına çarpmayla uyumlu kabul edilmiştir. Olay kaza olarak değerlendirilmiştir.'
        ]
      },
      {
        id: 'bt-tarife', grup: 'Kayıtlar', tur: 'tablo', ad: 'Şehir Hatları Boğaz hattı pazar tarifesi, 27 Temmuz 2003',
        aciklama: 'Kabataş–Sarıyer hattının Kandilli önünden geçiş saatleri. Pazar günleri gece seferi yoktur.',
        sutunlar: ['Sefer', 'Kandilli önünden geçiş', 'Not'],
        satirlar: [
          ['Sarıyer–Kabataş 19.45', '20.31', ''],
          ['Kabataş–Sarıyer 20.15', '21.01', ''],
          ['Sarıyer–Kabataş 21.20', '22.06', ''],
          ['Kabataş–Sarıyer 21.50', '22.36', 'Son sefer']
        ]
      },
      {
        id: 'bt-teknik', grup: 'Olay yeri', tur: 'rapor', ad: 'Liman Başkanlığı tekne teknik inceleme tutanağı',
        alanlar: [['Tarih', '28 Temmuz 2003'], ['Tekne', 'Gümüş Dalga, 16 m motoryat'], ['Düzenleyen', 'İstanbul Liman Başkanlığı, Teknik Memur Ercan Tuncer']],
        metin: [
          'Tekne iki katlıdır. Üst katta köprü, salon ve açık kıç güverte; alt katta baş kamara, mutfak, motor dairesi ve kıç kamara. Kıç güvertenin dışında, aşağıda yüzme platformu bulunur. Kıç kamaranın kıç duvarında platforma açılan, içeriden sürgülü küçük bir kapak vardır.',
          'Kıç güvertede, iskele korkuluğunun yanındaki balık ekipmanı dolabında kaptana ait balık tokmağı bulundu (ahşap saplı, demir başlı, 1,4 kg; sap mavi marin boyalı). Tokmak ıslak ve yıkanmış görünüyor; örnek adli kimyaya gönderilmiştir.',
          'Can simidi köprü üstünde sancak tarafta plastik kutuda mühürlüdür. Mühür sağlam, simit kuru ve toz tutmuş; can yeleği sandığı açılmamış.',
          'Yüzme platformunda lastik bir dingi (8 beygir) bağlıdır; bağlama halatı ıslak, dingi deposunda yaklaşık yarım depo yakıt. Köprüdeki demir nöbeti onay düğmesi her beş dakikada basılmayı ister; kayıt 22.30’dan 23.50’ye kadar kesintisiz basıldığını göstermektedir.'
        ]
      },
      {
        id: 'bt-plan', grup: 'Olay yeri', tur: 'bulmaca', tip: 'isaretle', mod: 'plan', ad: 'Teknenin planı',
        aciklama: 'Teknik inceleme tutanağı üç yeri ayrıca anıyor: dingi bağlı, platforma açılan kapak ve balık tokmağının dolabı. Aşağıdaki iki katlı plan Gümüş Dalga’nın planıdır. Tutanağı oku ve bu üç bulgunun bulunduğu yerleri planda işaretle.',
        sahne: PLAN,
        hedefler: [
          { id: 'dingi', nokta: 'platform', t: 'Dingi yüzme platformuna bağlı' },
          { id: 'kapak', nokta: 'kickamara', t: 'Platforma açılan kapak kıç kamarada' },
          { id: 'dolap', nokta: 'kicguverte', t: 'Balık tokmağı dolabı kıç güvertede' }
        ],
        acar: ['bt-ayaz'],
        basari: 'Kıç kamaradan bir kapakla platforma inilebiliyor, platformdaki dingi bu yoldan kimseye görünmeden kullanılabilir. Kıç kamarada tek başına bulunan Cavit Arısoy’un kamaradan hiç çıkmadığı iddiası için dingiyle gidilebilecek yer olan Kandilli iskelesi soruşturuldu.'
      },
      {
        id: 'bt-sirala', grup: 'Olay yeri', tur: 'bulmaca', tip: 'sirala', ad: 'Gecenin saatleri',
        aciklama: 'Pazar gecesine ait altı olay. Saatleri tarifeden, ifadelerden ve olay tutanağından çıkar; olayları gerçek sırasıyla diz.',
        kartlar: [
          { id: 'z1', t: 'Son vapur Kandilli önünden geçer', alt: 'tarife' },
          { id: 'z2', t: 'Haldun ile Cavit’in kavgası başlar', alt: 'Lale ile kaptanın ifadeleri' },
          { id: 'z3', t: 'Cavit kıç kamaraya çekilir', alt: 'Lale ile Cavit’in ifadeleri' },
          { id: 'z4', t: 'Doruk’a göre Haldun denize düşer', alt: 'Doruk’un ifadesi' },
          { id: 'z5', t: 'Doruk köprüye koşup “denize düştü” der', alt: 'kaptanın ifadesi' },
          { id: 'z6', t: 'Sahil Güvenlik’e ihbar gider', alt: 'olay tutanağı' }
        ],
        dogru: ['z1', 'z2', 'z3', 'z4', 'z5', 'z6'],
        acar: ['bt-trafik'],
        basari: 'Son vapur 22.36’da, kavgadan bile önce geçmiş. Doruk’un “düştü” dediği saat ile haber verdiği saat arasında kırk dakika var. Boğaz Gemi Trafik Hizmetleri’nden o geceki geçiş kaydı istendi.'
      },
      {
        id: 'bt-trafik', grup: 'Kayıtlar', tur: 'tablo', ad: 'Boğaz Gemi Trafik Hizmetleri kaydı, Kandilli sektörü, 27–28 Temmuz', kilitli: true,
        aciklama: 'Rumelihisarı–Çengelköy sektöründe radar ve telsizle izlenen bütün gemi, vapur ve tanker geçişleri.',
        sutunlar: ['Saat', 'Kayıt'],
        satirlar: [
          ['22.37', 'Şehir Hatları vapuru (Kabataş–Sarıyer, son sefer) sektörü kuzeye geçti.'],
          ['22.38–00.11', 'Sektörde hiçbir vapur, yük gemisi ya da tanker geçişi kaydedilmemiştir. Deniz sakin, rüzgâr 5 knot.'],
          ['00.12', 'Tanker “Ege Star” güneye doğru sektöre girdi.'],
          ['00.20', 'Sahil Güvenlik telsiz kaydı: Gümüş Dalga’dan “adam denize düştü” ihbarı.']
        ]
      },
      {
        id: 'bt-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Adli Tıp otopsi raporu', kilitli: true,
        alanlar: [['Tarih', '1 Ağustos 2003'], ['Kurum', 'Adli Tıp Kurumu İstanbul Grup Başkanlığı'], ['Maktul', 'Haldun Emirhan']],
        metin: [
          'Ölüm nedeni boğulmadır: akciğerlerde Boğaz suyu ve plankton bulunmuştur; kişi canlıyken suya girmiştir.',
          'Başın sol arka kısmında yuvarlak, çökme kırıklı, yaklaşık 6x4 cm’lik bir yara vardır. Yara düz yüzeyli, ağır (1–1,5 kg) bir aletle yukarıdan aşağıya, arkadan, tek vuruşla oluşmuştur. Korkuluk ya da platform kenarına çarpmanın bıraktığı çizgisel ve eğik iz yoktur. Yaranın içinde mavi marin boya tozu bulunmuştur.',
          'Darbe sonrası kişi bilincini yitirmiş, en çok on dakika içinde suya girmiştir. Ölüm 23.15 ile 23.45 arasındadır.',
          'Giysilerinde yırtık ya da tutunma izi, ellerinde ve kollarında savunma yarası yoktur; darbe beklemediği bir anda, arkadan gelmiştir.'
        ]
      },
      {
        id: 'bt-denetim', grup: 'Evden', tur: 'rapor', ad: 'Bağımsız denetçi mektubu (Haldun Emirhan’ın çantasından)',
        alanlar: [['Tarih', '24 Temmuz 2003'], ['Gönderen', 'Bağımsız Denetçi Serdar Altuntaş'], ['Muhatap', 'Haldun Emirhan, Emirhan Denizcilik']],
        metin: [
          '1999–2003 hesaplarında Kıbrıs’taki bir ticari hesaba “danışmanlık bedeli” adıyla yapılmış, toplam 310.000 dolarlık bir aktarım serisi saptanmıştır. Aktarım talimatları şirketin çift imza kuralına göre iki imzayla çıkmıştır; imzalar şirket adına yetkili iki kişiye aittir.',
          'Pazartesi 28 Temmuz saat 10.00’da, Emirhan Denizcilik’te sizinle, ortağınızla ve muhasebe sorumlusuyla toplanıp belgeleri tek tek göstereceğiz.',
          'Çantada ayrıca avukat yazısı: “Boşanma dilekçesi taslağı hazırdır, imzanız bekleniyor.”'
        ]
      },
      {
        id: 'bt-doruk1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Doruk Ünsal (1)', kisi: 'Doruk',
        satirlar: [
          { k: 'C', id: 'db1a', t: 'Sekiz yıldır Emirhan Denizcilik’in mali müşaviriyim. Kavgadan sonra salonda Lale Hanım’la okey oynuyordum. 23.10’da kıç güverteye çıktım, Haldun Bey sigara içiyordu, yanına gittim.' },
          { k: 'C', id: 'db1b', t: 'Tam o sırada son vapurun dalgası tekneyi yan yatırdı. Haldun Bey iskele korkuluğuna çarpıp denize düştü. Gözümün önünde oldu.' },
          { k: 'C', id: 'db1c', t: 'Bağırdım, kaptan Rıfkı 23.15 sularında hemen geldi, aramaya başladık. Yarım saat aradık, 00.20’de Sahil Güvenlik’i aradım.' },
          { k: 'C', id: 'db1d', t: 'Can simidini kaptım, denize attım. Karanlıktı, göremedik.' },
          { k: 'C', id: 'db1e', t: 'Pazartesi denetçiyle bir görüşme olacaktı, ayrıntısını bilmiyordum. Haldun Bey’le aramız çok iyiydi.' },
          { k: 'G', t: 'Bardağı iki eliyle tutuyor.' }
        ]
      },
      {
        id: 'bt-cavit1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Cavit Arısoy (1)', kisi: 'Cavit',
        satirlar: [
          { k: 'C', id: 'cv1a', t: 'Haldun’la on yıldır ortağız, şirketin yarısı benim. Kavga gerçek, tehdit ettim; ama laf olsun diye. Hepimiz öyle konuşuruz.' },
          { k: 'C', id: 'cv1b', t: 'Kavgadan sonra 23.05’te kıç kamaraya çekildim, kapıyı içeriden kilitledim. Akşam yemeği de yemedim, canım sıkkındı.' },
          { k: 'C', id: 'cv1c', t: '23.05’ten sabaha kadar kamaradan hiç çıkmadım. Uykuya daldım, dışarıdaki telaşı kamara kapısından duydum.' },
          { k: 'C', id: 'cv1d', t: 'Hesap açığı diye bir şey bilmem. Muhasebe benim işim değil; imza atarım, o kadar.' },
          { k: 'G', t: 'Yakasını düzeltip duruyor.' }
        ]
      },
      {
        id: 'bt-lale1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Lale Emirhan (1)', kisi: 'Lale',
        satirlar: [
          { k: 'C', id: 'll1a', t: 'Kavga 22.50’de başladı, kıç güvertedeydiler. Ben salondan duydum. Cavit “seni denize atarım” dedi, Haldun güldü.' },
          { k: 'C', id: 'll1b', t: 'Kavgadan sonra Doruk Bey’le okey oynadık. Doruk 23.10’da sigara için dışarı çıktı, 23.50’de bağırarak geri geldi: Haldun denize düşmüş.' },
          { k: 'C', id: 'll1c', t: 'Haldun o akşam yemekte boşanmak istediğini söyledi. Ağladım, salona çekildim. Vasiyetten çıkaracağını sanmıyorum.' },
          { k: 'C', id: 'll1d', t: 'Pazartesi sabahki denetçi görüşmesinden haberim yoktu. Haldun şirket işlerini bana anlatmazdı.' },
          { k: 'G', t: 'Mendili avucunda sıkıyor.' }
        ]
      },
      {
        id: 'bt-rifki1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Rıfkı Tezel (1)', kisi: 'Rıfkı',
        satirlar: [
          { k: 'C', id: 'rf1a', t: 'Gece boyu köprüdeydim. Kavgayı duydum; Cavit Bey “seni denize atarım” dedi, Haldun Bey güldü.' },
          { k: 'C', id: 'rf1b', t: '23.50’de Doruk Bey köprüye koştu, “Haldun Bey denize düştü” dedi. Hemen fener tuttuk, çevreyi taradık. 00.20’de Sahil Güvenlik’e telsizle haber verdi.' },
          { k: 'C', id: 'rf1c', t: 'Balık tokmağı benim, kıç dolabında durur. O gece kullanmadım, yerindeydi.' },
          { k: 'C', id: 'rf1d', t: 'Haldun Bey tekneyi satacaktı. Maaşım iki aydır ödenmedi, doğru; ama ona kızmadım.' },
          { k: 'G', t: 'Başını ağır ağır sallıyor.' }
        ]
      },
      {
        id: 'bt-nesrin2', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Nesrin Soylu (garson), ikinci ifade', kisi: 'Nesrin', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ns2a', t: '23.15’te kıç güvertedeki buzluktan buz almaya indim. Haldun Bey ile Doruk Bey karşılıklı duruyorlardı; sakin konuşuyorlardı, el kol oynatmıyorlardı. Kıç kamaranın kapısı kapalıydı.' },
          { k: 'C', id: 'ns2b', t: '23.20 sularında kıç taraftan suya ağır bir şey düştü sesi duydum; “balıktır” dedim, bakmadım. 23.35’te salona çay götürdüm: Lale Hanım yalnızdı, Doruk Bey “sigara içmeye çıktı” demişti.' },
          { k: 'C', id: 'ns2c', t: '23.45’te Doruk Bey salona girdi; gömleğinin kolu ve yakası sırılsıklamdı. “Kapıyı kapatırken dalga çarptı” dedi. Beş dakika sonra “Haldun denize düştü” diye bağırdı.' },
          { k: 'C', id: 'ns2d', t: 'Kimseye söylemedim. Doruk Bey beni işten attırır diye korktum. Polis de “dalga” diye yazdı, ben de sustum.' }
        ]
      },
      {
        id: 'bt-ayaz', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Metin Ayaz (Altınkaya Denizcilik)', kisi: 'Metin', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ay1a', t: 'Cavit Arısoy pazar gecesi 23.26’da Kandilli iskelesindeki kartlı telefondan beni aradı. Ben iskeleye yakın otururum; 23.40’ta iskele kahvesinin önünde buluştuk. Dingiyle 23.20’de iskeleye çıkmış.' },
          { k: 'C', id: 'ay1b', t: 'Hisselerini bana satmak istiyordu. “Denetçi gelmeden çıkmak istiyorum” dedi, ortağıyla kavga ettiğini anlattı. 00.05’te dingiyle tekneye döndü.' },
          { k: 'C', id: 'ay1c', t: 'Giderken tekneden el fenerleri görünüyordu, bir telaş vardı. Cavit “bir şey olmuş” dedi, hızla gitti.' }
        ]
      },
      {
        id: 'bt-cavit2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Cavit Arısoy (2)', kisi: 'Cavit', kilitli: true,
        satirlar: [
          { k: 'C', id: 'cv2a', t: 'Yalan söyledim. 23.14’te kıç kamaranın kapağından platforma, oradan dingiye geçtim; Kandilli’deki Metin Ayaz’la hisselerimi satmak için buluştum. Haldun bilse beni batırırdı.' },
          { k: 'C', id: 'cv2b', t: 'Platforma inerken kıç güvertede Haldun’la Doruk’un konuştuğunu duydum; gülüyorlardı. Haldun o sırada sağdı. Ben ayrıldım, 00.05’te döndüm.' },
          { k: 'C', id: 'cv2c', t: 'Tehdidim laf olsun diyeydi. Bir kez bile elimi sürmedim ona.' }
        ]
      },
      {
        id: 'bt-devir', grup: 'Kayıtlar', tur: 'rapor', ad: 'Karar tutanağı',
        alanlar: [['Tarih', '12 Eylül 2003'], ['Düzenleyen', 'İstanbul Liman Başkanlığı ve Cumhuriyet Başsavcılığı'], ['Karar', 'Kaza. Takipsizlik.']],
        metin: [
          'Haldun Emirhan’ın 27 Temmuz 2003 gecesi, kavgadan sonra güvertede dururken Boğaz’dan geçen bir vapurun dalgasıyla dengesini kaybedip denize düştüğü ve boğularak öldüğü kabul edilmiştir.',
          'Kavgada geçen tehdit sözlerinin “gece sohbeti” niteliğinde olduğu, Cavit Arısoy’un kıç kamarada kaldığı yönündeki beyanına karşı bir bulgu elde edilemediği belirtilmiştir.',
          'Mali müşavir Doruk Ünsal’ın beyanı tek görgü tanığı beyanı olarak esas alınmıştır.',
          'Ekler: Ek-1 olay tutanağı. Ek-2 tekne teknik inceleme tutanağı. Ek-3 ifadeler. Ek-4 balık tokmağı ve yaradaki boya tozunun adli kimya karşılaştırma raporu (ekte sunulmuştur). Ek-5 tarife.'
        ]
      }
    ],
    celiskiler: [
      { id: 'bt-c1', ifade: 'db1b', kanit: 'bt-trafik', satir: ['r0', 'r1'], acar: ['bt-nesrin2', 'bt-otopsi'], sonuc: 'Doruk son vapurun dalgasıyla Haldun’un düştüğünü söylemişti; Boğaz trafik kaydına göre son vapur 22.37’de geçmiş, 22.38–00.11 arası sektörden hiçbir gemi geçmemiş, deniz sakinmiş. Garson Nesrin yeniden dinlendi; Adli Tıp raporu da açıldı.' },
      { id: 'bt-c2', ifade: 'db1c', kanit: ['bt-rifki1', 'bt-lale1'], satir: { 'bt-rifki1': 'rf1b', 'bt-lale1': 'll1b' }, acar: [], sonuc: 'Doruk, bağırınca kaptanın 23.15 sularında hemen geldiğini söylemişti. Kaptan, Doruk’un köprüye ancak 23.50’de koştuğunu söylüyor; Lale de Doruk’un 23.10’da dışarı çıkıp 23.50’de bağırarak geri geldiğini anlatıyor. İki kişi aynı saati veriyor: haberin gelişi 23.15 değil 23.50, yani “düştü” dediği saatten kırk dakika sonra.' },
      { id: 'bt-c3', ifade: 'db1d', kanit: 'bt-teknik', satir: 'm2', acar: [], sonuc: 'Doruk can simidini denize attığını söylemişti; teknik inceleme can simidi kutusunun mührünün sağlam, simidin kuru olduğunu yazıyor. Kimse simit atmamış.' },
      { id: 'bt-c4', ifade: 'cv1c', kanit: 'bt-ayaz', satir: ['ay1a', 'ay1b'], acar: ['bt-cavit2'], sonuc: 'Cavit 23.05’ten sonra kamaradan hiç çıkmadığını söylemişti; Metin Ayaz onun dingiyle Kandilli iskelesine 23.20’de çıkıp 00.05’te döndüğünü, ona hisse satmak istediğini söylüyor. Cavit yeniden sorgulandı.' }
    ],
    rapor: {
      katil: {
        soru: 'Haldun Emirhan’ı kim öldürdü?',
        secenekler: [
          { id: 'bt-cavit', t: 'Cavit Arısoy' }, { id: 'bt-lale', t: 'Lale Emirhan' }, { id: 'bt-rifki', t: 'Rıfkı Tezel' },
          { id: 'bt-doruk', t: 'Doruk Ünsal' }, { id: 'kimse', t: 'Kimse. Dalgayla denize düşüp boğuldu.' }
        ],
        dogru: 'bt-doruk'
      },
      yontem: {
        soru: 'Ne oldu?',
        secenekler: [
          { id: 'tokmak', t: 'Kıç güvertede arkadan balık tokmağıyla vurulup bilinci kapalıyken denize atıldı; dalgayla düştü hikâyesi sonradan kuruldu.' },
          { id: 'kaza', t: 'Kavgadan sonra korkuluğa yaslanırken sendeleyip denize düştü; başındaki ezik düşüşte çarpmasıyla oluştu, ölüm kazaydı.' },
          { id: 'dingi', t: 'Dingiyle kıyıya çıkıp platformdan geri dönen biri ensesine vurup cesedi akıntıya bıraktı; kıyıdan telefonla alibi kurdu.' },
          { id: 'kamara', t: 'Kamarasında uyurken öldürüldü, cesedi tekne hareket ederken denize bırakıldı; düşme hikâyesi yalnız bir örtüydü.' }
        ],
        dogru: 'tokmak'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'hesap', t: 'Pazartesi sabahki denetçi görüşmesinde yıllardır süren para aktarımlarının ve sahte imzaların ortaya çıkacak olması.' },
          { id: 'ortak', t: 'Ortaklığın tasfiyesinde payının yok sayılması ve kavgada söylenen sözlerin öfkeye dönüşmesi.' },
          { id: 'bosanma', t: 'Boşanma dilekçesi ve vasiyetten çıkarılma tehdidi; evi ve mirası bir gecede kaybetmek korkusu.' },
          { id: 'maas', t: 'İki aydır ödenmeyen maaşlar ve tekneyi satıp kendisini işsiz bırakma kararı karşısındaki çaresizlik.' }
        ],
        dogru: 'hesap'
      },
      kanit: {
        anahtar: ['bt-trafik', 'bt-nesrin2', 'bt-otopsi', 'bt-ayaz', 'bt-teknik', 'bt-rifki1', 'bt-denetim', 'bt-tarife', 'bt-olay', 'bt-lale1'],
        agirlar: ['bt-trafik', 'bt-nesrin2', 'bt-otopsi', 'bt-teknik', 'bt-ayaz', 'bt-rifki1', 'bt-lale1'],
        agir: 3
      }
    },
    iz: {
      belge: 'bt-devir', satir: 'm3',
      bulundu: 'Ek-4’ün yerinde, Ek-3 ile Ek-5 arasında kurumuş bir karanfil yaprağı. Tokmak ve yara boyasının adli kimya raporu dosyada yok. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: boyayı tokmakla eşleştiren rapor kaybolunca dosya yalnız Cavit’in kavgasına bağlı kaldı. Emirhan Denizcilik’in yönetimini sonradan devralan Doruk Ünsal’ın.',
      kart: {
        baslik: 'Dosya zimmet kartı: 2003/0728',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '15.10.2003 | giriş | H. Kalın    | -',
          '11.02.2004 | çıkış | H. Kalın    | N.D.',
          '25.02.2004 | iade  | H. Kalın    | N.D.',
          '08.03.2005 | çıkış | H. Kalın    | R.A.',
          '19.09.2005 | iade  | H. Kalın    | R.A.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle. 2004 satırlarında paraf başka kalem.'
      }
    },
    itiraf: [
      'Doruk Ünsal (57), Eylül 2026’da avukatıyla geldi. Boğaz trafik kaydı ve kaptanın ifadesi önüne konunca anlattı.',
      '“Haldun denetçi mektubunu kıç güvertede yüzüme vurdu. 310.000 doları ben aktarmıştım; Cavit’in imzasını atmayı yıllardır biliyordum. Pazartesi hepsi ortaya çıkacaktı. Kaptanın dolabındaki tokmağa elim gitti. Arkamdan vurdum; yere yığıldı, nefes alıyordu. Platforma sürükleyip suya bıraktım.',
      'Kavga vardı, Cavit’i herkes duymuştu. Bir kazaya benzetirsem herkes kavgayı unutur sandım. ‘Son vapurun dalgası’ dedim, çünkü yaz boyunca Boğaz’da hep vapur görürdüm. O gece vapur olmadığını, gemilerin kaydının tutulduğunu bilmiyordum. Gömleğimin kolunu da kuruttum sandım.”'
    ]
  });

  var BT = {
    kavga: ['kavga', 'bagir', 'tehdit', 'denize at', 'tartis', 'sozler', 'kizdi'],
    dalga: ['dalga', 'nasil dustu', 'nasil dus', 'dustu', 'denize dus', 'vapur', 'gemi', 'sallan', 'yan yat', 'korkuluk', 'tarife', 'tanker', 'trafik'],
    simit: ['simit', 'simid', 'can simidi', 'yelek', 'muhur', 'kurtar'],
    tokmak: ['tokmak', 'tokmag', 'balik', 'dolap', 'alet', 'vuruldu', 'yara', 'darbe', 'boya'],
    kamara: ['kamara', 'kapak', 'kapag', 'platform', 'dingi', 'lastik', 'kilitli', 'kilit'],
    telefon: k(K.telefon, ['ankesorlu', 'kartli', 'iskele', 'kandilli']),
    para: k(K.para, ['hesap', 'denet', 'kibris', 'imza', 'dolar', 'fatura', 'danismanlik', 'aktarim', 'acik']),
    ortak: ['ortak', '=hisse', 'hisselerim', 'tasfiye', 'sirket', 'satmak'],
    bosanma: ['bosan', 'vasiyet', 'dilekce', 'evlilik', 'avukat yaz'],
    tekne: ['tekne', 'gumus', 'yat ', 'motoryat', 'demir', 'kopru', 'salon', 'okey'],
    haldun: ['haldun', 'emirhan', 'maktul', 'patron', 'kocan', 'kocaniz', 'nasil biri', 'iliski'],
    cavit: ['cavit', 'arisoy'],
    lale: ['lale', 'esi ', 'karisi'],
    rifki: ['rifki', 'kaptan'],
    doruk: ['doruk', 'unsal', 'musavir', 'muhasebeci'],
    nesrin: ['nesrin', 'garson', 'asci']
  };
  var BT_AGIR = ['bt-trafik', 'bt-nesrin2', 'bt-otopsi', 'bt-teknik', 'bt-ayaz'];
  var BT_KONU = 'Pazar gecesi, kavga, dalga ve vapur, can simidi, balık tokmağı, kıç kamara ve dingi, denetçi ve hesaplar, boşanma, Haldun Emirhan';
  S.ornekEkle('bogaz-turu', {
    _: [
      { baslik: 'Gece', sorular: ['Kavga nasıl başladı?', 'Haldun’u en son ne zaman gördün?', 'Salonda kim vardı?', 'Dalga hissettin mi?'] },
      { baslik: 'Tekne', sorular: ['Tekne nerede demirliydi?', 'Kıç kamarada kim kalıyordu?', { q: 'Dingi ne zaman kullanıldı?', gerek: { okundu: 'bt-teknik' } }, { q: 'Denetçi mektubunu bilen var mıydı?', gerek: { okundu: 'bt-denetim' } }] }
    ],
    'bt-cavit': [{ baslik: 'Cavit', sorular: ['Ortaklık nasıl bozuldu?', 'Kamarada kimse seni gördü mü?', 'Altınkaya Denizcilik’i tanır mısın?'] }],
    'bt-lale': [{ baslik: 'Lale', sorular: ['Boşanma konusu ne zaman açıldı?', 'Doruk salondan ne zaman çıktı?', 'Okeyi kim kazandı?'] }],
    'bt-rifki': [{ baslik: 'Rıfkı', sorular: ['Köprüden kıç güverteyi görebilir misin?', 'Maaşın neden ödenmedi?', 'Balık tokmağını en son ne zaman kullandın?'] }],
    'bt-doruk': [{ baslik: 'Doruk', sorular: ['Haldun nasıl düştü?', 'Kaptana ne zaman haber verdin?', 'Hesaplara kim bakıyordu?'] }]
  });

  S.ekle('bt-cavit', {
    ad: 'Cavit', konuAdlari: BT_KONU, agirlar: BT_AGIR,
    serbest: ['İş konuşalım isterseniz. [Gözlem: Yakasını düzeltiyor.]', 'Sorunuz net değil.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Cavit Arısoy. Elli iki yaşındayım. Emirhan Denizcilik’in ortağıyım.' },
      {
        id: 'aksam', k: k(K.aksam, ['pazar', 'sabaha kadar', 'kapi']), ifade: { id: 'cv1c', t: '23.05’ten sabaha kadar kamaradan hiç çıkmadı; uykuya daldı.' }, c: function (x) {
          if (x.celiski('bt-c4') || x.goster('bt-ayaz') || x.goster('bt-cavit2')) return 'Çıktım, yalan söyledim. 23.14’te platformdan dingiye geçtim, Kandilli’ye gittim. [Gözlem: Gözlerini kapatıyor.]';
          return '23.05’ten sabaha kadar kamaradan hiç çıkmadım. Uykuya daldım, dışarıdaki telaşı kamara kapısından duydum.';
        }
      },
      { id: 'dogr', w: 3, k: ['tek miydin', 'dogrula', 'kim gordu', 'kim gormus', 'goren', 'sahit', 'tanik', 'kanitla'], c: function (x) { return x.celiski('bt-c4') ? 'Kimse görmedi, çünkü kamarada değildim. Metin Ayaz dışında kimse bilmiyordu.' : 'Kamarada yalnızdım. Kapı içeriden kilitliydi; kimse göremez.'; } },
      { id: 'kavga', k: BT.kavga, ifade: { id: 'cv1a', t: 'Kavga gerçek, tehdit ettim; ama laf olsun diye.' }, c: 'Kavga gerçek, tehdit ettim; ama laf olsun diye. “Seni denize atarım” deriz, kimse yapmaz. Haldun da güldü.' },
      { id: 'ortak', k: BT.ortak, c: function (x) { return x.goster('bt-ayaz') ? 'Hisselerimi Altınkaya’ya satacaktım; Haldun beni tasfiye ederken ben ondan önce çıkmak istedim. [Gözlem: Omuzları düşüyor.]' : 'Şirketin yarısı benim. Haldun son zamanlarda beni tasfiyeye zorluyordu; doğru. Ama yarın görüşecektik.'; } },
      { id: 'altinkaya', w: 2.5, k: ['altinkaya', 'ayaz', 'metin', 'hisse sat', 'rakip', 'iskele'], c: function (x) { return x.goster('bt-ayaz') ? 'Metin Ayaz’a hisselerimi satacaktım; iskelede buluştuk, evet. [Gözlem: Gözlerini ovuşturuyor.]' : 'Altınkaya Denizcilik rakip bir firma; sahibini sektörden tanırım. Başka bir şey yok.'; } },
      { id: 'para', k: BT.para, ifade: { id: 'cv1d', t: 'Hesap açığı diye bir şey bilmez; muhasebe onun işi değil, yalnız imza atar.' }, c: function (x) { return x.goster('bt-denetim') ? 'Denetçi mektubunu görmedim. İmza atarım ama o imzalar bana ait değil olabilir... [Gözlem: Parmaklarını masaya vuruyor.] Muhasebe benim işim değil.' : 'Hesap açığı diye bir şey bilmem. Muhasebe benim işim değil; imza atarım, o kadar.'; } },
      { id: 'kamara', k: BT.kamara, c: function (x) { return x.goster('bt-teknik') ? 'Kapak var, evet; ama sürgülü, içeriden. Dingi platformda durur, hepimiz biliriz.' : 'Kıç kamara bana ayrılmıştı. Dar ama rahat. Dingiyi kimin kullandığına bakmadım.'; } },
      { id: 'dalga', k: BT.dalga, c: 'Dalga mı? Ben kamaradaydım, hiçbir şey hissetmedim. Vapuru duymadım bile.' },
      { id: 'doruk', w: 2.2, k: BT.doruk, c: function (x) { return x.celiski('bt-c1') ? 'Doruk’un hikâyesine ben de inanmıştım. Vapur yokmuş demek... [Gözlem: Başını kaldırıyor.]' : 'Doruk iyi çocuktur. Haldun’a sadıktı. Hesapları o tutar.'; } },
      { id: 'lale', w: 2.2, k: BT.lale, c: 'Lale Hanım zor biriydi, Haldun’la sürekli didişirlerdi. Boşanma lafı yeni değildi.' },
      { id: 'rifki', w: 2.2, k: BT.rifki, c: 'Rıfkı Kaptan işini bilir. Maaşı geç gelirdi, bunu çok konuşurduk.' },
      { id: 'haldun', k: BT.haldun, c: 'Haldun’la on yıl çalıştık. Sert, inatçı biriydi. Ama kötü bir adam değildi; para konusunda cimri.' },
      { id: 'telefon', k: BT.telefon, c: function (x) { return x.goster('bt-ayaz') ? 'İskeleden bir kartlı telefonla Metin’i aradım. Cep telefonumu kullanmadım, kayıt kalmasın diye.' : 'Cep telefonum tekneye çekmiyordu. Kimseyi aramadım.'; } },
      { id: 'simit', k: BT.simit, c: 'Can simidi köprüde durur. Hiç bakmadım.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.celiski('bt-c1') ? 'Doruk. Haldun’un düşüşünü yalnız o gördü, yalnız o anlattı.' : 'Bilmem. Kaza demişlerdi, ben de kaza sandım. Belki Lale, belki kaptan. Haldun’un düşmanı çoktu.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Ortağımı mı? Tehdit ettim, evet, ama onu öldürmem için bir sebep yok. [Gözlem: Eli titriyor.]' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Kamaradan çıktığımı sakladım. Başka yalanım yok.' : 'Yalan söylemedim.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukatım var, ama sorun.' }
    ],
    devam: { aksam: true, kavga: true },
    belge: {
      'bt-ayaz': '[Gözlem: İlk satırı okuyup bir süre susuyor.] Metin doğru söylemiş. Dingiyle gittim.',
      'bt-cavit2': 'Bunu ben söyledim. Haldun sağdı; Doruk’la konuşuyordu. [Gözlem: Başını eğiyor.]',
      'bt-denetim': '[Gözlem: İmzalardan söz eden satırda duruyor.] Bunu bilmiyordum. Pazartesi görüşecektik.',
      'bt-teknik': 'Kapak, dingi, platform... evet. Ama ben kullanmadım. Yani kullandım, aşağıda söyleyeceğim.',
      _: 'Bu belgeyi bilmiyorum.'
    }
  });

  S.ekle('bt-lale', {
    ad: 'Lale', konuAdlari: BT_KONU, agirlar: BT_AGIR,
    serbest: ['Haldun’u sormayın bana. [Gözlem: Mendilini sıkıyor.]', 'Anlamadım.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Lale Emirhan. Kırk bir yaşındayım. Haldun’un ikinci karısıyım, on iki yıldır evliyiz.' },
      {
        id: 'aksam', k: k(K.aksam, ['pazar', 'salon', 'okey']), ifade: { id: 'll1b', t: 'Kavgadan sonra Doruk’la okey oynadı; Doruk 23.10’da dışarı çıktı, 23.50’de bağırarak döndü.' }, c: function (x) {
          if (x.goster('bt-nesrin2') || x.celiski('bt-c1')) return 'Doruk 23.10’da çıktı, 23.50’ye kadar gelmedi. Ben salonda bekledim, yalnızdım. Nesrin çay getirdiğinde de yalnızdım. [Gözlem: Gözlerini kaçırıyor.]';
          return 'Kavgadan sonra Doruk Bey’le okey oynadık. Doruk 23.10’da sigara için dışarı çıktı, 23.50’de bağırarak geri geldi: Haldun denize düşmüş.';
        }
      },
      { id: 'dogr', w: 3, k: ['tek miydin', 'dogrula', 'kim gordu', 'kim gormus', 'goren', 'sahit', 'tanik', 'kanitla'], c: 'Salonda Doruk’la oturuyordum; çay getiren Nesrin de görmüştür. Doruk dışarı çıkınca yalnız kaldım.' },
      { id: 'kavga', k: BT.kavga, ifade: { id: 'll1a', t: 'Kavga 22.50’de başladı; Cavit “seni denize atarım” dedi, Haldun güldü.' }, c: 'Kavga 22.50’de kıç güvertede başladı, ben salondan duydum. Cavit “seni denize atarım” dedi, Haldun güldü. Cavit çıkıp gitti, kapıyı çarptı.' },
      { id: 'bosanma', k: BT.bosanma, ifade: { id: 'll1c', t: 'Haldun yemekte boşanmak istediğini söyledi; ağladı, salona çekildi.' }, c: function (x) { return x.goster('bt-denetim') ? 'Avukat yazısını bilmiyordum; taslak hazırmış. Yemekte söylemişti, ağladım. Ama onu öldürmek hiç aklıma gelmedi. [Gözlem: Gözleri doluyor.]' : 'Haldun yemekte boşanmak istediğini söyledi. Ağladım, salona çekildim. Vasiyetten çıkaracağını sanmıyorum.'; } },
      { id: 'para', k: BT.para, ifade: { id: 'll1d', t: 'Pazartesi sabahki denetçi görüşmesinden haberi yoktu.' }, c: 'Haldun şirket işlerini bana anlatmazdı. Denetçi diye bir şey duymadım. Hesabı Doruk tutar.' },
      { id: 'haldun', k: BT.haldun, c: 'Haldun hem iyiydi hem zordu. Bana çok şey verdi, çok şey de aldı. Ama onu hâlâ severdim.' },
      { id: 'cavit', w: 2.2, k: BT.cavit, c: 'Cavit Bey kavgacıdır, ama kaçardı. Kavgadan sonra kamarasına gitti, bir daha çıkmadı sanıyorum.' },
      { id: 'rifki', w: 2.2, k: BT.rifki, c: 'Rıfkı Kaptan köprüde yerinden kımıldamaz. Maaşını geç aldığı için sıkıntılıydı.' },
      { id: 'doruk', w: 2.2, k: BT.doruk, c: function (x) { return x.celiski('bt-c1') ? 'Doruk Bey her şeyi çok net anlatmıştı. Dalga demişti... [Gözlem: Mendilini bırakıyor.]' : 'Doruk Bey Haldun’un sağ koluydu. Sakin, düzenli bir adam. Okey sırasında bir ara sigara için çıkmıştı, sonra döndü.'; } },
      { id: 'kamara', k: BT.kamara, c: 'Alt kata pek inmem. Dingiye hiç binmedim, platforma hiç gitmedim.' },
      { id: 'dalga', k: BT.dalga, c: function (x) { return x.goster('bt-trafik') ? 'Tekne hiç sallanmadı o gece. Okey taşları yerinde durdu. [Gözlem: Gözleri açılıyor.]' : 'Tekne sallanmadı sanırım; ama okey oynarken dikkat etmem.'; } },
      { id: 'nesrin', w: 2.2, k: BT.nesrin, c: 'Nesrin iyi kızdır. Çay getirdi, buz taşıdı. O gece bir şey duymadı sanıyorum.' },
      { id: 'tekne', k: BT.tekne, c: 'Gümüş Dalga’yı Haldun yedi yıl önce aldı. Tekneyi satacaktı, ona çok üzülmüştüm.' },
      { id: 'miras', k: K.miras, c: 'Vasiyette adım var diye biliyorum. Ama boşanma olursa ne olacağını bilmiyorum. Onu bu yüzden öldürmem, bir şey değişmezdi.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.celiski('bt-c1') ? 'Doruk Bey olabilir... çünkü o anlattı. Başkası yoktu.' : 'Cavit Bey. Tehdit etmişti. Ama o kamaraya gitti, bilmem.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Kocamı mı? [Gözlem: Mendilini yüzüne bastırıyor.] Hayır.' },
      { id: 'yalan', k: K.yalan, c: 'Yalan söylemedim.' },
      { id: 'avukat', k: K.avukat, c: 'Avukat bilmem. Ben ne yaptım ki?' }
    ],
    devam: { aksam: true, bosanma: true },
    belge: {
      'bt-nesrin2': '[Gözlem: Üçüncü satırda duruyor.] Doruk Bey ıslakmış demek... Ben bakmadım.',
      'bt-denetim': '[Gözlem: Son paragrafa bakıyor.] Boşanma taslağı... Yemekte söylemişti ama avukata vermişti, bilmiyordum.',
      'bt-trafik': 'Vapur yoksa dalga da yok. [Gözlem: Gözlerini kapatıyor.]',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  S.ekle('bt-rifki', {
    ad: 'Rıfkı', konuAdlari: BT_KONU, agirlar: BT_AGIR,
    serbest: ['Bana tekneyi sorun. [Gözlem: Elleriyle bir dümen tutar gibi yapıyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Rıfkı Tezel. Elli yedi yaşındayım. Yirmi iki yıldır kaptanım, Gümüş Dalga’ya yedi yıldır bakarım.' },
      {
        id: 'aksam', k: k(K.aksam, ['pazar', 'kopru']), c: function (x) {
          if (x.goster('bt-teknik')) return 'Köprüdeydim. Demir nöbeti düğmesi 22.30’dan 23.50’ye kadar basılmış, kayıt tutuyor; bir yere gitmedim. [Gözlem: Rahatlıyor.]';
          return 'Gece boyu köprüdeydim. Demir nöbeti var; beş dakikada bir düğmeye basarım. Kavga olduğunda kapıdan baktım, sonra yine yerime geçtim.';
        }
      },
      { id: 'dogr', w: 3, k: ['tek miydin', 'dogrula', 'kim gordu', 'kim gormus', 'goren', 'sahit', 'tanik', 'kanitla'], c: 'Köprüde tek başımaydım. Ama demir nöbeti düğmesi beni kaydeder, her beş dakikada bir.' },
      { id: 'kavga', k: BT.kavga, ifade: { id: 'rf1a', t: 'Kavgayı duydu; Cavit “seni denize atarım” dedi, Haldun güldü.' }, c: 'Kavgayı köprüden duydum. Cavit Bey “seni denize atarım” dedi, Haldun Bey güldü. İkisi de eski ortak, eski dost.' },
      { id: 'haber', k: ['haber', 'dustu', 'denize dus', 'koştu', 'kostu', '23 50', 'telsiz', 'sahil guvenlik', '00 20'], ifade: { id: 'rf1b', t: '23.50’de Doruk köprüye koştu; hemen taradılar, Sahil Güvenlik’e haber verildi.' }, c: '23.50’de Doruk Bey köprüye koştu, “Haldun Bey denize düştü” dedi. Fener tuttuk, çevreyi taradık. 00.20’de telsizle Sahil Güvenlik’e haber verdi.' },
      { id: 'tokmak', k: BT.tokmak, ifade: { id: 'rf1c', t: 'Balık tokmağı onun; kıç dolabında durur; o gece kullanmadı.' }, c: function (x) { return x.goster('bt-teknik') ? 'Tokmağım yıkanmış mı? Ben yıkamadım. Dolap kilitli değildir, herkes bilir. Sapı mavi boyalı, evet. [Gözlem: Gözlerini kısıyor.]' : 'Balık tokmağı benim, kıç dolabında durur. O gece kullanmadım, yerindeydi.'; } },
      { id: 'gorus', w: 2, k: ['gorebil', 'gorus', 'gorunur', 'kic guverte', 'kor nokta', 'baktin', 'gorur'], c: 'Köprüden kıç güverteyi göremem, arada salon var. Sesleri duyarım ama kimin kim olduğunu ayırt etmem.' },
      { id: 'demir', w: 2, k: ['demir', 'dugme', 'nobeti', 'alarm'], c: 'Tekne demirliyken beş dakikada bir köprüdeki düğmeye basılır; basılmazsa alarm çalar. Bilgisayar her basışı kaydeder.' },
      { id: 'nesrin', w: 2.2, k: BT.nesrin, c: 'Nesrin buz taşıdı, çay getirdi. İyi kızdır. O gece köprüye de bir bardak çay getirmişti.' },
      { id: 'maas', k: k(['maas', 'ucret', 'satacak', 'satilik', 'satis', 'satil'], K.para), ifade: { id: 'rf1d', t: 'Haldun tekneyi satacaktı; maaşı iki aydır ödenmedi, ama ona kızmadı.' }, c: 'Haldun Bey tekneyi satacaktı. Maaşım iki aydır ödenmedi, doğru; sinirliydim. Ama ona bir şey yapmayı hiç düşünmedim.' },
      { id: 'dalga', k: BT.dalga, c: function (x) { return x.goster('bt-trafik') || x.celiski('bt-c1') ? 'O gece su ayna gibiydi, tekne hiç sallanmadı. Sonradan Doruk Bey “dalgayla düştü” deyince şaşırdım ama sustum. [Gözlem: Boğazını temizliyor.]' : 'Boğaz’dır, dalga olur. Ben köprüdeydim, ama sallanıp sallanmadığını hatırlamıyorum.'; } },
      { id: 'simit', k: BT.simit, c: function (x) { return x.goster('bt-teknik') ? 'Can simidi kutusu mühürlüydü; kimse açmamış. Doruk Bey “attım” demişse yanlış. [Gözlem: Başını iki yana sallıyor.]' : 'Can simidi köprü üstünde. Doruk Bey “attım” dedi; ben görmedim ama karanlıktı.'; } },
      { id: 'kamara', k: BT.kamara, c: 'Dingi platformda durur, kıç kamaradan kapakla inilir. Kimse kullanmaz, benzin kaçar diye.' },
      { id: 'cavit', w: 2.2, k: BT.cavit, c: 'Cavit Bey kızınca ağzına geleni söyler. O gece kamaraya gitti, kapıyı çarptı. Sonra kimseyi görmedim.' },
      { id: 'lale', w: 2.2, k: BT.lale, c: 'Lale Hanım salonda Doruk Bey’le oturuyordu, çay istemişti.' },
      { id: 'doruk', w: 2.2, k: BT.doruk, c: 'Doruk Bey düzenli adamdır. Haldun Bey’in sağ eli. 23.50 sularında telaşla köprüye koşmuştu, rengi atmıştı.' },
      { id: 'haldun', k: BT.haldun, c: 'Haldun Bey tekneyi severdi, yedi yıl çalıştım onunla. Son aylarda maaşı geciktirdi.' },
      { id: 'para', k: BT.para, c: 'Şirketin parasından anlamam. Maaş gelmedi, bir tek onu bilirim.' },
      { id: 'sence', k: K.sence, c: 'Kaza demişlerdi, kabul etmiştim. Ama kavga vardı, o yüzden Cavit Bey’i düşünürüm. Tehdit etmişti.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Yedi yıldır bu teknenin kaptanıyım! [Gözlem: Sesi yükseliyor.]' },
      { id: 'yalan', k: K.yalan, c: 'Yalan söylemedim; bilmediğimi söylemedim sadece.' },
      { id: 'avukat', k: K.avukat, c: 'Avukat tutacak param yok, iki aydır maaş almıyorum.' }
    ],
    devam: { aksam: true, haber: true },
    belge: {
      'bt-teknik': '[Gözlem: Tokmak satırında duruyor.] Demir nöbeti kaydı doğru; yerimden kalkmadım.',
      'bt-trafik': '[Gözlem: İkinci satırı okuyor.] Hiç gemi yokmuş. O gece su sakindi, hatırlıyorum.',
      'bt-nesrin2': 'Nesrin demek duymuş. Ben köprüdeydim, kıçtan ses gelmedi.',
      _: 'Bu belgeyi bilmiyorum.'
    }
  });

  S.ekle('bt-doruk', {
    ad: 'Doruk', konuAdlari: BT_KONU, agirlar: BT_AGIR,
    serbest: ['Hesapları konuşalım isterseniz. [Gözlem: Bardağı iki eliyle tutuyor.]', 'Sorunuzu anlamadım.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Doruk Ünsal. Otuz dört yaşındayım. Sekiz yıldır Emirhan Denizcilik’in mali müşaviriyim.' },
      {
        id: 'aksam', k: k(K.aksam, ['pazar', 'gordun', 'gorgu', 'yaninda', '23 10']), ifade: { id: 'db1a', t: 'Salonda Lale’yle okey oynuyordu; 23.10’da kıç güverteye çıkıp Haldun’un yanına gitti.' }, c: function (x) {
          if (x.goster('bt-nesrin2') || x.celiski('bt-c1')) return '23.10’da çıktım, evet; konuşuyorduk. Düşmesi... [Gözlem: Bardağı bırakıyor.] Nesrin’in söylediği gibi, 23.45’te salona girdim.';
          return 'Kavgadan sonra salonda Lale Hanım’la okey oynuyordum. 23.10’da kıç güverteye çıktım, Haldun Bey sigara içiyordu, yanına gittim.';
        }
      },
      { id: 'dogr', w: 3, k: ['tek miydin', 'dogrula', 'kim gordu', 'kim gormus', 'goren', 'sahit', 'tanik', 'kanitla'], c: 'O sırada yalnız ikimizdik, kıç güvertede. Ama herkes salondan, köprüden duymuştur herhalde.' },
      {
        id: 'dalga', k: BT.dalga, ifade: { id: 'db1b', t: 'Son vapurun dalgası tekneyi yan yatırdı; Haldun korkuluğa çarpıp düştü.' }, c: function (x) {
          if (x.celiski('bt-c1') || x.goster('bt-trafik')) return 'Vapur mu dedim? Karanlıktı; bir gemi, bir tekne olabilir, tam hatırlamıyorum. [Gözlem: Gözlerini kaçırıyor.] Tekne yan yattı, ben gördüm.';
          if (x.goster('bt-tarife')) return 'Tarifeyi biliyorum; ama sefer dışında da gemiler geçer. Bir yük gemisi, bir tanker. Dalga geldi, tekne yan yattı.';
          return 'Tam o sırada son vapurun dalgası tekneyi yan yatırdı. Haldun Bey iskele korkuluğuna çarpıp denize düştü. Gözümün önünde oldu.';
        }
      },
      { id: 'bagir', k: ['bagir', 'kaptan', 'haber ver', 'telsiz', 'hemen', '00 20', 'sahil guvenlik'], ifade: { id: 'db1c', t: 'Bağırdı, kaptan 23.15 sularında hemen geldi; yarım saat aradılar, 00.20’de Sahil Güvenlik’i aradı.' }, c: function (x) { return x.goster('bt-rifki1') ? 'Kaptan hemen gelmedi demek... ben bağırdım, sesim kimseye ulaşmamış olabilir. Sonra koştum. [Gözlem: Yutkunuyor.]' : 'Bağırdım, kaptan Rıfkı 23.15 sularında hemen geldi, aramaya başladık. Yarım saat aradık, 00.20’de Sahil Güvenlik’i aradım.'; } },
      { id: 'simit', k: BT.simit, ifade: { id: 'db1d', t: 'Can simidini denize attı; karanlıktı, göremediler.' }, c: function (x) { return x.goster('bt-teknik') ? 'Simidi attığımı sanıyordum... belki başka bir şeyi attım, bir şamandırayı. Çok telaşlıydım. [Gözlem: Alnını siliyor.]' : 'Can simidini kaptım, denize attım. Karanlıktı, göremedik.'; } },
      { id: 'para', k: BT.para, ifade: { id: 'db1e', t: 'Denetçi görüşmesinin ayrıntısını bilmiyordu; Haldun’la arası çok iyiydi.' }, c: function (x) { return x.goster('bt-denetim') ? 'Mektubu gördüm. Ayrıntısını bilmiyorum demiştim; doğrusu fark olduğunu biliyordum, açıklayacaktım. [Gözlem: Boğazını temizliyor.]' : 'Pazartesi denetçiyle bir görüşme olacaktı, ayrıntısını bilmiyordum. Haldun Bey’le aramız çok iyiydi.'; } },
      { id: 'imza', k: ['imza', 'cift imza', 'kibris', 'aktarim', 'danismanlik', 'sahte'], c: function (x) { return x.goster('bt-denetim') ? 'İmzalar Cavit Bey’le bende. Ben kendi imzamı attım; Cavit Bey’in imzasını bilemem. [Gözlem: Başını eğiyor.]' : 'Şirkette çift imza kuralı var; evet. Her ödeme iki imzayla çıkar.'; } },
      { id: 'haldun', k: BT.haldun, c: 'Haldun Bey’le sekiz yıl çalıştık. Bana güvenirdi, hesapları ben tutardım. Üzüldüm çok.' },
      { id: 'cavit', w: 2.2, k: BT.cavit, c: 'Cavit Bey kızgındı. Haldun Bey onu tasfiye edecekti, çok bağırdılar. Ben araya girmedim.' },
      { id: 'lale', w: 2.2, k: BT.lale, c: 'Lale Hanım salondaydı, ağlamıştı. Birlikte oturup okey oynadık, oyalanmak için.' },
      { id: 'rifki', w: 2.2, k: BT.rifki, c: 'Rıfkı Kaptan köprüde nöbetteydi. Maaşını alamamıştı, öfkeliydi.' },
      { id: 'kamara', k: BT.kamara, c: 'Kıç kamarada Cavit Bey vardı, kapı içeriden kilitliydi. Dingi platformda durur.' },
      { id: 'tokmak', k: BT.tokmak, c: function (x) { return x.goster('bt-otopsi') ? 'Tokmak mı? Ben balık tutmam, o benim değil. [Gözlem: Bardağı düşürecek gibi oluyor.]' : 'Balık tokmağı kaptanındır, kıç dolabındadır. Ben o dolaba bakmam.'; } },
      { id: 'nesrin', w: 2.2, k: BT.nesrin, c: function (x) { return x.goster('bt-nesrin2') ? 'Nesrin ıslak gömleğimi mi gördü? Dalga çarptı demiştim ona. [Gözlem: Kolunu ovuyor.]' : 'Nesrin garson; o gece buz getirdi, çay getirdi. Bir şey görmedi.'; } },
      { id: 'sence', k: K.sence, c: 'Cavit Bey’in kavgası ortada. Ama kaza demişlerdi, ben de kabul ettim. Bilmiyorum.' },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Uzun süre sessiz kalıyor.] Düşmedi. O akşam denetçinin mektubunu yüzüme vurdu.',
            'Kıç güvertede, arkamdan... kaptanın tokmağı dolaptaydı. Bir kez vurdum, yığıldı. Platforma sürükledim, suya bıraktım.',
            'Dalga hikâyesini ben uydurdum. Cavit’in kavgası herkesin aklında olduğu için bir kaza gibi gösterirsem herkes kavgayı düşünür sandım. Kolum ıslandı, onu da kurutamadım.'
          ], 'Ben mi? Haldun Bey’i ben mi öldürdüm? Yanındaydım, kurtarmaya çalıştım. [Gözlem: Bardağı sıkıyor.]');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Bazı saatleri karıştırmış olabilirim. Stresliydim.' : 'Yalan söylemedim; gördüğümü söyledim.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukatımla konuşmak isterim, ama şimdilik soru sorabilirsiniz.' }
    ],
    devam: { aksam: true, dalga: true, katil: true },
    belge: {
      'bt-trafik': '[Gözlem: İkinci satırda duruyor.] Bir gemi... belki kayıt dışı bir tekne. Ben vapur gördüm.',
      'bt-nesrin2': '[Gözlem: Gömlek satırına bakıyor.] Nesrin yanılıyor olabilir. Kapıyı kapatırken ıslandım.',
      'bt-otopsi': '[Gözlem: İkinci paragrafta duruyor.] Yara... düşerken olabilir. Bilmiyorum.',
      'bt-teknik': '[Gözlem: Üçüncü paragrafta duruyor.] Can simidi... belki başka bir şeydi.',
      'bt-rifki1': 'Kaptanın saati şaşmış olabilir; ben bağırdım.',
      'bt-ayaz': 'Cavit’in meselesi bu. Ben tekneden ayrılmadım.',
      _: 'Bu belgeyi bilmiyorum.'
    }
  });
})();
