/* Dosya: yilbasi-bileti. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'yilbasi-bileti', zorluk: 1,
    no: 'Dosya 1988/1231',
    baslik: 'Yılbaşı Bileti',
    yer: 'Kurtuluş, Şişli, İstanbul',
    brifing: [
      '1 Ocak 1989 Pazar sabahı Kurtuluş’ta, Son Durak’a inen merdivenlerin dibinde mahalle bekçisi Kadir Baysal (61) ölü bulundu. Gece yağan kar merdiveni buz tutturmuştu; başını basamağın köşesine çarpmıştı.',
      'Dosyaya kaza yazıldı. Cebinden Milli Piyango yılbaşı çekilişinin amorti çıkan bir çeyrek bileti çıktı. Dul eşi “O bilet onun değil” dedi; kimse dinlemedi.',
      'Yılbaşı gecesi herkes bir numara bekler. Bazıları başkasınınkini.'
    ],
    supheliler: [
      { id: 'yb-zeki', ad: 'Zeki Kaplan', rol: '44, komşu Feriköy bölgesinin bekçisi. Kadir’in otuz yıllık arkadaşı.' },
      { id: 'yb-sedat', ad: 'Sedat Kılınç', rol: '52, müteahhit. 4 Ocak 1989’da ikramiyeli bir çeyrek bileti tahsil etti.' },
      { id: 'yb-agop', ad: 'Agop Kalfayan', rol: '67, seyyar piyango biletçisi. Kırk yıldır Kurtuluş Caddesi’nde.' },
      { id: 'yb-nuri', ad: 'Nuri Aksoy', rol: '55, Son Durak’taki kahvehanenin sahibi. Çekilişi kahvede televizyondan izletti.' }
    ],
    belgeler: [
      {
        id: 'yb-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri tutanağı',
        alanlar: [['Tarih', '1 Ocak 1989 Pazar, 06.50'], ['Yer', 'Kurtuluş, Son Durak merdivenleri'], ['Düzenleyen', 'Kom. Muavini Erdal Sungur']],
        metin: [
          'Kadir Baysal (61) merdivenin dibinde yüzüstü. Başının sol arka yanında basamak köşesiyle uyumlu bir yara. Basamaklar buz tutmuş, üzerinde ince kar.',
          'Yanında bekçi sopası ve zincirli düdüğü. Kaputunun yakasından iki düğme kopmuş; düğmeler üst basamakta bulundu.',
          'Cebinden çıkanlar: cüzdan (12.500 TL), sigara, kibrit, küçük bir el radyosu ve Milli Piyango yılbaşı çekilişine ait bir çeyrek bilet: No. 371 492, arkasında koçan sırası 0229.',
          'Bilet çekiliş listesine göre amorti çıkmıştır. Cesedi bulan: fırın çırağı Hakan Er, 06.15.'
        ]
      },
      {
        id: 'yb-muayene', grup: 'Olay yeri', tur: 'rapor', ad: 'Ölü muayene tutanağı',
        alanlar: [['Tarih', '1 Ocak 1989'], ['Hekim', 'Dr. Aram Sarafyan, Şişli Etfal']],
        metin: [
          'Ölüm, kafa travmasına bağlı beyin kanaması. Yara düşmeyle uyumlu.',
          'Soğuk nedeniyle ölüm saati kesin değildir: 03.00 ile 04.30 arası.',
          'Sağ el bileğinde ve boynun sol yanında taze sıyrıklar. Tırnak altında kahverengi yün lifleri; maktulün kaputu lacivert.'
        ]
      },
      {
        id: 'yb-liste', grup: 'Kayıtlar', tur: 'tablo', ad: 'Çekiliş listesi (gazeteden kesik)',
        aciklama: 'Milli Piyango 1989 yılbaşı çekilişi, 31 Aralık 1988 akşamı televizyondan canlı. Gazetenin 1 Ocak baskısından kesilmiş; dosyaya iliştirilmiş.',
        sutunlar: ['Numara', 'İkramiye (tam bilet)'],
        satirlar: [
          ['Büyük ikramiye', 'Başka bir numara (Ankara’da satılmış)'],
          ['371 942', '100.000.000 TL'],
          ['205 118', '100.000.000 TL'],
          ['Son iki rakamı 92 olanlar', 'Amorti']
        ]
      },
      {
        id: 'yb-odeme', grup: 'Kayıtlar', tur: 'rapor', ad: 'İkramiye ödeme kaydı',
        alanlar: [['Tarih', '4 Ocak 1989 Çarşamba'], ['Bilet', 'No. 371 942, çeyrek, koçan sırası 0231'], ['Ekler', 'Tahsilat makbuzu, kimlik fotokopisi, banka talimatı']],
        metin: [
          'Çeyrek bilet karşılığı 25.000.000 TL ikramiye Sedat Kılınç’a ödenmiştir.',
          'Biletin satış kaydı: Kurtuluş seyyar bayii A. Kalfayan, koçan sırası 0231, 29 Aralık 1988.',
          'Tutar Sedat Kılınç adına açılmış hesaba yatırılmıştır (banka talimatı ekte).',
          'Not: Kayıt, dul Nazife Baysal’ın dilekçesi üzerine 13 Şubat 1989’da dosyaya alındı.'
        ]
      },
      {
        id: 'yb-nazife', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Nazife Baysal (maktulün eşi)', kisi: 'Nazife Baysal',
        satirlar: [
          { k: 'C', id: 'yb-nz1a', t: 'Kadir yirmi yıldır Agop Usta’dan aynı numarayı alırdı, sonu 942. Değiştirmezdi, uğur derdi. Cebindeki bilet onun değil.' },
          { k: 'C', id: 'yb-nz1b', t: 'Gece yarısından sonra kulübeye çay götürdüm; saat biri çeyrek geçiyordu. Zeki de oradaydı. Kadir’in gözleri parlıyordu, “Hanım, sabah sana bir şey söyleyeceğim” dedi.' },
          { k: 'C', id: 'yb-nz1c', t: 'Kaputundan iki düğme kopmuş. O kaputun düğmelerini ben dikerim, iki kat iple. Kendi kendine kopmaz.' }
        ]
      },
      {
        id: 'yb-zeki1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Zeki Kaplan', kisi: 'Zeki Kaplan',
        satirlar: [
          { k: 'C', id: 'yb-zk1a', t: 'Kadir’i saat birde kulübede gördüm, çay içtik, yengem de geldi. Sonra herkes kendi bölgesine.' },
          { k: 'C', id: 'yb-zk1b', t: 'Benim de çeyreğim vardı, sonu 92, amorti çıktı. Evde, çerçevenin arkasında duruyor; bozdurmaya üşendim.' },
          { k: 'C', id: 'yb-zk1c', t: 'Kadir otuz yıllık arkadaşımdı. O merdiveni ben de yüz kere uyardım, belediyeye yazdık, tuz dökmediler.' },
          { k: 'G', t: 'Kahverengi yün bir atkı takıyor; masaya oturunca atkıyı çıkarıp kucağına koyuyor.' }
        ]
      },
      {
        id: 'yb-sedat1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Sedat Kılınç (1)', kisi: 'Sedat Kılınç',
        satirlar: [
          { k: 'C', id: 'yb-sd1a', t: 'Bileti 30 Aralık’ta Beyoğlu’nda, Tünel’deki gişeden kendim aldım. Şans işte.' },
          { k: 'C', id: 'yb-sd1b', t: 'Kurtuluş’a yılda bir uğramam. O bekçiyi tanımam, adını gazeteden duydum.' },
          { k: 'C', id: 'yb-sd1c', t: 'Yılbaşı gecesi Tarabya’daki otelde, eşimle ve iki yüz kişiyle baloda dans ediyordum.' },
          { k: 'G', t: 'Altın kol düğmeleri, ithal sigara. Avukatını kapıda bekletiyor.' }
        ]
      },
      {
        id: 'yb-agop1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Agop Kalfayan (1)', kisi: 'Agop Kalfayan',
        satirlar: [
          { k: 'C', id: 'yb-ag1a', t: 'Kime hangi numarayı sattığımı yazmam evladım. Seyyarım, koçan mocan tutmam.' },
          { k: 'C', id: 'yb-ag1b', t: 'Kadir Efendi her yıl benden alırdı. Hangi numarayı aldı, hatırlamam.' },
          { k: 'C', id: 'yb-ag1c', t: 'Yılbaşı gecesi evdeydim, Tatavla’da, torunlarla. Saat on ikide kalktım, bir de bir buçukta tekrar uyandım, Nuri’nin kahvesi kapanıyordu.' },
          { k: 'G', t: 'Kahverengi yün eldivenli; paltosunun cebinde lastikle bağlanmış kalın bir deste bilet, eli sık sık cebine gidiyor.' }
        ]
      },
      {
        id: 'yb-nuri1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Nuri Aksoy', kisi: 'Nuri Aksoy',
        satirlar: [
          { k: 'C', id: 'yb-nr1a', t: 'Çekilişi kahvede televizyondan izledik. On ikiyi kırk geçe liste çıktı. Kadir listeye baktı, sesini çıkarmadı, çayını bitirip çıktı. Yüzü kıpkırmızıydı.' },
          { k: 'C', id: 'yb-nr1b', t: 'Kahveyi bir buçukta kapattım, eve gittim. Hanım uyuyordu ama kapı sesini duydu.' },
          { k: 'C', id: 'yb-nr1c', t: 'Borcum var, saklamam. Ama bekçinin biletiyle borç ödenmez, mahalle seni yer.' },
          { k: 'G', t: 'Parmak uçları sigaradan sararmış; kahverengi yün bir yelek giyiyor, tespihini hiç durmadan çekiyor.' }
        ]
      },
      {
        id: 'yb-kocan', grup: 'Kayıtlar', tur: 'tablo', ad: 'Agop Kalfayan’ın koçanı (yılbaşı çekilişi)', kilitli: true,
        aciklama: 'Agop Usta’nın paltosunun iç cebinden çıkan koçan. Satılan çeyreklerin dipleri koçanda kalmış. Usta müşterilerin adını değil, kendi bildiği adlarını yazmış.',
        sutunlar: ['Sıra', 'Numara', 'Kısım', 'Not'],
        satirlar: [
          ['0228', '205 117', '1/4', 'Fırıncı'],
          ['0229', '371 492', '1/4', 'Bekçi (ilk kez benden aldı; “onunkine benzesin” dedi)'],
          ['0230', '371 492', '1/4', 'satılmadı, iade'],
          ['0231', '371 942', '1/4', 'Bekçi (her yıl, uğur numarası)'],
          ['0232', '371 942', '1/4', 'satılmadı, iade'],
          ['0233', '371 390', '1/4', 'Kahveci (veresiye)'],
          ['0234', '588 942', '1/4', 'Bekçinin hanımı (kocası bilmesin)']
        ]
      },
      {
        id: 'yb-esles', grup: 'Kayıtlar', tur: 'bulmaca', tip: 'eslestir', ad: 'Biletleri sahiplerine eşleştir',
        aciklama: 'Dosyadaki çeyrek biletleri, Agop Usta’nın koçanındaki sıra numaralarıyla eşleştir. Usta adları yazmamış; kimin hangi numarayı aldığını ifadelerden çıkar.',
        solBaslik: 'Çeyrek bilet',
        sagBaslik: 'Alan kişi',
        sol: [
          { id: 's229', t: 'Sıra 0229 · No. 371 492 · bekçinin cebinden çıkan' },
          { id: 's231', t: 'Sıra 0231 · No. 371 942 · 4 Ocak’ta tahsil edilen' },
          { id: 's233', t: 'Sıra 0233 · No. 371 390' },
          { id: 's234', t: 'Sıra 0234 · No. 588 942' }
        ],
        sag: [
          { id: 'kadir', t: 'Kadir Baysal' },
          { id: 'zeki', t: 'Zeki Kaplan' },
          { id: 'nuri', t: 'Nuri Aksoy' },
          { id: 'nazife', t: 'Nazife Baysal' },
          { id: 'iade', t: 'Satılmadı, iade' }
        ],
        dogru: { s229: 'zeki', s231: 'kadir', s233: 'nuri', s234: 'nazife' },
        acar: ['yb-eslesme'],
        basari: 'Eşleşti. Bekçinin cebinden çıkan bilet kendi bileti değil; Kadir’in yirmi yıllık numarası dört gün sonra bir müteahhidin hesabına girmiş.'
      },
      {
        id: 'yb-eslesme', grup: 'Kayıtlar', tur: 'rapor', ad: 'Bilet eşleştirme tutanağı', kilitli: true,
        alanlar: [['Tarih', '14 Şubat 1989'], ['Konu', 'Koçan sıraları ile dosyadaki biletlerin karşılaştırılması'], ['Hazırlayan', 'Kom. Muavini Erdal Sungur']],
        metin: [
          'Kadir Baysal’ın cebinden çıkan çeyrek bilet (No. 371 492, sıra 0229), koçana göre o yıl ilk kez bilet alan “bekçi”ye satılmıştır. Yirmi yıldır aynı numarayı alan bekçi Kadir Baysal’dır; 0229’u alan öbür bekçi Zeki Kaplan’dır.',
          'Kadir Baysal’ın kendi bileti (No. 371 942, sıra 0231) 4 Ocak 1989’da Sedat Kılınç tarafından tahsil edilmiştir.',
          'İki bilet aynı rakamlardan oluşur; 4 ile 9 yer değiştirmiştir. Biri 25 milyon, öbürü amorti eder.'
        ]
      },
      {
        id: 'yb-sedat2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Sedat Kılınç (2)', kisi: 'Sedat Kılınç', kilitli: true,
        satirlar: [
          { k: 'C', id: 'yb-sd2a', t: 'Peki. Bileti ben almadım, satın aldım. Ocak’ın ikisi, sabah. Tarlabaşı’nda bir kahvede. 25 milyonluk çeyreği 18 milyona verdi.' },
          { k: 'C', id: 'yb-sd2b', t: 'İkramiyeli bilet almak suç değil. Elimde nakit vardı, bankaya “piyango” diye girmesi işime geliyordu. Bunu yazarsanız avukatım konuşur.' },
          { k: 'C', id: 'yb-sd2c', t: 'Satan adamı tanımam. Sivil giyinmişti, kahverengi bir atkıyla yüzünü kapamıştı. Ayağında kara lastik bir postal, cebinden zincirli bir düdük sarkıyordu.' }
        ]
      },
      {
        id: 'yb-tur', grup: 'Kayıtlar', tur: 'tablo', ad: 'Feriköy Karakolu bekçi kontrol defteri', kilitli: true,
        aciklama: '1 Ocak 1989 gecesi. Bekçiler her saat başı kontrol noktalarındaki deftere imza atar. Defter dosyaya hiç alınmamış; karakol arşivinden istendi.',
        sutunlar: ['Saat', 'Kadir Baysal (Kurtuluş)', 'Zeki Kaplan (Feriköy)'],
        satirlar: [
          ['01.00', 'Kulübe (çay)', 'Kulübe (çay)'],
          ['02.00', 'Son Durak', 'Feriköy Mezarlığı kapısı'],
          ['03.00', 'Merdiven başı', '— imza yok —'],
          ['04.00', '— imza yok —', '— imza yok —'],
          ['05.00', '— imza yok —', 'Feriköy Karakolu']
        ]
      }
    ],
    celiskiler: [
      { id: 'yb-c1', ifade: 'yb-sd1a', kanit: 'yb-odeme', satir: 'm1', acar: ['yb-sedat2'], sonuc: 'Sedat bileti Beyoğlu’ndaki gişeden 30 Aralık’ta kendisinin aldığını söylemişti; ödeme kaydına göre bilet 29 Aralık’ta Kurtuluş’ta seyyar biletçi Agop Kalfayan’ın koçanından satılmış. Sedat yeniden sorgulandı.' },
      { id: 'yb-c2', ifade: 'yb-ag1a', kanit: 'yb-odeme', satir: ['m1', 'a1'], acar: ['yb-kocan'], sonuc: 'Agop koçan tutmadığını söylemişti; ödeme kaydında biletin onun koçanının 0231 numaralı sırasından satıldığı yazıyor. Agop Usta koçanını teslim etti.' },
      { id: 'yb-c3', ifade: 'yb-zk1b', kanit: 'yb-eslesme', satir: 'm0', acar: ['yb-tur'], sonuc: 'Zeki amorti çıkan çeyreğinin evinde, çerçevenin arkasında durduğunu söylemişti; onun bileti, sıra 0229, Kadir Baysal’ın cebinden çıktı. Feriköy Karakolu’nun kontrol defteri istendi.' }
    ],
    rapor: {
      katil: {
        soru: 'Kadir Baysal’ı kim öldürdü?',
        secenekler: [
          { id: 'yb-zeki', t: 'Zeki Kaplan' }, { id: 'yb-sedat', t: 'Sedat Kılınç' }, { id: 'yb-agop', t: 'Agop Kalfayan' },
          { id: 'yb-nuri', t: 'Nuri Aksoy' }, { id: 'kimse', t: 'Kimse; buzlu merdivende kaza' }
        ],
        dogru: 'yb-zeki'
      },
      yontem: {
        soru: 'Ne oldu?',
        secenekler: [
          { id: 'takas', t: 'Katil merdiven başında boğuşup onu buzlu basamaklardan itti, cebindeki bileti alıp yerine kendi amorti çeyreğini koydu.' },
          { id: 'kaza', t: 'Bekçi buzlu basamakta ayağı kayıp düştü; sabaha kadar yatan cesedin cebindeki bileti biri gelip aldı.' },
          { id: 'kahve', t: 'Katil kahve kapandıktan sonra peşine düşüp merdivenden itti ve bileti cebinden alarak kalabalığa karıştı.' },
          { id: 'tutun', t: 'Katil bileti ondan ertesi gün satın almak istedi; reddedilince sabaha karşı merdivende kavga çıkarıp onu itti.' }
        ],
        dogru: 'takas'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'ikramiye', t: 'Bekçinin yirmi yıllık numarası çeyrek bilete 25 milyon ikramiye çıkarmıştı ve bunu o gece yalnız iki kişi biliyordu.' },
          { id: 'borc', t: 'Kahvede birikmiş kumar borcu ödenemez hâle gelmişti ve bekçi borcu mahalleye duyuracağını söylemişti.' },
          { id: 'ruhsat', t: 'Bekçi ruhsatsız bilet satışını karakola bildirecekti ve kırk yıllık seyyar tezgâh kapanacaktı.' },
          { id: 'kara', t: 'Bekçi bir inşaat şantiyesinde gece gördüğü kaçak işçileri ve sahte faturaları ihbar etmeye hazırlanıyordu.' }
        ],
        dogru: 'ikramiye'
      },
      kanit: {
        anahtar: ['yb-olay', 'yb-muayene', 'yb-liste', 'yb-odeme', 'yb-nazife', 'yb-kocan', 'yb-eslesme', 'yb-sedat2', 'yb-tur', 'yb-zeki1'],
        agirlar: ['yb-odeme', 'yb-kocan', 'yb-eslesme', 'yb-sedat2', 'yb-tur'],
        agir: 2
      }
    },
    iz: {
      belge: 'yb-odeme', satir: ['m2', 'a2'],
      bulundu: 'Ödeme kaydı “banka talimatı ekte” diyor; tahsilat makbuzu ile kimlik fotokopisi zımbalı, talimat yok. Zımbanın altında kurumuş bir karanfil yaprağı. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: ikramiyenin hangi hesaba girip oradan nereye aktarıldığını gösteren talimat, iki yıl sonra belediye ihalelerine giren bir müteahhidin nakit kaydı olurdu.',
      kart: {
        baslik: 'Dosya zimmet kartı: 1988/1231',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '20.02.1989 | giriş | H. Kalın    | -',
          '18.06.1991 | çıkış | H. Kalın    | T.B.',
          '23.01.1992 | iade  | H. Kalın    | T.B.',
          '07.04.1993 | çıkış | H. Kalın    | A.Ç.',
          '09.04.1993 | iade  | H. Kalın    | A.Ç.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle. 1993 satırının yanında: “dul eşin dilekçesi, cevap yazıldı”.'
      }
    },
    itiraf: [
      'Zeki Kaplan (82), Feriköy’deki evinde, eşleştirme tutanağını okuyunca kahverengi atkısını katlayıp masaya koydu.',
      '“Saat birde kulübede Kadir fısıldadı: “Zeki, tuttu. Hanıma sabah söyleyeceğim, sürpriz.” Ben o yıl Agop’tan ilk kez bilet almıştım, onunkine benzesin diye. Aynı rakamlar.',
      'Üçte merdiven başına gittim. “Bileti bir göster” dedim, göstermedi, güldü. Yakasından tuttum, düğmeler koptu, kaydı. Aşağı indim, nefes almıyordu. Bileti aldım, kendiminkini cebine koydum. Amorti bileti kimse kıskanmaz.',
      'İki gün sonra Tarlabaşı’nda bir müteahhide sattım. Yirmi beş milyonluk bilet on sekize gitti. Kadir’in uğuru bana uğur getirmedi.”'
    ]
  });

  var YB = {
    bilet: ['bilet', 'ceyrek', 'numara', 'amorti', '942', '492', 'ikramiye', 'piyango', 'cekilis'],
    kocan: ['kocan', 'sira', 'kayit', 'yazar misin', 'yaziyor musun', 'yazmam', 'dip'],
    takas: ['cebinden', 'cebine', 'degistir', 'takas', 'yerine koy', 'benzer'],
    merdiven: ['merdiven', 'buz', 'basamak', 'kaydi', 'dustu', 'itti', 'son durak', 'dugme', 'kaput'],
    kulube: ['kulube', 'cay', 'saat bir', 'gece bir'],
    tur: ['kontrol', 'imza', 'defter', 'bolge', 'tur', 'karakol', 'mezarlik'],
    satis: ['satin', 'sattin', 'satti', 'aldin', 'aldiniz', 'tarlabasi', '18 milyon', 'on sekiz', 'nakit', 'banka', 'hesap', 'kara para'],
    gise: ['gise', 'beyoglu', 'tunel'],
    kahve: ['kahve', 'televizyon', 'liste', 'izledi', 'tespih'],
    atki: ['atki', 'kahverengi', 'yun', 'tirnak', 'sirik', 'siyrik'],
    borc: k(K.para, ['kumar', 'veresiye']),
    kadir: ['kadir', 'bekci', 'baysal', 'maktul', 'arkadas'],
    zeki: ['zeki', 'feriköy bekci', 'ferikoy', 'kaplan'],
    sedat: ['sedat', 'mutahhit', 'muteahhit', 'kilinc'],
    agop: ['agop', 'biletci', 'usta', 'kalfayan', 'seyyar'],
    nuri: ['nuri', 'kahveci', 'aksoy'],
    nazife: ['nazife', 'yenge', 'yengen', 'karisi', 'dul', 'hanimi'],
    balo: ['balo', 'otel', 'tarabya', 'dans']
  };
  var YB_AGIR = ['yb-odeme', 'yb-kocan', 'yb-eslesme', 'yb-sedat2', 'yb-tur'];
  var YB_KONU = 'yılbaşı gecesi, bilet ve numara, koçan, kulübe, merdiven, kontrol defteri, ikramiye, satış, kahve, atkı';

  S.ornekEkle('yilbasi-bileti', {
    _: [
      { baslik: 'Bilet', sorular: ['Kadir hangi numarayı alırdı?', 'Cebindeki bilet kimin?', 'Çekiliş listesi kaçta çıktı?', { q: 'Koçanda 0229’u kim aldı?', gerek: { okundu: 'yb-kocan' } }] },
      { baslik: 'Gece', sorular: ['Saat birde kulübede kim vardı?', 'Merdivene kaçta gittin?', { q: 'Saat üçte neden imza yok?', gerek: { okundu: 'yb-tur' } }] }
    ],
    'yb-zeki': [{ baslik: 'Zeki', sorular: ['Senin biletin nerede?', 'Kadir sana bir şey söyledi mi?', 'Atkın hangi renk?'] }],
    'yb-sedat': [{ baslik: 'Sedat', sorular: ['Bileti nereden aldınız?', 'Yılbaşı gecesi neredeydiniz?', { q: 'Bileti size kim sattı?', gerek: { celiski: 'yb-c1' } }] }],
    'yb-agop': [{ baslik: 'Agop', sorular: ['Kadir’e hangi numarayı sattın?', 'Koçan tutar mısın?', 'Ruhsatın var mı?'] }],
    'yb-nuri': [{ baslik: 'Nuri', sorular: ['Kadir listeye bakınca ne yaptı?', 'Kahveyi kaçta kapattın?', 'Borcun ne kadar?'] }]
  });

  S.ekle('yb-zeki', {
    ad: 'Zeki', konuAdlari: YB_KONU, agirlar: YB_AGIR,
    serbest: ['Ben bekçiyim abi, sokağı sor, gerisini bilmem.', 'Anlamadım. Kadir’i mi soruyorsun?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Zeki Kaplan. On iki yıldır Feriköy bekçisiyim. Kadir’le otuz yıl önce aynı köyden geldik.' },
      { id: 'aksam', k: k(K.aksam, YB.kulube), ifade: { id: 'yb-zk1a', t: 'Saat birde kulübede gördüm, sonra herkes kendi bölgesine.' }, c: 'Kadir’i saat birde kulübede gördüm, çay içtik, yengem de geldi. Sonra herkes kendi bölgesine. Ben Feriköy’e, o Kurtuluş’a.' },
      {
        id: 'bilet', k: YB.bilet, ifade: { id: 'yb-zk1b', t: 'Benim çeyreğim evde, çerçevenin arkasında.' }, c: function (x) {
          if (x.goster('yb-eslesme') || x.celiski('yb-c3')) return '[Gözlem: Atkıyı kucağında sıkıyor.] Evdeydi... Belki kaybettim. Belki Kadir’e verdim, uğur olsun diye. Hatırlamıyorum.';
          return 'Benim de çeyreğim vardı, sonu 92, amorti çıktı. Evde, çerçevenin arkasında duruyor; bozdurmaya üşendim.';
        }
      },
      { id: 'kocan', k: YB.kocan, c: function (x) { return x.goster('yb-kocan') ? '“İlk kez benden aldı.” [Gözlem: Satırı okuyup gözlerini kaçırıyor.] Agop Usta herkese not düşer.' : 'Agop Usta’nın koçanından bana ne?'; } },
      { id: 'kadir', k: YB.kadir, c: 'Otuz yıllık arkadaşımdı. Aynı köyden geldik, aynı karakola yazıldık. Yengeme bakmak bana düşer.' },
      {
        id: 'haber', k: ['tuttu', 'soyledi', 'kazandi', 'biliyor muydun', 'sevin', 'surpriz'], c: function (x) {
          if (x.goster('yb-nazife')) return 'Gözleri parlıyordu, doğru. “Sabah söyleyeceğim” dedi yengeme. Bana bir şey demedi. [Gözlem: Atkının saçağını parmağına doluyor.]';
          return 'Kadir’in bileti tuttu mu? Bilmiyordum. Gazetede gördüm sonra.';
        }
      },
      {
        id: 'tur', k: YB.tur, c: function (x) {
          if (x.goster('yb-tur')) return 'Üçte imza atamadım... Mezarlık tarafında bir köpek vardı, peşinden gittim. Dörtte de... [Gözlem: Cümleyi tamamlamıyor.]';
          return 'Her saat başı kontrol noktasına imza atarız. Ben attım hepsini.';
        }
      },
      { id: 'merdiven', k: YB.merdiven, c: function (x) { return x.goster('yb-muayene') ? 'Düşerken bir yere tutunmuştur, düğmeler ondandır. [Gözlem: Ellerini masanın altına çekiyor.]' : 'O merdiveni yüz kere uyardım. Belediyeye yazdık, tuz dökmediler. Kaza beklenen bir kazaydı.'; } },
      { id: 'atki', k: YB.atki, c: function (x) { return x.goster('yb-muayene') ? 'Kahverengi atkı Kurtuluş’ta herkeste var. [Gözlem: Atkıyı kucağından alıp sandalyenin arkasına asıyor.]' : 'Yengemin ördüğü atkı. Kadir’inki de vardı, aynısı.'; } },
      { id: 'satis', k: YB.satis, c: function (x) { return x.goster('yb-sedat2') ? 'Müteahhit mi? Tarlabaşı mı? [Gözlem: Uzun bir sessizlik.] Ben müteahhit tanımam.' : 'Bekçi maaşıyla ne satın alınır abi?'; } },
      { id: 'sedat', k: YB.sedat, c: 'Tanımam. Adını gazetede gördüm, “şanslı müteahhit”.' },
      { id: 'nuri', k: YB.nuri, c: 'Nuri’nin borcu boyunu aşmış. O gece de kahvede kâğıt döndü, bilirim.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('yb-eslesme') ? '[Gözlem: Cevap vermiyor; düdüğünün zincirini parmağında çeviriyor.]' : 'Kaza dedi doktor. Kimse bir şey yapmadı. Ama illa biri dersen, o gece kahvede borcu olan çoktu.'; } },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 2, [
            '[Gözlem: Atkıyı katlayıp masaya koyuyor.] Saat birde kulübede fısıldadı: “Zeki, tuttu. Hanıma sabah söyleyeceğim.” Ben o yıl ilk kez Agop’tan almıştım. Onunkine benzesin diye.',
            'Üçte merdiven başına gittim. “Bir göster” dedim, göstermedi, güldü. Yakasından tuttum, düğmeler koptu, kaydı. Aşağı indim, nefes almıyordu.',
            'Bileti aldım, kendiminkini cebine koydum. Amorti bileti kimse kıskanmaz. İki gün sonra Tarlabaşı’nda sattım. On sekiz milyon.'
          ], 'Otuz yıllık arkadaşım abi. [Gözlem: Gözleri doluyor ama sesi sabit.]');
        }
      }
    ],
    devam: { bilet: 'Çerçevenin arkasında dedim ya.', kadir: 'Ondan iyisi yoktu.', tur: true },
    belge: {
      'yb-olay': 'Sıra 0229... [Gözlem: Biletin numarasını sesli okuyor, sonra susuyor.]',
      'yb-muayene': 'Yün lifi her yerde olur.',
      'yb-kocan': '[Gözlem: Koçanın 0229 satırına bakıyor; dudakları kuruyor.] Usta karıştırmıştır.',
      'yb-eslesme': '[Gözlem: Tutanağı iki eliyle tutuyor, uzun süre okuyor.]',
      'yb-tur': 'Köpek vardı dedim.',
      'yb-sedat2': '“Zincirli düdük”... Her bekçide var.',
      'yb-nazife': 'Yengem acılı. Ne desek haklı.',
      _: 'Okuyamam abi, gözlüğüm yok.'
    }
  });

  S.ekle('yb-sedat', {
    ad: 'Sedat', konuAdlari: YB_KONU, agirlar: YB_AGIR,
    serbest: ['Sorularınızı avukatım aracılığıyla da alabilirim.', 'Bu konuda bilgim yok.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Sedat Kılınç. Müteahhidim. Şişli’de, Mecidiyeköy’de işlerim var.' },
      { id: 'aksam', k: k(K.aksam, YB.balo), ifade: { id: 'yb-sd1c', t: 'Yılbaşı gecesi Tarabya’da baloda dans ediyordum.' }, c: 'Yılbaşı gecesi Tarabya’daki otelde, eşimle ve iki yüz kişiyle baloda dans ediyordum. Sabah altıda eve döndüm. Fotoğrafları var.' },
      {
        id: 'bilet', k: k(YB.bilet, YB.gise), ifade: { id: 'yb-sd1a', t: 'Bileti Beyoğlu’ndaki gişeden kendim aldım.' }, c: function (x) {
          if (x.goster('yb-odeme') || x.celiski('yb-c1')) return 'Peki. Bileti ben almadım, satın aldım. Ocak’ın ikisi, sabah, Tarlabaşı’nda bir kahvede. 25 milyonluk çeyreği 18’e verdi.';
          return 'Bileti 30 Aralık’ta Beyoğlu’nda, Tünel’deki gişeden kendim aldım. Şans işte.';
        }
      },
      {
        id: 'satis', k: YB.satis, c: function (x) {
          if (x.goster('yb-sedat2') || x.celiski('yb-c1')) return 'İkramiyeli bilet almak suç değil. Elimde nakit vardı, bankaya “piyango” diye girmesi işime geliyordu. Herkes yapıyor.';
          return 'Ben satın alma yapmam, kazanırım. [Gözlem: Kol düğmesini düzeltiyor.]';
        }
      },
      {
        id: 'satan', k: ['satan', 'kim satti', 'adam', 'yuz', 'duduk', 'postal', 'nasil biri'], c: function (x) {
          if (x.goster('yb-sedat2') || x.celiski('yb-c1')) return 'Tanımam. Sivil giyinmişti, kahverengi bir atkıyla yüzünü kapamıştı. Ayağında kara lastik postal, cebinden zincirli bir düdük sarkıyordu. Elleri soğuktan çatlamıştı.';
          return 'Kimden ne aldığımı size söylemek zorunda değilim.';
        }
      },
      { id: 'aracı', k: ['araci', 'telefon', 'aradi', 'nereden duydun', 'haber verdi'], c: function (x) { return (x.goster('yb-sedat2') || x.celiski('yb-c1')) ? 'Bir şoförüm var, kahvelerde dolaşır. “Ikramiyeli çeyrek var” dedi. Ben de gittim.' : 'Kimse aramadı.'; } },
      { id: 'kadir', k: YB.kadir, c: 'O bekçiyi tanımam, adını gazeteden duydum. Allah rahmet eylesin.' },
      { id: 'kurtulus', k: ['kurtulus', 'son durak', 'mahalle'], c: 'Kurtuluş’a yılda bir uğramam. Bir arsam var, o kadar.' },
      { id: 'agop', k: YB.agop, c: 'Seyyar biletçi mi? Tanımam.' },
      { id: 'para', k: YB.borc, c: 'Param belli, işim belli. Vergimi öderim.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('yb-sedat2') ? 'Bileti satan adam. Ben size tarif ettim, gerisi sizin işiniz.' : 'Kazaymış diye okudum.'; } },
      { id: 'katil', k: K.katil, c: 'Yılbaşı gecesi iki yüz kişinin önünde dans ediyordum. Ben bilet aldım, adam öldürmedim.' },
      { id: 'avukat', k: K.avukat, c: 'Avukatım kapıda. İsterseniz çağırayım.' }
    ],
    devam: { bilet: true, satan: 'Yüzünü görmedim dedim. Sesi kalındı, köylü ağzıyla konuşuyordu.' },
    belge: {
      'yb-odeme': '[Gözlem: “Kurtuluş seyyar bayii” satırında duruyor.] Gişe, seyyar... ne fark eder?',
      'yb-eslesme': 'Demek bekçinin biletiymiş. Ben bilemezdim.',
      'yb-kocan': 'Bu koçanla bir ilgim yok.',
      _: 'Bunu avukatıma gösterin.'
    }
  });

  S.ekle('yb-agop', {
    ad: 'Agop', konuAdlari: YB_KONU, agirlar: YB_AGIR,
    serbest: ['Kırk yıldır bilet satarım evladım, şans satarım. Bunu bilmem.', 'Kulaklarım ağır, bir daha sor.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Agop Kalfayan. Kırk yıldır Kurtuluş Caddesi’nde seyyar biletçiyim. Babam da öyleydi.' },
      { id: 'aksam', k: K.aksam, c: 'Yılbaşı gecesi evdeydim, Tatavla’da, torunlarla. Saat on ikide kalktım, öptüm hepsini. Bir buçukta bir daha uyandım, Nuri’nin kahvesinin kepengi indi.' },
      {
        id: 'kocan', k: YB.kocan, ifade: { id: 'yb-ag1a', t: 'Kime ne sattığımı yazmam, koçan tutmam.' }, c: function (x) {
          if (x.goster('yb-odeme') || x.celiski('yb-c2')) return 'Peki evladım. Koçan var, cebimde. Adlarını yazmam, kendim bilirim kimdir. Ruhsatım yok, vergi korkusu. [Gözlem: Lastikle bağlı desteyi masaya koyuyor.]';
          return 'Kime hangi numarayı sattığımı yazmam evladım. Seyyarım, koçan mocan tutmam.';
        }
      },
      {
        id: 'bilet', k: YB.bilet, c: function (x) {
          if (x.goster('yb-eslesme') || x.celiski('yb-c3')) return 'Kadir Efendi yirmi yıldır 942 alır. O yıl Zeki Efendi de geldi, ilk kez. “Kadir’inkine benzesin” dedi. Ben de aynı rakamlardan buldum, 492.';
          if (x.goster('yb-kocan') || x.celiski('yb-c2')) return 'Kadir Efendi yirmi yıldır 942 alır, uğur numarası. Koçanda 0231 odur. Öbür sıralar başka müşteri.';
          return 'Kadir Efendi her yıl benden alırdı. Hangi numarayı aldı, hatırlamam. Yaşlandım.';
        }
      },
      { id: 'kadir', k: YB.kadir, c: 'Kadir Efendi iyi adamdı. Her yılbaşı bana bir kutu lokum getirirdi, “uğur getirene” derdi.' },
      { id: 'zeki', k: YB.zeki, c: function (x) { return (x.goster('yb-eslesme') || x.celiski('yb-c3')) ? 'Zeki Efendi o yıl ilk kez geldi. Hiç bilet almazdı, “piyango enayi işi” derdi.' : 'Feriköy bekçisi. Kadir’in arkadaşı. Benden pek alışverişi olmaz.'; } },
      { id: 'nazife', k: YB.nazife, c: function (x) { return (x.goster('yb-kocan') || x.celiski('yb-c2')) ? 'Nazife Hanım da gizli gizli bir çeyrek alırdı, sonu 942 olsun, kocası bilmesin diye. Kocasının uğuruna ortak olmak isterdi.' : 'Nazife Hanım iyi kadındır.'; } },
      { id: 'nuri', k: YB.nuri, c: 'Nuri veresiye alır, ödemez. 1 Ocak sabahı bana koştu, “Kadir’in bileti tuttu mu” diye sordu. Ben ne bileyim dedim.' },
      { id: 'ruhsat', k: ['ruhsat', 'vergi', 'izin', 'zabita'], c: 'Ruhsatım yok, kırk yıldır yok. Zabıta bilir, göz yumar. Bu yaşta karakol görmek istemem.' },
      { id: 'sedat', k: YB.sedat, c: 'Müteahhit mi? Benim müşterim değil. Benim müşterim bekçi, fırıncı, kahveci.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('yb-kocan') ? 'Ben koçana yazdım, gerisini koçan söylesin. Ben kimseyi suçlamam.' : 'Nuri bana sabah sabah Kadir’in biletini sordu. Ben bunu tuhaf buldum, o kadar.'; } },
      { id: 'katil', k: K.katil, c: 'Ben şans satarım evladım, kimsenin şansını almam. [Gözlem: Destedeki biletleri düzeltiyor.]' }
    ],
    devam: { kocan: true, bilet: 'Rakamları ben seçtim, aynı rakamlar. Allah affetsin, bilmeden.' },
    belge: {
      'yb-odeme': '0231... [Gözlem: Gözlüğünü takıp satırı okuyor.] Benim koçanım bu. Kadir’in bileti.',
      'yb-kocan': 'Benim yazım. “Bekçi, ilk kez.” Zeki Efendi.',
      'yb-olay': '0229. Bu Kadir’in bileti değil evladım. Kadir 942 alırdı.',
      'yb-liste': '371 942, yüz milyon. Kadir’in numarası. [Gözlem: Gözleri doluyor.]',
      _: 'Gözlüğümü takayım... Bu bana bir şey söylemiyor.'
    }
  });

  S.ekle('yb-nuri', {
    ad: 'Nuri', konuAdlari: YB_KONU, agirlar: YB_AGIR,
    serbest: ['Kahveciyim abi, çay sor, okey sor. Bunu bilmem.', 'Anlamadım. Tekrar sor.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Nuri Aksoy. Son Durak’taki kahve benim. Yirmi yıldır.' },
      { id: 'aksam', k: k(K.aksam, ['kapattin', 'kapatti', 'kepenk', 'kapanis']), ifade: { id: 'yb-nr1b', t: 'Kahveyi bir buçukta kapattım, eve gittim.' }, c: 'Çekilişi kahvede televizyondan izledik. Bir buçukta kepengi indirdim, eve gittim. Hanım uyuyordu ama kapı sesini duydu. Agop Usta da duymuş, sabah söyledi.' },
      { id: 'kahve', k: k(YB.kahve, YB.bilet), c: 'On ikiyi kırk geçe liste çıktı. Kadir listeye baktı, sesini çıkarmadı, çayını bitirip çıktı. Yüzü kıpkırmızıydı. Ben kendi biletime baktım, tutmamış.' },
      { id: 'borc', k: YB.borc, c: 'Borcum var, saklamam. Kâğıt oynarız, kaybettim. Ama bekçinin biletiyle borç ödenmez, mahalle seni yer.' },
      { id: 'sabah', k: ['sabah', 'agop', 'sordun', 'sormussun'], c: 'Sabah Agop’a sordum, evet. Kadir’in yüzü kızarmıştı, tuttu sandım. Sevindim. Sonra ölümünü duydum.' },
      { id: 'kadir', k: YB.kadir, c: 'Kadir kahveye gelir, iki çay içer, para vermezdi ama sokağı bekler. Bizim kepenge kimse dokunmazdı.' },
      { id: 'zeki', k: YB.zeki, c: 'Zeki o gece kahveye uğramadı. Feriköy tarafı. Kadir çıkınca kulübeye gittiğini biliyorum, her gece birde çay içerlerdi.' },
      { id: 'sedat', k: YB.sedat, c: 'Müteahhidi bilmem. Tarlabaşı’nda kahvelerde dolaşan şoförünü bilirim, ikramiyeli bilet toplar, kara para işi.' },
      { id: 'merdiven', k: YB.merdiven, c: 'Merdiven buz tutmuştu, doğru. Ama Kadir o merdiveni gözü kapalı inerdi.' },
      { id: 'sence', k: K.sence, c: 'Kaza dediler. Ama Kadir kaymaz. Kim bilir.' },
      { id: 'katil', k: K.katil, c: 'Ben borçlu adamım, katil değilim. [Gözlem: Tespihi elinde duruyor.]' }
    ],
    devam: { kahve: 'Sesini çıkarmadı ama gözü parladı. Bunu herkes gördü.' },
    belge: {
      'yb-kocan': '“Kahveci, veresiye.” [Gözlem: Gülümsüyor.] Agop Usta beni iyi bilir.',
      'yb-liste': 'O liste kahvede de çıktı, televizyonda.',
      'yb-sedat2': 'Kara lastik postal, düdük... [Gözlem: Tespihi bırakıyor.] Bu bekçi tarifi.',
      _: 'Bu kâğıdı bilmem.'
    }
  });
})();
