/* Dosya: ana-05 (Karanfil 05, Taklitçi). Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'ana-05', ana: 5, zorluk: 2,
    no: 'Karanfil 05', tarih: '25 Mart 2026',
    baslik: 'Taklitçi',
    yer: 'Bebek, İstanbul',
    brifing: [
      'Müteahhit Selçuk Ayvaz (74), dün akşam Bebek’teki ofisinde ölü bulundu. Masasında taze bir karanfil ve 1994 tarihli bir tapu belgesi. Gazeteler yine “Karanfil” diyor. O gün ofiste röportaj yapan Nur Sezer gözaltında; Ayvaz’ı en son o görmüş. Bir de Karaca’nın ölümünden sonra bu kadar çabuk ikinci bir ceset: fazla düzgün duruyor.',
      'Hayri sabah çayını getirdi; “gazeteci kız nasıl, Komiserim” diye sordu, cevap beklemeden masanı toplamaya döndü. Gazeteyi katlayıp köşeye koydu, Ayvaz’dan söz etmedi.',
      'Ayvaz sevdiğim bir adam değildi; kimsenin de sevdiği bir adam değildi. Yine de ölü. Çiçeğe ve belgeye iyi bak; sonra kimin ne kazandığına.'
    ],
    supheliler: [
      { id: 'nur', ad: 'Nur Sezer', rol: '46, gazeteci. O gün Ayvaz’la röportaj yaptı; gözaltında.' },
      { id: 'ana5-kerim', ad: 'Kerim Ayvaz', rol: '41, Selçuk Ayvaz’ın oğlu ve şirketin genel müdürü.' },
      { id: 'ana5-sofor', ad: 'Ali Demir', rol: '45, Ayvaz’ın şoförü. Cesedi o buldu.' },
      { id: 'ana5-leyla', ad: 'Leyla Ayvaz', rol: '66, Ayvaz’ın boşandığı eski eşi.' }
    ],
    belgeler: [
      {
        id: 'b5-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '24 Mart 2026, 20.40'], ['Yer', 'Bebek, Ayvaz Yapı ofisi, 3. kat'], ['Düzenleyen', 'Polis Memuru Burak Aslan']],
        metin: [
          'Selçuk Ayvaz (74), çalışma masasının yanındaki koltukta sırtüstü bulundu. Boynunda ve yüzünde sıyrıklar var. Yakınında bir koltuk yastığı yerde duruyor.',
          'Masanın üstünde taze kesilmiş tek bir kırmızı karanfil (sapı gazete kâğıdına sarılı, ucu nemli) ve 1994 tarihli, mühürlü bir tapu devir belgesi duruyor. Belge arşiv numarası taşımıyor.',
          'Duvardaki çelik kasa aralık; içindeki evrak dağınık. Kasa açılışları ayrı bir günlükte tutulur.',
          'Ofis dış kapısı zorlanmamış. Binanın giriş kapısı diyafonla açılır; diyafon konuşmaları kaydedilir.',
          'İhbar: 20.16’da Ayvaz’ın şoförü Ali Demir 112’yi aramış. Şoför, ofise 20.12’de kartıyla girmiş.',
          'Gazeteci Nur Sezer o gün 15.30’dan itibaren ofiste Ayvaz’la röportaj yapmıştı; son görülen kişi olarak gözaltına alındı.'
        ]
      },
      {
        id: 'b5-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Adli tıp raporu',
        alanlar: [['Rapor', '25 Mart 2026'], ['Hekim', 'Dr. Gülsüm Aktaş'], ['Maktul', 'Selçuk Ayvaz, 74']],
        metin: [
          'Ölüm nedeni: Yumuşak bir cisimle ağız ve burun kapatılmasına bağlı boğulma. Koltuk yastığının kılıfında maktulün tükürüğü saptandı.',
          'Tahmini ölüm zamanı: 24 Mart, 18.15 ile 19.30 arası.',
          'Kanda ve mide içeriğinde ilaç, sakinleştirici ya da zehir bulunmadı. Maktul çay ya da başka bir içecek almamış.',
          'Masadaki karanfil sapının dokusuna göre çiçek aynı gün, öğleden önce kesilmiş; olay yerine en çok sekiz saat önce konmuştur.'
        ]
      },
      {
        id: 'b5-bariyer', grup: 'Kayıtlar', tur: 'tablo', ad: 'Ofis otopark ve ziyaretçi kaydı (24 Mart)',
        aciklama: 'Ayvaz Yapı binasının bariyer ve ziyaretçi kaydı.',
        sutunlar: ['Saat', 'Araç', 'Yön', 'Not'],
        satirlar: [
          ['14.08', '34 LMA 332', 'Giriş', 'Ziyaretçi: Leyla Ayvaz'],
          ['14.52', '34 LMA 332', 'Çıkış', '—'],
          ['15.24', '34 NSZ 126', 'Giriş', 'Ziyaretçi: Nur Sezer'],
          ['17.40', '34 NSZ 126', 'Çıkış', '—'],
          ['17.49', '34 TKB 408', 'Giriş', 'Ziyaretçi, kayıtsız (kiralık araç)'],
          ['19.21', '34 TKB 408', 'Çıkış', 'Ziyaretçi, kayıtsız'],
          ['19.28', 'Şirket aracı', 'Giriş', 'Ali Demir, şoför']
        ]
      },
      {
        id: 'b5-kasa', grup: 'Kayıtlar', tur: 'tablo', ad: 'Kasa açılış günlüğü',
        aciklama: 'Ofisin çelik kasası, kod sistemiyle açılır. Kod 01 yalnız Selçuk Ayvaz’a, kod 02 yalnız Kerim Ayvaz’a verilmiştir.',
        sutunlar: ['Saat', 'Kod', 'Sahibi', 'İşlem'],
        satirlar: [
          ['09.40', '01', 'Selçuk Ayvaz', 'Açıldı, kapandı'],
          ['19.12', '02', 'Kerim Ayvaz', 'Açıldı'],
          ['19.14', '—', '—', 'Kapak kapanmamış; yeniden kapatma kaydı yok']
        ]
      },
      {
        id: 'b5-toplanti', grup: 'Kayıtlar', tur: 'rapor', ad: 'Levent yönetim kurulu toplantı tutanağı',
        alanlar: [['Tarih', '24 Mart 2026'], ['Yer', 'Ayvaz Yapı Levent ofisi'], ['Konu', 'Banka kredi yapılandırması']],
        metin: [
          'Toplantı 14.00’te başladı, 17.20’de bitti. Katılanlar: Kerim Ayvaz (genel müdür), mali müşavir, iki yönetici.',
          'Kerim Ayvaz, bir sonraki randevusu olduğunu söyleyerek toplantıdan ilk çıkan oldu (17.20). Diğerleri birlikte yemeğe gitti; Kerim yemeğe katılmadı.',
          'Toplantıda bankanın, şirketin kredisini ana ortağın kişisel garantisi olmadan yenilemeyeceği söylendi. Şirketin ödeme gücü sınırda.'
        ]
      },
      {
        id: 'b5-telefon', grup: 'Kayıtlar', tur: 'tablo', ad: 'Telefon kayıtları (24 Mart)',
        aciklama: 'Selçuk Ayvaz, Ali Demir ve Kerim Ayvaz’ın hatları.',
        sutunlar: ['Saat', 'Arayan', 'Aranan', 'Süre'],
        satirlar: [
          ['12.58', 'Ali Demir', 'Kerim Ayvaz', '3 dk'],
          ['17.50', 'Selçuk Ayvaz', 'Ali Demir', 'kısa mesaj: “19.30 arabayı hazırla”'],
          ['20.14', 'Ali Demir', 'Kerim Ayvaz', '2 dk'],
          ['20.16', 'Ali Demir', '112', '1 dk']
        ]
      },
      {
        id: 'b5-noter', grup: 'Kayıtlar', tur: 'rapor', ad: 'Noter bildirimi: vasiyet özeti',
        alanlar: [['Tarih', '23 Mart 2026'], ['Noter', 'Beşiktaş 12. Noterliği'], ['Konu', 'Vasiyet eden Selçuk Ayvaz’ın isteğiyle bilgilendirme']],
        metin: [
          'Selçuk Ayvaz’ın 20 Mart 2026 tarihli vasiyeti: şirket hisselerinin yüzde sekseni eski eşi Leyla Ayvaz’a ve bir vakfa, kalan yüzde yirmi oğlu Kerim Ayvaz’a bırakılmıştır.',
          'Vasiyet eden istemiyle bu özet Kerim Ayvaz’a 23 Mart 2026’da elden bildirilmiş, kendisi imzalamıştır.'
        ]
      },
      {
        id: 'b5-kayit', grup: 'Kayıtlar', tur: 'tablo', ad: 'Nur Sezer’in kayıt dosyası bilgisi',
        aciklama: 'Gözaltında alınan kayıt cihazının dosya bilgisi.',
        sutunlar: ['Alan', 'Değer'],
        satirlar: [
          ['Dosya adı', 'FM_0324.wav'],
          ['Oluşturma', '24 Mart 15.38'],
          ['Son değiştirme', '24 Mart 17.26'],
          ['Süre', '108 dakika'],
          ['Not', 'Cihaz saati telefon saatiyle eşitlidir.']
        ]
      },
      {
        id: 'b5-metin', grup: 'Kayıtlar', tur: 'bulmaca', tip: 'isaretle', mod: 'metin', ad: 'Gözaltı tutanağı ile kayıtların saatleri',
        aciklama: 'İlk gözaltı tutanağı ile bariyer kaydı, kayıt dosyası ve adli tıp raporu yan yana. İlk tutanaktaki iki saat, diğer kayıtlarla tutmuyor. Yanlış iki saati işaretle.',
        metin: [
          'İLK GÖZALTI TUTANAĞI. Nur Sezer ofiste 15.30 ile 18.10 arasında bulunmuştur. İlk değerlendirmeye göre ölüm 17.30 ile 18.30 arasında gerçekleşmiştir. Şüpheli Ayvaz’ı en son gören kişidir.',
          'OTOPARK BARİYER KAYDI. Nur Sezer’in aracı otoparka 15.24’te girdi, 17.40’ta çıktı.',
          'KAYIT DOSYASI. FM_0324.wav oluşturma 15.38, son değiştirme 17.26. Son dakikada Ayvaz: “Çıkın artık, birini bekliyorum.”',
          'ADLİ TIP RAPORU. Ölüm zamanı 24 Mart’ta 18.15 ile 19.30 arasıdır.'
        ],
        hedefler: [
          { id: 'h1', paragraf: 0, kelime: '1810', t: 'İlk tutanakta Nur’un ofisten ayrılışı 18.10 yazılı; bariyer kaydı 17.40, kayıt dosyası 17.26 gösteriyor.' },
          { id: 'h2', paragraf: 0, kelime: '1730', t: 'İlk tutanak ölümü 17.30’dan başlatıyor; adli tıp raporu 18.15’ten başlatıyor.' }
        ],
        acar: ['b5-diyafon'],
        basari: 'İki saat düzeltildi: Nur ölümden önce binadan ayrılmış. Bina giriş kapısının diyafon kaydı da dosyaya geldi.'
      },
      {
        id: 'b5-diyafon', grup: 'Kayıtlar', tur: 'rapor', ad: 'Bina girişi diyafon kaydı', kilitli: true,
        alanlar: [['Sistem', 'Ayvaz Yapı bina girişi, ses kaydı'], ['Tarih', '24 Mart 2026'], ['Not', 'Sistem saati sunucu saatiyle eşitlidir']],
        metin: [
          '17.52: Ziyaretçi (erkek sesi): “Emniyetten, dosyanızla ilgili bir görüşme için geldim.”',
          '17.52: Ayvaz: “Buyurun, yukarı çıkın.” Kapı 17.53’te açıldı.',
          'Sesin sahibi tanınmadı. Kayıt kısa; ziyaretçi bir daha konuşmadı.',
          'Bu saatten sonra bina girişinde başka diyafon çağrısı yok.'
        ]
      },
      {
        id: 'b5-sirala', grup: 'Kayıtlar', tur: 'bulmaca', tip: 'sirala', ad: '24 Mart: bir günün saatleri',
        aciklama: 'Telefon dökümü, bariyer kaydı, toplantı tutanağı, kasa günlüğü ve olay tutanağı aynı günün farklı anlarını tutuyor. Hepsini sıraya diz.',
        kartlar: [
          { id: 'a', t: 'Ali, Kerim’i arıyor', alt: '12.58, telefon dökümü' },
          { id: 'b', t: 'Leyla ofis otoparkına giriyor', alt: '14.08, bariyer kaydı' },
          { id: 'c', t: 'Nur ofis otoparkına giriyor', alt: '15.24, bariyer kaydı' },
          { id: 'd', t: 'Yönetim kurulu toplantısı bitiyor, Kerim ilk çıkan', alt: '17.20, toplantı tutanağı' },
          { id: 'e', t: 'Nur otoparktan çıkıyor', alt: '17.40, bariyer kaydı' },
          { id: 'f', t: 'Kayıtsız kiralık bir araç otoparka giriyor', alt: '17.49, bariyer kaydı' },
          { id: 'g', t: 'Ayvaz, Ali’ye 19.30 mesajı yazıyor', alt: '17.50, telefon dökümü' },
          { id: 'h', t: 'Kasa 02 numaralı kodla açılıyor', alt: '19.12, kasa günlüğü' },
          { id: 'i', t: 'Aynı kiralık araç otoparktan çıkıyor', alt: '19.21, bariyer kaydı' },
          { id: 'j', t: 'Ali kartıyla ofise giriyor', alt: '20.12, olay tutanağı' }
        ],
        dogru: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'],
        acar: ['b5-kart'],
        basari: 'Çizelge tamam: Nur çıktıktan sonra kayıtsız bir araç girmiş, ölüm saatinde kasa açılmış, araç sonra çıkmış. Kiralık aracın kimin adına olduğu soruldu.'
      },
      {
        id: 'b5-kart', grup: 'Kayıtlar', tur: 'tablo', ad: 'Kerim Ayvaz’ın kart hareketleri (24 Mart)', kilitli: true,
        aciklama: 'Bankadan gelen, tek günlük kart hareketi dökümü. Kart sahibi: Kerim Ayvaz.',
        sutunlar: ['Saat', 'Yer', 'Tutar'],
        satirlar: [
          ['11.58', 'Hızlı Kiralama, Levent', '1.450,00 TL (günlük araç kiralama, plaka 34 TKB 408)'],
          ['12.46', 'Çiçek Atölyesi, Etiler', '180,00 TL (karanfil, tek dal)'],
          ['—', '—', 'Başka hareket yok.']
        ]
      },
      {
        id: 'b5-nur1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Nur Sezer (1)', kisi: 'Nur',
        satirlar: [
          { k: 'C', id: 'nu1a', t: 'O gün kayıt alamadım, cihaz bozuldu. Ayvaz’la yaptığım görüşmeden elimde hiçbir şey yok.' },
          { k: 'C', id: 'nu1b', t: 'Ayvaz’ın yanına 15.30 gibi çıktım, 17.40’ta otoparktan ayrıldım.' },
          { k: 'C', id: 'nu1c', t: 'Ben çıkarken Ayvaz canlıydı ve masasındaydı. Odada çiçek yoktu.' },
          { k: 'G', t: 'Parmaklarıyla kayıt cihazının kılıfını çeviriyor.' }
        ]
      },
      {
        id: 'b5-nur2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Nur Sezer (2)', kisi: 'Nur', kilitli: true,
        satirlar: [
          { k: 'C', id: 'nu2a', t: 'Kayıt vardı, 108 dakika. Sakladım; çünkü Ayvaz 1994’ü anlatıyor ve Vedat Karaca’nın adını söylüyor, bunu podcast finali için tutmak istedim.' },
          { k: 'C', id: 'nu2b', t: 'Çıkmadan önce Ayvaz gerginleşti: “Emniyet’ten birini bekliyorum, korunma istemiştim” dedi. Ben de çıktım.' },
          { k: 'C', id: 'nu2c', t: 'Kayıtta bir tapu belgesinden söz etti: “1994’ten kalma tek belge kasamda.” Kasanın yerini bile gösterdi.' }
        ]
      },
      {
        id: 'b5-kerim1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Kerim Ayvaz (1)', kisi: 'Kerim',
        satirlar: [
          { k: 'C', id: 'ke1a', t: 'O gün babamı hiç görmedim, Bebek’teki ofise de uğramadım. Bütün gün Levent’teydim.' },
          { k: 'C', id: 'ke1d', t: 'Yönetim kurulu toplantısı gece 20.30’a kadar sürdü, ben hiç ayrılmadım.' },
          { k: 'C', id: 'ke1b', t: 'Babamla iyi anlaşırdık. Sert adamdı ama babamdı.' },
          { k: 'G', t: 'Saatine bakıp ceketinin yakasını düzeltiyor.' }
        ]
      },
      {
        id: 'b5-kerim2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Kerim Ayvaz (2)', kisi: 'Kerim', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ke2a', t: 'Ofise gittim, doğru. Yedi sularında; babam koltuğunda yatıyordu, hareket etmiyordu. Korktum.' },
          { k: 'C', id: 'ke2b', t: 'Kasayı açıp tapu belgesini çıkardım; içinde ne olduğunu merak ettim. Belgeyi masaya bıraktım.' },
          { k: 'C', id: 'ke2c', t: 'Çiçeği ben koymadım. Kim koyduysa ben geldiğimde oradaydı.' }
        ]
      },
      {
        id: 'b5-leyla1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Leyla Ayvaz', kisi: 'Leyla',
        satirlar: [
          { k: 'C', id: 'le1a', t: 'Selçuk’u üç yıldır görmedim. Aramız avukat yoluyla yürür.' },
          { k: 'C', id: 'le1b', t: 'O akşam arkadaşım Güler’le Moda’da çay içtim, saat ona kadar.' },
          { k: 'C', id: 'le1c', t: 'Nafaka konusu kapandı, kimseye kızgın değilim.' },
          { k: 'G', t: 'Eldivenlerini avucunun içinde sıkıştırıp duruyor.' }
        ]
      },
      {
        id: 'b5-ali1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Ali Demir (1)', kisi: 'Ali',
        satirlar: [
          { k: 'C', id: 'al1a', t: 'O gün Kerim Bey’le konuşmadım; patronla ilgilenirim, oğluyla işim olmaz.' },
          { k: 'C', id: 'al1b', t: 'Akşam 19.30’da geldim, yukarı çıkıp kapıyı çaldım, açılmadı. Bekledim. Sonra kartımla girdim, cesedi görünce 112’yi aradım.' },
          { k: 'G', t: 'Araba anahtarını avucunda çeviriyor.' }
        ]
      },
      {
        id: 'b5-ali2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Ali Demir (2)', kisi: 'Ali', kilitli: true,
        satirlar: [
          { k: 'C', id: 'al2a', t: 'Konuştum. Kerim Bey öğlen aradı: “Babam bu akşam kimi bekliyor?” Ben de “Emniyet’ten birini bekliyor, korunma istemişti” dedim. Bin lira verdi.' },
          { k: 'C', id: 'al2b', t: 'Ölünce korktum, söylemedim. Ama ben bir şey olacağını bilmiyordum.' },
          { k: 'C', id: 'al2c', t: 'Kapının önünde kırk dakika durdum, girmeye cesaret edemedim. İçeriden ses gelmiyordu.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'b5-c1', ifade: 'ke1a', kanit: 'b5-kasa', satir: 'r1', acar: ['b5-kerim2'], sonuc: 'Kerim o gün Bebek’teki ofise uğramadığını söylemişti; kasa günlüğüne göre 19.12’de yalnız ona verilmiş olan 02 numaralı kodla kasa açılmış. Kerim yeniden ifade verdi.' },
      { id: 'b5-c2', ifade: 'ke1d', kanit: 'b5-toplanti', satir: ['m0', 'm1'], acar: [], sonuc: 'Kerim toplantının 20.30’a kadar sürdüğünü ve hiç ayrılmadığını söylemişti; tutanağa göre toplantı 17.20’de bitmiş, Kerim ilk çıkan olmuş, yemeğe de katılmamış.' },
      { id: 'b5-c3', ifade: 'nu1a', kanit: 'b5-kayit', satir: ['r0', 'r1', 'r3'], acar: ['b5-nur2'], sonuc: 'Nur o gün kayıt alamadığını söylemişti; cihazda 15.38’de başlayan 108 dakikalık bir kayıt dosyası var. Nur yeniden ifade verdi.' },
      { id: 'b5-c4', ifade: 'al1a', kanit: 'b5-telefon', satir: ['r0', 'r2'], acar: ['b5-ali2'], sonuc: 'Ali o gün Kerim’le konuşmadığını söylemişti; telefon dökümüne göre 12.58’de ve 20.14’te Kerim’i aramış. Ali yeniden ifade verdi.' },
      { id: 'b5-c5', ifade: 'le1a', kanit: 'b5-bariyer', satir: ['r0', 'r1'], acar: [], sonuc: 'Leyla Selçuk’u üç yıldır görmediğini söylemişti; bariyer kaydına göre 14.08’de ziyaretçi olarak otoparka girmiş, 14.52’de çıkmış.' }
    ],
    rapor: {
      sorular: [
        {
          id: 'katil', soru: 'Selçuk Ayvaz’ı kim öldürdü?',
          secenekler: [
            { id: 'nur', t: 'Nur Sezer' },
            { id: 'kerim', t: 'Kerim Ayvaz' },
            { id: 'ali', t: 'Ali Demir' },
            { id: 'leyla', t: 'Leyla Ayvaz' },
            { id: 'karanfil', t: 'Karanfil; Kristal Pasajı dosyasının gerçek sahibi bu cinayeti de işledi' }
          ],
          dogru: 'kerim',
          ret: 'Savcı: “Kimin ölüm saatinde binada olduğunu, kimin kasaya eriştiğini sormadan hüküm kuramam. Gözaltındaki kadın o saatte neredeydi?”'
        },
        {
          id: 'yontem', soru: 'Ayvaz nasıl öldürüldü ve sahne nasıl kuruldu?',
          secenekler: [
            { id: 'taklit', t: 'Yastıkla boğuldu; taze karanfil ve kasadaki belge, Karanfil cinayetlerini taklit etmek için masaya bırakıldı.' },
            { id: 'cay', t: 'Çayla yatıştırıldıktan sonra boğuldu; karanfil ve belge Karanfil’in gerçek imzasıydı.' },
            { id: 'kalp', t: 'Kasadaki belgeyle sıkıştırılırken kalbi durdu; karanfil sonradan yerleştirildi, ortada suç yok.' },
            { id: 'gercek', t: 'Yastıkla boğuldu; karanfil ve belge ofise Karanfil’in kendisi tarafından getirilmişti.' }
          ],
          dogru: 'taklit',
          ret: 'Savcı: “Önceki ölümde ilaç, çay, kurutulmuş çiçek ve arşiv dosyası vardı. Bu sahnede bunlardan hangisi eksik, hangisi farklı?”'
        },
        {
          id: 'neden', soru: 'Neden?',
          secenekler: [
            { id: 'miras', t: 'Batmak üzere olan şirketi ve payını kurtarmak için; vasiyet bunu elinden alıyordu.' },
            { id: 'nafaka', t: 'Kesilen nafaka ve boşanma anlaşmazlığı yüzünden birikmiş bir öfke.' },
            { id: 'kayit', t: '1994’ü anlatan röportajın yayımlanıp ortaklığını ele vermesinden korktuğu için.' },
            { id: 'borc', t: 'Şoförün tefeciye olan borcunun ödenmesi için aldığı karşılık.' }
          ],
          dogru: 'miras',
          ret: 'Savcı: “Bu cinayetten kim kazanıyor, kim kaybediyor? Noter bildirimi ile toplantı tutanağına bakın.”'
        }
      ],
      kanit: {
        anahtar: ['b5-kasa', 'b5-kart', 'b5-toplanti', 'b5-diyafon', 'b5-kerim2', 'b5-ali2', 'b5-telefon', 'b5-bariyer', 'b5-otopsi', 'b5-noter', 'b5-nur2', 'b5-kayit'],
        agirlar: ['b5-kart', 'b5-diyafon', 'b5-ali2', 'b5-kasa', 'b5-toplanti', 'b5-kayit', 'b5-telefon', 'b5-bariyer'],
        agir: 2
      },
      ekSorular: [
        {
          soru: 'Katil babasının kapısını nasıl açtırdı?',
          secenekler: [
            { id: 'emniyet', t: 'Diyafondan “Emniyetten” diyerek; babasının korunma isteğini şoförden öğrenmişti.' },
            { id: 'anahtar', t: 'Yedek anahtarıyla; babası onu hiç beklemiyordu.' },
            { id: 'nur', t: 'Nur Sezer’le aynı anda gelip onun adıyla.' },
            { id: 'arka', t: 'Arka merdivenden; diyafon hiç çalmadı.' }
          ],
          dogru: 'emniyet'
        },
        {
          soru: 'Bu cinayet, Karanfil’in gerçek işlerinden hangi iki özellikle ayrılıyor?',
          secenekler: [
            { id: 'taze', t: 'Çiçek kurutulmuş değil taze; belge arşivden değil ofisin kasasından.' },
            { id: 'cay', t: 'Maktul çay içmiş ve uyutulmuş; belge arşivden çıkmış.' },
            { id: 'not', t: 'Masada daktilo notu var; dosya numarası yok.' },
            { id: 'kuru', t: 'Çiçek kurutulmuş ama sapsız; belge fotokopi.' }
          ],
          dogru: 'taze'
        },
        {
          soru: 'Nur’un kayıt dosyası onu neden aklıyor?',
          secenekler: [
            { id: 'saat', t: 'Kayıt 17.26’da bitiyor, o 17.40’ta çıkıyor; ölüm 18.15’ten sonra.' },
            { id: 'icerik', t: 'Kayıtta Ayvaz’ın katilini adıyla söylemesi var.' },
            { id: 'ses', t: 'Kayıtta Nur’un sesi ölüm saatinde de duyuluyor.' },
            { id: 'dosya', t: 'Kayıt dosyasının silinmiş olması, onu şüphesiz kılıyor.' }
          ],
          dogru: 'saat'
        }
      ]
    },
    itiraf: [
      'Dosya kapandı: Selçuk Ayvaz’ı Karanfil öldürmedi. Oğlu Kerim Ayvaz (41), babasının binasına diyafondan “Emniyetten, dosyanızla ilgili” diyerek girdi, onu bir koltuk yastığıyla boğdu ve sahneyi, gazetelerin “Karanfil” dediği cinayetlere benzetti.',
      'Karanfili öğleden önce Etiler’de bir çiçekçiden kendi kartıyla almıştı; kurutulmuş değil, taze. Tapu belgesini babasının kasasından, kendi koduyla çıkardı; arşivden değil. Şirket batmak üzereydi; babası vasiyetle hisselerin yüzde sekseninden oğlunu çıkarmıştı. Kerim kasayı açtığını inkâr etmedi, çiçeği koymayı kabul etmedi; avukatı sessiz kaldı.',
      'Şoför Ali Demir (45), “Ayvaz Bey Emniyet’ten birini bekliyor” sözünü bin lira karşılığı Kerim’e vermişti; işten çıkarıldı. Leyla Ayvaz (66), eski eşine nafaka için gittiğini saklamıştı. Nur Sezer (46) serbest bırakıldı; 108 dakikalık kaydın tamamını savcılığa verdi.',
      'Kaydın son dakikasında Ayvaz şöyle diyordu: “Emniyet’ten birini bekliyorum.” Gerçek emniyet gelmedi. Gelen oğluydu.',
      'Akşam masanda daktiloyla yazılmış bir kâğıt vardı: “Ayvaz benim degildi. Ama dosyası dogruydu.”'
    ]
  });

  // ---- sorgu profilleri ----
  var B5 = {
    kasa: ['kasa', 'kod', 'tapu belgesi', 'belge', '1994 tapu'],
    cicek: ['cicek', 'karanfil', 'cicekci', 'etiler', 'taze'],
    diyafon: ['diyafon', 'emniyetten', 'polis', 'zil', 'kapiyi ac'],
    arac: ['arac', 'kiralik', 'plaka', 'otopark', 'bariyer', 'araba'],
    kayit: ['kayit', 'podcast', 'wav', 'cihaz', 'roportaj', 'dosya'],
    toplanti: ['toplanti', 'levent', 'yonetim kurulu', 'musavir'],
    miras: ['miras', 'vasiyet', 'noter', 'hisse', 'sirket', 'kredi', 'borc', 'nafaka', 'batma'],
    telefon: ['telefon', 'aradi', 'arama', 'mesaj', 'konustu'],
    ayvaz: ['ayvaz', 'selcuk', 'baban', 'babam', 'kocan'],
    kerim: ['kerim', 'oglu', 'oglun'],
    leyla: ['leyla', 'eski es', 'karisi'],
    ali: ['ali', 'sofor', 'demir'],
    nur: ['nur', 'gazeteci', 'sezer'],
    yangin: ['kristal', '1994', 'pasaj', 'yangin', 'vedat'],
    karanfil: ['taklit', 'gazeteler', 'karanfil cinayet', 'seri', 'katil karanfil'],
    olum: ['yastik', 'bogul', 'olum', 'ceset', 'buldun', 'buldu']
  };
  var B5_KONU = 'o akşam, kasa, çiçek, diyafon, araç, kayıt, toplantı, miras, telefon';
  var SERBEST5 = ['Bunu bilmiyorum.', 'O konuda söyleyeceğim bir şey yok.', 'Anlamadım. Başka türlü sorar mısınız?'];

  S.ornekEkle('ana-05', {
    _: [
      { baslik: '24 Mart', sorular: ['O gün Ayvaz’ı en son ne zaman gördün?', 'Ayvaz’ın düşmanı var mıydı?', { q: 'Bu kiralık araç kimin?', gerek: { belge: 'b5-sirala' } }] },
      { baslik: 'Sahne', sorular: ['Masadaki çiçeği kim bırakmış olabilir?', 'Tapu belgesi nereden gelmiş olabilir?', { q: 'Kasayı kim açmış?', gerek: { belge: 'b5-kasa' } }] }
    ],
    nur: [{ baslik: 'Nur', sorular: ['Ayvaz’la ne konuştunuz?', 'Gözaltına neden alındın?', { q: 'Bu saatler seninle uyuşuyor mu?', gerek: { belge: 'b5-bariyer' } }] }],
    'ana5-kerim': [{ baslik: 'Kerim', sorular: ['Babanla son ne zaman konuştun?', 'Şirketin durumu nasıl?', { q: 'Kasanın kodu kimde?', gerek: { belge: 'b5-kasa' } }] }],
    'ana5-sofor': [{ baslik: 'Ali', sorular: ['Ayvaz Bey seni ne zaman aradı?', 'Kapıda ne kadar bekledin?', { q: 'Kerim Bey’i ne zaman aradın?', gerek: { belge: 'b5-telefon' } }] }],
    'ana5-leyla': [{ baslik: 'Leyla', sorular: ['Selçuk’la son ne konuştunuz?', 'Nafaka konusu nasıldı?', { q: 'Ofise neden gittin?', gerek: { belge: 'b5-bariyer' } }] }]
  });

  S.ekle('ana-05/nur', {
    ad: 'Nur', konuAdlari: B5_KONU, serbest: SERBEST5,
    agirlar: ['b5-kayit', 'b5-bariyer', 'b5-nur2', 'b5-otopsi'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Nur Sezer. Kırk altı yaşındayım. Podcast yapıyorum, “Faili Meçhul”. Dün Ayvaz’la röportaj yapmaya gittim.' },
      { id: 'aksam', k: k(K.aksam, ['24 mart', 'dun', 'ofiste']), ifade: { id: 'nu1b', t: 'Ayvaz’ın yanına 15.30 gibi çıktım, 17.40’ta otoparktan ayrıldım.' }, c: 'Ayvaz’ın yanına 15.30 gibi çıktım. 17.40’ta otoparktan ayrıldım. Sonra stüdyoya gittim.' },
      {
        id: 'kayit', w: 2, k: B5.kayit, ifade: function (x) { return (x.goster('b5-kayit') || x.celiski('b5-c3')) ? null : { id: 'nu1a', t: 'O gün kayıt alamadım, cihaz bozuldu.' }; },
        c: function (x) {
          if (x.goster('b5-kayit') || x.celiski('b5-c3')) return 'Kayıt vardı, 108 dakika. Sakladım; çünkü Ayvaz 1994’ü anlatıyor ve Vedat Karaca’nın adını söylüyor; podcast finali için tutmak istedim. [Gözlem: Çenesini sıkıyor.]';
          return 'O gün kayıt alamadım, cihaz bozuldu. Ayvaz’la yaptığım görüşmeden elimde hiçbir şey yok.';
        }
      },
      { id: 'cicek', w: 1.4, k: B5.cicek, ifade: { id: 'nu1c', t: 'Ben çıkarken Ayvaz canlıydı; odada çiçek yoktu.' }, c: 'Ben çıkarken masada çiçek yoktu. Ayvaz canlıydı, masasındaydı. Hepsi bu.' },
      { id: 'diyafon', w: 1.4, k: B5.diyafon, c: function (x) { return x.goster('b5-diyafon') ? 'Ben çıkarken kimse gelmedi. Sonradan “Emniyetten” diyen biri girmiş demek. Ayvaz’ın beklediği buydu.' : 'Çıkışta bina girişinde kimseyle karşılaşmadım.'; } },
      { id: 'ayvaz', w: 1.4, k: B5.ayvaz, c: function (x) { return x.celiski('b5-c3') ? 'Ayvaz Kristal Pasajı’nı anlatmaya başladı. Vedat Karaca’nın tapusundan, bir bekçiden söz etti. Bir an sustu, “Emniyet’ten biri gelecek” dedi.' : 'Ayvaz sert, kendinden emin bir adamdı. Pasajı sorunca gözleri değişti.'; } },
      { id: 'kasa', k: B5.kasa, c: function (x) { return x.celiski('b5-c3') ? 'Kayıtta “1994’ten kalma tek belge kasamda” diyor. Kasanın yerini gösterdi, ama kodu söylemedi.' : 'Kasa mı? Bir çelik kasa gördüm, duvarda. İçini bilmem.'; } },
      { id: 'kerim', w: 1.4, k: B5.kerim, c: 'Kerim Ayvaz’ı görmedim; yalnız adını duydum. Babasıyla arası kötüymüş, o kadar.' },
      { id: 'leyla', w: 1.4, k: B5.leyla, c: 'Leyla Ayvaz’ı tanımam. Ayvaz “eski eşim” demişti, bir şey demedi.' },
      { id: 'ali', w: 1.4, k: B5.ali, c: 'Şoförü kapıda gördüm, sigara içiyordu. Selam verdi.' },
      { id: 'yangin', k: B5.yangin, c: 'Kristal Pasajı yangını. Haldun Sezer’in kızı olarak o dosyadan korkmam. Ayvaz benim programıma katılsın diye bir ay uğraştım.' },
      { id: 'arac', k: B5.arac, c: 'Arabamı misafir otoparkına park ettim, 15.24’te. 17.40’ta çıktım. Bariyer kaydı tutar.' },
      { id: 'miras', k: B5.miras, c: 'Şirketi, mirası bilmem. Onlar benim işim değil.' },
      { id: 'karanfil', k: B5.karanfil, c: 'Logomdaki karanfil babamın panosundan, yedi yaşımdaki resimden. Karanfil gazetelerin işi; benimle ilgisi yok.' },
      { id: 'olum', k: B5.olum, c: 'Sabah öğrendim, polis eve geldi. Ayvaz ölmüş. Ben çıktığımda sağdı.' },
      { id: 'polis', k: ['polise guven', 'gozalti', 'polis neden'], c: 'Gözaltına alındım çünkü son gören bendim, diyorlar. Polise güvenmemem için bir neden daha.' },
      { id: 'sence', w: 0.9, k: K.sence, c: function (x) { return x.goster('b5-diyafon') || x.celiski('b5-c3') ? 'Ayvaz “Emniyet’ten birini bekliyorum” dedi; “Emniyetten” diyerek girenin onu tanıyan, beklediğini bilen biri olması gerek.' : 'Kimin ne kazandığına bakın. Ayvaz’ın çok düşmanı vardı.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Kayıt cihazımı sakladığım için suçlu olmam.' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Kaydı sakladım. Başka bir şey saklamadım.' : 'Yalan söylemiyorum.'; } }
    ],
    devam: { aksam: true, kayit: true, ayvaz: true },
    belge: {
      'b5-kayit': 'Dosya bilgisi... [Gözlem: Kâğıdı yavaşça masaya bırakıyor.] Evet, kayıt vardı.',
      'b5-bariyer': 'Bariyer kaydı benim saatlerimi tutuyor.',
      'b5-otopsi': 'Ölüm 18.15’ten sonra. Ben 17.40’ta çıkmıştım.',
      'b5-diyafon': '“Emniyetten”... [Gözlem: Gözlerini kapatıyor.] Erkek sesi.',
      _: 'Bu belgeyi daha önce görmedim.'
    }
  });

  S.ekle('ana-05/ana5-kerim', {
    ad: 'Kerim', konuAdlari: B5_KONU, serbest: SERBEST5,
    agirlar: ['b5-kasa', 'b5-kart', 'b5-toplanti', 'b5-diyafon', 'b5-ali2'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Kerim Ayvaz. Kırk bir yaşındayım. Ayvaz Yapı’nın genel müdürüyüm, Selçuk Ayvaz’ın oğlu.' },
      {
        id: 'aksam', k: k(K.aksam, ['24 mart', 'dun', 'ofise']), ifade: function (x) { return (x.goster('b5-kasa') || x.celiski('b5-c1')) ? null : { id: 'ke1a', t: 'O gün Bebek’teki ofise uğramadım.' }; },
        c: function (x) {
          if (x.goster('b5-kasa') || x.celiski('b5-c1')) return 'Ofise gittim, doğru. Yedi sularında; babam koltuğunda yatıyordu, hareket etmiyordu. Korktum. [Gözlem: Boynunu ovuşturuyor.]';
          return 'O gün babamı hiç görmedim, Bebek’teki ofise de uğramadım. Bütün gün Levent’teydim.';
        }
      },
      {
        id: 'toplanti', w: 2, k: B5.toplanti, ifade: function (x) { return (x.goster('b5-toplanti') || x.celiski('b5-c2')) ? null : { id: 'ke1d', t: 'Toplantı 20.30’a kadar sürdü; ben hiç ayrılmadım.' }; },
        c: function (x) {
          if (x.goster('b5-toplanti') || x.celiski('b5-c2')) return 'Toplantı erken bitti, 17.20’de. Çıktım, evet; bir randevum vardı. Nereye gittiğimi söylemeyeceğim. [Gözlem: Saatine bakıyor.]';
          return 'Yönetim kurulu toplantısı gece 20.30’a kadar sürdü, ben hiç ayrılmadım.';
        }
      },
      { id: 'kasa', w: 1.6, k: B5.kasa, c: function (x) { return (x.goster('b5-kasa') || x.celiski('b5-c1')) ? 'Kod bende, doğru; kasayı açtım. Babamı koltukta görünce paniğe kapıldım, belgeyi çıkarıp masaya bıraktım. Başka bir şey yapmadım.' : 'Kasanın kodunu bilirim; ama o gün açmadım.'; } },
      { id: 'cicek', w: 1.6, k: B5.cicek, c: function (x) { return x.goster('b5-kart') ? 'Çiçek... kartımla alınmış, evet. [Gözlem: Gözlerini kaçırıyor.] Tesadüf. Ben koymadım.' : 'Çiçek mi? Karanfil gazete haberi, bildiğim bu.'; } },
      { id: 'arac', w: 1.4, k: B5.arac, c: function (x) { return x.goster('b5-kart') ? 'Araç kiraladım, doğru. Benim arabam her yerde tanınır; babamla görüşeceğim, dikkat çekmek istemedim.' : 'Kiralık araç mı? Hayır, ben kendi arabamı kullanırım.'; } },
      { id: 'diyafon', w: 1.4, k: B5.diyafon, c: function (x) { return x.goster('b5-diyafon') ? 'Diyafon kaydı... Ses benim değil. Ses kaydını dinlettirin, farklı olduğunu görürsünüz.' : 'Diyafon mu? Babam kimseyi içeri almazdı.'; } },
      { id: 'miras', w: 1.4, k: B5.miras, ifade: { id: 'ke1b', t: 'Babamla iyi anlaşırdık. Sert adamdı ama babamdı.' }, c: function (x) { return x.goster('b5-noter') ? 'Vasiyetin özetini babam tebliğ ettirdi. Yüzde yirmi. Kızgınım, evet; ama bu bir cinayet nedeni değil.' : 'Şirket zor durumda, biliyorum. Miras konuşulacak bir şey değil.'; } },
      { id: 'telefon', k: B5.telefon, c: function (x) { return x.celiski('b5-c4') ? 'Ali öğlen aradı, evet; babamla ilgili sorduğumda, bir şey sezdiğini söyledi. Başka bir şey bilmiyorum.' : 'O gün kimseyle konuşmadım; toplantı tutanağına bakın.'; } },
      { id: 'ayvaz', w: 1.4, k: B5.ayvaz, c: 'Babamla iyi anlaşırdık. Sert adamdı, ama babamdı.' },
      { id: 'nur', w: 1.4, k: B5.nur, c: 'Gazeteci kızı bilmem. Röportaja gelmiş, duydum. Babam gazetecilerden hoşlanmazdı.' },
      { id: 'leyla', w: 1.4, k: B5.leyla, c: 'Leyla Hanım babamın eski eşi. Aramız mesafeli, nafaka konusu var.' },
      { id: 'ali', w: 1.4, k: B5.ali, c: 'Ali Babamın şoförü, on beş yıldır. Güvenilir adamdır.' },
      { id: 'yangin', k: B5.yangin, c: 'Kristal Pasajı’nı babam yalnız “kötü bir anı” diye anlatırdı. Ayrıntıyı bilmem.' },
      { id: 'karanfil', k: B5.karanfil, c: 'Karanfil haberlerini herkes gibi gazeteden okudum. Babamın da o listede olmasını tuhaf buldum.' },
      { id: 'olum', k: B5.olum, c: function (x) { return x.celiski('b5-c1') ? 'Yedi sularında girdim; babam koltukta yatıyordu, ölü... sanki. [Gözlem: Gözlerini kapatıyor.] Hiçbir şeye dokunmadım, kasa dışında.' : 'Ali aradı; geldim. Babam yerdeydi. Cesedin başında beklemek bana düştü.'; } },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Kristal Pasajı’ndan kalan biri olabilir. Karanfil neyse, odur.' },
      {
        id: 'katil', k: k(K.katil, ['sen mi bogdun', 'sen mi oldurdun', 'sen yaptin']), c: function (x) {
          return itiraf(x, 3, [
            'Ben babamı öldürmedim. Ofise gittim, evet; ama o saate kadar... [Gözlem: Gözlerini tavana dikiyor.]',
            'Şirket batıyordu. Babam vasiyette beni dışarıda bırakmıştı. Yüzde yirmi, borcu bile karşılamaz. Onu bu kadar... [Gözlem: Sesi çatallanıyor.]',
            'Diyafondan “Emniyet’ten” dedim, çünkü beklediğini biliyordum. Yastığı ben aldım. Karanfil ve tapu, gazetelerden fikir verdi. [Gözlem: Başını öne eğiyor.]'
          ], 'Beni mi suçluyorsunuz? Avukatım gelmeden konuşmam.');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Ofise gittiğimi saklamıştım. Başka bir şey saklamadım.' : 'Yalan söylemiyorum.'; } }
    ],
    devam: { aksam: true, toplanti: true, katil: true },
    belge: {
      'b5-kasa': 'Kod benim. [Gözlem: Kâğıdı itiyor.] Evet, kasayı açtım.',
      'b5-toplanti': 'Toplantı erken bitmişti. Doğru.',
      'b5-kart': 'Kart hareketleri... [Gözlem: Uzun süre sessiz.] Banka bunu nasıl verdi?',
      'b5-diyafon': 'Kayıttaki ses benim değil.',
      'b5-ali2': 'Ali konuşmuş demek. [Gözlem: Gözlerini kısıyor.]',
      'b5-noter': 'Vasiyet özetini bilirdim, evet. Yüzde yirmi...',
      _: 'Bununla ilgim yok.'
    }
  });

  S.ekle('ana-05/ana5-sofor', {
    ad: 'Ali', konuAdlari: B5_KONU, serbest: SERBEST5,
    agirlar: ['b5-telefon', 'b5-ali2', 'b5-kasa', 'b5-bariyer'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Ali Demir. Kırk beş yaşındayım. On beş yıldır Ayvaz Bey’in şoförüyüm.' },
      { id: 'aksam', k: k(K.aksam, ['24 mart', 'dun', 'kapida']), ifade: { id: 'al1b', t: 'Akşam 19.30’da geldim; kapıyı çaldım, açılmadı; bekledim; sonra girip cesedi gördüm.' }, c: 'Akşam 19.30’da geldim, yukarı çıkıp kapıyı çaldım, açılmadı. Bekledim. Sonra kartımla girdim, cesedi görünce 112’yi aradım.' },
      {
        id: 'telefon', w: 2, k: B5.telefon, ifade: function (x) { return (x.goster('b5-telefon') || x.celiski('b5-c4')) ? null : { id: 'al1a', t: 'O gün Kerim Bey’le konuşmadım.' }; },
        c: function (x) {
          if (x.goster('b5-telefon') || x.celiski('b5-c4')) return 'Konuştum. Kerim Bey öğlen aradı: “Babam bu akşam kimi bekliyor?” Ben de “Emniyet’ten birini bekliyor, korunma istemişti” dedim. Bin lira verdi. [Gözlem: Araba anahtarını sıkıyor.]';
          return 'O gün Kerim Bey’le konuşmadım. Patronla ilgilenirim, oğluyla işim olmaz.';
        }
      },
      { id: 'bekleme', w: 1.6, k: ['bekledin', 'bekledim', 'kac dakika', 'neden girmedin', 'kirk dakika', 'kapida'], c: function (x) { return (x.celiski('b5-c4') || x.goster('b5-ali2')) ? 'Kapının önünde kırk dakika durdum. Girmeye cesaret edemedim; içeriden ses gelmiyordu. Zaten aklımda Kerim Bey’in sorusu vardı.' : 'Patron 19.30 dedi, ben geldim; saat 20.10’a kadar bekledim. Kapıyı bir iki çaldım.'; } },
      { id: 'sofor', k: ['sofor', 'sabah', 'gunluk', 'program', 'is'], c: 'Ayvaz Bey sabah dokuzda ofise gelir, öğleden sonra eve giderdi. O gün Levent’e değil, Bebek’te kaldı.' },
      { id: 'arac', w: 1.4, k: B5.arac, c: function (x) { return x.goster('b5-bariyer') ? 'Bariyer kaydı benim aracımı 19.28’de yazmış. Doğru. O arada başka bir araç, kayıtsız biri yok mu çıkmış?' : 'Şirket aracım otoparkta durur. Bir de misafir otoparkı var.'; } },
      { id: 'ayvaz', w: 1.4, k: B5.ayvaz, c: function (x) { return (x.celiski('b5-c4') || x.goster('b5-ali2')) ? 'Ayvaz Bey sert ama adil bir patrondu. Son zamanlar tedirgindi; “Emniyet’ten biri gelecek” derdi.' : 'Ayvaz Bey sert ama adil bir patrondu. Son zamanlar tedirgindi, kimseyle konuşmak istemezdi.'; } },
      { id: 'kerim', w: 1.4, k: B5.kerim, c: function (x) { return x.celiski('b5-c4') ? 'Kerim Bey babasına kızgındı; şirket batıyordu. Bana “Babam ne yapıyor?” diye sorardı sık sık.' : 'Kerim Bey babasının oğludur; ikisi pek konuşmazdı.'; } },
      { id: 'leyla', w: 1.4, k: B5.leyla, c: 'Leyla Hanım dün öğleden sonra ofise geldi, görünce ben şaşırdım. Çıkarken ağlıyordu.' },
      { id: 'nur', w: 1.4, k: B5.nur, c: 'Gazeteci kadın bir buçuk saatten fazla kaldı. Çıkarken çok sinirliydi.' },
      { id: 'kasa', k: B5.kasa, c: 'Kasanın kodunu yalnız Ayvaz Bey ve Kerim Bey bilir. Ben bilmem.' },
      { id: 'cicek', k: B5.cicek, c: 'Ayvaz Bey çiçekten nefret ederdi. Odada çiçek görünce şaşırdım.' },
      { id: 'diyafon', k: B5.diyafon, c: function (x) { return (x.celiski('b5-c4') || x.goster('b5-ali2') || x.goster('b5-diyafon')) ? 'Diyafondan “Emniyet” dese patron açardı; Emniyet’ten korunma istemişti çünkü.' : 'Diyafonu patron açar, ben açmam.'; } },
      { id: 'yangin', k: B5.yangin, c: 'Kristal Pasajı’nı bilmem. Ben o yıllarda genç bir çocuktum.' },
      { id: 'miras', k: B5.miras, c: 'Vasiyeti bilmem. Şirketin borcu varmış, bunu duydum.' },
      { id: 'olum', k: B5.olum, c: 'Yerde, koltuğun yanında yatıyordu. Yüzü... bir daha anlatmak istemem.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Bana sormayın Komiserim. Patronun kimseyle işi yoktu, ben bilmem.' },
      { id: 'katil', k: K.katil, c: function (x) { return x.agir() >= 3 ? 'Ben patrona zarar vermem. Yalnızca Kerim Bey’e söylediğim şeyi saklamıştım; bin lira için. Utanıyorum. [Gözlem: Başını eğiyor.]' : 'Ben mi? On beş yıllık adamım.'; } },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Kerim Bey’le konuştuğumu saklamıştım. Başka bir şey saklamadım.' : 'Yalan söylemem.'; } }
    ],
    devam: { aksam: true, telefon: true, bekleme: 'Daha fazlasını bilmiyorum.' },
    belge: {
      'b5-telefon': 'Telefon dökümü... [Gözlem: Başını öne eğiyor.] Doğru, aramışım.',
      'b5-bariyer': 'Bariyer benim 19.28’imi yazmış.',
      'b5-kasa': 'Kasayı Kerim Bey’in açtığını bilmiyordum.',
      'b5-ali2': 'Benim sözlerim. Başka bir şey söylemedim.',
      _: 'Bu belgeyi bilmiyorum.'
    }
  });

  S.ekle('ana-05/ana5-leyla', {
    ad: 'Leyla', konuAdlari: B5_KONU, serbest: SERBEST5,
    agirlar: ['b5-bariyer', 'b5-noter', 'b5-otopsi', 'b5-toplanti'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Leyla Ayvaz. Altmış altı yaşındayım. Selçuk’un eski eşiyim; on yıl önce boşandık.' },
      { id: 'aksam', k: k(K.aksam, ['24 mart', 'dun', 'moda']), ifade: { id: 'le1b', t: 'O akşam arkadaşım Güler’le Moda’da çay içtim, saat ona kadar.' }, c: 'O akşam arkadaşım Güler’le Moda’da bir kafede çay içtim; saat ona kadar. Garson de gördü.' },
      {
        id: 'ayvaz', w: 1.6, k: k(B5.ayvaz, ['gorus', 'son gor', 'ofise gittin']), ifade: function (x) { return (x.goster('b5-bariyer') || x.celiski('b5-c5')) ? null : { id: 'le1a', t: 'Selçuk’u üç yıldır görmedim.' }; },
        c: function (x) {
          if (x.goster('b5-bariyer') || x.celiski('b5-c5')) return 'Gittim, öğleden sonra ikide. Nafakamı kesmişti; avukat yoluyla çözemedik, yüz yüze konuşmak istedim. Kavga ettik. Yarım saat sonra çıktım. [Gözlem: Eldivenlerini sıkıyor.]';
          return 'Selçuk’u üç yıldır görmedim. Aramız avukat yoluyla yürür.';
        }
      },
      { id: 'miras', w: 1.6, k: B5.miras, ifade: { id: 'le1c', t: 'Nafaka konusu kapandı; kimseye kızgın değilim.' }, c: function (x) { return x.goster('b5-noter') ? 'Vasiyeti duydum. Hissenin çoğunu bana bırakmış. Şaşırdım; ona kızgındım, o beni hâlâ düşünüyormuş.' : 'Nafaka konusu kapandı, kimseye kızgın değilim. Selçuk’un parası beni ilgilendirmez.'; } },
      { id: 'kavga', k: ['kavga', 'tartis', 'bagir', 'yarim saat', 'ne konustunuz'], c: function (x) { return (x.goster('b5-bariyer') || x.celiski('b5-c5')) ? 'Nafaka, geçmiş, oğlumuz. “Kerim’i dışarıda bırakacağım” dedi. İnanmadım. Sonra bu vasiyet çıktı.' : 'Kimle kavga? Selçuk’la hiç görüşmedim.'; } },
      { id: 'kerim', w: 1.4, k: B5.kerim, c: 'Kerim benim de oğlum. Babasına çok benzer; sabırsız, hırslı. Şirketin batmasından çok korkuyordu.' },
      { id: 'ali', w: 1.4, k: B5.ali, c: 'Ali, Selçuk’un şoförü. İyi adamdır, çok konuşmaz.' },
      { id: 'nur', w: 1.4, k: B5.nur, c: 'Gazeteci kızı bilmem. Selçuk gazetecilerden hoşlanmazdı, o kadar.' },
      { id: 'arac', k: B5.arac, c: 'Arabamla gittim, misafir otoparkına park ettim. Bariyer kaydeder.' },
      { id: 'kasa', k: B5.kasa, c: 'Kasayı bilirim; evlilikte beraber aldık. Kodunu bilmem, değiştirmişti.' },
      { id: 'cicek', k: B5.cicek, c: 'Selçuk çiçekten nefret ederdi. Düğünümüzde bile bir demet bile istemedi.' },
      { id: 'yangin', k: B5.yangin, c: 'Kristal Pasajı’nı bir kez söyledi, uykusunda: “Yanmasını istemedim.” Ben anlamadım.' },
      { id: 'diyafon', k: B5.diyafon, c: 'Diyafon mu? Selçuk kimseyi içeri almazdı; benim gittiğim gün bile ben bekledim.' },
      { id: 'olum', k: B5.olum, c: 'Ölüm haberini polis verdi. Ağlayamadım. Garip.' },
      { id: 'telefon', k: B5.telefon, c: 'Selçuk’la telefonda konuşmuyorduk. Mesajlarım bile cevaplanmazdı.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Kerim’in sorunu var, biliyorum; ama oğlumun babasını öldüreceğine inanmak istemem.' },
      { id: 'katil', k: K.katil, c: function (x) { return x.agir() >= 3 ? 'Ben ona zarar vermem. Gittim, kavga ettim; ama yarım saat sonra çıktım. [Gözlem: Başını iki yana sallıyor.]' : 'Ben mi? Selçuk’u kırk yıl çekmişim; öldürmeye kıyamazdım.'; } },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Gittiğimi saklamıştım. Başka bir şey saklamadım.' : 'Yalan söylemem.'; } }
    ],
    devam: { aksam: true, ayvaz: true, kavga: 'Başka bir şey söylemeyeceğim.' },
    belge: {
      'b5-bariyer': 'Bariyer benim saatlerimi yazmış. [Gözlem: Parmağını satıra koyuyor.] Evet, gittim.',
      'b5-noter': 'Vasiyet... [Gözlem: Gözlerini siliyor.] Hâlâ beni düşünmüş.',
      'b5-otopsi': 'Ölüm akşam saatlerinde. Ben o saatte Moda’daydım.',
      'b5-toplanti': 'Kerim toplantıdan erken çıkmış. Bilmiyordum.',
      _: 'Bu belgeyi bilmiyorum.'
    }
  });
})();
