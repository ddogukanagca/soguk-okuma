/*
 * Karanfil (ana hikâye) bölüm özetleri: "Önceki bölümlerden hatırlatma".
 * window.ANA_OZET[n]: n. bölüm kapandığında oyuncunun BİLDİĞİ olgular (n. bölüm dâhil, sonrası değil).
 *  - Bölüm n açılış brifinginde ANA_OZET[n-1] katlanır kutuda gösterilir.
 *  - Bölüm n kapanış ekranında ANA_OZET[n] gösterilir.
 * Yazar kuralı: yalnız o bölüme kadar belgelerde ve kapanış metinlerinde söylenmiş olguları yaz.
 * Sonraki bölümlerin sırrını (Karanfil’in kimliği Bölüm 13’te, annesi ve kural Bölüm 14’te açılır) önceden verme.
 * Alanlar: kisiler, tarihler, izler, acik (açık sorular). Her biri kısa madde dizisi.
 */
window.ANA_OZET = {
  1: {
    kisiler: [
      'Vedat Karaca (78): emekli tapu müdürü; 14 Ocak akşamı Cihangir’de küvette ölü bulundu. Kaza değil, cinayet.',
      'Tarık Ünlü (damat): borçlu, şüphelendik; o saatte başka yerdeydi, aklandı.',
      'Ziyaretçi: kibar, yaşlıca, elinde paket; Vedat’a çay içiren kişi. Kimliği bilinmiyor.',
      'Kom. Tahsin Bal (amirin): dosyadaki yaprağı “arşiv tozu” deyip attı.'
    ],
    tarihler: [
      '14 Ocak 2026 akşamı, yaklaşık 21.00–22.10: ziyaretçi Vedat’ın dairesinde.',
      '1994/0512 numaralı dosya: otuz iki yıl arşive dönmemişti, Vedat’ın masasındaydı.'
    ],
    izler: [
      'Masada kurutulmuş karanfil yaprağı olan 1994/0512 dosyası (kartında 1994 Mayıs’ında bir çıkış var, iade yok).',
      'Yıkanmış iki çay bardağı; süzgeçte bir karanfil tanesi; çayda yatıştırıcı.',
      'Masada boş kâğıt ve bir kalem: biri Vedat’tan bir sayfa yazmasını istemiş, o yazmamış.',
      'Ertesi sabah masanda not: “Bir dosya eve döndü. Otuz iki yıl sonra. Sıradaki sende.”'
    ],
    acik: ['Ziyaretçi kim?', '1994/0512 dosyasında ne var; neden otuz iki yıldır dönmedi?']
  },
  2: {
    kisiler: [
      'Turgut Bal (Şube Müdür V., 1994): kontak kararını onayladı. Tahsin Bal (Kom. Mua.) da dosyada imzalı; Tahsin senin amirin.',
      'Selçuk Ayvaz (74): müteahhit; yangından iki gün önce kendi imzasıyla pasaj satış sözleşmesi taslağı.',
      'Nazmi Uçar: pasaj bekçisi; pasajı o yaktı. 2001’de öldü.',
      'Vedat Karaca: tapu müdürü; pasajı Ayvaz Yapı’ya birkaç günde devretti.',
      'Cevat Yücel: elektrikçi, gaz yağı bidonunu görüp susmuş.',
      'Esnaf tanığı: “Firdevs Hanım’ın bir oğlu vardı, bir de çırağı.”'
    ],
    tarihler: [
      '12 Mayıs 1994, Beyoğlu Kristal Pasajı yangını: üç ölü, iki yaralı. Ölenlerden biri çiçekçi Firdevs Durmaz.',
      '10 Mayıs 1994: satış sözleşmesi taslağı. 16 Mayıs: tapu tescili.',
      '12 Mayıs 2024: zamanaşımının son günü.'
    ],
    izler: [
      'Yangın kontak değildi: gaz yağı, iki ayrı odak. İtfaiyenin raporu dosyadan çıkarılmış.',
      '“Yaralı: 2” yazıyor ama Ek-3 (yaralılar) dosyada yok, yerinde kurumuş bir yaprak.',
      'Dosya kapağında yeşil mürekkeple “12.05.2024”.'
    ],
    acik: ['O gece dumandan çıkarılan iki yaralı kimdi?', 'Kapaktaki “12.05.2024”ü kim, neden yazdı?', 'Ek-3’ü kim çıkardı?']
  },
  3: {
    kisiler: [
      'Tahsin Bal: kartı kopyalandı; arşive girildiği gece evindeydi.',
      'Sinan Erol (Kom.): Bal’ın yardımcısı; kartı toplantıda kopyaladı. “O sayfayı ben almadım. Benden önce biri almış.”',
      'Müzeyyen Öz (72, emekli arşiv şefi) ve Şakir Usta (63, kaloriferci): kartlar ve okuyucular onlardan geçer; o gece kartla girmediler.'
    ],
    tarihler: [
      '16 Şubat toplantısı (14.04–15.41): Bal’ın ceketi Sinan’ın sandalyesindeydi, kart kopyalandı.',
      '17–18 Şubat gecesi 02.14: arşiv kapısı kopya kartla açıldı.',
      '2014/0611’in 14. sayfası, giriş olmadan günler önce çıkarılmıştı.'
    ],
    izler: [
      'Yeri değişen yedi dosya (2011–2022), hiçbiri kaybolmamış.',
      'Çıkarılan sayfanın yerinde yine kurumuş karanfil yaprağı.',
      'Binanın eski bir yük asansörü ve kazan dairesine inen bir geçidi varmış.',
      'Akşam masanda daktilo notu: “Herkesin baktığı yere değil, baktığı kişiye bakıyorsun.”'
    ],
    acik: ['Sayfayı Sinan’dan önce kim aldı?', 'Daktilo notlarını kim yazıyor?']
  },
  4: {
    kisiler: [
      'Nur Sezer (46): gazeteci Haldun Sezer’in kızı, “Faili Meçhul” podcast’inin sahibi. Logosundaki kırmızı karanfil çocukken çizdiği resimden.',
      'Haldun Sezer: Mavi Zarf’ın (1987) gazetecisi; kaynağı polisin içinden “genç biri”ydi.',
      'Nevzat Ay (73), Saadet Sezer (82): Haldun’un çevresi; ikisi de bir şey saklıyordu.'
    ],
    tarihler: [
      '1987: Haldun’un listesinde karalanmış beşinci isim: “T. Bal (Emniyet)”.',
      '1987’de emniyette iki Bal vardı; Kom. Tahsin Bal o öğleden sonra izin aldı.',
      'Buluşma: perşembe akşamları, Kristal Pasajı, 14 numaralı çiçek tezgâhının arkası.'
    ],
    izler: [
      'Şifreli cep defteri “BABAMA” anahtarıyla çözüldü.',
      'Kaynak: “Çiçekçinin oğlu. Bizden değil, onlardan.”',
      'Çiçekçi Firdevs Durmaz 1994 yangınında ölenlerden; oğlunun adı hiçbir kayıtta yok.',
      'Notta: “Her isim bir kapı. Hangisini açmadığını sen biliyorsun.”'
    ],
    acik: ['“T. Bal” Turgut mu, Tahsin mi?', 'Çiçekçinin oğlu kim?']
  },
  5: {
    kisiler: [
      'Selçuk Ayvaz (74): Bebek’teki ofisinde ölü bulundu. Karanfil öldürmedi; oğlu Kerim Ayvaz (41) boğdu (miras, batan şirket).',
      'Nur Sezer: gözaltına alındı, aklandı; kaydın tamamını savcılığa verdi.',
      'Şoför Ali Demir, eski eş Leyla Ayvaz: sırlarını sakladılar, suçsuzdular.'
    ],
    tarihler: [
      '24 Mart 2026: Ayvaz’ın ölümü.',
      'Ayvaz son kayıtta: “Emniyet’ten birini bekliyorum.” Gelen oğluydu.'
    ],
    izler: [
      'Taklitçi: taze karanfil (Vedat’takiler kurutulmuştu), yastıkla boğma; gerçek Karanfil’in yöntemi çay ve yatıştırıcı.',
      'Tapu belgesi arşivden değil, Ayvaz’ın kendi kasasından.',
      'Notta: “Ayvaz benim degildi. Ama dosyası dogruydu.” Karanfil’in kuralları var.'
    ],
    acik: ['Gerçek Karanfil dosyaları nasıl seçiyor?']
  },
  6: {
    kisiler: [
      'Nur’u 2025 Ekim’inde arayan yaşlı, kibar bir ses: “Babanızın çiçekçisini sorun, Kristal Pasajı’nı.”',
      'Sinan Erol: stüdyodaki kayıt arşivini o çaldı; suçu kabul etmedi, avukat istedi.',
      'Emre Talu (yapımcı), Cemal Dinç (han görevlisi): şüpheli göründüler, suçsuzdular.',
      'Savcı Ferda Aral: Nur’dan şüphelenmişti, notunu dosyadan çıkardı.'
    ],
    tarihler: [
      '8 Nisan 2026: stüdyoya 01.46’da girildi, 02.31’de çıkıldı.',
      '2025 Ekim: arama, Emniyet binasının karşısındaki ankesörlü telefondan.'
    ],
    izler: [
      'Çalınan kayıtların bir bölümünde 2014/0611 (Bakırköy Kuyumcu Hanı) vardı; kapanış raporunu Sinan hazırlamıştı.',
      'Kaydın son saniyesinde ince bir metal sesi: bardağın kenarına çay kaşığı.',
      'Notta senin defterinden bir cümle: Karanfil defterini okuyor.'
    ],
    acik: ['Ankesörlü telefondaki ses kimin?', 'Karanfil defterimi nasıl okuyor?']
  },
  7: {
    kisiler: [
      'Tahsin Bal: 1987’de Mavi Zarf’ı gördü, delil kutusuna kendi teslim etti, satırı kendi adına yazdırdı. Terfisi 4 Aralık 1987’de donduruldu.',
      'Turgut Bal (Bal’ın babası, 1995’te öldü): 1987’de kutuya mühür emri verdi.',
      'Müzeyyen Öz ve acil hemşiresi Nalan Karasu (64): eski defterleri tutmuşlardı.',
      'Bal görevden uzaklaştırıldı; brifingleri artık Savcı Aral yazıyor.'
    ],
    tarihler: [
      '4 Kasım 1987: kutu teslimi. 4 Aralık 1987: “amirine itaatsizlik” cezası (sicil 2006’ya kadar açık).',
      '12 Mayıs 1994, 02.40: Bal, sol elinde ikinci derece yanıkla Beyoğlu Devlet Hastanesi acil servisinde; 03.25’te taburcu.'
    ],
    izler: [
      'Acil defterinde Bal’ın yanında aynı ekipten bilinci kapalı bir genç adam daha: kayıtta yalnız “H. K.”.',
      'Defterdeki “itfaiye getirdi” satırı bir amirin isteğiyle yazılmış.',
      'Bal: “Babamı tanımadın. Şanslısın.”'
    ],
    acik: ['“H. K.” kim?', 'Bal 1994 gecesi pasajda ne yaptı?']
  },
  8: {
    kisiler: [
      'Ağın üç dönemi: Turgut Bal (T.B., 1980–1994), Rauf Ateşli (R.A., 1995–2008; 1999’dan sonra danışman), Sinan Erol (S.E., 2010–2022).',
      'Müzeyyen Öz, Rauf’un kartlı girişlerine refakat edip göz yummuş.'
    ],
    tarihler: [
      'Dosyalar çıkarılıp aylar sonra iade edilmiş; sayfalar bu aralıkta kaybolmuş.',
      'Zimmet kartlarındaki izler 2022’ye kadar uzanıyor.'
    ],
    izler: [
      'Kriminal rapor: yapraklar sayfalar çıkarıldıktan haftalar ya da aylar sonra konmuş; hepsi aynı usulle, otuz iki–otuz beş yıl önce kurutulmuş.',
      'Gömenlerin yaprak bırakmak için nedeni yok: onları izleyen biri var.',
      'Her kartta, her dönemde, “teslim eden” sütununda aynı imza: H. Kalın. Arşiv memuru; kayıtları o tutar.',
      'Notta: “O üç dönemin kayıtlarını kim tuttu, sormadın.”'
    ],
    acik: ['Yaprakları koyan kim?']
  },
  9: {
    kisiler: [
      'Rauf Ateşli (74): 2 Mayıs’ta Florya’daki huzurevinde ölü. Bal 14.00–14.40 ziyaret etti ama öldürmedi.',
      '“Oğlu” diye kaydolan ikinci ziyaretçi (16.10): Rauf’un çocuğu yok; şapkalı, sol eli cepte.',
      'Hemşire Selma Taş; yeğen Mine Ateşli (borçlu, tek mirasçı): suçsuz.',
      'Hayri Kalın o cumartesi gönüllü mesaideydi: kapı kaydı 15.30–18.00, zimmet defterinde 16.20 ve 16.45 işlemleri onun yazısıyla.'
    ],
    tarihler: [
      '2 Mayıs 2026: ölüm 16.30–17.30 arası; ziyaretçi 16.10’da odada.'
    ],
    izler: [
      'Termostaki çayda lorazepam; bardağın dibinde bir karanfil tanesi, çiçek yok.',
      'Ziyaretçi imzası silik ve sola yatık.',
      'Çay, karanfil, yatıştırıcı: Vedat’ın ölümüyle aynı yöntem.'
    ],
    acik: ['“Oğlu” diye gelen adam kim?']
  },
  10: {
    kisiler: [
      'Sinan Erol: korunma karşılığı bir kutu getirdi, yarısı sahteydi; sonra kayboldu (arabası sitesinin önünde, telefonu kapalı).',
      'Sevgül Yazgan (58): sahte makbuzları Sinan’ın isteğiyle yazdı.',
      'Tahsin Bal: “Ben ağda olmadım, bir kuruş almadım.” Babasının payı defterde yazılı.'
    ],
    tarihler: [
      '4 Mayıs 2026: kutu teslimi.',
      '1989–1994: Rauf’un gerçek defterinde “T.B.” payı. Mart 1995’ten sonra Rauf devralmış.',
      '2009–2022 için defterde tek satır yok.'
    ],
    izler: [
      'Emniyette dört daktilo: A Şube Müdürlüğü (“a” aşağı), B bodrum kat ortak makine (“ğ” sapı kırık, “g” basar; “a” hafif yukarıda), C Komiserlik (“ş” çengelsiz), D nöbetçi amirlik (“e” dolgusu).',
      'Sahte makbuzlar C daktilosunda, 17 Nisan 2026’da takılan yeni şeritle yazılmış.',
      'Sinan: “Sana bu dosyaları kim seçti, hiç sordun mu?”'
    ],
    acik: ['Dosyaları sana kim seçti?', '2009–2022 arası ağı kim yürüttü?']
  },
  11: {
    kisiler: [
      'Tahsin Bal: 12 Mayıs 1994’te yangın başlamışken geldi; iki kişiyi dumandan çıkardı: saatçi Yusuf Demirci ve tezgâhtaki genç bir adam. Sol eli o gece yandı.',
      'Çıkardığı ikinci kişi: “Firdevs Hanım’ın oğlu”; adını Bal hiç öğrenmedi.',
      'Yaşar Tunç (71, itfaiye çavuşu): “itfaiye çıkardı” satırını telsiz emriyle yazdı.',
      'Gülseren Bal: her 12 Mayıs’ta eşinin elini ovdu, gece pencereye baktı.'
    ],
    tarihler: [
      '12 Mayıs 1994, 03.50: Bal’ın itiraz notu; babası Turgut yırttı. Karbonun üçüncü nüshasını otuz iki yıl sakladı.',
      'Eylül 2025: Bal Arşiv İnceleme Birimi’ni kurdu.'
    ],
    izler: [
      'Karbon nüsha: “Kontak değil. Gaz yağı kokusu, iki ayrı odak.”',
      'Birimi kurma fikri Bal’ın değildi: Eylül 2025’te çayı koyan arşiv memurunun yıllardır söylediği cümleydi: “Ölü dosyalar açılmayı bekler, Komiserim.”',
      'Bal’ın defteri: “Arşivde biri yaprak bırakıyor, sordum, bilmiyor dedi.”',
      'Notta: “Yırtılan kâğıdın karbonu yırtılmaz.”'
    ],
    acik: ['Firdevs’in oğlu kim? Pasajdaki çiçekçinin bir oğlu vardı, bir de çırağı.']
  },
  12: {
    kisiler: [
      'Sinan Erol: 8 Mayıs gecesi kazan dairesinde ölü (22.40–23.30); termostaki çayda lorazepam ve karanfil tanesi.',
      'Tahsin Bal: o saatte kalp hastanesinde (20.55–23.30); tutuklandı, 9 Mayıs’ta serbest bırakıldı.',
      'Katil, eski yük asansörü kuyusundan girdi. Kuyuyu bilen dört kişi: Bal (hastanede), Müzeyyen (Bursa’da), Şakir (kahvehanede; 21.10–21.52 arasında telefonunu almaya lojmana çıkmıştı, kuyuya inmediğini söyledi), Hayri Kalın (“raporlu, evde”).',
      'Hayri, kimsenin söylemediği dosya numarasını (2014/0611) biliyordu; “Kenan Bey’den duydum” dedi, Kenan söylememişti.'
    ],
    tarihler: [
      '8 Mayıs 2026 gecesi, Sinan’ın ölümü; Bal’ın yazısını taklit eden bir notla çağrılmış.',
      '9 Mayıs sabahı: masan ilk kez toplanmamıştı; Hayri’nin kartı okuyucuda görünmüyor.'
    ],
    izler: [
      'Kuyunun basamaklarında beyaz pamuk lifleri; avlu rampa kapağı anahtarla açılmış.',
      'Bal’ın yedek anahtarı 2019’dan beri komiserlik çekmecesindeydi; odaya birden çok el girmişti.',
      'Karanfil ve ölüm yöntemi: aynı çay, aynı yatıştırıcı.'
    ],
    acik: ['Hayri o numarayı nereden biliyordu?', 'Kuyuyu bilen dört kişiden hangisi?']
  },
  13: {
    kisiler: [
      'Karanfil: arşiv memuru Hayri Kalın (64).',
      'Müzeyyen Öz ve Şakir Usta suçsuz, ama farkında olmadan kullanıldılar.',
      'Hayri’nin raporlu ya da mesaide göründüğü günler: 14 Ocak, 2 Mayıs, 8 Mayıs.'
    ],
    tarihler: [
      'Ayna Odası kartındaki 21.03.2005 23.00 “T.B.” çıkışı imkânsız: Turgut 1995’te ölmüştü; Tahsin Bal o saatte Moda’da olay yerindeydi; satır Eylül 2025’te yazılmış.',
      'Her 12 Mayıs’ta aynı saatte arşivden çıkıyor, zimmet işlemi yazılmıyor.'
    ],
    izler: [
      'Zimmet kartlarındaki T.B. parafları ve “H. Kalın” aynı yeşil mürekkep partisinden.',
      'Bütün Karanfil notları bodrum kattaki B daktilosunda yazılmış.',
      'Huzurevi defterindeki sola yatık imza (K, y, ş, 7), Sinan’ın cebindeki taklit not ve zimmet yazısı aynı el.',
      '2 Mayıs mazereti kaydın kendisiydi: iç işlem defterindeki 16.20 ve 16.45 işlemleri hiç yapılmamış; yük asansörü kuyusu okuyucudan geçmiyor.',
      'Boş masasında defterinin fotokopisi: “En dikkatli okuyan.”'
    ],
    acik: ['Hayri nerede?', 'Neden şimdi; ve sıradaki kim?']
  },
  14: {
    kisiler: [
      'Hayri Kalın’ın annesi: çiçekçi Firdevs Durmaz. 1994’te Hayri 32 yaşında tezgâhtaydı; Bal’ın dumandan çıkardığı ikinci kişi oydu.',
      'Nazmi Uçar’ın Hayri’ye 1995 tarihli itiraf mektubu; kenarında yeşil mürekkeple Hayri’nin kuralı: “Yazan bağışlanır.”',
      'Kural: gerçeği yazanı bağışlamak, hiç yazmayanı cezalandırmak. Hayri, tutanağı yazıp otuz iki yıl susan Bal’ı “yazmayan” sayıyor.'
    ],
    tarihler: [
      '12 Mayıs 2026, 01.40: pasajın eski bodrum deposu (bugün alışveriş merkezinin otoparkı altı): yangının başladığı dakika.',
      '2023–2025, her 12 Mayıs: öğleden sonra annesinin mezarında, gece 01.35’te depo kapısında çiçek.',
      'Bal 11 Mayıs akşamı savcılıktan ayrıldı; 23.00’ten beri telefonu kapalı.'
    ],
    izler: [
      'Hayri’nin evinde panonun aynısı; Bal’a verilen dosyaların listesinde ilk dört (Görünmez Adam, Mavi Zarf, Yardımsever Tanık, Medyum) Hayri’nin kendini anlatan dosyaları.',
      'Senin özlük dosyanda bir yaprak, kenarda: “En dikkatli okuyan.”',
      'Turgut Bal’ın yazısını taklit eden taslak: “Tahsin, 12 Mayıs, pasajın altı… Son sayfa. T.B.”'
    ],
    acik: ['Bal’ı bulmak ve Hayri’yi durdurmak için saat 01.40’a kadar ne kanıtlanmalı?']
  },
  15: {
    kisiler: [
      'Karanfil: Hayri Kalın. 1994’te annesini kaybetti; Bal onu dumandan çıkardı, resmî kayıt “itfaiye” dedi.',
      'Yangını Selçuk Ayvaz’ın parasıyla Nazmi çıkardı; Turgut Bal kontak kararını yazdırdı.',
      'Rauf Ateşli, Vedat Karaca, Sinan Erol: kendi ağırlıklarıyla Hayri’nin kuralına takıldılar. Selçuk Ayvaz’ı oğlu öldürdü.'
    ],
    tarihler: [
      '12 Mayıs 1994: yangın; 12 Mayıs 2024’te zamanaşımı doldu.',
      '12 Mayıs 2026, 01.40: pasajın altı; Dosya bu gece kapanıyor.'
    ],
    izler: [
      'Bal’ın karbon kopyasındaki “tezgâhtaki genç adam”, Nazmi’nin mektubu ve acil fişi: Hayri’yi durduran üç belge.',
      'Panonun arkalığında Hayri’nin sakladığı kayıp sayfa kopyaları.'
    ],
    acik: ['Son rapor: Bal’ın 1987’deki karalama gerçeğini rapora yazacak mısın?']
  }
};
