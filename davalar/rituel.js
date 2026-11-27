/* Dosya: rituel. Dava verisi ve şüphelilerin sorgu profilleri. */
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

  /* Avlu planı: gölgenin ucundan güneye doğru her 50 cm’de bir taş sırası. Mühür taşı 0, her nokta 50 cm. */
  var AVLU = [
    { t: 'kutu', x: 40, y: 20, w: 720, h: 460, renk: 'acik' },
    { t: 'yazi', x: 60, y: 48, yazi: 'AVLU (KUZEY YUKARIDA)', boy: 13, renk: 'orta' },
    { t: 'daire', x: 300, y: 70, r: 12, renk: 'koyu' },
    { t: 'yazi', x: 322, y: 74, yazi: 'direk (güneş saati direği)', boy: 12, renk: 'koyu' },
    { t: 'cizgi', x1: 300, y1: 82, x2: 300, y2: 100, kalin: 7, renk: 'orta' },
    { t: 'yazi', x: 420, y: 100, yazi: '← öğlen gölgesinin ucu', boy: 12, renk: 'orta' },
    { t: 'cizgi', x1: 300, y1: 100, x2: 300, y2: 460, kalin: 1, renk: 'acik' },
    { t: 'yazi', x: 560, y: 150, yazi: 'Her nokta bir taş sırası: 50 cm', boy: 12, renk: 'orta' },
    { t: 'yazi', x: 560, y: 170, yazi: 'Güney aşağıda.', boy: 12, renk: 'orta' }
  ];
  (function () {
    for (var i = 0; i <= 12; i++) {
      var y = 100 + i * 30;
      AVLU.push({ t: 'nokta', id: 'm' + i, x: 300, y: y });
      var m = (i * 0.5).toFixed(1).replace('.', ',');
      AVLU.push({ t: 'yazi', x: 322, y: y + 4, yazi: i === 0 ? 'mühür taşı (0 m)' : m + ' m', boy: 11, renk: 'koyu' });
    }
  })();

  window.DAVALAR = window.DAVALAR || [];
  window.DAVALAR.push({
    id: 'rituel', zorluk: 3,
    no: 'Dosya 1978/0921',
    baslik: 'Ritüel',
    yer: 'Eski Şehir, Mardin',
    brifing: [
      '20 Eylül 1978 çarşamba akşamı, Mardin Eski Şehir’deki Çelebioğlu Konağı’nda Salih Çelebioğlu’nun kızı Sevim’in kına gecesi yapıldı. Yüzyıllık âdetle ağanın söylediği mani, kadınların nakaratıyla yine okundu. 21 Eylül perşembe sabahı taş ustası Süleyman Güler, avlunun ortasındaki kuru sarnıcın kapak taşını kaldırınca altında konağın kâhyası Yakup Karadağ’ı (64) ölü buldu.',
      'Mardin Emniyeti, kâhyanın akşamdan kalan yorgunlukla sarnıca inip kapak taşının kendiliğinden kapandığını, demir pimin de sarsıntıyla sürüldüğünü yazdı. Savcılık kazayı kabul etti. Kâhyanın İstanbul’daki yeğeninin dilekçesi üzerine dosya İstanbul Asayiş Şube’ye devredildi.',
      'Mani yüzyıllardır aynı avluda söylenir. Kimse kaç adım atıldığını saymamış.'
    ],
    supheliler: [
      { id: 'ri-salih', ad: 'Salih Çelebioğlu', rol: '56, ağanın büyük oğlu. Konağı satmak üzere.' },
      { id: 'ri-zeynep', ad: 'Zeynep Aksu', rol: '41, ağanın kızı, dul. Konakta oturur.' },
      { id: 'ri-suleyman', ad: 'Süleyman Güler', rol: '58, taş ustası. Kâhyaya borçlu.' },
      { id: 'ri-orhan', ad: 'Orhan Taşdelen', rol: '39, Bölge Müze Müdürlüğü uzmanı. Konakta misafir.' }
    ],
    belgeler: [
      {
        id: 'ri-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '21 Eylül 1978, 08.40'], ['Yer', 'Mardin, Eski Şehir, Çelebioğlu Konağı avlusu'], ['Düzenleyen', 'Mardin Emniyet Müdürlüğü, Komiser Muavini Selim Çakır']],
        metin: [
          'Taş ustası Süleyman Güler (58) 08.00’de konağa, avlunun ortasındaki sarnıcın kapak taşını yenilemek için geldi. Kapak kapalıydı. Salih Çelebioğlu ile birlikte kapak kolunu kaldırdılar; sarnıçta (kuru, üç metre derin, merdivenle inilir) kâhya Yakup Karadağ sırtüstü, ölü bulundu.',
          'Kapak taşı yaklaşık 180 kg’dır; ağırlık kolu aşağı çekilince kapanır ve demir pimle sabitlenir. Pim bulunduğunda sürülü idi. Emniyetin kabulü: sarsıntıyla pim kendiliğinden sürülmüş olabilir.',
          'Cesedin yanında kırık bir idare lambası, tırnak altlarında toprak ve taş tozu. Üzerinde cüzdan ve cep defteri; defterin son sayfası yırtılmış. Avlu mangalının külünde yarı yanmış beş kâğıt şeridi bulundu (Ek-3).',
          'Avlunun güney tarafında, mühür taşından beş metre kadar ötede, toprak yakın zamanda üç kez kazılıp kapatılmış. Muayene: ölüm “02.00 ile 05.00 arası”, boğulma. Konağın dış kapısı geceleri sürgülüdür; avlu kapısı sabah 05.30’a kadar kapalı olmuştur.'
        ]
      },
      {
        id: 'ri-mani', grup: 'Olay yeri', tur: 'el', ad: 'Çelebioğlu ailesinin kına gecesi manisi (derleme)',
        satirlar: [
          { t: 'Bölge Müze Müdürlüğü uzmanı Orhan Taşdelen’in 20 Eylül 1978’de kaydettiği mani. Receb Ağa söyler, kadınlar nakaratı tutar.' },
          { t: 'Güz eşitler gün ile geceyi, öğle direk gölge salınca,' },
          { t: 'gölgenin ucu mühür taşında; oradan güneye yürüsün gelin.' },
          { t: 'Yedi adım, gelin adımı. Atma fazla, atma eksik.' },
          { t: 'Taşın altı ana kucağı; kapağı çek, emaneti al.' }
        ]
      },
      {
        id: 'ri-defter', grup: 'Olay yeri', tur: 'el', ad: 'Yakup Karadağ’ın cep defteri, 17–19 Eylül',
        satirlar: [
          { t: '17 Eylül. Kırk yıldır dinlerim mani’yi, bu yıl manası geldi aklıma: güz eşitliğinde öğle direk gölgesi mühür taşına düşer. Oradan güneye yedi adım.' },
          { t: 'Gece yedi adım attım, erkek adımıyla 75 santim, yani beş metre yirmi beş. Orada kazdım. Taş yok, kapak yok.' },
          { t: '18 ve 19 Eylül. Aynı yeri bir karış derine indirdim. Boş. Usta Süleyman soruyor, “yer bakıyorum” dedim.' },
          { t: 'Receb Ağa’ya soramam, dili tutmuyor. Salih Bey duymasın; konağı satmak için sabırsız.' }
        ]
      },
      {
        id: 'ri-sirala', grup: 'Olay yeri', tur: 'bulmaca', tip: 'sirala', stil: 'yirtik', ad: 'Mangal külünden çıkan şeritler',
        aciklama: 'Avlu mangalının külünde yarı yanmış beş kâğıt şeridi bulundu (Ek-3). Kâhyanın cep defterinden yırtılan son sayfa. Şeritleri sayfanın başından sonuna doğru birleştir.',
        kartlar: [
          { id: 'y1', t: '20 Eylül, çarşamba gecesi. Kına gecesinde mani söylenirken, kapı yanında,', alt: 'sayfa başı' },
          { id: 'y2', t: 'evin kadınlarından biri bana alçak sesle “adım” dediğinin ne olduğunu söyledi:', alt: 'birinci paragraf' },
          { id: 'y3', t: 'gelin adımı, yarım metre. Yani yedi adım üç buçuk metre, beş yirmi beş değil.', alt: 'birinci paragrafın sonu' },
          { id: 'y4', t: 'Adını yazmayacağım, söz verdim. Evde yalnız kadınlar bilirmiş bu ölçüyü.', alt: 'ikinci paragraf' },
          { id: 'y5', t: 'Bu gece herkes uyuyunca taşı kaldırıp emaneti Müze’ye götüreceğim. Salih Bey bilmesin.', alt: 'sayfa sonu' }
        ],
        dogru: ['y1', 'y2', 'y3', 'y4', 'y5'],
        acar: ['ri-yirtik'],
        basari: 'Şeritler birleşti. Kâhya yanlış ölçüyü bırakıp doğru adımı bir kadından öğrenmiş; emaneti Müze’ye teslim etmek istiyormuş.'
      },
      {
        id: 'ri-yirtik', grup: 'Olay yeri', tur: 'el', ad: 'Yakup Karadağ’ın yırtık defter sayfası (birleştirilmiş)', kilitli: true,
        satirlar: [
          { t: '20 Eylül, çarşamba gecesi. Kına gecesinde mani söylenirken, kapı yanında, evin kadınlarından biri bana alçak sesle “adım” dediğinin ne olduğunu söyledi: gelin adımı, yarım metre. Yani yedi adım üç buçuk metre, beş yirmi beş değil.' },
          { t: 'Adını yazmayacağım, söz verdim. Evde yalnız kadınlar bilirmiş bu ölçüyü.' },
          { t: 'Bu gece herkes uyuyunca taşı kaldırıp emaneti Müze’ye götüreceğim. Salih Bey bilmesin.' }
        ]
      },
      {
        id: 'ri-plan', grup: 'Olay yeri', tur: 'bulmaca', tip: 'isaretle', mod: 'plan', ad: 'Avluda gölge ve adım',
        aciklama: 'Mani, gölgenin ucundan güneye yedi “gelin adımı” der. Aşağıda avlunun planı: mühür taşından güneye, her 50 cm’de bir taş sırası. Yırtık sayfayı ve kâhyanın defterini birlikte oku. Önce gölgenin ucunu (mühür taşı), sonra yedi gelin adımının bittiği yeri işaretle.',
        sahne: AVLU,
        hedefler: [
          { id: 'muhur', nokta: 'm0', t: 'Gölgenin ucu: mühür taşı' },
          { id: 'yer', nokta: 'm7', t: 'Yedi gelin adımı: 3,5 m' }
        ],
        acar: ['ri-bant', 'ri-kapak'],
        basari: 'Yedi gelin adımı, 3,5 m: sarnıç kapağının tam üstü. Kâhyanın üç gece kazdığı 5,25 m yanlıştı. Doğru ölçüyü ona kınadan bir kadın öğretmiş. Kına gecesi kaseti ve sarnıç kapağının mekanizması incelendi.'
      },
      {
        id: 'ri-bant', grup: 'Kayıtlar', tur: 'rapor', ad: 'Müze uzmanının kına gecesi kasedinin dökümü', kilitli: true,
        alanlar: [['Kaset', '60 dakikalık makaralı bant, 20 Eylül 1978, 22.05–22.55'], ['Kayıt yeri', 'Konağın divanhanesi, kapı yanı'], ['Döküm', 'Bölge Müze Müdürlüğü, 4 Ekim 1978']],
        metin: [
          '22.05–22.38: Receb Ağa mani’yi söyler, kadınlar nakaratı tutar. Alkış, zılgıt.',
          '22.41: Kapı yanında alçak sesler. Yakup Karadağ: “Zeynep Hanım, mani’deki ‘gelin adımı’ kaç santim?” Zeynep Aksu: “Yarım metre. Yedi adım, üç buçuk metre. Annemden öğrendim, kimseye söyleme. Salih duymasın.”',
          '22.43: Zeynep Aksu: “Taşı kaldır, sandığı bana getir. Yarısı senin.” Yakup Karadağ: “Hanım, o emanet Müze’nin.” Zeynep Aksu: “Konuşuruz.”',
          '22.55: Kaset sonu.'
        ]
      },
      {
        id: 'ri-kapak', grup: 'Olay yeri', tur: 'rapor', ad: 'Sarnıç kapağı ve mekanizma bilirkişi raporu', kilitli: true,
        alanlar: [['Tarih', '30 Eylül 1978'], ['Bilirkişi', 'Mardin Teknik Okulu, Ustabaşı Hanna Kaya'], ['Konu', 'Çelebioğlu Konağı sarnıç kapağı']],
        metin: [
          'Kapak taşı 180 kg’dır ve menteşeli ağırlık koluyla dengelidir: kol aşağı çekilince taş kapanır, 45 kg’lık bir kişi bile kolu indirebilir. Taş kapandıktan sonra demir pim dışarıdan, kolun yan deliğinden sürülür.',
          'Pim yalnız dışarıdan sürülebilir; sarnıçtan hiçbir şekilde ulaşılamaz. Pim kendiliğinden sürülmez, deliği sıkıdır; yerinden çıkarmak için yumruk ya da çekiç gerekir.',
          'Pimde ve kol tutamağında taze, kırmızımsı kına izi vardır. Kına gecesi konağa gelen bütün kadınlara aynı kına dağıtılmıştır.',
          'Bu kapak içeriden açılamaz; iç yüzünde tutunacak yer yoktur. Ölünün tırnak altlarındaki taş tozu içeriden taşı itmeye çalıştığını gösterir.'
        ]
      },
      {
        id: 'ri-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Adli Tıp otopsi raporu', kilitli: true,
        alanlar: [['Tarih', '25 Eylül 1978'], ['Kurum', 'Mardin Devlet Hastanesi Adli Tıp Servisi'], ['Maktul', 'Yakup Karadağ, 64']],
        metin: [
          'Ölüm nedeni havasızlık ve susuzluktur. Ölüm 02.00 ile 05.00 arası, sarnıçta, yaşarken kapalı kalmıştır; kapak kapandığında hayattaydı.',
          'Başta ya da gövdede darbe izi yoktur. Elleri ve tırnakları taşı itmekten sıyrıktır. Cüzdanında 840 lira vardır.',
          'Üzerinde bulunan cep defterinin yırtılmış sayfasının kenarı, mangaldaki şeritlerle uyuşmaktadır.'
        ]
      },
      {
        id: 'ri-satis', grup: 'Evden', tur: 'rapor', ad: 'Konak satış ön sözleşmesi',
        alanlar: [['Tarih', '14 Eylül 1978'], ['Taraflar', 'Salih Çelebioğlu ve Fırat Turizm Ltd. Şti.'], ['Durum', 'İmzalı']],
        metin: [
          'Mardin Eski Şehir’de Çelebioğlu Konağı ve üç dönümlük bahçesi 7.500.000 TL bedelle Fırat Turizm Ltd. Şti.’ne satılacaktır. Teslim: 1 Kasım 1978.',
          'Alıcı konağı otel yapmak üzere avluda ve sarnıç çevresinde hafriyat ve yıkım yapma hakkını da kapsayan bir devir yapacaktır.',
          'Satıcının kardeşi Zeynep Aksu’nun imzası bu sözleşmede yoktur.'
        ]
      },
      {
        id: 'ri-komsu', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Aziz Çınar (fırıncı)', kisi: 'Aziz',
        satirlar: [
          { k: 'C', id: 'az1a', t: 'Fırınım konak sokağının karşısında. Ben 04.00’te kalkarım. 05.50’de Süleyman Usta’yı avlu kapısından girerken gördüm, elinde demir bir çubuk vardı. 06.20’de çıktı, ceketini omzuna alıp telaşla gitti.' },
          { k: 'C', id: 'az1b', t: 'Gece 00.10’da konağın misafir odası penceresinde misafir beyi (Müze’den gelen) sigara içerken gördüm. Elinde makara vardı, kulağında bir şey takılıydı, bir şey dinliyordu.' },
          { k: 'C', id: 'az1c', t: 'Sokak 23.30’dan sonra ıssızdı. Başka kimseyi görmedim, kapıyı kapatıp yattım.' }
        ]
      },
      {
        id: 'ri-salih1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Salih Çelebioğlu (1)', kisi: 'Salih',
        satirlar: [
          { k: 'C', id: 'sl1a', t: 'Ağamın büyük oğluyum, konağın reisiyim. Mani hazine masalıdır; kimse ciddiye almaz.' },
          { k: 'C', id: 'sl1b', t: 'Çarşamba gecesi misafirlerle divanhanedeydim, 01.00’e kadar kahve içtik. Sonra yattım, sabaha kadar odamdan çıkmadım.' },
          { k: 'C', id: 'sl1c', t: 'Konağı satmak gibi bir niyetim yok. Babam yaşarken olmaz.' },
          { k: 'C', id: 'sl1d', t: 'Yakup’la kırk yıl yan yanaydık. Son zamanlarda biraz küsmüştü, o kadar.' },
          { k: 'G', t: 'Tespihini hızlı hızlı çeviriyor.' }
        ]
      },
      {
        id: 'ri-zeynep1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Zeynep Aksu (1)', kisi: 'Zeynep',
        satirlar: [
          { k: 'C', id: 'zy1a', t: 'Ağamın kızıyım, dulum, konakta kalıyorum. Yakup Usta bize kırk yıl hizmet etti, kıymetini bilirdik.' },
          { k: 'C', id: 'zy1b', t: 'Mani’yi çocukluktan beri duyarım; ama içindeki “adım”ın ne demek olduğunu, kaç santim olduğunu hiç bilmem. Kına gecesi Yakup’la mani hakkında konuşmadım.' },
          { k: 'C', id: 'zy1c', t: '23.00’te odama çekildim, sabaha kadar çıkmadım. Avluya hiç inmedim.' },
          { k: 'C', id: 'zy1d', t: 'Konağın satılmasına karşıyım ama bu Salih’in kararıdır. Ben kız evladım, bana söz hakkı düşmez.' },
          { k: 'G', t: 'Ellerini kucağında birleştirmiş, bakışlarını dizine indirmiş.' }
        ]
      },
      {
        id: 'ri-suleyman1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Süleyman Güler (1)', kisi: 'Süleyman',
        satirlar: [
          { k: 'C', id: 'su1a', t: 'Çarşamba gecesi evimdeydim. Perşembe sabahı 08.00’de işe geldim; kapak kapalıydı, Salih Bey’le kaldırdık, Yakup altında yatıyordu.' },
          { k: 'C', id: 'su1b', t: 'Kapak taşını yenilemek için çağrılmıştım. Yakup’la o hafta bir şey konuşmadık; sarnıca neden indiğini bilmem.' },
          { k: 'C', id: 'su1c', t: 'Yakup’a üç bin lira borcum vardı, doğru; ama öldürecek kadar değil. Bir ay sonra ödeyecektim.' },
          { k: 'C', id: 'su1d', t: 'Mani’yi bilirim ama ben taşın ustasıyım, hazineyle ilgilenmem.' },
          { k: 'G', t: 'Şapkasını dizlerinin üstünde buruşturuyor.' }
        ]
      },
      {
        id: 'ri-orhan1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Orhan Taşdelen (1)', kisi: 'Orhan',
        satirlar: [
          { k: 'C', id: 'or1a', t: 'Bölge Müze Müdürlüğü’ndenim. Bir haftadır konağın misafir odasında kalıyorum; mani’yi derleyip kaydettim.' },
          { k: 'C', id: 'or1b', t: 'Çarşamba gecesi kayıttan sonra 22.45’te yattım, sabaha kadar uyudum. Hiçbir şey duymadım.' },
          { k: 'C', id: 'or1c', t: 'Kaseti Müze’ye teslim etmek üzere kutuya koydum; kimseye çoğaltmadım, göstermedim.' },
          { k: 'C', id: 'or1d', t: 'Ailenin işleriyle ilgim yok. Konağın satılacağını duydum, bana düşmez.' },
          { k: 'G', t: 'Gözlüğünü çıkarıp cam kenarını silmeye başlıyor.' }
        ]
      },
      {
        id: 'ri-suleyman2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Süleyman Güler (2)', kisi: 'Süleyman', kilitli: true,
        satirlar: [
          { k: 'C', id: 'su2a', t: 'Yalan söyledim. 05.50’de avluya girdim; kapak taşının pimi sürülüydü, içeriden ses gelmiyordu. Pimi çekip taşı kaldırdım; Yakup içeride ölüydü.' },
          { k: 'C', id: 'su2b', t: 'Korktum. Borcum var, “beni suçlarlar” dedim. Taşı yeniden indirdim, pimi eski deliğine sürdüm, çıktım. 08.00’de Salih Bey’le gelip bulmuş gibi yaptım.' },
          { k: 'C', id: 'su2c', t: 'Pim ben gelmeden de sürülüydü. Yakup içeriden sürmüş olamazdı; pimin içeriden uzantısı yoktur. Bunu emniyete söyleyemedim.' }
        ]
      },
      {
        id: 'ri-receb2', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Receb Çelebioğlu (ağa, 84), ikinci ifade', kisi: 'Receb', kilitli: true,
        satirlar: [
          { k: 'C', id: 'rc2a', t: 'Mani’yi bana annem öğretti. “Gelin adımı” yarım metredir; bir gelinin evden çıkarken attığı adım. Bu ölçü yalnız kız çocuklara geçer.' },
          { k: 'C', id: 'rc2b', t: 'Kızım Zeynep’e öğrettim. Salih’e öğretmedim; oğlanlar mani’yi dinlemez, hazine masalı sanır. Gelinler de bilmez, onlara söylenmez.' },
          { k: 'C', id: 'rc2c', t: 'Yakup’a ben söylemedim; dilim tutmuyor, kimseyle konuşmuyorum. Ona bu ölçüyü bir kadın söylemiş olmalı, kimsenin başka bilgisi yok.' }
        ]
      },
      {
        id: 'ri-orhan2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Orhan Taşdelen (2)', kisi: 'Orhan', kilitli: true,
        satirlar: [
          { k: 'C', id: 'or2a', t: 'Yalan söyledim, uyumadım. 23.45’te pencereden avluya baktım. Kayıt cihazı divanhanede kendi başına çalışıyordu, bandı 22.55’te bitmişti; ben 23.45’te yalnızca pencerede oturuyordum.' },
          { k: 'C', id: 'or2b', t: 'Avluda kandil yanıyordu. Bir adam kapak taşının altına inmişti, yukarıda bir kadın fener tutuyordu. Kadın “Yakup, sandığı yukarı ver!” dedi. Adam “Hayır Hanım, Müze’ye gidecek” dedi. Sesinden Zeynep Hanım’ı tanıdım.' },
          { k: 'C', id: 'or2c', t: 'Sonra kadın kolu çekti, taş kapandı, pimi sürdü. Elinde bir bohça vardı. Bağırmadım; çünkü kaseti izinsiz çoğaltıp Ankara’daki bir koleksiyoncuya göndermiştim, ben de suçluydum.' }
        ]
      },
      {
        id: 'ri-devir', grup: 'Kayıtlar', tur: 'rapor', ad: 'Karar ve devir tutanağı',
        alanlar: [['Tarih', '9 Kasım 1978'], ['Düzenleyen', 'Mardin Cumhuriyet Başsavcılığı'], ['Karar', 'Kaza. Dosya İstanbul’a devredildi.']],
        metin: [
          'Yakup Karadağ’ın 20–21 Eylül 1978 gecesi, akşamdan kalan yorgunlukla sarnıca inerken kapak taşının sarsıntıyla kapanıp demir pimin kendiliğinden sürüldüğü, havasızlıktan öldüğü kabul edilmiştir.',
          'Kâhyanın İstanbul’da oturan yeğeninin cinayet iddiasıyla verdiği dilekçe üzerine dosya İstanbul Asayiş Şube’ye devredilmiştir.',
          'Aile bireylerinin ve misafirin beyanları ek olarak dosyaya konmuştur.',
          'Ekler: Ek-1 olay yeri tutanağı. Ek-2 otopsi. Ek-3 mangal külünden çıkan şeritler. Ek-4 kapak ve pim üzerinden alınan kına örneğinin Adli Tıp karşılaştırma raporu (ekte sunulmuştur). Ek-5 ifadeler.'
        ]
      }
    ],
    celiskiler: [
      { id: 'ri-c1', ifade: 'su1a', kanit: 'ri-komsu', satir: 'az1a', acar: ['ri-suleyman2'], sonuc: 'Süleyman sabah 08.00’de gelip kapağı Salih’le kaldırdığını söylemişti; fırıncı onu 05.50’de elinde demir çubukla avluya girerken, 06.20’de telaşla çıkarken görmüş. Süleyman yeniden sorgulandı.' },
      { id: 'ri-c2', ifade: 'zy1b', kanit: 'ri-bant', satir: 'm1', acar: ['ri-receb2'], sonuc: 'Zeynep “adım”ın ne demek olduğunu bilmediğini, kınada Yakup’la mani konuşmadığını söylemişti; kasette 22.41’de Yakup’a “yarım metre, yedi adım üç buçuk metre, annemden öğrendim” diyor. Receb Ağa’nın ikinci ifadesi alındı.' },
      { id: 'ri-c3', ifade: 'zy1c', kanit: 'ri-orhan2', satir: 'or2b', acar: [], sonuc: 'Zeynep 23.00’te odasına çekildiğini, avluya hiç inmediğini söylemişti; Orhan 23.45’te avluda kandil tutan kadının “Yakup, sandığı yukarı ver!” dediğini, sesinden Zeynep’i tanıdığını anlatıyor.' },
      { id: 'ri-c4', ifade: 'or1b', kanit: 'ri-komsu', satir: 'az1b', acar: ['ri-orhan2', 'ri-otopsi'], sonuc: 'Orhan 22.45’te yatıp sabaha kadar uyuduğunu söylemişti; fırıncı onu 00.10’da pencerede sigara içerken görmüş. Orhan yeniden sorgulandı; otopsi raporu da açıldı.' },
      { id: 'ri-c5', ifade: 'sl1c', kanit: 'ri-satis', satir: 'm0', acar: [], sonuc: 'Salih konağı satmak gibi bir niyeti olmadığını söylemişti; 14 Eylül’de Fırat Turizm’le 7.500.000 TL’lik ön sözleşmeyi imzalamış. Satış, avluda hafriyat hakkını da kapsıyor.' }
    ],
    rapor: {
      katil: {
        soru: 'Yakup Karadağ’ı kim öldürdü?',
        secenekler: [
          { id: 'ri-salih', t: 'Salih Çelebioğlu' }, { id: 'ri-zeynep', t: 'Zeynep Aksu' }, { id: 'ri-suleyman', t: 'Süleyman Güler' },
          { id: 'ri-orhan', t: 'Orhan Taşdelen' }, { id: 'kimse', t: 'Kimse. Kâhya sarnıca kendi indi, kapak kendiliğinden kapandı.' }
        ],
        dogru: 'ri-zeynep'
      },
      yontem: {
        soru: 'Ne oldu?',
        secenekler: [
          { id: 'kapak', t: 'Sandığı yukarı verdikten sonra sarnıçtaki adamın üstüne kapak taşı indirilip pim dışarıdan sürüldü; havasız bırakıldı.' },
          { id: 'kaza', t: 'Akşamdan kalan yorgunlukla sarnıca inip kapağı kendi üstüne düşürdü; sarsıntıyla pim de kendiliğinden sürülüp kapandı.' },
          { id: 'darbe', t: 'Sarnıca inerken başına darbe alıp bayıltıldı; ölü olarak içeri bırakılıp kapak sabaha doğru kapatıldı ve sürgülendi.' },
          { id: 'bogma', t: 'Sarnıçta boğdurulup öldürüldü; kapak ceset taşındıktan sonra indirilip sandık oraya gömülerek iz yok edildi.' }
        ],
        dogru: 'kapak'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'sandik', t: 'Sandığın içindekini kendine saklamak; kâhya ise emaneti Müze’ye teslim etmek istiyordu.' },
          { id: 'satis', t: 'Konak satışını engelleyecek bir belgeyi yok etmek; kâhya bunu satışı yapan kişiye bildirecekti.' },
          { id: 'borc', t: 'Borcu yüzünden ortaya çıkacak bir sırrı gömmek; kâhya alacağını tahsil etmek üzereydi.' },
          { id: 'kayit', t: 'Ailenin mani kaydını ve yayın hakkını başkasına satmak; kâhya buna engel oluyordu.' }
        ],
        dogru: 'sandik'
      },
      kanit: {
        anahtar: ['ri-bant', 'ri-kapak', 'ri-orhan2', 'ri-receb2', 'ri-yirtik', 'ri-otopsi', 'ri-suleyman2', 'ri-komsu', 'ri-defter', 'ri-mani', 'ri-olay', 'ri-satis'],
        agirlar: ['ri-bant', 'ri-kapak', 'ri-orhan2', 'ri-receb2', 'ri-yirtik', 'ri-komsu', 'ri-satis'],
        agir: 3
      }
    },
    iz: {
      belge: 'ri-devir', satir: 'm3',
      bulundu: 'Ek-4’ün yerinde, Ek-3 ile Ek-5 arasında kurumuş bir karanfil yaprağı. Pim ve kol üzerindeki kına örneğinin karşılaştırma raporu dosyada yok. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: kınanın bir kadına ait olduğunu gösteren rapor kaybolunca kapağı çekenin elinin bir kadının eli olduğu kanıtı da kayboldu. Sandıktaki altınları İstanbul’da bozdurup yeni bir hayata başlayan Zeynep Aksu’nun.',
      kart: {
        baslik: 'Dosya zimmet kartı: 1978/0921',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '10.11.1978 | giriş | Ş. Ayhan    | -',
          '14.02.1979 | çıkış | Ş. Ayhan    | V.Ş.',
          '28.02.1979 | iade  | Ş. Ayhan    | V.Ş.',
          '06.03.1981 | çıkış | H. Kalın    | T.B.',
          '12.10.1981 | iade  | H. Kalın    | T.B.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle. 1979 satırlarında paraf başka kalem.'
      }
    },
    itiraf: [
      'Zeynep Aksu 2017’de seksen yaşında İstanbul’da öldü. Kızı Meryem Aksu (58), Eylül 2026’da annesinin yastık altı bohçasından çıkan bir mektubu emniyete getirdi.',
      '“Babam mani’yi bana öğretmişti. Kâhya kırk yıldır oradaydı, ona güvendim; ölçüyü ben söyledim, sandığı bana getirsin diye. Taşın altından sandığı çıkardığında bile ‘Müze’ye gidecek’ dedi. Salih konağı satıp beni ortada bırakacaktı. Kolu çektim, pimi yumrukla sürdüm, kapağın altından bir ses gelmedi. Sandıkta annemin altınları vardı.',
      'Sabaha kadar Yakup’un nefesi gelir gibi oldu. Orhan Bey’in teypini unuttum, kınada konuşurken bandın dönmesini hiç aklıma getirmedim. Altınlarla Beyoğlu’nda bir dükkân açtım. Kimseye anlatmadım.”'
    ]
  });

  var RI = {
    mani: ['mani', 'turku', 'nakarat', 'soyle', 'soylen', 'ritu', 'adet', 'sozler', 'bilir'],
    adim: ['adim', 'gelin adimi', 'kiz adimi', 'santim', 'metre', 'olcu', 'yedi adim', 'say'],
    direk: ['direk', 'direg', 'golge', 'muhur', 'muhru', 'gunes', 'esitlik', 'ogle', 'plan'],
    sarnic: ['sarnic', 'kapak', 'kapag', 'pim', 'agirlik', 'tas kapak', 'inmis', 'inmek', 'merdiven', 'kuru'],
    kina: ['kina', 'dugun', 'sevim', 'divanhane', 'konuk', 'misafir', 'zilgit', 'gelin'],
    satis: ['satis', 'satil', 'satma', 'satacak', 'otel', 'turizm', 'firat', 'protokol', 'bahce', 'yikim', 'hafriyat'],
    borc: k(K.para, ['alacak', 'uc bin', 'faiz', 'atolye', 'lira']),
    emanet: ['emanet', 'sandik', 'sandig', 'hazine', 'altin', 'mucevher', 'bohca'],
    yakup: ['yakup', 'kahya', 'karadag', 'maktul', 'ihtiyar'],
    salih: ['salih', 'agabey', 'abin', 'abim', 'kardes'],
    zeynep: ['zeynep', 'hanim', 'abla', 'kiz kardes'],
    suleyman: ['suleyman', 'tas usta', 'ustasi', 'guler'],
    orhan: ['orhan', 'tasdelen', 'muzeci', 'muze', 'uzman'],
    receb: ['receb', 'baba', 'baban', 'agam', 'aga '],
    teyp: ['kaset', 'teyp', 'bant', 'kayit', 'makara', 'kulaklik'],
    komsu: ['komsu', 'firin', 'firinci', 'aziz', 'sokak', 'kapi']
  };
  var RI_AGIR = ['ri-bant', 'ri-kapak', 'ri-orhan2', 'ri-receb2', 'ri-yirtik'];
  var RI_KONU = 'Çarşamba gecesi, mani ve adım, direk ve gölge, sarnıç ve kapak, kına gecesi, konak satışı, emanet ve sandık, borç, kaset, Yakup Karadağ';
  S.ornekEkle('rituel', {
    _: [
      { baslik: 'Gece', sorular: ['Kına gecesi kaça kadar sürdü?', 'Yakup’u en son ne zaman gördün?', 'Avluda kimse var mıydı?', 'Sarnıç kapağını kim kaldırabilir?'] },
      { baslik: 'Mani', sorular: ['Mani’yi kim bilir?', 'Mani’deki adım kaç santim?', { q: 'Direğin gölgesi nereye düşer?', gerek: { okundu: 'ri-mani' } }, { q: 'Yakup neden üç gece kazmış?', gerek: { okundu: 'ri-defter' } }] }
    ],
    'ri-salih': [{ baslik: 'Salih', sorular: ['Konağı neden satacaktın?', 'Fırat Turizm’i nasıl buldun?', 'Divanhanede kimler vardı?'] }],
    'ri-zeynep': [{ baslik: 'Zeynep', sorular: ['Mani’yi sana kim öğretti?', 'Odan avluya bakıyor mu?', 'Konağın satılmasına neden karşısın?'] }],
    'ri-suleyman': [{ baslik: 'Süleyman', sorular: ['Yakup’a borcun neydi?', 'Kapağı yenileme işini kim verdi?', 'Elindeki demir çubuk neydi?'] }],
    'ri-orhan': [{ baslik: 'Orhan', sorular: ['Mani’yi nasıl kaydettin?', 'Kaseti kimlere verdin?', 'Odan avluya bakıyor mu?'] }]
  });

  S.ekle('ri-salih', {
    ad: 'Salih', konuAdlari: RI_KONU, agirlar: RI_AGIR,
    serbest: ['Konağı sorarsanız anlatırım. [Gözlem: Tespihini çeviriyor.]', 'Sorunuz net değil.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Salih Çelebioğlu. Elli altı yaşındayım. Ağamın büyük oğluyum, konağın işlerine ben bakarım.' },
      {
        id: 'aksam', k: k(K.aksam, ['carsamba', 'divanhane', 'sabaha kadar', '01 00']), ifade: { id: 'sl1b', t: 'Çarşamba gecesi 01.00’e kadar divanhanedeydi; sonra yattı, sabaha kadar çıkmadı.' }, c: 'Çarşamba gecesi misafirlerle divanhanedeydim, 01.00’e kadar kahve içtik; Diyarbakır’dan gelen akrabalar şahit. Sonra yattım, sabaha kadar odamdan çıkmadım.'
      },
      { id: 'dogr', w: 3, k: ['dogrula', 'kim gordu', 'kim gormus', 'goren', 'sahit', 'tanik', 'kanitla'], c: 'Divanhanedeki on iki misafir şahit. Sonra eşim Hanife yanımdaydı.' },
      { id: 'mani', k: RI.mani, ifade: { id: 'sl1a', t: 'Mani hazine masalıdır; kimse ciddiye almaz.' }, c: 'Mani hazine masalıdır, âdet olarak söylenir. Babam söyler, kadınlar tutar; çocukken bana da anlatılırdı, hiç ciddiye almadım.' },
      { id: 'adim', k: RI.adim, c: function (x) { return x.goster('ri-receb2') ? 'Gelin adımı demişler, kız çocuklara öğretilirmiş; ben bilmiyorum, hiç öğretmediler. Babam kızına öğretmiş demek. [Gözlem: Tespihi durdu.]' : 'Adım mı? Mani’de öyle denir; kaç santim, bilmem.'; } },
      { id: 'direk', k: RI.direk, c: 'Avluda eski güneş saati direği var. Mühür taşı da avludadır, çocukken üstünde oynardık. Gölge-mölge bilmem.' },
      { id: 'satis', k: RI.satis, ifade: { id: 'sl1c', t: 'Konağı satmak gibi bir niyeti yok; babası yaşarken olmaz.' }, c: function (x) { return x.goster('ri-satis') || x.celiski('ri-c5') ? 'Ön sözleşme doğru, imzaladım. Konak yıkılıyor, vergisi ağır, borcum var. Babama söylemedim, Yakup biliyordu. [Gözlem: Tespihi masaya bırakıyor.]' : 'Konağı satmak gibi bir niyetim yok. Babam yaşarken olmaz.'; } },
      { id: 'yakup', k: RI.yakup, ifade: { id: 'sl1d', t: 'Yakup’la kırk yıl yan yanaydı; son zamanlarda biraz küsmüştü.' }, c: 'Yakup’la kırk yıl yan yanaydık. Son zamanlarda biraz küsmüştü, konağın satılacağını sezmişti sanırım.' },
      { id: 'sarnic', k: RI.sarnic, c: 'Sarnıç kuru, kapağı ağır. Yakup bazen içine bakardı, hazine masalına inanırdı. Pim sürülmüş diye duydum, sarsıntıyla olur.' },
      { id: 'borc', k: RI.borc, c: 'Biraz borcum var, çimento fabrikasına ortak olmak istemiştim, batırdım. Konak benim kurtuluşum.' },
      { id: 'emanet', k: RI.emanet, c: 'Hazine falan yok. Yakup mani’ye fazla kafayı taktı.' },
      { id: 'kina', k: RI.kina, c: 'Kızım Sevim’in kına gecesiydi. Yüz kadar kadın, yirmi erkek. Sabaha kadar eğlence sürdü, gelin duvak taktı.' },
      { id: 'teyp', k: RI.teyp, c: 'Müze’den gelen beyefendi kayıt aldı, babamın sesini istiyordu. Aileye sormadan kaydetti, ama bir zararı yok sandık.' },
      { id: 'zeynep', w: 2.2, k: RI.zeynep, c: 'Zeynep kız kardeşim, dul. Konağa karşı bağlıdır; satışa içerlediğini biliyorum, ama sesini çıkarmaz.' },
      { id: 'suleyman', w: 2.2, k: RI.suleyman, c: 'Süleyman Usta eski taşçıdır. Yakup’a borçluydu, bunu herkes bilir.' },
      { id: 'orhan', w: 2.2, k: RI.orhan, c: 'Müze’den uzman misafirimizdi. Konağı beğendi, taş oymalarını inceliyordu.' },
      { id: 'receb', k: RI.receb, c: 'Babam felçli, yatakta. Konuşması güç, yalnızca Zeynep’le anlaşırlar.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('ri-yirtik') ? 'Kâhyayı o gece birinin yönlendirdiği belli. Kızkardeşim bana hiçbir şey söylemedi, ama... bilmem.' : 'Süleyman Usta borçluydu, onu düşünürüm. Ya da Müze’den gelen adam; konakta fazla dolaşıyordu.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Kırk yıllık kâhyayı mı? Ben divanhanedeydim, yüz tanık var. [Gözlem: Tespihi koparacak gibi.]' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Satışı babamdan sakladım, evet. Bunun dışında yalan yok.' : 'Yalan söylemedim.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukatımı ararım, ama şimdilik sorun.' }
    ],
    devam: { aksam: true, satis: true },
    belge: {
      'ri-satis': '[Gözlem: İmza satırında duruyor.] Doğru, imzaladım. Babamdan sakladım.',
      'ri-defter': 'Yakup bana hiç söylemedi bunları. [Gözlem: Üçüncü satırı iki kez okuyor.]',
      'ri-receb2': 'Babam bunu bana hiç söylemedi. Kızına öğretmiş. [Gözlem: Başını eğiyor.]',
      'ri-bant': '[Gözlem: İkinci satırda duruyor.] Zeynep... bunu ben bilmiyordum.',
      _: 'Bunu bilmiyorum.'
    }
  });

  S.ekle('ri-zeynep', {
    ad: 'Zeynep', konuAdlari: RI_KONU, agirlar: RI_AGIR,
    serbest: ['Babamı sorarsanız anlatırım. [Gözlem: Ellerini kucağında birleştiriyor.]', 'Anlamadım.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Zeynep Aksu. Kırk bir yaşındayım. Ağamın kızıyım, dulum, kocamı on yıl önce kaybettim.' },
      {
        id: 'aksam', k: k(K.aksam, ['carsamba', 'odama', 'sabaha kadar', '23 00', 'avluya']), ifade: { id: 'zy1c', t: '23.00’te odasına çekildi, sabaha kadar çıkmadı; avluya hiç inmedi.' }, c: function (x) {
          if (x.celiski('ri-c3') || x.goster('ri-orhan2')) return 'Avluya indim. Yakup’a yardım ettim; taşı birlikte kaldıracaktık. Sonra... o kendisi... [Gözlem: Gözlerini kapatıyor.]';
          return '23.00’te odama çekildim, sabaha kadar çıkmadım. Avluya hiç inmedim.';
        }
      },
      { id: 'dogr', w: 3, k: ['dogrula', 'kim gordu', 'kim gormus', 'goren', 'sahit', 'tanik', 'kanitla'], c: 'Odamda yalnızdım. Kimse görmedi; kapımı kilitlerim.' },
      { id: 'mani', k: RI.mani, c: 'Mani babamın. Kırk yıldır söylenir. Anam kına gecelerinde bana nakaratı öğretti.' },
      {
        id: 'adim', k: RI.adim, ifade: { id: 'zy1b', t: '“Adım”ın ne demek olduğunu bilmez; kına gecesi Yakup’la mani konuşmadı.' }, c: function (x) {
          if (x.celiski('ri-c2') || x.goster('ri-bant')) return 'Gelin adımı, yarım metre. Kınada Yakup bana sordu, söyledim. [Gözlem: Sesi kısılıyor.] Ne zararı var diye düşündüm.';
          return 'Adım mı? Mani’de öyle denir, kaç santim olduğunu bilmem. Yakup’la mani konuşmadık.';
        }
      },
      { id: 'direk', k: RI.direk, c: 'Direğin gölgesi öğleyin avluya düşer. Çocukken mühür taşına basarak oynardık, Salih’le.' },
      { id: 'sarnic', k: RI.sarnic, c: function (x) { return x.goster('ri-kapak') ? 'Kapağı bir kadın indirebilir, evet. Kolu çekmek zor değil; çocukken defalarca yaptım. [Gözlem: Sesi çatallanıyor.]' : 'Sarnıç kapağı ağır; erkek işidir. Ben avluya geceleri inmem.'; } },
      { id: 'kina', k: RI.kina, c: 'Sevim’in kınasıydı. Hepimizin eline kına konur; avuçlarım hâlâ kırmızı. Gece 22.55’te kaset bitti, sonra kadınlar odalara çekildi.' },
      { id: 'satis', k: RI.satis, ifade: { id: 'zy1d', t: 'Satışa karşı ama bu Salih’in kararı; kız evlada söz hakkı düşmez.' }, c: function (x) { return x.goster('ri-satis') ? 'Sözleşmede imzam yok; bana sorulmadı bile. Konak annemin emanetidir. [Gözlem: Çenesi titriyor.]' : 'Konağın satılmasına karşıyım ama bu Salih’in kararıdır. Ben kız evladım, bana söz hakkı düşmez.'; } },
      { id: 'yakup', k: RI.yakup, ifade: { id: 'zy1a', t: 'Yakup Usta bize kırk yıl hizmet etti, kıymetini bilirdik.' }, c: 'Yakup Usta bize kırk yıl hizmet etti. Çocukluğumda omuzunda gezdirirdi beni. Kıymetini bilirdik.' },
      { id: 'emanet', k: RI.emanet, c: function (x) { return x.goster('ri-bant') || x.celiski('ri-c2') ? 'Sandık dedim, evet. Annemin emaneti diye bilirdim. Kâhya Müze’ye götürmek istedi, razı olmadım. [Gözlem: Gözleri doluyor.]' : 'Hazine masalıdır, babam söylerdi. Hiçbir sandık görmedim.'; } },
      { id: 'borc', k: RI.borc, c: 'Ben kocamdan kalan emekli maaşıyla geçinirim. Borcum yok ama harçlığım da az.' },
      { id: 'teyp', k: RI.teyp, c: function (x) { return x.goster('ri-bant') ? 'Kaset... dönüyordu demek. Müze’den gelen bey bana sormadı bile. [Gözlem: Dudağını ısırıyor.]' : 'Müze’den gelen bey bir şey kaydetti, babamın sesini. Kimin ne dediğini bilmem.'; } },
      { id: 'receb', k: RI.receb, c: function (x) { return x.goster('ri-receb2') ? 'Babam öğretti mani’nin anlamını bana. Başkasına öğretmedi. [Gözlem: Gözlerini silmek için eli yukarı kalkıyor.]' : 'Babam yatakta; benimle konuşur. Mani’yi her kına gecesinde söyler.'; } },
      { id: 'salih', w: 2.2, k: RI.salih, c: 'Salih ağabeyim. Konağı elden çıkarmak istiyor, ama bana bir şey sormaz.' },
      { id: 'suleyman', w: 2.2, k: RI.suleyman, c: 'Süleyman Usta eski taşçıdır, kapağı yenileyecekti. Yakup’a borcu vardı.' },
      { id: 'orhan', w: 2.2, k: RI.orhan, c: 'Müze’den gelen bey. Sabahları odasından çıkmaz, geceleri geç yatar.' },
      { id: 'sence', k: K.sence, c: 'Süleyman Usta borçluydu, onu düşünürüm. Ya da Salih; konağı satıyor, Yakup bilmesin istemiş olabilir.' },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 4, [
            '[Gözlem: Uzun süre sessiz kalıyor.] Ölçüyü ben söyledim. Taşı birlikte kaldıracaktık.',
            'Sandığı yukarı verdi. “Müze’ye” dedi. Kolu çektim; ne yaptığımı bilmiyordum.',
            'Pimi yumrukla sürdüm. Ses gelmedi. Sandıkta annemin altınları vardı. Yatağıma çıkıp sabaha kadar oturdum.'
          ], 'Ben mi? Yakup Usta’yı mı? [Gözlem: Başını iki yana sallıyor.]');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Bazı şeyleri söylemedim. Kimseye zarar vermek istemedim.' : 'Yalan söylemem.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukat tutacak durumum yok. Sorun, söylerim.' }
    ],
    devam: { aksam: true, adim: true, katil: true },
    belge: {
      'ri-bant': '[Gözlem: İkinci satırda parmağı duruyor.] Kaset... bu sesin benim olduğunu söylüyorlar.',
      'ri-receb2': 'Babam bunu söylemiş demek. [Gözlem: Gözlerini siliyor.]',
      'ri-orhan2': '[Gözlem: Başını kaldırmıyor.] Müze’den gelen bey görmüş demek.',
      'ri-kapak': '[Gözlem: Kına satırında duruyor.] Kına hepimizin elindeydi.',
      'ri-yirtik': '[Gözlem: Ellerini yüzüne götürüyor.] Yakup söz vermişti, kimseye söylememeye.',
      'ri-satis': 'İmzam yok. Bana sorulmadı.',
      _: 'Bu belge bana bir şey söylemiyor.'
    }
  });

  S.ekle('ri-suleyman', {
    ad: 'Süleyman', konuAdlari: RI_KONU, agirlar: RI_AGIR,
    serbest: ['Taştan anlarım, başkasından anlamam. [Gözlem: Şapkasını buruşturuyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Süleyman Güler. Elli sekiz yaşındayım. Kırk yıllık taş ustasıyım; Mardin’in yarısının taşını ben yonttum.' },
      {
        id: 'aksam', k: k(K.aksam, ['carsamba', 'persembe', 'sabah', 'kapak', 'kapag', '08 00']), ifade: { id: 'su1a', t: 'Çarşamba gecesi evindeydi; Perşembe sabahı 08.00’de işe geldi, kapağı Salih’le kaldırdı.' }, c: function (x) {
          if (x.celiski('ri-c1') || x.goster('ri-suleyman2')) return '05.50’de geldim, yalan söyledim. Taşı kaldırdım, Yakup içeride ölüydü; korkup yeniden kapattım. [Gözlem: Gözlerini kapatıyor.]';
          return 'Çarşamba gecesi evimdeydim. Perşembe sabahı 08.00’de işe geldim; kapak kapalıydı, Salih Bey’le kaldırdık, Yakup altında yatıyordu.';
        }
      },
      { id: 'dogr', w: 3, k: ['dogrula', 'kim gordu', 'kim gormus', 'goren', 'sahit', 'tanik', 'kanitla'], c: 'Evde eşim ve çocuklarım vardı. Sabah beni Salih Bey’in kapısında görenler de var.' },
      { id: 'borc', k: RI.borc, ifade: { id: 'su1c', t: 'Yakup’a üç bin lira borcu vardı; ama öldürecek kadar değil, bir ay sonra ödeyecekti.' }, c: 'Yakup’a üç bin lira borcum var, atölye için almıştım. Bir ay sonra ödeyecektim. Yakup bana hiç sıkıştırmadı.' },
      { id: 'yakup', k: RI.yakup, ifade: { id: 'su1b', t: 'Yakup’la o hafta bir şey konuşmadı; sarnıca neden indiğini bilmez.' }, c: 'Yakup iyi adamdı. O hafta “yer bakıyorum” dedi, soru sordum, cevap vermedi. Sarnıca neden indiğini bilmem.' },
      { id: 'mani', k: RI.mani, ifade: { id: 'su1d', t: 'Mani’yi bilir ama taşın ustası, hazineyle ilgilenmez.' }, c: 'Mani’yi bilirim ama ben taşın ustasıyım, hazineyle ilgilenmem. Taşı kaldırırım, yerine koyarım.' },
      { id: 'sarnic', k: RI.sarnic, c: function (x) { return x.goster('ri-suleyman2') || x.celiski('ri-c1') ? 'Pim sürülüydü ben geldiğimde. Yakup içeriden sürmüş olamaz; pimin içeriden ucu yok. Bunu söyleyemedim. [Gözlem: Boğazını temizliyor.]' : 'Kapak taşı 180 kilo. Menteşeli kol, pim; ustalığımdır. Kendiliğinden kapanır mı, bilmem; pim sarsıntıyla sürülürse...'; } },
      { id: 'adim', k: RI.adim, c: 'Mani’de adım denir; taşçı adımı denir ayrıca, kırk santim. Ama bu adım ne, bilmem.' },
      { id: 'direk', k: RI.direk, c: 'Direk avlunun kuzeyinde, eski güneş saati. Mühür taşı da avlu ortasında. Tarif ettiğimi duyan olmadı.' },
      { id: 'cubuk', k: ['cubuk', 'demir', 'elinde', 'alet', 'sopa'], c: function (x) { return x.celiski('ri-c1') || x.goster('ri-komsu') ? 'Demir çubuk, kapak koluna destek için. Sabah erken kapağı yenilemeye bakacaktım, 05.50’de geldim. [Gözlem: Omuzları düşüyor.]' : 'Demir çubuk işimin aleti; hep yanımda taşırım.'; } },
      { id: 'satis', k: RI.satis, c: 'Konağın satıldığını duydum. Avluda hafriyat olacak, taşlar yenilenecek diye bana iş çıkacaktı.' },
      { id: 'kina', k: RI.kina, c: 'Kına gecesine ben gitmedim; evimdeydim. Kadınlar âdetini bilir.' },
      { id: 'emanet', k: RI.emanet, c: 'Sandık, hazine... kâhya hep derdi, “bir gün çıkaracağım” diye. Ciddiye almadım.' },
      { id: 'teyp', k: RI.teyp, c: 'Müze’den gelen beyin makaralı bir aleti vardı. Ben anlamam.' },
      { id: 'komsu', k: RI.komsu, c: function (x) { return x.goster('ri-komsu') ? 'Fırıncı Aziz beni gördü demek. Doğru, erken gittim. [Gözlem: Gözlerini kaçırıyor.]' : 'Fırıncı Aziz karşıda fırın tutar, sabahın köründe uyanır.'; } },
      { id: 'salih', w: 2.2, k: RI.salih, c: 'Salih Bey konağın reisi. Sert adamdır; konağı satacağını duydum.' },
      { id: 'zeynep', w: 2.2, k: RI.zeynep, c: 'Zeynep Hanım kapıda beni görünce hep selam verirdi. Merhametli kadındır.' },
      { id: 'orhan', w: 2.2, k: RI.orhan, c: 'Müze’den gelen bey. Taşlara bakar, defterine yazar. Bir iki kez benimle taş oymaları konuştu.' },
      { id: 'sence', k: K.sence, c: 'Bilmem. Kâhya mani’ye takmıştı; avluda gece biri varsa kapıdan değil, sarnıçtan haberdar olur.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Yakup’un borcunu bir ay sonra ödeyecektim! [Gözlem: Eli titriyor.]' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Saat konusunda yalan söyledim, korktuğum için. Başkası yok.' : 'Yalan söylemedim.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukat tutacak param yok, borçluyum.' }
    ],
    devam: { aksam: true },
    belge: {
      'ri-komsu': '[Gözlem: İlk satırı okuyor.] Aziz görmüş. Geldim, evet.',
      'ri-suleyman2': 'Ben söyledim bunu. Korkmuştum.',
      'ri-kapak': '[Gözlem: İkinci satırda duruyor.] Pim dışarıdan. Ben demiştim.',
      _: 'Bununla ilgim yok.'
    }
  });

  S.ekle('ri-orhan', {
    ad: 'Orhan', konuAdlari: RI_KONU, agirlar: RI_AGIR,
    serbest: ['Mani’yi sorarsanız anlatırım. [Gözlem: Gözlüğünü çıkarıyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Orhan Taşdelen. Otuz dokuz yaşındayım. Bölge Müze Müdürlüğü’nde uzmanım, halk edebiyatı derlemesi yaparım.' },
      {
        id: 'aksam', k: k(K.aksam, ['carsamba', 'misafir odasi', 'sabaha kadar', 'uyudum', '22 45']), ifade: { id: 'or1b', t: '22.45’te yattı, sabaha kadar uyudu; hiçbir şey duymadı.' }, c: function (x) {
          if (x.celiski('ri-c4') || x.goster('ri-orhan2')) return 'Yatmadım. Pencerede oturuyordum; 23.45’te avluda kandil ışığı gördüm. [Gözlem: Gözlüğünü takıyor.]';
          return 'Kayıttan sonra 22.45’te yattım, sabaha kadar uyudum. Hiçbir şey duymadım.';
        }
      },
      { id: 'dogr', w: 3, k: ['dogrula', 'kim gordu', 'kim gormus', 'goren', 'sahit', 'tanik', 'kanitla'], c: 'Odamda yalnızdım. Kapıyı kapatmıştım; kimse görmedi.' },
      { id: 'mani', k: RI.mani, ifade: { id: 'or1a', t: 'Mani’yi derleyip kaydetti; bir haftadır misafir odasında kalıyor.' }, c: 'Mani’yi Receb Ağa söyledi, ben bandıma aldım. Halk ağzında tek bir versiyonu var, çok değerli. Bir haftadır misafir odasındayım.' },
      { id: 'adim', k: RI.adim, c: function (x) { return x.goster('ri-yirtik') ? 'Gelin adımı... derlemede bunun ne olduğunu kimse söylememişti, notlarımda bir soru işareti var.' : 'Mani’de “gelin adımı” geçer; ölçü olarak ne demek, bilmiyorum. Folklor çalışmasında da açıklanmaz.'; } },
      { id: 'teyp', k: RI.teyp, ifade: { id: 'or1c', t: 'Kaseti kutuya koydu, Müze’ye teslim edecek; kimseye çoğaltmadı.' }, c: function (x) { return x.celiski('ri-c4') || x.goster('ri-orhan2') ? 'Çoğalttım, doğru; bir kopyasını Ankara’ya gönderdim. Kaset 22.55’te bitti; sonra bant yoktu. [Gözlem: Yutkunuyor.]' : 'Kaseti Müze’ye teslim etmek üzere kutuya koydum; kimseye çoğaltmadım, göstermedim.'; } },
      { id: 'pencere', k: ['pencere', 'avlu', 'bakti', 'kandil', 'isik', 'sigara'], c: function (x) { return x.goster('ri-orhan2') || x.celiski('ri-c4') ? 'Pencere avluya bakar. Kandil ışığını gördüm, bir adam ve bir kadın vardı. [Gözlem: Gözlüğünü indiriyor.]' : 'Misafir odamın penceresi avluya bakar ama perdesini kapatırım; ışık uykumu böler.'; } },
      { id: 'kina', k: RI.kina, c: 'Kına gecesini kaydettim; kadınlar alçak sesle konuşuyor, mani’nin nakaratı çok güzeldi. Kapı yanında bir iki fısıltı da girmiştir muhtemelen.' },
      { id: 'sarnic', k: RI.sarnic, c: 'Sarnıç kapağını görmedim, avlunun ortasında. Taş oymalarına bakıyordum, onlara dokunmadım.' },
      { id: 'direk', k: RI.direk, c: 'Direk eski bir güneş saati; Mardin’de örneği çok. Mühür taşı da muhtemelen eski vakıf taşı.' },
      { id: 'satis', k: RI.satis, c: 'Konağın satılacağını duydum; Müze olarak koruma altına alınması gerekir diye bir not yazmıştım.' },
      { id: 'emanet', k: RI.emanet, c: function (x) { return x.goster('ri-orhan2') ? 'Bohçayı gördüm; elinde bir bohça vardı. [Gözlem: Gözlerini kaçırıyor.]' : 'Emanet, hazine... mani’de geçer. Hepsi halk imgesidir, gerçek bir sandık olduğuna inanmam.'; } },
      { id: 'yakup', k: RI.yakup, c: 'Yakup Usta bana çok yardımcı oldu. Mani’nin yerini, eski kelimeleri gösterdi. Çok dikkatli bir adamdı.' },
      { id: 'salih', w: 2.2, k: RI.salih, c: 'Salih Bey sert görünür ama misafirperverdir; kaseti kaydetmeme izin verdi.' },
      { id: 'zeynep', w: 2.2, k: RI.zeynep, c: 'Zeynep Hanım mani’yi en iyi bilenlerden. Receb Ağa’yla birlikte söylerler.' },
      { id: 'suleyman', w: 2.2, k: RI.suleyman, c: 'Süleyman Usta taş işçiliğini bana gösterdi. Konağın taşlarını iyi bilir.' },
      { id: 'receb', k: RI.receb, c: 'Receb Ağa yaşlı, felçli ama sesi kendine has. Mani’yi söylerken dili çözülür.' },
      { id: 'sence', k: K.sence, c: 'Bilmem. Süleyman Usta borçluydu; Salih Bey de satış yüzünden gergindi.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Müze’den geliyorum, bir kâhyayı neden öldüreyim? [Gözlem: Gözlüğünü düzeltiyor.]' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Uyuduğumu söyledim, değildi. Kaset konusunda da eksik konuştum.' : 'Yalan söylemedim.'; } },
      { id: 'avukat', k: K.avukat, c: 'Müze Müdürlüğü’ne haber verilmesini isterim.' }
    ],
    devam: { aksam: true, teyp: true },
    belge: {
      'ri-komsu': '[Gözlem: İkinci satırda duruyor.] Fırıncı yanılıyor olabilir, uzaktan...',
      'ri-orhan2': 'Bunu ben söyledim. Kasedi çoğalttım, utanıyorum.',
      'ri-bant': '[Gözlem: İkinci satıra bakıyor.] Kaset dökümü bu. Ben Müze’ye teslim ettim, kimseye göstermedim.',
      _: 'Bununla ilgim yok.'
    }
  });
})();
