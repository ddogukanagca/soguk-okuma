/* Dosya: ana-15 (Karanfil 15, Alt Arşiv). Final: sorgu odasında Hayri Kalın ile. Dava verisi ve sorgu profilleri. */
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
    id: 'ana-15', ana: 15, zorluk: 3,
    no: 'Karanfil 15', tarih: '12 Mayıs 2026',
    baslik: 'Alt Arşiv',
    yer: 'Eski Kristal Pasajı’nın bodrum deposu, Beyoğlu',
    brifing: [
      'Saat 01.20. Kom. Bal’ın telefonu 23.00’ten beri kapalı; son baz kaydı Beyoğlu’nda eski Kristal Pasajı’nın yerindeki alışveriş merkezi. Güvenlik defteri ve çözülen şifre aynı yeri gösteriyor: otoparkın alt katındaki eski bodrum deposu. Ekip kapıda. İçeride iki kişi var: Bal çayını içmiş, sandalyede yarı bilinçli; karşısında Hayri Kalın oturuyor, ellerini dizlerine koymuş, kaçmıyor.',
      'Masanıza dün gece, siz çıktıktan sonra bir çay bardağı bırakılmış: içi boş, dibinde bir karanfil tanesi. Hayri Kalın’la on beş dakika konuşabilirsiniz; savcı kapıda bekliyor. Elinizdeki her belge ona gösterebileceğiniz bir kanıt: karbon nüsha, mektup, acil fişi, sizin kendi raporlarınızın özeti ve annesinin fotoğrafı. Bal’ın durumu kötüleşiyor; ambulans yolda.',
      'Dosya bu gece bitecek. Nasıl bittiği, sorularınıza ve gösterdiğiniz belgelere bağlı. Savcı Ferda Aral.'
    ],
    supheliler: [
      { id: 'hayri', ad: 'Hayri Kalın', rol: '64, arşiv memuru; “Karanfil”. 14 Mayıs’ta yaş haddinden emekli olacaktı.' },
      { id: 'bal', ad: 'Tahsin Bal', rol: '64, komiser; lorazepamlı çayı içti, yarı bilinçli. Hedef.' },
      { id: 'ana15-hekim', ad: 'Dr. Murat Ilgaz', rol: '52, olay yerine ambulansla gelen kardiyolog; Bal’ın doktoru.' }
    ],
    belgeler: [
      {
        id: 'b15-emir', grup: 'Savcılık', tur: 'rapor', ad: 'Savcılık yazısı: 12 Mayıs 01.20',
        alanlar: [['Tarih', '12 Mayıs 2026, 01.20'], ['Yazan', 'Savcı Ferda Aral'], ['Konu', 'Eski Kristal Pasajı bodrum deposunda baskın öncesi görüşme']],
        metin: [
          'Depo kapısı 01.12’de açıldı; içeride iki kişi: Kom. Tahsin Bal, Hayri Kalın. Hayri Kalın silahsız, teslim olmuyor ama direnmiyor. Bal’ın durumu için ambulans çağrıldı.',
          'Görüşme izni: on beş dakika, savcı gözetiminde. Hayri Kalın’la konuşma birimin yeni üyesi tarafından yapılacak; çünkü “o masayı topladığı tek kişi o.”',
          'Rapor yazılırken dört şey cevaplanmalı: Karanfil kim; 1994 yangınını kim çıkardı, kim örttü; Bal 1994’te ne yaptı; Hayri neden 2024’ten sonra başladı. Bir de bir seçim var.'
        ]
      },
      {
        id: 'b15-zaman', grup: 'Savcılık', tur: 'tablo', ad: 'Savcılık kayıt özeti: 1994/0512 zamanaşımı hesabı',
        aciklama: 'Cumhuriyet Savcılığı’nın 2024 tarihli iç yazısından özet. Hukuki hesap savcılığa aittir; burada yalnız tarihler.',
        sutunlar: ['Tarih', 'Kayıt', 'Zamanaşımına etkisi'],
        satirlar: [
          ['12 Mayıs 1994', 'Suç tarihi: kasten yangın, üç ölü.', 'Süre başlar; olağan süre 12 Mayıs 2014’te dolacaktı.'],
          ['Haziran 2004', 'İsimsiz bir ihbar üzerine soruşturma açıldı; 17 Haziran’da Selçuk Ayvaz şüpheli sıfatıyla ifade verdi.', 'Süreyi kesti; süre uzadı. Üst sınır: otuz yıl.'],
          ['Eylül 2004', 'İhbar dosyası “yeterli delil yok” diye arşive kaldırıldı.', 'Yeni işlem yok.'],
          ['12 Mayıs 2024', 'Otuz yıllık üst sınır doldu.', 'Dava zamanaşımına uğradı; kimse yargılanamaz.']
        ]
      },
      {
        id: 'b15-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri: eski depo (01.30)',
        alanlar: [['Tarih', '12 Mayıs 2026, 01.30'], ['Yer', 'Otopark alt katı, eski bodrum deposu'], ['Düzenleyen', 'Polis Memuru Burak Aslan']],
        metin: [
          'Depo 6 x 8 metre, tavanı alçak; duvarlarda yanık izi 1994’ten kalma, kâğıt gibi soluk. Ortada bir masa, iki sandalye. Masada termos, iki bardak; Bal’ın bardağı boş, dibinde karanfil tanesi.',
          'Hayri Kalın’ın sandalyesinin yanında, masaya yakın bir yerde bez bir torba: içinde kibrit, bir kapaklı şişe gaz yağı ve eski bir mektup zarfı. Ekip kapıda bekliyor; Hayri silahsız olduğu ve görüşme izni sürdüğü için savcı torbaya müdahaleyi ertelemiştir.',
          'Bal’ın nabzı yavaş; Dr. Murat Ilgaz ambulansla yoldadır. Çay lorazepamlı olabilir.'
        ]
      },
      {
        id: 'b15-karbon', grup: 'Kanıt kartları', tur: 'el', ad: 'Kanıt kartı 1: Bal’ın karbon nüshası (12 Mayıs 1994, 03.50)',
        satirlar: [
          { t: 'Kontak değil. Gaz yağı kokusu, iki ayrı odak.' },
          { t: 'İlk çıkardığım kişi saatçi Yusuf Demirci’ydi; kapıda yatıyordu, nefesi yoktu.' },
          { t: 'Çıkardığım ikinci kişi: tezgâhtaki genç adam, Firdevs Hanım’ın oğlu, şuursuz.' },
          { t: 'Kom. Mua. T. Bal' }
        ]
      },
      {
        id: 'b15-mektup', grup: 'Kanıt kartları', tur: 'el', ad: 'Kanıt kartı 2: Nazmi Uçar’ın mektubu (3 Haziran 1995)',
        satirlar: [
          { t: 'Hayri oğlum, ben yaptım. Selçuk Bey’in parasıyla, iki yerden gaz yağı döktüm. Annen içerideydi, bilmiyordum.' },
          { t: 'Yazıp bırakıyorum ki bir gün biri okusun. Beni bağışla. Nazmi.' },
          { t: 'Kenarda yeşil mürekkeple: “Yazan bagışlanır.”' }
        ]
      },
      {
        id: 'b15-acil', grup: 'Kanıt kartları', tur: 'tablo', ad: 'Kanıt kartı 3: acil kayıt fişi (12 Mayıs 1994)',
        aciklama: 'Beyoğlu Devlet Hastanesi acil servis kayıt fişi.',
        sutunlar: ['Alan', 'Kayıt'],
        satirlar: [
          ['Hasta', 'Hayri Kalın, 32; bilinci kapalı'],
          ['Getiren', 'İtfaiye ekibi (resmî); refakat: Kom. Mua. T. Bal'],
          ['Yakını', 'Firdevs Durmaz, anne; olay yerinde']
        ]
      },
      {
        id: 'b15-ozet', grup: 'Kanıt kartları', tur: 'rapor', ad: 'Kanıt kartı 4: raporlarının özeti',
        alanlar: [['Kayıt', 'Kapanan dosyalar: {{izSayisi}} iz'], ['Son dosya', '{{sonDosya}}'], ['Not', 'Sizin raporlarınızın savcılıktaki özeti']],
        metin: [
          'Birim bugüne kadar on dört bölümü ve panodaki izleri kapattı. Her kapanışta Hayri Kalın’ın kayıtları yeniden okundu: teslim eden sütunu, iç işlemler, çay, masa.',
          'Bu özetin kenarında yeşil mürekkeple, Hayri Kalın’ın yazısıyla bir satır var: “İyi yazdı.” (Özet dün akşam masasına bırakılmış.)'
        ]
      },
      {
        id: 'b15-foto', grup: 'Kanıt kartları', tur: 'rapor', ad: 'Kanıt kartı 5: annesinin fotoğrafı',
        alanlar: [['Yer', 'Hayri’nin evinde yatağın üstünde'], ['Arka yüz', 'El yazısıyla: “Annem, Firdevs. 1988.”']],
        metin: [
          'Beyoğlu’ndaki çiçek tezgâhının arkasında, önlüklü, gülen yaşlıca bir kadın. Yanında yirmi yedi yaşında bir adam duruyor; eldivensiz sol eliyle bir demet karanfil tutuyor.',
          'Fotoğrafın kenarında, kurutulmuş, kenarları dişli, kırmızıdan kahveye dönmüş tek bir karanfil yaprağı.'
        ]
      },
      {
        id: 'b15-not', grup: 'Olay yeri', tur: 'el', ad: 'Bal’ın cebinden çıkan not (11 Mayıs)',
        satirlar: [
          { t: 'Mavi tükenmez kalemle, Turgut Bal’ın el yazısı taklidiyle:' },
          { t: 'Tahsin, 12 Mayıs, pasajın altı, bodrum, 7 numaralı kapı. Kimseye söyleme, şaşırma. Son sayfa. T.B.' },
          { t: 'Yazı uzmanı notu: B14’teki çalışma sayfasının dokuzuncu denemesiyle aynı el; K, y, ş ve 7 kalıpları Hayri Kalın’ın iç işlem defteriyle ortaktır.' }
        ]
      },
      {
        id: 'b15-izgara', grup: 'Zaman', tur: 'bulmaca', tip: 'izgara', ad: 'Dört vaka, bir hedef, mazeret kayıtları',
        aciklama: 'Hayri Kalın’ın kayıtlarla kurduğu mazeretleri vaka vaka eşleştir. Her satıra tek bir mazeret türü düşer; “taklit” yalnız Hayri’nin yapmadığı olaya, “henüz yok” yalnız bu geceye aittir. İpuçları dosyalardan: tarihler, günler ve kayıtlar.',
        satirlar: ['Vedat Karaca (14 Ocak)', 'Selçuk Ayvaz (24 Mart)', 'Rauf Ateşli (2 Mayıs)', 'Sinan Erol (8 Mayıs)', 'Tahsin Bal (12 Mayıs)'],
        sutunlar: ['Tam gün hastalık raporu', 'Taklitçi oğul; Hayri’nin kaydı yok', 'Cumartesi gönüllü mesai ve kart', 'Cuma öğleden sonra revir raporu', 'Henüz kayıt yok'],
        ipuclari: [
          'Tam gün raporla örtülen olay haftanın ortasında, yılın ilk ayında; arşiv o gün kapalı olmadığı hâlde Hayri evde “istirahatteydi”.',
          'Kart kaydıyla mazeret kurulabilen tek olay hafta sonuna düştü; kuyu okuyucuya girmiyordu.',
          'Hayri’nin adı Mart olayında hiçbir kayıtta yok; olay taklitti.',
          'Revir raporu mayısın ikinci cuması öğleden sonra yazıldı; aynı gün kazan dairesinde bir cinayet vardı.',
          'Henüz gerçekleşmemiş olay için mazeret yok; çünkü bu gece “mazeret” gerekmiyor.'
        ],
        dogru: {
          'Vedat Karaca (14 Ocak)': 'Tam gün hastalık raporu',
          'Selçuk Ayvaz (24 Mart)': 'Taklitçi oğul; Hayri’nin kaydı yok',
          'Rauf Ateşli (2 Mayıs)': 'Cumartesi gönüllü mesai ve kart',
          'Sinan Erol (8 Mayıs)': 'Cuma öğleden sonra revir raporu',
          'Tahsin Bal (12 Mayıs)': 'Henüz kayıt yok'
        },
        acar: ['b15-kimya'],
        basari: 'Mazeretler eşleşti: üç “Karanfil” olayının üçü de kayıtla örtülmüş; dördüncüsü taklit; beşincisi bu gece. Laboratuvarın termos raporu dosyaya girdi.'
      },
      {
        id: 'b15-kimya', grup: 'Olay yeri', tur: 'rapor', ad: 'Kriminal laboratuvar: termos ve bardak', kilitli: true,
        alanlar: [['Tarih', '12 Mayıs 2026, 01.55'], ['Hazırlayan', 'Dr. Ayten Korkmaz'], ['Konu', 'Depodaki termos ve iki bardak']],
        metin: [
          'Termostaki çay demlikte demlenmiş siyah çaydır; içinde karanfil tanesi ve çözünmüş lorazepam vardır. Bu lorazepam, 2 Mayıs’ta Florya’daki bardak artığında ve Rauf Ateşli’nin mide içeriğinde, 8 Mayıs’ta Sinan Erol’un mide içeriğinde saptanan lorazepamla aynı üretim partisindendir.',
          'İkinci bardak (Hayri Kalın’ın bardağı) temizdir; yalnız çay ve bir karanfil tanesi. Hayri Kalın çayı kendi içmemiştir.',
          'Termos, 8 Mayıs’ta kazan dairesinde bulunan termosla aynı marka ve aynı seridendir; ikisi de hiçbir bina envanterinde kayıtlı değildir.'
        ]
      },
      {
        id: 'b15-sezar', grup: 'Evden', tur: 'bulmaca', tip: 'sezar', mod: 'anahtar', anahtar: 'YAZAN', ad: 'Pano arkalığındaki zarfın şifreli satırı',
        aciklama: 'Birimin panosunun arkalığından çıkan bir zarfın üstünde şifreli bir satır var; Hayri Kalın yazmış, yeşil mürekkeple. Anahtar, Nazmi’nin mektubunun kenarındaki kuralın ilk sözcüğüdür. Kopyaların nerede olduğunu söylüyor.',
        sifreli: 'İOÖYNJAP PNLOMUÇ YRJABĞĞHNRY',
        cevap: 'Kopyalar panonun arkalığında',
        acar: ['b15-sonsayfa'],
        basari: 'Satır çözüldü; arkalığın içindeki kopyaların listesi dosyaya girdi.'
      },
      {
        id: 'b15-sonsayfa', grup: 'Evden', tur: 'rapor', ad: 'Pano arkalığından çıkan zarf: kayıp sayfaların kopyaları', kilitli: true,
        alanlar: [['Zarf', 'Yeşil mürekkeple: “Son sayfa.”'], ['İçerik', 'On dört dosyadan çıkarılan otuz bir sayfanın fotokopisi ve 1994/0512 Ek-3 (yaralı listesi)']],
        metin: [
          'Fotokopilerin her birinin köşesinde dosya numarası ve çıkarılma tarihi el yazısıyla yazılı. Ek-3: “Yaralı: 2. Hayri Kalın (32), duman zehirlenmesi; Tahsin Bal (32), sol el yanığı.”',
          'Zarfın içinde bir kâğıt daha: “Gerçeği yazanı bağışlarım. Yazmayanı bağışlayamam. Beni de bir gün biri yazsın.”'
        ]
      },
      {
        id: 'b15-hayri1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Hayri Kalın (01.40)', kisi: 'Hayri',
        satirlar: [
          { k: 'C', id: 'hy15a', t: 'Komiserim buraya kendi isteğiyle geldi; ben yalnız çay getirdim.' },
          { k: 'C', id: 'hy15b', t: 'Çay her zamanki çay Komiserim; içinde bir karanfil tanesinden başka bir şey yok.' },
          { k: 'C', id: 'hy15c', t: '1994 gecesi arşivdeydim; annem yıllar önce rahmetli oldu.' },
          { k: 'C', id: 'hy15d', t: 'Nazmi diye biri bana hiçbir şey yazmadı.' },
          { k: 'C', id: 'hy15e', t: 'Torbadaki gaz yağı bende ev işi için duran bir şişedir; kimseyi yakmak istemedim.' },
          { k: 'G', t: 'Sol elindeki eldivenin parmak uçlarını tek tek düzeltiyor.' }
        ]
      },
      {
        id: 'b15-hayri2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Hayri Kalın (ikinci)', kisi: 'Hayri', kilitli: true,
        satirlar: [
          { k: 'C', id: 'hy25a', t: 'Notu ben yazdım; babasının yazısıyla yirmi kez denedim. Komiserim inanır diye.' },
          { k: 'C', id: 'hy25b', t: 'Çayda yatıştırıcı vardı. Rauf Bey’e de, Sinan Bey’e de aynısı. İlaç annemin eczanesinden değil; dışarıdan aldım.' },
          { k: 'C', id: 'hy25c', t: 'O gece tezgâhtaydım; annemi toplamaya gelmiştim. Gözlerimi açtığımda hastanedeydim. Komiserim yanımdaydı.' }
        ]
      },
      {
        id: 'b15-hayri3', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Hayri Kalın (üçüncü)', kisi: 'Hayri', kilitli: true,
        satirlar: [
          { k: 'C', id: 'hy35a', t: 'Nazmi mektubu yazdı; ben okudum. “Yazan bağışlanır” dedim. Kural oradan.' },
          { k: 'C', id: 'hy35b', t: 'Vedat’ı, Rauf’u, Sinan’ı ben öldürdüm. Ayvaz’ı oğlu öldürdü; adını bile kullandılar.' },
          { k: 'C', id: 'hy35c', t: 'Komiserim beni dumandan çıkardı; ben onu şimdi çıkarmak istemedim. Bunu yazmayacaktım.' },
          { k: 'C', id: 'hy35d', t: 'Eldiveni kâğıt kesmesin diye takmadım. Sol elimdeki yanık Komiserimin elindekiyle aynı geceden; biri bir gün karşılaştırır diye korktum. Kamerada da elim hep cepteydi.' },
          { k: 'C', id: 'hy35e', t: 'Komiserim tutanağı kendi eliyle yazdı, otuz iki yıl sustu. Ben onu da yazmayan sayıyordum.' }
        ]
      },
      {
        id: 'b15-bal1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Tahsin Bal (01.45)', kisi: 'Bal',
        satirlar: [
          { k: 'C', id: 'ba15a', t: 'Notu babamdan sandım; sabaha karşı evimden çıktım, buraya geldim.' },
          { k: 'C', id: 'ba15b', t: 'Hayri çayı verdi; her gün veriyor. Bu sefer farklı bir kokusu vardı.' },
          { k: 'C', id: 'ba15c', t: '1987’de panodaki faturayı açıp listeye baktım; babamın adı vardı. Gidip babama söyledim. Beşinci satırı o karaladı, zarfı kutuya koydu. Ben itiraz ettim ama savcılığa gitmedim.' },
          { k: 'G', t: 'Gözleri yarı kapalı; sol eli masanın üstünde duruyor.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'b15-c1', ifade: 'hy15a', kanit: 'b15-not', satir: ['s1', 's2'], acar: ['b15-hayri2'], sonuc: 'Hayri Bal’ın buraya kendi isteğiyle geldiğini söylemişti; cebinden çıkan not Turgut Bal’ın taklit edilmiş yazısıyla “Tahsin, 12 Mayıs, pasajın altı” diyor ve Hayri’nin elinden çıkmış. Hayri yeniden ifade verdi.' },
      { id: 'b15-c2', ifade: 'hy15b', kanit: 'b15-kimya', satir: 'm0', acar: [], sonuc: 'Hayri çayda karanfil tanesinden başka bir şey olmadığını söylemişti; laboratuvar termosta çözünmüş lorazepam buldu ve aynı üretim partisinin 2 Mayıs’ta Florya’daki bardak artığında ve 8 Mayıs’ta Sinan Erol’un mide içeriğinde de bulunduğunu bildirdi.' },
      { id: 'b15-c3', ifade: 'hy15c', kanit: 'b15-acil', satir: ['r0', 'r2'], acar: [], sonuc: 'Hayri 1994 gecesi arşivde olduğunu, annesinin yıllar önce öldüğünü söylemişti; acil fişinde bilinci kapalı Hayri Kalın, yakını Firdevs Durmaz; olay yerinde.' },
      { id: 'b15-c4', ifade: 'hy15d', kanit: 'b15-mektup', satir: ['s0', 's1'], acar: ['b15-hayri3'], sonuc: 'Hayri Nazmi adında birinin ona hiçbir şey yazmadığını söylemişti; mektup “Hayri oğlum” diye başlıyor ve kenarında yeşil mürekkeple onun kuralı yazılı. Hayri yeniden ifade verdi.' },
      { id: 'b15-c5', ifade: 'hy15e', kanit: 'b15-olay', satir: 'm1', acar: [], sonuc: 'Hayri gaz yağının ev işi için olduğunu söylemişti; torbada kibrit, şişe ve eski bir mektup zarfı var; yangın yaktığı depodaki masanın yanında.' }
    ],
    rapor: {
      sorular: [
        {
          id: 'karanfil', soru: 'Karanfil kimdir?',
          secenekler: [
            { id: 'hayri', t: 'Kayıtları tutan arşiv memuru; annesi pasajda ölen çiçekçinin oğlu.' },
            { id: 'bal', t: 'Babasının izini temizlemek için birimi kuran komiser.' },
            { id: 'muz', t: 'Otuz yıl göz yumup şimdi hesap soran eski arşiv şefi.' },
            { id: 'sinan', t: 'Çiçekçinin eski çırağı; ağı bırakıp eski ustasını gömen komiser.' }
          ],
          dogru: 'hayri',
          ret: 'Savcı: “Mürekkep, daktilo, el yazısı, mazeret: hangi isimde buluşuyor? On beş dakikadır aynı kişinin karşısında oturuyorsunuz.”'
        },
        {
          id: 'yangin', soru: '1994 yangınını kim çıkardı, kim yaptırdı, kim örttü?',
          secenekler: [
            { id: 'nazmi', t: 'Bekçi Nazmi çıkardı, Selçuk Ayvaz yaptırdı, Şube Müdür V. Turgut Bal kontak diyerek örttü.' },
            { id: 'cevat', t: 'Elektrikçi Cevat ihmal etti, Selçuk Ayvaz örttü, Turgut Bal yalnız tutanağı imzaladı.' },
            { id: 'vedat', t: 'Vedat Karaca çıkarttı, Selçuk Ayvaz örttü, Nazmi tanıklık etti.' },
            { id: 'tahsin', t: 'Nazmi çıkardı, Selçuk Ayvaz yaptırdı, Tahsin Bal kontak diyerek örttü.' }
          ],
          dogru: 'nazmi',
          ret: 'Savcı: “Mektupta kim yaktığını söylüyor, kimin parasıyla; tutanağın onayında hangi imza var? Üçünü ayrı ayrı yazın.”'
        },
        {
          id: 'bal94', soru: 'Tahsin Bal 1994 gecesi ne yaptı?',
          secenekler: [
            { id: 'cikardi', t: 'İki kişiyi dumandan çıkardı, itiraz yazdı; babası yırttı, karbonunu sakladı.' },
            { id: 'imzaladi', t: 'Yalnız kontak tutanağını imzaladı; yaralı olduğu için hastanede kaldı.' },
            { id: 'itfaiye', t: 'İtfaiyeyle gelip sedyeye yardım etti; itirazı sonradan, yıllar sonra yazdı.' },
            { id: 'kacti', t: 'Olay yerine hiç gitmedi; yanığı sonra bir kazadan oldu.' }
          ],
          dogru: 'cikardi',
          ret: 'Savcı: “Karbon nüshanın ikinci kişisi kim? Acil fişi kimin refakat ettiğini yazıyor?”'
        },
        {
          id: 'neden', soru: 'Hayri neden 2024’ten sonra başladı?',
          secenekler: [
            { id: 'zaman', t: '12 Mayıs 2024’te zamanaşımı doldu; yasa onların cezasını vermeyecekti, o da kural koydu.' },
            { id: 'emekli', t: 'Emekliliği yaklaşınca aklına geldi; öncesinde kimseden şüphelenmemişti.' },
            { id: 'sinan', t: 'Sinan Erol’un 2022’deki tehdidi onu korkuttu ve harekete geçirdi.' },
            { id: 'bal', t: 'Bal’ın birimi kurması ona fırsat verdi; öncesinde imkânı yoktu.' }
          ],
          dogru: 'zaman',
          ret: 'Savcı: “Dosyanın kapağındaki yeşil tarih neydi? 2004’te kimin ifadesi alınmıştı, süreye ne oldu? Bir yasa neye süre tanır?”'
        },
        {
          id: 'secim', serbest: true, soru: 'Bal 1987’de listede babasının adını görüp babasına söyledi; baba satırı karaladı, Bal savcılığa gitmedi. Bunu rapora yazacak mısınız?',
          secenekler: [
            {
              id: 'yaz', t: 'Yazarım: Bal’ın 1987’deki sessizliği rapora girer; gerçek tamamlanır, Bal’ın adı bu satırla anılır.',
              itiraf: ['Raporda Bal’ın 1987’de listede babasının adını görüp babasına söylediği, babasının o satırı karaladığı ve kendisinin savcılığa gitmediği yazıldı. Bal’ın sicilinde ve bu dosyada artık bu satır var. Savcı Aral, bunun Hayri Kalın’ın kuralıyla aynı şeyi yaptığını not etti: yazan bağışlanır, ama yazılan kalır.']
            },
            {
              id: 'yazma', t: 'Yazmam: 1987 ayrı bir dosya; Bal’ın 1994’teki kurtarışı rapora yeter.',
              itiraf: ['Raporda 1987 yoktu. Rapor dosyalanırken, sayfalarının arasına küçük bir yaprak düşmüştü: kenarları dişli, kırmızıdan kahveye dönmüş bir karanfil yaprağı. Kimin koyduğunu kimse bilmiyordu.']
            }
          ]
        }
      ],
      sonlar: [
        {
          ad: 'Teslim', enAz: 4,
          itiraf: [
            'Karbon nüshayı masaya koydunuz. Hayri Kalın kâğıdı iki eliyle aldı, “tezgâhtaki genç adam” satırında durdu, uzun süre okudu. Sonra Nazmi’nin mektubunu, kenarındaki kendi yazısını gördü: “Yazan bağışlanır, Komiserim.” Başını kaldırıp Bal’a baktı, çaydanlığı bırakır gibi ellerini açtı.',
            '“Ben bir şey bilmezdim Komiserim,” dedi. “Sadece okurdum. İnsanlar her şeyi yazar.” Torbayı kendi eliyle masaya bıraktı. Bal’ın bardağını aldı, termosu yere devirdi. Ambulans 01.58’de geldi; Bal kurtuldu. Hayri Kalın kendi isteğiyle teslim oldu.',
            'Birimin panosunun arkalığından kayıp sayfaların kopyaları çıktı: on dört dosyadan otuz bir sayfa, her birinin köşesinde numarası. Savcı Aral hepsini yeniden dosyalara iliştirdi. Kristal Pasajı yangını elektrik kontağı olmaktan çıktı; Nazmi Uçar’ın itirafı, Selçuk Ayvaz’ın adı ve Turgut Bal’ın onayı resmî kayıtlara girdi.',
            'Bal emekli oldu, birimi size bıraktı. Ertesi sabah masanızda, toplanmış kalemlerinizin yanında taze bir karanfil vardı. Kimin bıraktığı açık kalıyor.'
          ]
        },
        {
          ad: 'Yangın', enAz: 3,
          itiraf: [
            'Hayri Kalın karbon nüshayı okudu, mektubu okudu; ama sizin raporunuz tam değildi. “Eksik yazılmış, Komiserim,” dedi. Torbayı açıp kibriti çaktı: eski deponun sandalyesindeki battaniyeye gaz yağı döktü.',
            'Yangın bir dakikada duvarlara yürüdü. Bal sandalyesinden kalktı, kendi yanık sol eliyle Hayri Kalın’ı kollarının altından kavradı ve ikinci kez dumandan çıkardı. 01.51’de itfaiye geldi. Bu sefer resmî kayıtta kurtaran yazan itfaiye değil Bal’ın kendisiydi.',
            'Hayri Kalın tutuklandı. Dosya bir yılı aşkın sürecek bir davaya döndü; pano arkalığındaki kopyalar duruşmada çıktı. Bal emekli oldu; masanızda ertesi sabah bir karanfil yoktu.'
          ]
        },
        {
          ad: 'Kayıp', enAz: 0, kapanmaz: true,
          itiraf: [
            'Rapor eksik ve yanlıştı; Hayri Kalın karbon nüshayı okumadan kalktı. Termosu devirdi, torbayı aldı, deponun arka kapısından eski kuyu gibi bir çıkıştan karanlığa karıştı.',
            'Bal ambulansa yetişemedi; kalbi dayanmadı. Hayri Kalın kayboldu. Her 12 Mayıs masanızda bir karanfil bulunacak, yalnız çiçek, not yok.',
            'Dosya kapanmadı. Bulduklarınızı yeniden gözden geçirip rapor yazabilirsiniz.'
          ]
        }
      ],
      kanit: {
        anahtar: ['b15-karbon', 'b15-mektup', 'b15-acil', 'b15-ozet', 'b15-foto', 'b15-kimya', 'b15-sonsayfa', 'b15-not', 'b15-hayri2', 'b15-hayri3', 'b15-olay'],
        agirlar: ['b15-kimya', 'b15-sonsayfa', 'b15-karbon', 'b15-not', 'b15-acil', 'b15-mektup', 'b15-olay'],
        agir: 2
      },
      ekSorular: [
        {
          soru: 'Hayri Kalın’ın kuralı kimin yazısıyla, nerede yazılıydı?',
          secenekler: [
            { id: 'kenar', t: 'Nazmi’nin 1995 mektubunun kenarında, Hayri’nin yeşil mürekkebiyle: “Yazan bagışlanır.”' },
            { id: 'bal', t: 'Bal’ın karbon nüshasının altında, kurşun kalemle.' },
            { id: 'savci', t: 'Savcılığın bir dilekçe ekinde, mühürlü.' },
            { id: 'pano', t: 'Panonun üstünde, tebeşirle.' }
          ],
          dogru: 'kenar'
        },
        {
          soru: 'Kayıp sayfaların kopyaları nerede saklanıyordu?',
          secenekler: [
            { id: 'pano', t: 'Birimin panosunun arkalığında, çiçeklerin altında; herkesin gözü önünde.' },
            { id: 'ev', t: 'Hayri’nin evinde, yatağın altında bir sandıkta.' },
            { id: 'mezar', t: 'Annesinin mezarının yanındaki bir kutuda.' },
            { id: 'kazan', t: 'Kazan dairesinde, mühürlü çelik kapının ardında.' }
          ],
          dogru: 'pano'
        },
        {
          soru: 'Hayri’nin 12 Mayıs’ta her yıl yaptığı iki ziyaret nerelerdi?',
          secenekler: [
            { id: 'ikisi', t: 'Öğleden sonra annesinin mezarı, gece 01.35’te pasajın eski depo kapısı.' },
            { id: 'arsiv', t: 'Sabah arşiv, gece kazan dairesi.' },
            { id: 'ev', t: 'Sabah huzurevi, öğleden sonra Bal’ın evi.' },
            { id: 'hic', t: 'Hiçbir yere gitmez, evde oturur.' }
          ],
          dogru: 'ikisi'
        }
      ]
    },
    itiraf: [
      'Karanfil, arşiv memuru Hayri Kalın’dı. Dosya 12 Mayıs sabahı kapandı.',
      'Bal kurtarıldı ya da kaybedildi; bunu bu dosyanın sonu söyler.'
    ]
  });

  // ---- sorgu profilleri ----
  var B15 = {
    kim: K.kim,
    aksam: k(K.aksam, ['bu gece', 'dun gece', 'bu aksam', 'simdi']),
    cay: ['cay', 'termos', 'bardak', 'demlik', 'karanfil tane', 'ilac', 'lorazepam', 'yatistirici'],
    bal: ['=bal', 'tahsin', 'komiser', 'kurtard'],
    anne: ['anne', 'annen', 'firdevs', 'cicekci', 'tezgah', 'fotograf'],
    yangin94: ['1994', 'yangin', 'pasaj', 'nazmi', 'selcuk', 'ayvaz', 'bekci', 'gaz yagi'],
    karbon: ['karbon', 'nusha', 'itiraz', 'tezgahtaki', 'genc adam'],
    mektup: ['mektup', 'yazan', 'bagis', 'nazmi mektup'],
    kural: ['kural', 'ceza', 'adalet', 'bagisla', 'cezalandir'],
    zarf87: ['1987', 'mavi zarf', 'zarf', 'fatura', 'babamin adi', 'karalad', 'liste'],
    hayri: ['hayri', 'cay getiren', 'memur'],
    yil2024: ['2024', 'zamanasimi', 'yasa', 'neden simdi', 'neden baslad', '12 05 2024', 'kapak'],
    vedat: ['vedat', 'karaca', 'tapu', 'ocak'],
    rauf: ['rauf', 'ates', 'huzurevi', 'florya'],
    sinan: ['sinan', 'erol', 'kazan', 'cirak'],
    ayvaz: ['kerim', 'oglu', 'taklit', 'mart'],
    notlar: ['not', 'notlar', 'daktilo', 'masana', 'ogul', 'defterine'],
    pano: ['pano', 'kopya', 'sayfa', 'arkalik', 'yaprak', 'kopyalar'],
    ozluk: ['ozluk', 'dikkatli', 'sen', 'beni sec', 'beni neden'],
    eldiven: ['eldiven', 'kagit kes', 'sol el', 'yanik'],
    mayis: ['12 mayis', 'mezar', 'her yil', 'yildonum', 'cicek'],
    plan: ['plan', 'son sayfa', 'altinda', 'pasajin alti', 'depo', 'bodrum', 'gaz'],
    teslim: ['teslim', 'pes et', 'itiraf', 'anlat', 'yaz', 'rapor'],
    para: ['para', 'borc', 'maas', 'emekli'],
    karanfil: ['karanfil', 'gazete', 'cicek ad'],
    sence: K.sence, katil: K.katil, yalan: K.yalan
  };
  var B15_KONU = 'Karanfil, 1994, annesi, karbon nüsha, mektup, kural, 2024, notlar, pano, bu gece';

  S.ornekEkle('ana-15', {
    _: [
      { baslik: 'Giriş', sorular: ['Sana ne diyeyim?', 'Bal’ı neden buraya getirdin?', { q: 'Termostaki çayda ne var?', gerek: { belge: 'b15-olay' } }] },
      { baslik: 'Kanıtlar', sorular: [{ q: 'Karbon nüshayı okur musun?', gerek: { belge: 'b15-karbon' } }, { q: 'Mektubun kenarındaki yazı kimin?', gerek: { belge: 'b15-mektup' } }, { q: 'Annenin fotoğrafı yatağının üstündeydi.', gerek: { belge: 'b15-foto' } }] }
    ],
    hayri: [{ baslik: 'Hayri', sorular: ['Neden 2024’ten sonra?', 'Kuralın ne?', 'Beni neden seçtin?', { q: 'Kopyalar nerede?', gerek: { belge: 'b15-sezar' } }] }],
    bal: [{ baslik: 'Bal', sorular: ['Notu kim yazmış sandın?', 'Çayı kim verdi?', { q: 'Hayri’yi tanıdın mı?', gerek: { belge: 'b15-acil' } }] }],
    'ana15-hekim': [{ baslik: 'Dr. Ilgaz', sorular: ['Bal’ın durumu nasıl?', 'Lorazepam nasıl etki eder?', { q: 'Kaç dakikası var?', gerek: { belge: 'b15-kimya' } }] }]
  });

  S.ekle('ana-15/hayri', {
    ad: 'Hayri', konuAdlari: B15_KONU, serbest: ['Bunu bilemem Komiserim.', 'Anlayamadım efendim, bir daha söyler misiniz?', 'Çay soğuyor Komiserim.'],
    agirlar: ['b15-karbon', 'b15-mektup', 'b15-ozet', 'b15-acil', 'b15-foto'],
    konular: yap(B15, {
      kim: 'Hayri Kalın, efendim. Altmış dört yaşındayım; perşembe emekli olacaktım.',
      aksam: {
        w: 2, ifade: function (x) { return (x.goster('b15-not') || x.celiski('b15-c1')) ? null : { id: 'hy15a', t: 'Komiserim buraya kendi isteğiyle geldi; ben yalnız çay getirdim.' }; },
        c: function (x) { return (x.goster('b15-not') || x.celiski('b15-c1')) ? 'Notu ben yazdım efendim; babasının yazısıyla yirmi kez denedim. Dokuzuncusu iyi oldu. Komiserim inandı. [Gözlem: Eldivenli sol elini öteki elinin üstüne koyuyor.]' : 'Komiserim buraya kendi isteğiyle geldi. Ben yalnız çay getirdim.'; }
      },
      cay: {
        w: 2, ifade: function (x) { return (x.goster('b15-kimya') || x.celiski('b15-c2')) ? null : { id: 'hy15b', t: 'Çay her zamanki çay Komiserim; içinde bir karanfil tanesinden başka bir şey yok.' }; },
        c: function (x) { return (x.goster('b15-kimya') || x.celiski('b15-c2')) ? 'Çayda yatıştırıcı vardı. Rauf Bey’e, Sinan Bey’e de aynısı; Komiserim uyusun diye. Ölmeyecekti Komiserim; yalnız dinleyecekti. [Gözlem: Sesi alçalıyor.]' : 'Çay her zamanki çay Komiserim. İçinde bir karanfil tanesinden başka bir şey yok.'; }
      },
      anne: {
        w: 1.8, ifade: function (x) { return (x.goster('b15-acil') || x.goster('b15-foto') || x.celiski('b15-c3')) ? null : { id: 'hy15c', t: '1994 gecesi arşivdeydim; annem yıllar önce rahmetli oldu.' }; },
        c: function (x) { return (x.goster('b15-acil') || x.goster('b15-foto') || x.celiski('b15-c3')) ? 'Annem Firdevs. Pasajda çiçek satardı; o gece tezgâhta toplanmaya gelmiştim. Gözümü hastanede açtım; yanımda bir komiser, eli yanıktı. Annemi kurtaramadılar. [Gözlem: Gözleri doluyor.]' : '1994 gecesi arşivdeydim efendim. Annem yıllar önce rahmetli oldu.'; }
      },
      mektup: {
        w: 2, ifade: function (x) { return (x.goster('b15-mektup') || x.celiski('b15-c4')) ? null : { id: 'hy15d', t: 'Nazmi diye biri bana hiçbir şey yazmadı.' }; },
        c: function (x) { return (x.goster('b15-mektup') || x.celiski('b15-c4')) ? 'Yazan bağışlanır, Komiserim. [Gözlem: Mektubun kenarına bakıyor, eldiveni kâğıdın üstünde duruyor.] Nazmi yazdı, ben okudum; o gün kuralı çıkarttım.' : 'Nazmi diye biri bana hiçbir şey yazmadı.'; }
      },
      plan: {
        w: 1.8, ifade: function (x) { return (x.goster('b15-olay') || x.celiski('b15-c5')) ? null : { id: 'hy15e', t: 'Torbadaki gaz yağı ev işi için duran bir şişedir; kimseyi yakmak istemedim.' }; },
        c: function (x) { return (x.goster('b15-olay') || x.celiski('b15-c5')) ? 'Gaz yağını son sayfa için getirdim, Komiserim. Annem de böyle yandı; “son sayfa” bir yangın olsun istedim. [Gözlem: Torbayı kendinden uzağa itiyor.]' : 'Torbadaki gaz yağı bende ev işi için duran bir şişedir. Kimseyi yakmak istemedim.'; }
      },
      karbon: function (x) { return x.goster('b15-karbon') ? '[Gözlem: Kâğıdı iki eliyle alıyor; “tezgâhtaki genç adam” satırında durup uzun süre susuyor.] Komiserim bunu otuz iki yıl saklamış. Ben bilmiyordum.' : 'Komiserimin karbon nüshası mı? Görmedim efendim.'; },
      bal: function (x) { return (x.goster('b15-karbon') && x.goster('b15-acil')) ? 'Komiserim beni dumandan çıkardı; ben onu bugün çıkarmak istemedim. Sizi şimdi yazıyorum, Komiserim: o gece gözümü açtığımda yanımdaydı. [Gözlem: Başını eğiyor.]' : 'Komiserim iyi insandır. Zor bir gece geçiriyor.'; },
      kural: function (x) { return x.agir() >= 2 ? 'Gerçeği yazanı bağışlarım, hiç yazmayanı cezalandırırım. Önce rapor, sonra ceza. Yazmayanlar yazmadı Komiserim; yazanlara dokunmadım.' : 'Kuralım yok efendim. Ben kayıt tutarım.'; },
      yil2024: function (x) { return x.agir() >= 2 ? '2004’te isimsiz bir ihbar yazdım. Rauf Bey gömdü. Selçuk Ayvaz’ın 2004’te alınan ifadesi süreyi 2024’e uzattı, bir de yasa; Mayıs’ta bitti. “Yasa bağışlıyor,” dedim, ben bağışlamadım. Dosyanın kapağına yeşille yazdım: 12.05.2024.' : 'Dosyanın kapağındaki tarih mi? Ben yazmadım efendim.'; },
      vedat: function (x) { return x.celiski('b15-c2') ? 'Vedat Bey tapuyu dört günde devreden müdürdü. 14 Ocak’ta raporluydum; kapıyı kendisi açtı.' : 'Vedat Bey’i bilmem efendim.'; },
      rauf: function (x) { return x.celiski('b15-c2') ? 'Rauf Bey ihbarı gömdü; 2 Mayıs’ta termosla gittim, “oğlu” yazdım. Defterdeki imza sola yatıktı.' : 'Rauf Bey’i geçen hafta gördüm.'; },
      sinan: function (x) { return x.celiski('b15-c2') ? 'Sinan Bey annemin çırağıydı; sonra polis oldu, annemin dosyasını gömdü. 2022’de beni tehdit etti. Kazan dairesinde bekledim.' : 'Sinan Bey benden ürkerdi; nedenini bilmem.'; },
      karanfil: 'Karanfil annemin tezgâhının çiçeğiydi efendim; gazeteler de adı oradan almış. Çayıma bir tane atarım, yatıştırır.',
      ayvaz: 'Selçuk Ayvaz’ı oğlu öldürdü efendim; Karanfil’i taklit etti. Onun olayında benim kaydım yok.',
      notlar: function (x) { return x.celiski('b15-c1') ? 'Notları bodrumdaki makinede yazdım; “ğ”si hep bozuktu. Defterinizden alıntı yapmam kendime sorduğum bir soruydu: “en dikkatli okuyan”.' : 'Notları bilmem efendim.'; },
      pano: function (x) { return x.goster('b15-sonsayfa') ? 'Kopyalar panonun arkalığında, evet; çiçeklerin altında. Haldun Bey öğretmişti: herkesin gözü önünde saklanır.' : 'Pano benim işim değil; ben yalnız astım.'; },
      ozluk: 'Özlüğünüzü Ağustos’ta okudum. En dikkatli okuyan sizdiniz, Komiserim; yan davaları satır satır okudunuz. Başka kimse okumuyordu.',
      eldiven: 'Kâğıt kesmesin diye efendim; sol elim 1994’te yandı. Komiserimin yanığı da aynı geceden.',
      mayis: 'Her 12 Mayıs öğleden sonra annemin başına giderim, gece 01.35’te pasaja bir çiçek bırakırım. Bu yıl yetişemedim; yerime Komiserim geldi.',
      teslim: function (x) { return (x.goster('b15-karbon') && x.goster('b15-mektup') && x.goster('b15-ozet')) ? 'Komiserim... yazdığınız rapor tamamsa, ben bir şey bilmezdim; sadece okurdum. İnsanlar her şeyi yazar. [Gözlem: Torbayı masanın ortasına bırakıyor.]' : 'Teslim olacak bir şey yok efendim; ben çay getirdim.'; },
      para: 'Paraya hiç ihtiyacım olmadı efendim; annemden kalan ev, maaş.',
      sence: 'Benim yerim değil efendim. Ben her şeyi yazıp kayda geçerim.',
      katil: { c: function (x) { return itiraf(x, 3, ['Vedat Bey’i, Rauf Bey’i, Sinan Bey’i ben öldürdüm Komiserim. Yatıştırıcıyla, çayla. [Gözlem: Eldivenli sol elini göğsüne bastırıyor.]', 'Ayvaz’ı öldürmedim; oğlu öldürdü. Kristal’in gerçek failleri yaşlandı, bitti; ben yalnız kayda kalanları bitirdim. [Gözlem: Başını kaldırıyor.]', 'Komiserim’i de bitirecektim. Karbonu okusaydım belki başka olurdu. [Gözlem: Sesi çok alçak.]'], 'Estağfurullah. Kâğıt bile kesmez bu el. [Gözlem: Eldivenli sol elini göğsüne bastırıyor.]'); } },
      yalan: function (x) { return x.agir() >= 2 ? 'Yalan söyledim, Komiserim. Bazı şeyleri saklamıştım; çoğunu zaten siz buldunuz.' : 'Yalan söylemem efendim; her şeyi kayda geçiririm.'; }
    }),
    devam: { aksam: true, cay: true, anne: true, mektup: true, plan: true, katil: true },
    belge: {
      'b15-karbon': '[Gözlem: Kâğıdı iki eliyle alıyor; “tezgâhtaki genç adam” satırında uzun süre duruyor.] Komiserimin yazısı. Otuz iki yıl...',
      'b15-mektup': 'Yazan bağışlanır, Komiserim. [Gözlem: Kenardaki yeşil satıra dokunmadan bakıyor.]',
      'b15-acil': 'Fiş. Annem. [Gözlem: Gözlerini kapatıyor.]',
      'b15-ozet': 'Raporlarınız. “İyi yazdı.” Yazmıştım, Komiserim; gerçekten iyi yazdınız.',
      'b15-foto': 'Annem. 1988. [Gözlem: Fotoğrafı iki parmağıyla tutuyor, eldiven kâğıda sürtüyor.]',
      'b15-not': 'Not. Benim yazım, evet.',
      'b15-kimya': 'Termos. Laboratuvar iyi iş çıkarmış.',
      'b15-sonsayfa': 'Arkalıktaki zarf. Son sayfa. Hepsi orada.',
      'b15-olay': 'Torba. [Gözlem: Torbaya bakmıyor.]',
      _: 'Bu belge bana bir şey söylemiyor efendim.'
    }
  });

  S.ekle('ana-15/bal', {
    ad: 'Bal', konuAdlari: B15_KONU, serbest: ['Bilmiyorum... başım dönüyor.', 'Tekrar söyler misin?', '[Gözlem: Başını yana yatırıyor.]'],
    agirlar: ['b15-karbon', 'b15-mektup', 'b15-acil', 'b15-foto'],
    konular: yap(B15, {
      kim: 'Tahsin Bal. Altmış dört... başım dönüyor. Komiser.',
      karanfil: 'Karanfil... çayın dibinde. Ağzımda tadı var.',
      aksam: { ifade: { id: 'ba15a', t: 'Notu babamdan sandım; sabaha karşı evimden çıktım, buraya geldim.' }, c: 'Notu babamdan sandım; evimden çıkıp buraya geldim. Babamın yazısıydı. [Gözlem: Gözlerini kırpıştırıyor.]' },
      cay: { ifade: { id: 'ba15b', t: 'Hayri çayı verdi; her gün veriyor. Bu sefer farklı bir kokusu vardı.' }, c: 'Hayri çayı verdi; her gün veriyor. Bu sefer farklı bir kokusu vardı, ama içtim. Karanfil.' },
      bal: 'Ben mi? Sol elim ağrıyor. 12 Mayıs.',
      anne: 'Hayri’nin annesi... Pasajda çiçek satıyordu. Bilmiyordum, onun oğlu olduğunu bilmiyordum.',
      hayri: function (x) { return x.goster('b15-acil') ? 'Hayri... otuz iki yıl her sabah çayımı getirdi. O gece sırtımda taşıdığım genç... Yüzünü kurum içinde gördüm, adını hiç öğrenmedim. Şimdi bakıyorum, aynı yüz. Bağdaştırmadım. [Gözlem: Gözleri doluyor.]' : 'Hayri Efendi çayımı getirir. Yıllardır.'; },
      zarf87: function (x) { return x.celiski('b15-c4') || x.goster('b15-karbon') ? '1987’de panodaki faturayı açtım; listede babamın adı vardı. Babama söyledim; o karaladı. Ben itiraz ettim, savcılığa gitmedim. Gri geçmişim bu. [Gözlem: Başını öne eğiyor.]' : 'Mavi Zarf... eski bir dosya. Şimdi sırası değil.'; },
      yangin94: 'O gece pasajda gaz yağı koktu. Ben yazdım, babam yırttı.',
      karbon: function (x) { return x.goster('b15-karbon') ? 'Karbon. Bende saklıydı. İkinci kişi... Hayri. [Gözlem: Başını eğiyor.]' : 'Karbonum var.'; },
      mektup: 'Nazmi... mektup? Bilmiyorum.',
      kural: 'Kural mı? Hayri’nin kuralı? Bilmem.',
      yil2024: 'Zamanaşımı. Mayıs 2024. Biliyordum, susmuştum.',
      vedat: 'Vedat Karaca. Tapu.',
      rauf: 'Rauf. Huzurevi. İçtim, söylemedim.',
      sinan: 'Sinan ölmüş. Kazan dairesi.',
      ayvaz: 'Ayvaz’ın oğlu.',
      notlar: 'Notlar... masamda. Okurdum.',
      pano: 'Pano. Hayri asmıştı.',
      ozluk: 'Yeni çocuk, sen. Saatlere bakardın.',
      eldiven: 'Hayri’nin eldiveni.',
      mayis: 'Her yıl 12 Mayıs. Pasajın önünde dururdum.',
      plan: 'Son sayfa. Hayri, son sayfa nerede?',
      teslim: 'Hayri, bırak. Yaz.',
      para: 'Para yok.',
      sence: 'Benim sorum değil. Kâğıtlar söyler.',
      katil: 'Ben değilim. Çay beni... uyutuyor.',
      yalan: 'Yalan söylemedim. Geç kaldım.'
    }),
    devam: { aksam: true, cay: true },
    belge: {
      'b15-karbon': 'Karbonum. [Gözlem: Kâğıda elini uzatıp çekiyor.]',
      'b15-acil': 'Acil. Onu orada bıraktım.',
      'b15-mektup': 'Mektup...',
      _: 'Bu belgeye bir şey diyemem... başım dönüyor.'
    }
  });

  S.ekle('ana-15/ana15-hekim', {
    ad: 'Dr. Ilgaz', konuAdlari: B15_KONU, serbest: ['Bu benim alanım değil.', 'Soruyu anlamadım.', 'Tıbbi bir şey sorun lütfen.'],
    agirlar: ['b15-kimya', 'b15-olay'],
    konular: yap(B15, {
      kim: 'Dr. Murat Ilgaz. Elli iki yaşındayım, kardiyologum; Bal’ın hekimiyim.',
      karanfil: 'Bilmiyorum.',
      aksam: 'Gece 01.00’de Gülseren Hanım aradı; telefonu kapalıymış, ambulansla geldim.',
      cay: function (x) { return x.goster('b15-kimya') ? 'Lorazepam yüksek konsantrasyonda; solunumu yavaşlatır. Kalbi zayıf biri için tehlikeli. Yarım saat daha geçseydi...' : 'Çayda yatıştırıcı olabilir; laboratuvar söyler.'; },
      bal: 'Bal Bey’in kalbi zayıf; 8 Mayıs’ta bu yüzden gözlemdeydi. Tavsiyem: hemen hastane.',
      anne: 'Bilmiyorum.',
      yangin94: 'Bu soru benim alanım değil.',
      karbon: 'Bilmiyorum.',
      mektup: 'Bilmiyorum.',
      kural: 'Bilmiyorum.',
      yil2024: 'Bilmiyorum.',
      vedat: 'Bilmiyorum.',
      rauf: 'Rauf Bey’in otopsisi benim değil.',
      sinan: 'Sinan Bey’in otopsisi benim değil.',
      ayvaz: 'Bilmiyorum.',
      notlar: 'Bilmiyorum.',
      pano: 'Bilmiyorum.',
      ozluk: 'Bilmiyorum.',
      eldiven: 'Bilmiyorum.',
      mayis: 'Bilmiyorum.',
      plan: 'Bilmiyorum.',
      teslim: 'Ben hekimim; teslim ya da itiraf benim işim değil.',
      sence: 'Hekimin tahmini bu; hasta kurtulabilir, hızlı olursak.',
      katil: 'Ben mi? Hekimim.',
      yalan: 'Yalan söylemem; tıbbi kayıt yazarım.'
    }),
    devam: { aksam: true, cay: true },
    belge: {
      'b15-kimya': 'Lorazepam. Doz yüksek. Hemen müdahale.',
      'b15-olay': 'Olay yeri. Nabız yavaş.',
      _: 'Bu belge benim alanım değil.'
    }
  });
})();
