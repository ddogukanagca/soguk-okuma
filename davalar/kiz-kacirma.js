/* Dosya: kiz-kacirma. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'kiz-kacirma', zorluk: 1,
    no: 'Dosya 2014/0422',
    baslik: 'Kız Kaçırma',
    yer: 'Ardıçlı köyü, Selim, Kars (İstanbul’a devredildi)',
    brifing: [
      '19 Nisan 2014 Cumartesi gecesi Kars’ın Selim ilçesine bağlı Ardıçlı köyünde Şirin Karaca (19) “kaçtı”. Yastığında bırakılan notta Taner Doğru’yla gittiği yazıyordu. Yörede kız kaçırma, iki aile arasında pazarlıkla kapanan eski bir gelenektir; kimse aramadı. 22 Nisan Salı sabahı bir çoban, köyün kuzeyindeki kuru sulama deposunda kızın cesedini buldu.',
      'Taner Doğru aynı gün yüzünde bir morlukla jandarmaya teslim oldu: “Kaçırmadım, buluşacaktık, gelmedi.” Kızın ağabeyi Selçuk’un öfkesi köyde biliniyordu. Soruşturma bir namus cinayeti görünümünde ilerledi, delil yetmedi. Taner Doğru İstanbul’a taşınınca dosya da İstanbul’a devredildi, faili meçhul kaldı.',
      'Gelenek, kimsenin sormaması gereken soruları sormamak üzerine kuruludur.'
    ],
    supheliler: [
      { id: 'kk-taner', ad: 'Taner Doğru', rol: '24, çoban ve traktörcü; “kızı kaçıran” diye anılan genç.' },
      { id: 'kk-selcuk', ad: 'Selçuk Karaca', rol: '27, Şirin’in ağabeyi.' },
      { id: 'kk-rifat', ad: 'Rıfat Karaca', rol: '58, köy muhtarı, babalarının ölümünden beri ailenin büyüğü.' },
      { id: 'kk-hanife', ad: 'Hanife Er', rol: '19, Şirin’in çocukluk arkadaşı ve komşusu.' }
    ],
    belgeler: [
      {
        id: 'kk-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri tutanağı',
        alanlar: [['Tarih', '22 Nisan 2014 Salı, 09.10'], ['Yer', 'Ardıçlı köyü, eski sulama deposu (kuruyan beton hazne), köyün 1,2 km kuzeyi'], ['Düzenleyen', 'Jandarma Üsteğmen Murat Çağlar, Selim Jandarma Karakolu']],
        metin: [
          'Çoban Sabri Doğan (16) 07.40’ta koyunları suya götürürken kuru haznenin içinde bir kadın cesedi gördü. Ceset, Şirin Karaca’ya (19) aittir; annesi Kader Karaca (49) 08.30’da teşhis etmiştir.',
          'Şirin Karaca 19 Nisan Cumartesi gecesinden beri “Taner Doğru ile kaçtı” bilinmekteydi. Yörede kız kaçırma, aileler arasında barışmayla kapanan bir gelenektir. 20 Nisan Pazar günü muhtar Rıfat Karaca’nın bildirimi üzerine olay “rızaen ayrılma” diye kayda geçmiş, arama yapılmamıştır.',
          'Cesedin üstünde hırka ve ev terliği, boynunda ev yazması vardır; dışarı ayakkabısı yoktur. Çeyiz bohçası, nüfus cüzdanı ve bileziği evde, sandığın içindedir. Kaçan bir kızın götüreceği şeylerden hiçbiri yanında değildir.',
          'Haznenin yanından köy yoluna kadar ezilmiş otlar uzanıyor; yağmur yüzünden lastik izi alınamamıştır.',
          'Tandır sahibi Zeliha Er, Pazar günü külü temizlerken yarı yanmış kâğıt şeritleri bulup “çocuk yazısı” diye ayırmış, 22 Nisan’da jandarmaya vermiştir. Şeritler ayrıca incelenecektir.',
          'Taner Doğru 22 Nisan 11.00’de karakola kendisi gelmiştir; sol gözünün altında morluk vardır.'
        ]
      },
      {
        id: 'kk-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Otopsi raporu',
        alanlar: [['Tarih', '23 Nisan 2014'], ['Kurum', 'Kars Devlet Hastanesi Morgu, Adli Tıp uzmanı'], ['Maktul', 'Şirin Karaca']],
        metin: [
          'Ölüm nedeni, boynun elle ve bir yazma ile sıkılmasıyla oluşan boğulmadır. Boynun iki yanında parmak izleri, ensede yazma düğümü izi, kıkırdak kırığı vardır.',
          'Ölüm 19 Nisan Cumartesi akşamı 20.30 ile 23.00 arasındadır. Hazne serin ve gölgelik olduğundan çürüme ileri değildir.',
          'Midede mercimek çorbası ve ekmek bulunmuştur; son yemekten bir buçuk iki saat sonra ölmüştür. Bileklerde savunma yarası, tırnak altlarında doku yoktur.',
          'Cinsel saldırı bulgusu yoktur. Cesedin hazneye yürüyerek değil, taşınarak ya da çekilerek getirildiği düşünülmektedir.'
        ]
      },
      {
        id: 'kk-bildirim', grup: 'Kayıtlar', tur: 'rapor', ad: 'Kaçırma bildirimi (Selim Jandarma Karakolu)',
        alanlar: [['Tarih', '20 Nisan 2014 Pazar, 10.00'], ['Başvuran', 'Rıfat Karaca, Ardıçlı köyü muhtarı'], ['Konu', 'Şirin Karaca’nın ayrılması']],
        metin: [
          'Muhtar Rıfat Karaca, yeğeni Şirin Karaca’nın dün gece Taner Doğru ile kaçtığını bildirdi. Yatağında bulunmadığını, yastığının üstünde bir not bırakıldığını söyledi.',
          'Not, okul defteri kâğıdına tükenmez kalemle yazılmış: “Beni arama. Taner’le gidiyorum. Ş.” Başka inceleme gerekli görülmemiş, not aileye iade edilmiştir.',
          'Muhtar, resmî bir şikâyeti olmadığını, meseleyi iki aile arasında barışma yoluyla çözeceğini belirtti. Şirin yetişkin ve ayrılma rızaen olduğu için kayıt açılmıştır.',
          'Anne Kader Karaca, “Kızım böyle yapmaz” demiş; muhtar, “Anneler hep öyle der” karşılığını vermiştir. Ağabey Selçuk Karaca, “Bunun hesabını soracağım” demiştir.'
        ]
      },
      {
        id: 'kk-servis', grup: 'Kayıtlar', tur: 'tablo', ad: 'Selim Tarım Makineleri servis iş emri defteri, Nisan 2014',
        aciklama: 'Serviste işlem gören her aracın giriş ve teslim tarihi iş emri defterine yazılır. Defter, 28 Nisan’da jandarmaca alınmıştır.',
        sutunlar: ['İş emri', 'Giriş', 'Araç', 'Sahibi', 'İş', 'Teslim'],
        satirlar: [
          ['114', '14.04.2014', 'Massey Ferguson 285', 'Y. Aktaş', 'Hidrolik', '16.04.2014'],
          ['118', '17.04.2014 Perşembe', 'Massey Ferguson 240', 'Taner Doğru (Ardıçlı)', 'Enjektör pompası, parça Erzurum’dan bekleniyor', '21.04.2014 Pazartesi 16.00'],
          ['119', '18.04.2014', 'Fiat 640', 'H. Bozkurt', 'Fren', '19.04.2014']
        ]
      },
      {
        id: 'kk-minibus', grup: 'Kayıtlar', tur: 'tablo', ad: 'Kars–Selim–Ardıçlı minibüs sefer defteri, 19 Nisan Cumartesi',
        aciklama: 'Hat sahibi her seferin kalkış, varış saatini ve ayrıntılı yolcu notunu defterine yazar. Defter yolcuların tanıdık olması nedeniyle isimlidir.',
        sutunlar: ['Sefer', 'Kalkış', 'Varış', 'Not'],
        satirlar: [
          ['1', 'Kars 09.00', 'Ardıçlı 10.50', '7 yolcu, kimsenin yükü yok'],
          ['2', 'Kars 17.30', 'Ardıçlı 19.20', 'Selçuk Karaca, 4 çuval yemle indi; Hatice Er, Zeynep Aydın'],
          ['3', 'Ardıçlı 20.00', 'Kars 21.50', 'Yolcu yok; son sefer, yarın 09.00']
        ]
      },
      {
        id: 'kk-serit', grup: 'Olay yeri', tur: 'bulmaca', tip: 'sirala', stil: 'yirtik', ad: 'Tandır külünden çıkan altı şerit',
        aciklama: 'Tandırda bulunan yarı yanmış kâğıt, okul defteri sayfasından şeritler hâlinde yırtılmış. Şeritler karışmış. Her şeridin bir mektup satırı olduğu görülüyor. Sıraya diz; mektubun ilk satırı bir hitapla başlar, sonuncu satırı imzayla biter.',
        kartlar: [
          { id: 'sa', t: 'Sevgili Hanife, bunu sana yarın verecektim; vermezsem de bir yerde dursun.' },
          { id: 'sb', t: 'Perşembe Selim’de tapuya gittim. Taşlıçeşme’deki payımın 40 dönümü satılmış.' },
          { id: 'sc', t: 'Satan, benim adıma vekâletle Rıfat Amca; vekâletnamedeki imza benim değil.' },
          { id: 'sd', t: 'Pazartesi ilk minibüsle Kars’a inip avukat Nevzat Bey’e itirazı yazdıracağım.' },
          { id: 'se', t: 'Taner’le hiçbir yere gitmem, kaçmam. Bana bir şey olursa sebep tapudur.' },
          { id: 'sf', t: 'Kimseye söyleme. Şirin. 18 Nisan, Cuma gecesi.' }
        ],
        dogru: ['sa', 'sb', 'sc', 'sd', 'se', 'sf'],
        acar: ['kk-mektup'],
        basari: 'Şeritler birleşti: Şirin’in Hanife’ye yazdığı, vermeye fırsat bulamadığı mektup. Jandarma Kriminal şeritleri birleştirme tutanağına bağladı.'
      },
      {
        id: 'kk-mektup', grup: 'Olay yeri', tur: 'rapor', ad: 'Mektup birleştirme tutanağı (Kriminal)', kilitli: true,
        alanlar: [['Tarih', '24 Nisan 2014'], ['Kurum', 'Kars Jandarma Kriminal Birimi'], ['Konu', 'Tandır külünde bulunan altı şerit']],
        metin: [
          'Altı şerit, okul defterinin aynı sayfasından yırtılmıştır. El yazısı, Şirin Karaca’nın okul defterlerindeki yazıyla yüz bakımdan örtüşür. Şeritlerin kenarları ocak sıcağıyla kavrulmuştur; mektup yırtıldıktan sonra ateşe atılmış, tam yanmamıştır.',
          'Birleştirilmiş metin: “Sevgili Hanife, bunu sana yarın verecektim; vermezsem de bir yerde dursun. Perşembe Selim’de tapuya gittim. Taşlıçeşme’deki payımın 40 dönümü satılmış. Satan, benim adıma vekâletle Rıfat Amca; vekâletnamedeki imza benim değil. Pazartesi ilk minibüsle Kars’a inip avukat Nevzat Bey’e itirazı yazdıracağım. Taner’le hiçbir yere gitmem, kaçmam. Bana bir şey olursa sebep tapudur. Kimseye söyleme. Şirin. 18 Nisan, Cuma gecesi.”',
          'Mektup 18 Nisan Cuma gecesi yazılmıştır. Alıcısına ulaşmamıştır.'
        ]
      },
      {
        id: 'kk-tapu', grup: 'Kayıtlar', tur: 'rapor', ad: 'Selim Tapu Sicil Müdürlüğü yazısı', kilitli: true,
        alanlar: [['Tarih', '28 Nisan 2014'], ['Kurum', 'Selim Tapu Sicil Müdürlüğü (savcılık talebi)'], ['Konu', 'Ardıçlı köyü Taşlıçeşme mevkii tarlası']],
        metin: [
          'Taşlıçeşme mevkiindeki 112 dönüm tarla, 2011’de Hasan Karaca’nın ölümüyle mirasçılara geçmiştir: Kader Karaca 1/8, Selçuk Karaca 7/16, Şirin Karaca 7/16.',
          '11 Şubat 2014’te, Şirin Karaca adına 6 Şubat 2014’te düzenlenmiş vekâletname ile, vekil Rıfat Karaca tarafından Şirin Karaca’ya düşen paydan 40 dönüm, Kars’tan Cemal Işık’a 96.000 TL bedelle satılmıştır. Bedel vekilin hesabına yatırılmıştır. Vekâletnamenin iki şahidinden biri Rıfat Karaca’nın damadıdır.',
          '17 Nisan 2014 Perşembe günü Şirin Karaca şahsen müdürlüğe başvurmuş, vekâletnamedeki imzanın kendisine ait olmadığını bildirerek itiraz ve kayıt inceleme talebinde bulunmuştur. Müdürlük, uygulama gereği vekil Rıfat Karaca’yı 18 Nisan 2014 Cuma günü 10.20’de telefonla bilgilendirmiştir; görüşme kaydı vardır.',
          'Bilirkişi, vekâletnamedeki imzanın Şirin Karaca’nın nüfus cüzdanı imzasından farklı olduğu kanaatindedir.'
        ]
      },
      {
        id: 'kk-devir', grup: 'Kayıtlar', tur: 'rapor', ad: 'Başsavcılık kararı ve devir yazısı',
        alanlar: [['Tarih', '2 Ekim 2014'], ['Kurum', 'Kars Cumhuriyet Başsavcılığı'], ['Konu', 'Şirin Karaca ölümü']],
        metin: [
          'Taner Doğru hakkında yeterli şüphe oluşmadığından kovuşturmaya yer olmadığına karar verilmiştir. Şirin Karaca ölümünün faili belirlenememiştir.',
          'Taner Doğru’nun yerleşim yerini İstanbul’a taşıması, dinlenmesi gereken bir tanığın da İstanbul’da bulunması nedeniyle evrakın İstanbul’a devrine karar verilmiştir.',
          'Evrakın ekleri: Ek-1 olay yeri krokisi, Ek-2 otopsi raporu, Ek-4 şerit tutanağı, Ek-5 sevk yazısı. Ek-3 dosyada yoktur.'
        ]
      },
      {
        id: 'kk-taner1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Taner Doğru', kisi: 'Taner Doğru',
        satirlar: [
          { k: 'C', id: 'kk-tn1a', t: 'Cumartesi akşamı köyde değildim; Erzurum’da amcamın oğlu Yaşar’ın yanındaydım, Pazar akşamı döndüm.' },
          { k: 'C', id: 'kk-tn1b', t: 'Şirin’le aramızda bir şey yoktu; hiç konuşmadık bile.' },
          { k: 'C', id: 'kk-tn1c', t: 'Yüzümdeki morluk bir düşmedir.' },
          { k: 'C', id: 'kk-tn1d', t: 'Ben çoban adamım; bir kızı kaçırmayı aklımdan bile geçirmedim.' },
          { k: 'G', t: 'Sol gözünün altı mor; ellerini ovuşturuyor, gözleri kapıda.' }
        ]
      },
      {
        id: 'kk-selcuk1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Selçuk Karaca', kisi: 'Selçuk Karaca',
        satirlar: [
          { k: 'C', id: 'kk-sc1a', t: 'Cumartesi akşamı Kars’taydım, Halil Dayı’nın evinde yattım. Pazar sabahı köye döndüm, kardeşimin kaçtığını o zaman duydum.' },
          { k: 'C', id: 'kk-sc1b', t: 'Kız kardeşime hayatımda elimi kaldırmadım.' },
          { k: 'C', id: 'kk-sc1c', t: 'O Cumartesi Taner’le karşılaşmadım, onu görmedim.' },
          { k: 'C', id: 'kk-sc1d', t: 'Amcam bana baba gibidir; ne biliyorsa söyler.' },
          { k: 'G', t: 'Sağ elinin boğumları yarılmış, sargısız.' }
        ]
      },
      {
        id: 'kk-rifat1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Rıfat Karaca', kisi: 'Rıfat Karaca',
        satirlar: [
          { k: 'C', id: 'kk-rf1a', t: 'Cumartesi akşamı 22.30’da evimin önünde oturuyordum; Taner’in traktörüyle köyden çıktığını, yanında Şirin’i gördüm. Traktörün sesini tanırım.' },
          { k: 'C', id: 'kk-rf1b', t: 'Şirin’in arazi işlerinden haberi yoktu; benden bir şey sormadı.' },
          { k: 'C', id: 'kk-rf1c', t: 'Ben muhtarım; bu gibi işlerde iki aileyi barıştırmak benim görevimdir.' },
          { k: 'C', id: 'kk-rf1d', t: 'Cumartesi akşamı eve kapandım, gece yarısına kadar hiçbir yere gitmedim.' },
          { k: 'G', t: 'Tespihini aralıksız çekiyor; sorulara geç cevap veriyor.' }
        ]
      },
      {
        id: 'kk-hanife1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Hanife Er', kisi: 'Hanife Er',
        satirlar: [
          { k: 'C', id: 'kk-hn1a', t: 'Şirin kaçacağını bana söylemişti; Taner’le gidecekti, çok mutluydu.' },
          { k: 'C', id: 'kk-hn1b', t: 'Cumartesi akşamı son görüşmemiz 18.00 civarı, çeşmedeydi; ondan sonra eve gidip yattım.' },
          { k: 'C', id: 'kk-hn1c', t: 'Şirin’in tapuyla, amcasıyla bir derdi yoktu; bana hiç söylemedi.' },
          { k: 'G', t: 'Yazmasının ucunu parmağına dolayıp duruyor; gözlerini kaçırıyor.' }
        ]
      },
      {
        id: 'kk-selcuk2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Selçuk Karaca (2)', kisi: 'Selçuk Karaca', kilitli: true,
        satirlar: [
          { k: 'C', id: 'kk-sc2a', t: 'Cumartesi 19.20’de minibüsle köye döndüm, yem çuvallarını ahıra koydum. 21.50’de kahvede amcam yanıma geldi: “Taner Şirin’i köprüde bekliyor, git gör” dedi.' },
          { k: 'C', id: 'kk-sc2b', t: '22.15’te köprüye gittim, Taner oradaydı. Kızı sordum, “gelmedi” dedi. Yumruklaştık, yüzünü benim ellerim mosmor etti. 22.45’te ayrıldım.' },
          { k: 'C', id: 'kk-sc2c', t: 'Eve dönerken 23.10 sularında amcamın Hilux’unun farsız, depo yolundan geldiğini gördüm. “Hayvanlara su vermiştir” dedim kendi kendime.' },
          { k: 'C', id: 'kk-sc2d', t: 'Cuma akşamı çeşmede Şirin’i Taner’le konuşurken gördüm, tokat attım. Pazar sabahı kızı evde bulamayınca “kaçtı” dediler, ben de inandım. Bunun için kendime hâlâ kızıyorum.' },
          { k: 'G', t: 'Ellerini dizlerinin arasına sıkıştırıyor; başı önünde.' }
        ]
      },
      {
        id: 'kk-hanife2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Hanife Er (2)', kisi: 'Hanife Er', kilitli: true,
        satirlar: [
          { k: 'C', id: 'kk-hn2a', t: 'Cumartesi 20.15’te çeşmede Şirin’le konuştuk. “Amcam benimle depo yolunda konuşmak istiyor, kimse bilmesin; mektubu dönüşte sana veririm,” dedi. Cebinde katlı bir kâğıt vardı.' },
          { k: 'C', id: 'kk-hn2b', t: 'Şirin Taner’le kaçmazdı. Onu sever miydi, bilmem; ama “tapuya gideceğim” diyordu. Cuma günü bana bir tapudan, vekâletten söz etti, ben anlamadım.' },
          { k: 'C', id: 'kk-hn2c', t: 'Pazar günü Rıfat Amca annemin yanına geldi: “Hanife’ye söyle, Şirin kaçtı desin, Taner’le gittiğini söylemişti desin.” Ağabeyim Adem muhtarın hayvanlarını güdüyor, borcu var; ben de “peki” dedim.' },
          { k: 'G', t: 'Yutkunuyor; elleri titriyor, sesi çok kısık.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'kk-c1', ifade: 'kk-rf1a', kanit: 'kk-servis', satir: 'r1', acar: ['kk-tapu'], sonuc: 'Rıfat Karaca, Cumartesi akşamı Taner’in traktörüyle köyden çıkıldığını söylemişti; servis defterine göre Taner’in traktörü 17 Nisan’dan 21 Nisan’a kadar serviste. Muhtarın anlattığı şey olamaz. Muhtarın ailedeki mal işleri araştırıldı; Tapu Müdürlüğü’nün yazısı geldi.' },
      { id: 'kk-c2', ifade: 'kk-sc1a', kanit: 'kk-minibus', satir: 'r1', acar: ['kk-selcuk2'], sonuc: 'Selçuk Karaca Cumartesi akşamı Kars’ta olduğunu söylemişti; minibüs defteri onu 19.20’de dört çuval yemle köye indirmiş. Selçuk yeniden sorgulandı.' },
      { id: 'kk-c3', ifade: 'kk-hn1a', kanit: 'kk-mektup', satir: 'm1', acar: ['kk-hanife2'], sonuc: 'Hanife Er, Şirin’in Taner’le kaçmayı planladığını söylemişti; Şirin’in kendi mektubunda “Taner’le hiçbir yere gitmem, kaçmam” yazıyor. Hanife yeniden sorgulandı.' },
      { id: 'kk-c4', ifade: 'kk-tn1a', kanit: 'kk-selcuk2', satir: 'kk-sc2b', acar: [], sonuc: 'Taner Doğru Cumartesi gecesi Erzurum’da olduğunu söylemişti; Selçuk Karaca onunla 22.15’te köprüde yumruklaştığını söylüyor. Morluk düşmeden değil, o kavgadan.' }
    ],
    rapor: {
      katil: {
        soru: 'Şirin Karaca’yı kim öldürdü?',
        secenekler: [
          { id: 'kk-taner', t: 'Taner Doğru' }, { id: 'kk-selcuk', t: 'Selçuk Karaca' }, { id: 'kk-rifat', t: 'Rıfat Karaca' },
          { id: 'kk-hanife', t: 'Hanife Er' }, { id: 'kimse', t: 'Kimse; kaza ya da intihar' }
        ],
        dogru: 'kk-rifat'
      },
      yontem: {
        soru: 'Nasıl?',
        secenekler: [
          { id: 'bogdu', t: 'Şirin köy dışında bir yerde boğuldu; “kaçtı” hikâyesi ve not, kimse aramasın diye sonradan kuruldu.' },
          { id: 'kavga', t: 'Şirin köprüdeki bir kavgada kazayla öldü; korkan taraflar cesedi saklayıp “kaçtı” hikâyesini yaydı.' },
          { id: 'namus', t: 'Aile meclisinin kararıyla namus gerekçesiyle öldürüldü; “kaçtı” hikâyesi cesedi gizlemek için kuruldu.' },
          { id: 'kacti', t: 'Şirin gerçekten sevgilisiyle kaçtı; yolda ayrıldı, dönüşte yabancı biri tarafından öldürüldü.' }
        ],
        dogru: 'bogdu'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'arazi', t: 'Sahte vekâletle satılan payı için tapuya gidip itiraz edecekti; bu satışı yapanı mahvedecekti.' },
          { id: 'namus', t: 'Gizli ilişkisi ailenin onurunu lekelediği için; ailenin erkekleri bunu temizlemek istedi.' },
          { id: 'ret', t: 'Birinin evlenme teklifini reddetti; reddedilmenin öfkesi bir cinayete dönüştü.' },
          { id: 'miras', t: 'Evlenip köyden giderse payı eşinin ailesine geçecekti; buna engel olmak istendi.' }
        ],
        dogru: 'arazi'
      },
      kanit: {
        anahtar: ['kk-olay', 'kk-otopsi', 'kk-bildirim', 'kk-servis', 'kk-minibus', 'kk-mektup', 'kk-tapu', 'kk-devir', 'kk-taner1', 'kk-selcuk1', 'kk-rifat1', 'kk-hanife1', 'kk-selcuk2', 'kk-hanife2'],
        agirlar: ['kk-mektup', 'kk-tapu', 'kk-selcuk2', 'kk-hanife2', 'kk-servis', 'kk-minibus'],
        agir: 2
      }
    },
    iz: {
      belge: 'kk-devir', satir: 'm2',
      bulundu: 'Eklerde Ek-1, Ek-2, Ek-4 ve Ek-5 sayılıyor; Ek-3 yok. Ek-2 ile Ek-4’ün arasında kurumuş bir karanfil yaprağı. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: Ek-3, Tapu Müdürlüğü yazısının suretiydi; Taşlıçeşme’yi 2016’da bir sanayi yatırımcısına satan tüccarın işine yaradı. Sayfa Mart 2017’de çıkarıldı.',
      kart: {
        baslik: 'Dosya zimmet kartı: 2014/0422',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '08.10.2014 | giriş | H. Kalın    | -',
          '19.01.2015 | çıkış | H. Kalın    | N.D.',
          '26.01.2015 | iade  | H. Kalın    | N.D.',
          '15.03.2017 | çıkış | H. Kalın    | S.E.',
          '20.09.2017 | iade  | H. Kalın    | S.E.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle.'
      }
    },
    itiraf: [
      'Rıfat Karaca (70), 2026’da Selim Jandarma Karakolu’na bastonuyla yürüyerek geldi, ifadesini ayakta vermek istedi. Kader Karaca (61) kapıdaydı.',
      '“Kardeşim Hasan ölünce kızın payını ben yönettim. Kooperatif borcum için kırk dönümü Cemal’e sattım; imzayı ben attım, şahitlerden biri damadımdı. Perşembe tapudan aradılar, Şirin gitmiş. Cumartesi öğleden sonra bana geldi: “Pazartesi Kars’a, tapuya, avukata.” “Akşam konuşuruz, depo yoluna gel, kimse duymasın,” dedim. Konuşmadık. Yazmasıyla sıktım; durduğumda kızın nefesi yoktu.',
      'Cebinden Hanife’ye yazılmış mektup çıktı; yırttım, tandıra attım. Okul defterinden bir sayfa koparıp “Beni arama. Taner’le gidiyorum” yazdım, yastığına bıraktım. Selçuk’a “Taner köprüde bekliyor” dedim; kavga etsin, iş namus meselesine benzesin istedim. Pazar sabahı bildirimi ben verdim.”',
      'Hanife Er (31) Kars’ta öğretmen. Taner Doğru (36) İstanbul’da; Kader Karaca’ya yazdığı mektupla af diledi. Taşlıçeşme’deki arazide bugün bir fabrika inşaatı var.'
    ]
  });

  var AKS = K.aksam.filter(function (w) { return !/dogrula|kanitla|goren|kim gordu/.test(w); });
  var KK = {
    sirin: ['sirin', 'maktul', 'olen kiz', 'kiz kardes', 'kizin', 'kizi ', 'kardesin', 'tokat', 'elini kaldir', 'yegen', 'iliskin', 'iliskiniz', 'araniz', 'nasil biri'],
    kacir: ['kacir', 'kacti', 'kacma', 'kacan', 'kaciyor', 'gelenek', 'barisma', 'baris', 'kacmis', 'gelin', 'kacacag', 'kacar', 'kacis', 'bildirim', 'bildirdi', 'ihbar'],
    not: ['=not', 'notu', 'yastik', 'beni arama', 'birakilan', 'okul defter'],
    mektup: ['mektup', 'serit', 'tandir', 'yirtik', 'kul ', 'yanmis', 'zeliha'],
    tapu: ['tapu', 'vekalet', 'arazi', 'tarla', 'taslicesme', 'donum', 'satis', 'noter', 'cemal', 'kooperatif', 'sahte imza', 'imza'],
    traktor: ['traktor', 'massey', 'servis', 'enjektor', 'pompa', 'makine'],
    minibus: ['minibus', 'kars', 'cuval', 'halil', 'yem', 'otogar', 'seferi'],
    kopru: ['kopru', 'dere', 'bulus', 'bekle', 'karsilas'],
    morluk: ['yumruk', 'kavga', 'doves', 'morluk', 'moraran', 'gozunun alt', 'yara', 'elindeki', 'bogum', 'yaralan'],
    depo: ['depo', 'hazne', 'sulama', 'ceset', 'cesedi', 'sabri', 'cobani', 'bulundu', 'kuzey'],
    hilux: ['hilux', 'kamyonet', 'pikap', 'pickup', 'farsiz', 'arac', 'araba', 'lastik'],
    taner: ['taner', 'cobani', 'traktorcu', 'genc', 'damat', 'sevgili', 'asik'],
    selcuk: ['selcuk', 'abisi', 'agabey', 'abin', 'agabeyin'],
    rifat: ['rifat', 'muhtar', 'amca', 'amcan', 'amcasi', 'tespih'],
    hanife: ['hanife', 'arkadas', 'komsu', 'cesme'],
    kader: ['kader', 'anne', 'annesi', 'annen'],
    adem: ['adem', 'borc', 'hayvan', 'cobanlik', 'koyun'],
    karar: ['istanbul', 'devredil', 'savcilik', 'karar', 'kovusturma', 'jandarma', 'karakol']
  };
  var KK_KONU = 'o akşam, kız kaçırma geleneği, bırakılan not, köprü ve kavga, tapu ve arazi, traktör, minibüs, depo ve ceset, mektup şeritleri';
  function DOG(t) { return { id: 'dogrula', w: 1.4, k: ['dogrula', 'kim gordu', 'tanigin', 'kanitla', 'seni goren', 'sizi goren', 'tanik', 'gormedi', 'gorulmedi', 'gorenler'], c: t }; }

  S.ornekEkle('kiz-kacirma', {
    _: [
      { baslik: 'Kız kaçırma', sorular: ['Yörede kız kaçırma nasıl işler?', 'Kaçırma sonrası ne olur, barışma nasıl yapılır?', 'Yastıktaki notu kim buldu?'] },
      { baslik: 'Belge', sorular: [{ q: 'Traktör serviste miydi?', gerek: { okundu: 'kk-servis' } }, { q: 'Cumartesi akşamı minibüsle kim geldi?', gerek: { okundu: 'kk-minibus' } }, { q: 'Tandırda bulunan kâğıt nedir?', gerek: { okundu: 'kk-olay' } }] }
    ],
    'kk-taner': [{ baslik: 'Taner', sorular: ['Şirin’le nasıl tanıştınız?', 'Köprüde kimi bekledin?', 'Neden karakola kendin geldin?'] }],
    'kk-selcuk': [{ baslik: 'Selçuk', sorular: ['Kız kardeşinle son konuşman?', 'Taner’den neden nefret ediyorsun?', 'Elindeki yara nereden?'] }],
    'kk-rifat': [{ baslik: 'Rıfat', sorular: ['Aile arazileri kimde?', 'Neden bildirimi siz verdiniz?', 'Barışma nasıl yapılırdı?'] }],
    'kk-hanife': [{ baslik: 'Hanife', sorular: ['Şirin sana en son ne anlattı?', 'Çeşmede ne konuştunuz?', 'Neden bu kadar emin konuşuyorsun?'] }]
  });

  /* ---------- Taner ---------- */
  S.ekle('kk-taner', {
    ad: 'Taner', konuAdlari: KK_KONU,
    agirlar: ['kk-selcuk2', 'kk-mektup', 'kk-hanife2'],
    serbest: ['Çobanlıkla ilgili bir şey sorun, ona cevap veririm.', 'Anlamadım. Şirin’i mi soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Taner Doğru. Yirmi dört yaşındayım. Çobanım, bir de traktörüm var, çiftçinin işini görürüm.' },
      { id: 'aksam', k: k(AKS, ['erzurum', 'amcamin oglu']), ifade: { id: 'kk-tn1a', t: 'Cumartesi akşamı köyde değildim, Erzurum’daydım.' }, c: function (x) {
          if (x.goster('kk-selcuk2') || x.celiski('kk-c4')) return 'Köydeydim. Köprüde bekledim, gece yarısından sonra bile. Şirin gelmedi. [Gözlem: Sol gözünün altına dokunuyor.]';
          return 'Cumartesi akşamı köyde değildim; Erzurum’da amcamın oğlu Yaşar’ın yanındaydım, Pazar akşamı döndüm.';
        } },
      DOG('Erzurum’da Yaşar vardı; ama kimse sorulduğunda hatırlamaz, ben sessiz adamım.'),
      { id: 'sirin', k: KK.sirin, ifade: { id: 'kk-tn1b', t: 'Şirin’le aramızda bir şey yoktu; hiç konuşmadık bile.' }, c: function (x) {
          if (x.goster('kk-mektup') || x.goster('kk-hanife2')) return 'Konuştuk, Cuma günü çeşmede. “Cumartesi köprüde buluşalım, sana bir şey anlatacağım” dedi. Kaçmaktan söz etmedi. [Gözlem: Başını eğiyor.]';
          return 'Şirin’le aramızda bir şey yoktu; hiç konuşmadık bile. Komşu çocuğuydu.';
        } },
      { id: 'kacir', k: KK.kacir, ifade: { id: 'kk-tn1d', t: 'Ben çoban adamım; bir kızı kaçırmayı aklımdan bile geçirmedim.' }, c: 'Kız kaçırmayı babalarımız yapardı. Ben çoban adamım, bir kızı kaçırmayı aklımdan bile geçirmedim. Ailesinden istemeye giderdim, vermezlerdi belki.' },
      { id: 'kopru', k: KK.kopru, c: function (x) { return (x.goster('kk-selcuk2') || x.celiski('kk-c4')) ? 'Köprüde bekledim, gece yarısından sonra bile. Şirin gelmedi. [Gözlem: Sol gözünün altına dokunuyor.]' : 'Köprü, köy çıkışındaki taş köprüdür; çobanlar suyu orada içirir. O gece orada olmadım.'; } },
      { id: 'morluk', k: KK.morluk, ifade: { id: 'kk-tn1c', t: 'Yüzümdeki morluk bir düşmedir.' }, c: function (x) {
          if (x.goster('kk-selcuk2') || x.celiski('kk-c4')) return 'Selçuk geldi. “Kızıma ne yaptın” dedi, sordu; “gelmedi” dedim, inanmadı. Yumruklaştık. Ben ona vurmadım, ellerimi kaldırmadım bile. [Gözlem: Gözünün altını ovuyor.]';
          return 'Yüzümdeki morluk bir düşmedir. Taşlı yoldan inerken kayıp düştüm.';
        } },
      { id: 'traktor', k: KK.traktor, c: function (x) { return x.goster('kk-servis') ? 'Evet, traktör serviste. Pompa Erzurum’dan gelecekti, Pazartesi aldım. O akşam zaten hiçbir yere gidemezdim.' : 'Traktör bozuktu, Perşembeden beri Selim’de serviste. Pompa Erzurum’dan gelecekti.'; } },
      { id: 'selcuk', k: KK.selcuk, c: function (x) { return x.goster('kk-selcuk2') ? 'Selçuk Şirin’in ağabeyi. Köprüde gelen oydu. Elleri sert, ama onu suçlamıyorum; kardeşini aramıştı. [Gözlem: Omuz silkiyor.]' : 'Selçuk Şirin’in ağabeyi. Benden hoşlanmaz; “çoban kısmeti” der.'; } },
      { id: 'rifat', k: KK.rifat, c: function (x) { return x.goster('kk-tapu') ? 'Muhtar Rıfat Amca... tapu işini bilmiyordum. Şirin “bir şey anlatacağım” derken bunu mu demek istedi?' : 'Muhtar Rıfat Amca köyün büyüğü. Barışmayı o yapar. Bana hep soğuk baktı.'; } },
      { id: 'hanife', k: KK.hanife, c: 'Hanife Şirin’in en yakın arkadaşı. Çeşmede ikisi hep fısıldaşırdı.' },
      { id: 'mektup', k: KK.mektup, c: function (x) { return x.goster('kk-mektup') ? 'Şirin yazmış bunu... “Taner’le hiçbir yere gitmem” diyor. Biliyordum zaten. Kaçmak onun işi değildi. [Gözlem: Sessiz kalıyor.]' : 'Bir mektup mu? Benim haberim yok.'; } },
      { id: 'tapu', k: KK.tapu, c: function (x) { return x.goster('kk-tapu') ? 'Kırk dönüm satılmış... Şirin’e söylememişler. O “bir şey anlatacağım” dedi, demek buymuş.' : 'Tapu, arazi, bunlar benim işim değil. Ben kendi kirami bile ödeyemem.'; } },
      { id: 'depo', k: KK.depo, c: 'Eski sulama deposu... Çocukken oraya iner, taş atardık. Oraya hiç gitmedim o gece.' },
      { id: 'kader', k: KK.kader, c: 'Kader Teyze çok iyi bir kadındır. Kızını kaybetti; yüzüne bakamıyorum.' },
      { id: 'sabah', w: 1.3, k: K.sabah, c: 'Pazar sabahı erkenden Erzurum yoluna çıktım; Selçuk beni aramaya gelecek diye korktum. Salı günü haberi duyunca teslim oldum.' },
      { id: 'para', k: k(K.para, ['maas', 'kira']), c: 'Çobanlıktan, traktör işinden geçinirim. Zengin değilim.' },
      { id: 'karar', k: KK.karar, c: 'Dosya İstanbul’a gitmiş. Ben oraya taşındım, bir tamirhanede çalışıyorum. Köyü hiç özlemedim, Şirin’i özlerim.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('kk-tapu') ? 'Tapuyu satan kim? Şirin ondan korkuyordu galiba. Ama ben kimseyi suçlamam.' : 'Selçuk’tan şüpheleniyorum; ama kardeşini öldürür mü, bilemem. Namus derdi değil, başka bir şey var gibi.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Ben Şirin’in kılına dokunmadım. [Gözlem: Gözleri doluyor.]' }
    ],
    devam: { aksam: true, kopru: true, sirin: true, katil: 'Söyledim, yapmadım.' },
    belge: {
      'kk-selcuk2': '[Gözlem: İkinci satırda duruyor.] Selçuk anlatmış demek. Doğru.',
      'kk-mektup': '[Gözlem: Mektubun son satırında bekliyor.] Şirin yazmış bunu.',
      'kk-servis': 'Traktör orada. Pazartesi aldım.',
      'kk-tapu': 'Tapu yazısı... Bunu bilmiyordum.',
      'kk-otopsi': '[Gözlem: Gözlerini kapatıyor.] Okuyamam bunu.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  /* ---------- Selçuk ---------- */
  S.ekle('kk-selcuk', {
    ad: 'Selçuk', konuAdlari: KK_KONU,
    agirlar: ['kk-minibus', 'kk-selcuk2', 'kk-hanife2'],
    serbest: ['Hayvan ve yem işlerinden anlarım; onu sorun.', 'Anlamadım. Kardeşimi mi soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Selçuk Karaca. Yirmi yedi yaşındayım. Babam ölünce hayvanlara ben baktım. Şirin’in ağabeyiyim.' },
      { id: 'aksam', k: k(AKS, ['kars', 'halil']), ifade: { id: 'kk-sc1a', t: 'Cumartesi akşamı Kars’taydım, Halil Dayı’nın evinde yattım.' }, c: function (x) {
          if (x.goster('kk-minibus') || x.celiski('kk-c2')) return 'Döndüm. 19.20’de minibüsle indim. Köyde olduğumu söylersem ilk beni suçlarlar diye korktum. [Gözlem: Boğumlarına bakıyor.]';
          return 'Cumartesi akşamı Kars’taydım, Halil Dayı’nın evinde yattım. Pazar sabahı köye döndüm, kardeşimin kaçtığını o zaman duydum.';
        } },
      DOG('Halil Dayı bilir; Kars’ta ben ne zaman gitsem ona uğrarım.'),
      { id: 'sirin', k: KK.sirin, ifade: { id: 'kk-sc1b', t: 'Kız kardeşime hayatımda elimi kaldırmadım.' }, c: function (x) {
          if (x.goster('kk-selcuk2') || x.goster('kk-hanife2')) return 'Cuma akşamı tokat attım. Bir tek. Taner’le konuşurken görmüştüm. Hâlâ pişmanım. [Gözlem: Elini ağzına götürüyor.]';
          return 'Kız kardeşime hayatımda elimi kaldırmadım. Dişimi sıksam da kaldırmadım.';
        } },
      { id: 'kopru', k: k(KK.kopru, KK.morluk), ifade: { id: 'kk-sc1c', t: 'O Cumartesi Taner’le karşılaşmadım.' }, c: function (x) {
          if (x.goster('kk-selcuk2') || x.celiski('kk-c2')) return 'Köprüde kavga ettik, evet. Amcam “Taner Şirin’i bekliyor” dedi, gittim. Elimdeki yara Taner’in yüzünden. [Gözlem: Sağ elini kapatıyor.]';
          return 'O Cumartesi Taner’le karşılaşmadım. Onu çok görmem, çobandır, dağdadır.';
        } },
      { id: 'kacir', k: KK.kacir, c: 'Kız kaçırma bizde utanç değildir, pazarlıktır. Ama kardeşim böyle bir şeye kalkışmazdı. İlk gün inandım, sonra içim kaldı.' },
      { id: 'rifat', k: KK.rifat, ifade: { id: 'kk-sc1d', t: 'Amcam bana baba gibidir; ne biliyorsa söyler.' }, c: function (x) {
          if (x.goster('kk-tapu') || x.celiski('kk-c1')) return 'Amcam bana baba gibidir... Tapu mu? Bilmiyordum. O gece “Taner bekliyor” demişti. Neden bana söyledi? [Gözlem: Gözlerini kısıyor.]';
          return 'Amcam bana baba gibidir; ne biliyorsa söyler. Muhtar adam, işi barıştırmak.';
        } },
      { id: 'hilux', k: KK.hilux, c: function (x) { return x.goster('kk-selcuk2') ? 'Amcamın Hilux’u depo yolundan geldi, farsız. O saatte neden oradaydı? Düşünmek istemiyorum. [Gözlem: Yutkunuyor.]' : 'Amcamın Hilux’u var, eski bir kamyonet. Her yere onunla gider.'; } },
      { id: 'taner', k: KK.taner, c: 'Taner çoban. Şirin’e baktığını biliyordum. Mektup istemedi, kaçıracak cesareti yoktu.' },
      { id: 'hanife', k: KK.hanife, c: 'Hanife Şirin’in arkadaşı. Çeşmede sık sık beraberdiler.' },
      { id: 'kader', k: KK.kader, c: 'Annem iki gündür ağlıyor. “Kızım kaçmaz” diyor. Ben ona “kaçtı” diye inandırmak istedim.' },
      { id: 'tapu', k: KK.tapu, c: function (x) { return x.goster('kk-tapu') ? 'Kırk dönüm... Amcam bizim paydan mı sattı? Şirin bunu öğrenmiş. Yani... [Gözlem: Sandalyede geriye yaslanıyor.]' : 'Arazi anamızdan babamızdan kaldı; kimse satmadı, bildiğim bu.'; } },
      { id: 'minibus', k: KK.minibus, c: function (x) { return x.goster('kk-minibus') ? 'Minibüs defterinde adım var, haklısınız. Dört çuval yem aldım, ahıra koydum.' : 'Kars’tan yem alıp köye dönmüştüm, bir çuval ya da iki.'; } },
      { id: 'sabah', w: 1.3, k: K.sabah, c: 'Pazar sabahı annemin çığlığıyla uyandım. Kardeşimin yatağı boştu, yastıkta not. Okudum, dişlerimi sıktım.' },
      { id: 'depo', k: KK.depo, c: 'Depoyu tanırım, çocukken saklambaç oynardık. Orada bulunacağını hiç düşünmedim.' },
      { id: 'karar', k: KK.karar, c: 'Dosya İstanbul’a gitmiş. Ben burada kaldım, köyün içinde yaşıyorum; herkes bana bakıyor.' },
      { id: 'para', k: K.para, c: 'Paradan söz edilmedi bizim evde. Hayvan, yem, tarla; o kadar.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('kk-selcuk2') ? 'Taner’in kızı kaçırdığını sandım. Ama amcamın Hilux’u... Amcam mı? Bilmiyorum, söyleyemem.' : 'Taner. Kimse onun gibi bir gece ortadan kaybolmaz.'; } },
      { id: 'katil', k: K.katil, c: 'Ben kız kardeşimi öldürür müyüm? [Gözlem: Yumruğunu sıkıp bırakıyor.]' }
    ],
    devam: { aksam: true, kopru: true, sirin: true, katil: 'Başka bir şey söylemeyeceğim.' },
    belge: {
      'kk-minibus': '[Gözlem: İkinci satıra bakıyor.] Evet. Dört çuval.',
      'kk-selcuk2': 'Bunu ben söyledim. Artık saklayacak bir şeyim yok.',
      'kk-hanife2': 'Hanife... Şirin’in amcayla konuşacağını bilmiyordum.',
      'kk-tapu': '[Gözlem: Tapu yazısını iki kez okuyor.] Amcam...',
      'kk-mektup': '[Gözlem: Mektuba uzun bakıyor.] Taner’le gitmezmiş. Bunu ben de biliyordum.',
      'kk-bildirim': 'Notu ben görmedim; amcam okudu bana.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  /* ---------- Rıfat ---------- */
  S.ekle('kk-rifat', {
    ad: 'Rıfat', konuAdlari: KK_KONU,
    agirlar: ['kk-tapu', 'kk-mektup', 'kk-selcuk2', 'kk-hanife2'],
    serbest: ['Köy işlerinden bir şey sorun, ona cevap veririm.', 'Anlamadım. Yeğenimi mi soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Rıfat Karaca. Elli sekiz yaşındayım. On iki yıldır köyün muhtarıyım. Kardeşim Hasan öldü, ailenin büyüğü ben kaldım.' },
      { id: 'aksam', k: k(AKS, ['22 30', 'traktor']), ifade: { id: 'kk-rf1a', t: '22.30’da evimin önünde oturuyordum; Taner’in traktörüyle köyden çıktığını, yanında Şirin’i gördüm.' }, c: function (x) {
          if (x.goster('kk-servis') || x.celiski('kk-c1')) return 'Traktörün... yanılmış olabilirim. Karanlıktı, bir motor sesi vardı. Taner’in sandım. [Gözlem: Tespihi durdu.]';
          return 'Cumartesi akşamı 22.30’da evimin önünde oturuyordum; Taner’in traktörüyle köyden çıktığını, yanında Şirin’i gördüm. Traktörün sesini tanırım.';
        } },
      DOG('Evde karım vardı, komşu Memik de çay içmeye geldi; ama gece yarısı kimse benimle değildi.'),
      { id: 'traktor', k: KK.traktor, c: function (x) { return x.goster('kk-servis') ? 'Serviste olduğunu bilmiyordum. Motor sesi dediğim başka bir şey demek. [Gözlem: Boğazını temizliyor.]' : 'Taner’in kırmızı Massey’si var, sesi yüz metreden bilinir.'; } },
      { id: 'tapu', k: KK.tapu, ifade: { id: 'kk-rf1b', t: 'Şirin’in arazi işlerinden haberi yoktu; benden bir şey sormadı.' }, c: function (x) {
          if (x.goster('kk-tapu')) return 'Satış doğru. Kooperatif borcum vardı; Şirin’in payından kırk dönüm sattım. Kızın haberi yok sanıyordum. Tapu beni aradı, evet, Cuma sabahı. [Gözlem: Tespihi sıkıyor.]';
          return 'Şirin’in arazi işlerinden haberi yoktu; benden bir şey sormadı. Aile tarlaları ortak, bir şeyi ben yönetiyorum.';
        } },
      { id: 'kacir', k: KK.kacir, ifade: { id: 'kk-rf1c', t: 'Ben muhtarım; iki aileyi barıştırmak benim görevimdir.' }, c: 'Ben muhtarım; iki aileyi barıştırmak benim görevimdir. Kız kaçtı mı, barışılır; ağabeyi öfkelenir, ben yatıştırırım. Hep böyle yapılmıştır.' },
      { id: 'not', k: KK.not, c: function (x) { return x.goster('kk-mektup') ? 'Notu ben okudum, evet; Şirin yazdı sandım. Okul defteri kâğıdı, onun kâğıdı. [Gözlem: Gözlerini ovuşturuyor.]' : 'Notu Kader buldu, ben sonra okudum. “Beni arama, Taner’le gidiyorum.” Kızın yazısıydı sandım.'; } },
      { id: 'sirin', k: KK.sirin, c: function (x) { return x.goster('kk-tapu') ? 'Şirin akıllıydı, evet. Cumartesi öğleden sonra bana geldi, “tapuya gideceğim” dedi. [Gözlem: Kısa bir sessizlik.]' : 'Şirin iyi kızdı. Öksüz kaldığında ona babalık ettim.'; } },
      { id: 'selcuk', k: KK.selcuk, c: function (x) { return x.goster('kk-selcuk2') ? 'Selçuk’a o gece kahvede “Taner köprüde” dedim, doğru. Gidip kavga etmesi için değil, bakıp dönmesi içindi. [Gözlem: Başını yana çeviriyor.]' : 'Selçuk sinirli çocuktur; yeğenimdir, severim.'; } },
      { id: 'taner', k: KK.taner, c: 'Taner’i küçükten beri tanırım. Çobandır, adı çıkmamış ama kızı da kaçırmaz zannederdim.' },
      { id: 'hilux', k: KK.hilux, ifade: { id: 'kk-rf1d', t: 'Cumartesi akşamı eve kapandım, gece yarısına kadar hiçbir yere gitmedim.' }, c: function (x) {
          if (x.goster('kk-selcuk2') || x.celiski('kk-c2')) return 'Hilux’u o gece depo yoluna sürdüm; hayvanlara su koymaya gitmiştim. Çok geç değildi, 23.00. [Gözlem: Kaşları çatılıyor.]';
          return 'Hilux eski ama sağlam. Ben o gece eve kapandım, gece yarısına kadar hiçbir yere gitmedim.';
        } },
      { id: 'hanife', k: KK.hanife, c: function (x) { return x.goster('kk-hanife2') ? 'Hanife kızı... küçük bir kız, ağzı gevşek. Annesine yardım ederim, borç var. Ama onun söylediği doğru olmayabilir. [Gözlem: Sesini yükseltiyor.]' : 'Hanife iyi çocuktur; annesine ben el uzatırım.'; } },
      { id: 'adem', k: KK.adem, c: 'Adem benim hayvanları güder, kimseye borçlu değilim, o bana borçludur. Yardımım olmasa evleri açlıktan ölür.' },
      { id: 'mektup', k: KK.mektup, c: function (x) { return x.goster('kk-mektup') ? 'Kâğıt şeritleri... tandırda mı bulunmuş? Bana ne? Çocuklar yakmıştır. [Gözlem: Gözlerini tavana dikiyor.]' : 'Tandır külünden kâğıt mı çıkmış? Çocuklar oraya ne bulursa atar.'; } },
      { id: 'depo', k: KK.depo, c: function (x) { return x.goster('kk-selcuk2') ? 'O depo benim hayvanlarımın suyu içindir. Cesedi orada bulmaları... tesadüf. [Gözlem: Elleri titriyor.]' : 'Eski sulama deposu... Kuruyalı yıllar oldu, çocukların oyun yeri. Cesedi orada bulmaları çok acı.'; } },
      { id: 'kader', k: KK.kader, c: 'Kader gelinim, kardeşimin dul karısı. Ona bakarım, evinin direği benim.' },
      { id: 'sabah', w: 1.3, k: K.sabah, c: 'Pazar sabahı yedi civarı Kader aradı; notu gösterdi. Ben okuyup karakola gittim, barışmayı konuşmak için.' },
      { id: 'para', k: K.para, c: function (x) { return x.goster('kk-tapu') ? 'Kooperatif borcu için sattım, doksan altı bin lira. Hepsini borca yatırdım. [Gözlem: Gözlerini kaçırıyor.]' : 'Paraya ihtiyacım yok; muhtarlık maaşı, hayvanlar, yeter.'; } },
      { id: 'karar', k: KK.karar, c: 'Dosya İstanbul’a gitmiş. Hayırlısı olsun; köy huzur bulsun.' },
      { id: 'sence', k: K.sence, c: 'Taner. Kaçırdı, sonra korktu, bıraktı belki. Ben kimseyi suçlamam ama bu iş genç kanıdır.' },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Tespihi masaya bırakıyor.] Şirin tapuya gidecekti. “Akşam konuşuruz” dedim; depo yoluna gelmesini söyledim, kimse duymasın diye.',
            'Konuşmadık. Elimde değildi; yazmasıyla sıktım, kız yere düştü. Durduğumda nefesi yoktu. Cebinde mektup çıktı, yırtıp tandıra attım.',
            'Selçuk’a “Taner köprüde” dedim; kavga etsin, işin ucu namus meselesine dönsün istedim. Notu ben yazdım, yastığına bıraktım. Pazar sabahı bildirimi ben verdim.'
          ], 'Ben yeğenimi öldürür müyüm? Öksüz kızdı. [Gözlem: Tespihi çekmeye devam ediyor.]');
        }
      }
    ],
    devam: { aksam: true, tapu: true, katil: true, hilux: true },
    belge: {
      'kk-servis': '[Gözlem: İkinci satırda duruyor.] Serviste... Yanıldım demek.',
      'kk-tapu': '[Gözlem: Yazının üçüncü paragrafında gözleri duruyor.] Müdürlük beni aradı, doğru.',
      'kk-mektup': '[Gözlem: Metni parmağıyla takip ediyor.] Şirin yazmış. Hep dedikodu.',
      'kk-selcuk2': 'Selçuk çocuktur, ağzında ne olursa söyler.',
      'kk-hanife2': 'Hanife... Aile arasında dedikodu çıkarmak ayıptır.',
      'kk-bildirim': 'Bildirimi ben verdim. Kimseyi suçlamadım.',
      'kk-minibus': 'Minibüsle işim yok, kendi arabam var.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  /* ---------- Hanife ---------- */
  S.ekle('kk-hanife', {
    ad: 'Hanife', konuAdlari: KK_KONU,
    agirlar: ['kk-mektup', 'kk-hanife2'],
    serbest: ['Şirin’i soruyorsanız anlatırım; başka şeyleri bilmem.', 'Anlamadım. Şirin’le mi ilgili?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Hanife Er. Ondokuz yaşındayım. Lise bitti, evde annemle bakıyorum. Şirin’le aynı sokakta büyüdük.' },
      { id: 'aksam', k: k(AKS, ['cesme', 'son gordun', 'son gorusme']), ifade: { id: 'kk-hn1b', t: 'Cumartesi akşamı son görüşmemiz 18.00 civarı, çeşmedeydi.' }, c: function (x) {
          if (x.goster('kk-hanife2') || x.celiski('kk-c3')) return '20.15’te çeşmedeydik. Su doldurduk. “Amcamla konuşacağım” dedi. [Gözlem: Başını öne eğiyor.]';
          return 'Cumartesi akşamı son görüşmemiz 18.00 civarı, çeşmedeydi; ondan sonra eve gidip yattım.';
        } },
      DOG('Annem biliyor; akşam yemeğinde yanımdaydı. Sonra da kimse yoktu.'),
      { id: 'kacir', k: KK.kacir, ifade: { id: 'kk-hn1a', t: 'Şirin kaçacağını bana söylemişti; Taner’le gidecekti.' }, c: function (x) {
          if (x.goster('kk-mektup') || x.celiski('kk-c3')) return 'Hayır, Şirin kaçmazdı. Ona söyleteni... Rıfat Amca istedi. [Gözlem: Yazmasını başına çekiyor.]';
          return 'Şirin kaçacağını bana söylemişti; Taner’le gidecekti, çok mutluydu. Kaçma geleneği böyledir, kızlar arkadaşlarına söyler.';
        } },
      { id: 'sirin', k: KK.sirin, c: 'Şirin akıllıydı, derslerinde birincidi. Bir gün Kars’a okumaya gitmek isterdi; “paramı biriktiriyorum” derdi.' },
      { id: 'tapu', k: KK.tapu, ifade: { id: 'kk-hn1c', t: 'Şirin’in tapuyla, amcasıyla bir derdi yoktu; bana hiç söylemedi.' }, c: function (x) {
          if (x.goster('kk-mektup') || x.goster('kk-tapu') || x.goster('kk-hanife2')) return 'Cuma günü bana bir tapudan söz etti. Selim’e gitmiş. Ben anlamadım; “amcam kırk dönüm satmış” dedi. Sonra Rıfat Amca bana gelince hiç söylemedim. [Gözlem: Gözlerini kapatıyor.]';
          return 'Şirin’in tapuyla, amcasıyla bir derdi yoktu; bana hiç söylemedi.';
        } },
      { id: 'mektup', k: KK.mektup, c: function (x) { return x.goster('kk-mektup') ? 'Bu mektup bana yazılmış... Bana vermeye gelmiş. Okumadım bile. [Gözlem: Elleriyle yüzünü kapatıyor.]' : 'Bana mektup yazdığını bilmiyorum. Şirin bazen kâğıt verirdi.'; } },
      { id: 'taner', k: KK.taner, c: 'Taner iyi çocuk. Şirin ona bakardı ama kaçmaya cesaret edemezdi. Herkes bilir.' },
      { id: 'rifat', k: KK.rifat, c: function (x) { return x.goster('kk-hanife2') ? 'Muhtar bizim evin ekmeğini veriyor sayılır, ağabeyim onun hayvanlarını güdüyor. Bana “şöyle de” dedi; dedim.' : 'Muhtar Rıfat Amca köyün büyüğü. Ağabeyim onun hayvanlarını güder.'; } },
      { id: 'selcuk', k: KK.selcuk, c: 'Selçuk abi Şirin’i çok kollardı. Cuma günü çeşmede kızdı, tokat attığını duydum.' },
      { id: 'adem', k: KK.adem, c: 'Ağabeyim Adem muhtarın hayvanlarını güdüyor; borcu var, evi de ona borçlu. Ben söylenene karşı gelemem.' },
      { id: 'not', k: KK.not, c: 'Yastıktaki notu görmedim. Duyduğuma göre okul defteri kâğıdıymış. Şirin’in yazısına benziyordu diyorlar.' },
      { id: 'depo', k: KK.depo, c: 'Depo köyün kuzeyinde. Orada ne işi vardı, bilmiyorum. “Amcamla konuşacağım” dediği yer orası olabilir diye düşünüyorum şimdi.' },
      { id: 'kader', k: KK.kader, c: 'Kader Teyze çok ağladı. Bana “kızım gitmedi” dedi, ben ona “gitti” diye söylemek zorunda kaldım.' },
      { id: 'sabah', w: 1.3, k: K.sabah, c: 'Pazar sabahı kalktığımda herkes “Şirin kaçmış” diyordu. İnanamadım, ama Rıfat Amca yanımıza gelince kimse karşı konuşmadı.' },
      { id: 'hilux', k: KK.hilux, c: function (x) { return x.goster('kk-selcuk2') ? 'Muhtarın Hilux’u... Gece sesini duymuştum galiba. Bir motor gibi, uzaktan. Yatağımdan baktım, farı yoktu.' : 'Muhtarın kamyonetini hep görürüz; gece sesini duyduğumu bile hatırlamıyorum.'; } },
      { id: 'para', k: K.para, c: 'Bizim evde para konuşulmaz; ağabeyim borçlu, annem dua eder.' },
      { id: 'karar', k: KK.karar, c: 'Dosya İstanbul’a gitmiş. Beni iki kez çağırdılar, ikisinde de aynı şeyi söyledim.' },
      { id: 'sence', k: K.sence, c: 'Taner’i kimse sevmiyordu, ona kalan her şey. Ama... Şirin kaçmazdı. Bunu şimdi biliyorum.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Şirin benim kardeşim gibiydi. [Gözlem: Ağlıyor.]' }
    ],
    devam: { aksam: true, kacir: true, tapu: true, katil: 'Başka bir şey söylemeyeceğim.' },
    belge: {
      'kk-mektup': '[Gözlem: Mektuba uzun bakıyor.] Bu bana yazılmış.',
      'kk-hanife2': 'Bunu ben söyledim. Korktum, ama doğru.',
      'kk-tapu': 'Tapu yazısı... Şirin’in söylediği buymuş.',
      'kk-selcuk2': 'Selçuk abi... Köprüye gitmiş demek.',
      'kk-bildirim': '[Gözlem: Üçüncü satırda duruyor.] Notu ben hiç görmedim.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });
})();
