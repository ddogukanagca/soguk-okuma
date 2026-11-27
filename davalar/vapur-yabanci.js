/* Dosya: vapur-yabanci. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'vapur-yabanci', zorluk: 3,
    no: 'Dosya 2011/0909',
    baslik: 'Vapurdaki Yabancı',
    yer: 'Büyükada, İstanbul',
    brifing: [
      '9 Eylül 2011 Cuma akşamı müteahhit İlhan Kaya (60), Büyükada’daki köşkünün arka bahçesinde sırtından bıçaklanmış hâlde bulundu.',
      'Ölümünden en çok kazanacak kişi damadı ve ortağı Okan Ulu’ydu. Ama Okan o saatte Ankara’da, üç yüz kişinin önünde konuşma yapıyordu. Başka kimsenin bilinen bir nedeni yoktu. Dosya faili meçhul kaldı.',
      'Nedeni olanın mazereti, mazereti olmayanın nedeni yoksa, ikisinden birini yanlış yerde arıyorsun demektir.'
    ],
    supheliler: [
      { id: 'okan', ad: 'Okan Ulu', rol: '45, İlhan’ın damadı ve şirket ortağı, inşaat mühendisi.' },
      { id: 'deniz', ad: 'Deniz Yalın', rol: '29, Moda’da kafe işleten bir genç. İlhan’la bilinen bir bağı yok.' },
      { id: 'sule', ad: 'Şule Ulu', rol: '40, İlhan’ın kızı, Okan’ın eşi.' },
      { id: 'mahmut', ad: 'Mahmut Usta', rol: '64, köşkün kâhyası. Cesedi bulan.' }
    ],
    belgeler: [
      {
        id: 'vy-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '9 Eylül 2011, 22.10'], ['Yer', 'Büyükada, Nizam Caddesi 31, Kaya Köşkü, arka bahçe'], ['Düzenleyen', 'Kom. Yrd. Sinan Erol']],
        metin: [
          'Maktul İlhan Kaya köşkün arka bahçesinde, gül tarhının yanında yüzüstü. Yanında açık bir hortum. Sırtında tek bıçak yarası. Bıçak bulunamadı.',
          'Arka bahçe kapısı iskele yoluna açılıyor; kapı açık. Hırsızlık yok; cüzdan ve saat üzerinde.',
          'Toprakta, kapıdan iskele yoluna giden spor ayakkabı izleri: 43 numara, koşar adım.'
        ]
      },
      {
        id: 'vy-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Adli tıp raporu',
        alanlar: [['Rapor', '11 Eylül 2011'], ['Hekim', 'Dr. Necdet Çolak'], ['Maktul', 'İlhan Kaya, 60, boy 1,66 m']],
        metin: [
          'Ölüm nedeni: sırttan tek bıçak darbesi, sol akciğer. Tahmini ölüm zamanı 20.30 ile 21.15 arası.',
          'Yara kanalı soldan sağa ve yukarıdan aşağı doğru. Saldırgan sağ elini kullanıyor; boyu maktulden belirgin biçimde uzun, en az 1,78 m.'
        ]
      },
      {
        id: 'vy-konferans', grup: 'Kayıtlar', tur: 'fis', ad: 'Ankara konferans programı',
        satirlar: ['İNŞAAT VE KENT ZİRVESİ · ANKARA', '9 Eylül 2011, Cuma', '20.00–21.30 Ana oturum', 'Konuşmacı: Okan Ulu (Kaya İnşaat)', 'Video kaydı mevcut, 300 katılımcı']
      },
      {
        id: 'vy-kart', grup: 'Kayıtlar', tur: 'tablo', ad: 'Deniz Yalın’ın İstanbulkart hareketleri',
        aciklama: '9 Eylül 2011. Kart, kişiselleştirilmiş (adına kayıtlı).',
        sutunlar: ['Saat', 'Okutulan yer'],
        satirlar: [['19.10', 'Kabataş İskelesi turnikesi, Adalar seferi'], ['21.40', 'Büyükada İskelesi turnikesi, Kabataş seferi'], ['23.05', 'Kabataş, tramvay']]
      },
      {
        id: 'vy-sira', grup: 'Kayıtlar', tur: 'bulmaca', tip: 'sirala', ad: '9 Eylül akşamı',
        aciklama: 'Şehir Hatları’ndan hangi seferlerin kaydını isteyeceğini bulmak için akşamı sıraya koy. Kartlarda saat yok; saatler kart dökümünde, konferans programında ve kâhyanın ifadesinde.',
        kartlar: [
          { id: 'a', t: 'Deniz’in kartı Kabataş’ta okunuyor' },
          { id: 'b', t: 'Okan kürsüye çıkıyor', alt: 'Ankara' },
          { id: 'c', t: 'Mahmut bahçeden bir ses duyuyor', alt: 'Büyükada' },
          { id: 'd', t: 'Okan’ın oturumu bitiyor', alt: 'Ankara' },
          { id: 'e', t: 'Deniz’in kartı Büyükada’da okunuyor' },
          { id: 'f', t: 'Deniz’in kartı tramvayda okunuyor' }
        ],
        dogru: ['a', 'b', 'c', 'd', 'e', 'f'],
        acar: ['vy-tarife'],
        basari: 'Sıra tamam. Şehir Hatları’na 19.15 Kabataş ve 21.45 Büyükada seferleri için yazı yazıldı; cevap dosyaya eklendi.'
      },
      {
        id: 'vy-tarife', grup: 'Kayıtlar', tur: 'rapor', ad: 'Şehir Hatları yazısı', kilitli: true,
        alanlar: [['Tarih', '16 Kasım 2026'], ['Konu', '9 Eylül 2011 Adalar seferleri']],
        metin: [
          'Kabataş 19.15 kalkışlı Adalar seferi Büyükada’ya 20.45’te yanaşmıştır.',
          'Büyükada 21.45 kalkışlı sefer Kabataş’a 23.00’te yanaşmıştır. Arada başka sefer yoktur.',
          'İstanbulkart iskele turnikesinde, vapura binmeden okutulur. Büyükada iskelesinden Nizam Caddesi 31’e yürüme süresi 10–12 dakikadır.'
        ]
      },
      {
        id: 'vy-kredi', grup: 'Kayıtlar', tur: 'tablo', ad: 'Okan Ulu’nun kart ve hesap hareketleri',
        aciklama: 'Banka yazısı, 28 Şubat 2012. Okan Ulu’nun kredi kartı ve imza yetkisi olduğu şirket hesabı; seçilmiş hareketler.',
        sutunlar: ['Tarih', 'Saat', 'Hareket'],
        satirlar: [
          ['16 Ağustos 2011', '14.20', 'Bodrum Havalimanı, araç kiralama'],
          ['17 Ağustos 2011', '22.10', 'Yalıkavak Marina, balık restoranı'],
          ['18 Ağustos 2011', '23.50', 'Yalıkavak Marina, tekne kiralama (gece)'],
          ['19 Ağustos 2011', '07.15', 'Bodrum Havalimanı, büfe'],
          ['24 Şubat 2012', '10.40', 'Kaya İnşaat şirket hesabı, nakit çekim 40.000 TL (açıklama: danışmanlık)']
        ]
      },
      {
        id: 'vy-bodrum', grup: 'Başka bir dosyadan', tur: 'rapor', ad: 'Bodrum savcılığı tutanağı', kilitli: true,
        alanlar: [['Tarih', '19 Ağustos 2011'], ['Ölen', 'Haluk Er, 58'], ['Karar', 'Kaza'], ['Ekler', 'Ek-1: jandarma olay yeri tutanağı (2 sayfa). Ek-2: Yalıkavak Marina tekne kiralama kayıtları, 18 Ağustos gecesi (3 sayfa).']],
        metin: [
          'Haluk Er, 18 Ağustos gecesi Yalıkavak açıklarında teknesinden denize düşerek boğuldu. Teknede yalnızdı. Gece yarısına doğru marinadan bir kiralık teknenin açıldığı kayıtlı. Karar: kaza.',
          'Haluk Er’in üvey oğlu Deniz Yalın o tarihte Berlin’de bulunduğundan ifadesi alınamadı.',
          'Not: Haluk Er, Deniz Yalın’ın annesinden kalan Moda’daki evi on yıldır elinde tutuyordu; Deniz Yalın bu ev için dava açmıştı.',
          'Dosya, mirasçının ve dava konusu evin İstanbul’da olması nedeniyle İstanbul Cumhuriyet Başsavcılığına devredildi ve 2011/0909 sayılı dosyayla birleştirildi.'
        ]
      },
      {
        id: 'vy-kafe', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Leyla Tok (vapur kafeteryası çalışanı)', kisi: 'Leyla',
        satirlar: [
          { k: 'C', id: 'le1a', t: 'Haziranda iki adam haftalarca Kabataş–Büyükada vapurunda aynı masaya otururdu. Biri takım elbiseli, öteki dövmeli bir genç.' },
          { k: 'C', id: 'le1b', t: 'Hep alçak sesle konuşurlardı. Takım elbiselinin parmağında iri bir akik yüzük vardı, hiç çıkarmazdı.' },
          { k: 'C', id: 'le1c', t: 'Gencin sağ kolunda pusula dövmesi vardı. Bir gün çay parasını takım elbiseli ödedi, “sıra sende” diye güldüler.' },
          { k: 'C', id: 'le1d', t: 'Takım elbiseliyi eylülde gazetede gördüm: öldürülen müteahhidin cenaze fotoğrafında, tabutun yanında. Damadıymış.' }
        ]
      },
      {
        id: 'vy-mahmut', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Mahmut Usta (kâhya)', kisi: 'Mahmut',
        satirlar: [
          { k: 'C', id: 'ma1a', t: 'Saat dokuza doğru bahçeden bir ses duydum, çıktım. Bey gül tarhının yanında yerdeydi.' },
          { k: 'C', id: 'ma1b', t: 'İskele yolunda uzun boylu bir genç koşuyordu. Sokak lambasının altında kolunda bir dövme gördüm. Yüzünü görmedim.' },
          { k: 'C', id: 'ma1c', t: 'İlhan Bey’in düşmanı yoktu. Damadıyla şirket yüzünden kavgalıydılar, o kadar.' }
        ]
      },
      {
        id: 'vy-okan1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Okan Ulu (1)', kisi: 'Okan',
        satirlar: [
          { k: 'C', id: 'ok1a', t: 'O akşam Ankara’daydım, kürsüdeydim. Üç yüz kişi gördü.' },
          { k: 'C', id: 'ok1b', t: 'Bu yaz tatile çıkmadım. Bodrum’a yıllardır gitmedim.' },
          { k: 'G', t: 'Parmağındaki iri akik yüzüğü konuşurken çeviriyor.' },
          { k: 'C', id: 'ok1c', t: 'Kayınpederimle şirket yüzünden anlaşamıyorduk, doğru. Ama ben o akşam Ankara’daydım.' }
        ]
      },
      {
        id: 'vy-deniz1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Deniz Yalın (1)', kisi: 'Deniz',
        satirlar: [
          { k: 'C', id: 'de1a', t: 'İlhan Kaya mı? Tanımam. Hayatımda görmedim.' },
          { k: 'C', id: 'de1b', t: 'Büyükada’ya hayatımda gitmedim. O akşam kafedeydim.' },
          { k: 'G', t: 'Sağ kolunda bir pusula dövmesi. Soruları cevaplarken kolunu masanın altına çekiyor. Ayağa kalkınca odadaki memurlardan bir baş uzun.' },
          { k: 'C', id: 'de1c', t: 'Okan Ulu’yu da tanımam. Ne alaka?' }
        ]
      },
      {
        id: 'vy-sule1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Şule Ulu', kisi: 'Şule',
        satirlar: [
          { k: 'C', id: 'su1a', t: 'Babamla Okan şirket yüzünden kavgalıydı. Babam Okan’ı ortaklıktan çıkaracaktı.' },
          { k: 'C', id: 'su1b', t: 'Okan ağustosta “iş için” üç gün yoktu. Nereye gittiğini söylemedi.' },
          { k: 'C', id: 'su1c', t: 'Ben o akşam Kadıköy’de annemdeydim.' },
          { k: 'C', id: 'su1d', t: 'Haziranda Okan neredeyse her gün vapurla adaya, babama gidip geldi. “Araba serviste” dedi; araba garajdaydı.' }
        ]
      },
      {
        id: 'vy-deniz2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Deniz Yalın (2)', kisi: 'Deniz', kilitli: true,
        satirlar: [
          { k: 'C', id: 'de2a', t: 'Tamam, adaya gittim. Hava almaya. Bir saat dolaştım, döndüm.' },
          { k: 'C', id: 'de2b', t: 'O köşkü görmedim bile. Nerede olduğunu bilmem.' },
          { k: 'G', t: 'Ayakkabılarına bakıyor. Spor ayakkabı, 43 numara.' }
        ]
      },
      {
        id: 'vy-okan2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Okan Ulu (2)', kisi: 'Okan', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ok2a', t: 'Bodrum’a iş için gittim. Unutmuşum.' },
          { k: 'C', id: 'ok2b', t: 'Gece tekne kiraladım mı? Bir müşteriyi gezdirdim. Adını vermem.' },
          { k: 'G', t: 'Haluk Er adı geçtiğinde yüzüğü çevirmeyi bırakıyor.' }
        ]
      },
      {
        id: 'vy-tarama', grup: 'Şüphelilerden', tur: 'bulmaca', tip: 'tarama', ad: 'Kafedeki bloknot',
        aciklama: '2011’de Deniz Yalın’ın Moda’daki kafesinde, tezgâhın altında bulunan sipariş bloknotu. Üst sayfa yırtılmış; alttaki boş sayfada kalem bastırması var. Kurşun kalemle tara.',
        metin: ['Nizam Cd. 31 · arka bahçe kapısı (iskele yolu)', 'akşam güller · 20.30–21.00 · kapı açık', 'dönüş 21.45 · ondan sonrası yok', 'kart yok · jeton al'],
        acar: ['vy-bloknot'],
        basari: 'Bastırma izi tutanağa geçirildi.'
      },
      {
        id: 'vy-bloknot', grup: 'Şüphelilerden', tur: 'el', ad: 'Bloknottaki bastırma izi (tutanak)', kilitli: true,
        satirlar: [
          { t: 'Nizam Cd. 31 · arka bahçe kapısı (iskele yolu)' },
          { t: 'akşam güller · 20.30–21.00 · kapı açık' },
          { t: 'dönüş 21.45 · ondan sonrası yok' },
          { t: 'kart yok · jeton al' }
        ]
      },
      {
        id: 'vy-sms', grup: 'Kayıtlar', tur: 'el', ad: 'Deniz Yalın’ın telefonundaki mesaj', kilitli: true, daktilo: true,
        satirlar: [
          { t: '20 Ağustos 2011, kayıtsız bir hattan: “Bodrum tamam. Sıra sende. 9 Eylül, akşam. Ben Ankara’da olacağım.”' },
          { t: 'Hat, Kaya İnşaat adına alınmış şantiye hatlarından biri çıktı. Hattın faturası Okan Ulu’nun imzasıyla ödeniyor.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'vy-c1', ifade: 'de1b', kanit: 'vy-kart', satir: ['r0', 'r1'], acar: ['vy-deniz2'], sonuc: 'Deniz Büyükada’ya hiç gitmediğini söylemişti; kartı 19.10’da Kabataş’ta adaya giden, 21.40’ta Büyükada’da dönen sefer için okutulmuş. Deniz yeniden sorgulandı.' },
      { id: 'vy-c2', ifade: 'ok1b', kanit: 'vy-kredi', satir: ['r0', 'r1', 'r2', 'r3'], acar: ['vy-okan2', 'vy-bodrum'], sonuc: 'Okan Bodrum’a yıllardır gitmediğini söylemişti; kartı 16–19 Ağustos’ta Bodrum ve Yalıkavak’ta, 18 Ağustos gecesi tekne kiralamış. O gece Yalıkavak’ta kayda geçen ölüm araştırıldı; Okan yeniden sorgulandı.' },
      { id: 'vy-c3', ifade: 'de1c', kanit: 'vy-kafe', satir: ['le1a', 'le1c', 'le1d'], acar: ['vy-sms'], sonuc: 'Deniz Okan’ı tanımadığını söylemişti; kafeterya çalışanı pusula dövmeli bir gencin haftalarca müteahhidin damadıyla aynı masada oturduğunu anlatıyor. Deniz’in telefonu incelendi.' },
      { id: 'vy-c4', ifade: 'de2b', kanit: 'vy-bloknot', satir: ['s0', 's1'], acar: [], sonuc: 'Deniz köşkün yerini bilmediğini söylemişti; kafesindeki bloknotta köşkün adresi, arka kapısı ve maktulün gülleri suladığı saat yazılı.' }
    ],
    rapor: {
      katil: {
        soru: 'İlhan Kaya’yı kim bıçakladı?',
        secenekler: [
          { id: 'okan', t: 'Okan Ulu' }, { id: 'deniz', t: 'Deniz Yalın' }, { id: 'sule', t: 'Şule Ulu' },
          { id: 'mahmut', t: 'Mahmut Usta' }, { id: 'kimse', t: 'Bahçeye giren tanınmayan bir hırsız' }
        ],
        dogru: 'deniz'
      },
      yontem: {
        soru: 'Nasıl oldu?',
        secenekler: [
          { id: 'hirsiz', t: 'Açık bahçe kapısından giren biri, karşılaştığı ev sahibini sırtından bıçaklayıp karanlıkta iskele yoluna kaçtı.' },
          { id: 'takas', t: 'Maktulü tanımayan biri akşam vapuruyla adaya geçip bıçakladı, dönüş vapuruna yetişti; nedeni olan uzaktaydı.' },
          { id: 'kiralik', t: 'Nedeni olan kişi adaya parayla tutulmuş bir yabancı gönderdi; yabancı işi bitirip ilk vapurla adadan ayrıldı.' },
          { id: 'donus', t: 'Nedeni olan kişi konuşmasının ardından gizlice dönüp kendi eliyle vurdu; mazeret kayıtlı saatlerle kuruldu.' }
        ],
        dogru: 'takas'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'soygun', t: 'Para için; tenha bir bahçe ve açık bir kapı, rastgele bir soyguncuya bulunmaz bir fırsat verdi.' },
          { id: 'takas', t: 'İki yabancı kurbanlarını değiştirdi: biri ötekinin üvey babasını öldürmüştü, bunun karşılığı ödendi.' },
          { id: 'sirket', t: 'Ortaklıktan atılmak üzere olan biri şirketi kurtarmak için bedel ödedi; iş parayla dışarıya yaptırıldı.' },
          { id: 'iliski', t: 'Kızla süren gizli bir ilişki; babanın araya girmesi ve evliliğin dağılacağı korkusu bir kavgaya döndü.' }
        ],
        dogru: 'takas'
      },
      kanit: {
        anahtar: ['vy-kart', 'vy-kredi', 'vy-bodrum', 'vy-sms', 'vy-kafe', 'vy-deniz2', 'vy-okan2', 'vy-mahmut', 'vy-olay', 'vy-otopsi', 'vy-konferans', 'vy-sule1', 'vy-bloknot', 'vy-tarife'],
        agirlar: ['vy-sms', 'vy-bodrum', 'vy-bloknot', 'vy-kart', 'vy-kredi', 'vy-kafe'],
        agir: 2
      }
    },
    iz: {
      belge: 'vy-bodrum', satir: 'a3',
      bulundu: 'Ek-1’in arkasında Ek-2 yok. Zımba deliklerinin arasında, üç sayfanın yerinde kurumuş bir karanfil yaprağı. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: eksik ek, 18 Ağustos gecesi Yalıkavak’ta tekneyi kimin kiraladığını gösteriyordu. Dosya S.E. parafıyla çıkmadan on gün önce Kaya İnşaat’ın hesabından “danışmanlık” adıyla 40.000 TL nakit çekilmişti.',
      kart: {
        baslik: 'Dosya zimmet kartı: 2011/0909',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '12.09.2011 | giriş | H. Kalın    | -',
          '03.10.2011 | çıkış | H. Kalın    | Y.T.',
          '07.10.2011 | iade  | H. Kalın    | Y.T.',
          '21.10.2011 | devir | H. Kalın    | K.S.',
          '05.03.2012 | çıkış | H. Kalın    | S.E.',
          '19.11.2012 | iade  | H. Kalın    | S.E.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle. 21.10.2011 satırının yanına kurşun kalemle: “Bodrum dosyası eklendi.”'
      }
    },
    itiraf: [
      'Deniz Yalın (44), bloknottaki adresi ve mesajın dökümünü yan yana görünce konuştu.',
      '“Vapurda tanıştık. O kayınpederinden, ben üvey babamdan bahsettim. Şakayla başladı: ‘Senin adamını ben, benimkini sen. Kimse bizi birbirimize bağlamaz.’ Ben Berlin’e gittim, döndüğümde Haluk ölmüştü. Sonra mesaj geldi.',
      'Yapmazsam beni ele vereceğini söyledi; Haluk’un ölümünden kazanan bendim, o kimseydi. Adresi, saati, kapıyı o yazdırdı. “Kart kullanma” dedi. Kullandım. On beş yıl bunu düşündüm.”',
      'Okan Ulu (60) avukatıyla geldi; Haluk Er dosyası da yeniden açıldı. Eksik marina kayıtları için Yalıkavak Marina’nın arşivinden yeni bir döküm istendi.'
    ]
  });

  var VY = {
    vapur: ['vapur', 'kafeterya', 'kabatas', 'iskele', 'sehir hatlari', 'cay paras', 'sefer', 'jeton'],
    ada: ['buyukada', 'adaya', '=ada', 'adada', 'kosk', 'bahce', 'nizam'],
    ankara: ['ankara', 'konferans', 'konusma', 'kursu', 'zirve', 'oturum'],
    bodrum: ['bodrum', 'yalikavak', 'tekne', 'marina', 'agustos', 'tatil'],
    haluk: ['haluk', 'uvey baba', 'uvey babanizi', 'uvey babani'],
    kart: ['istanbulkart', 'kart', 'turnike'],
    dovme: ['dovme', 'pusula', 'kolun', 'kolundaki'],
    yuzuk: ['yuzuk', 'yuzug', 'akik'],
    mesaj: ['mesaj', 'sms', 'sira sende', '9 eylul', 'hattan', 'santiye hat'],
    sirket: ['sirket', 'ortak', 'insaat', 'muteahhit', 'cikaracak'],
    ev: ['moda', 'annenin ev', 'annemin ev', 'ev davasi', 'davan', 'miras'],
    ayakkabi: ['ayakkabi', 'ayak izi', '43'],
    bicak: ['bicak', 'yara', 'sirtindan'],
    boy: ['=boy', 'boyu', 'boyun', 'boyunuz', 'uzun boy', 'kac cm'],
    ilhan: ['ilhan', 'kayinpeder', 'baban', 'babaniz', 'maktul'],
    deniz: ['deniz', 'kafeci', 'dovmeli'],
    okan: ['okan', 'damat', 'kocan', 'kocaniz'],
    sule: ['sule', '=esin', '=esiniz', 'kizi'],
    mahmut: ['mahmut', 'kahya'],
    bloknot: ['bloknot', 'adres', 'not defter', 'yazdin'],
    para: k(K.para, ['nakit', 'danismanlik', 'odeme'])
  };
  var VY_KONU = 'o akşam, Büyükada, vapur, Ankara, Bodrum, Haluk Er, dövme, yüzük, mesaj, şirket';
  S.ornekEkle('vapur-yabanci', {
    _: [
      { baslik: 'O akşam', sorular: ['9 Eylül akşamı neredeydin?', 'Bunu kim doğrulayabilir?', 'Bahçe kapısı neden açıktı?', { q: 'Büyükada’da kaç dakika kaldın?', gerek: { okundu: 'vy-tarife' } }] }
    ],
    okan: [
      { baslik: 'Okan', sorular: ['Kayınpederinle aranız nasıldı?', 'Haziranda adaya nasıl gidip geliyordun?', 'O yüzüğü hiç çıkarır mısın?', { q: 'Ağustosta neredeydin?', gerek: { okundu: 'vy-sule1' } }, { q: 'Yalıkavak’ta gece kimi gezdirdin?', gerek: { okundu: 'vy-okan2' } }, { q: 'Haluk Er’i tanır mısın?', gerek: { okundu: 'vy-bodrum' } }] }
    ],
    deniz: [
      { baslik: 'Deniz', sorular: ['Kafen nerede?', 'Kolundaki dövme ne?', 'Vapurda kiminle otururdun?', { q: 'Adada ne yaptın?', gerek: { okundu: 'vy-deniz2' } }, { q: 'Moda’daki ev kimin?', gerek: { okundu: 'vy-bodrum' } }, { q: '“Sıra sende” ne demek?', gerek: { okundu: 'vy-sms' } }] }
    ],
    sule: [
      { baslik: 'Şule', sorular: ['Baban Okan’ı neden ortaklıktan çıkaracaktı?', 'O akşam neredeydin?', 'Okan haziranda neden vapura biniyordu?', 'Okan’ın yüzüğü nereden?'] }
    ],
    mahmut: [
      { baslik: 'Mahmut', sorular: ['Sesi kaçta duydun?', 'Koşan genci tarif eder misin?', 'Bahçe kapısını kim açık bırakırdı?', 'Haziranda köşke kim gelip giderdi?'] }
    ]
  });

  S.ekle('okan', {
    ad: 'Okan', konuAdlari: VY_KONU, agirlar: ['vy-kredi', 'vy-bodrum', 'vy-sms', 'vy-kafe', 'vy-okan2', 'vy-sule1'],
    serbest: ['Bunu avukatım cevaplar. [Gözlem: Yüzüğü parmağında çeviriyor.]', 'Anlamadım. Sorunuzu netleştirin.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Okan Ulu. İnşaat mühendisiyim, Kaya İnşaat’ın ortağıyım. İlhan Bey’in damadıyım.' },
      { id: 'aksam', k: k(K.aksam, VY.ankara), ifade: { id: 'ok1a', t: 'O akşam Ankara’daydım, kürsüdeydim.' }, c: 'O akşam Ankara’daydım, zirvede. Sekizden dokuz buçuğa kürsüdeydim. Üç yüz kişi gördü, video kaydı var.' },
      {
        id: 'bodrum', w: 1.2, k: VY.bodrum, ifade: { id: 'ok1b', t: 'Bodrum’a yıllardır gitmedim.' }, c: function (x) {
          if (x.goster('vy-okan2')) return 'Bir müşteriyi gezdirdim dedim. Adını vermem, ticari sır.';
          if (x.goster('vy-kredi') || x.celiski('vy-c2')) return 'Bodrum’a iş için gittim, unutmuşum. Gece tekne mi? Bir müşteriyi gezdirdim.';
          return 'Bu yaz tatile çıkmadım. Bodrum’a yıllardır gitmedim.';
        }
      },
      {
        id: 'haluk', k: VY.haluk, c: function (x) {
          if (x.goster('vy-bodrum') && (x.goster('vy-kredi') || x.celiski('vy-c2'))) return '[Gözlem: Yüzüğü çevirmeyi bırakıyor.] Aynı gece aynı marinada olmamız tesadüf.';
          return 'Haluk Er mi? Tanımam.';
        }
      },
      { id: 'sirket', k: VY.sirket, ifade: { id: 'ok1c', t: 'Kayınpederimle şirket yüzünden anlaşamıyorduk.' }, c: 'Kayınpederimle şirketin geleceği konusunda anlaşamıyorduk. Beni ortaklıktan çıkaracaktı, avukatlar konuşuyordu. Ama ben o akşam Ankara’daydım.' },
      {
        id: 'vapur', k: k(VY.vapur, VY.ada), c: function (x) {
          if (x.goster('vy-kafe') || x.goster('vy-sule1')) return 'Haziranda birkaç kez vapurla adaya gittim, kayınpederimle konuşmaya. Kiminle oturduğumu hatırlamam.';
          return 'Vapura binmem, şoförüm var.';
        }
      },
      {
        id: 'deniz', k: VY.deniz, c: function (x) {
          if (x.goster('vy-sms')) return '[Gözlem: Uzun süre konuşmuyor.] Avukatım gelsin.';
          if (x.goster('vy-kafe') || x.celiski('vy-c3')) return 'Vapurda bir sürü genç olur. Dövmeli biri mi? Hatırlamıyorum. [Gözlem: Yüzüğü avucunun içine çeviriyor.]';
          return 'Deniz Yalın mı? Tanımam.';
        }
      },
      { id: 'yuzuk', k: VY.yuzuk, c: 'Babamdan kaldı. Hiç çıkarmam. [Gözlem: Yüzüğü avucunun içine çeviriyor.]' },
      { id: 'mesaj', k: VY.mesaj, c: function (x) { return x.goster('vy-sms') ? 'Şirketin yüz tane hattı var. Şantiyede herkes kullanır.' : 'Hangi mesaj?'; } },
      { id: 'para', k: VY.para, c: function (x) { return x.goster('vy-kredi') ? 'Danışmanlık ödemesi. Şirket işleri. [Gözlem: Tarih sütununa bakmıyor.] Bunun kayınpederimle ne ilgisi var?' : 'Şirketin parası şirketin işidir.'; } },
      { id: 'sule', k: VY.sule, c: 'Şule babasını çok severdi. Bu onu bitirdi.' },
      { id: 'ilhan', k: VY.ilhan, c: 'Sert bir adamdı. Şirketi ben büyüttüm, o hâlâ adımı tabelaya yazmazdı.' },
      { id: 'mahmut', k: VY.mahmut, c: 'Mahmut köşkün demirbaşıdır. Kayınpederim ona benden çok güvenirdi.' },
      { id: 'boy', k: VY.boy, c: 'Bir seksenim. Ne fark eder? Ankara’daydım.' },
      { id: 'sence', k: K.sence, c: 'Ada tenhadır. Kapı açıktı. Bir hırsız. Polisin de kararı buydu.' },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Yüzüğü çıkarıp masaya koyuyor.] Vapurda tanıştık. Bir oyun gibi başladı. “Senin adamını ben, benimkini sen.”',
            'Haluk’u tekneden ben ittim. Gece, Yalıkavak açıklarında. Kimse beni o adama bağlayamazdı.',
            'Sonra mesaj attım. Sıra ondaydı. Ben Ankara’da kürsüde olacaktım. Adresi, saati verdim. “Kart kullanma” dedim.'
          ], 'Ben Ankara’daydım. Bunu bir daha söylemeyeceğim.');
        }
      },
      { id: 'avukat', k: K.avukat, c: 'Avukatım yolda.' }
    ],
    devam: { bodrum: true, deniz: true, katil: true, aksam: 'Konuşmamın videosu var. İsterseniz izleyin.' },
    belge: {
      'vy-konferans': 'Gördüğünüz gibi.',
      'vy-kredi': '[Gözlem: “Tekne kiralama (gece)” satırına parmağını koyuyor, sonra çekiyor.] İş seyahatiydi.',
      'vy-bodrum': 'Bu dosyayla ne ilgim var? [Gözlem: “Kaza” kelimesine bakıyor.]',
      'vy-kafe': 'Akik yüzük herkeste var. Gazetede herkesin fotoğrafı çıkar.',
      'vy-sule1': 'Şule arabalardan anlamaz.',
      'vy-sms': '[Gözlem: Mesajı okumuyor; ilk satırda duruyor.]',
      'vy-kart': 'Bu benim kartım değil.',
      'vy-bloknot': '[Gözlem: Satırları okurken dudakları kıpırdıyor.] Bu el yazısı benim değil.',
      _: 'Bunu avukatıma gösterin.'
    }
  });

  S.ekle('deniz', {
    ad: 'Deniz', konuAdlari: VY_KONU, agirlar: ['vy-kart', 'vy-tarife', 'vy-bloknot', 'vy-sms', 'vy-kafe', 'vy-deniz2'],
    serbest: ['Ne diyorsun anlamadım. [Gözlem: Kolunu masanın altına çekiyor.]', 'Bilmiyorum.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Deniz Yalın. Moda’da küçük bir kafem var. Yirmi dokuz yaşındayım.' },
      {
        id: 'aksam', k: k(K.aksam, VY.ada), ifade: function (x) { return x.goster('vy-deniz2') || x.goster('vy-kart') || x.celiski('vy-c1') ? { id: 'de2b', t: 'O köşkü görmedim bile.' } : { id: 'de1b', t: 'Büyükada’ya hayatımda gitmedim.' }; }, c: function (x) {
          if (x.goster('vy-deniz2') || x.goster('vy-tarife')) return 'Bir saat dolaştım, döndüm dedim ya. Köşk mösk görmedim.';
          if (x.goster('vy-kart') || x.celiski('vy-c1')) return 'Tamam, adaya gittim. Hava almaya. Bir saat dolaştım, döndüm. O köşkü görmedim bile.';
          return 'Büyükada’ya hayatımda gitmedim. O akşam kafedeydim.';
        }
      },
      { id: 'ilhan', k: VY.ilhan, ifade: { id: 'de1a', t: 'İlhan Kaya’yı tanımam.' }, c: 'İlhan Kaya mı? Tanımam. Hayatımda görmedim.' },
      {
        id: 'okan', k: VY.okan, ifade: { id: 'de1c', t: 'Okan Ulu’yu tanımam.' }, c: function (x) {
          if (x.goster('vy-sms')) return '[Gözlem: Gözleri doluyor.] O mesajı silmiştim. Nasıl buldunuz?';
          if (x.goster('vy-kafe') || x.celiski('vy-c3')) return 'Vapurda biriyle konuşurdum, adını sormadım. Takım elbiseli biri. Çay ısmarlardı.';
          return 'Okan Ulu’yu tanımam. Ne alaka?';
        }
      },
      {
        id: 'haluk', k: VY.haluk, c: function (x) {
          if (x.goster('vy-bodrum')) return 'Üvey babamdı. Ağustosta denize düşüp boğuldu. Ben Berlin’deydim, cenazeye bile yetişemedim. [Gözlem: Omuz silkiyor.]';
          return 'Kimden bahsediyorsunuz?';
        }
      },
      {
        id: 'ev', k: VY.ev, c: function (x) {
          if (x.goster('vy-bodrum')) return 'Annemin evi. On yıldır o adamın elindeydi. Dava açtım, kaybediyordum. Şimdi ev benim.';
          return 'Moda’da oturuyorum, kafe de orada. Ev meselelerimi neden soruyorsunuz?';
        }
      },
      { id: 'dovme', k: VY.dovme, c: 'Pusula. Annem çizmişti, öldükten sonra yaptırdım. [Gözlem: Dövmeyi eliyle örtüyor.]' },
      { id: 'vapur', k: VY.vapur, c: function (x) { return x.goster('vy-kafe') ? 'Haziranda sık vapura biniyordum, adada iş bakıyordum. Kafeteryada oturmak suç mu?' : 'Vapura herkes biner.'; } },
      { id: 'kart', k: VY.kart, c: function (x) { return x.goster('vy-kart') ? '[Gözlem: Saatlere bakıyor, yutkunuyor.] Benim kartım.' : 'Kartım var, herkesin var.'; } },
      { id: 'ayakkabi', k: VY.ayakkabi, c: '43 giyiyorum, evet. İstanbul’un yarısı 43 giyer.' },
      { id: 'bodrum', k: VY.bodrum, c: function (x) { return x.goster('vy-bodrum') ? 'Haluk öldüğünde Berlin’deydim. Uçak biletim var, pasaportumda damga var. O gece ben yoktum.' : 'Ağustosta Berlin’deydim, bir arkadaşın kafesinde çalıştım. Bodrum’la ne işim olur?'; } },
      { id: 'yuzuk', k: VY.yuzuk, c: function (x) { return x.goster('vy-kafe') ? 'Yüzüklü adam mı? Çay ısmarlardı. Yüzüğüne bakmadım.' : 'Hangi yüzük?'; } },
      { id: 'boy', k: VY.boy, c: 'Bir seksen üç. Babam uzundu, ona çekmişim.' },
      { id: 'bicak', k: VY.bicak, c: '[Gözlem: “Sırt” kelimesinde yüzünü buruşturuyor.] Bilmiyorum.' },
      { id: 'mesaj', k: VY.mesaj, c: function (x) { return x.goster('vy-sms') ? '“Sıra sende”... [Gözlem: Kelimeleri tekrarlıyor, sesi çatallanıyor.]' : 'Mesaj mı? Kimseden mesaj almadım.'; } },
      { id: 'bloknot', k: VY.bloknot, c: function (x) { return x.goster('vy-bloknot') ? '[Gözlem: Uzun bir sessizlik.] Siparişleri yazardım o bloknota. Bu sipariş değil, biliyorum.' : 'Kafede bloknotlar sipariş içindir.'; } },
      { id: 'sule', k: VY.sule, c: 'Tanımam. Kim o?' },
      { id: 'mahmut', k: VY.mahmut, c: 'Kâhya mı? Karanlıkta dövme görmüş. Lambanın altında herkes birine benzer.' },
      { id: 'sence', k: K.sence, c: 'Bana sormayın. O adamı tanımıyordum diyorum.' },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Başını ellerinin arasına alıyor.] Vapurda tanıştık. O kayınpederinden, ben üvey babamdan bahsettim. Şakaydı. Sonra şaka değildi.',
            'Bodrum’dan sonra mesaj geldi. Yapmazsam beni ele vereceğini söyledi; Haluk’un ölümünden ben kazanıyordum, o kimseydi.',
            'Bahçe kapısı açıktı. Gülleri suluyordu. Arkası dönüktü. Sonra koştum, 21.45 vapuruna yetiştim. Jeton alacaktım; kartı bastım.'
          ], 'Hayır. O adamı tanımıyorum bile. [Gözlem: Bu cümleyi kurarken ilk kez göz göze geliyor.]');
        }
      },
      { id: 'avukat', k: K.avukat, c: 'Avukatım yok. Param da yok.' }
    ],
    devam: { aksam: true, okan: true, katil: true },
    belge: {
      'vy-kart': '[Gözlem: Saatlere bakıyor, yutkunuyor.] Benim kartım.',
      'vy-tarife': 'Elli beş dakika... Dolaştım dedim.',
      'vy-bodrum': 'Ben Berlin’deydim, yazıyor işte.',
      'vy-kafe': 'Pusula dövmesi... [Gözlem: Kolunu masanın altına çekiyor.]',
      'vy-sms': '[Gözlem: Uzun bir sessizlik.]',
      'vy-bloknot': '[Gözlem: Kâğıdı eline alıyor, son satırda duruyor.] Jeton...',
      'vy-mahmut': 'Kolunda dövme... karanlıkta mı görmüş?',
      'vy-olay': '43 numara... [Gözlem: Ayaklarını sandalyenin altına çekiyor.]',
      'vy-otopsi': 'Uzun boylu, sağ elini kullanan... Herkes öyle.',
      _: 'Bunu ilk kez görüyorum.'
    }
  });

  S.ekle('sule', {
    ad: 'Şule', konuAdlari: VY_KONU,
    serbest: ['Bunu bilmiyorum.', 'Babamı sorun bana. [Gözlem: Mendilini katlıyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Şule Ulu. İlhan Kaya’nın kızıyım. Okan’ın eşiyim.' },
      { id: 'aksam', k: K.aksam, ifade: { id: 'su1c', t: 'O akşam Kadıköy’de annemdeydim.' }, c: 'Kadıköy’de annemdeydim. Babam o akşam yalnız kalmak istemişti. Annemle ayrılalı yirmi yıl oldu, ama hâlâ birbirlerini sorarlardı.' },
      { id: 'ilhan', k: VY.ilhan, ifade: { id: 'su1a', t: 'Babam Okan’ı ortaklıktan çıkaracaktı.' }, c: 'Babam sert ama adil bir adamdı. Okan’ı ortaklıktan çıkaracaktı; hesaplarda bir şey bulmuştu.' },
      { id: 'okan', k: VY.okan, ifade: { id: 'su1b', t: 'Okan ağustosta üç gün yoktu.' }, c: 'Okan ağustosta “iş için” üç gün yoktu, nereye gittiğini söylemedi.' },
      { id: 'vapur', k: k(VY.vapur, VY.ada), ifade: { id: 'su1d', t: 'Okan haziranda her gün vapurla adaya gitti, araba garajdaydı.' }, c: 'Haziranda Okan neredeyse her gün vapurla babama gitti. “Araba serviste” dedi. Araba garajdaydı; ben her sabah yanından geçiyordum.' },
      { id: 'sirket', k: VY.sirket, c: 'Babam Okan’a “pazartesi avukatla konuşacağız” demişti. Pazartesi gelmedi.' },
      { id: 'yuzuk', k: VY.yuzuk, c: 'Akik yüzük mü? Okan hiç çıkarmaz. Babasından kalma.' },
      { id: 'bodrum', k: VY.bodrum, c: 'Ağustosta üç gün yoktu. Bodrum mu? Okan Bodrum’dan nefret ettiğini söyler hep. [Gözlem: Bir an duruyor.]' },
      { id: 'deniz', k: VY.deniz, c: function (x) { return x.goster('vy-kafe') ? 'Dövmeli bir genç... Okan’ın etrafında hiç öyle biri görmedim. [Gözlem: Mendili parmaklarına doluyor.]' : 'Hiç duymadım bu ismi.'; } },
      { id: 'mahmut', k: VY.mahmut, c: 'Mahmut Usta beni kucağında büyüttü. O gece babamı o buldu. Hâlâ konuşamıyor.' },
      { id: 'para', k: VY.para, c: function (x) { return x.goster('vy-kredi') ? 'Kırk bin, nakit, “danışmanlık”... Babam ölünce şirketin bütün imzası Okan’a geçti. [Gözlem: Kâğıdı yavaşça bırakıyor.]' : 'Şirketin parasını hiç bilmedim.'; } },
      { id: 'sence', k: K.sence, c: 'Okan Ankara’daydı. Bunu herkes biliyor. Ama babam ölünce en çok kim rahatladı, onu da herkes biliyor.' },
      { id: 'katil', k: K.katil, c: 'Babamı mı? [Gözlem: Gözleri doluyor.] Siz ne biçim adamsınız.' }
    ],
    belge: { 'vy-kredi': 'Bodrum... üç gün yoktu, o günler.', 'vy-kafe': 'Takım elbiseli, akik yüzüklü... [Gözlem: Benzi atıyor.]', 'vy-sms': 'Şantiye hatları Okan’ın imzasıyla açılır.', _: 'Bunu bilmiyorum.' }
  });

  S.ekle('mahmut', {
    ad: 'Mahmut', konuAdlari: VY_KONU,
    serbest: ['Bilmem beyim.', 'Anlamadım beyim, kulağım da ağırdır.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Mahmut. Yirmi beş yıldır köşkün kâhyasıyım. Bahçeye de ben bakarım.' },
      { id: 'aksam', k: K.aksam, ifade: { id: 'ma1a', t: 'Dokuza doğru bahçeden bir ses duydum.' }, c: 'Dokuza doğru mutfaktaydım, bahçeden bir ses duydum, çıktım. Bey gül tarhının yanında yerdeydi. Hortum hâlâ akıyordu.' },
      { id: 'dovme', k: k(VY.dovme, VY.deniz, ['kosan', 'kostu', 'kim gordu', 'gordun', 'genc']), ifade: { id: 'ma1b', t: 'İskele yolunda koşan genç gördüm, kolunda dövme vardı.' }, c: 'İskele yolunda uzun boylu bir genç koşuyordu. Sokak lambasının altında kolunu gördüm; yuvarlak bir şey, saat gibi. Yüzünü görmedim.' },
      { id: 'kapi', k: ['bahce kapi', 'kapi acik', 'kapiyi', 'arka kapi'], c: 'Arka bahçe kapısını Bey akşamları açık bırakırdı. Gülleri sularken deniz havası gelsin diye. Herkes bilirdi; iskele yolundan geçen görür.' },
      { id: 'ilhan', k: VY.ilhan, ifade: { id: 'ma1c', t: 'İlhan Bey’in düşmanı yoktu.' }, c: 'İlhan Bey’in düşmanı yoktu. Damadıyla şirket yüzünden kavgalıydılar, o kadar.' },
      { id: 'okan', k: VY.okan, c: 'Okan Bey haziranda sık geldi, vapurla. Garip, eskiden hep şoförüyle gelirdi. Bey’le salonda bağırışırlardı.' },
      { id: 'sule', k: VY.sule, c: 'Şule Hanım o akşam annesindeydi. Bey ona “bu akşam gelme, düşünmem lazım” demişti.' },
      { id: 'boy', k: VY.boy, c: 'Benim boyum bir altmış beş. Koşan genç benden bir baş uzundu.' },
      { id: 'bicak', k: VY.bicak, c: 'Bıçağı görmedim. Bey’in sırtında... [Gözlem: Gözlerini kapatıyor.] Görmedim.' },
      { id: 'gul', k: ['gul', 'hortum', 'sula', 'sulama'], c: 'Bey her akşam sekiz buçukla dokuz arası gülleri kendisi sulardı. Bana bırakmazdı.' },
      { id: 'sence', k: K.sence, c: 'Ben bilmem beyim. O genç bizim adalı değildi; adalı olsa tanırdım.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Yirmi beş yıl o adamın ekmeğini yedim.' }
    ],
    belge: { 'vy-olay': 'Ayak izleri iskele yoluna gidiyor, ben de öyle gördüm.', 'vy-kafe': 'Okan Bey o yaz hep vapurla geldi, ben söyledim.', _: 'Bilmem beyim.' }
  });
})();
