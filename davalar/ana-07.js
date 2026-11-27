/* Dosya: ana-07 (Karanfil 07, Terfi). Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'ana-07', ana: 7, zorluk: 2,
    no: 'Karanfil 07', tarih: '14 Nisan 2026',
    baslik: 'Terfi',
    yer: 'Arşiv, bodrum kat, İstanbul',
    brifing: [
      'Savcı Aral dün iç soruşturma açtı ve benim ifademi alma işini sana verdi: kendi amirini sorgulayacaksın. İtiraz etmedim, edemezdim de. Soru üç tane: 1987’deki zarf, 1994 gecesi ve terfim. Belgeler hazır; ben hazır değilim.',
      'Hayri çayı şekersiz getirdi, bardağın dibinde her zamanki karanfil tanesi. “Allah kolaylık versin, Komiserim” dedi, kalemleri hizalayıp çıktı. Bu binada beni her sabah çayla bekleyen tek adam o.',
      'Yalan söyleyeceğimi biliyorsun; ben de biliyorum. Sana yalnız şunu söyleyeyim: kâğıt, söylendikten sonra yalan söylemez. Bu benim son brifingim olabilir; sonrasını Savcı yazar.'
    ],
    supheliler: [
      { id: 'bal', ad: 'Tahsin Bal', rol: '64, komiser; birim amiri. Bu dosyada sorgulanan.' },
      { id: 'ana7-hastane', ad: 'Nalan Karasu', rol: '64, emekli hemşire; 1994’te Beyoğlu Devlet Hastanesi acil servisinde nöbetçiydi.' },
      { id: 'muzeyyen', ad: 'Müzeyyen Öz', rol: '72, emekli arşiv şefi; 1987’de arşivde on bir yıllık bir memurdu.' },
      { id: 'hayri', ad: 'Hayri Kalın', rol: '64, arşiv memuru. Tanık; delil defterini bulan, Bal’ın çayını getiren.' }
    ],
    belgeler: [
      {
        id: 'b7-emir', grup: 'Savcılık', tur: 'rapor', ad: 'Savcılık görevlendirme yazısı',
        alanlar: [['Tarih', '13 Nisan 2026'], ['Yazan', 'Savcı Ferda Aral'], ['Konu', 'Kom. Tahsin Bal hakkında iç soruşturma: ifade alma']],
        metin: [
          'Mavi Zarf (Dosya 1987/1103) ve Kristal Pasajı (Dosya 1994/0512) dosyalarında aynı soyadı taşıyan iki imza bulunmaktadır. Kom. Tahsin Bal’ın ifadesi üç konuda alınacaktır: 1987 delil kutusu, 12 Mayıs 1994 gecesi ve hizmet sicilindeki terfi durumu.',
          'İfade, birimin yeni üyesi tarafından alınacaktır. Tutanak yalnız belgelere dayanır; sorgu sırasında amirlik sıfatı uygulanmaz.',
          'Arşiv memuru Hayri Kalın, delil defterini bulduğu için tanık olarak çağrılmıştır. Müzeyyen Öz ile Nalan Karasu’nun ifadeleri de dosyaya girecektir.'
        ]
      },
      {
        id: 'b7-aralnot', grup: 'Savcılık', tur: 'rapor', ad: 'Savcı Aral’ın not kâğıdı: “T. Bal” sorusu',
        alanlar: [['Tarih', '13 Nisan 2026'], ['Yazan', 'Savcı Ferda Aral'], ['Konu', '1987’de emniyette iki Bal']],
        metin: [
          'Haldun Sezer’in listesindeki beşinci satır “T. Bal (Emniyet)”. 1987’de emniyette iki Bal vardı: Şube Müdür V. Turgut Bal ve Kom. Mua. Tahsin Bal. Defter her ikisine de uyar.',
          'Delil teslim defteri her iki adı da aynı akşam, aynı kutunun başında gösteriyor. Soru: zarfa kim, ne zaman, neden dokundu? Tahsin Bal’ın bu konudaki ifadesi yalnız belgeyle sınanacaktır.'
        ]
      },
      {
        id: 'b7-tutanak94', grup: 'Kayıtlar', tur: 'rapor', ad: 'Kristal Pasajı olay yeri tutanağı (Ek-1, 12 Mayıs 1994)',
        alanlar: [['Tarih', '12 Mayıs 1994, 04.30'], ['Yer', 'Kristal Pasajı, Beyoğlu'], ['Düzenleyen', 'Kom. Mua. Tahsin Bal'], ['Onay', 'Şube Müdür V. Kom. Turgut Bal']],
        metin: [
          'Pasaj 12 Mayıs 1994 Perşembe günü saat 01.40 sularında yanmaya başlamıştır. İtfaiye 01.53’te gelmiş, yangın 04.10’da söndürülmüştür.',
          'KARAR: Elektrik kontağı. Kasıt şüphesi görülmemiştir. Tutanağı düzenleyen: Kom. Mua. Tahsin Bal. Onay: Şube Müdür V. Kom. Turgut Bal.'
        ]
      },
      {
        id: 'b7-imha', grup: 'Kayıtlar', tur: 'tablo', ad: 'Arşiv imha listesi (2025 revizyonu): delil defterleri',
        aciklama: 'Arşivin 2025 imha listesinden delil defteri satırları. Son sütun, raf taraması sırasında arşiv memurunun düştüğü nottur.',
        sutunlar: ['Defter', 'Dönem', 'Durum', 'Not'],
        satirlar: [
          ['Delil teslim defteri, cilt 1', '1984-1985', 'İmha edildi (2019)', '—'],
          ['Delil teslim defteri, cilt 3', '1987', 'İmha listesinde, bekliyor', 'H. Kalın: raf tarandı; cilt sağlam, içinde kutu kayıtları okunuyor; saklanması uygun.'],
          ['Delil teslim defteri, cilt 4', '1988-1989', 'İmha edildi (2019)', '—']
        ]
      },
      {
        id: 'b7-delil', grup: 'Kayıtlar', tur: 'tablo', ad: 'Delil kutusu teslim defteri: 1987/1103-2 (4 Kasım 1987)',
        aciklama: 'Arşivin 1987 delil teslim defteri, imha rafındaki bir cildin içinden. Sütunlar: tarih ve saat, teslim eden, teslim alan, içerik, not.',
        sutunlar: ['Tarih', 'Teslim eden', 'Teslim alan', 'İçerik', 'Not'],
        satirlar: [
          ['4 Kasım 1987, 16.40', 'Kom. Mua. T. Bal', 'M. Öz', 'Pano kâğıtları: İSKİ faturası, PTT faturası, çocuk resmi, matbaa saat listesi, gazete kupürü', 'Kutu açıldı, içerik sayıldı.'],
          ['4 Kasım 1987, 16.40', 'Kom. Mua. T. Bal', 'M. Öz', 'TEK elektrik faturası (zarf içinde), açılmış, yeniden yapıştırılmış', 'Zarf fatura gibi katlanmış. Kayıt eden: Kom. Mua. T. Bal.'],
          ['4 Kasım 1987, 17.30', 'Şube Müdür V. T. Bal', 'M. Öz', '—', 'Mühür emri: “Kimse açmayacak, kimse bakmayacak.” Mühür aynı akşam vuruldu. Mühürleme tanığı: Kom. R. Ateşli.']
        ]
      },
      {
        id: 'b7-acil', grup: 'Kayıtlar', tur: 'tablo', ad: 'Beyoğlu Devlet Hastanesi acil servis giriş defteri: 12 Mayıs 1994 (seçili satırlar)',
        aciklama: 'Acil servisin gece defterinden, 12 Mayıs 1994 geceye ait dört satır. Kaydı tutan: Hemşire N. Karasu. Bilinci kapalı gelenlerin adı çoğu kez baş harfle yazılmıştır.',
        sutunlar: ['Giriş', 'Hasta', 'Yaş', 'Tanı', 'Getiren', 'Not'],
        satirlar: [
          ['00.35', 'A. T.', '27', 'Araç kazası, çene kırığı', '112 ambulans', 'Ameliyata alındı.'],
          ['02.40', 'Tahsin Bal', '32', 'Sol el ikinci derece yanık; duman maruziyeti', 'İtfaiye', 'Pansuman; 03.25’te kendi isteğiyle taburcu oldu.'],
          ['02.40', 'H. K.', '—', 'Duman zehirlenmesi; bilinç kapalı', 'Aynı ekipten (itfaiye)', 'Yaş yazılmamış (kimliği yok). Yoğun gözlem; 13 Mayıs’ta taburcu.'],
          ['03.10', 'M. Ç.', '55', 'Kalp ritim bozukluğu', 'Yakını', 'Yatırıldı.'],
          ['—', 'Nöbet imzası', '—', 'Kaydı tutan: Hemşire N. Karasu', '—', 'Gece nöbeti 20.00-08.00.']
        ]
      },
      {
        id: 'b7-sirala', grup: 'Sicil', tur: 'bulmaca', tip: 'sirala', ad: 'Hizmet sicilinin karışmış sayfaları',
        aciklama: 'Personel Dairesi, Kom. Tahsin Bal’ın hizmet sicil dosyasını gönderirken sayfaları karıştırmış. Her sayfanın üst köşesinde olay ya da dosya yazılı. Hepsini tarih sırasına diz; sicil ancak sıra bozulmadan okunabiliyor.',
        kartlar: [
          { id: 'a', t: 'Mavi Zarf olay yeri tutanağı: Kom. Mua. T. Bal', alt: '4 Kasım 1987, 07.30' },
          { id: 'b', t: 'Delil defteri: zarf “açılmış, yeniden yapıştırılmış”', alt: '4 Kasım 1987, 16.40' },
          { id: 'c', t: 'Disiplin kaydı: amirine itaatsizlik', alt: '4 Aralık 1987' },
          { id: 'd', t: 'Kristal Pasajı: olay yeri tutanağı ve acil kaydı', alt: '12 Mayıs 1994' },
          { id: 'e', t: 'Şube Müdür V. Turgut Bal’ın ölümü', alt: '2 Mart 1995' },
          { id: 'f', t: 'Ayna Odası olay yeri tutanağı: Kom. Yrd. T. Bal', alt: 'Dosya 1998/0606, 7 Haziran 1998' },
          { id: 'g', t: 'Yardımsever Tanık olay yeri tutanağı: Kom. Yrd. T. Bal', alt: 'Dosya 2005/0321, 21 Mart 2005' },
          { id: 'h', t: 'Komiserliğe terfi; disiplin kaydı sicilden silindi', alt: 'Haziran 2006' },
          { id: 'i', t: 'Arşiv İnceleme Birimi kuruldu; Bal amir', alt: 'Eylül 2025' }
        ],
        dogru: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'],
        acar: ['b7-sicil'],
        basari: 'Sayfalar sırayla dizildi: Mavi Zarf’tan tam otuz bir gün sonraki sayfa bir disiplin kaydı. Hizmet sicili okunabilir hâle geldi.'
      },
      {
        id: 'b7-sicil', grup: 'Sicil', tur: 'tablo', ad: 'Hizmet sicili özeti: Tahsin Bal', kilitli: true,
        aciklama: 'Personel Dairesi sicil özeti. Rütbe: Komiser Yardımcısı (1987 öncesi kayıtlarda “Komiser Muavini” olarak geçer).',
        sutunlar: ['Tarih', 'Kayıt', 'Karar ya da not'],
        satirlar: [
          ['1984', 'Polis Koleji mezuniyeti; Cinayet Büro’ya atama', '—'],
          ['3-4 Kasım 1987', 'Mavi Zarf (1987/1103) olay yeri ve delil teslimi', 'Tutanağı düzenleyen: Kom. Mua. T. Bal.'],
          ['4 Aralık 1987', 'Disiplin: amirine itaatsizlik. Amiri: Şube Müdür V. T. Bal', 'Ceza: terfi listesinden çıkarma. Yıllık terfi: ertelendi.'],
          ['1988-1993', 'Yıllık terfi değerlendirmesi', 'Her yıl: “Disiplin kaydı açık; ertelendi.”'],
          ['12 Mayıs 1994', 'Kristal Pasajı (1994/0512) olay yeri tutanağı', 'Terfi değerlendirmesi: ertelendi.'],
          ['1995-2005', 'Yıllık terfi değerlendirmesi', 'Disiplin kaydı silinmedi; her yıl ertelendi.'],
          ['Haziran 2006', 'Sicil amiri değişti', 'Disiplin kaydı silindi; komiserliğe terfi.']
        ]
      },
      {
        id: 'b7-bal1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Tahsin Bal', kisi: 'Bal',
        satirlar: [
          { k: 'C', id: 'ba1a', t: '1987’de o zarfı görmedim. Mavi Zarf dosyasındaki zarfın hiçbir ayrıntısı bende yoktur.' },
          { k: 'C', id: 'ba1b', t: 'Yangın gecesi evdeydim. Sabaha karşı beni aradılar, pasaja gittim; tutanağı ben yazdım.' },
          { k: 'C', id: 'ba1c', t: 'Terfimin donmasının bir sebebi yok. Sıra gelmedi, o kadar.' },
          { k: 'G', t: 'Sol elinin üstündeki yanık izini sağ başparmağıyla ovuyor.' }
        ]
      },
      {
        id: 'b7-muz1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Müzeyyen Öz (1)', kisi: 'Müzeyyen',
        satirlar: [
          { k: 'C', id: 'mu1a', t: 'O yıllarda delil kutularının teslim defteri tutulmazdı; kutu kapanır, rafa giderdi.' },
          { k: 'C', id: 'mu1b', t: '1987’de arşivde memurdum; hangi kutuyu kim getirdi, otuz dokuz yıl sonra hatırlamam.' },
          { k: 'C', id: 'mu1c', t: 'Turgut Bey bir kez bana sert konuşmuştu; kutuyla değil, zimmetle ilgiliydi. Başka hatıram yok.' },
          { k: 'G', t: 'Çantasını dizinin üstünde sıkıca tutuyor.' }
        ]
      },
      {
        id: 'b7-muz2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Müzeyyen Öz (2)', kisi: 'Müzeyyen', kilitli: true,
        satirlar: [
          { k: 'C', id: 'mu2a', t: 'O gün kutuyu ben teslim aldım. Defteri kendi elimle doldurdum: zarf açılmış, yeniden yapıştırılmış. Bal Bey o zaman çok gençti; elleri titriyordu.' },
          { k: 'C', id: 'mu2b', t: 'Beş buçukta Turgut Bey geldi, “Kimse açmayacak, kimse bakmayacak” dedi; yanında Rauf Ateşli vardı. Mühürlerken bana “o satırı sil” dedi. Silmedim.' },
          { k: 'C', id: 'mu2c', t: 'Defteri imha rafına koydular; silmediğimi otuz dokuz yıl kimseye söylemedim. Korkaktım.' }
        ]
      },
      {
        id: 'b7-hemsire1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Nalan Karasu (1)', kisi: 'Nalan',
        satirlar: [
          { k: 'C', id: 'he1a', t: 'O gece nöbette değildim; kayıtlarda adım varsa başkası yazmıştır.' },
          { k: 'C', id: 'he1b', t: 'Otuz iki yıl önceki yaralıların hiçbirini hatırlamam; yüzlerce hasta geçti.' },
          { k: 'C', id: 'he1c', t: 'Kayıtta “itfaiye getirdi” yazıyorsa itfaiye getirmiştir.' },
          { k: 'G', t: 'Çantasının sapını iki eliyle sıkıyor.' }
        ]
      },
      {
        id: 'b7-hemsire2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Nalan Karasu (2)', kisi: 'Nalan', kilitli: true,
        satirlar: [
          { k: 'C', id: 'he2a', t: 'Nöbetteydim. Söylemedim, çünkü o gece bir amir bana ne yazacağımı söyledi; otuz iki yıl bunu yutkunarak taşıdım.' },
          { k: 'C', id: 'he2b', t: 'Komiser yaralıydı, eli yanıktı; sedyede oturup yanındaki gence bakıyor, “Önce onu bak” diyordu. Gencin bilinci kapalıydı, kâğıttan adını okuyamadım; “H. K.” yazdım.' },
          { k: 'C', id: 'he2c', t: 'Komiser 03.25’te kendi isteğiyle çıktı; kapıdan dönüp bir daha “Önce onu bak” dedi. “İtfaiye getirdi yazın” diyen bir amirdi, sabaha doğru geldi; ben yazdım.' }
        ]
      },
      {
        id: 'b7-hayri1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Hayri Kalın', kisi: 'Hayri',
        satirlar: [
          { k: 'C', id: 'hy1a', t: 'Komiserimin çayını sekiz buçukta getiririm, şekersiz. Bu sabah da getirdim.' },
          { k: 'C', id: 'hy1b', t: '1987 delil defterini imha rafında ben buldum; imha listesine alınmış ama imha edilmemişti. Savcı Hanım’a ben bildirdim.' },
          { k: 'C', id: 'hy1c', t: 'Komiserimin sol eli 12 Mayıs günleri ağrır; elini ovuşturur, çay bile içmez. Yıllardır bilirim.' },
          { k: 'G', t: 'Sol elindeki beyaz pamuk eldivenle çay tepsisini tutuyor.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'b7-c1', ifade: 'ba1a', kanit: 'b7-delil', satir: 'r1', acar: [], sonuc: 'Bal 1987’de o zarfı görmediğini söylemişti; teslim defterine göre 4 Kasım 1987’de kutuyu “Kom. Mua. T. Bal” kendisi teslim etmiş, zarf “açılmış, yeniden yapıştırılmış” olarak kaydedilmiş, kaydı yine o yazdırmış.' },
      { id: 'b7-c2', ifade: 'mu1a', kanit: 'b7-delil', satir: 'r0', acar: ['b7-muz2'], sonuc: 'Müzeyyen o yıllarda delil kutularının teslim defteri tutulmadığını söylemişti; defter var ve “teslim alan” sütununda onun adı yazıyor. Müzeyyen yeniden ifade verdi.' },
      { id: 'b7-c3', ifade: 'ba1b', kanit: 'b7-acil', satir: 'r1', acar: [], sonuc: 'Bal yangın gecesi evde olduğunu söylemişti; acil servis defterinde “Tahsin Bal, 32, sol el ikinci derece yanık” 02.40’ta itfaiyeyle getirilmiş, 03.25’te taburcu olmuş.' },
      { id: 'b7-c4', ifade: 'he1a', kanit: 'b7-acil', satir: 'r4', acar: ['b7-hemsire2'], sonuc: 'Nalan o gece nöbette olmadığını söylemişti; defterde “Kaydı tutan: Hemşire N. Karasu” yazıyor. Nalan yeniden ifade verdi.' },
      { id: 'b7-c5', ifade: 'ba1c', kanit: 'b7-sicil', satir: ['r2', 'r3'], acar: [], sonuc: 'Bal terfisinin donmasının bir sebebi olmadığını söylemişti; sicilde 4 Aralık 1987’de, yani Mavi Zarf’tan bir ay sonra, “amirine itaatsizlik” cezası ve her yıl “disiplin kaydı açık; ertelendi” notu var.' }
    ],
    rapor: {
      sorular: [
        {
          id: 'zarf', soru: 'Bal 1987’de Mavi Zarf’ı gördü mü?',
          secenekler: [
            { id: 'acti', t: 'Gördü ve açtı; kutuya teslim ederken zarf açılmış, yeniden yapıştırılmıştı.' },
            { id: 'acmadi', t: 'Gördü ama açmadı; zarfı mühürlü hâliyle arşive teslim etti.' },
            { id: 'gormedi', t: 'Görmedi; kutuyu yalnız babası mühürledi, ona hiç gösterilmedi.' },
            { id: 'kayitsiz', t: 'Gördü ama kayda geçirmedi; delil defterine hiçbir satır yazdırmadı.' }
          ],
          dogru: 'acti',
          ret: 'Savcı: “Teslim defterinde zarfın durumu nasıl yazılmış, kaydı kim yazdırmış? Aynı akşam aynı kutuya üç ayrı kişi dokunmuş; hangisini inkâr ediyor?”'
        },
        {
          id: 'gece', soru: '12 Mayıs 1994 gecesi Bal neredeydi?',
          secenekler: [
            { id: 'pasaj', t: 'Pasajın içindeydi; yanık yaralanmasıyla 02.40’ta hastaneye getirildi.' },
            { id: 'ev', t: 'Evindeydi; sabaha karşı çağrılınca pasaja gitti.' },
            { id: 'sube', t: 'Şubede nöbetteydi; yangın haberi geldikten sonra pasaja ulaştı.' },
            { id: 'hastane', t: 'Hastanedeydi; yaralı bir yakınını ziyaret ediyordu.' }
          ],
          dogru: 'pasaj',
          ret: 'Savcı: “İfadede “evdeydim” yazıyor. Acil servis defterindeki ilk satırlara bir daha bakın: kim, kaçta, nasıl getirilmiş?”'
        },
        {
          id: 'terfi', soru: 'Bal’ın terfisi neden dondu?',
          secenekler: [
            { id: 'disiplin', t: '4 Aralık 1987’de verilen “amirine itaatsizlik” cezası onu yıllarca terfi listesinden düşürdü.' },
            { id: 'puan', t: 'Hizmet puanı düşüktü; tutanaklarında sık sık yazım ve saat hataları vardı.' },
            { id: 'kontenjan', t: 'Rütbe kontenjanı hep doluydu; sırası bir türlü gelmedi, kimse itiraz etmedi.' },
            { id: 'unutuldu', t: 'Sicil amirleri sık değişti; dosyası bir çekmecede unutuldu, kimse hatırlatmadı.' }
          ],
          dogru: 'disiplin',
          ret: 'Savcı: “Hizmet sicilindeki tarihleri sıraya dizin. Mavi Zarf’tan sonraki ilk kayıt ne, kimin imzasıyla verilmiş?”'
        }
      ],
      kanit: {
        anahtar: ['b7-delil', 'b7-acil', 'b7-sicil', 'b7-muz2', 'b7-hemsire2', 'b7-hayri1', 'b7-bal1', 'b7-emir'],
        agirlar: ['b7-sicil', 'b7-muz2', 'b7-hemsire2', 'b7-delil', 'b7-acil'],
        agir: 2
      },
      ekSorular: [
        {
          soru: 'Müzeyyen Öz teslim defterindeki satırı otuz dokuz yıl neden kimseye söylemedi?',
          secenekler: [
            { id: 'korku', t: 'Turgut Bal’ın “o satırı sil” emrine direnmişti ama bunu açıklamaya cesaret edememişti.' },
            { id: 'para', t: 'Satırı silmesi için kendisine para verilmişti.' },
            { id: 'unuttu', t: 'Defteri imha edildi sanıyordu, hatırlamıyordu.' },
            { id: 'bal', t: 'Bal onu aramış ve sessiz kalmasını istemişti.' }
          ],
          dogru: 'korku'
        },
        {
          soru: 'Acil defterindeki “Getiren: itfaiye” satırı neden tartışmalıdır?',
          secenekler: [
            { id: 'amir', t: 'Kaydı tutan hemşire, bir amirin bu ifadeyi yazdırdığını söylüyor.' },
            { id: 'saat', t: 'Saat yanlış yazılmış; itfaiye o saatte pasajda değildi.' },
            { id: 'yas', t: 'Hastaların yaşları birbirine karışmış.' },
            { id: 'ad', t: 'Hastanın adı başka bir kişiyle değiştirilmiş.' }
          ],
          dogru: 'amir'
        },
        {
          soru: 'Hayri Kalın 1987 delil defterini nasıl bulmuştu?',
          secenekler: [
            { id: 'imha', t: 'İmha listesine alınmış ama imha edilmemiş bir rafta, cildin içinde.' },
            { id: 'bal', t: 'Bal’ın odasındaki bir çekmecede.' },
            { id: 'muz', t: 'Müzeyyen Öz’ün evinden getirilen bir defterde.' },
            { id: 'hastane', t: 'Hastanenin arşivinden istenen bir kopyada.' }
          ],
          dogru: 'imha'
        }
      ]
    },
    itiraf: [
      'Dosya 14 Nisan’da kapandı: Kom. Tahsin Bal 1987’de Mavi Zarf’ı gördü; delil kutusuna teslim ederken zarf açılmış, yeniden yapıştırılmıştı ve satırı kendi adına yazdırmıştı. Aynı akşam babası Şube Müdür V. Turgut Bal kutuya mühür emri verdi; Kom. R. Ateşli tanıktı.',
      '12 Mayıs 1994 gecesi evinde değildi: pasajın içindeydi, sol elinde ikinci derece yanıkla 02.40’ta Beyoğlu Devlet Hastanesi acil servisine getirildi; yanında aynı ekipten bilinci kapalı bir genç adam daha vardı. Defterde adı yalnız “H. K.”. Terfisi Mavi Zarf’tan bir ay sonra, 4 Aralık 1987’de “amirine itaatsizlik” gerekçesiyle durdurulmuş, sicil 2006’ya kadar açık kalmıştı.',
      'Müzeyyen Öz (72) delil defterindeki satırı silmediğini otuz dokuz yıl sonra anlattı. Nalan Karasu (64) acil defterine “itfaiye getirdi” satırını bir amirin istediği için yazdığını söyledi; hangi amir olduğunu bilmiyordu. Hayri Kalın delil defterini imha rafında kendisinin bulduğunu anlattı.',
      'Bal bu tutarsızlıkların hiçbirinin nedenini açıklamadı: “Bu ifade değil, hesap sorma. Bunu yapabilecek tek kişi babam, o da öldü.” Savcı Aral, Bal’ı iç soruşturma bitene kadar görevden uzaklaştırdı. Kapıdan çıkarken yalnız şunu söyledi: “Babamı tanımadın. Şanslısın.”',
      'Akşam masanda daktiloyla yazılmış bir kâğıt vardı: “Bal’ı kâgıtla sıkıştırdın. Ogul, babasının yalanını da miras alır. Sen kimden ne miras aldın?”'
    ]
  });

  // ---- sorgu profilleri ----
  var B7 = {
    zarf: ['zarf', 'mavi', 'fatura', 'delil kutu', 'kutu', 'mavi zarf', 'haldun', 'liste', 'pano', 'mavi'],
    defter: ['defter', 'teslim', 'imza', 'kayit', 'imha'],
    gece: ['12 mayis', 'yangin', 'o gece', 'pasaj', 'kristal', '1994', 'itfaiye', 'tutanak'],
    hastane: ['hastane', '=acil', 'yanik', 'sol el', 'taburcu', 'pansuman', 'yatak', 'yogun'],
    hk: ['h k', 'hk', 'genc adam', 'duman', 'ikinci kisi', 'yaralilar', 'yarali', 'bilinc'],
    terfi: ['terfi', 'sicil', 'disiplin', 'itaatsizlik', 'rutbe', 'komiser yardimci', 'donma', 'ertelen'],
    baba: ['baba', 'turgut', 'babam', 'ogul', 'sube mudur'],
    rauf: ['rauf', 'atesli', 'ortak', 'tanik muh'],
    muz: ['muzeyyen', 'arsiv sefi', 'sef'],
    nalan: ['nalan', 'karasu', 'hemsire'],
    hayri: ['hayri', 'cay', 'memur'],
    bal: ['bal', 'komiser', 'amir', 'tahsin'],
    savci: ['savci', 'aral', 'ic sorusturma', 'sorusturma', 'gorevden'],
    birim: ['birim', 'inceleme', 'karanfil', 'eylul'],
    nur: ['nur', 'sezer', 'gazeteci', 'defter 2019'],
    sinan: ['sinan', 'erol', 'yardimci']
  };
  var B7_KONU = '1987 zarf, delil defteri, 12 Mayıs 1994, acil servis, terfi, sicil, Turgut Bal';
  var SERBEST7 = ['Bunu bilmiyorum.', 'O konuda söyleyeceğim bir şey yok.', 'Anlamadım. Başka türlü sorar mısınız?'];

  S.ornekEkle('ana-07', {
    _: [
      { baslik: '1987', sorular: ['4 Kasım 1987’de olay yerinde neler oldu?', 'Delil kutusuna ne konuldu?', { q: 'Teslim defterindeki üç satır ne anlatıyor?', gerek: { belge: 'b7-delil' } }] },
      { baslik: '1994', sorular: ['12 Mayıs 1994 gecesi neredeydin?', 'Kristal Pasajı’na ne zaman vardın?', { q: 'Acil servis defterindeki satırlar kime ait?', gerek: { belge: 'b7-acil' } }] }
    ],
    bal: [{ baslik: 'Bal', sorular: ['Babanı ne kadar tanırdın?', 'Terfini kim durdurdu?', { q: 'Sicildeki 4 Aralık kaydı ne anlatıyor?', gerek: { belge: 'b7-sicil' } }] }],
    'ana7-hastane': [{ baslik: 'Nalan', sorular: ['O gece acilde kimler vardı?', 'Yanıkla gelen bir polisi hatırlıyor musun?', { q: 'Bu satırları kim yazdı?', gerek: { belge: 'b7-acil' } }] }],
    muzeyyen: [{ baslik: 'Müzeyyen', sorular: ['1987’de arşivde ne iş yapıyordun?', 'Delil kutularına kim bakardı?', { q: 'Bu defter kimin elinden çıktı?', gerek: { belge: 'b7-delil' } }] }],
    hayri: [{ baslik: 'Hayri', sorular: ['Delil defterini nasıl buldun?', 'Komiser nasıl biridir?', { q: 'Komiserin eli ne zaman ağrır?', gerek: { belge: 'b7-acil' } }] }]
  });

  S.ekle('ana-07/bal', {
    ad: 'Bal', konuAdlari: B7_KONU, serbest: ['Bunu açıklamayacağım.', 'Sorunu düzgün sor.', 'Anlamadım. Kısa ve net.'],
    agirlar: ['b7-delil', 'b7-acil', 'b7-sicil', 'b7-muz2', 'b7-hemsire2'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Tahsin Bal. Altmış dört yaşındayım, komiserim. Bu birimin amiriyim; bugün senin sorgunun ortasındayım.' },
      {
        id: 'aksam', w: 2, k: k(K.aksam, B7.gece), ifade: function (x) { return (x.goster('b7-acil') || x.celiski('b7-c3')) ? null : { id: 'ba1b', t: 'Yangın gecesi evdeydim. Sabaha karşı beni aradılar, pasaja gittim; tutanağı ben yazdım.' }; },
        c: function (x) {
          if (x.goster('b7-acil') || x.celiski('b7-c3')) return 'Pasajdaydım. İçeride. [Gözlem: Sol elini masanın altına çekiyor.] Bundan fazlasını sorma.';
          return 'Yangın gecesi evdeydim. Sabaha karşı beni aradılar, pasaja gittim; tutanağı ben yazdım.';
        }
      },
      {
        id: 'zarf', w: 2, k: B7.zarf, ifade: function (x) { return (x.goster('b7-delil') || x.celiski('b7-c1')) ? null : { id: 'ba1a', t: '1987’de o zarfı görmedim.' }; },
        c: function (x) {
          if (x.goster('b7-delil') || x.celiski('b7-c1')) return 'Gördüm. Açtım. [Gözlem: Çenesi kasılıyor.] Yeniden yapıştırdım, defterine kendim yazdırdım. Neden açtığımı sorma.';
          return '1987’de o zarfı görmedim. Mavi Zarf dosyasındaki zarfın hiçbir ayrıntısı bende yoktur.';
        }
      },
      {
        id: 'terfi', w: 2, k: B7.terfi, ifade: function (x) { return (x.goster('b7-sicil') || x.celiski('b7-c5')) ? null : { id: 'ba1c', t: 'Terfimin donmasının bir sebebi yok.' }; },
        c: function (x) {
          if (x.goster('b7-sicil') || x.celiski('b7-c5')) return 'Disiplin, evet. Dört Aralık. Bir ay sonra. Sebebi yazılı: itaatsizlik. Kime? [Gözlem: Başını kaldırıp tavana bakıyor.] Amirime.';
          return 'Terfimin donmasının bir sebebi yok. Sıra gelmedi, o kadar.';
        }
      },
      { id: 'baba', w: 1.6, k: B7.baba, c: function (x) { return (x.goster('b7-delil') || x.goster('b7-sicil')) ? 'Babam Şube Müdür Vekiliydi. Otuz yılda tek bir gün evde “iş” konuşmadı. 1995’te öldü. Hakkında konuşmayacağım.' : 'Babam Turgut Bal. Şube müdür vekiliydi, 1995’te öldü. Hakkında konuşmayacağım.'; } },
      { id: 'rauf', k: B7.rauf, c: function (x) { return (x.goster('b7-delil') || x.goster('b7-muz2')) ? 'Rauf Ateşli babamın en yakınıydı. Tanıktır, yani imza. Daha fazlasını bilmem.' : 'Rauf Ateşli, babamın bir meslektaşı. Emekli. Huzurevinde yaşıyormuş.'; } },
      { id: 'el', w: 1.6, k: k(B7.hastane, ['elin', 'yanik izi', 'yaniyor', 'yaniklar']), c: function (x) { return (x.goster('b7-acil') || x.celiski('b7-c3')) ? 'Sol el, ikinci derece. Kâğıt yanığı sandılar. Otuz iki yıldır her Mayıs ağrır. [Gözlem: Elini masanın altına çekiyor.]' : 'Sol elimdeki izin hikâyesi yok. Eski bir yanık.'; } },
      { id: 'hk', w: 1.6, k: B7.hk, c: function (x) { return (x.goster('b7-acil') || x.celiski('b7-c3') || x.goster('b7-hemsire2')) ? 'H. K. diye bir satır var. Adını hiç öğrenmedim; yüzünü duman içinde gördüm, bilinci kapalıydı. [Gözlem: Gözlerini bir süre kapatıyor.]' : 'Yanımda başkası mı vardı? Hatırlamıyorum.'; } },
      { id: 'kristal', w: 1.4, k: ['kristal', 'pasaj', 'cicekci', 'firdevs', 'itfaiye bilirkisi', 'kontak'], c: function (x) { return x.goster('b7-acil') ? 'Kontak kararı babamındı. Ben tutanağı yazdım. Yazdım ama aklım rahat olmadı.' : 'Kristal Pasajı, 12 Mayıs 1994. Elektrik kontağı dedik. Tutanak benim, karar benim değildi.'; } },
      { id: 'muz', w: 1.4, k: B7.muz, c: function (x) { return x.goster('b7-muz2') ? 'Müzeyyen Hanım o zaman genç bir memurdu; ellerim titriyordu, doğru söylüyor. Bunu hatırlamasına sevinmedim.' : 'Müzeyyen Hanım arşivin hafızası. Yirmi yıldır beni yetiştirir.'; } },
      { id: 'nalan', w: 1.4, k: B7.nalan, c: 'Hemşire? Pansumanı hatırlıyorum, yüzünü hatırlamıyorum. Hemşireler yüz bırakmaz, ilaç bırakır.' },
      { id: 'hayri', w: 1.4, k: B7.hayri, c: 'Hayri bu binanın duvarı. Çayımı verir, kalemimi düzeltir. Bu sabah da. Onun hakkında söylenecek bir şey yok.' },
      { id: 'savci', k: B7.savci, c: 'Savcı Aral ne istiyorsa, yazar. Onun masasında oturan insan, kâğıdı değil niyeti okur. Ben niyetimi söylemem.' },
      { id: 'birim', k: B7.birim, c: 'Birimi Eylül’de kurdum. Fikir benimdi; ya da bana öyle geliyor. Önemli değil.' },
      { id: 'nur', k: B7.nur, c: 'Nur Sezer’in 2019’daki başvurusunu ben reddettim. O defterin şifreli sayfasını okumak istemedim; babamın adını göreceğimi sezdim.' },
      { id: 'sinan', k: B7.sinan, c: 'Sinan Erol altı yıldır yanımda. Karaköy’deki iş yüzünden savcılıkta. Bir dostu kaybetmek gibi, ama dost sayılmaz.' },
      { id: 'aciklama', w: 1.6, k: ['nedenini', 'neden anlat', 'neden soyle', 'acikla', 'niye anlat', 'niye soyle', 'neden acik'], c: function (x) { return x.agir() >= 2 ? 'Neden? Bunu söyleyemem. Söyleyebileceğim tek şey: kâğıtlar doğruyu yazıyor, ben yalnız nedenini yazmıyorum.' : 'Soru belgeye bağlı olsun. Önce belgeyi göster.'; } },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Beni sorguya çeken sen, kâğıtlarla beni asmaya çalışıyorsun. Kimseyi suçlamam; hepsi eski ölüler.' },
      {
        id: 'katil', k: k(K.katil, ['sen mi yaptin', 'sen mi actin', 'itiraf', 'suclusun']), c: function (x) {
          return itiraf(x, 3, [
            'Zarfı açtım, evet. [Gözlem: Başını eğiyor.] Bunu şimdi söylüyorum; nedenini söylemeyeceğim.',
            'Pasajdaydım, içeride. Elim orada yandı. Bundan sonrasını söylemeyeceğim.',
            'Terfim babama itaatsizlikten dondu. Dört Aralık. Bu ifadenin bitiş noktası bu. [Gözlem: Sandalyesini geri itiyor.]'
          ], 'Beni mi suçluyorsun? Kâğıtlarla gel.');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Bazı şeyleri söylemedim. Nedenleri bende kalacak.' : 'Yalan söylemem.'; } }
    ],
    devam: { aksam: true, zarf: true, terfi: true, katil: true },
    belge: {
      'b7-delil': 'Teslim defteri. [Gözlem: Kâğıdı elinde tutuyor, uzun süre bakıyor.] Bu yazı benim yazım değil; ama ismim benim.',
      'b7-acil': 'Acil defteri... [Gözlem: Sol elini masanın altına çekiyor.] Bu satırlar doğru.',
      'b7-sicil': 'Sicil. [Gözlem: Gözlüğünü çıkarıp siliyor.] Mavi Zarf’tan otuz bir gün sonra. Bir günü bile unutmamışım.',
      'b7-muz2': 'Müzeyyen Hanım hepsini görmüş. Ben o akşam bir şey görmemiştim.',
      'b7-hemsire2': 'Hemşire hatırlıyormuş demek. “Önce onu bak” demişim. Evet.',
      _: 'Bu belgeye bir şey diyemem.'
    }
  });

  S.ekle('ana-07/ana7-hastane', {
    ad: 'Nalan', konuAdlari: B7_KONU, serbest: ['Hatırlamıyorum evladım.', 'Bunu bilmem.', 'Anlayamadım, bir daha söyler misin?'],
    agirlar: ['b7-acil', 'b7-hemsire2', 'b7-delil'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Nalan Karasu. Altmış dört yaşındayım, emekli hemşireyim. Otuz yıl Beyoğlu Devlet Hastanesi acilinde çalıştım.' },
      {
        id: 'aksam', w: 2, k: k(K.aksam, ['12 mayis', 'o gece', 'nobet', 'nobetteydin']), ifade: function (x) { return (x.goster('b7-acil') || x.celiski('b7-c4')) ? null : { id: 'he1a', t: 'O gece nöbette değildim; kayıtlarda adım varsa başkası yazmıştır.' }; },
        c: function (x) {
          if (x.goster('b7-acil') || x.celiski('b7-c4')) return 'Nöbetteydim. Defterdeki yazı benim. [Gözlem: Çantasını göğsüne bastırıyor.] Neden saklamıştım, sorma lütfen.';
          return 'O gece nöbette değildim. Kayıtlarda adım varsa başkası yazmıştır.';
        }
      },
      { id: 'defter', w: 1.6, k: k(B7.defter, ['sen mi yazdin', 'yazdin', 'yazi senin', 'elin mi']), c: function (x) { return x.goster('b7-acil') ? 'Defter benim elimden çıktı. Dört satırı hatırlıyorum, hepsi o gecenin.' : 'Acil defterleri bir nöbetin özetidir; kimin hasta olduğunu değil, kimin geldiğini yazar.'; } },
      {
        id: 'itfaiye', w: 1.6, k: ['itfaiye', 'getiren', 'getirdi', 'kim getirdi', 'ambulans'], ifade: { id: 'he1c', t: 'Kayıtta “itfaiye getirdi” yazıyorsa itfaiye getirmiştir.' },
        c: function (x) { return (x.goster('b7-hemsire2') || x.celiski('b7-c4')) ? 'Yazdığım şey bana yazdırılmıştı. İtfaiye ekibi dışarıda duruyordu; içeri taşıyan başkasıydı. [Gözlem: Gözlerini kapatıyor.]' : 'Kayıtta “itfaiye getirdi” yazıyorsa itfaiye getirmiştir.'; }
      },
      { id: 'yaralilar', w: 1.6, k: B7.hk, ifade: { id: 'he1b', t: 'Otuz iki yıl önceki yaralıların hiçbirini hatırlamam; yüzlerce hasta geçti.' }, c: function (x) { return (x.goster('b7-hemsire2') || x.celiski('b7-c4')) ? 'İki yaralı vardı. Biri komiserdi, eli yanıktı, bilinci açık. Öteki genç bir adamdı, bilinci kapalı, yüzü kıpkırmızı. Adını kâğıttan okuyamadım, H. K. yazdım.' : 'Otuz iki yıl önceki yaralıları hatırlamam. Yüzlerce hasta geçti.'; } },
      { id: 'komiser', w: 1.6, k: ['komiser', 'polis', 'tahsin', 'bal', 'sedye', 'sol el', 'yanik'], c: function (x) { return (x.goster('b7-hemsire2') || x.celiski('b7-c4')) ? 'Komiser sedyede oturmuş, eli yanık, yanındaki gence bakıyor, “Önce onu bak” diyordu. Elini ben sardım, yine de gence baktı.' : 'Yanıkla gelen bir polis? Her gece birileri yanıkla gelir, hatırlamıyorum.'; } },
      { id: 'amir', w: 1.4, k: ['amir', 'kim yazdir', 'yazdirdi', 'emir', 'sube mudur'], c: function (x) { return (x.goster('b7-hemsire2') || x.celiski('b7-c4')) ? 'Gece sabaha dönerken bir amir geldi. Adını bilmiyorum; yaşlıca, sert. “İtfaiye getirdi yazın” dedi. Ben de yazdım.' : 'Kimse bana bir şey yazdırmadı.'; } },
      { id: 'genc', w: 2.2, k: ['ne oldu', 'taburcu', 'sonra ne', 'uc gun', 'ertesi gun', 'yatti', 'yogun'], c: function (x) { return (x.goster('b7-hemsire2') || x.celiski('b7-c4')) ? 'Genç adam ertesi gün taburcu oldu, adı hâlâ kâğıtta “H. K.” kaldı. Kimse almaya gelmedi, kendi ayaklarıyla çıktı. Komiser o sırada çoktan gitmişti.' : 'Genç bir adam mı? Hatırlamıyorum.'; } },
      { id: 'hastane', k: ['hastane', 'acil', 'servis', 'nobet', 'beyoglu'], c: 'Beyoğlu Devlet Hastanesi’nin acili. Pasajın yandığı gece bütün gece bir sel gibi hasta geldi; kaç kişi, kaç yangın, hatırlamam.' },
      { id: 'ilac', k: ['ilac', 'ameliyat', 'ambulans', 'doktor', 'pansuman', 'oksijen', 'tup'], c: 'Yanıkta pansuman, dumanda oksijen, kalp ritminde monitör. O gece oksijen tüpleri bitti, onu hatırlıyorum.' },
      { id: 'bal', w: 1.4, k: B7.bal, c: function (x) { return x.goster('b7-acil') ? 'Tahsin Bal. Defterde adı yazılı; yüzünü sonradan gazetede gördüm. Sol eli sarılıydı.' : 'Bal mı? Adını duydum. Polis.'; } },
      { id: 'hayri', k: B7.hayri, c: 'Hayri kim? Tanımam.' },
      { id: 'muz', k: B7.muz, c: 'Müzeyyen Hanım kim? Tanımam.' },
      { id: 'emeklilik', k: ['emekli', 'hayat', 'simdi', 'oglum', 'ailen'], c: 'Emekli oldum; kızım Beşiktaş’ta, torunlarım var. Bu eski defterler arada bir uykumu bölüyor.' },
      { id: 'korku', k: ['korku', 'neden sakla', 'sustun', 'soylemedin', 'niye'], c: function (x) { return (x.goster('b7-hemsire2') || x.celiski('b7-c4')) ? 'Yaşlı amir bana, kâğıdı değiştirmezsem nöbet defterinin başka sayfalarını da karıştıracağını söyledi. Otuz iki yaşındaydım, çocuğum küçüktü, işimi kaybedemezdim. [Gözlem: Gözlerini siliyor.]' : 'Neyi saklayacağım?'; } },
      { id: 'savci', k: B7.savci, c: 'Savcı Hanım beni arattı; kayıt var mı diye. Kayıt vardı, dosyalar bir yerde kalmış.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Ben hemşireyim, polis değilim. O gece iki insanı gördüm; biri sedyede, öteki yataktaydı. Fazlasını bilmem.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Otuz yıl yaralı baktım, kimseye zarar vermedim.' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Nöbette olduğumu saklamıştım. Başka bir şey saklamadım.' : 'Yalan söylemem.'; } }
    ],
    devam: { aksam: true, itfaiye: true, yaralilar: true },
    belge: {
      'b7-acil': 'Acil defteri. [Gözlem: Parmağını satırlarda gezdiriyor.] Benim elim. Adım da yazıyor.',
      'b7-hemsire2': 'Benim sözlerim. Doğru.',
      'b7-delil': 'Bu arşiv defteri bana yabancı.',
      _: 'Bu belgeyi bilmem.'
    }
  });

  S.ekle('ana-07/muzeyyen', {
    ad: 'Müzeyyen', konuAdlari: B7_KONU, serbest: SERBEST7,
    agirlar: ['b7-delil', 'b7-muz2', 'b7-emir', 'b7-hayri1'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Müzeyyen Öz. Yetmiş iki yaşındayım. Otuz altı yıl bu arşivde çalıştım, on iki yıl şeflik yaptım; şimdi gönüllüyüm.' },
      { id: 'aksam', k: k(K.aksam, ['4 kasim', 'o gun', 'o gece', 'aksam bes']), c: function (x) { return x.celiski('b7-c2') ? 'O gün kutuyu teslim aldım; defteri doldurdum. Akşam beş buçukta Turgut Bey geldi. Orada kaldım, çıkmadım.' : '1987 kasımında ne yaptığımı hatırlamam. Otuz dokuz yıl oldu.'; } },
      {
        id: 'defter', w: 2, k: k(B7.defter, ['delil kutu', 'delil defteri', 'kutu']), ifade: function (x) { return (x.goster('b7-delil') || x.celiski('b7-c2')) ? null : { id: 'mu1a', t: 'O yıllarda delil kutularının teslim defteri tutulmazdı; kutu kapanır, rafa giderdi.' }; },
        c: function (x) {
          if (x.goster('b7-delil') || x.celiski('b7-c2')) return 'Defter vardı, evet; “teslim alan: M. Öz” yazıyor, benim yazım. Silmedim, imha rafına kondu, kimse bakmadı. [Gözlem: Çantasını açıp kapatıyor.]';
          return 'O yıllarda delil kutularının teslim defteri tutulmazdı. Kutu kapanır, rafa giderdi.';
        }
      },
      { id: 'zarf', w: 1.6, k: ['zarf', 'mavi zarf', 'fatura', 'haldun', 'liste', 'pano'], c: function (x) { return x.celiski('b7-c2') ? 'Zarf fatura gibi katlıydı; ağzı açılmış, yeniden yapıştırılmıştı. Bal Bey kutuyu getirdiğinde elleri titriyordu. Otuz dokuz yıl bunu kimseye anlatmadım.' : 'Mavi Zarf’ı gazetelerden hatırlıyorum. Hangi kutu, kim getirdi, hatırlamam.'; } },
      { id: 'turgut', w: 1.6, k: B7.baba, c: function (x) { return (x.goster('b7-muz2') || x.celiski('b7-c2')) ? 'Turgut Bey 5.30’da geldi. Yanında Rauf Ateşli vardı. “Kimse açmayacak, kimse bakmayacak” dedi. Sonra “şu satırı sil” dedi. Silmedim.' : 'Turgut Bey Şube Müdür Vekiliydi. Sert adamdı.'; } },
      { id: 'rauf', w: 1.4, k: B7.rauf, c: function (x) { return (x.goster('b7-delil') || x.celiski('b7-c2')) ? 'Rauf Ateşli o akşam mührün tanığıydı. Sonraki yıllarda arşive sık gelirdi; Turgut Bey’in adamıydı.' : 'Rauf Ateşli bir komiserdi, emekli oldu.'; } },
      { id: 'bal', w: 1.4, k: B7.bal, c: function (x) { return x.celiski('b7-c2') ? 'Bal Bey o zaman genç bir muavindi, babasına benzemiyordu. Kutuyu bana getirirken “dikkat et, ağır” dedi. Aklımda hep o kaldı.' : 'Bal Bey çalışkan ama soğuk bir adamdır; babası hakkında konuşmaz.'; } },
      { id: 'sirkat', w: 1.4, k: ['sir', 'korku', 'sustun', 'susmus', 'susma', 'soylemedin', 'sakla', 'neden sustun'], c: function (x) { return x.celiski('b7-c2') ? 'Korktum. Turgut Bey’in Cinayet Büro’da sözü geçerdi. Silmedim ama şikâyet de etmedim; genç bir memur için büyük bir cesaretti, ama yetmedi.' : 'Ne saklayacağım?'; } },
      { id: 'hayri', w: 1.4, k: B7.hayri, c: 'Hayri çok iyi çocuktur. 2025’te imha rafındaki defterleri kendi başına gözden geçirdi. “Bunlar kaybolmasın” dedi. Ben de karıştırmadım.' },
      { id: 'imha', w: 1.4, k: ['imha', 'raf', 'imha listesi', 'defterler', 'eski defter'], c: 'İmha listesindeki defterler hep imha edilmez; bazen unutulur. Delil defteri unutulanlardandı.' },
      { id: 'terfi', w: 1.8, k: B7.terfi, c: function (x) { return x.goster('b7-sicil') ? 'Bal Bey’in terfisi hep ertelenirdi. Kimse nedenini söylemezdi; dedikodu vardı, “babası engelliyor” diyorlardı.' : 'Terfi işlerini personel yapardı, ben bilmem.'; } },
      { id: 'arsiv', k: ['arsiv', 'sef', 'sefligin', 'kayit tut', 'defterlerin'], c: 'Arşiv benim hayatım. Hangi dosyada hangi sayfa eksik, bir defterde yazarım; kimse bakmadı.' },
      { id: 'yaprak', k: ['yaprak', 'karanfil', 'kuru', 'eksik sayfa'], c: 'Eksik sayfa yerinde yaprak bulduğumu söylemiştim, kimse inanmadı. Hâlâ yazıyorum.' },
      { id: 'hastane', k: B7.hastane, c: 'Hastane işini bilmem. Ben arşivciyim.' },
      { id: 'savci', k: B7.savci, c: 'Savcı Hanım hepimizi çağırdı. Çocukken öğretmen çağırırdı; aynı korku.' },
      { id: 'nur', k: B7.nur, c: 'Nur Hanım mı? Tanımam, adını duydum.' },
      { id: 'sinan', k: B7.sinan, c: 'Sinan Bey? Arşive gelmez, “kâğıt yığını” der.' },
      { id: 'birim', k: B7.birim, c: 'Yeni birimi Hayri’yle konuştuk. “Bu birim iyi iş yapar” dedi. Ben de öyle düşündüm.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Kimseyi suçlamam. Kâğıdı yazdırıp sakladığımı itiraf ettim; yeter.' },
      { id: 'katil', k: K.katil, c: function (x) { return x.agir() >= 3 ? 'Ben zarfı açmadım. Silmediğim bir satırı otuz dokuz yıl sakladım; bundan başka suçum yok. [Gözlem: Başını öne eğiyor.]' : 'Ben mi? Yetmiş iki yaşında bir kadınım.'; } },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Defterin varlığını saklamıştım. Başka bir şey saklamadım.' : 'Doğruyu söylüyorum.'; } }
    ],
    devam: { aksam: true, defter: true, zarf: 'Bunu uzun uzun anlatırım ama sizin sormadığınız şeyleri anlatamam.' },
    belge: {
      'b7-delil': 'Benim yazım. [Gözlem: Parmağını “M. Öz” satırının üstüne koyuyor.] Doğru.',
      'b7-muz2': 'Benim sözlerim. Sustuğum için utanıyorum.',
      'b7-emir': 'Savcı Hanım iyi yazmış; yalnız bir cümleyi eksik bırakmış.',
      'b7-hayri1': 'Hayri imha rafını benim öğrettiğim gibi tarar. Doğru söylüyor.',
      _: 'Bu belgeye bir şey diyemem.'
    }
  });

  S.ekle('ana-07/hayri', {
    ad: 'Hayri', konuAdlari: B7_KONU, serbest: ['Bunu bilemem Komiserim.', 'Bu konuda yardımcı olamam efendim.', 'Anlayamadım efendim, bir daha söyler misiniz?'],
    agirlar: ['b7-delil', 'b7-acil', 'b7-sicil'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Hayri Kalın, efendim. Altmış dört yaşındayım. 1979’dan beri bu arşivdeyim; hizmetli olarak girdim, memur oldum.' },
      { id: 'aksam', k: k(K.aksam, ['bu sabah', 'sabah', 'cay saati']), ifade: { id: 'hy1a', t: 'Komiserimin çayını sekiz buçukta getiririm, şekersiz. Bu sabah da getirdim.' }, c: 'Komiserimin çayını sekiz buçukta getiririm, şekersiz. Bu sabah da getirdim. Aynı bardak, aynı saat.' },
      { id: 'defter', w: 2, k: ['defter', 'imha', 'raf', 'buldun', 'delil defteri', 'nasil buldun'], ifade: { id: 'hy1b', t: '1987 delil defterini imha rafında ben buldum; imha edilmemişti.' }, c: 'Delil defterini imha rafında buldum efendim; imha listesine alınmış ama imha edilmemişti. Her sene bir raf tararım. Savcı Hanım’a ben bildirdim.' },
      { id: 'el', w: 2, k: ['sol el', 'eli', 'ovus', 'agri', '12 mayis', 'yanik'], ifade: { id: 'hy1c', t: 'Komiserimin sol eli 12 Mayıs günleri ağrır.' }, c: 'Komiserimin sol eli 12 Mayıs günleri ağrır, efendim. Elini ovuşturur, o gün çay bile içmez. Yıllardır bilirim; sormam.' },
      { id: 'cay', w: 1.8, k: ['cay', 'karanfil', 'demlik', 'fincan', 'ikram'], c: 'Çayı ben demlerim Komiserim; içine bir karanfil tanesi atarım, alışkanlık. Annemin yolu; yatıştırır. Komiserim şekersiz ister.' },
      { id: 'eldiven', w: 1.6, k: ['eldiven', 'sol elin', 'kagit kes', 'pamuk'], c: 'Kâğıt kesmesin diye efendim. Yıllar önce bir kesik kötü iyileşti.' },
      { id: 'sise', w: 1.4, k: ['sise', 'cicek', 'annem', 'masandaki'], c: 'Masamdaki şişe mi? Annemden kalma. Her sabah bir bakarım.' },
      { id: 'bal', w: 1.4, k: ['tahsin', 'bal', 'komiserin', 'komiserim', 'amirin'], c: 'Komiserim iyi insandır. Her sabah erken gelir; çayını şekersiz içer.' },
      { id: 'zarf', k: B7.zarf, c: function (x) { return x.goster('b7-delil') ? 'Delil defterinde zarfın satırı var efendim. Bunu biz sonradan gördük; otuz dokuz yıl bir rafta kalmış.' : 'Mavi Zarf dosyasını Ocak’ta kapattık, efendim. Zarfı ben görmedim.'; } },
      { id: 'baba', k: B7.baba, c: 'Turgut Bey’i hatırlıyorum, efendim; ben genç hizmetliyken Şube Müdür Vekiliydi. Sertti, adaletli sayılırdı.' },
      { id: 'rauf', k: B7.rauf, c: 'Rauf Bey bir dönem arşive sık gelirdi; sonra emekli oldu, sonra da gelişleri seyrekleşti.' },
      { id: 'muz', w: 1.4, k: B7.muz, c: 'Müzeyyen Hanım benim öğretmenimdir. Defterlerin başına nasıl oturulacağını bana o öğretti.' },
      { id: 'hastane', k: B7.hastane, c: 'Hastane kayıtlarını görmedim, efendim. Savcı Hanım’ın kâğıdıyla geldiler.' },
      { id: 'gece', k: B7.gece, c: 'Otuz iki yıl önce yangın olmuş, efendim; ben o sene on beş yıllık memurdum. Pasaj bir tarafta kaldı.' },
      { id: 'terfi', w: 1.8, k: B7.terfi, c: 'Komiserimin terfisi gecikmiş, bunu herkes bilir efendim; sebebini bilen yok.' },
      { id: 'savci', k: B7.savci, c: 'Savcı Hanım iyi yazar, kısa yazar. Çayımı şekerli ister.' },
      { id: 'birim', k: ['birim', 'inceleme', 'eylul', 'kuruldu', 'kim kurdu'], c: 'Birimi Komiserim kurdu efendim. Ben yalnız çay getirdim.' },
      { id: 'sinan', w: 2.2, k: ['sinan', 'erol', 'sinan komiser'], c: 'Sinan Komiser çayını soğuk içer. Başka bir şey bilmem.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Benim yerim değil Komiserim. Ben her şeyi yazıp kayda geçerim, kimseyi suçlamam.' },
      { id: 'katil', k: K.katil, c: 'Estağfurullah Komiserim. Ben kimseye zarar veremem; kâğıt bile kesmez bu el. [Gözlem: Eldivenli sol elini göğsüne bastırıyor.]' },
      { id: 'yalan', k: K.yalan, c: 'Yalan söylemem Komiserim; ben her şeyi kayda geçiririm.' }
    ],
    devam: { aksam: true, defter: true, el: true, cay: true },
    belge: {
      'b7-delil': 'Bu defteri ben buldum efendim. [Gözlem: Defteri iki eliyle tutup yerine bırakıyor.] Yazıları doğru.',
      'b7-acil': 'Hastane kaydı. Savcı Hanım istettirmiş.',
      'b7-sicil': 'Sicil kâğıtları. Komiserimin kâğıtlarına ben bakmam, efendim.',
      _: 'Bu belge bana bir şey söylemiyor efendim.'
    }
  });
})();
