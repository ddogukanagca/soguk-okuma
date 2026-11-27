/* Dosya: ana-14 (Karanfil 14, Firdevs). Dava verisi ve şüphelilerin sorgu profilleri. */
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
  function yap(KW, cevap) {
    var l = [];
    Object.keys(cevap).forEach(function (id) {
      var v = cevap[id];
      var o = (v && typeof v === 'object' && !Array.isArray(v) && v.c !== undefined) ? v : { c: v };
      var kon = { id: id, k: KW[id] || [id], c: o.c };
      if (o.w) kon.w = o.w;
      if (o.ifade) kon.ifade = o.ifade;
      l.push(kon);
    });
    return l;
  }

  window.DAVALAR = window.DAVALAR || [];
  window.DAVALAR.push({
    id: 'ana-14', ana: 14, zorluk: 3,
    no: 'Karanfil 14', tarih: '11 Mayıs 2026',
    baslik: 'Firdevs',
    yer: 'Kurtuluş, İstanbul',
    brifing: [
      'Savcılık dün gece Hayri Kalın’ın Kurtuluş’taki evi için arama kararı verdi; bu sabah 07.40’ta kapı açıldı. Ev boştu, iki kilitliydi, çaydanlığın altı sönmüş ama su sıcak. Duvarda sizin panonuzun aynısı asılı: aynı kartlar, aynı kırmızı iplerle. Hayri Kalın’ın kendisi yok; kimse onu dün akşamdan beri görmedi.',
      'Dün gece biri masanıza yıkanmış bir çay bardağını ters koyup gitmiş; içine karanfil atılmamış. Evde bulunanları ve evin dışında iz bırakanları dinlemek için komşusunu, binanın eski güvenlik görevlisini ve eski arşiv şefini çağırdım; Kom. Bal da çağrıldı. Bu dosyada iki şey aranıyor: kim, ve nerede. “Ne zaman” sorusunu ev kendisi söylüyor.',
      'Bir uyarı: mektuptaki yazı bir ceza değildir, kural gibi okunmalı. Savcı Ferda Aral.'
    ],
    supheliler: [
      { id: 'bal', ad: 'Tahsin Bal', rol: '64, komiser; serbest, görevden uzak.' },
      { id: 'muzeyyen', ad: 'Müzeyyen Öz', rol: '72, emekli arşiv şefi; Hayri’yi otuz yıldır tanıyan.' },
      { id: 'ana14-komsu', ad: 'Nezihe Akın', rol: '79, Hayri’nin apartmanda karşı komşusu; kırk yıldır oturuyor.' },
      { id: 'ana14-guvenlik', ad: 'Cüneyt Yalçın', rol: '47, eski pasajın yerindeki alışveriş merkezinin gece güvenliği.' }
    ],
    belgeler: [
      {
        id: 'b14-emir', grup: 'Savcılık', tur: 'rapor', ad: 'Arama tutanağı (Kurtuluş, 11 Mayıs)',
        alanlar: [['Tarih', '11 Mayıs 2026, 07.40'], ['Yer', 'Kurtuluş, üç katlı eski bir apartmanın zemin katı'], ['Düzenleyen', 'Polis Memuru Serkan Yücel']],
        metin: [
          'Ev iki kilitli; ikinci kilit içeriden tek anahtarla çevrilmiş, anahtar yok. Salonun doğu duvarı baştan sona mantar panodur: on üç zimmet kartı ve otuz bir sayfanın fotokopisi, kırmızı iplerle on dört dosyaya bağlanmış. Birimin panosu ile birebir aynı düzen. Panonun sağ alt köşesinde, 1987 tarihli Mavi Zarf dosyasından bir fotokopi: Haldun Sezer’in cep defterinden “Kaynak: Çiçekçinin oğlu. Bizden değil, onlardan.” satırı; altı yeşil mürekkeple çizilmiş, yanına tek kelime yazılmış: “Ben.”',
          'Mutfakta iki demlik ve kavanozda karanfil tanesi; dolapta altı çift beyaz pamuk eldiven, sol ellerin parmak uçları aşınmış. Çalışma masasında bir kutu yeşil mürekkep, üç kalem, bir bloknot. Bloknot sayfaları kopya edilmiştir: bölüm üyesinin defterinden fotokopiler.',
          'Giriş holünde, kapının yanında çamurlu bir çift iş botu duruyor: 41 numara. Evde ikinci bir daktilo yok. Yatağın üstünde yaşlı bir kadının iki ayrı fotoğrafı: biri çiçek tezgâhında, biri aynı kadın ve genç bir adam.'
        ]
      },
      {
        id: 'b14-mektup', grup: 'Evden', tur: 'el', ad: 'Nazmi Uçar’ın 1995 tarihli mektubu (Hayri’ye)',
        satirlar: [
          { t: 'Beyoğlu, 3 Haziran 1995' },
          { t: 'Hayri oğlum, ben yaptım. Selçuk Bey’in parasıyla, iki yerden gaz yağı döktüm. Annen içerideydi, bilmiyordum.' },
          { t: 'Yazıp bırakıyorum ki bir gün biri okusun. Hiç kimseye yazamadım, sana yazıyorum çünkü sen o gece içerideydin.' },
          { t: 'Allah’a havale ediyorum. Beni bağışla. Nazmi.' },
          { t: 'Kenarda yeşil mürekkeple, başka bir el: “Yazan bagışlanır.”' }
        ]
      },
      {
        id: 'b14-liste', grup: 'Evden', tur: 'tablo', ad: 'Dosya veriliş listesi (Hayri’nin defteri)',
        aciklama: 'Hayri’nin evde, çalışma masasında bulunan defteri: Kom. Bal’ın birim için istediği dosyaları hangi sırayla ve hangi tarihte verdiği. Altıncı satır Bal’a değil, ziyaretçi olarak gelen kişiye yapılan bir çıkıştır. Her satırın kenarında yeşil mürekkeple bir not.',
        sutunlar: ['Sıra', 'Tarih', 'Dosya', 'Verilen', 'Kenar notu'],
        satirlar: [
          ['1', '12 Eylül 2025', '1992/0217 Görünmez Adam', 'Kom. T. Bal', 'kolay, açık'],
          ['2', '3 Ekim 2025', '1987/1103 Mavi Zarf', 'Kom. T. Bal', 'zarf'],
          ['3', '24 Ekim 2025', '2005/0321 Yardımsever Tanık', 'Kom. T. Bal', 'yaralı olan hep yardım eder'],
          ['4', '14 Kasım 2025', '1993/1031 Medyum', 'Kom. T. Bal', 'okuyan okunur'],
          ['5', '5 Aralık 2025', '1998/0606 Ayna Odası', 'Kom. T. Bal', 'kendine bak'],
          ['6', '14 Ocak 2026', '1994/0512 Kristal Pasajı', 'Vedat Karaca (14 Ocak 2026)', 'ev'],
          ['—', 'Dosya sırası', 'Her dosya benim seçtiğim; sırayla verdim', '—', 'ŞİFRELİ SATIR: ÜIJDOGĞ İCDM FLÜVEF ĞINHYE, JDER ŞOB DLÜI']
        ]
      },
      {
        id: 'b14-sirala', grup: 'Evden', tur: 'bulmaca', tip: 'sirala', ad: 'Veriliş sırası: karışık sayfalar',
        aciklama: 'Hayri’nin defterinin sayfaları karışık gelmiş; her sayfanın üst köşesinde verilen dosya ve tarih yazılı. Kendini anlatan dosyaların hangi sırayla verildiğini bul. Sıra bozulmadan okunursa taslak sayfalar da dosyaya girecek.',
        kartlar: [
          { id: 'a', t: '1992/0217 Görünmez Adam', alt: '12 Eylül 2025' },
          { id: 'b', t: '1987/1103 Mavi Zarf', alt: '3 Ekim 2025' },
          { id: 'c', t: '2005/0321 Yardımsever Tanık', alt: '24 Ekim 2025' },
          { id: 'd', t: '1993/1031 Medyum', alt: '14 Kasım 2025' },
          { id: 'e', t: '1998/0606 Ayna Odası', alt: '5 Aralık 2025' },
          { id: 'f', t: '1994/0512 Kristal Pasajı', alt: '14 Ocak 2026' }
        ],
        dogru: ['a', 'b', 'c', 'd', 'e', 'f'],
        acar: ['b14-taslak'],
        basari: 'Sıra tamam: ilk dört dosya (Görünmez Adam, Mavi Zarf, Yardımsever Tanık, Medyum) Hayri’nin kendini anlatan dosyalarıydı. Çalışma sayfası dosyaya girdi.'
      },
      {
        id: 'b14-sezar', grup: 'Evden', tur: 'bulmaca', tip: 'sezar', mod: 'anahtar', anahtar: 'FIRDEVS', ad: 'Listenin kenarındaki şifreli satır',
        aciklama: 'Hayri’nin defterinin son satırının kenarında yeşil mürekkeple şifreli bir satır var. Anahtar, o kadının adıdır: bu evde asılı iki fotoğraftaki kadın, nüfus kaydında anne olarak yazılı olan. Şifre, harf kaydırma tablosunun anahtar sözcüklü türüdür.',
        sifreli: 'ÜIJDOGĞ İCDM FLÜVEF ĞINHYE, JDER ŞOB DLÜI',
        cevap: 'Pasajın eski bodrum deposu, saat bir kırk',
        acar: ['b14-yer'],
        basari: 'Satır çözüldü: yer ve saat. Not dosyaya girdi.'
      },
      {
        id: 'b14-yer', grup: 'Evden', tur: 'rapor', ad: 'Çözülen satır ve yerin tarifi', kilitli: true,
        alanlar: [['Satır', '“Pasajın eski bodrum deposu, saat bir kırk”'], ['Yer', 'Eski Kristal Pasajı, bodrum deposu; bugün alışveriş merkezinin otoparkı altındaki eski depo'], ['Saat', '12 Mayıs 1994, 01.40: yangının başladığı saat']],
        metin: [
          'Pasajın arsası bugün bir alışveriş merkezidir. Eski bodrum deposunun kapısı, otoparkın alt katında, elektrik panosu odasının yanında, kullanılmayan bir çelik kapıdır. Yangının çıktığı yerlerden biridir: bodrum deposunun kapısı.',
          'Satırın saati, 12 Mayıs 1994 olay yeri tutanağındaki yangın başlangıç saatidir: 01.40.'
        ]
      },
      {
        id: 'b14-taslak', grup: 'Evden', tur: 'el', ad: 'Çalışma sayfası: “T.B.” denemeleri ve not taslağı', kilitli: true,
        satirlar: [
          { t: 'Yeşil mürekkeple, yirmi kez: “T.B.” (T’nin çaprazı sağa taşar, B’nin ikinci karnı açık). Dokuzunun üstü çizilmiş.' },
          { t: 'Altında, mavi tükenmez kalemle, başka bir elle taklit: “Tahsin, 12 Mayıs, pasajın altı, bodrum, 7 numaralı kapı. Kimseye söyleme, şaşırma. Son sayfa. T.B.”' },
          { t: 'Yazı uzmanı notu: Taklit mükemmele yakın; Turgut Bal’ın bilinen örnekleriyle dokuzuncu deneme birebir örtüşüyor. Kom. Bal’a iki örnek gösterildi, hangisinin babasının olduğunu söyleyemedi.' },
          { t: 'Kenarda yeşil: “Bu kez bana inanır.”' },
          { t: 'Kenarda, başka bir satırda yeşil: “Tutanağı kendi eliyle yazdı. Otuz iki yıl sustu. Yazmayan.”' }
        ]
      },
      {
        id: 'b14-ozluk', grup: 'Evden', tur: 'rapor', ad: 'Özlük dosyanın fotokopisi (birime atama)',
        alanlar: [['Kayıt', 'Birimin yeni üyesi, atama dosyası'], ['Yer', 'Hayri’nin çalışma masasında, bir yaprakla birlikte'], ['Not', 'Kenarda yeşil: “En dikkatli okuyan.”']],
        metin: [
          'Sayfaların arasında kurutulmuş, kenarları dişli, kırmızıdan kahveye dönmüş bir karanfil yaprağı. Atama dosyası, birime alınan kişinin “önceki görevlerinde en az hata yapan”, “dosyaları satır satır okuyan” olduğunu bildiriyor.',
          'Atama tarihinden bir ay önce, evrak memuru Hayri Kalın tarafından okunmuş ve kopyalanmıştır (kopya fotokopi tarihi: Ağustos 2025).'
        ]
      },
      {
        id: 'b14-nufus', grup: 'Kayıtlar', tur: 'tablo', ad: 'Nüfus kaydı: Hayri Kalın',
        aciklama: 'Nüfus müdürlüğü kayıt özeti.',
        sutunlar: ['Alan', 'Kayıt'],
        satirlar: [
          ['Ad soyad', 'Hayri Kalın'],
          ['Doğum', '14.05.1961, Beyoğlu'],
          ['Anne', 'Firdevs Durmaz (öldü: 12.05.1994)'],
          ['Baba', 'Kemal Kalın (1972’de boşanmışlar)'],
          ['Adres', 'Kurtuluş']
        ]
      },
      {
        id: 'b14-acil', grup: 'Kayıtlar', tur: 'tablo', ad: 'Beyoğlu Devlet Hastanesi acil kayıt fişi (tam nüsha)',
        aciklama: 'B7’de seçili satırları okunan 12 Mayıs 1994 acil defterinin hasta fişi. Fiş arşivde ayrıca saklanmıştı.',
        sutunlar: ['Alan', 'Kayıt'],
        satirlar: [
          ['Hasta', 'Hayri Kalın, 32; bilinci kapalı'],
          ['Tanı', 'Duman zehirlenmesi; yoğun gözlem; 13 Mayıs’ta taburcu'],
          ['Yakını', 'Firdevs Durmaz, anne; olay yerinde, hayatı belirsiz'],
          ['Getiren', 'İtfaiye ekibi (resmî); refakat: Kom. Mua. T. Bal, 03.25’e kadar yanında']
        ]
      },
      {
        id: 'b14-mezar', grup: 'Kayıtlar', tur: 'tablo', ad: 'Mezarlık idaresi: Firdevs Durmaz mezarı ziyaret defteri',
        aciklama: 'Mezarlık idaresinin defterinden, her yıl 12 Mayıs’a düşen satırlar.',
        sutunlar: ['Tarih', 'Saat', 'Ziyaret eden', 'Not'],
        satirlar: [
          ['12.05.2023', '14.10-15.00', 'H. Kalın', 'Bir kırmızı karanfil'],
          ['12.05.2024', '14.12-15.05', 'H. Kalın', 'Bir kırmızı karanfil'],
          ['12.05.2025', '14.09-15.00', 'H. Kalın', 'Bir kırmızı karanfil']
        ]
      },
      {
        id: 'b14-taziye', grup: 'Kayıtlar', tur: 'tablo', ad: 'Taziye defteri: Firdevs Durmaz (13 Mayıs 1994)',
        aciklama: 'Beyoğlu esnaf odasının taziye defteri; Firdevs Durmaz’ın cenazesi için tutulmuş.',
        sutunlar: ['Sıra', 'Ad', 'Not'],
        satirlar: [
          ['1', 'Esnaf odası başkanı', 'Başımız sağ olsun.'],
          ['2', 'M. Öz, arşiv memuru', 'Hayri’ye ve ailesine başsağlığı. Çocuğu yalnız bırakmayın.'],
          ['3', 'Komşular (12 imza)', '—']
        ]
      },
      {
        id: 'b14-nobet', grup: 'Kayıtlar', tur: 'tablo', ad: 'Alışveriş merkezi gece güvenlik defteri (12 Mayıs satırları)',
        aciklama: 'Otopark ve alt kat gece güvenliğinin tuttuğu nöbet defteri.',
        sutunlar: ['Tarih', 'Saat', 'Kayıt'],
        satirlar: [
          ['12.05.2023', '01.36', 'Yaşlı bir erkek otopark alt katında eski depo kapısı önüne bir kırmızı çiçek bıraktı; 01.41 çıkış. Tanıdık değil.'],
          ['12.05.2024', '01.37', 'Aynı kişi, aynı çiçek; 01.41 çıkış.'],
          ['12.05.2025', '01.35', 'Aynı kişi; bu kez eski kapıya elini dayadı; 01.41 çıkış.']
        ]
      },
      {
        id: 'b14-hayri', grup: 'Sorgular', tur: 'sorgu', ad: 'Önceki ifadelerinden: Hayri Kalın (B7, B9, B12)', kisi: 'Hayri',
        satirlar: [
          { k: 'C', id: 'h14a', t: '1994 gecesi arşivdeydim; yangını ertesi gün duydum.' },
          { k: 'C', id: 'h14b', t: 'Annem rahmetli oldu efendim, yıllar önce.' },
          { k: 'C', id: 'h14c', t: 'Komiserimin sol eli 12 Mayıs günleri ağrır; elini ovuşturur, çay bile içmez. Yıllardır bilirim.' },
          { k: 'G', t: 'Sol elindeki beyaz pamuk eldivenle çay tepsisini tutuyor. (önceki tutanaklardan)' }
        ]
      },
      {
        id: 'b14-bal1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Tahsin Bal', kisi: 'Bal',
        satirlar: [
          { k: 'C', id: 'ba1a', t: 'Çıkardığım genç adamın adını sonradan öğrenmedim; yüzünü duman ve kurum içinde gördüm, bir daha aklıma getirmedim.' },
          { k: 'C', id: 'ba1b', t: '12 Mayıs’ta pasaja gündüz giderim; gece hiç gitmem.' },
          { k: 'C', id: 'ba1c', t: 'Babamın yazısını kimse taklit edemez; yanında olsam ben bile ayırırım.' },
          { k: 'G', t: 'Sol elini masanın üstüne koymuş; parmaklarının ucu hafif titriyor.' }
        ]
      },
      {
        id: 'b14-muz1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Müzeyyen Öz (1)', kisi: 'Müzeyyen',
        satirlar: [
          { k: 'C', id: 'mu1a', t: 'Hayri’nin ailesini hiç tanımam; Firdevs diye biri bana hiç söz edilmedi.' },
          { k: 'C', id: 'mu1b', t: 'O yıllarda arşiv memuruydum; esnaf cenazelerine gitmem.' },
          { k: 'C', id: 'mu1c', t: 'Hayri evini kimseye göstermezdi; adresini bile yeni öğrendim.' },
          { k: 'G', t: 'Mendilini avucunda büküp duruyor.' }
        ]
      },
      {
        id: 'b14-muz2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Müzeyyen Öz (2)', kisi: 'Müzeyyen', kilitli: true,
        satirlar: [
          { k: 'C', id: 'mu2a', t: 'Gittim. Firdevs Hanım’ın cenazesine gittim; Hayri otuz iki yaşındaydı, bitkin, koluna girdim. “Çocuğu yalnız bırakmayın” yazdım.' },
          { k: 'C', id: 'mu2b', t: 'Onu hep o günden sonra “Hayri” diye seslendim; çocuk gibi baktım. Bunu saklamam suçtu.' },
          { k: 'C', id: 'mu2c', t: 'Hayri bana annesinin çiçeğinden söz etmedi; ben sordum, “yanık kokusu aklımdan çıkmıyor” dedi.' }
        ]
      },
      {
        id: 'b14-kom1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Nezihe Akın (1)', kisi: 'Nezihe',
        satirlar: [
          { k: 'C', id: 'kn1a', t: 'Hayri Bey her 12 Mayıs evde oturur, hiç dışarı çıkmaz; ışığı bile yanmaz.' },
          { k: 'C', id: 'kn1b', t: 'Evine kimse girmez; annesi çok önce ölmüş, kimsesi yok.' },
          { k: 'C', id: 'kn1c', t: 'Duvarına ne asılı bilmem; kapıyı hiç açmadı.' },
          { k: 'G', t: 'Çantasının fermuarını açıp kapatıyor.' }
        ]
      },
      {
        id: 'b14-kom2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Nezihe Akın (2)', kisi: 'Nezihe', kilitli: true,
        satirlar: [
          { k: 'C', id: 'kn2a', t: 'Her 12 Mayıs öğleden sonra bir kırmızı çiçekle çıkar, akşam gelir. Üç yıldır bakıyorum, sormadım.' },
          { k: 'C', id: 'kn2b', t: 'Annesini bir kez gördüm; çiçek satan kadın, Beyoğlu’nda. Bir gün tezgâhında Hayri’yi gördüm, genç bir çocuk.' },
          { k: 'C', id: 'kn2c', t: 'Dün akşam 21.00’de elinde küçük bir torbayla çıktı; “bu sefer yetişemeyeceğim” dedi. Anlamadım.' }
        ]
      },
      {
        id: 'b14-guv1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Cüneyt Yalçın (1)', kisi: 'Cüneyt',
        satirlar: [
          { k: 'C', id: 'gv1a', t: 'Eski depo kapısı yıllardır kilitli; kimse yaklaşmaz, anahtar yönetimde.' },
          { k: 'C', id: 'gv1b', t: 'Gece vardiyasında alt katta şüpheli kimse görmedim.' },
          { k: 'C', id: 'gv1c', t: '12 Mayıs gecesi sakin geçer; bir özelliği yok.' },
          { k: 'G', t: 'Telsizini masaya koyup kapatıyor.' }
        ]
      },
      {
        id: 'b14-guv2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Cüneyt Yalçın (2)', kisi: 'Cüneyt', kilitli: true,
        satirlar: [
          { k: 'C', id: 'gv2a', t: 'Üç yıldır aynı yaşlı adam her 12 Mayıs 01.35’te gelir, kapının önüne bir kırmızı çiçek bırakır, 01.41’de çıkar. Karışmadım; kimseye bir şey yapmıyor.' },
          { k: 'C', id: 'gv2b', t: 'Kapının arkasında eski bir bodrum var; yönetim kilitledi. Anahtar bir kez kayboldu, yenisini taktılar.' },
          { k: 'C', id: 'gv2c', t: 'Bu gece de gelecek diye düşündüm; dün Pazar, bugün nöbet yok. Sormayın, bilmiyorum.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'b14-c1', ifade: 'mu1a', kanit: 'b14-taziye', satir: 'r1', acar: ['b14-muz2'], sonuc: 'Müzeyyen Hayri’nin ailesini hiç tanımadığını, Firdevs adında birinden söz edilmediğini söylemişti; taziye defterinde “M. Öz, arşiv memuru: Hayri’ye ve ailesine başsağlığı” yazıyor. Müzeyyen yeniden ifade verdi.' },
      { id: 'b14-c2', ifade: 'kn1a', kanit: 'b14-mezar', satir: ['r0', 'r1', 'r2'], acar: ['b14-kom2'], sonuc: 'Nezihe Hayri’nin her 12 Mayıs evde oturduğunu söylemişti; mezarlık defterinde 2023, 2024 ve 2025’te 12 Mayıs öğleden sonra H. Kalın’ın Firdevs Durmaz’ın mezarında olduğu yazıyor. Nezihe yeniden ifade verdi.' },
      { id: 'b14-c3', ifade: 'gv1a', kanit: 'b14-nobet', satir: ['r0', 'r1', 'r2'], acar: ['b14-guv2'], sonuc: 'Cüneyt eski depo kapısına kimsenin yaklaşmadığını söylemişti; kendi nöbet defterinde üç yıl üst üste 12 Mayıs 01.35’te yaşlı bir adamın kapıya çiçek bıraktığı yazıyor. Cüneyt yeniden ifade verdi.' },
      { id: 'b14-c4', ifade: 'h14a', kanit: 'b14-acil', satir: ['r0', 'r2'], acar: [], sonuc: 'Hayri 1994 gecesi arşivde olduğunu, yangını ertesi gün duyduğunu söylemişti; acil fişinde bilinci kapalı “Hayri Kalın, 32” yazıyor, yakını Firdevs Durmaz, refakat eden Kom. Mua. T. Bal.' },
      { id: 'b14-c5', ifade: 'ba1c', kanit: 'b14-taslak', satir: 's2', acar: [], sonuc: 'Bal babasının yazısının taklit edilemeyeceğini söylemişti; bilirkişi taslak sayfadaki dokuzuncu denemenin Turgut Bal’ın örnekleriyle birebir örtüştüğünü, Bal’ın iki örneği ayıramadığını bildirdi.' }
    ],
    rapor: {
      sorular: [
        {
          id: 'hedef', soru: 'Hayri Kalın’ın son hedefi kim?',
          secenekler: [
            { id: 'bal', t: 'Kristal Pasajı’ndan onu çıkarmış, babasının adını yazdırmış komiser.' },
            { id: 'muz', t: 'Müzeyyen Öz: yıllarca göz yumup başsağlığı dileyen eski şef.' },
            { id: 'sakir', t: 'Şakir Usta: avlu kapağını yağlayıp sormayan usta.' },
            { id: 'sen', t: 'Birimin yeni üyesi: ona dosyaları seçip okutan, tek tanık.' }
          ],
          dogru: 'bal',
          ret: 'Savcı: “Taslak not kime yazılmış, kimin babasının yazısı taklit edilmiş? Oradan gidin.”'
        },
        {
          id: 'yer', soru: 'Nerede ve ne zaman?',
          secenekler: [
            { id: 'depo', t: 'Eski pasajın bodrum deposu, 12 Mayıs gecesi 01.40.' },
            { id: 'mezar', t: 'Mezarlıkta, annesinin başında, 12 Mayıs öğleden sonra.' },
            { id: 'kazan', t: 'Emniyet binasının kazan dairesi, 12 Mayıs sabahı.' },
            { id: 'ev', t: 'Kurtuluş’taki evinde, 11 Mayıs akşamı.' }
          ],
          dogru: 'depo',
          ret: 'Savcı: “Şifreli satırı çözün. Hangi yer, hangi saat? Güvenlik defteri ve yangın saati aynı yeri gösteriyor.”'
        },
        {
          id: 'kural', soru: 'Hayri’nin kuralı nedir?',
          secenekler: [
            { id: 'yazan', t: 'Gerçeği kâğıda yazanı bağışlar; hiç yazmayanı cezalandırır.' },
            { id: 'goz', t: 'Göz göze, diş dişe: aynı yöntemle aynı ceza.' },
            { id: 'zaman', t: 'Zamanaşımına uğrayan her suçlu, bir yıl sonra cezalandırılır.' },
            { id: 'imza', t: 'Dosyayı imzalayan herkes aynı bedeli öder.' }
          ],
          dogru: 'yazan',
          ret: 'Savcı: “Nazmi’nin mektubunun kenarındaki yeşil satırı okuyun; onu kim yazmış, ne diyor?”'
        },
        {
          id: 'anne', soru: 'Hayri 12 Mayıs 1994 gecesi pasajda neden bulunuyordu ve ne oldu?',
          secenekler: [
            { id: 'firdevs', t: 'Annesinin çiçek tezgâhındaydı; annesi yangında öldü, kendisi bilinci kapalı çıkarıldı.' },
            { id: 'saatci', t: 'Saatçi Yusuf Demirci’nin yanında çalışıyordu; ağır yaralı kurtuldu.' },
            { id: 'bekci', t: 'Bekçi Nazmi’ye nöbette yardım ediyordu; dumana kapılıp hastaneye kaldırıldı.' },
            { id: 'arsiv', t: 'Arşivde nöbetteydi; yangını duyup pasaja gitti, çıkarken yaralandı.' }
          ],
          dogru: 'firdevs',
          ret: 'Savcı: “Acil fişinde yakını kim yazıyor, nüfus kaydında anne kim? İkisi aynı kişiyi gösteriyor mu?”'
        }
      ],
      kanit: {
        anahtar: ['b14-taslak', 'b14-yer', 'b14-mektup', 'b14-acil', 'b14-nufus', 'b14-liste', 'b14-nobet', 'b14-mezar', 'b14-taziye', 'b14-muz2', 'b14-kom2', 'b14-guv2', 'b14-ozluk', 'b14-emir'],
        agirlar: ['b14-taslak', 'b14-yer', 'b14-acil', 'b14-taziye', 'b14-mezar', 'b14-nobet'],
        agir: 2
      },
      ekSorular: [
        {
          soru: 'Hayri her 12 Mayıs gece 01.35’te alışveriş merkezinin alt katına neden gidiyordu?',
          secenekler: [
            { id: 'anne', t: 'Annesinin öldüğü yangının başladığı yere çiçek bırakmak için.' },
            { id: 'rusvet', t: 'Orada bir şüpheliyle gizli bir buluşması vardı.' },
            { id: 'dosya', t: 'Gömülü bir dosyanın kopyasını saklamak için.' },
            { id: 'is', t: 'Alışveriş merkezinde gece vardiyası tutuyordu.' }
          ],
          dogru: 'anne'
        },
        {
          soru: 'Hayri Kom. Bal’a dosyaları neden o sırayla verdi?',
          secenekler: [
            { id: 'kendini', t: 'İlk dört dosya kendisini ve ailesini anlatıyordu; adım adım kendi hikâyesini okutmak istedi.' },
            { id: 'tarih', t: 'Dosyalar yalnız tarih sırasına göre verildi, başka bir kural yoktu.' },
            { id: 'zorluk', t: 'En kolay dosyalar başa, en zor dosyalar sona konuldu.' },
            { id: 'rastgele', t: 'Raftan rastgele alındı.' }
          ],
          dogru: 'kendini'
        },
        {
          soru: 'Nazmi’nin mektubunun kenarındaki yeşil satır neyi anlatıyor?',
          secenekler: [
            { id: 'kural', t: 'Hayri’nin kuralını: yazan, yazdığı için bağışlanır.' },
            { id: 'nazmi', t: 'Nazmi’nin kendi pişmanlığını.' },
            { id: 'bal', t: 'Bal’ın babasına bir ithafı.' },
            { id: 'savci', t: 'Savcı Aral’ın dosyaya düştüğü bir not.' }
          ],
          dogru: 'kural'
        }
      ]
    },
    itiraf: [
      'Dosya 11 Mayıs akşamı kapandı: Karanfil, Hayri Kalın (64) bir yılı aşkın süredir kendi kuralıyla çalışıyordu: gerçeği yazanı bağışlamak, hiç yazmayanı cezalandırmak. Kural Nazmi Uçar’ın 1995 tarihli itiraf mektubunun kenarında yeşil mürekkeple duruyordu: “Yazan bagışlanır.” Mektup Hayri’ye yazılmıştı; Nazmi onun annesini öldürmüştü.',
      'Hayri’nin annesi, Beyoğlu’ndaki çiçekçi Firdevs Durmaz’dı; 12 Mayıs 1994’te yangında öldü. Hayri o gece 32 yaşında tezgâhtaydı; bilinci kapalı, Kom. Mua. Tahsin Bal tarafından dumandan çıkarıldı. Resmî kayıt “itfaiye” diyordu; acil fişinde refakat eden Bal’dı. Hayri otuz iki yıl sustu, otuz iki yıl her 12 Mayıs’ta öğleden sonra annesinin mezarına, gece 01.35’te pasajın eski deposuna kırmızı bir karanfil bıraktı.',
      'Evdeki pano, birimin panosunun aynısıydı. Dosyalar Bal’a sırayla verilmişti: ilk dördü (Görünmez Adam, Mavi Zarf, Yardımsever Tanık, Medyum) Hayri’nin kendini anlatan dosyalarıydı. Birime atanan kişinin dosyasında kurutulmuş bir yaprak ve kenarda yeşil bir satır: “En dikkatli okuyan.” Taslak sayfalarda Turgut Bal’ın el yazısı yirmi kez denenmişti; dokuzuncusu Bal’ın bile ayıramayacağı kadar iyiydi: “Tahsin, 12 Mayıs, pasajın altı, bodrum, 7 numaralı kapı. Kimseye söyleme, şaşırma. Son sayfa. T.B.” Kenarda yeşil bir not da vardı: Bal tutanağı kendi eliyle yazmış, otuz iki yıl susmuştu; Hayri onu “yazmayan” sayıyordu.',
      'Listenin kenarındaki şifre annesinin adıyla çözüldü: “Pasajın eski bodrum deposu, saat bir kırk.” Yer: Kristal Pasajı’nın yangında yanan bodrum deposu, bugün bir alışveriş merkezinin otoparkı altında. Saat: yangının başladığı dakika. Müzeyyen Öz (72) taziye defterinde adını yazdığını sakladığını, Nezihe Akın (79) komşusunun her 12 Mayıs öğleden sonra çiçekle çıktığını, Cüneyt Yalçın (47) aynı adamın üç yıldır 01.35’te depo kapısına geldiğini yeniden anlattı.',
      'Tahsin Bal akşam üstü savcılıktan ayrıldı. 23.00’ten sonra telefonu kapalı. Eve gitmemiş.'
    ]
  });

  // ---- sorgu profilleri ----
  var B14 = {
    kim: K.kim,
    aksam: k(K.aksam, ['dun aksam', 'bugun', '11 mayis', 'bu sabah']),
    hayri: ['hayri', 'memur', 'eldiven', 'cay', 'kalin', 'komsu'],
    anne: ['anne', 'annesi', 'firdevs', 'cicekci', 'tezgah', 'ailesi', 'genc adam', 'adini', 'adi ne', 'cikardigin'],
    pasaj: ['pasaj', 'kristal', 'bodrum', 'depo', 'avm', 'alisveris', 'otopark'],
    mayis: ['12 mayis', 'yildonum', 'her yil', 'mezar', 'mezarlik', 'cicek', 'karanfil'],
    pano: ['pano', 'duvar', 'kart', 'zimmet', 'ip'],
    mektup: ['mektup', 'nazmi', 'bekci', 'itiraf', 'bagis', 'yazan'],
    liste: ['liste', 'siralama', 'veris', 'dosya sira', 'dosyalar'],
    taslak: ['taslak', 'not', 'taklit', 'yazi', 'el yazi', 'turgut', 'babam'],
    sifre: ['sifre', 'satir', 'anahtar', 'kenar'],
    bal: ['=bal', 'tahsin', 'komiser'],
    muz: ['muzeyyen', 'sef'],
    savci: ['savci', 'aral', 'ifade', 'karar'],
    sinan: ['sinan', 'erol', 'rauf', 'vedat', 'ayvaz'],
    sence: K.sence, katil: K.katil, yalan: K.yalan,
    para: ['para', 'borc', 'maas', 'rusvet'],
    kural: ['kural', 'bagisla', 'ceza', 'adalet'],
    acil: ['acil', 'hastane', 'duman', 'taburcu', 'refakat'],
    nufus: ['nufus', 'baba', 'kemal', 'dogum']
  };
  var B14_KONU = 'Hayri’nin evi, pano, mektup, veriliş listesi, şifreli satır, 12 Mayıs, pasaj';

  S.ornekEkle('ana-14', {
    _: [
      { baslik: 'Ev', sorular: ['Hayri’nin evine hiç girdin mi?', { q: 'Duvardaki pano neye benziyor?', gerek: { belge: 'b14-emir' } }, { q: 'Mektuptaki yeşil yazıyı kim yazmış?', gerek: { belge: 'b14-mektup' } }] },
      { baslik: '12 Mayıs', sorular: ['12 Mayıs günü Hayri nerede olurdu?', { q: 'Eski depo kapısı nerede?', gerek: { belge: 'b14-yer' } }] }
    ],
    bal: [{ baslik: 'Bal', sorular: ['Çıkardığın gencin adını biliyor muydun?', 'Taslak notu görünce ne düşündün?', { q: 'Babanın yazısını ayırabilir misin?', gerek: { belge: 'b14-taslak' } }] }],
    muzeyyen: [{ baslik: 'Müzeyyen', sorular: ['Firdevs Hanım’ı tanır mıydın?', 'Taziyeye gittin mi?', { q: 'Hayri’nin evi nerede?', gerek: { belge: 'b14-nufus' } }] }],
    'ana14-komsu': [{ baslik: 'Nezihe', sorular: ['Hayri’yi ne zamandır tanıyorsun?', '12 Mayıs’ta ne yapar?', { q: 'Dün akşam ne söyledi?', gerek: { belge: 'b14-mezar' } }] }],
    'ana14-guvenlik': [{ baslik: 'Cüneyt', sorular: ['Gece alt katta kimler olur?', 'Depo kapısı nerede?', { q: '12 Mayıs gecesi ne olur?', gerek: { belge: 'b14-nobet' } }] }]
  });

  S.ekle('ana-14/bal', {
    ad: 'Bal', konuAdlari: B14_KONU, serbest: ['Bunu açıklamayacağım.', 'Sorunu düzgün sor.', 'Anlamadım. Kısa ve net.'],
    agirlar: ['b14-acil', 'b14-taslak', 'b14-yer', 'b14-mektup'],
    konular: yap(B14, {
      kim: 'Tahsin Bal. Altmış dört yaşındayım; görevden uzaktayım.',
      aksam: 'Dün akşam evdeydim; Gülseren yanımdaydı. Bugün sabah savcılığa geldim.',
      anne: {
        w: 2, ifade: { id: 'ba1a', t: 'Çıkardığım genç adamın adını sonradan öğrenmedim; yüzünü duman ve kurum içinde gördüm, bir daha aklıma getirmedim.' },
        c: function (x) { return (x.goster('b14-acil') || x.celiski('b14-c4')) ? 'Acil fişinde adı yazıyormuş... Hayri Kalın. Otuz iki yıldır yanımda çay getiren adam, o. Yüzünü tanıyamadım. Tanımak istemedim, belki. [Gözlem: Gözlerini kapıyor.]' : 'Çıkardığım genç adamın adını sonradan öğrenmedim. Yüzünü duman ve kurum içinde gördüm, bir daha aklıma getirmedim.'; }
      },
      mayis: { ifade: { id: 'ba1b', t: '12 Mayıs’ta pasaja gündüz giderim; gece hiç gitmem.' }, c: '12 Mayıs’ta pasajın yerine gündüz giderim; gece hiç gitmem.' },
      taslak: {
        w: 1.8, ifade: { id: 'ba1c', t: 'Babamın yazısını kimse taklit edemez; yanında olsam ben bile ayırırım.' },
        c: function (x) { return (x.goster('b14-taslak') || x.celiski('b14-c5')) ? 'İki örnek koydular önüme; birini seçtim, yanlıştı. Babamın T’si, B’si... [Gözlem: Elini kapağın üstüne koyup çekiyor.] Bu adam beni babamla çağırıyor.' : 'Babamın yazısını kimse taklit edemez. Yanında olsam ben bile ayırırım.'; }
      },
      hayri: function (x) { return x.agir() >= 2 ? 'Hayri çayımı koydu, otuz yıl. “Komiserim, ölü dosyalar açılmayı bekler” dedi, ben kendi fikrim sandım. [Gözlem: Gülüyor ama sesi kırılıyor.]' : 'Hayri çayımı getirir; yıllardır.'; },
      pano: 'Panonun aynısı evde asılıymış. Bana pano asan adam, kendisi için de asmış.',
      mektup: function (x) { return x.goster('b14-mektup') ? 'Nazmi’nin mektubu... Hayri’ye yazılmış. “Yazan bagışlanır.” Bu cümleyi bilirim; 2025’te bir kâğıda yazdırdı. [Gözlem: Sustu.]' : 'Mektup mu? Görmedim.'; },
      liste: 'Listeyi ben hiç görmedim. Dosyalar bana sırayla geldi; neden o sıra, sormadım.',
      sifre: function (x) { return x.goster('b14-yer') ? 'Pasajın bodrumu... Orası yanan yerlerden biri. Gidebilirim.' : 'Şifreli bir satır varmış; bana okumadılar.'; },
      acil: 'Hastanede refakat ettiğim gence ne olduğunu hiç sormadım; sabaha kadar yanındaydım, sonra babam beni çağırdı.',
      muz: 'Müzeyyen Hanım biliyordu galiba.',
      sinan: 'Sinan, Rauf, Vedat, Ayvaz: dört kişi. Hepsi bir yerde yazılı.',
      savci: 'Savcı Hanım çağırdı, geldim.',
      kural: 'Kuralı yeni öğreniyorum. Yazanı bağışlar. Ben yazmadım, yazdığımı da babam yırttı.',
      anne2: 'Annem erken öldü.',
      nufus: 'Nüfus kaydında Firdevs Durmaz yazıyor; ben bunu bilmiyordum.',
      para: 'Paraya ihtiyacım yok.',
      sence: 'Hayri’yi tanıyorum; benden başka birini hedef almaz.',
      katil: 'Ben mi? Hayır. Ama onun kâğıdında benim adım var.',
      yalan: function (x) { return x.agir() >= 2 ? 'Adını bilmediğimi söylemiştim; yalandı. Yıllarca bilmemeyi seçtim.' : 'Yalan söylemem.'; }
    }),
    devam: { aksam: true, anne: true, taslak: true, hayri: true },
    belge: {
      'b14-acil': 'Acil fişi. [Gözlem: Kâğıdı iki elle tutuyor.] “Refakat: T. Bal.” Benim.',
      'b14-taslak': 'Babamın yazısı gibi. Yirmi deneme... Beni çağırıyor.',
      'b14-yer': 'Pasajın altı. Gideceğim.',
      'b14-mektup': 'Nazmi’nin mektubu. Demek bunu okudu.',
      _: 'Bu belgeye bir şey diyemem.'
    }
  });

  S.ekle('ana-14/muzeyyen', {
    ad: 'Müzeyyen', konuAdlari: B14_KONU, serbest: ['Bilmiyorum evladım.', 'Hatırlamıyorum.', 'Anlamadım, bir daha söyler misin?'],
    agirlar: ['b14-taziye', 'b14-nufus', 'b14-acil', 'b14-liste'],
    konular: yap(B14, {
      kim: 'Müzeyyen Öz. Yetmiş iki yaşındayım. 2012’ye kadar arşiv şefiydim; şimdi gönüllüyüm.',
      aksam: 'Dün akşam evimdeydim; bugün Pazartesi, sabah geldim.',
      anne: {
        w: 2, ifade: function (x) { return (x.goster('b14-taziye') || x.celiski('b14-c1')) ? null : { id: 'mu1a', t: 'Hayri’nin ailesini hiç tanımam; Firdevs diye biri bana hiç söz edilmedi.' }; },
        c: function (x) { return (x.goster('b14-taziye') || x.celiski('b14-c1')) ? 'Firdevs Hanım’ın cenazesine gittim. Hayri otuz iki yaşındaydı; koluna girdim. Yazdım: “Çocuğu yalnız bırakmayın.” [Gözlem: Gözleri doluyor.]' : 'Hayri’nin ailesini hiç tanımam. Firdevs diye biri bana söz edilmedi.'; }
      },
      mayis: { c: '12 Mayıs günü Hayri hep öğleden sonra çıkardı; ben izin verirdim. Hiç sormadım.', w: 1.2 },
      pasaj: { ifade: { id: 'mu1b', t: 'O yıllarda arşiv memuruydum; esnaf cenazelerine gitmem.' }, c: 'O yıllarda arşiv memuruydum; esnaf cenazelerine gitmem.' },
      nufus: { ifade: { id: 'mu1c', t: 'Hayri evini kimseye göstermezdi; adresini bile yeni öğrendim.' }, c: 'Hayri evini kimseye göstermezdi; adresini bile yeni öğrendim.' },
      hayri: function (x) { return x.agir() >= 2 ? 'Hayri çocuk gibiydi; kâğıtla konuşurdu. Annesinin çiçeğinden söz etmezdi. Ben sorunca “yanık kokusu aklımdan çıkmıyor” dedi. [Gözlem: Mendilini sıkıyor.]' : 'Hayri otuz yıl yanımda çalıştı; nazik, sessiz.'; },
      pano: 'Evde pano olduğunu duydum. Bana göstermedi.',
      mektup: 'Nazmi’yi tanımam; mektubu bilmem.',
      liste: 'Dosya sırasını bilmem; Bal’a gittiğini bilirdim.',
      taslak: 'Yazı taklitleri benim işim değil.',
      sifre: 'Şifre mi? Onu ben okuyamam.',
      acil: 'Acil fişi? Hayri’nin tezgâhta olduğunu o gün duyduk.',
      bal: 'Bal Bey’in kurtardığı gencin Hayri olduğunu o cenazede anladım. Söylemedim.',
      sinan: 'Sinan Bey, Rauf, ben... hepsi aynı arşivin insanı.',
      savci: 'Savcı Hanım beni dördüncü kez çağırıyor.',
      kural: 'Hayri’nin “yazanı bağışla” dediğini duymadım. Yazmayanı bilirim.',
      para: 'Para benim işim değil.',
      sence: 'Hayri kimseyi bile bile incitmez; yalnız yazmayanı.',
      katil: 'Ben mi? Elim kâğıt tutar yalnız.',
      yalan: function (x) { return x.agir() >= 2 ? 'Tanımadığımı söylemiştim; yalandı. Çocuğu yalnız bırakmadım diye sustum.' : 'Doğruyu söylüyorum.'; }
    }),
    devam: { aksam: true, anne: true, hayri: true },
    belge: {
      'b14-taziye': 'Taziye defteri. [Gözlem: Kendi satırına parmağıyla dokunuyor.] Benim yazım.',
      'b14-nufus': 'Nüfus kaydı. Anne: Firdevs.',
      'b14-acil': 'Acil fişi. Hayri...',
      'b14-liste': 'Veriliş listesi. [Gözlem: Başını sallıyor.] O sıra hep onundu.',
      _: 'Bu belgeyi bilmiyorum.'
    }
  });

  S.ekle('ana-14/ana14-komsu', {
    ad: 'Nezihe', konuAdlari: B14_KONU, serbest: ['Bilmem kızım.', 'Anlamadım.', 'Ne diyorsun?'],
    agirlar: ['b14-mezar', 'b14-nufus', 'b14-emir', 'b14-yer'],
    konular: yap(B14, {
      kim: 'Nezihe Akın. Yetmiş dokuz yaşındayım; bu apartmanda kırk yıldır otururum.',
      aksam: function (x) { return x.celiski('b14-c2') ? 'Dün akşam dokuzda Hayri Bey elinde küçük bir torbayla çıktı; “bu sefer yetişemeyeceğim” dedi. Ben pencerede oturuyordum.' : 'Dün akşam pencerede oturdum, bir şey fark etmedim kızım.'; },
      mayis: {
        w: 2, ifade: function (x) { return (x.goster('b14-mezar') || x.celiski('b14-c2')) ? null : { id: 'kn1a', t: 'Hayri Bey her 12 Mayıs evde oturur, hiç dışarı çıkmaz; ışığı bile yanmaz.' }; },
        c: function (x) { return (x.goster('b14-mezar') || x.celiski('b14-c2')) ? 'Çıkar, her 12 Mayıs öğleden sonra bir kırmızı çiçekle; akşam gelir. Üç yıldır bakıyorum, sormadım. [Gözlem: Başını eğiyor.]' : 'Hayri Bey her 12 Mayıs evde oturur, hiç dışarı çıkmaz. Işığı bile yanmaz.'; }
      },
      anne: {
        ifade: { id: 'kn1b', t: 'Evine kimse girmez; annesi çok önce ölmüş, kimsesi yok.' },
        c: function (x) { return (x.goster('b14-nufus') || x.celiski('b14-c2')) ? 'Annesini bir kez gördüm: Beyoğlu’nda çiçek satan kadın. Bir gün tezgâhında Hayri’yi gördüm, genç bir çocuk gibiydi. [Gözlem: Mendilini çıkarıyor.]' : 'Evine kimse girmez. Annesi çok önce ölmüş; kimsesi yok.'; }
      },
      pano: { ifade: { id: 'kn1c', t: 'Duvarına ne asılı bilmem; kapıyı hiç açmadı.' }, c: 'Duvarına ne asılı bilmem; kapıyı hiç açmadı. Yalnız bir kez, pencere açıkken bir ip gördüm, kırmızı.' },
      hayri: 'Hayri Bey otuz yıldır komşum. Merdiveni silerken bana da çay getirirdi; karanfilli. Sol elinde hep o eldiven.',
      pasaj: 'Pasajı bilirim; Beyoğlu’ndayken alışveriş ederdim. Yandığında ağladım.',
      mektup: 'Mektup bilmem.',
      liste: 'Defter, liste bilmem.',
      taslak: 'Yazı bilmem; okuma yazmam eskidir.',
      sifre: 'Şifre mi? Hayır.',
      acil: 'Hastane dedin mi aklıma bir şey gelmiyor.',
      bal: 'Komiserin adını duydum, Hayri Bey bir kez “iyi adam” dedi.',
      muz: 'Müzeyyen Hanım? Tanımam.',
      sinan: 'O adlar bana yabancı.',
      savci: 'Savcı hanım bana dört kez teşekkür etti.',
      kural: 'Kural mu? Hayri Bey kuralcıdır; çöpü saat dörtte indirir.',
      para: 'Hayri Bey borç istemez; verirse geri almaz.',
      sence: function (x) { return x.celiski('b14-c2') ? 'Ben komşuyu suçlamam; ama dün gece yetişemeyeceğini söyledi.' : 'Ben komşuyu suçlamam kızım.'; },
      katil: 'Hayri Bey kimseyi öldürmez; hayatta kimseye bağırmadı.',
      yalan: function (x) { return x.agir() >= 2 ? 'Evde oturur dedim; yalandı. Sorarlarsa kızardım diye.' : 'Yalan söylemem kızım.'; }
    }),
    devam: { aksam: true, mayis: true, anne: true },
    belge: {
      'b14-mezar': 'Mezarlık defteri. [Gözlem: Gözlüğünü takıp yaklaşıyor.] Aynı gün, aynı saat...',
      'b14-nufus': 'Nüfus kaydı. Firdevs. Evet.',
      'b14-emir': 'Arama tutanağı. Eve girmişsiniz, demek.',
      _: 'Bu belgeyi bilmem kızım.'
    }
  });

  S.ekle('ana-14/ana14-guvenlik', {
    ad: 'Cüneyt', konuAdlari: B14_KONU, serbest: ['Bilmiyorum amirim.', 'Anlamadım.', 'Başka türlü sorar mısınız?'],
    agirlar: ['b14-nobet', 'b14-yer', 'b14-emir', 'b14-taslak'],
    konular: yap(B14, {
      kim: 'Cüneyt Yalçın. Kırk yedi yaşındayım; üç yıldır bu merkezin gece güvenliğiyim.',
      aksam: 'Dün akşam vardiya yoktu; evdeydim. Bugün de nöbet yok.',
      pasaj: {
        w: 2, ifade: function (x) { return (x.goster('b14-nobet') || x.celiski('b14-c3')) ? null : { id: 'gv1a', t: 'Eski depo kapısı yıllardır kilitli; kimse yaklaşmaz, anahtar yönetimde.' }; },
        c: function (x) { return (x.goster('b14-nobet') || x.celiski('b14-c3')) ? 'Defterde yazıyor; yaklaşıyor. Her 12 Mayıs 01.35’te gelir, çiçeği bırakır, 01.41’de çıkar. Kimseye zarar vermiyor diye karışmadım. [Gözlem: Telsizi masaya bırakıyor.]' : 'Eski depo kapısı yıllardır kilitli. Kimse yaklaşmaz, anahtar yönetimde.'; }
      },
      kim2: 'Bilmiyorum.',
      mayis: { ifade: { id: 'gv1c', t: '12 Mayıs gecesi sakin geçer; bir özelliği yok.' }, c: '12 Mayıs gecesi sakin geçer; bir özelliği yok.' },
      aksam2: 'Gece vardiyasında alt katta şüpheli kimse görmedim.',
      anne: 'Kimin annesi? Bilmem.',
      hayri: function (x) { return x.celiski('b14-c3') ? 'Yaşlı adam orta boylu, eli eldivenli; yaşlı bir efendi. Adını bilmiyorum.' : 'Hangi Hayri? Tanımam.'; },
      pano: 'Pano mu? Burada yok.',
      mektup: 'Mektup yok.',
      liste: 'Bilmem.',
      taslak: 'Taslak benim işim değil.',
      sifre: 'Şifre mi? Hayır.',
      bal: 'Komiser mi? Bilmem.',
      muz: 'Tanımam.',
      sinan: 'Tanımam.',
      savci: 'Savcıya yazılı ifade verdim.',
      kural: 'Kural? Yönetimin kuralı var, anahtar bende değil.',
      para: 'Maaşım yeter.',
      sence: function (x) { return x.celiski('b14-c3') ? 'Ben tanımam; ama o adam her yıl aynı saatte geliyor, bu yıl da gelir diye düşündüm.' : 'Ben güvenlikçiyim, kimseyi suçlayamam.'; },
      katil: 'Ben güvenlikçiyim; kimseyi öldürmem.',
      yalan: function (x) { return x.agir() >= 2 ? 'Kimse yaklaşmaz dedim; yalandı. Anlatsam yönetim kızar diye susmuştum.' : 'Doğru söylüyorum.'; }
    }),
    devam: { aksam: true, pasaj: true, mayis: true },
    belge: {
      'b14-nobet': 'Nöbet defterim. [Gözlem: Üçüncü satıra parmağıyla dokunuyor.] Benim yazım.',
      'b14-yer': 'Bodrum deposu. Evet, orası.',
      'b14-emir': 'Arama tutanağı. Beni ilgilendirmez.',
      _: 'Bu belgeyi bilmem amirim.'
    }
  });
})();
