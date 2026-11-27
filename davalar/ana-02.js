/* Dosya: ana-02 (Karanfil 02, Kristal Pasajı: dosya 1994/0512). Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'ana-02', ana: 2, zorluk: 2,
    no: 'Karanfil 02', tarih: '16 Ocak 2026',
    baslik: 'Kristal Pasajı',
    yer: 'Beyoğlu, İstanbul',
    brifing: [
      'Karaca’nın masasındaki 1994/0512 numaralı dosyayı resmen arşive aldık. 12 Mayıs 1994 gecesi Beyoğlu’ndaki Kristal Pasajı yandı: üç ölü, iki yaralı. Dönemin kararı “elektrik kontağı”. Dosyanın iki imzası var: Kom. Turgut Bal ve Kom. Mua. Tahsin Bal. İkincisi benim. Soyadımız aynı, evet. Sormayın.',
      'Hayri sabah yine masanı toplamış, kalemleri hizalamış; çayın yanına dosyanın fotokopisi için boş bir klasör de bırakmış. Dosya otuz iki yıl bir odada beklemiş, otuz iki yıl bir çekmecede. Bir yerde kalmış olması, sağlam olduğu anlamına gelmez.',
      'İçinde bir yaralı sayfası eksik, yerinde kuru bir yaprak varmış. Bu sefer atmıyorum. Şüpheliler 1994’ün insanları, ifadeleri otuz iki yıldır dosyanın içinde. Onları bir daha oku. Kim çıkarmış, kim yaptırmış, kim örtmüş: üçü ayrı sorular.'
    ],
    supheliler: [
      { id: 'ana2-nazmi', ad: 'Nazmi Uçar', rol: '52 (1994), pasajın gece bekçisi. 2001’de öldü.' },
      { id: 'ana2-selcuk', ad: 'Selçuk Ayvaz', rol: '42 (1994), müteahhit; bugün 74. Ayvaz Yapı’nın sahibi.' },
      { id: 'ana2-vedat', ad: 'Vedat Karaca', rol: '47 (1994), Beyoğlu tapu müdürü. Ocak 2026’da öldü.' },
      { id: 'ana2-cevat', ad: 'Cevat Yücel', rol: '50 (1994), pasajın elektrikçisi; bugün 82.' }
    ],
    belgeler: [
      {
        id: 'a2-kapak', grup: 'Dosya', tur: 'rapor', ad: 'Dosya kapağı ve ekler listesi',
        alanlar: [['Dosya', '1994/0512'], ['Konu', 'Kristal Pasajı yangını, Beyoğlu'], ['Karar', 'Kapatıldı: elektrik kontağı'], ['Kapakta elle yazılı', 'Sol köşede yeşil mürekkeple: 12.05.2024']],
        metin: [
          'Ekler listesi: Ek-1 Olay yeri tutanağı. Ek-2 İtfaiye bilirkişi raporu. Ek-3 Yaralı listesi. Ek-4 İfadeler (Nazmi Uçar, Selçuk Ayvaz, Vedat Karaca, Cevat Yücel). Ek-5 Elektrik bakım kaydı.',
          'Dosyada Ek-2 bulunmuyor. Ek-3’ün yerinde kurumuş bir yaprak var. Ek-4’ün arasından ayrıca yanlış sayfaya sıkışmış bir ifade çıkmıştır (aşağıda).',
          'Zimmet kartına göre dosya 16.05.1994’te (Pazartesi) şube müdürlüğüne çıkmış, arşive iade edilmemiştir. 15.01.2026’da Cihangir’de bir olay yerinden alınarak arşive getirildi.'
        ]
      },
      {
        id: 'a2-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri tutanağı (Ek-1)',
        alanlar: [['Tarih', '12 Mayıs 1994, 04.30'], ['Yer', 'Kristal Pasajı, Beyoğlu'], ['Düzenleyen', 'Kom. Mua. Tahsin Bal'], ['Onay', 'Şube Müdür V. Kom. Turgut Bal']],
        metin: [
          'Pasaj 12 Mayıs 1994 Perşembe günü saat 01.40 sularında yanmaya başlamıştır. İhbar 01.44’te yapılmış, itfaiye 01.53’te gelmiştir. Yangın 04.10’da söndürülmüştür.',
          'Pasajın zemin katında 22 dükkân, bodrumunda ortak depo bulunur. Hasar en çok güney koldaki çiçekçi tezgâhı (14 numara) çevresinde ve bodrum deposunun kapısı önünde yoğundur.',
          'Üç kişi ölmüş, iki kişi dumandan çıkarılarak hastaneye sevk edilmiştir. Ölüler: Firdevs Durmaz (61), Yusuf Demirci (70), Şaban Kılıç (40). Yaralılar için Ek-3’e bakınız.',
          'Pasajın elektrik tesisatı eskidir. Hasarın merkezi kesin belirlenemediğinden yangının elektrik kontağından çıktığı değerlendirilmiştir.',
          'KARAR: Elektrik kontağı. Kasıt şüphesi görülmemiştir. Dosyanın kapatılması önerilir.',
          'Kapatma kararı yalnız şube müdürlüğünün yetkisindedir. Onay: Şube Müdür V. Kom. Turgut Bal. Tutanağı düzenleyen: Kom. Mua. Tahsin Bal.'
        ]
      },
      {
        id: 'a2-olu', grup: 'Olay yeri', tur: 'tablo', ad: 'Ölü ve yaralı listesi',
        aciklama: 'Kristal Pasajı yangınında ölenler ve yaralılar.',
        sutunlar: ['Ad', 'Yaş', 'Dükkân', 'Durum'],
        satirlar: [
          ['Firdevs Durmaz', '61', 'Çiçekçi, 14 no', 'Öldü'],
          ['Yusuf Demirci', '70', 'Saatçi, 9 no', 'Öldü'],
          ['Şaban Kılıç', '40', 'Kunduracı, 17 no', 'Öldü'],
          ['—', '—', 'Yaralı: 2 (bkz. Ek-3)', 'Ek-3 dosyada yok; yerinde kurumuş bir yaprak var']
        ]
      },
      {
        id: 'a2-ihbar', grup: 'Kayıtlar', tur: 'tablo', ad: 'İhbar ve itfaiye kaydı',
        aciklama: 'Beyoğlu itfaiye grup amirliği, 12 Mayıs 1994.',
        sutunlar: ['Saat', 'Kayıt'],
        satirlar: [
          ['01.44', 'Pasaj yangını ihbarı (Beyoğlu); ihbar eden: geçen bir taksi şoförü.'],
          ['01.53', 'İtfaiye ekipleri (dört araç) olay yerinde.'],
          ['02.05', 'Dumanlı bölgeden iki kişi çıkarıldı. Kurtaran: itfaiye ekibi (resmî kayıt).'],
          ['02.40', 'İki yaralı Beyoğlu Devlet Hastanesi acil servisine sevk edildi.'],
          ['04.10', 'Yangın söndürüldü.']
        ]
      },
      {
        id: 'a2-bakim', grup: 'Kayıtlar', tur: 'tablo', ad: 'Pasaj elektrik bakım defteri (Ek-5)',
        aciklama: 'Pasaj yönetiminin tuttuğu defter.',
        sutunlar: ['Tarih', 'İş', 'Yapan'],
        satirlar: [
          ['9 Nisan 1994', 'Zemin kat ana sigorta panosu yenilendi: altı sigorta, topraklama ölçüldü, kablo uçları değiştirildi.', 'Cevat Yücel, elektrikçi'],
          ['9 Nisan 1994', 'Not: “Tesisat sağlam, bir yıl bakım gerektirmez.”', 'Cevat Yücel, elektrikçi'],
          ['2 Mayıs 1994', 'Elektrikçi sözleşmesi sona erdirildi; yönetim başka usta tutacak.', 'Pasaj yönetimi'],
          ['—', 'Yangına kadar başka bir arıza kaydı ya da müdahale yok.', '—']
        ]
      },
      {
        id: 'a2-tur', grup: 'Kayıtlar', tur: 'tablo', ad: 'Bekçi saat kontrol cihazı dökümü',
        aciklama: 'Gece bekçisinin her kontrol noktasında bastığı cihazın dökümü, 11–12 Mayıs 1994.',
        sutunlar: ['Saat', 'Kontrol noktası'],
        satirlar: [
          ['22.00', 'Ana kapı'],
          ['23.00', 'Ana kapı'],
          ['00.00', 'Kuzey kol'],
          ['01.00', 'Güney kol (çiçekçi tezgâhının kolu)'],
          ['01.20', 'Kuzey kol'],
          ['01.35', 'Bodrum deposu kapısı'],
          ['—', '01.35’ten sonra cihaz hiç kullanılmamış.']
        ]
      },
      {
        id: 'a2-sozlesme', grup: 'Kayıtlar', tur: 'rapor', ad: 'Satış sözleşmesi taslağı',
        alanlar: [['Tarih', '10 Mayıs 1994'], ['Taraflar', 'Kristal Pasajı Hissedarlar Kurulu (satıcı) / Ayvaz Yapı İnşaat, adına Selçuk Ayvaz (alıcı)'], ['Konu', 'Pasajın bulunduğu arsa ve yapı']],
        metin: [
          'Taslak, Ayvaz Yapı’nın avukatınca hazırlanmıştır. Satış bedeli: 38.000.000.000 TL; pasajın bir yıl önceki ekspertiz değerinin yaklaşık altıda biri.',
          'Madde 3: “Satıcı, yapının yangın, kullanım dışı kalma ya da yıkılma durumunda bile bedelde değişiklik talep etmeyecektir.”',
          'Madde 7: “Tapu devri, alıcının talebinden sonra en geç üç iş günü içinde yapılacaktır.”',
          'Alıcı imzası atılmıştır: Selçuk Ayvaz. Satıcı imzası boş. Kenarda el yazısıyla: “Kurul toplantısı 14 Mayıs.”'
        ]
      },
      {
        id: 'a2-tapu', grup: 'Kayıtlar', tur: 'tablo', ad: 'Tapu devri kaydı',
        aciklama: 'Beyoğlu Tapu Müdürlüğü, Kristal Pasajı arsası.',
        sutunlar: ['Tarih', 'İşlem', 'Not'],
        satirlar: [
          ['12 Mayıs 1994, 14.20', 'Devir başvurusu alındı (Ayvaz Yapı).', 'Yangın söndürüleli on saat olmuş.'],
          ['14 Mayıs 1994', 'Hissedarlar kurulu satışı onayladı.', '—'],
          ['16 Mayıs 1994, Pazartesi', 'Tescil edildi. Müdür: Vedat Karaca.', 'Başvurudan dört gün, iki iş günü sonra.'],
          ['—', 'Aynı yıl müdürlükte yapılan 41 devir işleminin ortalama süresi 26 gündür.', '—']
        ]
      },
      {
        id: 'a2-yirtik', grup: 'İtfaiye', tur: 'bulmaca', tip: 'sirala', stil: 'yirtik', ad: 'İtfaiye arşivinden çıkan yanık rapor parçaları',
        aciklama: 'İtfaiye Daire Başkanlığı arşivinde, 1994 raporunun yanık bir nüshası bulundu. Altı parça, sayfanın üstünden altına doğru birleştirilince okunacak. Her parçanın alt satırında sayfa konumu yazılı.',
        kartlar: [
          { id: 'p1', t: 'İTFAİYE BİLİRKİŞİ RAPORU, 13 Mayıs 1994. Konu: Kristal Pasajı yangını.', alt: 'sayfa başı' },
          { id: 'p2', t: 'Yangın tek odaktan değil, iki ayrı noktadan, aynı anda başlamıştır:', alt: 'birinci paragraf, ilk satır' },
          { id: 'p3', t: 'zemin kat güney kolu (14 numaralı dükkân önü) ve bodrum deposunun kapısı.', alt: 'birinci paragraf, ikinci satır' },
          { id: 'p4', t: 'Her iki noktada da döşemede gaz yağı kokusu ve akıtma izleri vardır.', alt: 'ikinci paragraf' },
          { id: 'p5', t: 'Sigorta panosu hasarsızdır; sigortalar atmamıştır. Kontak ihtimali yoktur.', alt: 'üçüncü paragraf' },
          { id: 'p6', t: 'Sonuç: Yangın kasıtlıdır. (Ek-2, 2 sayfa)', alt: 'sayfa sonu' }
        ],
        dogru: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'],
        acar: ['a2-itfaiye'],
        basari: 'Parçalar birleşti: itfaiyenin gerçek raporu dosyadan neden çıkarılmış, anlaşıldı. Rapor tam metniyle dosyaya girdi.'
      },
      {
        id: 'a2-itfaiye', grup: 'İtfaiye', tur: 'rapor', ad: 'İtfaiye bilirkişi raporu (Ek-2)', kilitli: true,
        alanlar: [['Rapor', '13 Mayıs 1994'], ['Bilirkişi', 'İtfaiye Müh. Aydın Kaya'], ['Kaynak', 'İtfaiye arşivi; yanık nüshanın parçaları birleştirildi']],
        metin: [
          'Yangın iki ayrı noktadan, aynı anda başlamıştır: zemin kat güney kolu (14 numaralı dükkân önü) ve bodrum deposu kapısı. İki nokta arası yaklaşık kırk metredir.',
          'Her iki noktada da döşemede gaz yağı kokusu ve akıtma izleri vardır; yanıcı sıvı döşeme boyunca damla damla yayılmıştır.',
          'Zemin kat ana sigorta panosu hasarsızdır. Tüm sigortalar yerindedir ve atmamıştır; elektrik kontağı yangınlarında sigorta atar.',
          'Sonuç: Yangın kasıtlıdır. Elektrik kontağı ihtimali yoktur. Rapor, şube müdürlüğüne 13 Mayıs 1994’te elden teslim edilmiştir.'
        ]
      },
      {
        id: 'a2-zaman', grup: 'Kayıtlar', tur: 'bulmaca', tip: 'sirala', ad: 'Yangın gecesi ve devrin takvimi',
        aciklama: 'Sözleşme taslağı, bekçi cihazı, itfaiye kaydı ve tapu defteri aynı olayın ayrı ayrı parçalarını tutuyor. Hepsini tek bir takvime diz.',
        kartlar: [
          { id: 'a', t: 'Ayvaz Yapı’nın imzalı satış taslağı hazır', alt: '10 Mayıs, sözleşme taslağı' },
          { id: 'b', t: 'Bekçi nöbete başlıyor', alt: '11 Mayıs 22.00, cihaz dökümü' },
          { id: 'c', t: 'Bekçi bodrum deposu noktasına son kez basıyor', alt: '12 Mayıs 01.35, cihaz dökümü' },
          { id: 'd', t: 'Yangın ihbarı yapılıyor', alt: '12 Mayıs 01.44, itfaiye kaydı' },
          { id: 'e', t: 'Dumandan iki kişi çıkarılıyor', alt: '12 Mayıs 02.05, itfaiye kaydı' },
          { id: 'f', t: 'Ayvaz Yapı tapu devri için başvuruyor', alt: '12 Mayıs 14.20, tapu defteri' },
          { id: 'g', t: 'Tapu devri tescil ediliyor', alt: '16 Mayıs, tapu defteri' }
        ],
        dogru: ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
        acar: ['a2-esnaf'],
        basari: 'Takvim tamam: sözleşme yangından iki gün önce imzalı, devir başvurusu yangın söndüğünden on saat sonra. Pasajın hayatta kalan bir esnafı ifade vermeye geldi.'
      },
      {
        id: 'a2-esnaf', grup: 'Tanıklar', tur: 'rapor', ad: 'Esnaf beyanı: Şükrü Efendi (2026)', kilitli: true,
        alanlar: [['Tarih', '19 Ocak 2026'], ['Tanık', 'Şükrü Efendi (84), pasajın eski kitapçısı'], ['Alan', 'Arşiv İnceleme Birimi']],
        metin: [
          'Kristal Pasajı’nda otuz esnaf vardık. O gece üç kişi öldü: Firdevs Hanım, Yusuf Usta, Şaban. İkisi dükkânda yatardı, biri geç kalmıştı.',
          'Firdevs Hanım çiçekçiydi, çok sevilirdi. Bir oğlu vardı, sessiz bir adamdı; tezgâha yardıma gelir, konuşmazdı. Bir de çırağı vardı; çırağı sonra polis oldu, duydum.',
          'Yangından iki hafta önce Selçuk Bey’in adamları dükkân dükkân dolaşıp “sat gitsin” diyorlardı. Kimse satmadı. Nazmi’yi o sabah gördüm, kül içindeydi, konuşmadı.'
        ]
      },
      {
        id: 'a2-nazmi1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Nazmi Uçar (1)', kisi: 'Nazmi',
        satirlar: [
          { k: 'S', t: '(12 Mayıs 1994, sabah. Kom. Mua. Tahsin Bal.)' },
          { k: 'C', id: 'na1a', t: 'Gece nöbetteydim. Saat birden sonra kulübeye çekildim, uyuyakalmışım. Hiçbir şey görmedim, hiçbir şey duymadım.' },
          { k: 'C', id: 'na1b', t: 'Pasajın kapıları sabaha kadar kilitliydi. Anahtarlar bende. İçeri kimse girmedi.' },
          { k: 'C', id: 'na1c', t: 'Duman kokusuyla uyandım, kapıya koştum, kendimi dışarı attım. Yaralı değilim.' },
          { k: 'G', t: 'Ellerini dizlerinin arasına sıkıştırmış; gözlerini masaya dikiyor.' }
        ]
      },
      {
        id: 'a2-nazmi2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Nazmi Uçar (2), yanlış dosyalanmış', kisi: 'Nazmi', kilitli: true,
        satirlar: [
          { k: 'S', t: '(13 Mayıs 1994. Kom. Mua. Tahsin Bal’ın yazdığı bu ifade dosyaya girmemiş; Selçuk Ayvaz’ın ifade tutanağının arkasında, Ek-4’ün arasında bulundu.)' },
          { k: 'C', id: 'na2a', t: 'Selçuk Bey’in adamı Bilal akşam sekizde pasajın arka kapısından geldi. Kulübeye bir bidon bıraktı; içi gaz yağıymış.' },
          { k: 'C', id: 'na2b', t: 'Bana “dükkânlar boşken, iki yerden, çabuk söner, sigorta parası alınır, kimsenin burnu kanamaz” dediler. Para verdiler, kabul ettim.' },
          { k: 'C', id: 'na2c', t: 'Saat birde güney kolda, sonra bodrumda döktüm, çaktım. Çıkıp kapıyı kilitledim. İçeride kimse kalmadı sanıyordum.' },
          { k: 'C', id: 'na2d', t: 'Çiçekçi hanım akşam tezgâhı kapatıp gitmişti. Geri döndüğünü bilmiyordum, Allah şahidim olsun.' }
        ]
      },
      {
        id: 'a2-selcuk1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Selçuk Ayvaz', kisi: 'Selçuk',
        satirlar: [
          { k: 'S', t: '(14 Mayıs 1994. Kom. Mua. Tahsin Bal.)' },
          { k: 'C', id: 'se1a', t: 'Pasajı satın alma fikri yangından sonra doğdu. O geceden önce o arsayla hiçbir ilgim yoktu.' },
          { k: 'C', id: 'se1b', t: 'Yangın gecesi İzmir’de, bir otelde kalıyordum. Otel kaydı var.' },
          { k: 'C', id: 'se1c', t: 'Ben iş adamıyım, kimseye zarar vermem. O pasaj eskiydi; yanması şehre bile hayır oldu.' },
          { k: 'G', t: 'Saatine bakıyor, parmaklarıyla masaya vuruyor.' }
        ]
      },
      {
        id: 'a2-vedat1', grup: 'Sorgular', tur: 'sorgu', ad: 'Yazılı beyan: Vedat Karaca', kisi: 'Vedat',
        satirlar: [
          { k: 'S', t: '(16 Mayıs 1994. Kom. Mua. Tahsin Bal’ın sorularına yazılı cevap.)' },
          { k: 'C', id: 've1a', t: 'Pasaj arsasının devri olağan bir işlemdir. Başvurular haftalar, çoğu zaman aylar sürer; bu da öyle yürüdü.' },
          { k: 'C', id: 've1b', t: 'Ayvaz Yapı ile özel hiçbir ilişkim yok. Selçuk Bey’i resmî işlerde bir iki kez gördüm.' },
          { k: 'G', t: 'Gömleğinin yakasını gevşetiyor.' }
        ]
      },
      {
        id: 'a2-cevat1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Cevat Yücel (1)', kisi: 'Cevat',
        satirlar: [
          { k: 'S', t: '(13 Mayıs 1994. Kom. Mua. Tahsin Bal.)' },
          { k: 'C', id: 'ce1a', t: 'Pasajın tesisatı eskiydi. Bakımını ben yapmadım; benim işim değildi.' },
          { k: 'C', id: 'ce1b', t: 'O gece evdeydim, uyuyordum. Yangını sabah öğrendim.' },
          { k: 'C', id: 'ce1c', t: 'Pasaj yönetimiyle aram bozuktu, evet. Ücretimi ödemediler, sözleşmemi bitirdiler.' },
          { k: 'G', t: 'Ellerini pantolonuna silip duruyor.' }
        ]
      },
      {
        id: 'a2-cevat2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Cevat Yücel (2)', kisi: 'Cevat', kilitli: true,
        satirlar: [
          { k: 'S', t: '(Mayıs 1994. Dosyaya girmemiş; Ek-5’in arkasına katlanmış.)' },
          { k: 'C', id: 'ce2a', t: 'Bakımını ben yapmıştım. Sigortaları nisanda yeniledim, sağlamdı. Kontak denirse suç bana kalır diye susmuştum.' },
          { k: 'C', id: 'ce2b', t: 'Yangın akşamı sekize doğru pasajın arka kapısında Selçuk Bey’in adamı Bilal’i elinde bir bidonla gördüm; bekçi kulübesine girdi.' },
          { k: 'C', id: 'ce2c', t: 'Bilal sonra bana geldi: “Ağzını açma.” Korktum. Açmadım.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'a2-c1', ifade: 'na1a', kanit: 'a2-tur', satir: ['r5', 'r6'], acar: ['a2-nazmi2'], sonuc: 'Nazmi saat birden sonra kulübede uyuyakaldığını söylemişti; kontrol cihazına göre 01.35’te bodrum deposu noktasına basmış, ondan sonra hiç kullanmamış. Nazmi’nin gizli kalmış ikinci ifadesi dosyadan çıktı.' },
      { id: 'a2-c2', ifade: 'se1a', kanit: 'a2-sozlesme', satir: ['a0', 'm3'], acar: [], sonuc: 'Selçuk pasaj fikrinin yangından sonra doğduğunu söylemişti; yangından iki gün önce, 10 Mayıs’ta, kendi imzasıyla satış sözleşmesi taslağı hazırlanmıştı.' },
      { id: 'a2-c3', ifade: 've1a', kanit: 'a2-tapu', satir: ['r2', 'r3'], acar: [], sonuc: 'Vedat devrin olağan sürede, haftalar içinde yapıldığını yazmıştı; tapu kaydına göre başvuru 12 Mayıs’ta alınmış, tescil 16 Mayıs’ta, yani iki iş günü içinde yapılmış. Aynı yıl devirlerin ortalaması 26 gün.' },
      { id: 'a2-c4', ifade: 'ce1a', kanit: 'a2-bakim', satir: ['r0', 'r1'], acar: ['a2-cevat2'], sonuc: 'Cevat bakımı yapmadığını söylemişti; bakım defterine göre 9 Nisan’da sigorta panosunu yenilemiş, “tesisat sağlam” yazmış. Cevat yeniden ifade verdi.' }
    ],
    rapor: {
      sorular: [
        {
          id: 'katil', soru: 'Yangını kim çıkardı?',
          secenekler: [
            { id: 'nazmi', t: 'Bekçi Nazmi Uçar' },
            { id: 'cevat', t: 'Elektrikçi Cevat Yücel' },
            { id: 'selcuk', t: 'Müteahhit Selçuk Ayvaz' },
            { id: 'kontak', t: 'Kimse; yangın gerçekten elektrik kontağıydı' }
          ],
          dogru: 'nazmi',
          ret: 'Savcı: “Yangını çıkaran, o gece pasajda bulunup içeri girebilen ve çıkabilen biri olmalı. Kimin kapıları kilitleyip hiçbir şey görmediğini söylediğine bakın.”'
        },
        {
          id: 'yaptiran', soru: 'Yangını kim yaptırdı?',
          secenekler: [
            { id: 'selcuk', t: 'Pasajı satın almak isteyen inşaat şirketinin sahibi' },
            { id: 'vedat', t: 'Arsa devrini iki iş gününde tescil eden tapu müdürü' },
            { id: 'cevat', t: 'Sözleşmesi bitirilen ve kızgın olan pasaj elektrikçisi' },
            { id: 'kendi', t: 'Kimse; bekçi kendi başına, kendi kararıyla yaktı' }
          ],
          dogru: 'selcuk',
          ret: 'Savcı: “Yangından kimin ne kazandığı yetmez; kimin yangından önce hazırlık yaptığını gösteren bir kâğıt var mı?”'
        },
        {
          id: 'karar', soru: 'Elektrik kontağı kararını kim yazdırdı?',
          secenekler: [
            { id: 'turgut', t: 'Şube Müdür V. Kom. Turgut Bal' },
            { id: 'tahsin', t: 'Tutanağı düzenleyen Kom. Mua. Tahsin Bal' },
            { id: 'itfaiye', t: 'Raporu yazan itfaiye bilirkişisi' },
            { id: 'kurul', t: 'Pasaj Hissedarlar Kurulu başkanı' }
          ],
          dogru: 'turgut',
          ret: 'Savcı: “Tutanağı yazanla kararı verenin aynı kişi olması gerekmez. Kapatma yetkisi kimde, tutanak ne diyor?”'
        }
      ],
      kanit: {
        anahtar: ['a2-olay', 'a2-itfaiye', 'a2-nazmi2', 'a2-sozlesme', 'a2-tapu', 'a2-tur', 'a2-bakim', 'a2-cevat2', 'a2-ihbar', 'a2-kapak'],
        agirlar: ['a2-itfaiye', 'a2-nazmi2', 'a2-cevat2', 'a2-tapu', 'a2-tur', 'a2-sozlesme', 'a2-bakim'],
        agir: 2
      },
      ekSorular: [
        {
          soru: 'İtfaiyenin Ek-2 raporu dosyadan neden çıkarılmıştı?',
          secenekler: [
            { id: 'kasit', t: 'Kontak kararına aykırı olduğu için; yangının kasten çıkarıldığını söylüyordu.' },
            { id: 'yandi', t: 'Hasarlı olduğu için; yangında yanmış, dosyadan çıkarılması gerekmişti.' },
            { id: 'gizli', t: 'Gizli bilgi içerdiği için; savcılığa ayrıca elden gönderilmişti.' },
            { id: 'geri', t: 'Hatalı yazıldığı için; itfaiye kendisi geri çekmişti.' }
          ],
          dogru: 'kasit'
        },
        {
          soru: 'Satış sözleşmesi taslağının 10 Mayıs’ta imzalı hazır olması neyi gösteriyor?',
          secenekler: [
            { id: 'plan', t: 'Pasajın yanmasının ve satışın yangından önce tasarlandığını.' },
            { id: 'kurul', t: 'Hissedarların yangından önce satışa razı olduğunu.' },
            { id: 'geri', t: 'Taslağın sonradan geriye tarihlendiğini.' },
            { id: 'avukat', t: 'Ayvaz Yapı avukatının sıradan bir ön hazırlık yaptığını.' }
          ],
          dogru: 'plan'
        },
        {
          soru: 'Ek-3’ün yerine bir yaprak bırakılması dosya hakkında ne söylüyor?',
          secenekler: [
            { id: 'oynandi', t: 'Yaralı listesinin sonradan çıkarıldığını; dosyayla oynandığını.' },
            { id: 'yazilmadi', t: 'Yaralı listesinin hiç yazılmadığını.' },
            { id: 'oldu', t: 'Yaralıların sonradan öldüğünü, listenin bu yüzden kalktığını.' },
            { id: 'koruma', t: 'Yaprağın arşivde sayfa korumak için konduğunu.' }
          ],
          dogru: 'oynandi'
        }
      ]
    },
    itiraf: [
      'Dosya 1994/0512, otuz iki yıl sonra yeniden açıldı ve kapandı: Kristal Pasajı yangını elektrik kontağı değildi.',
      'Bekçi Nazmi Uçar’ın (2001’de öldü) yanlış dosyaya sıkışmış ikinci ifadesine göre pasajı iki noktadan o yaktı; gaz yağını Selçuk Ayvaz’ın adamı Bilal getirmişti. Pasaj, yangından dört gün sonra, tapu müdürü Vedat Karaca’nın imzasıyla, normal sürenin onda biri kadar bir sürede Ayvaz Yapı’ya geçti. Kontak kararı, Şube Müdür V. Kom. Turgut Bal’ın onayıyla tutanağa yazıldı; itfaiyenin yangının kasıtlı olduğunu söyleyen raporu dosyadan çıkarıldı.',
      'Cevat Yücel (82) bu hafta ifade verdi: “Bidonu gördüm, sustum. Otuz iki yıl.” Selçuk Ayvaz’ın (74) avukatı yazılı bir açıklama gönderdi: müvekkili beyanda bulunmayacak; yangının üzerinden otuz yıl geçmiş, zamanaşımı 12 Mayıs 2024’te dolmuş, kimse yargılanamaz.',
      'Dosya kapağının köşesindeki yeşil mürekkepli “12.05.2024” yazısı, zamanaşımının son gününü gösteriyor. Kim yazdı, ne zaman? Dosyada bunu söyleyen bir şey yok.',
      'Yaralı: 2. Ek-3 yok; yerinde bir yaprak var. O gece dumandan çıkarılan iki kişi kimdi?'
    ]
  });

  // ---- sorgu profilleri (1994 ifadelerinin yeniden okunuşu) ----
  var B2 = {
    pasaj: ['pasaj', 'kristal', 'dukkan', 'esnaf'],
    yangin: ['yangin', 'yandi', 'alev', 'duman', 'ates'],
    gaz: ['gaz yagi', 'bidon', 'benzin', 'yanici', 'akitma', 'doktu'],
    kontak: ['kontak', 'elektrik', 'sigorta', 'tesisat', 'pano', 'kablo', 'bakim'],
    nazmi: ['nazmi', 'bekci', 'nobet', 'kulube', 'tur kart', 'kontrol'],
    selcuk: ['selcuk', 'ayvaz', 'muteahhit', 'insaat', 'alici'],
    vedat: ['vedat', 'tapu', 'devir', 'tescil'],
    cevat: ['cevat', 'elektrikci'],
    bilal: ['bilal', 'adami', 'adamlari', 'sofor'],
    firdevs: ['firdevs', 'cicekci', 'tezgah'],
    olu: ['olu', 'olen', 'yusuf', 'saban', 'saatci', 'kunduraci', 'yarali'],
    karar: ['turgut', 'tahsin', 'komiser', 'muavin', 'sube mudur', 'karar', 'tutanak'],
    sozlesme: ['sozlesme', 'taslak', '10 mayis', 'satis', 'imza', 'bedel', 'satin'],
    para: ['para', 'rusvet', 'zarf', 'milyar', 'maas', 'ucret'],
    gece: ['o gece', '12 mayis', '11 mayis', 'yangin gecesi', 'yangin aksami'],
    ifade: ['ifade', 'ikinci ifade', 'tutanak', 'yazdirdi'],
    itfaiye: ['itfaiye', 'bilirkisi', 'rapor', 'iki nokta', 'iki yer']
  };
  var B2_KONU = 'o gece, pasaj, yangın, gaz yağı, kontak, bakım, sözleşme, tapu devri, para';
  var SERBEST2 = ['Bunu bilemem Komiserim.', 'O konuda söyleyeceğim bir şey yok.', 'Anlamadım. Başka türlü sorar mısınız?'];

  S.ornekEkle('ana-02', {
    _: [
      { baslik: 'O gece', sorular: ['12 Mayıs gecesi nerede olduğunu anlat.', 'Yangını ilk kim fark etti?', { q: 'Bu saat kayıtları seninle uyuşuyor mu?', gerek: { belge: 'a2-tur' } }] },
      { baslik: 'Pasaj ve para', sorular: ['Pasajın satılması kime yarıyordu?', 'Yangın çıkarsa kim kazanır?', { q: 'Bu tarih sana ne ifade ediyor?', gerek: { belge: 'a2-sozlesme' } }] }
    ],
    'ana2-nazmi': [{ baslik: 'Nazmi', sorular: ['Saat birden sonra ne yaptın?', 'Kulübenin anahtarları kimde?', { q: 'Bodrum noktasına neden bastın?', gerek: { belge: 'a2-tur' } }] }],
    'ana2-selcuk': [{ baslik: 'Selçuk', sorular: ['Pasajı neden almak istedin?', 'İzmir’de gece nerede kaldın?', { q: 'Bu taslakta imzan kimin?', gerek: { belge: 'a2-sozlesme' } }] }],
    'ana2-vedat': [{ baslik: 'Vedat', sorular: ['Devir işlemi ne kadar sürer?', 'Ayvaz Yapı’yı nereden tanıyorsun?', { q: 'İki iş günü neden yetti?', gerek: { belge: 'a2-tapu' } }] }],
    'ana2-cevat': [{ baslik: 'Cevat', sorular: ['Pasajda en son ne zaman çalıştın?', 'Sigortalar nasıl bir durumdaydı?', { q: 'Bakım defterindeki imza senin mi?', gerek: { belge: 'a2-bakim' } }] }]
  });

  S.ekle('ana-02/ana2-nazmi', {
    ad: 'Nazmi', konuAdlari: B2_KONU, serbest: SERBEST2,
    agirlar: ['a2-tur', 'a2-itfaiye', 'a2-nazmi2', 'a2-cevat2', 'a2-ihbar'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Nazmi Uçar. Elli iki yaşındayım. Yedi yıldır Kristal Pasajı’nın gece bekçisiyim.' },
      {
        id: 'aksam', k: k(K.aksam, B2.gece, K.cikis, ['uyu', 'kulube']), ifade: function (x) { return (x.goster('a2-tur') || x.celiski('a2-c1')) ? null : { id: 'na1a', t: 'Saat birden sonra kulübeye çekildim, uyuyakalmışım.' }; },
        c: function (x) {
          if (x.goster('a2-tur') || x.celiski('a2-c1')) return 'Birde güney koldaydım, sonra bodrumun kapısına bastım. Kulübede uyumadım. [Gözlem: Başını öne eğiyor.]';
          return 'Gece nöbetteydim. Saat birden sonra kulübeye çekildim, uyuyakalmışım. Hiçbir şey görmedim, hiçbir şey duymadım.';
        }
      },
      { id: 'tur', w: 2, k: ['tur kart', 'cihaz', 'saat kontrol', 'kontrol noktasi', 'basti', 'bodrum'], c: function (x) { return (x.goster('a2-tur') || x.celiski('a2-c1')) ? 'Cihaz gece boyunca her noktada bastığım yeri yazar. Bodrum saat 01.35. Sonra bırakıp çıktım, evet. [Gözlem: Sesi kısılıyor.]' : 'Cihazı taşırım, her saat başı basarım. Ne yazdığına bakmam.'; } },
      { id: 'kapi', w: 1.4, k: ['kapi', 'anahtar', 'kilit', 'arka kapi'], ifade: { id: 'na1b', t: 'Pasajın kapıları sabaha kadar kilitliydi; içeri kimse girmedi.' }, c: function (x) { return x.goster('a2-cevat2') ? 'Arka kapının anahtarı bende, ama bir ikincisi var; Bilal’e gece açtım, bir bidon bırakacak dedi.' : 'Pasajın kapıları sabaha kadar kilitliydi; içeri kimse girmedi.'; } },
      { id: 'duman', k: ['duman', 'uyandin', 'yarali', 'kendini', 'disari'], ifade: { id: 'na1c', t: 'Duman kokusuyla uyandım, kendimi dışarı attım. Yaralı değilim.' }, c: 'Duman kokusuyla uyandım, kapıya koştum, kendimi dışarı attım. Yaralı değilim.' },
      { id: 'yangin', k: k(B2.yangin, B2.kontak), c: function (x) { return x.goster('a2-itfaiye') ? 'İki yerden başlamış, diyorsunuz. [Gözlem: Gözlerini kapatıyor.] Ben söylemedim.' : 'Yangın nasıl başladı bilmiyorum; kontak derler, tesisat eskiydi.'; } },
      { id: 'gaz', w: 2, k: B2.gaz, c: function (x) { return (x.goster('a2-itfaiye') || x.goster('a2-cevat2') || x.celiski('a2-c1')) ? 'Bir bidon vardı, evet. Gaz yağı. Kulübeye bırakıldı. [Gözlem: Gözlerini kaçırıyor.]' : 'Gaz yağı mı? Kulübede soba için kırk litrelik bir bidon dururdu, yangınla ilgisi yok.'; } },
      { id: 'selcuk', w: 1.4, k: B2.selcuk, c: function (x) { return x.celiski('a2-c1') ? 'Selçuk Bey’i bilirim, pasajı almak istiyordu. Adamı Bilal bana para getirdi. [Gözlem: Ellerini kenetliyor.]' : 'Selçuk Bey mi? Pasajı almak istiyordu, esnaf konuşurdu. Ben karışmam.'; } },
      { id: 'bilal', w: 1.6, k: B2.bilal, c: function (x) { return (x.celiski('a2-c1') || x.goster('a2-cevat2')) ? 'Bilal akşam sekizde geldi, arka kapıdan. Bir bidon, bir zarf. Zarfta para vardı. Ben aldım.' : 'Bilal kim? Tanımam.'; } },
      { id: 'para', k: B2.para, c: function (x) { return x.celiski('a2-c1') ? 'Para verdiler. Üç maaş. Kızımın düğünü vardı, borcum vardı.' : 'Maaşım belli, bekçiyim. Başka para görmedim.'; } },
      { id: 'firdevs', w: 1.4, k: B2.firdevs, c: 'Firdevs Hanım her akşam tezgâhı toplar, sekizde giderdi. Güzel kadındı, karanfilleri meşhurdu. O gece de gitmişti.' },
      { id: 'olu', k: B2.olu, c: 'Yusuf Usta’yı, Şaban’ı yıllardır bilirim. İkisi dükkânda yatardı bazen. Allah rahmet eylesin.' },
      { id: 'cevat', w: 1.4, k: B2.cevat, c: 'Cevat Usta’yı bilirim; hakkını yememişlerdi, küsmüştü. Yangın gecesi pasajda mıydı, bilmem.' },
      { id: 'vedat', k: B2.vedat, c: 'Tapu müdürünü tanımam. Pasajın arsasıyla ne işi olur?' },
      { id: 'karar', k: B2.karar, c: 'Kom. Tahsin Bey’e söyledim, kaldım uyuyakalmışım. Başkasına bir şey söylemedim.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Kimin yaktığını nereden bileyim? Pasajı kim isterse o bilir.' },
      {
        id: 'katil', k: k(K.katil, ['yaktin', 'sen yaktin', 'sen mi']), c: function (x) {
          return itiraf(x, 3, [
            'Yaktım. [Gözlem: Uzun bir sessizlik.] Selçuk Bey’in adamı bidonu getirdi, parayı verdi. “Sigorta alır, kimseye bir şey olmaz” dediler.',
            'Saat birde güney kolda, sonra bodrumda döktüm. Çaktım, çıktım, kapıyı kilitledim. İçeride kimse yok sanıyordum.',
            'Çiçekçi hanım akşam gitmişti. Dönmüş. Bilmiyordum. Allah beni affetmez. [Gözlem: Yüzünü ellerinin arasına gömüyor.]'
          ], 'Ben mi? Ben bekçiyim Komiserim, yakılacak şeyi koruyan adamım. Hiçbir şey görmedim.');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Eksik söyledim. Hepsini söyleyemedim. [Gözlem: Boğazını temizliyor.]' : 'Doğru söylüyorum.'; } }
    ],
    devam: { aksam: true, tur: true, para: true, katil: true },
    belge: {
      'a2-tur': 'Cihaz... [Gözlem: Kâğıdı uzun süre tutuyor.] Bodrum 01.35. Doğru.',
      'a2-itfaiye': 'İki yerden... gaz yağı. [Gözlem: Gözlerini kapatıyor.]',
      'a2-nazmi2': 'Bu... benim sözlerim. Başka kimse görmedi sanmıştım.',
      'a2-cevat2': 'Cevat Usta görmüş demek. [Gözlem: Başını eğiyor.]',
      'a2-ihbar': 'Taksi şoförü ihbar etmiş. Ben yetişemedim.',
      'a2-olu': 'Firdevs Hanım... [Gözlem: Gözleri doluyor.]',
      _: 'Bu belgeye dair bir şey bilmiyorum.'
    }
  });

  S.ekle('ana-02/ana2-selcuk', {
    ad: 'Selçuk', konuAdlari: B2_KONU, serbest: SERBEST2,
    agirlar: ['a2-sozlesme', 'a2-tapu', 'a2-nazmi2', 'a2-itfaiye', 'a2-cevat2'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Selçuk Ayvaz. Kırk iki yaşındayım. Ayvaz Yapı’nın sahibiyim; Beyoğlu’nda üç inşaatım var.' },
      { id: 'aksam', k: k(K.aksam, B2.gece, ['izmir', 'otel']), ifade: { id: 'se1b', t: 'Yangın gecesi İzmir’de, bir otelde kalıyordum.' }, c: 'İzmir’deydim, Konak’ta bir otelde. Fatura var, resepsiyon gördü. Sabah haberi telefonla aldım.' },
      {
        id: 'sozlesme', w: 2, k: B2.sozlesme, ifade: function (x) { return (x.goster('a2-sozlesme') || x.celiski('a2-c2')) ? null : { id: 'se1a', t: 'Pasajı satın alma fikri yangından sonra doğdu.' }; },
        c: function (x) {
          if (x.goster('a2-sozlesme') || x.celiski('a2-c2')) return 'O taslak avukatımın işiydi, hazırlık. Satın almak isteyen biri taslak hazırlar, bunda suç yok. [Gözlem: Boynundaki damarı ovuşturuyor.]';
          return 'Pasajı satın alma fikri yangından sonra doğdu. O geceden önce o arsayla hiçbir ilgim yoktu.';
        }
      },
      { id: 'tapu', w: 1.4, k: B2.vedat, c: function (x) { return x.goster('a2-tapu') ? 'Devir hızlı oldu, çünkü hissedarlar bir an önce kurtulmak istiyordu. Müdür Bey çalışkan bir adamdır.' : 'Tapu müdürünü iki kez gördüm, resmî iş. Başka bir şey yok.'; } },
      { id: 'pasaj', k: B2.pasaj, c: 'Kristal Pasajı eski bir yapıydı; kullanılmaz hâlde. Yerine bir iş merkezi yapılacaktı, şehre fayda.' },
      { id: 'yangin', k: k(B2.yangin, B2.kontak), c: 'Yangının elektrik kontağından çıktığını duydum; polis kararı verdi, ben de sevindim. Kimse benim hakkımda kuşkulanmasın.' },
      { id: 'gaz', w: 2, k: B2.gaz, c: function (x) { return x.goster('a2-nazmi2') || x.goster('a2-cevat2') ? 'Bidon mu? Ben şirketin şoförüne gaz yağı almasını söylemişimdir, sobalar için. Pasajla ne ilgisi? [Gözlem: Ceketinin önünü ilikliyor.]' : 'Gaz yağıyla ne işim olur?'; } },
      { id: 'nazmi', w: 1.4, k: B2.nazmi, c: function (x) { return x.goster('a2-nazmi2') ? 'Bekçiyi bir kez gördüm. Para verdiğim yok; adamlarım ne yaptı bilmem.' : 'Bekçi mi? Tanımam, adını ilk defa duyuyorum.'; } },
      { id: 'bilal', w: 1.6, k: B2.bilal, c: function (x) { return x.goster('a2-cevat2') || x.goster('a2-nazmi2') ? 'Bilal şoförümdür. Yirmi yıldır bende. Ne yaptıysa kendi başınadır.' : 'Şoförüm Bilal. Pasajla ne ilgisi olur?'; } },
      { id: 'para', k: B2.para, c: 'Param var, evet, inşaat işi. Pasajın bedeli adil bir bedeldi; hissedarlar imzaladı.' },
      { id: 'firdevs', w: 1.4, k: B2.firdevs, c: 'Çiçekçi hanımı tanımam. Üç kişi ölmüş, çok üzüldüm.' },
      { id: 'olu', k: B2.olu, c: 'Ölenler için başsağlığı diledim, bir de yardım gönderdim.' },
      { id: 'cevat', w: 1.4, k: B2.cevat, c: 'Elektrikçi mi? Yönetimin adamı, ben tanımam.' },
      { id: 'karar', k: B2.karar, c: 'Komiserlerle işim yok. Yalnız ifade vermeye geldim.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Elektrik kontağı. Polis öyle dedi. Başka ne diyebilirim?' },
      { id: 'katil', k: k(K.katil, ['yaktirdin', 'yaptirdin', 'emir verdin', 'yaktirdiniz', 'yaptirdiniz']), c: function (x) { return x.agir() >= 3 ? 'Avukatımla görüşmeden söyleyeceğim bir şey yok. [Gözlem: Gözlerini sakin bir şekilde kaldırıyor.]' : 'Ben bir iş adamıyım. Ateşle oynayanlarla işim olmaz.'; } },
      { id: 'yalan', k: K.yalan, c: 'Söylediğim her şey belgeli. Siz belge getirin.' }
    ],
    devam: { aksam: true, sozlesme: true, gaz: 'Şoförümün ne yaptığı beni ilgilendirmez.' },
    belge: {
      'a2-sozlesme': 'Avukatımın taslağı. [Gözlem: Saatine bakıyor.] Hazırlık, hepsi bu.',
      'a2-tapu': 'Hissedarlar acele ediyordu, devir hızlı oldu.',
      'a2-nazmi2': 'Bekçi her şeyi söyler, para karşılığı. [Gözlem: Bir an duraksıyor.]',
      'a2-itfaiye': 'İtfaiye raporu mu? Ben görmedim.',
      _: 'Bununla ilgim yok.'
    }
  });

  S.ekle('ana-02/ana2-vedat', {
    ad: 'Vedat', konuAdlari: B2_KONU, serbest: SERBEST2,
    agirlar: ['a2-tapu', 'a2-sozlesme', 'a2-itfaiye', 'a2-nazmi2'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Vedat Karaca. Kırk yedi yaşındayım. Beyoğlu Tapu Müdürü’yüm, on bir yıldır bu görevdeyim.' },
      { id: 'aksam', k: k(K.aksam, B2.gece), c: 'Yangın gecesi evdeydim, Cihangir’de; eşim ve kızım yanımdaydı. Sabah kapıcı haber verdi.' },
      {
        id: 'tapu', w: 2, k: B2.vedat, ifade: function (x) { return (x.goster('a2-tapu') || x.celiski('a2-c3')) ? null : { id: 've1a', t: 'Devir olağan bir işlemdir; haftalar, çoğu zaman aylar sürer.' }; },
        c: function (x) {
          if (x.goster('a2-tapu') || x.celiski('a2-c3')) return 'İki iş gününde tescil ettim, evet. Hissedarlar çabuk istedi, Ayvaz Yapı’nın avukatı her gün geldi. Hepsi evrak tamdı. [Gözlem: Mendilini çıkarıp alnını siliyor.]';
          return 'Devir olağan bir işlemdir. Başvurular haftalar, çoğu zaman aylar sürer; bu da öyle yürüdü.';
        }
      },
      { id: 'selcuk', w: 1.4, k: B2.selcuk, ifade: { id: 've1b', t: 'Ayvaz Yapı ile özel hiçbir ilişkim yok.' }, c: function (x) { return x.goster('a2-sozlesme') ? 'Selçuk Bey’i bilirim; ofisine gittim bir kez, yemek yedik. Ama dostluk değil, iş ilişkisi.' : 'Ayvaz Yapı ile özel hiçbir ilişkim yok. Selçuk Bey’i resmî işlerde bir iki kez gördüm.'; } },
      { id: 'sozlesme', w: 1.6, k: B2.sozlesme, c: function (x) { return x.goster('a2-sozlesme') ? 'Satıcı imzası yoktu, taslaktı. Bana getirilen evrak tamamlanmıştı, taslağı görmedim.' : 'Taslak mı? Ben yalnız tapu işlemini bilirim.'; } },
      { id: 'sure', w: 2, k: ['uc gun', 'dort gun', 'iki is gun', 'neden hizli', 'ortalama', 'bu kadar cabuk', 'cabuk', 'hizli', 'sure', 'kac gun'], c: function (x) { return x.goster('a2-tapu') ? 'Ortalama yirmi altı gün, doğru. Bu iş uzun sürmedi çünkü Ayvaz Yapı’nın avukatı bütün evrakı hazır getirdi. Bir de... telefon geldi. [Gözlem: Ellerini masaya bastırıyor.]' : 'Süre dosyaya göre değişir.'; } },
      { id: 'telefon', k: ['telefon geldi', 'aradi', 'arayan', 'ust makam', 'baski', 'emir', 'kim aradi'], c: function (x) { return x.celiski('a2-c3') ? 'Şube Müdürlüğü’nden biri aradı: “Bir an önce bitsin.” Adını söylemedi. Şube müdürünün odasından aradıklarını söylediler ama sesi tanıyamadım.' : 'Telefonla kimse beni arayıp bir şey söylemedi.'; } },
      { id: 'para', k: B2.para, c: function (x) { return x.celiski('a2-c3') ? 'Bir zarf bıraktılar masama. Açmadım. Sonra evime götürdüm. Bana bir şey söylemeyin, biliyorum.' : 'Paradan neden söz ediyorsunuz? Ben devlet memuruyum.'; } },
      { id: 'pasaj', k: B2.pasaj, c: 'Kristal Pasajı eski, yıpranmış bir yerdi. Hissedarlar sattı, ben tapusunu işledim.' },
      { id: 'yangin', k: k(B2.yangin, B2.kontak), c: 'Yangının nedeni emniyetin işi. Benim tapu defterimde yangın yazmaz.' },
      { id: 'gaz', w: 1.4, k: B2.gaz, c: 'Gaz yağından anlamam.' },
      { id: 'nazmi', w: 1.4, k: B2.nazmi, c: 'Bekçi mi? Tanımam.' },
      { id: 'cevat', w: 1.4, k: B2.cevat, c: 'Elektrikçi mi? Hayır, tanımam.' },
      { id: 'firdevs', w: 1.4, k: B2.firdevs, c: 'Çiçekçi hanım... Ölenler arasındaydı, duydum. Üzüldüm.' },
      { id: 'karar', k: B2.karar, c: 'Komiser Turgut Bey’i tanırım, resmî işlerden. Muavini de gördüm bir kez, genç biri.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Ben tapu müdürüyüm, kimseyi suçlayacak makamda değilim.' },
      { id: 'katil', k: k(K.katil, ['yaktirdin', 'yaptirdin', 'sen mi yaptin']), c: function (x) { return x.agir() >= 3 ? 'Ben kimseyi öldürmedim. Yalnız bir işlemi çabuk yaptım; sonradan ne olduğunu düşünmek istemedim. [Gözlem: Sesi alçalıyor.]' : 'Ben mi? Ben bir memurum.'; } },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Eksik söyledim. İki iş günü çok kısa, haklısınız.' : 'Yalan yok, evrak var.'; } }
    ],
    devam: { tapu: true, sure: true, selcuk: true },
    belge: {
      'a2-tapu': 'İşlem kaydı... [Gözlem: Dudaklarını ısırıyor.] Evet. İki iş günü.',
      'a2-sozlesme': 'Bunu görmedim. Satıcı imzası yok zaten.',
      'a2-itfaiye': 'İtfaiye raporunu bana göstermediler.',
      'a2-olay': 'Tutanağı okudum, kontak yazıyor.',
      _: 'Bu belgeyle ilgim yok.'
    }
  });

  S.ekle('ana-02/ana2-cevat', {
    ad: 'Cevat', konuAdlari: B2_KONU, serbest: SERBEST2,
    agirlar: ['a2-bakim', 'a2-cevat2', 'a2-itfaiye', 'a2-nazmi2'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Cevat Yücel. Elli yaşındayım, elektrikçiyim. Pasajın tesisatını sekiz yıl ben tuttum.' },
      { id: 'aksam', k: k(K.aksam, B2.gece), ifade: { id: 'ce1b', t: 'O gece evdeydim, uyuyordum.' }, c: function (x) { return x.celiski('a2-c4') ? 'Evdeydim ama uyumadım, saat sekize doğru pasaja uğradım, arka kapıdan geçerken Bilal’i gördüm. [Gözlem: Gözlerini kaçırıyor.]' : 'O gece evdeydim, uyuyordum. Yangını sabah öğrendim.'; } },
      {
        id: 'bakim', w: 2, k: B2.kontak, ifade: function (x) { return (x.goster('a2-bakim') || x.celiski('a2-c4')) ? null : { id: 'ce1a', t: 'Pasajın tesisatı eskiydi; bakımını ben yapmadım.' }; },
        c: function (x) {
          if (x.goster('a2-bakim') || x.celiski('a2-c4')) return 'Nisanda panoyu yeniledim, altı sigorta, topraklama. Sağlamdı, yangın kontaktan çıkamaz. Kontak denirse suç bana kalır diye susmuştum. [Gözlem: Eliyle yüzünü kapatıyor.]';
          return 'Pasajın tesisatı eskiydi. Bakımını ben yapmadım; benim işim değildi.';
        }
      },
      { id: 'yonetim', k: ['yonetim', 'ucret', 'isten', 'sozlesme bitir', 'kustu', 'alacak'], ifade: { id: 'ce1c', t: 'Pasaj yönetimiyle aram bozuktu; ücretimi ödemediler.' }, c: 'Üç aylık ücretim ödenmedi. Mayısın başında sözleşmemi bitirdiler. Kızdım, doğru; ama kimsenin pasajını yakacak değilim.' },
      { id: 'bilal', w: 1.6, k: B2.bilal, c: function (x) { return x.celiski('a2-c4') ? 'Bilal Selçuk Bey’in adamı. Akşam sekize doğru arka kapıda, elinde bidon, bekçi kulübesine girdi. Sonra “ağzını açma” dedi.' : 'Selçuk Bey’in adamı Bilal’i tanırım, pasaja çok gelirdi.'; } },
      { id: 'gaz', w: 2, k: B2.gaz, c: function (x) { return x.celiski('a2-c4') ? 'Bidon yirmi litrelikti, kapağı kırmızı. Bekçi kulübesine götürdü. Soba için dedim kendime. Keşke sormuş olsaydım.' : 'Gaz yağı mı? Bekçinin sobası için olabilir.'; } },
      { id: 'nazmi', w: 1.4, k: B2.nazmi, c: 'Nazmi iyi adamdı ama parası azdı. Bir ara borca girdi, sonra rahatladı.' },
      { id: 'selcuk', w: 1.4, k: B2.selcuk, c: 'Selçuk Bey pasajı istiyordu, herkes bilirdi. Dükkâncıları sıkıştırırdı.' },
      { id: 'vedat', w: 1.4, k: B2.vedat, c: 'Tapu müdürünü tanımam. Hissedarlar satmak zorunda kaldı derler.' },
      { id: 'yangin', k: k(B2.yangin, ['kontak']), c: 'İki yerde yanmış olmalı; ben geldiğimde güney kol kömür olmuş, bodrum da. Kontak tek yerden başlar.' },
      { id: 'firdevs', w: 1.4, k: B2.firdevs, c: 'Firdevs Hanım benim dostumdu. Her bayram sepete bir demet karanfil koyardı bana. Çok üzüldüm.' },
      { id: 'olu', k: B2.olu, c: 'Yusuf Usta’yla çay içerdik. Şaban’ı bir hafta önce görmüştüm.' },
      { id: 'sozlesme', k: B2.sozlesme, c: 'Satış işleri benim bilgim dışı. Ben elektrikle ilgilenirim.' },
      { id: 'para', k: B2.para, c: 'Bana para vermediler, ben de almadım. Bilal “susmak için” bir zarf getirdi, açmadım, geri yolladım.' },
      { id: 'karar', k: B2.karar, c: 'Komiser Bey bana “kontak mı?” diye sordu; “olabilir” dedim, korktum. Gerçeği söyleyemedim.' },
      { id: 'sence', w: 0.9, k: K.sence, c: function (x) { return x.celiski('a2-c4') ? 'Bilal’e ve bekçiye bakın. Parayı verenin kim olduğunu siz bilirsiniz.' : 'Bilmem Komiserim. Pasajı isteyenlere bakın, herkes onları söylüyordu.'; } },
      { id: 'katil', k: K.katil, c: function (x) { return x.agir() >= 3 ? 'Ben yakmadım. Ama gördüğümü söylemedim; üç insan öldü. Bu vicdanı taşıdım. [Gözlem: Gözleri doluyor.]' : 'Ben mi? Elektrikçiyim, yangın çıkarmam, söndürürüm.'; } },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Bakımı yaptığımı saklamıştım. Başka yalanım yok.' : 'Doğruyu söylüyorum.'; } }
    ],
    devam: { aksam: true, bakim: true, bilal: 'Daha fazlasını görmedim, Komiserim.' },
    belge: {
      'a2-bakim': 'Defterde adım var. [Gözlem: Parmağını imzanın üstüne koyuyor.] Evet.',
      'a2-itfaiye': 'Sigortalar atmamış... Ben söylemiştim kendime.',
      'a2-tur': 'Bekçinin cihazı. Bodrumda dururmuş demek.',
      'a2-nazmi2': 'Nazmi... Allah rahmet eylesin onu. Doğru söylemiş.',
      _: 'Bu belgeyi bilmiyorum.'
    }
  });
})();
