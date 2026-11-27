/* Dosya: son-kurma. Dava verisi ve şüphelilerin sorgu profilleri. */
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
      id: 'son-kurma', zorluk: 1,
      no: 'Dosya 2025/0304',
      baslik: 'Son Kurma',
      etiket: '2025/0304',
      brifing: [
        '4 Mart 2025 sabahı 08.40’ta Kadıköy’deki Kalkan Saat atölyesinin sahibi Orhan Kalkan (64), tezgâhının başında ölü bulundu. Otuz yıldır saatimi o tamir ederdi.',
        'Olay yerine gelen ekip kalp krizi dedi. Kalp hastasıydı, kimse şaşırmadı. Adli tıbbın ön raporu ise başka bir şey söylüyor.',
        'Dosya artık senin. Belgeleri oku, ifadeleri kayıtlarla karşılaştır; yalanı yakaladığında ifadeye itiraz et ve onu yalanlayan satırı göster. Elindekilerle ikna edici bir rapor yazdığında savcıya git. Kapı kaydı kimin girdiğini her zaman söylemez.'
      ],
      supheliler: [
        { id: 'defne', ad: 'Defne Arslan', rol: '27, çırak saatçi. Cesedi bulan kişi.' },
        { id: 'husnu', ad: 'Hüsnü Tekin', rol: '66, emekli eczacı, koleksiyoner. O akşam atölyedeydi.' },
        { id: 'kaan', ad: 'Kaan Kalkan', rol: '31, maktulün oğlu. Borçlu.' },
        { id: 'nermin', ad: 'Nermin Kalkan', rol: '59, maktulün ayrı yaşayan eşi.' }
      ],
      belgeler: [
        {
          id: 'olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
          alanlar: [['Tarih', '4 Mart 2025, 09.30'], ['Yer', 'Kalkan Saat, üst kat atölye'], ['Düzenleyen', 'Kom. Sinan Erol']],
          metin: [
            'Maktul Orhan Kalkan pencere önündeki tezgâhın başında, sandalyede; başı tezgâhın üzerine düşmüş. Darp ya da boğuşma izi yok. Tezgâh lambası açık.',
            'Tezgâhta yarısı içilmiş bir fincan ıhlamur bulundu. Fincanın dibinde ince, beyaz bir tortu var; numune alındı.',
            'Mutfakta ocağın üzerinde soğumuş bir demlik. Lavabonun kenarında iki çay bardağı ve yıkanmış, ters çevrilmiş bir fincan. Çöpte iki kullanılmış ıhlamur poşeti. Lavabonun yanında taş bir havan ve tokmağı; ikisi de yıkanmış, kurulanmış (fotoğraf: mutfak tezgâhı).',
            'Atölyede iki tezgâh var: pencere önünde maktulün tezgâhı, kapının yanında çırağın tezgâhı. Çırağın tezgâhının üzeri bir bezle örtülü; altında maşa takımı ve kadran vidaları.',
            'Salondaki sehpada tavla tahtası açık bırakılmış. Maktulün tezgâhının sağında ilaç kutusu ve haftalık ilaç kabı bulundu (ayrı tutanak).',
            'Atölyedeki çelik kasa kapalı ve şifreli. Ön tezgâhtaki kasiyer çekmecesi kapalı, kilitsiz. Dükkân kapısı kartlı, otomatik kilitli; zorlama izi yok.'
          ]
        },
        {
          id: 'otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Adli tıp ön raporu',
          alanlar: [['Rapor', 'Ön rapor, 5 Mart 2025; toksikoloji eki 6 Mart 2025'], ['Hekim', 'Dr. Aylin Sezer'], ['Maktul', 'Orhan Kalkan, 64']],
          metin: [
            'Tahmini ölüm zamanı: 3 Mart 23.00 ile 4 Mart 01.00 arası.',
            'Ölüm nedeni: Digoksin zehirlenmesine bağlı kalp ritim bozukluğu. Kandaki digoksin düzeyi tedavi düzeyinin yaklaşık sekiz katıdır ve tek seferde yaklaşık 2,5 mg alımıyla uyumludur.',
            'Mide içeriği: ıhlamur, simit. Darp ya da savunma izi yok.',
            'Not: Digoksin zehirlenmesinde bulantı ve görme bozuklukları görülür; kişinin her şeyi sarı görmesi sık rastlanan bir belirtidir. Toz hâline getirilen tablet acı bir tat bırakır.',
            'Toksikoloji eki: Tezgâhtaki fincanın tortusunda yüksek miktarda digoksin saptandı. Demlikteki ıhlamurda, mutfaktaki yıkanmış fincanda ve iki çay bardağında digoksin saptanmadı.'
          ]
        },
        {
          id: 'ilac', grup: 'Olay yeri', tur: 'rapor', ad: 'İlaç ve eşya tutanağı',
          alanlar: [['Tarih', '4 Mart 2025'], ['Yer', 'Atölye, tezgâh'], ['Düzenleyen', 'Kom. Sinan Erol']],
          metin: [
            'Digoksin 0,25 mg tablet kutusu. Eczane etiketi: “30 tablet. Günde 1 tablet, akşam. Teslim: 20 Şubat 2025. Teslim alan: K. Kalkan.”',
            'Kutunun kapağında maktulün el yazısıyla: “23.2 açıldı.”',
            'Kutuda kalan tablet sayısı: 6.',
            'Haftalık ilaç kabı (pazartesiden pazara, akşam bölmeleri): Pazartesi akşam bölmesinde 1 tablet duruyor, alınmamış. Salı’dan pazara kadar olan 6 bölmenin hepsi dolu.',
            '23 Şubat 2025 ve 2 Mart 2025 pazardır. 3 Mart 2025 pazartesidir.'
          ]
        },
        {
          id: 'mutfak', grup: 'Olay yeri', tur: 'bulmaca', tip: 'isaretle', mod: 'buyutec', ad: 'Fotoğraf: mutfak tezgâhı',
          aciklama: 'Olay yeri fotoğrafçısının mutfak tezgâhı karesi, 4 Mart 2025. Birisi burada bir şeyleri silip yerine koymuş. Büyüteci fotoğrafın üzerinde gezdir; tam silinememiş iki ayrıntıyı bul.',
          sahne: [
            { t: 'kutu', x: 0, y: 0, w: 800, h: 230, renk: 'acik' },
            { t: 'kutu', x: 40, y: 30, w: 260, h: 150, renk: 'cam' },
            { t: 'yazi', x: 120, y: 110, yazi: 'pencere', boy: 14, renk: 'orta' },
            { t: 'kutu', x: 0, y: 300, w: 800, h: 200, renk: 'ahsap' },
            { t: 'kutu', x: 0, y: 285, w: 800, h: 18, renk: 'orta' },
            { t: 'kutu', x: 60, y: 240, w: 230, h: 50, renk: 'cam' },
            { t: 'yazi', x: 135, y: 270, yazi: 'lavabo', boy: 12, renk: 'koyu' },
            { t: 'daire', x: 610, y: 245, r: 32, renk: 'orta' },
            { t: 'yazi', x: 588, y: 250, yazi: 'demlik', boy: 11, renk: 'beyaz' },
            { t: 'daire', x: 370, y: 268, r: 30, renk: 'acik' },
            { t: 'daire', x: 370, y: 268, r: 17, renk: 'orta' },
            { t: 'yazi', x: 358, y: 271, yazi: 'beyaz toz izi', boy: 5, renk: 'beyaz' },
            { t: 'cizgi', x1: 395, y1: 250, x2: 440, y2: 225, kalin: 7, renk: 'acik' },
            { t: 'daire', x: 490, y: 272, r: 17, renk: 'beyaz' },
            { t: 'yazi', x: 478, y: 275, yazi: 'ters, ıslak', boy: 5, renk: 'koyu' },
            { t: 'kutu', x: 300, y: 262, w: 14, h: 26, renk: 'beyaz' },
            { t: 'kutu', x: 320, y: 262, w: 14, h: 26, renk: 'beyaz' },
            { t: 'kutu', x: 680, y: 330, w: 90, h: 140, renk: 'koyu' },
            { t: 'yazi', x: 692, y: 360, yazi: '2 ıhlamur poşeti', boy: 6, renk: 'acik' },
            { t: 'kagit', x: 350, y: 315, w: 60, h: 22, boy: 9, satirlar: ['Delil 4'] },
            { t: 'kagit', x: 470, y: 315, w: 60, h: 22, boy: 9, satirlar: ['Delil 5'] },
            { t: 'kagit', x: 60, y: 420, w: 200, h: 40, boy: 9, satirlar: ['Kalkan Saat, mutfak', '04.03.2025  09.55'] }
          ],
          hedefler: [
            { id: 'havan', x: 370, y: 268, r: 34, t: 'Taş havan yıkanmış; ama oluğun dibinde ince beyaz bir toz izi kalmış.' },
            { id: 'fincan', x: 490, y: 272, r: 26, t: 'Lavabo kenarında ters çevrilmiş, hâlâ ıslak ikinci bir fincan: o gece biri daha ıhlamur içmiş.' },
            { id: 'cop', x: 725, y: 360, r: 34, t: 'Çöpte iki ıhlamur poşeti: iki kişilik demlenmiş.' }
          ],
          gerekli: 2,
          acar: ['havan'],
          basari: 'Havanın oluğundaki sürüntü Kriminal Büro’ya gönderildi.'
        },
        {
          id: 'havan', grup: 'Olay yeri', tur: 'rapor', ad: 'Havan sürüntüsü raporu', kilitli: true,
          alanlar: [['Tarih', '6 Mart 2025'], ['Numune', 'Mutfaktaki taş havan ve tokmak'], ['Laboratuvar', 'Kriminal Büro']],
          metin: [
            'Havanın oluğundan alınan sürüntüde digoksin saptandı. Miktar, birkaç tabletin bu havanda ezildiğiyle uyumludur.',
            'Havan ve tokmak yıkanmış ve kurulanmış; üzerlerinde kullanılabilir parmak izi yok.',
            'Maktulün ilaçlarını ezerek aldığına dair bir kayıt ya da reçete notu bulunmamaktadır; tabletler bütün olarak kullanılıyordu.'
          ]
        },
        {
          id: 'kapi', grup: 'Kayıtlar', tur: 'tablo', ad: 'Kapı kartı kayıtları',
          aciklama: 'Kalkan Saat, giriş kapısı. Dışarıdan giriş yalnızca kartla, içeriden çıkış butonla yapılır. Buton kimlik kaydetmez.',
          sutunlar: ['Tarih', 'Saat', 'Olay'],
          satirlar: [
            ['3 Mart', '08.52', 'Kart-1 ile dışarıdan giriş'],
            ['3 Mart', '09.10', 'Kart-2 ile dışarıdan giriş'],
            ['3 Mart', '19.02', 'İç butonla çıkış'],
            ['3 Mart', '20.58', 'Zil, içeriden açıldı'],
            ['3 Mart', '21.41', 'İç butonla çıkış'],
            ['3 Mart', '22.47', 'Kart-3 ile dışarıdan giriş'],
            ['3 Mart', '23.19', 'İç butonla çıkış'],
            ['4 Mart', '08.40', 'Kart-2 ile dışarıdan giriş']
          ]
        },
        {
          id: 'telefon', grup: 'Kayıtlar', tur: 'tablo', ad: 'Maktulün telefon dökümü',
          aciklama: 'Orhan Kalkan, 0532 *** 18 03. 3 Mart 2025.',
          sutunlar: ['Saat', 'Yön', 'Kişi', 'Süre'],
          satirlar: [
            ['14.20', 'Giden', 'Hüsnü Tekin', '3 dk 05 sn'],
            ['20.31', 'Gelen', 'Kaan (oğlu)', '4 dk 12 sn'],
            ['21.25', 'Giden', 'Defne Arslan', '1 dk 48 sn'],
            ['22.10', 'Giden', 'Nermin Kalkan', 'Cevapsız, sesli mesaj bırakıldı (54 sn)']
          ]
        },
        {
          id: 'fatura', grup: 'Kayıtlar', tur: 'rapor', ad: 'Güvenlik firması faturası',
          alanlar: [['Firma', 'Kilitçi Erişim Sistemleri'], ['Tarih', '12 Kasım 2021'], ['Müşteri', 'Kalkan Saat']],
          metin: [
            'Kartlı geçiş sistemi kurulumu. Eski mekanik kilit silindiri sökülmüş, kapı yalnızca kartla açılacak şekilde ayarlanmıştır. Anahtarla giriş artık mümkün değildir.',
            'Tanımlanan kartlar: Kart-1 Orhan Kalkan. Kart-2 Defne Arslan. Kart-3 yedek; müşterinin isteğiyle kasiyer çekmecesinde saklanacaktır.',
            'Tutar: 18.400 TL. Ödendi.'
          ]
        },
        {
          id: 'personel', grup: 'Kayıtlar', tur: 'rapor', ad: 'Personel kartı',
          alanlar: [['İşyeri', 'Kalkan Saat'], ['Ad', 'Defne Arslan'], ['Görev', 'Çırak saatçi']],
          metin: [
            'Doğum: 1997. İşe giriş: Eylül 2019.',
            'Cep telefonu: 0532 618 47 12.',
            'Adres: Moda, Kadıköy. Dükkâna yürüyerek dokuz dakika.'
          ]
        },
        {
          id: 'kartvizit', grup: 'Atölyeden', tur: 'fis', ad: 'Dükkânın kartviziti',
          satirlar: ['KALKAN SAAT', 'Tamir · Bakım · Antika saat', '1978’den beri', 'Muvakkithane Cd. No: 14, Kadıköy']
        },
        {
          id: 'defter', grup: 'Atölyeden', tur: 'el', ad: 'Orhan Kalkan’ın tezgâh defteri',
          satirlar: [
            { t: 'İlk sayfa, köşede: Kasa: dükkânın doğduğu yıl, aynadaki hâli.' },
            { t: '20 Şubat. Galata Breguet’yi açtım. Maşa izleri yeni. Bu mekanizma benim taktığım değil.' },
            { t: '22 Şubat. Diğer on bir saati de açtım. Hepsi aynı el. Hepsi o tezgâhtan geçmiş.' },
            { t: '23 Şubat. zemberek27. İnternetteki satıcı. Fotoğraftaki kadran vidasında benim çentiğim var. İlanı aldım, kendi adımla.' },
            { t: '28 Şubat. Hüsnü’nün senedinin vadesi doldu. Yine erteleme istedi. Verdim; ne yapayım.' },
            { t: '3 Mart, 21.45. Hüsnü gitti. Bu akşam yüzüne söyleyeceğim. Yarın sabah her şeyi Tahsin’e götürüyorum.' },
            { t: '23.05. Ihlamur acı.' },
            { t: 'Lamba sarı. Her şey sarı', titrek: true }
          ]
        },
        {
          id: 'kasa', grup: 'Atölyeden', tur: 'kasa', ad: 'Atölyedeki çelik kasa',
          aciklama: 'Dört haneli şifreyle açılıyor. Çilingir çağırmak üç gün sürer.',
          sifre: '8791',
          acar: ['kasaici']
        },
        {
          id: 'kasaici', grup: 'Atölyeden', tur: 'rapor', ad: 'Kasa içeriği tutanağı', kilitli: true,
          alanlar: [['Tarih', '5 Mart 2025'], ['Yer', 'Atölye, çelik kasa'], ['Düzenleyen', 'Kom. Sinan Erol']],
          metin: [
            'Bir karton dosya: bir müzayede sitesinden basılmış on iki ilan. Satıcı adı: zemberek27. İlanlardan biri “Galata Breguet mekanizması, orijinal” başlığını taşıyor.',
            'Bir kargo fişi, 25 Şubat 2025. Alıcı: Orhan Kalkan. Gönderici: “Z. Ar.” Gönderici telefonu: 0532 *** 47 12. Çıkış şubesi: Moda.',
            'Bez bir kesenin içinde bir saat mekanizması. Maktulün etiketi: “Breguet’nin aslı. Vitrindeki saatte şimdi kopyası var.”',
            'Maktulün el yazısıyla bir not: “Kendi saatimin kalbini kendi paramla geri aldım. Çentik benim, yağ benim. Kim olduğunu biliyorum.”',
            'Bir senet: Hüsnü Tekin, 250.000 TL, Orhan Kalkan lehine, vade 28 Şubat 2025. Ödenmemiş.'
          ]
        },
        {
          id: 'fis', grup: 'Şüphelilerden', tur: 'fis', ad: 'Lodos Bar hesap fişi (Kaan Kalkan’dan)',
          satirlar: ['LODOS BAR · Moda', '3 Mart 2025 · Masa 7 · 4 kişi', 'Masa açılış 21.12', '2 x Bira, 1 x Rakı 35 cl, 1 x Meze tabağı', 'Ara ödeme 23.02 · Kart, temassız · KAAN KALKAN', '2 x Bira, 1 x Patates', 'Masa kapanış 23.48']
        },
        {
          id: 'istanbulkart', grup: 'Şüphelilerden', tur: 'tablo', ad: 'İstanbulkart hareketleri (Hüsnü Tekin’den)',
          aciklama: 'Hüsnü Tekin’e kayıtlı kart. 3 Mart 2025.',
          sutunlar: ['Saat', 'Hat / durak'],
          satirlar: [
            ['20.30', 'Karaköy İskelesi, vapur'],
            ['21.52', 'Kadıköy İskelesi, vapur'],
            ['22.31', 'Şişhane, M2 metro']
          ]
        },
        {
          id: 'defne1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Defne Arslan (1)', kisi: 'Defne',
          satirlar: [
            { k: 'S', t: 'Dün akşam dükkândan kaçta çıktınız?' },
            { k: 'C', id: 'd1a', t: 'Yedi gibi. Orhan Bey biraz daha oturacağını söyledi.' },
            { k: 'S', t: 'Sonra?' },
            { k: 'C', id: 'd1b', t: 'Eve gittim, yemek yaptım, dizi izledim. On bir gibi yattım.' },
            { k: 'S', t: 'Orhan Bey akşam sizi aradı mı?' },
            { k: 'C', id: 'd1c', t: 'Hayır. Akşam hiç konuşmadık.' },
            { k: 'G', t: 'Cevap vermeden önce bileğindeki saati çeviriyor.' },
            { k: 'S', t: 'Dükkâna giriş nasıl oluyor?' },
            { k: 'C', id: 'd1d', t: 'Kartla. Bir benim, bir Orhan Bey’in kartı var. Yedek kart diye bir şey yok, hiç olmadı.' },
            { k: 'S', t: 'Orhan Bey ilaçlarını nasıl kullanırdı?' },
            { k: 'C', id: 'd1e', t: 'Çok titizdi. Pazar akşamları haftalık kabını kendisi doldururdu. Her akşam bir tane.' },
            { k: 'S', t: 'Akşamları bir alışkanlığı var mıydı?' },
            { k: 'C', id: 'd1f', t: 'Ihlamur. Her gece on bir gibi. Kendisi demlerdi, kimseye bırakmazdı.' },
            { k: 'S', t: 'Bu sabah içeri girince ne gördünüz?' },
            { k: 'C', id: 'd1g', t: 'Başı tezgâha düşmüştü. Lamba açıktı. Hemen 112’yi aradım.' },
            { k: 'G', t: 'Konuşurken başı çoğunlukla pencereye dönük.' }
          ]
        },
        {
          id: 'husnu1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Hüsnü Tekin', kisi: 'Hüsnü',
          satirlar: [
            { k: 'S', t: 'Dün akşam atölyedeydiniz.' },
            { k: 'C', id: 'h1a', t: 'Dokuza doğru geldim, zili çaldım, Orhan açtı. Tavla oynadık. Dokuz kırk gibi çıktım.' },
            { k: 'S', t: 'Orhan Bey nasıldı?' },
            { k: 'C', id: 'h1b', t: 'Keyifsizdi. Ben oradayken birini aradı, sesini alçalttı: “Akşam gel, konuşacağız.” Kim olduğunu söylemedi.' },
            { k: 'S', t: 'Breguet meselesini konuştunuz mu?' },
            { k: 'C', id: 'h1c', t: 'Yine satın almak istedim. Güldü, “O saat artık gerçek değil Hüsnü” dedi. Ne demek istedi anlamadım.' },
            { k: 'S', t: 'Emekli eczacısınız. Orhan Bey’in ilaçlarını bilir miydiniz?' },
            { k: 'C', id: 'h1d', t: 'Digoksin kullanırdı. Dar dozlu bir ilaçtır, şaka kaldırmaz. Ona hep söylerdim.' },
            { k: 'G', t: 'İlacın adını söylerken bir an duraksıyor, sonra aynı tonla devam ediyor.' },
            { k: 'S', t: 'Sonra nereye gittiniz?' },
            { k: 'C', id: 'h1e', t: 'Vapurla Karaköy’e geçtim, oradan metroyla eve. İstanbulkart dökümümü getirdim, bakın.' },
            { k: 'G', t: 'Cevaplarını kısa ve düzgün cümlelerle veriyor; göz temasını kesmiyor.' }
          ]
        },
        {
          id: 'kaan1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Kaan Kalkan (1)', kisi: 'Kaan',
          satirlar: [
            { k: 'S', t: 'Babanızla en son ne zaman konuştunuz?' },
            { k: 'C', id: 'k1a', t: 'Sekiz buçukta aradım. Borç istedim, vermedi. Bağırdık, kapattım.' },
            { k: 'S', t: 'Borcunuz ne kadar?' },
            { k: 'C', id: 'k1b', t: 'Önemli değil. Hallederdim.' },
            { k: 'G', t: 'Masanın altında bacağı durmadan sallanıyor.' },
            { k: 'S', t: 'O gece neredeydiniz?' },
            { k: 'C', id: 'k1c', t: 'Moda’da, Lodos Bar’da, arkadaşlarla. Gece yarısına kadar. Fişi getirdim.' },
            { k: 'S', t: 'Babanızın ilaçlarıyla ilgilenir miydiniz?' },
            { k: 'C', id: 'k1d', t: 'Hayır, hiç karışmam. Neyi ne zaman içtiğini bile bilmem.' },
            { k: 'S', t: 'Mirastan payınız var.' },
            { k: 'C', id: 'k1e', t: 'Dükkân annemle bana kalır herhalde. Ama ben babamı öldürmedim, bunu yazın.' }
          ]
        },
        {
          id: 'nermin1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Nermin Kalkan (1)', kisi: 'Nermin',
          satirlar: [
            { k: 'S', t: 'Orhan Bey’le ilişkiniz nasıldı?' },
            { k: 'C', id: 'n1a', t: 'İki yıldır ayrı yaşıyoruz ama boşanmadık. Kavgalı değildik.' },
            { k: 'S', t: 'Dün akşam sizi aramış.' },
            { k: 'C', id: 'n1b', t: 'Gördüm, açamadım, uyuyordum. Mesajı sabah dinleyecektim, sonra haber geldi.' },
            { k: 'G', t: '“Mesaj” derken sesi titriyor; elindeki mendili katlayıp açıyor.' },
            { k: 'S', t: 'O gece neredeydiniz?' },
            { k: 'C', id: 'n1c', t: 'Bostancı’da, kız kardeşim Gülten’de.' },
            { k: 'S', t: 'Dükkâna girebilir miydiniz?' },
            { k: 'C', id: 'n1d', t: 'Tabii. Anahtarım hâlâ bende, istediğim zaman girerim. Orhan o kilidi kırk yıldır değiştirmedi.' },
            { k: 'S', t: 'Orhan Bey’in hayat sigortası var. Lehdarı sizsiniz.' },
            { k: 'C', id: 'n1e', t: 'Biliyorum. Yirmi yıl önce yapılmıştı, unutmuştum bile.' }
          ]
        },
        {
          id: 'defne2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Defne Arslan (2)', kisi: 'Defne', kilitli: true,
          satirlar: [
            { k: 'S', t: 'Telefon kaydına göre Orhan Bey sizi 21.25’te aramış.' },
            { k: 'C', id: 'd2a', t: 'Ha... evet. Unutmuşum. İş için aradı, “yarın erken gel” dedi.' },
            { k: 'S', t: 'Bunun için neredeyse iki dakika mı?' },
            { k: 'C', id: 'd2b', t: 'Sipariş konuştuk. Bir saatin parçası gelecekti.' },
            { k: 'G', t: 'Sağ başparmağını işaret parmağındaki nasıra sürtüyor.' },
            { k: 'S', t: 'Akşam dükkâna geri döndünüz mü?' },
            { k: 'C', id: 'd2c', t: 'Hayır. Dedim ya, evdeydim.' },
            { k: 'S', t: 'Orhan Bey o gece ıhlamurunu içmiş. Fincanın dibinde tortu var.' },
            { k: 'C', id: 'd2d', t: 'Tortu mu? Ihlamur zaten demliydi, ben sadece—' },
            { k: 'G', t: 'Cümleyi yarıda kesiyor. Uzun süre konuşmuyor.' },
            { k: 'C', id: 'd2e', t: 'Yani her akşam demlerdi, demek istedim. Avukatım gelmeden başka bir şey söylemeyeceğim.' }
          ]
        },
        {
          id: 'kaan2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Kaan Kalkan (2)', kisi: 'Kaan', kilitli: true,
          satirlar: [
            { k: 'S', t: 'Eczane etiketinde teslim alan olarak sizin adınız var.' },
            { k: 'C', id: 'k2a', t: 'Tamam. İlaçları eczaneden ben aldım, yirmi şubatta. Babam rica etti.' },
            { k: 'C', id: 'k2b', t: 'Kutu mühürlüydü, açmadım bile. Dükkâna götürdüm, Defne elimden aldı, “ben veririm” dedi.' },
            { k: 'S', t: 'Neden yalan söylediniz?' },
            { k: 'C', id: 'k2c', t: 'İlaç deyince korktum. Bir tefeciye üç yüz kırk bin borcum var, babamla kavga ettik... her şey bana çıkacak sandım.' },
            { k: 'G', t: 'İlk kez başını kaldırıp doğrudan göze bakıyor.' }
          ]
        },
        {
          id: 'nermin2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Nermin Kalkan (2)', kisi: 'Nermin', kilitli: true,
          satirlar: [
            { k: 'S', t: 'Mekanik kilit 2021’de sökülmüş. Anahtarınız işe yaramaz.' },
            { k: 'C', id: 'n2a', t: 'Haklısınız. Gururdan söyledim herhalde. O dükkân hâlâ benimmiş gibi.' },
            { k: 'S', t: 'Mesajı gerçekten dinlemediniz mi?' },
            { k: 'C', id: 'n2b', t: 'Dinledim. Sabah. Size vermek istemedim, çünkü birinden bahsediyor ve ben o çocuğu severim.' },
            { k: 'G', t: 'Mendili masaya bırakıyor; elleri ilk kez duruyor.' },
            { k: 'C', id: 'n2c', t: 'Dökümünü getirdim. Alın.' }
          ]
        },
        {
          id: 'cekmece', grup: 'Olay yeri', tur: 'rapor', ad: 'Kasiyer çekmecesi ek tutanağı', kilitli: true,
          alanlar: [['Tarih', '5 Mart 2025'], ['Yer', 'Ön tezgâh'], ['Düzenleyen', 'Kom. Sinan Erol']],
          metin: [
            'Kasiyer çekmecesinde, güvenlik firmasının üzerine “YEDEK” yazdığı plastik kart kılıfı bulundu. Kılıf boş.',
            'Kart-3 dükkânda, atölyede ve maktulün üzerinde bulunamadı.',
            'Çekmecenin kilidi yok. Dükkânda çalışan herkes kullanabilir. Kılıf üzerindeki parmak izleri: Orhan Kalkan, Defne Arslan.'
          ]
        },
        {
          id: 'sesli', grup: 'Kayıtlar', tur: 'el', ad: 'Sesli mesaj dökümü (22.10)', kilitli: true, daktilo: true,
          satirlar: [
            { t: 'Nermin, benim. Rahatsız etmek istemezdim.' },
            { t: 'Dükkânda biri beni yıllardır soyuyormuş. Saatleri açtım, hepsinin içi değişmiş.' },
            { t: 'İnanamadım. Kızım gibi gördüğüm biri...' },
            { t: 'Bu akşam yüzüne söyleyeceğim, yarın da Tahsin’e gideceğim. Seni de bilgilendireyim dedim, belki bir şey olur diye.' },
            { t: '(öksürük) Neyse. Sonra konuşuruz.' }
          ]
        }
      ],

      celiskiler: [
        {
          id: 'c1', ifade: 'd1c', kanit: 'telefon', satir: 'r2', acar: ['defne2'],
          sonuc: 'Defne “akşam hiç konuşmadık” demişti. Telefon dökümü 21.25’te iki dakikaya yakın bir görüşme gösteriyor. Defne yeniden sorgulandı.'
        },
        {
          id: 'c2', ifade: 'd1d', kanit: ['fatura', 'kapi'], satir: { fatura: 'm1', kapi: 'r5' }, acar: ['cekmece'],
          sonuc: 'Defne yalnız iki kart olduğunu söylemişti. Faturada üç kart tanımlanmış; üçüncüsü yedek ve kasiyer çekmecesinde saklanıyor. Kapı kaydında da o gece 22.47’de Kart-3 kullanılmış. Kasiyer çekmecesi yeniden incelendi.'
        },
        {
          id: 'c6', ifade: 'd2a', kanit: 'husnu1', satir: 'h1b', acar: [],
          sonuc: 'Defne, Orhan Bey’in 21.25’te “yarın erken gel” dediğini söylüyor. O sırada atölyede olan Hüsnü, Orhan Bey’in telefonda “Akşam gel, konuşacağız” dediğini duymuş.'
        },
        {
          id: 'c3', ifade: 'n1d', kanit: 'fatura', satir: 'm0', acar: ['nermin2', 'sesli'],
          sonuc: 'Mekanik kilit 2021’de sökülmüş; Nermin’in anahtarı hiçbir kapıyı açmıyor. Nermin yeniden sorgulandı ve sesli mesajın dökümünü teslim etti.'
        },
        {
          id: 'c4', ifade: 'k1d', kanit: 'ilac', satir: 'm0', acar: ['kaan2'],
          sonuc: 'Kaan ilaçlarla hiç ilgilenmediğini söylemişti; eczane etiketinde teslim alan olarak onun adı var. Kaan yeniden sorgulandı.'
        }
      ],

      rapor: {
        katil: {
          soru: 'Orhan Kalkan’ı kim öldürdü?',
          secenekler: [
            { id: 'defne', t: 'Defne Arslan' },
            { id: 'husnu', t: 'Hüsnü Tekin' },
            { id: 'kaan', t: 'Kaan Kalkan' },
            { id: 'nermin', t: 'Nermin Kalkan' },
            { id: 'kimse', t: 'Kimse. Ölüm kaza ya da doğal.' }
          ],
          dogru: 'defne'
        },
        yontem: {
          soru: 'Nasıl öldü?',
          secenekler: [
            { id: 'kalp', t: 'Hastalığı ilerlemişti; gece tezgâhta otururken kendiliğinden kalp krizi geçirdi.' },
            { id: 'kaza', t: 'Haftalık kabı karıştırıp birkaç günün tabletini aynı akşam yanlışlıkla içti.' },
            { id: 'ihlamur', t: 'Havanda ezilmiş on digoksin tableti, gece içtiği ıhlamurun fincanına katıldı.' },
            { id: 'demlik', t: 'Akşamki ziyarette demliğe ilaç katıldı; ıhlamuru demleyince kendisi zehirlendi.' }
          ],
          dogru: 'ihlamur'
        },
        neden: {
          soru: 'Neden?',
          secenekler: [
            { id: 'miras', t: 'Dükkân, ev ve hayat sigortası ancak onun ölümüyle birlikte el değiştirecekti.' },
            { id: 'borc', t: 'Vadesi geçmiş bir borç vardı; o gün yeniden istenen erteleme verilmeyecekti.' },
            { id: 'breguet', t: 'Yıllardır istenen Galata Breguet ancak sahibi ölünce satın alınabilirdi.' },
            { id: 'sahte', t: 'Saatlerin içi yıllardır değiştiriliyordu; ertesi sabah her şey polise gidecekti.' }
          ],
          dogru: 'sahte'
        },
        kanit: {
          anahtar: ['kapi', 'cekmece', 'telefon', 'kasaici', 'personel', 'defne2', 'sesli', 'defter', 'fatura', 'havan', 'otopsi', 'ilac', 'husnu1'],
          agirlar: ['kasaici', 'cekmece', 'defne2', 'sesli', 'havan', 'telefon', 'fatura', 'kapi', 'husnu1', 'ilac'],
          agir: 2
        },
        ekSorular: [
          {
            soru: 'Nermin Kalkan dükkânın anahtarının hâlâ kendisinde olduğunu neden söyledi?',
            secenekler: [
              { id: 'gurur', t: 'Gururdan; dükkânı hâlâ kendi yeri saydığı için.' },
              { id: 'kaan', t: 'Oğlunun dükkâna girebildiğini örtmek için.' },
              { id: 'sigorta', t: 'Sigortadan gelecek şüpheyi başkasına çekmek için.' },
              { id: 'yanilgi', t: 'Kilidin değiştiğinden gerçekten haberi olmadığı için.' }
            ],
            dogru: 'gurur'
          },
          {
            soru: 'Nermin sesli mesajı dinlediğini neden sakladı?',
            secenekler: [
              { id: 'defne', t: 'Mesaj sevdiği bir genci gösteriyordu; onu korumak istedi.' },
              { id: 'kendi', t: 'Mesajda kendisine yönelik bir suçlama vardı; utandı.' },
              { id: 'kaan', t: 'Mesaj oğlunu gösteriyordu; onu korumak istedi.' },
              { id: 'para', t: 'Mesajda sigortadan söz ediliyordu; şüphe çekmek istemedi.' }
            ],
            dogru: 'defne'
          },
          {
            soru: 'Kaan Kalkan ilaçları eczaneden kendisinin aldığını neden gizledi?',
            secenekler: [
              { id: 'korku', t: 'Tefeci borcu ve o akşamki kavga yüzünden suç ona kalır sandı.' },
              { id: 'acti', t: 'Kutuyu yolda açıp birkaç tablet aldığı ortaya çıkmasın istedi.' },
              { id: 'defne', t: 'Kutuyu çırağa verdiğini söyleyip onu suçlamak istemedi.' },
              { id: 'unuttu', t: 'Eczaneye gittiğini gerçekten unutmuştu; sonradan hatırladı.' }
            ],
            dogru: 'korku'
          }
        ]
      },

      itiraf: [
        'Defne Arslan (29), Kasım 2026’da, avukatının yanında konuştu.',
        '“İlk mekanizmayı dört yıl önce değiştirdim. Bir borcum vardı, bir kerelik diyordum. Sonra o kadar kolay oldu ki... Orhan Bey bir kez bile açıp bakmadı. On iki saat oldu.',
        'O akşam aradığında sesinden anladım. Yedek kartı günlerdir çantamda taşıyordum; kendi kartım kayıt bıraksın istemedim. Gittiğimde ıhlamuru demlemişti, “otur, konuşacağız” dedi. Mutfağa fincan almaya gittim; ilaç kutusu tezgâhın sağındaydı.',
        'On tablet. Havanda ezdim, fincanına koydum. Acı dedi, “demlik çok kaldı” dedim. Defterine bir şeyler yazarken ben kendi fincanımı, havanı yıkıyordum. Çıkarken arkama bakmadım.”',
        'Kart-3, Defne’nin Moda’daki evinde, bir saat kutusunun içinde bulundu. Dosya 2026’da savcılığa gönderildi.'
      ]
    });

  var P = {};
  var SK_AGIR = ['kapi', 'cekmece', 'kasaici', 'telefon', 'sesli', 'havan', 'defne2'];

  P.defne = {
    ad: 'Defne',
    agirlar: SK_AGIR,
    anlamadim: [
      'Tam anlayamadım Komiserim. Neyi soruyorsunuz?',
      'Bunu nasıl cevaplayacağımı bilmiyorum. [Gözlem: Kibar bir yüzle bekliyor.]',
      'Sorunuzu biraz açar mısınız?'
    ],
    konular: [
      { id: 'selam', w: 0.6, k: K.selam, c: 'İyi günler Komiserim. [Gözlem: Ellerini masanın üstünde kavuşturuyor.] Sorun, elimden geldiğince yardımcı olayım.' },
      { id: 'kim', k: K.kim, c: 'Defne Arslan. 2019’dan beri Orhan Bey’in yanında çıraklık yapıyorum. Tamir, bakım, kadran temizliği. Her parçanın bir yeri vardır, ben o yeri bulurum.' },
      {
        id: 'aksam', k: k(K.aksam, K.cikis),
        ifade: function (x) { return x.agir() >= 3 ? null : { id: 'd1b', t: 'Eve gittim, dizi izledim, on bir gibi yattım.' }; },
        c: function (x) {
          if (x.agir() >= 3) return 'Evdeydim dedim. [Gözlem: Bu kez sesi alçalıyor, cümlenin sonunu yutuyor.]';
          if (x.goster('kapi')) return 'Yedi gibi çıktım, eve gittim. Sonrası... evdeydim. [Gözlem: Gözü masadaki kapı kaydına gidip geri dönüyor.]';
          return 'Yedi gibi çıktım. Eve gittim, yemek yaptım, dizi izledim, on bir gibi yattım.';
        }
      },
      {
        id: 'geri', k: K.geri, c: function (x) {
          if (x.goster('kapi')) return 'Dönmedim. [Gözlem: Gözü masadaki kapı kaydına kayıyor, hemen geri çekiyor.] O kartı herkes kullanabilir.';
          return 'Hayır. Neden döneyim ki? [Gözlem: Sesi bir ton inceliyor.]';
        }
      },
      {
        id: 'telefon', k: k(K.telefon, K.ne_dedi),
        ifade: function (x) { return (x.goster('telefon') || x.celiski('c1')) ? { id: 'd2a', t: 'İş için aradı, “yarın erken gel” dedi.' } : { id: 'd1c', t: 'Akşam hiç konuşmadık.' }; },
        c: function (x) {
          if (x.goster('telefon') || x.celiski('c1')) return 'Evet, aradı. Unutmuşum, kusura bakmayın. “Yarın erken gel” dedi, bir saatin parçası gelecekti.';
          return 'Hayır, akşam hiç konuşmadık. [Gözlem: Cevap vermeden önce bileğindeki saati çeviriyor.]';
        }
      },
      {
        id: 'kart', k: k(K.kart, ['kart 3', 'kart-3', 'ucuncu kart']),
        ifade: function (x) { return (x.goster('fatura') || x.goster('kapi') || x.celiski('c2') || x.celiski('c5')) ? null : { id: 'd1d', t: 'Yedek kart diye bir şey yok.' }; },
        c: function (x) {
          if (x.goster('cekmece')) return 'Kılıfta benim izim olması normal, her gün o çekmeceyi açarım. Kartı ben almadım. [Gözlem: Bacaklarını sandalyenin altına çekiyor.]';
          if (x.goster('kapi') || x.goster('fatura') || x.celiski('c2') || x.celiski('c5')) return 'Tamam, yedek kart var. Kasiyer çekmecesinde durur. Ben hiç dokunmadım, unutmuştum bile.';
          return 'Kartla giriliyor. Bir benim, bir Orhan Bey’in kartı var. Yedek kart diye bir şey yok.';
        }
      },
      { id: 'havan', w: 2.2, k: ['havan', 'tokmak', 'ezdin', 'ezdiniz'], c: 'Havan mı? Mutfakta durur; biber, kimyon ezeriz. Herkes kullanır Komiserim.' },
      {
        id: 'ihlamur', k: K.ihlamur,
        ifade: { id: 'd1f', t: 'Ihlamuru her gece kendisi demlerdi.' },
        c: function (x) {
          if (x.bayrak('kacirdi')) return 'Ihlamur hakkında başka bir şey bilmiyorum. [Gözlem: Kollarını göğsünde kavuşturuyor.]';
          if (x.goster('havan') || x.goster('otopsi') || x.celiski('c1')) {
            x.isaretle('kacirdi');
            return 'Ihlamur zaten demliydi, ben sadece— [Gözlem: Cümleyi yarıda kesiyor, dudaklarını sıkıyor.] Yani... her akşam demlerdi diyorum. Öyle demek istedim.';
          }
          return 'Her gece on bir gibi içerdi. Kendisi demlerdi, kimseye bırakmazdı.';
        }
      },
      { id: 'cay', k: K.cay, c: 'Hüsnü Bey’le tavla oynarlardı, çay içerlerdi. Ben akşamları kalmazdım.' },
      {
        id: 'ilac', k: K.ilac,
        ifade: { id: 'd1e', t: 'Pazar akşamları haftalık kabını kendisi doldururdu.' },
        c: function (x) {
          if (x.goster('kaan2') || x.celiski('c4')) return 'Kutuyu Kaan getirdi, evet; kapıda ben aldım, Orhan Bey’e verdim. Bunda ne var? Pazar akşamları kabını kendisi doldururdu.';
          return 'Çok titizdi. Pazar akşamları haftalık kabını kendisi doldururdu, her akşam bir tane.';
        }
      },
      { id: 'tablet', k: K.tablet, c: function (x) { return x.goster('ilac') ? 'Altı tablet mi kalmış? Ben onun ilaçlarını saymazdım Komiserim. [Gözlem: Etiketteki tarihe bakmıyor.]' : 'Ben onun ilaçlarını saymazdım Komiserim.'; } },
      {
        id: 'saat', k: K.saat, c: function (x) {
          if (x.goster('kasaici') || x.goster('defter')) return 'Mekanizmaları ben değiştirmedim. Orhan Bey yaşlanmıştı, belki karıştırıyordu. [Gözlem: Sağ başparmağını işaret parmağındaki nasıra sürtüyor.]';
          return 'Galata Breguet dükkânın gözbebeğiydi. Hüsnü Bey yıllardır satın almak isterdi, Orhan Bey vermezdi.';
        }
      },
      {
        id: 'tezgah', k: ['tezgah', 'tezgahin', 'tezgahiniz', 'calistigin', 'masan'], c: function (x) {
          if (x.goster('defter')) return 'Dükkânda iki tezgâh var, onunki ve benimki. “O tezgâh” her şey olabilir. [Gözlem: Söylediğini tekrar etmiyor.]';
          return 'Benim tezgâhım kapının yanında. Orhan Bey pencerenin önünde otururdu, ışığı severdi.';
        }
      },
      {
        id: 'zemberek', k: K.zemberek, c: function (x) {
          if (x.goster('kasaici')) return 'Moda’da kim bilir kaç kişi oturuyor. Bu bir tesadüf. [Gözlem: Nefesi hızlanıyor.] Avukatım gelmeden bu konuda konuşmayacağım.';
          return 'Zemberek mi? Saatin yayı. Neden soruyorsunuz?';
        }
      },
      {
        id: 'numara', k: K.numara, c: function (x) {
          if (x.goster('kasaici')) return '[Gözlem: Uzun bir sessizlik. Gözlerini masadan kaldırmıyor.] Numaralar birbirine benzer.';
          return 'Numaram personel kartında yazıyor, saklamıyorum ki.';
        }
      },
      {
        id: 'para', k: K.para, c: function (x) {
          if (x.goster('kasaici')) return 'Borcumu kapattım dedim ya. [Gözlem: Bileğindeki saate bakıyor.]';
          return 'Maaşım yetiyor. Bir ara bir borcum vardı, kapattım.';
        }
      },
      { id: 'orhan', k: K.orhan, c: 'Bana babam gibiydi. Bana “kızım” derdi. [Gözlem: Gözleri doluyor.]' },
      { id: 'kaan', w: 2.2, k: K.kaan, c: 'Kaan’ın borçları vardı. Orhan Bey anlatırdı; sürekli para isterdi, kavga ederlerdi.' },
      { id: 'husnu', w: 2.2, k: K.husnu, c: 'Hüsnü Bey Breguet’ye göz koymuştu. Eczacıdır da, ilaçları ondan iyi bilen yoktur.' },
      { id: 'nermin', w: 2.2, k: K.nermin, c: 'Nermin Hanım iyi bir insandır. Ayrı yaşıyorlardı ama birbirlerini severlerdi.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Bilmiyorum. Ama ilaçları bilen, saatleri isteyen biri vardı; ben olsam oradan başlardım. [Gözlem: Kimsenin adını söylemiyor.]' },
      { id: 'sabah', k: K.sabah, ifade: { id: 'd1g', t: 'İçeri girince hemen 112’yi aradım.' }, c: 'Sekiz kırkta geldim. Başı tezgâha düşmüştü, lamba açıktı. Hemen 112’yi aradım. [Gözlem: Tezgâhtan söz ederken başı pencereye dönük.]' },
      { id: 'ev', k: K.ev, c: 'Moda’da oturuyorum, dükkâna dokuz dakika. Yalnız yaşıyorum.' },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Uzun süre masaya bakıyor.] Saatleri... ben değiştirdim. Dört yıl önce başladı. Bir borcum vardı, bir kerelik diyordum.',
            'O akşam gittim. Yedek kartla. Kendi kartım kayıt bıraksın istemedim. Sadece konuşacaktık.',
            'On tablet. Fincanına... [Gözlem: Yüzünü elleriyle kapatıyor.] Sabah olmasın istedim. Sabah olunca her şey bitecekti.'
          ], 'Ben mi? Orhan Bey’i mi? [Gözlem: Gülümsemeye çalışıyor; yüz kasları gergin.] Hayır.');
        }
      },
      {
        id: 'neden', w: 0.5, k: K.neden, c: function (x) {
          if (x.bayrak('i1')) return 'Neden mi? Çünkü o kadar kolaydı ki... Orhan Bey hiç açıp bakmazdı. Bir kez bile.';
          return 'Neden diye bana sormayın, bilmiyorum ki.';
        }
      },
      {
        id: 'yalan', k: K.yalan, c: function (x) {
          if (x.agir() >= 2) return '[Gözlem: Derin bir nefes alıyor.] Bazı şeyleri eksik söylemiş olabilirim. Yalan söylemedim.';
          return 'Yalan söylemiyorum Komiserim.';
        }
      },
      { id: 'avukat', k: K.avukat, c: 'Avukatımı istiyorum. Ama sorun, cevaplayabildiklerimi cevaplarım.' },
      { id: 'mesaj', k: K.mesaj, c: 'Mesaj mı? Orhan Bey bana mesaj atmadı.' },
      { id: 'alibi', w: 1.4, k: K.alibi, c: 'Evdeydim, tek başıma. Bunu kim doğrulayabilir ki? Yalnız yaşıyorum.' }
    ],
    belge: {
      telefon: 'Ha... evet. Unutmuşum. İş için aradı, “yarın erken gel” dedi. [Gözlem: Kâğıda bir an bakıp gözlerini pencereye çeviriyor.]',
      fatura: 'Yedek kart... Evet, çekmecede durur. Ben hiç dokunmadım. Kullanılan bir şey değildi, unutmuşum.',
      kapi: '22.47... Kart-3. [Gözlem: Kâğıdı parmak ucuyla kendinden uzaklaştırıyor.] O kartı herkes alabilir, çekmecenin kilidi yok.',
      cekmece: 'Kılıfta benim izim olması normal, her gün o çekmeceyi açarım. Kartı ben almadım.',
      kasaici: 'zemberek27... [Gözlem: Uzun süre konuşmuyor; nefesi hızlanıyor.] Moda’da kim bilir kaç kişi oturuyor. Avukatımı istiyorum.',
      personel: 'Evet, numaram, adresim. Ne oldu ki?',
      sesli: '“Kızım gibi gördüğüm biri”... [Gözlem: Gözleri doluyor.] Bana öyle derdi. Ama bu hiçbir şey kanıtlamaz.',
      defter: 'Orhan Bey’in defteri. “O tezgâhtan geçmiş”... [Gözlem: Satırı okuduktan sonra defteri kapatıyor.]',
      otopsi: 'Sarı görmek mi... Bilmiyordum. [Gözlem: Raporu okumadan bırakıyor.]',
      ilac: 'Altı tablet kalmış... Ben saymazdım, dedim ya.',
      havan: '[Gözlem: Raporu iki kez okuyor; dudakları kıpırdıyor.] Havanı herkes kullanır. Biber ezeriz onunla.',
      olay: 'Yıkanmış fincan mı? Orhan Bey bazen iki fincan kullanırdı.',
      husnu1: 'Hüsnü Bey “akşam gel” mi dedi? Yanlış duymuştur. Yaşlı adam.',
      kaan2: 'Kutuyu Kaan’dan ben aldım, evet. Orhan Bey’e verdim. Bunda ne var?',
      _: 'Bu belgeyle ilgili söyleyebileceğim bir şey yok.'
    }
  };

  P.husnu = {
    ad: 'Hüsnü',
    agirlar: ['kasaici', 'istanbulkart'],
    anlamadim: [
      'Lafı dolandırmayın Komiser, ne soruyorsunuz?',
      'Bu soruyu anlamadım. Kırk yıllık eczacıyım, açık konuşun.',
      'Efendim? [Gözlem: Kaşlarını kaldırıp bekliyor.]'
    ],
    konular: [
      { id: 'selam', w: 0.6, k: K.selam, c: 'Buyurun Komiser. Kırk yıllık dostumu kaybettim, kısa tutarsanız minnettar olurum.' },
      { id: 'kim', k: K.kim, c: 'Hüsnü Tekin. Otuz sekiz yıl eczacılık yaptım, emekliyim. Saat toplarım. Orhan’la kırk yıllık arkadaşız... arkadaştık.' },
      { id: 'aksam', k: K.aksam.concat(K.cikis), ifade: { id: 'h1a', t: 'Dokuza doğru geldim, dokuz kırk gibi çıktım.' }, c: 'Dokuza doğru geldim, zili çaldım, Orhan açtı. Tavla oynadık, dokuz kırk gibi çıktım. Vapurla karşıya geçtim.' },
      {
        id: 'telefon', k: K.telefon, ifade: { id: 'h1b', t: 'Orhan telefonda “Akşam gel, konuşacağız” dedi.' },
        c: function (x) {
          if (x.goster('telefon') || x.celiski('c1')) return 'Dökümde 21.25 yazıyorsa o arama bu. Kapatmadan önce “Tamam kızım” da dedi, şimdi hatırladım. Orhan’ın kızı yok.';
          return 'Ben oradayken birini aradı. Sesini alçalttı, “Akşam gel, konuşacağız” dedi. Kim olduğunu söylemedi.';
        }
      },
      {
        id: 'ne_dedi', k: k(K.ne_dedi, K.kizim), c: function (x) {
          if (x.goster('telefon') || x.celiski('c1')) return 'Kapatmadan önce “Tamam kızım” dedi. [Gözlem: Bastonunun başını ovuyor.]';
          return '“Akşam gel, konuşacağız.” Başını duydum, gerisini duymadım.';
        }
      },
      { id: 'ihlamur', k: K.ihlamur, c: 'Ben oradayken ıhlamur yoktu. “Sonra” dedi. Biz çay içtik.' },
      { id: 'cay', k: K.cay, c: 'Tavla oynadık, iki çay içtik. Üç oyun aldı benden; keyifsizken bile yenerdi.' },
      { id: 'ilac', k: K.ilac.concat(K.tablet), ifade: { id: 'h1d', t: 'Digoksin dar dozlu bir ilaçtır.' }, c: 'Digoksin dar dozlu bir ilaçtır. Bunu bilmem beni katil yapmaz Komiser. [Gözlem: Parmağını kaldırıyor.]' },
      {
        id: 'saat', k: K.saat, ifade: { id: 'h1c', t: '“O saat artık gerçek değil” dedi, anlamadım.' },
        c: function (x) {
          if (x.goster('kasaici') || x.goster('defter')) return 'Demek o yüzden “gerçek değil” dedi. Saatin içi değiştirilmiş. Kadran aynı kalır, kalbi başkadır.';
          return 'Yine satın almak istedim. Güldü, “O saat artık gerçek değil Hüsnü” dedi. Ne demek istedi, anlamadım.';
        }
      },
      { id: 'zemberek', k: K.zemberek, c: 'İnternetten saat alınmaz Komiser. Orada satılanın yarısı sahtedir.' },
      {
        id: 'para', k: k(K.para, ['senet', 'vade']), c: function (x) {
          if (x.goster('defter') || x.goster('kasaici')) return 'Peki. Senedim vardı, vadesi geçti. Koleksiyon yüzünden borçlandım. [Gözlem: Gözlerini masaya indiriyor.] Orhan erteledi. Ölünce bana bir faydası olmaz; mirasçılar ister.';
          return 'Paramın sizi ilgilendirdiğini sanmıyorum.';
        }
      },
      { id: 'alibi', w: 1.4, k: K.alibi, ifade: { id: 'h1e', t: 'Vapurla Karaköy’e geçtim.' }, c: 'Kadıköy’den vapura bindim. Karaköy’den yürüdüm, Şişhane’den metroya bindim. İstanbulkart dökümünü verdim, kontrol edin.' },
      { id: 'kart', k: k(K.kart, K.anahtar), c: 'Kart mı? Benim kartım yok. Zili çaldım, Orhan açtı. Çıkarken düğmeye bastım, o kadar.' },
      { id: 'orhan', k: K.orhan, c: 'İnatçı, titiz, iyi bir adamdı. Son günlerde dalgındı. Bir şey onu kemiriyordu.' },
      { id: 'defne', w: 2.2, k: K.defne, c: 'Becerikli kız. Orhan ona kızı gibi davranırdı. Tezgâhı neredeyse onun ellerine bırakmıştı.' },
      { id: 'kaan', w: 2.2, k: K.kaan, c: 'Hayırsız. Babasının kapısına para için gelirdi.' },
      { id: 'nermin', w: 2.2, k: K.nermin, c: 'Ayrıldılar ama Orhan onu hâlâ severdi. Nermin gururlu kadındır.' },
      { id: 'miras', k: K.miras, c: 'Mirasla benim ne ilgim olabilir? Bana bir saat bile bırakmamıştır.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Oğluna bakın. Babasından para koparamayan evlat neler yapar, bilirsiniz.' },
      { id: 'katil', k: K.katil, c: 'Kırk yıllık arkadaşımı mı? [Gözlem: Yüzü kızarıyor.] Bunu ciddi soruyorsanız avukatımla konuşursunuz.' },
      { id: 'sabah', k: K.sabah, c: 'Sabah Nermin aradı, haberi o verdi.' },
      { id: 'yalan', k: K.yalan, c: 'Yalan söyleyecek yaşı geçtim Komiser.' },
      { id: 'avukat', k: K.avukat, c: 'Tehditle bir yere varamazsınız. Ama sorun, saklayacak bir şeyim yok.' },
      { id: 'geri', k: K.geri, c: 'Geri dönmedim. Dönsem zili çalardım, kaydı olurdu, değil mi?' },
      { id: 'neden', w: 0.5, k: K.neden, c: 'Nedenini ben de bilmek isterdim.' }
    ],
    belge: {
      istanbulkart: 'Gördüğünüz gibi 22.31’de Şişhane’deydim. Kadıköy’e dönmem için kanatlanmam gerekirdi.',
      kapi: '21.41 benim çıkışım. 22.47’de ben çoktan karşıdaydım. Kart-3 kimin, onu sorun.',
      telefon: '21.25... Evet, ben oradayken yaptığı arama bu. Defne’yi aramış demek. Kapatırken “Tamam kızım” demişti.',
      defter: 'Senet de yazılmış... [Gözlem: Satırı okurken kulakları kızarıyor.] Evet, borcum vardı. “O tezgâhtan geçmiş” satırını da okuyun ama.',
      kasaici: 'Breguet’nin aslı kasadaymış! [Gözlem: Bir an yasını unutmuş gibi.] Benim senedim de orada demek. Ödeyecektim.',
      otopsi: 'Sarı görme. Tek seferde on tablet kadar. Bu kaza değil Komiser.',
      ilac: 'Altı tablet kalmış... [Gözlem: Etiketteki tarihe ve kapaktaki yazıya uzun uzun bakıyor.] Bir ilaç kutusunu elime alınca önce tarihe bakarım, sonra kalanı sayarım. Siz de öyle yapın.',
      havan: 'Havanda ezilmiş... Orhan tabletini hep bütün yutardı.',
      _: 'Bu kâğıdın benimle ne ilgisi olduğunu anlamadım.'
    }
  };

  P.kaan = {
    ad: 'Kaan',
    agirlar: ['ilac', 'kaan2', 'fis'],
    anlamadim: [
      'Ne diyorsun ya? [Gözlem: Gözlerini deviriyor.]',
      'Anlamadım. Düz sor.',
      'Bilmiyorum. Başka?'
    ],
    konular: [
      { id: 'selam', w: 0.6, k: K.selam, c: 'Ne var yine? [Gözlem: Kollarını kavuşturuyor.]' },
      { id: 'kim', k: K.kim, c: 'Kaan. Oğluyum. Arkadaşın oto galerisinde çalışıyorum, ara ara.' },
      { id: 'aksam', k: K.aksam.concat(K.alibi), ifade: { id: 'k1c', t: 'Gece yarısına kadar Lodos Bar’daydım.' }, c: 'Moda’da, Lodos Bar’daydım. Emre, Bora, Selin. Gece yarısına kadar. On bire iki kala ara ödemeyi ben yaptım, kartımla. Masadan kalkmadım bile.' },
      { id: 'telefon', k: K.telefon, ifade: { id: 'k1a', t: 'Sekiz buçukta aradım, borç istedim.' }, c: 'Sekiz buçukta aradım. Para istedim, vermedi. Bağırdık. [Gözlem: Sesi kırılıyor.] Son konuşmamız buydu.' },
      {
        id: 'para', k: K.para, ifade: function (x) { return (x.goster('kaan2') || x.celiski('c4')) ? null : { id: 'k1b', t: 'Borcum önemli değil.' }; },
        c: function (x) {
          if (x.goster('kaan2') || x.celiski('c4') || x.goster('ilac')) return 'Üç yüz kırk bin. Bir tefeciye. Tamam mı? [Gözlem: Bacağı durmadan sallanıyor.] Ama babamı öldürmedim.';
          return 'Önemli değil. Hallederdim.';
        }
      },
      {
        id: 'ilac', k: K.ilac.concat(K.tablet), ifade: function (x) { return (x.goster('ilac') || x.celiski('c4')) ? null : { id: 'k1d', t: 'Babamın ilaçlarına hiç karışmam.' }; },
        c: function (x) {
          if (x.goster('ilac') || x.celiski('c4') || x.goster('kaan2')) return 'Tamam, eczaneden ben aldım. Yirmi şubatta, babam rica etti. Kutu mühürlüydü, açmadım. Dükkâna götürdüm, Defne kapıda elimden aldı, “ben veririm” dedi.';
          return 'Babamın ilaçlarına hiç karışmam. Neyi ne zaman içtiğini bile bilmem.';
        }
      },
      { id: 'kart', k: k(K.kart, K.anahtar), c: 'Kartlı sistem geldiğinden beri kartım olmadı. Zille girerdim, o da ayda bir.' },
      { id: 'defne', w: 2.2, k: k(K.defne, K.kizim), c: 'Babamın gözdesi. Ona “kızım” derdi. Bana hiç demedi. [Gözlem: Dudağını büküyor.] Son iki yılda bir sürü pahalı şey aldı; çırak maaşıyla nasıl, bilmem.' },
      { id: 'husnu', w: 2.2, k: K.husnu, c: 'Babamın havalı arkadaşı. Breguet’ye göz dikmişti, herkes bilir. Babama borcu da vardı.' },
      { id: 'nermin', w: 2.2, k: K.nermin, c: 'Annemle aram iyi. Ona dokunmayın.' },
      { id: 'orhan', k: K.orhan, c: 'Sert adamdı. Ama babamdı. [Gözlem: Başını öne eğiyor, bir süre konuşmuyor.]' },
      { id: 'miras', k: K.miras, ifade: { id: 'k1e', t: 'Dükkân annemle bana kalır.' }, c: 'Dükkân annemle bana kalır herhalde. Sigortadan haberim yok.' },
      { id: 'saat', k: K.saat, c: 'Saatlerden anlamam. Babam bana dokundurmazdı bile.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Hüsnü. Eczacı, ilaçları bilir, babama borçlu. Daha ne istiyorsunuz?' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Babamı mı? [Gözlem: Masaya yumruğunu vuruyor.] Barda dört kişi gördü beni!' },
      {
        id: 'yalan', k: K.yalan, c: function (x) {
          if (x.goster('ilac') || x.celiski('c4')) return 'İlaç meselesinde korktum, o kadar. Başka yalanım yok.';
          return 'Neyi yalan söylemişim? [Gözlem: Gözlerini kaçırıyor.]';
        }
      },
      { id: 'avukat', k: K.avukat, c: 'Bana yıkacaksınız değil mi? Avukat istiyorum o zaman.' },
      { id: 'sabah', k: K.sabah, c: 'Annem aradı sabah. İnanamadım.' },
      { id: 'ihlamur', k: K.ihlamur, c: 'Ihlamuru her gece içerdi, çocukluğumdan beri. Ne olmuş?' },
      { id: 'geri', k: K.geri, c: 'Dükkâna mı? Gitmedim. Barda olduğumu söyledim.' },
      { id: 'neden', w: 0.5, k: K.neden, c: 'Bilmiyorum. Bilsem söylerdim.' }
    ],
    belge: {
      ilac: '[Gözlem: Yüzü kızarıyor.] Tamam. İlaçları ben aldım. Kutu mühürlüydü, açmadım bile. Dükkâna götürdüm, Defne aldı elimden. İlaç deyince korktum, o yüzden öyle dedim.',
      fis: 'İşte. 23.02, benim kartım. Oradaydım.',
      telefon: 'Evet, 20.31, ben. Dört dakika bağırıştık.',
      kapi: 'Benim kartım yok, söyledim. Kart-3 kimin, bana ne soruyorsunuz?',
      _: 'Bunu neden bana gösteriyorsun?'
    }
  };

  P.nermin = {
    ad: 'Nermin',
    agirlar: ['fatura', 'sesli', 'nermin2'],
    anlamadim: [
      'Sorunuzu anlayamadım Komiser Bey.',
      'Lütfen daha açık sorun.',
      '[Gözlem: Mendilini katlıyor, cevap vermeden bekliyor.]'
    ],
    konular: [
      { id: 'selam', w: 0.6, k: K.selam, c: 'Hoş geldiniz. Oturun lütfen.' },
      { id: 'kim', k: K.kim, c: 'Nermin Kalkan. Emekli edebiyat öğretmeniyim. Orhan’ın eşiyim. Eşiydim.' },
      { id: 'orhan', k: K.orhan, ifade: { id: 'n1a', t: 'Ayrı yaşıyoruz ama kavgalı değildik.' }, c: 'İki yıldır ayrıyız ama boşanmadık. Kırk yılın alışkanlığı kolay bitmiyor. [Gözlem: “Ayrıyız” derken şimdiki zamanı kullanıyor.]' },
      { id: 'aksam', k: K.aksam.concat(K.alibi), ifade: { id: 'n1c', t: 'Bostancı’da kız kardeşimdeydim.' }, c: 'Bostancı’da, kız kardeşim Gülten’deydim. Orada yattım. Gülten söyler.' },
      {
        id: 'mesaj', k: K.mesaj.concat(K.telefon),
        ifade: function (x) { return (x.goster('sesli') || x.celiski('c3')) ? null : { id: 'n1b', t: 'Mesajı dinlemedim.' }; },
        c: function (x) {
          if (x.goster('sesli') || x.celiski('c3')) {
            x.isaretle('mesaj');
            return 'Dinledim. Sabah. [Gözlem: Mendili masaya bırakıyor.] Biri onu yıllardır soyuyormuş. “Kızım gibi gördüğüm biri” diyor. O akşam yüzüne söyleyecekmiş.';
          }
          return 'Aradığını gördüm, açamadım. Mesajı sabah dinleyecektim, sonra haber geldi. [Gözlem: “Mesaj” derken sesi titriyor.]';
        }
      },
      {
        id: 'kizim', k: K.kizim, c: function (x) {
          if (!x.bayrak('mesaj')) return 'Kimden bahsettiğinizi anlamadım.';
          return 'Orhan’ın kızı yok Komiser Bey. “Kızım” dediği tek kişi... [Gözlem: Uzun bir sessizlik.] O çocuk böyle bir şey yapmaz.';
        }
      },
      {
        id: 'anahtar', k: K.anahtar.concat(K.kart), ifade: function (x) { return (x.goster('fatura') || x.celiski('c3')) ? null : { id: 'n1d', t: 'Anahtarım hâlâ bende, istediğim zaman girerim.' }; },
        c: function (x) {
          if (x.goster('fatura') || x.celiski('c3')) return 'Haklısınız. O kilit yıllar önce söküldü. Gururdan söyledim, o dükkân hâlâ benimmiş gibi.';
          return 'Anahtarım hâlâ bende, istediğim zaman girerim. Orhan o kilidi kırk yıldır değiştirmedi.';
        }
      },
      { id: 'miras', k: K.miras.concat(K.para), ifade: { id: 'n1e', t: 'Sigorta yirmi yıl önce yapıldı, unutmuştum.' }, c: 'Sigorta yirmi yıl önce yapıldı, unutmuştum bile. Paraya ihtiyacım yok; maaşım da evim de var.' },
      { id: 'kaan', w: 2.2, k: K.kaan, c: 'Oğlumun borçları var, biliyorum. Ama o babasına el kaldırmaz.' },
      { id: 'husnu', w: 2.2, k: K.husnu, c: 'Orhan’ın en eski dostu. Biraz gösterişçidir. Orhan’a borcu vardı, Orhan söylemişti.' },
      {
        id: 'defne', w: 2.2, k: K.defne, c: function (x) {
          if (x.bayrak('mesaj')) return 'Ona inanmak istiyorum. [Gözlem: Sesi kısılıyor.] Kızım gibi bilirim onu.';
          return 'İyi bir kızdır, severim onu. Orhan da çok severdi.';
        }
      },
      { id: 'sence', w: 0.9, k: K.sence, c: function (x) { return x.bayrak('mesaj') ? 'Söyletmeyin bana. [Gözlem: Mendili parmaklarına doluyor.]' : 'Bilmiyorum Komiser Bey. Orhan’ın düşmanı yoktu.'; } },
      { id: 'katil', k: K.katil, c: 'Orhan’ı ben mi? [Gözlem: Hafifçe gülümsüyor, gözleri ıslak.] Kırk yıl dayandım, şimdi mi?' },
      { id: 'sabah', k: K.sabah, c: 'Sabah Defne aradı. Sesi titriyordu. Hemen Kaan’ı aradım.' },
      { id: 'saat', k: K.saat, c: 'Saatler Orhan’ın her şeyiydi. Breguet’yi bana bile tutturmazdı.' },
      {
        id: 'yalan', k: K.yalan, c: function (x) {
          if (x.bayrak('mesaj')) return 'Size her şeyi anlattım artık.';
          return '[Gözlem: Mendili parmaklarına doluyor.] Bazı şeyleri söylemek kolay değil Komiser Bey.';
        }
      },
      { id: 'avukat', k: K.avukat, c: 'Bana bu tonla konuşmayın lütfen. Sorun, cevap vereyim.' },
      { id: 'ihlamur', k: K.ihlamur, c: 'Kırk yıl her gece ıhlamur. Ben de onun yüzünden alıştım.' },
      { id: 'neden', w: 0.5, k: K.neden, c: 'Bunun cevabını ben de arıyorum.' }
    ],
    belge: {
      fatura: 'Haklısınız. O kilit söküldü, anahtarım hiçbir kapıyı açmıyor. Gururdan söyledim.',
      sesli: function (x) {
        x.isaretle('mesaj');
        return '[Gözlem: Kâğıdı okurken dudakları kıpırdıyor.] Evet. Bunu dinledim. Size vermek istemedim, çünkü birinden bahsediyor ve ben o çocuğu severim.';
      },
      telefon: '22.10, evet. Açmadım. Keşke açsaydım.',
      _: 'Bu kâğıt bana bir şey söylemiyor Komiser Bey.'
    }
  };

  /* ---------- Sohbet: devam soruları, gündelik konuşma, serbest cevaplar ---------- */
  P.defne.devam = {
    aksam: 'Başka bir şey yok ki. Dizi izledim, uyudum. [Gözlem: Gözlerini kırpmadan bakıyor.] Sıradan bir akşamdı.',
    telefon: function (x) { return x.goster('telefon') || x.celiski('c1') ? 'Kısa bir iş konuşmasıydı. Gerçekten.' : 'Konuşmadık diyorum Komiserim.'; },
    kart: 'Kartlarla ilgili bildiğim bu kadar.',
    ihlamur: true,
    saat: 'Mekanizmalardan Orhan Bey sorumluydu. Ben sadece yardım ederdim. [Gözlem: Sağ başparmağı yine nasırında.]',
    orhan: 'Bana zanaatı o öğretti. Sabrı, el titremesini durdurmayı... [Gözlem: Sesi titriyor.]',
    katil: true, neden: true, zemberek: true, para: true, geri: true
  };
  P.defne.devamYok = ['Söyleyecek başka bir şeyim yok.', 'Bildiğim bu kadar Komiserim.'];
  P.defne.sohbet = {
    tesekkur: 'Rica ederim. [Gözlem: Omuzları bir an gevşiyor.]',
    bassagligi: 'Sağ olun. Hâlâ inanamıyorum. Her sabah kapıyı açınca onu tezgâhta göreceğim sanıyorum.',
    hakaret: 'Bana böyle konuşmanıza gerek yok Komiserim. [Gözlem: Çenesi geriliyor.]',
    ozur: 'Önemli değil.',
    nasilsin: 'Uyuyamıyorum. Gözümü kapatınca o sabahı görüyorum.',
    veda: 'İyi günler Komiserim.'
  };
  P.defne.serbest = [
    'Bilmiyorum Komiserim. Ben saatlerden anlarım, insanlardan pek değil.',
    'Bunu bilemem. Bana dükkânla, o akşamla ilgili sorun.',
    '[Gözlem: Bir an düşünüyor.] Ne cevap vermemi beklediğinizi anlamadım.'
  ];

  P.husnu.devam = {
    telefon: 'Başka bir şey duymadım. Sesini alçaltmıştı.',
    ne_dedi: 'Başka bir şey duymadım.',
    saat: 'Bir saat “gerçek değil” ise içi değişmiş demektir. Kadranı, kasası aynı kalır; kalbi başkadır. Bunu yapabilecek el, o saati çok iyi tanıyan bir el olmalı.',
    ilac: 'Ezilip bir içeceğe katılırsa acısı belli olur. Ama ıhlamur gibi buruk bir şeyde... fark etmeyebilirsiniz.',
    para: true,
    aksam: 'Vapurda yalnızdım. Karaköy’de bir simit aldım, o kadar.',
    orhan: 'Son haftalarda dükkânda geç saatlere kalıyordu. Saatleri tek tek açıp bakıyordu. Neden, bana söylemedi.',
    defne: 'Orhan onu atölyede yalnız bırakırdı. Kartı, kasayı, her şeyi ona emanet ederdi.'
  };
  P.husnu.devamYok = ['Bildiğim bu kadar Komiser.', 'Başka ne diyeyim? Sorunuzu sorun.'];
  P.husnu.sohbet = {
    tesekkur: 'Rica ederim. Nezaket kaybolan bir sanat.',
    bassagligi: 'Sağ olun. Kırk yıl... Tavlada son zarı o attı.',
    hakaret: 'Terbiyenizi takının Komiser. Ben bu memlekete otuz sekiz yıl ilaç sattım.',
    ozur: 'Kabul edildi.',
    nasilsin: 'Yaşlı bir adam nasıl olursa öyle.',
    veda: 'Allah’a emanet.'
  };
  P.husnu.serbest = [
    'Bu soruya cevabım yok Komiser. Orhan’ı, saatleri, o akşamı sorun.',
    'Lafı dolandırmayın, ne öğrenmek istiyorsunuz?',
    '[Gözlem: Bastonuna dayanıp bekliyor.] Sizi dinliyorum.'
  ];

  P.kaan.devam = {
    aksam: 'Selin doğrular, Bora da. Emre sarhoştu ama o da hatırlar.',
    telefon: 'Son lafı “bir daha arama” oldu. [Gözlem: Gözleri doluyor.]',
    para: true,
    defne: 'Ne bileyim. Bir saat, bir telefon. Gözüme battı, o kadar.',
    ilac: function (x) { return (x.goster('ilac') || x.celiski('c4')) ? 'Kutuyu kapıda verdim, içeri bile girmedim.' : 'Karışmam dedim ya.'; },
    katil: 'Bana yıkmaya çalışmayın. Barda dört kişi vardı.',
    orhan: 'Bir kere bile “aferin” demedi bana. Ama yine de... babamdı.'
  };
  P.kaan.devamYok = ['Başka bir şey bilmiyorum.', 'Bu kadar işte.'];
  P.kaan.sohbet = {
    tesekkur: 'Ne teşekkürü.',
    bassagligi: '[Gözlem: Başını öne eğiyor.] ...Sağ ol.',
    hakaret: 'Sensin o! [Gözlem: Ayağa kalkıp tekrar oturuyor.]',
    ozur: 'Neyse.',
    nasilsin: 'Nasıl olayım? Babam öldü, herkes bana bakıyor.',
    veda: 'Gidebilir miyim artık?'
  };
  P.kaan.serbest = [
    'Ne alaka? Babamı soracaksan sor.',
    'Bilmiyorum. Başka?',
    '[Gözlem: Telefonuna bakıyor, sonra cebine koyuyor.] Bunu neden soruyorsun?'
  ];

  P.nermin.devam = {
    mesaj: true,
    kizim: true,
    orhan: 'Gururluydu. Benim gibi. Belki de bu yüzden ayrıldık.',
    aksam: 'Gülten’le çay içtik, erkenden yattık. Telefon çaldığında yanımdaydı.',
    defne: function (x) { return x.bayrak('mesaj') ? 'Bir şey yaptıysa bile... [Gözlem: Cümlesini bitirmiyor.]' : 'Orhan onu kızı gibi severdi.'; },
    miras: 'Benim istediğim para değil Komiser Bey. Kırk yılın hesabını kimse ödeyemez.'
  };
  P.nermin.devamYok = ['Size söyleyebileceklerim bunlar.', 'Başka bir şey bilmiyorum.'];
  P.nermin.sohbet = {
    tesekkur: 'Ben teşekkür ederim.',
    bassagligi: 'Sağ olun. Kırk yıl kolay değil.',
    hakaret: 'Sesinizi yükseltmeyin, lütfen.',
    ozur: 'Önemli değil, anlıyorum. Zor bir iş yapıyorsunuz.',
    nasilsin: 'Ayaktayım. Bu da bir şey.',
    veda: 'Güle güle.'
  };
  P.nermin.serbest = [
    'Bunu bilemem Komiser Bey. Orhan’la, o geceyle ilgili sorun.',
    '[Gözlem: Mendilini katlıyor.] Sorunuzu anlayamadım.',
    'Bu konuda size yardımcı olamam.'
  ];

  S.ornekEkle('son-kurma', {
    _: [
      { baslik: 'Dükkân', sorular: ['Dükkâna nasıl girilir?', 'Orhan Bey nasıl biriydi?', { q: 'Kart-3 kimdeydi?', gerek: { okundu: 'kapi' } }] },
      { baslik: 'İlaç ve ıhlamur', sorular: ['Orhan Bey ilaçlarını nasıl kullanırdı?', { q: 'Kutuyu eczaneden kim aldı?', gerek: { okundu: 'ilac' } }, { q: 'Havanı en son kim kullandı?', gerek: { belge: 'havan' } }] }
    ],
    defne: [{ baslik: 'Defne', sorular: ['Akşam dükkândan kaçta çıktın?', 'Orhan Bey seni aradı mı?', { q: 'Telefonda tam olarak ne dedi?', gerek: { okundu: 'telefon' } }, { q: 'zemberek27 kim?', gerek: { belge: 'kasaici' } }] }],
    husnu: [{ baslik: 'Hüsnü', sorular: ['O akşam atölyede ne yaptınız?', 'Breguet’yi neden istiyordunuz?', { q: 'Senedin vadesi ne zaman doldu?', gerek: { okundu: 'defter' } }] }],
    kaan: [{ baslik: 'Kaan', sorular: ['Babanla en son ne konuştun?', 'O gece neredeydin?', { q: 'İlaç kutusunu kime verdin?', gerek: { celiski: 'c4' } }] }],
    nermin: [{ baslik: 'Nermin', sorular: ['Orhan Bey’le aranız nasıldı?', 'O gece neredeydiniz?', { q: 'Sesli mesajda ne vardı?', gerek: { belge: 'sesli' } }] }]
  });
  Object.keys(P).forEach(function (id) { S.ekle(id, P[id]); });
})();
