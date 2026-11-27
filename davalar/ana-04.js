/* Dosya: ana-04 (Karanfil 04, Çiçekçinin Oğlu). Dava verisi ve şüphelilerin sorgu profilleri. */
(function () {
  'use strict';
  var S = window.SORGU;
  var K = S.K;
  function k() { var l = []; for (var i = 0; i < arguments.length; i++) l = l.concat(arguments[i]); return l; }

  window.DAVALAR = window.DAVALAR || [];
  window.DAVALAR.push({
    id: 'ana-04', ana: 4, zorluk: 2,
    gerekenIz: ['mavi-zarf'],
    no: 'Karanfil 04', tarih: '3 Mart 2026',
    baslik: 'Çiçekçinin Oğlu',
    yer: 'Arşiv, bodrum kat, İstanbul',
    brifing: [
      'Bodrum kapısında bir kadın bekliyor: Nur Sezer. Gazeteci Haldun Sezer’in kızı. Mavi Zarf’ı kapattığımızı duymuş; kırk yıla yakındır çözülemeyen şifreli cep defteriyle gelmiş. Dosya kapandı, bu defter dosyanın parçası değil. Benimle ilgisi yok; ama kızın elinde duruyor, biz de bakmak zorundayız.',
      'Hayri Nur Hanım’a da çay getirdi, koltuğu çekti, kalemleri hizaladı. Kadın bardaktaki karanfil tanesine bir an baktı, bir şey sormadı. Sert bir kadın; polise güvenmediğini ilk cümlesinde söyledi. Haklı da olabilir.',
      'Defter çözülürse ne çıkar, bilmiyorum. Raporda yalnız kanıtlanan yazılır. Tanıklar eski, hafızaları yıpranmış. Hepsi bir şey saklıyor olabilir, hepsi de masum olabilir.'
    ],
    supheliler: [
      { id: 'nur', ad: 'Nur Sezer', rol: '46, gazeteci Haldun Sezer’in kızı; “Faili Meçhul” podcast’ini yapıyor.' },
      { id: 'ana4-nevzat', ad: 'Nevzat Ay', rol: '73, emekli foto muhabiri; 1987’de Haldun’un gazetesinde çalışıyordu.' },
      { id: 'ana4-saadet', ad: 'Saadet Sezer', rol: '82, Haldun Sezer’in dul eşi.' },
      { id: 'bal', ad: 'Tahsin Bal', rol: '64, komiser; birimin amiri.' }
    ],
    belgeler: [
      {
        id: 'b4-basvuru', grup: 'Başvuru', tur: 'rapor', ad: 'Nur Sezer’in başvurusu',
        alanlar: [['Tarih', '2 Mart 2026'], ['Başvuran', 'Nur Sezer (46), gazeteci'], ['Konu', 'Haldun Sezer’in şifreli cep defteri']],
        metin: [
          'Mavi Zarf dosyasının kapandığını duydum. Babam Haldun Sezer 1987’de öldürüldü; katil bulundu, ama babamın neden öldürüldüğünün yarısı hâlâ karanlık.',
          'Elimde babamın şifreli cep defteri var. Annem 2019’da çekmecesinden çıkarıp bana verdi. Son sayfa baştan sona harf karışığı; rakamlar ve noktalama yerinde duruyor. Yedi yıldır çözemedim.',
          'Babam defterin anahtarını bir kez söylemişti: “Kilidim, kızımın bana verdiği ilk hediyenin altındaki yazıdır.” O hediye, yedi yaşımda çizdiğim bir pastel resimdi; babam onu panosuna asmıştı. Resmin altına ne yazdığımı hatırlamıyorum. Resim 1987’de delil kutusuna girdi.',
          'Polise güvenmem. Sizi Mavi Zarf’ı kapattığınız için buldum.'
        ]
      },
      {
        id: 'b4-pano', grup: 'Mavi Zarf dosyasından', tur: 'tablo', ad: 'Duvardaki pano tutanağı (Mavi Zarf, kopya)',
        aciklama: 'Haldun Sezer’in odasındaki panoya iğnelenmiş kâğıtlar. 1987/1103 numaralı dosyadan kopya.',
        sutunlar: ['Kâğıt', 'Ayrıntı'],
        satirlar: [
          ['İSKİ su faturası', 'Abone no 2210. Son ödeme: 15 Kasım 1987'],
          ['PTT telefon faturası', 'Abone no 7734. Son ödeme: 5 Kasım 1987'],
          ['TEK elektrik faturası', 'Abone no 4417. Son ödeme: 30 Kasım 1987'],
          ['Kızının resmi', 'Pastel boya, kırmızı karanfiller; altında çocuk yazısıyla bir sözcük'],
          ['Matbaa saatleri', 'Baskı 22.30’da kapanır'],
          ['Gazete kupürü', '“Belediye meclisinde imar tartışması”, 12 Ekim 1987']
        ]
      },
      {
        id: 'b4-resim', grup: 'Mavi Zarf dosyasından', tur: 'bulmaca', tip: 'isaretle', mod: 'buyutec', ad: 'Pastel resim: delil kutusu fotoğrafı',
        aciklama: 'Delil kutusundaki pastel resmin tutanak fotoğrafı. Yedi yaşında bir çocuğun elinden çıkmış: kırmızı karanfiller, yeşil saplar. Altında çocuk yazısıyla küçük yazılar var; büyüteci gezdirip bul. Defterin anahtarı bunlardan biri.',
        yakinlik: 3,
        sahne: [
          { t: 'kutu', x: 180, y: 40, w: 440, h: 420, renk: 'ahsap' },
          { t: 'kutu', x: 200, y: 60, w: 400, h: 380, renk: 'kagit' },
          { t: 'cizgi', x1: 300, y1: 330, x2: 295, y2: 200, kalin: 4, renk: 'orta' },
          { t: 'cizgi', x1: 400, y1: 330, x2: 405, y2: 170, kalin: 4, renk: 'orta' },
          { t: 'cizgi', x1: 500, y1: 330, x2: 510, y2: 210, kalin: 4, renk: 'orta' },
          { t: 'daire', x: 295, y: 195, r: 26, renk: 'kirmizi' },
          { t: 'daire', x: 405, y: 165, r: 30, renk: 'kirmizi' },
          { t: 'daire', x: 510, y: 205, r: 26, renk: 'kirmizi' },
          { t: 'yazi', x: 400, y: 100, yazi: 'KARANFİLLER', boy: 18, renk: 'orta', orta: true },
          { t: 'yazi', x: 360, y: 408, yazi: 'Babama', boy: 7, renk: 'koyu' },
          { t: 'yazi', x: 520, y: 424, yazi: 'Nur, 7 yaş', boy: 6, renk: 'koyu' },
          { t: 'yazi', x: 232, y: 424, yazi: 'Ekim 1987', boy: 6, renk: 'koyu' }
        ],
        hedefler: [
          { id: 'baslik', x: 372, y: 405, r: 22, t: 'Resmin altında, çocuk yazısıyla tek bir sözcük: “Babama”.' },
          { id: 'imza', x: 545, y: 421, r: 24, t: 'Köşede imza: “Nur, 7 yaş”.' },
          { id: 'tarih', x: 255, y: 421, r: 24, t: 'Sol köşede tarih: “Ekim 1987”.' }
        ],
        acar: ['b4-resimnot'],
        basari: 'Resmin altındaki sözcük okundu. Resmin arka yüzündeki kalem notu da dosyaya eklendi.'
      },
      {
        id: 'b4-resimnot', grup: 'Mavi Zarf dosyasından', tur: 'el', ad: 'Resmin arka yüzündeki not', kilitli: true,
        satirlar: [
          { t: 'Haldun Sezer’in kurşun kalemle yazdığı iki satır:' },
          { t: '“Defterin anahtarı bu resmin adı. Kimse resme bakmaz, herkes çerçeveye bakar.”' }
        ]
      },
      {
        id: 'b4-sifre', grup: 'Başvuru', tur: 'bulmaca', tip: 'sezar', mod: 'anahtar', ad: 'Haldun’un defterinin son sayfası',
        aciklama: 'Haldun Sezer’in cep defterinin son sayfası. Şifre, anahtar sözcükle çalışıyor: sözcüğün her harfi sırayla metnin bir harfini kaydırıyor; rakamlar ve noktalamalar olduğu gibi duruyor. Anahtar sözcüğü resimden bul.',
        sifreli: '5: U. BBL (RMOİZEH). KBYOAZ: ÇJÇFKÖİOİO OTLÜ. BJZPEO DFĞVL, ÖNMAFDBN. REFŞFMCE MKTANLMRİ, PBSMJEA, UELGBHİN MRLAŞI.',
        cevap: '5: T. Bal (Emniyet). Kaynak: Çiçekçinin oğlu. Bizden değil, onlardan. Perşembe akşamları, pasajda, tezgahın arkası.',
        anahtar: 'BABAMA',
        acar: ['b4-cozum'],
        basari: 'Defter çözüldü. Emniyet BT şubesi çözümü tutanağa geçirdi.'
      },
      {
        id: 'b4-cozum', grup: 'Başvuru', tur: 'rapor', ad: 'Defter çözüm tutanağı', kilitli: true,
        alanlar: [['Tarih', '3 Mart 2026'], ['Hazırlayan', 'Emniyet BT Şubesi'], ['Konu', 'Haldun Sezer’in cep defteri, son sayfa']],
        metin: [
          'Son sayfa, anahtar “BABAMA” ile çözüldü. Metin: “5: T. Bal (Emniyet). Kaynak: Çiçekçinin oğlu. Bizden değil, onlardan. Perşembe akşamları, pasajda, tezgahın arkası.”',
          'Sayfadaki “5” numarası, Mavi Zarf’ın içindeki listede karalanmış olan beşinci satırdır.',
          'Not: Emniyet kayıtlarında 1987’de “Bal” soyadlı iki görevli vardır: Şube Müdür V. Turgut Bal ve Kom. Mua. Tahsin Bal. Defterdeki “T.” iki isme de uyar.'
        ]
      },
      {
        id: 'b4-ret', grup: 'Kayıtlar', tur: 'rapor', ad: '2019 tarihli başvuru reddi',
        alanlar: [['Tarih', '11 Haziran 2019'], ['Konu', 'Başvuru: Nur Sezer (Haldun Sezer’in kızı), Dosya 1987/1103'], ['Karar', 'Reddedildi: dosya kapanmış, yeni delil yok'], ['İmza', 'Kom. T. Bal, Cinayet Büro']],
        metin: [
          'Başvuru sahibi, babasının cep defterinin fotokopisini ekleyerek dosyanın yeniden açılmasını istemiştir. Defter “şifreli ve anlamsız” bulunmuştur.',
          'Dosya kapalı olduğundan başvuru reddedilmiş, yazışma yapılmamasına karar verilmiştir.'
        ]
      },
      {
        id: 'b4-not', grup: 'Başvuru', tur: 'el', ad: 'Başvurunun kenarındaki not',
        satirlar: [
          { t: 'Nur Sezer’in 2 Mart başvurusunun kenarında, mavi tükenmez kalemle:' },
          { t: '“Bu defteri bana getirme.”' },
          { t: 'Altında kısa bir tarih: 2.3.2026.' }
        ]
      },
      {
        id: 'b4-ajanda', grup: 'Mavi Zarf dosyasından', tur: 'el', ad: 'Haldun’un cep ajandası (Ekim 1987)',
        satirlar: [
          { t: '15 Ekim. Perşembe akşamı: çiçek. S. sormasın, yine bir kadına gidiyorum sanır.' },
          { t: '22 Ekim. Perşembe, 21.00. Çiçekçi, tezgâhın arkası. Nevzat girişte bekler.' },
          { t: '29 Ekim. Perşembe. Çiçeği eve getirdim, S. yine surat astı: “Bir kadına gidiyorsun.” Gülmek zorunda kaldım.' }
        ]
      },
      {
        id: 'b4-fis', grup: 'Mavi Zarf dosyasından', tur: 'fis', ad: 'Haldun’un cüzdanından çıkan fiş', kilitli: true,
        satirlar: ['FİRDEVS DURMAZ · ÇİÇEKÇİLİK', 'Kristal Pasajı No: 14 · Beyoğlu', 'Tarih: 29.10.1987   Saat: 20.40', 'Karanfil, kırmızı, 11 adet', 'Tutar: 2.200 TL', 'Teşekkür ederiz']
      },
      {
        id: 'b4-nur1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Nur Sezer (1)', kisi: 'Nur',
        satirlar: [
          { k: 'C', id: 'nu1a', t: 'Bu defteri ilk kez bir polise gösteriyorum. Daha önce hiçbir kuruma başvurmadım.' },
          { k: 'C', id: 'nu1b', t: 'Babam öldüğünde yedi yaşındaydım. O akşam annemle evdeydim; babam eve gelmedi.' },
          { k: 'C', id: 'nu1c', t: 'Defterin içinde ne yazdığını bilmiyorum. Bilseydim, size gelmezdim.' },
          { k: 'G', t: 'Çantasını kucağında tutuyor; defteri iki elle kavramış.' }
        ]
      },
      {
        id: 'b4-nur2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Nur Sezer (2)', kisi: 'Nur', kilitli: true,
        satirlar: [
          { k: 'C', id: 'nu2a', t: 'Evet, 2019’da geldim, defterin fotokopisiyle. Bal beni dinlemeden döndürdü. “Bu defterde bir şey yok” dedi, daha okumamıştı bile.' },
          { k: 'C', id: 'nu2b', t: 'Saklamıştım; çünkü sizi de aynı kapıdan çıkarıp bırakırlar sandım.' },
          { k: 'C', id: 'nu2c', t: 'Babam öldükten sonra eve bir polis gelip defteri sormuş; annem “yok” demiş. Annem adını “bir Bal” diye hatırlıyor.' }
        ]
      },
      {
        id: 'b4-nevzat1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Nevzat Ay (1)', kisi: 'Nevzat',
        satirlar: [
          { k: 'C', id: 'nv1a', t: 'Haldun’un buluşmalarına hiç gitmedim. Kaynaklarını da bilmezdim, görmedim de.' },
          { k: 'C', id: 'nv1b', t: 'Biz yalnız iş arkadaşıydık; sırlarını paylaşmazdı.' },
          { k: 'C', id: 'nv1c', t: 'O yıllardan geriye fotoğraflar kaldı, başka bir şey değil. Hepsi arşivde.' },
          { k: 'G', t: 'Parmak uçlarındaki sarı lekeleri tırnağıyla kazıyor.' }
        ]
      },
      {
        id: 'b4-nevzat2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Nevzat Ay (2)', kisi: 'Nevzat', kilitli: true,
        satirlar: [
          { k: 'C', id: 'nv2a', t: 'Gittim. İki perşembe, 22’sinde ve 29’unda. Haldun içeri girerdi, ben pasajın girişinde beklerdim.' },
          { k: 'C', id: 'nv2b', t: 'Tezgâhın arkasındaki kapıdan biriyle konuştuğunu gördüm, yüzünü seçemedim. Haldun “polisten, genç biri” demişti.' },
          { k: 'C', id: 'nv2c', t: 'Söylemedim; rakip gazeteye fotoğraf sattığım ortaya çıkar diye korktum. Otuz dokuz yıl korktum.' }
        ]
      },
      {
        id: 'b4-saadet1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Saadet Sezer (1)', kisi: 'Saadet',
        satirlar: [
          { k: 'C', id: 'sd1a', t: 'Haldun eve hiç çiçek getirmedi. Romantik adam değildi, çiçek sevmezdi.' },
          { k: 'C', id: 'sd1b', t: 'İşini evde anlatmazdı; defterden de, kaynaklarından da haberim yoktu.' },
          { k: 'C', id: 'sd1c', t: 'Nur küçüktü. O resmi ben hatırlamam bile.' },
          { k: 'G', t: 'Eşarbının ucunu parmaklarının arasında ezip duruyor.' }
        ]
      },
      {
        id: 'b4-saadet2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Saadet Sezer (2)', kisi: 'Saadet', kilitli: true,
        satirlar: [
          { k: 'C', id: 'sd2a', t: 'Perşembe akşamları çiçekle gelirdi: karanfil, on bir tane. “İş” derdi. Ben bir kadına gidiyor sandım, kıskandım, utandım, söylemedim.' },
          { k: 'C', id: 'sd2b', t: 'Çiçekleri hep aynı yerden alırdı, Beyoğlu’ndan, bir pasajdan.' },
          { k: 'C', id: 'sd2c', t: 'Nur o resmi çizip altına “Babama” yazmıştı; Haldun onu panosunda tutardı. Defterin şifresini de bu yüzden resme bağlamıştı, sonradan anladım.' }
        ]
      },
      {
        id: 'b4-bal1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Tahsin Bal', kisi: 'Bal',
        satirlar: [
          { k: 'C', id: 'ba1a', t: 'Sezer ailesiyle hiç ilgim olmadı. O ismi 1987’den sonra duymadım.' },
          { k: 'C', id: 'ba1b', t: 'Defterin içinde ne yazdığını bilmem, bilmek de istemem.' },
          { k: 'C', id: 'ba1c', t: 'Mavi Zarf’ı kapattık. Benim bu konuda söyleyeceğim bir şey yok.' },
          { k: 'G', t: 'Sol elinin üstündeki eski yanık izini ovuşturuyor.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'b4-c1', ifade: 'nv1a', kanit: 'b4-ajanda', satir: 's1', acar: ['b4-nevzat2'], sonuc: 'Nevzat Haldun’un buluşmalarına hiç gitmediğini söylemişti; Haldun’un ajandasında 22 Ekim’de “Nevzat girişte bekler” yazıyor. Nevzat yeniden ifade verdi.' },
      { id: 'b4-c2', ifade: 'nu1a', kanit: 'b4-ret', satir: ['a1', 'm0'], acar: ['b4-nur2'], sonuc: 'Nur daha önce hiçbir kuruma başvurmadığını söylemişti; 2019 tarihli reddedilmiş bir başvurusu var. Nur yeniden ifade verdi.' },
      { id: 'b4-c3', ifade: 'ba1a', kanit: 'b4-ret', satir: ['a1', 'a3'], acar: [], sonuc: 'Bal Sezer ailesiyle hiç ilgisi olmadığını söylemişti; 2019’da Nur Sezer’in başvurusunu reddeden karar “Kom. T. Bal” imzasını taşıyor.' },
      { id: 'b4-c4', ifade: 'sd1a', kanit: 'b4-ajanda', satir: ['s0', 's2'], acar: ['b4-saadet2', 'b4-fis'], sonuc: 'Saadet Haldun’un eve hiç çiçek getirmediğini söylemişti; ajandada 15 ve 29 Ekim’de perşembe akşamı çiçek getirdiği, Saadet’in kıskandığı yazıyor. Saadet yeniden ifade verdi; Haldun’un cüzdanından çıkan fiş de incelemeye girdi.' }
    ],
    rapor: {
      sorular: [
        {
          id: 'kurum', soru: 'Haldun’un listesindeki karalanmış beşinci isim hangi kurumdandı?',
          secenekler: [
            { id: 'emniyet', t: 'Emniyetten; beşinci isim bir polis görevlisiydi.' },
            { id: 'belediye', t: 'Belediyeden; imar işlerinde çalışan bir görevliydi.' },
            { id: 'tapu', t: 'Tapu sicilinden; devir işleri yapan bir memurdu.' },
            { id: 'gazete', t: 'Gazeteden; rakip bir gazetenin yönetim kadrosundandı.' }
          ],
          dogru: 'emniyet',
          ret: 'Savcı: “Defterin son satırı ne diyor? Parantezin içindeki kurumu okuyun.”'
        },
        {
          id: 'kaynak', soru: 'Haldun’un kaynağı nereden biriydi?',
          secenekler: [
            { id: 'polis', t: 'Polisin içinden; emniyet çalışanı, genç biriydi.' },
            { id: 'belediye', t: 'Belediyenin içinden; listede adı geçenlerden biriydi.' },
            { id: 'gazete', t: 'Gazetenin kendi kadrosundan; meslektaşlarından biriydi.' },
            { id: 'aile', t: 'Ailenin içinden; Saadet’in bir akrabasıydı.' }
          ],
          dogru: 'polis',
          ret: 'Savcı: ““Bizden değil, onlardan” ne demek? Bir tanık da ‘genç biri’ demiş; bu ikisini yan yana koyun.”'
        },
        {
          id: 'bulusma', soru: 'Haldun kaynağıyla nerede buluşuyordu?',
          secenekler: [
            { id: 'kristal', t: 'Kristal Pasajı’nda, bir çiçek tezgâhının arkasında.' },
            { id: 'matbaa', t: 'Sabah Postası’nın matbaasında, arka kapıda.' },
            { id: 'emniyet', t: 'Emniyet binasının bahçesinde, nöbetçi kulübesinin yanında.' },
            { id: 'kahve', t: 'Cağaloğlu’ndaki bir kahvehanede, ikinci katta.' }
          ],
          dogru: 'kristal',
          ret: 'Savcı: “Pasaj demek yetmez, hangi pasaj? Çiçeğin alındığı yer ile defterdeki yer aynı olabilir mi?”'
        }
      ],
      kanit: {
        anahtar: ['b4-cozum', 'b4-fis', 'b4-nevzat2', 'b4-saadet2', 'b4-nur2', 'b4-ajanda', 'b4-ret', 'b4-resimnot', 'b4-pano', 'b4-basvuru'],
        agirlar: ['b4-cozum', 'b4-fis', 'b4-nevzat2', 'b4-saadet2', 'b4-ajanda', 'b4-ret'],
        agir: 2
      },
      ekSorular: [
        {
          soru: 'Saadet Sezer çiçek konusunu yıllarca neden saklamıştı?',
          secenekler: [
            { id: 'kiskanc', t: 'Kocasının bir kadına gittiğini sanıp bunu söylemeye utandığı için.' },
            { id: 'korku', t: 'Çiçekçiyle ilgili bir tehdit aldığı için.' },
            { id: 'unuttu', t: 'Haldun’un ölümünden sonra bütün ayrıntıları unuttuğu için.' },
            { id: 'polis', t: 'Bir polisin ona sessiz kalmasını söylediği için.' }
          ],
          dogru: 'kiskanc'
        },
        {
          soru: 'Nevzat Ay pasaj buluşmalarını neden otuz dokuz yıl söylememişti?',
          secenekler: [
            { id: 'foto', t: 'Rakip gazeteye fotoğraf sattığının ortaya çıkmasından korktuğu için.' },
            { id: 'polis', t: 'Kaynağın polis olduğunu bildiği için.' },
            { id: 'yuz', t: 'Kaynağın yüzünü gördüğü ve tanıdığı için.' },
            { id: 'saadet', t: 'Saadet Hanım’ın kıskançlığından çekindiği için.' }
          ],
          dogru: 'foto'
        },
        {
          soru: 'Bal’ın başvuruya yazdığı “Bu defteri bana getirme” notu neyi gösteriyor?',
          secenekler: [
            { id: 'bildi', t: 'Defteri 2019’dan tanıdığını ve konuyu açmak istemediğini.' },
            { id: 'ilk', t: 'Defteri ilk kez gördüğünü ve öfkelendiğini.' },
            { id: 'savci', t: 'Savcının defteri yasakladığını.' },
            { id: 'nur', t: 'Nur Sezer’in daha önce ona tehdit gönderdiğini.' }
          ],
          dogru: 'bildi'
        }
      ]
    },
    itiraf: [
      'Defter çözüldü. Mavi Zarf’taki listenin karalanmış beşinci satırı: “T. Bal (Emniyet).” Haldun Sezer’in kaynağı: “Çiçekçinin oğlu. Bizden değil, onlardan.” Buluşma: perşembe akşamları, Kristal Pasajı’nda, 14 numaralı çiçek tezgâhının arkasında.',
      'Nevzat Ay (73) otuz dokuz yıllık korkusunu anlattı; Saadet Sezer (82), kocasının çiçeklerini bir kadına sanıp sustuğunu söyledi. Nur Sezer (46), 2019’da aynı defterle bir kez reddedildiğini sakladığı için Bal’a bir daha bakmadı.',
      'Haldun’un kaynağı pasajdaki çiçekçinin oğlu, emniyetin içinden genç biriydi. Çiçekçi Firdevs Durmaz, 1994 yangınında ölenlerden biri. Oğlunun adı hiçbir kayıtta yok.',
      'Defterdeki “T. Bal” kim? 1987’de emniyette iki Bal vardı. Kom. Tahsin Bal o gün öğleden sonra izin aldı, odasını kilitleyip çıktı.',
      'Akşam masanda daktiloyla yazılmış bir not vardı: “Her isim bir kapı. Hangisini açmadıgını sen biliyorsun.”'
    ]
  });

  // ---- sorgu profilleri ----
  var B4 = {
    defter: ['defter', 'sifre', 'cep defteri', 'sifreli', 'anahtar'],
    resim: ['resim', 'resmi', 'resmin', 'pastel', 'babama', 'cizdin', 'hediye'],
    kaynak: ['kaynak', 'polisten', 'genc biri', 'bizden degil', 'onlardan', 'kimdi'],
    bal: ['bal', 't bal', 'komiser', 'emniyet'],
    cicek: ['cicek', 'karanfil', 'cicekci', 'pasaj', 'tezgah', 'persembe', 'kristal'],
    haldun: ['haldun', 'baban', 'babam', 'kocan', 'kocam', 'gazeteci', 'esin'],
    zarf: ['zarf', 'mavi zarf', 'liste', 'karalan', 'beshinci', 'bes isim'],
    foto: ['foto', 'film', 'negatif', 'fotograf', 'fotografci'],
    ret: ['2019', 'basvuru', 'ret ', 'reddet', 'daha once'],
    olum: ['olum', 'oldur', 'ahmet', 'katil', 'cinayet'],
    gazete: ['gazete', 'sabah postasi', 'matbaa', 'yayin'],
    podcast: ['podcast', 'faili mechul', 'program', 'kayit', 'yayin yap']
  };
  var B4_KONU = '1987, defter, resim, kaynak, çiçek, pasaj, Mavi Zarf, başvuru, Bal';
  var SERBEST4 = ['Bunu bilmiyorum.', 'O konuyu konuşmak istemiyorum.', 'Anlamadım. Başka türlü sorar mısınız?'];

  S.ornekEkle('ana-04', {
    _: [
      { baslik: '1987', sorular: ['3 Kasım 1987 akşamı neredeydin?', 'Haldun Sezer nasıl biriydi?', { q: 'Perşembe akşamları ne yapardı?', gerek: { belge: 'b4-ajanda' } }] },
      { baslik: 'Defter', sorular: ['Defteri daha önce kime gösterdin?', 'Kaynağı kim olabilir?', { q: 'Şifre çözümü ne anlatıyor?', gerek: { belge: 'b4-cozum' } }] }
    ],
    nur: [{ baslik: 'Nur', sorular: ['Babanı en çok neyle hatırlıyorsun?', 'Podcast’inde bu konuyu işledin mi?', { q: '2019’da ne oldu?', gerek: { belge: 'b4-ret' } }] }],
    'ana4-nevzat': [{ baslik: 'Nevzat', sorular: ['Haldun’la en son ne zaman çalıştınız?', 'Fotoğraf arşivin nerede?', { q: 'Pasajda ne gördün?', gerek: { celiski: 'b4-c1' } }] }],
    'ana4-saadet': [{ baslik: 'Saadet', sorular: ['Haldun akşamları geç mi gelirdi?', 'Resim ne anlatıyordu?', { q: 'Çiçekler neden hep karanfildi?', gerek: { celiski: 'b4-c4' } }] }],
    bal: [{ baslik: 'Bal', sorular: ['Bu defterle ilk kez mi karşılaşıyorsun?', 'Sezer ailesini tanıyor musun?', { q: 'Bu imza senin mi?', gerek: { belge: 'b4-ret' } }] }]
  });

  S.ekle('ana-04/nur', {
    ad: 'Nur', konuAdlari: B4_KONU, serbest: SERBEST4,
    agirlar: ['b4-ret', 'b4-nur2', 'b4-cozum', 'b4-fis'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Nur Sezer. Kırk altı yaşındayım. Podcast yapıyorum, “Faili Meçhul”. Babam Haldun Sezer’in kızıyım.' },
      { id: 'aksam', k: k(K.aksam, ['3 kasim', 'babam oldugu', 'o gece']), ifade: { id: 'nu1b', t: 'Babam öldüğünde yedi yaşındaydım; o akşam annemle evdeydim.' }, c: 'Yedi yaşındaydım. O akşam annemle evdeydim, babam eve gelmedi. Sabah polis geldi, annem kapıyı kapattı; gerisini hatırlamıyorum.' },
      {
        id: 'ret', w: 2, k: B4.ret, ifade: function (x) { return (x.goster('b4-ret') || x.celiski('b4-c2')) ? null : { id: 'nu1a', t: 'Daha önce hiçbir kuruma başvurmadım.' }; },
        c: function (x) {
          if (x.goster('b4-ret') || x.celiski('b4-c2')) return 'Evet, 2019’da geldim, defterin fotokopisiyle. Bal beni dinlemeden döndürdü; “bir şey yok” dedi, okumadan. Sizi de aynı kapıdan geri çevirirler sandım. [Gözlem: Çenesini sıkıyor.]';
          return 'Bu defteri ilk kez bir polise gösteriyorum. Daha önce hiçbir kuruma başvurmadım.';
        }
      },
      { id: 'defter', w: 1.6, k: B4.defter, ifade: { id: 'nu1c', t: 'Defterin içinde ne yazdığını bilmiyorum.' }, c: function (x) { return x.goster('b4-cozum') ? 'Beşinci isim bir polis, kaynak bir çiçekçinin oğlu... Babam bunu yazıp kimseye söylememiş. Otuz yıl bunu taşıdım. [Gözlem: Gözlerini kapatıyor.]' : 'Defterin içinde ne yazdığını bilmiyorum. Bilseydim size gelmezdim. Son sayfası şifreli.'; } },
      { id: 'resim', w: 1.6, k: B4.resim, c: function (x) { return x.goster('b4-resim') ? 'Altına “Babama” yazmışım. Hatırlamıyordum. Babam onu iğneleyip herkesin göreceği yere asmış. [Gözlem: Sesi ince.]' : 'Yedi yaşında bir pastel resimdi. Kırmızı karanfiller. Altına ne yazdığımı hatırlamıyorum, delil kutusuna girdi.'; } },
      { id: 'kaynak', w: 1.4, k: B4.kaynak, c: function (x) { return x.goster('b4-cozum') ? 'Bizden değil, onlardan... Babam polisin içinden birine güvenmiş. Ama kim?' : 'Babamın bir kaynağı vardı derlerdi. Kim olduğunu bilmiyorum; kimse söylemedi.'; } },
      { id: 'cicek', w: 1.4, k: B4.cicek, c: function (x) { return x.goster('b4-fis') ? 'Kristal Pasajı’ndaki çiçekçi... Babamın cüzdanında onun fişi var. [Gözlem: Fişe uzun süre bakıyor.]' : 'Babam eve çiçek getirirdi derler. Ben çiçekten çok kimseyi hatırlamıyorum, yalnız karanfil kokusunu.'; } },
      { id: 'zarf', k: B4.zarf, c: 'Mavi zarfı, listeyi gazeteden duydum. Beşinci satır karalanmıştı; kimin adı olduğunu hep merak ettim.' },
      { id: 'bal', w: 1.4, k: B4.bal, c: function (x) { return x.goster('b4-ret') ? 'Bal 2019’da beni döndüren komiser. Şimdi bu birimin amiri. Bir tesadüf mü bu?' : 'Komiser Bal’ı bugün gördüm. Çok az konuşuyor, çok soğuk.'; } },
      { id: 'nevzat', w: 1.4, k: ['nevzat', 'foto muhabir', 'fotografci'], c: 'Nevzat Amca babamın fotoğrafçısıydı. Babamın cenazesinde ağlayan tek adam oydu, hep dışarıdan bakardı.' },
      { id: 'saadet', w: 1.4, k: ['saadet', 'annem', 'anne'], c: 'Annem seksen iki yaşında. Hâlâ babamı anlatırken susar. Bir şey saklıyor, biliyorum, ama ne olduğunu sormaya kıyamıyorum.' },
      { id: 'podcast', k: B4.podcast, c: 'Podcast’imin adı Faili Meçhul. Logomdaki kırmızı karanfil, o resimden. Babamı hiç işlemedim; hazır değildim.' },
      { id: 'haldun', w: 1.4, k: B4.haldun, c: 'Babam gazeteciydi. İnsanları dinlerdi, yazdıklarını sakınırdı. Perşembeleri geç gelirdi.' },
      { id: 'olum', k: B4.olum, c: 'Babamı Ahmet Gür öldürdü, dediler. Ama neden öldürüldü, hiç kimse anlatmadı.' },
      { id: 'gazete', k: B4.gazete, c: 'Sabah Postası babamın gazetesiydi. Cenazeden sonra bir daha o binaya adım atmadım.' },
      { id: 'polis', k: ['polise guven', 'polis', 'emniyet guven'], c: 'Polise güvenmem. Babamın en yakın dostu bir polisti, sonra ölünce bir daha görmedik.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Kaynağı bulursanız bütün hikâye açılır. Kimin sustuğuna bakın.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Babamın katilini sen bul diye buraya geldim.' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Başvurduğumu saklamıştım. Başka yalanım yok.' : 'Yalan söylemiyorum.'; } }
    ],
    devam: { aksam: true, ret: true, defter: true },
    belge: {
      'b4-ret': '2019... [Gözlem: Kâğıdı yavaşça masaya bırakıyor.] Doğru. Gelmiştim.',
      'b4-cozum': 'Demek “T. Bal”. [Gözlem: Gözleri bir an Bal’ın odasına kayıyor.]',
      'b4-resim': 'Yedi yaşındaydım. Çok kırmızı yapmışım.',
      'b4-fis': 'Çiçekçi... Babamın kaynağının yeri orası mı?',
      'b4-not': 'Bu notu o yazdı. Kapıma da öyle bakıyorlar.',
      _: 'Bu belgeyi daha önce görmedim.'
    }
  });

  S.ekle('ana-04/ana4-nevzat', {
    ad: 'Nevzat', konuAdlari: B4_KONU, serbest: SERBEST4,
    agirlar: ['b4-ajanda', 'b4-nevzat2', 'b4-fis', 'b4-cozum'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Nevzat Ay. Yetmiş üç yaşındayım, emekli foto muhabiriyim. 1987’de Sabah Postası’nda çalışıyordum, otuz dört yaşındaydım.' },
      { id: 'aksam', k: k(K.aksam, ['3 kasim', 'o gece']), c: 'O akşam fotoğraf banyosundaydım, sonra Beyoğlu’na gittim. Haldun’un öldürüldüğünü sabah duydum.' },
      {
        id: 'bulusma', w: 2, k: ['buluşma', 'bulusma', 'perşembe', 'persembe', 'pasaja gittin', 'haldunla gittin', 'disari cekim', 'beklerdin'], ifade: function (x) { return (x.goster('b4-ajanda') || x.celiski('b4-c1')) ? null : { id: 'nv1a', t: 'Haldun’un buluşmalarına hiç gitmedim.' }; },
        c: function (x) {
          if (x.goster('b4-ajanda') || x.celiski('b4-c1')) return 'Gittim. İki perşembe, 22’sinde ve 29’unda. Haldun içeri girerdi, ben pasajın girişinde beklerdim. [Gözlem: Gözlerini kaçırıyor.]';
          return 'Haldun’un buluşmalarına hiç gitmedim. Kaynaklarını da bilmezdim, görmedim de.';
        }
      },
      { id: 'kaynak', w: 1.6, k: B4.kaynak, c: function (x) { return (x.celiski('b4-c1') || x.goster('b4-nevzat2')) ? 'Tezgâhın arkasındaki kapıdan biriyle konuştuğunu gördüm, yüzünü seçemedim. Haldun “polisten, genç biri” demişti. Başka bir şey yok.' : 'Haldun’un kaynakları vardı, hepsini sır tutardı. Bana hiç söylemedi.'; } },
      { id: 'foto', w: 1.4, k: B4.foto, ifade: { id: 'nv1c', t: 'O yıllardan geriye yalnız fotoğraflar kaldı.' }, c: function (x) { return x.celiski('b4-c1') ? 'Fotoğraflar hep arşivde. Bir de... rakip gazeteye birkaç kare sattım, Haldun’un dosyasından. Utanıyorum, bunun için söylemedim.' : 'Fotoğrafçıyım; parmaklarım hep kimyasal kokar. O yıllardan geriye yalnız fotoğraflar kaldı.'; } },
      { id: 'haldun', w: 1.4, k: B4.haldun, ifade: { id: 'nv1b', t: 'Biz yalnız iş arkadaşıydık; sırlarını paylaşmazdı.' }, c: 'Haldun iyi gazeteciydi, soğukkanlı. Beni severdi ama sırlarını paylaşmazdı.' },
      { id: 'cicek', w: 1.4, k: B4.cicek, c: function (x) { return x.celiski('b4-c1') ? 'Perşembe akşamları pasajda çiçek alırdı, tezgâhtan. Karanfil. Ben girişte beklerdim, sigara içmem ama dışarıda nefes alırdım.' : 'Çiçek? Hayır, çiçek hatırlamıyorum.'; } },
      { id: 'zarf', k: B4.zarf, c: 'Mavi zarf duyuldu, liste duyuldu. Beş isim. Ben listede yoktum; ama Haldun’un dosyasından kare sattığım ortaya çıkabilirdi.' },
      { id: 'bal', w: 1.4, k: B4.bal, c: 'O gün gelen genç komiseri hatırlarım; Mavi Zarf’ı o inceledi. Soğuk, çalışkan bir çocuktu.' },
      { id: 'saadet', w: 1.4, k: ['saadet', 'esi', 'hanim'], c: 'Saadet Hanım Haldun’un hayatıydı. Kıskanç da değildi, ama endişeliydi.' },
      { id: 'nur', w: 1.4, k: ['nur', 'kizi', 'kucuk kiz'], c: 'Nur küçük bir kızdı. Bir keresinde çizdiği resmi bana gösterdi, kırmızı çiçekler. Haldun panosuna asmıştı.' },
      { id: 'olum', k: B4.olum, c: 'Ahmet Gür’ü bir ara Haldun’la görüşürken görmüştüm. Öldürülmesini hâlâ anlamıyorum.' },
      { id: 'gazete', k: B4.gazete, c: 'Sabah Postası’nda on bir yıl çalıştım. Matbaa, banyo, bina. Hepsini bilirim.' },
      { id: 'resim', k: B4.resim, c: 'Nur’un resmini hatırlarım. Altına çocuk yazısıyla bir şey yazmıştı; okumadım.' },
      { id: 'defter', k: B4.defter, c: 'Haldun’un cep defteri vardı; harflerle uğraşırdı. Çözemedim, sormadım da.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Kaynağı bulan, katili de bulur. Polisin içinden biri, derdi Haldun.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Haldun’un dostuydum.' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Gittiğimi saklamıştım. Başka yalanım yok.' : 'Yalan söylemiyorum.'; } }
    ],
    devam: { bulusma: true, kaynak: 'Bundan fazlasını bilmiyorum.', foto: true },
    belge: {
      'b4-ajanda': 'Haldun’un yazısı. [Gözlem: Parmağını “Nevzat girişte bekler” satırında tutuyor.] Evet, bekledim.',
      'b4-fis': 'Çiçekçi fişi... Karanfil. Perşembe akşamıydı demek.',
      'b4-cozum': '“Çiçekçinin oğlu”... Anlıyorum.',
      _: 'Bu belge bana bir şey anlatmıyor.'
    }
  });

  S.ekle('ana-04/ana4-saadet', {
    ad: 'Saadet', konuAdlari: B4_KONU, serbest: SERBEST4,
    agirlar: ['b4-ajanda', 'b4-saadet2', 'b4-fis', 'b4-cozum'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Saadet Sezer. Seksen iki yaşındayım. Haldun’un eşiyim, Nur’un annesiyim.' },
      { id: 'aksam', k: k(K.aksam, ['3 kasim', 'o gece']), c: 'O akşam Nur’la evdeydim. Haldun “geç gelirim” demişti. Hiç gelmedi.' },
      {
        id: 'cicek', w: 2, k: B4.cicek, ifade: function (x) { return (x.goster('b4-ajanda') || x.celiski('b4-c4')) ? null : { id: 'sd1a', t: 'Haldun eve hiç çiçek getirmedi.' }; },
        c: function (x) {
          if (x.goster('b4-ajanda') || x.celiski('b4-c4')) return 'Perşembe akşamları çiçekle gelirdi, karanfil, on bir tane. “İş” derdi. Ben bir kadına gidiyor sandım. Kıskandım, utandım, söylemedim. [Gözlem: Gözlerini siliyor.]';
          return 'Haldun eve hiç çiçek getirmedi. Romantik adam değildi, çiçek sevmezdi.';
        }
      },
      { id: 'pasaj', w: 1.6, k: ['pasaj', 'nereden alirdi', 'kristal', 'beyoglu'], c: function (x) { return (x.celiski('b4-c4') || x.goster('b4-saadet2')) ? 'Çiçekleri hep aynı yerden alırdı, Beyoğlu’ndan, bir pasajdan.' : 'Beyoğlu’na pek gitmezdi; gazetesi Cağaloğlu’ndaydı.'; } },
      { id: 'defter', w: 1.4, k: B4.defter, ifade: { id: 'sd1b', t: 'Defterden de, kaynaklarından da haberim yoktu.' }, c: function (x) { return x.goster('b4-basvuru') ? 'Defteri Nur’a ben verdim, 2019’da. Babası “bir gün lazım olur” demişti.' : 'Haldun işini evde anlatmazdı; defterden de, kaynaklarından da haberim yoktu.'; } },
      { id: 'resim', w: 1.4, k: B4.resim, ifade: { id: 'sd1c', t: 'O resmi ben hatırlamam bile.' }, c: function (x) { return x.celiski('b4-c4') ? 'Nur o resmi çizip altına “Babama” yazmıştı; Haldun onu panosunda tutardı. Defterin şifresini de bu yüzden resme bağlamıştı, sonradan anladım.' : 'Nur küçüktü, çok resim çizerdi. O resmi ben hatırlamam bile.'; } },
      { id: 'haldun', w: 1.4, k: B4.haldun, c: 'Haldun sevgi dolu ama kapalı bir adamdı. Son haftalar çok korkuyordu; kapıyı iki kez kilitliyordu.' },
      { id: 'kaynak', k: B4.kaynak, c: 'Haldun’un polisten bir kaynağı var derlerdi. Ben kimseyi görmedim.' },
      { id: 'zarf', k: B4.zarf, c: 'Zarfı, listeyi sonradan polisten duydum. Haldun bana yalnızca “korkma” derdi.' },
      { id: 'bal', w: 1.4, k: B4.bal, c: 'Haldun öldükten sonra eve bir polis geldi, defteri sordu. Genç, kibar, soğuk. Soyadı Bal’dı galiba. Yok dedim.' },
      { id: 'nevzat', w: 1.4, k: ['nevzat', 'fotografci', 'foto muhabir'], c: 'Nevzat Haldun’un en yakınıydı, cenazede hep arkada durdu. Kendini suçlu sanıyor galiba.' },
      { id: 'nur', w: 1.4, k: ['nur', 'kizim'], c: 'Nur benim gözbebeğim, ama çok sert. Babasına benziyor.' },
      { id: 'olum', k: B4.olum, c: 'Ahmet Gür’ü mahkemede gördüm. Gözlerime bakamadı.' },
      { id: 'gazete', k: B4.gazete, c: 'Gazeteyi sevmezdim. Haldun gazeteyle evlenmiş gibiydi.' },
      { id: 'ret', k: B4.ret, c: 'Nur 2019’da polise gitmiş mi? Bana söylemedi. Kızım çok şey söylemez.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Kimseden şüphelenmem; hepsi çok eski. Ama bir şey var: Haldun’u öldüren de kaynağını öldürtmek isteyen de aynı kişi olabilir.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Seksen iki yaşındayım, kocamın ölümünden beri uyuyamam.' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Çiçek konusunu saklamıştım. Başka bir şey saklamadım.' : 'Yalan söylemem kızım.'; } }
    ],
    devam: { cicek: true, bal: 'Bir daha görmedim.' },
    belge: {
      'b4-ajanda': 'Haldun’un yazısı. [Gözlem: Gözlüğünü indirip satırları izliyor.] Demek yazmış, ben bilmiyordum.',
      'b4-fis': 'Firdevs Hanım’ın tezgâhından... Kristal Pasajı. İşte oradan alırdı.',
      'b4-cozum': '“Çiçekçinin oğlu”... [Gözlem: Başını eğiyor.]',
      _: 'Bu belgeyi bilmiyorum kızım.'
    }
  });

  S.ekle('ana-04/bal', {
    ad: 'Bal', konuAdlari: B4_KONU, serbest: ['Bunu açıklamayacağım.', 'Sorunu düzgün sor.', 'Anlamadım. Kısa ve net.'],
    agirlar: ['b4-ret', 'b4-cozum', 'b4-nur2', 'b4-not'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Tahsin Bal. Altmış dört yaşındayım, komiserim. Bu birimin amiriyim.' },
      { id: 'aksam', k: k(K.aksam, ['3 kasim', 'o gece', '1987']), c: 'Mavi Zarf’ın olay yeri tutanağını ben yazdım. Başka bir şey söyleyecek durumda değilim.' },
      {
        id: 'ret', w: 2, k: k(B4.ret, ['sezer ailesi', 'taniyor', 'taniyor musun', 'tanir']), ifade: function (x) { return (x.goster('b4-ret') || x.celiski('b4-c3')) ? null : { id: 'ba1a', t: 'Sezer ailesiyle hiç ilgim olmadı.' }; },
        c: function (x) {
          if (x.goster('b4-ret') || x.celiski('b4-c3')) return 'İmza benim. Yılda yüzlerce başvuru geçer elimden; hepsini hatırlamam. [Gözlem: Sol elinin üstündeki yanık izini ovuşturuyor.]';
          return 'Sezer ailesiyle hiç ilgim olmadı. O ismi 1987’den sonra duymadım.';
        }
      },
      { id: 'defter', w: 1.6, k: B4.defter, ifade: { id: 'ba1b', t: 'Defterin içinde ne yazdığını bilmem, bilmek de istemem.' }, c: function (x) { return x.goster('b4-cozum') ? 'Bilmek istemedim. Şimdi biliyorum; hoşuma gitmedi.' : 'Defterin içinde ne yazdığını bilmem, bilmek de istemem.'; } },
      { id: 'not', w: 1.6, k: ['not', 'getirme', 'kenar', 'yazdin'], c: function (x) { return x.goster('b4-not') ? 'Evet, yazdım. “Bu defteri bana getirme.” Öfkeliydim. Mavi Zarf’ı kapattık, yeniden kapanmayı bekleyen bir şey yok.' : 'Hangi not? Her başvuruya kenar notu düşerim.'; } },
      { id: 'zarf', k: B4.zarf, ifade: { id: 'ba1c', t: 'Mavi Zarf’ı kapattık; söyleyeceğim bir şey yok.' }, c: 'Mavi Zarf’ı kapattık. Benim bu konuda söyleyeceğim bir şey yok.' },
      { id: 'kaynak', w: 1.4, k: B4.kaynak, c: function (x) { return x.goster('b4-cozum') ? 'Kaynak bir polis olabilir. Emniyette yüzlerce kişi var, bir tek “T. Bal” yok.' : 'Haldun’un kaynağını kimse bilmez.'; } },
      { id: 'tbal', w: 2, k: ['t bal', 'turgut', 'baban', 'babaniz', 'ayni soyad', 'akraba'], c: function (x) { return x.goster('b4-cozum') ? 'İki Bal vardı, biliyorum. Başka bir şey söylemeyeceğim. [Gözlem: Yüzünü çeviriyor.]' : 'Bu konuyu konuşmayacağım.'; } },
      { id: 'nur', w: 1.4, k: ['nur', 'sezer', 'kizi', 'gazeteci'], c: 'Nur Sezer polise güvenmeyen bir kadın. Haklı olabilir. Ama güven kazanılır, istenmez.' },
      { id: 'nevzat', w: 1.4, k: ['nevzat', 'fotografci'], c: 'Nevzat Ay’ı olay yerinde gördüm. Çok korkmuştu.' },
      { id: 'saadet', w: 1.4, k: ['saadet', 'dul'], c: 'Saadet Hanım evde bekliyordu. Bir şey sormadı. Onu rahatsız etmedim.' },
      { id: 'cicek', k: B4.cicek, c: function (x) { return x.goster('b4-fis') ? 'Pasajdan alınmış bir çiçek fişi. Yangında yanan pasaj. Dosyası kapalı.' : 'Çiçekten anlamam.'; } },
      { id: 'resim', k: B4.resim, c: 'Delil kutusundaki bir çocuk resmi. İnsan bakmaz.' },
      { id: 'olum', k: B4.olum, c: 'Ahmet Gür itiraf etti. Dava kapandı.' },
      { id: 'hayri', w: 1.4, k: ['hayri', 'cay'], c: 'Hayri çay getirdi. Hepimize aynı iyilikle.' },
      { id: 'terfi', k: ['terfi', 'emeklilik', 'muavin', 'rutbe', 'ilerlemek'], c: 'Terfi, rütbe... Bunlar benim için çoktan kapanmış başlıklar.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Kaynağı bulmak istiyorsan, defteri çöz. Sonrasını yazarım.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Saçmalama.' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'İmzanın benim olduğunu hatırlamıyormuş gibi yaptım. Küçük bir inattı.' : 'Yalan söylemem.'; } }
    ],
    devam: { ret: true, tbal: 'Konu kapandı.' },
    belge: {
      'b4-ret': 'İmza benim. [Gözlem: Kâğıdı bir kenara itiyor.] Başvuruyu hatırlamıyorum.',
      'b4-not': 'Evet, benim yazım.',
      'b4-cozum': 'Çözüm tutanağını okudum. [Gözlem: Sol elini masaya bastırıyor.]',
      'b4-ajanda': 'Eski bir ajanda. Haldun’un yazısı.',
      _: 'Bu belgeye bir şey diyemem.'
    }
  });
})();
