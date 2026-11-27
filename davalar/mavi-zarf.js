/* Dosya: mavi-zarf. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'mavi-zarf', zorluk: 2,
    no: 'Dosya 1987/1103',
    baslik: 'Mavi Zarf',
    yer: 'Cağaloğlu, İstanbul',
    brifing: [
      '3 Kasım 1987 Salı gecesi Cağaloğlu’ndaki Sabah Postası gazetesinin binasında araştırmacı gazeteci Haldun Sezer (45), üçüncü kattaki odasında başına cam bir kül tablasıyla vurularak öldürüldü.',
      'Oda alt üst edilmişti; biri bir şey aramıştı. Herkes aynı şeyden bahsediyordu: Haldun’un, belediyedeki bir rüşvet çarkının kanıtlarını sakladığı mavi bir zarf. Zarf bulunamadı; katilin onu alıp götürdüğü düşünüldü. Dosya faili meçhul kaldı, delil kutuları kapandı.',
      'Herkesin aradığı şey bazen kimsenin bakmadığı yerde durur.'
    ],
    supheliler: [
      { id: 'ahmet', ad: 'Ahmet Gür', rol: '40, gazetenin genel yayın yönetmeni.' },
      { id: 'nevzat', ad: 'Nevzat Ay', rol: '34, foto muhabiri.' },
      { id: 'kemal', ad: 'Kemal Tuna', rol: '58, belediye imar müdürü. Haberin hedefi.' },
      { id: 'saadet', ad: 'Saadet Sezer', rol: '43, Haldun’un eşi.' }
    ],
    belgeler: [
      {
        id: 'mz-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '4 Kasım 1987, 07.30'], ['Yer', 'Sabah Postası, 3. kat, Haldun Sezer’in odası'], ['Düzenleyen', 'Kom. Muavini Tahsin Bal']],
        metin: [
          'Maktul daktilonun başında, masaya yığılmış. Yerde kırık cam kül tablası; kırıkların birinde kan. Ölüm zamanı: 3 Kasım 21.00 ile 22.30 arası.',
          'Oda didik didik aranmış: çekmeceler boşaltılmış, dosyalar yerde, halının kenarı kaldırılmış, kitapların arası açılmış, daktilonun kapağı sökülmüş.',
          'Duvardaki mantar panoya iğnelenmiş kâğıtlara dokunulmamış (ayrı tutanak). Pano kâğıtları sökülüp 1987/1103-2 numaralı delil kutusuna kondu.',
          'Kül tablasının yanında iki tür izmarit: Samsun (maktulün sigarası) ve Maltepe.',
          'Maktulün fotoğraf dosyasının kapağında sarı, kimyasal lekeli parmak izleri. Laboratuvara göre leke, fotoğraf banyosunda kullanılan fiksaj sıvısı.'
        ]
      },
      {
        id: 'mz-pano', grup: 'Olay yeri', tur: 'tablo', ad: 'Duvardaki pano tutanağı',
        aciklama: 'Panoya iğnelenmiş kâğıtlar, soldan sağa. Hiçbirine dokunulmamış. Hepsi sökülüp delil kutusu 1987/1103-2’ye kondu.',
        sutunlar: ['Kâğıt', 'Ayrıntı'],
        satirlar: [
          ['İSKİ su faturası', 'Abone no 2210. Son ödeme: 15 Kasım 1987'],
          ['PTT telefon faturası', 'Abone no 7734. Son ödeme: 5 Kasım 1987'],
          ['TEK elektrik faturası', 'Abone no 4417. Son ödeme: 30 Kasım 1987'],
          ['Kızının resmi', 'Pastel boya, kırmızı karanfiller, “Babama”'],
          ['Matbaa saatleri', 'Baskı 22.30’da kapanır'],
          ['Gazete kupürü', '“Belediye meclisinde imar tartışması”, 12 Ekim 1987']
        ]
      },
      {
        id: 'mz-zarf-kilit', grup: 'Olay yeri', tur: 'kasa', ad: 'Delil kutusu 1987/1103-2', kisa: 'kutu',
        aciklama: 'Panodan sökülen kâğıtların konduğu karton kutu. Mühür bandındaki son tarih 1988. Kâğıtların arasında, panodaki faturalardan biri fatura değil. Hangisi olduğunu bulursan abone numarasını gir.',
        sifre: '4417',
        acar: ['mz-zarf', 'mz-liste']
      },
      {
        id: 'mz-zarf', grup: 'Olay yeri', tur: 'rapor', ad: 'Mavi zarfın içeriği', kilitli: true,
        alanlar: [['Bulunduğu yer', 'Delil kutusu 1987/1103-2; panodan sökülen kâğıtların arasında, elektrik faturası gibi katlanmış'], ['Açılış', '17 Kasım 2026'], ['Zarfın durumu', 'Ağzı bir kez açılıp yeniden yapıştırılmış.']],
        metin: [
          'İçinde fatura yok. Haldun Sezer’in el yazısıyla numaralı sayfalar: 1–4 notlar, 5–8 banka dekontlarının fotokopileri, 10–12 notlar. Ayrıca bir liste (ayrı tutanak).',
          'Notların ilk sayfasında kaynak için tek bir ibare var: “Çiçekçinin oğlu.”',
          'Son sayfada Haldun’un notu: “Ahmet bu haberi bizde basmaz. Pazartesi başka gazeteye götürüyorum. Zarfı herkesin göreceği yere asacağım; kimse faturaya bakmaz.”'
        ]
      },
      {
        id: 'mz-liste', grup: 'Olay yeri', tur: 'tablo', ad: 'Zarftan çıkan liste', kilitli: true,
        aciklama: 'Başlık: “Kemal Tuna’dan para alanlar.” Haldun Sezer’in el yazısı. Dekont sütunu, zarftaki sayfa numarasını gösteriyor.',
        sutunlar: ['Sıra', 'İsim', 'Karşısında', 'Dekont'],
        satirlar: [
          ['1', 'Necmi Saral, Belediye Fen İşleri', 'İhale şartnameleri, 1985’ten beri', 's. 5'],
          ['2', 'Avni Toker, Tapu Sicil', 'Devir işlemleri, tek seferlik', 's. 6'],
          ['3', 'İlhami Dağ, Akşam Ekspresi', 'Haber karşılığı, üç ödeme', 's. 7'],
          ['4', 'Ahmet Gür, Sabah Postası', 'İmar haberlerini öldürmek için, 1986’dan beri aylık', 's. 8'],
          ['5', '(siyah mürekkeple karalanmış; okunmuyor)', '(karalanmış)', 's. 9']
        ]
      },
      {
        id: 'mz-bekci', grup: 'Kayıtlar', tur: 'tablo', ad: 'Gece bekçisi giriş defteri',
        aciklama: 'Sabah Postası binası, 3 Kasım 1987. Mesai sonrası girenler.',
        sutunlar: ['Saat', 'Kim', 'Not'],
        satirlar: [['19.30', 'Nevzat Ay', 'Fotoğraf banyosu'], ['20.15', 'Nevzat Ay', 'Çıktı'], ['21.05', 'Ahmet Gür', 'Yukarı çıktı'], ['22.20', 'Ahmet Gür', 'Çıktı, aceleyle']]
      },
      {
        id: 'mz-matbaa', grup: 'Kayıtlar', tur: 'tablo', ad: 'Matbaa nöbet defteri',
        aciklama: 'Gazetenin Topkapı’daki matbaası. 3 Kasım 1987.',
        sutunlar: ['Saat', 'Not'],
        satirlar: [['19.00', 'Ahmet Gür geldi, ilk sayfayı onayladı'], ['20.40', 'Ahmet Gür ayrıldı'], ['22.30', 'Baskı kapandı']]
      },
      {
        id: 'mz-sira', grup: 'Kayıtlar', tur: 'bulmaca', tip: 'sirala', ad: 'İki defter, bir akşam',
        aciklama: 'Bekçi defteri binayı, matbaa defteri Topkapı’yı yazıyor. İki defterin saatlerini tek bir akşama yerleştir. Doğru sıra, o gece kimin ifadesine bakılması gerektiğini gösterecek.',
        kartlar: [
          { id: 'a', t: 'Ahmet Gür ilk sayfayı onaylıyor', alt: 'matbaa' },
          { id: 'b', t: 'Nevzat Ay binaya giriyor', alt: 'bina' },
          { id: 'c', t: 'Nevzat Ay binadan çıkıyor', alt: 'bina' },
          { id: 'd', t: 'Ahmet Gür matbaadan ayrılıyor', alt: 'matbaa' },
          { id: 'e', t: 'Ahmet Gür yukarı çıkıyor', alt: 'bina' },
          { id: 'f', t: 'Ahmet Gür aceleyle çıkıyor', alt: 'bina' },
          { id: 'g', t: 'Baskı kapanıyor', alt: 'matbaa' }
        ],
        dogru: ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
        acar: ['mz-bekci2'],
        basari: 'Çizelge tamam. Ölüm saatleri içinde binada yalnız bir isim kalıyor. Bekçinin 4 Kasım sabahı verdiği ifade, giriş defterinin arka kapağına sıkıştırılmış hâlde bulundu.'
      },
      {
        id: 'mz-bekci2', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Hamdi Efendi (gece bekçisi)', kisi: 'Hamdi', kilitli: true,
        satirlar: [
          { k: 'S', t: '(4 Kasım 1987 sabahı alınmış; dosyaya değil, giriş defterinin arka kapağına sıkıştırılmış.)' },
          { k: 'C', id: 'bk2a', t: 'Ahmet Bey 21.05’te geldi, asansöre bindi. İbre üçte durdu. Ahmet Bey’in odası dördüncü kattadır.' },
          { k: 'C', id: 'bk2b', t: 'Dokuz buçuktan sonra yukarıdan çekmece, dolap sesleri geldi. Taşınma var sandım, çıkmadım.' },
          { k: 'C', id: 'bk2c', t: '22.20’de merdivenden indi. Sağ elini mendile sarmıştı. Selam vermedi.' }
        ]
      },
      {
        id: 'mz-ajanda', grup: 'Olay yeri', tur: 'el', ad: 'Haldun’un cep ajandası (son sayfalar)',
        satirlar: [
          { t: '29 Ekim. K.T. dekontları geldi. Beş isim. Biri bizden.' },
          { t: '30 Ekim. Ay yine dosyamı karıştırmış. İki kare eksik. Ses etmedim.' },
          { t: '1 Kasım. Saadet’e zarfı anlattım. Korkuyor. Haklı.' },
          { t: '2 Kasım. Zarf panoda. Kimse faturaya bakmaz. Pazartesi Ankara’daki gazeteye.' },
          { t: '3 Kasım. A. ile konuş. Son kez.' }
        ]
      },
      {
        id: 'mz-not', grup: 'Olay yeri', tur: 'el', ad: 'Daktilodaki yarım sayfa',
        satirlar: [
          { t: 'Haldun’un daktilosunda kalan sayfa:' },
          { t: '“Bu çarkın içinde yalnızca belediye yok. Bu haberleri yıllardır gömen, bizim binamızda oturuyor. Pazartesi...”' }
        ]
      },
      {
        id: 'mz-ahmet1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Ahmet Gür (1)', kisi: 'Ahmet',
        satirlar: [
          { k: 'C', id: 'ah1a', t: 'Gece yarısına kadar matbaadaydım, baskının başında. Her akşam öyle.' },
          { k: 'C', id: 'ah1b', t: 'Haldun’un mavi zarfından herkes bahseder. Kemal Tuna’nın adamları almıştır, belli.' },
          { k: 'G', t: 'Masadaki kül tablasına uzanıp bir Maltepe yakıyor.' },
          { k: 'C', id: 'ah1c', t: 'O haberi ben de basmak istiyordum. Haldun’un en büyük destekçisi bendim.' }
        ]
      },
      {
        id: 'mz-nevzat1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Nevzat Ay (1)', kisi: 'Nevzat',
        satirlar: [
          { k: 'C', id: 'nv1a', t: 'Haldun’un odasına o gün hiç girmedim. Karanlık odadaydım.' },
          { k: 'C', id: 'nv1b', t: 'Sekizi çeyrek geçe çıktım, Beyoğlu’na gittim.' },
          { k: 'C', id: 'nv1c', t: 'Ben sigara içmem. Kimyasalla çalışan adam ciğerine bir de onu yapmaz.' },
          { k: 'G', t: 'Parmak uçları sararmış.' }
        ]
      },
      {
        id: 'mz-kemal1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Kemal Tuna', kisi: 'Kemal',
        satirlar: [
          { k: 'C', id: 'km1a', t: 'O akşam belediye başkanıyla Pera’da yemekteydim, on bire kadar. Yirmi kişi gördü.' },
          { k: 'C', id: 'km1b', t: 'Haldun Bey benim hakkımda yalan haberler yazıyordu. Ama ben gazeteciyle mahkemede uğraşırım.' },
          { k: 'C', id: 'km1c', t: 'Mavi zarf mı? Varsa da benimle ilgili değildir.' },
          { k: 'G', t: 'Gazetenin adı geçince bir an gülümsüyor.' }
        ]
      },
      {
        id: 'mz-saadet1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Saadet Sezer (1)', kisi: 'Saadet',
        satirlar: [
          { k: 'C', id: 'sd1a', t: 'Haldun işini evde hiç konuşmazdı. Zarftan da haberim yok.' },
          { k: 'C', id: 'sd1b', t: 'O akşam evdeydim, kızımla.' }
        ]
      },
      {
        id: 'mz-ahmet2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Ahmet Gür (2)', kisi: 'Ahmet', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ah2a', t: 'Tamam, matbaadan erken çıktım. Gazeteye uğradım, dördüncü kattaki odamda çalıştım.' },
          { k: 'C', id: 'ah2b', t: 'Haldun’un odasına girmedim. Işığı yanıyordu, rahatsız etmek istemedim.' },
          { k: 'G', t: 'Sağ elinin üstünde kabuk bağlamış, düz bir kesik.' }
        ]
      },
      {
        id: 'mz-nevzat2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Nevzat Ay (2)', kisi: 'Nevzat', kilitli: true,
        satirlar: [
          { k: 'C', id: 'nv2a', t: 'Tamam, sekizde Haldun’un odasına girdim. Rakip gazeteye fotoğraf satıyordum, onun dosyasından birkaç kare almak istedim. Utanıyorum.' },
          { k: 'C', id: 'nv2b', t: 'Haldun beni yakaladı, kızmadı bile. “Zarfı herkesin gözü önüne astım, kimse bulamaz” diye güldü. Panoyu gösterdi.' },
          { k: 'C', id: 'nv2c', t: 'Çıkarken Haldun telefondaydı. “Ahmet, gel konuşalım, bu akşam buradayım” diyordu. Sesi gergindi.' }
        ]
      },
      {
        id: 'mz-saadet2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Saadet Sezer (2)', kisi: 'Saadet', kilitli: true,
        satirlar: [
          { k: 'C', id: 'sd2a', t: 'Konuşurdu aslında. Son hafta çok korkuyordu. Kapıyı iki kez kilitliyordu.' },
          { k: 'C', id: 'sd2b', t: 'Bir akşam güldü: “Zarfı öyle bir yere koydum ki herkes görür ama kimse bakmaz. Faturalar gibi, kimse okumaz.”' },
          { k: 'C', id: 'sd2c', t: '“Ahmet’e bile güvenmiyorum” dedi. O zaman anlamamıştım.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'mz-c1', ifade: 'ah1a', kanit: ['mz-matbaa', 'mz-bekci', 'mz-pano'], satir: { 'mz-matbaa': 'r1', 'mz-bekci': ['r2', 'r3'], 'mz-pano': 'r4' }, acar: ['mz-ahmet2'], sonuc: 'Ahmet gece yarısına kadar matbaada, baskının başında olduğunu söylemişti. Matbaa defterine göre 20.40’ta ayrılmış; bekçi defterine göre 21.05’te gazete binasına girmiş, 22.20’de aceleyle çıkmış; Haldun’un panosundaki matbaa saatlerine göre baskı zaten 22.30’da kapanır. Üç kaydın hepsi aynı sözü çürütüyor. Ahmet yeniden sorgulandı.' },
      { id: 'mz-c4', ifade: 'nv1a', kanit: 'mz-olay', satir: 'm4', acar: ['mz-nevzat2'], sonuc: 'Nevzat o gün Haldun’un odasına hiç girmediğini söylemişti; Haldun’un fotoğraf dosyasında fotoğraf banyosu kimyasalıyla lekeli parmak izleri var. Nevzat yeniden sorgulandı.' },
      { id: 'mz-c5', ifade: 'sd1a', kanit: 'mz-ajanda', satir: 's2', acar: ['mz-saadet2'], sonuc: 'Saadet zarftan haberi olmadığını söylemişti; Haldun’un ajandasında “Saadet’e zarfı anlattım” yazıyor. Saadet yeniden sorgulandı.' }
    ],
    rapor: {
      katil: {
        soru: 'Haldun Sezer’i kim öldürdü?',
        secenekler: [
          { id: 'ahmet', t: 'Ahmet Gür' }, { id: 'nevzat', t: 'Nevzat Ay' }, { id: 'kemal', t: 'Kemal Tuna' },
          { id: 'saadet', t: 'Saadet Sezer' }, { id: 'kimse', t: 'Kemal Tuna’nın tuttuğu bir yabancı' }
        ],
        dogru: 'ahmet'
      },
      yontem: {
        soru: 'Ne oldu?',
        secenekler: [
          { id: 'aldi', t: 'Katil Haldun’u vurdu, odayı arayıp mavi zarfı buldu ve yanında götürdü; zarf o gece binadan çıktı.' },
          { id: 'pano', t: 'Katil Haldun’u vurup zarf için odayı didik didik etti; zarf panoda, bir fatura kılığında asılı kaldı.' },
          { id: 'foto', t: 'Dosyayı karıştırırken yakalanan biri kavgada vurdu; oda sonradan bir soygun gibi gösterilmek için dağıtıldı.' },
          { id: 'disari', t: 'Dışarıdan gönderilen biri Haldun’u susturdu; zarfı bulamayınca odayı dağıttı, kimseye görünmeden çıktı.' }
        ],
        dogru: 'pano'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'foto', t: 'Rakip gazeteye satılan fotoğraflar ortaya çıkacaktı; meslekten atılma ve yıllık bir dostluğun sonu geliyordu.' },
          { id: 'rusvet', t: 'Zarftaki listede aylık para alanlar arasında kendi adı vardı; haber birkaç gün sonra başka gazetede çıkacaktı.' },
          { id: 'aile', t: 'Evde biriken korku ve kavga; son haftalarda saklanan bir dosya yüzünden çatırdayan bir evlilik.' },
          { id: 'imar', t: 'Yürüyen bir imar soruşturması; haber çıkarsa makam, imza yetkisi ve korunan bir düzen birlikte gidecekti.' }
        ],
        dogru: 'rusvet'
      },
      kanit: {
        anahtar: ['mz-pano', 'mz-zarf', 'mz-liste', 'mz-bekci', 'mz-bekci2', 'mz-matbaa', 'mz-ahmet2', 'mz-nevzat2', 'mz-saadet2', 'mz-not', 'mz-olay', 'mz-ajanda'],
        agirlar: ['mz-liste', 'mz-bekci2', 'mz-ahmet2', 'mz-matbaa', 'mz-bekci', 'mz-pano', 'mz-olay', 'mz-ajanda'],
        agir: 2
      }
    },
    iz: {
      belge: 'mz-liste', satir: 'r4',
      bulundu: 'Beşinci satırın dekontu, 9. sayfa, zarfta yok. 8. sayfa ile 10. sayfanın arasında kurumuş bir karanfil yaprağı. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: listedeki beş kişinin hepsinin. En çok da satırı karalanan, dekontu çıkarılan beşincinin.',
      kart: {
        baslik: 'Dosya zimmet kartı: 1987/1103',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '04.11.1987 | giriş | H. Kalın    | -',
          '16.11.1987 | çıkış | H. Kalın    | E.K.',
          '19.11.1987 | iade  | H. Kalın    | E.K.',
          '11.02.1988 | çıkış | H. Kalın    | T.B.',
          '30.09.1988 | iade  | H. Kalın    | T.B.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle. Delil kutusu 1987/1103-2 aynı satırlarla birlikte verilmiş.'
      }
    },
    itiraf: [
      'Ahmet Gür (79), zarfın delil kutusundan çıktığını duyunca önce güldü; sonra bastonunu masaya yasladı ve uzun süre sustu.',
      '“Beni aradı. ‘Gel, son kez konuşalım’ dedi. Listeyi bana okudu; kendi adımı ondan duydum. Pazartesi başka gazetede çıkacaktı. Yirmi yıllık meslek. Kül tablası masadaydı. Bir kez vurdum.',
      'Sonra bir saat aradım. Halının altına, kitapların arasına, daktilonun içine baktım. Arkamda duvarda asılıymış. Faturaya kim bakar?',
      'Otuz dokuz yıl her sabah gazeteleri açıp o listeyi aradım. Hiç çıkmadı. Onu kim sakladıysa, beni de saklamış oldu.”',
      'Listenin beşinci satırındaki karalamanın altını okumak için kriminal incelemeye yazı yazıldı.'
    ]
  });

  var MZ = {
    zarf: ['zarf', 'mavi', 'nerede sakla', 'sakladi'],
    pano: ['pano', 'fatura', 'elektrik', 'duvar', '31 kasim', 'abone', 'delil kutu', 'kutu'],
    matbaa: ['matbaa', 'baski', 'topkapi', 'gece yarisi'],
    bekci: ['bekci', 'hamdi', 'giris defter', 'binaya', '=bina', 'gazeteye don', 'gazeteye ugra', 'asansor'],
    kesik: ['kesik', 'yara', 'elinizdeki', 'elindeki', 'mendil', 'sargi'],
    sigara: ['sigara', 'maltepe', 'samsun', 'izmarit'],
    rusvet: ['rusvet', 'liste', 'para alan', 'aylik', 'dekont', 'cark', 'aylikci'],
    imar: ['imar', 'belediye'],
    foto: ['fotograf', 'foto', 'banyo', 'karanlik oda', 'fiksaj', 'rakip', 'parmak'],
    haber: ['haber', 'manset', 'yayin', 'basmak', 'basacak', 'baska gazete', 'ankaradaki gazete'],
    ajanda: ['ajanda', 'a ile konus'],
    oda: ['odasina', 'odaya', 'odasi', 'aranmis', 'dagin', 'ucuncu kat'],
    kaynak: ['kaynak', 'cicekci', 'muhbir'],
    resim: ['resim', 'pastel', 'karanfil', 'kizinin', 'kiziniz', 'kizin'],
    ahmet: ['ahmet', 'yayin yonetmen', 'genel yayin', 'patron'],
    nevzat: ['nevzat', 'muhabir'],
    kemal: ['kemal', 'tuna', 'imar muduru'],
    saadet: ['saadet', '=esi', '=esin', 'karisi'],
    haldun: ['haldun', 'kocan', 'kocaniz', 'maktul']
  };
  var MZ_KONU = 'o akşam, mavi zarf, pano, matbaa, bekçi defteri, rüşvet listesi, fotoğraflar, Haldun';
  S.ornekEkle('mavi-zarf', {
    _: [
      { baslik: 'O akşam', sorular: ['3 Kasım akşamı neredeydiniz?', 'Haldun’u en son kim gördü?', 'Haldun o akşam kiminle konuşacaktı?', { q: 'Bekçi o gece ne gördü?', gerek: { okundu: 'mz-bekci' } }] },
      { baslik: 'Zarf', sorular: ['Mavi zarfı kim gördü?', 'Haldun zarfı nereye saklardı?', 'Panoda neler asılıydı?', { q: 'Listede kimler var?', gerek: { okundu: 'mz-liste' } }] }
    ],
    ahmet: [
      { baslik: 'Ahmet Gür', sorular: ['Haldun’un haberini neden basmadınız?', 'Kaçta matbaadan çıktınız?', 'Hangi sigarayı içersiniz?', { q: 'Elinizdeki kesik ne?', gerek: { okundu: 'mz-ahmet2' } }, { q: 'Asansör neden üçüncü katta durdu?', gerek: { okundu: 'mz-bekci2' } }] }
    ],
    nevzat: [
      { baslik: 'Nevzat Ay', sorular: ['Karanlık odada ne yapıyordun?', 'Haldun’un odasına girdin mi?', 'Sigara içer misin?', { q: 'Haldun telefonda kiminle konuşuyordu?', gerek: { okundu: 'mz-nevzat2' } }] }
    ],
    kemal: [
      { baslik: 'Kemal Tuna', sorular: ['O akşam neredeydiniz?', 'Haldun hakkınızda ne yazıyordu?', 'Ahmet Gür’ü tanır mısınız?', { q: 'Bu listeye ne diyorsunuz?', gerek: { okundu: 'mz-liste' } }] }
    ],
    saadet: [
      { baslik: 'Saadet Sezer', sorular: ['Haldun son günlerde nasıldı?', 'Ahmet Bey’le Haldun’un arası nasıldı?', 'Panodaki resmi kim yaptı?', { q: 'Haldun zarfı size anlattı mı?', gerek: { okundu: 'mz-ajanda' } }] }
    ]
  });

  S.ekle('ahmet', {
    ad: 'Ahmet', konuAdlari: MZ_KONU, agirlar: ['mz-liste', 'mz-zarf', 'mz-bekci', 'mz-bekci2', 'mz-matbaa', 'mz-nevzat2', 'mz-ahmet2'],
    serbest: ['Gazetecilik böyle sorularla yapılmaz evladım. [Gözlem: Bir sigara daha yakıyor.]', 'Sorunuzu anlamadım. Net sorun, net cevap vereyim.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Ahmet Gür. Sabah Postası’nın genel yayın yönetmeniyim. Yirmi yıldır bu meslekteyim.' },
      {
        id: 'aksam', k: k(K.aksam, MZ.matbaa), ifade: { id: 'ah1a', t: 'Gece yarısına kadar matbaadaydım.' }, c: function (x) {
          if (x.goster('mz-matbaa') || x.goster('mz-bekci') || x.celiski('mz-c1') || x.celiski('mz-c2')) return 'Tamam, matbaadan erken çıktım. Gazeteye uğradım, odamda çalıştım. Bunu söylemek aklıma gelmedi.';
          return 'Gece yarısına kadar matbaadaydım, baskının başında. Her akşam öyle.';
        }
      },
      {
        id: 'bina', k: k(MZ.bekci, MZ.oda), c: function (x) {
          if (x.goster('mz-bekci2')) return 'Asansör üçte durduysa üçte inmişimdir, merdivenle çıktım. [Gözlem: “İbre” kelimesini okurken sağ elini masanın altına çekiyor.]';
          if (x.goster('mz-ahmet2') || x.goster('mz-bekci') || x.celiski('mz-c1')) return 'Haldun’un odasına girmedim. Işığı yanıyordu, rahatsız etmek istemedim. Dördüncü kattaki odamda çalıştım.';
          return 'O akşam gazeteye hiç uğramadım.';
        }
      },
      { id: 'haldun', k: MZ.haldun, ifade: { id: 'ah1c', t: 'Haldun’un en büyük destekçisi bendim.' }, c: 'Haldun’un en büyük destekçisi bendim. Ona bu sayfaları ben açtım. [Gözlem: Sesi yükseliyor.]' },
      {
        id: 'zarf', k: MZ.zarf, ifade: { id: 'ah1b', t: 'Zarfı Kemal Tuna’nın adamları almıştır.' }, c: function (x) {
          if (x.goster('mz-zarf') || x.goster('mz-liste')) return '[Gözlem: Uzun süre zarfın tutanağına bakıyor.] Panodaymış... Faturaların arasında.';
          return 'Haldun’un mavi zarfından herkes bahseder. Kemal Tuna’nın adamları almıştır, belli.';
        }
      },
      {
        id: 'pano', k: MZ.pano, c: function (x) {
          if (x.goster('mz-zarf')) return 'Faturaya kim bakar? [Gözlem: Kendi sözünü duyunca susuyor.]';
          return 'Panoda faturalar, kızının resmi... Haldun dağınık adamdır. Ne olmuş?';
        }
      },
      { id: 'sigara', k: MZ.sigara, c: 'Maltepe içerim, evet. Bu binada herkes içer. [Gözlem: Kül tablasına uzanıyor, sonra elini geri çekiyor.]' },
      { id: 'kesik', k: MZ.kesik, c: function (x) { return x.goster('mz-bekci2') || x.goster('mz-olay') ? 'Matbaada kestim. Kâğıt kesiği. [Gözlem: Gözü tutanaktaki kırık kül tablası satırına kayıyor.]' : 'Matbaada kestim. Kâğıt kesiği.'; } },
      {
        id: 'rusvet', k: k(MZ.rusvet, MZ.imar), c: function (x) {
          if (x.goster('mz-liste')) return 'Liste sahte. Kemal Tuna beni karalamak için uydurmuş olabilir. [Gözlem: Kravatını gevşetiyor.]';
          return 'Belediyede çark var, herkes bilir. Biz gazeteciyiz, yazarız.';
        }
      },
      {
        id: 'haber', k: MZ.haber, c: function (x) {
          if (x.goster('mz-zarf') || x.goster('mz-not')) return 'Başka gazeteye mi götürecekti? Bunu bana söylemedi. [Gözlem: Çenesi kasılıyor.]';
          return 'O haberi ben de basmak istiyordum. Zamanı gelmemişti.';
        }
      },
      { id: 'telefon', k: K.telefon, c: function (x) { return x.goster('mz-nevzat2') ? 'Aradı, evet. “Gel konuşalım” dedi. Gitmedim. [Gözlem: Gözleri bekçi defterine kayıyor.]' : 'Haldun beni aramadı.'; } },
      { id: 'ajanda', k: MZ.ajanda, c: function (x) { return x.goster('mz-ajanda') ? '“A.” mı? A. kim bilir kim. Haldun Nevzat’a da soyadıyla seslenirdi.' : 'Haldun’un ajandasını okumadım.'; } },
      { id: 'kemal', k: MZ.kemal, c: 'Kemal Tuna mı? Haberlerin hedefi. Tanırım, herkes tanır.' },
      { id: 'nevzat', k: MZ.nevzat, c: 'Nevzat rakip gazetelere fotoğraf satar, bilmiyor muyuz sanıyorsunuz? Ona bakın.' },
      { id: 'saadet', k: MZ.saadet, c: 'Saadet Hanım’a cenazede ben destek oldum. Gazetenin borcu bu.' },
      { id: 'kaynak', k: MZ.kaynak, c: function (x) { return x.goster('mz-zarf') ? 'Çiçekçinin oğlu mu? [Gözlem: Kaşlarını kaldırıyor.] Haldun her yerden muhbir bulurdu. Ben tanımam.' : 'Haldun kaynaklarını bana bile söylemezdi.'; } },
      { id: 'sence', k: K.sence, c: 'Kemal Tuna’nın adamları. Ya da paraya sıkışmış bir muhabir. Bu binada ikisi de vardı.' },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Sigarasını söndürüyor, uzun süre konuşmuyor.] Beni aradı. “Gel, son kez konuşalım” dedi. Listeyi bana okudu. Kendi adımı ondan duydum.',
            'Pazartesi başka gazetede çıkacaktı. Yirmi yıl. Kül tablası masadaydı. Bir kez vurdum.',
            'Sonra bir saat aradım. Halının altına, kitapların arasına, daktilonun içine baktım. Arkamda duvarda asılıymış. Faturaya kim bakar?'
          ], 'Ben gazeteciyim, katil değil. [Gözlem: Sağ elini masanın altına çekiyor.]');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Matbaa konusunda eksik söyledim. Hepsi bu.' : 'Yirmi yıldır yalan haber yazmadım.'; } },
      { id: 'avukat', k: K.avukat, c: 'Gazetemizin avukatı gelecek.' }
    ],
    devam: { aksam: true, zarf: true, katil: true, bina: 'Odamda yazı okudum. Bir saat kadar.' },
    belge: {
      'mz-olay': 'Oda alt üst... Kemal’in adamları işte.',
      'mz-pano': 'Faturalar. [Gözlem: Listeye hızla göz gezdiriyor, bir satırda duraksıyor.]',
      'mz-zarf': '[Gözlem: “Ahmet bu haberi bizde basmaz” cümlesinde eli titriyor.]',
      'mz-liste': '[Gözlem: Dördüncü satırı okurken eli titriyor. Beşinci satıra uzun süre bakıyor.]',
      'mz-bekci': '21.05... Bekçi saatini hep ileri tutar.',
      'mz-bekci2': 'Hamdi Efendi yaşlı adam. Mendil mi? Herkesin cebinde mendil var.',
      'mz-matbaa': '[Gözlem: “20.40 Ahmet Gür ayrıldı” satırına bakıyor.] Erken çıkmışım demek.',
      'mz-nevzat2': 'Nevzat hırsızdır, sözüne güvenilmez.',
      'mz-saadet2': '“Ahmet’e bile güvenmiyorum”... [Gözlem: Yutkunuyor.]',
      'mz-not': '“Bizim binamızda oturuyor”... Bu binada iki yüz kişi çalışır.',
      'mz-ajanda': '“A. ile konuş”... A. kim bilir kim.',
      _: 'Bu belge hakkında yorum yapmam.'
    }
  });

  S.ekle('nevzat', {
    ad: 'Nevzat', konuAdlari: MZ_KONU, agirlar: ['mz-olay', 'mz-nevzat2'],
    serbest: ['Bilmiyorum abi. [Gözlem: Sararmış parmaklarını ovuşturuyor.]', 'Anlamadım. Fotoğraf sorun, anlatayım.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Nevzat Ay. Foto muhabiriyim. Sabah Postası’nda altı yıldır.' },
      { id: 'aksam', k: K.aksam, ifade: { id: 'nv1b', t: 'Sekizi çeyrek geçe çıktım, Beyoğlu’na gittim.' }, c: 'Yedi buçukta geldim, karanlık odada film banyo ettim. Sekizi çeyrek geçe çıktım, Beyoğlu’na gittim. Bir meyhanede arkadaşlarla oturdum.' },
      {
        id: 'oda', k: k(MZ.oda, MZ.foto), ifade: { id: 'nv1a', t: 'Haldun’un odasına o gün hiç girmedim.' }, c: function (x) {
          if (x.goster('mz-olay') || x.celiski('mz-c4')) return 'Tamam, sekizde Haldun’un odasına girdim. Rakip gazeteye fotoğraf satıyordum, dosyasından birkaç kare almak istedim. Utanıyorum.';
          return 'Haldun’un odasına o gün hiç girmedim. Karanlık odadaydım.';
        }
      },
      { id: 'zarf', k: k(MZ.zarf, MZ.pano), c: function (x) { return (x.goster('mz-olay') || x.celiski('mz-c4')) ? 'Haldun beni yakaladı, kızmadı bile. Güldü. “Zarfı herkesin gözü önüne astım, kimse bulamaz” dedi, panoyu gösterdi.' : 'Mavi zarfı herkes konuşuyor, kimse görmedi.'; } },
      { id: 'telefon', k: K.telefon, c: function (x) { return (x.goster('mz-nevzat2') || x.celiski('mz-c4')) ? 'Çıkarken Haldun telefondaydı. “Ahmet, gel konuşalım, bu akşam buradayım” diyordu. Sesi gergindi.' : 'Telefon mu? Ben karanlık odadaydım, oranın telefonu yok.'; } },
      { id: 'ahmet', k: MZ.ahmet, c: function (x) { return (x.goster('mz-nevzat2') || x.celiski('mz-c4')) ? 'Ahmet Bey’i aradığını duydum. “Gel konuşalım” dedi. Ondan sonrasını bilmiyorum.' : 'Ahmet Bey mi? Patron. Pek görmeyiz.'; } },
      { id: 'ajanda', k: MZ.ajanda, c: function (x) { return x.goster('mz-ajanda') ? '“Ay yine dosyamı karıştırmış”... [Gözlem: Yüzü kızarıyor.] Bana hep soyadımla seslenirdi. “A.” ben miyim? Bilmiyorum. Benimle konuşacak bir şeyi kalmamıştı.' : 'Haldun’un ajandası mı? Görmedim.'; } },
      { id: 'haldun', k: MZ.haldun, c: 'Haldun bana mesleği öğretti. Ben de onun dosyasından çaldım. [Gözlem: Gözleri doluyor.]' },
      { id: 'sigara', k: MZ.sigara, ifade: { id: 'nv1c', t: 'Ben sigara içmem.' }, c: 'Ben sigara içmem. Kimyasallarla çalışınca ciğer zaten bitiyor.' },
      { id: 'para', k: k(K.para, ['rakip gazete', 'sattin', 'sattiniz']), c: function (x) { return x.goster('mz-nevzat2') || x.celiski('mz-c4') ? 'Kare başına yirmi bin lira. Annem hastaydı. Bahane değil, ama böyle.' : 'Maaşım yetiyor, sağ olun.'; } },
      { id: 'kemal', k: MZ.kemal, c: 'Kemal Tuna’nın fotoğrafını çok çektim. Hep aynı gülümseme.' },
      { id: 'saadet', k: MZ.saadet, c: 'Saadet Hanım’ı cenazede gördüm. Kızı elinden tutuyordu.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('mz-nevzat2') ? 'Haldun Ahmet Bey’i çağırdı. Ben çıktım. Gerisini siz bilirsiniz.' : 'Bilmiyorum. Ben fotoğraf çalarım, insan öldürmem.'; } },
      { id: 'katil', k: K.katil, c: 'Ben fotoğraf çaldım, insan öldürmedim. [Gözlem: Sararmış parmaklarını ovuşturuyor.]' }
    ],
    devam: { oda: true },
    belge: { 'mz-olay': 'Fiksaj... [Gözlem: Parmaklarına bakıyor.] Benim izlerim.', 'mz-bekci': 'Sekizi çeyrek geçe çıktım, yazıyor.', 'mz-pano': 'Panoyu gösterdi bana. Ben de bakmadım. Kimse bakmaz.', 'mz-ajanda': '“Ay”... Bana öyle derdi.', _: 'Bunu bilmiyorum.' }
  });

  S.ekle('kemal', {
    ad: 'Kemal', konuAdlari: MZ_KONU, agirlar: ['mz-liste', 'mz-zarf'],
    serbest: ['Avukatım bu soruya cevap verir.', 'Beyefendi, ne sorduğunuzu anlamadım.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Kemal Tuna. Belediye imar müdürüyüm. Otuz yıllık devlet memuru.' },
      { id: 'aksam', k: K.aksam, ifade: { id: 'km1a', t: 'O akşam belediye başkanıyla Pera’da yemekteydim.' }, c: 'Belediye başkanıyla Pera’da yemekteydim, on bire kadar. Yirmi kişi gördü.' },
      { id: 'haldun', k: MZ.haldun, ifade: { id: 'km1b', t: 'Gazeteciyle mahkemede uğraşırım.' }, c: 'Haldun Bey benim hakkımda yalan haberler yazıyordu. Ama ben gazeteciyle mahkemede uğraşırım.' },
      { id: 'zarf', k: MZ.zarf, ifade: { id: 'km1c', t: 'Mavi zarf benimle ilgili değildir.' }, c: 'Mavi zarf mı? Varsa da benimle ilgili değildir. [Gözlem: Gülümsüyor.]' },
      { id: 'rusvet', k: k(MZ.rusvet, MZ.imar), c: function (x) { return x.goster('mz-liste') ? '[Gözlem: Listeyi görünce yüzü donuyor.] Avukatım konuşacak.' : 'Rüşvet mi? Hediye derler buna bizde. [Gözlem: Hemen toparlanıyor.] Şaka yaptım.'; } },
      { id: 'ahmet', k: MZ.ahmet, c: 'Ahmet Bey’le eski dostuz. Çok anlayışlı bir yayın yönetmenidir. [Gözlem: “Anlayışlı” kelimesini uzatıyor.]' },
      { id: 'nevzat', k: MZ.nevzat, c: 'Fotoğrafçı mı? Hep aynı kareyi çeker: beni kapıdan çıkarken.' },
      { id: 'saadet', k: MZ.saadet, c: 'Dul hanıma başsağlığı diledim. Çiçek gönderdim.' },
      { id: 'sigara', k: MZ.sigara, c: 'Ben puro içerim. Maltepe bizim kapıcının sigarasıdır.' },
      { id: 'pano', k: MZ.pano, c: 'Bir gazetecinin duvarında ne asılıysa beni ilgilendirmez.' },
      { id: 'sence', k: K.sence, c: 'Bir gazete binasında kim kime düşman, ben ne bileyim? İçeride arayın.' },
      { id: 'katil', k: K.katil, c: 'Ben gazeteci öldürtmem beyefendi. Satın alırım. [Gözlem: Bunu söyledikten sonra kravatını düzeltiyor, gülümsemesi sürüyor.]' },
      { id: 'avukat', k: K.avukat, c: 'Avukatım bütün sorularınıza cevap verir.' }
    ],
    belge: { 'mz-liste': '[Gözlem: Listeyi görünce yüzü donuyor. Beşinci satırda parmağını gezdiriyor.] Avukatım konuşacak.', 'mz-zarf': 'Zarf. Demek bu kadar yıl ortadaymış.', _: 'Bu belge benimle ilgili değil.' }
  });

  S.ekle('saadet', {
    ad: 'Saadet', konuAdlari: MZ_KONU, agirlar: ['mz-ajanda', 'mz-saadet2'],
    serbest: ['Bunu bilmiyorum.', 'Haldun’u sorun bana. [Gözlem: Çantasını kucağına alıyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Saadet Sezer. Haldun’un eşiyim. Bir kızımız var, yedi yaşında.' },
      { id: 'aksam', k: K.aksam, ifade: { id: 'sd1b', t: 'O akşam evdeydim, kızımla.' }, c: 'Evdeydim, kızımla. Haldun “geç gelirim” dedi. Gelmedi.' },
      {
        id: 'zarf', k: k(MZ.zarf, MZ.pano), ifade: { id: 'sd1a', t: 'Zarftan haberim yok.' }, c: function (x) {
          if (x.goster('mz-ajanda') || x.celiski('mz-c5')) return 'Bir akşam güldü: “Zarfı öyle bir yere koydum ki herkes görür ama kimse bakmaz. Faturalar gibi, kimse okumaz.”';
          return 'Haldun işini evde hiç konuşmazdı. Zarftan haberim yok.';
        }
      },
      { id: 'korku', k: ['kork', 'tehdit', 'son hafta', 'endise'], c: function (x) { return (x.goster('mz-ajanda') || x.celiski('mz-c5')) ? 'Son hafta çok korkuyordu. Kapıyı iki kez kilitliyordu.' : 'Haldun hiçbir şeyden korkmazdı.'; } },
      { id: 'ahmet', k: MZ.ahmet, c: function (x) { return (x.goster('mz-saadet2') || x.celiski('mz-c5')) ? '“Ahmet’e bile güvenmiyorum” dedi. O zaman anlamamıştım. [Gözlem: Gözleri doluyor.]' : 'Ahmet Bey cenazede yanımdaydı. Çok yardımcı oldu.'; } },
      { id: 'haldun', k: MZ.haldun, c: 'İnatçıydı. Yazdığı her şeyin doğru olduğundan emin olmadan basmazdı.' },
      { id: 'resim', k: MZ.resim, c: 'Kızım yaptı, okulda. Haldun resmi hemen panoya astı; “bu duvarda bundan değerli kâğıt yok” derdi.' },
      { id: 'nevzat', k: MZ.nevzat, c: 'Nevzat’ı Haldun severdi. Ama son zamanlarda “bir şeyler kayboluyor” diyordu.' },
      { id: 'kemal', k: MZ.kemal, c: 'Kemal Tuna cenazeye çelenk gönderdi. Kızım çelenkteki adı sordu, söyleyemedim.' },
      { id: 'para', k: K.para, c: 'Haldun’un maaşı azdı. Kimseden para almazdı; buna gururlanırdı.' },
      { id: 'telefon', k: K.telefon, c: 'Akşam yedide aradı, “geç kalırım” dedi. Kiminle görüşeceğini söylemedi. Sesi yorgundu.' },
      { id: 'sigara', k: MZ.sigara, c: 'Haldun Samsun içerdi, günde iki paket. Başkasının sigarasını ağzına koymazdı.' },
      { id: 'haber', k: k(MZ.haber, MZ.rusvet), c: function (x) { return x.goster('mz-saadet2') || x.celiski('mz-c5') ? 'Pazartesi her şey çıkacak diyordu. Hangi gazetede, söylemedi. “Bizim gazete basmaz” dedi, o kadar.' : 'Haldun’un haberlerini gazeteden okurdum, herkes gibi.'; } },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('mz-saadet2') ? 'Haldun kime güvenmediğini söyledi. Ben de size söyledim.' : 'Bilmiyorum. Haldun’un düşmanı çoktu, dostu az.'; } },
      { id: 'katil', k: K.katil, c: 'Kocamı mı? [Gözlem: Sesi kırılıyor.] Kızım babasını soruyor her gün.' }
    ],
    devam: { zarf: true },
    belge: { 'mz-ajanda': '“Saadet’e zarfı anlattım”... [Gözlem: Uzun bir sessizlik.] Evet. Anlattı.', 'mz-pano': 'Kızımın resmi... Haldun onu hep panoya asardı.', _: 'Bunu bilmiyorum.' }
  });
})();
