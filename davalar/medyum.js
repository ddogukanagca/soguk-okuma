/* Dosya: medyum. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'medyum', zorluk: 2,
    no: 'Dosya 1993/1031',
    baslik: 'Medyum',
    yer: 'Teşvikiye, Nişantaşı, İstanbul',
    brifing: [
      '31 Ekim 1993 Pazar gecesi Nişantaşı’nda, Teşvikiye’deki bir apartman dairesinde medyum Nevra Akın (52) kendi seans masasında, ışıklar kapalıyken öldü. Masadaki dört kişi el ele bir zincir kurmuştu. Işık yandığında Nevra Hanım’ın ağzından fosforlu bir tülbent sarkıyordu.',
      'Otopsi siyanür buldu. Karanlıkta zinciri bozduğu anlaşılan bir şüpheli tutuklandı, iki ay sonra bırakıldı. Dosya “zincirden kim el çekti” sorusunda kaldı.',
      'Bir medyumun bildikleri ya karşısındakinin ağzından ya da başka bir yerden gelir. Bu kadının bildiklerinin nereden geldiğine bak.'
    ],
    supheliler: [
      { id: 'md-asistan', ad: 'Ufuk Ersoy', rol: '29, Nevra Akın’ın asistanı. Seanslarda yan odada durur.' },
      { id: 'md-illuzyon', ad: 'Oktay Berk', rol: '44, illüzyonist. Medyumların sahtekâr olduğunu gazetelerde yazıyor.' },
      { id: 'md-dul', ad: 'Leman Ataç', rol: '61, kuyumcu dulu. Üç yıldır seansların müdavimi.' },
      { id: 'md-selma', ad: 'Selma Gürcan', rol: '34, avukat. O akşam seansa ilk kez katılıyor.' }
    ],
    belgeler: [
      {
        id: 'md-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '31 Ekim 1993 Pazar, 23.10'], ['Yer', 'Teşvikiye, Ihlamur Apt. Daire 7'], ['Düzenleyen', 'Kom. Muavini Orhan Sayın']],
        metin: [
          'Nevra Akın (52) seans masasında, başı masaya düşmüş hâlde. Ağzından fosfor boyalı, yaklaşık üç metrelik bir tülbent sarkıyor. Ağızda ve tülbentte acı badem kokusu.',
          'Salon karartılmış; pencerelerde siyah kadife perde. Masa yuvarlak, beş sandalye. Ortada teneke bir trompet ve bir zil. Nevra Akın’ın sandalyesi aynanın önünde, sırtı aynaya dönük.',
          'Yan odada (hizmetli odası) duvardaki delikten masanın altına uzanan ince bir tel; telin ucu masanın altındaki tahta bir tokmağa bağlı. Odada kırmızı camlı bir lamba ve bir el feneri.',
          'Banyoda lavabonun üstündeki gümüş pudra kutusu açık ve boş. İçinde pudra yok; birkaç tül lifi var. Lavabonun yanında kullanılmış beş havlu.',
          'Masada, Nevra Akın’ın önünde yarısı içilmiş bir bardak vişne şerbeti.',
          'Seanstakiler: Leman Ataç, Oktay Berk, Selma Gürcan, Muhsin Erdem. Asistan Ufuk Ersoy yan odada. Işığı 22.21’de Ufuk Ersoy yaktı. Alt kattaki hekim 22.30’da ölümü tespit etti.',
          'Kişisel eşya kaydı: masadakilerden yalnız Leman Ataç yüzük takıyor (kalın, altın bir erkek yüzüğü). Nevra Akın’ın üzerinde takı yok.'
        ]
      },
      {
        id: 'md-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Otopsi ve laboratuvar raporu',
        alanlar: [['Tarih', '2 Kasım 1993'], ['Kurum', 'Adli Tıp, Kriminal Polis Laboratuvarı'], ['Maktul', 'Nevra Akın']],
        metin: [
          'Ölüm nedeni potasyum siyanür zehirlenmesi. Zehir ağız yoluyla alınmış; ağız mukozasında yoğun. Siyanür tuzu kuyumculukta yaldız ve temizlik işlerinde kullanılır.',
          'Tülbentin en iç katında ağızda erimiş bir jelatin kapsül kalıntısı. Kapsülün siyanürü tükürükle on beş, yirmi dakikada salması beklenir. Tülbentin dış katlarında yalnız fosfor boyası var.',
          'Pudra kutusunun içinde tülbent lifleri ve az miktarda siyanür kalıntısı. Şerbet bardağında zehir yok.',
          'Oktay Berk’in sol el parmaklarında fosfor boyası ve siyanür izi. Leman Ataç, Selma Gürcan, Muhsin Erdem ve Ufuk Ersoy’un ellerinde iz bulunmadı.'
        ]
      },
      {
        id: 'md-calisma', grup: 'Evden', tur: 'el', ad: 'Ufuk Ersoy’un çalışma defteri (seçme sayfalar)',
        satirlar: [
          { t: 'SOĞUK OKUMA: Karşındakini konuşturursun. Herkese uyan cümle kurarsın: “Hayatınızda yarım kalmış bir konuşma var.” Yüzüne bakarsın, tutanı büyütür, tutmayanı unutturursun. Bilgi onun ağzından çıkar; o, senin bildiğini sanır.' },
          { t: 'SICAK OKUMA: Bilgiyi önceden toplarsın. Mezar taşı, gazete ilanı, kapıcı, komşu, bakkal defteri. Seansa geldiğinde artık tahmin etmezsin, hatırlarsın. Madam der ki: “Soğuk okuma tahmindir, sıcak okuma hafızadır.”' },
          { t: 'Kural: sıcak bilgi az kullanılır. Bir seansta tek cümle. Fazlası korkutur.' },
          { t: 'El değiştirme: Madam iki komşusunun elini karanlıkta tek elinde üst üste tutar; ikisi de onu tuttuğunu sanır. Öbür eli serbest kalır.' },
          { t: 'Masa: Madam aynanın önünde. L.A. hep sağda; sağ el onunla yapılır, hiç şikâyet etmez.' },
          { t: 'Seanstan önce arınma: misafirler sırayla banyoda el yıkar. Madam en son girer, pudra kutusu.' },
          { t: '31.10 Pazar: 20.30 tülbent hazır. Fosfor, katla, pudra kutusuna (U.). 22.00 ışık. Bedri Efendi üç vuruş. S.G. için tek cümle: “vapur bileti”.' }
        ]
      },
      {
        id: 'md-randevu', grup: 'Evden', tur: 'tablo', ad: 'Nevra Akın’ın randevu defteri, Ekim 1993',
        aciklama: 'Salondaki konsolun çekmecesinden. Nevra Akın’ın el yazısı.',
        sutunlar: ['Tarih', 'Saat', 'Not'],
        satirlar: [
          ['24.10 Pazar', '22.00', 'Seans. L.A., M.E., iki misafir. Sabri Bey konuştu.'],
          ['26.10 Salı', '15.00', 'L.A. özel. (Ruhlar huzur ister.)'],
          ['28.10 Perşembe', '17.00', 'S.G. (mektup cevabı). Kapıda.'],
          ['29.10 Cuma', '-', 'Bayram. Kapalı.'],
          ['31.10 Pazar', '22.00', 'Seans. L.A., M.E., S.G., O.B. (dava var, dikkat)'],
          ['1.11 Pazartesi', '10.00', 'U. ile hesap.']
        ]
      },
      {
        id: 'md-davet', grup: 'Şüphelilerden', tur: 'el', ad: 'Nevra Akın’ın Selma Gürcan’a mektubu',
        satirlar: [
          { t: 'Sayın Selma Gürcan,' },
          { t: 'Babanız Necati Bey bana geldi. Sizinle konuşmak istiyor. 1989 Mart’ının o cumartesi akşamını, Sirkeci’yi, kimsenin bilmediği şeyleri anlatmak istiyor.' },
          { t: 'Cebindeki vapur biletini size söylememi istedi. Bir de saatini.' },
          { t: 'Pazar seanslarımın kapısı size açıktır. Nevra Akın' },
          { t: '(Selma Gürcan bu mektubu ifadesi sırasında kendisi teslim etti.)' }
        ]
      },
      {
        id: 'md-muhsin', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Muhsin Erdem (tanık)', kisi: 'Muhsin Erdem',
        satirlar: [
          { k: 'G', t: 'Tanık 70 yaşında, emekli tarih öğretmeni. İki yıldır seanslara geliyor.' },
          { k: 'C', id: 'md-mh1a', t: 'Seanstan önce sırayla banyoda elimizi yıkadık. Arınma; Nevra Hanım öyle isterdi.' },
          { k: 'C', id: 'md-mh1b', t: 'Pencereye bakan taraftaydım. Bir yanımda Oktay Bey vardı, sol elini ben tutuyordum.' },
          { k: 'C', id: 'md-mh1c', t: 'Öbür yanımdaki hanımın parmağında kalın bir yüzük vardı, elimi sıktıkça batıyordu.' },
          { k: 'C', id: 'md-mh1d', t: 'Önce rehber ruh Bedri Efendi geldi, üç vuruş. Sonra ektoplazma, yeşil yeşil parlıyordu. Sonra boğulma sesi. Biri “ışık!” diye bağırdı.' }
        ]
      },
      {
        id: 'md-ufuk1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Ufuk Ersoy (1)', kisi: 'Ufuk Ersoy',
        satirlar: [
          { k: 'C', id: 'md-uf1a', t: 'Ektoplazma tülbendine o gün hiç dokunmadım. Onu madam kendisi hazırlar, kimseye göstermez.' },
          { k: 'C', id: 'md-uf1b', t: 'Seans boyunca yan odadaydım. Vuruşlar, trompet, ışık benden. Kapıyı hiç açmadım.' },
          { k: 'C', id: 'md-uf1c', t: 'Misafirleri ben karşılarım, ben uğurlarım. Hepsini tanırım.' },
          { k: 'G', t: 'Sorular madama gelince “madam” diyor, “Nevra” demiyor.' }
        ]
      },
      {
        id: 'md-oktay1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Oktay Berk (1)', kisi: 'Oktay Berk',
        satirlar: [
          { k: 'C', id: 'md-ok1a', t: 'Nevra Hanım’ın sol yanındaydım. Sağ elimle onun elini, sol elimle yanımdaki beyefendinin elini tuttum. Seans boyunca iki elim de zincirdeydi.' },
          { k: 'C', id: 'md-ok1b', t: 'Ben illüzyonistim. Bu kadının yaptığı her şeyi sahnede yaparım. Buraya bunu kanıtlamaya geldim.' },
          { k: 'C', id: 'md-ok1c', t: 'Hakaret davası mı? Açsın. Mahkemede de gösteririm.' },
          { k: 'G', t: 'Ellerini masanın üstünde, avuçları yukarı dönük tutuyor.' }
        ]
      },
      {
        id: 'md-leman1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Leman Ataç', kisi: 'Leman Ataç',
        satirlar: [
          { k: 'C', id: 'md-lm1a', t: 'Üç yıldır her seansta Nevra Hanım’ın sağında otururum. O akşam da oradaydım; sağ elini ben tuttum.' },
          { k: 'C', id: 'md-lm1b', t: 'Rahmetli Sabri Bey Kapalıçarşı’da kuyumcuydu. Altı yıl önce balkondan düştü. Nevra Hanım onu bana geri verdi.' },
          { k: 'C', id: 'md-lm1c', t: 'O akşam önce Bedri Efendi geldi, sonra rahmetli. Sonra Nevra Hanım boğuldu. Ruhlar bazen alır.' },
          { k: 'G', t: 'Parmağında kalın bir erkek yüzüğü; konuşurken yüzüğü çeviriyor.' }
        ]
      },
      {
        id: 'md-selma1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Selma Gürcan (1)', kisi: 'Selma Gürcan',
        satirlar: [
          { k: 'C', id: 'md-sl1a', t: 'Nevra Hanım’ı ilk kez o akşam gördüm. Bir mektup gönderip beni çağırmıştı.' },
          { k: 'C', id: 'md-sl1b', t: 'Bana gösterilen sandalyeye oturdum. Elimi tutan el buz gibiydi, seans boyunca titredi.' },
          { k: 'C', id: 'md-sl1c', t: 'Babam 1989’da Sirkeci’de öldürüldü. Katili bulunmadı. Buraya inandığım için gelmedim.' },
          { k: 'G', t: 'Mektubu çantasından çıkarıp katlanmış hâlde masaya koyuyor.' }
        ]
      },
      {
        id: 'md-masa', grup: 'Olay yeri', tur: 'bulmaca', tip: 'izgara', ad: 'Seans masası: kim nerede oturdu?',
        aciklama: 'Masa yuvarlak, beş sandalye. Nevra Hanım aynanın önünde. Sağındaki sandalyenin öbür komşusu “karşı sağ”, solundakinin öbür komşusu “karşı sol”; karşı sağ ile karşı sol yan yanadır. 1993’te kimse oturma planı çıkarmadı. İfadelerden ve olay yeri tutanağından çıkar.',
        satirlar: ['Leman Ataç', 'Oktay Berk', 'Selma Gürcan', 'Muhsin Erdem'],
        sutunlar: ['Nevra’nın sağı', 'Nevra’nın solu', 'Karşı sağ', 'Karşı sol'],
        ipuclari: [
          'Oktay Bey, Nevra Hanım’ın sol yanında oturduğunu söylüyor.',
          'Muhsin Bey’in iki komşusundan biri Oktay Bey’di.',
          'Muhsin Bey’in öbür komşusunun parmağında kalın bir yüzük vardı.',
          'Masada yüzük takan tek kişi Leman Hanım’dı (olay yeri eşya kaydı).'
        ],
        dogru: { 'Leman Ataç': 'Karşı sağ', 'Oktay Berk': 'Nevra’nın solu', 'Selma Gürcan': 'Nevra’nın sağı', 'Muhsin Erdem': 'Karşı sol' },
        acar: ['md-kroki'],
        basari: 'Plan tamam. Nevra Hanım’ın sağındaki sandalyede o akşam Leman Hanım değil, ilk kez gelen Selma Hanım oturuyordu. Dosyanın arka cebinden 1993’te çizilmiş ama ifadelere hiç işlenmemiş bir kroki çıktı.'
      },
      {
        id: 'md-kroki', grup: 'Olay yeri', tur: 'rapor', ad: 'Seans masası krokisi (işlenmemiş)', kilitli: true,
        alanlar: [['Nevra’nın sağı', 'Selma Gürcan'], ['Nevra’nın solu', 'Oktay Berk'], ['Karşı sağ', 'Leman Ataç'], ['Karşı sol', 'Muhsin Erdem'], ['Çizen', 'Kom. Muavini Orhan Sayın, 1 Kasım 1993']],
        metin: [
          'Kroki tanık ifadeleri ve eşya kaydından çıkarılmıştır.',
          'Not: Asistanın defterine göre L.A. her seansta sağ sandalyede oturur. 31 Ekim’de oturmamış. Yerini neden verdiği sorulmadı.',
          'Savcılık dosyayı Oktay Berk üzerinden yürüttüğünden kroki ifadelere eklenmedi.'
        ]
      },
      {
        id: 'md-oktay2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Oktay Berk (2)', kisi: 'Oktay Berk', kilitli: true,
        satirlar: [
          { k: 'C', id: 'md-ok2a', t: 'Evet, zinciri ben bozdum. Sol elimi Muhsin Bey’den çektim. Ektoplazma çıkınca tülbende uzandım; kanıt olsun diye tutmak istedim.' },
          { k: 'C', id: 'md-ok2b', t: 'Tülbent ıslaktı, acı badem kokuyordu. Ben ağzına bir şey sokmadım; tülbent zaten ağzındaydı, ucundan çektim. Sonra öksürmeye başladı.' },
          { k: 'C', id: 'md-ok2c', t: 'Bu numarayı bilirim. Tülbent seanstan önce katlanır, seanstan önce ağza konur. Zehir ona karanlıkta konmadı. Önceden konmuştu. Kim hazırladıysa ona bakın.' },
          { k: 'G', t: 'Sol elinin parmaklarını birbirine sürtüyor.' }
        ]
      },
      {
        id: 'md-ufuk2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Ufuk Ersoy (2)', kisi: 'Ufuk Ersoy', kilitli: true,
        satirlar: [
          { k: 'C', id: 'md-uf2a', t: 'Tülbendi ben hazırladım, saat sekiz buçukta. Fosfor, katladım, pudra kutusuna koydum. İçinde kapsül falan yoktu. Yemin ederim.' },
          { k: 'C', id: 'md-uf2b', t: 'Son bir yıldır sıcak bilgiyi kapıcıdan, komşudan almıyorduk. Dosyadan alıyorduk. Polis dosyası, fotokopi. Sirkeci’de bir kahvede zarf bırakılırdı; adam isim vermezdi, “büyüğüm” derdi.' },
          { k: 'C', id: 'md-uf2c', t: 'Müşteri kartlarını şifreli tutardım. Anahtar, madamın rehber ruhunun adı. Madamın fikriydi; “ruh kendi sırrını korur” derdi.' },
          { k: 'C', id: 'md-uf2d', t: 'Leman Hanım geçen ay pudra kutusunu açmış, ben gördüm. Kapattı, bir şey demedi. O akşam banyoya en son o girdi, on dakika kaldı. Çıkınca madam girdi.' },
          { k: 'G', t: '“Büyüğüm” derken sesini alçaltıyor ve kapıya bakıyor.' }
        ]
      },
      {
        id: 'md-selma2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Selma Gürcan (2)', kisi: 'Selma Gürcan', kilitli: true,
        satirlar: [
          { k: 'C', id: 'md-sl2a', t: 'Perşembe günü geldim, kapıda konuştuk. Mektubundaki ayrıntılar babamın dosyasındandı: cebindeki vapur bileti, durmuş saati. Bunları ancak polis bilirdi.' },
          { k: 'C', id: 'md-sl2b', t: '“Kimden aldınız?” diye bağırdım. “Ruhlar söyler” dedi, güldü. Pazar günü bunu kendi gözümle görmek için geldim.' },
          { k: 'C', id: 'md-sl2c', t: 'Babamın katilini bulamadılar ama dosyasını satabildiler. Bunu yazın.' },
          { k: 'G', t: 'Cümlelerini avukat gibi tek tek, ara vererek kuruyor.' }
        ]
      },
      {
        id: 'md-isaret', grup: 'Evden', tur: 'bulmaca', tip: 'sezar', mod: 'anahtar', anahtar: 'BEDRİ', ad: 'Şifreli müşteri kartı',
        aciklama: 'Ufuk Ersoy’un ceketinin astarından çıkan kart. Üstünde açık harflerle yalnız “L.A.” yazıyor; gerisi şifreli. Ufuk kartları bir anahtar sözcükle şifrelediğini söylüyor. Sözcüğü bulursan kart kendiliğinden açılır.',
        sifreli: 'LŞFRÇİ HAKEVKA JİBZYÜ NYHHÖMJ. ÖDISÇM İHCNBV. UZŞÇD JİZİD UASZ.',
        cevap: 'KOCASI DÜŞTÜĞÜ SAATTE EVDEYDİ. KAPICI GÖRMÜŞ. DOSYA SAYFA DÖRT.',
        acar: ['md-fis'],
        basari: 'Kartın arkasında Ufuk’un açık yazıyla düştüğü notlar da var.'
      },
      {
        id: 'md-fis', grup: 'Evden', tur: 'el', ad: 'Müşteri kartı: L.A. (çözülmüş)', kilitli: true,
        satirlar: [
          { t: 'L.A. Kocası Sabri A., kuyumcu. 14.03.1987, balkon. Dosya “kaza” kapandı.' },
          { t: 'Kocası düştüğü saatte evdeydi. Kapıcı görmüş. Dosya sayfa dört.' },
          { t: '(Arkada, açık yazıyla:) 24.10 seansında kullanıldı. Sabri Bey’in sesiyle tek cümle: “Leman, kapıcı seni gördü.”' },
          { t: '26.10: Madam özel görüştü. Ruhların huzuru için ayda iki milyon. Kabul etmedi, ağladı. Madam: “Pazar’a kadar düşünsün.”' }
        ]
      },
      {
        id: 'md-cekmece', grup: 'Evden', tur: 'rapor', ad: 'Konsol çekmecesi arama tutanağı', kilitli: true,
        alanlar: [['Tarih', '3 Kasım 1993'], ['Yer', 'Nevra Akın’ın yatak odası, kilitli konsol'], ['Ekler', 'Ek-6: makbuz defteri, Ek-7: fotokopi dökümü']],
        metin: [
          'Kilitli çekmecede emniyet tutanaklarının fotokopileri bulundu. Bazı sayfalarda ifade tutanağı başlıkları, bazılarında olay yeri krokisi var.',
          'Fotokopiler on dört sayfadır. Her sayfanın sağ üst köşesinde bir arşiv numarası okunuyor. Numaralar Ek-7’de tek tek dökülmüştür.',
          'Makbuz defterinde (Ek-6) şu satırlar: “E. dosyaları, 3 sayfa, 300.000. Sirkeci, cuma.” “E. dosyaları, 5 sayfa, 500.000.” Alıcı ve satıcı adı yazılmamış.',
          'Fotokopilerden biri 1987 tarihli bir ölüm soruşturmasına ait; dördüncü sayfası bir kapıcı ifadesi. Diğeri 1989 tarihli, Sirkeci’de faili meçhul bir cinayete ait.'
        ]
      }
    ],
    celiskiler: [
      { id: 'md-c1', ifade: 'md-ok1a', kanit: 'md-otopsi', satir: 'm3', acar: ['md-oktay2'], sonuc: 'Oktay seans boyunca iki elinin de zincirde olduğunu söylemişti; sol el parmaklarında tülbentten geçmiş fosfor boyası ve siyanür bulundu. Oktay yeniden sorgulandı.' },
      { id: 'md-c2', ifade: 'md-uf1a', kanit: 'md-calisma', satir: 's6', acar: ['md-ufuk2'], sonuc: 'Ufuk tülbende o gün hiç dokunmadığını söylemişti; kendi defterine göre 31 Ekim’de saat 20.30’da tülbendi kendisi hazırlayıp pudra kutusuna koymuş. Ufuk yeniden sorgulandı.' },
      { id: 'md-c3', ifade: 'md-sl1a', kanit: 'md-randevu', satir: 'r2', acar: ['md-selma2'], sonuc: 'Selma, Nevra Akın’ı ilk kez seans akşamı gördüğünü söylemişti; randevu defterine göre üç gün önce, 28 Ekim’de kapıda görüşmüşler. Selma yeniden sorgulandı.' },
      { id: 'md-c4', ifade: 'md-lm1a', kanit: 'md-kroki', satir: ['a0', 'a2'], acar: ['md-cekmece'], sonuc: 'Leman o akşam da Nevra Hanım’ın sağında oturduğunu söylemişti; krokiye göre sağ sandalyede Selma Gürcan, Leman Ataç ise karşı tarafta oturuyordu. Nevra Akın’ın kilitli çekmecesinin arama tutanağı dosyaya alındı.' }
    ],
    rapor: {
      katil: {
        soru: 'Nevra Akın’ı kim öldürdü?',
        secenekler: [
          { id: 'md-asistan', t: 'Ufuk Ersoy' }, { id: 'md-illuzyon', t: 'Oktay Berk' }, { id: 'md-dul', t: 'Leman Ataç' },
          { id: 'md-selma', t: 'Selma Gürcan' }, { id: 'kimse', t: 'Kimse; Nevra Akın zehri kendisi aldı' }
        ],
        dogru: 'md-dul'
      },
      yontem: {
        soru: 'Zehir nasıl verildi?',
        secenekler: [
          { id: 'tulbent', t: 'Siyanür seanstan önce pudra kutusundaki tülbendin içine bir kapsülle kondu; medyum tülbendi kendi eliyle ağzına aldı.' },
          { id: 'zincir', t: 'Katil karanlıkta elini zincirden kurtardı ve medyum ektoplazmayı çıkarırken siyanürü doğrudan ağzına sürdü.' },
          { id: 'serbet', t: 'Siyanür seanstan önce medyumun transa geçmeden içtiği şerbete kondu; etkisi ancak karanlıkta başladı.' },
          { id: 'komsu', t: 'Medyumun sağında oturan kişi el değiştirme numarası sırasında serbest kalan eliyle zehri ağzına götürdü.' }
        ],
        dogru: 'tulbent'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'santaj', t: 'Medyum, satın aldığı bir polis dosyasından bir ölümün gerçeğini öğrenmiş ve susmak için her ay para istiyordu.' },
          { id: 'dava', t: 'Medyum hakaret davası açmıştı; sahtekârlığını kanıtlamaya gelen kişinin adı ve işi bu davada bitecekti.' },
          { id: 'baba', t: 'Medyum, faili meçhul bir cinayetin ayrıntılarını satın alınmış bir dosyadan alıp acılı bir aileyi kandırmıştı.' },
          { id: 'hesap', t: 'Medyum kasadan para çekildiğini fark etmişti ve ertesi sabah ortağıyla hesaplaşıp onu işten atacaktı.' }
        ],
        dogru: 'santaj'
      },
      kanit: {
        anahtar: ['md-olay', 'md-otopsi', 'md-calisma', 'md-randevu', 'md-davet', 'md-muhsin', 'md-kroki', 'md-oktay2', 'md-ufuk2', 'md-selma2', 'md-fis', 'md-cekmece', 'md-leman1'],
        agirlar: ['md-otopsi', 'md-kroki', 'md-ufuk2', 'md-fis', 'md-cekmece', 'md-calisma', 'md-randevu'],
        agir: 2
      }
    },
    iz: {
      belge: 'md-cekmece', satir: ['m1', 'a2'],
      bulundu: 'Tutanak “Ek-7’de tek tek dökülmüştür” diyor; dosyada Ek-6 var, Ek-7 yok. Yerinde, makbuz defterinin arkasına sıkışmış kurumuş bir karanfil yaprağı. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: fotokopilerin köşesindeki arşiv numaralarını tek tek döken liste, sayfaların hangi dosyadan ve kimin zimmetinden çıktığını gösterirdi. Liste, olaydan iki ay sonra, dosyaları satan elin kendisi tarafından çıkarıldı.',
      kart: {
        baslik: 'Dosya zimmet kartı: 1993/1031',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '08.12.1993 | giriş | H. Kalın    | -',
          '03.01.1994 | çıkış | H. Kalın    | T.B.',
          '14.03.1994 | iade  | H. Kalın    | T.B.',
          '20.09.1994 | çıkış | H. Kalın    | M.K.',
          '27.09.1994 | iade  | H. Kalın    | M.K.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle. Eylül 1994 satırının yanında: “savcılık, Oktay Berk tazminat davası”.'
      }
    },
    itiraf: [
      'Leman Ataç 2004’te öldü. Noterinde “benden sonra polise” yazılı kapalı bir zarf bıraktı. Zarf 2026’da, dosya yeniden açılınca noter arşivinden çıkarıldı.',
      '“Sabri’yi ben itmedim ama tutmadım da. Balkonda sarhoştu, korkuluğa yaslandı. Elimi uzatmadım. Sonra kapıcıya kız kardeşimdeydim dedim. Altı yıl kimse sormadı.',
      'Bir pazar gecesi Sabri’nin sesiyle “Leman, kapıcı seni gördü” dedi. Ruhlar değildi; polis dosyasıydı. Ertesi hafta para istedi. Pudra kutusunu aylar önce görmüştüm. Sabri’nin atölyesinden kalan tuzu bir ilaç kapsülüne koydum, tülbendin en içine sardım. Ellerimi yıkadım; arınma.',
      'O akşam yerimi kıza verdim. Onun elini tutarken ölmesini istemedim. Kendime bunu da ruhlar adına söyledim.”'
    ]
  });

  var MD = {
    tulbent: ['tulbent', 'ektoplazma', 'fosfor', 'pudra', 'kapsul', 'kutu'],
    zehir: ['zehir', 'siyanur', 'aci badem', 'kuyumcu tuzu', 'yaldiz'],
    zincir: ['zincir', 'el ele', 'elini', 'elimi', 'ellerin', 'el degistir', 'serbest', 'birakt'],
    masa: ['otur', 'sandalye', 'yerin', 'yeriniz', 'sag yan', 'sol yan', 'sagin', 'solun', 'masa', 'kroki', 'yanin'],
    banyo: ['banyo', 'arinma', 'el yika', 'elinizi yika', 'havlu', 'lavabo'],
    okuma: ['soguk okuma', 'sicak okuma', 'nasil bil', 'bildik', 'ruhlar', 'ruh', 'medyum', 'sahtekar', 'numara', 'hile'],
    dosya: ['dosya', 'fotokopi', 'polis', 'sirkeci', 'kahve', 'buyug', 'makbuz', 'satin al', 'satan'],
    kart: ['kart', 'sifre', 'anahtar soz', 'bedri', 'rehber'],
    para: k(K.para, ['santaj', 'iki milyon', 'huzur', 'ayda', 'odeme']),
    dava: ['dava', 'hakaret', 'mahkeme', 'gazete', 'yazi'],
    sabri: ['sabri', 'kocan', 'kocaniz', 'rahmetli', 'balkon', 'kuyumcu'],
    baba: ['baban', 'babaniz', 'necati', 'vapur bilet', 'faili mechul', 'mektup', 'davet'],
    nevra: ['nevra', 'madam', 'maktul', 'akin', 'araniz', 'iliskiniz', 'nasil biri', 'medyumla'],
    ufuk: ['ufuk', 'asistan', 'yan oda', 'vurus', 'trompet', 'isik'],
    oktay: ['oktay', 'illuzyon', 'sihirbaz', 'berk'],
    leman: ['leman', 'yuzuk', 'dul', 'atac'],
    selma: ['selma', 'gurcan', 'yeni gelen', 'ilk kez gelen', 'avukat hanim'],
    muhsin: ['muhsin', 'ogretmen', 'erdem'],
    persembe: ['persembe', '28 ekim', 'once gel', 'daha once', 'ilk kez', 'tanisiyor', 'tanirmi']
  };
  var MD_AGIR = ['md-otopsi', 'md-kroki', 'md-ufuk2', 'md-fis', 'md-cekmece'];
  var MD_KONU = 'o akşam, seans masası, zincir, tülbent ve pudra kutusu, siyanür, arınma, soğuk ve sıcak okuma, polis dosyaları, para, Sabri Bey, Selma’nın babası';

  S.ornekEkle('medyum', {
    _: [
      { baslik: 'Seans', sorular: ['Masada kim nerede oturdu?', 'Zinciri kim bozdu?', 'Ektoplazma nedir, nereden çıkar?', 'Seanstan önce banyoya kimler girdi?'] },
      { baslik: 'Okuma', sorular: ['Nevra Hanım bildiklerini nereden biliyordu?', { q: 'Soğuk okuma ile sıcak okuma arasındaki fark ne?', gerek: { okundu: 'md-calisma' } }, { q: 'Fotokopileri kim satıyordu?', gerek: { okundu: 'md-ufuk2' } }] },
      { baslik: 'Zehir', sorular: ['Siyanürü kim bulabilir?', { q: 'Tülbendi kim hazırladı?', gerek: { okundu: 'md-calisma' } }, { q: 'Pudra kutusunu kim biliyordu?', gerek: { okundu: 'md-otopsi' } }] }
    ],
    'md-asistan': [
      { baslik: 'Ufuk', sorular: ['Seans boyunca yan odadan çıktın mı?', 'Pazartesi madamla ne hesabı görecektin?', { q: 'Kartları hangi sözcükle şifreledin?', gerek: { okundu: 'md-ufuk2' } }] }
    ],
    'md-illuzyon': [
      { baslik: 'Oktay', sorular: ['Hakaret davası neydi?', 'Bu numaraları nereden biliyorsun?', { q: 'Tülbende neden uzandın?', gerek: { celiski: 'md-c1' } }] }
    ],
    'md-dul': [
      { baslik: 'Leman', sorular: ['Sabri Bey nasıl öldü?', 'O akşam nerede oturdunuz?', 'Yüzük kimin?', { q: 'Yerinizi neden Selma Hanım’a verdiniz?', gerek: { belge: 'md-kroki' } }] }
    ],
    'md-selma': [
      { baslik: 'Selma', sorular: ['Mektupta ne yazıyordu?', 'Babanızın dosyasını kim gördü?', { q: 'Perşembe günü ne konuştunuz?', gerek: { okundu: 'md-randevu' } }] }
    ]
  });

  S.ekle('md-asistan', {
    ad: 'Ufuk', konuAdlari: MD_KONU, agirlar: MD_AGIR,
    serbest: ['Madam olsa sorunuzu sormadan bilirdi. [Gözlem: Gülümsüyor, sonra gülümsemesi siliniyor.]', 'Anlamadım. Seansı mı soruyorsunuz, madamı mı?'],
    konular: [
      { id: 'nevra', k: MD.nevra, c: 'Madam beni sokaktan aldı, iş verdi. Sert kadındı, her kuruşu sayardı. Ama bu işi ondan iyi bilen yoktu.' },
      { id: 'kim', k: K.kim, c: 'Ufuk Ersoy. Dört yıldır Nevra Hanım’ın asistanıyım. Randevular, misafirler, seans düzeni benden.' },
      { id: 'aksam', k: k(K.aksam, MD.ufuk), ifade: { id: 'md-uf1b', t: 'Seans boyunca yan odadaydım, kapıyı açmadım.' }, c: 'Seans boyunca yan odadaydım. Vuruşlar, trompet, kırmızı ışık benden. Kapıyı açmadım. Boğulma sesini duyunca ışığı yaktım, 22.21.' },
      {
        id: 'tulbent', k: MD.tulbent, ifade: { id: 'md-uf1a', t: 'Tülbende o gün hiç dokunmadım.' }, c: function (x) {
          if (x.goster('md-calisma') || x.celiski('md-c2')) return 'Tamam, tülbendi ben hazırladım, sekiz buçukta. Fosfor, katladım, pudra kutusuna koydum. İçinde kapsül yoktu. Yemin ederim. [Gözlem: Avuçlarını masaya yapıştırıyor.]';
          return 'Ektoplazma tülbendine o gün hiç dokunmadım. Madam kendisi hazırlar, kimseye göstermez.';
        }
      },
      {
        id: 'banyo', k: MD.banyo, c: function (x) {
          if (x.goster('md-ufuk2') || x.celiski('md-c2')) return 'Sırayla girdiler: Muhsin Bey, Selma Hanım, Oktay Bey, en son Leman Hanım. Leman Hanım on dakika kaldı. Çıkınca madam girdi.';
          return 'Arınma madamın kuralıdır. Herkes elini yıkar, kötü enerjiyi bırakır. Ben havluları sayarım.';
        }
      },
      {
        id: 'okuma', k: MD.okuma, c: function (x) {
          if (x.goster('md-calisma')) return 'Defterimi okudunuz. Soğuk okuma tahmindir, sıcak okuma hafızadır. Madam ikisini de iyi yapardı. Hafıza kısmı bendeydi.';
          return 'Madam gerçek bir medyumdu. Ruhlar ona söylerdi. [Gözlem: Gözünü masadaki deftere kaydırıyor.]';
        }
      },
      {
        id: 'dosya', k: MD.dosya, c: function (x) {
          if (x.goster('md-ufuk2') || x.celiski('md-c2')) return 'Son bir yıldır bilgiyi dosyadan alıyorduk. Polis dosyası, fotokopi. Sirkeci’de bir kahvede zarf bırakılırdı. Adam isim vermezdi, “büyüğüm” derdi. Kim olduğunu bilmiyorum, bilmek de istemem.';
          return 'Hangi dosya? Biz kapıcıyla, komşuyla konuşuruz. Herkes yapar.';
        }
      },
      {
        id: 'kart', k: MD.kart, c: function (x) {
          if (x.goster('md-ufuk2') || x.celiski('md-c2')) return 'Kartları şifreli tutardım. Anahtar madamın rehber ruhunun adı. “Ruh kendi sırrını korur” derdi.';
          return 'Kart mı? Misafir listesi tutarım, o kadar.';
        }
      },
      { id: 'para', k: MD.para, c: function (x) { return x.goster('md-fis') ? 'Para işine ben karışmazdım. Madam Leman Hanım’la salı günü yalnız görüştü. Kapıdan çıkarken Leman Hanım ağlıyordu.' : 'Seans parası misafirin gönlünden. Madam para konuşmazdı.'; } },
      { id: 'hesap', k: ['hesap', 'pazartesi', 'isten at', 'kasa', 'para cek'], c: function (x) { return x.goster('md-randevu') ? 'Pazartesi hesap... Madam kasadan para eksik dedi. Ben almadım. Konuşacaktık. Ölmesi benim işime yaramadı; işsiz kaldım. [Gözlem: Sesi yükseliyor.]' : 'Maaşımı alırdım, başka hesap yok.'; } },
      { id: 'leman', k: MD.leman, c: function (x) { return (x.goster('md-ufuk2') || x.celiski('md-c2')) ? 'Leman Hanım geçen ay pudra kutusunu açmış, gördüm. Kapattı, bir şey demedi. Ben de madama söylemedim, korkar diye.' : 'Leman Hanım en sadık misafirimizdi. Üç yıldır her pazar, hep madamın sağında.'; } },
      { id: 'masa', k: MD.masa, c: function (x) { return (x.goster('md-kroki') || x.celiski('md-c4')) ? 'O akşam yeni geleni ben oturtmadım. Leman Hanım kızı koluna aldı, sağ sandalyeye o oturttu. Üç yılda ilk kez. Ben bir şey demedim.' : 'Masayı ben kurarım. Madam aynanın önünde, sırtı aynaya. Kim nereye oturur, misafirler kendileri bilir; yeni geleni ben gösteririm.'; } },
      { id: 'oktay', k: MD.oktay, c: 'Oktay Berk madamı gazetede rezil etti. Dava açtık. Seansa gelmesine madam izin verdi, “görsün” dedi. Ben istemedim.' },
      { id: 'selma', k: MD.selma, c: 'Selma Hanım’a mektubu madam yazdı, ben postaladım. İlk kez geliyordu.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('md-otopsi') ? 'Oktay’ın parmaklarında siyanür çıktı. Daha ne arıyorsunuz?' : 'Oktay Berk. Madamı bitirmeye geldiğini kendisi söyledi.'; } },
      { id: 'katil', k: K.katil, c: 'Madam benim ekmeğimdi. Ölüsü bana ne kazandırır? [Gözlem: Ellerini masadan çekip dizlerine koyuyor.]' }
    ],
    devam: { tulbent: true, dosya: 'Fazlasını bilmiyorum. Zarf gelir, para gider.', okuma: 'Sıcak bilgi az kullanılır. Bir seansta tek cümle.' },
    belge: {
      'md-calisma': '[Gözlem: Defteri görünce kızarıyor.] Bu benim. Çalışma notları.',
      'md-otopsi': 'Kapsül mü? Ben kapsül koymadım. Kutuya tülbendi koydum, o kadar.',
      'md-kroki': 'Leman Hanım sağda değil miydi? Üç yıldır hep sağdaydı.',
      'md-fis': '[Gözlem: Kartı tanıyor; yutkunuyor.] Benim yazım. Madam söyletti.',
      'md-cekmece': 'Fotokopiler... Ek-6, makbuzlar. Ben almadım onları, madam aldı.',
      'md-randevu': 'Pazartesi hesap... Kasada eksik vardı, ama benden değil.',
      'md-isaret': 'Benim kartım. Açmam.',
      _: 'Bu kâğıdı bilmiyorum.'
    }
  });

  S.ekle('md-illuzyon', {
    ad: 'Oktay', konuAdlari: MD_KONU, agirlar: MD_AGIR,
    serbest: ['Bir illüzyonist sorunun yanıtını değil, nereye baktığınızı izler. [Gözlem: Gülümsüyor.]', 'Bunu bilemem. Ama numarayı sorarsanız anlatırım.'],
    konular: [
      { id: 'nevra', k: MD.nevra, c: 'Yetenekli bir oyuncuydu. Sahneye çıksaydı alkışlardım. Ama insanların ölüleriyle oynadı.' },
      { id: 'kim', k: K.kim, c: 'Oktay Berk. İllüzyonistim. Sahnede yaptığımın numara olduğunu söyleyen tek adamım bu şehirde.' },
      {
        id: 'aksam', k: k(K.aksam, ['zincir', 'el ele', 'iki elin', 'ellerin', 'elini birak', 'elini cek']), ifade: { id: 'md-ok1a', t: 'Seans boyunca iki elim de zincirdeydi.' }, c: function (x) {
          if (x.goster('md-otopsi') || x.celiski('md-c1')) return 'Peki. Sol elimi Muhsin Bey’den çektim. Ektoplazma çıkınca tülbende uzandım, kanıt için tutmak istedim. Tülbent ıslaktı, acı badem kokuyordu. Ben ağzına bir şey sokmadım.';
          return 'Nevra Hanım’ın sol yanındaydım. Sağ elimle onun elini, sol elimle Muhsin Bey’i tuttum. Seans boyunca iki elim de zincirdeydi.';
        }
      },
      {
        id: 'tulbent', k: MD.tulbent, c: function (x) {
          if (x.goster('md-oktay2') || x.celiski('md-c1')) return 'Tülbent seanstan önce katlanır, seanstan önce ağza konur. Zehir ona karanlıkta konmadı, önceden konmuştu. Kim hazırladıysa ona bakın. Kutuyu kim biliyordu, ona bakın.';
          return 'Ektoplazma mı? Peynir tülbendi. Yutarsın, çıkarırsın. Yüz yıllık numara.';
        }
      },
      { id: 'okuma', k: MD.okuma, c: 'Soğuk okuma: herkese uyan cümle, yüzüne bakarsın. Sıcak okuma: önceden araştırırsın. Bu kadın sıcak okumada fazla iyiydi. Kapıcıdan öğrenilmeyecek şeyler biliyordu.' },
      { id: 'zincir', k: ['el degistir', 'serbest', 'numara nasil'], c: 'El değiştirme: iki komşunun elini karanlıkta tek elinde üst üste tutar, ikisi de seni tuttuğunu sanır. Ben komşusuydum, bunu yapmasını bekliyordum. Yaptı da.' },
      { id: 'zehir', k: MD.zehir, c: function (x) { return x.goster('md-otopsi') ? 'Parmaklarımda siyanür var çünkü tülbendi tuttum. Kapsül tülbendin içindeymiş; onu koyan ben değilim.' : 'Acı badem kokusu. Işık yandığında herkes kokladı.'; } },
      { id: 'dava', k: MD.dava, c: 'Beni hakaret davasına verdi. Mahkemede numaralarını gösterecektim. Ölmesi davayı düşürdü, evet. Ama ben kazanacaktım; kazanmak istiyordum, öldürmek değil.' },
      { id: 'masa', k: MD.masa, c: function (x) { return (x.goster('md-kroki') || x.celiski('md-c4')) ? 'Kroki doğru. Yaşlı hanım önce sağ sandalyeye yöneldi, sonra vazgeçip kızı oturttu. Dikkatimi çekti; inanan müşteri yerinden kolay kalkmaz.' : 'Ben Nevra Hanım’ın solundaydım, Muhsin Bey de benim öbür yanımda. Kimin nerede oturduğunu karanlıkta saymadım; ellerle ilgileniyordum.'; } },
      { id: 'banyo', k: MD.banyo, c: function (x) { return x.goster('md-ufuk2') ? 'Asistan doğru söylüyor. Ben üçüncü girdim, benden sonra yaşlı hanım. On dakika. Ben saat tutarım, alışkanlık.' : 'Arınma, el yıkama. Tiyatro. Ben üçüncü girdim. Sırayı asistan bilir, kapıda o duruyordu.'; } },
      { id: 'leman', k: MD.leman, c: 'İnanan müşteri. Bu işin ekmeği onlar. Ama o akşam gözleri hiç kapanmadı, ben karşıdan gördüm.' },
      { id: 'ufuk', k: MD.ufuk, c: 'Yan odadaki çocuk. Vuruşları telle yapıyor, masanın altında tokmak var. Tülbendi de o hazırlar, her medyumun bir Ufuk’u vardır.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('md-oktay2') ? 'Tülbendi hazırlayan ya da kutuyu bilen. Bu evde kutuyu bilen iki kişi vardı belki üç.' : 'Asistanına bakın. Tülbendin sahibi o.'; } },
      { id: 'katil', k: K.katil, c: 'Ben onu teşhir edecektim, gömmek değil. Ölü bir medyum efsane olur; benim işime yaramaz. [Gözlem: Avuçlarını yukarı çeviriyor.]' }
    ],
    devam: { aksam: true, tulbent: true, dava: 'Dilekçe dosyada. Okuyun.' },
    belge: {
      'md-otopsi': '[Gözlem: “Sol el parmaklarında” satırında duruyor.] Tülbendi tuttum. Kapsül içindeymiş; kapsülü koyan ağza koyduran kişidir.',
      'md-calisma': 'El değiştirme, soğuk okuma, sıcak okuma... Ders kitabı gibi. Çocuk iyi not tutmuş.',
      'md-kroki': 'Doğru çizmiş. Ben solundaydım, kız sağında.',
      'md-cekmece': 'Polis fotokopisi. [Gözlem: Uzun bir sessizlik.] İşte sıcak okuma bu. Sihir değil, arşiv.',
      _: 'İlginç bir kâğıt. Benimle ilgisi yok.'
    }
  });

  S.ekle('md-dul', {
    ad: 'Leman', konuAdlari: MD_KONU, agirlar: MD_AGIR,
    serbest: ['Ruhlara bunu sormak gerek, evladım. [Gözlem: Yüzüğünü çeviriyor.]', 'Anlamadım. Rahmetliyi mi soruyorsunuz?'],
    konular: [
      { id: 'nevra', k: MD.nevra, c: 'Nevra Hanım bana Sabri’yi geri verdi. Üç yıl her pazar. Sonra... [Gözlem: Cümlesini bitirmiyor.] Allah rahmet eylesin.' },
      { id: 'yuzuk', k: ['yuzuk', 'yuzugu', 'yuzugun'], c: 'Sabri’nin yüzüğü. Öldüğü günden beri takarım, hiç çıkarmam. [Gözlem: Yüzüğü parmağında çeviriyor.]' },
      { id: 'kim', k: K.kim, c: 'Leman Ataç. Kuyumcu Sabri Ataç’ın eşiyim. Altı yıldır dulum. Üç yıldır Nevra Hanım’ın misafiriyim.' },
      {
        id: 'aksam', k: k(K.aksam, MD.masa), ifade: { id: 'md-lm1a', t: 'O akşam da Nevra Hanım’ın sağındaydım.' }, c: function (x) {
          if (x.goster('md-kroki') || x.celiski('md-c4')) return 'Yerimi kıza verdim. İlk kez geliyordu, babası gelecekti. Ruha yakın otursun dedim. [Gözlem: Yüzüğü parmağında hızla çeviriyor.] Bunun ne önemi var?';
          return 'Üç yıldır her seansta Nevra Hanım’ın sağında otururum. O akşam da oradaydım. Sağ elini ben tuttum.';
        }
      },
      { id: 'sabri', k: MD.sabri, c: function (x) {
          if (x.goster('md-fis')) return '[Gözlem: Kartı okurken dudakları kıpırdıyor.] Kapıcı... Altı yıl sonra. Bunu ruhlar mı söyledi, siz mi?';
          return 'Rahmetli Kapalıçarşı’da kuyumcuydu. Altı yıl önce balkondan düştü. Ben kız kardeşimdeydim. Nevra Hanım onu bana geri verdi.';
        }
      },
      { id: 'banyo', k: MD.banyo, c: function (x) { return (x.goster('md-ufuk2') || x.celiski('md-c2')) ? 'Uzun kaldıysam yaşlıyım, evladım. Ellerimi iyi yıkarım. [Gözlem: Ellerini kucağına koyuyor.]' : 'Arınma. Herkes elini yıkar. Ben de yıkadım.'; } },
      { id: 'tulbent', k: MD.tulbent, c: function (x) { return (x.goster('md-ufuk2') || x.celiski('md-c2')) ? 'Pudra kutusunu açtım, evet, bir kez. Pudra arıyordum. İçinde bez vardı. Bir şey anlamadım.' : 'Ektoplazma ruhun bedenidir. Ben onu üç yıldır görürüm.'; } },
      { id: 'zehir', k: MD.zehir, c: function (x) { return x.goster('md-otopsi') ? 'Kuyumculukta kullanılır mı? Sabri’nin atölyesi altı yıldır kapalı. [Gözlem: Yüzüğü çevirmeyi bırakıyor.]' : 'Acı badem kokusu vardı. Ölüm kokusu derler.'; } },
      { id: 'okuma', k: MD.okuma, c: function (x) { return x.goster('md-cekmece') ? '[Gözlem: Fotokopilere bakıyor; uzun süre konuşmuyor.] Demek ruhlar değil.' : 'Nevra Hanım kimsenin bilmediğini bilirdi. Sabri’nin sesini bilirdi.'; } },
      { id: 'para', k: MD.para, c: function (x) {
          if (x.goster('md-fis')) return 'Ayda iki milyon. Ruhların huzuru için. Ağladım, evet. [Gözlem: Sesi kuruyor.]';
          return 'Seansa gönlümden ne koparsa bırakırım. Salı günü yalnız görüştük, rahmetli için dua ettik.';
        }
      },
      { id: 'dosya', k: MD.dosya, c: function (x) { return x.goster('md-cekmece') ? 'Polis dosyası... Sabri’nin dosyası mı bu? [Gözlem: Elini fotokopinin üstüne koyuyor.]' : 'Polis mi? Sabri’nin işi kaza diye kapandı. Ne dosyası?'; } },
      { id: 'selma', k: MD.selma, c: 'Avukat kız. Babası gelecekti. İyi bir kız, ruha inanmıyordu ama.' },
      { id: 'oktay', k: MD.oktay, c: 'O sihirbaz Nevra Hanım’ı gazetelerde rezil etti. Seansa düşmanca geldi. Tülbende onun eli uzandı, herkes duydu.' },
      { id: 'ufuk', k: MD.ufuk, c: 'Ufuk iyi çocuk ama paraya düşkün. Nevra Hanım bir kez kasadan şikâyet etti.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('md-otopsi') ? 'Sihirbazın parmağında zehir çıkmış. Daha ne olsun?' : 'Oktay Berk. Nevra Hanım’ı bitireceğini gazetelere söyledi.'; } },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Yüzüğü parmağından çıkarıp masaya bırakıyor.] Bir pazar gecesi Sabri’nin sesiyle “Leman, kapıcı seni gördü” dedi. Ruhlar değildi. Ertesi hafta para istedi.',
            'Pudra kutusunu aylar önce görmüştüm. Sabri’nin atölyesinden kalan tuzu bir ilaç kapsülüne koydum, tülbendin en içine sardım. Sonra ellerimi yıkadım. Arınma.',
            'Yerimi kıza verdim. Onun elini tutarken ölmesini istemedim. Kendime bunu da ruhlar adına söyledim.'
          ], 'Ben Nevra Hanım’a inanırdım evladım. İnanan öldürmez. [Gözlem: Yüzüğünü çeviriyor.]');
        }
      }
    ],
    devam: { aksam: true, sabri: 'Balkon korkuluğu alçaktı. Hep söylerdim.', para: 'Bundan sonrasını avukatıma söylerim.' },
    belge: {
      'md-kroki': '[Gözlem: Krokide kendi adını uzun süre okuyor.] Yerimi kıza vermiştim. Unutmuşum.',
      'md-fis': '[Gözlem: Elleri titriyor; kartı ters çeviriyor.] Bunu kim yazdı?',
      'md-cekmece': 'Fotokopiler... [Gözlem: Dördüncü satırda duruyor.] 1987. Sabri.',
      'md-otopsi': 'Kapsül... [Gözlem: Hiçbir şey söylemiyor; bardağa uzanıp su içiyor.]',
      'md-calisma': '“Hiç şikâyet etmez.” [Gözlem: Dudakları gerginleşiyor.] Üç yıl beni böyle mi yazmışlar?',
      'md-ufuk2': 'Ufuk her şeyi görür, hiçbir şeyi anlamaz.',
      'md-muhsin': 'Muhsin Bey iyi adamdır. Yüzüğüm onun elini acıtmış, özür dilerim.',
      _: 'Gözlüğüm yanımda değil, evladım.'
    }
  });

  S.ekle('md-selma', {
    ad: 'Selma', konuAdlari: MD_KONU, agirlar: MD_AGIR,
    serbest: ['Sorunuzu yeniden kurar mısınız? Hukukçuyum, belirsiz soruya cevap vermem.', 'Bunu bilmiyorum. Bildiğimi söyledim.'],
    konular: [
      { id: 'nevra', k: MD.nevra, c: 'Onu iki kez gördüm. İkisinde de bana babamı satmaya çalıştı.' },
      { id: 'kim', k: K.kim, c: 'Selma Gürcan, avukatım. Babam Necati Gürcan 1989’da Sirkeci’de öldürüldü. Faili meçhul.' },
      { id: 'aksam', k: K.aksam, c: 'Dokuz buçukta geldim. Elimi yıkadım, söylediler. Bana gösterilen sandalyeye oturdum. Elimi tutan el buz gibiydi, titriyordu. Sonra o ses, sonra ışık.' },
      {
        id: 'persembe', k: MD.persembe, ifade: { id: 'md-sl1a', t: 'Nevra Hanım’ı ilk kez o akşam gördüm.' }, c: function (x) {
          if (x.goster('md-randevu') || x.celiski('md-c3')) return 'Perşembe günü geldim, kapıda konuştuk. Mektubundaki ayrıntılar babamın dosyasındandı. “Kimden aldınız?” diye bağırdım. “Ruhlar söyler” dedi, güldü.';
          return 'Nevra Hanım’ı ilk kez o akşam gördüm. Bir mektup gönderip beni çağırmıştı.';
        }
      },
      { id: 'baba', k: MD.baba, c: function (x) {
          if (x.goster('md-selma2') || x.celiski('md-c3')) return 'Cebindeki vapur bileti, durmuş saati. Bunlar gazetede çıkmadı. Ancak dosyada vardı. Babamın katilini bulamadılar ama dosyasını satabildiler.';
          return 'Mektupta babamın Sirkeci’de öldüğü akşamı yazıyordu. Bazı ayrıntılar beni buraya getirdi.';
        }
      },
      { id: 'dosya', k: MD.dosya, c: function (x) { return x.goster('md-cekmece') ? 'İşte. 1989, Sirkeci. Babamın dosyası bir konsolun çekmecesinde. [Gözlem: Sesini kontrol ediyor.] Bunu yazın.' : 'Bazı bilgiler ancak bir dosyada olur. Kimin dosyasında, onu öğrenmek istiyorum.'; } },
      { id: 'okuma', k: MD.okuma, c: 'Ruha inanmam. Herkese uyan cümleler kurdu, sonra bana tek bir cümle: “vapur bileti”. O cümle sihir değildi.' },
      { id: 'masa', k: MD.masa, c: function (x) { return (x.goster('md-kroki') || x.celiski('md-c4')) ? 'Yaşlı hanım beni o sandalyeye oturttu: “İlk gelen ruha yakın otursun” dedi. Nevra Hanım’ın sağıydı. O zaman nezaket sandım.' : 'Bana gösterilen sandalyeye oturdum. İlk gelişimdi, nereye oturtsalar oraya otururdum.'; } },
      { id: 'banyo', k: MD.banyo, c: 'İkinci girdim. Elimi yıkadım, çıktım. Pudra kutusuna bakmadım bile.' },
      { id: 'zincir', k: MD.zincir, c: 'Benim elimi bırakan olmadı. Nevra Hanım’ın eli bir ara gevşedi ama çekilmedi.' },
      { id: 'leman', k: MD.leman, c: function (x) { return (x.goster('md-kroki') || x.celiski('md-c4')) ? 'Kibar bir hanım. Bana yerini verdi; o an nezaket sandım. Seans boyunca yüzüğü karşıdan parlıyordu, fosforun ışığında.' : 'Kibar bir hanım. Bana kolonya uzattı, “korkma kızım” dedi. Seans boyunca yüzüğü karşıdan parlıyordu, fosforun ışığında.'; } },
      { id: 'oktay', k: MD.oktay, c: 'İllüzyonist. Benim gibi inanmamaya gelmiş. Tülbende uzandığını duydum, “yakaladım” dedi.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('md-cekmece') ? 'Bu kadını öldüren, ondan korkan biri. Ondan korkan, onun bir şey bildiği biri. Dosyası çekmecede olan biri.' : 'Bilmiyorum. Ama tülbent zehirliyse, tülbendi bilen biri.'; } },
      { id: 'katil', k: K.katil, c: 'Ona kızgındım, saklamam. Ama ben onu yaşarken mahkemeye çıkarmak istiyordum. Ölüsü bana dosyayı kimin sattığını söyleyemez.' }
    ],
    devam: { persembe: true, baba: 'Bu dosyanın hâlâ açık olduğunu biliyorum. Kapalı değil, unutulmuş.' },
    belge: {
      'md-davet': 'O mektup. Bu ayrıntılar beni buraya getirdi.',
      'md-randevu': '[Gözlem: “S.G. Kapıda” satırını okuyor.] Evet. Söylemedim, çünkü sesimizi bütün apartman duydu.',
      'md-cekmece': 'Makbuz defteri. “E. dosyaları.” [Gözlem: Satırın altını tırnağıyla çiziyor.]',
      'md-kroki': 'Doğru, ben sağındaydım.',
      'md-calisma': '“S.G. için tek cümle: vapur bileti.” Demek benim için de bir cümle hazırlamışlar.',
      _: 'Bunu ilk kez görüyorum.'
    }
  });
})();
