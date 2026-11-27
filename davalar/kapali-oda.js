/* Dosya: kapali-oda. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'kapali-oda', zorluk: 2,
    no: 'Dosya 2016/0102',
    baslik: 'Kapalı Oda',
    yer: 'Nişantaşı, İstanbul',
    brifing: [
      '2 Ocak 2016 sabahı Nişantaşı’ndaki Kuyu Apartmanı’nın ikinci katında, 4 numaralı dairede Ayten Doğru (34) yatak odasında ölü bulundu. Oda içeriden kilitliydi; anahtar kilidin üzerindeydi, pencere kapalıydı.',
      'Ölüm nedeni karbonmonoksit. Odadaki bacalı doğalgaz sobasının dış bacası apartmanın ışıklığına açılıyor; baca ağzında bir güvercin, dallar ve bir naylon poşet bulundu. Dosyaya “kaza” yazıldı.',
      'Kapalı odaların çoğu kapının değil başka bir yolun hikâyesidir. Kış ortasında kurulmuş bir kuş yuvası da bir yol.'
    ],
    supheliler: [
      { id: 'emre', ad: 'Emre Kılıç', rol: '38, Ayten’in nişanlısı, gaz tesisatçısı.' },
      { id: 'cem', ad: 'Cem Doğru', rol: '42, Ayten’in baba bir ağabeyi, mimar. Üçüncü katta, 6 numarada oturuyor.' },
      { id: 'remzi', ad: 'Remzi Efendi', rol: '61, apartmanın kapıcısı. Bodrum katta oturuyor.' },
      { id: 'selin', ad: 'Selin Aydın', rol: '33, Ayten’in en yakın arkadaşı, avukatı.' }
    ],
    belgeler: [
      {
        id: 'ko-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '2 Ocak 2016, 10.15'], ['Yer', 'Nişantaşı, Kuyu Apt., 2. kat, Daire 4 (ışıklığa bakan arka daire)'], ['Düzenleyen', 'Kom. Yrd. Sinan Erol'], ['Ekler', 'Ek-1: olay yeri fotoğrafları (22 adet). Ek-2: ışıklıktan alınan poşet ve gazete sayfasının parmak izi raporu. Ek-3: dedektör pili parmak izi raporu.']],
        metin: [
          'Ayten Doğru yatağında, uyur pozisyonda. Kapı içeriden kilitli, anahtar kilitte. Kapı kapıcı tarafından omuzla kırılarak açıldı. Yatağın yanında yarı açılmış bir valiz.',
          'Odada bacalı doğalgaz sobası yanık bırakılmış. Soba odadan yanma havası alıyor; dış bacası apartmanın ışıklığına açılıyor. Oda penceresi sokağa bakıyor, kapalı ve içeriden sürgülü.',
          'Tavana takılı karbonmonoksit dedektörünün pili yok. Pil, komodinin çekmecesinde bulundu.',
          'Ölüm nedeni: karbonmonoksit zehirlenmesi. Tahmini ölüm zamanı: 1–2 Ocak gecesi, 02.00 ile 05.00 arası.',
          'Işıklıktan alınan poşet ve içindeki gazete sayfası parmak izi incelemesine gönderildi; rapor dosyaya eklendi (Ek-2).'
        ]
      },
      {
        id: 'ko-baca', grup: 'Olay yeri', tur: 'rapor', ad: 'Işıklık ve baca ek tutanağı',
        alanlar: [['Tarih', '3 Ocak 2016'], ['Yer', 'Işıklık, 2. kat tavan hizası'], ['Düzenleyen', 'Teknik Büro']],
        metin: [
          'Sobanın dış baca ağzı, içine bir naylon market poşeti tıkıştırılarak kapanmış. Poşetin önünde ölü bir güvercin ve bir avuç kuru dal duruyor.',
          'Poşetin içinde katlanmış bir gazete sayfası: 31 Aralık 2015 tarihli Günaydın Haber, 7. sayfa.',
          'Güvercinin boynu kırık. Işıklıkta başka yuva, tüy ya da dışkı izi yok.',
          'Baca hattı içten temiz; tıkanma yalnız dış ağızda.'
        ]
      },
      {
        id: 'ko-plan', grup: 'Olay yeri', tur: 'bulmaca', tip: 'isaretle', mod: 'plan', ad: 'Işıklık kesiti',
        aciklama: 'Teknik Büro’nun ışıklık kesiti. Sobanın dış baca ağzı ikinci kat tavan hizasında, ışıklığın batı duvarında. Pencereden dışarı uzanan bir insan, kol boyundan fazlasına ulaşamaz. Ölçek çizginin üstünde. Baca ağzına hangi açıklıktan ulaşılabilir?',
        sahne: [
          { t: 'kutu', x: 0, y: 0, w: 800, h: 500, renk: 'kagit' },
          { t: 'kutu', x: 180, y: 20, w: 120, h: 460, renk: 'acik' },
          { t: 'kutu', x: 500, y: 20, w: 120, h: 460, renk: 'acik' },
          { t: 'kutu', x: 300, y: 20, w: 200, h: 460, renk: 'beyaz' },
          { t: 'cizgi', x1: 180, y1: 380, x2: 300, y2: 380, renk: 'orta' },
          { t: 'cizgi', x1: 180, y1: 280, x2: 300, y2: 280, renk: 'orta' },
          { t: 'cizgi', x1: 180, y1: 180, x2: 300, y2: 180, renk: 'orta' },
          { t: 'cizgi', x1: 180, y1: 80, x2: 300, y2: 80, renk: 'orta' },
          { t: 'cizgi', x1: 500, y1: 380, x2: 620, y2: 380, renk: 'orta' },
          { t: 'cizgi', x1: 500, y1: 280, x2: 620, y2: 280, renk: 'orta' },
          { t: 'cizgi', x1: 500, y1: 180, x2: 620, y2: 180, renk: 'orta' },
          { t: 'cizgi', x1: 500, y1: 80, x2: 620, y2: 80, renk: 'orta' },
          { t: 'yazi', x: 60, y: 435, yazi: 'Zemin', boy: 12 },
          { t: 'yazi', x: 60, y: 335, yazi: '1. kat', boy: 12 },
          { t: 'yazi', x: 60, y: 235, yazi: '2. kat', boy: 12 },
          { t: 'yazi', x: 60, y: 135, yazi: '3. kat', boy: 12 },
          { t: 'yazi', x: 60, y: 50, yazi: '4. kat', boy: 12 },
          { t: 'kutu', x: 300, y: 196, w: 18, h: 10, renk: 'koyu' },
          { t: 'yazi', x: 322, y: 205, yazi: 'baca ağzı (D4)', boy: 11 },
          { t: 'kutu', x: 292, y: 210, w: 8, h: 50, renk: 'cam' },
          { t: 'yazi', x: 200, y: 245, yazi: 'D4 yatak odası', boy: 10 },
          { t: 'nokta', id: 'd6', x: 300, y: 160, ad: 'D6 banyo' },
          { t: 'nokta', id: 'd8', x: 300, y: 60, ad: 'D8 banyo' },
          { t: 'nokta', id: 'd2', x: 300, y: 330, ad: 'D2 mutfak' },
          { t: 'nokta', id: 'd3', x: 500, y: 230, ad: 'D3 mutfak' },
          { t: 'nokta', id: 'd5', x: 500, y: 130, ad: 'D5 banyo' },
          { t: 'nokta', id: 'cati', x: 400, y: 30, ad: 'Çatı kapağı' },
          { t: 'cizgi', x1: 640, y1: 470, x2: 673, y2: 470, kalin: 3, renk: 'koyu' },
          { t: 'yazi', x: 680, y: 474, yazi: '1 m', boy: 12 }
        ],
        hedefler: [{ id: 'd6', nokta: 'd6', t: '6 numaranın banyo penceresi: baca ağzıyla aynı duvarda, bir kol boyu yukarıda. Işıklıkta oraya uzanılabilecek başka açıklık yok.' }],
        bosMesaj: 'Oradan baca ağzına kol yetmez. Ölçeğe bir daha bak.',
        acar: ['ko-isiklik'],
        basari: 'Teknik Büro’nun ölçüm notu bulundu; dosyada ek tutanağın arkasına zımbalanmamış, ayrı duruyordu.'
      },
      {
        id: 'ko-isiklik', grup: 'Olay yeri', tur: 'rapor', ad: 'Işıklık ölçüm notu', kilitli: true,
        alanlar: [['Tarih', '4 Ocak 2016'], ['Düzenleyen', 'Teknik Büro']],
        metin: [
          'Baca ağzına yalnız 6 numaralı dairenin banyo penceresinden uzanılabilir: aynı duvar, dikey mesafe 0,7 m. Karşı duvardaki pencereler 2,4 m uzakta; çatı kapağı 9 m yukarıda.',
          '6 numaranın banyo penceresinin dış pervazındaki toz tabakasında taze bir sürtünme izi ve pervazın kenarında beyaz naylon lifleri.',
          'Daire 6’nın sahibi Cem Doğru 30 Aralık–2 Ocak arası şehir dışındaydı.'
        ]
      },
      {
        id: 'ko-bakim', grup: 'Evden', tur: 'fis', ad: 'Soba bakım fişi',
        satirlar: ['KILIÇ GAZ TESİSAT', 'Müşteri: Ayten Doğru, Daire 4', 'Tarih: 28 Aralık 2015', 'Yapılan: soba bakımı, baca temizliği', 'Baca temiz, çekiş normal', 'Karbonmonoksit dedektörü takıldı, pil yeni', 'Teknisyen: E. Kılıç']
      },
      {
        id: 'ko-pil', grup: 'Olay yeri', tur: 'rapor', ad: 'Parmak izi raporu (Ek-3)',
        alanlar: [['Tarih', '5 Ocak 2016'], ['Numune', 'Dedektör pili ve kapağı'], ['Laboratuvar', 'Kriminal Büro']],
        metin: [
          'Dedektörden çıkarılan pilin üzerinde tek bir kişiye ait parmak izi var: Emre Kılıç.',
          'Ayten Doğru’nun parmak izi pilde de dedektör kapağında da bulunamadı. Kapakta, pil yuvasının çevresinde yalnız Emre Kılıç’ın izleri.'
        ]
      },
      {
        id: 'ko-anahtar', grup: 'Kayıtlar', tur: 'tablo', ad: 'Kapıcının anahtar defteri',
        aciklama: 'Remzi Efendi’nin tuttuğu defter. Sahibi yokken dairelerin anahtarı kapıcıya bırakılır.',
        sutunlar: ['Tarih', 'Daire', 'Not', 'Verdi', 'Geri aldı'],
        satirlar: [
          ['30 Aralık', '6', 'Cem Bey bıraktı (Uludağ’a gidiyor)', '', '09.00'],
          ['31 Aralık', '6', 'Emre Bey aldı (kombi bakımı)', '15.10', '16.05'],
          ['2 Ocak', '6', 'Cem Bey döndü, aldı', '18.30', '']
        ]
      },
      {
        id: 'ko-otel', grup: 'Kayıtlar', tur: 'fis', ad: 'Uludağ otel faturası (Cem Doğru)',
        satirlar: ['KARDELEN OTEL · ULUDAĞ', 'Oda 214 · Giriş: 30 Aralık 2015 · Çıkış: 2 Ocak 2016', 'Misafirler: Cem Doğru, Selin Aydın', 'Yılbaşı gala yemeği: 2 kişi', '31 Aralık 16.20: kayak kiralama, 2 takım', 'Ödeme: kredi kartı, C. Doğru']
      },
      {
        id: 'ko-gazete', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Remzi Efendi (kapıcı)', kisi: 'Remzi',
        satirlar: [
          { k: 'C', id: 'rm1a', t: 'Her sabah gazeteleri kapılara bırakırım. Cem Bey yokken de bıraktım, iptal etmemişti.' },
          { k: 'C', id: 'rm1b', t: '31 Aralık sabahı Cem Bey’in kapısına gazeteyi koydum. Akşam baktım yoktu. Kimse yokken kim alır, bilmem.' },
          { k: 'C', id: 'rm1c', t: 'Güvercin mi? Kışın yuva yapmazlar beyim, otuz yıldır bu apartmanın kapıcısıyım.' },
          { k: 'C', id: 'rm1d', t: 'Ayten Hanım 1 Ocak gece yarısına doğru geldi, elinde valizi vardı, yorgundu. Ertesi sabah açmayınca kapıyı kırdık.' },
          { k: 'G', t: 'Defterini göğsüne bastırarak oturuyor.' }
        ]
      },
      {
        id: 'ko-mesaj', grup: 'Kayıtlar', tur: 'el', ad: 'Ayten’in arkadaşına mesajları', daktilo: true,
        satirlar: [
          { t: '29 Aralık, Ayten’den Selin’e: “Emre’nin bana anlattığı her şey yalanmış gibi geliyor. Yarın Bursa’ya gidip kendim bakacağım. Emre’ye annemdeyim dedim.”' },
          { t: '31 Aralık 12.40, Ayten’den Selin’e: “Haklıymışım. Yeni yıl değil, yeni hayat. 2’sinde senedi sana getiriyorum, sonra polise gidiyorum.”' },
          { t: '1 Ocak 23.40, Ayten’den Selin’e: “Eve geldim, buz gibi. Sobayı yakıp yatıyorum. Yarın konuşuruz.”' }
        ]
      },
      {
        id: 'ko-emre1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Emre Kılıç (1)', kisi: 'Emre',
        satirlar: [
          { k: 'C', id: 'em1a', t: 'Ayten’le evlenecektik. Aramız çok iyiydi.' },
          { k: 'C', id: 'em1b', t: '31 Aralık’ta bütün gün dükkândaydım, yılbaşı yoğunluğu. Akşam da evdeydim.' },
          { k: 'C', id: 'em1c', t: 'Sobayı 28’inde ben bakıma aldım, baca tertemizdi. Kuş yuvası sonradan olmuş, kader.' },
          { k: 'G', t: 'Konuşurken parmaklarıyla masanın kenarını yokluyor.' },
          { k: 'C', id: 'em1d', t: 'Dedektörün pilini Ayten çıkarmış olmalı. Öterdi, sinir olurdu.' }
        ]
      },
      {
        id: 'ko-cem1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Cem Doğru (1)', kisi: 'Cem',
        satirlar: [
          { k: 'C', id: 'ce1a', t: 'Yılbaşında Uludağ’daydım, 30’undan 2’sine. Faturası var.' },
          { k: 'C', id: 'ce1b', t: 'Benim dairemin anahtarı kimsede yok. Kimse girmez.' },
          { k: 'C', id: 'ce1c', t: 'Ayten’le babamızdan kalan daire yüzünden aramız soğuktu. Satalım diyordum, o istemiyordu. Ortaklığın giderilmesi davası açtım.' },
          { k: 'G', t: 'Mirastan söz ederken sesi yükseliyor, sonra alçalıyor.' }
        ]
      },
      {
        id: 'ko-selin1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Selin Aydın (1)', kisi: 'Selin',
        satirlar: [
          { k: 'C', id: 'sl1a', t: 'Ayten son günlerde Emre’den şüpheleniyordu. Ne olduğunu söylemedi, “önce emin olayım” dedi.' },
          { k: 'C', id: 'sl1b', t: 'Emre ondan dört yüz bin lira borç almıştı, iş için. Senedi ben hazırladım.' },
          { k: 'C', id: 'sl1c', t: 'Yılbaşını İstanbul’da annemlerde geçirdim. Ayten’le yalnız mesajlaştık.' },
          { k: 'G', t: 'Telefonunu masada ters çevirip duruyor.' }
        ]
      },
      {
        id: 'ko-emre2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Emre Kılıç (2)', kisi: 'Emre', kilitli: true,
        satirlar: [
          { k: 'C', id: 'em2a', t: 'Tamam, 31’inde Cem Bey’in dairesine gittim. Kombisine bakacaktım; Cem Bey bir ara söylemişti.' },
          { k: 'C', id: 'em2b', t: 'Banyo penceresini açmadım. Neden açayım? Kombi mutfakta.' },
          { k: 'G', t: 'Soruda pencere geçmiyordu; banyo penceresinden kendisi söz ediyor.' }
        ]
      },
      {
        id: 'ko-cem2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Cem Doğru (2)', kisi: 'Cem', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ce2a', t: 'Unutmuşum, anahtarı Remzi Efendi’ye bırakmıştım. Kombi bakımı mı? Ben öyle bir şey istemedim; kombim geçen yıl takıldı.' },
          { k: 'C', id: 'ce2b', t: 'Döndüğümde banyo penceresi aralıktı. Ben hep kapalı tutarım. Bir de 31’inin gazetesi yoktu kapıda.' }
        ]
      },
      {
        id: 'ko-selin2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Selin Aydın (2)', kisi: 'Selin', kilitli: true,
        satirlar: [
          { k: 'C', id: 'sl2a', t: 'Yılbaşında Uludağ’daydım, Cem’le. Bir yıldır görüşüyoruz. Ayten bilmiyordu; babasının dairesi davasında karşı tarafın avukatıyla yatan biri olmak istemedim.' },
          { k: 'C', id: 'sl2b', t: '31 Aralık öğlen Ayten Bursa’dan aradı: “Karısını gördüm, nikâhlı, iki çocukları var.” Cem yanımdaydı, duydu. Akşam ikimiz de otelden çıkmadık.' },
          { k: 'C', id: 'sl2c', t: 'Ayten Emre’ye bir şey söylemediğini, 2’sinde senedi icraya koyacağımızı söyledi. Ama Bursa’daki kadın kocasını o gün mutlaka aramıştır; Ayten kapısında bağırmış.' }
        ]
      },
      {
        id: 'ko-nufus', grup: 'Kayıtlar', tur: 'rapor', ad: 'Nüfus kaydı ve senet', kilitli: true,
        alanlar: [['Kişi', 'Emre Kılıç'], ['Kaynak', 'Nüfus müdürlüğü, noter'], ['Tarih', '6 Ocak 2016']],
        metin: [
          'Nüfus kaydına göre Emre Kılıç 2009’dan beri evli; eşi ve iki çocuğu Bursa, Osmangazi’de yaşıyor.',
          'Noter kaydı: Emre Kılıç’ın Ayten Doğru’ya 400.000 TL tutarında, 2 Ocak 2016 vadeli bir borç senedi var. Senet ödenmemiş, protesto edilmemiş.'
        ]
      }
    ],
    celiskiler: [
      { id: 'ko-c1', ifade: 'em1b', kanit: 'ko-anahtar', satir: 'r1', acar: ['ko-emre2'], sonuc: 'Emre 31 Aralık’ta bütün gün dükkânda olduğunu söylemişti; kapıcının defterine göre 15.10’da 6 numaranın anahtarını alıp 16.05’te geri vermiş. Emre yeniden sorgulandı.' },
      { id: 'ko-c2', ifade: 'ce1b', kanit: 'ko-anahtar', satir: 'r0', acar: ['ko-cem2'], sonuc: 'Cem dairesinin anahtarının kimsede olmadığını söylemişti; anahtarı 30 Aralık sabahı kendisi kapıcıya bırakmış. Cem yeniden sorgulandı.' },
      { id: 'ko-c3', ifade: 'em1a', kanit: 'ko-mesaj', satir: ['s0', 's1'], acar: ['ko-nufus'], sonuc: 'Emre aralarının çok iyi olduğunu söylemişti; Ayten ona yalan söyleyip Bursa’ya gitmiş, 2 Ocak’ta senetle polise gideceğini yazmış. Emre’nin nüfus ve noter kayıtları araştırıldı.' },
      { id: 'ko-c4', ifade: 'em1d', kanit: 'ko-pil', satir: ['m0', 'm1'], acar: [], sonuc: 'Emre pili Ayten’in çıkardığını söylemişti; pilde de dedektör kapağında da Ayten’in tek bir izi yok, yalnız Emre’nin izleri var.' },
      { id: 'ko-c5', ifade: 'sl1c', kanit: 'ko-otel', satir: 's2', acar: ['ko-selin2'], sonuc: 'Selin yılbaşını İstanbul’da geçirdiğini söylemişti; Uludağ’daki otel faturasında Cem Doğru’yla birlikte onun adı yazıyor. Selin yeniden sorgulandı.' }
    ],
    rapor: {
      katil: {
        soru: 'Ayten Doğru’yu kim öldürdü?',
        secenekler: [
          { id: 'emre', t: 'Emre Kılıç' }, { id: 'cem', t: 'Cem Doğru' }, { id: 'remzi', t: 'Remzi Efendi' },
          { id: 'selin', t: 'Selin Aydın' }, { id: 'kimse', t: 'Kimse; bacayı bir güvercin yuvası tıkadı' }
        ],
        dogru: 'emre'
      },
      yontem: {
        soru: 'Nasıl?',
        secenekler: [
          { id: 'kaza', t: 'Kışın ışıklığa sığınan bir güvercin baca ağzına yuva kurup çekişi kesti; pili olmayan dedektör gazı haber vermedi.' },
          { id: 'baca', t: 'Daire boşken baca ağzı bir üst kattaki pencereden poşet ve ölü bir kuşla tıkandı; dedektörün pili önceden sökülmüştü.' },
          { id: 'bakim', t: 'Bakım günü soba bilerek bozuldu ve baca içten daraltıldı; aynı gün dedektörün pili de sökülüp çekmeceye kondu.' }
        ],
        dogru: 'baca'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'miras', t: 'Babadan kalan dairenin davası; mirasçılardan biri ölünce payı ötekine geçecek, satışın önü açılacaktı.' },
          { id: 'evlilik', t: 'Gizli bir evlilik ve ödenmeyecek bir borç ortaya çıkmıştı; vade günü senetle avukata ve polise gidilecekti.' },
          { id: 'iliski', t: 'Gizli tutulan bir ilişki; duyulursa hem eski bir dostluk hem de yürüyen bir miras davası çökecekti.' },
          { id: 'yonetim', t: 'Apartman yönetimiyle süren bir kavga; işini ve bodrumdaki evini kaybetmek üzere olan birinin öfkesi.' }
        ],
        dogru: 'evlilik'
      },
      kanit: {
        anahtar: ['ko-baca', 'ko-pil', 'ko-anahtar', 'ko-gazete', 'ko-mesaj', 'ko-nufus', 'ko-emre2', 'ko-cem2', 'ko-isiklik', 'ko-bakim', 'ko-olay', 'ko-selin2', 'ko-otel'],
        agirlar: ['ko-isiklik', 'ko-emre2', 'ko-nufus', 'ko-anahtar', 'ko-mesaj', 'ko-pil', 'ko-otel'],
        agir: 2
      }
    },
    iz: {
      belge: 'ko-olay', satir: ['a3', 'm4'],
      bulundu: 'Ek-1 ile Ek-3 dosyada; Ek-2’nin, gazete sayfasının parmak izi raporunun yerinde kurumuş bir karanfil yaprağı. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: Ek-2, bacadaki gazete sayfasının kimin elinden geçtiğini gösteriyordu. Rapor dosyadan çıkınca “kaza” kararına itiraz edecek bir kâğıt kalmadı.',
      kart: {
        baslik: 'Dosya zimmet kartı: 2016/0102',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '04.01.2016 | giriş | H. Kalın    | -',
          '18.01.2016 | çıkış | H. Kalın    | B.Ö.',
          '20.01.2016 | iade  | H. Kalın    | B.Ö.',
          '07.03.2016 | çıkış | H. Kalın    | S.E.',
          '29.09.2016 | iade  | H. Kalın    | S.E.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle.'
      }
    },
    itiraf: [
      'Emre Kılıç (48), ışıklık ölçüm notunu ve pil raporunu yan yana görünce avukatına döndü, sonra konuştu.',
      '“31’i öğlen karım aradı. ‘Kapıma bir kadın geldi’ dedi. Ayten’in 2’sinde senetle polise gideceğini o an anladım. Dört yüz bin, iki ayrı ev, iki ayrı yalan. Hepsi aynı gün çökecekti.',
      'Bakım günü dedektöre pili taktım, Ayten görsün diye öttürdüm, sonra çıkardım. Çekmeceye koydum ki o çıkarmış sansınlar. 31’inde Remzi Efendi’den Cem’in anahtarını aldım. Kapıdaki gazeteyi poşete koydum, banyo penceresinden uzandım. Güvercini sokaktan, sabah bulmuştum.',
      'Kapıyı kendisi kilitledi. Ben o odaya hiç girmedim. On yıl bunu kendime söyledim.”',
      'Senet hiçbir zaman tahsil edilmedi. Selin Aydın ile Cem Doğru 2018’de evlendi; ortaklık davası düştü.'
    ]
  });

  var KO = {
    soba: ['soba', 'baca', 'bakim', 'kombi', 'tesisat', '=gaz', 'dogalgaz', 'karbonmonoksit', 'zehirlen'],
    dedektor: ['dedektor', '=pil', 'pili', 'pilini', 'alarm', 'oter', 'otme', 'ottur'],
    guvercin: ['guvercin', '=kus', 'yuva', '=dal', 'dallar', '=kisin'],
    poset: ['poset', 'naylon', 'gazete', '31 aralik'],
    anahtar: k(K.anahtar, ['anahtar defter', 'kapicinin defter', '6 numara', 'altinci daire']),
    pencere: ['pencere', 'banyo', 'isiklik', 'pervaz'],
    kilit: ['kilitli', 'iceriden', 'icerden', 'kapiyi kir', 'kapali oda', 'surgu'],
    yilbasi: ['yilbasi', 'uludag', 'otel', 'gala', 'tatil', 'kayak'],
    bursa: ['bursa', 'evli', 'nufus', '=karin', '=kariniz', 'cocuklarin', 'nikah'],
    borc: k(K.para, ['senet', '400', 'dort yuz', 'vade', 'icra']),
    miras: k(K.miras, ['babanin daire', 'babamin daire', 'babanizdan', 'satis', 'satmak', 'satalim', 'ortaklik']),
    ayten: ['ayten', 'nisanli', 'kardesin', 'kardesiniz', 'arkadasin'],
    emre: ['emre', 'tesisatci'],
    cem: ['cem', 'agabey', 'ust kat', 'ucuncu kat'],
    remzi: ['remzi', 'kapici'],
    selin: ['selin', 'avukati', 'avukatiniz'],
    yonetim: ['yonetim', 'yonetici', 'aidat', 'isten', 'kovul', 'lojman']
  };
  var KO_AGIR = ['ko-isiklik', 'ko-pil', 'ko-anahtar', 'ko-nufus', 'ko-emre2', 'ko-cem2', 'ko-selin2'];
  var KO_KONU = 'soba ve baca, dedektör, güvercin, gazete, anahtar defteri, banyo penceresi, yılbaşı, borç, Bursa';
  S.ornekEkle('kapali-oda', {
    _: [
      { baslik: 'Oda', sorular: ['Sobanın bakımını kim yaptı?', 'Kapı neden içeriden kilitliydi?', 'Güvercin kışın yuva yapar mı?', 'Ayten o gece kaçta eve geldi?'] },
      { baslik: 'Işıklık', sorular: ['Işıklığa hangi daireler bakıyor?', { q: 'Poşetteki gazete kimin kapısındandı?', gerek: { okundu: 'ko-baca' } }, { q: 'Altı numaranın anahtarı 31 Aralık’ta kimdeydi?', gerek: { okundu: 'ko-anahtar' } }] }
    ],
    emre: [
      { baslik: 'Emre', sorular: ['31 Aralık’ta neredeydin?', 'Ayten’le ne zaman evlenecektiniz?', 'Dedektörü kim taktı?', { q: 'Bursa’da kim var?', gerek: { okundu: 'ko-mesaj' } }, { q: 'Senedin vadesi ne zamandı?', gerek: { okundu: 'ko-nufus' } }] }
    ],
    cem: [
      { baslik: 'Cem', sorular: ['Yılbaşında neredeydin?', 'Babanızın dairesi ne olacaktı?', 'Dairenin anahtarı kimde?', { q: 'Uludağ’a kiminle gittin?', gerek: { okundu: 'ko-otel' } }] }
    ],
    remzi: [
      { baslik: 'Kapıcı', sorular: ['Anahtarları kim alır, kim verir?', 'Gazeteler kaçta kapılara bırakılır?', 'Ayten Hanım’la aranız nasıldı?', { q: '31 Aralık’ta Emre’nin elinde ne vardı?', gerek: { okundu: 'ko-anahtar' } }] }
    ],
    selin: [
      { baslik: 'Selin', sorular: ['Ayten neden şüpheleniyordu?', 'Senedi kim hazırladı?', 'Yılbaşını nerede geçirdin?', { q: 'Cem’le aranızda ne var?', gerek: { okundu: 'ko-otel' } }] }
    ]
  });

  S.ekle('emre', {
    ad: 'Emre', konuAdlari: KO_KONU, agirlar: KO_AGIR,
    serbest: ['Ben tesisatçıyım, bana sobayı sorun. [Gözlem: Parmaklarıyla masanın kenarını yokluyor.]', 'Anlamadım. Ayten’i sorun bana.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Emre Kılıç. Gaz tesisatçısıyım, Şişli’de kendi dükkânım var. Ayten’in nişanlısıyım. Nişanlısıydım.' },
      {
        id: 'ayten', k: KO.ayten, ifade: { id: 'em1a', t: 'Ayten’le aramız çok iyiydi.' }, c: function (x) {
          if (x.goster('ko-mesaj') || x.celiski('ko-c3')) return 'Bursa’ya mı gitmiş? [Gözlem: Mesajı ikinci kez okuyor.] Bana annesinde olduğunu söyledi.';
          return 'Evlenecektik. Aramız çok iyiydi. Baharda düğün vardı.';
        }
      },
      {
        id: 'aksam', k: k(K.aksam, ['31', 'dukkan']), ifade: { id: 'em1b', t: '31 Aralık’ta bütün gün dükkândaydım.' }, c: function (x) {
          if (x.goster('ko-anahtar') || x.celiski('ko-c1')) return 'Tamam, 31’inde Cem Bey’in dairesine gittim. Kombisine bakacaktım. Bir saat sürmedi.';
          return '31 Aralık’ta bütün gün dükkândaydım, yılbaşı yoğunluğu. Akşam da evdeydim. 1 Ocak’ta da öyle.';
        }
      },
      { id: 'soba', k: KO.soba, ifade: { id: 'em1c', t: 'Sobanın bakımını yaptım, baca tertemizdi.' }, c: 'Sobayı 28’inde ben bakıma aldım. Baca tertemizdi, çekiş normaldi. Fişini verdim. [Gözlem: Teknik konuşurken omuzları gevşiyor.]' },
      {
        id: 'dedektor', w: 1.2, k: KO.dedektor, ifade: { id: 'em1d', t: 'Dedektörün pilini Ayten çıkarmış olmalı.' }, c: function (x) {
          if (x.goster('ko-pil') || x.celiski('ko-c4')) return 'Pilin üstünde benim izim olması normal, ben taktım. Ayten’in izi yoksa... eldivenle çıkarmıştır. [Gözlem: Gözlerini kırpıyor.]';
          return 'Ayten çıkarmış olmalı. Öterdi, sinir olurdu.';
        }
      },
      {
        id: 'guvercin', k: KO.guvercin, c: function (x) {
          if (x.goster('ko-baca')) return 'Boynu kırık mı? Belki kedi... [Gözlem: Cümleyi bitirmiyor.]';
          return 'Kuşlar kışın da yuva yapar bazen. Kader.';
        }
      },
      { id: 'poset', k: KO.poset, c: function (x) { return x.goster('ko-baca') ? '31 Aralık gazetesi her kapıda var. Herkes alabilir. [Gözlem: “Her kapıda” derken sesi yükseliyor.]' : 'Hangi poşet?'; } },
      {
        id: 'pencere', k: KO.pencere, c: function (x) {
          if (x.goster('ko-isiklik')) return '[Gözlem: Pervaz satırında duruyor.] Ben kombiye baktım. Pencereyle işim olmaz.';
          if (x.goster('ko-emre2') || x.goster('ko-cem2')) return 'Banyo penceresini açmadım dedim. Kombi mutfakta. [Gözlem: Sesi sertleşiyor.]';
          return 'Hangi pencere?';
        }
      },
      {
        id: 'cem', k: KO.cem, c: function (x) {
          if (x.goster('ko-cem2') || x.celiski('ko-c2')) return 'Cem Bey unutmuştur. Bakım istedi, ben de gittim.';
          return 'Cem Ayten’le babalarının dairesi yüzünden kavgalıydı. Dava açmıştı. Ona bakın bence.';
        }
      },
      {
        id: 'bursa', k: KO.bursa, c: function (x) {
          if (x.goster('ko-nufus')) return 'Evet, evliyim. Ayrılacaktım. Ayten öğrenince... [Gözlem: Susuyor.] Konuşacaktık.';
          return 'Bursa mı? Annem orada, ara sıra giderim.';
        }
      },
      {
        id: 'borc', k: KO.borc, c: function (x) {
          if (x.goster('ko-nufus')) return 'Vadesi 2 Ocak, evet. Ödeyecektim. Biraz zaman isteyecektim.';
          return 'Dükkân için biraz borç aldım, düğünden sonra ödeyecektim.';
        }
      },
      { id: 'kilit', k: KO.kilit, c: 'Kapıyı içeriden kendisi kilitledi. Ben oraya hiç girmedim. Nasıl girerim?' },
      { id: 'anahtar', k: KO.anahtar, c: function (x) { return x.goster('ko-anahtar') || x.celiski('ko-c1') ? 'Remzi Efendi’den aldım, deftere yazdı işte. Kombi için. Bir saat bile sürmedi.' : 'Ayten’in anahtarı bende yoktu. Evlenmeden vermezdi, öyle bir kadındı.'; } },
      { id: 'remzi', k: KO.remzi, c: 'Remzi Efendi her şeyi deftere yazar. Benim tesisatçı olduğumu herkes bilir, anahtar verir.' },
      { id: 'selin', k: KO.selin, c: function (x) { return x.goster('ko-otel') || x.goster('ko-selin2') ? 'Selin Cem’le mi? [Gözlem: Kısa bir gülüş.] Bakın işte. Ayten’in avukatı, karşı tarafın yatağında.' : 'Selin beni hiç sevmedi. Senedi o hazırladı, hep o.'; } },
      { id: 'sence', k: K.sence, c: 'Ben size söyleyeyim: o daireden en çok kim kazanıyordu? Cem. Penceresi de onun.' },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Uzun bir sessizlik.] 31’i öğlen karım aradı. Bir kadın kapıya gelmiş. Ayten’in her şeyi bildiğini o an anladım.',
            'Bakım günü pili taktım, sonra çıkardım. Çekmeceye koydum. 31’inde Cem’in banyo penceresinden ışıklığa uzandım. Poşet, gazete, güvercin.',
            'Kuş yuvası, kış, kaza... Herkes inanacaktı. Kapıyı kendisi kilitledi. Ben o odaya hiç girmedim bile.'
          ], 'Ben Ayten’i seviyordum. [Gözlem: Masanın kenarını bırakıp ellerini kucağına koyuyor.]');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Bazı şeyleri söylemedim, evet. Evliliğimi mesela. Utandım.' : 'Yalan söylemiyorum.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukat istiyorum.' }
    ],
    devam: { aksam: true, dedektor: true, katil: true, soba: 'Bacalı soba. Dış ağız tıkanırsa gaz odaya döner. Bunu her tesisatçı bilir.' },
    belge: {
      'ko-olay': 'Dedektörün pili yok mu? Ayten çıkarmıştır.',
      'ko-baca': '[Gözlem: Gazete satırına gelince okumayı bırakıyor.]',
      'ko-isiklik': '[Gözlem: Notu iki eliyle tutuyor, uzun süre bakıyor.]',
      'ko-bakim': 'Benim fişim. Baca temizdi.',
      'ko-pil': 'Ben taktım, iz olur. [Gözlem: Yutkunuyor.]',
      'ko-anahtar': 'Kombi bakımı için.',
      'ko-mesaj': '[Gözlem: “Bursa’ya gidip kendim bakacağım” satırında yüzü kızarıyor.]',
      'ko-nufus': 'Bunu nereden... [Gözlem: Susuyor.]',
      'ko-cem2': 'Cem Bey unutkan biridir.',
      'ko-otel': 'Bakın, Selin de oradaymış. Bunu kimse söylemedi bana.',
      _: 'Bu belgeyi bilmiyorum.'
    }
  });

  S.ekle('cem', {
    ad: 'Cem', konuAdlari: KO_KONU, agirlar: KO_AGIR,
    serbest: ['Bunu bilmiyorum. Avukatlar konuşsun.', 'Ne sorduğunuzu anlamadım. [Gözlem: Gözlüğünü çıkarıp siliyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Cem Doğru. Ayten’in baba bir ağabeyiyim. Mimarım. Üst katta, 6 numarada otururum.' },
      {
        id: 'aksam', k: k(K.aksam, KO.yilbasi), ifade: { id: 'ce1a', t: 'Yılbaşında Uludağ’daydım, faturası var.' }, c: function (x) {
          if (x.goster('ko-selin2') || x.celiski('ko-c5')) return 'Selin’le birlikteydik, evet. 30’undan 2’sine kadar otelden inmedik. Kayakçı, garson, herkes gördü.';
          return '30 Aralık’tan 2 Ocak’a kadar Uludağ’daydım, otelde. Faturası var.';
        }
      },
      {
        id: 'anahtar', k: KO.anahtar, ifade: { id: 'ce1b', t: 'Dairemin anahtarı kimsede yok.' }, c: function (x) {
          if (x.goster('ko-anahtar') || x.celiski('ko-c2')) return 'Unutmuşum, anahtarı Remzi Efendi’ye bırakmıştım. Her tatilde bırakırım, alışkanlık.';
          return 'Dairemin anahtarı kimsede yok. Kimse girmez.';
        }
      },
      {
        id: 'kombi', k: KO.soba, c: function (x) {
          if (x.goster('ko-anahtar') || x.celiski('ko-c2')) return 'Kombi bakımı mı? Ben öyle bir şey istemedim. Kombim geçen yıl takıldı.';
          return 'Benim kombim yeni, bakımı gelecek yıl.';
        }
      },
      {
        id: 'pencere', k: KO.pencere, c: function (x) {
          if (x.goster('ko-cem2') || x.goster('ko-isiklik')) return 'Döndüğümde banyo penceresi aralıktı. Ben hep kapalı tutarım, ışıklıktan soğuk gelir.';
          return 'Banyom ışıklığa bakar, evet. Ne alaka?';
        }
      },
      { id: 'poset', k: KO.poset, c: function (x) { return x.goster('ko-cem2') || x.goster('ko-baca') ? 'Gazetem yoktu döndüğümde. Remzi Efendi her sabah bırakır. 31’inki eksikti.' : 'Gazeteye abonem, evet. Tatilde iptal etmeyi unuttum.'; } },
      { id: 'miras', k: KO.miras, ifade: { id: 'ce1c', t: 'Babamızın dairesi yüzünden aramız soğuktu.' }, c: 'Babamızdan kalan daire yüzünden aramız soğuktu. Satalım diyordum, o istemiyordu. Dava açtım. [Gözlem: Sesi yükseliyor, sonra alçalıyor.] Ama onu öldürecek kadar değil.' },
      { id: 'ayten', k: KO.ayten, c: 'Annelerimiz ayrı, babamız aynı. Küçükken aynı evde büyüdük. Son yıllarda uzaklaştık. Şimdi pişmanım.' },
      { id: 'emre', k: KO.emre, c: 'Emre’yi sevmezdim. Her şeyi çok iyi bilir gibi davranırdı. Ayten onu tesisat yaparken tanıdı.' },
      { id: 'guvercin', k: KO.guvercin, c: 'Işıklığa yazın güvercin girer, kışın girmez. Penceremi bu yüzden kapalı tutarım.' },
      {
        id: 'selin', k: KO.selin, c: function (x) {
          if (x.goster('ko-otel') || x.goster('ko-selin2') || x.celiski('ko-c5')) return 'Selin’le birlikteyiz. Ayten bilmiyordu. Bunu saklamak cinayet saklamak değil.';
          return 'Ayten’in arkadaşı. Avukatı. Davada karşımdaydı.';
        }
      },
      { id: 'remzi', k: KO.remzi, c: 'Remzi Efendi otuz yıldır burada. Ayten yönetici olunca aralarında bir sürtüşme oldu, sonra yatıştı.' },
      { id: 'bursa', k: KO.bursa, c: function (x) { return x.goster('ko-nufus') ? 'Evli mi? [Gözlem: Gözlüğünü çıkarıyor.] Ayten bunu öğrenmişti demek.' : 'Bursa’yla bir işim yok.'; } },
      { id: 'borc', k: KO.borc, c: function (x) { return x.goster('ko-nufus') ? 'Dört yüz bin mi? Ayten bana hiç söylemedi. Gururluydu.' : 'Ayten’in parası kendi parasıydı. Bilmem.'; } },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('ko-anahtar') ? 'Benim anahtarımı alıp daireme giren adama sorun.' : 'Bilmiyorum. Kaza dediler. Ben de inanmak istedim.'; } },
      { id: 'katil', k: K.katil, c: 'Ben Uludağ’daydım. Kar yağıyordu, yollar kapanmıştı. [Gözlem: Kollarını kavuşturuyor.]' }
    ],
    devam: { aksam: true, anahtar: true },
    belge: {
      'ko-anahtar': 'Bıraktığımı unutmuşum. Emre mi aldı? [Gözlem: Kaşları çatılıyor.] Ben bakım istemedim.',
      'ko-baca': 'Bu ışıklık benim banyomun önü. [Gözlem: Rengi atıyor.]',
      'ko-isiklik': 'Benim pervazım... [Gözlem: Kâğıdı yavaşça bırakıyor.] Ben şehirde değildim, yazıyor.',
      'ko-otel': '[Gözlem: “Misafirler” satırında duruyor.] Evet. Selin’le gittik.',
      'ko-selin2': 'Selin söylemiş. İyi. Yeter artık saklamak.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  S.ekle('remzi', {
    ad: 'Remzi', konuAdlari: KO_KONU,
    serbest: ['Ben bilmem beyim, ben kapıcıyım.', 'Anlamadım beyim. Bir daha sorun.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Remzi. Otuz yıldır bu apartmanın kapıcısıyım beyim. Bodrumda otururum.' },
      { id: 'aksam', k: k(K.aksam, ['1 ocak', 'gece yarisi', 'eve geldi']), ifade: { id: 'rm1d', t: 'Ayten Hanım 1 Ocak gece yarısına doğru geldi.' }, c: 'Ayten Hanım 1 Ocak gece yarısına doğru geldi, elinde valizi vardı. “Remzi Efendi, ev buz gibi, sobayı yakıp yatacağım” dedi. Ertesi sabah açmayınca kapıyı kırdık.' },
      {
        id: 'anahtar', k: KO.anahtar, c: function (x) {
          if (x.goster('ko-anahtar') || x.celiski('ko-c1') || x.celiski('ko-c2')) return '31’inde öğleden sonra Emre Bey geldi, “Cem Bey kombiye bak dedi” dedi. Tesisatçı, tanırım; verdim. Bir saat sonra getirdi. Deftere yazdım.';
          return 'Sahibi yokken anahtarı bana bırakırlar, deftere yazarım. Kim alır, kaçta getirir, hepsi yazılıdır.';
        }
      },
      {
        id: 'emre', k: KO.emre, c: function (x) {
          if (x.goster('ko-anahtar') || x.celiski('ko-c1')) return 'Elinde alet çantası vardı, bir de beyaz bir market poşeti. [Gözlem: Hatırlamaya çalışıyor.] Çıkarken poşet yoktu, sanırım.';
          return 'Emre Bey tesisatçı. Ayten Hanım’ın nişanlısı. Sobasına o bakardı.';
        }
      },
      { id: 'gazete', k: KO.poset, ifade: { id: 'rm1b', t: '31 Aralık’ta Cem Bey’in kapısına gazete koydum, akşam yoktu.' }, c: 'Her sabah gazeteleri kapılara bırakırım. Cem Bey iptal etmemişti. 31’inde koydum, akşama yoktu. Kimse yokken kim alır?' },
      {
        id: 'guvercin', k: KO.guvercin, ifade: { id: 'rm1c', t: 'Güvercinler kışın yuva yapmaz.' }, c: function (x) {
          if (x.goster('ko-baca')) return 'Boynu kırık bir kuş... Yuva yapan kuşun boynu kırılmaz beyim. Kışın yuva da yapmazlar.';
          return 'Kışın yuva yapmazlar beyim. Otuz yıl ışıklığı ben temizledim.';
        }
      },
      { id: 'ayten', k: KO.ayten, c: 'Ayten Hanım iyi kadındı. Sert ama iyi. Yönetici olunca her şeyi deftere geçirtti.' },
      { id: 'soba', k: KO.soba, c: 'Sobasına Emre Bey bakardı. 28’inde geldi, bir saat uğraştı. Ben merdiveni silerken çıktı.' },
      { id: 'kilit', k: KO.kilit, c: 'Kapı içeriden kilitliydi, anahtar kilidin üstünde. Omzumla kırdım. Oda gaz gibi kokmuyordu ama başım döndü.' },
      {
        id: 'cem', k: KO.cem, c: function (x) {
          if (x.goster('ko-cem2') || x.goster('ko-isiklik')) return 'Cem Bey 2 Ocak akşamı döndü, anahtarını aldı. Banyo penceresi açık kalmış, kim açtı diye kızdı.';
          return 'Cem Bey 30’unda sabah anahtarını bıraktı, Uludağ’a gitti. 2’sinde akşam döndü.';
        }
      },
      { id: 'selin', k: KO.selin, c: function (x) { return x.goster('ko-otel') || x.celiski('ko-c5') ? 'Selin Hanım son zamanlarda Cem Bey’e de gelirdi. Akşam gelir, sabah inerdi. Ben kimseye bir şey demedim.' : 'Selin Hanım sık gelirdi. Ayten Hanım’ın avukatı, arkadaşı.'; } },
      { id: 'yonetim', k: KO.yonetim, c: 'Geçen güz Ayten Hanım yönetici oldu, yerime genç biri alınsın dedi. Toplantıda Cem Bey karşı çıktı, kaldım. Kırgındım, saklamam. Ama kırgınlık başka.' },
      { id: 'sence', k: K.sence, c: 'Ben kimseyi suçlamam beyim. Ama o güvercin oraya kendi gitmedi.' },
      { id: 'katil', k: K.katil, c: 'Tövbe estağfurullah. Ben Ayten Hanım’ı kızım gibi severdim. Kırgınlık başka, can başka.' }
    ],
    belge: {
      'ko-anahtar': 'Benim defterim. Saatleri kendi elimle yazdım.',
      'ko-baca': 'Güvercin... kışın... olmaz beyim, ben dedim.',
      'ko-otel': 'Selin Hanım da mı gitmiş? [Gözlem: Başını sallıyor.] Ben bir şey demedim.',
      _: 'Ben okuma yazmayı sonradan öğrendim beyim, siz okuyun.'
    }
  });

  S.ekle('selin', {
    ad: 'Selin', konuAdlari: KO_KONU, agirlar: ['ko-otel', 'ko-selin2'],
    serbest: ['Bunu bilmiyorum.', 'Avukat olarak söyleyeyim: soruyu net sorun.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Selin Aydın. Ayten’in liseden arkadaşıyım. Avukatım.' },
      { id: 'ayten', k: KO.ayten, ifade: { id: 'sl1a', t: 'Ayten Emre’den şüpheleniyordu.' }, c: 'Son günlerde Emre’den şüpheleniyordu. “Önce emin olayım” dedi, ne olduğunu söylemedi.' },
      {
        id: 'bursa', k: k(KO.bursa, K.mesaj), c: function (x) {
          if (x.goster('ko-selin2') || x.celiski('ko-c5')) return '31’inde öğlen Bursa’dan aradı. “Karısını gördüm, nikâhlı, iki çocukları var” dedi. Sesi titriyordu.';
          return '“Bursa’ya gidip kendim bakacağım” yazdı. Sonra “haklıymışım”. 2 Ocak’ta senedi bana getirecekti.';
        }
      },
      { id: 'borc', k: KO.borc, ifade: { id: 'sl1b', t: 'Senedi ben hazırladım.' }, c: 'Emre ondan dört yüz bin lira almıştı, iş için. Senedi ben hazırladım, vadesi 2 Ocak.' },
      {
        id: 'aksam', k: k(K.aksam, KO.yilbasi), ifade: { id: 'sl1c', t: 'Yılbaşını İstanbul’da annemlerde geçirdim.' }, c: function (x) {
          if (x.goster('ko-otel') || x.celiski('ko-c5')) return 'Tamam. Uludağ’daydım, Cem’le. Annemlerde değil. Bunu saklamam yanlıştı.';
          return 'Yılbaşını İstanbul’da annemlerde geçirdim. Ayten’le yalnız mesajlaştık.';
        }
      },
      { id: 'emre', k: KO.emre, c: 'Emre yılbaşında Ayten’i aramadı bile. “Dükkân” dedi. Ayten buna da şaşırmadı.' },
      { id: 'soba', k: KO.soba, c: 'Sobayı Emre kurdu, bakımını Emre yaptı. Ayten tesisattan anlamazdı, ona güvenirdi.' },
      { id: 'guvercin', k: KO.guvercin, c: 'Güvercin mi? Ben kuşlardan anlamam. Ayten ışıklıktan hep şikâyet ederdi, o kadar.' },
      {
        id: 'cem', k: KO.cem, c: function (x) {
          if (x.goster('ko-otel') || x.goster('ko-selin2') || x.celiski('ko-c5')) return 'Cem’le bir yıldır birlikteyiz. Ayten bilmiyordu; davada ben onun avukatıydım. Ayıp olan bu. Cinayet değil.';
          return 'Cem’le miras kavgası vardı, ama Cem kavga ettiği insanı öldürmez, dava açar.';
        }
      },
      { id: 'miras', k: KO.miras, c: 'Ortaklığın giderilmesi davası. Ayten satmak istemiyordu, babasının evi diye. Mahkeme zaten sattıracaktı; kimsenin acelesi yoktu.' },
      { id: 'remzi', k: KO.remzi, c: 'Remzi Efendi’yle Ayten’in yönetim yüzünden bir kırgınlığı vardı. Remzi Efendi bir kuşu bile incitmez.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('ko-selin2') ? 'O gün Bursa’daki kadın kocasını aradıysa... Emre her şeyi öğrenmiştir. Gerisini siz bağlayın.' : 'Ayten’in şüphelendiği adama bakın. Ben avukatım, tahminle konuşmam.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Ayten benim kardeşim gibiydi. Ona yalan söyledim, evet. Öldürmedim.' }
    ],
    devam: { aksam: true, cem: true },
    belge: {
      'ko-mesaj': 'Bunlar benim telefonuma gelen mesajlar. [Gözlem: Sesi kısılıyor.]',
      'ko-nufus': 'Nikâhlı. İki çocuk. Ayten telefonda tam olarak bunu söylemişti.',
      'ko-otel': '[Gözlem: Faturayı görünce gözlerini kapatıyor.] Evet. Oradaydım.',
      _: 'Bunu bilmiyorum.'
    }
  });
})();
