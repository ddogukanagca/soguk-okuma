/* Dosya: ana-03 (Karanfil 03, Zimmet). Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'ana-03', ana: 3, zorluk: 3,
    no: 'Karanfil 03', tarih: '18 Şubat 2026',
    baslik: 'Zimmet',
    yer: 'Arşiv, bodrum kat, İstanbul',
    brifing: [
      'Dün gece 02.14’te arşivin iç kapısı benim kartımla açılmış. Ben o saatte yatağımdaydım; karım da bilir, evin otoparkı da. Sabah yedi dosyanın yeri değişmiş; hiçbiri kaybolmamış, yalnız karışmış. Hayri altıyı elli iki geçe gelmiş, rafları görüp bana haber vermiş. Sonra masanı toplayıp çayı koymuş, kalemleri hizalamış; her sabahki gibi.',
      'Aynı kart aynı anda iki yerde bulunamaz. Biri kartımı kopyalamış, kopyalamak da kolay iş. Birimde bana yakın olanların hepsi şüpheli, ben de dâhil. İfademi de okuyun; çünkü ben de bazı şeyleri söylememiş olabilirim.',
      'Karışan yedi dosyanın yılları 2011 ile 2022 arası. Tesadüf müdür, bilmem.'
    ],
    supheliler: [
      { id: 'sinan-erol', ad: 'Sinan Erol', rol: '48, komiser; Bal’ın yardımcısı.' },
      { id: 'muzeyyen', ad: 'Müzeyyen Öz', rol: '72, emekli arşiv şefi; haftada iki gün gönüllü gelir.' },
      { id: 'sakir', ad: 'Şakir Usta', rol: '63, binanın otuz yıllık kalorifercisi ve bakımcısı.' },
      { id: 'hayri', ad: 'Hayri Kalın', rol: '64, arşiv memuru. Sabah rafları ilk gören.' },
      { id: 'bal', ad: 'Tahsin Bal', rol: '64, komiser; kartın sahibi.' }
    ],
    belgeler: [
      {
        id: 'b3-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri tutanağı',
        alanlar: [['Tarih', '18 Şubat 2026, 07.20'], ['Yer', 'Arşiv, bodrum kat, iç kapı ve D koridoru'], ['Düzenleyen', 'Polis Memuru Serkan Yücel']],
        metin: [
          'Arşiv iç kapısının elektronik kilidi 18 Şubat 02.14’te açılmış (okuyucu günlüğü, ayrı belge). Kapıda zorlama izi yok. Koridor kamerası 02.05 ile 02.40 arasında kayıt yazmamış; neden belirlenemedi.',
          'Sabah 06.52’de işe gelen arşiv memuru Hayri Kalın, D koridorunda yedi dosyanın raf yerlerinin değişmiş olduğunu fark etmiş ve 07.05’te amire haber vermiştir. Dosyalar arşivde duruyor, yalnız yerleri karışmış.',
          'Sayfa sayımı ayrıca yapılacaktır. Raflarda ya da yerde başka bir iz bulunamadı.',
          'Kapıyı açan kart, Kom. Tahsin Bal’ın 0417 numaralı kartıdır. Bal, o gece evinde olduğunu, kartın yanında bulunduğunu ve kartın kendi sitesinin otoparkında kullanıldığını söylemiştir.'
        ]
      },
      {
        id: 'b3-yedi', grup: 'Olay yeri', tur: 'tablo', ad: 'Yeri değişen yedi dosya',
        aciklama: 'D koridorundaki raflarda sabah yeri farklı bulunan dosyalar. “Sayfa” sütunu dosya kapağındaki sayfa sayısıdır.',
        sutunlar: ['Dosya', 'Ad', 'Eski raf', 'Yeni raf', 'Sayfa'],
        satirlar: [
          ['2011/0909', 'Vapurdaki Yabancı', 'D-14', 'D-31', '212'],
          ['2014/0422', 'Kız Kaçırma', 'D-15', 'D-12', '146'],
          ['2014/0611', 'Bakırköy Kuyumcu Hanı', 'D-15', 'D-40', '38'],
          ['2016/0102', 'Kapalı Oda', 'D-17', 'D-09', '174'],
          ['2017/0306', 'Hafıza', 'D-18', 'D-22', '97'],
          ['2019/0614', 'Karşı Pencere', 'D-19', 'D-33', '121'],
          ['2022/0211', 'Yarım Kalan Satranç', 'D-21', 'D-02', '260']
        ]
      },
      {
        id: 'b3-okuyucu', grup: 'Kayıtlar', tur: 'tablo', ad: 'Okuyucu günlüğü (seçili satırlar)',
        aciklama: 'Binanın kart okuyucu sistemi, 16–18 Şubat. Okuyucu her okutmada kartın bildirdiği sayaç değerini de yazar. Kart sahipleri günlükte yalnız numarayla anılır.',
        sutunlar: ['Tarih', 'Saat', 'Kart no', 'Sayaç', 'Okuyucu'],
        satirlar: [
          ['16 Şubat', '09.12', '0061', '1.211', 'Arşiv iç kapı (giriş)'],
          ['16 Şubat', '13.50', '0102', '7.115', 'Bina giriş turnikesi'],
          ['16 Şubat', '13.58', '0417', '5.789', 'Bina giriş turnikesi'],
          ['16 Şubat', '14.04', '0417', '5.790', 'Toplantı salonu kapısı (giriş)'],
          ['16 Şubat', '15.41', '0417', '5.791', 'Toplantı salonu kapısı (çıkış)'],
          ['16 Şubat', '18.03', '0061', '1.212', 'Arşiv iç kapı (çıkış)'],
          ['16 Şubat', '18.07', '0417', '5.792', 'Bina çıkış turnikesi'],
          ['17 Şubat', '08.58', '0061', '1.213', 'Arşiv iç kapı (giriş)'],
          ['17 Şubat', '15.10', '0007', '9.002', 'Arşiv iç kapı (okuyucu bakımı)'],
          ['17 Şubat', '18.01', '0061', '1.214', 'Arşiv iç kapı (çıkış)'],
          ['18 Şubat', '02.14', '0417', '5.790', 'Arşiv iç kapı (giriş)'],
          ['18 Şubat', '02.39', '0417', '5.790', 'Arşiv iç kapı (çıkış)'],
          ['18 Şubat', '06.52', '0061', '1.215', 'Arşiv iç kapı (giriş)']
        ]
      },
      {
        id: 'b3-bariyer', grup: 'Kayıtlar', tur: 'tablo', ad: 'Bal’ın sitesinin otopark bariyeri',
        aciklama: 'Ataşehir’deki sitenin bariyer kaydı. Kapıyı kartla açan araç, kartın sayacıyla birlikte yazılır.',
        sutunlar: ['Tarih', 'Saat', 'Kart no', 'Sayaç', 'Yön'],
        satirlar: [
          ['16 Şubat', '18.58', '0417', '5.793', 'Giriş'],
          ['17 Şubat', '07.40', '0417', '5.794', 'Çıkış'],
          ['17 Şubat', '23.00', '0417', '5.795', 'Giriş'],
          ['18 Şubat', '06.35', '0417', '5.796', 'Çıkış'],
          ['—', '—', '—', '—', '17 Şubat 23.00 ile 18 Şubat 06.35 arasında bu karttan çıkış yok.']
        ]
      },
      {
        id: 'b3-kartdefter', grup: 'Kayıtlar', tur: 'tablo', ad: 'Kart dağıtım defteri (seçili satırlar)',
        aciklama: 'Binanın güvenlik biriminin defteri. Numaralar veriliş sırasına göredir. Defterde kişi adı tutulmaz; yalnız veriliş yılı, kartın bağlı olduğu birim ve kartın türü yazılır.',
        sutunlar: ['Kart no', 'Veriliş', 'Birim', 'Tür / not'],
        satirlar: [
          ['0007', '1996', 'Bina teknik hizmetleri', 'Bakım kartı: mesai dışında bütün iç kapılar'],
          ['0061', '2003', 'Arşiv, bodrum kat', 'Kadro kartı'],
          ['0102', '2012', 'Arşiv, bodrum kat', 'Eski kartın yerine; emeklilik sonrası, haftada iki gün'],
          ['0388', '2018', '2. kat, Cinayet Büro', 'Komiser yardımcılığına atama kartı'],
          ['0417', 'Eylül 2025', 'Arşiv İnceleme Birimi', 'Amir kartı']
        ]
      },
      {
        id: 'b3-toplanti', grup: 'Kayıtlar', tur: 'rapor', ad: 'Toplantı tutanağı: 16 Şubat',
        alanlar: [['Tarih', '16 Şubat 2026, 14.00-15.40'], ['Yer', 'Toplantı salonu, 2. kat'], ['Konu', 'Arşiv düzenleme ve birim çalışma planı'], ['Yazan', 'Polis Memuru Serkan Yücel']],
        metin: [
          'Katılanlar: Kom. Tahsin Bal (başkan), Kom. Sinan Erol, Müzeyyen Öz (eski arşiv şefi, davetsiz katılımcı), Hayri Kalın (çay ve belge servisi).',
          'Salon sıcak olduğundan başkan 14.20’de ceketini çıkarıp Sinan Erol’un sandalyesinin arkasına astı. Ceket toplantı bitene kadar orada kaldı.',
          'Toplantı sırasında kimse salondan ayrılmadı; yalnız 14.50’de Hayri Kalın çay servisi için iki kez girip çıktı.',
          'Toplantı 15.40’ta bitti. Başkan ceketini 15.41’de aldı.'
        ]
      },
      {
        id: 'b3-bakim', grup: 'Kayıtlar', tur: 'tablo', ad: 'Bina bakım kayıt defteri (Şubat)',
        aciklama: 'Bakım ve onarım defterinden Şubat satırları.',
        sutunlar: ['Tarih', 'İş', 'Yapan'],
        satirlar: [
          ['10 Şubat', 'Koridor kamerası DVR diski yenilendi.', 'Şakir Usta'],
          ['17 Şubat', 'Arşiv iç kapı okuyucusu arızası: modül değiştirildi (15.00-16.10); test için bakım kartı kullanıldı.', 'Şakir Usta'],
          ['17 Şubat', 'Okuyucu bakımında kapı yetmiş dakika elle açık bırakıldı.', 'Şakir Usta'],
          ['18 Şubat', 'Koridor kaydı 02.05-02.40 arası yazılmamış; disk sağlam, neden bulunamadı.', 'Şakir Usta']
        ]
      },
      {
        id: 'b3-sayim', grup: 'Kayıtlar', tur: 'tablo', ad: 'Haftalık raf sayım defteri (12 ve 18 Şubat)', kilitli: true,
        aciklama: 'Arşivin her perşembe yaptığı sayfa sayımı ile olaydan sonra yapılan sayım. Sayım iki kişiyle, dosya dosya yapılır.',
        sutunlar: ['Dosya', '12 Şubat sayımı', '18 Şubat sayımı', 'Not'],
        satirlar: [
          ['2011/0909', '212', '212', '—'],
          ['2014/0422', '146', '146', '—'],
          ['2014/0611', '37 sayfa + 1 yaprak', '37 sayfa + 1 yaprak', 'Kapakta 38 sayfa yazılı. 14. sayfa yok; yerinde kurumuş bir yaprak. 12 Şubat’ta da öyleydi.'],
          ['2016/0102', '174', '174', '—'],
          ['2017/0306', '97', '97', '—'],
          ['2019/0614', '121', '121', '—'],
          ['2022/0211', '260', '260', '—'],
          ['—', 'Müzeyyen Öz ve Hayri Kalın', 'Hayri Kalın ve Polis Memuru Serkan Yücel', 'Hiçbir dosyada sayfa eksilmedi.']
        ]
      },
      {
        id: 'b3-eslestir', grup: 'Teknik', tur: 'bulmaca', tip: 'eslestir', ad: 'Okuyucu günlüğündeki kart numaraları',
        aciklama: 'Okuyucu günlüğünde kişiler yok, yalnız kart numaraları var. Her numaranın sahibini dosyadaki başka kayıtlardan çıkar: kart dağıtım defteri, olay tutanağı, bakım defteri, günlüğün saatleri ve ifadeler. Listede bir fazla sahip var; hiçbir kart ona ait değil.',
        solBaslik: 'Kart', sagBaslik: 'Sahibi',
        sol: [{ id: 'k7', t: 'Kart 0007' }, { id: 'k61', t: 'Kart 0061' }, { id: 'k102', t: 'Kart 0102' }, { id: 'k388', t: 'Kart 0388' }, { id: 'k417', t: 'Kart 0417' }],
        sag: [{ id: 'sakir', t: 'Şakir Usta (bakımcı)' }, { id: 'hayri', t: 'Hayri Kalın (arşiv memuru)' }, { id: 'muz', t: 'Müzeyyen Öz (emekli şef)' }, { id: 'sinan', t: 'Sinan Erol (komiser)' }, { id: 'bal', t: 'Tahsin Bal (birim amiri)' }, { id: 'serkan', t: 'Serkan Yücel (polis memuru)' }],
        dogru: { k7: 'sakir', k61: 'hayri', k102: 'muz', k388: 'sinan', k417: 'bal' },
        acar: ['b3-teknik'],
        basari: 'Kartlar sahiplerine bağlandı. Emniyet BT şubesinden kart sistemi ve kopyalama üzerine teknik rapor geldi.'
      },
      {
        id: 'b3-teknik', grup: 'Teknik', tur: 'rapor', ad: 'Kart sistemi ve kopyalama teknik raporu', kilitli: true,
        alanlar: [['Rapor', '20 Şubat 2026'], ['Hazırlayan', 'Emniyet BT Şubesi, Müh. Aylin Demirtaş'], ['Konu', '0417 numaralı kart kopyalanmış mı?']],
        metin: [
          'Binadaki kartlar, sahibinin elinden alınmadan, yakın temasla kopyalanabilir. Bir el cihazıyla bir dakikalık temas yeter; bu cihazlar piyasada bin liranın altındadır.',
          'Her gerçek kart okutulduğunda içindeki sayaç bir artar ve okuyucuya o değeri bildirir. Gerçek kartın sayacı geriye gitmez.',
          'Kopya, kopyalandığı andaki sayaç değerini taşır ve her okutmada aynı değeri bildirir; çünkü kopyanın sayacı artmaz.',
          'Sonuç: 18 Şubat 02.14 ve 02.39’da arşiv kapısında okunan 0417’nin sayacı 5.790’dır. Gerçek kart 5.790’a 16 Şubat 14.04’te ulaşmış, 15.41’de 5.791’e geçmiş ve 17 Şubat 23.00’te 5.795 göstermiştir. Arşiv kapısını açan kart gerçek değil, kopyadır; kopya 14.04 ile 15.41 arasında alınmıştır.',
          'Binada kart programlama ve kopyalama cihazı yalnız bakım atölyesinde (kilitli dolap) bulunur; ancak aynı iş piyasadaki küçük cihazlarla da yapılabilir.'
        ]
      },
      {
        id: 'b3-sirala', grup: 'Teknik', tur: 'bulmaca', tip: 'sirala', ad: 'Gece ikiyi çevreleyen saatler',
        aciklama: 'Okuyucu günlüğü, bariyer kaydı ve olay tutanağı farklı yerlerin saatlerini tutuyor. Hepsini 17 Şubat akşamından 18 Şubat sabahına tek bir çizelgeye diz.',
        kartlar: [
          { id: 'a', t: 'Arşiv iç kapısından 0061 ile çıkış okutuluyor', alt: '17 Şubat 18.01, okuyucu günlüğü' },
          { id: 'b', t: 'Bal’ın kartı evinin otoparkında okunuyor, sayaç 5.795', alt: '17 Şubat 23.00, bariyer kaydı' },
          { id: 'c', t: 'Koridor kamerası kayıt yazmayı bırakıyor', alt: '18 Şubat 02.05, bakım defteri' },
          { id: 'd', t: 'Arşiv iç kapısı 0417 ile açılıyor, sayaç 5.790', alt: '18 Şubat 02.14, okuyucu günlüğü' },
          { id: 'e', t: 'Aynı kapıdan 0417 ile çıkış okutuluyor', alt: '18 Şubat 02.39, okuyucu günlüğü' },
          { id: 'f', t: 'Koridor kamerası yeniden kayıt alıyor', alt: '18 Şubat 02.40, bakım defteri' },
          { id: 'g', t: 'Arşiv iç kapısı 0061 ile açılıyor', alt: '18 Şubat 06.52, okuyucu günlüğü' },
          { id: 'h', t: 'Hayri raf düzeninin bozulduğunu amire bildiriyor', alt: '18 Şubat 07.05, olay tutanağı' }
        ],
        dogru: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'],
        acar: ['b3-sayim'],
        basari: 'Çizelge tamam: kapı açıldığında gerçek kart evdeydi. Olaydan önceki hafta yapılan raf sayımı da dosyaya girdi.'
      },
      {
        id: 'b3-sinan1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Sinan Erol', kisi: 'Sinan',
        satirlar: [
          { k: 'C', id: 'sn1a', t: 'Gece yarısından sonra evdeydim. Yalnız yaşıyorum, beni kimse göremez ama hiçbir yere çıkmadım.' },
          { k: 'C', id: 'sn1b', t: 'Komiser toplantıda ceketini askılığa astı; ceketin yanına bile yaklaşmadım.' },
          { k: 'C', id: 'sn1c', t: 'Arşivle işim yok; ben soruşturma masasındayım. O dosyalardan hiçbirine elimi sürmedim.' },
          { k: 'G', t: 'Kravatını düzeltiyor, saatine bakıyor.' }
        ]
      },
      {
        id: 'b3-muz1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Müzeyyen Öz (1)', kisi: 'Müzeyyen',
        satirlar: [
          { k: 'C', id: 'mu1a', t: 'Pazartesi günkü toplantıda bulunmadım. Yeni birimin toplantılarına çağrılmam, ben yalnız gönüllüyüm.' },
          { k: 'C', id: 'mu1b', t: 'O gece evimde uyudum. Yetmiş iki yaşındayım, geceleri dışarı çıkmam.' },
          { k: 'C', id: 'mu1c', t: 'O raflara on dört yıldır gece girilmedi. Ben şefken kilitlerdi, kimse giremezdi.' },
          { k: 'G', t: 'Çantasını dizinin üstünde sıkıca tutuyor.' }
        ]
      },
      {
        id: 'b3-muz2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Müzeyyen Öz (2)', kisi: 'Müzeyyen', kilitli: true,
        satirlar: [
          { k: 'C', id: 'mu2a', t: 'Toplantıdaydım. Davetsiz geldim, Bal Bey’in ne konuşacağını bilmek istedim. Kimseye söylemedim.' },
          { k: 'C', id: 'mu2b', t: 'Kapıya yakın bir köşede oturdum. Bal Bey ceketini çıkarıp Sinan Bey’in sandalyesine astı; Sinan Bey o sandalyeden toplantı bitene kadar kalkmadı.' },
          { k: 'C', id: 'mu2c', t: 'Arşivde sayfa kaybolunca yerinde kuru bir yaprak bırakıldığını yıllardır görürüm. Önce nem kurusu sandım, sonra bir imza olduğunu anladım. Kimse bana inanmadı.' }
        ]
      },
      {
        id: 'b3-sakir1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Şakir Usta (1)', kisi: 'Şakir',
        satirlar: [
          { k: 'C', id: 'sa1a', t: 'Okuyucuya o hafta dokunmadım, arıza da yoktu.' },
          { k: 'C', id: 'sa1b', t: 'O gece lojmanımda uyudum. Binanın içindeki lojmanda otururum; kulaklarım ağırdır, gece ses duymam.' },
          { k: 'C', id: 'sa1c', t: 'Kart kopyalama işi bende olmaz. Ben kalorifercim; kapıları, okuyucuları bakarım, kart basmam.' },
          { k: 'G', t: 'Elleri yağ lekeli; tırnaklarını temizlemeye çalışıyor.' }
        ]
      },
      {
        id: 'b3-sakir2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Şakir Usta (2)', kisi: 'Şakir', kilitli: true,
        satirlar: [
          { k: 'C', id: 'sa2a', t: 'Tamam, okuyucunun modülünü 17’sinde ben değiştirdim. Kapı yetmiş dakika açık kaldı, kimse bakmadı. Korktum, söylemedim.' },
          { k: 'C', id: 'sa2b', t: 'Programlama cihazı atölyemde, kilitli dolapta. Dolabın anahtarı bende, bir yedeği de komiserin odasında.' },
          { k: 'C', id: 'sa2c', t: 'O gece iki sularında alt kattan bir kapı sesi duydum. Merdiven boşluğundan koyu paltolu biri hızla çıktı. Yüzünü görmedim.' }
        ]
      },
      {
        id: 'b3-hayri1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Hayri Kalın', kisi: 'Hayri',
        satirlar: [
          { k: 'C', id: 'hy1a', t: 'Sabah altıyı elli iki geçe kendi kartımla girdim. Raflar karışıktı; yediyi beş geçe Komiserime haber verdim.' },
          { k: 'C', id: 'hy1b', t: 'Dün akşam altıda çıktım, her akşam gibi. İç kapı kilitliydi, raflar yerindeydi.' },
          { k: 'C', id: 'hy1c', t: 'Pazartesi toplantıda çay servisine iki kez girdim. Komiserimin ceketi bir sandalyedeydi, başka bir şey görmedim.' },
          { k: 'G', t: 'Sol elindeki beyaz pamuk eldivenle fincanı tutuyor.' }
        ]
      },
      {
        id: 'b3-bal1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Tahsin Bal (1)', kisi: 'Bal',
        satirlar: [
          { k: 'C', id: 'ba1a', t: 'Kartım yanımdan ayrılmaz, ceketimin iç cebindedir. Toplantıda da ceketi üzerimden çıkarmadım.' },
          { k: 'C', id: 'ba1b', t: 'O gece evdeydim; karım Gülseren de bilir. Saat 23.00’te eve girdim, bir daha çıkmadım.' },
          { k: 'C', id: 'ba1c', t: 'Arşive gece gitmek aklımdan geçmez. Benim işim sabahın erken saatindedir.' },
          { k: 'G', t: 'Sol elinin üstündeki eski yanık izini sağ başparmağıyla ovuyor.' }
        ]
      },
      {
        id: 'b3-bal2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Tahsin Bal (2)', kisi: 'Bal', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ba2a', t: 'Çıkardım. Salon sıcaktı, ceketi sandalyeye astım. Kartın cebinde olduğunu unutmuştum.' },
          { k: 'C', id: 'ba2b', t: 'Sinan’ın sandalyesine astım, çünkü yanıma o oturmuştu. Aklımdan başka bir şey geçmedi.' },
          { k: 'C', id: 'ba2c', t: 'Kartı kimin kopyaladığını bilmiyorum. Bildiğim şu: kopyalayan bu birimin kapısını bir kez açtı, ikinci kez açılmasına izin vermeyeceğim.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'b3-c1', ifade: 'sn1b', kanit: 'b3-toplanti', satir: 'm1', acar: [], sonuc: 'Sinan, Bal’ın ceketini askılığa astığını ve ona yaklaşmadığını söylemişti; toplantı tutanağına göre ceket onun sandalyesinin arkasına asılmış, toplantı boyunca orada kalmış.' },
      { id: 'b3-c2', ifade: 'sa1a', kanit: 'b3-bakim', satir: ['r1', 'r2'], acar: ['b3-sakir2'], sonuc: 'Şakir okuyucuya o hafta dokunmadığını söylemişti; bakım defterine göre 17 Şubat’ta modülü değiştirmiş, kapı yetmiş dakika elle açık kalmış. Şakir yeniden ifade verdi.' },
      { id: 'b3-c3', ifade: 'mu1a', kanit: 'b3-toplanti', satir: 'm0', acar: ['b3-muz2'], sonuc: 'Müzeyyen toplantıda bulunmadığını söylemişti; tutanakta katılımcılar arasında adı var. Müzeyyen yeniden ifade verdi.' },
      { id: 'b3-c4', ifade: 'ba1a', kanit: 'b3-toplanti', satir: 'm1', acar: ['b3-bal2'], sonuc: 'Bal toplantıda ceketini üzerinden çıkarmadığını söylemişti; tutanağa göre 14.20’de çıkarıp sandalyeye asmış. Bal yeniden ifade verdi.' }
    ],
    rapor: {
      sorular: [
        {
          id: 'yontem', soru: 'Arşiv kapısını açan kart gerçek miydi?',
          secenekler: [
            { id: 'kopya', t: 'Kopyaydı; sayaç, gerçek kartın hiç göstermediği eski bir değerdeydi.' },
            { id: 'gercek', t: 'Gerçekti; Bal kartıyla gece iki sularında kendisi girdi.' },
            { id: 'odunc', t: 'Gerçekti; Bal kartını bir yakınına ödünç vermişti, o girdi.' },
            { id: 'ariza', t: 'Okuyucu hatalıydı; kapı bakımda açık kaldığı için kartsız girildi.' }
          ],
          dogru: 'kopya',
          ret: 'Savcı: “Aynı kart iki yerde olamaz, ama bunu söylemek yetmez. Kartın hangi değeri nerede okunmuş, bir bakın.”'
        },
        {
          id: 'katil', soru: 'Kartı kopyalama fırsatı en net kimdeydi?',
          secenekler: [
            { id: 'sinan-erol', t: 'Kom. Sinan Erol' },
            { id: 'muzeyyen', t: 'Müzeyyen Öz' },
            { id: 'sakir', t: 'Şakir Usta' },
            { id: 'hayri', t: 'Hayri Kalın' },
            { id: 'bal', t: 'Kom. Tahsin Bal’ın kendisi' }
          ],
          dogru: 'sinan-erol',
          ret: 'Savcı: “Kopyanın alınabileceği zaman aralığı belli. O aralıkta kartın yakınında, kimseyle paylaşmadan bulunan kim?”'
        },
        {
          id: 'aranan', soru: 'Giren kişi aradığını buldu mu?',
          secenekler: [
            { id: 'hayir', t: 'Hayır; aradığı sayfa, girişten günler önce dosyadan çoktan çıkarılmıştı.' },
            { id: 'evet', t: 'Evet; yedi dosyadan birinden bir sayfa alıp gece çıkıp gitti.' },
            { id: 'foto', t: 'Evet; sayfayı fotoğraflayıp dosyaya geri koydu, kayıt kalmadı.' },
            { id: 'bilinmez', t: 'Bilinmez; dosyaların sayfa sayımı olaydan sonra hiç yapılmadı.' }
          ],
          dogru: 'hayir',
          ret: 'Savcı: “Bir sayfanın gece alındığını göstermek için, gece öncesiyle sonrasını karşılaştıran bir kayıt gerekir. Var mı?”'
        }
      ],
      kanit: {
        anahtar: ['b3-okuyucu', 'b3-bariyer', 'b3-toplanti', 'b3-teknik', 'b3-sayim', 'b3-muz2', 'b3-bal2', 'b3-sakir2', 'b3-bakim', 'b3-yedi'],
        agirlar: ['b3-teknik', 'b3-sayim', 'b3-muz2', 'b3-toplanti', 'b3-bakim'],
        agir: 2
      },
      ekSorular: [
        {
          soru: 'Şakir Usta okuyucuya dokunduğunu neden saklamıştı?',
          secenekler: [
            { id: 'korku', t: 'Kapının yetmiş dakika denetimsiz kaldığını söylemekten, suçlanmaktan korktu.' },
            { id: 'kopya', t: 'Kartı kendisi kopyaladığı için bakım izini silmek istedi.' },
            { id: 'unuttu', t: 'İşin önemsiz olduğunu düşündüğü için hatırlamadı.' },
            { id: 'sinan', t: 'Sinan Erol’un isteğiyle bakım defterini eksik doldurdu.' }
          ],
          dogru: 'korku'
        },
        {
          soru: 'Müzeyyen Öz toplantıya neden davetsiz gitti?',
          secenekler: [
            { id: 'merak', t: 'Birimin ne yapacağını öğrenmek ve kayıp sayfa kuşkusunu dinlemek istedi.' },
            { id: 'kart', t: 'Bal’ın kartına erişmek için bir fırsat aradı.' },
            { id: 'cay', t: 'Hayri’nin çay servisine yardım etmeye gitti.' },
            { id: 'sinan', t: 'Sinan Erol onu yanında istemişti.' }
          ],
          dogru: 'merak'
        },
        {
          soru: 'Sinan’ın “benden önce biri almış” sözü hangi kayıtla uyuşuyor?',
          secenekler: [
            { id: 'sayim', t: '2014/0611’in 14. sayfasının 12 Şubat sayımında da yok olduğunu gösteren sayım defteriyle.' },
            { id: 'okuyucu', t: 'Gece yarısından sonra arşive iki kişinin girdiğini gösteren okuyucu günlüğüyle.' },
            { id: 'kamera', t: 'Kamerada gece boyunca arşive girenin görüldüğünü gösteren kayıtla.' },
            { id: 'bakim', t: 'Okuyucu bakımında bir sayfanın kaybolduğunu gösteren bakım defteriyle.' }
          ],
          dogru: 'sayim'
        }
      ]
    },
    itiraf: [
      'Dosya 18 Şubat’ta kapandı: arşiv kapısı Tahsin Bal’ın gerçek kartıyla değil, kopyasıyla açılmıştı. Kopya 16 Şubat toplantısında, 14.04 ile 15.41 arasında alınmıştı; Bal’ın ceketi bu sürede Kom. Sinan Erol’un sandalyesinin arkasında asılıydı.',
      'Sinan Erol (48) kartı kopyaladığını kabul etmedi. Sorgu odasından çıkarken yalnız şunu söyledi: “O sayfayı ben almadım. Benden önce biri almış.” Müzeyyen Öz (72) ve Şakir Usta (63) o gece arşive kartla girmedi; ikisi de dolaylı olarak olayı anlattı.',
      'Sayım defterleri Sinan’ın sözünü doğruluyor: 2014/0611’in on dördüncü sayfası, kapı o gece açılmadan günler önce çıkarılmıştı; yerinde yine kurumuş bir karanfil yaprağı vardı. Giren, aradığını bulamadı. O sayfayı kim almıştı?',
      'Kom. Bal olayı resmen Sinan’a bağlamadı: “Elimde bir sayaç var, ortada bir niyet yok.” Kartı yeniledi, dosyayı iç incelemeye aldı.',
      'Akşam masanda bir not buldun, daktiyla yazılmıştı: “Herkesin baktıgı yere degil, baktıgı kişiye bakıyorsun.”'
    ]
  });

  // ---- sorgu profilleri ----
  var B3 = {
    kart: ['kart', '0417', 'sayac', 'kopya', 'klon', 'okuyucu', 'turnike', 'bariyer'],
    toplanti: ['toplanti', 'ceket', 'askilik', 'sandalye', 'salon'],
    gece: ['o gece', 'gece yarisi', '18 subat', '17 subat', 'iki bucuk', '02 14'],
    yedi: ['yedi dosya', 'raf', 'dosyalar', 'yerleri', 'karisik', '2014', '2011', '2016', '2019', '2022', '2017'],
    sayfa: ['sayfa', 'yaprak', 'karanfil', 'kayip', 'cikarildi', 'zimmet', 'kurumus'],
    asansor: ['asansor', 'yuk asansoru', 'kazan', 'gecit', 'kuyu'],
    bakim: ['bakim', 'ariza', 'modul', 'tamir', 'kamera', 'disk', 'dvr'],
    cihaz: ['cihaz', 'programlama', 'dolap', 'kopyalama'],
    bal: ['bal', 'komiser', 'amir', 'komiserim'],
    sinan: ['sinan', 'yardimci'],
    muz: ['muzeyyen', 'sef', 'emekli'],
    sakir: ['sakir', 'kalorifer', 'bakimci'],
    hayri: ['hayri', 'memur'],
    sayim: ['sayim', 'saydi', 'defter', '12 subat']
  };
  var B3_KONU = 'o gece, kart, toplantı, ceket, yedi dosya, sayım, bakım, kamera, arşiv';
  var SERBEST3 = ['Bunu bilmiyorum Komiserim.', 'O konuda söyleyeceğim bir şey yok.', 'Anlamadım. Başka türlü sorar mısınız?'];

  S.ornekEkle('ana-03', {
    _: [
      { baslik: 'O gece', sorular: ['18 Şubat gecesi nerede olduğunu anlat.', 'Kartın kopyalanabileceğini biliyor muydun?', { q: 'Sayaç değerleri sana ne söylüyor?', gerek: { belge: 'b3-okuyucu' } }] },
      { baslik: 'Arşiv', sorular: ['Yedi dosyayı neden karıştırmış olabilirler?', 'Arşivde kimin neye erişimi var?', { q: 'Sayım defteri ne diyor?', gerek: { belge: 'b3-sayim' } }] }
    ],
    'sinan-erol': [{ baslik: 'Sinan', sorular: ['Toplantıda nerede oturuyordun?', 'Komiserin ceketi nerede asılıydı?', { q: 'Kart ne zaman kopyalanmış olabilir?', gerek: { belge: 'b3-teknik' } }] }],
    muzeyyen: [{ baslik: 'Müzeyyen', sorular: ['Toplantıya katıldın mı?', 'Arşivde yaprak görüyor muydun?', { q: 'Bunu neden saklamıştın?', gerek: { celiski: 'b3-c3' } }] }],
    sakir: [{ baslik: 'Şakir', sorular: ['Okuyucuya ne zaman dokundun?', 'Kamerada ne olmuş olabilir?', { q: 'Programlama cihazı kimde?', gerek: { celiski: 'b3-c2' } }] }],
    hayri: [{ baslik: 'Hayri', sorular: ['Sabah arşive kaçta girdin?', 'Toplantıda çayı kime verdin?', { q: 'Sayımı kimle yaptın?', gerek: { belge: 'b3-sayim' } }] }],
    bal: [{ baslik: 'Bal', sorular: ['Kartını nerede tutarsın?', 'Toplantıda kimin yanında oturdun?', { q: 'Ceketi neden çıkardın?', gerek: { belge: 'b3-toplanti' } }] }]
  });

  S.ekle('ana-03/sinan-erol', {
    ad: 'Sinan', konuAdlari: B3_KONU, serbest: SERBEST3,
    agirlar: ['b3-toplanti', 'b3-teknik', 'b3-muz2', 'b3-okuyucu', 'b3-sayim'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Sinan Erol. Kırk sekiz yaşında bir komiserim. Komiser Bal’ın yardımcısıyım, soruşturma masasını ben yönetirim.' },
      { id: 'aksam', k: k(K.aksam, B3.gece), ifade: { id: 'sn1a', t: 'Gece yarısından sonra evdeydim, hiçbir yere çıkmadım.' }, c: 'Gece yarısından sonra evdeydim. Yalnız yaşıyorum; beni kimse göremez ama hiçbir yere çıkmadım.' },
      {
        id: 'ceket', w: 2, k: B3.toplanti, ifade: function (x) { return (x.goster('b3-toplanti') || x.celiski('b3-c1')) ? null : { id: 'sn1b', t: 'Komiser ceketini askılığa astı; ceketin yanına yaklaşmadım.' }; },
        c: function (x) {
          if (x.goster('b3-toplanti') || x.celiski('b3-c1')) return 'Ceket benim sandalyemdeydi, evet; Komiser “sıcak” deyip oraya astı. Ben dokunmadım, kimse yanıma gelmedi. [Gözlem: Kravatını gevşetiyor.]';
          return 'Komiser toplantıda ceketini askılığa astı; ceketin yanına bile yaklaşmadım.';
        }
      },
      { id: 'kart', w: 1.6, k: B3.kart, c: function (x) { return x.goster('b3-teknik') ? 'Kopyalanabilir, biliyorum; kimse bunu yarım saatte öğrenir. Ama ben yapmadım. [Gözlem: Masaya parmaklarıyla vuruyor.]' : 'Kartın kopyalanabileceğini herkes bilir; yeni sistem öyle. Ben elimi sürmedim.'; } },
      { id: 'yedi', k: B3.yedi, ifade: { id: 'sn1c', t: 'O dosyalardan hiçbirine elimi sürmedim.' }, c: function (x) { return x.goster('b3-yedi') ? 'Yeri değişen dosyalar 2011’den 2022’ye, hepsi benim dönemim; biliyorum, tesadüf demek istiyorsunuz. Ben o dosyaları çıkarmadım.' : 'O dosyaların hiçbirine elimi sürmedim. Arşivle işim yok.'; } },
      { id: 'sayfa', w: 1.4, k: B3.sayfa, c: function (x) { return x.celiski('b3-c1') ? 'O sayfayı ben almadım. Benden önce biri almış. [Gözlem: Gözleri bir an kararıyor.]' : 'Sayfa mı? Hangi sayfa? Dosyalar yerinde, sayfa eksilmedi.'; } },
      { id: 'bal', w: 1.4, k: B3.bal, c: 'Komiser Bal’la yıllardır çalışırım. Sert adamdır, ama adildir. Kartını ihmal ettiğini söylemek gibi olmasın.' },
      { id: 'muz', w: 1.4, k: B3.muz, c: 'Müzeyyen Hanım arşivin eski şefi; hâlâ her şeyi bildiğini sanır. O toplantıya gelmişti mi, dikkat etmedim.' },
      { id: 'sakir', w: 1.4, k: B3.sakir, c: 'Şakir Usta bütün kapıların, kartların tamircisi. Okuyucu o hafta bozulmuştu, biliyorum.' },
      { id: 'hayri', w: 1.4, k: B3.hayri, c: 'Hayri Efendi mi? Yıllardır orada. Toplantıda çay servisi yaptı, sessiz adamdır.' },
      { id: 'bakim', k: B3.bakim, c: function (x) { return x.goster('b3-bakim') ? 'Kamera yazmamış iki gün önce. Disk yeni değişmişti, ondan dediler. Bakımın saatini ben bilmem.' : 'Kameranın kaydı mı? Benim işim değil.'; } },
      { id: 'asansor', k: B3.asansor, c: 'Yük asansörü mü? Kapalı. Binanın eski bölümüdür, yıllar önce mühürlendi.' },
      { id: 'cihaz', k: B3.cihaz, c: 'Programlama cihazı bakım atölyesinde, Şakir Usta’da. Benim işim değil.' },
      { id: 'sayim', k: B3.sayim, c: 'Haftalık sayımı arşivciler yapar, ben bakmam.' },
      { id: 'terfi', k: ['terfi', 'hirs', 'yukselmek', 'mudur', 'makam', 'rutbe'], c: 'Hırs mı? Komiserim, her memurun terfi hakkı vardır. Benim niyetim yalnız işimi iyi yapmak.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Arşive gece giren biri varsa, kartı kimin yaptığını bilen biridir. Ben bilmem.' },
      {
        id: 'katil', k: k(K.katil, ['kopyaladin', 'sen mi girdin', 'sen mi kopyaladin', 'sen girdin']), c: function (x) {
          return itiraf(x, 3, [
            'Kartı kopyaladığımı kimse kanıtlayamaz. Ceket sandalyemdeydi, o kadar. [Gözlem: Gözlerini kaçırıyor.]',
            'Komiser ceketini astığında yanımda yalnız ben vardım. Bunu sizden sakladığım için kendime kızıyorum.',
            'O sayfayı ben almadım. Benden önce biri almış. [Gözlem: Ayağa kalkıp kapıya yöneliyor.]'
          ], 'Beni mi suçluyorsunuz? Kanıt getirin.');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Ceketin sandalyemde olduğunu saklamıştım. Başka bir şey saklamadım.' : 'Yalan söylemiyorum.'; } }
    ],
    devam: { aksam: true, ceket: true, kart: true, sayfa: 'Başka bir şey bilmiyorum.' },
    belge: {
      'b3-toplanti': 'Tutanak doğru. [Gözlem: Tutanağı hiç eline almıyor.] Ceket benim sandalyemdeydi.',
      'b3-teknik': 'Sayaç... [Gözlem: Sayfayı uzun süre okuyor.] Teknik laf.',
      'b3-okuyucu': 'Günlüğe göre kart içeri girmiş. İnsan oraya gerçekten girmiş mi, ayrı mesele. Benim kartım günlükte yok; ben o gece arşive girmedim.',
      'b3-sayim': 'Sayım defteri... 2014/0611’de sayfa yok demek. [Gözlem: Omuzları bir an düşüyor.]',
      'b3-yedi': 'Yedi dosya, hepsi benim dönemimden.',
      _: 'Bunun bana bir faydası yok.'
    }
  });

  S.ekle('ana-03/muzeyyen', {
    ad: 'Müzeyyen', konuAdlari: B3_KONU, serbest: SERBEST3,
    agirlar: ['b3-toplanti', 'b3-muz2', 'b3-okuyucu', 'b3-sayim'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Müzeyyen Öz. Yetmiş iki yaşındayım. Otuz altı yıl bu arşivde çalıştım, on iki yıl şeflik yaptım. Şimdi haftada iki gün gönüllü gelirim.' },
      { id: 'aksam', k: k(K.aksam, B3.gece), ifade: { id: 'mu1b', t: 'O gece evimde uyudum; geceleri dışarı çıkmam.' }, c: 'O gece evimde uyudum, Kadıköy’de. Yetmiş iki yaşındayım, geceleri dışarı çıkmam. Komşum da ışığımın sönük olduğunu görmüştür.' },
      {
        id: 'toplanti', w: 2, k: B3.toplanti, ifade: function (x) { return (x.goster('b3-toplanti') || x.celiski('b3-c3')) ? null : { id: 'mu1a', t: 'Pazartesi günkü toplantıda bulunmadım.' }; },
        c: function (x) {
          if (x.goster('b3-toplanti') || x.celiski('b3-c3')) return 'Oradaydım. Davetsiz geldim, Bal Bey’in ne konuşacağını bilmek istedim. Kapıya yakın köşede oturdum. Ceketi Sinan Bey’in sandalyesine astı; Sinan Bey toplantı bitene kadar oradan kalkmadı.';
          return 'Pazartesi günkü toplantıda bulunmadım. Yeni birimin toplantılarına çağrılmam, ben yalnız gönüllüyüm.';
        }
      },
      { id: 'arsiv', ifade: { id: 'mu1c', t: 'O raflara on dört yıldır gece girilmedi.' }, k: ['arsiv', 'raflar', 'eski gunler', 'sef iken', 'kilit'], c: 'O raflara on dört yıldır gece girilmedi. Ben şefken kilitlerdi, kimse giremezdi. Şimdi kartlı sistem var; kartı kopyalayan girer.' },
      { id: 'yaprak', w: 1.6, k: B3.sayfa, c: function (x) { return (x.goster('b3-muz2') || x.celiski('b3-c3') || x.goster('b3-sayim')) ? 'Yıllardır görürüm: bir sayfa kaybolur, yerinde kuru bir yaprak kalır. Önce nem kurusu sandım, sonra imza olduğunu anladım. Kimse bana inanmadı. [Gözlem: Çantasını açıp kapatıyor.]' : 'Arşivde kuru çiçek de olur, böcek de; nem kokusudur o.'; } },
      { id: 'kart', w: 1.6, k: B3.kart, c: function (x) { return x.goster('b3-teknik') ? 'Kart kopyalanmış, anladım. Ben kartları öğrenirken yetmiş yaşındaydım; kopyalamayı değil, kullanmayı zor öğrendim.' : 'Kart işlerini bilmem. Benimki gönüllü kartı, yalnız pazartesi ve perşembe işler.'; } },
      { id: 'yedi', k: B3.yedi, c: function (x) { return x.goster('b3-yedi') ? 'Bu yedi dosya, hepsi son on beş yıldan. Benim şefliğim 2012’de bitti; yani ilk dosyalar benim zamanımın sonu.' : 'Hangi yedi dosya? Bana söylemediler.'; } },
      { id: 'sayim', w: 1.4, k: B3.sayim, c: function (x) { return x.goster('b3-sayim') ? 'Perşembe sayımını Hayri’yle yaptık, yirmi yıllık alışkanlık. O gün 2014/0611’de yaprak vardı; sayfa yoktu. Yazmıştık.' : 'Haftalık sayımı eskiden ben yapardım, şimdi Hayri’yle yapıyoruz. Her perşembe.'; } },
      { id: 'asansor', k: B3.asansor, c: 'Yük asansörünün geçidi var; eskiden kazan dairesine inerdi. Mühürlendi. Ben şefken geçit açıktı; tamir için kullanırlardı.' },
      { id: 'bal', w: 1.4, k: B3.bal, c: 'Bal Bey çalışkan ama soğuk bir adamdır. Babasından hiç söz etmez; sorulmasından hoşlanmaz. Niye bilmem.' },
      { id: 'sinan', w: 1.4, k: B3.sinan, c: 'Sinan Bey hırslı, işini bilen. Ama arşivden hiç hoşlanmaz; “kâğıt yığını” der.' },
      { id: 'sakir', w: 1.4, k: B3.sakir, c: 'Şakir Usta otuz yıllık dosttur. Kaloriferi o yakar, kapıları o onarır. Kötülük yapmaz.' },
      { id: 'hayri', w: 1.4, k: B3.hayri, c: 'Hayri çok iyi çocuktur. Hizmetli girdi, kendi kendini yetiştirdi. Her sabah herkesin masasını toplar.' },
      { id: 'bakim', k: B3.bakim, c: 'Kamerayı bilmem. Şakir Usta’ya sorun.' },
      { id: 'defter', w: 1.6, k: ['defter', 'not', 'liste', 'kendi listem', 'yazdigim'], c: function (x) { return (x.goster('b3-muz2') || x.celiski('b3-c3')) ? 'Evde bir defterim var; yıllardır hangi dosyada hangi sayfa eksik, yazıyorum. Kimse bakmadı. Bakarsanız, gösteririm.' : 'Defter mi? Her şef kendi defterini tutar.'; } },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Kartı kopyalayan kişi kimsedir. Kartın sahibine yakın biridir. Ben kimseyi suçlamam.' },
      { id: 'katil', k: k(K.katil, ['sen mi girdin', 'sen mi kopyaladin', 'kopyaladin']), c: function (x) { return x.agir() >= 3 ? 'Ben o raflara girmedim. Yalnız toplantıya gelişimi sakladım; bu yaşta kapıdan çevrilmek istemedim. [Gözlem: Başını öne eğiyor.]' : 'Ben mi? Yetmiş iki yaşındayım, merdiven çıkmakta zorlanırım.'; } },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Toplantıya geldiğimi saklamıştım. Başka bir şey saklamadım.' : 'Doğruyu söylüyorum.'; } }
    ],
    devam: { aksam: true, toplanti: true, yaprak: 'Bunu uzun uzun anlatırım ama size anlatamam.' },
    belge: {
      'b3-toplanti': 'Tutanakta adım var. [Gözlem: Gözlüğünü düzeltiyor.] Evet, oradaydım.',
      'b3-sayim': 'Sayım defteri... Bunu biz yazmıştık. [Gözlem: Parmağıyla satırı izliyor.]',
      'b3-yedi': 'Bu dosyalar... hepsi kötü yıllar.',
      'b3-okuyucu': 'Benim kartım yalnız bina girişinde. Arşive gece giremem.',
      _: 'Bu belgeye bir şey diyemem.'
    }
  });

  S.ekle('ana-03/sakir', {
    ad: 'Şakir', konuAdlari: B3_KONU, serbest: SERBEST3,
    agirlar: ['b3-bakim', 'b3-sakir2', 'b3-okuyucu', 'b3-teknik'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Şakir Usta. Altmış üç yaşındayım. Otuz yıldır bu binanın kalorifercisi ve bakımcısıyım; lojmanda otururum.' },
      { id: 'aksam', k: k(K.aksam, B3.gece, ['lojman', 'uyudun']), ifade: { id: 'sa1b', t: 'O gece lojmanımda uyudum; kulaklarım ağırdır.' }, c: function (x) { return x.goster('b3-sakir2') || x.celiski('b3-c2') ? 'Lojmanımdaydım. İki sularında alt kattan bir kapı sesi duydum, merdivenden koyu paltolu biri hızla çıktı. Yüzünü görmedim.' : 'O gece lojmanımda uyudum. Kulaklarım ağırdır, gece ses duymam.'; } },
      {
        id: 'bakim', w: 2, k: B3.bakim, ifade: function (x) { return (x.goster('b3-bakim') || x.celiski('b3-c2')) ? null : { id: 'sa1a', t: 'Okuyucuya o hafta dokunmadım, arıza yoktu.' }; },
        c: function (x) {
          if (x.goster('b3-bakim') || x.celiski('b3-c2')) return 'Okuyucunun modülünü 17’sinde değiştirdim; kapı yetmiş dakika açık kaldı. Korktum, söylemedim. [Gözlem: Ellerini pantolonuna siliyor.]';
          return 'Okuyucuya o hafta dokunmadım. Arıza yoktu.';
        }
      },
      { id: 'cihaz', w: 1.6, k: B3.cihaz, ifade: { id: 'sa1c', t: 'Kart kopyalama işi bende olmaz; kart basmam.' }, c: function (x) { return (x.celiski('b3-c2') || x.goster('b3-sakir2')) ? 'Programlama cihazı atölyemde, kilitli dolapta. Dolabın anahtarı bende, yedeği Bal Komiser’in odasında.' : 'Kart kopyalama işi bende olmaz. Ben kalorifercim; kart basmam.'; } },
      { id: 'kart', w: 1.4, k: B3.kart, c: 'Kartları ben yapmam. Okuyucuların fişlerini, kablolarını bakarım.' },
      { id: 'kamera', k: ['kamera', 'disk', 'dvr', 'kayit', 'kaydetmemis'], c: function (x) { return x.goster('b3-bakim') ? 'Kameranın diskini 10’unda değiştirdim. O gece neden yazmadı, bilmiyorum. Disk sağlam, bunu söyleyebilirim.' : 'Kamera DVR’ı koridorun sonundadır; ne yazar ne yazmaz, benim işim değil.'; } },
      { id: 'toplanti', k: B3.toplanti, c: 'Toplantıya çağrılmam. O saatte kalorifer dairesindeydim.' },
      { id: 'yedi', k: B3.yedi, c: 'O dosyaların yerleri karışmış mı? Bana söylenmedi. Dosyayla işim olmaz.' },
      { id: 'asansor', w: 1.6, k: B3.asansor, c: 'Yük asansörü geçidi duruyor; ama kapı mühürlü, mührü bozan yok. Ben her sabah bakarım, çünkü o kapı kazanın arkasında.' },
      { id: 'kazan', k: ['kazan', 'sicak', 'boru', 'tesisat'], c: 'Kazan dairesi benimdir. Gece yarısı yakıt kontrolüne inerim; o gece de indim, saat bir buçukta.' },
      { id: 'bal', w: 1.4, k: B3.bal, c: 'Bal Komiser iyi adamdır, adını koruyan adam. Bana hep “Usta” der.' },
      { id: 'sinan', w: 1.4, k: B3.sinan, c: 'Sinan Komiser ağırbaşlı, ama kazan dairesine hiç uğramaz.' },
      { id: 'muz', w: 1.4, k: B3.muz, c: 'Müzeyyen Hanım bana kardeş gibidir. Yaşlandı, ama aklı yerinde.' },
      { id: 'hayri', w: 1.4, k: B3.hayri, c: 'Hayri iyi çocuktur, bana çay getirir kazan dairesine. Her kış.' },
      { id: 'sayfa', k: B3.sayfa, c: 'Dosyalardan, sayfalardan anlamam. Ben boru adamıyım.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Kartı kopyalayan elbette elinde kart tutabilen biri. Bunu ben söylemem.' },
      { id: 'katil', k: k(K.katil, ['sen mi girdin', 'sen mi kopyaladin', 'kopyaladin']), c: function (x) { return x.agir() >= 3 ? 'Ben ne kopyaladım ne girdim. Yalnız korktum; kapı yetmiş dakika açık kaldı diye. [Gözlem: Başını eğiyor.]' : 'Ben mi? Otuz yıllık adamım, bu binada hiçbir şeyi çalmadım.'; } },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Bakımı saklamıştım. Başka bir şey saklamadım.' : 'Yalan söylemem.'; } }
    ],
    devam: { aksam: true, bakim: true, cihaz: 'Daha ne diyeyim?' },
    belge: {
      'b3-bakim': 'Defterde yazılı, benim yazım. [Gözlem: Parmağını satırın üstüne koyuyor.] Doğru.',
      'b3-teknik': 'Kopya, sayaç... Anlamadım ama teknik adam yazmış.',
      'b3-okuyucu': 'Okuyucunun yazdığı bu. Benim kartım 0007; 17’sinde bakım için okuttum.',
      _: 'Bu belgeyi bilmiyorum.'
    }
  });

  S.ekle('ana-03/hayri', {
    ad: 'Hayri', konuAdlari: B3_KONU, serbest: ['Bunu bilemem Komiserim.', 'Bu konuda yardımcı olamam efendim.', 'Anlayamadım efendim, bir daha söyler misiniz?'],
    agirlar: ['b3-sayim', 'b3-okuyucu', 'b3-toplanti'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Hayri Kalın, efendim. Altmış dört yaşındayım. 1979’dan beri bu arşivdeyim; hizmetli olarak girdim, memur oldum.' },
      { id: 'aksam', k: k(K.aksam, B3.gece, ['aksam altida']), ifade: { id: 'hy1b', t: 'Dün akşam altıda çıktım, iç kapı kilitliydi, raflar yerindeydi.' }, c: 'Dün akşam altıda çıktım efendim, her akşam gibi. İç kapı kilitliydi, raflar yerindeydi. Evime gittim; yalnız yaşarım, kimse görmedi.' },
      { id: 'sabah', k: ['sabah', 'kacta geldin', 'ilk gor', 'ilk fark', 'rafi gordun', 'haber ver'], ifade: { id: 'hy1a', t: 'Sabah altıyı elli iki geçe kendi kartımla girdim; yediyi beş geçe haber verdim.' }, c: 'Sabah altıyı elli iki geçe kendi kartımla girdim. Raflar karışıktı Komiserim; hemen yediyi beş geçe Komiserime haber verdim.' },
      { id: 'toplanti', w: 1.6, k: B3.toplanti, ifade: { id: 'hy1c', t: 'Toplantıda çay servisine iki kez girdim; Komiserimin ceketi bir sandalyedeydi.' }, c: 'Toplantıda çay servisine iki kez girdim, efendim. Komiserimin ceketi bir sandalyedeydi, kimin sandalyesi olduğuna dikkat etmedim. Başka bir şey görmedim.' },
      { id: 'asansor', w: 2, k: B3.asansor, c: 'Eskiden burada yük asansörü vardı Komiserim, kazan dairesine inerdi. Kapattılar. Şimdi arkası boş bir kuyu.' },
      { id: 'sise', w: 2, k: ['sise', 'cicek', 'annem', 'kurumus', 'masandaki', 'ince'], c: 'Masamdaki şişe mi? Annemden kalma. Kurumuş tek bir çiçek; kenarları dişli, rengi solmuş. Her sabah bir bakarım, sonra işe başlarım.' },
      { id: 'eldiven', w: 2, k: ['eldiven', 'sol el', 'elin', 'kagit kes', 'pamuk'], c: 'Kâğıt kesmesin diye efendim. Yıllar önce bir kesik kötü iyileşti, o günden beri takıyorum.' },
      { id: 'cay', w: 1.6, k: ['cay', 'karanfil tanesi', 'demlik', 'fincan', 'ikram'], c: 'Çayı ben demlerim Komiserim; içine bir karanfil tanesi atarım, alışkanlık. Annemin yolu; yatıştırır.' },
      { id: 'kart', k: B3.kart, c: function (x) { return x.goster('b3-okuyucu') ? 'Kartım 0061. Benimki hep düzenli artar efendim, geri gitmez.' : 'Kart işlerini bilmem. Benimki arşiv kartı; sabah girer akşam çıkarım.'; } },
      { id: 'sayim', w: 1.6, k: B3.sayim, c: function (x) { return x.goster('b3-sayim') ? 'Perşembe sayımını Müzeyyen Hanım’la yaptık, 12’sinde. O gün de 2014/0611’de yaprak vardı; kapakta 38 yazıyordu. Yazdık.' : 'Haftalık sayımı Müzeyyen Hanım’la yaparız, her perşembe. Eksik yoktur.'; } },
      { id: 'yedi', k: B3.yedi, c: function (x) { return x.goster('b3-yedi') ? 'Yedisi de D koridorunda; yeni yerlerini bozmadım, olduğu gibi bıraktım.' : 'Raflar karışıktı, evet; hepsini yerine koymadım, olduğu gibi bıraktım.'; } },
      { id: 'sayfa', k: B3.sayfa, c: 'Arşivde sayfa eksilir efendim; zaman, nem, el değiştirme. Bazen dosya dosyayı örter.' },
      { id: 'bal', w: 1.4, k: B3.bal, c: 'Komiserim iyi insandır. Çayını şekersiz içer, her sabah erken gelir.' },
      { id: 'sinan', w: 1.4, k: B3.sinan, c: 'Sinan Komiser saygılı bir beydir. Çayını soğuk içer.' },
      { id: 'muz', w: 1.4, k: B3.muz, c: 'Müzeyyen Hanım benim öğretmenimdir; arşivi bana o öğretti.' },
      { id: 'sakir', w: 1.4, k: B3.sakir, c: 'Şakir Usta dostumdur, kışın bana sıcak su getirir.' },
      { id: 'bakim', k: B3.bakim, c: 'Okuyucunun ve kameranın işi Şakir Usta’dadır efendim.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Benim yerim değil Komiserim. Ben her şeyi yazıp kayda geçerim, kimseyi suçlamam.' },
      { id: 'katil', k: k(K.katil, ['sen mi girdin', 'sen mi kopyaladin', 'kopyaladin']), c: 'Estağfurullah Komiserim. Ben kimseye zarar veremem; kâğıt bile kesmez bu el. [Gözlem: Eldivenli sol elini göğsüne bastırıyor.]' },
      { id: 'yalan', k: K.yalan, c: 'Yalan söylemem Komiserim; ben her şeyi kayda geçiririm.' }
    ],
    devam: { sabah: true, asansor: 'Daha fazlasını bilmem efendim.', cay: true },
    belge: {
      'b3-sayim': 'Sayım defteri benim yazım. [Gözlem: Defteri iki eliyle tutup yerine bırakıyor.] Eksik yok efendim.',
      'b3-okuyucu': 'Günlükte kartım var, sabah altıyı elli iki geçe.',
      'b3-toplanti': 'Servis saatlerim doğru yazılmış.',
      'b3-yedi': 'Raflar... ben bozmadım efendim.',
      _: 'Bu belge bana bir şey söylemiyor efendim.'
    }
  });

  S.ekle('ana-03/bal', {
    ad: 'Bal', konuAdlari: B3_KONU, serbest: ['Bunu açıklamayacağım.', 'Sorunu düzgün sor.', 'Anlamadım. Kısa ve net.'],
    agirlar: ['b3-toplanti', 'b3-bal2', 'b3-teknik', 'b3-bariyer'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Tahsin Bal. Altmış dört yaşındayım, komiserim. Emekliliğime aylar var. Bu birimin amiriyim.' },
      { id: 'aksam', k: k(K.aksam, B3.gece, ['evde', 'otopark']), ifade: { id: 'ba1b', t: 'O gece evdeydim; saat 23.00’te eve girdim, bir daha çıkmadım.' }, c: 'Evdeydim. Saat 23.00’te siteye girdim; kartım bariyerde okundu, bir daha çıkmadım. Karım Gülseren de bilir.' },
      {
        id: 'ceket', w: 2, k: B3.toplanti, ifade: function (x) { return (x.goster('b3-toplanti') || x.celiski('b3-c4')) ? null : { id: 'ba1a', t: 'Toplantıda ceketi üzerimden çıkarmadım.' }; },
        c: function (x) {
          if (x.goster('b3-toplanti') || x.celiski('b3-c4')) return 'Çıkardım. Salon sıcaktı, ceketi Sinan’ın sandalyesine astım; yanıma o oturmuştu. Kartın cebinde olduğunu unutmuştum. [Gözlem: Sol elinin üstündeki yanık izini ovuşturuyor.]';
          return 'Kartım yanımdan ayrılmaz. Toplantıda da ceketi üzerimden çıkarmadım.';
        }
      },
      { id: 'kart', w: 1.6, k: B3.kart, c: function (x) { return x.goster('b3-teknik') ? 'Kopya, öyleyse. Sayaç geriye gitmiş; gerçek kart olsa gitmezdi. Bunu iyi buldunuz. [Gözlem: Başını hafifçe sallıyor.]' : 'Kartım 0417; beş aydır kullanırım. Cebimin dışına çıkmaz.'; } },
      { id: 'bariyer', k: ['bariyer', 'otopark', 'site', 'ev', 'gulseren', 'karin'], c: function (x) { return x.goster('b3-bariyer') ? 'Bariyer kaydı benim; 23.00’te giriş. Sabaha kadar çıkmadım. Karım Gülseren de uyanıktı.' : 'Evde karım Gülseren vardı. Gece yarısı bir kez kalktım, su içtim, yattım.'; } },
      { id: 'arsiv', ifade: { id: 'ba1c', t: 'Arşive gece gitmek aklımdan geçmez.' }, k: ['arsiv', 'gece gitmek', 'bodrum', 'kilit', 'iç kapi'], c: 'Arşive gece gitmek aklımdan geçmez. Benim işim sabahın erken saatindedir.' },
      { id: 'yedi', k: B3.yedi, c: function (x) { return x.goster('b3-yedi') ? 'Yılları gördüm. 2011-2022. Bunu ben sorun yapmak istemem; ama bunu birileri istemiş.' : 'Yedi dosya, yerleri karışmış. Hepsi yerinde.'; } },
      { id: 'sayfa', w: 1.4, k: B3.sayfa, c: 'Kuru yaprak mı? “Arşiv tozu.” Başka bir şey söylemeyeceğim.' },
      { id: 'sinan', w: 1.4, k: B3.sinan, c: 'Sinan altı yıldır yanımda. Çalışkan, hırslı. Ama bana ihanet eder demem.' },
      { id: 'muz', w: 1.4, k: B3.muz, c: 'Müzeyyen Hanım arşivin hafızasıdır. Yirmi yıl önce beni de o yetiştirdi, bir ara.' },
      { id: 'sakir', w: 1.4, k: B3.sakir, c: 'Şakir Usta kapıları açık tutan, bilmeyen. Ona güvenirim.' },
      { id: 'hayri', w: 1.4, k: B3.hayri, c: 'Hayri bu binanın duvarı gibidir. Masamı toplar, çayımı verir. Ona kim şüphe eder?' },
      { id: 'bakim', k: B3.bakim, c: 'Kameranın kaydı 02.05-02.40 arası yok; bunu ben de gördüm. Disk değişmişti. Tesadüfe inanmam ama kanıtım yok.' },
      { id: 'asansor', k: B3.asansor, c: 'Yük asansörü geçidi kapalı, mühürlü.' },
      { id: 'baba', k: ['baban', 'babaniz', 'aile', 'turgut'], c: 'Konuyu değiştirelim.' },
      { id: 'terfi', k: ['terfi', 'emeklilik', 'ufuk', 'mudur'], c: 'Emekliliğime aylar var. Terfiyle işim yok.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Karta yaklaşabilecek biri. Kimsenin adını şimdilik söylemem.' },
      { id: 'katil', k: k(K.katil, ['sen mi girdin', 'sen mi kopyaladin', 'kopyaladin']), c: function (x) { return x.agir() >= 3 ? 'Ben kendi kartımla kendi arşivime mi girerim? [Gözlem: Hafifçe gülümsüyor.] Hayır.' : 'Ben mi? Saçmalama.'; } },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Ceketi çıkardığımı söylememiştim. Küçük bir ihmaldi, utandım.' : 'Yalan söylemem.'; } }
    ],
    devam: { aksam: true, ceket: true, kart: true },
    belge: {
      'b3-toplanti': 'Tutanak doğru. [Gözlem: Gözlerini kısıyor.] Ceketi astım.',
      'b3-teknik': 'Kopya olduğunu anlamıştım. Kanıtlamak başka.',
      'b3-bariyer': 'Kayıt benim eve girişimi doğruluyor.',
      'b3-okuyucu': 'Sayaçlar tutuyor. Kimse kimseyi yanıltamaz.',
      _: 'Bu belgeye bir şey diyemem.'
    }
  });
})();
