/* Dosya: galata. Dava verisi ve şüphelilerin sorgu profilleri. */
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

  /* Fark bulmacası: iki portre. Soldaki Leman’ın 1977 düğün fotoğrafı, sağdaki takip fotoğrafı. */
  function portre(f) {
    var s = [
      { t: 'kutu', x: 150, y: 20, w: 500, h: 460, renk: 'beyaz' },
      { t: 'kutu', x: 300, y: 110, w: 200, h: 80, renk: 'koyu' },
      { t: 'daire', x: 400, y: 230, r: 90, renk: 'acik' },
      { t: 'kutu', x: 310, y: 130, w: 180, h: 40, renk: 'koyu' },
      { t: 'daire', x: 365, y: 225, r: 7, renk: 'koyu' },
      { t: 'daire', x: 435, y: 225, r: 7, renk: 'koyu' },
      { t: 'cizgi', x1: 375, y1: 280, x2: 425, y2: 280, kalin: 3, renk: 'koyu' },
      { t: 'kutu', x: 330, y: 325, w: 140, h: 50, renk: 'kirmizi' },
      { t: 'kutu', x: 280, y: 375, w: 240, h: 105, renk: 'orta' },
      { t: 'kutu', x: 215, y: 400, w: 60, h: 70, renk: 'acik' },
      { t: 'kutu', x: 525, y: 400, w: 60, h: 70, renk: 'acik' },
      { t: 'yazi', x: 165, y: 45, yazi: f.baslik, boy: 15, renk: 'orta' },
      { t: 'yazi', x: 240, y: 495, yazi: 'sol el', boy: 11, renk: 'orta' },
      { t: 'yazi', x: 540, y: 495, yazi: 'sağ el', boy: 11, renk: 'orta' }
    ];
    // saç ayrımı
    s.push({ t: 'cizgi', x1: f.ayrim, y1: 112, x2: f.ayrim, y2: 170, kalin: 3, renk: 'beyaz' });
    // ben
    if (f.ben) s.push({ t: 'daire', x: 352, y: 262, r: 5, renk: 'koyu' });
    // küpe
    if (f.kupe === 'inci') { s.push({ t: 'daire', x: 312, y: 262, r: 5, renk: 'beyaz' }); s.push({ t: 'daire', x: 488, y: 262, r: 5, renk: 'beyaz' }); }
    else { s.push({ t: 'daire', x: 312, y: 275, r: 13, renk: 'orta' }); s.push({ t: 'daire', x: 488, y: 275, r: 13, renk: 'orta' }); s.push({ t: 'daire', x: 312, y: 275, r: 8, renk: 'beyaz' }); s.push({ t: 'daire', x: 488, y: 275, r: 8, renk: 'beyaz' }); }
    // alyans
    s.push({ t: 'daire', x: f.alyans === 'sol' ? 245 : 555, y: 425, r: 7, renk: 'koyu' });
    return s;
  }
  var LEMAN = portre({ baslik: 'Düğün fotoğrafı, 1977 (Leman Sarıoğlu)', ayrim: 400, ben: true, kupe: 'inci', alyans: 'sol' });
  var TAKIP = portre({ baslik: 'Takip fotoğrafı, 21 Nisan 1984 (Cihangir)', ayrim: 360, ben: false, kupe: 'halka', alyans: 'sag' });

  window.DAVALAR = window.DAVALAR || [];
  window.DAVALAR.push({
    id: 'galata', zorluk: 2,
    no: 'Dosya 1984/0503',
    baslik: 'Galata',
    yer: 'Galata, İstanbul',
    brifing: [
      '3 Mayıs 1984 perşembe akşamı, saat 18.40’ta Galata Kulesi’nin seyir terasından bir kadın düştü. Kule dibinde bulunan kadın, kocası armatör Nihat Sarıoğlu tarafından eşi Leman Sarıoğlu (36) olarak teşhis edildi. Düşüşü, kocanın tuttuğu eski polis ve özel araştırmacı Orhan Tezcan meydandan görmüştü. Yüksekten korktuğu için kuleye çıkamamış.',
      'Leman Hanım’ın doktoru, bir ay önce yazdığı raporda ağır depresyon ve intihar eğiliminden söz etmişti. Üç haftadır Leman’ı kocası adına izleyen Tezcan, kadının terasta tek başına olduğunu söyledi. Dosya intihar diye kapandı.',
      'Kuleden düşen kadının kim olduğunu zannettiğin, ya da zannettirildiğin ile gerçekte kim olduğu aynı şey olmayabilir. Aşağıdan bakan bir göz her şeyi görmez.'
    ],
    supheliler: [
      { id: 'ga-nihat', ad: 'Nihat Sarıoğlu', rol: '53, armatör. Teşhisi yapan koca.' },
      { id: 'ga-orhan', ad: 'Orhan Tezcan', rol: '49, eski polis, özel araştırmacı. Düşüşün tek görgü tanığı.' },
      { id: 'ga-cenk', ad: 'Cenk Alpay', rol: '46, Leman’ın psikiyatrı. İntihar raporunu yazan hekim.' },
      { id: 'ga-riza', ad: 'Rıza Altan', rol: '61, Tepebaşı Sahnesi’nin yönetmeni. Leman’ın eski dostu.' }
    ],
    belgeler: [
      {
        id: 'ga-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme ve teşhis tutanağı',
        alanlar: [['Tarih', '3 Mayıs 1984, 18.55'], ['Yer', 'Galata Meydanı, Galata Kulesi dibi'], ['Düzenleyen', 'Beyoğlu Karakolu, Başkomiser Selahattin Eren']],
        metin: [
          '18.40 sularında Galata Kulesi’nin seyir terasından bir kadın düştü; kule dibinde, kaldırımda ölü bulundu. Yüz kısmen parçalanmış, tanınmayacak durumda.',
          'Üzerinde bej trençkot, kırmızı ipek eşarp ve siyah bir şapka. Çantasında kimlik yok; “L. S.” harfli mendil, sakinleştirici ilaç kutusu (reçete Dr. C. Alpay adına) ve bir anahtar var. Sağ elinde alyans.',
          'Korkuluk 1,10 m yüksekliğinde; kendi isteğiyle aşılması mümkündür. Korkuluğun üstünde bej bir kumaş lifi ve silinmiş bir iz bulundu. Terasa iki yoldan çıkılır: bilet gişesinden ana merdiven; lokantanın mutfağındaki arka servis merdiveni.',
          'Teşhis: Nihat Sarıoğlu 19.50’de geldi, kadını eşi Leman Sarıoğlu olarak tanıdı. Yüz teşhise elverişli değildi; trençkot, eşarp, şapka ve alyanstan tanıdı. Diş kaydı ya da kan grubuna bakılması önerildi; Sarıoğlu “gereği yok, benim karım” dedi.',
          'Düşüşü meydanda bekleyen özel araştırmacı Orhan Tezcan görmüştür: terasta tek kişi, kadın, korkuluğa çıkıp düştü. Tezcan, yüksekten korktuğunu belirterek kuleye çıkmamıştır.'
        ]
      },
      {
        id: 'ga-karne', grup: 'Kayıtlar', tur: 'tablo', ad: 'Leman Sarıoğlu’nun sağlık karnesi (Şişli Hastanesi)',
        aciklama: 'Hastanenin Leman Sarıoğlu adına tuttuğu karne özeti.',
        sutunlar: ['Kalem', 'Kayıt'],
        satirlar: [
          ['Kan grubu', '0 Rh negatif'],
          ['Diş', '1979: sağ üst iki diş porselen kron, sol alt azı dolgu'],
          ['Cerrahi', '1978 sezaryen; sol kolda 1969 kırık'],
          ['Ayırt edici', 'Sol yanakta ben; sol elde alyans; sol elini kullanır']
        ]
      },
      {
        id: 'ga-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Adli Tıp otopsi raporu', kilitli: true,
        alanlar: [['Tarih', '5 Mayıs 1984'], ['Kurum', 'Adli Tıp Kurumu İstanbul Grup Başkanlığı'], ['Maktul', 'Teşhis: Leman Sarıoğlu']],
        metin: [
          'Ölüm nedeni: yüksekten düşme, kafatası ve omurga kırığı. Düşme öncesi itme izi tespit edilmemiştir; ancak sırtta ve sağ omuz arkasında düşüş öncesine ait olabilecek bir ezilme vardır.',
          'Kan grubu: B Rh pozitif. Ağızda 28 diş tam; kron, kaplama ya da dolgu yoktur. Sezaryen izi yoktur; sol kolda eski kırık yoktur.',
          'Parmak uçlarında ve tırnak diplerinde sahne makyajı türü, yağlı fondöten kalıntısı. Sağ elde alyans, sol elde ise yüzük izi yoktur.',
          'Not: Kimlik teşhis tutanağında kişi “Leman Sarıoğlu” olarak bildirildiğinden, kan grubu ve diş bulguları herhangi bir kayıtla karşılaştırılmak üzere istenmemiş, yorumlanmamıştır.'
        ]
      },
      {
        id: 'ga-takip', grup: 'Kayıtlar', tur: 'tablo', ad: 'Orhan Tezcan’ın takip defteri',
        aciklama: 'Özel araştırmacının işveren Nihat Sarıoğlu’na verdiği raporların taslağı.',
        sutunlar: ['Tarih', 'Yer', 'Not'],
        satirlar: [
          ['28 Mart', 'Yeniköy, Sarıoğlu köşkü', 'Nihat Bey işi verdi. Leman Hanım’ın düğün fotoğrafını verdi. Tarif: sol yanakta ben, saç ortadan ayrık, inci küpe, alyans sol elde.'],
          ['4 Nisan', 'Yeniköy', 'Leman Hanım’ı kapıda bir dakika gördüm. Gözlüklü, solgun.'],
          ['9 Nisan', 'Yeniköy', 'Leman Hanım evi terk etmiş. Nihat Bey “kayıp, bul” diyor.'],
          ['12 Nisan', 'Karaköy', 'Kırmızı eşarplı, bej trençkotlu bir kadını gördüm. Uzaktan Leman’a benziyor. Yüzü eşarp ve şapkanın altında.'],
          ['16 Nisan', 'Tünel', 'Aynı kadın. Yan profilden gördüm; yanağında ben seçemedim.'],
          ['21 Nisan', 'Cihangir', 'Kadını ilk kez yakından gördüm: sol yanakta ben YOK. Saç yandan ayrık. Küpe halka. Makyaj olabilir. Rapora yazmadım.'],
          ['28 Nisan', 'Galata Meydanı', 'Kadın kuleye baktı, çıkmadı. Nihat Bey 3 Mayıs akşamı 18.00’de Galata’da olmamı istedi, nedenini söylemedi.'],
          ['3 Mayıs', 'Galata', '18.10 kadın kuleye girdi. 18.40 düştü. Terasa çıkamadım, merdivende başım döndü.']
        ]
      },
      {
        id: 'ga-fark', grup: 'Kayıtlar', tur: 'bulmaca', tip: 'isaretle', mod: 'fark', ad: 'İki fotoğraf, bir kadın mı?',
        aciklama: 'Solda Leman Sarıoğlu’nun 1977 düğün fotoğrafı; sağda Orhan Tezcan’ın 21 Nisan’da Cihangir’de çektiği takip fotoğrafı. Aynı kadın mı? Sağlık karnesi ve takip defterindeki tarife bak; fotoğraflar arasındaki farkları bul.',
        sahne: LEMAN, sahneB: TAKIP, solAd: 'Düğün, 1977 (Leman Sarıoğlu)', sagAd: 'Takip fotoğrafı, 21 Nisan 1984',
        hedefler: [
          { id: 'ben', x: 352, y: 262, r: 30, t: 'Sol yanakta ben yok' },
          { id: 'ayrim', x: 360, y: 140, r: 30, t: 'Saç ortadan değil, yandan ayrık' },
          { id: 'kupe', x: 312, y: 270, r: 34, t: 'İnci küpe yok, halka küpe takılı' },
          { id: 'alyans', x: 555, y: 425, r: 30, t: 'Alyans sol elde değil, sağ elde' }
        ],
        gerekli: 3,
        acar: ['ga-anne', 'ga-otopsi'],
        basari: 'Cihangir’deki kadın Leman Sarıoğlu değil: ben yok, saç ayrımı farklı, küpe ve alyansın eli başka. Aynı trençkotu ve eşarbı giymiş başka biri. Düşen kadın da bu kadınsa, Leman Sarıoğlu kuleden düşmemiş olabilir. Adli Tıp raporu ve bir kayıp ihbarı dosyaya eklendi.'
      },
      {
        id: 'ga-anne', grup: 'Kayıtlar', tur: 'rapor', ad: 'Kayıp başvurusu (Şişli Karakolu)', kilitli: true,
        alanlar: [['Tarih', '4 Mayıs 1984'], ['Yer', 'Şişli Karakolu'], ['Başvuran', 'Nesibe Erdem (annesi)']],
        metin: [
          'Kızım Gülizar Erdem (29), Tepebaşı Sahnesi oyuncusu, 3 Mayıs perşembe sabahı evden çıktı, dönmedi. Üç haftadır “Rıza Hoca’nın özel bir işi var, iyi para” diyerek bej bir trençkotla, kırmızı eşarpla çıkıyordu. Sabaha karşı gelirdi.',
          'Kızım bu işi “bir hanımefendinin rolünü oynamak” diye anlatmıştı. Kimin rolü olduğunu söylemedi. Boyu 1,65, saçları kestane, sol yanağında ben yok, küpe takmaz, makyaj fondotenini kendisi alır.',
          'Gazetede kuleden düşen kadının haberini okudum, korktum. Morga göstermediler.'
        ]
      },
      {
        id: 'ga-bilet', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Hasan Aydoğan (kule bilet gişesi memuru)', kisi: 'Hasan',
        satirlar: [
          { k: 'C', id: 'hs1a', t: '18.10’da bej trençkotlu, kırmızı eşarplı, şapkalı bir kadın tek başına bilet aldı. “Terasa” dedi. Yüzünü görmedim, eşarp ağzına kadar.' },
          { k: 'C', id: 'hs1b', t: '18.15’te gri paltolu, fötr şapkalı bir erkek bin liralık notla bilet aldı. Parayı uzatırken sol serçe parmağında koca bir altın mühür yüzüğü gördüm. “Restorana” dedi ama merdivene yöneldi.' },
          { k: 'C', id: 'hs1c', t: '18.43’te aynı adam acele indi, bileti kopardı bile bırakmadı. Kadın inmedi.' },
          { k: 'C', id: 'hs1d', t: '18.15’ten sonra ve düşmeden önce terasa çıkan başka biri olmadı. Arka servis merdivenini mutfak kapatır, o gün anahtarı ben tutuyordum.' }
        ]
      },
      {
        id: 'ga-toplanti', grup: 'Kayıtlar', tur: 'rapor', ad: 'Sarıoğlu Denizcilik yönetim kurulu tutanağı',
        alanlar: [['Tarih', '3 Mayıs 1984, 17.00'], ['Yer', 'Beşiktaş, Sarıoğlu Denizcilik'], ['Başkan', 'Nihat Sarıoğlu']],
        metin: [
          'Toplantı 17.00’de on iki üyeyle açıldı.',
          '17.50’de Başkan Nihat Sarıoğlu kendisine gelen bir telefon üzerine salondan ayrıldı; Başkan vekili toplantıyı yönetti. 19.05’te Başkan salona döndü ve gündemin dördüncü maddesine geçildi.',
          'Gündem 4: “Deniz Yıldızı” gemisinin 1982’de battığı bildirilmiştir; 4,2 milyar liralık sigorta tazminatının ödenip ödenmeyeceği tartışıldı. Şirket ortağı Leman Sarıoğlu’nun imza yetkisi bulunduğundan Denizcilik Bankası müfettişi onun ifadesini istemiştir.',
          'Başkan, eşinin ruhsal durumu nedeniyle ifadesinin alınamayacağını belirtmiştir.'
        ]
      },
      {
        id: 'ga-randevu', grup: 'Kayıtlar', tur: 'tablo', ad: 'Dr. Cenk Alpay muayenehane randevu defteri',
        aciklama: 'Şişli muayenehanesi. Mart–Nisan 1984, yalnız Leman Sarıoğlu ile ilgili satırlar.',
        sutunlar: ['Tarih', 'Saat', 'Hasta', 'Not'],
        satirlar: [
          ['28 Mart', '17.00', 'L. Sarıoğlu', 'Ağır depresyon; sakinleştirici yazıldı'],
          ['9 Nisan', '19.00', 'L. Sarıoğlu', 'Gelmedi; telefonla ertelendi'],
          ['16 Nisan', '19.30', 'L. Sarıoğlu', 'Geldi; ücret ödendi, not tutulmadı']
        ]
      },
      {
        id: 'ga-kadro', grup: 'Kayıtlar', tur: 'tablo', ad: 'Tepebaşı Sahnesi 1983–84 kadrosu ve burs listesi',
        aciklama: 'Sezon kitapçığından. “Sarıoğlu Vakfı bursiyerleri” ayrıca işaretli.',
        sutunlar: ['Oyuncu', 'Rol', 'Not'],
        satirlar: [
          ['Pervin Aksoy', 'Medea', 'Başrol'],
          ['Gülizar Erdem', 'Dadı', 'Sarıoğlu Vakfı bursiyeri. Yönetmenin öğrencisi. Dikkat: Bayan Sarıoğlu’yla yüz benzerliği'],
          ['Şahin Tuna', 'Kreon', 'Yan rol'],
          ['Yönetmen', 'Rıza Altan', 'Vakfın sahne danışmanı']
        ]
      },
      {
        id: 'ga-mektup', grup: 'Kayıtlar', tur: 'el', ad: 'Leman Sarıoğlu’nun Cenk Alpay’a mektubu, 9 Nisan', kilitli: true,
        satirlar: [
          { t: 'Cenk, gidiyorum. Sana sordum, beni kimseye anlatma dedim, tutarsın biliyorum.' },
          { t: '“Deniz Yıldızı” hiç batmadı. Nihat gemiyi Pire’de sattı, tazminatı da aldı. İmzamı taklit ettirmiş, kâğıtlar kasamda. Denizcilik Bankası’na gitmeden önce bir süre ortadan kaybolmam lazım.' },
          { t: 'Nihat ölmemi ister. Ben öldüğümde ifade vermem, imza yetkim ona geçer. Rıza’ya söyledim: bana benzeyen birini bulsun, beni görsünler, aramasınlar. Ben Ayvalık’ta olacağım.' },
          { t: 'Biri zarar görürse affetme kendini. Affetmeyeceğim ben de.' }
        ]
      },
      {
        id: 'ga-nihat1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Nihat Sarıoğlu (1)', kisi: 'Nihat',
        satirlar: [
          { k: 'C', id: 'nh1a', t: 'Eşim Leman rahatsızdı. Doktoru ilaç yazıyordu. Kendine zarar verir diye bir araştırmacı tuttum.' },
          { k: 'C', id: 'nh1b', t: '3 Mayıs akşamı Beşiktaş’ta yönetim kurulundaydım. 17.00’den 19.30’a kadar salondan çıkmadım. On iki kişi şahit.' },
          { k: 'G', t: 'Sol serçe parmağındaki mühür yüzüğünü çeviriyor.' },
          { k: 'C', id: 'nh1c', t: 'Kuleden düşen kadın eşim. Trençkotundan, eşarbından, alyansından tanıdım. Yüzüne bakmaya dayanamadım.' },
          { k: 'C', id: 'nh1d', t: 'Gemi dosyasıyla eşimin ölümünün ilgisi yok. Dedikodu yayıyorlar.' }
        ]
      },
      {
        id: 'ga-orhan1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Orhan Tezcan (1)', kisi: 'Orhan',
        satirlar: [
          { k: 'C', id: 'oa1a', t: 'Yirmi yıl Beyoğlu’nda memurluk yaptım. Şimdi özel araştırmacıyım. Nihat Bey’den aylık alırdım.' },
          { k: 'C', id: 'oa1b', t: 'Leman Hanım’ı üç hafta yakından izledim. Yüzündeki her ayrıntıyı bilirim. Düşen kadın oydu.' },
          { k: 'C', id: 'oa1c', t: 'Yüksekten korkarım, kuleye çıkamadım; merdivende başım döner. Düşüşü aşağıdan gördüm. Terasta tek kişi vardı, kadındı.' },
          { k: 'G', t: 'Ellerini diz kapaklarına bastırıyor; parmakları beyazlaşıyor.' }
        ]
      },
      {
        id: 'ga-cenk1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Cenk Alpay (1)', kisi: 'Cenk',
        satirlar: [
          { k: 'C', id: 'cn1a', t: 'Leman Hanım’ın doktoruyum. Ağır depresyon ve uykusuzluk. Sakinleştiriciyi ben yazdım.' },
          { k: 'C', id: 'cn1b', t: 'Leman Hanım’ı en son 28 Mart’ta muayenehanede gördüm. Sonra hiç görmedim, aramadı da.' },
          { k: 'C', id: 'cn1c', t: '3 Mayıs akşamı Şişli’de hasta kabul ettim, 19.30’a kadar. Kuleye hiç gitmedim.' },
          { k: 'G', t: 'Gözlüğünü çıkarıp siliyor, tekrar takıyor.' }
        ]
      },
      {
        id: 'ga-riza1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Rıza Altan (1)', kisi: 'Rıza',
        satirlar: [
          { k: 'C', id: 'rz1a', t: 'Tepebaşı Sahnesi’nin yönetmeniyim, otuz yıldır tiyatrocuyum.' },
          { k: 'C', id: 'rz1b', t: 'Oyuncularımın içinde Leman’a benzeyen kimse yok. Böyle bir iş de yapmadım.' },
          { k: 'C', id: 'rz1c', t: 'Leman eski dostumdur. Vakfı tiyatroya burs verir. En son Şubat’ta konuştuk.' },
          { k: 'C', id: 'rz1d', t: '3 Mayıs akşamı sahnede “Medea” provası vardı, 19.00’dan 22.00’ye kadar. Yirmi kişi.' }
        ]
      },
      {
        id: 'ga-nihat2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Nihat Sarıoğlu (2)', kisi: 'Nihat', kilitli: true,
        satirlar: [
          { k: 'C', id: 'nh2a', t: 'Telefon Orhan’dandı: “Kadın kuleye giriyor.” Toplantıdan çıktım, kuleye gittim. Gri palto, şapka, eldiven; herkes gibi bilet aldım.' },
          { k: 'C', id: 'nh2b', t: 'Terasta eşimi gördüm. Arkası dönüktü. Eşarp, şapka, trençkot. Yaklaştım, korkuluğa dayanmıştı. Konuşmak istedim. Sonra o düştü. Ben itmedim.' },
          { k: 'C', id: 'nh2c', t: 'İnerken bileti kopardım, bir şey demedim. Toplantıya döndüm. Kimseye söylemedim; kocası olarak şüphelenilirdim.' }
        ]
      },
      {
        id: 'ga-orhan2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Orhan Tezcan (2)', kisi: 'Orhan', kilitli: true,
        satirlar: [
          { k: 'C', id: 'oa2a', t: '21 Nisan’da anladım, yanlış kadını izliyordum. Nihat Bey’e söyledim, “makyaj” dedi. Ek beş yüz bin lira verdi, “sen yalnız bak” dedi.' },
          { k: 'C', id: 'oa2b', t: 'Nihat Bey 28 Nisan’da “3 Mayıs’ta kadın kuleye çıkacak” dedi. Ben orada duracaktım, çıkmayacaktım. Korkumu biliyordu. O yüzden beni seçti.' },
          { k: 'C', id: 'oa2c', t: '“Leman” diye ifade verdim çünkü aksini söylersem hem parayı hem şahitliği kaybederdim. Ölen kadının Leman olmadığını biliyordum.' }
        ]
      },
      {
        id: 'ga-karar', grup: 'Kayıtlar', tur: 'rapor', ad: 'Karar tutanağı',
        alanlar: [['Tarih', '12 Haziran 1984'], ['Düzenleyen', 'Beyoğlu Cumhuriyet Başsavcılığı'], ['Karar', 'İntihar. Kovuşturmaya yer yok.']],
        metin: [
          'Leman Sarıoğlu’nun, psikiyatri raporuyla desteklenen ruhsal durumu nedeniyle, 3 Mayıs 1984’te Galata Kulesi’nden kendi isteğiyle atladığı kabul edilmiştir. Tek görgü tanığının ifadesi buna uygundur.',
          'Teşhis, eşi tarafından kıyafet ve alyanstan yapıldığından ayrıca diş ya da kan grubu incelemesine gerek görülmemiştir. Cenaze 5 Mayıs’ta kaldırılmıştır.',
          'Şirket ortağının ölümüyle gemi dosyasındaki imza yetkisi eşine geçmiştir.',
          'Ekler: Ek-1 olay yeri ve teşhis tutanağı. Ek-2 sağlık karnesi. Ek-3 randevu defteri. Ek-4 takip defteri. Ek-5 Galata Kulesi bilet gişesi defterinin 3 Mayıs sayfası ekte sunulmuştur. Ek-6 ifadeler.'
        ]
      }
    ],
    celiskiler: [
      { id: 'ga-c1', ifade: 'nh1b', kanit: 'ga-toplanti', satir: 'm1', acar: ['ga-nihat2'], sonuc: 'Nihat 17.00–19.30 arası yönetim kurulu salonundan çıkmadığını söylemişti; toplantı tutanağına göre 17.50’de telefonla salondan ayrılmış, 19.05’te dönmüş. Nihat yeniden sorgulandı.' },
      { id: 'ga-c2', ifade: 'oa1b', kanit: 'ga-takip', satir: 'r5', acar: ['ga-orhan2'], sonuc: 'Orhan, Leman’ın yüzündeki her ayrıntıyı bildiğini ve düşen kadının o olduğunu söylemişti; kendi defterinde 21 Nisan’da izlediği kadının yanağında ben olmadığını, saçının yandan ayrık olduğunu yazmış. Orhan yeniden sorgulandı.' },
      { id: 'ga-c3', ifade: 'rz1b', kanit: 'ga-kadro', satir: 'r1', acar: [], sonuc: 'Rıza oyuncuları arasında Leman’a benzeyen kimse olmadığını söylemişti; sezon kitapçığında Gülizar Erdem’in Bayan Sarıoğlu’yla yüz benzerliği nedeniyle işaretli olduğu, Vakıf bursiyeri ve Rıza’nın öğrencisi olduğu yazıyor.' },
      { id: 'ga-c4', ifade: 'cn1b', kanit: 'ga-randevu', satir: 'r2', acar: ['ga-mektup'], sonuc: 'Cenk, Leman’ı en son 28 Mart’ta gördüğünü söylemişti; randevu defterinde 16 Nisan’da “L. Sarıoğlu geldi, ücret ödendi” yazıyor. Cenk yeniden sorgulandı, Leman’ın ona bıraktığı mektup bulundu.' }
    ],
    rapor: {
      katil: {
        soru: 'Kuleden düşen kadını kim öldürdü?',
        secenekler: [
          { id: 'ga-nihat', t: 'Nihat Sarıoğlu' }, { id: 'ga-orhan', t: 'Orhan Tezcan' }, { id: 'ga-cenk', t: 'Cenk Alpay' },
          { id: 'ga-riza', t: 'Rıza Altan' }, { id: 'kimse', t: 'Kimse. Kadın depresyonla kendi isteğiyle atladı.' }
        ],
        dogru: 'ga-nihat'
      },
      yontem: {
        soru: 'Ne oldu?',
        secenekler: [
          { id: 'yanlis', t: 'Katil, eşi sandığı kadını kuleden itti; oysa kadın gerçek eşin rolünü oynayan bir oyuncuydu ve asıl hedef aylar önce kaçmıştı.' },
          { id: 'klasik', t: 'Katil gerçek eşi öldürüp rol yapan kadını tanık olarak kullandı; asıl cesedi kuleye taşıyıp düşürdü ve sahtekâr kadını ortadan kaldırdı.' },
          { id: 'intihar', t: 'Kadın depresyon ilaçlarının etkisiyle kendi isteğiyle atladı; çantadaki ilaç kutusu ve reçete bu görüşü doğruluyor, itme izi yok.' },
          { id: 'kaza', t: 'Kadın terasta uçan eşarbını tutmaya çalışırken dengesini kaybetti; korkuluk yüksekliği korumaya yetmedi, kimse yanında değildi.' }
        ],
        dogru: 'yanlis'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'sigorta', t: 'Hedef, batmış gemi için yapılan sigorta tazminatı dolandırıcılığının tek tanığıydı; ölürse ifadesi ve imza yetkisi katile geçecekti.' },
          { id: 'miras', t: 'Hedefin ölümüyle babadan kalma bir arsanın tek mirasçısı katil olacaktı; borçlarını bu arsayı satarak kapatmayı planlıyordu.' },
          { id: 'ask', t: 'Hedefin gizli bir ilişkisi ortaya çıkacaktı; katil bu ilişkinin kendisini aşağılayacağından korkuyordu.' },
          { id: 'tiyatro', t: 'Hedef, tiyatro vakfının bursunu kesecekti; katil bunu engellemek için düşüşü bir sahne oyunu gibi planladı.' }
        ],
        dogru: 'sigorta'
      },
      kanit: {
        anahtar: ['ga-bilet', 'ga-toplanti', 'ga-fark', 'ga-otopsi', 'ga-anne', 'ga-nihat2', 'ga-orhan2', 'ga-mektup', 'ga-takip', 'ga-karne', 'ga-kadro', 'ga-olay', 'ga-randevu'],
        agirlar: ['ga-otopsi', 'ga-nihat2', 'ga-anne', 'ga-toplanti', 'ga-bilet', 'ga-takip', 'ga-kadro', 'ga-randevu'],
        agir: 3
      }
    },
    iz: {
      belge: 'ga-karar', satir: 'm3',
      bulundu: 'Ek-5’in yerinde, Ek-4 ile Ek-6 arasında kurumuş bir karanfil yaprağı. Galata Kulesi bilet gişesi defterinin 3 Mayıs sayfası dosyada yok. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: sol serçesinde mühür yüzüğü olan adamın bilet kaydı çıkınca teşhisi yapan kocanın teras saati de kayboldu. Nihat Sarıoğlu’nun.',
      kart: {
        baslik: 'Dosya zimmet kartı: 1984/0503',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '20.08.1984 | giriş | H. Kalın    | -',
          '03.02.1986 | çıkış | H. Kalın    | S.A.',
          '17.02.1986 | iade  | H. Kalın    | S.A.',
          '14.09.1988 | çıkış | H. Kalın    | T.B.',
          '02.03.1989 | iade  | H. Kalın    | T.B.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle. 1986 satırlarında paraf başka kalem.'
      }
    },
    itiraf: [
      'Nihat Sarıoğlu 2011’de öldü. Avukatı, ölümünden bir yıl sonra yazılı bir mektubu ve Leman Sarıoğlu’nun kendisini emniyete getirdi. Leman Sarıoğlu (78), 42 yıl sonra Ayvalık’tan İstanbul’a döndü.',
      '“Kocam beni öldürmek istediğini biliyordum. Galata’ya gideceğimi her yıl 3 Mayıs’ta ona söylemiştim; evlilik yıldönümümüzdü. Rıza’ya benzeyen birini bulmasını söyledim, kimsenin zarar göreceğini düşünmedim. Gülizar’ı hiç görmedim, ismini gazeteden öğrendim. Kuleden düşenin ben olmadığımı kimse sormadı.',
      'Nihat’ın mektubu: “Terasta arkası dönük bir kadın gördüm, trençkot, eşarp. Ben onu ittim, yüzünü yerde gördüm; Leman değildi. Cenazede de bunu söylemedim, çünkü Leman’ın ölmüş olması işime geliyordu.”',
      'Gülizar Erdem’in annesi Nesibe Erdem 1999’da öldü. Kızı için hiçbir cenaze töreni yapılmamış, mezarı “Leman Sarıoğlu” adını taşıyor.'
    ]
  });

  var GA = {
    kule: ['kule', 'teras', 'korkuluk', 'galata', 'meydan', 'bilet', 'gise', 'merdiven', 'yuksek', 'duş', 'dus', 'atla'],
    leman: ['leman', 'esiniz', 'karin', 'hanimefendi', 'kadin', 'maktul', 'dusen kadin', 'eşiniz'],
    gulizar: ['gulizar', 'oyuncu', 'benzer', 'benzeyen', 'rol', 'dublor', 'sahne', 'tiyatro', 'tepebasi', 'medea', 'burs'],
    foto: ['foto', 'ben ', 'kupe', 'alyans', 'yuzuk', 'sac', 'ayrim', 'makyaj', 'tarif', 'goz', 'yuz'],
    gemi: ['gemi', 'deniz yildizi', 'sigorta', 'tazminat', 'lloyd', 'banka', 'mufettis', 'imza', 'yetki', 'pire', 'dolandir'],
    toplanti: ['toplanti', 'yonetim', 'besiktas', 'telefon', 'aradi', '17 50', 'salon', 'salondan', 'ayrildi'],
    doktor: ['doktor', 'psikiyatr', 'rapor', 'depresyon', 'ilac', 'sakinlestirici', 'muayene', 'randevu', 'hasta', 'recete'],
    mektup: ['mektup', 'ayvalik', 'kacti', 'kayip', 'gitti', 'terk', 'ortadan', 'nerede'],
    takip: ['takip', 'defter', 'izle', 'arastirma', 'ozel', 'rapor ver', 'gozlem', 'kucagina', 'eski polis'],
    nihat: ['nihat', 'armator', 'koca', 'kocasi', 'sarioglu'],
    orhan: ['orhan', 'tezcan', 'arastirmaci', 'dedektif'],
    cenk: ['cenk', 'alpay', 'psikiyatrist'],
    riza: ['riza', 'altan', 'yonetmen']
  };
  var GA_AGIR = ['ga-otopsi', 'ga-nihat2', 'ga-anne', 'ga-toplanti', 'ga-bilet'];
  var GA_KONU = 'Galata Kulesi, düşen kadın, fotoğraflar, gemi dosyası, toplantı, doktor raporu, mektup, takip defteri, tiyatro';
  S.ornekEkle('galata', {
    _: [
      { baslik: 'Kule', sorular: ['3 Mayıs akşamı neredeydin?', 'Terasta kim vardı?', 'Düşen kadın kimdi?', 'Kuleye çıktın mı?'] },
      { baslik: 'Leman', sorular: ['Leman’ı en son ne zaman gördün?', 'Leman neden kaçmış olabilir?', 'Leman’a benzeyen biri var mı?', { q: 'Kızın kuleye neden çıkmıştı?', gerek: { okundu: 'ga-anne' } }] }
    ],
    'ga-nihat': [{ baslik: 'Nihat', sorular: ['Toplantıdan neden çıktınız?', 'Gemi dosyası ne durumda?', 'Sol elinizdeki yüzük ne?'] }],
    'ga-orhan': [{ baslik: 'Orhan', sorular: ['Kadını yakından gördün mü?', 'Nihat Bey sana ne dedi?', 'Neden kuleye çıkmadın?'] }],
    'ga-cenk': [{ baslik: 'Cenk', sorular: ['Leman’ı en son ne zaman gördün?', 'İntihar raporunu neden yazdın?', 'Leman sana bir şey bıraktı mı?'] }],
    'ga-riza': [{ baslik: 'Rıza', sorular: ['Leman senden ne istedi?', 'Gülizar’ı kim seçti?', 'Prova saatleri?'] }]
  });

  S.ekle('ga-nihat', {
    ad: 'Nihat', konuAdlari: GA_KONU, agirlar: GA_AGIR,
    serbest: ['Gemilerden sorun, anlatırım. [Gözlem: Mühür yüzüğünü çeviriyor.]', 'Acı içindeyim, kısa sorun.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Nihat Sarıoğlu. Elli üç yaşındayım. Sarıoğlu Denizcilik’in başkanıyım.' },
      {
        id: 'aksam', k: k(K.aksam, GA.toplanti), ifade: { id: 'nh1b', t: '3 Mayıs akşamı 17.00–19.30 yönetim kurulundan çıkmadı.' }, c: function (x) {
          if (x.celiski('ga-c1') || x.goster('ga-nihat2') || x.goster('ga-bilet')) return 'Toplantıdan çıktım, evet. Orhan arayıp kadının kuleye girdiğini söyledi. Gittim. Kuleye çıktım, terasta eşimi gördüm. Ben itmedim. [Gözlem: Mühür yüzüğünü hızlı hızlı çeviriyor.]';
          return '17.00’den 19.30’a kadar salondan çıkmadım. On iki kişi şahit.';
        }
      },
      { id: 'teshis', k: k(GA.leman, ['teshis', 'tanidim', 'trenckot', 'trenckot']), c: function (x) { return x.goster('ga-otopsi') ? 'Yüzü yoktu, ben trençkotundan tanıdım. Diş, kan grubu... bana kimse söylemedi. [Gözlem: Başını iki yana sallıyor.]' : 'Kıyafetinden, eşarbından, alyansından tanıdım. Yüzüne bakmaya dayanamadım.'; } },
      {
        id: 'gemi', k: GA.gemi, c: function (x) {
          if (x.goster('ga-toplanti') && x.goster('ga-mektup')) return 'Gemi batmıştı. Kâğıtlar... eşimin elindeydi demek. [Gözlem: Yüzü kızarıyor.] Tazminatı biz aldık, kanunen.';
          return 'Deniz Yıldızı 1982’de battı. Sigorta tazminatı yasal. Eşimin imzası yetki içindi.';
        }
      },
      { id: 'leman', k: k(GA.mektup, ['kaybol']), c: function (x) { return x.goster('ga-takip') ? 'Leman 9 Nisan’da evden çıktı, haber vermedi. Orhan’ı o yüzden tuttum, aramak için.' : 'Leman ruhsal olarak sıkıntılıydı. Haber vermeden çıkıp giderdi.'; } },
      { id: 'orhan', k: k(GA.orhan, GA.takip), c: 'Orhan eski polis, güvenilir. Üç haftadır Leman’ı izliyordu, bana rapor verirdi.' },
      { id: 'foto', k: GA.foto, c: function (x) { return x.goster('ga-fark') || x.goster('ga-takip') ? 'Küpeler, ben, ayrım... Eşim de makyaj yapar, saçını değiştirir. Beni neden sorguluyorsunuz? [Gözlem: Kaşları çatılıyor.]' : 'Eşim güzel kadındı. Sol yanağında bir ben vardı.'; } },
      { id: 'doktor', k: GA.doktor, c: 'Doktor Cenk ona ilaç yazıyordu, depresyondaydı. Ağır bir kriz geçirdiğini söyledi bana bir ay önce.' },
      { id: 'cenk', k: GA.cenk, c: 'Doktor Bey hasta mahremiyetini fazla ciddiye alır. Bana raporu verdi, yeter.' },
      { id: 'riza', k: GA.riza, c: 'Rıza Bey eşimin eski dostu. Tiyatro adamı, vakıf bursları için gelir gider.' },
      { id: 'gulizar', k: GA.gulizar, c: 'Bir oyuncu mu? Benzeyen biri mi? Eşimin vakfı oyunculara burs verir, ben karışmam.' },
      { id: 'kule', k: GA.kule, c: function (x) { return x.goster('ga-bilet') ? 'Bilet aldım, evet, herkes gibi. Gri palto, şapka... Yüzüğümü görmüş olabilirler. Eşimle konuşmaya gittim. [Gözlem: Yüzüğü parmağından çıkarıp takıyor.]' : 'Kuleye gitmedim, Beşiktaş’taydım.'; } },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('ga-orhan2') ? 'Orhan para için yalan söyledi. Ben ona sadece “bak” dedim.' : 'Eşimin intiharı. Doktor raporu açık. Bunun kimsesi yok.'; } },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Mühür yüzüğünü parmağından çıkarıp masaya bırakıyor.] Leman Deniz Yıldızı’nın kâğıtlarını Denizcilik Bankası’na götürecekti. İmzam, tazminat, hepsi gidecekti.',
            'Orhan’a kuleyi gösterdim. Yüksekten korkar. Arkası dönük bir kadın gördüm; trençkot, eşarp. Ittim.',
            'Yüzünü yerde gördüm. Leman değildi. Teşhise gittim, “eşim” dedim. Çünkü Leman’ın ölmüş sayılması işime geliyordu.'
          ], 'Ben eşimi mi? Ben onu sevdim. [Gözlem: Mühür yüzüğünü sıkıca avucuna alıyor.]');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Toplantıdan çıktığımı söylemedim, evet. Şüpheli olurdum.' : 'Yalan söylemedim.'; } },
      { id: 'muhur', k: ['muhur', 'yuzuk', 'serce', 'parmak', 'altin'], c: 'Mühür yüzüğü babamdan kaldı. Otuz yıldır takarım. [Gözlem: Yüzüğü parmağında çeviriyor.]' },
      { id: 'avukat', k: K.avukat, c: 'Avukatımla konuşacağım.' }
    ],
    devam: { aksam: true, gemi: true, katil: true },
    belge: {
      'ga-toplanti': '[Gözlem: 17.50 satırına bakıyor.] Telefon geldi, evet. Önemsiz bir iş.',
      'ga-bilet': '[Gözlem: Mühür yüzüğünü çeviriyor.] Başka bir adam da olabilir. Mühür yüzüğü çok kişide var.',
      'ga-otopsi': '[Gözlem: Kan grubu satırını iki kez okuyor.] Bunu bana söylemediler...',
      'ga-anne': 'Bu kadını tanımam. Oyuncuymuş, bilmiyorum.',
      'ga-nihat2': 'Bunu ben söylemedim sandım... [Gözlem: Yüzüğünü avucunda sıkıyor.]',
      'ga-fark': '[Gözlem: Fotoğraflara bakıyor.] Bir kadın bir de başkası... Bana soruyorsunuz, ben fotoğrafçı mıyım?',
      _: 'Bu belgeyi bilmiyorum.'
    }
  });

  S.ekle('ga-orhan', {
    ad: 'Orhan', konuAdlari: GA_KONU, agirlar: ['ga-orhan2', 'ga-fark', 'ga-otopsi', 'ga-takip'],
    serbest: ['Bana yüksekliği sormayın, mesleği sorun. [Gözlem: Ellerini dizine bastırıyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Orhan Tezcan. Kırk dokuz. Yirmi yıl Beyoğlu’nda memurluk, sonra özel işler.' },
      {
        id: 'aksam', k: k(K.aksam, GA.kule), c: function (x) {
          if (x.celiski('ga-c2') || x.goster('ga-orhan2')) return 'Meydandaydım. Kuleye çıkmadım, çıkamadım. Terasta bir kadın gördüm, düştü. Tek gördüğüm buydu; kim olduğunu, yüzünü hiç görmedim.';
          return 'Meydandaydım, 18.00’den beri. Kule saatine bakıyordum. 18.40’ta kadın korkuluğa çıktı, düştü. Terasta tek başınaydı.';
        }
      },
      {
        id: 'leman', k: k(GA.leman, GA.foto), ifade: { id: 'oa1b', t: 'Leman’ı yakından tanıyor; düşen kadın Leman’dı.' }, c: function (x) {
          if (x.celiski('ga-c2') || x.goster('ga-takip')) return '21 Nisan’da yakından gördüm, yanakta ben yoktu. Makyaj olabilir dedim. Nihat Bey’e söyledim, “sen yalnız bak” dedi. [Gözlem: Gözlerini kaçırıyor.]';
          return 'Leman Hanım’ı üç hafta izledim. Yüzündeki her ayrıntıyı bilirim. Düşen kadın oydu.';
        }
      },
      { id: 'nihat', k: GA.nihat, c: function (x) { return x.goster('ga-orhan2') ? 'Nihat Bey beni seçti, çünkü yüksekten korkarım. 3 Mayıs’ta kuleye çıkmayacağımı biliyordu.' : 'Nihat Bey işverenim. Üç haftadır aylık ödüyor.'; } },
      { id: 'korku', k: ['korku', 'bas don', 'basim don', 'merdiven', 'cikamad', 'cik'], c: 'Yüksekten korkarım, küçüklükten. Beyoğlu’nda kule çevresi devriyeydi; çıkmak aklıma gelmezdi.' },
      { id: 'takip', k: GA.takip, c: function (x) { return x.goster('ga-takip') ? 'Defterim benim. Orada her şey yazılı. Hepsi doğru, yalnız bir şeyi rapora yazmadım. [Gözlem: Başını eğiyor.]' : 'Her gün rapor yazardım. Nihat Bey’e haftalık verirdim.'; } },
      { id: 'telefon', k: GA.toplanti, c: function (x) { return x.goster('ga-toplanti') || x.celiski('ga-c1') ? '17.45’te Nihat Bey’i aradım, “kadın kuleye gidiyor” dedim. O telefon benimdi.' : 'Nihat Bey’le o gün birkaç kez konuştum, evet.'; } },
      { id: 'gulizar', k: GA.gulizar, c: function (x) { return x.goster('ga-anne') ? 'Oyuncuymuş... Bej trençkotu, eşarbı vardı. Sahneden mi geliyordu? Bunu sonradan düşündüm.' : 'Kadının kim olduğunu bilmiyorum, yalnız Leman sandım.'; } },
      { id: 'cenk', k: GA.cenk, c: 'Doktor Cenk Bey’i tanımam. Nihat Bey rapor verdi bana.' },
      { id: 'riza', k: GA.riza, c: 'Rıza Altan’ı gazeteden tanırım. Tiyatrocu.' },
      { id: 'gemi', k: GA.gemi, c: 'Gemi işlerinden anlamam. Nihat Bey’in şirket işi.' },
      { id: 'para', k: k(K.para, ['500', 'beş yüz', 'ek ucret', 'ek para']), c: function (x) { return x.goster('ga-orhan2') ? 'Beş yüz bin ek aldım, evet. Bir şey sormayayım diye.' : 'Aylık maaşım var. Başka para yok.'; } },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('ga-orhan2') ? 'Nihat Bey. Kuleyi, günü, saati o söyledi.' : 'Leman Hanım intihar etti, ben gördüm.'; } },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Nefesi hızlanıyor.] Ben itmedim. Ama orada ne olacağını biliyordum sanırım. Nihat Bey “kuleye çıkma” dedi.',
            'Kadının Leman olmadığını 21 Nisan’da anladım. Ek parayı aldım. Nihat Bey kadını ne yapacağını söylemedi.',
            'Ölen kadına “Leman” dedim çünkü başka bir şey demek, her şeyi kaybetmekti. Gülizar Hanım’dan özür dilerim.'
          ], 'Ben yalnız bir şahidim. Gördüğümü anlattım. [Gözlem: Ellerini dizlerinin arasına sıkıştırıyor.]');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Yanağı rapora yazmadım. Eksik söyledim, hepsi bu.' : 'Eski polisim, yalan söylemem.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukata gerek yok. Ben de polisim.' }
    ],
    devam: { aksam: true, leman: true },
    belge: {
      'ga-takip': '[Gözlem: 21 Nisan satırına bakıyor.] Benim defterim.',
      'ga-fark': '[Gözlem: Fotoğraflara uzun uzun bakıyor.] Yanaktaki ben... Ben bunu o gün gördüm.',
      'ga-bilet': 'Bilet gişesi... Ben aşağıdaydım, bilmiyorum.',
      'ga-nihat2': '[Gözlem: Gözlerini kapıyor.] Beni arayan Nihat Bey’di, doğru.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  S.ekle('ga-cenk', {
    ad: 'Cenk', konuAdlari: GA_KONU, agirlar: ['ga-mektup', 'ga-randevu', 'ga-otopsi', 'ga-karne'],
    serbest: ['Hasta mahremiyetim var. Genel sorulara cevap veririm. [Gözlem: Gözlüğünü siliyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Cenk Alpay. Kırk altı. Psikiyatristim, Şişli’de muayenehanem var.' },
      {
        id: 'aksam', k: k(K.aksam, ['kuleye', 'kuleye gitmedin']), c: '3 Mayıs akşamı muayenehanedeydim, 19.30’a kadar hasta kabul ettim. Sekreter bilir. Kuleye hiç gitmedim.'
      },
      {
        id: 'leman', k: k(GA.leman, GA.mektup), ifade: { id: 'cn1b', t: 'Leman’ı en son 28 Mart’ta gördü.' }, c: function (x) {
          if (x.celiski('ga-c4') || x.goster('ga-mektup')) return '16 Nisan’da geldi. Kaçacağını söyledi, nereye gideceğini söylemedi. Mektup bıraktı. Kimseye söylemeyeceğime söz verdim. [Gözlem: Gözlüğünü çıkarıyor.]';
          return 'Leman Hanım’ı en son 28 Mart’ta gördüm. Sonra aramadı, haber vermedi.';
        }
      },
      { id: 'doktor', k: GA.doktor, c: function (x) { return (x.goster('ga-mektup') || x.celiski('ga-c4')) ? 'Leman Hanım depresyondaydı, ben ilaç yazdım. Ama intihar eğilimi... aşırıya kaçtım. Nihat Bey ısrar etmişti, ben de yazdım.' : 'Leman Hanım depresyondaydı, ben ilaç yazdım. Rapor gerçek.'; } },
      { id: 'nihat', k: GA.nihat, c: function (x) { return x.goster('ga-mektup') ? 'Nihat Bey Leman’ı ölü görmek istiyordu. Leman bana söyledi. Raporu yazdığım için kendimi affedemem.' : 'Nihat Bey hasta yakını. Raporu istedi, verdim.'; } },
      { id: 'gemi', k: GA.gemi, c: function (x) { return x.goster('ga-mektup') ? 'Gemi batmamış, satılmış. Leman bana yazdı. Kâğıtlar kasadaymış.' : 'Gemi işlerinden anlamam.'; } },
      { id: 'riza', k: GA.riza, c: 'Rıza Bey Leman’ın eski dostu. Tiyatro vakfı. Nihat Bey ondan hoşlanmazdı.' },
      { id: 'orhan', k: GA.orhan, c: 'O dedektifi tanımam. Leman Hanım bana izlendiğini söylemişti.' },
      { id: 'gulizar', k: GA.gulizar, c: function (x) { return x.goster('ga-anne') ? 'Oyuncu kız... Leman “bana benzeyen birini buldular” demişti. Zarar göreceği aklıma gelmedi.' : 'Leman Hanım tiyatroyu severdi. Oyuncular tanımam.'; } },
      { id: 'randevu', k: ['randevu', 'defter', 'ucret', '16 nisan', 'geldi'], c: function (x) { return x.goster('ga-randevu') ? '16 Nisan’da geldi, ücret ödedi. Defterde var, doğru. [Gözlem: Gözlerini kapatıyor.]' : 'Randevu defterini sekreterim tutar.'; } },
      { id: 'kule', k: GA.kule, c: 'Kuleye hiç gitmedim. Haberi akşam sekreterimden duydum.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('ga-mektup') ? 'Nihat Bey. Leman’dan kurtulmak istiyordu.' : 'Leman Hanım kendini atmış olabilir. Hastalığı ağırdı.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Ben onu iyileştirmeye çalıştım. [Gözlem: Gözlüğü masaya düşüyor.]' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? '16 Nisan’ı söylemedim. Söz vermiştim.' : 'Doktorum, yalan söylemem.'; } },
      { id: 'avukat', k: K.avukat, c: 'Hasta mahremiyeti için avukat gerekirse çağırırım.' }
    ],
    devam: { aksam: true, leman: true },
    belge: {
      'ga-randevu': '[Gözlem: 16 Nisan satırına bakıyor.] Evet, geldi.',
      'ga-mektup': '[Gözlem: Mektubu iki elle tutuyor.] Bunu kimsenin görmesini istemezdim.',
      'ga-karne': 'Kan grubu 0 Rh negatif. Ben bilirim, kendi hastam.',
      'ga-otopsi': '[Gözlem: Kan grubu satırında duruyor.] B pozitif. Leman değil...',
      _: 'Bu belgeyle ilgili bir şey bilmiyorum.'
    }
  });

  S.ekle('ga-riza', {
    ad: 'Rıza', konuAdlari: GA_KONU, agirlar: ['ga-anne', 'ga-kadro', 'ga-mektup', 'ga-fark'],
    serbest: ['Tiyatro sorarsan anlatırım evlat. [Gözlem: Bastonunu iki elle tutuyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Rıza Altan. Altmış bir yaşındayım. Otuz yıldır Tepebaşı’nda yönetmenim.' },
      { id: 'aksam', k: K.aksam, c: '3 Mayıs akşamı “Medea” provasındaydım, 19.00’dan 22.00’ye kadar. Yirmi kişi.' },
      {
        id: 'gulizar', k: GA.gulizar, ifade: { id: 'rz1b', t: 'Oyuncuları arasında Leman’a benzeyen kimse yok.' }, c: function (x) {
          if (x.celiski('ga-c3') || x.goster('ga-kadro')) return 'Gülizar. Benim öğrencim. Leman geldi, “bana benzeyen biri lazım” dedi. Ben seçtim. [Gözlem: Başını eğiyor.] Sonra gazeteyi okudum.';
          return 'Oyuncularımda Leman’a benzeyen kimse yok. Böyle bir iş de yapmadım.';
        }
      },
      { id: 'leman', k: k(GA.leman, GA.mektup), c: function (x) { return x.goster('ga-mektup') || x.celiski('ga-c3') ? 'Leman 10 Nisan’da geldi. Kocasından korkuyordu. Para verdi, bir oyuncu istedi. Oynayacaktı, kimse zarar görmeyecekti.' : 'Leman eski dostum. Vakfı tiyatroya burs verir. En son Şubat’ta konuştuk.'; } },
      { id: 'foto', k: GA.foto, c: function (x) { return (x.celiski('ga-c3') || x.goster('ga-kadro') || x.goster('ga-anne')) ? 'Gülizar’ı Leman’a benzettim: trençkot, eşarp, saç, gözlük. Ben, küpe, el... bunları düşünemedim.' : 'Fotoğraflar, yüzler... ben yönetmenim, ressam değilim.'; } },
      { id: 'nihat', k: GA.nihat, c: 'Nihat Bey Leman’ın kocası. Tiyatrodan hoşlanmaz, vakıf parasını kısmak isterdi.' },
      { id: 'orhan', k: GA.orhan, c: function (x) { return (x.celiski('ga-c3') || x.goster('ga-kadro') || x.goster('ga-anne')) ? 'Dedektif mi? Leman izlendiğinden bahsetti. Onun için bir oyuncu bulmuştum.' : 'Dedektif mi? Gazetede okudum, tanımam.'; } },
      { id: 'cenk', k: GA.cenk, c: 'Dr. Cenk, Leman’ın doktoru ve dostu. İyi adam.' },
      { id: 'kule', k: GA.kule, c: function (x) { return x.goster('ga-anne') ? 'Kuleye çıkması son gösterimiydi, Leman öyle dedi. Çıkacak, bir not bırakacak, arkadan inecekti. Arka kapı mutfaktan.' : 'Kule mi? Ben gazeteden öğrendim.'; } },
      { id: 'gemi', k: GA.gemi, c: function (x) { return x.goster('ga-mektup') ? 'Leman bana gemi için “kâğıtlar kasamda” demişti.' : 'Gemi işlerinden anlamam.'; } },
      { id: 'burs', k: ['vakif', 'burs', 'para', 'ucret', 'odeme'], c: function (x) { return (x.celiski('ga-c3') || x.goster('ga-kadro') || x.goster('ga-anne')) ? 'Gülizar’a Vakıf’tan burs veriyorduk. Rolün parası ayrıydı. Leman nakit ödedi.' : 'Vakıf bazı oyunculara burs verir. Başka para meselesi yok.'; } },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('ga-nihat2') ? 'Nihat Bey. Kuleye çıkmış, yüzüğünü görmüşler.' : 'Bilmiyorum. Leman’ı kocası mı öldürdü, kendisi mi atladı...'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Ben onların sahnesini kurdum, hepsi bu. [Gözlem: Bastonu elinden kayıyor.]' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Gülizar’ı ben seçtim. Söylemedim, çünkü ölen benim öğrencimdi.' : 'Yalan söylemem.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukat? Bu yaşta sahneye çıkarım, mahkemeye değil.' }
    ],
    devam: { aksam: true, gulizar: true },
    belge: {
      'ga-kadro': '[Gözlem: İkinci satıra bakıyor.] Gülizar... benim kızım gibiydi.',
      'ga-anne': '[Gözlem: Gözlerini siliyor.] Annesi bana hiç gelmedi. Utandım.',
      'ga-fark': 'Küpe, ben... Bunlar yetmedi demek. Bir oyuncu gerçek kadının yerini tutamaz.',
      'ga-mektup': 'Leman’ın yazısı. O kâğıt bende de var, bir kopyası.',
      _: 'Bunu bilmiyorum.'
    }
  });
})();
