/* Dosya: tanigin-yalani. Dava verisi ve şüphelilerin sorgu profilleri. */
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

  var SENET = [
    { t: 'kagit', x: 120, y: 50, w: 560, h: 350, boy: 10, satirlar: [
      'BORÇ SENEDİ',
      '',
      'Ben Fahriye Güneş, Şevket Dinç’ten 20 Şubat 1996 günü,',
      'Beyoğlu’ndaki ofisinde, nakden 3.000.000 TL (üç milyon',
      'Türk lirası) borç aldım. 20 Mart 1996 tarihinde',
      'ödemeyi taahhüt ederim.',
      '',
      'Şahit: yok                              Fahriye Güneş',
      '',
      'Damga vergisi: ',
      'Not: vadesinde ödenmezse bina kapıcılığını bırakırım.'
    ] },
    { t: 'yazi', x: 390, y: 105, yazi: '20', boy: 8, renk: 'koyu' },
    { t: 'yazi', x: 410, y: 118, yazi: '(satırın kalanı soluk mavi, bu iki hane koyu mavi)', boy: 6, renk: 'orta' },
    { t: 'yazi', x: 480, y: 258, yazi: 'Fahriye Güneş', boy: 14, renk: 'koyu' },
    { t: 'yazi', x: 470, y: 272, yazi: '(imzanın altında kurşun kalem kılavuz çizgisi)', boy: 6, renk: 'orta' },
    { t: 'yazi', x: 250, y: 297, yazi: '(damga pulu yeri boş)', boy: 7, renk: 'orta' }
  ];

  window.DAVALAR = window.DAVALAR || [];
  window.DAVALAR.push({
    id: 'tanigin-yalani', zorluk: 2,
    no: 'Dosya 1996/0227',
    baslik: 'Tanığın Yalanı',
    yer: 'Asmalımescit, Beyoğlu, İstanbul',
    brifing: [
      '26 Şubat 1996 Pazartesi gecesi Asmalımescit’te Kalkan Kırtasiye ve Daktilo’nun sahibi Rüştü Kalkan (60), hanın ikinci katındaki dükkânının arka odasında boğulmuş bulundu. Binanın temizlikçisi Fahriye Güneş, 23.20’de ölenin yeğeni Nedim Kalkan’ı merdivenden koşarak inerken gördüğünü söyledi; bunu her gün tuttuğu ziyaretçi defterine de yazmıştı.',
      'Tanıklık fazla işe yarar görünüyordu: Fahriye ifadesini üç gün sonra, elinde defterle verdi. Ardından savcılığa gelen isimsiz bir ihbar mektubu, kadının ölenin ortağı Şevket Dinç’ten para aldığını bildirdi; ekinde borç senedi vardı. Tanık güvenilmez sayıldı, yeğen serbest kaldı, dosya askıda kaldı.',
      'Mürekkep, bir kâğıdın tarihini söylemez; yaşını söyler.'
    ],
    supheliler: [
      { id: 'ty-nedim', ad: 'Nedim Kalkan', rol: '33, ölenin yeğeni, barda müzisyen.' },
      { id: 'ty-sevket', ad: 'Şevket Dinç', rol: '55, ölenin otuz yıllık iş ortağı.' },
      { id: 'ty-fahriye', ad: 'Fahriye Güneş', rol: '49, hanın temizlikçisi ve kapıcısı; tanık.' },
      { id: 'ty-meral', ad: 'Meral Yazıcı', rol: '45, ölenin boşandığı eşi.' }
    ],
    belgeler: [
      {
        id: 'ty-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '27 Şubat 1996 Salı, 08.50'], ['Yer', 'Asmalımescit, Hanımeli Han No. 6, ikinci kat, Kalkan Kırtasiye ve Daktilo, arka oda'], ['Düzenleyen', 'Kom. Yrd. Salih Erdem']],
        metin: [
          'Rüştü Kalkan (60), arka odada masanın yanında sırtüstü yatıyor; boynunda ince bir elektrik kablosunun izi var. Çırak Orhan Yaman dükkânı 08.40’ta açıp bulmuştur. Boğucu kablo bulunamamıştır.',
          'Dükkân kapısı kilitli bulunmuştur, zorlama yoktur; anahtar ölenin, ortağı Şevket Dinç’in, yeğeni Nedim Kalkan’ın ve çırağın elindedir. Kasadan para eksilmemiş; vitrinde dört daktilo yerinde, bir elektrikli daktilo (Olivetti ET 121) yerinde değildir.',
          'Ölenin sol bileğindeki kol saati 23.12’de durmuştur; camı çatlak. Masanın üstünde yarım bir bardak çay, sigara paketi ve bir ihtarname fotokopisi vardır.',
          'Han kapıcı-temizlikçisi Fahriye Güneş, ilk gün ifade vermemiş; 29 Şubat’ta defteriyle gelmiştir.',
          'Kanaat: Dükkâna anahtarı olan biri, gece geç saatte girmiştir.'
        ]
      },
      {
        id: 'ty-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Otopsi raporu',
        alanlar: [['Tarih', '28 Şubat 1996'], ['Kurum', 'Adli Tıp Kurumu İstanbul Grup Başkanlığı'], ['Maktul', 'Rüştü Kalkan']],
        metin: [
          'Ölüm nedeni, boynun ince bir kabloyla arkadan sıkılmasıyla oluşan boğulmadır. Savunma yarası yoktur; öldüren kişi ölenin tanıdığı biridir ve ölen onu arkasından yaklaşırken tehlike sezmemiştir.',
          'Ölüm 26 Şubat gecesi 23.00–00.30 arasındadır. Midede çay ve simit vardır.',
          'Tırnak altlarında yabancı doku yoktur.'
        ]
      },
      {
        id: 'ty-defter', grup: 'Tanıklar', tur: 'tablo', ad: 'Fahriye Güneş’in han ziyaretçi defteri, 20–27 Şubat',
        aciklama: 'Fahriye Güneş hana giren çıkan her yabancıyı kendi defterine mavi tükenmez kalemle yazar. Defter ilk gün savcılığa verilmemiş, 29 Şubat’ta ifadeyle birlikte getirilmiştir.',
        sutunlar: ['Gün ve saat', 'Not'],
        satirlar: [
          ['20 Şubat Salı', 'Hastaydım, işe gelmedim, Çapa’ya gittim. Han boş kaldı, Orhan baktı.'],
          ['22 Şubat Perşembe 11.00', 'Meral Hanım (Rüştü Bey’in eski eşi) geldi, bir saat kaldı; çıkarken ağlıyordu.'],
          ['24 Şubat Cumartesi 16.10', 'Nedim Bey geldi; dayısıyla yüksek sesle para meselesi konuştular. Kapıyı çarpıp çıktı.'],
          ['26 Şubat Pazartesi 20.30', 'Şevket Bey üst kata çıktı; 21.35’te indi, yüzü asıktı.'],
          ['26 Şubat Pazartesi 22.55', 'Nedim Bey üst kata çıktı, koşar adım.'],
          ['26 Şubat Pazartesi 23.20', 'Nedim Bey indi, koşar adım, ceketsiz. Kapıyı çarpıp gitti. Saati not ettim, çünkü korktum.'],
          ['27 Şubat Salı 08.40', 'Orhan bağırdı, Rüştü Bey ölmüş. Polis geldi. Ben bir şey söylemedim.']
        ]
      },
      {
        id: 'ty-bar', grup: 'Kayıtlar', tur: 'tablo', ad: 'Arka Oda Bar kapı ve sahne defteri, 26 Şubat',
        aciklama: 'Nevizade’deki barın kapı görevlisi Şaban, müzisyenlerin çıkış ve girişini sahne programının altına not eder. Bar, Asmalımescit’ten yürüyerek dört beş dakikadır.',
        sutunlar: ['Saat', 'Not'],
        satirlar: [
          ['22.00', 'Nedim K. birinci set başladı.'],
          ['22.45', 'Birinci set bitti, ara 75 dakika.'],
          ['22.50', 'N. K. dışarı çıktı, “dayıma uğrayacağım” dedi.'],
          ['23.50', 'N. K. içeri girdi, ter içinde, ceketini elinde taşıyordu.'],
          ['00.00', 'İkinci set başladı; 01.30’da bitti.']
        ]
      },
      {
        id: 'ty-ihtar', grup: 'Kayıtlar', tur: 'rapor', ad: 'Noter ihtarnamesi, ortaklığın feshi',
        alanlar: [['Tarih', '22 Şubat 1996'], ['Gönderen', 'Rüştü Kalkan'], ['Muhatap', 'Şevket Dinç']],
        metin: [
          'Kalkan Kırtasiye ve Daktilo ortaklığının, defterlerdeki 14 milyon liralık açık nedeniyle 31 Mart 1996 itibarıyla feshedildiği, ortağın payının hesap kapatılarak ödeneceği bildirilmiştir.',
          'Ortak, hesabın açıklanmasını 26 Şubat akşamı dükkânda yapılacak görüşmede istemiştir. İhtarname fotokopisi olay yerinde ölenin masasında bulunmuştur.'
        ]
      },
      {
        id: 'ty-ihbar', grup: 'Kayıtlar', tur: 'el', daktilo: true, ad: 'İsimsiz ihbar mektubu',
        satirlar: [
          { t: 'Sayın Savcı,' },
          { t: 'Rüştü Kalkan cinayetinde han temizlikçisi Fahriye Güneş’in tanıklığı sahtedir.' },
          { t: 'Kadın, ölenin ortağı Şevket Dinç’ten üç milyon lira aldı ve yeğen Nedim’i suçlamak için ifade verdi. Senedi ekte gönderiyorum.' },
          { t: 'Nedim iyi bir çocuktur, hiçbir şey yapmamıştır. Ortak, kadını kullanmaktadır.' },
          { t: 'Vatandaş.' },
          { t: '(Zarf: Beyoğlu 4. Şube PTT damgası, 1 Mart 1996; adres mavi tükenmez kalemle yazılmış.)' }
        ]
      },
      {
        id: 'ty-foto', grup: 'Kayıtlar', tur: 'bulmaca', tip: 'isaretle', mod: 'buyutec', ad: 'Senedin büyütülmüş fotoğrafı',
        aciklama: 'Kriminal Laboratuvar senedin iri bir fotoğrafını çekti. Büyüteci gezdir; yazının ve imzanın yanlış duran yerlerini bul. Savcılık, tarihin doğru olup olmadığını bu ayrıntıları görünce sormak istiyor.',
        sahne: SENET,
        yakinlik: 3,
        hedefler: [
          { id: 'tarih', x: 410, y: 108, r: 45, t: 'Tarihteki “20” rakamları satırın kalanından koyu: sonradan eklenmiş gibi' },
          { id: 'imza', x: 520, y: 270, r: 55, t: 'İmzanın altında kurşun kalemle çizilmiş kılavuz izi: imza kopya edilmiş' },
          { id: 'pul', x: 290, y: 295, r: 55, t: 'Damga vergisi yeri boş: resmî bir senet gibi düzenlenmemiş' }
        ],
        gerekli: 2,
        acar: ['ty-hastane'],
        basari: 'Tarih sonradan eklenmiş gibi, imza kopya gibi. Savcılık, Fahriye Güneş’in 20 Şubat günü nerede olduğunu araştırdı; hastane kaydı dosyaya girdi.'
      },
      {
        id: 'ty-olcum', grup: 'Kayıtlar', tur: 'tablo', ad: 'Kimya Laboratuvarı mürekkep ölçüm çizelgesi, 8 Mart 1996',
        aciklama: 'Mürekkepte çözücü (2-fenoksietanol) vardır; yazıldıktan sonra yavaş yavaş buharlaşır. Ölçülen oran ne kadar düşükse mürekkep o kadar eskidir. Örneklerin hepsi aynı marka mavi tükenmez kalemle yazılmıştır; ilk iki örneğin tarihi kesin bilinir.',
        sutunlar: ['Örnek', 'Üzerinde yazan tarih', 'Kalan çözücü'],
        satirlar: [
          ['S1: Fahriye’nin defterinde bir ara giriş', '14 Aralık 1995', '% 12'],
          ['S2: defter girişi', '20 Şubat 1996', '% 27'],
          ['S3: defter girişi, saat 23.20', '26 Şubat 1996', '% 31'],
          ['S4: borç senedi, metin ve imza', '20 Şubat 1996', '% 61'],
          ['S5: ihbar zarfındaki adres', '1 Mart 1996 (damga)', '% 66']
        ]
      },
      {
        id: 'ty-sirala', grup: 'Kayıtlar', tur: 'bulmaca', tip: 'sirala', ad: 'Mürekkep yaşına göre sıralama',
        aciklama: 'Laboratuvarın ölçüm çizelgesine bak: kalan çözücü oranı ne kadar düşükse yazı o kadar eskidir. Beş örneği en eskiden en yeniye diz. Sıra, senedin yazıldığı gün hakkında bir şey söyleyecek.',
        kartlar: [
          { id: 's1', t: 'S1: defter, “14 Aralık 1995” girişi', alt: 'Kalan çözücü % 12' },
          { id: 's2', t: 'S2: defter, “20 Şubat 1996” girişi', alt: 'Kalan çözücü % 27' },
          { id: 's3', t: 'S3: defter, “26 Şubat 1996, 23.20” girişi', alt: 'Kalan çözücü % 31' },
          { id: 's4', t: 'S4: borç senedi, “20 Şubat 1996”', alt: 'Kalan çözücü % 61' },
          { id: 's5', t: 'S5: ihbar zarfı adresi, “1 Mart 1996”', alt: 'Kalan çözücü % 66' }
        ],
        dogru: ['s1', 's2', 's3', 's4', 's5'],
        acar: ['ty-murekkep'],
        basari: 'Sıralama tuttu: senedin mürekkebi, “20 Şubat”tan çok sonra, zarf adresine yakın bir zamanda yazılmış. Kimya Laboratuvarı mürekkep yaşı raporunu yazdı.'
      },
      {
        id: 'ty-murekkep', grup: 'Kayıtlar', tur: 'rapor', ad: 'Mürekkep yaşı raporu (Kimya Laboratuvarı)', kilitli: true,
        alanlar: [['Tarih', '12 Mart 1996'], ['Kurum', 'Kriminal Polis Laboratuvarı, Kimya Servisi'], ['Konu', 'Defter girişleri, borç senedi ve zarf adresinin mürekkep yaşı']],
        metin: [
          'Yöntem: Mürekkep çözücüsünün yazıdan sonra buharlaşma hızı, tarihi bilinen kontrol girişleri (14 Aralık 1995, 20 Şubat 1996) üzerinden eğriye oturtulmuştur. Ölçüm 8 Mart’ta yapılmıştır; eğri, sıcak ve kuru ortamda geçerlidir.',
          'Fahriye Güneş’in defterindeki 20 Şubat, 26 Şubat 22.55 ve 26 Şubat 23.20 girişlerinin mürekkep yaşı, üzerinde yazan tarihlerle uyumludur. Girişler sonradan eklenmemiştir; olay anında yazılmıştır.',
          'Borç senedinin metni ve imzası 20 Şubat’ta değil, ölçümden en çok 7–10 gün önce, yani 27 Şubat ile 1 Mart arasında yazılmıştır. “20 Şubat” tarihi sonradan atılmıştır.',
          'Zarf adresi, senetten bir iki gün yenidir. Zarf ve senet aynı elden çıkmış olabilir.',
          'Sonuç: İhbar mektubundaki iddia (kadının senet tarihinde para aldığı) mümkün değildir. Senet, tanıklıktan sonra düzenlenmiştir. Tanığın defteri güvenilirdir.'
        ]
      },
      {
        id: 'ty-hastane', grup: 'Kayıtlar', tur: 'rapor', ad: 'Çapa Tıp Fakültesi poliklinik kaydı', kilitli: true,
        alanlar: [['Tarih', '20 Şubat 1996'], ['Kurum', 'İstanbul Tıp Fakültesi (Çapa), Dâhiliye Polikliniği'], ['Hasta', 'Fahriye Güneş (49)']],
        metin: [
          'Hasta 20 Şubat 1996 Salı günü 08.30’da başvurmuş; EKG, kan ve idrar tahlili yapılmış, kontrol için bekletilmiştir. Taburcu saati 15.40’tır.',
          'Hasta, kızı Nurten Güneş eşliğinde gelmiştir. Poliklinik kaydı gün boyu hasta ve kızının hastanede bulunduğunu göstermektedir.'
        ]
      },
      {
        id: 'ty-nedim1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Nedim Kalkan', kisi: 'Nedim Kalkan',
        satirlar: [
          { k: 'C', id: 'ty-nd1a', t: 'Pazartesi akşamı Arka Oda’da çaldım; arada bile barı terk etmedim, bir tezgâh sandalyesinde oturdum.' },
          { k: 'C', id: 'ty-nd1b', t: 'Dayımla aramız iyiydi; kıymet bilir bir adamdı.' },
          { k: 'C', id: 'ty-nd1c', t: 'Fahriye parayla yalan söylüyor; Şevket onu satın aldı, senet ortada.' },
          { k: 'G', t: 'Gitar tellerini çalar gibi parmaklarını masaya vuruyor.' }
        ]
      },
      {
        id: 'ty-sevket1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Şevket Dinç', kisi: 'Şevket Dinç',
        satirlar: [
          { k: 'C', id: 'ty-sv1a', t: 'Rüştü’yle ortaklığımız yürüyordu; bozma niyetimiz yoktu.' },
          { k: 'C', id: 'ty-sv1b', t: 'Pazartesi akşamı 21.35’te dükkândan çıktım, eve gittim, bir daha dönmedim.' },
          { k: 'C', id: 'ty-sv1c', t: 'Fahriye’yi tanırım ama ona hiç para vermedim; senet sahtedir.' },
          { k: 'G', t: 'Kravatını gevşetiyor; sorulara kısa cevap veriyor.' }
        ]
      },
      {
        id: 'ty-fahriye1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Fahriye Güneş', kisi: 'Fahriye Güneş',
        satirlar: [
          { k: 'C', id: 'ty-fh1a', t: 'Pazartesi gecesi 23.20’de Nedim Bey’i merdivenden koşarak inerken gördüm.' },
          { k: 'C', id: 'ty-fh1b', t: 'Defterime her gün, o an, saatiyle yazarım; kimse bir şey eklemedi.' },
          { k: 'C', id: 'ty-fh1c', t: 'Şevket Bey’den hiç para almadım; 20 Şubat’ta hastaydım, senetteki gün Çapa’daydım.' },
          { k: 'G', t: 'Elleri önlüğünün cebinde; konuşurken kapıya bakıyor.' }
        ]
      },
      {
        id: 'ty-meral1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Meral Yazıcı', kisi: 'Meral Yazıcı',
        satirlar: [
          { k: 'C', id: 'ty-mr1a', t: 'Rüştü’yü iki yıldır görmedim; dükkâna hiç gitmedim.' },
          { k: 'C', id: 'ty-mr1b', t: 'Pazartesi akşamı Kadıköy’de ablam Sevim’deydim; son vapurla döndüm.' },
          { k: 'G', t: 'Çantasının sapını iki eliyle sıkıyor.' }
        ]
      },
      {
        id: 'ty-sevket2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Şevket Dinç (2)', kisi: 'Şevket Dinç', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ty-sv2a', t: '21.35’te dükkândan çıktım; Rüştü hesabı açıklamamı reddetti. Eve gitmedim; Çiçek Pasajı’nda arkadaşım Hüsnü’nün masasında gece yarısını geçirdim. Ortaklık bitmişti, sarhoş olmak istedim.' },
          { k: 'C', id: 'ty-sv2b', t: '23.15 sularında Asmalımescit’ten Nevizade yönüne koşan bir genç gördüm; ceketsizdi, Nedim’e benziyordu. Emin olamadım, kendi başım ağrır diye kimseye söylemedim.' },
          { k: 'C', id: 'ty-sv2c', t: 'Rüştü bir hafta önce bana “yeğenin açığını da kapatacağım” demişti: dükkândan elektrikli daktilo kaybolmuştu. Ortaklığı bozmak, Nedim’e karşı değil, hesap yüzündendi.' },
          { k: 'G', t: 'Başını ellerinin arasına alıyor.' }
        ]
      },
      {
        id: 'ty-tefeci', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Yılmaz Ceylan (Beyoğlu tefecisi)', kisi: 'Yılmaz Ceylan', kilitli: true,
        satirlar: [
          { k: 'G', t: 'Tanık 58 yaşında, Tünel’de bir bozuk para dükkânı işletiyor; avukatla gelmiş.' },
          { k: 'C', id: 'ty-yc1a', t: 'Nedim Kalkan bana 18 milyon lira borçluydu; kâğıt oyunundan ve hipodromdan. 26 Şubat öğleden sonra “yarın öderim, dayım verecek” dedi.' },
          { k: 'C', id: 'ty-yc1b', t: 'Pazartesi 18.00’de bir elektrikli daktilo getirip bin dolara bana sattı: Olivetti ET 121. Dayısının dükkânından olduğunu söylemedi.' },
          { k: 'C', id: 'ty-yc1c', t: 'Salı günü Nedim gelip “kâğıdı geri ver, para var” dedi; üç milyon lira verdi, senedi o gün yırttım.' }
        ]
      },
      {
        id: 'ty-karar', grup: 'Kayıtlar', tur: 'rapor', ad: 'Savcılık kararı (askıya alma)',
        alanlar: [['Tarih', '12 Mart 1996'], ['Kurum', 'İstanbul Cumhuriyet Başsavcılığı'], ['Dosya', '14 sayfa']],
        metin: [
          'İsimsiz ihbar ve ekindeki senet üzerine tanık Fahriye Güneş’in ifadesi güvenilir bulunmamış; Nedim Kalkan hakkında yeterli şüphe oluşmadığından tutuklama talebi reddedilmiştir.',
          'Fahriye Güneş hakkında yalan tanıklıktan soruşturma açılmamış, dosya ek delil beklenmek üzere askıya alınmıştır.',
          'Sayfa numaraları: 1–8, 10–14. Dosya 14 sayfa görünmektedir; sayfa 9 yoktur.'
        ]
      }
    ],
    celiskiler: [
      { id: 'ty-c1', ifade: 'ty-nd1a', kanit: 'ty-bar', satir: 'r2', acar: ['ty-tefeci'], sonuc: 'Nedim Kalkan Pazartesi akşamı arada bile barı terk etmediğini söylemişti; kapı defteri onun 22.50’de “dayıma uğrayacağım” diyerek çıktığını, 23.50’de ter içinde döndüğünü gösteriyor. Nedim’in borçları ve çevresi araştırıldı.' },
      { id: 'ty-c2', ifade: 'ty-sv1a', kanit: 'ty-ihtar', satir: 'm0', acar: ['ty-sevket2'], sonuc: 'Şevket Dinç ortaklığı bozma niyetleri olmadığını söylemişti; ihtarname ortaklığın 31 Mart’ta feshedildiğini bildiriyor. Şevket yeniden sorgulandı.' },
      { id: 'ty-c3', ifade: 'ty-nd1c', kanit: 'ty-murekkep', satir: 'm2', acar: [], sonuc: 'Nedim Kalkan, Fahriye’nin parayla yalan söylediğini, senedin ortada olduğunu söylemişti; mürekkep raporu senedin 20 Şubat’ta değil 27 Şubat–1 Mart arasında, tanıklıktan sonra yazıldığını gösteriyor. Tanığı çürütmek için senedi kurmuş biri var.' },
      { id: 'ty-c4', ifade: 'ty-mr1a', kanit: 'ty-defter', satir: 'r1', acar: [], sonuc: 'Meral Yazıcı Rüştü’yü iki yıldır görmediğini, dükkâna hiç gitmediğini söylemişti; Fahriye’nin defteri 22 Şubat Perşembe günü saat 11.00’de dükkâna geldiğini yazıyor.' }
    ],
    rapor: {
      katil: {
        soru: 'Rüştü Kalkan’ı kim öldürdü?',
        secenekler: [
          { id: 'ty-nedim', t: 'Nedim Kalkan' }, { id: 'ty-sevket', t: 'Şevket Dinç' }, { id: 'ty-fahriye', t: 'Fahriye Güneş' },
          { id: 'ty-meral', t: 'Meral Yazıcı' }, { id: 'kimse', t: 'Kimse; bir hırsız' }
        ],
        dogru: 'ty-nedim'
      },
      yontem: {
        soru: 'Nasıl?',
        secenekler: [
          { id: 'baraci', t: 'Bar arasında dükkâna gidip ince bir kabloyla arkadan boğdu; tanığı çürütmek için sonradan sahte bir senet düzenletti.' },
          { id: 'ortak', t: 'İhtarnameden sonra dükkâna dönüp ortağını kabloyla boğdu; tanığı satın aldığı izlenimini veren senedi kendisi üretti.' },
          { id: 'eski', t: 'Dükkâna anahtarla girip nafaka tartışmasında boğdu; tanık onu görmüş ama başkasını söylemeye yönlendirilmişti.' },
          { id: 'hirsiz', t: 'Soygun için giren biri ölenle karşılaşınca boğdu; tanık, sonradan para karşılığı yeğeni suçlayan bir ifade verdi.' }
        ],
        dogru: 'baraci'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'borc', t: 'Çalınıp satılan daktilo ve ağır kumar borcu ortaya çıkacaktı; ölenin ertesi sabah karakola gitmesi önlenmek istendi.' },
          { id: 'ortaklik', t: 'Ortaklığın feshi ve 14 milyonluk açığın ortaya çıkması, ortağı iflasa ve hapse sürükleyecekti.' },
          { id: 'nafaka', t: 'Nafaka alacağı ve evin satışı yüzünden, eski eş ölenin hesabı kapatmasını önlemek istedi.' },
          { id: 'miras', t: 'Ölen vasiyetini değiştirip dükkânı başkasına bırakacaktı; mirastan düşmemek için harekete geçildi.' }
        ],
        dogru: 'borc'
      },
      kanit: {
        anahtar: ['ty-olay', 'ty-otopsi', 'ty-defter', 'ty-bar', 'ty-ihtar', 'ty-ihbar', 'ty-olcum', 'ty-murekkep', 'ty-hastane', 'ty-nedim1', 'ty-sevket1', 'ty-fahriye1', 'ty-meral1', 'ty-sevket2', 'ty-tefeci', 'ty-karar'],
        agirlar: ['ty-murekkep', 'ty-hastane', 'ty-tefeci', 'ty-sevket2', 'ty-bar', 'ty-ihtar', 'ty-defter'],
        agir: 3
      }
    },
    iz: {
      belge: 'ty-karar', satir: 'm2',
      bulundu: 'Dosya 14 sayfa görünüyor, ama sayfa numaraları 8’den 10’a atlıyor; 9 yok. Sekizinci ve onuncu sayfanın arasında kurumuş bir karanfil yaprağı. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: Sayfa 9, tefecinin ifadesinin son sayfasıydı; 2000’de bar zinciri açan eski müzisyenin işine yaradı. Sayfa haziran 2000’de çıkarıldı.',
      kart: {
        baslik: 'Dosya zimmet kartı: 1996/0227',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '15.03.1996 | giriş | H. Kalın    | -',
          '11.11.1997 | çıkış | H. Kalın    | M.Y.',
          '18.11.1997 | iade  | H. Kalın    | M.Y.',
          '07.06.2000 | çıkış | H. Kalın    | R.A.',
          '02.10.2000 | iade  | H. Kalın    | R.A.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle.'
      }
    },
    itiraf: [
      'Nedim Kalkan (63), 2026’da Beyoğlu’ndaki barlarından birinin arka odasında, kendi isteğiyle bir avukat ve bir noter eşliğinde ifade verdi. Fahriye Güneş (79) ifadeyi duymak için salonda oturdu.',
      '“Dayım Pazartesi öğleden sonra daktiloyu sorduğunda “yarın karakola gideceğim” dedi. Yılmaz’a on sekiz milyon borcum vardı; daktiloyu satıp bir kısmını kapatmıştım. Arada dükkâna çıktım, yalvardım. Sırtını döndü, çay koyuyordu; masadaki ince kabloyu aldım. Saatine baktığımda 23.12’yi gösteriyordu, camı çatlamıştı. Merdivenden koşarken Fahriye Hanım’ın kapısı aralık kaldı.',
      'Salı günü ona “gördüğünü unut” dedim; defterini bilmiyordum. Tanığı çürütmek için dayımın çekmecesinden onun imza pusulasını aldım; senedi Perşembe gecesi ben yazdım; imzayı önce kurşun kalemle çizip üstünden geçtim, “20”yi sonradan koyu mürekkeple ekledim. İhbarı ben yolladım. Şevket’i hapse atmak istemedim; yalnız ona bakılsın istedim.”',
      'Şevket Dinç 2009’da, Meral Yazıcı 2018’de öldü. Yılmaz Ceylan’ın dükkânı 2002’de kapandı. Hanımeli Han bugün otel.'
    ]
  });

  var AKS = K.aksam.filter(function (w) { return !/dogrula|kanitla|goren|kim gordu/.test(w); });
  var TY = {
    nedim: ['nedim', 'yegen', 'yegeni', 'yegenin', 'yegeniniz', 'muzisyen'],
    sevket: ['sevket', 'dinc', 'ortak', 'ortagi', 'ortagin'],
    fahriye: ['fahriye', 'kapici', 'temizlikci', 'tanik', 'tanigin'],
    meral: ['meral', 'eski esi', 'bosandi', 'nafaka', 'yazici'],
    rustu: ['rustu', 'kalkan', 'dayi', 'dayin', 'dayiniz', 'maktul', 'kirtasiye', 'patron'],
    bar: ['arka oda', 'nevizade', 'sahne', 'set ', 'gitar', 'kapi gorevlisi', 'saban', 'ara '],
    defter: ['defter', 'ziyaretci', 'kayit tut', 'saat not', 'gun gun'],
    senet: ['senet', 'borc senedi', 'imza', 'sahte', 'tarih', '3 milyon', 'ucmilyon'],
    ihbar: ['ihbar', 'isimsiz', 'mektup', 'zarf', 'posta', 'savcilik', 'daktilo mektup'],
    murekkep: ['murekkep', 'kalem', 'laboratuvar', 'yas ', 'cozucu', 'tukenmez'],
    hastane: ['hastane', 'capa', 'poliklinik', 'hasta', 'ekg', 'doktor', '20 subat'],
    borc: ['borc', 'tefeci', 'yilmaz', 'ceylan', 'kumar', 'iskambil', 'hipodrom', 'at yarisi', 'kagit oyun'],
    daktilo: ['daktilo', 'olivetti', 'et 121', 'vitrin', 'elektrikli'],
    kablo: ['kablo', 'boguldu', 'bogma', 'otopsi', 'alet', 'kesici', 'olum', 'oldurul', 'saat'],
    ihtar: ['ihtar', 'fesih', 'noter', 'ortaklik', 'acik', '14 milyon', 'hesap'],
    han: ['han ', 'asmalimescit', 'hanimeli', 'merdiven', 'ikinci kat', 'anahtar', 'kapi'],
    cirak: ['orhan', 'cirak', 'yaman'],
    sabah: ['sabah', 'ceset', 'buldun', 'polis geldi', 'salı gunu', 'sali']
  };
  var TY_KONU = 'o akşam, dayı ve dükkân, Arka Oda Bar, han merdiveni ve defter, borç senedi, ihbar mektubu, mürekkep, daktilo, ortaklık';
  function DOG(t) { return { id: 'dogrula', w: 1.4, k: ['dogrula', 'kim gordu', 'tanigin', 'kanitla', 'seni goren', 'sizi goren', 'gormedi', 'gorenler'], c: t }; }

  S.ornekEkle('tanigin-yalani', {
    _: [
      { baslik: 'Tanıklık', sorular: ['Defter nasıl tutulur?', 'Tanık ifadesini neden üç gün sonra verdi?', 'İhbar mektubunu kim yazmış olabilir?'] },
      { baslik: 'Belge', sorular: [{ q: 'Bar kapı defterinde ne yazıyor?', gerek: { okundu: 'ty-bar' } }, { q: 'İhtarnamede ne var?', gerek: { okundu: 'ty-ihtar' } }, { q: 'Senedin fotoğrafında ne görünüyor?', gerek: { okundu: 'ty-foto' } }] }
    ],
    'ty-nedim': [{ baslik: 'Nedim', sorular: ['Dayınla en son ne zaman konuştun?', 'Daktilo nerede?', 'Barda kaçta ara verdiniz?'] }],
    'ty-sevket': [{ baslik: 'Şevket', sorular: ['Ortaklıkta açık var mıydı?', 'Dükkândan çıkınca nereye gittiniz?', 'Fahriye’yle aranız?'] }],
    'ty-fahriye': [{ baslik: 'Fahriye', sorular: ['Defteri neden yazarsınız?', 'Neden geç geldiniz?', '20 Şubat’ta neredeydiniz?'] }],
    'ty-meral': [{ baslik: 'Meral', sorular: ['Rüştü’yle neden boşandınız?', 'Nafaka ödeniyor muydu?', 'Perşembe neden dükkâna gittiniz?'] }]
  });

  /* ---------- Nedim ---------- */
  S.ekle('ty-nedim', {
    ad: 'Nedim', konuAdlari: TY_KONU,
    agirlar: ['ty-tefeci', 'ty-murekkep', 'ty-hastane', 'ty-sevket2'],
    serbest: ['Müzikle ilgili bir şey sorun, ona cevap veririm.', 'Anlamadım. Dayımı mı soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Nedim Kalkan. Otuz üç yaşındayım. Arka Oda’da gitar çalarım, bazen dayımın dükkânında yardım ederim.' },
      { id: 'aksam', k: k(AKS, ['arka oda', 'barda', 'sahnede']), ifade: { id: 'ty-nd1a', t: 'Pazartesi akşamı Arka Oda’da çaldım; arada bile barı terk etmedim.' }, c: function (x) {
          if (x.goster('ty-bar') || x.celiski('ty-c1')) return 'Çıktım. Dayıma uğradım, para için. Kapıda çıkışta bağırdık... Hayır, ölmüştü diyemem; konuştuk, çıktım. [Gözlem: Parmakları masayı vurmayı bırakıyor.]';
          return 'Pazartesi akşamı Arka Oda’da çaldım; arada bile barı terk etmedim, bir tezgâh sandalyesinde oturdum.';
        } },
      DOG('Barmen Ali bilir, kapıdaki Şaban bilir; ara boyunca buradaydım.'),
      { id: 'rustu', k: TY.rustu, ifade: { id: 'ty-nd1b', t: 'Dayımla aramız iyiydi; kıymet bilir bir adamdı.' }, c: function (x) {
          if (x.goster('ty-defter')) return 'Cumartesi kavga ettik, doğru; para meselesiydi. Ama ona kıyar mıyım, annemden sonra bana bakan o. [Gözlem: Gözünü kaçırıyor.]';
          return 'Dayımla aramız iyiydi; kıymet bilir bir adamdı. Bana iş verirdi, ayakkabı alırdı.';
        } },
      { id: 'bar', k: TY.bar, c: function (x) { return x.goster('ty-bar') ? 'Ara 75 dakikaydı, çıktığım doğru. Havaya baktım, sigara içtim.' : 'Arka Oda iki set verir; arada hava almak için çıkarız, kapıda dururuz.'; } },
      { id: 'fahriye', k: TY.fahriye, ifade: { id: 'ty-nd1c', t: 'Fahriye parayla yalan söylüyor; Şevket onu satın aldı, senet ortada.' }, c: function (x) {
          if (x.goster('ty-murekkep') || x.celiski('ty-c3')) return 'Senedi... Çarşamba günü sonra... Şevket onu satın aldı demek, yani. Yani... Fahriye Hanım doğru söylüyormuş. [Gözlem: Sesi yükseliyor.]';
          return 'Fahriye parayla yalan söylüyor; Şevket onu satın aldı, senet ortada. Kimse kimseyi merdivende görmedi.';
        } },
      { id: 'senet', k: TY.senet, c: function (x) { return x.goster('ty-murekkep') ? 'Senedi kim yazdı, bilmem. Mürekkep demek ki yeni. Ben ihbarı okudum, hepsi bu. [Gözlem: Kaşları çatılıyor.]' : 'Senet, savcılığa gelen ihbarla geldi; Şevket’in işi gibi durdu. Ben sadece duydum.'; } },
      { id: 'ihbar', k: TY.ihbar, c: function (x) { return x.goster('ty-murekkep') ? 'İhbar mektubu mu? Ben yazmadım. Zarf adresi... bilmem. [Gözlem: Boğazını temizliyor.]' : 'İhbar mektubunu duydum; kimin yazdığı bilinmiyor.'; } },
      { id: 'borc', k: TY.borc, c: function (x) { return x.goster('ty-tefeci') ? 'Yılmaz’a borcum vardı, on sekiz milyon. Bir kısmını daktiloyu satarak kapattım. Dayım bunu öğrendi. [Gözlem: Gözlerini kapatıyor.]' : 'Borcum yoktu. Müzisyenin maaşı küçük, ama yeter.'; } },
      { id: 'daktilo', k: TY.daktilo, c: function (x) { return x.goster('ty-tefeci') ? 'Elektrikli daktilo benim sattığım. Dayıma söylemedim, gizli. Pazartesi anladı. [Gözlem: Omuzları düşüyor.]' : 'Vitrinde dört daktilo var; elektrikli olanı hatırlamıyorum.'; } },
      { id: 'sevket', k: TY.sevket, c: function (x) { return x.goster('ty-sevket2') ? 'Şevket Amca beni gördü mü? Karanlıkta yanılmıştır belki. [Gözlem: Yutkunuyor.]' : 'Şevket Amca dayımın ortağı. Aralarında hesap karışık duyuyordum.'; } },
      { id: 'meral', k: TY.meral, c: 'Meral Yenge dayımın eski eşi. Boşanma sert oldu. Nafaka meselesi vardı.' },
      { id: 'defter', k: TY.defter, c: function (x) { return x.goster('ty-murekkep') ? 'Defter sonradan yazılmadı, diyorsunuz. İyi. Onu yazan kadın... [Gözlem: Gözleri doluyor.]' : 'Fahriye’nin defterini bilirim; her gün yazar, geç yazar, bazen karıştırır.'; } },
      { id: 'han', k: TY.han, c: 'Hanımeli Han’ın merdiveni dardır, ikinci kata bir kez çıkılır. Anahtarım vardı, dayım verdi.' },
      { id: 'kablo', k: TY.kablo, c: function (x) { return x.goster('ty-otopsi') ? 'Kablo mu? Dükkânda elektrikli daktilolar var; kablo çok. [Gözlem: Başını eğiyor.]' : 'Dayımın nasıl öldüğünü polisten duydum. Boğulmuş.'; } },
      { id: 'ihtar', k: TY.ihtar, c: 'İhtarname hakkında dayım bana bir şey söylemedi; ortaklarla hesap onun işiydi.' },
      { id: 'hastane', k: TY.hastane, c: function (x) { return x.goster('ty-hastane') ? 'Fahriye Hanım 20’sinde hastaneymiş. Anladım, senet yalan demek. Ben yazmadım. [Gözlem: Gözlerini kaçırıyor.]' : 'Fahriye Hanım hasta mıydı? Bilmiyorum; ara sıra işe gelmezdi.'; } },
      { id: 'sabah', k: TY.sabah, c: 'Salı sabahı Orhan beni aradı, “Dayın ölmüş” dedi. Koştum; polis bana yüz kere sordu.' },
      { id: 'cirak', k: TY.cirak, c: 'Orhan çırak. Sabah ilk o gelir, anahtarı ayrıdır.' },
      { id: 'murekkep', k: TY.murekkep, c: function (x) { return x.goster('ty-murekkep') ? 'Mürekkep yaşı diye bir şey varmış; ben kalem kâğıt işinden anlarım ama bunu bilmiyordum. [Gözlem: Gözlerini kaçırıyor.]' : 'Mürekkep, kalem... Dayımın dükkânında bol bulunur; hepimiz Bic kullanırız.'; } },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('ty-sevket2') ? 'Şevket Amca onu hesaptan öldürmüş olabilir. Ya da bilmem, bir hırsız.' : 'Şevket Amca olabilir; ortaklık kavgası. Ya da Meral Yenge, nafaka için.'; } },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Gitarcı parmaklarını yumruk yapıyor.] Pazartesi dayım daktiloyu sordu. “Yarın karakola gideceğim” dedi. Ara verdim, koşarak çıktım.',
            'Dükkânda kimse yoktu. Sırtını döndü, çay koyuyordu. Masadaki ince kabloyu aldım. Saati 23.12’de durdu.',
            'Merdivende Fahriye Hanım’ı gördüm sandım. Salı günü ona “unut” dedim. Senedi ben yazdım, ihbarı ben yolladım; Şevket suçlu görünsün, yalnız ona bakılsın istedim.'
          ], 'Ben mi? Dayım bana babalık etti. [Gözlem: Parmakları masayı vurmaya devam ediyor.]');
        }
      }
    ],
    devam: { aksam: true, fahriye: true, borc: true, katil: true },
    belge: {
      'ty-bar': '[Gözlem: İkinci satırda duruyor.] Şaban yazmış demek. Çıktım, doğru.',
      'ty-tefeci': '[Gözlem: İfadenin ikinci satırına bakıyor.] Yılmaz Abi... Konuşmuş.',
      'ty-murekkep': '[Gözlem: Raporun üçüncü paragrafında gözleri duruyor.] Senet yeniymiş demek.',
      'ty-hastane': 'Fahriye Hanım hastaymış, demek ki.',
      'ty-sevket2': 'Şevket Amca beni görmüş... Karanlıktı.',
      'ty-defter': '[Gözlem: Beşinci ve altıncı satırlara bakıyor.] Fahriye Hanım yazmış.',
      'ty-senet': 'Senet... Ortak yaptı diye düşünmüştüm.',
      'ty-ihbar': 'Bu mektup bana okundu; yazanı bilmiyorum.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  /* ---------- Şevket ---------- */
  S.ekle('ty-sevket', {
    ad: 'Şevket', konuAdlari: TY_KONU,
    agirlar: ['ty-ihtar', 'ty-sevket2', 'ty-murekkep'],
    serbest: ['Kırtasiye işinden bir şey sorun, ona cevap veririm.', 'Anlamadım. Ortağımı mı soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Şevket Dinç. Elli beş yaşındayım. Rüştü’yle otuz yıllık ortağım; dükkânı birlikte kurduk.' },
      { id: 'aksam', k: k(AKS, ['21 35', 'eve gittin']), ifade: { id: 'ty-sv1b', t: 'Pazartesi akşamı 21.35’te dükkândan çıktım, eve gittim, bir daha dönmedim.' }, c: function (x) {
          if (x.goster('ty-sevket2') || x.celiski('ty-c2')) return 'Eve gitmedim. Çiçek Pasajı’nda Hüsnü’nün masasındaydım, gece yarısına kadar. Sarhoş oldum. [Gözlem: Başını ellerinin arasına alıyor.]';
          return 'Pazartesi akşamı 21.35’te dükkândan çıktım, eve gittim, bir daha dönmedim.';
        } },
      DOG('Evde karım yatıyordu; ama saat geç olduğu için kimse beni kapıdan görmedi.'),
      { id: 'ihtar', k: TY.ihtar, ifade: { id: 'ty-sv1a', t: 'Rüştü’yle ortaklığımız yürüyordu; bozma niyetimiz yoktu.' }, c: function (x) {
          if (x.goster('ty-ihtar') || x.celiski('ty-c2')) return 'İhtarname, doğru; 14 milyon açık diyordu. Hesap benden çıkmadı, yeğeninden çıkıyordu; ama Rüştü buna inanmadı. [Gözlem: Kravatını gevşetiyor.]';
          return 'Rüştü’yle ortaklığımız yürüyordu; bozma niyetimiz yoktu. Bazen hesap konuşuruz.';
        } },
      { id: 'fahriye', k: TY.fahriye, ifade: { id: 'ty-sv1c', t: 'Fahriye’yi tanırım ama ona hiç para vermedim; senet sahtedir.' }, c: 'Fahriye’yi tanırım, hanın kapıcısı, her gün selam verir. Ona hiç para vermedim; üç milyonu bile görmedim.' },
      { id: 'nedim', k: TY.nedim, c: function (x) { return x.goster('ty-sevket2') ? 'Nedim’e benzeyen bir genç koşuyordu, 23.15 sularında Nevizade yönüne. Emin değildim; söylemedim. [Gözlem: Gözlerini kapatıyor.]' : 'Nedim iyi çocuktur ama kumara düşkün. Rüştü ona sürekli kızardı.'; } },
      { id: 'rustu', k: TY.rustu, c: 'Rüştü inatçı bir adamdı, ama dürüsttü. Otuz yıl ortaklık ettik, bir kuruş ayırmadı.' },
      { id: 'daktilo', k: TY.daktilo, c: function (x) { return x.goster('ty-sevket2') || x.goster('ty-olay') ? 'Elektrikli daktilo kaybolmuştu, evet. Rüştü “yeğenin açığını kapatacağım” demişti, ama bunu sormayın. [Gözlem: Gözleri kısılıyor.]' : 'Dükkânın daktilolarını Rüştü sayardı; ben vitrin düzenlerdim.'; } },
      { id: 'senet', k: TY.senet, c: function (x) { return x.goster('ty-murekkep') ? 'Senet sahteymiş; zaten ben yazmadım. Kim yazdıysa beni asmak istemiş. [Gözlem: Sesi yükseliyor.]' : 'Senedi ben görmedim bile. Savcılıkta gösterdiler; kaşım gerildi.'; } },
      { id: 'ihbar', k: TY.ihbar, c: 'İhbar mektubunu duyunca kime işe yaradığını düşündüm. Ben kimseye mektup yazmam.' },
      { id: 'meral', k: TY.meral, c: 'Meral Hanım’ı tanırım; Rüştü’yle çok didiştiler. Nafaka mahkeme kararıydı, ödenirdi.' },
      { id: 'borc', k: TY.borc, c: 'Nedim’in borcu varmış, ben duymadım. Rüştü bana söylemezdi, ayıp sayardı.' },
      { id: 'defter', k: TY.defter, c: function (x) { return x.goster('ty-defter') ? 'Defterde ben 20.30’da çıkmışım, 21.35’te inmişim; doğru, benim saatim. [Gözlem: Başını sallıyor.]' : 'Fahriye’nin defterinde adım olur, çünkü her gün çıkarım.'; } },
      { id: 'han', k: TY.han, c: 'Hanımeli Han’ın kapısı akşam yedide kapanır; ikinci kata merdivenle çıkılır.' },
      { id: 'kablo', k: TY.kablo, c: 'Rüştü’nün nasıl öldüğünü gazeteden duydum. Kablo diyorlar. Dükkânda kablodan başka ne var?' },
      { id: 'bar', k: TY.bar, c: 'Nedim’in çaldığı Arka Oda’yı bilirim; Rüştü “o çocuk barda bohem” derdi.' },
      { id: 'sabah', k: TY.sabah, c: 'Salı sabahı Orhan’ın telefonuyla uyandım; “Rüştü Usta ölmüş” dedi. İlk saatlerde kimse inanmadı.' },
      { id: 'hastane', k: TY.hastane, c: 'Fahriye’nin hastalığı yoktu bildiğim kadarıyla. Hasta olduğunu duymadım, ama kadın zaten sessizdir.' },
      { id: 'murekkep', k: TY.murekkep, c: function (x) { return x.goster('ty-murekkep') ? 'Senet yeni yazılmış diyor rapor; yani ben yazmadım, kimse bana bakmasın. [Gözlem: Sesi sertleşiyor.]' : 'Kırtasiyeciyiz; mürekkep, kalem, bol bulunur. Senedin hangi kalemle yazıldığını bilmem.'; } },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('ty-sevket2') ? 'Nedim. Karanlıkta gördüm, dedim ya. Ama yanılıyor olabilirim.' : 'Meral Hanım olabilir; para derdi. Ya da... bilmiyorum.'; } },
      { id: 'katil', k: K.katil, c: 'Ben Rüştü’yü öldürür müyüm? Otuz yıllık ortağımdı. [Gözlem: Alnını ovuşturuyor.]' }
    ],
    devam: { aksam: true, ihtar: true, nedim: true, katil: 'Başka bir şey söylemeyeceğim.' },
    belge: {
      'ty-ihtar': '[Gözlem: İhtarnameyi iki kez okuyor.] Rüştü ihtarı yazdırmış, doğru.',
      'ty-sevket2': 'Bunu ben söyledim. Artık saklayacak bir şeyim yok.',
      'ty-senet': '[Gözlem: Senedin altındaki imzaya bakıyor.] Bu yazı benim değil.',
      'ty-murekkep': 'Senet yeniymiş. Beni kim kurmuş? Soruyu ben soruyorum.',
      'ty-ihbar': 'Mektup bana yöneltilmiş; ben ne diyeyim.',
      'ty-defter': 'Fahriye’nin defteri. Doğru yazılmış.',
      'ty-bar': 'Barı bilmem; Nedim orada çalışır.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  /* ---------- Fahriye ---------- */
  S.ekle('ty-fahriye', {
    ad: 'Fahriye', konuAdlari: TY_KONU,
    agirlar: ['ty-murekkep', 'ty-hastane'],
    serbest: ['Han işleri benden sorulur; onu sorun.', 'Anlamadım. Hanı mı soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Fahriye Güneş. Kırk dokuz yaşındayım. On dokuz yıldır Hanımeli Han’ın temizliği ve kapısı bende. Kızım Nurten bakar bana.' },
      { id: 'aksam', k: k(AKS, ['23 20', 'merdiven']), ifade: { id: 'ty-fh1a', t: 'Pazartesi gecesi 23.20’de Nedim Bey’i merdivenden koşarak inerken gördüm.' }, c: function (x) {
          if (x.goster('ty-murekkep') || x.celiski('ty-c3')) return 'Gördüm. Defterime yazmıştım, saatini bile. Üç gün sustum çünkü korktum. Salı sabahı merdivende Nedim bana “gördüğünü unut” dedi. [Gözlem: Elini önlüğünde sıkıyor.]';
          return 'Pazartesi gecesi 23.20’de Nedim Bey’i merdivenden koşarak inerken gördüm. Ceketsizdi, kapıyı çarptı, gitti.';
        } },
      DOG('Defterime yazdım, saati orada. Bir de Orhan sabah bana “kapı açıktı” dedi.'),
      { id: 'defter', k: TY.defter, ifade: { id: 'ty-fh1b', t: 'Defterime her gün, o an, saatiyle yazarım; kimse bir şey eklemedi.' }, c: function (x) {
          if (x.goster('ty-murekkep')) return 'Defterim yalan söylemez. Yaşına bakmışlar; doğruymuş. Bunu üç haftadır söylüyorum. [Gözlem: Gözleri doluyor.]';
          return 'Defterime her gün, o an, saatiyle yazarım; kimse bir şey eklemedi. Kızım okur-yazar değil, kimse karıştırmaz.';
        } },
      { id: 'senet', k: TY.senet, ifade: { id: 'ty-fh1c', t: 'Şevket Bey’den hiç para almadım; 20 Şubat’ta hastaydım.' }, c: function (x) {
          if (x.goster('ty-hastane') || x.goster('ty-foto')) return 'O gün Çapa’dayım, kızımla; EKG çektiler. Şevket Bey’in ofisini bilmem bile. İmzam böyle değil, benimki “F. Güneş” yazılır. [Gözlem: İmzayı gösteriyor.]';
          return 'Şevket Bey’den hiç para almadım; 20 Şubat’ta hastaydım. Senedi ben görmedim bile.';
        } },
      { id: 'nedim', k: TY.nedim, c: 'Nedim Bey dükkâna ara sıra gelir; Cumartesi dayısıyla kavga etmişlerdi. Pazartesi gecesi koşarak indiğini unutmam.' },
      { id: 'sevket', k: TY.sevket, c: 'Şevket Bey iyi bir adamdır; Pazartesi akşamı 21.35’te indi, yüzü asıktı. Sonra bir daha görmedim.' },
      { id: 'rustu', k: TY.rustu, c: 'Rüştü Usta bana çok iyi davranırdı; maaşımı zamanında verirdi. Ölümüne çok üzüldüm.' },
      { id: 'meral', k: TY.meral, c: function (x) { return x.goster('ty-defter') ? 'Meral Hanım Perşembe geldi, bir saat kaldı; çıkarken ağlıyordu. Defterde yazıyor. [Gözlem: Başını eğiyor.]' : 'Meral Hanım eskiden gelirdi; son zamanlarda görmedim.'; } },
      { id: 'ihbar', k: TY.ihbar, c: function (x) { return x.goster('ty-ihbar') ? 'İhbarda “Şevket parasıyla yalan söylüyor” diyorlar. Ben hiçbir şeye ihtiyacım olmadı; kızım çalışıyor. [Gözlem: Sesi titriyor.]' : 'Savcı bana bir mektup okudu; “senin için yalan diyor” dediler. Ağladım.'; } },
      { id: 'murekkep', k: TY.murekkep, c: function (x) { return x.goster('ty-murekkep') ? 'Kalemim hep aynı: Bic mavi. Yaşını söyleyen bir test varmış; çok şükür.' : 'Defteri hep aynı kalemle yazarım, Bic mavi.'; } },
      { id: 'hastane', k: TY.hastane, c: function (x) { return x.goster('ty-hastane') ? 'Çapa’da kızımla yatış değil, bekleme; saat dörde kadar. Şevket Bey’in ofisi nerede, hiç bilmedim.' : '20 Şubat Salı günü Çapa’ya gittim. Göğsüm ağrıyordu. Kızımla.'; } },
      { id: 'han', k: TY.han, c: 'Han saat dokuzda kapanır ama gece bekçisi yoktur. Ben aşağıda otururum, merdivenin dibi bana görünür.' },
      { id: 'cirak', k: TY.cirak, c: 'Orhan sabah ilk gelir. Salı sabahı 08.40’ta bağırdı, ben süpürge elimde kaldım.' },
      { id: 'sabah', k: TY.sabah, c: 'Salı sabahı polis geldi; kimseye bir şey söylemedim. Nedim Bey merdivende bana “unut” dedi, korktum.' },
      { id: 'kablo', k: TY.kablo, c: 'Nasıl öldüğünü polis anlattı: kabloyla. Kablo dükkânda çoktu, daktilo kablosu.' },
      { id: 'borc', k: TY.borc, c: 'Borç? Benim hiç borcum olmadı. Nedim Bey’in vardı diye duydum, kimse bana kesin bir şey söylemedi.' },
      { id: 'daktilo', k: TY.daktilo, c: 'Vitrinde dört daktilo vardı; Pazartesi gün içinde Nedim Bey dükkândan büyük bir kutu taşıyordu, görmüştüm. Daktilo mu, bilmem.' },
      { id: 'para', k: K.para, c: 'Param yok; maaşım yeter. Şevket Bey’den üç milyon... Ben hayatımda bir milyonu bir arada görmedim.' },
      { id: 'gec', w: 1.3, k: ['neden gec', 'gec geldin', 'gec ifade', 'neden sustun', 'neden korktun', 'korktun', 'ifadeyi neden'], c: function (x) { return (x.goster('ty-murekkep') || x.celiski('ty-c3')) ? 'Salı sabahı merdivende Nedim Bey bana “gördüğünü unut” dedi. Korktum, üç gün evden çıkmadım. Defterimi yastığımın altına koydum. [Gözlem: Elini önlüğünde sıkıyor.]' : 'Çok korktum. Üç gün düşündüm, sonra kızım “git söyle” dedi.'; } },
      { id: 'sence', k: K.sence, c: 'Ben gördüğümü söylerim. Nedim Bey koşarak indi. Başkasını suçlamam.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Ben temizlikçiyim. [Gözlem: Gözlerini kapatıyor.]' }
    ],
    devam: { aksam: true, defter: true, senet: true, katil: 'Başka bir şey söylemeyeceğim.' },
    belge: {
      'ty-murekkep': '[Gözlem: Raporu parmağıyla takip ediyor.] Defterim doğruymuş demek.',
      'ty-hastane': 'Hastane kâğıdı. Kızım da yanımdaydı.',
      'ty-senet': '[Gözlem: İmzaya uzun bakıyor.] Bu imza benim değil.',
      'ty-ihbar': 'Beni suçlayan mektup... Kimin yazdığını bilmem.',
      'ty-defter': 'Benim defterim. Doğru.',
      'ty-bar': 'Barı bilmem.',
      'ty-foto': '[Gözlem: Büyütülmüş imzaya bakıyor.] Bu benim imzam değil.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  /* ---------- Meral ---------- */
  S.ekle('ty-meral', {
    ad: 'Meral', konuAdlari: TY_KONU,
    agirlar: ['ty-defter', 'ty-ihtar'],
    serbest: ['Kendi hayatımı sorarsanız anlatırım.', 'Anlamadım. Rüştü’yü mü soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Meral Yazıcı. Kırk beş yaşındayım. Rüştü’yle on yıl evli kaldım; dört yıl önce boşandık. Şimdi bir terzide çalışıyorum.' },
      { id: 'aksam', k: k(AKS, ['kadikoy', 'ablam', 'sevim']), ifade: { id: 'ty-mr1b', t: 'Pazartesi akşamı Kadıköy’de ablam Sevim’deydim; son vapurla döndüm.' }, c: 'Pazartesi akşamı Kadıköy’de ablam Sevim’deydim; son vapurla döndüm. Eve 00.40’ta girdim, komşu Belkıs beni merdivende gördü.' },
      DOG('Ablam Sevim ve eniştem Cemal orada; yemek yedik, tavla oynadık.'),
      { id: 'rustu', k: TY.rustu, ifade: { id: 'ty-mr1a', t: 'Rüştü’yü iki yıldır görmedim; dükkâna hiç gitmedim.' }, c: function (x) {
          if (x.goster('ty-defter') || x.celiski('ty-c4')) return 'Perşembe gittim, doğru. Nafaka için; sekiz aydır ödemiyordu. Bir saat konuştuk, ağladım. Ona kızardım ama ölümünü istemezdim. [Gözlem: Çantasını sıkıyor.]';
          return 'Rüştü’yü iki yıldır görmedim; dükkâna hiç gitmedim. Bizim konuşacak şeyimiz kalmamıştı.';
        } },
      { id: 'meral', k: TY.meral, c: 'Nafaka mahkeme kararıyla ödenirdi; son sekiz aydır aksattı. Ben de dava açmayı düşünüyordum.' },
      { id: 'nedim', k: TY.nedim, c: 'Nedim Rüştü’nün kız kardeşinin oğlu. Güzel gitar çalar ama tembel; dayısını sömürürdü.' },
      { id: 'sevket', k: TY.sevket, c: 'Şevket Bey Rüştü’nün ortağı; bir gün Rüştü “yeğeni bana pahalıya patlıyor” dedi, ama bunu Şevket’ten mi Nedim’den mi dedi, anlamadım.' },
      { id: 'fahriye', k: TY.fahriye, c: 'Fahriye Hanım iyi bir kadındır; Perşembe günü han kapısında beni gördü, kapıyı açtı.' },
      { id: 'senet', k: TY.senet, c: 'Senet mi? Ben senetlerle uğraşmam. İhbarı da duydum; bence bir akıl oyunu.' },
      { id: 'ihbar', k: TY.ihbar, c: 'İhbar mektubunu bilmem. Rüştü’yü sevenler yazmaz; “Nedim suçsuz” diyormuş.' },
      { id: 'borc', k: TY.borc, c: 'Rüştü borç nedir bilmezdi; ama Nedim sık sık para isterdi. Dayısından saklardı.' },
      { id: 'daktilo', k: TY.daktilo, c: 'Elektrikli daktilo Rüştü’nün gözbebeğiydi; yeni almıştı, 1,2 milyar. Kaybolduğunu duyunca şaşırdım.' },
      { id: 'han', k: TY.han, c: function (x) { return x.goster('ty-defter') ? 'Perşembe günü han merdivenini çıktım, kapıda Fahriye Hanım vardı. 11.00’di. [Gözlem: Başını eğiyor.]' : 'Hanımeli Han’ı iyi bilirim, eskiden hep oradaydık. İki yıldır uğramadım.'; } },
      { id: 'kablo', k: TY.kablo, c: 'Nasıl öldüğünü duyunca bayıldım. Kablo diyorlar. İnsan bir insanı boğar mı?' },
      { id: 'ihtar', k: TY.ihtar, c: function (x) { return x.goster('ty-ihtar') ? 'İhtarname Şevket’e gitmiş; ortaklık bozulacakmış. Rüştü bana “Mart’ta rahatlayacağım” demişti. [Gözlem: Gözlerini kısıyor.]' : 'Ortaklık işlerini bilmem; Rüştü bana anlatmazdı.'; } },
      { id: 'bar', k: TY.bar, c: 'Arka Oda diye bir bar var, Nedim orada çalıyor; gitmedim.' },
      { id: 'sabah', k: TY.sabah, c: 'Salı sabahı komşu Belkıs “Rüştü ölmüş” diye geldi. Önce inanmadım.' },
      { id: 'para', k: K.para, c: 'Param yok; terzi maaşı. Nafaka bana yetiyordu, ödenmeyince çok zorlandım.' },
      { id: 'defter', k: TY.defter, c: function (x) { return x.goster('ty-defter') ? 'Fahriye’nin defteri... Perşembe günü beni yazmış, yalan değil. Ona kızmıyorum. [Gözlem: Başını eğiyor.]' : 'Fahriye Hanım’ın bir defter tuttuğunu duydum; gelen gideni yazarmış.'; } },
      { id: 'murekkep', k: TY.murekkep, c: 'Mürekkep, kalem... Terzi kalemi bilirim, tükenmez bilmem. Dosyada ne varsa onu bilirsiniz.' },
      { id: 'hastane', k: TY.hastane, c: 'Hastanelerle işim yok. Cenazeyi almaya bile içeri girmedim, kapıda bekledim.' },
      { id: 'cirak', k: TY.cirak, c: 'Orhan çırak, iyi çocuk; Rüştü ona babalık ederdi. Pazar günü dükkânı o kapatırdı.' },
      { id: 'sence', k: K.sence, c: 'Nedim ya da Şevket. Ben yedi sekiz yıl yaşadım; Rüştü iyi adamdı ama çevresi karışık.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Ben Rüştü’ye nafaka için kızarım, kıymam. [Gözlem: Alyansın izi olan parmağını ovuşturuyor.]' }
    ],
    devam: { aksam: true, rustu: true, katil: 'Başka bir şey söylemeyeceğim.' },
    belge: {
      'ty-defter': '[Gözlem: İkinci satırda duruyor.] Fahriye yazmış. Doğru.',
      'ty-ihtar': 'İhtarname Şevket’e gitmiş; bana değil.',
      'ty-bar': 'Barı bilmem.',
      'ty-senet': 'Senet... Ben bir şey bilmem.',
      'ty-murekkep': 'Mürekkep mi? Demek senet yeni... Kim yazdı?',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });
})();
