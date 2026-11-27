/* Dosya: hafiza. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'hafiza', zorluk: 3,
    no: 'Dosya 2017/0306',
    baslik: 'Hafıza',
    yer: 'Çankaya, Ankara (İstanbul’a devredildi)',
    brifing: [
      '4 Mart 2017 Cumartesi gecesi Ankara Çankaya’da bir sitenin dördüncü katındaki dairede Süha Karabulut (63), çalışma odasında başına aldığı darbeyle öldü. Daire sahibi Haluk Berkman (58), iki yıl önce geçirdiği beyin iltihabından beri son on beş yirmi dakikadan öncesini hatırlamıyor; olayı görmüş olması muhtemel. Haluk her şeyi kart kutusundaki kartlara yazar. O gece de yazdı.',
      'Kartlar bir kişiyi gösteriyordu, ama beşinci kartın son iki sözcüğü başka bir kalemle yazılmıştı. Savcılık kartın sonradan değiştirildiğine kanaat getirdi; eşi, bakıcısı, doktoru ve oğlu birbirini suçladı. Oğlun yaşadığı İstanbul’a devir kararı verildi; dosya “kartı kim değiştirdi” sorusunda tıkanıp kaldı.',
      'Hafıza, yazıldığı geceyle okunduğu gece arasında başka biri olabilir.'
    ],
    supheliler: [
      { id: 'hf-tuncay', ad: 'Tuncay Berkman', rol: '31, Haluk’un oğlu, İstanbul’da yaşar.' },
      { id: 'hf-nuray', ad: 'Nuray Berkman', rol: '55, Haluk’un eşi ve bakıcısı.' },
      { id: 'hf-seda', ad: 'Seda Yıldırım', rol: '29, yatılı bakıcı hemşire.' },
      { id: 'hf-ferhat', ad: 'Dr. Ferhat Evren', rol: '46, Haluk’un nörologu; kart yöntemini kuran.' }
    ],
    belgeler: [
      {
        id: 'hf-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '5 Mart 2017 Pazar, 08.10'], ['Yer', 'Çankaya, Sakarya Sitesi B Blok, 4. kat, çalışma odası'], ['Düzenleyen', 'Kom. Yrd. Elif Sarıtaş']],
        metin: [
          'Süha Karabulut (63), çalışma odasında masanın yanında yüzükoyun yatıyor; başın arkasında ezilme ve kanama var. Cesedi 07.20’de Nuray Berkman bulmuş, 112’yi 07.24’te aramıştır.',
          'Olayda kullanıldığı düşünülen alet, masanın üstündeki at başı biçimli bronz kitap tutacıdır (3,2 kg); kanlıdır, parmak izi silinmiştir. Çekmeceler yerinde, kasada para eksilmemiştir.',
          'Dairede ev sahibi Haluk Berkman, eşi Nuray Berkman ve bakıcı Seda Yıldırım bulunmaktadır. Haluk Berkman salonda kart kutusunun başında oturmuş bulunmuştur; kendisi olayı hatırlamamaktadır.',
          'Çalışma odasında kavga izi yoktur. Giriş kapısı ve pencerelerde zorlama yoktur. Site güvenliği Cumartesi akşamı ziyaretçi olarak yalnız Süha Karabulut’un girdiğini bildirmiştir.',
          'Kanaat: Katil, Süha Karabulut’un tanıdığı biridir ya da sitenin kartlı geçişini kullanabilen biridir.'
        ]
      },
      {
        id: 'hf-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Otopsi raporu',
        alanlar: [['Tarih', '6 Mart 2017'], ['Kurum', 'Adli Tıp Kurumu Ankara Grup Başkanlığı'], ['Maktul', 'Süha Karabulut']],
        metin: [
          'Ölüm nedeni, başın arkasına tek darbeyle vurulmuş künt bir cisimle oluşan kafatası kırığı ve beyin kanamasıdır. Darbe arkadan, ayakta duran birinden gelmiştir.',
          'Ölüm 21.30–22.30 arasındadır (olay yerine intikal edildiğinde vücut ısısı ve ölü lekeleri baz alınmıştır).',
          'Midede akşam yemeği (mercimek çorbası) bulunmuştur. Savunma yarası yoktur; ölen, saldırganı arkasını dönerken tehlikeli görmemiştir.'
        ]
      },
      {
        id: 'hf-kutu', grup: 'Olay yeri', tur: 'rapor', ad: 'Kart kutusu inceleme notu (Savcılık)',
        alanlar: [['Tarih', '8 Mart 2017'], ['Kurum', 'Ankara Cumhuriyet Başsavcılığı'], ['Konu', 'Haluk Berkman’ın kart kutusu']],
        metin: [
          'Haluk Berkman’ın nöroloğu Dr. Ferhat Evren’in önerdiği yöntem şudur: Hasta, her olayı numaralı bir karta o anda yazar; her yeni karta, bir önceki kartın son cümlesini “Önceki:” satırı olarak kopyalar. Kartlar saat sırasıyla kutuda durur. Doktor kartları her Pazartesi okur.',
          'Kutuda sekiz kart vardır (1–8). Beşinci kartın son iki sözcüğü (“DOKTOR FERHAT”) siyah jel kalemle, diğer kartlar mavi tükenmez kalemle yazılmıştır. Kartı kimin değiştirdiği anlaşılamamıştır.',
          'Savcılık, kartın aile içinden ya da evdeki kişilerden biri tarafından sonradan değiştirildiği kanaatindedir; kartlardan bilgi çıkarılamamıştır.',
          'Kart fotoğrafları Ek-6 olarak ekte sunulmuştur. Dosyada Ek-6 yoktur.'
        ]
      },
      {
        id: 'hf-kartlar', grup: 'Olay yeri', tur: 'bulmaca', tip: 'sirala', ad: 'Haluk’un sekiz kartı',
        aciklama: 'Kart kutusundaki kartlar karışmış. Kartların numaraları soldan silinmiş; ama Haluk her yeni kartın başına bir önceki kartın son cümlesini “Önceki:” diye kopyalar. Kartları bu zincire göre en baştan en sona diz. Sıra tamamlanınca zincirin bir halkasına dikkat et.',
        kartlar: [
          { id: 'k1', t: '18.05 Akşam yemeği, mercimek. Nuray mutfakta, Seda çay getirdi. Süha 19.30’da gelecek, vasilik evrakı için.', alt: 'Önceki: —' },
          { id: 'k2', t: '19.35 Süha geldi, çalışma odasına geçtik.', alt: 'Önceki: Süha 19.30’da gelecek, vasilik evrakı için.' },
          { id: 'k3', t: '20.25 Süha daire satışına izin vermiyor. Biri borçlu.', alt: 'Önceki: Çalışma odasına geçtik.' },
          { id: 'k4', t: '20.45 Bu akşam Doktor Ferhat gelmeyecek, nöbeti varmış. Nuray söyledi.', alt: 'Önceki: Biri borçlu.' },
          { id: 'k5', t: '21.15 Kapı zili. Süha çalışma odasında. Gelen: DOKTOR FERHAT.', alt: 'Önceki: Nuray söyledi.' },
          { id: 'k6', t: '21.35 Çalışma odasından bağırma. Bir şey düştü.', alt: 'Önceki: Gelen: OĞLUM TUNCAY.' },
          { id: 'k7', t: '21.50 Çalışma odasına baktım. Süha yerde, kan var. Nuray’a söylemeye gittim.', alt: 'Önceki: Bir şey düştü.' },
          { id: 'k8', t: '22.05 Nuray “yat, yarın konuşuruz” dedi, ilaç verdi. Unutuyorum.', alt: 'Önceki: Nuray’a söylemeye gittim.' }
        ],
        dogru: ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8'],
        acar: ['hf-kamera', 'hf-gecis'],
        basari: 'Zincir kuruldu, ama altıncı kartın “Önceki” satırı beşinci kartın son cümlesiyle tutmuyor: beşinci kartta “DOKTOR FERHAT”, altıncıda “OĞLUM TUNCAY” yazıyor. Beşinci kart, altıncı kart yazıldıktan sonra değişmiş. Savcılık evdeki kamera kaydını ve site geçiş kayıtlarını istedi.'
      },
      {
        id: 'hf-kamera', grup: 'Olay yeri', tur: 'rapor', ad: 'Salon kamerası kayıt dökümü', kilitli: true,
        alanlar: [['Tarih', '4–5 Mart 2017'], ['Kurum', 'Siber Suçlar Şube Müdürlüğü'], ['Konu', 'Bakıcının kurduğu salon bebek kamerası, 22.00–07.00']],
        metin: [
          'Kamera salonu, kart kutusunun durduğu sehpayı ve mutfak kapısını gösterir; görüntü ve ses kaydı vardır. 22.00 ile 03.11 arasında salona kimse girmemiştir.',
          '03.12’de Haluk Berkman salona girer, kart kutusunu açar. 03.14’te mutfak tezgâhından siyah bir jel kalem alır. 03.16–03.48 arasında kartları tek tek okur; beşinci kartta uzun süre kalır, “Oğlum... hayır, olmaz... doktor” diye mırıldanır, kartın son iki sözcüğünün üstünü çizer, yeniden yazar, kartı geri koyar. Kalem sehpanın üstünde kalır.',
          '03.50’de bakıcı Seda Yıldırım salona girer, Haluk Berkman’ı yatak odasına götürür. 07.00’ye kadar salona başka kimse girmemiştir.',
          'Sonuç: Kartlarda 22.00–07.00 arasında Haluk Berkman’dan başka kimse işlem yapmamıştır. Beşinci kartı değiştiren, kartın sahibidir.'
        ]
      },
      {
        id: 'hf-gecis', grup: 'Kayıtlar', tur: 'tablo', ad: 'Sakarya Sitesi kartlı geçiş kayıtları, 4 Mart', kilitli: true,
        aciklama: 'Site sakinlerinin ve ailelerinin kartları, otopark kapısı ve B blok asansöründe kayıt altına alınır. Ziyaretçiler güvenlik defterine yazılır; kartlılar yazılmaz.',
        sutunlar: ['Saat', 'Kart sahibi', 'Geçiş', 'Not'],
        satirlar: [
          ['17.55', 'Nuray Berkman', 'giriş', 'Market poşetiyle'],
          ['20.55', 'Seda Yıldırım', 'çıkış', 'Yaya kapısı'],
          ['21.02', 'T. Berkman (oğul kartı)', 'giriş', 'Otopark kapısı, B blok asansörü, 4. kat'],
          ['21.52', 'Seda Yıldırım', 'giriş', 'Yaya kapısı'],
          ['22.14', 'T. Berkman (oğul kartı)', 'çıkış', 'Otopark kapısı']
        ]
      },
      {
        id: 'hf-hts', grup: 'Kayıtlar', tur: 'tablo', ad: 'Telefon dökümü (HTS), 4 Mart akşamı', kilitli: true,
        aciklama: 'Savcılık kararıyla alınan döküm. Telefonlar kişilere göre isimlendirilmiştir; baz istasyonu, görüşme anında telefonun bulunduğu bölgeyi gösterir.',
        sutunlar: ['Saat', 'Arayan', 'Aranan', 'Süre', 'Baz istasyonu'],
        satirlar: [
          ['18.05', 'Dr. F. Evren', 'Nuray B.', '2 dk 10 sn', 'Dikmen (hastane çevresi)'],
          ['20.50', 'Seda Y.', 'Dr. F. Evren', '1 dk 05 sn', 'Kavaklıdere; Seda’nın telefonu 20.58–21.45 arası aynı bazda'],
          ['21.04', 'Tuncay B. (telefon açık, arama yok)', '—', '—', 'Çankaya, Sakarya Sitesi çevresi'],
          ['21.55', 'Dr. F. Evren', 'Seda Y.', '0 dk 40 sn', 'Dikmen (hastane çevresi)'],
          ['21.58', 'Nuray B.', 'Tuncay B.', '3 dk 12 sn', 'Çankaya, site'],
          ['22.19', 'Tuncay B.', 'Nuray B.', '0 dk 48 sn', 'Eskişehir yolu, Ankara çıkışı']
        ]
      },
      {
        id: 'hf-pad', grup: 'Olay yeri', tur: 'bulmaca', tip: 'tarama', ad: 'Süha’nın masasındaki bloknot',
        aciklama: 'Süha Karabulut’un çalışma masasında, üst yaprağı koparılmış bir bloknot vardı. Kopan yaprağın bastırma izi sayfada kalmış. Kurşun kalemi yan yatırıp sayfayı tara; Süha’nın en son yazdığını oku.',
        metin: [
          'Pzt 09.00 Sulh Hukuk: satış izni RED.',
          'Ailede borç var: 190.000.',
          'İcra dosyaları: 2016/3412, 2017/188.',
          'Haluk’a söyleme, Nuray’a söyle.'
        ],
        acar: ['hf-borc'],
        basari: 'Süha’nın son notu okundu: satış izni reddi, ailedeki borç ve iki icra dosyası numarası. Savcılık bu dosyaların borçlusunu icra müdürlüğünden sordu.'
      },
      {
        id: 'hf-borc', grup: 'Kayıtlar', tur: 'rapor', ad: 'İcra müdürlüğü ve mahkeme kayıt özeti', kilitli: true,
        alanlar: [['Tarih', '10 Mart 2017'], ['Kurum', 'Ankara İcra Müdürlüğü ve Sulh Hukuk Mahkemesi'], ['Konu', 'İcra dosyaları 2016/3412 ve 2017/188']],
        metin: [
          'Her iki dosyanın borçlusu Tuncay Berkman’dır (31). Toplam borç 190.000 TL’dir (kredi kartı ve özel borç). 6 Mart 2017 Pazartesi günü için haciz ihbarı hazırlanmıştır.',
          'Tuncay Berkman, 2 Mart 2017’de babası Haluk Berkman adına Çayyolu’ndaki dairenin satış izni için başvurmuş; vasi Süha Karabulut’un onayı olmadığından mahkeme talebi reddetmiştir (karar 3 Mart; kesinleşme 6 Mart).',
          'Süha Karabulut’un 4 Mart öğleden sonra Tuncay Berkman’a gönderdiği kısa mesaj: “Akşam Haluk’la konuşacağım; izin vermeyeceğim. Annenle de konuşurum, bu iş bitti.”'
        ]
      },
      {
        id: 'hf-nobet', grup: 'Kayıtlar', tur: 'tablo', ad: 'Özel Çankaya Nöroloji Hastanesi nöbet ve turnike kaydı, 4 Mart',
        aciklama: 'Hastane personeli nöbete girip çıkarken turnikeden kart geçirir. Defterde “acil yok” notu, nöbetçi hekimin imzasıyla yazılır.',
        sutunlar: ['Saat', 'Olay', 'Not'],
        satirlar: [
          ['17.00', 'Dr. F. Evren nöbete girdi (turnike)', 'Nöbetçi nöroloji uzmanı'],
          ['20.40', 'Dr. F. Evren çıkış (turnike)', 'Nöbet defterinde “acil yok”; arabası otoparktan çıktı'],
          ['22.05', 'Dr. F. Evren giriş (turnike)', ''],
          ['Pazar 08.05', 'Dr. F. Evren nöbet çıkışı', '']
        ]
      },
      {
        id: 'hf-site', grup: 'Kayıtlar', tur: 'tablo', ad: 'Sakarya Sitesi güvenlik ziyaretçi defteri, 4 Mart',
        aciklama: 'Gece nöbetçisi Mevlüt Kaya, siteye kartsız giren herkesi deftere yazar. Kartlı sakinler ve aileleri yazılmaz.',
        sutunlar: ['Saat', 'Ziyaretçi', 'Daire', 'Not'],
        satirlar: [
          ['19.25', 'Süha Karabulut', 'B 4 (Berkman)', 'Tanıdık; “vasilik evrakı” dedi'],
          ['21.00–22.30', '—', '—', 'Berkman dairesine ziyaretçi yazılmadı'],
          ['23.40', 'Kurye (D. Karagöz)', 'A 12', 'Pizza']
        ]
      },
      {
        id: 'hf-vasilik', grup: 'Kayıtlar', tur: 'rapor', ad: 'Vasilik kararı (Sulh Hukuk Mahkemesi)',
        alanlar: [['Tarih', '14 Eylül 2016'], ['Kurum', 'Ankara Sulh Hukuk Mahkemesi'], ['Konu', 'Haluk Berkman, vasi atanması']],
        metin: [
          'Haluk Berkman’ın ağır kısa süreli bellek yitimi nedeniyle kısıtlanmasına, çocukluk arkadaşı Süha Karabulut’un vasi atanmasına karar verilmiştir. Mal varlığı: Çayyolu’nda 2,4 milyon TL değerinde daire, banka hesaplarında 310.000 TL.',
          'Mal satışı, devri ve borçlanma, vasinin yazılı onayına ve mahkeme iznine bağlıdır. Vasi, hastanın bakımı konusunda aile ile birlikte karar verir.'
        ]
      },
      {
        id: 'hf-haluk1', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Haluk Berkman (tanık)', kisi: 'Haluk Berkman',
        satirlar: [
          { k: 'G', t: 'İfade kâğıdının başına, ellerinde kartlarla oturmuş; her cümleden sonra karta bakıyor.' },
          { k: 'C', id: 'hf-hk1a', t: 'Kartlarıma yalnız ben yazarım; kimseye yazdırmam.' },
          { k: 'C', id: 'hf-hk1b', t: 'Dün akşam bir şeyler olmuş, kartlarda yazıyor. Ben hatırlamıyorum.' },
          { k: 'C', id: 'hf-hk1c', t: 'Kartta “doktor” yazıyorsa, doktor gelmiştir; kartıma güvenirim.' }
        ]
      },
      {
        id: 'hf-tuncay1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Tuncay Berkman', kisi: 'Tuncay Berkman',
        satirlar: [
          { k: 'C', id: 'hf-tn1a', t: 'Cumartesi İstanbul’dan hiç çıkmadım; akşam Kadıköy’de arkadaşım Berk’in evindeydim. Pazar öğleden sonra Ankara’ya geldim.' },
          { k: 'C', id: 'hf-tn1b', t: 'Babamla en son Şubat’ta görüştüm; Süha amcayla da ilişkim iyiydi.' },
          { k: 'C', id: 'hf-tn1c', t: 'Mali durumum iyidir; babamın dairesini satmak gibi bir derdim yoktu.' },
          { k: 'G', t: 'Telefonunu sürekli ekranı aşağı çevirip duruyor.' }
        ]
      },
      {
        id: 'hf-nuray1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Nuray Berkman', kisi: 'Nuray Berkman',
        satirlar: [
          { k: 'C', id: 'hf-nr1a', t: 'Cumartesi 20.30’da uyku hapı alıp yattım; geceyi uyuyarak geçirdim, hiçbir şey duymadım.' },
          { k: 'C', id: 'hf-nr1b', t: 'Haluk’un kartlarına bir kez bile dokunmadım.' },
          { k: 'C', id: 'hf-nr1c', t: 'Süha’yla bir sorunumuz yoktu; vasilik kararlarından memnundum.' },
          { k: 'G', t: 'Alyansını durmadan çeviriyor; gözleri odanın köşesinde.' }
        ]
      },
      {
        id: 'hf-seda1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Seda Yıldırım', kisi: 'Seda Yıldırım',
        satirlar: [
          { k: 'C', id: 'hf-sd1a', t: 'Cumartesi akşamı odamdan hiç çıkmadım; Haluk Bey’i yatırdıktan sonra uyudum.' },
          { k: 'C', id: 'hf-sd1b', t: 'Dr. Ferhat Evren’i yalnız iş için tanırım; kişisel bir ilişkimiz yok.' },
          { k: 'G', t: 'Hemşire önlüğünün düğmesini çevirip duruyor.' }
        ]
      },
      {
        id: 'hf-ferhat1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Dr. Ferhat Evren', kisi: 'Ferhat Evren',
        satirlar: [
          { k: 'C', id: 'hf-fr1a', t: 'Cumartesi akşamı 17.00’den sabaha kadar hastanede nöbetteydim; dışarı çıkmadım.' },
          { k: 'C', id: 'hf-fr1b', t: 'Haluk’a o gün uğramayı zaten planlamamıştım; haftalık kontrolüm Pazartesi’dir.' },
          { k: 'G', t: 'Kalemini masaya vuruyor; cevap vermeden önce sol bileğindeki saate bakıyor.' }
        ]
      },
      {
        id: 'hf-nuray2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Nuray Berkman (2)', kisi: 'Nuray Berkman', kilitli: true,
        satirlar: [
          { k: 'C', id: 'hf-nr2a', t: 'Haluk 21.55’te yatak odasına gelip “Süha yerde” dedi. Çalışma odasına gittim; Süha ölmüştü. Yanında Tuncay vardı, elleri titriyordu. Oğlumdu.' },
          { k: 'C', id: 'hf-nr2b', t: 'Tuncay’ı asansöre bindirdim, “git” dedim; sonra onu aradım, “nereye gidiyorsun” diye. Haluk’a hap verdim, yarın unutur dedim. Seda’ya “konuşma” dedim.' },
          { k: 'C', id: 'hf-nr2c', t: 'Sabah Süha’yı ben “buldum” gibi yaptım. Kartlara dokunmadım; yalnız sabah Haluk’un kutunun başında oturduğunu, “kartlar hallolmuş” dediğini gördüm. Ne demek istediğini sonra anladım.' },
          { k: 'G', t: 'Ellerini ağzına bastırıyor; gözyaşları sessiz akıyor.' }
        ]
      },
      {
        id: 'hf-seda2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Seda Yıldırım (2)', kisi: 'Seda Yıldırım', kilitli: true,
        satirlar: [
          { k: 'C', id: 'hf-sd2a', t: 'Cumartesi 20.55’te Dr. Ferhat’la buluşmaya çıktım; Tunalı’da bir kafede çay içtik, 21.52’de döndüm. Altı aydır ilişkimiz var; Nuray Hanım bilmiyor.' },
          { k: 'C', id: 'hf-sd2b', t: 'Döndüğümde Nuray Hanım mutfaktaydı, benzi atmıştı. “Odana git, hiçbir şey duymadın” dedi. Çalışma odasının kapısı kapalıydı.' },
          { k: 'C', id: 'hf-sd2c', t: 'Gece 03.50’de monitörde Haluk Bey’i salonda gördüm; indim, kartlarının başında ağlıyordu, yatırdım. Ne yazdığına bakmadım.' },
          { k: 'G', t: 'Başını önüne eğiyor; sesi titriyor.' }
        ]
      },
      {
        id: 'hf-karar', grup: 'Kayıtlar', tur: 'rapor', ad: 'Savcılık devir kararı',
        alanlar: [['Tarih', '12 Nisan 2017'], ['Kurum', 'Ankara Cumhuriyet Başsavcılığı'], ['Konu', 'Süha Karabulut ölümü']],
        metin: [
          'Kartın kim tarafından değiştirildiği belirlenemediğinden, şüphelilerin yeterli delille ayrıştırılamadığı görülmüştür; tutuklama talepleri reddedilmiştir.',
          'Şüphelilerden birinin İstanbul’da ikamet etmesi ve ilgili icra ve vasilik dosyalarının İstanbul’daki bir mahkemede de görülmesi nedeniyle evrakın İstanbul’a devrine karar verilmiştir.'
        ]
      }
    ],
    celiskiler: [
      { id: 'hf-c1', ifade: 'hf-tn1a', kanit: 'hf-gecis', satir: 'r2', acar: ['hf-hts'], sonuc: 'Tuncay Berkman Cumartesi İstanbul’dan hiç çıkmadığını söylemişti; site kartlı geçiş kaydı onun oğul kartının 21.02’de otoparktan girip dördüncü kata çıktığını, 22.14’te çıktığını gösteriyor. Telefon dökümü istendi.' },
      { id: 'hf-c2', ifade: 'hf-nr1a', kanit: 'hf-hts', satir: 'r4', acar: ['hf-nuray2'], sonuc: 'Nuray Berkman 20.30’da uyku hapı alıp yattığını söylemişti; telefon dökümü onun 21.58’de oğlunu aradığını, üç dakika konuştuğunu gösteriyor. Nuray yeniden sorgulandı.' },
      { id: 'hf-c3', ifade: 'hf-sd1a', kanit: 'hf-gecis', satir: ['r1', 'r3'], acar: ['hf-seda2'], sonuc: 'Seda Yıldırım odasından hiç çıkmadığını söylemişti; kartlı geçiş onu 20.55’te çıkarken, 21.52’de girerken gösteriyor. Seda yeniden sorgulandı.' },
      { id: 'hf-c4', ifade: 'hf-fr1a', kanit: 'hf-nobet', satir: 'r1', acar: [], sonuc: 'Dr. Ferhat Evren nöbet boyunca hastaneden çıkmadığını söylemişti; turnike kaydı 20.40’ta çıktığını, 22.05’te girdiğini gösteriyor. Neden çıktığı bilinmiyor.' },
      { id: 'hf-c5', ifade: 'hf-sd1b', kanit: 'hf-hts', satir: ['r1', 'r3'], acar: [], sonuc: 'Seda Yıldırım Dr. Evren’i yalnız iş için tanıdığını söylemişti; telefon dökümü Seda’nın 20.50’de, Dr. Evren’in 21.55’te birbirini aradığını gösteriyor.' }
    ],
    rapor: {
      katil: {
        soru: 'Süha Karabulut’u kim öldürdü?',
        secenekler: [
          { id: 'hf-tuncay', t: 'Tuncay Berkman' }, { id: 'hf-nuray', t: 'Nuray Berkman' }, { id: 'hf-seda', t: 'Seda Yıldırım' },
          { id: 'hf-ferhat', t: 'Dr. Ferhat Evren' }, { id: 'haluk', t: 'Haluk Berkman' }
        ],
        dogru: 'hf-tuncay'
      },
      yontem: {
        soru: 'Nasıl?',
        secenekler: [
          { id: 'tartisma', t: 'Çalışma odasında bir tartışmada arkadan bronz bir cisimle vurdu; Haluk, hatırlamadığı bir gece kendi kartını değiştirdi, kimse dokunmadı.' },
          { id: 'baskasi', t: 'Kartlar üçüncü bir kişi tarafından sonradan değiştirildi; gerçek katil kendi adını silip başkasını yazdı.' },
          { id: 'haluk', t: 'Haluk kavgaya karışıp Süha’yı kendisi vurdu, yazdıklarını unuttu; sonra suç ona yüklendi.' },
          { id: 'kaza', t: 'Süha çalışma odasında düşüp başını bronz cisme çarptı; kartlardaki “kavga” kayıtları Haluk’un yanlış algısıdır.' }
        ],
        dogru: 'tartisma'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'borc', t: 'Borç yüzünden mal satışına izin verilmeyince, vasinin engeli ortadan kaldırılmak istendi.' },
          { id: 'bakim', t: 'Hastayı bir bakım evine yatırma kararı açıklanacaktı; bunu önlemek için susturuldu.' },
          { id: 'hirsizlik', t: 'Hastanın hesabından yapılan çekimler ortaya çıkacaktı; bunu önlemek için sustu.' },
          { id: 'deney', t: 'Hasta üzerinde onaysız yürütülen bir ilaç çalışması ortaya çıkacaktı; bunu örtmek için.' }
        ],
        dogru: 'borc'
      },
      kanit: {
        anahtar: ['hf-olay', 'hf-otopsi', 'hf-kutu', 'hf-kamera', 'hf-gecis', 'hf-hts', 'hf-borc', 'hf-nobet', 'hf-site', 'hf-vasilik', 'hf-haluk1', 'hf-tuncay1', 'hf-nuray1', 'hf-seda1', 'hf-ferhat1', 'hf-nuray2', 'hf-seda2', 'hf-karar'],
        agirlar: ['hf-kamera', 'hf-gecis', 'hf-hts', 'hf-borc', 'hf-nuray2', 'hf-nobet'],
        agir: 3
      }
    },
    iz: {
      belge: 'hf-kutu', satir: 'm3',
      bulundu: 'Kart fotoğrafları “Ek-6 olarak ekte sunulmuştur” deniyor; dosyada Ek-6 yok, Ek-5 ile Ek-7’nin arasında kurumuş bir karanfil yaprağı. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: Ek-6, kartların fotoğraflarıydı; babasının mal varlığını 2019’da devralıp daireyi satan oğulun işine yaradı. Sayfa aralık 2019’da çıkarıldı.',
      kart: {
        baslik: 'Dosya zimmet kartı: 2017/0306',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '09.03.2017 | giriş | H. Kalın    | -',
          '14.06.2018 | çıkış | H. Kalın    | B.Ö.',
          '21.06.2018 | iade  | H. Kalın    | B.Ö.',
          '03.12.2019 | çıkış | H. Kalın    | S.E.',
          '10.02.2020 | iade  | H. Kalın    | S.E.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle.'
      }
    },
    itiraf: [
      'Tuncay Berkman (40), 2026’da İstanbul Emniyeti’ne annesi Nuray Berkman (64) ile birlikte geldi. Babası Haluk Berkman (67) bir bakım evinde yaşıyor; oğlunun kim olduğunu her sabah kartından okuyor.',
      '“Babamın dairesinden borcumu kapatacaktım. Süha Amca 4 Mart öğleden sonra mesaj attı: “izin vermeyeceğim.” Gece Ankara’ya geldim, otopark kapısından girdim. Çalışma odasında bağırdık; Süha Amca arkasını dönüp masaya yürüdü, bronz at başını kaptım, bir kez vurdum. Babam kapıdaydı, bana baktı; sonra gitti. Yazdığını görmemiştim.',
      'Annem aradı; “nereye gidiyorsun” dedi, anlattım. Sabah babamın kartlarda adımı sildiğini, yerine doktoru yazdığını duyunca ona hiç kızamadım: yazdığını unutmuş, ama beni korumuştu. Seneler sonra bile her sabah önce adımı yazıyor, sonra kimin oğlu olduğunu soruyor.”',
      'Dr. Ferhat Evren (55) ve Seda Yıldırım (38) evlendi; Haluk’a bir süre daha baktılar. Süha Karabulut’un oğlu bugün babasının vasilik defterini arşive teslim etti.'
    ]
  });

  var AKS = K.aksam.filter(function (w) { return !/dogrula|kanitla|goren|kim gordu/.test(w); });
  var HF = {
    kart: ['kart', 'kutu', 'yontem', 'karbon', 'yazdi', 'siyah kalem', 'mavi kalem', 'kalem', 'degis', 'onceki', 'not defter', 'yazi'],
    haluk: ['haluk', 'baban', 'babanla', 'babam', 'kocam', 'kocaniz', 'babaniz', 'hastaniz', 'hafiza', 'unut', 'amnezi', 'ensefalit', 'hasta '],
    suha: ['suha', 'karabulut', 'vasi', 'vasilik', 'maktul'],
    tuncay: ['tuncay', 'oglun', 'oglu', 'oglum', 'oglunuz'],
    nuray: ['nuray', 'annen', 'annesi', 'esi ', 'esiniz', 'karim'],
    seda: ['seda', 'bakici', 'hemsire', 'yildirim'],
    ferhat: ['ferhat', 'evren', 'doktor', 'norolog'],
    borc: ['borc', 'icra', 'haciz', 'kredi', 'tefeci', '190'],
    daire: ['daire', 'satis', 'cayyolu', 'satis izni', 'mahkeme', 'sulh'],
    gecis: ['kartli', 'gecis', 'turnike', 'site', 'guvenlik', 'asansor', 'otopark', 'nobetci', 'mevlut', 'gecis kaydi', 'kartin gecis', 'kart gecis', 'kartli gecis', 'gecis kart'],
    hts: ['hts', 'baz', 'telefon', 'aradi', 'arama', 'mesaj', 'sms', 'dokum'],
    kamera: ['kamera', 'monitor', 'bebek', 'goruntu', 'kayit'],
    nobet: ['nobet', 'hastane', 'tunali', 'kafe', 'kavaklidere'],
    bronz: ['bronz', 'heykel', 'at basi', 'darbe', 'olum', 'otopsi', 'alet', 'vurul', 'kafa', 'tutac'],
    ilac: ['ilac', 'hap ', 'uyku', 'dozaj', 'recete'],
    bakim: ['bakim evi', 'huzurevi', 'bakimevi', 'yatir'],
    karar: ['istanbul', 'devredil', 'devir', 'savcilik', 'karar'],
    kapi: ['kapi', 'zil', 'anahtar', 'giris', 'ziyaretci', 'gelen']
  };
  var HF_KONU = 'o akşam, kart yöntemi ve beşinci kart, Süha ve vasilik, daire satışı ve borç, site geçişleri, telefon kayıtları, nöbet ve hastane, kamera';
  function DOG(t) { return { id: 'dogrula', w: 1.4, k: ['dogrula', 'kim gordu', 'tanigin', 'kanitla', 'seni goren', 'sizi goren', 'gormedi', 'gorenler'], c: t }; }

  S.ornekEkle('hafiza', {
    _: [
      { baslik: 'Kart yöntemi', sorular: ['Haluk kartlara nasıl yazar?', 'Kartları kim okur?', 'Beşinci kart ne zaman değişmiş olabilir?'] },
      { baslik: 'Belge', sorular: [{ q: 'Site güvenliği kimi yazmış?', gerek: { okundu: 'hf-site' } }, { q: 'Nöbet defterinde ne yazıyor?', gerek: { okundu: 'hf-nobet' } }, { q: 'Vasilik kararı ne diyor?', gerek: { okundu: 'hf-vasilik' } }] }
    ],
    'hf-tuncay': [{ baslik: 'Tuncay', sorular: ['Babanla ilişkin nasıl?', 'Süha Amca’yı ne zaman gördün?', 'İstanbul’dan Ankara’ya nasıl gelirsin?'] }],
    'hf-nuray': [{ baslik: 'Nuray', sorular: ['Haluk’un durumu nasıl?', 'Süha’yla vasilik konusunda ne konuştunuz?', 'Uyku hapını her gece mi alırsınız?'] }],
    'hf-seda': [{ baslik: 'Seda', sorular: ['Haluk Bey geceleri uyanır mı?', 'Salon kamerasını neden kurdunuz?', 'Dr. Ferhat’la nasıl çalışıyorsunuz?'] }],
    'hf-ferhat': [{ baslik: 'Ferhat', sorular: ['Kart yöntemi nasıl işler?', 'Kartları Pazartesi mi okursunuz?', 'Haluk’un hafızası geri gelir mi?'] }]
  });

  /* ---------- Tuncay ---------- */
  S.ekle('hf-tuncay', {
    ad: 'Tuncay', konuAdlari: HF_KONU,
    agirlar: ['hf-gecis', 'hf-hts', 'hf-borc', 'hf-nuray2', 'hf-kamera'],
    serbest: ['Babamın bakımıyla ilgili sorulara cevap veririm.', 'Anlamadım. Babamı mı soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Tuncay Berkman. Otuz bir yaşındayım. İstanbul’da bir yapı malzemeleri bayisinde çalışıyorum. Haluk Berkman’ın oğluyum.' },
      { id: 'aksam', k: k(AKS, ['kadikoy', 'istanbuldan', 'ankara ya']), ifade: { id: 'hf-tn1a', t: 'Cumartesi İstanbul’dan hiç çıkmadım; akşam Kadıköy’de arkadaşım Berk’in evindeydim.' }, c: function (x) {
          if (x.goster('hf-gecis') || x.celiski('hf-c1')) return 'Ankara’daydım. Akşam yedi gibi yola çıktım, 21.00’de geldim. Babamın evine çıktım. Süha Amca’yla konuşmak istedim. [Gözlem: Telefonunu masadan alıyor.]';
          return 'Cumartesi İstanbul’dan hiç çıkmadım; akşam Kadıköy’de arkadaşım Berk’in evindeydim. Pazar öğleden sonra Ankara’ya geldim.';
        } },
      DOG('Berk bilir, Kadıköy’de bir pizzacı da; ama o gün kimse benden bir şey sormadı.'),
      { id: 'haluk', k: HF.haluk, ifade: { id: 'hf-tn1b', t: 'Babamla en son Şubat’ta görüştüm; Süha amcayla da ilişkim iyiydi.' }, c: function (x) {
          if (x.goster('hf-hts') || x.goster('hf-nuray2')) return 'Babamla Şubat’ta konuştum, doğru; ama Cumartesi gece yanındaydım. Beni tanımadı, Süha Amca’nın arkadaşı sandı. [Gözlem: Sesi kısılıyor.]';
          return 'Babamla en son Şubat’ta görüştüm; Süha amcayla da ilişkim iyiydi. Babam beni her seferinde yeniden tanır, kart yazar.';
        } },
      { id: 'borc', k: HF.borc, ifade: { id: 'hf-tn1c', t: 'Mali durumum iyidir; babamın dairesini satmak gibi bir derdim yoktu.' }, c: function (x) {
          if (x.goster('hf-borc')) return 'İcra dosyaları benim. Yüz doksan bin; kredi kartları, bir de özel borç. Haciz Pazartesi geliyordu. Babamın dairesi tek çıkış yoluydu. [Gözlem: Gözlerini kapatıyor.]';
          return 'Mali durumum iyidir; babamın dairesini satmak gibi bir derdim yoktu. İş yerinde maaş alırım.';
        } },
      { id: 'suha', k: HF.suha, c: function (x) { return x.goster('hf-borc') ? 'Süha Amca mesaj attı: “izin vermeyeceğim.” Kızdım, ona gittim. Ama bir şey yapmadım... Yani. [Gözlem: Nefesi hızlanıyor.]' : 'Süha Amca babamın arkadaşı, vasisi. Beni oğlu gibi sever, ama para konusunda katıydı.'; } },
      { id: 'daire', k: HF.daire, c: function (x) { return x.goster('hf-vasilik') || x.goster('hf-borc') ? 'Satış izni talebini ben açtım; mahkeme reddetti. Süha Amca onay vermedi. Babamın zaten bu daireyi anlayacak hâli yok. [Gözlem: Sesi sertleşiyor.]' : 'Çayyolu’ndaki daire babamın; satış vasi iznine bağlı. Ben karışmam.'; } },
      { id: 'nuray', k: HF.nuray, c: function (x) { return x.goster('hf-nuray2') ? 'Annem beni aradı, sordu... Neden bana “nereye gidiyorsun” dedi? Hepsini biliyor. [Gözlem: Başını eğiyor.]' : 'Annem bütün yükü taşıyor; babamın bakımı ona kalıyor. İyi bir kadındır.'; } },
      { id: 'seda', k: HF.seda, c: 'Seda babamın bakıcısı; hemşire. Güvenilir olduğunu söylerler, ben tanımam.' },
      { id: 'ferhat', k: HF.ferhat, c: 'Dr. Ferhat babamın nörologu; kart yöntemini kuran o. Babam ona çok güvenir.' },
      { id: 'kart', k: HF.kart, c: function (x) { return x.goster('hf-kamera') ? 'Babam kartı değiştirmiş demek. Beni silmiş, doktoru yazmış... Neden? [Gözlem: Gözlerini ovuşturuyor.]' : 'Babamın kartları var, her olayı yazar. Ben okumamıştım.'; } },
      { id: 'gecis', k: HF.gecis, c: function (x) { return x.goster('hf-gecis') ? 'Site kartım bende kalmış; otopark kapısı benim kartımla açılmış. Evet. [Gözlem: Boğazını temizliyor.]' : 'Site güvenliği ziyaretçi yazar, aileyi yazmaz. Babamın evinin kartı bende var.'; } },
      { id: 'hts', k: HF.hts, c: function (x) { return x.goster('hf-hts') ? 'Annem 21.58’de aradı, sonra ben aradım. Yolda gidiyordum. Ne konuştuk, söylemek istemem. [Gözlem: Telefonu masaya bırakıyor.]' : 'Telefonum benimle; kimseyle konuşmuyordum o akşam.'; } },
      { id: 'bronz', k: HF.bronz, c: function (x) { return x.goster('hf-otopsi') ? 'Arkadan vurulmuş. Bronz at başı babamın masasındaydı; hepimiz bilirdik. [Gözlem: Boğazı düğümleniyor.]' : 'Süha Amca’nın nasıl öldüğünü polis anlattı; bronz bir şey.'; } },
      { id: 'kapi', k: HF.kapi, c: 'Babamın dairesinin anahtarı bende var; otopark kapısından girerim, asansör doğrudan dördüncü kata çıkar.' },
      { id: 'sabah', k: K.sabah, c: 'Pazar sabahı annem aradı, “Süha ölmüş” dedi. Ankara’ya hemen geldim, öğleden sonra eve vardım.' },
      { id: 'karar', k: HF.karar, c: 'Dosya İstanbul’a gelmiş. Ben burada yaşarım; iki kez ifade verdim.' },
      { id: 'para', k: K.para, c: 'Yapı malzemeleri bayisinde maaşlıyım; yetmiyor, ama borcumu kimseye söylemedim.' },
      { id: 'kamera', k: HF.kamera, c: function (x) { return x.goster('hf-kamera') ? 'Kamerada babam görünüyor demek; kendi kartını değiştirmiş. Bunu bilmiyordum. [Gözlem: Gözlerini ovuşturuyor.]' : 'Salonda bir kamera olduğunu bilmiyordum; Seda kurmuş olmalı.'; } },
      { id: 'ilac', k: HF.ilac, c: 'Babamın ilaçlarını annem ayarlar; ben yılda iki kez uğrarım, ilaçlara karışmam.' },
      { id: 'bakim', k: HF.bakim, c: 'Bakım evi lafını Süha Amca açmış. Annem karşı çıktı; ben yük olmasın diye düşünürdüm.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('hf-kamera') ? 'Babam kartta doktoru yazmış; belki doktor gelmiştir. Ama hastaneden çıkmamış. Bilmiyorum.' : 'Doktor Ferhat; babamın kartında adı yazıyormuş. Ya da bakıcı Seda.'; } },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Telefonunu masaya koyuyor.] Cumartesi akşamı Süha Amca’ya babamın dairesi için gittim. “İzin vermeyeceğim” dedi. Çalışma odasında bağırdık.',
            'Süha Amca arkasını dönüp masaya yürüdü; bronz at başı elimdeydi, bir kez vurdum. Babam kapıdaydı, bana baktı.',
            'Annem aradı, anlattım. Sabah babamın kartta beni silip doktoru yazdığını duyunca ona hiç kızamadım; yazdığını unutmuştu, ama beni korumuştu.'
          ], 'Ben mi? Süha Amca benim babam gibiydi. [Gözlem: Telefonunu çevirip duruyor.]');
        }
      }
    ],
    devam: { aksam: true, borc: true, haluk: true, katil: true },
    belge: {
      'hf-gecis': '[Gözlem: İkinci ve beşinci satırlara bakıyor.] Kartım. Evet.',
      'hf-hts': '[Gözlem: İlk satırlarda kalmıyor, 21.58’e bakıyor.] Annemle konuşmuşuz.',
      'hf-borc': '[Gözlem: Belgeyi yarıya kadar okuyup bırakıyor.] İcra... Biliyorsunuz.',
      'hf-nuray2': 'Annem anlatmış. İstemezdim ama doğru.',
      'hf-kamera': '[Gözlem: Üçüncü paragrafta kalıyor.] Babam “oğlum” demiş, sonra silmiş.',
      'hf-kutu': 'Kartlar... Babamın kartları.',
      'hf-site': 'Ziyaretçi defterinde ben yokum, çünkü aileyim.',
      'hf-vasilik': 'Vasilik kararı doğru.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  /* ---------- Nuray ---------- */
  S.ekle('hf-nuray', {
    ad: 'Nuray', konuAdlari: HF_KONU,
    agirlar: ['hf-hts', 'hf-kamera', 'hf-gecis'],
    serbest: ['Haluk’un bakımı hakkında soruları cevaplarım.', 'Anlamadım. Eşimi mi soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Nuray Berkman. Elli beş yaşındayım. Haluk’un eşiyim, iki yıldır bakımını ben yönetiyorum; Seda hemşire yardım eder.' },
      { id: 'aksam', k: k(AKS, ['uyku hap', 'yattin']), ifade: { id: 'hf-nr1a', t: 'Cumartesi 20.30’da uyku hapı alıp yattım; geceyi uyuyarak geçirdim, hiçbir şey duymadım.' }, c: function (x) {
          if (x.goster('hf-hts') || x.celiski('hf-c2')) return 'Uyanıktım. Haluk 21.55’te geldi, “Süha yerde” dedi. Gittim, baktım. Sonra... Tuncay’ı aradım. [Gözlem: Alyansını sıkıyor.]';
          return 'Cumartesi 20.30’da uyku hapı alıp yattım; geceyi uyuyarak geçirdim, hiçbir şey duymadım.';
        } },
      DOG('Seda evdeydi; ama o gece hepimiz kendi odamızdaydık.'),
      { id: 'haluk', k: HF.haluk, c: 'Haluk iki yıl önce ensefalit geçirdi; en fazla yirmi dakika hatırlar. Kartlarla yaşıyor. Ben ona her sabah “ben karınım” diye yazıyorum.' },
      { id: 'kart', k: HF.kart, ifade: { id: 'hf-nr1b', t: 'Haluk’un kartlarına bir kez bile dokunmadım.' }, c: function (x) {
          if (x.goster('hf-kamera')) return 'Kartlara dokunmadım, doğru. Kameradan görmüşsünüz: kendisi değiştirmiş. Bunu bilmiyordum; “kartlar hallolmuş” dedi sabah, anlamadım. [Gözlem: Gözlerini kapatıyor.]';
          return 'Haluk’un kartlarına bir kez bile dokunmadım. O sadece kendi yazısına güvenir; ben yazsam kızar.';
        } },
      { id: 'suha', k: HF.suha, ifade: { id: 'hf-nr1c', t: 'Süha’yla bir sorunumuz yoktu; vasilik kararlarından memnundum.' }, c: function (x) {
          if (x.goster('hf-vasilik') || x.goster('hf-borc')) return 'Süha vasilik kararlarında katıydı; bakım evi dedi bir ara, kabul etmedim. Ama Tuncay’ın borcu... evet, çok bastırıyordu. [Gözlem: Sesi alçalıyor.]';
          return 'Süha’yla bir sorunumuz yoktu; vasilik kararlarından memnundum. Haluk’un en eski arkadaşı.';
        } },
      { id: 'tuncay', k: HF.tuncay, c: function (x) { return x.goster('hf-gecis') || x.goster('hf-hts') ? 'Tuncay o gece geldi, evet. Oğlum... Bana anlattı, sonra Süha ölüydü. [Gözlem: Elini ağzına götürüyor.]' : 'Tuncay İstanbul’da yaşar; Cumartesi aramadı, geldiğini de bilmiyorum.'; } },
      { id: 'borc', k: HF.borc, c: function (x) { return x.goster('hf-borc') ? 'Tuncay’ın borcunu biliyordum, yüz doksan bin. Haluk’un dairesinden çözmek istedi. Süha izin vermedi. [Gözlem: Başını eğiyor.]' : 'Borç? Tuncay çalışıyor; bir şey demedi.'; } },
      { id: 'daire', k: HF.daire, c: 'Çayyolu’ndaki daire Haluk’un hayatı; ben satışa karşı çıktım. Süha da.' },
      { id: 'seda', k: HF.seda, c: function (x) { return x.goster('hf-seda2') ? 'Seda o gece dışarıdaydı; çıkışını görmedim. Ferhat’la mı? Bilmiyordum. [Gözlem: Kaşları çatılıyor.]' : 'Seda iki yıldır bizimle; gece bakım için kalır. Güvenirim.'; } },
      { id: 'ferhat', k: HF.ferhat, c: 'Dr. Ferhat Haluk’un hayatını kurtardı; Cumartesi 18.05’te aradı, “bu akşam gelemem, nöbetim var” dedi.' },
      { id: 'ilac', k: HF.ilac, c: 'Uykusuzluk için bir hap alırım; Cumartesi de aldım demiştim. Haluk’a da gece 22.05’te bir hap verdim, yatması için.' },
      { id: 'hts', k: HF.hts, c: function (x) { return x.goster('hf-hts') ? '21.58’de Tuncay’ı aradım. “Nereye gidiyorsun” dedim. Konuşmanın ayrıntısını söylemeyeceğim. [Gözlem: Alyansını çeviriyor.]' : 'Telefonla kimseyle konuşmadım o gece; hap alıp yattım.'; } },
      { id: 'gecis', k: HF.gecis, c: function (x) { return x.goster('hf-gecis') ? 'Tuncay’ın kartı site kapısını açmış. Anahtarı bende değil, onda duruyor. [Gözlem: Gözlerini kaçırıyor.]' : 'Sitede kartlı geçiş var; kimse yabancı sokulamaz.'; } },
      { id: 'bakim', k: HF.bakim, c: 'Bakım evi lafı Süha’dan çıktı; Haluk’un durumu kötüleşiyordu. Ben yapmak istemedim, ama masraf büyüyordu.' },
      { id: 'bronz', k: HF.bronz, c: function (x) { return x.goster('hf-otopsi') ? 'At başı kitap tutacı Haluk’un babasından kalma. Süha ona çok bakardı. [Gözlem: Elini ağzına götürüyor.]' : 'Süha’nın başına bir şey düşmüş diye duydum; bronz tutaç olmasın.'; } },
      { id: 'sabah', k: K.sabah, c: 'Sabah 07.20’de çalışma odasının kapısını açtım. Süha yerdeydi. 112’yi aradım. Haluk salonda kutunun başındaydı.' },
      { id: 'karar', k: HF.karar, c: 'Dosya İstanbul’a gitmiş. Biz Ankara’dayız; bana bir şey sormadılar.' },
      { id: 'para', k: K.para, c: 'Maaş yetmez; Haluk’un birikimi vasi kontrolünde. Tuncay’a bu yüzden yardım edemedim.' },
      { id: 'kamera', k: HF.kamera, c: function (x) { return x.goster('hf-kamera') ? 'Salon kamerası kartı değiştiren Haluk’u göstermiş. Kimse müdahale etmedi mi, diye sorarsınız; etmedi. [Gözlem: Gözlerini kapatıyor.]' : 'Seda salona kamera taktı; Haluk geceleri kalkıp kayboluyordu.'; } },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('hf-kamera') ? 'Haluk kartı kendi yazmış; doktor değil. Yani... bilmiyorum. Kimse bana söyleyemez.' : 'Doktor Ferhat; kartta adı yazıyor. Ya da Seda.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Haluk’un eşiyim; bana bunu sormayın. [Gözlem: Alyansını sıkıyor.]' }
    ],
    devam: { aksam: true, suha: true, tuncay: true, katil: 'Başka bir şey söylemeyeceğim.' },
    belge: {
      'hf-hts': '[Gözlem: Beşinci satırda gözleri duruyor.] 21.58... evet, aramışım.',
      'hf-nuray2': 'Bunu ben söyledim. Susmam mümkün değildi.',
      'hf-kamera': '[Gözlem: Metni dinlerken başını sallıyor.] Haluk... Bunu bilmiyordum.',
      'hf-gecis': 'Tuncay’ın kartı. Evet.',
      'hf-borc': 'Bu borç doğru.',
      'hf-kutu': 'Kartları ben okumadım; doktor okur.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  /* ---------- Seda ---------- */
  S.ekle('hf-seda', {
    ad: 'Seda', konuAdlari: HF_KONU,
    agirlar: ['hf-gecis', 'hf-hts', 'hf-kamera'],
    serbest: ['Hastanın bakımıyla ilgili bir şey sorun, ona cevap veririm.', 'Anlamadım. Haluk Bey’i mi soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Seda Yıldırım. Yirmi dokuz yaşındayım. Hemşireyim; iki yıldır Haluk Bey’e bakıyorum, yatılı kalırım.' },
      { id: 'aksam', k: k(AKS, ['odandan', 'odanda']), ifade: { id: 'hf-sd1a', t: 'Cumartesi akşamı odamdan hiç çıkmadım; Haluk Bey’i yatırdıktan sonra uyudum.' }, c: function (x) {
          if (x.goster('hf-gecis') || x.celiski('hf-c3')) return 'Dışarı çıktım. 20.55’te. Tunalı’da biriyle çay içtim, 21.52’de döndüm. Kimseyle olduğunu söylemek istemiyordum. [Gözlem: Düğmeyi çeviriyor.]';
          return 'Cumartesi akşamı odamdan hiç çıkmadım; Haluk Bey’i yatırdıktan sonra uyudum.';
        } },
      DOG('Nuray Hanım hep evdeydi; ama gece odalar kapalıdır, birbirimizi görmeyiz.'),
      { id: 'haluk', k: HF.haluk, c: 'Haluk Bey çok kibar bir adam; kartlarını her gün özenle yazar. Beni her sabah yeniden tanır, kartında adım var.' },
      { id: 'ferhat', w: 2.2, k: HF.ferhat, ifade: { id: 'hf-sd1b', t: 'Dr. Ferhat Evren’i yalnız iş için tanırım; kişisel bir ilişkimiz yok.' }, c: function (x) {
          if (x.goster('hf-hts') || x.celiski('hf-c5') || x.goster('hf-seda2')) return 'Altı aydır birlikteyiz. 20.50’de onu aradım, “Tunalı’da bulaşalım” dedim; 21.55’te o beni aradı, “yola çıktım” diye. [Gözlem: Gözlerini kapatıyor.]';
          return 'Dr. Ferhat Evren’i yalnız iş için tanırım; kişisel bir ilişkimiz yok. Pazartesileri kartları okumaya gelir.';
        } },
      { id: 'kamera', k: HF.kamera, c: function (x) { return x.goster('hf-kamera') ? 'Kamerayı ben kurdum; geceleri Haluk Bey’i izlemek için. 03.50’de monitörde onu gördüm, indim, yatırdım. [Gözlem: Başını eğiyor.]' : 'Salona bir bebek kamerası taktım; Haluk Bey geceleri kalkar, bazen kaybolur.'; } },
      { id: 'kart', k: HF.kart, c: function (x) { return x.goster('hf-kamera') ? 'Kartlara hiç dokunmadım. Haluk Bey kartı gece değiştirmiş; ben o saate kadar uyuyordum. [Gözlem: Omuz silkiyor.]' : 'Haluk Bey’in kartlarına dokunmam; yazısı kutsal gibidir onun için.'; } },
      { id: 'nuray', k: HF.nuray, c: function (x) { return x.goster('hf-seda2') ? 'Nuray Hanım döndüğümde mutfaktaydı, bembeyazdı. Bana “odana git” dedi. Neden, sonra anladım. [Gözlem: Gözlerini siliyor.]' : 'Nuray Hanım iyi bir kadındır; Haluk Bey’e bütün gün bakar.'; } },
      { id: 'tuncay', k: HF.tuncay, c: function (x) { return x.goster('hf-gecis') ? 'Tuncay Bey o gece geldi mi? Ben dışarıdaydım. Çıkarken görmedim. [Gözlem: Kaşlarını çatıyor.]' : 'Tuncay Bey İstanbul’da yaşar; ara sıra gelir. O Cumartesi görmedim.'; } },
      { id: 'suha', k: HF.suha, c: 'Süha Bey vasilik evrakı için Cumartesi geldi, ben çay götürdüm. Yargılı bir adamdı, ama kibardı.' },
      { id: 'gecis', k: HF.gecis, c: function (x) { return x.goster('hf-gecis') ? 'Kartımı yaya kapısında geçirdim; 20.55 çıkış, 21.52 giriş. Doğru. [Gözlem: Yutkunuyor.]' : 'Site kartı herkesin boynunda. Ben yaya kapısını kullanırım.'; } },
      { id: 'hts', k: HF.hts, c: function (x) { return x.goster('hf-hts') ? 'Telefonum o saatte hep aynı bazda, Tunalı’da. Ferhat’ı aradım, evet. [Gözlem: Gözlerini kaçırıyor.]' : 'Telefonumla bazı arkadaşlarımı arardım; kimseyi anlatmak istemem.'; } },
      { id: 'ilac', k: HF.ilac, c: 'Haluk Bey’in akşam ilacı 21.00’dir; o akşam Nuray Hanım verdi, ben dönene kadar.' },
      { id: 'nobet', k: HF.nobet, c: function (x) { return x.goster('hf-nobet') ? 'Ferhat nöbetten kaçıp geldi, evet; hastane yirmi dakika. Bunu sormayın diye saklamıştım. [Gözlem: Başını eğiyor.]' : 'Dr. Ferhat nöbetçiyse hastanede kalır; ben ona hiç gitmem.'; } },
      { id: 'bronz', k: HF.bronz, c: 'Bronz at başı çalışma masasındaydı; Haluk Bey’in babasının. Süha Bey ona dokunmaz, saygı duyardı.' },
      { id: 'sabah', k: K.sabah, c: 'Sabah 07.20’de Nuray Hanım bağırdı. Çalışma odasına koştum. Süha Bey yerdeydi; Haluk Bey salonda kutunun başındaydı.' },
      { id: 'karar', k: HF.karar, c: 'Dosya İstanbul’a gitmiş. Ben Ankara’dayım; iki kez ifade verdim.' },
      { id: 'para', k: K.para, c: 'Maaşım yeter; Haluk Bey’in hesaplarına dokunmam. Bu konuda bana güvenirler.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('hf-kamera') ? 'Kartı Haluk Bey değiştirmiş, o hâlde kimi koruyordu? Ben bilemem. Kimseyi suçlamam.' : 'Doktor Ferhat; kartta adı yazıyor. Ya da Tuncay Bey, borçları vardı.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Ben hemşireyim, insan kurtarırım. [Gözlem: Önlüğünün düğmesini çeviriyor.]' }
    ],
    devam: { aksam: true, ferhat: true, katil: 'Söyledim, yapmadım.' },
    belge: {
      'hf-gecis': '[Gözlem: İkinci ve dördüncü satıra bakıyor.] Evet, çıkmışım.',
      'hf-hts': '[Gözlem: İkinci ve dördüncü satırlarda duruyor.] Ferhat’la konuşmuşuz.',
      'hf-kamera': '[Gözlem: Kamera kaydını dinlerken gözleri doluyor.] Haluk Bey kendi yazmış.',
      'hf-seda2': 'Bunu ben söyledim; saklayacak bir şeyim kalmadı.',
      'hf-nobet': 'Nöbet defteri... Ferhat’ın saatleri.',
      'hf-site': 'Ziyaretçi defteri ben içeride değildim.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  /* ---------- Ferhat ---------- */
  S.ekle('hf-ferhat', {
    ad: 'Ferhat', konuAdlari: HF_KONU,
    agirlar: ['hf-nobet', 'hf-hts', 'hf-kamera'],
    serbest: ['Nörolojiyle ilgili bir şey sorun, ona cevap veririm.', 'Anlamadım. Hastamı mı soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Dr. Ferhat Evren. Kırk altı yaşındayım. Nörologum; Haluk Bey’in hastalığını üç yıldır takip ediyorum, kart yöntemini ben önerdim.' },
      { id: 'aksam', k: k(AKS, ['nobetteydin', 'hastaneden']), ifade: { id: 'hf-fr1a', t: 'Cumartesi akşamı 17.00’den sabaha kadar hastanede nöbetteydim; dışarı çıkmadım.' }, c: function (x) {
          if (x.goster('hf-nobet') || x.celiski('hf-c4')) return 'Çıktım, 20.40’ta. Tunalı’da bir kafede biriyle yarım saat oturdum; 22.05’te geri girdim. Haluk’un evine uğramadım. [Gözlem: Saatine bakıyor.]';
          return 'Cumartesi akşamı 17.00’den sabaha kadar hastanede nöbetteydim; dışarı çıkmadım.';
        } },
      DOG('Nöbet defterinde adım var; hastabakıcı Gülay da beni gördü; ama kısa bir mola için çıkmış olabilirim.'),
      { id: 'kart', k: HF.kart, c: function (x) { return x.goster('hf-kamera') ? 'Yöntem şu: her yeni karta bir önceki kartın son cümlesi kopyalanır; hasta, kendi yazısına güvenir. Kartı Haluk Bey’in kendisi değiştirdiyse bu çok tanıdık bir durum; “tutarsızlığı düzelt” refleksi. [Gözlem: Kaşları çatılıyor.]' : 'Kart yöntemi basittir: hasta her olayı numaralı karta yazar; ben Pazartesi okurum. Hasta kendi yazısına inanır, başkasınınkine güvenmez.'; } },
      { id: 'haluk', k: HF.haluk, c: 'Haluk Bey herpes ensefalitinden sonra yirmi dakikalık bir hafıza penceresiyle yaşıyor. Güçlü kişiliğini korudu; sevdiklerini korumak içgüdüsü hâlâ var.' },
      { id: 'planlanmis', k: ['planlamamistim', 'cumartesi gelecek', 'haftalik', 'pazartesi', 'ziyaret', 'uğrama', 'ugrama', 'gelecek miydin'], ifade: { id: 'hf-fr1b', t: 'Haluk’a o gün uğramayı zaten planlamamıştım; haftalık kontrolüm Pazartesi’dir.' }, c: function (x) {
          if (x.goster('hf-hts') || x.goster('hf-kutu')) return 'Normal kontrolüm Pazartesi; ama Cumartesi akşamı 18.05’te Nuray Hanım’ı arayıp bu akşam gelemeyeceğimi söyledim: nöbetim vardı. Haluk Bey kartına yazmış zaten. [Gözlem: Başını sallıyor.]';
          return 'Haluk’a o gün uğramayı zaten planlamamıştım; haftalık kontrolüm Pazartesi’dir. Cumartesi evine gitmem.';
        } },
      { id: 'seda', k: HF.seda, c: function (x) { return x.goster('hf-hts') || x.goster('hf-seda2') ? 'Seda ile ilişkimiz var; altı ay. Meslek etiğine aykırı, evet; ama hastaya zarar verecek bir şey yapmadık. [Gözlem: Gözlerini kaçırıyor.]' : 'Seda yetkin bir hemşire; Haluk Bey’e iyi bakar. Konuşmalarımız iş içindir.'; } },
      { id: 'nuray', k: HF.nuray, c: 'Nuray Hanım Haluk Bey’in en büyük desteği; Haluk’un her sabah kartında ilk adı o.' },
      { id: 'tuncay', k: HF.tuncay, c: 'Tuncay İstanbul’da yaşar; babasını ziyarete seyrek gelir. Haluk Bey’in kartında “oğlum” diye geçer.' },
      { id: 'suha', k: HF.suha, c: 'Süha Bey vasi; çok titiz bir adamdı. Bakım evi konusunu bir kez bana açmıştı; “Haluk için en iyisi” dedi.' },
      { id: 'nobet', k: HF.nobet, c: function (x) { return x.goster('hf-nobet') ? 'Nöbet defterinde 20.40 çıkış, 22.05 giriş. Tunalı’da Seda’yla buluştum, bir çay. Acil yoktu, kimseye zarar gelmedi. [Gözlem: Başını eğiyor.]' : 'Nöbette olduğumda hastanede kalırım; ama bazen yirmi dakika dışarı çıkarım.'; } },
      { id: 'hts', k: HF.hts, c: function (x) { return x.goster('hf-hts') ? '18.05’te Nuray Hanım’a “gelemem” dedim, 20.50’de Seda aradı, 21.55’te ben onu aradım: döndüm diye. Hepsi doğru. [Gözlem: Telefonunu masaya bırakıyor.]' : 'Telefonla o akşam birkaç kişiyi aradım; hepsi hasta ya da meslektaş.'; } },
      { id: 'kamera', k: HF.kamera, c: function (x) { return x.goster('hf-kamera') ? 'Kamera... Haluk Bey beşinci kartı kendi değiştirmiş. Bu, hastanın “tutarlılığı” kurma çabası; doktor yazmış, çünkü Cumartesi akşamları normalde ben gelirdim. [Gözlem: Gözlerini ovuşturuyor.]' : 'Seda’nın salona bir kamera taktığını duydum; Haluk Bey için faydalı.'; } },
      { id: 'bronz', k: HF.bronz, c: function (x) { return x.goster('hf-otopsi') ? 'Arkadan künt darbe; savunma yok. Ölen, vurana güveniyordu. Bu bir tanıdık işi. [Gözlem: Sesi alçalıyor.]' : 'Süha Bey’in başına darbe aldığını duydum; ben otopsiyi görmedim.'; } },
      { id: 'ilac', k: HF.ilac, c: 'Haluk Bey’e antiviral ve bellek ilaçları yazdım; Nuray Hanım dozunu ayarlar. O akşam fazladan bir hap verildiyse sorun olmaz.' },
      { id: 'gecis', k: HF.gecis, c: function (x) { return x.goster('hf-gecis') ? 'Site kayıtlarında ben yokum; zaten gitmedim. Ama Tuncay’ın kartı görünüyor... [Gözlem: Kaşları çatılıyor.]' : 'Sitenin kartlı geçişi var; ben her zaman ziyaretçi olarak yazılırım.'; } },
      { id: 'sabah', k: K.sabah, c: 'Pazar sabahı 08.05’te nöbet çıkışında Nuray Hanım aradı, “Süha ölmüş” dedi. Hemen gittim; Haluk kartının başındaydı.' },
      { id: 'karar', k: HF.karar, c: 'Dosya İstanbul’a gitmiş. Bana “kart yöntemini yanlış mı kurdun” diye sordular; hayır.' },
      { id: 'para', k: K.para, c: 'Maaşlı hekimim; Berkman ailesinden hiçbir ödeme almam, kartlar için de bir şey istemedim.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('hf-kamera') ? 'Haluk Bey kimi koruyordu? Doktoru yazmış, ben değilsem... Yakın biri. Oğlu mu? Kesin bir şey söyleyemem.' : 'Tuncay; borcu vardı, babasının dairesini satmak istiyordu. Ya da Seda.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Ben doktorum; hasta güvenimi sarsmam. [Gözlem: Kalemini masaya vuruyor.]' }
    ],
    devam: { aksam: true, kart: true, planlanmis: true, katil: 'Söyledim, yapmadım.' },
    belge: {
      'hf-nobet': '[Gözlem: İkinci satırda duruyor.] Evet. Çıktım.',
      'hf-hts': '[Gözlem: Dördüncü satıra bakıyor.] Seda’yı aramışım. Doğru.',
      'hf-kamera': '[Gözlem: Kayıt dökümünü dikkatle okuyor.] Hastanın tanıdık bir refleksi.',
      'hf-kutu': '[Gözlem: İkinci paragrafta duruyor.] Yöntem benim; hata aramak için kullanılmaz.',
      'hf-seda2': 'Seda açıklamış. Saklamanın anlamı kalmadı.',
      'hf-site': 'Güvenlik defteri ben yazılı değilim; gitmedim.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });
})();
