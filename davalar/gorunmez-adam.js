/* Dosya: gorunmez-adam. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'gorunmez-adam', zorluk: 1,
    no: 'Dosya 1992/0217',
    baslik: 'Görünmez Adam',
    yer: 'Moda, Kadıköy, İstanbul',
    brifing: [
      '17 Şubat 1992 Pazartesi sabahı Moda’daki Nilüfer Apartmanı’nın beşinci katında emekli eczacı ve apartman yöneticisi Ziya Karabulut (71), evinin koridorunda başının arkasına vurularak öldürülmüş bulundu. Cesedi saat 11.20’de yeğeni Meral Tan buldu.',
      'Kapıcı Necmi Uysal yemin etti: sabah yediden beri kapının önündeydi, apartmana kimse girmedi. Bir şüpheli tutuklandı, altı ay sonra delil yetersizliğinden bırakıldı. Dosya faili meçhul kapandı.',
      'Bazı insanlar bir yere o kadar her gün gelir ki, artık gelmiş sayılmaz.'
    ],
    supheliler: [
      { id: 'ga-kapici', ad: 'Necmi Uysal', rol: '58, apartmanın kapıcısı. Kapı defterini o tutuyor.' },
      { id: 'ga-hacer', ad: 'Hacer Uysal', rol: '52, kapıcının eşi. Bodrum katındaki kapıcı dairesinde oturuyor.' },
      { id: 'ga-sucu', ad: 'Cafer Dinç', rol: '34, Yayla Su bayiinin dağıtıcısı. Apartmana her sabah damacana getiriyor.' },
      { id: 'ga-yegen', ad: 'Meral Tan', rol: '36, maktulün yeğeni ve tek mirasçısı. Karaköy’de bir sigorta şirketinde memur.' }
    ],
    belgeler: [
      {
        id: 'ga-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '17 Şubat 1992 Pazartesi, 11.50'], ['Yer', 'Nilüfer Apt., Daire 5 (5. kat), Moda'], ['Düzenleyen', 'Kom. Muavini Celal Ertem']],
        metin: [
          'Ziya Karabulut (71) mutfak ile salon arasındaki koridorda yüzüstü yatıyor. Başın arka tarafında künt cisimle oluşmuş tek yara. Ölü muayenesini yapan hekime göre ölüm saati 08.30 ile 10.30 arası.',
          'Mutfak tezgâhındaki pirinç havan yerinde; tokmağı yok. Daire tarandı, tokmak bulunamadı. Hekim yaranın biçimini havan tokmağı gibi yuvarlak başlı ağır bir cisimle uyumlu buldu.',
          'Mutfağın en iç köşesindeki su sebilinin üstünde dolu bir damacana takılı. Boyun bandında “Yayla Su, 17.02.1992” damgası var. Sebile kapıdan yedi adım.',
          'Banyoda şofben yanar hâlde bırakılmış; sıcak su musluğu damlıyor. Banyo zemininde halka biçiminde, sabunlu bir su izi.',
          'Apartmanın merdivenleri altıncı kat sahanlığından zemin kata kadar yeni yıkanmış; basamaklar saat 11.40’ta hâlâ nemli. Sabun ve çamaşır suyu kokusu.',
          'Daire kapısı kilitli değil, yalnız çekili. Zorlama izi yok. Çalışma masasında yarım bir mektup (ayrı tutanak) ve bir su tahlil raporu bulundu.',
          'Kapıcı Necmi Uysal’ın yerinde beyanı: sabah 07.05’ten beri kapının önündeydi, binaya kimse girmedi.'
        ]
      },
      {
        id: 'ga-defter', grup: 'Kayıtlar', tur: 'tablo', ad: 'Kapı defteri, 17 Şubat 1992',
        aciklama: 'Nilüfer Apartmanı ziyaretçi defteri. Geçen yılki hırsızlıklardan sonra yönetim kurulu kararıyla kapıcı tutuyor. Apartman sakinleri yazılmaz. Necmi Uysal’ın el yazısı.',
        sutunlar: ['Saat', 'Gelen', 'Daire', 'Çıkış'],
        satirlar: [
          ['07.05', 'Kapı açıldı (N.U.)', '-', '-'],
          ['08.15', 'Sucu (Yayla Su), 3 damacana', '5, 3, 1', '08.30'],
          ['09.50', 'Leyla Hanım (Dr. Aktaş’ın sekreteri)', '1', '-'],
          ['10.20', 'Dr. Fikret Aktaş', '1', '-'],
          ['10.40', 'Postacı', '-', '10.45'],
          ['11.20', 'Meral Hanım (Ziya Bey’in yeğeni)', '5', '-']
        ]
      },
      {
        id: 'ga-duyuru', grup: 'Kayıtlar', tur: 'fis', ad: 'Giriş panosundaki yönetim duyurusu',
        satirlar: [
          'NİLÜFER APARTMANI YÖNETİMİ',
          'Pazartesi 09.00: Merdiven yıkama (Hacer Hanım). Yukarıdan aşağı yıkanır.',
          'Sıcak su 5 numaradan alınır (Ziya Bey’in şofbeni).',
          'Çarşamba: Çöp, kalorifer kazanı temizliği.',
          'Ziyaretçiler kapıcıya adını yazdıracaktır (yönetim kurulu kararı, Mart 1991).',
          '20 Şubat Perşembe 19.00 yönetim kurulu. Gündem: kalorifer yakıtı, kapıcı kadrosu.',
          'Yönetici: Z. Karabulut'
        ]
      },
      {
        id: 'ga-bayi', grup: 'Kayıtlar', tur: 'tablo', ad: 'Yayla Su bayi defteri ve dağıtım fişleri',
        aciklama: 'Yayla Su Kadıköy bayii, 17 Şubat 1992. Bayi sahibi Rıfat Gök’ün tuttuğu defter ile Cafer Dinç’in müşterilere imzalattığı fişler. 20 Şubat’ta dosyaya eklendi.',
        sutunlar: ['Saat', 'Yer', 'Not'],
        satirlar: [
          ['07.40', 'Bayi', 'Cafer dağıtıma çıktı. Moda hattı, 14 damacana.'],
          ['08.15', 'Nilüfer Apt.', '3 damacana (5, 3, 1). Fiş imzası: Z.K.'],
          ['08.40', 'Moda Cad. 112', '2 damacana. İmza: S. Er'],
          ['08.45', 'Bayi (telefon)', 'Ziya Bey aradı: “Bu sabahki de musluk suyu. Tahlil elimde. Bugün savcılığa gidiyorum.” Çok sinirli.'],
          ['08.55', 'Şair Nefi Sok. 7', '3 damacana. İmza: Ş. Arı'],
          ['09.10', 'Moda Cad. 40', '2 damacana. İmza: Kuaför Nesrin'],
          ['09.35', 'Yeldeğirmeni', '4 damacana. İmza: Bakkal Yaşar'],
          ['11.05', 'Bayi', 'Cafer döndü. 14 boş.']
        ]
      },
      {
        id: 'ga-mektup', grup: 'Olay yeri', tur: 'el', ad: 'Maktulün masasındaki yarım mektup',
        satirlar: [
          { t: 'Moda Karakolu Amirliğine,' },
          { t: 'Geçen yıl apartmanımızda üç dairede meydana gelen hırsızlıkların failini tespit etmiş bulunuyorum. Çalınan eşyalardan biri, bir altın bilezik, geçen hafta elime geçti.' },
          { t: 'Failin ailesine bu sabah son kez söyleyeceğim. Kendileri getirmezlerse öğleden sonra bizzat karakola gelip' },
          { t: '(Mektup burada kesiliyor. Altında aynı kalemle: “Yayla Su: tahlil raporu ekte. Savcılığa ayrıca.”)' }
        ]
      },
      {
        id: 'ga-saime', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Saime Gürel (4 numara)', kisi: 'Saime Gürel',
        satirlar: [
          { k: 'G', t: 'Tanık 79 yaşında, dördüncü katta, maktulün dairesinin hemen altında oturuyor. Soruları iki kez tekrarlatıyor.' },
          { k: 'C', id: 'ga-sm1a', t: 'Sekizi çeyrek geçe Ziya Bey yukarıda birine bağırıyordu, “musluk suyu” diye. Sonra kapı çarptı, biri merdivenden hızlı hızlı indi.' },
          { k: 'C', id: 'ga-sm1b', t: 'Dokuz haberlerini dinledim. Bitince radyoyu kapattım. Biraz sonra tavanda bir gümleme oldu, bir şey devrildi sandım.' },
          { k: 'C', id: 'ga-sm1c', t: 'Sonra uzun uzun su sesi. Kapımı açmadım. Dizlerim tutmuyor, üç yıldır merdiven inmedim.' }
        ]
      },
      {
        id: 'ga-kapici1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Necmi Uysal (1)', kisi: 'Necmi Uysal',
        satirlar: [
          { k: 'C', id: 'ga-kp1a', t: 'Sabah yediden, Meral Hanım gelene kadar kapının önündeydim. Buz vardı, tuz döktüm. Apartmana kimse girmedi.' },
          { k: 'C', id: 'ga-kp1b', t: 'Ziya Bey yöneticimizdi. Sert adamdı ama haklıydı. Defteri o istedi.' },
          { k: 'C', id: 'ga-kp1c', t: 'Meral Hanım yukarı çıktı, sonra çığlığını duydum. Koştum.' },
          { k: 'G', t: 'Kapı defterini göğsüne bastırarak tutuyor.' }
        ]
      },
      {
        id: 'ga-hacer1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Hacer Uysal', kisi: 'Hacer Uysal',
        satirlar: [
          { k: 'C', id: 'ga-hc1a', t: 'Sabah aşağıdaydım, kazan dairesinde. Merdiveni o gün yıkamadım; belim tutulmuştu, öğleden sonraya bıraktım.' },
          { k: 'C', id: 'ga-hc1b', t: 'Kenan sabah yedi buçukta okula gitti. Lise son, Haydarpaşa’da.' },
          { k: 'C', id: 'ga-hc1c', t: 'Ziya Bey iyi adamdı. Kenan’a kimya dersi verirdi, para almadan.' },
          { k: 'G', t: 'Elleri kızarmış, parmak uçları çatlak. Sorulara kısa cevap veriyor.' }
        ]
      },
      {
        id: 'ga-sucu1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Cafer Dinç (1)', kisi: 'Cafer Dinç',
        satirlar: [
          { k: 'C', id: 'ga-sc1a', t: 'Damacanayı her zamanki gibi kapının önüne bıraktım. İçeri adım atmadım.' },
          { k: 'C', id: 'ga-sc1b', t: 'Ziya Bey’le bir alıp veremediğim yok. Suyumuz memba suyu, belgesi var.' },
          { k: 'C', id: 'ga-sc1c', t: 'Sekiz buçukta çıktım, Moda Caddesi’ne geçtim. Bütün sabah dağıtımdaydım.' },
          { k: 'G', t: 'Omzunda damacana taşımaktan nasırlaşmış bir iz. Ayakkabılarında kuru çamur.' }
        ]
      },
      {
        id: 'ga-yegen1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Meral Tan', kisi: 'Meral Tan',
        satirlar: [
          { k: 'C', id: 'ga-my1a', t: 'Dayımın tek mirasçısı benim, saklamıyorum. Geçen ay vasiyetini değiştireceğini, daireyi Moda Yardım Derneği’ne bırakacağını söyledi.' },
          { k: 'C', id: 'ga-my1b', t: 'O sabah işe gitmedim. Dokuz buçukta Altıyol’da avukattaydım, vasiyet için. Apartmanın önünden dokuzu yirmi geçe geçtim; Necmi Efendi kapıdaydı, el salladı. Girmedim.' },
          { k: 'C', id: 'ga-my1c', t: 'On bire doğru avukattan çıktım, dayımla konuşmaya gittim. Kapısı aralıktı.' },
          { k: 'G', t: 'Çantasından avukatın kartvizitini çıkarıp masaya koyuyor.' }
        ]
      },
      {
        id: 'ga-sira', grup: 'Kayıtlar', tur: 'bulmaca', tip: 'sirala', ad: 'O sabahın sırası',
        aciklama: '1992’de dosyayı yürüten memur sabahın olaylarını kartlara yazmış, ama saatleri yazmamış. Kapı defteri, bayi defteri ve ifadelerdeki saatlere bakarak kartları sıraya diz.',
        kartlar: [
          { id: 'a', t: 'Sucu binaya girdi', alt: 'üç damacana' },
          { id: 'b', t: 'Sucu binadan çıktı' },
          { id: 'c', t: 'Sucu Moda Caddesi 112’de imza aldı' },
          { id: 'd', t: 'Ziya Bey bayiyi arayıp şikâyet etti' },
          { id: 'e', t: 'Merdiven yıkama altıncı kattan başladı', alt: 'pazartesi düzeni' },
          { id: 'f', t: 'Saime Hanım radyoyu kapattı, tavanda gümleme duydu' },
          { id: 'g', t: 'Meral Hanım apartmanın önünden geçti, kapıcı kapıdaydı' },
          { id: 'h', t: 'Doktorun sekreteri geldi' },
          { id: 'i', t: 'Meral Hanım cesedi buldu' }
        ],
        dogru: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'],
        acar: ['ga-not'],
        basari: 'Sıra kuruldu. Sucu 08.30’da çıkmış; Ziya Bey 08.45’te hâlâ telefondaymış. Gümleme dokuzu biraz geçe. 08.30 ile 09.50 arasında kapıdan giren yazılmamış. Kartların arkasından memurun el notu çıktı.'
      },
      {
        id: 'ga-not', grup: 'Kayıtlar', tur: 'el', ad: 'Kom. Muavini Ertem’in el notu', kilitli: true,
        satirlar: [
          { t: '17.02 gece. Sırayı kurdum.' },
          { t: '08.30 sucu çıkıyor. 08.45 Z.K. telefonda, sağ. 09.10 gibi gümleme (4 no). 09.20 Necmi kapıda, yeğen görmüş. 09.50 sekreter.' },
          { t: 'Kapıdan 08.30 ile 09.50 arası kimse girmemiş. Katil o saatte binanın içindeydi.' },
          { t: 'İçeride kim vardı? 3 no 07.50’de işe çıkmış. 2 no Ankara’da. 4 no Saime Hanım, yürüyemiyor. 6 no boş, satılık. Bodrum: kapıcı dairesi.' },
          { t: 'Merdivenler ıslaktı. Tutanağa yazdım. Kimse sormadı.' },
          { t: 'Savcı Bey sucuda ısrarlı. Bayi defterine “patron işçisini korur” dedi.' }
        ]
      },
      {
        id: 'ga-kapici2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Necmi Uysal (2)', kisi: 'Necmi Uysal', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ga-kp2a', t: 'Sucu mu? O sayılır mı beyim? Her sabah gelir. Doktorun hastasını, postacıyı yazarım, yönetim öyle istiyor. “Kimse” dediğim yabancı.' },
          { k: 'C', id: 'ga-kp2b', t: 'Bizimkiler zaten içeride. Onları kim yazar? Sakin yazılmaz.' },
          { k: 'C', id: 'ga-kp2c', t: 'Kapıdan bir kez bile ayrılmadım. Hanım içeride işindeydi, oğlan okuldaydı.' },
          { k: 'G', t: '“İşindeydi” derken başını merdiven boşluğuna çeviriyor.' }
        ]
      },
      {
        id: 'ga-sucu2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Cafer Dinç (2)', kisi: 'Cafer Dinç', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ga-sc2a', t: 'Tamam, girdim. Damacanayı mutfağa ben taktım; yetmişlik adam on dokuz litre kaldıramaz.' },
          { k: 'C', id: 'ga-sc2b', t: 'Suyu tahlil ettirmiş, kâğıdı yüzüme salladı. Bayi musluktan dolduruyor, ben taşıyorum. “Bugün iki kişiyi şikâyet edeceğim, biri sizsiniz” dedi.' },
          { k: 'C', id: 'ga-sc2c', t: 'Sekiz buçukta çıktım. Ölü değildi, bağırıyordu. Merdivenin başında, altıncı katta bir kova ile bez duruyordu.' },
          { k: 'G', t: 'İlk ifadesini neden değiştirdiği sorulunca: “Musluk suyu işi duyulursa ekmeğim gider” diyor.' }
        ]
      },
      {
        id: 'ga-lab', grup: 'Olay yeri', tur: 'rapor', ad: 'Arama tutanağı ve laboratuvar yazısı', kilitli: true,
        alanlar: [['Tarih', '19 Şubat 1992'], ['Konu', 'Kazan dairesi ve kapıcı dairesi araması; Kriminal Polis Laboratuvarı ön sonuçları'], ['Sayfa', '1/3, 3/3']],
        metin: [
          'Kazan dairesindeki kül çukurunda yarı yanmış, isli bir pirinç tokmak bulundu. Maktulün mutfağındaki havanın ağzına tam oturuyor.',
          'Kapıcı dairesinin önünde kurumaya asılmış merdiven bezinde seyreltik kan izleri. Kan grubu maktulünkiyle aynı (A Rh+). Bezde yoğun çamaşır suyu.',
          'Kapıcı dairesinde, Kenan Uysal’ın (17) yatağının altındaki ayakkabı kutusunda iki kol saati ile bir altın bilezik bulundu. Eşyalar, 1991’de apartmanda bildirilen üç hırsızlığın tutanaklarıyla uyuşuyor. Sahipleri ve parmak izi sonuçları için bkz. s. 2.',
          'Sonuç (s. 3): Kazan dairesinin kapısı kilitsizdir. Savcılık talimatıyla soruşturma tutuklu Cafer Dinç üzerinden sürdürülmektedir.'
        ]
      }
    ],
    celiskiler: [
      { id: 'ga-c1', ifade: 'ga-kp1a', kanit: 'ga-defter', satir: ['r1', 'r2', 'r3', 'r4'], acar: ['ga-kapici2'], sonuc: 'Necmi apartmana kimse girmediğini söylemişti; kendi tuttuğu kapı defterine göre 08.15’te sucu, sonra sekreter, doktor ve postacı girmiş. Necmi yeniden sorgulandı.' },
      { id: 'ga-c2', ifade: 'ga-sc1a', kanit: 'ga-olay', satir: 'm2', acar: ['ga-sucu2'], sonuc: 'Cafer damacanayı kapıya bırakıp içeri girmediğini söylemişti; o günün damgasını taşıyan damacana mutfağın en iç köşesinde, sebilin üstüne takılı bulundu. Cafer yeniden sorgulandı.' },
      { id: 'ga-c3', ifade: 'ga-hc1a', kanit: 'ga-olay', satir: 'm4', acar: ['ga-lab'], sonuc: 'Hacer merdiveni o gün yıkamadığını söylemişti; merdivenler altıncı kattan zemine kadar yeni yıkanmış, 11.40’ta hâlâ nemliydi. Kazan dairesi ve kapıcı dairesinin arama tutanağı dosyadan çıkarıldı.' }
    ],
    rapor: {
      katil: {
        soru: 'Ziya Karabulut’u kim öldürdü?',
        secenekler: [
          { id: 'ga-kapici', t: 'Necmi Uysal' }, { id: 'ga-hacer', t: 'Hacer Uysal' }, { id: 'ga-sucu', t: 'Cafer Dinç' },
          { id: 'ga-yegen', t: 'Meral Tan' }, { id: 'kimse', t: 'Kapıcıya görünmeden dışarıdan giren bir yabancı' }
        ],
        dogru: 'ga-hacer'
      },
      yontem: {
        soru: 'Nasıl?',
        secenekler: [
          { id: 'kova', t: 'Katil merdiveni yıkarken kovasını doldurmak için girdiği dairede havan tokmağıyla vurdu, tokmağı kazana attı ve yıkamayı sürdürdü.' },
          { id: 'damacana', t: 'Katil damacanayı mutfağa taşırken çıkan tartışmada havan tokmağıyla vurdu, tokmağı merdivenden inerken kazan dairesine attı.' },
          { id: 'anahtar', t: 'Katil kapıdaki kişinin başka yere baktığı bir anda kendi anahtarıyla daireye girdi, havan tokmağıyla vurdu ve aynı yoldan çıktı.' },
          { id: 'nobet', t: 'Katil kapıdaki nöbetini birkaç dakika bırakıp yukarı çıktı, havan tokmağıyla vurdu ve deftere hiçbir şey yazmadan yerine döndü.' }
        ],
        dogru: 'kova'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'hirsiz', t: 'Maktul apartmandaki hırsızlıkların failini bulmuştu ve o gün öğleden sonra bunu karakola bildirecekti.' },
          { id: 'su', t: 'Maktul satılan damacana suyunun musluk suyu olduğunu tahlille kanıtlamıştı ve o gün savcılığa gidecekti.' },
          { id: 'vasiyet', t: 'Maktul vasiyetini değiştirip daireyi bir derneğe bırakacaktı ve o hafta notere gitmeye hazırlanıyordu.' },
          { id: 'kadro', t: 'Maktul perşembe günkü yönetim kurulunda kapıcının işine son verilmesini ve bodrumun boşaltılmasını isteyecekti.' }
        ],
        dogru: 'hirsiz'
      },
      kanit: {
        anahtar: ['ga-olay', 'ga-defter', 'ga-duyuru', 'ga-bayi', 'ga-mektup', 'ga-saime', 'ga-not', 'ga-kapici2', 'ga-sucu2', 'ga-lab', 'ga-hacer1', 'ga-yegen1'],
        agirlar: ['ga-olay', 'ga-lab', 'ga-not', 'ga-kapici2', 'ga-defter'],
        agir: 2
      }
    },
    iz: {
      belge: 'ga-lab', satir: ['a2', 'm2'],
      bulundu: 'Arama tutanağının birinci ve üçüncü sayfaları zımbalı; ikinci sayfanın yerinde, iki kâğıt arasında kurumuş bir karanfil yaprağı. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: kutudaki eşyalarla tokmağın üzerindeki parmak izlerini gösteren sayfa, on bir yıl sonra ecza deposu sahibi olmuş ve sicili temiz kalması gereken birinin işine yaradı. Sayfa 2003 sonbaharında çıkarıldı.',
      kart: {
        baslik: 'Dosya zimmet kartı: 1992/0217',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '02.11.1992 | giriş | H. Kalın    | -',
          '15.04.1993 | çıkış | H. Kalın    | N.Ö.',
          '22.04.1993 | iade  | H. Kalın    | N.Ö.',
          '09.10.2003 | çıkış | H. Kalın    | R.A.',
          '26.03.2004 | iade  | H. Kalın    | R.A.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle. 1993 satırının yanında kurşun kalemle: “savcılık, istinabe”.'
      }
    },
    itiraf: [
      'Hacer Uysal (86), Kartal’daki bir huzurevinde, merdiven bezinin laboratuvar yazısını görünce uzun süre ellerine baktı.',
      '“Her pazartesi kovamı onun şofbeninden doldururdum. O sabah kapıyı açtı, elinde Kenan’ın kutusundan çıkmış bilezik vardı. “Öğleden sonra karakola gidiyorum Hacer Hanım, oğlunu sen getir” dedi.',
      'Yalvardım. Arkasını döndü. Tokmak tezgâhtaydı. Sonra bezi sıktım, tokmağı kazana attım, merdiveni yıkamaya devam ettim. Beşinci kattan aşağı. Necmi kapıdaydı, kimse bir şey sormadı. Merdiven yıkayan kadına kim bakar?”',
      'Cafer Dinç (68) hakkındaki kayıt 2026’da düzeltildi. Kenan Uysal (51) ifade vermeyi reddetti.'
    ]
  });

  var GA = {
    kapi: ['=kapi', 'kapinin onu', 'ayrildin', 'ayrildiniz', 'ayrilmadin', 'ayrilmadiniz', 'girmedi', 'giren', 'kimse gir', 'kimse cik', 'nobet', 'tuz dok', 'buz'],
    defter: ['defter', 'deftere', 'yazdin', 'yazdiniz', 'yazmadin', 'yazmadiniz', 'ziyaretci', 'sayilmaz', 'sayilir', 'saymadin'],
    sucu: ['sucu', 'damacana', 'cafer', 'yayla', 'bayi', 'sebil', 'dagitim'],
    su: ['musluk', 'tahlil', 'memba', 'savcilig'],
    merdiven: ['merdiven', 'kova', 'paspas', 'yikadi', 'yikama', 'yikamadi', 'basamak', 'sabun', '=bez', 'camasir suyu', 'islak'],
    sofben: ['sofben', 'sicak su', 'banyo'],
    tokmak: ['tokmak', 'havan', 'pirinc', 'neyle vur', 'ne ile vur', 'silah'],
    kazan: ['kazan', 'kalorifer', 'kul cukur', 'bodrum', 'komur'],
    hirsiz: ['hirsiz', 'bilezik', 'calin', 'kol saat', 'ayakkabi kutu', 'karakol'],
    mektup: ['mektup', 'failin', 'ailesine', 'son kez'],
    kenan: ['kenan', 'oglun', 'oglunuz', 'oglan', 'okul', 'lise'],
    meral: ['meral', 'yegen', 'mirasci', 'miras', 'vasiyet', 'dernek'],
    saime: ['saime', 'komsu', 'dorduncu kat', 'gumleme', 'gurultu', 'radyo'],
    ziya: ['ziya', 'yonetici', 'maktul', 'eczaci', 'karabulut', 'dayi', 'dayin', 'dayiniz'],
    necmi: ['necmi', 'kapici', 'kocan', 'kocaniz', 'beyin', 'beyiniz'],
    hacer: ['hacer', 'karin', 'kariniz', 'esin', 'esiniz', 'kapicinin es', 'kapici hanim'],
    kadro: ['kadro', 'isten cikar', 'kovul', 'yonetim kurul', 'toplanti', 'isine son', 'issiz'],
    not: ['ertem', 'memur', 'sira', 'saat sira']
  };
  var GA_AGIR = ['ga-olay', 'ga-lab', 'ga-not', 'ga-kapici2'];
  var GA_KONU = 'o sabah, kapı defteri, sucu ve damacana, merdiven, şofben, havan tokmağı, kazan dairesi, hırsızlıklar, mektup, vasiyet';

  S.ornekEkle('gorunmez-adam', {
    _: [
      { baslik: 'Kapı', sorular: ['O sabah apartmana kim girdi?', 'Kapı defterine kimler yazılır?', 'Sucu her sabah gelir mi?'] },
      { baslik: 'Daire', sorular: ['Havanın tokmağı nerede?', 'Ziya Bey kimi şikâyet edecekti?', { q: 'Mektuptaki “failin ailesi” kim?', gerek: { okundu: 'ga-mektup' } }] },
      { baslik: 'Merdiven', sorular: [{ q: 'Pazartesi merdiveni kim yıkar?', gerek: { okundu: 'ga-duyuru' } }, { q: 'Sıcak su nereden alınır?', gerek: { okundu: 'ga-duyuru' } }, { q: 'Merdivenler neden ıslaktı?', gerek: { okundu: 'ga-olay' } }] }
    ],
    'ga-kapici': [
      { baslik: 'Necmi', sorular: ['Kapıdan hiç ayrıldın mı?', 'Sucuyu neden saymadın?', 'Yönetim seni işten çıkaracak mıydı?', { q: '“Bizimkiler” kim?', gerek: { okundu: 'ga-kapici2' } }] }
    ],
    'ga-hacer': [
      { baslik: 'Hacer', sorular: ['O sabah neredeydin?', 'Belin neden tutuldu?', 'Kenan okula kaçta gitti?', { q: 'Kenan’ın kutusunda ne vardı?', gerek: { okundu: 'ga-lab' } }] }
    ],
    'ga-sucu': [
      { baslik: 'Cafer', sorular: ['Ziya Bey’in dairesine girdin mi?', 'Su gerçekten memba suyu mu?', 'Sekiz buçuktan sonra neredeydin?', { q: 'Altıncı kattaki kova kimindi?', gerek: { okundu: 'ga-sucu2' } }] }
    ],
    'ga-yegen': [
      { baslik: 'Meral', sorular: ['Vasiyet değişseydi ne kaybederdin?', 'Avukat kaçta çıktın?', 'Dayının anahtarı sende var mı?'] }
    ]
  });

  S.ekle('ga-kapici', {
    ad: 'Necmi', konuAdlari: GA_KONU, agirlar: GA_AGIR,
    serbest: ['Ben kapıcıyım beyim, kapıyı sorun. [Gözlem: Defterin kenarını parmağıyla düzeltiyor.]', 'Anlamadım beyim. Kim girdi kim çıktı, onu bilirim.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Necmi Uysal. On iki yıldır Nilüfer Apartmanı’nın kapıcısıyım. Bodrumda otururuz, hanım, oğlan, ben.' },
      {
        id: 'aksam', k: k(K.aksam, GA.kapi, ['o sabah', 'sabah ne']), ifade: { id: 'ga-kp1a', t: 'Apartmana kimse girmedi.' }, c: function (x) {
          if (x.goster('ga-defter') || x.celiski('ga-c1')) return 'Yazdıklarım girdi tabii, sucu, sekreter, doktor, postacı. Onlar her gün gelir. Yabancı girmedi demek istedim. [Gözlem: Defteri masaya bırakıyor.]';
          return 'Sabah yediden, Meral Hanım gelene kadar kapının önündeydim. Buz vardı, tuz döktüm. Apartmana kimse girmedi.';
        }
      },
      {
        id: 'defter', k: GA.defter, c: function (x) {
          if (x.goster('ga-kapici2') || x.celiski('ga-c1')) return 'Sakin yazılmaz, kural öyle. Bizimkiler de sakin sayılır. Kendi evimi deftere mi yazacağım?';
          return 'Defteri Ziya Bey istedi, geçen yıl hırsızlıklar oldu diye. Gelen yabancıyı yazarım, saatini de.';
        }
      },
      {
        id: 'sucu', k: GA.sucu, c: function (x) {
          if (x.goster('ga-defter') || x.celiski('ga-c1')) return 'Sucu mu? O sayılır mı beyim? Her sabah gelir, yazarım ama saymam. Sekiz buçukta çıktı, ben gördüm.';
          return 'Sucu her sabah gelir. Ne olmuş? [Gözlem: Soruyu tuhaf bulmuş gibi kaşlarını kaldırıyor.]';
        }
      },
      { id: 'ziya', k: GA.ziya, c: 'Ziya Bey yöneticimizdi. Sert adamdı, her kuruşu sorardı. Ama haklıydı. Allah rahmet eylesin.' },
      {
        id: 'kadro', k: GA.kadro, c: function (x) {
          if (x.goster('ga-duyuru')) return 'Kapıcı kadrosu gündemdeymiş, gördüm. Kalorifer kömürü eksik çıktı diye Ziya Bey kızgındı. Beni çıkaracak mıydı, bilmiyorum. [Gözlem: Sesi kısılıyor.]';
          return 'İşimden memnunlardı beyim. On iki yıl kolay değil.';
        }
      },
      {
        id: 'hacer', k: k(GA.hacer, GA.merdiven), c: function (x) {
          if (x.goster('ga-kapici2') || x.celiski('ga-c3')) return 'Hanım her pazartesi merdiveni yıkar. O gün belim ağrıyor dedi, sonra bakmışım merdiven ıslak. Yıkamış demek. Ben kapıdaydım, içeriyi görmem.';
          return 'Pazartesi merdiven günü, hanım yıkar. O sabah beli tutulmuş dedi. Ben kapıdaydım, içeriyi görmem.';
        }
      },
      { id: 'kenan', k: GA.kenan, c: 'Oğlan lise son, Haydarpaşa’da. Sabah yedi buçukta çıktı, ben kapıyı açarken. Okumasını Ziya Bey çok isterdi.' },
      { id: 'meral', k: GA.meral, c: 'Meral Hanım dokuzu yirmi geçe önümden geçti, el salladı, girmedi. On bir yirmide geldi, yukarı çıktı. Çığlığını duydum.' },
      { id: 'saime', k: GA.saime, c: 'Saime Hanım dördüncü katta. Kulakları ağır, merdiven inemez. Ekmeğini ben kapısına asarım.' },
      {
        id: 'hirsiz', k: k(GA.hirsiz, GA.mektup), c: function (x) {
          if (x.goster('ga-lab')) return '[Gözlem: Uzun süre susuyor, sonra yüzünü ellerine gömüyor.] Kenan’ın kutusu... Bilmiyordum beyim. Vallahi bilmiyordum.';
          return 'Geçen yıl üç daireden altın, saat gitti. Polis geldi, bulamadı. Defter o yüzden.';
        }
      },
      { id: 'tokmak', k: GA.tokmak, c: function (x) { return x.goster('ga-lab') ? 'Kül çukurunda mı? [Gözlem: Gözü tutanaktaki sayfa numarasına kayıyor.] Ben o sabah kazana inmedim, kapıdaydım.' : 'Havanı bilirim, Ziya Bey’in eczaneden kalma. Mutfakta dururdu. Ben o eve girmem, kapıdan konuşurum.'; } },
      { id: 'kazan', k: GA.kazan, c: function (x) { return x.goster('ga-lab') ? 'Kazanı sabah beşte ben yakarım, sonra hanım bakar. Kapısı kilitsizdir, herkes iner. Çarşamba temizlenir.' : 'Kazan dairesi bodrumda. Kömürü sabah beşte ben atarım, sonra kapıya çıkarım.'; } },
      {
        id: 'sence', k: K.sence, c: function (x) {
          if (x.goster('ga-lab')) return '[Gözlem: Cevap vermiyor; başını iki yana sallıyor.]';
          return 'Sucu dediler, tutukladılar. Ben ne bileyim? Ama yabancı girmedi, onu bilirim.';
        }
      },
      {
        id: 'katil', k: K.katil, c: function (x) {
          if (x.agir() >= 2) return 'Ben kapıdaydım beyim, bir an ayrılmadım. Meral Hanım gördü, sekreter gördü. [Gözlem: “Ben” sözünü üstüne basarak söylüyor.]';
          return 'Ben mi? On iki yıl o adamın kapısını bekledim. Tövbe.';
        }
      }
    ],
    devam: { aksam: true, sucu: true, katil: 'Kapıdan ayrılmadım diyorum. Defter de benim şahidim.', defter: 'Kural kural. Yabancı yazılır, sakin yazılmaz.', meral: 'El salladı, yürüdü. Altıyol tarafına.' },
    belge: {
      'ga-defter': 'Benim defterim, benim yazım. Saatleri saatime bakarak yazdım.',
      'ga-duyuru': 'Duyuruyu Ziya Bey yazdı, ben astım. [Gözlem: “Kapıcı kadrosu” satırında duruyor.]',
      'ga-olay': 'Merdiven ıslakmış... Hanım yıkamıştır. Pazartesi.',
      'ga-kapici2': 'Söyledim ya, bizimkiler sayılmaz.',
      'ga-lab': '[Gözlem: Kâğıdı iki eliyle tutuyor; elleri titriyor.] Kazan... Bez... Kenan’ın kutusu...',
      'ga-sucu2': 'Kova altıncı kattaydı demek. Hanım kovayı hep yukarıdan başlatır.',
      'ga-bayi': 'Sucu sekiz buçukta çıktı, ben de yazdım.',
      'ga-not': 'Bodrum mu? [Gözlem: Kalemi bırakıyor.] Biz bodrumda otururuz beyim, yirmi yıldır.',
      _: 'Okuması yavaş benim, siz söyleyin ne yazıyor.'
    }
  });

  S.ekle('ga-hacer', {
    ad: 'Hacer', konuAdlari: GA_KONU, agirlar: GA_AGIR,
    serbest: ['Bilmem ki beyim. [Gözlem: Elinin tersini önlüğüne siliyor.]', 'Ben ev işini bilirim. Başkasını bilmem.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Hacer Uysal. Kapıcı Necmi’nin hanımıyım. Merdiveni, kazanı, çamaşırı ben görürüm. Bir oğlum var, Kenan.' },
      {
        id: 'aksam', k: k(K.aksam, GA.merdiven, ['o sabah', 'sabah ne']), ifade: { id: 'ga-hc1a', t: 'Merdiveni o gün yıkamadım; aşağıdaydım.' }, c: function (x) {
          if (x.celiski('ga-c3') || x.goster('ga-lab')) return '[Gözlem: Uzun bir sessizlik.] Yıkadım. Dokuzda başladım, yukarıdan. Belim ağrıyordu ama yıkadım. Söylemedim çünkü... sorarlar diye.';
          if (x.goster('ga-olay')) return 'Islak mıymış? Necmi yıkamıştır belki. Ben aşağıdaydım. [Gözlem: Gözünü tutanaktan kaçırıyor.]';
          return 'Sabah aşağıdaydım, kazan dairesinde. Merdiveni o gün yıkamadım; belim tutulmuştu, öğleden sonraya bıraktım.';
        }
      },
      {
        id: 'sofben', k: GA.sofben, c: function (x) {
          if (x.celiski('ga-c3') || x.goster('ga-lab')) return 'Sıcak suyu hep Ziya Bey’den alırım, duyuruda yazar. O gün de kapıyı çaldım. Kovayı doldurdum. [Gözlem: Ellerini masanın altına çekiyor.]';
          if (x.goster('ga-duyuru')) return 'Yazıyor ya, sıcak su beşten alınır. Ama o gün almadım, yıkamadım ki.';
          return 'Bizim kazanın suyu ılık olur. Merdiven sıcak suyla yıkanır.';
        }
      },
      {
        id: 'kenan', k: GA.kenan, c: function (x) {
          if (x.goster('ga-lab')) return '[Gözlem: Başını kaldırıp ilk kez doğrudan bakıyor.] Kenan’ı karıştırmayın. O çocuktu. On yedi yaşında.';
          return 'Kenan sabah yedi buçukta okula gitti. Lise son, Haydarpaşa’da. Okuyacak, doktor olacak.';
        }
      },
      { id: 'ziya', k: GA.ziya, c: 'Ziya Bey iyi adamdı. Kenan’a kimya dersi verirdi, para almadan. Sertti ama. Bir kere söz verdi mi dönmezdi.' },
      {
        id: 'hirsiz', k: k(GA.hirsiz, GA.mektup), c: function (x) {
          if (x.goster('ga-lab')) return 'O kutuyu ben görmedim. [Gözlem: Sesi titriyor.] Görmedim diyorum.';
          if (x.goster('ga-mektup')) return 'Failin ailesi mi? Bilmem. Meral Hanım da aile sayılır. [Gözlem: Mektuba bakmıyor.]';
          return 'Geçen yıl hırsızlık oldu, bütün apartman birbirine düştü. Biz de sorgulandık. Kapıcıya bakarlar hep.';
        }
      },
      { id: 'tokmak', k: GA.tokmak, c: function (x) { return x.goster('ga-lab') ? '[Gözlem: Gözünü kül çukuru satırından ayırmıyor; bir şey söylemiyor.]' : 'Havan mı? Ziya Bey eczacıydı, mutfağında eski bir havan vardı. Ben ona dokunmam.'; } },
      { id: 'kazan', k: GA.kazan, c: function (x) { return x.goster('ga-lab') ? 'Kazan dairesinin kapısı kilitsizdir, herkes girer. [Gözlem: Hızlı konuşuyor.]' : 'Kazan dairesindeydim sabah. Kül aldım, çamaşır kaynattım.'; } },
      { id: 'necmi', k: GA.necmi, c: 'Necmi kapıdaydı. Kapıdan ayrılmaz o. Defterine benden çok bakar.' },
      { id: 'sucu', k: GA.sucu, c: 'Sucu her sabah gelir. Ziya Bey’le suyun yüzünden kavgalıydı, bağırışlarını herkes duydu.' },
      { id: 'meral', k: GA.meral, c: 'Meral Hanım dayısının evine göz koymuştu. Ziya Bey derneğe bırakacağım deyince yüzü kireç oldu, ben gördüm.' },
      { id: 'saime', k: GA.saime, c: 'Saime Hanım duymaz, görmez. Ekmeğini kapıya asarız.' },
      {
        id: 'sence', k: K.sence, c: function (x) {
          if (x.goster('ga-lab') || x.celiski('ga-c3')) return '[Gözlem: Cevap vermiyor; önlüğünün ucunu katlıyor.]';
          return 'Sucuyu tuttular ya. Bağırışını herkes duymuş. Bir de yeğeni var, miras.';
        }
      },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 2, [
            '[Gözlem: Ellerini masaya koyuyor, çatlak parmaklarına bakıyor.] Kovayı doldurmak için çaldım. Kapıyı açtı. Elinde bilezik vardı. Kenan’ın kutusundan.',
            '“Öğleden sonra karakola gidiyorum, oğlunu sen getir” dedi. Yalvardım. Arkasını döndü. Tokmak tezgâhtaydı.',
            'Sonra bezi sıktım, tokmağı kazana attım. Merdiveni yıkamaya devam ettim. Beşinci kattan aşağı. Kimse bir şey sormadı.'
          ], 'Ben merdiven silerim beyim, adam öldürmem. [Gözlem: Elleri önlüğünün ceplerinde.]');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Merdiveni yıkamadım dedim. Yıkadım. Hepsi bu.' : 'Ben yalan bilmem.'; } }
    ],
    devam: { aksam: true, kenan: 'Kenan iyi çocuktur. Okuyacak.', hirsiz: 'Kapıcının ailesine hep bakarlar. Alıştık.' },
    belge: {
      'ga-olay': '[Gözlem: “Merdivenler yeni yıkanmış” satırına gelince okumayı bırakıyor.]',
      'ga-duyuru': 'Pazartesi benim günüm, evet. Yazıyor.',
      'ga-lab': '[Gözlem: Kâğıdı ters çeviriyor, bir daha bakmıyor.] Kenan’ı karıştırmayın.',
      'ga-mektup': 'Ziya Bey çok mektup yazardı. Herkesi şikâyet ederdi.',
      'ga-sucu2': 'Kova benim kovam. Sabah yukarı çıkardım, sekizde. Sonra belim...',
      'ga-not': 'Bodrumda biz otururuz. Ne var bunda?',
      'ga-kapici2': 'Necmi bilmez, kapıdan içeri bakmaz o.',
      'ga-saime': 'Su sesi... Kalorifer borusudur.',
      _: 'Ben okuma bilmem iyi. Siz okuyun.'
    }
  });

  S.ekle('ga-sucu', {
    ad: 'Cafer', konuAdlari: GA_KONU, agirlar: GA_AGIR,
    serbest: ['Abi ben su taşırım, başka iş bilmem.', 'Ne sorduğunu anlamadım. Dağıtımı sor, saat saat anlatayım.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Cafer Dinç. Yayla Su’nun Kadıköy bayiinde dağıtıcıyım. Moda hattı benim. Sabah yedi buçuktan öğlene kadar damacana taşırım.' },
      {
        id: 'aksam', k: k(K.aksam, ['o sabah', 'sabah ne', 'dagitim']), ifade: { id: 'ga-sc1c', t: 'Sekiz buçukta çıktım, bütün sabah dağıtımdaydım.' }, c: function (x) {
          return 'Sekiz on beşte Nilüfer’e geldim, üç damacana. Sekiz buçukta çıktım, Moda Caddesi 112, sonra Şair Nefi, sonra Moda Caddesi 40, Yeldeğirmeni. Her yerde imza aldım, fişler bayide.';
        }
      },
      {
        id: 'daire', k: k(GA.sucu, ['girdin', 'girdiniz', 'iceri', 'mutfag']), ifade: { id: 'ga-sc1a', t: 'İçeri adım atmadım.' }, c: function (x) {
          if (x.goster('ga-olay') || x.celiski('ga-c2')) return 'Tamam, girdim. Damacanayı mutfağa ben taktım. Yetmişlik adam on dokuz litre kaldırır mı? Her sabah takarım zaten.';
          return 'Damacanayı her zamanki gibi kapının önüne bıraktım. İçeri adım atmadım.';
        }
      },
      {
        id: 'su', k: GA.su, c: function (x) {
          if (x.goster('ga-sucu2') || x.celiski('ga-c2') || x.goster('ga-bayi')) return 'Musluk suyu, evet. Bayi arka odada dolduruyor, ben taşıyorum. Ziya Bey tahlil ettirmiş, kâğıdı yüzüme salladı. Ekmeğim gidecekti, onu öldürmedim ama.';
          return 'Suyumuz memba suyu abi, belgesi var. [Gözlem: Gözünü kaçırıyor.]';
        }
      },
      {
        id: 'kavga', k: ['kavga', 'bagir', 'tartis', 'sikayet', 'iki kisi'], c: function (x) {
          if (x.goster('ga-sucu2') || x.celiski('ga-c2')) return '“Bugün iki kişiyi şikâyet edeceğim, biri sizsiniz” dedi. Öbürü kim, demedi. Sordum, “sen kendi derdine bak” dedi.';
          return 'Kavga yok abi. Ziya Bey her şeye söylenir, alışkınız.';
        }
      },
      {
        id: 'kova', k: GA.merdiven, c: function (x) {
          if (x.goster('ga-sucu2') || x.celiski('ga-c2')) return 'Çıkarken altıncı kat sahanlığında bir kova, bir bez gördüm. Sabun kokuyordu. Merdiven daha kuruydu ama, ben indim.';
          return 'Merdiveni ben mi sileceğim abi? Kapıcı hanım siler.';
        }
      },
      { id: 'telefon', k: K.telefon, c: function (x) { return x.goster('ga-bayi') ? 'Sekiz kırk beşte bayiyi aramış, defterde yazıyor. Ben o saatte Moda Caddesi’ndeydim, imzası var. Demek ki ben çıktığımda sağdı.' : 'Bizim arabada telefon mu var abi? Bayiye öğlen dönünce haber alırım.'; } },
      { id: 'ziya', k: GA.ziya, c: 'Ziya Bey eczacıymış, emekli. Her şeyi ölçer, tartar. Suyu bile.' },
      { id: 'necmi', k: GA.necmi, c: 'Necmi Abi kapıda oturur, defterine yazar. Bana “sen sayılmazsın Cafer” der, güleriz.' },
      { id: 'hacer', k: GA.hacer, c: 'Hacer Abla pazartesi merdiveni yıkar. Sıcak suyu Ziya Bey’den alır, ben duydum hep.' },
      { id: 'tokmak', k: GA.tokmak, c: 'Havanı hatırlıyorum, tezgâhta dururdu, pirinç. Ben dokunmadım.' },
      {
        id: 'sence', k: K.sence, c: function (x) {
          if (x.goster('ga-mektup')) return 'Mektupta “failin ailesi” yazıyormuş. Yeğeni mi? Miras var dediler. Ben öyle bilmiyorum ama.';
          return 'Beni tuttular, altı ay yattım. Bilseydim söylemez miydim?';
        }
      },
      { id: 'katil', k: K.katil, c: 'Altı ay yattım abi bunun için. Ben su taşıdım, adam öldürmedim. [Gözlem: Omzundaki nasırı ovuşturuyor.]' }
    ],
    devam: { daire: true, su: 'Bayinin işi. Ben maaşlıyım.', aksam: 'Fişler bayide, imzalar duruyor. Bakın.' },
    belge: {
      'ga-olay': '[Gözlem: “Sebile kapıdan yedi adım” satırını okuyunca başını sallıyor.] Taktım, evet.',
      'ga-bayi': 'Benim fişlerim. Sekiz kırkta Moda Caddesi’ndeyim, dokuz onda kuaförde. Geri dönmedim.',
      'ga-defter': 'Sekiz on beş, sekiz otuz. Doğru yazmış Necmi Abi.',
      'ga-mektup': 'Tahlil raporu ekte... Savcılığa gidecekti. Ama beni öldürmeye değil, şikâyet etmeye.',
      'ga-saime': 'Kapıyı çarpan bendim, merdivenden hızlı indim, kızgındım. Ama gümleme dokuzu geçe olmuş, ben o saatte kuaförün kapısındaydım.',
      _: 'Ben okumayı az bilirim abi.'
    }
  });

  S.ekle('ga-yegen', {
    ad: 'Meral', konuAdlari: GA_KONU, agirlar: GA_AGIR,
    serbest: ['Sorunuzu anlamadım. Dayımı mı soruyorsunuz, vasiyeti mi?', 'Bunu bilmiyorum. Ben o sabah avukattaydım.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Meral Tan. Ziya Karabulut’un kız kardeşinin kızıyım. Karaköy’de bir sigorta şirketinde memurum.' },
      { id: 'aksam', k: k(K.aksam, ['o sabah', 'sabah ne', 'avukat']), ifade: { id: 'ga-my1b', t: 'Dokuz buçukta Altıyol’da avukattaydım, apartmana girmedim.' }, c: 'O sabah işe gitmedim. Dokuz buçukta Altıyol’da avukattaydım, vasiyet için. Dokuzu yirmi geçe apartmanın önünden geçtim; Necmi Efendi kapıdaydı, el salladı. Girmedim. On bire doğru çıktım, dayımla konuşmaya gittim.' },
      { id: 'meral', k: GA.meral, c: 'Tek mirasçısı benim, saklamıyorum. Geçen ay daireyi Moda Yardım Derneği’ne bırakacağını söyledi. Avukata itiraz edebilir miyim diye sormaya gittim. Ayıp mı?' },
      { id: 'anahtar', k: K.anahtar, c: 'Anahtarım var, evet. O sabah kullanmadım. Kapı zaten aralıktı. [Gözlem: Kartvizitin köşesini kıvırıyor.]' },
      { id: 'sabah', k: K.sabah, c: 'Kapı aralıktı. Koridorda yatıyordu. Bağırdım. Necmi Efendi koşup geldi, arkasından Hacer Hanım.' },
      { id: 'ziya', k: GA.ziya, c: 'Dayım inatçı bir adamdı. Kırk yıl eczane işletti, her şeyi kayda geçirirdi. Son aylarda hırsızlık işine takmıştı, “buldum” diyordu.' },
      {
        id: 'hirsiz', k: k(GA.hirsiz, GA.mektup), c: function (x) {
          if (x.goster('ga-mektup')) return '“Failin ailesine” mi? [Gözlem: Mektubu dikkatle okuyor.] Bana değil herhâlde. Bizim ailede hırsız yok. Ama bana kimin olduğunu söylemedi.';
          return 'Geçen hafta “bileziği buldum, kimin aldığını biliyorum” dedi. Kim diye sordum, “önce ailesine söyleyeceğim, adabıyla” dedi.';
        }
      },
      { id: 'sucu', k: k(GA.sucu, GA.su), c: 'Sucuyla da kavgalıydı. Suyu tahlil ettirdi, musluk suyu çıktı. “Savcılığa gideceğim” diyordu.' },
      { id: 'necmi', k: GA.necmi, c: 'Necmi Efendi kapıda oturur, iyi adamdır. Dayım kalorifer kömürü yüzünden ona kızgındı, kadrosunu konuşacaklardı.' },
      { id: 'hacer', k: GA.hacer, c: 'Hacer Hanım çok çalışır. Oğlunu dayım çok severdi, ders verirdi. Kenan da sık gelirdi dayıma.' },
      {
        id: 'sence', k: K.sence, c: function (x) {
          if (x.goster('ga-lab')) return '[Gözlem: Tutanağı bırakıyor, yüzü bembeyaz.] Kenan mı... Dayım ona ders veriyordu.';
          return 'Sucuyu tuttular. Bilmiyorum. Kapıcı “kimse girmedi” dedi, o zaman sucu girmiş olmalı, değil mi?';
        }
      },
      { id: 'katil', k: K.katil, c: 'Vasiyete itiraz edecek kadar kızgındım, evet. Öldürecek kadar değil. Avukat saat dokuz buçuktan on bire kadar benimleydi.' }
    ],
    devam: { aksam: 'Avukatın adı kartvizitte. Sorun.', meral: 'Bir dairenin derneğe gitmesi... Annemin de evi orası.' },
    belge: {
      'ga-mektup': 'Dayımın yazısı. “Failin ailesi”... Bana söylemedi kimin olduğunu.',
      'ga-defter': 'Dokuz yirmide geçtiğim yazmıyor çünkü girmedim. On bir yirmide yazıyor.',
      'ga-olay': '[Gözlem: “Koridorda yüzüstü” satırında gözlerini kapatıyor.]',
      'ga-lab': 'Kenan’ın kutusu mu? [Gözlem: Tutanağı yavaşça masaya bırakıyor.] Dayım ona ders veriyordu.',
      'ga-duyuru': 'Kapıcı kadrosu... Dayım Necmi Efendi’yi çıkarmak istiyordu, doğru.',
      _: 'Bunu ilk kez görüyorum.'
    }
  });
})();
