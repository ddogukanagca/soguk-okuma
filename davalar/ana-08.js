/* Dosya: ana-08 (Karanfil 08, Gömücüler). Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'ana-08', ana: 8, zorluk: 3,
    no: 'Karanfil 08', tarih: '28 Nisan 2026',
    baslik: 'Gömücüler',
    yer: 'Arşiv, bodrum kat, İstanbul',
    brifing: [
      'Birimin panosuna iliştirilen zimmet kartlarının resmî bir dosyaya geçirilmesini istiyorum. Panoda artık bir örüntü görünecek kadar kart var: üç paraf kümesi, üç dönem. Sorular belli: parafların kimlere ait olduğu, her dönemde kimin ne yaptığı ve kuru yaprakları kimin koyduğu. Tahminle değil, kayıtla yazacağız. Savcı Ferda Aral.',
      'Arşiv memuru Hayri Kalın pano için yeni iğneler getirmiş, masanıza çay bırakmış; panoyu tek bir yaprağa dokunmadan bir kez daha sildi. Sorguda tanık olarak bulunacak: kartlardaki “teslim eden” sütunu onundur. Rauf Ateşli huzurevinden ifade için getirildi. Komiser Erol hırsızlık dosyasıyla zaten savcılıkta; birini diğerinden ayırmayın.',
      'Bal bu dosyada yok; görevden uzaklaştırıldı. Çıkaranı bulmakla işaret bırakanı bulmak aynı iş değildir. Bunu aklınızda tutun.'
    ],
    supheliler: [
      { id: 'ana8-rauf', ad: 'Rauf Ateşli', rol: '74, emekli komiser; huzurevinden ifade için getirildi.' },
      { id: 'sinan-erol', ad: 'Sinan Erol', rol: '48, komiser; hırsızlık dosyasıyla savcılıkta, görevden el çektirildi.' },
      { id: 'muzeyyen', ad: 'Müzeyyen Öz', rol: '72, emekli arşiv şefi (2000-2012).' },
      { id: 'hayri', ad: 'Hayri Kalın', rol: '64, arşiv memuru. Tanık: kartlardaki “teslim eden” sütunu.' }
    ],
    belgeler: [
      {
        id: 'b8-emir', grup: 'Savcılık', tur: 'rapor', ad: 'Savcılık yazısı: pano ve resmî dosya',
        alanlar: [['Tarih', '27 Nisan 2026'], ['Yazan', 'Savcı Ferda Aral'], ['Konu', 'Zimmet kartlarının resmî dosyaya geçirilmesi']],
        metin: [
          'Birim panosuna iliştirilen zimmet kartları resmî dosyaya geçirilecektir. Dökümün özeti ayrı belgededir; ayrıntılar kartların kendisindedir.',
          'Dosyada yanıtlanacak sorular: (1) “çıkış” sütunundaki paraflar kime aittir ve her dönemde ağı kim yürütmüştür; (2) kayıp sayfaları çıkaran el ile kuru yaprağı bırakan el aynı mıdır.',
          'Rauf Ateşli, Sinan Erol ve Müzeyyen Öz’ün ifadeleri alınacak; Hayri Kalın tanık olarak dinlenecektir.'
        ]
      },
      {
        id: 'b8-pano', grup: 'Pano dökümü', tur: 'tablo', ad: 'Zimmet kartları: paraf kümeleri (savcılık özeti)',
        aciklama: 'Panoya iliştirilen kartların ortak yapısı: giriş (arşive kabul), çıkış (bir polisin parafıyla), iade. Kayıp sayfa, çıkış ile iade arasındaki aralıkta çıkarılmış görünür. Paraf sahipleri kartlarda belirtilmemiştir; yalnız baş harfler vardır.',
        sutunlar: ['Paraf', 'Yoğun olduğu yıllar', 'Çıkış-iade aralığı', 'Not'],
        satirlar: [
          ['T.B.', '1980’den itibaren, 1994’e kadar yoğun', '5-9 ay', 'Dosya çıktıktan aylar sonra iade; iadede çoğunlukla sayfa eksik.'],
          ['R.A.', '1995-2008 arası kartlarda; 1999-2006 arası yoğun', '5-6 ay', 'Aynı örüntü.'],
          ['S.E.', '2010-2022 arası yoğun', '5-8 ay', 'Aynı örüntü.'],
          ['Diğer paraflar', '1971-2022', '1-3 hafta', 'Olağan inceleme çıkışları; sayfa eksilmemiş.'],
          ['Teslim eden sütunu', '1980’den beri tek imza: H. Kalın. 1980’den önce: Ş. Ayhan', '—', 'Arşiv memuru, işlemi yapan ve kaydeden kişidir.']
        ]
      },
      {
        id: 'b8-gorev', grup: 'Kayıtlar', tur: 'tablo', ad: 'Personel Dairesi: görev yerleri ve dönemleri',
        aciklama: 'Kartlarda adı geçen kişilerin görev yerleri ve dönemleri, Personel Dairesi kayıtlarından.',
        sutunlar: ['Kişi', 'Görev', 'Dönem', 'Not'],
        satirlar: [
          ['Turgut Bal', 'Cinayet Büro; Şube Müdür Vekili', '1979-1995', 'Vefat: 2 Mart 1995.'],
          ['Tahsin Bal', 'Cinayet Büro; olay yeri ve tutanak', '1984’ten beri', 'Polis Koleji mezuniyeti 1984; Kom. Mua. 1987.'],
          ['Rauf Ateşli', 'Cinayet Büro; komiser', '1976-1998', '1998’de emekli. 1999-2008: emekli danışman olarak arşive giriş kartı.'],
          ['Sinan Erol', 'Cinayet Büro', '2001’den beri', '2001-2008: danışmanlık bürosunda dosya takip memuru; 2009’dan sonra komiser yardımcısı, 2016’dan beri komiser.'],
          ['Ş. Ayhan', 'Arşiv memuru', '1955-1980', 'Emekli.'],
          ['Hayri Kalın', 'Arşiv hizmetlisi; 1980’den sonra memur', '1979’dan beri', '“Teslim eden” sütununu dolduran memur.'],
          ['Müzeyyen Öz', 'Arşiv memuru; 2000-2012 arşiv şefi', '1976-2012', 'Emekli; gönüllü olarak haftada iki gün.']
        ]
      },
      {
        id: 'b8-giris', grup: 'Kayıtlar', tur: 'tablo', ad: 'Arşiv danışman ve ziyaretçi kartı defteri (1999-2008)',
        aciklama: 'Arşiv giriş kartı verilen emekli danışmanların kayıtları. Kart verilmesine Şube Müdürü onay verir; kartlı girişte arşiv sorumlusu refakat eder.',
        sutunlar: ['Tarih', 'Kişi', 'Sıfat', 'Onay', 'Refakat'],
        satirlar: [
          ['Eylül 1999', 'Rauf Ateşli', 'Emekli danışman; haftada iki gün', 'Şube Müdürü', 'M. Öz (arşiv sorumlusu)'],
          ['2001', 'Rauf Ateşli', 'Aynı; kartı yenilendi', 'Şube Müdürü', 'M. Öz (arşiv şefi)'],
          ['2004', 'Rauf Ateşli', 'Aynı; yanında dosya takip memuru S. Erol', 'Şube Müdürü', 'M. Öz (arşiv şefi)'],
          ['Eylül 2008', 'Rauf Ateşli', 'Danışmanlık sona erdi; kart iade edildi', '—', '—']
        ]
      },
      {
        id: 'b8-eslestir', grup: 'Pano dökümü', tur: 'bulmaca', tip: 'eslestir', ad: 'Paraflar ve sahipleri',
        aciklama: 'Kartlardaki baş harfleri sahiplerine bağla. Çıkış sütunundaki paraf dosyayı alan polise, “teslim eden” sütunu arşiv memuruna aittir. Yalnız baş harflere değil, tarihlere de bak: kişinin o yılda görevde olup olmadığı Personel Dairesi tablosunda.',
        solBaslik: 'Paraf', sagBaslik: 'Sahibi',
        sol: [
          { id: 'tb', t: 'T.B. (çıkış parafı, 1980’den itibaren)' },
          { id: 'ra', t: 'R.A. (çıkış parafı, 1995’ten itibaren)' },
          { id: 'se', t: 'S.E. (çıkış parafı, 2010’dan itibaren)' },
          { id: 'sa', t: 'Ş. Ayhan (teslim eden, 1980’e kadar)' },
          { id: 'hk', t: 'H. Kalın (teslim eden, 1980’den beri)' }
        ],
        sag: [
          { id: 'turgut', t: 'Turgut Bal, Şube Müdür Vekili' },
          { id: 'tahsin', t: 'Tahsin Bal, Komiser Yardımcısı' },
          { id: 'rauf', t: 'Rauf Ateşli, komiser; emekli danışman' },
          { id: 'sinan', t: 'Sinan Erol, komiser' },
          { id: 'ayhan', t: 'Şükrü Ayhan, arşiv memuru' },
          { id: 'hayri', t: 'Hayri Kalın, arşiv memuru' },
          { id: 'muz', t: 'Müzeyyen Öz, arşiv şefi' }
        ],
        dogru: { tb: 'turgut', ra: 'rauf', se: 'sinan', sa: 'ayhan', hk: 'hayri' },
        acar: ['b8-devir'],
        basari: 'Paraflar bağlandı: 1980’de Tahsin Bal henüz polis bile değildi; T.B. Turgut Bal, R.A. Rauf Ateşli, S.E. Sinan Erol. 2022 devir sayımı dosyaya girdi.'
      },
      {
        id: 'b8-devir', grup: 'Kayıtlar', tur: 'tablo', ad: '2022 dijitale geçiş: devir sayımı', kilitli: true,
        aciklama: 'Arşiv dijitale geçerken bütün çıkış-iade defterleri sayıldı. Çıkış parafına göre işlem sayısı ve çıkış ile iade arasında doksan günü aşanlar.',
        sutunlar: ['Paraf', 'Çıkış işlemi', 'Doksan günü aşan', 'Not'],
        satirlar: [
          ['T.B.', '212', '187', '1980-1994 çıkışları; iadede sayfa eksiği sık. Sayım 1994 sonuna kadarki çıkışları kapsar; sonrası sayıma alınmadı.'],
          ['R.A.', '196', '171', '1995-2008 çıkışları; aynı örüntü.'],
          ['S.E.', '64', '53', '2010-2022 çıkışları; aynı örüntü.'],
          ['Diğer paraflar (toplam)', '1.940', '6', 'Olağan incelemeler.']
        ]
      },
      {
        id: 'b8-izgara', grup: 'Pano dökümü', tur: 'bulmaca', tip: 'izgara', ad: 'Üç gömücü, üç yol', kilitli: true,
        aciklama: 'Her gömücünün dosyaları arşivden hangi yolla çıkardığını bul. Her satıra tek yol düşer; bir yol hiç kullanılmamıştır. İpuçları ifade ve kayıtlardan.',
        satirlar: ['Turgut Bal', 'Rauf Ateşli', 'Sinan Erol'],
        sutunlar: ['Şube müdürlüğü yetkisiyle, doğrudan', 'Emekli danışman olarak, kartla', 'Soruşturma yetkisiyle, talep formuyla', 'Arşiv memuru olarak, rafta'],
        ipuclari: [
          'Kadrosu 1998’de sona eren kişi, ondan sonra da çıkış yapmıştır; bunu hiçbir kadro yetkisiyle yapamazdı.',
          'Kartı hiç olmayan tek kişi, arşiv memuruna yazılı talimatı kendi imzasıyla verirdi.',
          '2009’dan sonra çıkış yapan kişi, her işlemde bir soruşturma gerekçesi yazdırmıştır.',
          'Arşiv memurlarından hiçbiri herhangi bir çıkış parafının sahibi değildir.'
        ],
        dogru: { 'Turgut Bal': 'Şube müdürlüğü yetkisiyle, doğrudan', 'Rauf Ateşli': 'Emekli danışman olarak, kartla', 'Sinan Erol': 'Soruşturma yetkisiyle, talep formuyla' },
        acar: ['b8-kriminal'],
        basari: 'Üç yol belli oldu: müdürlük yetkisi, emekli kartı, soruşturma formu. Dördüncü yol, arşiv memurunun kendi eliyle çıkarması, hiçbirine ait değil. Kriminal laboratuvarın yaprak incelemesi dosyaya girdi.'
      },
      {
        id: 'b8-kriminal', grup: 'Kayıtlar', tur: 'rapor', ad: 'Kriminal laboratuvar raporu: kuru yapraklar', kilitli: true,
        alanlar: [['Tarih', '26 Nisan 2026'], ['Hazırlayan', 'Emniyet Kriminal Laboratuvarı, Dr. Ayten Korkmaz'], ['Konu', 'Dosyalardan çıkan on üç kuru yaprağın incelenmesi']],
        metin: [
          'İncelenen kurumuş yaprakların hiçbirinde, çıkarılan sayfaların zımba deliklerine ait mürekkep ya da toz izi yoktur. Yapraklar, sayfalar çıkarıldıktan haftalar ya da aylar sonra konmuştur.',
          'Yaprakların on üçü de aynı usulle (baskı altında, düzleştirilerek) kurutulmuştur ve kurutma yaşları otuz iki ile otuz beş yıl arasındadır; dosyaya konma tarihlerinden çok daha eskidir. Hepsi 1994 Mayıs’ından önce kurutulmuş çiçeklere uyar.',
          'Yaprağı koyan elin dosyayı çıkaran elle aynı kişi olduğuna dair bir bulgu yoktur: yaprak yerleştirilirken dosyanın çıkış parafıyla ilgili hiçbir iz bulunmamıştır.'
        ]
      },
      {
        id: 'b8-defter', grup: 'Kayıtlar', tur: 'tablo', ad: 'Müzeyyen Öz’ün eksik sayfa defteri (1998-2012)', kilitli: true,
        aciklama: 'Müzeyyen Öz’ün kendi tuttuğu defter. “İade sayımı”: dosya arşive döndüğünde yapılan sayım; “sonraki sayım”: aylar sonra, haftalık raf sayımında.',
        sutunlar: ['Dosya', 'İade sayımı', 'Sonraki sayım', 'Not'],
        satirlar: [
          ['1998/0606 (Ayna Odası)', 'Mart 2000: bir sayfa eksik; yerinde bir şey yok', 'Eylül 2000: aynı yerde kuru bir yaprak', 'Çıkış paraf: R.A.'],
          ['1995/0919 (İkizler)', 'Mart 2002: bir sayfa eksik; yerinde bir şey yok', 'Ağustos 2002: yerinde kuru yaprak', 'Çıkış paraf: R.A.'],
          ['2000/0118 (Sorgucuyu Okumak)', 'Eylül 2003: bir sayfa eksik', 'Mart 2004: yerinde kuru yaprak', 'Çıkış paraf: R.A.'],
          ['1992/0217 (Görünmez Adam)', 'Mart 2004: bir sayfa eksik; yerinde bir şey yok', 'Eylül 2004: yerinde kuru yaprak', 'Çıkış paraf: R.A.'],
          ['2005/0321 (Yardımsever Tanık)', 'Haziran 2006: bir sayfa eksik', 'Aralık 2006: yerinde kuru yaprak', 'Çıkış paraf: R.A.'],
          ['2008/0715 (Pastırma Deposu)', 'Eylül 2010: bir sayfa eksik', 'Mart 2011: yerinde kuru yaprak', 'Çıkış paraf: S.E.']
        ]
      },
      {
        id: 'b8-rauf1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Rauf Ateşli', kisi: 'Rauf',
        satirlar: [
          { k: 'C', id: 'ra1a', t: '1998’de emekli oldum; ondan sonra arşive ayağımı basmadım.' },
          { k: 'C', id: 'ra1b', t: 'Dosya gömmek mi? Bu bir iftiradır. Ben otuz yıl kanuna hizmet ettim, kimseden bir kuruş almadım.' },
          { k: 'C', id: 'ra1c', t: 'Huzurevinde yaşıyorum, kalp ilacı alıyorum. Dosyalarla işim bitti, kimseyle de görüşmem.' },
          { k: 'G', t: 'Bastonunu iki elle tutuyor.' }
        ]
      },
      {
        id: 'b8-sinan1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Sinan Erol', kisi: 'Sinan',
        satirlar: [
          { k: 'C', id: 'sn1a', t: '2009’dan 2022’ye kadar arşivden tek bir dosya çıkardım; o da aynı hafta iade edildi.' },
          { k: 'C', id: 'sn1b', t: 'Rauf Ateşli’yi 2009’dan önce tanımazdım; onunla hiç çalışmadım.' },
          { k: 'C', id: 'sn1c', t: 'Gömülen dosya diye bir şey bilmem; arşivde kâğıt kaybolur, bu eskiden beri böyledir.' },
          { k: 'G', t: 'Kravatını düzeltiyor.' }
        ]
      },
      {
        id: 'b8-muz1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Müzeyyen Öz (1)', kisi: 'Müzeyyen',
        satirlar: [
          { k: 'C', id: 'mu1a', t: 'Ben şefken arşive kartsız, imzasız, haberimiz olmadan kimse girmezdi; Rauf Bey 1998’den sonra bir daha gelmedi.' },
          { k: 'C', id: 'mu1b', t: 'Eksik sayfa her arşivcinin bildiği şeydir: nem, böcek, zaman. Ben şefken bir gömme ağı olduğuna dair elimde kanıt yoktu.' },
          { k: 'C', id: 'mu1c', t: 'Rauf Ateşli, Turgut Bey’in adamıydı; ben ne birinin ne ötekinin tarafında oldum.' },
          { k: 'G', t: 'Çantasını dizinin üstünde sıkıca tutuyor.' }
        ]
      },
      {
        id: 'b8-muz2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Müzeyyen Öz (2)', kisi: 'Müzeyyen', kilitli: true,
        satirlar: [
          { k: 'C', id: 'mu2a', t: 'Rauf Bey’in danışman kartını ben verdirdim; Şube Müdürü imzalamıştı. Haftada iki gün gelir, dosyaları kendi elleriyle çıkarırdı; ben refakat eder, çıkış defterine “inceleme” diye yazdırırdım.' },
          { k: 'C', id: 'mu2b', t: 'Gözlerimi kapattım. Şube Müdürü’ne itiraz edemezdim; evde hasta annem vardı, işimi kaybedemezdim. Para aldığımı kimse söyleyemez, almadım.' },
          { k: 'C', id: 'mu2c', t: 'Her iade sayımında eksik sayfayı defterime yazdım; aylar sonra yerinde bir yaprak bulduğumda o dosyayı yeniden saydım. Yaprağı kimin koyduğunu hâlâ bilmiyorum.' }
        ]
      },
      {
        id: 'b8-hayri1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Hayri Kalın', kisi: 'Hayri',
        satirlar: [
          { k: 'C', id: 'hy1a', t: 'Çıkış ve iade işlemlerinin “teslim eden” sütununu 1980’den beri ben doldururum; hangi polisin ne zaman aldığını yazarım, kimseyi yargılamam.' },
          { k: 'C', id: 'hy1b', t: 'Eksik sayfa görürsem Müzeyyen Hanım’a söylerdim; o yazardı.' },
          { k: 'C', id: 'hy1c', t: 'Rauf Bey danışman olduğu yıllarda haftada iki gün gelir, çayını sade içerdi.' },
          { k: 'G', t: 'Sol elindeki beyaz pamuk eldivenle kartlara dokunmadan bakıyor.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'b8-c1', ifade: 'ra1a', kanit: 'b8-giris', satir: ['r0', 'r1', 'r2'], acar: ['b8-izgara'], sonuc: 'Rauf 1998’den sonra arşive ayağını basmadığını söylemişti; danışman kartı defterine göre 1999’dan 2008’e kadar arşive haftada iki gün girmiş. Savcılık, dosyaların hangi yollarla çıkarıldığının haritasını istedi.' },
      { id: 'b8-c2', ifade: 'mu1a', kanit: 'b8-giris', satir: 'r0', acar: ['b8-muz2', 'b8-defter'], sonuc: 'Müzeyyen şefken arşive kimsenin kartsız girmediğini, Rauf’un 1998’den sonra gelmediğini söylemişti; defterde Rauf’un kartıyla girişine “M. Öz” refakat etmiş. Müzeyyen yeniden ifade verdi, defterini getirdi.' },
      { id: 'b8-c3', ifade: 'sn1a', kanit: 'b8-devir', satir: 'r2', acar: [], sonuc: 'Sinan 2009-2022 arasında arşivden tek dosya çıkardığını söylemişti; devir sayımı S.E. parafıyla altmış dört çıkış işlemi gösteriyor, elli üçü doksan günü aşmış.' },
      { id: 'b8-c4', ifade: 'sn1b', kanit: 'b8-giris', satir: 'r2', acar: [], sonuc: 'Sinan Rauf Ateşli’yi 2009’dan önce tanımadığını söylemişti; 2004 satırında Rauf’un yanında “dosya takip memuru S. Erol” refakatçi olarak yazılı.' }
    ],
    rapor: {
      sorular: [
        {
          id: 'donem1', soru: 'T.B. parafıyla anılan dönemde (1980-1994) gömme ağını kim yürüttü?',
          secenekler: [
            { id: 'turgut', t: 'Şube Müdür V. Turgut Bal; paraf onundu ve kadrosu dosyaları doğrudan çıkarmaya yetiyordu.' },
            { id: 'tahsin', t: 'Kom. Yrd. Tahsin Bal; baba ile aynı baş harfleri kullanıp çıkışları kendi adına yapıyordu.' },
            { id: 'rauf', t: 'Kom. R. Ateşli; Turgut Bal’ın adıyla çalışan yardımcısı gibi davranıyordu.' },
            { id: 'ayhan', t: 'Arşiv memuru Ş. Ayhan; çıkışları kendi elinden yapıp paraf yerine başkasının adını yazıyordu.' }
          ],
          dogru: 'turgut',
          ret: 'Savcı: “T.B. 1980’de kartlarda görünüyor. Tahsin Bal o yıl kaç yaşında, nerede görevli? Personel tablosuna ve paraf eşleştirmesine bakın.”'
        },
        {
          id: 'donem2', soru: 'R.A. parafıyla anılan dönemde (1995-2008) ağı kim yürüttü?',
          secenekler: [
            { id: 'rauf', t: 'Kom. R. Ateşli; emekli olduğu hâlde danışman kartıyla arşive girip dosyaları çıkardı.' },
            { id: 'sinan', t: 'Kom. Yrd. S. Erol; Rauf’un adını kullanarak çıkış parafı attı.' },
            { id: 'muz', t: 'Arşiv şefi M. Öz; şeflik yetkisiyle dosyaları kendi eliyle çıkardı.' },
            { id: 'tahsin', t: 'Kom. Yrd. Tahsin Bal; babasının ölümünden sonra ağı devralmıştı.' }
          ],
          dogru: 'rauf',
          ret: 'Savcı: “Kadrosu 1998’de biten bir adam 2003’te nasıl paraf atıyor? Danışman kartı defterine bakın.”'
        },
        {
          id: 'katil', soru: 'S.E. parafıyla anılan dönemde (2010-2022) ağı kim yürüttü?',
          secenekler: [
            { id: 'sinan-erol', t: 'Kom. S. Erol; soruşturma yetkisiyle talep formu doldurarak dosyaları çıkardı.' },
            { id: 'bal', t: 'Kom. Tahsin Bal; Sinan Erol’un adıyla çıkışları yönlendirdi.' },
            { id: 'muzeyyen', t: 'Müzeyyen Öz; gönüllü sıfatıyla, S.E. parafını kendi başına taklit etti.' },
            { id: 'hayri', t: 'Arşiv memuru H. Kalın; teslim eden olarak her işlemin parçasıydı ve çıkışları kendisi yaptı.' }
          ],
          dogru: 'sinan-erol',
          ret: 'Savcı: “S.E. işlemlerinin sayısı kaç, kimin parafı? Dosya çıkarma yetkisi kimde? Devir sayımına bir daha bakın.”'
        },
        {
          id: 'yaprak', soru: 'Kuru karanfil yapraklarını koyan, gömücülerden biri midir?',
          secenekler: [
            { id: 'izleyen', t: 'Hayır; yapraklar sayfalar çıktıktan haftalar sonra, gömenleri izleyen biri tarafından konmuş.' },
            { id: 'imza', t: 'Evet; sayfayı çıkaran el, kendi imzası olsun diye yaprağı aynı gün yerine bırakıyordu.' },
            { id: 'toplu', t: 'Evet; gömenlerden biri yaprakları dönemin sonunda toplu olarak dosyalara yerleştirdi.' },
            { id: 'nem', t: 'Hayır; yapraklar nemden ve böcekten oluşmuş kuruntulardır, hiç kimse bir şey koymadı.' }
          ],
          dogru: 'izleyen',
          ret: 'Savcı: “Yapraklar sayfa çıkarıldığı gün mü, sonra mı konmuş? Kriminal rapor ile Müzeyyen Öz’ün iade sayımı ve sonraki sayım sütunlarını yan yana okuyun.”'
        }
      ],
      kanit: {
        anahtar: ['b8-devir', 'b8-kriminal', 'b8-defter', 'b8-muz2', 'b8-giris', 'b8-gorev', 'b8-pano', 'b8-eslestir', 'b8-izgara'],
        agirlar: ['b8-devir', 'b8-kriminal', 'b8-defter', 'b8-muz2', 'b8-giris'],
        agir: 2
      },
      ekSorular: [
        {
          soru: 'Müzeyyen Öz Rauf Ateşli’nin arşive girmesine neden göz yummuştu?',
          secenekler: [
            { id: 'korku', t: 'Kartı Şube Müdürü imzalamıştı; itiraz edemedi, işini ve hasta annesinin bakımını kaybetmekten korktu.' },
            { id: 'para', t: 'Her ay Rauf’tan bir zarf aldı.' },
            { id: 'dost', t: 'Rauf Ateşli onun yakın arkadaşıydı.' },
            { id: 'bilmez', t: 'Rauf’un ne yaptığından haberi yoktu.' }
          ],
          dogru: 'korku'
        },
        {
          soru: 'T.B. parafı neden Tahsin Bal’a bağlanmadı?',
          secenekler: [
            { id: 'yas', t: '1980 tarihli kartlarda da T.B. var; Tahsin Bal o yıllarda polis bile değildi (1984’te kolejden mezun oldu).' },
            { id: 'hat', t: 'Tahsin Bal’ın el yazısı kartlardaki parafa benzemiyordu.' },
            { id: 'baba', t: 'Savcılık babasının adını korumak istedi.' },
            { id: 'imza', t: 'Tahsin Bal’ın parafı resmî olarak tanımlanmıştı.' }
          ],
          dogru: 'yas'
        },
        {
          soru: 'Kriminal rapor yaprakların yaşı hakkında ne diyor?',
          secenekler: [
            { id: 'eski', t: 'Yaprakların kurutulma yaşı otuz iki ile otuz beş yıl arası; dosyaya konma tarihlerinden çok eski.' },
            { id: 'taze', t: 'Yapraklar dosyaya konmadan birkaç hafta önce kurutulmuş.' },
            { id: 'farkli', t: 'Her yaprak farklı bir yöntemle, farklı yılda kurutulmuş.' },
            { id: 'bilinmez', t: 'Yaş tayini yapılamamış.' }
          ],
          dogru: 'eski'
        }
      ]
    },
    itiraf: [
      'Dosya 28 Nisan’da kapandı. Panodaki kartlardan ve arşiv kayıtlarından üç dönem çıktı: 1980’den 1994’e Şube Müdür V. Turgut Bal (T.B.), 1995’ten 2008’e Kom. Rauf Ateşli (R.A.; 1999’dan sonra emekli danışman olarak), 2010’dan 2022’ye Kom. Sinan Erol (S.E.). Üçü de dosyaları çıkarıp aylar sonra iade etmiş; sayfalar bu aralıkta kaybolmuş.',
      'Rauf Ateşli (74) kartlı giriş kaydı karşısında danışman olduğunu kabul etti; gömme ya da para konusunda tek kelime etmedi, ifadesini yazılı vermeyi reddetti. Sinan Erol (48) altmış dört çıkış işlemini “olağan inceleme” diye niteledi. Müzeyyen Öz (72) Rauf’un kartına refakat ettiğini, göz yumduğunu anlattı.',
      'Kriminal rapor ayrıca şunu söylüyor: kuru yapraklar sayfalar çıkarıldıktan haftalar ya da aylar sonra, kimse bakmazken konmuş; hepsi aynı usulle, otuz iki otuz beş yıl önce kurutulmuş. Gömenlerin yaprak bırakmak için bir nedeni yok; onları izleyen, hangi dosyaya ne zaman ne olduğunu bilen biri var.',
      'Her zimmet kartında, her dönemde, “teslim eden” sütununda aynı imza: H. Kalın. Arşiv memuru; kayıtları o tutar. Doğal.',
      'Akşam masanda daktiloyla yazılmış bir kâğıt vardı: “Üç dönemi saydın, üç ismi buldun. O üç dönemin kayıtlarını kim tuttu, sormadın; sorulmaz, dogal sayılır.”'
    ]
  });

  // ---- sorgu profilleri ----
  var B8 = {
    paraf: ['paraf', 'imza', 'kart', 'zimmet', 'teslim', 'cikis', 'iade', 'baş harf', 'bas harf'],
    gomme: ['gom', 'gomme', 'gomucu', 'gomulen', 'dosya gom', 'sayfa cik', 'eksik sayfa', 'kayip sayfa', 'ag', 'rusvet', 'para'],
    yaprak: ['yaprak', 'karanfil', 'kuru', 'cicek', 'isaret', 'kim koydu', 'kim koyuyor'],
    danisman: ['danisman', 'giris kart', 'karti', 'kartla', 'ziyaretci', 'refakat', 'emekli', '1998', '1999'],
    turgut: ['turgut', 'sube mudur', 'mudur', 'baba'],
    tahsin: ['tahsin', 'bal', 'komiser bal', 'amir'],
    rauf: ['rauf', 'atesli'],
    sinan: ['sinan', 'erol'],
    muz: ['muzeyyen', 'arsiv sefi', 'sef'],
    hayri: ['hayri', 'kalin', 'memur', 'teslim eden'],
    kriminal: ['kriminal', 'laboratuvar', 'rapor', 'inceleme'],
    devir: ['devir', 'sayim', 'dijital', '2022', 'islem sayi'],
    savci: ['savci', 'aral', 'ifade', 'sorgu'],
    nur: ['nur', 'gazeteci', 'podcast', 'faili']
  };
  var B8_KONU = 'paraflar, dönemler, danışman kartı, devir sayımı, eksik sayfa, kuru yaprak';
  var SERBEST8 = ['Bunu bilmiyorum.', 'O konuda söyleyeceğim bir şey yok.', 'Anlamadım. Başka türlü sorar mısınız?'];

  S.ornekEkle('ana-08', {
    _: [
      { baslik: 'Paraflar', sorular: ['T.B. kimin parafı olabilir?', 'Hangi dönemde kim dosya çıkarıyordu?', { q: 'Teslim eden sütunundaki imza ne anlatıyor?', gerek: { belge: 'b8-pano' } }] },
      { baslik: 'Yapraklar', sorular: ['Kuru yaprağı kim koyuyor olabilir?', 'Sayfa kaybolunca arşivde ne yapılır?', { q: 'Yaprak sayfa çıkarıldığında mı konmuş?', gerek: { belge: 'b8-kriminal' } }] }
    ],
    'ana8-rauf': [{ baslik: 'Rauf', sorular: ['Emekli olduktan sonra ne yaptın?', 'Turgut Bal’la ilişkin nasıldı?', { q: 'Danışman kartı ne işe yarıyordu?', gerek: { belge: 'b8-giris' } }] }],
    'sinan-erol': [{ baslik: 'Sinan', sorular: ['Rauf Ateşli’yi nasıl tanıdın?', 'Arşivden dosya nasıl çıkarılır?', { q: 'S.E. işlemleri senin mi?', gerek: { belge: 'b8-devir' } }] }],
    muzeyyen: [{ baslik: 'Müzeyyen', sorular: ['Şefken kimin girişine izin verdin?', 'Eksik sayfaları nasıl kaydederdin?', { q: 'Defterindeki “sonraki sayım” sütunu ne anlatıyor?', gerek: { celiski: 'b8-c2' } }] }],
    hayri: [{ baslik: 'Hayri', sorular: ['Teslim eden sütununu nasıl doldurursun?', 'Kartları kim saklar?', { q: 'Rauf Bey arşive nasıl girerdi?', gerek: { belge: 'b8-giris' } }] }]
  });

  S.ekle('ana-08/ana8-rauf', {
    ad: 'Rauf', konuAdlari: B8_KONU, serbest: ['Hatırlamıyorum.', 'Yaşlandım, bunları karıştırırım.', 'Anlamadım, bir daha söyler misin?'],
    agirlar: ['b8-giris', 'b8-devir', 'b8-kriminal', 'b8-muz2', 'b8-defter'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Rauf Ateşli. Yetmiş dört yaşındayım, emekli komiserim. Florya’da bir huzurevinde kalıyorum.' },
      { id: 'aksam', k: k(K.aksam, ['bugun', 'bu aralar', 'huzurevi', 'nerede kal']), c: 'Huzurevinde, odamda. Akşam yedi buçukta yemek, dokuzda ilaç, onda yatış. Hemşire ilaç verirken kapıyı kilitlemez; alışmışım.' },
      {
        id: 'danisman', w: 2, k: B8.danisman, ifade: function (x) { return (x.goster('b8-giris') || x.celiski('b8-c1')) ? null : { id: 'ra1a', t: '1998’de emekli oldum; ondan sonra arşive ayağımı basmadım.' }; },
        c: function (x) {
          if (x.goster('b8-giris') || x.celiski('b8-c1')) return 'Danışman kartım vardı, doğru. Emekli Emniyet Mensupları Derneği’nin arşiv danışmanı olarak haftada iki gün giderdim; eski dosyalara bakmak için. [Gözlem: Bastonunu sıkıyor.]';
          return '1998’de emekli oldum; ondan sonra arşive ayağımı basmadım.';
        }
      },
      {
        id: 'gomme', w: 1.6, k: B8.gomme, ifade: { id: 'ra1b', t: 'Dosya gömmek bir iftiradır. Ben otuz yıl kanuna hizmet ettim, kimseden bir kuruş almadım.' },
        c: function (x) { return x.agir() >= 3 ? 'Ben bir şey yazmam, imzalamam. Kâğıt tutulur, kâğıt hesap sorar. Kendi payıma bana bu kadarı yeter. [Gözlem: Gözlerini kapatıyor.]' : 'Dosya gömmek bir iftiradır. Ben otuz yıl kanuna hizmet ettim, kimseden bir kuruş almadım.'; }
      },
      { id: 'parafi', w: 1.6, k: B8.paraf, c: function (x) { return x.goster('b8-pano') ? 'R.A. benim baş harflerim; ama on binlerce insan R.A.’dır. İyi mi, kötü mü, hangi yıl, kim yazmış, bunu kâğıttan değil bir tanıktan sorun.' : 'Paraf mı? Her komiserin bir parafı olur.'; } },
      { id: 'turgut', w: 1.4, k: B8.turgut, c: function (x) { return x.goster('b8-gorev') ? 'Turgut Bal benim amirimdi. 1995’te öldü. Mezarına çiçek götürürüm; yanlış bir şey yapmış olsa bile ölüye hesap sorulmaz.' : 'Turgut Bey benim amirimdi, rahmetli.'; } },
      { id: 'tahsin', w: 1.4, k: B8.tahsin, c: 'Tahsin Bal Turgut’un oğlu; çalışkan, hırslı, ama babasının gölgesinde. Yıllarca terfi alamadı.' },
      { id: 'sinan', w: 1.4, k: B8.sinan, c: function (x) { return (x.goster('b8-giris') || x.celiski('b8-c4')) ? 'Sinan’ı yetiştirdim. Danışmanlık bürosunda bana yardım ederdi; zeki, çabuk öğrenen bir çocuktu. Çıraklığını biliyorum.' : 'Sinan Erol? Tanırım; genç bir komiser.'; } },
      { id: 'muz', w: 1.4, k: B8.muz, c: function (x) { return x.celiski('b8-c2') ? 'Müzeyyen Hanım bana kapıyı açardı, çay ikram ederdi. Ona kimse kötü söz söylemesin; yalnızca emirleri yerine getirdi.' : 'Müzeyyen Hanım arşivin sorumlusuydu, iyi hatırlarım.'; } },
      { id: 'hayri', w: 1.4, k: B8.hayri, c: 'Hayri, o sessiz arşivci. Çayımı sade ister miydi, sade verirdi. Konuşmaz, kâğıtları kaldırır.' },
      { id: 'yaprak', k: B8.yaprak, c: function (x) { return x.goster('b8-kriminal') ? 'Kuru yaprak mı? Dosyalar arası nem kokusu, çiçek kurutması, çocuk işi. Kimin işi olduğunu sormayın bana; ben o dosyalara yaprak koymak için gelmedim.' : 'Kuru yaprak? Çiçek tutan kadınlar kitap arasına çiçek koyar; ben böyle şeylere bakmam.'; } },
      { id: 'kriminal', k: B8.kriminal, c: 'Kriminal rapor, kriminal rapor... Laboratuvar bir şey bulur, bulmak istediğini. Bunu otuz yıl gördüm.' },
      { id: 'devir', k: B8.devir, c: function (x) { return x.goster('b8-devir') ? 'Dijitale geçişte sayılmış demek. Sayıların dilini bilirim: sayı kâğıt değildir, kimseyi mahkûm etmez.' : 'Dijitale geçiş benden sonraydı; ben defterlerle çalıştım.'; } },
      { id: 'kristal', k: ['kristal', 'pasaj', '1994', 'yangin', 'kontak', 'firdevs', 'nazmi'], c: 'Kristal Pasajı’nı hatırlarım. Kontak dediler; kontaktı. Turgut Bey’in kararıydı, ben incelemedim.' },
      { id: 'karanfil', k: ['karanfil', 'seri', 'cinayet', 'vedat', 'karaca', 'ayvaz', 'gazete'], c: 'Karanfil katili mi? Gazete uyduruyor. Ölenlere bakıyorum: Vedat Karaca, Selçuk Ayvaz... Ben bu yaşta gazeteleri okuyup sinirlenmem.' },
      { id: 'ilac', k: ['ilac', 'hastalik', 'saglik', 'sagligin', 'kalp', 'hemsire', 'huzurevi', 'yatak', 'doktor'], c: 'Kalbim zayıf; üç ilacım var. Akşamları hemşire getirir, sabah bakıcı. Huzurevi sakin, kimse ziyaret etmez.' },
      { id: 'ziyaret', k: ['ziyaret', 'ziyaretci', 'gelen', 'goren', 'aile', 'yegen', 'ogul', 'cocuk'], c: 'Ziyaretçi? Bir yeğenim var, ayda bir uğrar. Oğlum yok, evlilikte çocuğumuz olmadı.' },
      { id: 'savci', k: B8.savci, c: 'Savcı Hanım nazik konuşuyor; yazdıklarını okuyunca kızıyorum. Avukatımı arayacağım.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Eski bir komiserin sezgisiyle derim: yaprağı koyan kendini belli etmek isteyen biri; belli etmek istemeyen gömer. İkisi aynı kişi olmaz.' },
      {
        id: 'katil', k: k(K.katil, ['sen mi gomdun', 'sen gomdun', 'itiraf', 'rusvet aldin']), c: function (x) {
          return itiraf(x, 3, [
            'Danışmanlığım dışında bir işim yok. Kartım vardı, dosyalara bakardım; bunun adı gömmek değil. [Gözlem: Gözlerini kaçırıyor.]',
            'Bir şeyi yazmam. Beni yazdırmak için bir hemşire bile getirseniz yazmam. [Gözlem: Bastonunu yere vuruyor.]',
            'Avukatımı arayacağım. Kâğıda hiçbir şey dökmeyeceğim. Bu yaşta bunu bana yapmayın. [Gözlem: Başı titriyor.]'
          ], 'Beni mi suçluyorsunuz? Kanıt getirin.');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Danışman olduğumu saklamıştım. Başka bir şey saklamadım.' : 'Yalan söylemem.'; } }
    ],
    devam: { aksam: true, danisman: true, gomme: true, katil: true },
    belge: {
      'b8-giris': 'Danışman defteri. [Gözlem: Gözlüğünü takıyor, satırları yavaşça okuyor.] Benim adım. Evet.',
      'b8-devir': 'Sayı sayı sayılmış. Bir sayı kimseyi suçlamaz.',
      'b8-kriminal': 'Kriminal rapor. [Gözlem: Kâğıdı yarı yoldan geri veriyor.] Bunu bana okutmayın.',
      'b8-pano': 'Baş harfler. Baş harfi olan çok insan var.',
      'b8-gorev': 'Personel dairesi doğru yazmış.',
      'b8-muz2': 'Müzeyyen Hanım’ı yalnız bırakın; o masumdur.',
      'b8-defter': 'Hanımın defteri. Kimse okumaz sanmıştım.',
      _: 'Bu belgeyi görmedim.'
    }
  });

  S.ekle('ana-08/sinan-erol', {
    ad: 'Sinan', konuAdlari: B8_KONU, serbest: SERBEST8,
    agirlar: ['b8-devir', 'b8-giris', 'b8-pano', 'b8-defter', 'b8-eslestir'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Sinan Erol. Kırk sekiz yaşında bir komiserim; şu an hırsızlık dosyası yüzünden görevden el çektirilmiş durumdayım.' },
      { id: 'aksam', k: k(K.aksam, ['bu aralar', 'bugun', 'kimlerle', 'su an', 'simdi ne']), c: 'Evdeyim, avukatımla görüşüyorum. İki haftadır komiserlik de yok. Beni hırsızlıktan yargılıyorlar, şimdi de gömücü mü yapacaksınız?' },
      {
        id: 'dosya', w: 2, k: k(B8.gomme, ['arsivden dosya', 'dosya cikar', 'kac dosya', 'cikis', 'talep']), ifade: function (x) { return (x.goster('b8-devir') || x.celiski('b8-c3')) ? null : { id: 'sn1a', t: '2009’dan 2022’ye kadar arşivden tek bir dosya çıkardım; o da aynı hafta iade edildi.' }; },
        c: function (x) {
          if (x.goster('b8-devir') || x.celiski('b8-c3')) return 'Altmış dört işlem, evet. Soruşturma masasındayım Savcı Hanım; dosya çıkarmak benim işim, kimse bunu gömmek diye adlandırmaz. [Gözlem: Kravatını gevşetiyor.]';
          return 'Arşivden tek bir dosya çıkardım 2009’dan beri; o da aynı hafta iade edildi.';
        }
      },
      {
        id: 'rauf', w: 1.6, k: B8.rauf, ifade: function (x) { return (x.goster('b8-giris') || x.celiski('b8-c4')) ? null : { id: 'sn1b', t: 'Rauf Ateşli’yi 2009’dan önce tanımazdım; onunla hiç çalışmadım.' }; },
        c: function (x) {
          if (x.goster('b8-giris') || x.celiski('b8-c4')) return 'Danışmanlık bürosunda ona yardım ettim, 2001’den 2008’e. Dosya takip memuruydum; evrak taşırdım. Bunu söylemedim çünkü bugün söylemek sana yarar. [Gözlem: Saatine bakıyor.]';
          return 'Rauf Ateşli’yi 2009’dan önce tanımazdım. Onunla hiç çalışmadım.';
        }
      },
      { id: 'gomme', w: 1.4, k: ['gomme', 'gomucu', 'gomulen', 'ag', 'sayfa cik', 'kayip sayfa', 'eksik sayfa', 'rusvet'], ifade: { id: 'sn1c', t: 'Gömülen dosya diye bir şey bilmem; arşivde kâğıt kaybolur, bu eskiden beri böyledir.' }, c: function (x) { return x.agir() >= 3 ? 'Kâğıt kaybolur, bunu bilirsiniz. Ben bir ağ kurmadım; Rauf Bey’den devraldığım düzen vardı. Kimin kimi gömdüğünü sormayın, bu dosya bir yerde ölü. [Gözlem: Boynunu ovuşturuyor.]' : 'Gömülen dosya diye bir şey bilmem. Arşivde kâğıt kaybolur, bu eskiden beri böyledir.'; } },
      { id: 'parafi', w: 1.6, k: B8.paraf, c: function (x) { return x.goster('b8-eslestir') || x.goster('b8-pano') ? 'S.E. benim baş harflerim, çok insanın baş harfi bunlar. Sayı yok yazıyor, kim yazmış belli değil. [Gözlem: Kâğıdı itiyor.]' : 'Paraf mı? Komiserlik parafı herkesin.'; } },
      { id: 'devir', k: B8.devir, c: function (x) { return x.goster('b8-devir') ? 'Devir sayımı. Altmış dört çıkışı kâğıttan okuyorsunuz; iadeleri de okuyun, hepsi iade edilmiş.' : 'Dijitale geçişte ben yoktum; o iş arşivin.'; } },
      { id: 'turgut', k: B8.turgut, c: 'Turgut Bal’ı ben tanımadım; 1995’te öldü, ben o zaman on yedi yaşındaydım.' },
      { id: 'tahsin', w: 1.4, k: B8.tahsin, c: 'Komiser Bal’ın yardımcısıyım. Görevden uzaklaştırıldığını biliyorsunuz. Ona yardım etmek isterdim; babasının adı yüzünden hep hedef.' },
      { id: 'muz', w: 1.4, k: B8.muz, c: 'Müzeyyen Hanım benim zamanımda şefti; sert, titiz. Rauf Bey’e hep iyi davranırdı.' },
      { id: 'hayri', w: 1.4, k: B8.hayri, c: function (x) { return x.goster('b8-pano') ? 'Hayri Efendi kayıtları tutar; kartlardaki imza onun. Başkasına o kadar bakmazdım; ama bazen bana öyle bakar ki... sessiz adamdır.' : 'Hayri Efendi çayı iyi demler, kayıtları iyi tutar.'; } },
      { id: 'yaprak', k: B8.yaprak, c: function (x) { return x.goster('b8-kriminal') ? 'Yaprak mı? Bir kâğıt, bir yaprak, sayfa çıkınca bırakılan. Bu iş benim değil. İşin ilginç yanı: kimse bırakmasa da olurdu.' : 'Kuru yaprak, çiçek? Ben bunları sormadım.'; } },
      { id: 'kriminal', k: B8.kriminal, c: 'Kriminal rapor, ne diyor? Yaprağı koyan başka biri mi? Beni gömücü yapıp yaprağı da onun üstüne atmayın.' },
      { id: 'giris', k: B8.danisman, c: function (x) { return x.goster('b8-giris') ? 'Danışman kartı defteri. Rauf Bey’in kartı, evet. 2004’te benim adım yazıyor; ben o dönemde onun yanındaydım.' : 'Danışmanlık sona erdi 2008’de, o kadar.'; } },
      { id: 'hirsizlik', k: ['hirsiz', 'karakoy', 'nur', 'faili', 'studyo', 'disk', 'kuyumcu'], c: 'Karaköy dosyası avukatımda. Burada bunu konuşmayacağım.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Ağ derseniz, Rauf Ateşli; Turgut Bal’dan devralan o. Ben yalnız devraldım. Bu da kendime karşı yazılmış bir cümle olmasın.' },
      {
        id: 'katil', k: k(K.katil, ['sen mi gomdun', 'sen gomdun', 'itiraf', 'rusvet aldin']), c: function (x) {
          return itiraf(x, 3, [
            'Ben bir ağ yürütmedim. Bir düzen devraldım, düzen de suçsuz değil. [Gözlem: Gözlerini kaçırıyor.]',
            'Rauf Bey bana “bu dosyalar kapanmalı” derdi; ben sorgulamazdım. Kimin parası olduğunu sormazdım. [Gözlem: Sol dizini hızlı hızlı sallıyor.]',
            'Daha fazlasını avukatımla konuşurum. Bana korunma verirseniz bir kutu belgeyle gelirim. [Gözlem: Ayağa kalkıyor.]'
          ], 'Beni mi suçluyorsunuz? Kanıtınız yetmez.');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Rauf Bey’le çalıştığımı saklamıştım. Başka bir şey saklamadım.' : 'Yalan söylemiyorum.'; } }
    ],
    devam: { aksam: true, dosya: true, rauf: true, katil: true },
    belge: {
      'b8-devir': 'Devir sayımı. [Gözlem: Kâğıdı iki parmağıyla tutuyor.] Altmış dört, evet. Hepsi iade.',
      'b8-giris': 'Danışman defteri. [Gözlem: Saatine bakıyor.] 2004’te yazıyorum, evet.',
      'b8-pano': 'Baş harfler. Benim baş harfim bu tabloda; ama S.E. bu şehirde bir kişi değil.',
      'b8-defter': 'Hanımın defteri. Bir yaprak, bir sayım. Bununla kimseyi suçlamazsınız.',
      'b8-eslestir': 'Paraf eşleştirmesi, senin yaptığın. Beni oraya koymuşsun.',
      'b8-kriminal': 'Kriminal rapor. Yapraklar bendeki işle ilgili değil.',
      _: 'Bunun bana bir faydası yok.'
    }
  });

  S.ekle('ana-08/muzeyyen', {
    ad: 'Müzeyyen', konuAdlari: B8_KONU, serbest: SERBEST8,
    agirlar: ['b8-giris', 'b8-muz2', 'b8-defter', 'b8-kriminal'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Müzeyyen Öz. Yetmiş iki yaşındayım. 1976’dan 2012’ye arşivde çalıştım, 2000’den sonra on iki yıl şeflik yaptım; şimdi gönüllüyüm.' },
      { id: 'aksam', k: k(K.aksam, ['o yillar', 'seflik', 'gece']), c: 'O yıllarda sabah sekizde gelir, altıda çıkardım. Geceleri anahtar bendeydi; kapı kilitlenir, ben giderdim.' },
      {
        id: 'giris', w: 2, k: B8.danisman, ifade: function (x) { return (x.goster('b8-giris') || x.celiski('b8-c2')) ? null : { id: 'mu1a', t: 'Ben şefken arşive kartsız, imzasız kimse girmezdi; Rauf Bey 1998’den sonra bir daha gelmedi.' }; },
        c: function (x) {
          if (x.goster('b8-giris') || x.celiski('b8-c2')) return 'Kartı ben verdirdim; Şube Müdürü imzalamıştı. Haftada iki gün gelir, ben refakat ederdim. Dosyaları kendi eliyle çıkarırdı. [Gözlem: Çantasını açıp kapatıyor.]';
          return 'Ben şefken arşive kartsız, imzasız kimse girmezdi. Rauf Bey 1998’den sonra bir daha gelmedi.';
        }
      },
      { id: 'goz', w: 1.6, k: ['goz yum', 'neden izin', 'neden verdin', 'korku', 'itiraz', 'sustun', 'sakla', 'para aldin', 'zarf'], c: function (x) { return (x.goster('b8-muz2') || x.celiski('b8-c2')) ? 'Şube Müdürü imzalamıştı; itiraz edemezdim. Evde hasta annem vardı, işimi kaybedemezdim. Para almadım; yalnızca gözlerimi kapattım. [Gözlem: Gözleri doluyor.]' : 'Kimse bana bir şey yaptırmadı.'; } },
      { id: 'defter', w: 1.6, k: ['defter', 'eksik sayfa', 'sayim', 'iade sayimi', 'sonraki sayim', 'yazdigin'], c: function (x) { return (x.goster('b8-defter') || x.goster('b8-muz2') || x.celiski('b8-c2')) ? 'Her iade sayımında eksik sayfayı yazdım. Aylar sonra aynı yerde bir yaprak bulunca “sonraki sayım” sütununa yazdım. Yaprak ilk sayımda hiç yoktu; hep sonra çıktı.' : 'Bir defterim var, evde. Eksik sayfaları yazarım; bunu kimse sormadı.'; } },
      { id: 'yaprak', w: 1.6, k: B8.yaprak, c: function (x) { return (x.goster('b8-defter') || x.goster('b8-kriminal')) ? 'Kriminal rapor da söylüyor, ben de yıllardır: yapraklar sayfa çıktıktan sonra konuyor. Kim koydu bilmiyorum; kapıdaki herkes saydım, hiçbiri o yaprağı koyacak adam değildi.' : 'Eksik sayfa yerinde yaprak bulurdum; önce nem kurusu sandım. Sonra imza olduğunu anladım. Kimse inanmadı.'; } },
      { id: 'rauf', w: 1.4, k: B8.rauf, c: 'Rauf Bey Turgut Bey’in adamıydı. Haftada iki gün gelir, çayını Hayri getirirdi. Çok sessizdi, çok nazikti.' },
      { id: 'turgut', k: B8.turgut, c: 'Turgut Bey Şube Müdür Vekiliydi; ben genç memurken zimmetle ilgili bir kez bana sert konuştu. Sonra kapıdan hiç geçmedi.' },
      { id: 'tahsin', w: 1.4, k: B8.tahsin, c: 'Bal Bey bir zamanlar benim öğrencim sayılırdı; babasından hiç söz etmezdi. Görevden alındığına üzüldüm.' },
      { id: 'sinan', w: 1.4, k: B8.sinan, c: function (x) { return x.goster('b8-giris') ? 'Sinan Bey o yıllarda Rauf Bey’in yanında evrak taşırdı. Ben ona “dosya takip memuru” derdim, o “danışman asistanı” derdi.' : 'Sinan Bey? Komiser. Arşive gelmez.'; } },
      { id: 'hayri', w: 1.4, k: B8.hayri, c: 'Hayri benim öğrencimdir. Kayıtları ondan iyi tutan yok; kimseyi yargılamaz, her şeyi yazar.' },
      { id: 'devir', k: B8.devir, c: function (x) { return x.goster('b8-devir') ? 'Devir sayımı. Defterleri o yıl Hayri’yle birlikte saydık; üç ayda yirmi bin satır.' : 'Dijitale geçişi gönüllü olarak izledim.'; } },
      { id: 'paraf', k: B8.paraf, c: 'Kartların parafları arşivin ruhu. Çıkış paraflarına her gün bakardım; T.B., R.A., sonra S.E. Hiç değişmeyen tek sütun teslim edendi.' },
      { id: 'kriminal', k: B8.kriminal, c: 'Kriminal laboratuvar yaprakları incelemiş. Şimdi yıllardır anlattığım şey rapora dönüştü; kimse inanmadı, şimdi kâğıda geçti.' },
      { id: 'nur', k: B8.nur, c: 'Nur Hanım’ı tanımam, adını duydum.' },
      { id: 'savci', k: B8.savci, c: 'Savcı Hanım kibar, ama soruları keskin. Bu yaşta beni bu odalara çağırması ayıp.' },
      { id: 'emeklilik', k: ['emekli', 'gonullu', 'neden geliyorsun', 'ev', 'yalniz'], c: 'Gönüllü geliyorum, çünkü bu arşiv hayatım. Eve gidince kâğıt kokusunu özlüyorum.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Gömen belli; ağ belli. Yaprağı koyan başka biri, belki gömenlerden hiç kâğıt almamış biri.' },
      { id: 'katil', k: k(K.katil, ['sen mi gomdun', 'sen gomdun', 'gomdun mu', 'itiraf']), c: function (x) { return x.agir() >= 3 ? 'Ben dosya gömmedim. Gözlerimi kapattım; bu da suçtur, biliyorum. [Gözlem: Başını öne eğiyor.]' : 'Ben mi? Otuz altı yıl kâğıt korudum.'; } },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Rauf Bey’in girişini saklamıştım. Başka bir şey saklamadım.' : 'Doğruyu söylüyorum.'; } }
    ],
    devam: { aksam: true, giris: true, defter: true },
    belge: {
      'b8-giris': 'Benim imzam. [Gözlem: Parmağını “M. Öz” satırına koyuyor.] Doğru.',
      'b8-muz2': 'Benim sözlerim. Utanıyorum.',
      'b8-defter': 'Defterim. İşte bu, otuz yıllık sabrım.',
      'b8-kriminal': 'Doğruluyor. [Gözlem: Gözlüğünü çıkarıp siliyor.] Yaprak sonra konuyor, hep sonra.',
      'b8-gorev': 'Personel dairesi doğru yazmış.',
      _: 'Bu belgeye bir şey diyemem.'
    }
  });

  S.ekle('ana-08/hayri', {
    ad: 'Hayri', konuAdlari: B8_KONU, serbest: ['Bunu bilemem Komiserim.', 'Bu konuda yardımcı olamam efendim.', 'Anlayamadım efendim, bir daha söyler misiniz?'],
    agirlar: ['b8-pano', 'b8-giris', 'b8-devir'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Hayri Kalın, efendim. Altmış dört yaşındayım. 1979’dan beri bu arşivdeyim; hizmetli olarak girdim, memur oldum.' },
      { id: 'aksam', k: k(K.aksam, ['bu sabah', 'sabah']), c: 'Sabah altıyı elli iki geçe gelirim; pano için iğne getirdim, çayları demledim. Bir de panoyu sildim, yaprağa dokunmadan.' },
      {
        id: 'teslim', w: 2, k: k(B8.paraf, ['teslim eden', 'sutun', 'kim dolduruyor']), ifade: { id: 'hy1a', t: 'Çıkış ve iade işlemlerinin “teslim eden” sütununu 1980’den beri ben doldururum; hangi polisin ne zaman aldığını yazarım, kimseyi yargılamam.' },
        c: 'Çıkış ve iade işlemlerinin “teslim eden” sütununu 1980’den beri ben doldururum efendim. Hangi polis ne zaman aldı, yazarım. Kimseyi yargılamam; kayıt benim işim.'
      },
      { id: 'eksik', w: 1.6, k: B8.gomme, ifade: { id: 'hy1b', t: 'Eksik sayfa görürsem Müzeyyen Hanım’a söylerdim; o yazardı.' }, c: 'Eksik sayfa görürsem Müzeyyen Hanım’a söylerdim efendim; o yazardı. Dosyadan sayfa çıkıp iade edilince sayım yapılır; ama kimse bana “bu gömüldü” demedi.' },
      { id: 'danisman', w: 1.6, k: B8.danisman, ifade: { id: 'hy1c', t: 'Rauf Bey danışman olduğu yıllarda haftada iki gün gelir, çayını sade içerdi.' }, c: 'Rauf Bey danışman olduğu yıllarda haftada iki gün gelirdi efendim; çayını sade içerdi. Dosyaları kendisi isterdi, ben forma yazardım.' },
      { id: 'cay', w: 1.8, k: ['cay', 'karanfil', 'demlik', 'fincan', 'ikram'], c: 'Çayı ben demlerim; içine bir karanfil tanesi atarım, alışkanlık. Annemin yolu.' },
      { id: 'eldiven', w: 1.6, k: ['eldiven', 'sol el', 'kagit kes', 'pamuk'], c: 'Kâğıt kesmesin diye efendim; yıllar önce bir kesik kötü iyileşti.' },
      { id: 'pano', w: 1.4, k: ['pano', 'iğne', 'igne', 'mantar', 'duvar', 'iliş', 'ilis'], c: 'Panoyu Komiserim için asmıştım, düzenli olsun diye. Her gün silerim; yapraklar kırılmasın.' },
      { id: 'sise', k: ['sise', 'masandaki', 'ince', 'annem', 'kurumus cicek'], c: 'Masamdaki şişe annemden kalma, efendim. Kurumuş tek bir çiçek. Her sabah bir bakarım.' },
      { id: 'rauf', w: 1.4, k: B8.rauf, c: 'Rauf Bey nazik biriydi, her zaman “estağfurullah” der, çayı sade ister. Sonra bir gün gelmeyi bıraktı.' },
      { id: 'sinan', w: 1.4, k: B8.sinan, c: 'Sinan Komiser bir ara hep Rauf Bey’in yanında gelirdi. Çayını soğuk içer; “Hayri Efendi, kâğıt yığınlarına şu kadar vaktim yok” der.' },
      { id: 'muz', w: 1.4, k: B8.muz, c: 'Müzeyyen Hanım öğretmenimdir. Kayıtları ondan öğrendim.' },
      { id: 'turgut', k: B8.turgut, c: 'Turgut Bey Şube Müdür Vekiliydi. Ben o zaman genç memurdum; sertti, ama kayıtlara hep ilgi gösterirdi.' },
      { id: 'tahsin', k: B8.tahsin, c: 'Komiserim iyi insandır efendim. Görevden uzaklaştırıldığına üzüldüm; çayını artık kimseye getirmiyorum.' },
      { id: 'yaprak', k: B8.yaprak, c: 'Kuru yaprak mı efendim? Arşivde sayfa eksilir; yerine nem kokusu kalır. Müzeyyen Hanım yaprak dedi, ben bakmadım.' },
      { id: 'devir', k: B8.devir, c: function (x) { return x.goster('b8-devir') ? 'Devir sayımını Müzeyyen Hanım’la yaptık. Her işlem kayıtlı; kimin ne kadar aldığı belli.' : 'Dijitale geçişte defterlerin sayımına yardım ettim.'; } },
      { id: 'kriminal', k: B8.kriminal, c: 'Kriminal raporu görmedim efendim. Savcı Hanım okur.' },
      { id: 'savci', k: B8.savci, c: 'Savcı Hanım çayını şekerli ister, kısa yazar.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Benim yerim değil, efendim. Ben her şeyi yazıp kayda geçerim, kimseyi suçlamam.' },
      { id: 'katil', k: K.katil, c: 'Estağfurullah. Ben kimseye zarar veremem; kâğıt bile kesmez bu el. [Gözlem: Eldivenli sol elini göğsüne bastırıyor.]' },
      { id: 'yalan', k: K.yalan, c: 'Yalan söylemem; ben her şeyi kayda geçiririm.' }
    ],
    devam: { aksam: true, teslim: true, danisman: true, cay: true },
    belge: {
      'b8-pano': 'Pano dökümü. [Gözlem: Kâğıdı iki eliyle tutup yerine bırakıyor.] Teslim eden sütunu benim yazım efendim; her satırda.',
      'b8-giris': 'Danışman defteri. Rauf Bey’in girişleri doğru.',
      'b8-devir': 'Devir sayımı. Sayıları Müzeyyen Hanım’la saymıştık.',
      'b8-gorev': 'Personel kâğıtları. Beni de yazmışlar.',
      'b8-eslestir': 'Paraflar. Kime ait olduğunu kâğıt söyler, ben söylemem.',
      _: 'Bu belge bana bir şey söylemiyor efendim.'
    }
  });
})();
