/* Dosya: yardimsever-tanik. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'yardimsever-tanik', zorluk: 2,
    no: 'Dosya 2005/0321',
    baslik: 'Yardımsever Tanık',
    yer: 'Moda, İstanbul',
    brifing: [
      '21 Mart 2005 Pazartesi gecesi emekli hâkim Rıfat Bayar (68), Moda’daki evinin çalışma odasında, masasının başında başına ağır bir cisimle vurulmuş hâlde bulundu.',
      'Cesedi ailenin otuz yıllık doktoru ve dostu Dr. Selami Uzel buldu, polisi de o aradı. Maktulün kırık kol saati 22.15’i gösteriyordu; o saatte doktor evindeydi, oğlu Ankara’da, yeğeni İzmit’teydi. Uşağın parmak izi odadaydı ama ortada bir neden yoktu. Dosya faili meçhul kaldı.',
      'Dosyada herkes o akşamı başka bir saatle anlatıyor. Saatlerden biri yanlışsa, yanlışlığın kimin işine yaradığına bak.'
    ],
    supheliler: [
      { id: 'selami', ad: 'Dr. Selami Uzel', rol: '57, dahiliye uzmanı; ailenin doktoru ve dostu. Cesedi bulan.' },
      { id: 'kazim', ad: 'Kâzım Efendi', rol: '63, evin uşağı.' },
      { id: 'elif', ad: 'Elif Bayar', rol: '29, Rıfat’ın yeğeni, tek mirasçısı. İzmit’te mimar.' },
      { id: 'tolga', ad: 'Tolga Bayar', rol: '40, Rıfat’ın oğlu, Ankara’da öğretmen. Babasıyla küs.' }
    ],
    belgeler: [
      {
        id: 'yt-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '21 Mart 2005, 23.05'], ['Yer', 'Moda, Bayar evi, çalışma odası'], ['Düzenleyen', 'Kom. Yrd. Tahsin Bal']],
        metin: [
          'Maktul masasının başında, öne doğru yığılmış. Başın arka kısmında tek darbe. Yerde ağır bir kristal kül tablası.',
          'Maktulün sol bileğindeki mekanik kol saatinin camı kırık; akrep ve yelkovan 22.15’te durmuş. Olay yerindeki hekim (Dr. Selami Uzel), ölümün “yarım saat kadar önce” olduğunu söyledi.',
          'Polis ihbarı saat 22.40’ta Bayar evinin telefonundan, Dr. Selami Uzel tarafından yapıldı.',
          'Masada dağınık kâğıtlar; bir mektup taslağının yalnız ilk sayfası duruyor, tek satır: “Sevgili dostum, sana yıllardır güvendim ve...” Gerisi yok.',
          'Masa çekmecesinde dört haneli şifreli kilidi olan deri bir günlük.',
          'Masadaki viski bardağında Kâzım Efendi’nin parmak izleri.'
        ]
      },
      {
        id: 'yt-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Adli tıp raporu',
        alanlar: [['Rapor', '23 Mart 2005'], ['Hekim', 'Dr. Necla Aksoy'], ['Maktul', 'Rıfat Bayar, 68']],
        metin: [
          'Ölüm nedeni: başa alınan tek darbe. Vücut ısısı ve ölü katılığına göre ölüm zamanı: 21.15 ile 21.45 arası.',
          'Not: Olay yerinde ilk bulgu veren hekimin “yarım saat önce” tahmini, saat 22.45 itibarıyla bulgularla uyuşmuyor; ölüm en az bir saat önce gerçekleşmiş.'
        ]
      },
      {
        id: 'yt-saatfoto', grup: 'Olay yeri', tur: 'bulmaca', tip: 'isaretle', mod: 'buyutec', ad: 'Kol saatinin fotoğrafı',
        aciklama: 'Olay yeri fotoğrafçısının çektiği yakın plan: maktulün kol saati, kordonundan çıkarılmış hâlde. Darbeyle duran bir saat neye benzer, bu saat neye benziyor? Büyüteçle iki ayrıntıyı bul.',
        sahne: [
          { t: 'kutu', x: 0, y: 0, w: 800, h: 500, renk: 'orta' },
          { t: 'kutu', x: 90, y: 60, w: 620, h: 380, renk: 'acik' },
          { t: 'daire', x: 400, y: 250, r: 158, renk: 'koyu' },
          { t: 'daire', x: 400, y: 250, r: 146, renk: 'kagit' },
          { t: 'yazi', x: 392, y: 128, yazi: '12', boy: 16 },
          { t: 'yazi', x: 525, y: 256, yazi: '3', boy: 16 },
          { t: 'yazi', x: 395, y: 384, yazi: '6', boy: 16 },
          { t: 'yazi', x: 268, y: 256, yazi: '9', boy: 16 },
          { t: 'kutu', x: 462, y: 240, w: 22, h: 16, renk: 'beyaz', yazi: '21', boy: 9, yaziRenk: 'koyu' },
          { t: 'cizgi', x1: 400, y1: 250, x2: 322, y2: 207, kalin: 6, renk: 'koyu' },
          { t: 'cizgi', x1: 400, y1: 250, x2: 512, y2: 250, kalin: 3, renk: 'koyu' },
          { t: 'daire', x: 400, y: 250, r: 7, renk: 'koyu' },
          { t: 'kutu', x: 558, y: 244, w: 16, h: 12, renk: 'orta' },
          { t: 'kutu', x: 574, y: 236, w: 16, h: 28, renk: 'koyu' },
          { t: 'cizgi', x1: 318, y1: 352, x2: 290, y2: 300, kalin: 1, renk: 'orta' },
          { t: 'cizgi', x1: 318, y1: 352, x2: 360, y2: 316, kalin: 1, renk: 'orta' },
          { t: 'cizgi', x1: 318, y1: 352, x2: 372, y2: 372, kalin: 1, renk: 'orta' },
          { t: 'cizgi', x1: 318, y1: 352, x2: 300, y2: 392, kalin: 1, renk: 'orta' },
          { t: 'cizgi', x1: 318, y1: 352, x2: 270, y2: 348, kalin: 1, renk: 'orta' },
          { t: 'daire', x: 318, y: 352, r: 3, renk: 'orta' },
          { t: 'kagit', x: 600, y: 380, w: 100, h: 46, satirlar: ['Delil 4', 'kol saati, sol bilek', '21.03.2005'], boy: 8 }
        ],
        hedefler: [
          { id: 'kurma', x: 580, y: 250, r: 24, t: 'Kurma kolu dışarı çekilmiş: saat, ayar konumunda durdurulmuş.' },
          { id: 'catlak', x: 318, y: 352, r: 26, t: 'Camdaki çatlaklar tek bir noktadan yıldız gibi dağılıyor; kasanın kenarında çizik yok.' }
        ],
        bosMesaj: 'Burada olağan dışı bir şey yok.',
        acar: ['yt-saat'],
        basari: 'İki ayrıntı tutanağa geçti; saat bilirkişiye gönderildi.'
      },
      {
        id: 'yt-saat', grup: 'Olay yeri', tur: 'rapor', ad: 'Kol saati bilirkişi raporu', kilitli: true,
        alanlar: [['Tarih', '24 Mart 2005'], ['Saat', 'Maktulün kol saati, mekanik, takvimli'], ['Bilirkişi', 'Saat ustası Orhan Kalkan']],
        metin: [
          'Saat bir darbeyle durmamış. Kurma kolu ayar konumuna çekilerek durdurulmuş; yelkovan 22.15’e elle getirilmiş. Mekanizmada darbe hasarı yok.',
          'Cam, saat durdurulduktan sonra düz ve sert bir yüzeye bastırılarak kırılmış. Kasanın kenarında düşme izi yok.'
        ]
      },
      {
        id: 'yt-telefon', grup: 'Kayıtlar', tur: 'tablo', ad: 'Sabit hat dökümleri',
        aciklama: 'Türk Telekom yazısı. Uzel evi (Kadıköy) ve Bayar evi (Moda), 21 Mart 2005, 20.00–23.30 arası gelen ve giden aramaların tamamı.',
        sutunlar: ['Hat', 'Saat', 'Arama', 'Süre'],
        satirlar: [
          ['Uzel evi', '21.55', 'Giden: nöbetçi eczane', '2 dk'],
          ['Uzel evi', '22.00–23.30', 'Gelen arama yok', '-'],
          ['Bayar evi', '20.00–22.39', 'Giden arama yok', '-'],
          ['Bayar evi', '22.40', 'Giden: 155 Polis İmdat', '3 dk']
        ]
      },
      {
        id: 'yt-hatice', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Hatice Hanım (hizmetçi)', kisi: 'Hatice',
        satirlar: [
          { k: 'C', id: 'hc1a', t: 'Selami Bey dokuzda geldi, Bey’le odaya kapandılar. Dokuz kırk gibi çıktığını duydum, kapıyı arkasından çekti.' },
          { k: 'C', id: 'hc1b', t: 'Öğleden sonra Tolga Bey geldi, babasıyla yarım saat konuştu. Yıllardır gelmezdi.' },
          { k: 'C', id: 'hc1c', t: 'Selami Bey onu yirmi beş geçe tekrar geldi, “Kâzım aradı, Bey’den ses yokmuş” dedi. Çalışma odasına tek başına girdi, kapıyı kapadı; çeyrek saat sonra polisi buradan aradı.' },
          { k: 'G', t: 'Önlüğünün ucunu parmaklarına doluyor.' }
        ]
      },
      {
        id: 'yt-ilan', grup: 'Evden', tur: 'fis', ad: 'Çerçeveli vefat ilanı (masanın üstünde)',
        satirlar: ['VEFAT', 'Sevgili eşim', 'LEMAN BAYAR', '(1939 – 14 Mart 1997)', 'Seni her gün özlüyorum. R.']
      },
      {
        id: 'yt-gunluk-kilit', grup: 'Evden', tur: 'kasa', ad: 'Rıfat Bayar’ın şifreli günlüğü', kisa: 'günlük',
        aciklama: 'Çekmecede kilitli, deri kaplı bir günlük. Dört haneli şifreli kilit. Kapağın içine kazınmış: “Seni kaybettiğim gün.”',
        sifre: '1403',
        acar: ['yt-gunluk']
      },
      {
        id: 'yt-gunluk', grup: 'Evden', tur: 'el', ad: 'Rıfat Bayar’ın günlüğü (son sayfalar)', kilitli: true,
        satirlar: [
          { t: 's. 48 · 2 Mart. Yine bir zarf. “Leman’ın hastalığında verdiğin karar için sus payı.” Sekizinci yıl. Kim bu kadar şey biliyor?' },
          { t: 's. 49 · 15 Mart. Leman’ın son ilaçlarının reçetesini buldum, eski evrakın arasında. İmza. Dozlar. O dozları bilebilecek tek kişi...' },
          { t: 's. 51 · 21 Mart. Reçetenin fotokopisini bir önceki sayfaya iliştirdim, aslı masada. Bu akşam S. gelecek. Ona doğrudan soracağım. Cevabına göre sabah savcılığa yazarım.' }
        ]
      },
      {
        id: 'yt-selami1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Dr. Selami Uzel', kisi: 'Selami',
        satirlar: [
          { k: 'C', id: 'sn1a', t: 'Dokuzda geldim, Rıfat’ın tansiyonunu ölçtüm, biraz sohbet ettik. Dokuz kırkta çıktım, iyiydi.' },
          { k: 'C', id: 'sn1b', t: 'Eve vardım. On bire doğru... pardon, onu on geçe Kâzım evimi aradı, “Bey’den ses yok” dedi. Hemen döndüm.' },
          { k: 'C', id: 'sn1c', t: 'Kapıyı açtım, Rıfat masadaydı. Kol saati düşerken kırılmış, 22.15’te durmuştu. Demek ki ben çıktıktan sonra biri gelmiş.' },
          { k: 'G', t: 'Gözlüğünü iki kez çıkarıp mendiliyle siliyor.' },
          { k: 'C', id: 'sn1d', t: 'Size her konuda yardımcı olurum. Rıfat otuz yıllık dostumdu.' }
        ]
      },
      {
        id: 'yt-kazim1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Kâzım Efendi (1)', kisi: 'Kâzım',
        satirlar: [
          { k: 'C', id: 'kz1a', t: 'Bey’in çalışma odasına akşam hiç girmedim. Mutfaktaydım.' },
          { k: 'C', id: 'kz1b', t: 'Doktor Bey’i aramadım. Cep telefonum yok; evin telefonuna da o akşam elimi sürmedim.' },
          { k: 'G', t: '“Aramadım” derken kaşlarını kaldırıyor, sesini yükseltiyor.' }
        ]
      },
      {
        id: 'yt-elif1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Elif Bayar', kisi: 'Elif',
        satirlar: [
          { k: 'C', id: 'el1a', t: 'Amcamın tek mirasçısı benim, biliyorum. Ama o akşam İzmit’teydim, bir nişan yemeğindeydim.' },
          { k: 'C', id: 'el1b', t: 'Amcam son yıllarda paraya sıkışmıştı. Her ay bankadan yüklü nakit çekiyordu; nereye gittiğini hiç anlamadım.' }
        ]
      },
      {
        id: 'yt-tolga1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Tolga Bayar (1)', kisi: 'Tolga',
        satirlar: [
          { k: 'C', id: 'to1a', t: 'Babamla yıllardır görüşmüyorum. O eve en son annemin cenazesinde girdim.' },
          { k: 'C', id: 'to1b', t: 'O akşam Ankara’daydım.' }
        ]
      },
      {
        id: 'yt-hatice2', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Hatice Hanım (2)', kisi: 'Hatice', kilitli: true,
        satirlar: [
          { k: 'S', t: '(Tutanak 26 Mart 2005 tarihli; dosyaya değil, tanığın adres kaydına zımbalanmış.)' },
          { k: 'C', id: 'hc2a', t: 'İlk ifademde sormadılar: Selami Bey dokuz kırkta çıkarken mutfağa uğradı. “Rıfat dinleniyor, başı ağrıyor, bu akşam kimse rahatsız etmesin” dedi.' },
          { k: 'C', id: 'hc2b', t: 'Ben de Kâzım’a söyledim. O yüzden kimse kapıyı çalmadı. Kâzım’ın Doktor Bey’i araması için bir sebep yoktu ki.' },
          { k: 'C', id: 'hc2c', t: 'Çıkarken çantasını göğsüne bastırıyordu. Hep elinde sallayarak taşırdı.' }
        ]
      },
      {
        id: 'yt-kazim2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Kâzım Efendi (2)', kisi: 'Kâzım', kilitli: true,
        satirlar: [
          { k: 'C', id: 'kz2a', t: 'Tamam, sekiz buçukta girdim, bir yudum viski aldım. Bey bilmezdi, yıllardır alırım. Utanıyorum.' },
          { k: 'C', id: 'kz2b', t: 'O sırada Bey’in masasında bir mektup vardı, iki üç sayfa, “Sevgili dostum” diye başlıyordu. Polis geldiğinde yalnız ilk sayfa kalmıştı.' }
        ]
      },
      {
        id: 'yt-tolga2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Tolga Bayar (2)', kisi: 'Tolga', kilitli: true,
        satirlar: [
          { k: 'C', id: 'to2a', t: 'Gittim, evet. Babam beni çağırdı. Yıllar sonra ilk kez.' },
          { k: 'C', id: 'to2b', t: '“Biri bana yıllardır şantaj yapıyor, annenin ölümüyle ilgili. Çok yakın biri. Bu akşam yüzüne soracağım” dedi. Adını söylemedi.' },
          { k: 'C', id: 'to2c', t: 'Yedi buçuk uçağıyla Ankara’ya döndüm. Biniş kartı hâlâ cüzdanımda.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'yt-c1', ifade: 'sn1b', kanit: ['yt-telefon', 'yt-kazim1'], satir: { 'yt-telefon': ['r1', 'r2'], 'yt-kazim1': 'kz1b' }, acar: ['yt-hatice2'], sonuc: 'Selami, Kâzım’ın 22.10’da evini aradığını söylemişti. Telefon kaydına göre Uzel evine o saatlerde gelen tek bir arama yok, Bayar evinden de 22.40’a kadar kimse aramamış; Kâzım da o akşam evin telefonuna dokunmadığını, cep telefonu olmadığını söylüyor. Hizmetçinin ikinci ifadesi bulundu.' },
      { id: 'yt-c3', ifade: 'sn1c', kanit: 'yt-saat', satir: ['m0', 'm1'], acar: [], sonuc: 'Selami saatin düşerken kırıldığını söylemişti; bilirkişiye göre saat elle durdurulup 22.15’e getirilmiş, cam sonradan bastırılarak kırılmış.' },
      { id: 'yt-c4', ifade: 'kz1a', kanit: 'yt-olay', satir: 'm5', acar: ['yt-kazim2'], sonuc: 'Kâzım akşam çalışma odasına girmediğini söylemişti; masadaki viski bardağında onun parmak izleri var. Kâzım yeniden ifade verdi.' },
      { id: 'yt-c5', ifade: 'to1a', kanit: 'yt-hatice', satir: 'hc1b', acar: ['yt-tolga2'], sonuc: 'Tolga eve yıllardır girmediğini söylemişti; hizmetçi o öğleden sonra babasıyla yarım saat konuştuğunu anlatıyor. Tolga yeniden ifade verdi.' }
    ],
    rapor: {
      katil: {
        soru: 'Rıfat Bayar’ı kim öldürdü?',
        secenekler: [
          { id: 'selami', t: 'Dr. Selami Uzel' }, { id: 'kazim', t: 'Kâzım Efendi' }, { id: 'elif', t: 'Elif Bayar' },
          { id: 'tolga', t: 'Tolga Bayar' }, { id: 'kimse', t: 'Eve giren tanınmayan bir yabancı' }
        ],
        dogru: 'selami'
      },
      yontem: {
        soru: 'Ne oldu?',
        secenekler: [
          { id: 'yabanci', t: 'Akşamki ziyaretçi çıktıktan sonra eve giren biri 22.15’te kül tablasıyla vurdu; kol saati darbeyle o anda durdu.' },
          { id: 'saat', t: 'Dokuz buçuk sularında kül tablasıyla vuruldu; kol saati elle ileri alınıp kırıldı, ölüm bir saat sonraya taşındı.' },
          { id: 'kaza', t: 'Baş dönmesiyle düşüp başını masanın kenarına çarptı; saat düşerken kırıldı, kül tablası da yere yuvarlandı.' },
          { id: 'viski', t: 'Sekiz buçukta odaya giren biri bir tartışmada vurdu; saat sonradan ayarlanıp suç akşamki ziyaretçiye yıkıldı.' }
        ],
        dogru: 'saat'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'miras', t: 'Tek mirasçıya kalacak ev ve birikim; masrafları büyüyen bir yaşlının mirası beklenmeden alınmak istendi.' },
          { id: 'santaj', t: 'Sekiz yıldır süren bir şantajın sahibi ortaya çıkmıştı; ertesi sabah her şey savcılığa yazılacaktı.' },
          { id: 'hirsizlik', t: 'Yıllardır süren küçük hırsızlıklar ortaya çıkmıştı; uzun bir hizmetin sonu ve kovulma kapıdaydı.' },
          { id: 'kus', t: 'Annenin ölümünden beri süren bir küslük; o gün yeniden açılan eski bir hesap sonunda öfkeye döndü.' }
        ],
        dogru: 'santaj'
      },
      kanit: {
        anahtar: ['yt-saat', 'yt-otopsi', 'yt-telefon', 'yt-gunluk', 'yt-hatice', 'yt-hatice2', 'yt-kazim2', 'yt-tolga2', 'yt-olay', 'yt-selami1', 'yt-kazim1'],
        agirlar: ['yt-saat', 'yt-gunluk', 'yt-hatice2', 'yt-telefon', 'yt-kazim1', 'yt-olay', 'yt-hatice'],
        agir: 2
      }
    },
    iz: {
      belge: 'yt-gunluk', satir: ['s1', 's2'],
      bulundu: '49. sayfa ile 51. sayfa arasında, dipten yırtılmış 50. sayfanın yerinde kurumuş bir karanfil yaprağı. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: elli birinci sayfanın sözünü ettiği reçete fotokopisi, dosyadaki tek imzalı kâğıttı. Sayfa çıkınca günlükte geriye yalnız bir harf kaldı: S.',
      kart: {
        baslik: 'Dosya zimmet kartı: 2005/0321',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '22.03.2005 | giriş | H. Kalın    | -',
          '04.04.2005 | çıkış | H. Kalın    | N.Ö.',
          '11.04.2005 | iade  | H. Kalın    | N.Ö.',
          '09.01.2006 | çıkış | H. Kalın    | R.A.',
          '26.06.2006 | iade  | H. Kalın    | R.A.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle.'
      }
    },
    itiraf: [
      'Dr. Selami Uzel (78), günlüğün sayfa numaralarını ve kendi ev telefonunun dökümünü yan yana görünce uzun süre sustu; sonra konuştu.',
      '“Leman’ın son haftalarında dozları ben yazdım. Acı çekiyordu, Rıfat da istedi. Sonra korktum. Sonra zarflar kolay geldi. Rıfat beni hiç düşünmedi: kendimi ele vermeden onu ele veremezdim. Sekiz yıl.',
      'O akşam reçeteyi önüme koydu. “Sevgili dostum” diye başlayan mektubu da gösterdi; sabah savcılığa gidecekti, kendini de yakacaktı. Kül tablası oradaydı.',
      'Saati ileri aldım, camı masaya bastırdım. Sayfaları çantama koydum. Hatice’ye “rahatsız etmeyin” dedim. Evden eczaneyi aradım, kayıtta görünsün diye. Sonra döndüm ve cesedi buldum. Bulan kişiden kimse şüphelenmez.”',
      'Tolga Bayar (61), annesinin ölümüyle ilgili yeni bir dilekçe verdi. Hatice Hanım’ın 2005’teki ikinci ifadesi yirmi bir yıl sonra ilk kez dosyaya girdi.'
    ]
  });

  var YT = {
    saat: ['kol saati', 'saati', 'saatin', 'kurma', 'yelkovan', '22 15', 'kirik', 'kirilmis', 'durmus'],
    olum: ['olum zaman', 'yarim saat', 'otopsi', 'ne zaman oldu', 'ne zaman ol', 'ilik', 'olu katilig'],
    telefon: k(K.telefon, ['22 10', 'on gece', 'eczane']),
    geri: ['geri don', 'tekrar geld', 'neden dondu', 'icime dog', 'dondun', 'dondunuz', 'geri geld', 'ikinci kez'],
    kul: ['kul tabla', 'kristal', 'vurdu', 'darbe'],
    mektup: ['mektup', 'sevgili dostum', 'sayfa', 'taslak'],
    gunluk: ['gunluk', 'sifre'],
    santaj: ['santaj', 'zarf', 'sus payi'],
    leman: ['leman', 'yenge', 'annen', 'anneniz', 'karisi', 'recete', 'doz', 'hastalik', 'kanser', 'morfin'],
    viski: ['viski', 'bardak', 'icki'],
    canta: ['canta', 'tansiyon', 'muayene'],
    para: k(K.para, K.miras, ['banka', 'nakit']),
    selami: ['selami', 'doktor', 'hekim'],
    kazim: ['kazim', 'usak'],
    elif: ['elif', 'yegen'],
    tolga: ['tolga', 'oglu', 'oglun', 'ogluyla'],
    hatice: ['hatice', 'hizmetci'],
    rifat: ['rifat', 'maktul', 'araniz', 'aranizda', 'iliskiniz', 'amcan', 'amcaniz', 'baban', 'babaniz', 'dostun', 'dostunuz'],
    rahatsiz: ['rahatsiz', 'dinleniyor', 'bas agri'],
    ucak: ['ucak', 'ucag', 'binis', 'havaliman', 'ankara']
  };
  var YT_KONU = 'o akşam, kol saati, ölüm zamanı, telefon, geri dönüş, mektup, günlük, Leman Hanım, şantaj, viski';
  S.ornekEkle('yardimsever-tanik', {
    _: [
      { baslik: 'O akşam', sorular: ['O akşam evde kimler vardı?', 'Rıfat Bey’i en son kim gördü?', 'Tolga o gün eve geldi mi?', { q: 'Viski bardağında kimin izi var?', gerek: { okundu: 'yt-olay' } }] },
      { baslik: 'Geçmiş', sorular: ['Leman Hanım ne zaman öldü?', 'Rıfat Bey’in para sıkıntısı var mıydı?', { q: 'Masadaki mektubun gerisi nerede?', gerek: { okundu: 'yt-olay' } }] }
    ],
    selami: [
      { baslik: 'Doktor', sorular: ['Kaçta çıktınız?', 'Eve vardığınızda ne yaptınız?', 'Neden geri döndünüz?', 'Polisi nereden aradınız?', { q: 'Eczaneyi neden aradınız?', gerek: { okundu: 'yt-telefon' } }, { q: 'Çıkarken Hatice Hanım’a ne dediniz?', gerek: { okundu: 'yt-hatice2' } }, { q: 'Reçeteleri kim yazdı?', gerek: { okundu: 'yt-gunluk' } }] }
    ],
    kazim: [
      { baslik: 'Uşak', sorular: ['Akşam neredeydin?', 'Doktor Bey’i aradın mı?', 'Doktor ikinci gelişinde ne yaptı?', { q: 'Odaya neden girdin?', gerek: { okundu: 'yt-olay' } }] }
    ],
    elif: [
      { baslik: 'Yeğen', sorular: ['Amcanla aranız nasıldı?', 'Amcanın parası nereye gidiyordu?', 'Yengen nasıl öldü?'] }
    ],
    tolga: [
      { baslik: 'Oğul', sorular: ['Babanla neden küstün?', 'O gün neredeydin?', { q: 'Baban sana ne anlattı?', gerek: { okundu: 'yt-tolga2' } }, { q: 'Annenin son haftalarında ne oldu?', gerek: { okundu: 'yt-gunluk' } }] }
    ]
  });

  S.ekle('selami', {
    ad: 'Selami', konuAdlari: YT_KONU, agirlar: ['yt-saat', 'yt-otopsi', 'yt-telefon', 'yt-gunluk', 'yt-hatice2', 'yt-kazim2'],
    serbest: ['Size nasıl yardımcı olabilirim? Sorunuzu biraz açar mısınız? [Gözlem: Gözlüğünü düzeltiyor.]', 'Bunu bilemem. Ama sorun, bildiğim her şeyi anlatırım.'],
    konular: [
      { id: 'selam', w: 0.6, k: K.selam, c: 'İyi günler. Size her konuda yardımcı olmaya hazırım. [Gözlem: Doktor çantası dizlerinin üstünde.]' },
      { id: 'kim', k: K.kim, c: 'Dr. Selami Uzel. Dahiliye uzmanıyım. Otuz yıldır Bayar ailesinin doktoru ve dostuyum.' },
      { id: 'rifat', k: YT.rifat, ifade: { id: 'sn1d', t: 'Rıfat otuz yıllık dostumdu.' }, c: 'Otuz yıllık dostumdu. Leman’dan sonra her hafta uğrardım; tansiyonuna bakar, bir kadeh içerdik. Kardeş gibiydik.' },
      { id: 'aksam', k: k(K.aksam, K.cikis, YT.canta), ifade: { id: 'sn1a', t: 'Dokuz kırkta çıktım, Rıfat iyiydi.' }, c: 'Dokuzda geldim, tansiyonunu ölçtüm, biraz sohbet ettik. Dokuz kırkta çıktım. İyiydi. Eve on dakikada varırım.' },
      {
        id: 'telefon', w: 1.2, k: YT.telefon, ifade: { id: 'sn1b', t: 'Kâzım 22.10’da evimi aradı.' }, c: function (x) {
          if (x.goster('yt-telefon') || x.celiski('yt-c1') || x.celiski('yt-c2')) return 'Dökümde yok mu? Belki cebimden aradı... [Gözlem: Cümlenin ortasında duruyor.] Karıştırmış olabilirim. Yaşlanıyoruz.';
          return 'Onu on geçe Kâzım evimi aradı, “Bey’den ses yok” dedi. Hemen döndüm. Ona beş kala da eczaneyi aramıştım, Rıfat’ın ilacı için.';
        }
      },
      {
        id: 'geri', k: YT.geri, c: function (x) {
          if (x.goster('yt-hatice2')) return '[Gözlem: Çantayı dizlerinden yere indiriyor.] Rahatsız etmeyin dedim, evet. Başı ağrıyordu. Sonra içime doğdu.';
          if (x.goster('yt-telefon') || x.celiski('yt-c1')) return 'Neden mi döndüm? İçime doğdu. Dostumdu.';
          return 'Kâzım aradı, döndüm. Kapıyı açtım, Rıfat masadaydı.';
        }
      },
      {
        id: 'saat', w: 1.1, k: YT.saat, ifade: { id: 'sn1c', t: 'Kol saati düşerken kırılmış, 22.15’te durmuştu.' }, c: function (x) {
          if (x.goster('yt-saat') || x.celiski('yt-c3')) return 'Kurma kolu mu? [Gözlem: Çantasının kayışını sıkıyor.] Bilirkişiler de yanılır. Belki düşerken takıldı.';
          return 'Saati düşerken kırılmış, 22.15’te durmuştu. Demek ki ben çıktıktan sonra biri gelmiş.';
        }
      },
      {
        id: 'olum', k: YT.olum, c: function (x) {
          if (x.goster('yt-otopsi')) return 'Yarım saat dedim, belki bir saat. Olay yerinde, o hâldeyken... Hekimlik kesin bir bilim değildir.';
          return 'Vardığımda vücut henüz ılıktı. Yarım saat kadar önce, derim.';
        }
      },
      {
        id: 'mektup', k: YT.mektup, c: function (x) {
          if (x.goster('yt-kazim2')) return 'Ben görmedim. Kâzım viskiden sonra her şeyi görür. [Gözlem: Çantasına bakmıyor.]';
          return 'Hangi mektup? Rıfat’ın masasında hep kâğıt olurdu.';
        }
      },
      {
        id: 'leman', k: YT.leman, c: function (x) {
          if (x.goster('yt-gunluk')) return '[Gözlem: Yüzü griye dönüyor.] Reçeteler benim imzamla, doğal olarak. Onun doktoruydum.';
          return 'Leman Hanım’ın son ayına kadar doktoruydum. Kanser. Çok acı çekti. Rıfat hiç toparlanamadı.';
        }
      },
      {
        id: 'santaj', k: YT.santaj, c: function (x) {
          if (x.goster('yt-gunluk') || x.goster('yt-tolga2')) return 'Şantaj mı? [Gözlem: Uzun bir sessizlik.] Rıfat bana bundan hiç bahsetmedi.';
          return 'Rıfat’a kim şantaj yapsın? Tertemiz bir hâkimdi.';
        }
      },
      { id: 'gunluk', k: YT.gunluk, c: function (x) { return x.goster('yt-gunluk') ? '“S.”... [Gözlem: Harfe uzun süre bakıyor.] Rıfat’ın çevresinde S. ile başlayan çok kişi vardı.' : 'Bir günlük tuttuğunu bilirdim. İçini bilmem. Kendine dönük bir adamdı.'; } },
      { id: 'kazim', k: k(YT.kazim, YT.viski), c: 'Kâzım yıllardır viskiyi çalar, herkes bilir. Ama Rıfat’a el kaldırmaz. Herhalde.' },
      { id: 'hatice', k: k(YT.hatice, YT.rahatsiz), c: function (x) { return x.goster('yt-hatice2') ? 'Rahatsız etmesinler dedim, evet. Hekim olarak. [Gözlem: Gözlüğünü çıkarıyor.] Bunda ne var?' : 'Hatice Hanım iyi kadındır. Akşamları erken yorulur.'; } },
      { id: 'tolga', k: YT.tolga, c: 'Tolga babasıyla küstü. Ama o gün geldiğini duydum. Bir bakın derim.' },
      { id: 'elif', k: YT.elif, c: 'Tek mirasçı Elif’tir. Ben sadece dostuyum, bana bir şey kalmaz.' },
      { id: 'polis', w: 1.5, k: ['polis', '155', 'ihbar', 'nereden aradin', 'nereden aradiniz'], c: 'Rıfat’ın evinden, çalışma odasındaki telefondan. Saat 22.40’tı. Önce nabzına baktım, sonra aradım.' },
      { id: 'kul', k: YT.kul, c: 'Kristal kül tablası. Ağırdır. Masanın sağında dururdu. [Gözlem: Sağ elinin parmaklarını açıp kapatıyor.]' },
      { id: 'para', k: YT.para, c: function (x) { return x.goster('yt-elif1') ? 'Nakit mi çekiyormuş? Bilmem. Rıfat bana parasından söz etmezdi.' : 'Rıfat’ın parasını bilmem. Ben dostuydum, muhasebecisi değil.'; } },
      { id: 'sence', k: K.sence, c: 'Kapı akşamları kilitlenmezdi. Kâzım’ın parmak izi bardakta. Tolga o gün gelmiş. Ben size yalnız gördüklerimi söylerim.' },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Gözlüğünü çıkarıp masaya koyuyor.] Leman’ın son haftalarında dozları ben yazdım. Acı çekiyordu, Rıfat da istedi. Sonra korktum.',
            'Sonra zarflar kolay geldi. Sekiz yıl. O akşam reçeteyi önüme koydu, “sevgili dostum” diye başlayan mektubu gösterdi. Kül tablası oradaydı.',
            'Saati ben ileri aldım, camı ben kırdım. Sayfaları çantama koydum. Eve gidip geri dönecek, cesedi bulan kişi olacaktım. Bulan kişiden kimse şüphelenmez.'
          ], 'Ben mi? Otuz yıllık dostumu? Bunu size yardım etmek için buradayken söylüyorsunuz. [Gözlem: Gülümsüyor; yüzünün geri kalanı kıpırdamıyor.]');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Bazı saatleri karıştırmış olabilirim. Bu yalan değil, yaş.' : 'Ben size yardım ediyorum.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukata gerek yok. Benim saklayacak bir şeyim yok. [Gözlem: Çantayı ayaklarının arasına alıyor.]' }
    ],
    devam: { telefon: true, saat: true, katil: true, olum: 'Ölü katılığı... evet, başlamıştı. Başlamış olabilir.' },
    belge: {
      'yt-olay': 'Her şey anlattığım gibi.',
      'yt-otopsi': '21.15 ile 21.45... [Gözlem: Raporu katlıyor, açıyor, yeniden katlıyor.] Necla Hanım titiz bir hekimdir.',
      'yt-saat': '[Gözlem: Raporu okurken dudakları kıpırdıyor.] Bilirkişi... yanılmış olmalı.',
      'yt-telefon': 'Evden aranmamış mı? Cepten aramıştır.',
      'yt-kazim1': 'Kâzım unutmuştur. O yaşta insan unutur.',
      'yt-hatice': 'Hatice Hanım o saatte uyuklar.',
      'yt-hatice2': '[Gözlem: Çantayı ayağıyla sandalyenin altına itiyor.] Hekim olarak söyledim.',
      'yt-gunluk': '[Gözlem: “S.” harfine bakıyor. Uzun süre.]',
      'yt-kazim2': 'Kâzım mektup görmüş... [Gözlem: Çantayı ayağıyla geri itiyor.]',
      'yt-tolga2': 'Çok yakın biri... Ailenin içinden biri demek.',
      'yt-ilan': 'Leman. Ne güzel kadındı.',
      _: 'Bu belgeyle ilgili size yardımcı olamam.'
    }
  });

  S.ekle('kazim', {
    ad: 'Kâzım', konuAdlari: YT_KONU, agirlar: ['yt-olay', 'yt-kazim2'],
    serbest: ['Ben bilmem efendim.', 'Anlamadım efendim, bir daha sorar mısınız?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Kâzım. Rıfat Bey’in uşağıyım, otuz bir yıldır.' },
      { id: 'rifat', k: YT.rifat, c: 'Rıfat Bey az konuşan, adil bir efendiydi. Leman Hanım’dan sonra iyice içine kapandı.' },
      { id: 'aksam', k: K.aksam, ifade: { id: 'kz1a', t: 'Akşam çalışma odasına hiç girmedim.' }, c: function (x) { return x.goster('yt-olay') || x.celiski('yt-c4') ? 'Mutfaktaydım. Bir de sekiz buçukta odaya girdim, söyledim. Sonra mutfaktan çıkmadım.' : 'Mutfaktaydım. Hatice’yle akşam yemeğini topladık. Bey çalışma odasından çıkmadı; ben de girmedim.'; } },
      {
        id: 'viski', k: k(YT.viski, ['odaya gir', 'calisma oda']), ifade: { id: 'kz1a', t: 'Bey’in çalışma odasına akşam hiç girmedim.' }, c: function (x) {
          if (x.goster('yt-olay') || x.celiski('yt-c4')) return 'Tamam, sekiz buçukta girdim, bir yudum viski aldım. Bey bilmezdi, yıllardır alırım. Utanıyorum.';
          return 'Bey’in çalışma odasına akşam hiç girmedim.';
        }
      },
      { id: 'telefon', k: YT.telefon, ifade: { id: 'kz1b', t: 'Doktor Bey’i aramadım.' }, c: 'Doktor Bey’i aramadım. Cep telefonum yok efendim. Evin telefonuna da elimi sürmedim. Neden arayayım? Bey’i görmedim bile.' },
      {
        id: 'selami', k: YT.selami, c: function (x) {
          if (x.goster('yt-hatice2') || x.celiski('yt-c1') || x.celiski('yt-c2')) return 'Doktor Bey çıkarken Hatice’ye “rahatsız etmeyin” demiş. Hatice bana söyledi, ben de kapıya gitmedim. On buçuğa doğru geri geldi, kimseye bir şey sormadan doğru odaya gitti.';
          return 'Doktor Bey dokuzda geldi, dokuz kırkta çıktı. On buçuğa doğru da geri geldi.';
        }
      },
      { id: 'mektup', k: YT.mektup, c: function (x) { return x.goster('yt-kazim2') || x.celiski('yt-c4') ? 'Sekiz buçukta masada bir mektup vardı, iki üç sayfa. “Sevgili dostum” diye başlıyordu. Sonra yalnız ilk sayfası kalmış.' : 'Mektup mu? Bey’in kâğıtlarına bakmam.'; } },
      { id: 'tolga', k: YT.tolga, c: 'Tolga Bey öğleden sonra geldi. Babasıyla yarım saat konuştular. Kapıdan çıkarken gözleri kıpkırmızıydı.' },
      { id: 'leman', k: YT.leman, c: 'Leman Hanım... [Gözlem: Gözleri doluyor.] Son haftalarında doktor her gün geliyordu. Sonra her şey sustu bu evde.' },
      { id: 'elif', k: YT.elif, c: 'Elif Hanım ayda bir gelir, amcasının elini öper. O akşam İzmit’teydi.' },
      { id: 'hatice', k: k(YT.hatice, YT.rahatsiz), c: function (x) { return x.goster('yt-hatice2') || x.celiski('yt-c1') || x.celiski('yt-c2') ? 'Hatice dokuz buçuktan sonra kapıya gitmememizi söyledi; Doktor Bey öyle demiş, Bey dinleniyormuş.' : 'Hatice bütün akşam benimle mutfaktaydı. Kapıyı da o açtı.'; } },
      { id: 'para', k: YT.para, c: 'Bey son yıllarda kemer sıkıyordu. Bana maaşımı hep verdi ama.' },
      { id: 'sence', k: K.sence, c: 'Ben kimseyi suçlamam efendim. Bu evde otuz bir yıl yalnız bir şey öğrendim: susmayı.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Rıfat Bey benim ekmeğimdi. Bir yudum viski için mi öldüreceğim?' }
    ],
    belge: { 'yt-olay': 'Bardakta izim var, evet. [Gözlem: Başını öne eğiyor.]', 'yt-telefon': 'Ben aramadım dedim. Kâğıt da diyor işte.', 'yt-selami1': 'Ben mi aramışım? [Gözlem: Kaşları kalkıyor.] Aramadım.', _: 'Ben okumam, siz okuyun.' }
  });

  S.ekle('elif', {
    ad: 'Elif', konuAdlari: YT_KONU,
    serbest: ['Bunu bilmiyorum.', 'Ne sorduğunuzu anlamadım. [Gözlem: Saatine bakıyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Elif Bayar. Rıfat amcamın yeğeniyim. Mimarım, İzmit’te yaşıyorum.' },
      { id: 'rifat', k: YT.rifat, c: 'Amcam beni okuttu. Babam ölünce o baktı bana. Son yıllarda yorgundu, bir şeyden korkuyor gibiydi.' },
      { id: 'aksam', k: K.aksam, ifade: { id: 'el1a', t: 'O akşam İzmit’te bir nişan yemeğindeydim.' }, c: 'O akşam İzmit’teydim, bir arkadaşımın nişan yemeğinde. Elli kişi gördü. Gece yarısı haberi aldım.' },
      { id: 'miras', k: K.miras, ifade: { id: 'el1a', t: 'Amcamın tek mirasçısı benim.' }, c: 'Amcamın tek mirasçısı benim, biliyorum. Ama miras dediğiniz ipotekli bir ev ve bir kütüphane.' },
      { id: 'para', k: k(K.para, ['banka', 'nakit']), ifade: { id: 'el1b', t: 'Amcam her ay bankadan yüklü nakit çekiyordu.' }, c: 'Amcam son yıllarda paraya sıkışmıştı. Her ay bankadan yüklü nakit çekiyordu. Sordum, “borç” dedi, kime olduğunu söylemedi.' },
      { id: 'selami', k: YT.selami, c: 'Amcamın en yakın dostu. Yengemin ölümünden sonra amcam ona çok bağlandı. Ya da bağlı kaldı, bilmiyorum.' },
      { id: 'leman', k: YT.leman, c: 'Yengem 97’de öldü, mart ayında. Amcam her yıl o gün mezarlığa gider, bütün gün kimseyle konuşmazdı.' },
      { id: 'gunluk', k: YT.gunluk, c: 'Günlük tuttuğunu bilirdim. Bana hiç göstermedi. Şifresini sormak aklımdan bile geçmezdi.' },
      { id: 'tolga', k: YT.tolga, c: 'Tolga’yla babası yengemin ölümünden beri küs. Neden, bilmiyorum; ikisi de anlatmadı.' },
      { id: 'kazim', k: k(YT.kazim, YT.viski), c: 'Kâzım Efendi’nin viskiyi sevdiğini herkes bilirdi. Amcam da bilirdi, bilmezden gelirdi.' },
      { id: 'saat', k: YT.saat, c: 'Amcamın saati babasından kalmaydı. Her sabah kendisi kurardı.' },
      { id: 'sence', k: K.sence, c: 'Bilmiyorum. Amcamın parasının nereye gittiğini bulursanız, belki onu da bulursunuz.' },
      { id: 'katil', k: K.katil, c: 'İzmit’teydim. [Gözlem: Sakin, ellerini masaya koyuyor.] Mirası bekleyecek kadar sabırlıyım, öldürecek kadar değil.' }
    ],
    belge: { 'yt-ilan': 'Her yıl o gün mezarlığa giderdi.', 'yt-gunluk': 'Zarflar... [Gözlem: Yüzü değişiyor.] Paralar buraya gitmiş demek.', _: 'Bunu bilmiyorum.' }
  });

  S.ekle('tolga', {
    ad: 'Tolga', konuAdlari: YT_KONU, agirlar: ['yt-hatice', 'yt-tolga2'],
    serbest: ['Bunu bilmiyorum.', 'Babamı sorun. Ya da sormayın. [Gözlem: Çenesi kasılıyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Tolga Bayar. Rıfat Bayar’ın oğluyum. Ankara’da tarih öğretmeniyim.' },
      { id: 'rifat', k: YT.rifat, c: function (x) { return x.goster('yt-hatice') || x.celiski('yt-c5') ? 'O gün barıştık. Sekiz yıl sonra elimi tuttu.' : 'Babamla sekiz yıldır konuşmuyorduk. Annemden beri.'; } },
      {
        id: 'aksam', k: k(K.aksam, ['eve gel', 'eve git', 'gittin', 'geldin']), ifade: { id: 'to1a', t: 'O eve en son annemin cenazesinde girdim.' }, c: function (x) {
          if (x.goster('yt-hatice') || x.celiski('yt-c5')) return 'Gittim, evet. Babam beni çağırdı. Yıllar sonra ilk kez. Yedi buçuk uçağıyla Ankara’ya döndüm.';
          return 'Babamla yıllardır görüşmüyorum. O eve en son annemin cenazesinde girdim. O akşam Ankara’daydım.';
        }
      },
      { id: 'ucak', k: YT.ucak, c: function (x) { return x.goster('yt-tolga2') || x.celiski('yt-c5') ? 'Yedi buçuk uçağı, Atatürk Havalimanı. Biniş kartını size veririm; dokuzda Esenboğa’daydım.' : 'Ankara’da oturuyorum. O akşam evdeydim.'; } },
      { id: 'santaj', k: YT.santaj, c: function (x) { return (x.goster('yt-tolga2') || x.celiski('yt-c5')) ? 'Babam “biri bana yıllardır şantaj yapıyor, annenin ölümüyle ilgili, çok yakın biri” dedi. “Bu akşam yüzüne soracağım.” Adını söylemedi.' : 'Şantaj mı? Bilmiyorum.'; } },
      {
        id: 'leman', k: YT.leman, c: function (x) {
          if (x.goster('yt-gunluk') || x.goster('yt-tolga2')) return 'Annemin son günlerinde babamla doktor bir karar aldı. Dozlarla ilgili. Ben karşı çıktım, kimse dinlemedi. O gün küstük.';
          return 'Annem kanserden öldü. Gerisini konuşmak istemiyorum. [Gözlem: Gözlerini pencereye çeviriyor.]';
        }
      },
      { id: 'selami', k: YT.selami, c: function (x) { return x.goster('yt-gunluk') ? 'Selami amca... [Gözlem: “Amca” kelimesinde dudakları geriliyor.] Annemin son haftalarında her gün evdeydi. Dozları o yazardı.' : 'Selami amca ailenin doktoru. Annemin son haftalarında her gün evdeydi.'; } },
      { id: 'miras', k: YT.para, c: 'Miras umurumda değil. Babam her şeyi Elif’e bıraktı, iyi de yaptı.' },
      { id: 'elif', k: YT.elif, c: 'Elif iyi kızdır. Babama benden iyi baktı.' },
      { id: 'kazim', k: YT.kazim, c: 'Kâzım Efendi beni çocukken bisiklete bindirdi. O adam bir sinek öldürmez.' },
      { id: 'saat', k: YT.saat, c: 'Babamın saati dedemdendi. Asla düşürmezdi; çıkarıp masaya bile koymazdı.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('yt-tolga2') ? 'Çok yakın biri, dedi. Babamın çok yakını kaç kişiydi sanıyorsunuz?' : 'Bilmiyorum. Ben o evden yıllar önce çıktım.'; } },
      { id: 'katil', k: K.katil, c: 'Babamla yıllar sonra barışmıştım. Öğleden sonra. Akşam öldü. [Gözlem: Sesi kırılıyor.]' }
    ],
    devam: { aksam: true, santaj: '“Çok yakın biri.” Bunu iki kez söyledi.' },
    belge: { 'yt-hatice': 'Hatice Hanım beni görmüş demek.', 'yt-gunluk': 'S. ... [Gözlem: Yüzü sertleşiyor.] Biliyordum.', 'yt-ilan': 'Annem.', _: 'Bunu ilk kez görüyorum.' }
  });
})();
