/* Dosya: toros-ekspresi. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'toros-ekspresi', zorluk: 3,
    no: 'Dosya 1979/1220',
    baslik: 'Toros Ekspresi',
    yer: 'Haydarpaşa–Adana hattı, yataklı vagon (Afyon’dan İstanbul’a devredildi)',
    brifing: [
      '19 Aralık 1979 Çarşamba akşamı Haydarpaşa’dan Adana’ya kalkan Toros Ekspresi’nin yataklı vagonunda, 7 numaralı kompartımanda istifçi tüccar Nadir Koral (58) ertesi sabah göğsüne bir bıçak saplanmış hâlde bulundu. Tren Afyon’da durduruldu.',
      'Vagondaki dört yolcunun her biri Nadir Koral’ı tanıyordu ve hiçbirinin onu sevmesi için sebep yoktu. İfadeleri birbirini tuttu. Dosya Afyon’dan İstanbul’a devredildi; iki yıl sonra faili meçhul kapandı.',
      'Bir vagon dolusu insan aynı yalanı söylüyorsa, başka bir doğru o yalanın arkasında rahatça saklanabilir.'
    ],
    supheliler: [
      { id: 'te-feride', ad: 'Feride Sönmez', rol: '46, hemşire. Ankara’ya, kız kardeşine gidiyor.' },
      { id: 'te-yusuf', ad: 'Yusuf Tekin', rol: '56, Haydarpaşa’da bakkal. Konya’ya gidiyor.' },
      { id: 'te-cengiz', ad: 'Cengiz Ayaz', rol: '31, Ceyhanlı çiftçi. Eve dönüyor.' },
      { id: 'te-nesrin', ad: 'Nesrin Ural', rol: '27, edebiyat öğretmeni. Adana’ya tayin olmuş.' },
      { id: 'te-kondukter', ad: 'Haşim Öztürk', rol: '49, yataklı vagonun kondüktörü. On dokuz yıllık demiryolcu.' }
    ],
    belgeler: [
      {
        id: 'te-devir', grup: 'Kayıtlar', tur: 'tablo', ad: 'Devir yazısı ve dosya içindekiler',
        aciklama: 'Afyon Cumhuriyet Savcılığı, 27 Aralık 1979. Yolcuların ve maktulün İstanbul’da ikamet etmesi nedeniyle dosya İstanbul’a devredildi. Ekler aşağıdadır.',
        sutunlar: ['Ek', 'Belge', 'Sayfa'],
        satirlar: [
          ['Ek-1', 'Olay yeri inceleme tutanağı (Afyon Garı)', '2'],
          ['Ek-2', 'Kondüktör seyir defteri, örnek', '1'],
          ['Ek-3', 'Yolcu ifadeleri (5 kişi)', '6'],
          ['Ek-4', 'Tanık ifadeleri (garson, 5 numara yolcuları)', '2'],
          ['Ek-5', 'Ölü muayene ve otopsi ön raporu (Afyon)', '1'],
          ['Ek-6', 'Ali Koral (maktulün oğlu) ifadesi', '2'],
          ['Ek-7', 'Kış tarifesi, Toros Ekspresi', '1'],
          ['Ek-8', 'Maktulün üzerinden çıkan eşya', '1']
        ]
      },
      {
        id: 'te-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı (Afyon Garı)',
        alanlar: [['Tarih', '20 Aralık 1979 Perşembe, 07.30'], ['Yer', 'Toros Ekspresi, yataklı vagon, 7 numaralı kompartıman'], ['Düzenleyen', 'Afyon Emniyet Müdürlüğü, Kom. Muavini Ziya Ertuğ']],
        metin: [
          'Nadir Koral (58) alt yatakta sırtüstü, yüzü tavana dönük. Göğsünde, sol tarafta bir ekmek bıçağı saplı; bıçak yemekli vagonun takımından. Çarşafta yaraya göre az kan var.',
          'Koridor kapısı kilitli değil. 6 ile 7 arasındaki ara kapının 7 tarafındaki sürgüsü açık. Pencere kapalı, buzlu.',
          'Başucunda deri bir el çantası: kilidi açık, içi boş. Yanında tıraş takımı ve yemekli vagondan bir rakı bardağı.',
          'Maktulün cebinden çıkan telgraf: “ADANA. MAL HAZIR. PERŞEMBE GARDA BEKLERİM. HACI”',
          'Yolcuların eşyası arandı. Yusuf Tekin’in bavulunda, çamaşırların arasında demiryolu personelinin kullandığı dörtköşe bir vagon anahtarı bulundu.',
          'Afyon hekiminin ön raporu: ölüm nedeni göğüsteki bıçak yarası; ölüm saati 00.30 ile 02.00 arası. Ayrıntı Adli Tıp’a sorulacak.',
          'Cesedi kondüktör Haşim Öztürk 06.40’ta buldu. Tren 06.55’te Afyon’a girdi ve durduruldu.'
        ]
      },
      {
        id: 'te-tarife', grup: 'Kayıtlar', tur: 'tablo', ad: 'Toros Ekspresi kış tarifesi (1979–80)',
        aciklama: 'Haydarpaşa–Adana. Kalkış ve varış saatleri. Durak süreleri kısa olan istasyonlarda yalnız varış verilmiştir.',
        sutunlar: ['İstasyon', 'Varış', 'Kalkış'],
        satirlar: [
          ['Haydarpaşa', '-', '19.40'],
          ['İzmit', '21.05', '21.10'],
          ['Arifiye', '21.50', '21.55'],
          ['Bilecik', '00.05', '00.08'],
          ['Bozüyük', '00.55', '01.00'],
          ['Eskişehir', '01.55', '02.05'],
          ['Afyon', '06.55', '07.20'],
          ['Konya', '11.40', '12.00']
        ]
      },
      {
        id: 'te-kdefter', grup: 'Kayıtlar', tur: 'tablo', ad: 'Kondüktör seyir defteri, 19–20 Aralık 1979',
        aciklama: 'Haşim Öztürk’ün el yazısı. Yataklı vagon, 8 kompartıman. Dolu: 1, 2, 4, 5, 6, 7. Boş: 3, 8.',
        sutunlar: ['Saat', 'Not'],
        satirlar: [
          ['19.40', 'Haydarpaşa kalkış. Sıkıyönetim devriyesi kimlik baktı.'],
          ['20.10', 'Yataklar yapıldı (20.40’a kadar).'],
          ['21.00', 'Yemekli vagon servisi.'],
          ['22.15', 'Komp. 7 döndü. Yorgun, ayakta zor duruyor.'],
          ['23.45', 'Kalorifere kömür.'],
          ['00.50', 'Komp. 7 zil: su istedi, götürdüm.'],
          ['00.55', 'Bozüyük. Kapı başı.'],
          ['01.02', 'Komp. 1 (N. Ural) zil: bayan yolcu bayıldı. 01.25’e kadar yanında.'],
          ['01.55', 'Eskişehir.'],
          ['06.40', 'Komp. 7 cevap yok. Kapıyı açtım.']
        ]
      },
      {
        id: 'te-garson', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Bahri Cengiz, yemekli vagon garsonu', kisi: 'Bahri Cengiz',
        satirlar: [
          { k: 'C', id: 'te-gr1a', t: 'Nadir Bey dokuzda geldi, rakı istedi. Dokuzu çeyrek geçe hemşire hanım masasına oturdu, bir şey konuştular. Rakısını o doldurdu, ben gördüm.' },
          { k: 'C', id: 'te-gr1b', t: 'Öbür üç yolcu ayrı masalardaydı. Birbirlerine hiç bakmadılar. Ama Nadir Bey kalkınca dördü birden hesap istedi.' },
          { k: 'C', id: 'te-gr1c', t: 'Nadir Bey Arifiye’yi geçtikten sonra kalktı, sendeliyordu. Ekmek bıçaklarından biri eksik çıktı, sabah saydım.' }
        ]
      },
      {
        id: 'te-sayar', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Saffet ve Hayriye Sayar (5 numara)', kisi: 'Saffet Sayar',
        satirlar: [
          { k: 'G', t: 'Emekli öğretmen çift, Konya’ya gidiyorlar. İfadeyi birlikte veriyorlar.' },
          { k: 'C', id: 'te-sy1a', t: 'Bir yanımızda yalnız bir hanım, öbür yanımızda genç bir adam vardı. Yemekte gördük ikisini de.' },
          { k: 'C', id: 'te-sy1b', t: 'Bozüyük’ten kalktıktan az sonra genç adamın tarafından bir sürgü sesi geldi. Hanım saatine baktı: biri on geçiyordu.' },
          { k: 'C', id: 'te-sy1c', t: 'Kondüktör iyi adam. Gece yarısı karım üşüdü, battaniye istedik, bölmesinde yoktu. Sonra geldi, kömürlükteydim dedi.' }
        ]
      },
      {
        id: 'te-feride1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Feride Sönmez (1)', kisi: 'Feride Sönmez',
        satirlar: [
          { k: 'C', id: 'te-fr1a', t: 'Yemekte Nadir Koral’ın masasına yaklaşmadım bile. Onu görünce yemeğimi yarım bıraktım.' },
          { k: 'C', id: 'te-fr1b', t: 'Kocam 1977’de onun senetleri yüzünden kendini astı. Bunu saklamıyorum. Trende olması bir tesadüf.' },
          { k: 'C', id: 'te-fr1c', t: 'Kompartımanımın bir yanı boştu; öbür yanımda yaşlı bir çift sabaha kadar horladı.' },
          { k: 'G', t: 'Hemşire önlüğü giymiyor ama çantasında bir ilaç kutusu var; ikide bir çantanın ağzını kapatıyor.' }
        ]
      },
      {
        id: 'te-yusuf1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Yusuf Tekin (1)', kisi: 'Yusuf Tekin',
        satirlar: [
          { k: 'C', id: 'te-ys1a', t: 'Dörtköşe anahtar ne, bilmem. Ben bakkalım. Bavulu karım hazırladı.' },
          { k: 'C', id: 'te-ys1b', t: 'Nadir Koral yağı, şekeri depoda çürüttü, mahalleye vermedi. Dükkânım battı. Ama ben ona selam bile vermedim.' },
          { k: 'C', id: 'te-ys1c', t: 'Kompartımanımın bir yanı boştu. Gece hiç kalkmadım.' },
          { k: 'G', t: 'Ellerinde yağlı, eski bir nasır; parmak boğumları kalın.' }
        ]
      },
      {
        id: 'te-cengiz1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Cengiz Ayaz (1)', kisi: 'Cengiz Ayaz',
        satirlar: [
          { k: 'C', id: 'te-cz1a', t: 'Benim kompartımanımdan 7 numaraya geçilecek bir kapı yoktu. Gece hiç kalkmadım.' },
          { k: 'C', id: 'te-cz1b', t: 'Babamın tarlasını faizle aldı. Babam o yıl öldü. Adana’da herkes bilir.' },
          { k: 'C', id: 'te-cz1c', t: 'Yemekten sonra yattım. Sabah kondüktörün bağırışına uyandım.' },
          { k: 'G', t: 'Sağ elinin ayasında yeni, ince bir kesik.' }
        ]
      },
      {
        id: 'te-nesrin1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Nesrin Ural (1)', kisi: 'Nesrin Ural',
        satirlar: [
          { k: 'C', id: 'te-nr1a', t: 'Gece hiç kalkmadım, zili de çalmadım. Bir uyku ilacı içip sabaha kadar uyudum.' },
          { k: 'C', id: 'te-nr1b', t: 'Kız kardeşim geçen kış, Nadir Koral’ın deposundan çıkan bozuk bir tüpün patlamasında öldü. Dava açtık, düştü.' },
          { k: 'C', id: 'te-nr1c', t: 'Öbür yolcuları tanımam. Yemekte gördüm, o kadar.' },
          { k: 'G', t: 'Cümlelerinin sonunu kitaptan okur gibi düzgün bağlıyor.' }
        ]
      },
      {
        id: 'te-kondukter1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Haşim Öztürk', kisi: 'Haşim Öztürk',
        satirlar: [
          { k: 'C', id: 'te-kd1a', t: 'Gece 00.50’de 7 numaranın zili çaldı. Su götürdüm. Nadir Bey kapıyı araladı, bardağı aldı, uykulu bir sesle teşekkür etti. O zaman sağdı.' },
          { k: 'C', id: 'te-kd1b', t: 'Gece boyunca vagonu dolaşırım, kalorifere kömür atarım, işim bu.' },
          { k: 'C', id: 'te-kd1c', t: 'Bu yolcuların hepsi birbirini tanıyordu, ben anladım. Bir şey çevirdikleri belliydi.' },
          { k: 'G', t: 'Üniforması ütülü, düğmeleri yeni dikilmiş. Saatini sık sık cebinden çıkarıp bakıyor.' }
        ]
      },
      {
        id: 'te-izgara', grup: 'Olay yeri', tur: 'bulmaca', tip: 'izgara', ad: 'Kompartıman yerleşimi',
        aciklama: 'Yolcu listesi Afyon’da ıslanmış; yalnız 5 (Sayar çifti) ve 7 (Nadir Koral) okunuyor. Kompartımanlar 1’den 8’e sırayla dizili; 3 ve 8 boş. Dört yolcuyu kompartımanlarına yerleştir. Bir kompartımanın komşuları yalnız sağındaki ve solundaki numaralardır.',
        satirlar: ['Feride Sönmez', 'Yusuf Tekin', 'Cengiz Ayaz', 'Nesrin Ural'],
        sutunlar: ['1', '2', '4', '6'],
        ipuclari: [
          'Kondüktör defterine göre 1 numarada N. Ural vardı.',
          'Sayar çiftinin (5) bir yanında yalnız bir hanım, öbür yanında genç bir adam vardı.',
          'Feride Hanım’ın bir yanı boştu, öbür yanında yaşlı bir çift horluyordu.',
          'Yusuf Bey’in kompartımanının bir yanı boştu.'
        ],
        dogru: { 'Feride Sönmez': '4', 'Yusuf Tekin': '2', 'Cengiz Ayaz': '6', 'Nesrin Ural': '1' },
        acar: ['te-plan'],
        basari: 'Yerleşim tamam. Islak listenin arkasında vagonun teknik planı da varmış; ara kapıların yeri işaretli.'
      },
      {
        id: 'te-plan', grup: 'Olay yeri', tur: 'rapor', ad: 'Yataklı vagon planı ve yerleşim', kilitli: true,
        alanlar: [['Komp. 1', 'Nesrin Ural'], ['Komp. 2', 'Yusuf Tekin'], ['Komp. 4', 'Feride Sönmez'], ['Komp. 5', 'Saffet ve Hayriye Sayar'], ['Komp. 6', 'Cengiz Ayaz'], ['Komp. 7', 'Nadir Koral']],
        metin: [
          'Vagonun yemekli vagon tarafındaki ucunda kondüktör bölmesi, kalorifer kazanı ve kömürlük; öbür ucunda tuvalet.',
          'Ara kapılar: 2–3, 4–5 ve 6–7. Ara kapılar iki taraftan sürgülüdür; sürgüler ancak kompartımanın içinden açılır.',
          'Dörtköşe anahtar her kompartımanın koridor kapısını dışarıdan açar. Kondüktörde bir tane bulunur.'
        ]
      },
      {
        id: 'te-sira', grup: 'Kayıtlar', tur: 'bulmaca', tip: 'sirala', ad: 'O gecenin sırası',
        aciklama: 'İfadeler saati değil istasyonu anar; kondüktör defteri saati yazar. Tarifeyi, defteri ve tanık ifadelerini yan yana koyup olayları sıraya diz.',
        kartlar: [
          { id: 'a', t: 'Nadir Bey yemekli vagondan sendeleyerek kalktı' },
          { id: 'b', t: 'Kondüktör kalorifere kömür attığını yazdı' },
          { id: 'c', t: 'Tren Bilecik’te durdu' },
          { id: 'd', t: 'Kondüktör 7 numaraya su götürdüğünü yazdı' },
          { id: 'e', t: 'Tren Bozüyük’te durdu' },
          { id: 'f', t: '1 numaranın zili çaldı' },
          { id: 'g', t: 'Sayar çifti genç adamın tarafından bir sürgü sesi duydu' },
          { id: 'h', t: 'Tren Eskişehir’e girdi' },
          { id: 'i', t: 'Kondüktör 7 numarada cevap alamadı' }
        ],
        dogru: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'],
        acar: ['te-hizmetli'],
        basari: 'Sıra kuruldu. Sürgü sesi 01.10’da; kondüktör o sırada kendi kaydına göre 1 numaradaydı. Kartların arasından, Konya’da alınmış ama numara verilmemiş bir ifade çıktı.'
      },
      {
        id: 'te-hizmetli', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Rıdvan Çelik, kalorifer yardımcısı', kisi: 'Rıdvan Çelik', kilitli: true,
        satirlar: [
          { k: 'G', t: 'Tanık 17 yaşında. Vagonun kaloriferine bakan yardımcı. İfade 20 Aralık’ta Konya’da alınmış, dosyaya işlenmemiş.' },
          { k: 'C', id: 'te-hz1a', t: 'Kömürü ben atarım, Haşim Abi atmaz. O gece on bir buçuğu geçe Haşim Abi vagonun öbür ucundan, 7 numara tarafından geldi. Ceketinin altında bir şey tutuyordu.' },
          { k: 'C', id: 'te-hz1b', t: 'Kömürlüğe girdi. “Sen yat, bu gece kömürü ben atarım” dedi. Hiç öyle demezdi.' },
          { k: 'C', id: 'te-hz1c', t: 'Sabah kömürlüğün kapısı asma kilitliydi. Ben iki yıldır bu vagondayım, o kapı hiç kilitlenmezdi.' }
        ]
      },
      {
        id: 'te-adlitip', grup: 'Olay yeri', tur: 'rapor', ad: 'Adli Tıp ek raporu', kilitli: true,
        alanlar: [['Tarih', '4 Mart 1980'], ['Kurum', 'Adli Tıp Kurumu, İstanbul'], ['Konu', 'Nadir Koral otopsisi, Afyon ön raporuna ek']],
        metin: [
          'Ölüm nedeni mekanik asfiksidir: ağız ve burun yumuşak bir cisimle, yastıkla kapatılarak boğma. Burun deliklerinde ve dişlerin arasında yastık lifleri; yüzde ve göz kapaklarında peteşiler.',
          'Kanda barbitürat (fenobarbital). Doz uyutucu, öldürücü değildir.',
          'Göğüsteki bıçak yarası ölümden sonra açılmıştır: yara kenarlarında canlılık belirtisi yok, kanama yok denecek kadar az.',
          'Mide içeriği ve ölü katılığına göre ölüm saati 23.00 ile 00.30 arasıdır. Afyon ön raporundaki saat düzeltilmiştir.',
          'Not: Rapor dosya İstanbul’a devredildikten sonra geldi; ifadelere işlenmedi.'
        ]
      },
      {
        id: 'te-feride2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Feride Sönmez (2)', kisi: 'Feride Sönmez', kilitli: true,
        satirlar: [
          { k: 'C', id: 'te-fr2a', t: 'Masasına oturdum, evet. Rakısına iki tablet fenobarbital ezdim. Uyusun diye. Öldürsün diye değil; ben hemşireyim, dozu bilirim.' },
          { k: 'C', id: 'te-fr2b', t: 'Benim payım buydu. Gerisini sormayın, başkalarının adını vermem.' },
          { k: 'C', id: 'te-fr2c', t: 'Kalkarken bana “hanımefendi, sizi bir yerden tanıyorum” dedi. Tanımadı. Kocamın adını bile hatırlamıyordu.' }
        ]
      },
      {
        id: 'te-yusuf2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Yusuf Tekin (2)', kisi: 'Yusuf Tekin', kilitli: true,
        satirlar: [
          { k: 'C', id: 'te-ys2a', t: 'Otuz yıl Haydarpaşa’da makasçıydım. Emekli olunca anahtar bende kaldı. Bakkalı sonra açtım.' },
          { k: 'C', id: 'te-ys2b', t: 'Dokuzu yirmi geçe, o yemekteyken 7’nin koridor kapısını anahtarla açtım, 6’ya açılan ara kapının sürgüsünü 7 tarafından çektim. Payım buydu.' },
          { k: 'C', id: 'te-ys2c', t: 'Çanta yatağın üstündeydi, kilitliydi. Kaldırdım, ağırdı. Dokunmadım, yerine koydum. Sabah boş dediler.' }
        ]
      },
      {
        id: 'te-cengiz2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Cengiz Ayaz (2)', kisi: 'Cengiz Ayaz', kilitli: true,
        satirlar: [
          { k: 'C', id: 'te-cz2a', t: 'Ara kapıdan geçtim, Bozüyük’ten sonra. Karanlıktı. Yatıyordu, yüzü tavana dönük, ağzı açıktı.' },
          { k: 'C', id: 'te-cz2b', t: 'Bir kez vurdum. Kıpırdamadı. Kan da fışkırmadı. İlaçtan uyuyor sandım. Bıçak elimi kesti, ondan kanadım.' },
          { k: 'C', id: 'te-cz2c', t: 'Çanta yerdeydi, ağzı açıktı. Bakmadım bile. Geri geçtim, sürgüyü kendi tarafımdan çektim.' },
          { k: 'G', t: 'Avucundaki kesiği sıkıyor. “Ben öldürdüm” derken sesi tok, gözleri kuru.' }
        ]
      },
      {
        id: 'te-nesrin2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Nesrin Ural (2)', kisi: 'Nesrin Ural', kilitli: true,
        satirlar: [
          { k: 'C', id: 'te-nr2a', t: 'Bayılma benim payımdı. Saat birde zili çalıp kondüktörü yanımda tutacaktım. Tuttum: biri iki geçeden yirmi beş geçeye kadar.' },
          { k: 'C', id: 'te-nr2b', t: 'Planı akşam sekiz buçukta Feride Hanım’ın kompartımanında son kez konuştuk. Kapının önünden biri geçti; kondüktör yatakları yapıyordu.' },
          { k: 'C', id: 'te-nr2c', t: 'Zili çaldığımda öyle çabuk geldi ki sanki bekliyordu. “Geçmiş olsun, ben buradayım” dedi, kapıyı kapattı, yanımdan ayrılmadı. Hiç acele etmedi.' },
          { k: 'G', t: 'İlk ifadesindeki düzgün cümleler gitmiş; kısa kısa konuşuyor.' }
        ]
      },
      {
        id: 'te-ajanda', grup: 'Olay yeri', tur: 'el', ad: 'Maktulün cep defteri (astarın içinden)', kilitli: true,
        satirlar: [
          { t: '15.12. Adana: 40.000 Mark. Hacı perşembe garda.' },
          { t: 'H.Ö. her seferki gibi: çanta onun bölmesinde, kontrolde. 2.000 lira.' },
          { t: 'Bu sefer çanta yanımda kalacak. H.Ö. geçen sefer saymış, bozuk çıktı.' },
          { t: 'Adana’dan sonra H.Ö.’yü değiştir. Dönüşte başka vagon.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'te-c1', ifade: 'te-fr1a', kanit: 'te-garson', satir: 'te-gr1a', acar: ['te-feride2'], sonuc: 'Feride Nadir Koral’ın masasına yaklaşmadığını söylemişti; garsona göre 21.15’te masasına oturmuş ve rakısını kendisi doldurmuş. Feride yeniden sorgulandı.' },
      { id: 'te-c2', ifade: 'te-ys1a', kanit: 'te-olay', satir: 'm4', acar: ['te-yusuf2'], sonuc: 'Yusuf dörtköşe anahtarı bilmediğini söylemişti; anahtar kendi bavulundan çıktı. Yusuf yeniden sorgulandı.' },
      { id: 'te-c3', ifade: 'te-cz1a', kanit: 'te-plan', satir: ['a4', 'm1'], acar: ['te-cengiz2', 'te-adlitip'], sonuc: 'Cengiz kompartımanından 7’ye geçilecek kapı olmadığını söylemişti; 6 numara onundu ve 6 ile 7 arasında ara kapı var. Cengiz yeniden sorgulandı; bıçak yarasının durumu Adli Tıp’a soruldu.' },
      { id: 'te-c4', ifade: 'te-nr1a', kanit: 'te-kdefter', satir: 'r7', acar: ['te-nesrin2'], sonuc: 'Nesrin gece zili çalmadığını söylemişti; kondüktör defterine göre 01.02’de 1 numaranın zili çalmış ve kondüktör 01.25’e kadar onun yanında kalmış. Nesrin yeniden sorgulandı.' },
      { id: 'te-c5', ifade: 'te-kd1a', kanit: 'te-adlitip', satir: ['m3', 'm0'], acar: ['te-ajanda'], sonuc: 'Kondüktör Nadir Koral’ın 00.50’de sağ olduğunu, kapıyı açıp su aldığını söylemişti; Adli Tıp’a göre Nadir Koral 23.00 ile 00.30 arasında yastıkla boğularak ölmüştü. Maktulün eşyası yeniden incelendi; ceketin astarında bir cep defteri bulundu.' }
    ],
    rapor: {
      katil: {
        soru: 'Nadir Koral’ı kim öldürdü?',
        secenekler: [
          { id: 'te-feride', t: 'Feride Sönmez' }, { id: 'te-yusuf', t: 'Yusuf Tekin' }, { id: 'te-cengiz', t: 'Cengiz Ayaz' },
          { id: 'te-nesrin', t: 'Nesrin Ural' }, { id: 'te-kondukter', t: 'Haşim Öztürk' }, { id: 'kimse', t: 'Dört yolcu birlikte; ölüm ortak planın sonucu' }
        ],
        dogru: 'te-kondukter'
      },
      yontem: {
        soru: 'Nadir Koral nasıl öldü?',
        secenekler: [
          { id: 'yastik', t: 'İlaçla uyuyan adam gece yarısından önce yastıkla boğuldu; bıçak yarası bir saati aşkın süre sonra ölü bedene açıldı.' },
          { id: 'bicak', t: 'İlaçla uyuyan adam Bozüyük’ten sonra ara kapıdan giren biri tarafından tek bıçak darbesiyle göğsünden öldürüldü.' },
          { id: 'ilac', t: 'Yemekte rakıya katılan ilaç öldürücü dozdaydı; ölüm gece yarısından önce uykuda geldi, bıçak sonradan saplandı.' },
          { id: 'ortak', t: 'Dört kişi sırayla payını yaptı: ilaç, anahtar, oyalama ve bıçak; ölüm bu dört adımın ortak sonucu oldu.' }
        ],
        dogru: 'yastik'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'para', t: 'Çantadaki dövizi almak; maktul onu yıllardır taşıyan adamı bu seferden sonra işten çıkarmaya karar vermişti.' },
          { id: 'intikam', t: 'Senetle, istifle ve tefecilikle yıkılan ailelerin intikamı; yolculuk bunun için önceden seçilmişti.' },
          { id: 'senet', t: 'Maktulün çantasındaki senetler Adana’da protesto edilecekti; bir aile evini ve tarlasını kaybedecekti.' },
          { id: 'tanik', t: 'Maktul bir karaborsa davasında tanık olacaktı; ağdaki ortakları onu Adana’ya varmadan susturmak istedi.' }
        ],
        dogru: 'para'
      },
      kanit: {
        anahtar: ['te-olay', 'te-kdefter', 'te-tarife', 'te-garson', 'te-sayar', 'te-plan', 'te-hizmetli', 'te-adlitip', 'te-feride2', 'te-yusuf2', 'te-cengiz2', 'te-nesrin2', 'te-ajanda', 'te-kondukter1'],
        agirlar: ['te-kdefter', 'te-adlitip', 'te-hizmetli', 'te-ajanda', 'te-nesrin2', 'te-yusuf2', 'te-garson', 'te-olay', 'te-plan'],
        agir: 3
      }
    },
    iz: {
      belge: 'te-devir', satir: 'r5',
      bulundu: 'İçindekilerde Ek-6 olarak “Ali Koral (maktulün oğlu) ifadesi, 2 sayfa” yazıyor; dosyada böyle bir ifade yok. Ek-5 ile Ek-7’nin arasında kurumuş bir karanfil yaprağı. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: maktulün çantasında ne taşıdığını söyleyen tek ifade, olaydan üç yıl sonra peşin parayla bir lokanta açan birinin işine yaradı.',
      kart: {
        baslik: 'Dosya zimmet kartı: 1979/1220',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '28.12.1979 | devir | Ş. Ayhan    | -',
          '15.04.1980 | çıkış | H. Kalın    | M.K.',
          '22.04.1980 | iade  | H. Kalın    | M.K.',
          '09.03.1982 | çıkış | H. Kalın    | T.B.',
          '21.10.1982 | iade  | H. Kalın    | T.B.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle. Devir satırının yanında: “Afyon’dan geldi, 8 ek”.'
      }
    },
    itiraf: [
      'Haşim Öztürk 1998’de öldü. Kızı Gülay Öztürk (64), 2026’da babasının lokantasının ilk hesap defterini getirdi. Defterin arka kapağının içine, 1981 tarihli bir mektup yapıştırılmıştı.',
      '“Sekiz buçukta 4 numaranın önünde yatakları yaparken konuştuklarını duydum. Saat birde zil, birde ara kapı. Ben bir buçuk saat önce girdim. İlaçtan uyuyordu, yastığı bastırdım, kıpırdamadı bile. Kırk bin Mark’ı ceketimin altına aldım, kömürlüğe koydum.',
      'Sonra sabaha kadar yalnız yalan yazdım: 00.50 su. Onlar suçu üstlenecekti, benim de bir saatim vardı: kızın başındaydım. Bir vagon dolusu insan aynı yalanı söyledi; benimki aralarında kayboldu.”',
      'Nesrin Ural (74) ve Cengiz Ayaz (78) 2026’da yeniden dinlendi. Cengiz Ayaz: “Kırk yedi yıl onu ben öldürdüm sandım.”'
    ]
  });

  var TE = {
    ilac: ['ilac', 'fenobarbital', 'luminal', 'uyku', 'tablet', 'doz', 'rakisina', 'raki'],
    yemek: ['yemek', 'yemekli', 'restoran', 'garson', 'masa', 'hesap'],
    anahtar: ['anahtar', 'dortkose', 'makasci', 'demiryol', 'kilit'],
    arakapi: ['ara kapi', 'surgu', 'kapi var', 'kapidan gec', 'gecis', 'yan kompartiman'],
    komp: ['kompartiman', 'kacinci', 'numara', 'yatak', 'vagon'],
    bicak: ['bicak', 'vurdun', 'sapla', 'kesik', 'elin', 'avuc', 'kan cik', 'kan fiskir', 'kanadi'],
    zil: ['zil', 'bayil', 'hasta', 'oyala', 'cagirdin', 'calan'],
    su: ['=su', 'bardak', 'suyu', 'sagdi', 'sag miydi', 'su gotur'],
    canta: ['canta', 'mark', 'doviz', 'para', 'telgraf', 'haci', 'adana', 'kirk bin'],
    komur: ['komur', 'komurluk', 'kalorifer', 'kazan', 'asma kilit', 'ridvan', 'yardimci'],
    plan: ['plan', 'birlikte', 'anlasti', 'payin', 'payiniz', 'dordunuz', 'tanisiyor', 'birbirini', 'birbirinizi', 'konustunuz'],
    olum: ['olum saat', 'kacta oldu', 'yastik', 'bogul', 'otopsi', 'adli tip', 'ne zaman oldu'],
    nadir: ['nadir', 'koral', 'maktul', 'istifci', 'tefeci', 'tuccar'],
    feride: ['feride', 'hemsire', 'sonmez'],
    yusuf: ['yusuf', 'bakkal', 'tekin'],
    cengiz: ['cengiz', 'ciftci', 'ayaz', 'ceyhan'],
    nesrin: ['nesrin', 'ogretmen', 'ural'],
    hasim: ['hasim', 'konduktor', 'ozturk'],
    sayar: ['sayar', 'yasli cift', 'saffet', 'hayriye', 'horla'],
    gecmis: ['kocan', 'kocaniz', 'baban', 'babaniz', 'kardesin', 'kardesiniz', 'tarla', 'senet', 'dukkan', 'tup', 'istif', 'yag', 'seker']
  };
  var TE_AGIR = ['te-kdefter', 'te-adlitip', 'te-hizmetli', 'te-ajanda', 'te-nesrin2', 'te-yusuf2'];
  var TE_KONU = 'o gece, yemekli vagon, ilaç, dörtköşe anahtar, ara kapı, bıçak, zil, su, çanta ve telgraf, kömürlük, ölüm saati';

  S.ornekEkle('toros-ekspresi', {
    _: [
      { baslik: 'Vagon', sorular: ['Hangi kompartımandaydın?', 'Kompartımanından 7’ye kapı var mı?', 'Gece kalktın mı?', 'Kondüktörü gece gördün mü?'] },
      { baslik: 'Maktul', sorular: ['Nadir Koral’ı nereden tanıyordun?', 'Çantasında ne vardı?', { q: 'Telgraftaki “mal” ne?', gerek: { okundu: 'te-olay' } }] },
      { baslik: 'Saat', sorular: [{ q: 'Nadir Bey 00.50’de sağ mıydı?', gerek: { okundu: 'te-kdefter' } }, { q: 'Ölüm saati neden değişti?', gerek: { okundu: 'te-adlitip' } }, { q: 'Kömürlük neden kilitliydi?', gerek: { okundu: 'te-hizmetli' } }] }
    ],
    'te-feride': [{ baslik: 'Feride', sorular: ['Yemekte ne yaptınız?', 'Kocanız nasıl öldü?', 'Çantanızdaki ilaç ne?'] }],
    'te-yusuf': [{ baslik: 'Yusuf', sorular: ['Bavulundaki anahtar kimin?', 'Eskiden ne iş yaptın?', { q: 'Çanta ağır mıydı?', gerek: { celiski: 'te-c2' } }] }],
    'te-cengiz': [{ baslik: 'Cengiz', sorular: ['Elindeki kesik ne?', 'Babanın tarlasına ne oldu?', { q: 'Vurduğunda kan çıktı mı?', gerek: { celiski: 'te-c3' } }] }],
    'te-nesrin': [{ baslik: 'Nesrin', sorular: ['Gece zili çaldın mı?', 'Kardeşine ne oldu?', { q: 'Kondüktör ne kadar çabuk geldi?', gerek: { celiski: 'te-c4' } }] }],
    'te-kondukter': [{ baslik: 'Haşim', sorular: ['23.45’te neredeydin?', '7 numaraya ne zaman su götürdün?', 'Nadir Bey’i önceden tanır mıydın?', { q: 'H.Ö. kim?', gerek: { okundu: 'te-ajanda' } }] }]
  });

  S.ekle('te-feride', {
    ad: 'Feride', konuAdlari: TE_KONU, agirlar: TE_AGIR,
    serbest: ['Bunu bilemem. [Gözlem: Çantasının ağzını kapatıyor.]', 'Sorunuzu anlamadım. Ben hemşireyim, açık konuşun.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Feride Sönmez. Haydarpaşa Numune’de yirmi yıllık hemşireyim. Ankara’ya kız kardeşime gidiyordum.' },
      { id: 'aksam', k: K.aksam, c: 'Dokuzda yemeğe çıktım, onu görünce iştahım kaçtı. Kompartımanıma döndüm, yattım. Bir yanım boştu, öbür yanımda yaşlı bir çift sabaha kadar horladı.' },
      {
        id: 'yemek', k: k(TE.yemek, TE.ilac), ifade: { id: 'te-fr1a', t: 'Nadir Koral’ın masasına yaklaşmadım bile.' }, c: function (x) {
          if (x.goster('te-garson') || x.celiski('te-c1')) return 'Masasına oturdum, evet. Rakısına iki tablet fenobarbital ezdim. Uyusun diye. Ben hemşireyim, dozu bilirim; iki tabletten kimse ölmez. [Gözlem: Ellerini kucağında kavuşturuyor.]';
          return 'Yemekte Nadir Koral’ın masasına yaklaşmadım bile. Onu görünce yemeğimi yarım bıraktım.';
        }
      },
      { id: 'gecmis', k: TE.gecmis, c: 'Kocam 1977’de onun senetleri yüzünden kendini astı. Dükkânı protesto edildi, adı gazeteye çıktı. Bunu saklamıyorum.' },
      { id: 'nadir', k: TE.nadir, c: function (x) { return (x.goster('te-feride2') || x.celiski('te-c1')) ? 'Kalkarken “sizi bir yerden tanıyorum” dedi. Tanımadı. Kocamın adını bile hatırlamıyordu.' : 'Trende olması bir tesadüf. İstanbul küçük bir şehir.'; } },
      { id: 'plan', k: TE.plan, c: function (x) { return (x.goster('te-nesrin2') || x.celiski('te-c4')) ? '[Gözlem: Uzun bir sessizlik.] Nesrin konuştuysa konuşmuştur. Benim payım ilaçtı. Başkasının adını ben vermem.' : 'Öbür yolcuları tanımam. Yemekte gördüm.'; } },
      { id: 'olum', k: TE.olum, c: function (x) { return x.goster('te-adlitip') ? 'Boğularak mı? [Gözlem: Raporu iki kez okuyor.] Yastıkla... O zaman bıçak... [Gözlem: Cümleyi bitirmiyor.]' : 'Bıçakla öldürülmüş dediler. Hak etmişti demem, ama ağlamam da.'; } },
      { id: 'hasim', k: TE.hasim, c: function (x) { return (x.goster('te-nesrin2') || x.celiski('te-c4')) ? 'Sekiz buçukta yatakları yaparken kapının önünde epey oyalandı, çarşafları iki kez düzeltti. O zaman titiz adam dedim.' : 'Kondüktör nazik adamdı. Yatağımı yaptı, çay getirdi.'; } },
      { id: 'canta', k: TE.canta, c: 'Çantasını yemeğe bile getirmedi, kompartımanında bırakmıştı. Garsona “gözünüz vagonumda olsun” dedi, güldü.' },
      { id: 'cengiz', k: TE.cengiz, c: 'Genç bir adam. Yemekte hiç konuşmadı.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('te-adlitip') ? 'Yastıkla boğan biri. Bunu bizden kimse yapmadı. [Gözlem: “Bizden” dediğini fark edip susuyor.]' : 'Bir tüccarın düşmanı çok olur. Ben listenin başında değilim.'; } },
      {
        id: 'katil', k: K.katil, c: function (x) {
          if (x.goster('te-adlitip')) return 'Ben onu uyuttum. Öldürmedim. Adli Tıp da bunu söylüyor işte.';
          return 'Ben yirmi yıl insan yaşattım. [Gözlem: Gözünü kaçırmıyor.]';
        }
      }
    ],
    devam: { yemek: true, gecmis: 'Asılı buldum onu. Banyoda. Gerisini konuşmayalım.' },
    belge: {
      'te-garson': '[Gözlem: “Rakısını o doldurdu” satırına bakıyor.] Garson iyi görmüş.',
      'te-adlitip': '“Doz uyutucu, öldürücü değildir.” [Gözlem: Derin bir nefes alıyor.] Ben de öyle demiştim.',
      'te-nesrin2': 'Kız konuşmuş. Genç, korktu.',
      'te-kdefter': 'Kondüktör her şeyi yazmış. Yatakları da.',
      'te-ajanda': 'H.Ö... [Gözlem: Kondüktörün adını mırıldanıyor.]',
      _: 'Bu kâğıt bana bir şey söylemiyor.'
    }
  });

  S.ekle('te-yusuf', {
    ad: 'Yusuf', konuAdlari: TE_KONU, agirlar: TE_AGIR,
    serbest: ['Ben bakkalım beyim, terazi bilirim, bunu bilmem.', 'Anlamadım. Yaşlıyım, açık sorun.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Yusuf Tekin. Haydarpaşa’da, Rıhtım Caddesi’nde bakkalım. Bakkaldım. Konya’ya, oğlumun yanına gidiyordum.' },
      { id: 'aksam', k: K.aksam, ifade: { id: 'te-ys1c', t: 'Gece hiç kalkmadım.' }, c: 'Yemekten sonra yattım. Kompartımanımın bir yanı boştu, sessizdi. Gece hiç kalkmadım.' },
      {
        id: 'anahtar', k: TE.anahtar, ifade: { id: 'te-ys1a', t: 'Dörtköşe anahtarı bilmem.' }, c: function (x) {
          if (x.goster('te-olay') || x.celiski('te-c2')) return 'Otuz yıl makasçıydım, Haydarpaşa’da. Emekli olunca anahtar bende kaldı. [Gözlem: Nasırlı parmaklarını ovuşturuyor.] Bakkalı sonra açtım.';
          return 'Dörtköşe anahtar ne, bilmem. Ben bakkalım. Bavulu karım hazırladı.';
        }
      },
      {
        id: 'arakapi', k: TE.arakapi, c: function (x) {
          if (x.goster('te-yusuf2') || x.celiski('te-c2')) return 'Dokuzu yirmi geçe, o yemekteyken 7’nin koridor kapısını anahtarla açtım, 6’ya açılan ara kapının sürgüsünü 7 tarafından çektim. Bu kadar. Payım buydu.';
          return 'Ara kapı mı? Bizim kompartımanın yanı boştu, kimse geçmedi.';
        }
      },
      {
        id: 'canta', k: TE.canta, c: function (x) {
          if (x.goster('te-yusuf2') || x.celiski('te-c2')) return 'Çanta yatağın üstündeydi, kilitliydi. Kaldırdım, ağırdı. Para ağırlığı, bakkal anlar. Dokunmadım, yerine koydum. Sabah boş dediler; ben almadım.';
          return 'Çantasını görmedim. Görsem ne olacak?';
        }
      },
      { id: 'gecmis', k: TE.gecmis, c: '1978 kışında yağı, şekeri depoda çürüttü, mahalleye vermedi. Ben karaborsadan alamadım, raflar boş kaldı. Dükkân battı.' },
      { id: 'nadir', k: TE.nadir, c: 'Nadir Koral’a selam bile vermedim. Haydarpaşa’da herkes onun deposunu bilir.' },
      { id: 'plan', k: TE.plan, c: function (x) { return (x.goster('te-nesrin2') || x.celiski('te-c4')) ? 'Hepimiz birer parça yaptık. Ama kimse ona yastık bastırmadı, beyim. Onu ben bilirim.' : 'Kimseyi tanımam. Trende kim kimi tanır?'; } },
      { id: 'hasim', k: TE.hasim, c: function (x) { return x.goster('te-ajanda') ? 'Haşim mi? [Gözlem: Kaşları çatılıyor.] Ben de demiryolcuyum, o çantaların kondüktör bölmesinde nasıl taşındığını bilirim.' : 'Haşim’i Haydarpaşa’dan tanırım, eski demiryolcu. Selamlaştık, o kadar.'; } },
      { id: 'komp', k: TE.komp, c: 'Benim yerim 2 numaraydı. Yanında 3 boştu.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('te-adlitip') ? 'Yastıkla boğan, ilaçla uyumuş adama kolay yaklaşan biridir. Gece vagonda dolaşmaya hakkı olan biri.' : 'Bilmem. Düşmanı çoktu.'; } },
      { id: 'katil', k: K.katil, c: 'Ben bir sürgü çektim, beyim. Sürgü adam öldürmez. [Gözlem: Başını kaldırıp doğrudan bakıyor.]' }
    ],
    devam: { anahtar: true, canta: 'Ağırdı diyorum. Kâğıt para ağırdır, bir deste bir kilo.' },
    belge: {
      'te-olay': '[Gözlem: “Dörtköşe” satırında duruyor.] Benim anahtarım, evet.',
      'te-plan': 'Ara kapılar 2–3, 4–5, 6–7. Demiryolunda hep böyledir.',
      'te-ajanda': 'H.Ö. çantayı bölmesinde taşırmış. Biz makasçılar böyle şeyleri duyardık.',
      'te-adlitip': 'Bıçaktan önce ölmüş... [Gözlem: Yavaşça başını sallıyor.]',
      _: 'Gözlüğüm yok, okuyamam.'
    }
  });

  S.ekle('te-cengiz', {
    ad: 'Cengiz', konuAdlari: TE_KONU, agirlar: TE_AGIR,
    serbest: ['Ne dediğini anlamadım abi.', 'Bunu bilmem. Ben toprak adamıyım.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Cengiz Ayaz. Ceyhan’da çiftçiyim. İstanbul’a pamuk parası için gelmiştim, dönüyordum.' },
      {
        id: 'aksam', k: k(K.aksam, TE.arakapi), ifade: { id: 'te-cz1a', t: 'Kompartımanımdan 7’ye kapı yoktu; gece kalkmadım.' }, c: function (x) {
          if (x.goster('te-plan') || x.celiski('te-c3')) return 'Tamam. Ara kapı vardı. Bozüyük’ten sonra geçtim. Karanlıktı. Yatıyordu, yüzü tavana dönük. [Gözlem: Avucundaki kesiği sıkıyor.]';
          return 'Benim kompartımanımdan 7 numaraya geçilecek bir kapı yoktu. Yemekten sonra yattım, sabah kondüktörün bağırışına uyandım.';
        }
      },
      {
        id: 'bicak', k: TE.bicak, c: function (x) {
          if (x.goster('te-cengiz2') || x.celiski('te-c3')) return 'Bir kez vurdum. Kıpırdamadı. Kan da fışkırmadı. İlaçtan uyuyor sandım. Bıçak elimi kesti, ondan kanadım.';
          return 'Elimi pamuk balyasında kestim. Tel keser.';
        }
      },
      {
        id: 'olum', k: TE.olum, c: function (x) {
          if (x.goster('te-adlitip')) return '[Gözlem: Raporu bırakıyor, yüzü bembeyaz.] Ben vurduğumda ölü müydü? Kırk dakika, bir saat önce mi? O zaman ben... ben neyi öldürdüm?';
          return 'Bıçakla öldürülmüş. Herkes biliyor.';
        }
      },
      { id: 'canta', k: TE.canta, c: function (x) { return (x.goster('te-cengiz2') || x.celiski('te-c3')) ? 'Çanta yerdeydi, ağzı açıktı. Bakmadım bile. Para için gitmedim oraya.' : 'Çantasından bana ne? Ben onun parasını değil, babamın tarlasını isterim.'; } },
      { id: 'gecmis', k: TE.gecmis, c: 'Babamın tarlasını faizle aldı, iki yılda üç katı oldu borç. Babam o yıl kahrından öldü. Adana’da herkes bilir.' },
      { id: 'nadir', k: TE.nadir, c: 'Çukurova’da adı “Faizci Nadir” idi. Pamuk zamanı köylere gelir, parayı verip tarlayı alırdı.' },
      { id: 'plan', k: TE.plan, c: function (x) { return (x.goster('te-nesrin2') || x.celiski('te-c4')) ? 'Bıçak benim payımdı. Ben de yaptım. Ben öldürdüm sandım. [Gözlem: Sesi tok.]' : 'Kimseyi tanımam abi. Yemekte gördüm.'; } },
      { id: 'komp', k: TE.komp, c: function (x) { return (x.goster('te-plan') || x.celiski('te-c3')) ? '6 numara benimdi. 7’nin yanı.' : 'Numarasını hatırlamıyorum. Arka taraftaydı.'; } },
      { id: 'hasim', k: TE.hasim, c: 'Kondüktör akşam bana iki kez “rahat mısın” diye sordu. Kapının önünden çok geçti.' },
      { id: 'sayar', k: TE.sayar, c: 'Yanımda yaşlı bir çift vardı, horladılar.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('te-adlitip') ? 'Benden önce girmiş biri. Yastıkla. Ben ölüye vurdum.' : 'Bilmem.'; } },
      { id: 'katil', k: K.katil, c: function (x) {
          if (x.goster('te-adlitip')) return 'Vurdum. Ama ölüydü. [Gözlem: Gözleri ilk kez doluyor.] Bunu ömrüm boyunca nasıl taşıyacağım?';
          if (x.celiski('te-c3')) return 'Vurdum. Ben öldürdüm. Yazın.';
          return 'Hayır. [Gözlem: Avucunu masanın altına çekiyor.]';
        }
      }
    ],
    devam: { aksam: true, bicak: true },
    belge: {
      'te-plan': '[Gözlem: 6 ile 7 arasındaki ara kapı satırına bakıyor.] Vardı, evet.',
      'te-adlitip': '“Ölümden sonra açılmıştır.” [Gözlem: Bu satırı parmağıyla izliyor.]',
      'te-sayar': 'Sürgü sesi benim. Biri on geçe.',
      'te-garson': 'Bıçak yemekli vagondandı. Ben aldım.',
      _: 'Okumam yavaş abi.'
    }
  });

  S.ekle('te-nesrin', {
    ad: 'Nesrin', konuAdlari: TE_KONU, agirlar: TE_AGIR,
    serbest: ['Bunu nasıl cevaplayacağımı bilmiyorum.', 'Sorunuzu bir daha sorar mısınız?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Nesrin Ural. Edebiyat öğretmeniyim. Adana’da bir liseye tayinim çıktı.' },
      {
        id: 'aksam', k: k(K.aksam, TE.zil), ifade: { id: 'te-nr1a', t: 'Gece kalkmadım, zili çalmadım.' }, c: function (x) {
          if (x.goster('te-kdefter') || x.celiski('te-c4')) return 'Zili çaldım. Bayılma numarası benim payımdı. Saat birde kondüktörü yanımda tutacaktım. Tuttum: biri iki geçeden yirmi beş geçeye kadar.';
          return 'Gece hiç kalkmadım, zili de çalmadım. Bir uyku ilacı içip sabaha kadar uyudum.';
        }
      },
      {
        id: 'hasim', k: TE.hasim, c: function (x) {
          if (x.goster('te-nesrin2') || x.celiski('te-c4')) return 'Öyle çabuk geldi ki sanki bekliyordu. “Geçmiş olsun, ben buradayım” dedi, kapıyı kapattı. Hiç acele etmedi, saatine bile bakmadı.';
          return 'Kondüktör kibar biriydi. Sabah bağırışını duydum.';
        }
      },
      {
        id: 'plan', k: TE.plan, c: function (x) {
          if (x.goster('te-nesrin2') || x.celiski('te-c4')) return 'Planı akşam sekiz buçukta Feride Hanım’ın kompartımanında son kez konuştuk. Kapının önünden biri geçti; kondüktör yatakları yapıyordu. O zaman önemsemedim.';
          return 'Öbür yolcuları tanımam. Yemekte gördüm, o kadar.';
        }
      },
      { id: 'gecmis', k: TE.gecmis, c: 'Kız kardeşim geçen kış Nadir Koral’ın deposundan çıkan bozuk bir tüpün patlamasında öldü. Tüp karaborsadandı, bulunmuyordu. Dava açtık, düştü.' },
      { id: 'nadir', k: TE.nadir, c: 'Tüpü kuyrukta bekleyenlere iki katına satardı. Kardeşim o kuyruktan aldı.' },
      { id: 'olum', k: TE.olum, c: function (x) { return x.goster('te-adlitip') ? '[Gözlem: Raporu okurken elini ağzına götürüyor.] On bir ile on iki buçuk arası... O saatte hepimiz yataktaydık.' : 'Bıçakla dediler. Ben görmedim.'; } },
      { id: 'su', k: TE.su, c: function (x) { return x.goster('te-kdefter') ? 'Biri on kala su mu götürmüş? [Gözlem: Kaşları kalkıyor.] Bana geldiğinde elinde bir şey yoktu, ceketinde kömür tozu vardı.' : 'Su mu? Bilmiyorum.'; } },
      { id: 'canta', k: TE.canta, c: 'Çantayı hiç görmedim. Para mı vardı?' },
      { id: 'komp', k: TE.komp, c: 'Bir numaradaydım, kondüktör bölmesinin yanı.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('te-adlitip') ? 'Planımızı bilen ve bizden önce davranan biri. Bizi kalkan yapan biri.' : 'Bilmiyorum. Bilmek de istemiyorum.'; } },
      { id: 'katil', k: K.katil, c: function (x) { return x.goster('te-adlitip') ? 'Biz öldürdük sandık. Ömür boyu öyle mi yaşayacaktık? [Gözlem: Sesi kırılıyor.]' : 'Ben uyuyordum.'; } }
    ],
    devam: { aksam: true, hasim: 'Yirmi üç dakika. Kitap okur gibi saydım.' },
    belge: {
      'te-kdefter': '[Gözlem: “Komp. 1 (N. Ural)” satırını okuyunca gözlerini kapatıyor.] Yazmış.',
      'te-adlitip': 'Yastık... [Gözlem: Uzun süre sessiz.] Bunu hiçbirimiz bilmiyorduk.',
      'te-ajanda': 'Kırk bin Mark. H.Ö. Haşim Öztürk. [Gözlem: Sesi çok sakin.]',
      'te-hizmetli': 'Ceketinde kömür tozu vardı dedim ya.',
      _: 'Bunu ilk kez görüyorum.'
    }
  });

  S.ekle('te-kondukter', {
    ad: 'Haşim', konuAdlari: TE_KONU, agirlar: TE_AGIR,
    serbest: ['Ben kondüktörüm beyefendi, saati ve vagonu sorun.', 'Anlamadım. Defterim ortada, her şey yazılı.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Haşim Öztürk. On dokuz yıldır yataklı vagonda kondüktörüm. Haydarpaşa–Adana benim hattım.' },
      { id: 'aksam', k: k(K.aksam, ['dolas', 'koridor', 'gece boyunca']), ifade: { id: 'te-kd1b', t: 'Gece boyunca vagonu dolaşırım, işim bu.' }, c: 'Gece boyunca vagonu dolaşırım, kalorifere bakarım, zil çalınca koşarım. Bir de bir numaradaki öğretmen hanım bayıldı, yirmi dakika başındaydım. Hepsi defterde.' },
      {
        id: 'su', k: k(TE.su, TE.zil), ifade: { id: 'te-kd1a', t: '00.50’de Nadir Bey su istedi; sağdı.' }, c: function (x) {
          if (x.goster('te-adlitip') || x.celiski('te-c5')) return 'Adli Tıp yanılıyor olabilir. Ben sesini duydum. [Gözlem: Saatini cebinden çıkarıyor, açmadan geri koyuyor.] Belki saati yanlış yazdım.';
          return 'Gece 00.50’de 7 numaranın zili çaldı. Su götürdüm. Nadir Bey kapıyı araladı, bardağı aldı, uykulu bir sesle teşekkür etti. O zaman sağdı.';
        }
      },
      {
        id: 'komur', k: TE.komur, c: function (x) {
          if (x.goster('te-hizmetli')) return 'Çocuk uykuluydu, ben attım kömürü. Kilit mi? Hırsız çok bu yıllarda, kömür bile çalınıyor. [Gözlem: Sesi yükselmiyor, ama cümleler kısalıyor.]';
          return 'On bir kırk beşte kalorifere kömür attım. Aralık gecesi, vagon soğur.';
        }
      },
      {
        id: 'canta', k: TE.canta, c: function (x) {
          if (x.goster('te-ajanda')) return '[Gözlem: Uzun bir sessizlik.] Bazen bir çantayı bölmemde taşırdım, kontrol olmasın diye. Herkes yapar. Bu sefer vermedi. İçinde ne olduğunu bilmem.';
          return 'Yolcunun çantası yolcunun bileceği iş. Ben bakmam.';
        }
      },
      { id: 'nadir', k: TE.nadir, c: function (x) { return x.goster('te-ajanda') ? 'Birkaç kez yolcum oldu, o kadar.' : 'Sık giderdi Adana’ya. Bahşişi iyiydi, dili kötüydü.'; } },
      { id: 'plan', k: TE.plan, c: 'Bu yolcuların hepsi birbirini tanıyordu, ben anladım. Yemekte birbirlerine bakmamaları bile tuhaftı. Bir şey çevirdikleri belliydi.' },
      { id: 'olum', k: TE.olum, c: function (x) { return x.goster('te-adlitip') ? 'Yastıkla mı? O zaman biri bıçağı sonradan saplamış. Bu yolculardan biri işte. [Gözlem: Hızlı konuşuyor.]' : 'Sabah açtım, bıçak göğsündeydi. Afyon’un hekimi bir civarı dedi.'; } },
      { id: 'anahtar', k: TE.anahtar, c: 'Dörtköşe anahtar bende var tabii, kondüktörüm. Yusuf’un bavulundan da çıktı, duydum. Eski makasçı.' },
      { id: 'nesrin', k: TE.nesrin, c: 'Öğretmen hanım bir buçuk saat... yok, yirmi dakika bayıldı. Başında bekledim. Sonra iyileşti.' },
      { id: 'yataklar', k: ['yatak', 'carsaf', 'sekiz bucuk', 'dort numara'], c: function (x) { return x.goster('te-nesrin2') ? 'Yatakları yapıyordum, kapıların önünden geçerim. Kimin ne konuştuğunu dinlemem.' : 'Sekizi on geçe başladım, kırkta bitti. Defterde.'; } },
      { id: 'sence', k: K.sence, c: 'Bıçak yemekli vagondan, anahtar bakkalın bavulundan çıktı. Dördüne bakın, birine değil.' },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Saatini cebinden çıkarıp masaya koyuyor.] Sekiz buçukta 4 numaranın önünde yatakları yaparken konuştuklarını duydum. Saat birde zil, birde ara kapı.',
            'Ben bir buçuk saat önce girdim. İlaçtan uyuyordu. Yastığı bastırdım, kıpırdamadı bile. Kırk bin Mark’ı ceketimin altına aldım, kömürlüğe koydum.',
            'Sonra yalnız defter yazdım: 00.50 su. Onlar suçu üstlenecekti, benim de bir saatim vardı: kızın başındaydım. Bir vagon dolusu yalan; benimki aralarında kayboldu.'
          ], 'On dokuz yıl bu vagonda kimse benden şikâyet etmedi. Defterime bakın. [Gözlem: Üniformasının düğmesini düzeltiyor.]');
        }
      }
    ],
    devam: { su: true, komur: 'Kömür atmak suç mu?', canta: 'Bildiğim bu.' },
    belge: {
      'te-kdefter': 'Benim defterim. Her dakika yazılı.',
      'te-adlitip': '[Gözlem: Raporu okurken dudakları kıpırdıyor; “23.00 ile 00.30” satırında duruyor.] Afyon hekimi başka demişti.',
      'te-hizmetli': 'Rıdvan çocuk. Uykulu, ne gördüğünü bilmez.',
      'te-ajanda': '[Gözlem: “H.Ö.” satırına bakıyor, sonra kâğıdı kendinden uzağa itiyor.] Baş harf herkes olabilir.',
      'te-nesrin2': '“Sanki bekliyordu.” Kondüktör her zile hızlı koşar, hanımefendi.',
      'te-sayar': 'Battaniye mi? Kömürlükteydim, söyledim.',
      'te-plan': 'Ara kapılar standart. 6–7’nin sürgüsü açıkmış, sabah gördüm.',
      _: 'Bu kâğıdı bilmiyorum.'
    }
  });
})();
