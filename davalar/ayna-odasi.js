/* Dosya: ayna-odasi. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'ayna-odasi', zorluk: 3,
    no: 'Dosya 1998/0606',
    baslik: 'Ayna Odası',
    brifing: [
      '6 Haziran 1998 gecesi Pera’daki Ayna Tiyatrosu’nda “medyum” Fikret Saran (52), “Ayna Odası” gösterisinin ortasında öldü.',
      'O gece salonda dört kişi vardı ve dördü de aynı şeyi anlatıyor: Işıklar söndü, tam 22.14’te bir silah sesi duyuldu, ışıklar yandığında Fikret yerdeydi ve aynaların arasından kanatlı bir gölge kaçtı.',
      'Silah hiç bulunmadı. Dosya yıllardır açık. İfadeleri bir daha oku; sonra kimin hangi koltuktan neyi görebildiğine bak.'
    ],
    supheliler: [
      { id: 'suna', ad: 'Suna Erten', rol: '54, dul. Fikret’in “danışanı”. Ön sırada oturuyordu.' },
      { id: 'bora', ad: 'Bora Ilgaz', rol: '29, tiyatronun ses teknisyeni.' },
      { id: 'halit', ad: 'Dr. Halit Önal', rol: '61, emekli hekim. Ön sırada oturuyordu.' },
      { id: 'peri', ad: 'Peri Sezgin', rol: '26, Fikret’in sahne asistanı.' }
    ],
    belgeler: [
      {
        id: 'ao-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '7 Haziran 1998, 00.40'], ['Yer', 'Ayna Tiyatrosu, sahne'], ['Düzenleyen', 'Kom. Yrd. Tahsin Bal']],
        metin: [
          'Sahnede altı büyük aynadan oluşan bir dekor (“Ayna Odası”). Fikret Saran sahnenin ortasında sırtüstü yatıyor.',
          'Vücutta kurşun, kurşun yarası ya da kan yok. Sahnede ve salonda kovan, kurşun, barut izi bulunamadı.',
          'Kuliste Fikret’in tuvalet masasında yarısı içilmiş bir bardak çay.',
          'O gece özel seans yapılmış; salonda dört kişi var: iki seyirci, ses teknisyeni ve sahne asistanı.'
        ]
      },
      {
        id: 'ao-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Adli tıp raporu',
        alanlar: [['Rapor', '9 Haziran 1998'], ['Hekim', 'Dr. Necla Aksoy'], ['Maktul', 'Fikret Saran, 52']],
        metin: [
          'Ölüm nedeni: Yüksek doz barbitürata (güçlü bir uyku ilacı) bağlı solunum durması.',
          'Vücutta ateşli silah ya da kesici alet yarası yok.',
          'Tahmini ölüm zamanı: 21.45 ile 22.15 arası. İlaç, ölümden 30 ila 60 dakika önce ağızdan alınmış.',
          'Not: Bu ilaç yalnızca reçeteyle, çoğunlukla hastane eczanelerinden verilir.',
          'Toksikoloji eki (Ek-3): kan ve mide örneklerinin ayrıntılı analizi bu rapora iliştirilmiştir.'
        ]
      },
      {
        id: 'ao-eczane', grup: 'Kayıtlar', tur: 'tablo', ad: 'Hastane eczanesi reçete kaydı', kilitli: true,
        aciklama: 'Şişli bir devlet hastanesinin eczanesi, Haziran 1998 kayıtlarından. Barbitürat grubu ilaçlar tek tek deftere işlenir.',
        sutunlar: ['Tarih', 'Reçete sahibi / yazan', 'İlaç', 'Miktar'],
        satirlar: [
          ['1 Haziran', 'Dr. H. Önal (emekli, kendi adına)', 'Fenobarbital 100 mg', '60 tablet'],
          ['2 Haziran', 'Dr. N. Soyer', 'Fenobarbital 100 mg', '30 tablet'],
          ['4 Haziran', 'Dr. N. Soyer', 'Diazepam 5 mg', '20 tablet']
        ]
      },
      {
        id: 'ao-cay', grup: 'Kulisten', tur: 'rapor', ad: 'Kulis çay bardağı tutanağı', kilitli: true,
        alanlar: [['Tarih', '10 Haziran 1998'], ['Numune', 'Kulisteki çay bardağı'], ['Laboratuvar', 'Kriminal Büro']],
        metin: [
          'Bardakta Fikret Saran’ın parmak izleri ve dudak izi var. Çayın dibinde barbitürat kalıntısı bulundu.',
          'Tiyatronun çay ocağı defterine göre: “21.00. Fikret Bey’e çay. Peri Hanım aldı.”',
          'Aynı defterde: “21.20. Bir çay daha. Peri Hanım aldı.”'
        ]
      },
      {
        id: 'ao-ses', grup: 'Tiyatrodan', tur: 'tablo', ad: 'Ses masası efekt defteri',
        aciklama: 'Bora Ilgaz’ın el yazısı. 6 Haziran 1998, özel seans.',
        sutunlar: ['Saat', 'Efekt', 'Kaset'],
        satirlar: [
          ['21.30', 'Giriş müziği', 'Kaset 1'], ['21.52', 'Rüzgâr', 'Kaset 3'], ['22.05', 'Kalp atışı', 'Kaset 3'],
          ['22.14', 'Tabanca 2', 'Kaset 4'], ['22.15', 'Işıklar: tam karanlıktan açık', 'Işık masası']
        ]
      },
      {
        id: 'ao-bilet', grup: 'Kayıtlar', tur: 'fis', ad: 'Bilet koçanı',
        satirlar: ['AYNA TİYATROSU · PERA', '6 Haziran 1998 · Özel seans · 21.30', 'Satılan bilet: 4. Kapıda okutulan: 2', 'Satış tarihi: 2 Haziran 1998, tek işlem', 'Biletlerdeki adlar: S. Erten, H. Önal, B. Ilgaz, P. Sezgin', 'Ödeme: kredi kartı', 'Kart sahibi: SUNA ERTEN']
      },
      {
        id: 'ao-gorus', grup: 'Tiyatrodan', tur: 'bulmaca', tip: 'isaretle', mod: 'plan', ad: 'Salon planı: kim neyi görür?',
        aciklama: 'Tiyatronun sahne amirinin çizdiği salon planı. Sahnede altı aynadan oluşan dekor; ortadaki taşıyıcı kolon çizili. İfadelerde gölgenin sol arka aynadan kaçtığı söyleniyor. Çizgiler, her koltuktan sol arka aynaya çekilmiş bakış hatlarıdır. Hangi iki kişinin yerinden o ayna kolonun arkasında kalıyor?',
        sahne: [
          { t: 'kutu', x: 60, y: 30, w: 680, h: 130, renk: 'acik' },
          { t: 'yazi', x: 380, y: 52, yazi: 'SAHNE: altı aynalı dekor', boy: 13, renk: 'koyu', orta: true },
          { t: 'kutu', x: 180, y: 62, w: 40, h: 28, renk: 'cam' },
          { t: 'yazi', x: 200, y: 108, yazi: 'sol arka ayna', boy: 10, renk: 'koyu', orta: true },
          { t: 'kutu', x: 270, y: 62, w: 40, h: 28, renk: 'cam' },
          { t: 'kutu', x: 360, y: 62, w: 40, h: 28, renk: 'cam' },
          { t: 'kutu', x: 450, y: 62, w: 40, h: 28, renk: 'cam' },
          { t: 'kutu', x: 540, y: 62, w: 40, h: 28, renk: 'cam' },
          { t: 'kutu', x: 630, y: 62, w: 40, h: 28, renk: 'cam' },
          { t: 'kutu', x: 270, y: 170, w: 80, h: 130, renk: 'ahsap' },
          { t: 'yazi', x: 310, y: 316, yazi: 'taşıyıcı kolon', boy: 10, renk: 'koyu', orta: true },
          { t: 'cizgi', x1: 200, y1: 90, x2: 200, y2: 340, kalin: 1, renk: 'orta' },
          { t: 'cizgi', x1: 200, y1: 90, x2: 560, y2: 340, kalin: 1, renk: 'orta' },
          { t: 'cizgi', x1: 200, y1: 90, x2: 500, y2: 470, kalin: 1, renk: 'orta' },
          { t: 'cizgi', x1: 200, y1: 90, x2: 700, y2: 185, kalin: 1, renk: 'orta' },
          { t: 'nokta', id: 'suna', x: 200, y: 340, ad: '1. sıra sol' },
          { t: 'nokta', id: 'halit', x: 560, y: 340, ad: '1. sıra sağ' },
          { t: 'nokta', id: 'bora', x: 500, y: 470, ad: 'ses masası' },
          { t: 'nokta', id: 'peri', x: 700, y: 185, ad: 'sağ kulis girişi' }
        ],
        hedefler: [
          { id: 'g-sag', nokta: 'halit', t: '1. sıra sağdan sol arka aynaya çekilen hat, kolonun içinden geçiyor: ayna görünmez.' },
          { id: 'g-ses', nokta: 'bora', t: 'Ses masasından sol arka aynaya çekilen hat da kolonun içinden geçiyor: ayna görünmez.' }
        ],
        acar: ['ao-oturma'],
        basari: 'Sahne amirinin görüş hattı tutanağı dosyaya geçirildi.'
      },
      {
        id: 'ao-oturma', grup: 'Tiyatrodan', tur: 'rapor', ad: 'Salon ve dekor planı tutanağı', kilitli: true,
        alanlar: [['Hazırlayan', 'Tiyatro sahne amiri'], ['Tarih', '8 Haziran 1998']],
        metin: [
          'O gece kimin nerede olduğu: Suna Erten 1. sıra sol. Dr. Halit Önal 1. sıra sağ. Bora Ilgaz salonun arkasındaki ses masasında. Peri Sezgin sağ kulis girişinde.',
          'Sahnedeki altı aynanın arasında geçilebilecek tek aralık sol arka aynanın arkasındadır.',
          'Sol arka ayna, 1. sıranın sağ tarafından ve ses masasından görünmez; önünde dekorun taşıyıcı kolonu durur.'
        ]
      },
      {
        id: 'ao-afis', grup: 'Tiyatrodan', tur: 'fis', ad: 'Gösteri afişi',
        satirlar: ['FİKRET SARAN', 'AYNA ODASI', 'Ölülerin sesi aynada yankılanır', 'Ölüler kanatlarıyla gelir', 'Her cumartesi saat 21.30', 'Ayna Tiyatrosu, Pera']
      },
      {
        id: 'ao-dolap', grup: 'Kulisten', tur: 'bulmaca', tip: 'sezar', mod: 'anahtar', ad: 'Kulis dolabının kapağındaki yazı',
        aciklama: 'Fikret’in kulis dolabının kapağında, kilidin üstüne yapıştırılmış kâğıt bir şerit: şifreli, ama Fikret’in kendi sistemiyle. Peri Hanım, Fikret’in notlarını afişinin son vurgusundaki sözcükle (“kanatlarıyla” sözcüğünün kökü) şifrelediğini söylemişti. Anahtar sözcüğü bul, şeridi çöz.',
        sifreli: 'OOBAUTN NLO DAŞIIOA RAITŞNN YÖFIELU VNR',
        cevap: 'Dolabın alt rafında danışan defteri var',
        anahtar: 'KANAT',
        acar: ['ao-defter'],
        basari: 'Dolap açıldı; alt rafta bir defter.'
      },
      {
        id: 'ao-defter', grup: 'Kulisten', tur: 'el', ad: 'Fikret’in danışan defteri (dolaptan)', kilitli: true,
        satirlar: [
          { t: 'S.E. Oğlu Emre (1996, trafik kazası). 14 seans. 2.400.000.000 TL. “Oğlunun sesini istiyor, veriyorum.”' },
          { t: 'H.Ö. Eşi Neriman (1995). 9 seans. 900.000.000 TL. “Hekim, ama inanıyor. En kolayı.”' },
          { t: 'B.I. Annesi. 6 seans. Ödeyemedi, senet imzalattım. Tiyatroda bana çalışıyor.' },
          { t: 'P.S. Asistan. Sekiz aydır maaş yok. Senetle bağlı, gidemez.' },
          { t: 'Son sayfa: “Hepsi birbirini tanımıyor sanıyor. Tanısınlar, ne olacak?”' }
        ]
      },
      {
        id: 'ao-suna1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Suna Erten', kisi: 'Suna',
        satirlar: [
          { k: 'C', id: 'su1a', t: 'Işıklar söndü. Tam 22.14’te bir silah sesi duydum.' },
          { k: 'C', id: 'su1b', t: 'Işık yanınca Fikret yerdeydi. Aynaların arasından kanatlı bir gölge kaçtı.' },
          { k: 'C', id: 'su1c', t: 'Salondaki insanların hiçbirini daha önce görmedim.' },
          { k: 'C', id: 'su1d', t: 'Fikret Bey’e oğlum için gidiyordum. Beni oğlumla konuşturuyordu.' },
          { k: 'G', t: 'Oğlundan söz ederken sesi alçalıyor, gözleri masaya iniyor.' }
        ]
      },
      {
        id: 'ao-bora1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Bora Ilgaz (1)', kisi: 'Bora',
        satirlar: [
          { k: 'C', id: 'bo1a', t: 'Tam 22.14’te bir silah sesi. Sonra kanatlı bir gölge sol arkadaki aynadan kaçtı. Ses masasından gayet net gördüm.' },
          { k: 'C', id: 'bo1b', t: 'Gösteri boyunca ses masasına dokunmadım. O akşam efekt yoktu, Fikret Bey her şeyi canlı yapardı.' },
          { k: 'C', id: 'bo1c', t: 'Fikret’i işten tanırım, o kadar.' },
          { k: 'G', t: 'Ses masası sorulunca omzunun üstünden salonun arkasına bakıyor.' }
        ]
      },
      {
        id: 'ao-halit1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Dr. Halit Önal (1)', kisi: 'Halit',
        satirlar: [
          { k: 'C', id: 'hl1a', t: 'Saat tam 22.14’tü, saatime baktım. Gerçek bir silah sesiydi: sert, tek atış.' },
          { k: 'C', id: 'hl1b', t: 'Sol arkadaki aynanın arkasından kanatlı bir gölge kaçtı. Kendi gözümle gördüm.' },
          { k: 'C', id: 'hl1c', t: 'Fikret’i tanımam. İlk kez izliyordum.' },
          { k: 'G', t: '“Kanatlı” kelimesini söylerken yüzü kızarıyor.' }
        ]
      },
      {
        id: 'ao-peri1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Peri Sezgin (1)', kisi: 'Peri',
        satirlar: [
          { k: 'C', id: 'pe1a', t: '22.14’te silah sesi. Işıklar yanınca Fikret Bey yerdeydi, kanatlı bir gölge kaçtı.' },
          { k: 'C', id: 'pe1b', t: 'Gösteriden önce ona çay vermedim. Çayını hep kendisi alırdı.' },
          { k: 'C', id: 'pe1c', t: 'Kulis dolabını bir tek o açardı. İçinde ne tuttuğunu bilmiyorum.' },
          { k: 'C', id: 'pe1d', t: 'Sekiz aydır maaşımı ödemiyordu ama yine de...' },
          { k: 'G', t: 'Cümleleri akıcı, duraksamadan söylüyor; ellerini kucağında tutuyor.' }
        ]
      },
      {
        id: 'ao-bora2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Bora Ilgaz (2)', kisi: 'Bora', kilitli: true,
        satirlar: [
          { k: 'C', id: 'bo2a', t: 'Tamam. 22.14’te Tabanca 2 efektini ben çaldım. Kaset 4.' },
          { k: 'C', id: 'bo2b', t: 'Bana o saatte çalmam söylendi. Kim söyledi, söylemeyeceğim.' },
          { k: 'C', id: 'bo2c', t: 'Fikret annemi soydu. Sonra beni senetle kendine çalıştırdı.' }
        ]
      },
      {
        id: 'ao-halit2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Dr. Halit Önal (2)', kisi: 'Halit', kilitli: true,
        satirlar: [
          { k: 'C', id: 'hl2a', t: 'O aynayı göremezdim, haklısınız. Bana anlatılanı söyledim.' },
          { k: 'C', id: 'hl2b', t: 'İlacı ben yazdım. Uyusun diye. Herkesin önünde, kendi gösterisinde uyuyakalsın, sahtekârlığı ortaya çıksın diye. Ölsün diye değil.' },
          { k: 'G', t: 'Ellerini yüzüne kapatıyor.' }
        ]
      },
      {
        id: 'ao-peri2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Peri Sezgin (2)', kisi: 'Peri', kilitli: true,
        satirlar: [
          { k: 'C', id: 'pe2a', t: 'Çayı ben götürdüm. İçine Halit Bey’in verdiği şişeden koydum.' },
          { k: 'C', id: 'pe2b', t: 'Yirmi dakika sonra Halit Bey beni kenara çekti: “Bir bardak yetmez, bir tane daha götür” dedi. İkincisine de o şişeden koydum.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'ao-c1', ifade: 'su1c', kanit: 'ao-bilet', satir: ['s4', 's6'], acar: ['ao-cay'], sonuc: 'Suna salondakilerin hiçbirini tanımadığını söylemişti; dört biletin dördü de tek işlemle onun kartıyla alınmış, biletlerde dördünün adı yazılı. Kulisteki çay bardağı ve çay ocağı defteri yeniden incelemeye alındı.' },
      { id: 'ao-c2', ifade: 'bo1b', kanit: 'ao-ses', satir: 'r3', acar: ['ao-bora2'], sonuc: 'Bora o akşam efekt olmadığını söylemişti; kendi efekt defterinde 22.14’te “Tabanca 2” yazıyor. Bora yeniden ifade verdi.' },
      { id: 'ao-c3', ifade: 'hl1b', kanit: 'ao-oturma', satir: 'm2', acar: ['ao-halit2', 'ao-eczane'], sonuc: 'Halit gölgeyi sol arka aynadan kaçarken gördüğünü söylemişti; oturduğu yerden o ayna kolonun arkasında kalıyor. Halit yeniden ifade verdi; hastane eczanesi kayıtları getirtildi.' },
      { id: 'ao-c4', ifade: 'pe1b', kanit: 'ao-cay', satir: ['m1', 'm2'], acar: ['ao-peri2'], sonuc: 'Peri gösteriden önce çay vermediğini söylemişti; çay ocağı defterine göre Fikret’in çayını 21.00’de ve 21.20’de o almış. Peri yeniden ifade verdi.' },
      { id: 'ao-c5', ifade: 'bo1a', kanit: 'ao-oturma', satir: ['m0', 'm2'], acar: [], sonuc: 'Bora gölgeyi ses masasından, sol arkadaki aynadan kaçarken gördüğünü söylemişti; ses masasından o ayna kolonun arkasında kalıyor.' },
      { id: 'ao-c6', ifade: 'hl1a', kanit: 'ao-ses', satir: 'r3', acar: [], sonuc: 'Halit duyduğu sesin gerçek bir silah sesi olduğunu söylemişti; 22.14’te ses masasından “Tabanca 2” kaset efekti çalınmış, salonda kovan ya da barut izi de yok.' }
    ],
    rapor: {
      katil: {
        soru: 'Fikret Saran’ın ölümünden kim sorumlu?',
        secenekler: [
          { id: 'suna', t: 'Suna Erten' }, { id: 'bora', t: 'Bora Ilgaz' }, { id: 'halit', t: 'Dr. Halit Önal' },
          { id: 'peri', t: 'Peri Sezgin' }, { id: 'hepsi', t: 'Dördü birlikte' }, { id: 'kimse', t: 'Kimse. Kalbi dayanmadı.' }
        ],
        dogru: 'hepsi'
      },
      yontem: {
        soru: 'Ne oldu?',
        secenekler: [
          { id: 'silah', t: 'Karanlıkta vuruldu; katil sol arka aynanın arkasından kaçarken silahı sahne dışına fırlattı; silah hâlâ aranıyor.' },
          { id: 'cay', t: 'İki ayrı çaya öldürücü dozda ilaç katıldı; 22.14’teki silah sesi kasetti, tanıklar aynı hikâyeyi ezberlemişti.' },
          { id: 'kalp', t: 'Gösterinin heyecanıyla kalbi dayanmadı; silah sesi tesadüfen aynı dakikaya gelen bir efekt kazasıydı, ortada suç yok.' },
          { id: 'doz', t: 'Kendi uyku ilacını gösteri öncesi fazla aldı; ortak hikâye tanıkların şaşkınlığından doğdu, ortada plan yok.' }
        ],
        dogru: 'cay'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'maas', t: 'Ödenmemiş maaş yüzünden aylardır süren bir öfke, bir gecede kontrolden çıkmıştı.' },
          { id: 'intikam', t: 'Hepsini aynı yalanla soymuştu; onu kendi gösterisinde öldürmeyi baştan birlikte kararlaştırdılar.' },
          { id: 'sigorta', t: 'Tiyatronun sigorta bedelini almak için gösteri sahnesinde bir ölüm düzenlenmişti.' },
          { id: 'kiskanclik', t: 'Sahne ve efekt işindeki yıllar süren bir mesleki kıskançlık yüzünden planlandı.' }
        ],
        dogru: 'intikam'
      },
      kanit: {
        anahtar: ['ao-ses', 'ao-bilet', 'ao-oturma', 'ao-otopsi', 'ao-cay', 'ao-defter', 'ao-eczane', 'ao-bora2', 'ao-halit2', 'ao-peri2', 'ao-olay', 'ao-peri1', 'ao-gorus'],
        agirlar: ['ao-ses', 'ao-oturma', 'ao-defter', 'ao-cay', 'ao-eczane', 'ao-peri2', 'ao-halit2', 'ao-bilet'],
        agir: 2
      }
    },
    iz: {
      belge: 'ao-otopsi', satir: 'm4',
      bulundu: 'Ek-3’ün yerinde, iki sayfa arasında kurumuş bir karanfil yaprağı. Toksikoloji eki dosyada yok. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: Ek-3, barbitüratın hastane eczanesinden Dr. Halit Önal adına çıktığını gösteriyordu. Sayfa çıkınca ilacın kaynağı belirsiz kaldı. Parayı, Halit Önal’ın profesör oğlu ödedi; baba hekimin adı bir cinayet dosyasına karışmasın istedi.',
      kart: {
        baslik: 'Dosya zimmet kartı: 1998/0606',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '23.06.1998 | giriş | H. Kalın    | -',
          '14.09.1999 | çıkış | H. Kalın    | R.A.',
          '17.03.2000 | iade  | H. Kalın    | R.A.',
          '09.11.2001 | çıkış | H. Kalın    | N.A.',
          '16.11.2001 | iade  | H. Kalın    | N.A.',
          '21.03.2005 23.00 | çıkış | H. Kalın | T.B.',
          '28.03.2005 | iade  | H. Kalın    | R.A.'
        ],
        not: 'Teslim eden ve paraf sütunları yeşil mürekkeple.'
      }
    },
    itiraf: [
      'Suna Erten (82), avukatı ve Bora Ilgaz (57) ile Peri Sezgin (54) yanında, Kasım 2026’da konuştu. Dr. Halit Önal 2019’da ölmüştü; ölmeden önce bir mektup bırakmıştı.',
      '“Birbirimizi Fikret’in bekleme salonunda tanıdık. Hepimiz aynı adama, aynı yalan için para ödemişiz. Planı ben kurdum: ‘Herkes aynı şeyi görecek, aynı şeyi söyleyecek. Bir medyumun gösterisinde kimse kimseye inanmaz.’',
      'Öldürmeye karar verdik, baştan. Halit Bey hastane eczanesinden ilacı aldı; ölümcül dozu o hesapladı. Peri çayına iki kez koydu. Bora silah sesini çaldı, gölgeyi biz uydurduk. Kanatlı dedik, çünkü Fikret afişlerinde ölülerin kanatlarıyla geldiğini söylerdi.',
      'Sonradan “uyusun diye yazdım” dedi Halit Bey; yalan söyledi, hepimiz biliyorduk.”',
      'Halit Önal’ın mektubu, ilacı öldürmek için yazdığını açıkça belirtiyor. Dosya, yirmi sekiz yıl sonra, dört isimle kapandı.'
    ]
  });

  var AO = {
    silah: ['silah', 'tabanca', 'patlama', '22 14', 'kursun', 'ates'],
    golge: ['golge', 'kanat', 'aynadan', 'aynanin'],
    cay: ['cay', 'bardak', 'kulis cay'],
    ilac: ['ilac', 'uyku', 'barbiturat', 'zehir', 'doz', 'fenobarb', 'recete', 'eczane', 'sise'],
    tanis: ['bilet', 'taniyor', 'tanidin', 'tanisi', 'birbir', 'onceden'],
    efekt: ['efekt', 'kaset', 'ses masasi', 'masa'],
    dolap: ['dolap', 'sifre', 'kulis'],
    fikret: ['fikret', 'medyum', 'gosteri', 'dolandir', 'seans'],
    oglu: ['oglu', 'emre'],
    yazdin: ['yazdin', 'yazdiniz', 'doktor', 'hekim'],
    maas: ['maas', 'senet', 'borc', 'para', 'rusvet', 'verdi', 'sana kim', 'odeme', 'ucret'],
    gorme: ['gordun', 'gordunuz', 'ne oldu', 'neler oldu', 'anlat'],
    oturma: ['nerede oturu', 'oturdu', 'koltuk', 'sira', 'gorebilir', 'kolon', 'goruyor']
  };
  S.ornekEkle('ayna-odasi', {
    _: [
      { baslik: 'O gece', sorular: ['Silah sesini kaçta duydun?', 'Gölge nasıldı?', 'Kendi gözünle gördün mü?', { q: 'O koltuktan sol arka ayna görünür mü?', gerek: { belge: 'ao-gorus' } }] },
      { baslik: 'Fikret', sorular: ['Fikret nasıl biriydi?', 'Fikret sana ne kadar borçluydu?', { q: 'Defterde adın neden geçiyor?', gerek: { belge: 'ao-defter' } }] }
    ],
    suna: [{ baslik: 'Suna', sorular: ['Biletleri kim aldı?', 'Salondakileri tanıyor musun?', { q: 'Biletlerde neden dört ad var?', gerek: { belge: 'ao-bilet' } }] }],
    bora: [{ baslik: 'Bora', sorular: ['O akşam efekt çalındı mı?', 'Ses masasından ne görünür?', { q: 'Kaset 4’te ne vardı?', gerek: { belge: 'ao-ses' } }] }],
    halit: [{ baslik: 'Halit', sorular: ['Fikret’i tanıyor musunuz?', 'Nerede oturuyordunuz?', { q: 'O ilacı kim yazdı?', gerek: { celiski: 'ao-c3' } }] }],
    peri: [{ baslik: 'Peri', sorular: ['Fikret’e çayı kim götürdü?', 'Dolapta ne vardı?', { q: 'İkinci çayı kim istedi?', gerek: { celiski: 'ao-c4' } }] }]
  });
  var AO_KONU = 'o gece, silah sesi, gölge, oturma yeri, biletler, efekt, çay, Fikret, para';
  // Dördü de ezberlenmiş aynı cümleleri kurar. Ortak “prova” cevabı:
  var PROVA = 'Işıklar söndü. Tam 22.14’te bir silah sesi. Işık yanınca Fikret yerdeydi ve aynaların arasından kanatlı bir gölge kaçtı.';
  var AO_AGIR = ['ao-ses', 'ao-bilet', 'ao-oturma', 'ao-defter', 'ao-cay', 'ao-eczane', 'ao-peri2', 'ao-halit2', 'ao-bora2'];

  S.ekle('suna', {
    ad: 'Suna', konuAdlari: AO_KONU, agirlar: AO_AGIR,
    konular: [
      { id: 'kim', k: K.kim, c: 'Suna Erten. Dulum. Bir oğlum vardı.' },
      { id: 'aksam', k: k(K.aksam, AO.silah, AO.golge, AO.gorme), ifade: { id: 'su1a', t: 'Tam 22.14’te bir silah sesi duydum.' }, c: [PROVA, PROVA + ' [Gözlem: Kelimesi kelimesine aynı cümle. İkinci kez.]'] },
      {
        id: 'tanis', w: 2.5, k: AO.tanis, ifade: function (x) { return (x.goster('ao-bilet') || x.celiski('ao-c1')) ? null : { id: 'su1c', t: 'Salondakilerin hiçbirini daha önce görmedim.' }; },
        c: function (x) { return (x.goster('ao-bilet') || x.celiski('ao-c1')) ? 'Biletleri ben aldım, evet. Dördünü birden. Adlarını da ben yazdırdım.' : 'Salondaki insanların hiçbirini daha önce görmedim.'; }
      },
      { id: 'oglu', k: AO.oglu, ifade: { id: 'su1d', t: 'Fikret Bey’e oğlum için gidiyordum.' }, c: 'Emre. İki yıl önce trafik kazasında. Fikret onun sesini bana geri verdiğini söylüyordu. [Gözlem: Sesi alçalıyor.]' },
      { id: 'fikret', k: k(AO.fikret, AO.maas), c: ['Fikret Bey bana oğlumla konuşturuyordu.', 'On dört seans. Bir servet. Her seferinde oğlumun sesi biraz daha az benziyordu.'] },
      { id: 'oturma', k: AO.oturma, c: 'Birinci sıra, solda. Sol arka aynayı görebiliyordum, evet.' },
      { id: 'efekt', k: AO.efekt, c: function (x) { return x.goster('ao-ses') ? 'Silah sesi kasetten mi? Ben bunu bilemem. Ses masası benim değil.' : 'O akşam ses masasında ne yapıldığını bilmem.'; } },
      { id: 'cay', k: AO.cay, c: 'Kulise ben girmedim. Çayı ne içer ne içmez, bilmem.' },
      { id: 'ilac', k: AO.ilac, c: function (x) { return x.goster('ao-eczane') ? 'İlaç işlerini Halit Bey bilir, hekimdir. Ben ilaç yazmam.' : 'Ben ilaçtan anlamam.'; } },
      { id: 'halit', w: 2, k: ['halit', 'doktor'], c: 'Dr. Önal da benim gibi bir danışan. Bunu söylemem gerekmiyordu ama... [Gözlem: Cümleyi yarıda bırakıyor.]' },
      { id: 'bora', w: 2, k: ['bora', 'teknisyen'], c: 'Ses teknisyeni mi? Genç çocuk. Yüzünü hatırlıyorum, o kadar.' },
      { id: 'peri', w: 2, k: ['peri', 'asistan'], c: 'Fikret Bey’in asistanı. Kızcağız hep yorgundu.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Kanatlı gölgeyi kim gördüyse onu sorun. Ben yalnız gördüğümü anlattım.' },
      {
        id: 'katil', k: k(K.katil, ['hepiniz', 'ayni sey', 'ezber', 'plan']), c: function (x) {
          return itiraf(x, 3, [
            'Birbirimizi onun bekleme salonunda tanıdık. Hepimiz aynı adama, aynı yalan için para ödemişiz.',
            'Planı ben kurdum. “Herkes aynı şeyi görecek, aynı şeyi söyleyecek. Bir medyumun gösterisinde kimse kimseye inanmaz.”',
            'Öldürmeye karar verdik. Baştan. Sahnede ölsün, herkes bir silah sesi ve bir gölge anlatsın. [Gözlem: Gözlerini kapatıyor.]'
          ], 'Bir medyumun gösterisinde ne olduğunu kim bilebilir Komiser? [Gözlem: Sakin, çok sakin.]');
        }
      },
      { id: 'yalan', k: K.yalan, c: 'Yalan mı? Yalanı Fikret söylerdi, ben değil.' }
    ],
    devam: { aksam: true, fikret: true, tanis: 'Bekleme salonunda tanışmışlığımız olabilir. Hatırlamıyorum.', katil: true },
    belge: {
      'ao-bilet': 'Kart benim, evet. [Gözlem: Kartı görünce omuzları çöküyor.] Dördünü birden aldım.',
      'ao-defter': '“S.E. Oğlunun sesini istiyor, veriyorum”... [Gözlem: Dudakları titriyor.] Veriyorum diyor.',
      'ao-ses': 'Silah sesi kasetten mi? Ben bunu bilemem.',
      'ao-cay': 'Çay mı? Ben kulise hiç girmedim.',
      _: 'Bu belgeye bakmak istemiyorum.'
    }
  });

  S.ekle('bora', {
    ad: 'Bora', konuAdlari: AO_KONU, agirlar: AO_AGIR,
    konular: [
      { id: 'kim', k: K.kim, c: 'Bora Ilgaz. Tiyatronun ses teknisyeniyim.' },
      { id: 'aksam', k: k(K.aksam, AO.silah, AO.golge, AO.gorme), ifade: { id: 'bo1a', t: 'Gölge sol arkadaki aynadan kaçtı; ses masasından gayet net gördüm.' }, c: function (x) { return (x.goster('ao-oturma') || x.celiski('ao-c5')) ? 'Ses masasından o aynayı göremem. [Gözlem: Uzun bir sessizlik.] Gölgeyi anlattıklarından biliyorum.' : [PROVA, 'Gölge sol arkadaki aynadan kaçtı. [Gözlem: Omzunun üstünden salonun arkasına bakıyor.]'][Math.min(x.say, 1)]; } },
      {
        id: 'efekt', w: 2.5, k: AO.efekt, ifade: function (x) { return (x.goster('ao-ses') || x.celiski('ao-c2')) ? null : { id: 'bo1b', t: 'O akşam efekt yoktu.' }; },
        c: function (x) { return (x.goster('ao-ses') || x.celiski('ao-c2')) ? 'Tamam. 22.14’te Tabanca 2’yi ben çaldım. Kaset 4. Bana o saatte çalmam söylendi.' : 'O akşam efekt yoktu. Fikret Bey her şeyi canlı yapardı.'; }
      },
      { id: 'oturma', k: AO.oturma, c: function (x) { return x.goster('ao-oturma') ? 'Ses masasından o aynayı göremem. [Gözlem: Uzun bir sessizlik.]' : 'Ses masasındaydım, salonun arkasında.'; } },
      { id: 'fikret', k: k(AO.fikret, AO.maas), ifade: { id: 'bo1c', t: 'Fikret’i işten tanırım, o kadar.' }, c: function (x) { return x.goster('ao-defter') ? 'Annemi soydu. Sonra borcunu ödeyemedi diye beni senetle burada çalıştırdı.' : ['Fikret’i işten tanırım, o kadar.', 'Maaşımı geç öderdi. Fazlasını sormayın.'][Math.min(x.say, 1)]; } },
      { id: 'tanis', k: AO.tanis, c: 'Ben tiyatro çalışanıyım, seyirciyi tanımam.' },
      { id: 'cay', k: AO.cay, c: 'Çay ocağı kuliste. Ben ses masasından ayrılmam.' },
      { id: 'ilac', k: AO.ilac, c: 'İlaç mı? Ben teknisyenim, ilaçtan anlamam.' },
      { id: 'dolap', k: AO.dolap, c: 'Kulise çok girmem. Dolap Fikret Bey’in kendi eşyasıydı.' },
      { id: 'suna', w: 2, k: ['suna', 'dul'], c: 'Ön sıradaki hanım. Fikret’in en eski danışanlarından, derlerdi.' },
      { id: 'halit', w: 2, k: ['halit', 'doktor'], c: 'Doktor Bey ön sırada oturuyordu. Başka bir şey bilmem.' },
      { id: 'peri', w: 2, k: ['peri', 'asistan'], c: 'Peri sahne arkasında çalışırdı. Bizimle pek konuşmazdı.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Ben bilemem. Ses masasındaydım.' },
      { id: 'katil', k: K.katil, c: function (x) { return x.agir() >= 3 ? 'Ben sadece bir kaset çaldım. Gerisini Suna Hanım’a sorun.' : 'Ben ses masasındaydım. Fikret sahnedeydi.'; } },
      { id: 'yalan', k: K.yalan, c: 'Yalan söylemiyorum. [Gözlem: Gözlerini ses masası olduğu yöne çeviriyor.]' }
    ],
    devam: { efekt: 'Kim söyledi, söylemeyeceğim. Ama ben yalnız değildim.', fikret: true, aksam: true },
    belge: {
      'ao-ses': 'Benim el yazım. [Gözlem: Gözlerini kapatıyor.] Evet, 22.14, Tabanca 2.',
      'ao-oturma': 'Kolon... evet, ses masasından o ayna görünmez.',
      'ao-defter': '“B.I. Annesi”... Demek beni de yazmış.',
      _: 'Bu kâğıdı ilk kez görüyorum.'
    }
  });

  S.ekle('halit', {
    ad: 'Halit Bey', konuAdlari: AO_KONU, agirlar: AO_AGIR,
    konular: [
      { id: 'kim', k: K.kim, c: 'Dr. Halit Önal. Otuz beş yıl dahiliye uzmanlığı yaptım. Emekliyim.' },
      { id: 'aksam', k: k(K.aksam, AO.silah, AO.gorme), ifade: { id: 'hl1a', t: 'Saat tam 22.14’tü; gerçek bir silah sesiydi.' }, c: function (x) { return (x.goster('ao-ses') || x.celiski('ao-c6')) ? 'Silah sesi dedim. Kaset olabilir, evet. [Gözlem: “Kaset” sözcüğünde gözlerini kısıyor.]' : 'Saat tam 22.14’tü, saatime baktım. Gerçek bir silah sesiydi. [Gözlem: “Tam” kelimesini vurguluyor.]'; } },
      {
        id: 'golge', w: 2.5, k: AO.golge, ifade: function (x) { return (x.goster('ao-oturma') || x.celiski('ao-c3')) ? null : { id: 'hl1b', t: 'Sol arkadaki aynanın arkasından kanatlı bir gölge kaçtı.' }; },
        c: function (x) { return (x.goster('ao-oturma') || x.celiski('ao-c3')) ? 'O aynayı göremezdim, haklısınız. Bana anlatılanı söyledim.' : 'Sol arka aynanın arkasından kanatlı bir gölge kaçtı. Kendi gözümle gördüm. [Gözlem: “Kanatlı” derken yüzü kızarıyor.]'; }
      },
      { id: 'oturma', k: AO.oturma, c: 'Birinci sıra, sağda.' },
      {
        id: 'recete', w: 2.5, k: k(AO.yazdin, AO.ilac), c: function (x) {
          if (x.goster('ao-eczane') || x.celiski('ao-c3')) return 'İlacı ben yazdım. Uyusun diye. Ölsün diye değil. [Gözlem: Elleri yüzüne gidiyor.]';
          if (x.agir() >= 2) return 'Bir hekim olarak... ilaç konusunda ağzım kilitli.';
          return 'Ben artık reçete yazmıyorum, emekliyim.';
        }
      },
      { id: 'fikret', k: k(AO.fikret, AO.maas), ifade: { id: 'hl1c', t: 'Fikret’i tanımam. İlk kez izliyordum.' }, c: function (x) { return x.goster('ao-defter') ? 'Eşim Neriman öldükten sonra... dokuz seans. Bir hekim olarak utanıyorum.' : 'Fikret’i tanımam. İlk kez izliyordum.'; } },
      { id: 'tanis', k: AO.tanis, c: 'Salondakileri tanımam.' },
      { id: 'efekt', k: AO.efekt, c: function (x) { return x.goster('ao-ses') ? 'Tabanca 2... kaset, demek. Ben ses masasından anlamam.' : 'Ses masası arkada, ben ön sıradaydım.'; } },
      { id: 'cay', k: AO.cay, c: 'Kulisteki çayı ben bilmem. Kuliste hiç bulunmadım.' },
      { id: 'suna', w: 2, k: ['suna', 'dul'], c: 'Yanımda oturan hanım. Konuşmadık.' },
      { id: 'bora', w: 2, k: ['bora', 'teknisyen'], c: 'Ses teknisyenini tanımam.' },
      { id: 'peri', w: 2, k: ['peri', 'asistan'], c: 'Sahne asistanı genç kız. Çok çalışkandı, derler.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Sahnede bir ölüm olmuş. Gölgeyi gören biri vardır.' },
      { id: 'katil', k: K.katil, c: 'Ben hekimim, ilk ilkem zarar vermemek.' },
      { id: 'yalan', k: K.yalan, c: 'Hekim yalan söylemez, kayıt tutar.' }
    ],
    devam: { golge: true, fikret: true, recete: function (x) { return x.goster('ao-eczane') ? 'Doz uyutmaya yeterdi, öldürmeye değil. İki bardak içtiyse... [Gözlem: Hesap yapıyor, rengi atıyor.]' : 'Başka bir şey söylemeyeceğim.'; } },
    belge: {
      'ao-oturma': 'Kolon... [Gözlem: Planı uzun süre inceliyor.] Oradan o ayna görünmez.',
      'ao-otopsi': 'Barbitürat. [Gözlem: Gözlerini kaçırıyor.] Evet. Hastane eczanesinden çıkar.',
      'ao-eczane': '[Gözlem: Kâğıdı uzun süre tutuyor; elleri hafifçe titriyor.] Kendi adıma, bir hastam için aldım dedim. Altmış tablet.',
      'ao-defter': '“H.Ö. En kolayı”... En kolayı.',
      _: 'Bu belgeyle ilgili bir şey diyemem.'
    }
  });

  S.ekle('peri', {
    ad: 'Peri', konuAdlari: AO_KONU, agirlar: AO_AGIR,
    konular: [
      { id: 'kim', k: K.kim, c: 'Peri Sezgin. Fikret Bey’in sahne asistanıyım. Üç yıldır.' },
      { id: 'aksam', k: k(K.aksam, AO.silah, AO.golge, AO.gorme), ifade: { id: 'pe1a', t: '22.14’te silah sesi; kanatlı bir gölge kaçtı.' }, c: [PROVA, PROVA + ' [Gözlem: Ezberden okuyor gibi, duraksamadan.]'] },
      {
        id: 'cay', w: 2.5, k: AO.cay, ifade: function (x) { return (x.goster('ao-cay') || x.celiski('ao-c4')) ? null : { id: 'pe1b', t: 'Gösteriden önce ona çay vermedim.' }; },
        c: function (x) { return (x.goster('ao-cay') || x.celiski('ao-c4')) ? 'Çayı ben götürdüm. İçine Halit Bey’in verdiği şişeden koydum. Sonra bir bardak daha istendi.' : 'Gösteriden önce ona çay vermedim. Çayını hep kendisi alırdı.'; }
      },
      { id: 'dolap', w: 2.5, k: AO.dolap, ifade: { id: 'pe1c', t: 'Kulis dolabını bir tek Fikret açardı.' }, c: 'Dolabı bir tek o açardı. Üstünde ne yazdığını, içinde ne tuttuğunu bilmem. Notlarını bir kelimeyle şifrelerdi, onu da söylemezdi.' },
      { id: 'maas', k: AO.maas, ifade: { id: 'pe1d', t: 'Sekiz aydır maaşımı ödemiyordu.' }, c: 'Sekiz aydır maaşımı ödemiyordu. Senet imzalatmıştı, gidemiyordum.' },
      { id: 'fikret', k: AO.fikret, c: 'Sahnede bir peygamber, kulisteyse... [Gözlem: Sustu.] Kulisteyse başka biriydi.' },
      { id: 'oturma', k: AO.oturma, c: 'Sağ kulis girişindeydim.' },
      { id: 'ilac', k: AO.ilac, c: function (x) { return (x.goster('ao-cay') || x.celiski('ao-c4')) ? 'Şişeyi Halit Bey verdi, kulis kapısında. Ne olduğunu sormadım.' : 'İlaç mı? Ben ilaç bilmem.'; } },
      { id: 'efekt', k: AO.efekt, c: 'Ses masası Bora’nın. Efektleri o çalardı.' },
      { id: 'suna', w: 2, k: ['suna', 'dul'], c: 'Ön sıradaki hanım. Fikret Bey’in en eski danışanı.' },
      { id: 'halit', w: 2, k: ['halit', 'doktor'], c: function (x) { return (x.goster('ao-cay') || x.celiski('ao-c4')) ? 'Doktor Bey. Gösteriden önce kulis kapısına geldi, şişeyi o verdi.' : 'Doktor Bey ön sırada oturan beyefendi. Pek konuşmadık.'; } },
      { id: 'bora', w: 2, k: ['bora', 'teknisyen'], c: 'Bora iyi çocuktur. Onun da senedi vardı.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Bilmiyorum. Ben sahne arkasındaydım.' },
      { id: 'katil', k: K.katil, c: function (x) { return x.agir() >= 3 ? 'İki bardak... Halit Bey “bir tane daha götür” dedi. Ne olacağını biliyordum. [Gözlem: Gözleri doluyor.]' : 'Ben sadece asistanım.'; } },
      { id: 'yalan', k: K.yalan, c: 'Yalan söylemedim, her şeyi söylemedim. [Gözlem: Ellerini kucağında kenetliyor.]' }
    ],
    devam: { dolap: 'Gösteri her cumartesi 21.30’da. Afişte yazar.', cay: true, aksam: true },
    belge: {
      'ao-cay': 'Defterde adım var... [Gözlem: Gözleri doluyor.] Evet, çayı ben aldım.',
      'ao-afis': 'Her cumartesi 21.30. “Kanatlarıyla gelir” yazısı Fikret Bey’in kendi fikriydi.',
      'ao-defter': '“P.S. Senetle bağlı, gidemez”... Biliyordu demek.',
      'ao-dolap': 'Kâğıt şerit... Fikret Bey notlarını hep bir sözcükle şifrelerdi, evet.',
      _: 'Bu belgeyi bilmiyorum.'
    }
  });
})();
