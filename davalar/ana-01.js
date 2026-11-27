/* Dosya: ana-01 (Karanfil 01, Kurutulmuş Çiçek). Dava verisi ve şüphelilerin sorgu profilleri. */
(function () {
  'use strict';
  var S = window.SORGU;
  var K = S.K;
  function k() { var l = []; for (var i = 0; i < arguments.length; i++) l = l.concat(arguments[i]); return l; }

  window.DAVALAR = window.DAVALAR || [];
  window.DAVALAR.push({
    id: 'ana-01', ana: 1, zorluk: 2,
    no: 'Karanfil 01', tarih: '15 Ocak 2026',
    baslik: 'Kurutulmuş Çiçek',
    yer: 'Cihangir, İstanbul',
    brifing: [
      'Emekli tapu müdürü Vedat Karaca (78), 15 Ocak sabahı Cihangir’deki dairesinin küvetinde ölü bulundu. İlk rapor “kaza ya da kalp” diyor. Damadı Tarık Ünlü’nün borçları var ve önceki akşam kayınpederiyle telefonda kavga etmiş. Kolay iş sanmayın; kolay görünen iş genelde kolay değildir.',
      'Karaca’nın salon masasında, otuz iki yıldır arşive iade edilmemiş 1994/0512 numaralı bir dosya duruyordu. Arasında kurutulmuş bir karanfil. Baktım, “arşiv tozu” dedim ve attım. Sabah Hayri masanı toplamış, duvara boş bir mantar pano asmış: “Eski dosyalardan kuru çiçek falan çıkarsa buraya iğneleyin Komiserim, düzenli olsun.” Çayları da getirdi.',
      'Ölüm doğal mı, değil mi, bunu sen söyleyeceksin. Karaca’nın o akşam bir ziyaretçisi olmuş olabilir; masada kapanmamış bir şey kalmış olabilir. Bunun ötesini ben de bilmiyorum.'
    ],
    supheliler: [
      { id: 'ana1-tarik', ad: 'Tarık Ünlü', rol: '45, Vedat Karaca’nın damadı. İkinci el araba işi yapıyor; borçlu.' },
      { id: 'ana1-sevgi', ad: 'Sevgi Ünlü', rol: '44, Vedat Karaca’nın kızı. Özel bir hastanede hemşire.' },
      { id: 'ana1-hamdi', ad: 'Hamdi Efendi', rol: '58, Karaca Apartmanı’nın kapıcısı.' },
      { id: 'ana1-zeliha', ad: 'Zeliha Çakır', rol: '51, haftada iki gün gelen temizlik görevlisi. Cesedi o buldu.' }
    ],
    belgeler: [
      {
        id: 'a1-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '15 Ocak 2026, 09.10'], ['Yer', 'Cihangir, Kuyulu Sk. No: 7, 3. kat, daire 5'], ['Düzenleyen', 'Polis Memuru Okan Sert']],
        metin: [
          'Vedat Karaca (78), banyoda, dolu küvette sırtüstü bulundu. Su soğumuş. Banyoda ve evin başka yerinde boğuşma izi ya da kırık eşya yok. Banyo kapısı kilitli değil.',
          'İhbar: Temizlik görevlisi Zeliha Çakır, 08.31’de 112’yi aradı. Daire kapısı kilitliydi; Zeliha kendi anahtarıyla açmış. Zorlama izi yok. Kapı kendiliğinden kilitlenen türdendir: dışarıdan çekilip kapatıldığında kilit kendi kendine tutar, anahtar gerekmez.',
          'Mutfakta lavabonun yanındaki süzgeçte iki çay bardağı var; biri ters çevrilmiş, ikisi de yıkanmış ve kuru. Gider süzgecinde tek bir karanfil tanesi (baharat) var. Mutfak dolabındaki baharatlar: tuz, karabiber, kekik, pul biber. Başka baharat ya da karanfil bulunamadı.',
          'Salon masasında kahverengi kâğıt bir paket açılmış: içinde 1994/0512 numaralı eski bir arşiv dosyası (Kristal Pasajı yangını). Dosyanın arasında kurutulmuş bir karanfil çiçeği. Dosyanın yanında üstü boş bir A4 kâğıt ve kapağı açık bir tükenmez kalem duruyor.',
          'İlaç dolabında kalp ve tansiyon ilaçları var; sakinleştirici ya da uyku ilacı yok.',
          'Binanın tek giriş kapısı sokaktandır. Arka bahçe kapısı zincirli ve paslı; en az bir yıldır açılmamış.',
          'İlk değerlendirme: kaza ya da kalp. Adli tıp raporu beklenecek.'
        ]
      },
      {
        id: 'a1-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Adli tıp raporu',
        alanlar: [['Rapor', '16 Ocak 2026'], ['Hekim', 'Dr. Gülay Tunç'], ['Maktul', 'Vedat Karaca, 78']],
        metin: [
          'Ölüm nedeni: boğulma. Akciğerlerde ve mide içeriğinde banyo suyu ve köpük var.',
          'Kanda diazepam (sakinleştirici) yüksek düzeyde; uyutucu dozun çok üstünde. İlaç ağızdan alınmış. Mide içeriğinde çay kalıntısı ve ilaç kalıntısı birlikte bulundu.',
          'Mide içeriğine göre ilaç ölümden en çok bir saat önce alınmış. Tahmini ölüm zamanı: 14 Ocak, 21.40 ile 22.10 arası.',
          'Kalp ve damarlarda ölümü açıklayacak akut bir bulgu yok. Boğulma, bilinç kaybı sırasında gerçekleşmiş.',
          'Mide içeriğindeki çay kalıntısında karanfil (baharat) yağı izi saptandı.',
          'e-Reçete kayıtlarında Vedat Karaca adına son beş yılda diazepam içeren bir reçete yok.'
        ]
      },
      {
        id: 'a1-kamera', grup: 'Kayıtlar', tur: 'tablo', ad: 'Karşı bakkalın güvenlik kamerası',
        aciklama: 'Kuyulu Sokak’taki bakkalın kamerası, Karaca Apartmanı’nın sokak kapısına bakıyor. 14 Ocak akşamından ertesi sabaha kayıt dökümü.',
        sutunlar: ['Saat', 'Görüntü'],
        satirlar: [
          ['17.08', 'Bir kadın apartman kapısından girdi: Sevgi Ünlü (Vedat Karaca’nın kızı; bakkal ve kapıcı tanıdı).'],
          ['18.36', 'Aynı kadın kapıdan çıktı, hızlı adımlarla sokaktan ayrıldı.'],
          ['21.04', 'Palto ve şapkalı yaşlıca bir erkek kapıya yöneldi. Elinde kahverengi kâğıt bir paket var; sol eli paltosunun cebinde. Yüzü şapka ve atkıdan seçilmiyor. Kapı açıldı, içeri girdi.'],
          ['22.11', 'Aynı kişi kapıdan çıktı; elinde paket yok. Sokaktan Sıraselviler yönüne yürüdü.'],
          ['07.58', 'Ertesi sabah Zeliha Çakır apartman kapısını anahtarla açıp girdi.'],
          ['—', '18.36 ile 21.04 arasında ve 22.11 ile 07.58 arasında kapıdan hiç giriş ya da çıkış görülmedi.']
        ]
      },
      {
        id: 'a1-telefon', grup: 'Kayıtlar', tur: 'tablo', ad: 'Vedat Karaca’nın sabit hat dökümü',
        aciklama: 'Dairenin sabit hattı, 6 ile 14 Ocak arası.',
        sutunlar: ['Tarih', 'Saat', 'Yön', 'Numara', 'Süre'],
        satirlar: [
          ['6 Ocak', '11.20', 'Gelen', 'Ankesörlü telefon (0212 *** 09 31)', '3 dk'],
          ['12 Ocak', '19.02', 'Gelen', 'Tarık Ünlü, cep', '5 dk'],
          ['13 Ocak', '20.15', 'Gelen', 'Tarık Ünlü, cep', '2 dk'],
          ['14 Ocak', '19.38', 'Gelen', 'Tarık Ünlü, cep', '8 dk'],
          ['14 Ocak', '19.50', 'Giden', 'Sevgi Ünlü, cep', '1 dk']
        ]
      },
      {
        id: 'a1-ajanda', grup: 'Evden', tur: 'el', ad: 'Vedat Karaca’nın masa ajandası',
        satirlar: [
          { t: '12 Ocak Pzt. Z. üçüncü kez. Zarftaki paradan bin lira eksik. Cuma günü işine son vereceğim, gerekirse polise de söylerim.' },
          { t: '13 Ocak Sal. Tarık yine aradı, yine borç. Sevgi’ye söyledim, çarşamba gelsin, bir kez daha konuşuruz. Vermeyeceğim.' },
          { t: '14 Ocak Çar. 17.00 Sevgi.' },
          { t: '14 Ocak Çar. 21.00 Kristal’den gelen. Kapıyı açarım. Yazmam, yazmayacağım.' }
        ]
      },
      {
        id: 'a1-tarama', grup: 'Evden', tur: 'bulmaca', tip: 'tarama', ad: 'Telefonun yanındaki bloknot',
        aciklama: 'Telefonun yanındaki bloknotun en üst yaprağı koparılmış. Altındaki boş sayfada kalem baskısı kalmış. Kurşun kalemi yan yatırıp sayfayı tara.',
        metin: ['6 Ocak', 'Kristal', '30 yıl', 'bitti mi?', 'Perşembe gelecek'],
        acar: ['a1-bloknot'],
        basari: 'Kalem izinden okunan not dosyaya girdi. Bloknotun diğer sayfaları da incelemeye alındı.'
      },
      {
        id: 'a1-bloknot', grup: 'Evden', tur: 'el', ad: 'Bloknotun sonraki sayfaları', kilitli: true,
        satirlar: [
          { t: '8 Ocak. Geldi, gerçekten perşembe günü. Kibar, ölçülü bir adam; adını söylemedi. “Bir sayfa yazın, gerisini unuturuz” dedi. Neyi yazayım? Otuz iki yıl.' },
          { t: '8 Ocak, akşam. Yazmadım. Yazmam.' },
          { t: '13 Ocak. Yarın akşam yine gelecek; dosyayı da getireceğini söyledi. Kapıyı açarım. Bu yaşta ne yapabilir ki bir adam.' }
        ]
      },
      {
        id: 'a1-pos', grup: 'Evden', tur: 'fis', ad: 'POS fişi (Tarık Ünlü’nün cüzdanından)',
        satirlar: ['PERA OTO GALERİ · Tepebaşı', 'Ekspertiz bedeli', 'Tarih: 14.01.2026   Saat: 21.12', 'Tutar: 1.850,00 TL', 'Kart: **** 4471  (TARIK ÜNLÜ)', 'Onay kodu: 118820']
      },
      {
        id: 'a1-sirala', grup: 'Kayıtlar', tur: 'bulmaca', tip: 'sirala', ad: '14 Ocak akşamı: saatler',
        aciklama: 'Bakkal kamerası, telefon dökümü ve POS fişi aynı günün farklı anlarını tutuyor. Olayları gerçekleştikleri sıraya diz.',
        kartlar: [
          { id: 'a', t: 'Sevgi apartmana giriyor', alt: '17.08, bakkal kamerası' },
          { id: 'b', t: 'Sevgi apartmandan çıkıyor', alt: '18.36, bakkal kamerası' },
          { id: 'c', t: 'Tarık, Vedat’ı arıyor; sekiz dakika konuşuyorlar', alt: '19.38, telefon dökümü' },
          { id: 'd', t: 'Yaşlıca bir adam apartmana giriyor', alt: '21.04, bakkal kamerası' },
          { id: 'e', t: 'Tepebaşı’ndaki bir galeride POS ödemesi yapılıyor', alt: '21.12, POS fişi' },
          { id: 'f', t: 'Aynı adam apartmandan çıkıyor', alt: '22.11, bakkal kamerası' },
          { id: 'g', t: 'Zeliha anahtarla apartmana giriyor', alt: 'ertesi sabah 07.58, bakkal kamerası' }
        ],
        dogru: ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
        acar: ['a1-galeri'],
        basari: 'Çizelge tamam: ölüm saatinin içinde apartmana giren tek yabancı var. POS fişindeki galerinin kamera kaydı ve satış defteri de istendi.'
      },
      {
        id: 'a1-galeri', grup: 'Kayıtlar', tur: 'tablo', ad: 'Pera Oto Galeri: kamera ve satış defteri', kilitli: true,
        aciklama: 'Tepebaşı’ndaki galerinin 14 Ocak tarihli güvenlik kamerası ve alım defteri dökümü.',
        sutunlar: ['Saat', 'Kayıt'],
        satirlar: [
          ['20.38', 'Tarık Ünlü galeriye girdi (kamera 1). Galeri sahibiyle araç ekspertizi yapıldı.'],
          ['21.12', 'Ekspertiz ücreti ödendi (POS).'],
          ['21.50', 'Araç alım protokolü imzalandı: Tarık Ünlü, 2022 model SUV, 1.350.000 TL.'],
          ['22.34', 'Tarık Ünlü galeriden çıktı (kamera 1). 20.38 ile 22.34 arasında galeriden ayrıldığı görülmedi.'],
          ['—', 'Galeri ile Kuyulu Sokak arası taksiyle yaklaşık on iki dakika.']
        ]
      },
      {
        id: 'a1-kart', grup: 'Evden', tur: 'fis', ad: 'Dosya 1994/0512: zimmet kartı',
        satirlar: ['ARŞİV ZİMMET KARTI', 'Dosya: 1994/0512', 'Konu: Kristal Pasajı yangını', 'Tarih      | İşlem | Teslim eden | Paraf', '16.05.1994 | giriş | H. Kalın    | -', '16.05.1994 | çıkış | H. Kalın    | T.B.', '(iade satırı yok)']
      },
      {
        id: 'a1-tarik1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Tarık Ünlü (1)', kisi: 'Tarık',
        satirlar: [
          { k: 'C', id: 'tr1a', t: 'Eve 19.00’da döndüm, karımla yemek yedik, bir daha çıkmadım. Bütün akşamı evde geçirdim.' },
          { k: 'C', id: 'tr1b', t: 'Vedat Bey’den para istedim, evet. Vermedi. Kavga değil, konuşmaydı.' },
          { k: 'C', id: 'tr1c', t: 'Borcum var, saklamam. Ama bunun için kimseyi öldürecek adam değilim.' },
          { k: 'G', t: 'Konuşurken cüzdanını masanın üstünde çeviriyor.' }
        ]
      },
      {
        id: 'a1-tarik2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Tarık Ünlü (2)', kisi: 'Tarık', kilitli: true,
        satirlar: [
          { k: 'C', id: 'tr2a', t: 'Evde değildim. Pera Oto Galeri’deydim; sekizi yirmi geçe girdim, on buçuğa kadar kaldım.' },
          { k: 'C', id: 'tr2b', t: 'Arabamı satıyordum, 1.350.000’e. Sevgi bilmiyordu. Tefecinin vadesi cumaydı.' },
          { k: 'C', id: 'tr2c', t: 'Vedat Bey “Param var, sana vermeyeceğim” dedi. Kızdım, ama ona bir kez bile dokunmadım.' },
          { k: 'G', t: 'Gözlerini ovuşturuyor, uzun süre cevap vermiyor.' }
        ]
      },
      {
        id: 'a1-sevgi1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Sevgi Ünlü (1)', kisi: 'Sevgi',
        satirlar: [
          { k: 'C', id: 'sv1a', t: 'Babamı bir haftadır görmedim. O gün de uğramadım.' },
          { k: 'C', id: 'sv1b', t: 'O akşam yirmiden sabaha kadar hastanede nöbetteydim.' },
          { k: 'C', id: 'sv1c', t: 'Tarık’ın borçlarını bilirim. Ama babam hakkında kötü bir şey düşünmedim, ben babamı severdim.' },
          { k: 'G', t: 'Cevap verirken gözlerini kapıya çeviriyor.' }
        ]
      },
      {
        id: 'a1-sevgi2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Sevgi Ünlü (2)', kisi: 'Sevgi', kilitli: true,
        satirlar: [
          { k: 'C', id: 'sv2a', t: 'Uğradım. Saat beşte gittim, altı buçuğa kadar kaldım. Tarık’ın borcu için yalvardım.' },
          { k: 'C', id: 'sv2b', t: 'Babam “Senin için her şeyi yaparım, Tarık için bir kuruş” dedi. Ben de bağırdım. Çıkarken kapıyı çarptım.' },
          { k: 'C', id: 'sv2c', t: 'Babam o gün garip bir telaş içindeydi. “Bu akşam biri gelecek” dedi, kim olduğunu söylemedi.' },
          { k: 'G', t: 'Eşarbını boynundan çıkarıp elinde buruşturuyor.' }
        ]
      },
      {
        id: 'a1-hamdi1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Hamdi Efendi (1)', kisi: 'Hamdi',
        satirlar: [
          { k: 'C', id: 'ha1a', t: 'Akşam sekizden sonra apartmana kimse girmedi. Kapıcı dairesinde televizyon izledim, sokak kapısını da gözüm altında tuttum.' },
          { k: 'C', id: 'ha1b', t: 'Binanın arkası kapalı, oradan girilmez. Girecek olan benim önümden geçer.' },
          { k: 'C', id: 'ha1c', t: 'Vedat Bey’in kimseyle sorunu yoktu. Yönetime şikâyet ettiği tek kişi bendim, o da “uyukluyor” diye.' },
          { k: 'G', t: 'Anahtarlığını parmağında durmadan çeviriyor.' }
        ]
      },
      {
        id: 'a1-hamdi2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Hamdi Efendi (2)', kisi: 'Hamdi', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ha2a', t: 'Uyuya kalmıştım, doğru. Dokuza doğru diyafon çaldı; Vedat Bey “tamam, açıyorum” dedi, kapı açıldı. Camdan baktım, bir adam girdi.' },
          { k: 'C', id: 'ha2b', t: 'Yaşlıca, kibar biriydi; şapkalı, paltolu, elinde kahverengi kâğıt bir paket. Sesi yumuşaktı. Geçerken başını eğdi: “İyi akşamlar evladım.”' },
          { k: 'C', id: 'ha2c', t: 'Yirmi iki on sularında kapı sesine uyandım, duvar saati ondan on geçiyordu. Aynı adam inerken “iyi geceler” dedi. Elinde paket yoktu, sol elini cebinden çıkarmadı.' },
          { k: 'C', id: 'ha2d', t: 'Geçen perşembe de gelmişti, öğleden sonra, yarım saat kaldı. O gün Vedat Bey kapıda sert bir şey söyledi, ben duymadım.' }
        ]
      },
      {
        id: 'a1-zeliha1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Zeliha Çakır', kisi: 'Zeliha',
        satirlar: [
          { k: 'C', id: 'ze1a', t: 'Vedat Bey bana hiç kızmadı. Beni işten çıkarmak gibi bir konu hiç geçmedi.' },
          { k: 'C', id: 'ze1b', t: 'Perşembe sabahı geldim, kapıyı kendi anahtarımla açtım, banyoyu görünce 112’yi aradım.' },
          { k: 'C', id: 'ze1c', t: 'Çarşamba akşamı kızımın evindeydim, gece yarısından sonra döndüm. Bir şeyim eksik yok.' },
          { k: 'G', t: 'Eşarbının ucunu parmağına dolayıp duruyor.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'a1-c1', ifade: 'ha1a', kanit: 'a1-kamera', satir: ['r2', 'r3'], acar: ['a1-hamdi2'], sonuc: 'Hamdi akşam sekizden sonra apartmana kimse girmediğini söylemişti; bakkal kamerasına göre 21.04’te yaşlıca bir erkek girmiş, 22.11’de çıkmış. Hamdi yeniden ifade verdi.' },
      { id: 'a1-c2', ifade: 'tr1a', kanit: 'a1-pos', satir: ['s0', 's2'], acar: ['a1-tarik2'], sonuc: 'Tarık 19.00’dan sonra evden çıkmadığını söylemişti; cüzdanından çıkan POS fişi, 21.12’de Tepebaşı’ndaki bir galeride ödeme yaptığını gösteriyor. Tarık yeniden ifade verdi.' },
      { id: 'a1-c3', ifade: 'sv1a', kanit: 'a1-kamera', satir: ['r0', 'r1'], acar: ['a1-sevgi2'], sonuc: 'Sevgi o gün babasına uğramadığını söylemişti; kamera onu 17.08’de içeri girerken, 18.36’da çıkarken kaydetmiş. Sevgi yeniden ifade verdi.' },
      { id: 'a1-c4', ifade: 'ze1a', kanit: 'a1-ajanda', satir: 's0', acar: [], sonuc: 'Zeliha işten çıkarılma konusunun hiç geçmediğini söylemişti; Vedat Karaca’nın ajandasında üçüncü kez para eksildiği ve cuma günü işine son verileceği yazıyor.' }
    ],
    rapor: {
      sorular: [
        {
          id: 'olum', soru: 'Vedat Karaca nasıl öldü?',
          secenekler: [
            { id: 'kalp', t: 'Banyoda kalp krizi geçirip küvete düştü; boğulma sonradan oldu, ortada suç yok.' },
            { id: 'kaza', t: 'Kendi kullandığı ilacın etkisiyle bayılıp kazayla küvette boğuldu.' },
            { id: 'cinayet', t: 'Çayına katılan sakinleştiriciyle bilinci kapanınca küvette boğuldu; çay ona sunulmuştu.' },
            { id: 'intihar', t: 'Sakinleştiriciyi kendisi alıp bilerek küvete girdi; yüzleşemediği bir şey vardı.' }
          ],
          dogru: 'cinayet',
          ret: 'Savcı: “Bir kaza ya da kalp ölümüyle açıklayamadığım ayrıntılar var. Kanda ilaç var, ama evde ilaç yok. Biri ona o ilacı vermiş olabilir mi?”'
        },
        {
          id: 'tarik', soru: 'Tarık Ünlü ölüm saatinde neredeydi?',
          secenekler: [
            { id: 'galeri', t: 'Tepebaşı’nda bir oto galerideydi; kamera ve satış defteri onu orada gösteriyor.' },
            { id: 'apartman', t: 'Kapıcıya görünmeden binaya girdi, kayınpederiyle yüz yüze kavga edip çıktı.' },
            { id: 'ev', t: 'Evinde karısıyla yemek yiyordu; evden hiç çıkmadığını yalnız kendisi söylüyor.' },
            { id: 'tefeci', t: 'Tefecinin ofisinde borç görüşmesindeydi; oradan Cihangir’e dönmesi mümkün değildi.' }
          ],
          dogru: 'galeri',
          ret: 'Savcı: “Damadı tutuklamamı istiyorsunuz ama o saatte nerede olduğunu kanıtlayan bir şey var mı? Ya da tam tersi: neden kendisine uymayan bir saat söylüyor?”'
        },
        {
          id: 'dosya', soru: 'Ziyaretçi masaya ne bıraktı?',
          secenekler: [
            { id: 'kristal', t: 'Kristal Pasajı yangınına ait, arşive hiç iade edilmemiş eski bir resmî dosya.' },
            { id: 'borc', t: 'Tarık Ünlü’nün borç senetlerinden oluşan, tefeciden gelmiş bir zarf.' },
            { id: 'vasiyet', t: 'Vedat Karaca’nın yeni yazılmış, mirasçıları değiştiren bir vasiyetname taslağı.' },
            { id: 'tapu', t: 'Cihangir’deki dairenin tapusunu başkası adına gösteren bir devir belgesi.' }
          ],
          dogru: 'kristal',
          ret: 'Savcı: “Masadaki dosyanın ne olduğunu, nerede durması gerektiğini belgelerden okuyun; sonra tekrar gelin.”'
        }
      ],
      kanit: {
        anahtar: ['a1-olay', 'a1-otopsi', 'a1-kamera', 'a1-ajanda', 'a1-bloknot', 'a1-pos', 'a1-galeri', 'a1-hamdi2', 'a1-tarik2', 'a1-kart', 'a1-sevgi2', 'a1-telefon'],
        agirlar: ['a1-galeri', 'a1-hamdi2', 'a1-bloknot', 'a1-otopsi', 'a1-kamera', 'a1-pos', 'a1-ajanda'],
        agir: 2
      },
      ekSorular: [
        {
          soru: 'Ziyaretçi Vedat Karaca’ya ilk kez ne zaman ve ne için gelmişti?',
          secenekler: [
            { id: 'ilk8', t: '8 Ocak’ta; ondan bir sayfa yazmasını istemek için.' },
            { id: 'ilk14', t: 'Ölüm gecesi; ondan para almak için.' },
            { id: 'ilk6', t: '6 Ocak’ta; dosyayı geri götürmek için.' },
            { id: 'ilk12', t: '12 Ocak’ta; Tarık’ın borcunu konuşmak için.' }
          ],
          dogru: 'ilk8'
        },
        {
          soru: 'Mutfaktaki karanfil tanesi neden ziyaretçiye işaret ediyor?',
          secenekler: [
            { id: 'evde', t: 'Evde karanfil yoktu; çay, ziyaretçinin getirdiği malzemeyle demlenmişti.' },
            { id: 'vedat', t: 'Vedat Karaca karanfilli çayı severdi; demlik her gün hazırdı.' },
            { id: 'zeliha', t: 'Zeliha temizlik sırasında baharatı dökmüştü; tesadüftü.' },
            { id: 'sevgi', t: 'Sevgi öğleden sonra getirdiği çayı karanfille demlemişti.' }
          ],
          dogru: 'evde'
        },
        {
          soru: 'Zeliha ilk ifadesinde işten çıkarılma konusunu neden inkâr etti?',
          secenekler: [
            { id: 'sucluluk', t: 'Zarftan para eksilten kendisiydi; işten çıkarılma konusunu açmak bunu ele verirdi.' },
            { id: 'kizdi', t: 'Vedat Karaca’ya duyduğu öfkeyi gizleyip şüpheden uzak durmak istedi.' },
            { id: 'unuttu', t: 'Ajandada yazanı gerçekten bilmiyordu; işten çıkarılacağından haberi yoktu.' },
            { id: 'sevgi', t: 'Sevgi’yi korumak için kendi sorununu saklayıp ondan söz etmedi.' }
          ],
          dogru: 'sucluluk'
        }
      ]
    },
    itiraf: [
      'Dosya 15 Ocak akşamı kapandı. Vedat Karaca’nın ölümü kaza değil, cinayet olarak kayda geçti; Tarık Ünlü serbest bırakıldı.',
      'Tarık Ünlü (45), ifadesini bir kez daha verdi: “Arabamı satıyordum, Sevgi’ye söylemedim. Cuma günü tefeciye vade vardı. Evden çıktığımı söylemeye utandım.” Sevgi Ünlü (44), babasıyla son konuşmasında bağırdığı için kendini affedemiyor. Hamdi Efendi (58), yönetimden azar yemekten korktuğu için uyuya kaldığını saklamış. Zeliha Çakır (51), ajandada adı geçince eksik paranın hesabını verdi.',
      'Gelen kişi bulunamadı. Kapıcının ve kameranın tarifine uyan, elinde paketle gelip masaya otuz iki yıl önce kapanmış bir dosyayı bırakan yaşlıca, kibar bir adam. Yanında boş bir kâğıt ve bir kalem bırakılmıştı: biri ondan bir sayfa yazmasını istemiş; o yazmamış.',
      'Kurutulmuş karanfili çöpten çıkardın, Hayri’nin astığı panoya iğnelediğin ilk yaprak o oldu.',
      'Ertesi sabah masanda ince bir karanfil sapı ve daktiloyla yazılmış küçük bir kâğıt vardı: “Bir dosya eve döndü. Otuz iki yıl sonra. Sıradaki sende.”'
    ]
  });

  // ---- sorgu profilleri ----
  var A1 = {
    aksam: ['akşam', 'ziyaret', 'gece'],
    ziyaret: ['ziyaretci', 'ziyaret', 'gelecek', 'bekliyor', 'randevu', 'misafir', 'yaslica', 'kibar', 'memur gibi', 'paket', 'kim girdi', 'kim gel', 'gelen kisi', 'adam girdi'],
    cay: [' cay', 'bardak', 'demlik', 'karanfil', 'baharat', 'ikram'],
    ilac: ['ilac', 'sakinlestirici', 'diazepam', 'recete', ' doz', 'uyku', 'tablet'],
    dosya: ['dosya', 'kristal', '1994', 'pasaj', 'yangin', 'arsiv', 'kapak'],
    kamera: ['kamera', 'bakkal', 'goruntu', 'kayit'],
    borc: ['borc', 'para', 'tefeci', 'faiz', 'miras', 'vasiyet', 'zengin'],
    banyo: ['banyo', 'kuvet', 'bogul', 'ceset', 'buldu', 'kaza', 'kalp'],
    anahtar: ['anahtar', 'kilit', 'yedek', 'kapi'],
    telefon: ['telefon', 'aradi', 'arama', 'konustu'],
    ajanda: ['ajanda', 'bloknot', 'defter', ' not '],
    galeri: ['galeri', 'araba', 'arac', 'suv', 'ekspertiz', 'satis', 'tepebasi', 'pos'],
    vedat: ['vedat', 'kayinpeder', 'babam', 'maktul', 'tapu muduru', 'efendi'],
    tarik: ['tarik', 'damat', 'esi ', 'kocasi'],
    sevgi: ['sevgi', 'kizi', 'kizim', 'hemsire'],
    hamdi: ['hamdi', 'kapici'],
    zeliha: ['zeliha', 'temizlik', 'temizlikci'],
    diyafon: ['diyafon', 'zil', 'kapiyi ac']
  };
  var A1_KONU = 'o akşam, Vedat Bey, çay ve ilaç, ziyaretçi, kamera, borç, anahtar, telefon, ajanda';

  S.ornekEkle('ana-01', {
    _: [
      { baslik: 'O akşam', sorular: ['Apartmana o akşam kimin girdiğini biliyor musun?', 'Vedat Bey’i en son ne zaman gördün?', { q: 'Kameradaki adamı tanıyor musun?', gerek: { belge: 'a1-kamera' } }] },
      { baslik: 'Evde', sorular: ['O evde karanfil bulunur muydu?', 'Vedat Bey ilaç kullanır mıydı?', { q: 'İki bardak neden yıkanmış olabilir?', gerek: { belge: 'a1-olay' } }] },
      { baslik: 'Para ve dosya', sorular: ['Vedat Bey’in parasıyla ilgili ne biliyorsun?', 'Masadaki eski dosya sana bir şey anlatıyor mu?'] }
    ],
    'ana1-tarik': [{ baslik: 'Tarık', sorular: ['Kayınpederle son konuşmanız nasıldı?', 'Borcun kime ve ne kadar?', { q: 'Bu fiş neden cüzdanında?', gerek: { belge: 'a1-pos' } }] }],
    'ana1-sevgi': [{ baslik: 'Sevgi', sorular: ['Babanla en son ne zaman konuştun?', 'Hemşire olarak ilaçlara erişimin var mı?', { q: 'Bakkal kamerasında neden görünüyorsun?', gerek: { belge: 'a1-kamera' } }] }],
    'ana1-hamdi': [{ baslik: 'Hamdi', sorular: ['Akşam kapıda mıydın?', 'Yönetimle sorunun neydi?', { q: 'Kamerayı gördün mü, ne diyorsun?', gerek: { belge: 'a1-kamera' } }] }],
    'ana1-zeliha': [{ baslik: 'Zeliha', sorular: ['Cesedi nasıl buldun?', 'Vedat Bey’le çalışırken sorun yaşadın mı?', { q: 'Ajandada senin adın neden geçiyor?', gerek: { belge: 'a1-ajanda' } }] }]
  });

  var ORTAK_SERBEST = ['Onu bilmem. Bana o akşamı sorun.', 'Bunu açıklamak bana düşmez Komiserim.', 'Anlamadım. Başka türlü sorar mısınız?'];

  S.ekle('ana-01/ana1-tarik', {
    ad: 'Tarık', konuAdlari: A1_KONU, serbest: ORTAK_SERBEST,
    agirlar: ['a1-pos', 'a1-galeri', 'a1-tarik2', 'a1-kamera'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Tarık Ünlü. Kırk beş yaşındayım. İkinci el araba işi yapıyorum; son zamanlarda iş durgun.' },
      {
        id: 'aksam', k: k(K.aksam, ['eve gel']), ifade: function (x) { return (x.goster('a1-pos') || x.celiski('a1-c2')) ? null : { id: 'tr1a', t: 'Eve 19.00’da döndüm, bir daha çıkmadım.' }; },
        c: function (x) {
          if (x.goster('a1-pos') || x.celiski('a1-c2')) return 'Evde değildim. Tepebaşı’ndaki galerideydim; sekizi yirmi geçe girdim, on buçukta çıktım. [Gözlem: Gözlerini masaya indiriyor.]';
          return 'Eve 19.00’da döndüm, karımla yemek yedik, bir daha çıkmadım. Bütün akşamı evde geçirdim.';
        }
      },
      { id: 'vedat', w: 1.4, k: A1.vedat, c: 'Kayınpederle aramız soğuktu. Beni hiç sevmedi; kızına kötü bir koca olduğumu düşünürdü, haksız da sayılmaz.' },
      { id: 'telefon', k: k(A1.telefon, ['kavga', 'bagir']), ifade: { id: 'tr1b', t: 'Vedat Bey’den para istedim, evet. Vermedi. Kavga değil, konuşmaydı.' }, c: ['O akşam aradım, para istedim. “Veremem” dedi. Biraz sesimi yükselttim, kapattı.', 'Sekiz dakika sürmüş, demek. Bana daha uzun gelmişti.'] },
      { id: 'borc', k: A1.borc, c: 'Bir buçuk milyon civarı, bir tefeciye. Vade cuma. Miras mı? Vedat Bey’in malı Sevgi’ye kalır, bana değil; hesabını yapmayın, ben yaptım.' },
      {
        id: 'galeri', k: ['araba', 'galeri', 'arac', 'ekspertiz', 'satis', 'satt', 'tepebasi', 'pos'], c: function (x) {
          if (x.goster('a1-pos') || x.celiski('a1-c2')) return 'Arabamı satıyordum. Pera Oto’ya götürdüm, ekspertiz ücretini ödedim, protokolü imzaladım. Sevgi’nin haberi yoktu. [Gözlem: Boğazını temizliyor.]';
          return 'Araba işindeyim; galerilerle iş yaparım, hepsini tanırım. Hangisini soruyorsunuz?';
        }
      },
      { id: 'sevgi', w: 1.4, k: k(A1.sevgi, ['karin', 'karim', 'esin', 'hanimin']), c: 'Sevgi iyi bir kadın. Babasıyla aralarının bozulmasına ben sebep oldum. O gece hastanedeydi, nöbet tutardı.' },
      { id: 'hamdi', w: 1.4, k: A1.hamdi, c: 'Kapıcı Hamdi Efendi... Vedat Bey çocuğu gibi bakardı ona ama arada şikâyet de ederdi.' },
      { id: 'zeliha', w: 1.4, k: A1.zeliha, c: 'Zeliha Hanım dairenin anahtarını taşırdı. Bir keresinde Vedat Bey “eksik var” demişti, fazlasını bilmem.' },
      { id: 'cay', k: A1.cay, c: 'Kayınpeder çayı çok severdi ama karanfilli, baharatlı bir şey içmezdi; kokusuna dayanamazdı. Neden sordunuz?' },
      { id: 'ilac', k: A1.ilac, c: 'Kalp ve tansiyon ilacı kullanırdı. Uyku ilacı mı? Bilmem; evde görmedim.' },
      { id: 'dosya', k: A1.dosya, c: 'Tapuculuktan emekliydi. Eski işlerinden hiç söz etmezdi; hele o yangından bir şey duymadım.' },
      { id: 'anahtar', k: A1.anahtar, c: 'Dairenin yedek anahtarı bende de vardı, Sevgi’den. Ama o akşam hiç kullanmadım.' },
      { id: 'ziyaret', k: A1.ziyaret, c: 'O akşam biri geldiyse bilmiyorum. Bilsem söylerdim; beni katil mi sandınız?' },
      { id: 'banyo', k: A1.banyo, c: 'Sevgi sabah aradı, ağlıyordu. Banyoda boğulmuş, dedi. Kaza mı sandı, sormadım.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Kapıcıya sorun. Bir şey gördüyse o görmüştür; ben o saatte orada değildim.' },
      {
        id: 'katil', k: K.katil, c: function (x) {
          if (x.agir() >= 3) return 'Yemin ederim ben değilim. Arabamı sattım ki borcu ödeyeyim; kimsenin ölmesini beklemedim. [Gözlem: Sesi çatallanıyor.]';
          return 'Ben mi? Param yok ama canım var. Kimseyi öldürmem.';
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Evde değildim, onu söylemedim. Utandım. [Gözlem: Başını öne eğiyor.]' : 'Yalan söylemiyorum.'; } }
    ],
    devam: { aksam: true, borc: true, galeri: 'Eşime söylemeden sattım. Bunu duymasını istemiyorum.', ziyaret: 'Bilmiyorum dedim ya.' },
    belge: {
      'a1-pos': 'Fiş cüzdanımdaydı. [Gözlem: Fişi iki parmağıyla tutup masaya bırakıyor.] Evet. O saatte evde değildim.',
      'a1-galeri': 'Kamerada ben varım, doğru. Orada olduğumu kimse inkâr edemez.',
      'a1-kamera': 'Bu adamı tanımıyorum. Yüzü yok zaten.',
      'a1-telefon': 'Üç gün üst üste aradım. Para için. Saklamıyorum.',
      'a1-ajanda': 'Vedat Bey’in el yazısı. “Tarık yine aradı.” Evet.',
      'a1-olay': 'Boğulmuş... Kolay bir ölüm değil. Keşke kalpten olsaydı.',
      _: 'Bununla ilgim yok.'
    }
  });

  S.ekle('ana-01/ana1-sevgi', {
    ad: 'Sevgi', konuAdlari: A1_KONU, serbest: ORTAK_SERBEST,
    agirlar: ['a1-kamera', 'a1-sevgi2', 'a1-bloknot', 'a1-ajanda'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Sevgi Ünlü. Kırk dört yaşındayım, hemşireyim. Babamın tek çocuğuyum.' },
      {
        id: 'aksam', k: k(K.aksam, ['ugra', 'babana ugra', 'son gorus']), ifade: function (x) { return (x.goster('a1-kamera') || x.celiski('a1-c3')) ? null : { id: 'sv1a', t: 'Babamı bir haftadır görmedim. O gün de uğramadım.' }; },
        c: function (x) {
          if (x.goster('a1-kamera') || x.celiski('a1-c3')) return 'Uğradım. Saat beşte gittim, altı buçuğa kadar kaldım. Tarık’ın borcu için yalvardım. [Gözlem: Elleri titriyor.]';
          return 'Babamı bir haftadır görmedim. O gün de uğramadım, doğrudan hastaneye gittim.';
        }
      },
      { id: 'nobet', k: ['nobet', 'hastane', 'servis', 'vardiya'], ifade: { id: 'sv1b', t: 'O akşam yirmiden sabaha kadar hastanede nöbetteydim.' }, c: 'Yirmiden sabah sekize kadar nöbet. Servisten ayrılmam, hastane kayıtlarına bakabilirsiniz.' },
      { id: 'vedat', w: 1.4, k: A1.vedat, c: 'Babam sert ama adil bir adamdı. Annem öldükten sonra yalnız kaldı; ben de onu yeterince aramadım.' },
      { id: 'tarik', w: 1.4, k: A1.tarik, ifade: { id: 'sv1c', t: 'Tarık’ın borçlarını bilirim; babam hakkında kötü bir şey düşünmedim.' }, c: 'Tarık’ın borcu var, biliyorum. Kötü bir adam değil, zayıf bir adam. O akşam eve çok geç döndü, nerede olduğunu söylemedi.' },
      { id: 'borc', k: A1.borc, c: 'Babamdan para istedim, bir kez. Reddetti. Miras mı? Evet, tek çocuğum; ama bunu düşünecek halim yoktu.' },
      {
        id: 'ilac', k: A1.ilac, c: function (x) {
          if (x.goster('a1-otopsi')) return 'Hastanede sakinleştirici elimin altında, doğru. Ama diazepamı ben babama vermedim. Reçetesi bile yokmuş. [Gözlem: Gözlerini kaldırmıyor.]';
          return 'Hemşireyim, ilaçları bilirim. Babam yalnızca kalp ve tansiyon ilacı kullanırdı.';
        }
      },
      { id: 'cay', k: A1.cay, c: 'Babam çayı çok severdi. Karanfilli içmezdi, kokusundan hoşlanmazdı. Annem öldüğünden beri evde baharat zaten az dururdu.' },
      { id: 'hamdi', w: 1.4, k: A1.hamdi, c: 'Hamdi Efendi yıllardır orada. Uyuklar, babam şikâyet ederdi, ama kötü niyetli biri değil.' },
      { id: 'zeliha', w: 1.4, k: A1.zeliha, c: 'Zeliha Hanım dört yıldır geliyor. Babam ondan memnundu sanıyordum.' },
      { id: 'ziyaret', k: A1.ziyaret, c: function (x) { return (x.goster('a1-kamera') || x.celiski('a1-c3')) ? 'O gün babam “bu akşam biri gelecek” dedi; kim olduğunu söylemedi. Keşke sorsaydım.' : 'O akşam biri geldiyse bana söylenmedi.'; } },
      { id: 'dosya', k: A1.dosya, c: 'Kristal Pasajı yangını mı? 1994... Babam o sıralar tapu müdürüydü. O yıllardan söz etmezdi, ben de sormadım.' },
      { id: 'anahtar', k: A1.anahtar, c: 'Evet, anahtarım vardı. Tarık’a da verdim bir kez, çoktan geri aldım.' },
      { id: 'telefon', k: A1.telefon, c: 'Babam o akşam bir kez aradı, bir dakika sürdü. “Tarık yine aradı” dedi, hepsi bu.' },
      { id: 'kavga', w: 1.6, k: ['kavga', 'bagir', 'tartis', 'ne konustunuz', 'neden bagir', 'yalvar'], c: function (x) { return (x.goster('a1-kamera') || x.celiski('a1-c3')) ? 'Tarık’ın borcunu ödemesi için yalvardım. “Senin için her şeyi yaparım, Tarık için bir kuruş” dedi. Ben de bağırdım. Çıkarken kapıyı çarptım.' : 'Kiminle kavga? Babamla kavga etmedim.'; } },
      { id: 'ajanda', k: A1.ajanda, c: function (x) { return x.goster('a1-ajanda') ? 'Babamın ajandası... “17.00 Sevgi” yazmış. Beni bekliyormuş.' : 'Babam her şeyi ajandasına yazardı.'; } },
      { id: 'kamera', k: A1.kamera, c: function (x) { return x.goster('a1-kamera') ? 'Evet, o benim. Kimseye söylemedim çünkü babamla kavgamı bilsinler istemedim.' : 'Kamera mı? Hangi kamera?'; } },
      { id: 'banyo', k: A1.banyo, c: 'Sabah Zeliha Hanım aradı. Banyoda boğulmuş dedi. İlk aklıma kalbi geldi.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Bilmiyorum. Babam kimseyle kavga etmezdi; bir ziyaretçisi mi vardı gerçekten?' },
      { id: 'katil', k: K.katil, c: function (x) { return x.agir() >= 3 ? 'Ben babamı öldürmem. O saatte hastanedeydim; bunu hiçbir şey değiştirmez. [Gözlem: Gözleri doluyor.]' : 'Babamı mı? Deli misiniz?'; } },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Kavga ettiğimizi söylemedim. Utanıyorum. Başka yalanım yok.' : 'Yalan söylemiyorum.'; } }
    ],
    devam: { aksam: true, borc: true, tarik: true, ziyaret: 'Başka bir şey söylemedi, Komiserim.' },
    belge: {
      'a1-kamera': 'Evet, o benim. [Gözlem: Başını iki yana sallıyor.] Kapıyı çarptım, sonra yürüdüm.',
      'a1-ajanda': 'Babamın yazısı. Beni bekliyormuş.',
      'a1-telefon': 'Babam beni aradı. Bir dakika. “Tarık yine aradı” dedi.',
      'a1-otopsi': 'Diazepam... Babamın evinde olmayan bir ilaç. [Gözlem: Gözlerini kapatıyor.]',
      _: 'Buna bakmak istemiyorum.'
    }
  });

  S.ekle('ana-01/ana1-hamdi', {
    ad: 'Hamdi', konuAdlari: A1_KONU, serbest: ORTAK_SERBEST,
    agirlar: ['a1-kamera', 'a1-hamdi2', 'a1-bloknot', 'a1-otopsi'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Hamdi Karataş. Elli sekiz yaşındayım, Karaca Apartmanı’nın kapıcısıyım. On altı yıldır buradayım.' },
      {
        id: 'aksam', k: k(K.aksam, K.cikis, A1.ziyaret, A1.diyafon, ['kimse girdi', 'kimse geldi', 'giren', 'gelen', 'geldi mi', 'girdi mi', 'kac gibi', 'aksam']), ifade: function (x) { return (x.goster('a1-kamera') || x.celiski('a1-c1')) ? null : { id: 'ha1a', t: 'Akşam sekizden sonra apartmana kimse girmedi.' }; },
        c: function (x) {
          if (x.goster('a1-kamera') || x.celiski('a1-c1')) return 'Uyuya kalmıştım, doğru. Dokuza doğru diyafon çaldı; Vedat Bey “tamam, açıyorum” dedi, kapı açıldı. Camdan baktım, bir adam girdi. [Gözlem: Boynunu ovuşturuyor.]';
          return 'Akşam sekizden sonra apartmana kimse girmedi. Kapıcı dairesinde televizyon izledim, sokak kapısını da gözüm altında tuttum.';
        }
      },
      {
        id: 'adam', w: 2, k: ['yaslica', 'kibar', 'memur gibi', 'paket', 'sapka', 'palto', 'tarif', 'kimdi', 'nasil gorun'], c: function (x) {
          if (x.celiski('a1-c1') || x.goster('a1-hamdi2') || x.goster('a1-kamera')) return 'Yaşlıca, kibar biriydi; şapkalı, paltolu, elinde kahverengi kâğıt bir paket. Sesi yumuşaktı. Geçerken başını eğdi: “İyi akşamlar evladım.” Sol elini cebinden çıkarmadı.';
          return 'Kim? Bilmiyorum, kimse girmedi dedim ya.';
        }
      },
      { id: 'uyku', w: 2, k: ['uyuy', 'uyuk', 'uyudun', 'uyku', 'televizyon', 'dalmis', 'dalgin'], c: function (x) { return (x.goster('a1-kamera') || x.celiski('a1-c1')) ? 'Uyuya kalmıştım. Diyafonun sesiyle uyandım, sonra yine daldım; bir daha kapı sesine uyandım.' : 'Uyumadım. Televizyon açıktı, sokak kapısı gözümün önünde.'; } },
      { id: 'persembe', w: 2, k: ['persembe', 'gecen hafta', 'daha once gel', 'ilk gel', 'ikinci kez', '8 ocak'], c: function (x) { return (x.goster('a1-hamdi2') || x.goster('a1-bloknot') || x.celiski('a1-c1')) ? 'Geçen perşembe de gelmişti, öğleden sonra, yarım saat kaldı. Çıkarken Vedat Bey kapıda sert bir şey söyledi, ben duymadım.' : 'Geçen hafta? Bilmem; yalnız Zeliha Hanım ile Sevgi Hanım gelip gitti.'; } },
      { id: 'arka', k: ['arka', 'bahce', 'arka kapi', 'baska yol', 'nereden gir'], c: 'Binanın arkası kapalı, oradan girilmez. Zincir paslanmış, bir yıldır açılmadı. Girecek olan benim önümden geçer.' },
      { id: 'yonetim', w: 1.4, k: ['yonetim', 'sikayet', 'uyukl', 'is', 'isten', 'maas'], ifade: { id: 'ha1c', t: 'Vedat Bey’in kimseyle sorunu yoktu. Yönetime şikâyet ettiği tek kişi bendim.' }, c: 'Vedat Bey beni yönetime şikâyet etti, “gece uyukluyor” diye. Bir uyarı yazısı aldım. Bir daha olursa işimden olurum. Ona kızmadım, haklıydı.' },
      { id: 'vedat', w: 1.4, k: A1.vedat, c: 'Vedat Bey disiplinli, sert ama merhametli bir adamdı. Bayramda hep bir zarf verirdi. Onun ölmesini kim ister?' },
      { id: 'sevgi', w: 1.4, k: A1.sevgi, c: function (x) { return x.goster('a1-kamera') ? 'Sevgi Hanım beşte geldi, altı buçukta gitti. Babasıyla bağırıyorlardı, merdivende duydum.' : 'Sevgi Hanım sık gelir. O gün gördüm mü, hatırlamıyorum.'; } },
      { id: 'tarik', w: 1.4, k: A1.tarik, c: 'Tarık Bey o akşam gelmedi. En azından ben görmedim.' },
      { id: 'zeliha', w: 1.4, k: A1.zeliha, c: 'Zeliha Hanım perşembe sabahı geldi, yedi buçuk sekiz gibi. Anahtarla açıp çıktı yukarı; ben dışarıdaydım, çöp çıkarıyordum.' },
      { id: 'cay', k: A1.cay, c: 'Çay mı? Ben onun çayını bilmem. Bir keresinde koku gelmişti merdivene... baharat gibi bir şey, ama o gün değil.' },
      { id: 'ilac', k: A1.ilac, c: 'İlaç? Vedat Bey’in kalp hapları vardı, onu bilirim. Gerisini bilmem.' },
      { id: 'dosya', k: A1.dosya, c: 'Eski bir dosya mı? Paketi gördüm zaten; kahverengi kâğıt. İçinde ne olduğunu bilmem.' },
      { id: 'kamera', k: A1.kamera, c: function (x) { return x.goster('a1-kamera') ? 'Bakkal Rıza’nın kamerası... O adam benim önümden geçti, evet. [Gözlem: Gözlerini kaçırıyor.]' : 'Bakkalın kamerası var, bilirim. Ne kaydettiğini bilmem.'; } },
      { id: 'anahtar', k: A1.anahtar, c: 'Apartmanın yedek anahtarları bende dururdu. Ama Vedat Bey’in dairesinin anahtarı bende yoktu, Sevgi Hanım’da ve Zeliha Hanım’da vardı.' },
      { id: 'telefon', k: A1.telefon, c: 'Vedat Bey’in telefonla kimle konuştuğunu bilmem; diyafon kayıt tutmaz.' },
      { id: 'banyo', k: A1.banyo, c: 'Sabah Zeliha Hanım’ın çığlığını duymadım. Ambulansı görünce anladım. Elim ayağım buz kesti.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Bilmem, Komiserim. Bana kalsa kimse. Yaşlı adamı kim ne yapsın?' },
      { id: 'katil', k: K.katil, c: function (x) { return x.agir() >= 3 ? 'Ben ona zarar vermedim; yalnızca gördüğümü söylemedim. Uyuduğumu söylemek... işimden olurum diye korktum. [Gözlem: Omuzları çöküyor.]' : 'Ben mi? Allah korusun.'; } },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Uyuya kaldığımı saklamıştım. Başka bir şey saklamadım.' : 'Yalan söylemedim. Gördüğümü söyledim.'; } }
    ],
    devam: { aksam: true, adam: 'Bundan fazlasını hatırlamıyorum, Komiserim.', yonetim: true },
    belge: {
      'a1-kamera': 'Kamera... [Gözlem: Uzun süre ekrana bakıyor.] Haklı. Bir adam girmiş.',
      'a1-olay': 'Boğulmuş... Allah rahmet eylesin.',
      'a1-bloknot': 'Perşembe geldiğini bilmiyordum; kapıdan girişini gördüm yalnız.',
      _: 'Bu belgeyi bilmiyorum.'
    }
  });

  S.ekle('ana-01/ana1-zeliha', {
    ad: 'Zeliha', konuAdlari: A1_KONU, serbest: ORTAK_SERBEST,
    agirlar: ['a1-ajanda', 'a1-bloknot', 'a1-otopsi', 'a1-galeri'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Zeliha Çakır. Elli bir yaşındayım. Haftada iki gün, pazartesi ve perşembe, Vedat Bey’e temizliğe gelirim. Dört yıl oldu.' },
      { id: 'aksam', k: k(K.aksam, ['kizim', 'dogum gunu']), ifade: { id: 'ze1c', t: 'Çarşamba akşamı kızımın evindeydim, gece yarısından sonra döndüm.' }, c: 'Çarşamba akşamı kızımın evindeydim, Esenyurt’ta. Doğum günüydü, eve gece yarısından sonra döndüm.' },
      { id: 'sabah', k: ['sabah', 'cesed', 'buldun', 'nasil buldun', '112'], ifade: { id: 'ze1b', t: 'Perşembe sabahı geldim, banyoyu görünce 112’yi aradım.' }, c: ['Perşembe sabahı geldim, kapıyı kendi anahtarımla açtım. Banyoyu görünce 112’yi aradım.', 'Elim ayağım titredi, mutfakta bir süre oturdum. Sonra aradım. [Gözlem: Eşarbının ucunu parmağına dolayıp duruyor.]'] },
      { id: 'vedat', w: 1.4, k: A1.vedat, ifade: function (x) { return (x.goster('a1-ajanda') || x.celiski('a1-c4')) ? null : { id: 'ze1a', t: 'Vedat Bey bana hiç kızmadı. Beni işten çıkarmak gibi bir konu hiç geçmedi.' }; },
        c: function (x) {
          if (x.goster('a1-ajanda') || x.celiski('a1-c4')) return 'Üç kez zarftan para eksildi. Ben aldım. Oğlumun ameliyatı için, yüz, iki yüz. Vedat Bey fark etmiş. Hep geri verecektim. [Gözlem: Yüzünü ellerinin arasına alıyor.]';
          return 'Vedat Bey bana hiç kızmadı. Beni işten çıkarmak gibi bir konu hiç geçmedi.';
        }
      },
      { id: 'para', k: A1.borc, c: function (x) { return (x.goster('a1-ajanda') || x.celiski('a1-c4')) ? 'Zarftaki para... Evet. Ama Vedat Bey’i öldürmem, o bana iş verdi, ekmek verdi.' : 'Paradan bahsetmeyin, benim hiçbir şeyim eksik değil, kimsenin de paramda gözü yok.'; } },
      { id: 'mutfak', w: 2, k: ['mutfak', 'dolap', 'baharat', 'karanfil', 'tarcin', 'tuz'], c: 'Mutfakta tuz, karabiber, kekik, pul biber durur. Karanfil hiç durmadı; Vedat Bey kokusundan hoşlanmazdı, dolapta tarçın bile yoktu.' },
      { id: 'cay', k: A1.cay, c: 'Çayı ben kendi elimle demlerdim; çaydanlığı, demliği hep aynı yerde dururdu. Perşembe sabahı bardaklar süzgeçteydi, o gün çay demlemedim.' },
      { id: 'bardak', w: 1.6, k: ['yikanmis', 'suzgec', 'ters', 'iki bardak', 'yikadi'], c: 'İki bardak yıkanmış duruyordu, birini ters koymuş biri. Ben onları yıkamadım; son bulaşığı pazartesi yıkadım.' },
      { id: 'ilac', k: A1.ilac, c: 'Vedat Bey kalp ve tansiyon ilacı kullanırdı. Uyku hapı görmedim. Dolabı bilirim, çünkü her hafta düzenlerdim.' },
      { id: 'ziyaret', k: A1.ziyaret, c: 'O akşam ben orada değildim, Komiserim. Gelen giden olduysa kapıcıya sorun.' },
      { id: 'dosya', k: A1.dosya, c: 'Masadaki paket... Kahverengi kâğıtlı. Ben gelince açıktı, dosya masadaydı. Elimi sürmedim.' },
      { id: 'anahtar', k: A1.anahtar, c: 'Dairenin anahtarı bende. Vedat Bey kendisi verdi. Sevgi Hanım’da da var, Tarık Bey’de de olduğunu duydum.' },
      { id: 'ajanda', k: A1.ajanda, c: function (x) { return x.goster('a1-ajanda') ? 'Ajandaya yazmış... “Cuma günü işine son vereceğim.” Bilseydim keşke. [Gözlem: Eşarbını gözlerine bastırıyor.]' : 'Ajandasına bakmadım, kapağını bile açmadım.'; } },
      { id: 'tarik', w: 1.4, k: A1.tarik, c: 'Tarık Bey çok gelmezdi. Gelince bağırış olurdu, Vedat Bey’le. Ben odadan çıkardım.' },
      { id: 'sevgi', w: 1.4, k: A1.sevgi, c: 'Sevgi Hanım iyi insandır, babasına düşkündür. Son zamanlarda çok yorgun görünürdü.' },
      { id: 'hamdi', w: 1.4, k: A1.hamdi, c: 'Hamdi Efendi’yi bilirsiniz, kapıda uyuklar, ama kötülüğü yoktur.' },
      { id: 'banyo', k: A1.banyo, c: 'Küvette yatıyordu, gözleri açık... Ben çığlık bile atamadım. [Gözlem: Ellerini dizlerine bastırıyor.]' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Ben kimseyi suçlayacak adam değilim. Ama o akşam biri gelmiştir, bardaklar öyle diyor.' },
      { id: 'katil', k: K.katil, c: function (x) { return x.agir() >= 3 ? 'Ben ona kıyamam. Parayı aldım, o kadar; ama ekmek verenin canına kıyılır mı? [Gözlem: Başını iki yana sallıyor.]' : 'Ben mi? Allah için hayır.'; } },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Parayı sakladım. Evet. Başka bir şey saklamadım.' : 'Doğruyu söylüyorum.'; } }
    ],
    devam: { sabah: true, vedat: true, mutfak: 'Karanfil olmadığına yemin ederim.' },
    belge: {
      'a1-ajanda': 'Vedat Bey’in yazısı. [Gözlem: Satıra parmağını koyuyor.] “Z. üçüncü kez”... Benim.',
      'a1-olay': 'Bardaklar... Ben yıkamadım, o kadar bilirim.',
      'a1-otopsi': 'Ölümden bir saat önce çay içmiş. Onu kim yaptı?',
      _: 'Bu belge bana bir şey anlatmıyor.'
    }
  });
})();
