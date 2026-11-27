/* Dosya: ikizler. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'ikizler', zorluk: 2,
    no: 'Dosya 1995/0919',
    baslik: 'İkizler',
    yer: 'Kemeraltı, İzmir (İstanbul’a devredildi)',
    brifing: [
      '18 Eylül 1995 Pazartesi akşamı İzmir Kemeraltı’ndaki Tuncer Kuyumculuk’un arka atölyesinde kuyumcu Sönmez Tuncer (63) boynundan tek bir kesiyle öldürüldü. Kesinin sol elle yapıldığı sanılıyordu. Dükkânın tezgâhtarı Ender Gürsoy ile onun ikizi, solak taksi şoförü Kerem Gürsoy, aynı akşam birbirini “yanımdaydı” diye doğruluyordu.',
      'Çarşı esnafı ikizleri birbirinden ayıramıyordu; “Ender Bey şuradaydı” diyenler hangisini gördüklerini bilmiyordu. Soruşturma ikizlerin mazeretini ne çürütebildi ne doğrulayabildi. Dosya, ortak ayar sahteciliği soruşturmasıyla birleştirilmek üzere İstanbul’a devredildi, orada faili meçhul kaldı.',
      'Birbirine benzeyen iki adamdan hangisinin nerede olduğunu, yalnız onlar bilir.'
    ],
    supheliler: [
      { id: 'ik-ender', ad: 'Ender Gürsoy', rol: '34, dükkânın tezgâhtarı; sağ elini kullanır.' },
      { id: 'ik-kerem', ad: 'Kerem Gürsoy', rol: '34, Ender’in ikizi, taksi şoförü; solak.' },
      { id: 'ik-aziz', ad: 'Aziz Ocak', rol: '57, ölenin otuz yıllık kuyumcu ustası.' },
      { id: 'ik-selma', ad: 'Selma Tuncer', rol: '56, ölenin ikinci eşi.' }
    ],
    belgeler: [
      {
        id: 'ik-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '19 Eylül 1995 Salı, 09.15'], ['Yer', 'Kemeraltı, Kızlarağası Hanı No. 12, Tuncer Kuyumculuk, arka atölye'], ['Düzenleyen', 'Kom. Yrd. Fatih Sarıbaş']],
        metin: [
          'Sönmez Tuncer (63) atölyede tezgâhın yanında yüzükoyun yatıyor; boynunun sağ yanında derin bir kesi var. Çırak Ufuk Demirel dükkânı 08.40’ta açıp bulmuştur. Ölüm saati 19.30 ile 20.30 arasıdır.',
          'Kesici alet, 14 santimlik bir gravür kalemi (burin); tezgâhın üstünde, kanlı. Sapında parmak izi yok, silinmiş.',
          'Dükkân kapısı kilitli bulunmuştur, kilitte zorlama yok. Anahtar Sönmez Tuncer’de, tezgâhtar Ender Gürsoy’da ve çırak Ufuk Demirel’dedir. Vitrinde 11 bilezik, kasada para yerindedir; soygun izlenimi yoktur.',
          'Han kapıcısı Eşref Yılmaz’ın giriş çıkış defteri alınmıştır.',
          'Tezgâhtar Ender Gürsoy’un ikizi Kerem Gürsoy taksi şoförüdür. İkizler çok benzer; çarşı esnafı çoğu kez ayıramaz. Kerem solaktır, Ender sağ elini kullanır.',
          'Kanaat: Kesi sol elle yapılmış görünmektedir; bu, olay saatinde “yalnızdım” diyen solak Kerem Gürsoy’u gösterir. Ender Gürsoy’un mazereti vapurdur.',
          'Ekler: Ek-1 kroki; Ek-2 otopsi; Ek-4 telefon not defteri fotokopisi. Ek-3 dosyada yok.'
        ]
      },
      {
        id: 'ik-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Otopsi raporu',
        alanlar: [['Tarih', '19 Eylül 1995'], ['Kurum', 'Adli Tıp Kurumu İzmir Şubesi'], ['Maktul', 'Sönmez Tuncer']],
        metin: [
          'Ölüm nedeni boynun sağ yanındaki kesinin atar damarı açmasıyla oluşan kanamadır. Kesi soldan sağa çekilmiş; sol elle yapılmış bir hareketle uyumludur.',
          'Kesinin başında kısa, kararsız bir yarım çizgi (tereddüt izi) vardır; darbeyi indiren elin bu işe alışkın olmadığını düşündürür.',
          'Ölüm saati 19.30–20.30 arasındadır; ölüm dört beş dakika içinde olmuştur.'
        ]
      },
      {
        id: 'ik-stok', grup: 'Evden', tur: 'el', ad: 'Sönmez Tuncer’in stok defteri notları',
        satirlar: [
          { t: '11 Eylül. Vitrindeki 22 ayar bilezikler hafif geliyor; tartıda 14 ayar gibi. Kaşe doğru, tartı yanlış.' },
          { t: '14 Eylül. Esnaf Odası ayar komisyonuna yazdım: Salı 19 Eylül, saat 10.00. Kimseye söylemedim.' },
          { t: '18 Eylül Pazartesi. Sayım: iki kilo dört yüz gram fark. Tezgâha, kasaya, atölyeye kim dokundu? Yarın komisyon. Akşam konuşurum.' }
        ]
      },
      {
        id: 'ik-telefon', grup: 'Kayıtlar', tur: 'tablo', ad: 'Dükkân telefon not defteri, 18 Eylül',
        aciklama: 'Dükkânın telefonunu açan, defterin en altına kısa not düşer. Notlar kendi elleriyle yazılmıştır.',
        sutunlar: ['Saat', 'Not'],
        satirlar: [
          ['15.10', 'Reşat Bey aradı, yarın uğrayacak.'],
          ['17.40', 'Esnaf Odası aradı: yarın 10.00 hazır olun.'],
          ['19.55', 'Selma Hn. aradı. Usta çıkmış, eve geliyor dedim.']
        ]
      },
      {
        id: 'ik-han', grup: 'Kayıtlar', tur: 'tablo', ad: 'Kızlarağası Hanı kapıcı defteri, 18 Eylül',
        aciklama: 'Han kapıcısı Eşref Yılmaz’ın giriş çıkış kaydı; han gece 21.00’de kapanır.',
        sutunlar: ['Saat', 'Kim', 'Yön', 'Not'],
        satirlar: [
          ['19.00', 'Aziz Ocak (Tuncer atölyesi)', 'çıkış', '“İyi akşamlar.”'],
          ['19.40', 'Aziz Ocak', 'giriş', '“Gözlüğümü unuttum.”'],
          ['19.47', 'Aziz Ocak', 'çıkış', 'Yüzü sararmış.'],
          ['20.05', 'Tuncer’in tezgâhtarlarından biri (ikizler, ayırt edemem)', 'çıkış', 'Ceketsizdi, telaşlıydı.']
        ]
      },
      {
        id: 'ik-durak', grup: 'Kayıtlar', tur: 'tablo', ad: 'Basmane taksi durağı vardiya kaydı, 18 Eylül',
        aciklama: 'Durak başının tuttuğu çizelge. Her araç çıkış ve dönüş saatini yazdırır.',
        sutunlar: ['Araç', 'Şoför', 'Çıkış', 'Dönüş', 'Not'],
        satirlar: [
          ['05', 'M. Kaya', '18.40', '20.15', 'Havalimanı'],
          ['07', 'Kerem Gürsoy', '19.20', '21.40', 'Yolcu, dönüşte boş'],
          ['11', 'H. Aydın', '19.50', '20.50', 'Alsancak']
        ]
      },
      {
        id: 'ik-vapur', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Ramiz Pala, vapur biletçisi', kisi: 'Ramiz Pala',
        satirlar: [
          { k: 'G', t: 'Tanık 54 yaşında, Konak–Karşıyaka hattında yirmi yıldır biletçi.' },
          { k: 'C', id: 'ik-vp1a', t: '18 Eylül Pazartesi 19.45 seferinde, abonman sahibi Ender Bey’i gördüm; her akşam binmez ama bilirim.' },
          { k: 'C', id: 'ik-vp1b', t: 'Abonman kontrolünde kart sahibine defterime imza attırırım. O akşam imzayı sol elle attı; Ender Bey sağlıktır, şaşırdım. “Kolum ağrıyor” dedi.' },
          { k: 'C', id: 'ik-vp1c', t: 'Karşıyaka’da 20.12’de indi; dönüşte 20.30 seferiyle aynı adam geri bindi, Konak’a 20.58’de vardı.' }
        ]
      },
      {
        id: 'ik-ender1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Ender Gürsoy', kisi: 'Ender Gürsoy',
        satirlar: [
          { k: 'C', id: 'ik-en1a', t: 'Pazartesi akşamı 19.00’da dükkândan çıktım, 19.45 vapuruyla Karşıyaka’ya geçtim, kasap Hasan’a gittim. Vapurda tek başıma idim.' },
          { k: 'C', id: 'ik-en1b', t: 'Ben sağ elle yazarım, ikizim solaktır. Kardeşiz ama benzemeyiz.' },
          { k: 'C', id: 'ik-en1c', t: 'Dükkâna 19.00’dan sonra uğramadım; dükkânın telefonunu da açmadım.' },
          { k: 'C', id: 'ik-en1d', t: 'Sönmez Usta’yla aram iyiydi, bana güvenirdi.' },
          { k: 'G', t: 'Ellerini masanın altında tutuyor; gömleğinin yakasını düzeltiyor.' }
        ]
      },
      {
        id: 'ik-kerem1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Kerem Gürsoy', kisi: 'Kerem Gürsoy',
        satirlar: [
          { k: 'C', id: 'ik-kr1a', t: 'Pazartesi akşamı 19.00’dan 21.30’a kadar Basmane durağında bekledim, hiç yolcu çıkmadı.' },
          { k: 'C', id: 'ik-kr1b', t: 'Ben solağım, bunu herkes bilir; ama kimseye kıymam.' },
          { k: 'C', id: 'ik-kr1c', t: 'Kardeşim Ender’le bütün çocukluğumuz birlikte geçti; onunla yanyana oturup konuştuk, sonra evime gittim.' },
          { k: 'G', t: 'Sol elini sürekli masaya vuruyor; gözleri kardeşinin boş sandalyesine kayıyor.' }
        ]
      },
      {
        id: 'ik-aziz1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Aziz Ocak', kisi: 'Aziz Ocak',
        satirlar: [
          { k: 'C', id: 'ik-az1a', t: 'Pazartesi akşamı 19.00’da dükkândan çıktım, eve gittim. Bir daha uğramadım.' },
          { k: 'C', id: 'ik-az1b', t: 'Usta Sönmez’le otuz yıllık çalışma arkadaşıydık; bana hiç kötü davranmadı.' },
          { k: 'C', id: 'ik-az1c', t: 'Atölyede yalnız Usta’nın verdiği iş emirlerine göre çalışırım.' },
          { k: 'G', t: 'Gözlüğünü çıkarıp takıyor; avuç içleri ter içinde.' }
        ]
      },
      {
        id: 'ik-selma1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Selma Tuncer', kisi: 'Selma Tuncer',
        satirlar: [
          { k: 'C', id: 'ik-sl1a', t: 'Pazartesi akşamı 18.30’da eve geldim, yemek yaptım. 19.55’te dükkânı aradım; ikizlerden biri açtı, “Usta çıktı” dedi. Sesinden hangisi olduğunu ayıramadım.' },
          { k: 'C', id: 'ik-sl1b', t: 'Eşimle aramızda para meselesi yoktu; kasada hep yeter, evde bol.' },
          { k: 'C', id: 'ik-sl1c', t: 'Eşim son zamanlarda sinirliydi, yine de bana bir şey anlatmazdı.' },
          { k: 'G', t: 'Alyansını çevirip duruyor; sesi alçak.' }
        ]
      },
      {
        id: 'ik-el', grup: 'Kayıtlar', tur: 'rapor', ad: 'Yazı örnekleri ön notu (Kriminal Yazı Servisi)',
        alanlar: [['Tarih', '21 Eylül 1995'], ['Konu', 'Dört yazı örneğinin biçimsel özellikleri'], ['Not', 'Yazanlar belirtilmemiştir; ifadelerle birlikte değerlendirilecektir.']],
        metin: [
          'N1: Dükkân telefon defterindeki 19.55 notu. Harfler sağa yatık, satır sonları yukarı kalkıyor, mürekkep temiz: sağ elle yazılmıştır.',
          'N2: Basmane taksi durağı vardiya çizelgesindeki 19.20 kaydı. Harfler sola yatık, mürekkep elin kenarıyla soldan sağa sürünmüş: sol elle yazılmıştır.',
          'N3: Konak–Karşıyaka vapuru abonman kontrol defterindeki 18 Eylül 19.45 “E. Gürsoy” imzası. Sola yatık, mürekkep sürünmüş, E harfinin yönü ters: sol elle atılmıştır.',
          'N4: Tuncer atölyesinin 14 ayar fason teslim pusulası. Dik, ağır baskılı yazı; 1 ve 7 rakamları ince çizgili kuyumcu ölçü usulüyle yazılmış.'
        ]
      },
      {
        id: 'ik-es', grup: 'Kayıtlar', tur: 'bulmaca', tip: 'eslestir', ad: 'Dört yazı, dört el',
        aciklama: 'Yazı servisi dört örneğin biçimsel özelliklerini yazmış ama yazanları söylememiş. Kimin hangi eli kullandığını ifadelerden, Aziz Ocak’ın kuyumcu rakamlarını atölye kayıtlarından çıkar; her örneği yazanla eşleştir. Biri iki örneğin sahibi.',
        solBaslik: 'Yazı örneği',
        sagBaslik: 'Yazan',
        sol: [
          { id: 'n1', t: 'N1: dükkân telefon notu, 19.55' },
          { id: 'n2', t: 'N2: taksi durağı vardiya kaydı, 19.20' },
          { id: 'n3', t: 'N3: vapur abonman imzası, 19.45' },
          { id: 'n4', t: 'N4: 14 ayar fason teslim pusulası' }
        ],
        sag: [
          { id: 'ender', t: 'Ender Gürsoy' }, { id: 'kerem', t: 'Kerem Gürsoy' }, { id: 'aziz', t: 'Aziz Ocak' }, { id: 'selma', t: 'Selma Tuncer' }
        ],
        dogru: { n1: 'ender', n2: 'kerem', n3: 'kerem', n4: 'aziz' },
        acar: ['ik-yazi'],
        basari: 'Eşleşme tutuyor: vapur imzası sol elle, telefon notu sağ elle yazılmış. İkizlerin yazı örnekleri laboratuvara karşılaştırma için gönderildi.'
      },
      {
        id: 'ik-yazi', grup: 'Kayıtlar', tur: 'rapor', ad: 'Yazı karşılaştırma raporu', kilitli: true,
        alanlar: [['Tarih', '25 Eylül 1995'], ['Kurum', 'İzmir Kriminal Polis Laboratuvarı, Yazı Servisi'], ['Konu', 'Telefon notu ve vapur imzası']],
        metin: [
          'Dükkân telefon defterindeki 19.55 notu, Ender Gürsoy’un iş başvuru dilekçesindeki sağ el yazısıyla yüz bakımdan örtüşür: Ender Gürsoy 19.55’te dükkânda, telefonun başındaydı.',
          'Vapur abonman defterindeki “E. Gürsoy” imzası, Ender’in imzasının sol elle yapılmış taklididir; sol el yazısı özellikleri Kerem Gürsoy’un yazısıyla örtüşür.',
          'Sonuç: 18 Eylül 19.45 vapurunda “Ender Gürsoy” olarak görünen kişi Kerem Gürsoy’dur; ikizler o akşam kıyafet ve kimlik değiştirmiştir.'
        ]
      },
      {
        id: 'ik-kerem2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Kerem Gürsoy (2)', kisi: 'Kerem Gürsoy', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ik-kr2a', t: 'Ender 19.10’da dükkândan aradı: “Dilek’e yalan söyledim, bir kadınla buluşacağım; sen benim yerime akşam vapurunda görün, Karşıyaka’da olduğumu söylerler.” Bir şey sormadım.' },
          { k: 'C', id: 'ik-kr2b', t: '19.25’te Konak’ta ceketini, gözlüğünü bana verdi; gömleğiyle gitti. 19.45 vapuruna Ender olarak bindim, abonmanını kullandım, imzayı attım.' },
          { k: 'C', id: 'ik-kr2c', t: 'Karşıyaka’da bir çay içtim, 20.30’da dönüş vapuruna bindim, 20.58’de Konak’ta ceketi ona geri verdim. Elleri buz gibiydi, titriyordu.' },
          { k: 'C', id: 'ik-kr2d', t: 'Cinayeti sabah duyunca kolum öne düştü: “sol elle” diye bana bakacaklarını biliyordum. Ender’i bırakamadım, “durakta bekledim” dedim.' },
          { k: 'G', t: 'Sol elini yüzüne götürüp indiriyor; sesi çok kısık.' }
        ]
      },
      {
        id: 'ik-aziz2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Aziz Ocak (2)', kisi: 'Aziz Ocak', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ik-az2a', t: 'Gözlüğümü almaya 19.40’ta döndüm. Atölyenin kapısı aralıktı; Usta Sönmez’le Ender’in sesini duydum. Ender “bana bir gün ver Usta” dedi, Usta “yarın saat onda komisyonda anlatırsın” dedi.' },
          { k: 'C', id: 'ik-az2b', t: 'Ender’le üç ay boyunca on bir kez 14 ayar bilezik yaptık. Her seferinde Ender “Usta onayladı” diye iş emri getirdi; ben inandım.' },
          { k: 'C', id: 'ik-az2c', t: 'Korkup 19.47’de çıktım. Kimseye anlatmadım, çünkü o parçaları ben yapmıştım ve suçu benim üstüme atarlardı.' },
          { k: 'G', t: 'Gözlüğünü masaya bırakıp ellerini yüzüne kapıyor.' }
        ]
      },
      {
        id: 'ik-sayim', grup: 'Kayıtlar', tur: 'rapor', ad: 'Kuyumcular Odası ayar komisyonu tutanağı', kilitli: true,
        alanlar: [['Tarih', '19 Eylül 1995 Salı, 10.00 (cinayetten sonra toplanmıştır)'], ['Kurum', 'İzmir Kuyumcular Odası Ayar Komisyonu'], ['Konu', 'Tuncer Kuyumculuk stok incelemesi']],
        metin: [
          'Dükkândaki 22 ayar damgalı 61 bileziğin 47’si ölçümde 14 ayar çıkmıştır; toplam fark 2 kilo 400 gramdır, değeri yaklaşık 380 milyon TL’dir.',
          '14 ayar parçaların dökümü atölyede Aziz Ocak tarafından yapılmış; iş emirleri “E.G.” paraflıdır. Ölenin 14 Eylül tarihli başvurusu komisyon defterinde kayıtlıdır; inceleme 19 Eylül 10.00’a verilmiştir.',
          'Komisyon, stoktaki farkın dükkânın içinden ve uzun süredir yürütüldüğü kanaatindedir.'
        ]
      }
    ],
    celiskiler: [
      { id: 'ik-c1', ifade: 'ik-kr1a', kanit: 'ik-durak', satir: 'r1', acar: ['ik-kerem2'], sonuc: 'Kerem Gürsoy 19.00’dan 21.30’a kadar durakta beklediğini söylemişti; durak kaydına göre arabası 19.20’de çıkmış, 21.40’ta dönmüş. Kerem yeniden sorgulandı.' },
      { id: 'ik-c2', ifade: 'ik-en1a', kanit: 'ik-vapur', satir: 'ik-vp1b', acar: ['ik-sayim'], sonuc: 'Ender Gürsoy vapurda tek başına olduğunu söylemişti; biletçi, o akşam abonman imzasını sol elle atan birini gördüğünü söylüyor. Ender sağlıktır. Ender’in o akşam çıkardığı iş emirleri ve dükkânın stok durumu araştırıldı.' },
      { id: 'ik-c3', ifade: 'ik-az1a', kanit: 'ik-han', satir: 'r1', acar: ['ik-aziz2'], sonuc: 'Aziz Ocak 19.00’dan sonra dükkâna uğramadığını söylemişti; han defterinde 19.40’ta geri döndüğü yazılı. Aziz yeniden sorgulandı.' },
      { id: 'ik-c4', ifade: 'ik-en1c', kanit: 'ik-yazi', satir: 'm0', acar: [], sonuc: 'Ender Gürsoy 19.00’dan sonra dükkâna uğramadığını, telefonu da açmadığını söylemişti; yazı raporu, 19.55 telefon notunun onun sağ el yazısı olduğunu gösteriyor.' }
    ],
    rapor: {
      katil: {
        soru: 'Sönmez Tuncer’i kim öldürdü?',
        secenekler: [
          { id: 'ik-ender', t: 'Ender Gürsoy' }, { id: 'ik-kerem', t: 'Kerem Gürsoy' }, { id: 'ik-aziz', t: 'Aziz Ocak' },
          { id: 'ik-selma', t: 'Selma Tuncer' }, { id: 'kimse', t: 'Kimse; dışarıdan gelen bir hırsız' }
        ],
        dogru: 'ik-ender'
      },
      yontem: {
        soru: 'Nasıl?',
        secenekler: [
          { id: 'degis', t: 'İkizlerin yer değiştirmesi bir mazeret için kuruldu; biri vapurda öbürü gibi görünürken diğeri dükkânda sol elle kesti.' },
          { id: 'flort', t: 'İkizlerin yer değiştirmesi gizli bir buluşma içindi, cinayetle ilgisi yoktu; kesiyi dışarıdan gelen solak biri yaptı.' },
          { id: 'solak', t: 'İkizler yer değiştirmedi; solak olan, vapurdan dönüp işi tek başına yaptı ve biletçi saati yanlış hatırladı.' },
          { id: 'birlikte', t: 'İkizler birlikte hareket etti; biri tezgâhı tuttu, öbürü vurdu ve iki mazeret de aynı kişiden çıktı.' }
        ],
        dogru: 'degis'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'ayar', t: 'Kasadan ayarı düşürülmüş altın çıkarıldığı ortaya çıkıyordu; ölen ertesi sabah komisyona gidip hesabı soracaktı.' },
          { id: 'miras', t: 'Ölenin mal varlığı eşine kalacaktı; boşanma davası açılmadan önce davranmak istedi.' },
          { id: 'ihanet', t: 'Ölen eski bir ihanet yüzünden birini işten çıkarıp adını kirletecekti; bunun öcünü aldı.' },
          { id: 'rekabet', t: 'Ölen, rakip bir kuyumcuya ortak olmayı reddedip dükkânı kapatacaktı; rakip bundan kurtulmak istedi.' }
        ],
        dogru: 'ayar'
      },
      kanit: {
        anahtar: ['ik-olay', 'ik-otopsi', 'ik-stok', 'ik-telefon', 'ik-han', 'ik-durak', 'ik-vapur', 'ik-ender1', 'ik-kerem1', 'ik-aziz1', 'ik-selma1', 'ik-el', 'ik-yazi', 'ik-kerem2', 'ik-aziz2', 'ik-sayim'],
        agirlar: ['ik-yazi', 'ik-kerem2', 'ik-aziz2', 'ik-sayim', 'ik-durak', 'ik-vapur', 'ik-han'],
        agir: 3
      }
    },
    iz: {
      belge: 'ik-olay', satir: 'm6',
      bulundu: 'Ekler satırında Ek-1, Ek-2 ve Ek-4 sayılıyor; Ek-3 yok. Dosyada Ek-2 ile Ek-4 yan yana, arada kurumuş bir karanfil yaprağı. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: Ek-3, ayar komisyonu yazısının eklerinden biriydi; 2001’de zincir kuyumculuk işine giren eski tezgâhtarın işine yaradı. Sayfa ekim 2001’de çıkarıldı.',
      kart: {
        baslik: 'Dosya zimmet kartı: 1995/0919',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '28.09.1995 | giriş | H. Kalın    | -',
          '03.04.1996 | çıkış | H. Kalın    | V.G.',
          '10.04.1996 | iade  | H. Kalın    | V.G.',
          '22.10.2001 | çıkış | H. Kalın    | R.A.',
          '18.03.2002 | iade  | H. Kalın    | R.A.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle.'
      }
    },
    itiraf: [
      'Ender Gürsoy (65), ikizi Kerem’le birlikte İzmir’de karakola geldi; dosyanın zamanaşımının geçen yıl dolduğunu bilerek, yine de ifade vermek istedi. Kerem odanın kapısında bekledi, içeri girmedi.',
      '“Sönmez Usta ayar farkını bulmuştu, ertesi sabah komisyona gidecekti. Atları kaybediyordum; iki yıl bilezikleri Aziz’e yaptırıp yerine 14 ayarı koydum. Kerem’e “bir kadın var, benim yerime vapura bin” dedim; mazeretimi o oluşturdu, haberi yoktu. Kalemi sol elimle aldım; Kerem solaktır, polis ona bakar diye.',
      'Usta’ya “bana bir gün ver” dedim, “komisyonda anlatırsın” dedi. Elimden geleni yaptım. 19.55’te Selma Hanım aradı, ben açtım, not aldım; nota baktığımda elimin titremediğini gördüm, o zaman anladım ne yaptığımı. Kerem otuz yıl bana bakmadı; dün gece bana “yine de kardeşimsin” dedi.”',
      'Selma Tuncer 2011’de öldü. Aziz Ocak (88) hâlâ Kemeraltı’nda küçük bir tezgâhta. Tuncer Kuyumculuk 1997’de kapandı, han 2009’da onarıma alındı.'
    ]
  });

  var AKS = K.aksam.filter(function (w) { return !/dogrula|kanitla|goren|kim gordu/.test(w); });
  var IK = {
    ikiz: ['ikiz', 'kardes', 'benzer', 'yer degis', 'degis', 'ayirt', 'ayiramam'],
    el: ['solak', 'sag el', 'sol el', 'el yazi', 'yazi', 'imza', 'yazar', 'kalem', 'sol elle', 'sag elle'],
    vapur: ['vapur', 'konak', 'karsiyaka', 'iskele', 'jeton', 'abonman', 'biletci', 'ramiz', 'kasap'],
    durak: ['durak', 'taksi', 'basmane', 'vardiya', 'arac', 'yolcu'],
    han: ['kapici', 'kizlarag', 'giris cikis', 'eser yilmaz', 'esref', 'han defter'],
    stok: ['stok', 'sayim', 'tarti', 'ayar', 'bilezik', '14 ayar', '22 ayar', 'komisyon', 'kuyumcular odasi', 'esnaf', 'damga', 'fason'],
    alet: ['burin', 'gravur', 'alet', 'bicak', 'kesici', 'kesi', 'yara', 'vurdu', 'oldurul'],
    telefon: ['telefon', 'aradi', 'arama', 'not defter', 'saat 19'],
    sonmez: ['sonmez', 'tuncer', 'maktul', 'kocan', 'kocaniz', 'patron', 'ustan', 'ustaniz', 'kuyumcu'],
    ender: ['ender', 'tezgahtar'],
    kerem: ['kerem', 'taksici', 'sofor'],
    aziz: ['aziz', 'ocak', 'kuyumcu ustasi', 'atolye'],
    selma: ['selma', 'esi ', 'karisi', 'dul'],
    para: k(K.para, ['at yarisi', 'hipodrom', 'kumar', 'miras', 'kasa', 'altin', 'gram', 'milyon', 'zimmet']),
    ceket: ['ceket', 'gomlek', 'gozluk', 'kiyafet', 'giysi', 'gri', 'ceketsiz'],
    dilek: ['dilek', 'kadin', 'sevgili', 'flort', 'bulusma', 'metres'],
    karar: ['istanbul', 'devredil', 'savcilik', 'dava', 'zamanasimi']
  };
  var IK_AGIR = ['ik-yazi', 'ik-kerem2', 'ik-aziz2', 'ik-sayim'];
  var IK_KONU = 'o akşam, ikizler ve yer değiştirme, sol el ve sağ el, vapur seferi, taksi durağı, atölye ve ayar, dükkân telefonu, han kapıcısı';
  function DOG(t) { return { id: 'dogrula', w: 1.4, k: ['dogrula', 'kim gordu', 'tanigin', 'kanitla', 'seni goren', 'sizi goren', 'tanik'], c: t }; }

  S.ornekEkle('ikizler', {
    _: [
      { baslik: 'İkizler', sorular: ['İkizleri birbirinden nasıl ayırırsınız?', 'Kerem solak mı, Ender mi?', 'İkizler hiç yer değiştirir miydi?', 'Dükkânın telefonunu kim açtı?'] },
      { baslik: 'Belge', sorular: [{ q: 'Han kapıcısı kimi gördü?', gerek: { okundu: 'ik-han' } }, { q: 'Taksi durağı kaydı ne diyor?', gerek: { okundu: 'ik-durak' } }, { q: 'Stok defterindeki fark ne?', gerek: { okundu: 'ik-stok' } }] }
    ],
    'ik-ender': [{ baslik: 'Ender', sorular: ['Vapura kaçta bindin?', 'Ayar farkını biliyor muydun?', 'Atlara para yatırır mıydın?'] }],
    'ik-kerem': [{ baslik: 'Kerem', sorular: ['Taksinle nereye gittin?', 'Ender’le son konuşman?', 'Neden solaksın?'] }],
    'ik-aziz': [{ baslik: 'Aziz', sorular: ['14 ayarı kim istedi?', 'Dükkândan kaçta çıktın?', 'Burin kimin?'] }],
    'ik-selma': [{ baslik: 'Selma', sorular: ['Sönmez Bey’le aranız nasıldı?', 'Telefonu kim açtı?', 'Boşanma konuşuldu mu?'] }]
  });

  S.ekle('ik-ender', {
    ad: 'Ender', konuAdlari: IK_KONU, agirlar: IK_AGIR,
    serbest: ['Kuyumculukla ilgili bir şey sorun, ona cevap veririm.', 'Anlamadım. Kardeşimi mi soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Ender Gürsoy. Otuz dört yaşındayım. Sönmez Usta’nın tezgâhtarıyım; sekiz yıldır kuyumculuk yaparım.' },
      { id: 'aksam', k: k(AKS, ['vapur', 'karsiyaka']), ifade: { id: 'ik-en1a', t: '19.00’da çıktım, 19.45 vapuruyla Karşıyaka’ya gittim, vapurda tek başımaydım.' }, c: function (x) {
          if (x.goster('ik-vapur') || x.celiski('ik-c2') || x.goster('ik-kerem2')) return 'Vapurda ben değildim. Kerem benim yerime bindi. Bir buluşmam vardı. [Gözlem: Ellerini masanın altından çıkarıp bakıyor.]';
          return 'Pazartesi akşamı 19.00’da dükkândan çıktım, 19.45 vapuruyla Karşıyaka’ya geçtim, kasap Hasan’a gittim. Vapurda tek başıma idim.';
        } },
      DOG('Vapurda biletçi Ramiz Bey beni tanır; Karşıyaka’da da kasap Hasan Bey beni görmüştür.'),
      { id: 'el', k: IK.el, ifade: { id: 'ik-en1b', t: 'Ben sağ elle yazarım, ikizim solaktır.' }, c: 'Ben sağ elle yazarım, sağ elle yerim. Kerem solaktır. Bu bütün Kemeraltı’nın bildiği.' },
      { id: 'telefon', k: IK.telefon, ifade: { id: 'ik-en1c', t: 'Dükkâna 19.00’dan sonra uğramadım; telefonu da açmadım.' }, c: function (x) {
          if (x.goster('ik-yazi') || x.celiski('ik-c4')) return 'Telefonu açtım, doğru. Selma Hanım aradı, not aldım. O sırada dükkândaydım. [Gözlem: Yutkunuyor.]';
          return 'Dükkâna 19.00’dan sonra uğramadım; dükkânın telefonunu da açmadım.';
        } },
      { id: 'sonmez', k: IK.sonmez, ifade: { id: 'ik-en1d', t: 'Sönmez Usta’yla aram iyiydi, bana güvenirdi.' }, c: function (x) { return x.goster('ik-sayim') ? 'Usta bana güvenirdi, evet. Yarın komisyon dedi. “Bana bir gün ver” dedim. Bir gün vermedi. [Gözlem: Gözlerini masaya indiriyor.]' : 'Sönmez Usta’yla aram iyiydi, bana güvenirdi. Beni oğlu gibi görürdü.'; } },
      { id: 'stok', k: IK.stok, c: function (x) { return (x.goster('ik-sayim') || x.celiski('ik-c2')) ? 'Bilezikleri değiştirdim. Atlara kaybediyordum; iki yılda 380 milyon. Aziz’e “Usta onayladı” dedim. [Gözlem: Gömleğinin yakasını çekiyor.]' : 'Ayar işleri atölyeye aittir, ben tezgâhta satarım. Fark varsa Aziz Usta bilir.'; } },
      { id: 'ikiz', k: IK.ikiz, c: function (x) { return x.goster('ik-kerem2') ? 'Kerem’e bir iyilik istedim. Sonra olanı bilmiyordu. Bunu kimse öğrenmesin istedim.' : 'İkizler birbirine benzer, evet. Annemiz bile bazen karıştırırdı.'; } },
      { id: 'kerem', k: IK.kerem, c: 'Kerem kardeşim. Taksi şoförü, solak. Ona hiç kötülük istemedim.' },
      { id: 'aziz', k: IK.aziz, c: function (x) { return x.goster('ik-aziz2') ? 'Aziz Usta mı? Beni duymuş demek. Ses ayırt etmez diye düşündüm. [Gözlem: Kaşları çatılıyor.]' : 'Aziz Usta atölyenin direğidir. Bana saygısı var.'; } },
      { id: 'selma', k: IK.selma, c: 'Selma Hanım, ikinci eşi. Çok kibar, dükkâna çok uğramazdı.' },
      { id: 'alet', k: IK.alet, c: 'Gravür kalemi atölyenin aletidir; hepimiz bilirdik. Tezgâhta durduğunu görmüşümdür.' },
      { id: 'han', k: IK.han, c: function (x) { return x.goster('ik-han') ? 'Kapıcı beni mi görmüş? İkizlerden biri demiş. Hangisini gördüğünü bilmez.' : 'Eşref Bey kapıdadır, herkesin saatini bilir.'; } },
      { id: 'ceket', k: IK.ceket, c: function (x) { return (x.goster('ik-han') || x.goster('ik-kerem2')) ? 'Ceketimi Kerem’e vermiştim. Çıkarken üşümüştüm. [Gözlem: Kollarını kavuşturuyor.]' : 'Gri ceketim var, ikizimin de aynısı. Annemizin aldığı.'; } },
      { id: 'para', k: IK.para, c: function (x) { return x.goster('ik-sayim') ? 'Şirinyer’de at oynardım. Borcum vardı. İtiraf ediyorum.' : 'Maaşım yeter; evde Dilek de çalışıyor.'; } },
      { id: 'dilek', k: IK.dilek, c: 'Eşim Dilek. Hiçbir şeyden haberi yoktu; o akşam benden vapura bineceğimi duymuştu.' },
      { id: 'karar', k: IK.karar, c: 'Dosya İstanbul’a gitmiş, duydum. Hâlâ ne işe yarayacak, bilmiyorum.' },
      { id: 'durak', k: IK.durak, c: 'Kerem Basmane durağında çalışır, 07 numaralı araç onundur. O akşam nerede olduğunu o söyler.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('ik-aziz2') ? 'Aziz Usta o gece döndü; neden döndü? Belki o...' : 'Hırsız olmalı. Ya da Kerem... solaktı. Ama kardeşim yapmaz.'; } },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Ellerini masaya koyup bakıyor.] Usta ertesi sabah komisyona gidecekti. “Bana bir gün ver” dedim. “Yarın anlatırsın” dedi.',
            'Atölyede burin tezgâhtaydı. Sol elimle aldım. İlk denemede titredi, elimi geri çektim, sonra... Kerem solak diye. Mazeretimi de ondan aldım.',
            '19.55’te Selma Hanım aradı, açtım, not yazdım. 20.05’te ceketsiz çıktım. Kerem’le Konak’ta 20.58’de buluştuk, ceketi geri aldım. Haberi yoktu.'
          ], 'Ben mi? Sönmez Usta bana baba gibiydi. [Gözlem: Gözlerini kaçırıyor.]');
        }
      }
    ],
    devam: { aksam: true, telefon: true, stok: true, katil: true },
    belge: {
      'ik-vapur': '[Gözlem: İkinci satırda duruyor.] Biletçi yanılmış olabilir.',
      'ik-yazi': '[Gözlem: Raporun ilk satırına bakıyor.] Bu benim yazım.',
      'ik-kerem2': 'Kerem konuşmuş demek. Boş yere.',
      'ik-aziz2': '[Gözlem: Üçüncü satırda duruyor.] Aziz Usta...',
      'ik-sayim': '[Gözlem: Rakamlara bakıp gözlerini kapatıyor.] Hesap tutuyor.',
      'ik-stok': 'Ustanın defteri. Eski notlar.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  S.ekle('ik-kerem', {
    ad: 'Kerem', konuAdlari: IK_KONU, agirlar: IK_AGIR,
    serbest: ['Taksiyle ilgili bir şey sorun, ona cevap veririm.', 'Anlamadım. Kardeşimi mi soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Kerem Gürsoy. Otuz dört yaşındayım. Basmane durağında taksi şoförüyüm; solağım.' },
      { id: 'aksam', k: k(AKS, ['duraktaydin', 'durakta']), ifade: { id: 'ik-kr1a', t: '19.00’dan 21.30’a kadar Basmane durağında bekledim.' }, c: function (x) {
          if (x.goster('ik-durak') || x.celiski('ik-c1')) return 'Durakta değildim. Ender benden bir iyilik istedi, ben de yaptım. Bilemedim ki böyle çıkacağını. [Gözlem: Sol elini yüzüne götürüyor.]';
          return 'Pazartesi akşamı 19.00’dan 21.30’a kadar Basmane durağında bekledim, hiç yolcu çıkmadı.';
        } },
      DOG('Durakta başka şoförler vardı ama gelen geçen çoktur; kimse özellikle hatırlamaz.'),
      { id: 'el', k: IK.el, ifade: { id: 'ik-kr1b', t: 'Ben solağım, herkes bilir; ama kimseye kıymam.' }, c: 'Ben solağım, okulda bile çok dayak yedim. Ama kimseye kıymam, bir sineğe bile.' },
      { id: 'ikiz', k: IK.ikiz, ifade: { id: 'ik-kr1c', t: 'Kardeşim Ender’le bütün çocukluğumuz birlikte geçti.' }, c: function (x) { return x.goster('ik-kerem2') ? 'Ender ile bazen yer değiştirdik, çocukken öğretmenlere oyun ederdik. Bu kez onun isteğiyle yaptım, bir şey sormadan. [Gözlem: Gözlerini yumuyor.]' : 'Kardeşim Ender’le bütün çocukluğumuz birlikte geçti; onunla yanyana oturup konuştuk, sonra evime gittim.'; } },
      { id: 'vapur', k: IK.vapur, c: function (x) { return (x.goster('ik-vapur') || x.goster('ik-kerem2')) ? 'Vapura ben bindim, evet. Ceket ve gözlük Ender’indi. Abonmanı kullandım. [Gözlem: Başını eğiyor.]' : 'Vapur mu? Konak’tan Karşıyaka’ya çok giderim ama o akşam gitmedim.'; } },
      { id: 'durak', k: IK.durak, c: 'Basmane’deki 07 numaralı araç benimdir. Vardiya kâğıdına çıkış saatini elimle yazarım.' },
      { id: 'ender', k: IK.ender, c: 'Ender kardeşim. Tezgâhtarlık yapar; para meselesi olduğunu sezmiştim ama sormadım.' },
      { id: 'aziz', k: IK.aziz, c: 'Aziz Usta babam yaşında, kuyumculuğu en iyi o bilir. Bana hep gülümserdi.' },
      { id: 'selma', k: IK.selma, c: 'Selma Teyze’yi çarşıda görürüm; selam verir geçerim.' },
      { id: 'sonmez', k: IK.sonmez, c: 'Sönmez Usta kardeşime iş verdi. Ben o dükkâna ender uğrarım; kardeşimi çağırdığımda dışarıdan seslenirim.' },
      { id: 'alet', k: IK.alet, c: 'Kesici aletlerden anlamam. Direksiyon, vites; o kadar.' },
      { id: 'han', k: IK.han, c: 'Kızlarağası Hanı’nın kapıcısını bilirim. Ender’le beni karıştırırdı.' },
      { id: 'ceket', k: IK.ceket, c: function (x) { return x.goster('ik-kerem2') ? 'Ceket ve gözlüğü Ender verdi. Gri, aynı ceketten ikimizin de var; annem almıştı.' : 'Gri bir ceketim var; ikizimin de aynısı. İkimize birden almıştı annemiz.'; } },
      { id: 'telefon', k: IK.telefon, c: function (x) { return x.goster('ik-kerem2') ? 'Ender beni dükkândan aradı, 19.10’da. Sesi tuhaftı.' : 'Telefonla görüşmedik o akşam. Durakta olduğum için.'; } },
      { id: 'para', k: IK.para, c: 'Ben taksi parasıyla geçinirim. Kardeşimin atlara para yatırdığını duymuştum, beni ilgilendirmez.' },
      { id: 'dilek', k: IK.dilek, c: 'Dilek Yenge iyi kadındır. Ender ona nasıl yalan söyledi, bilmem.' },
      { id: 'stok', k: IK.stok, c: 'Ayar, stok, bunlar kuyumculuk; ben anlamam. Kardeşim bazen sıkıntılı eve gelirdi, o kadar.' },
      { id: 'karar', k: IK.karar, c: 'Dosya İstanbul’a gitmiş, bana söylemediler. Ben yalnızca solağım diye bakıldığını biliyorum.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('ik-aziz2') ? 'Aziz Usta o gece döndü diyorsunuz. Hayır, Ender’le ilgili şüphem yok. Ama bir de Aziz Usta...' : 'Hırsız olmalı. Kimin işiyse, solak bir adamın işi diye bana bakıyorlar.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Ben solağım diye. [Gözlem: Sol eliyle masaya vuruyor.]' }
    ],
    devam: { aksam: true, ikiz: true, vapur: true, katil: 'Söyledim, yapmadım.' },
    belge: {
      'ik-durak': '[Gözlem: İkinci satıra bakıyor.] 19.20... Doğru.',
      'ik-vapur': 'Ramiz Bey... Doğru söylemiş.',
      'ik-yazi': '[Gözlem: Raporu yavaş yavaş okuyor.] Yani imza benim.',
      'ik-kerem2': 'Bunu ben söyledim. Artık saklayacak bir şey yok.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  S.ekle('ik-aziz', {
    ad: 'Aziz', konuAdlari: IK_KONU, agirlar: IK_AGIR,
    serbest: ['Atölyeyle ilgili bir şey sorun, ona cevap veririm.', 'Anlamadım. Altın mı soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Aziz Ocak. Elli yedi yaşındayım. Otuz yıldır Tuncer Kuyumculuk’ta ustayım.' },
      { id: 'aksam', k: k(AKS, ['19 00', 'dukkandan cik']), ifade: { id: 'ik-az1a', t: '19.00’da çıktım, bir daha uğramadım.' }, c: function (x) {
          if (x.goster('ik-han') || x.celiski('ik-c3')) return 'Döndüm, evet. Gözlüğümü almaya. 19.40’ta atölyenin kapısı aralıktı. İki sesi duydum. Korktum, çıktım. [Gözlem: Gözlüğünü çıkarıyor.]';
          return 'Pazartesi akşamı 19.00’da dükkândan çıktım, eve gittim. Bir daha uğramadım.';
        } },
      DOG('Han kapıcısı Eşref beni bilir; evde komşu Rıdvan Bey akşam çay içmeye geldi.'),
      { id: 'stok', k: IK.stok, ifade: { id: 'ik-az1c', t: 'Yalnız Usta’nın verdiği iş emirlerine göre çalışırım.' }, c: function (x) {
          if (x.goster('ik-sayim') || x.celiski('ik-c3')) return 'On bir kez 14 ayar bilezik döktüm; her seferinde Ender iş emri getirdi, “Usta onayladı” dedi. Ben inandım. Ayar damgasını da ben vurdum. [Gözlem: Ellerini ovuşturuyor.]';
          return 'Atölyede yalnız Usta’nın verdiği iş emirlerine göre çalışırım. Ayarlar damgalıdır.';
        } },
      { id: 'sonmez', k: IK.sonmez, ifade: { id: 'ik-az1b', t: 'Usta Sönmez’le otuz yıllık arkadaşıydık.' }, c: 'Usta Sönmez bana usta dedi, otuz yıl çalıştık. Kötü bir söz duymadım.' },
      { id: 'alet', k: IK.alet, c: 'Gravür kalemi atölyenin aletidir. Tezgâhın üstünde durur; Usta’nın, Ender’in, benim elimin altında.' },
      { id: 'ender', k: IK.ender, c: function (x) { return x.goster('ik-aziz2') ? 'Ender o akşam Usta’yla tartışıyordu, sesi yüksekti. Yarın komisyon diyen Usta’ydı. [Gözlem: Gözlerini yumuyor.]' : 'Ender çalışkan tezgâhtar. Usta ona çok güvenirdi.'; } },
      { id: 'kerem', k: IK.kerem, c: 'Kerem Ender’in ikizi. Taksici. Solak; dükkâna ender uğrardı.' },
      { id: 'selma', k: IK.selma, c: 'Selma Hanım yeni eşiydi, çok az geldi dükkâna. Hep sessiz.' },
      { id: 'han', k: IK.han, c: function (x) { return x.goster('ik-han') ? 'Eşref beni 19.40’ta görmüş. Gözlüğümü almaya dönmüştüm; sararmışım demiş. Korkmuştum.' : 'Eşref Bey han kapısında yıllardır. Her giren çıkan onun defterinde.'; } },
      { id: 'ikiz', k: IK.ikiz, c: 'İkizleri ben bile ayırt ederim; Ender’in yürüyüşü hafif sağa yatar, Kerem’in sola. Ama çarşıda çoğu şaşırır.' },
      { id: 'telefon', k: IK.telefon, c: 'Telefonu ben açmam. Atölyede çalışırım; telefon ön tezgâhtadır.' },
      { id: 'el', k: IK.el, c: function (x) { return x.goster('ik-es') || x.goster('ik-yazi') ? 'Kuyumcu rakamları: ince 1, çizgili 7. Benim yazım. Pusulaya ben yazdım, doğru.' : 'Ben iş pusulalarını elimle yazarım; rakamları kuyumcu usulüdür.'; } },
      { id: 'ceket', k: IK.ceket, c: 'Kimin ceketi nerede, bilmem. Ben hep önlükle çalışırım.' },
      { id: 'para', k: IK.para, c: 'Maaşım küçük ama yeter. Borcum yok.' },
      { id: 'dilek', k: IK.dilek, c: 'Ender’in eşi Dilek Hanım dükkâna iki kez geldi. Ender’i sorarmış gibi.' },
      { id: 'vapur', k: IK.vapur, c: 'Vapur, Karşıyaka; benim işim değil. Ben Kemeraltı’ndan çıkmam.' },
      { id: 'durak', k: IK.durak, c: 'Taksi durağında Kerem çalışır; bir kez beni eve bıraktı.' },
      { id: 'karar', k: IK.karar, c: 'Dosya İstanbul’a gitmiş duydum. Atölye sorularına yanıtım hep aynı.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('ik-sayim') ? 'Ayarı düşüren ben değilim; iş emrini kim getirdiyse. Ender.' : 'Hırsız olmalı. Ya da solak taksici.'; } },
      { id: 'katil', k: K.katil, c: function (x) { return x.celiski('ik-c3') ? 'Ben öldürmedim. Sesleri duydum, korktum, çıktım. Susmakla suçlusu olabilirim, katilliğiyle değil. [Gözlem: Gözlüğünü takıyor.]' : 'Ben mi? Otuz yıllık usta bunu yapar mı? [Gözlem: Elleri titriyor.]'; } }
    ],
    devam: { aksam: true, stok: true, han: true, katil: 'Başka bir şey söylemeyeceğim.' },
    belge: {
      'ik-han': '[Gözlem: İkinci satıra bakıyor.] Evet. Doğru.',
      'ik-aziz2': 'Bunu ben söyledim.',
      'ik-sayim': '[Gözlem: Raporda gözleri duruyor.] Parçalarımı bulmuşlar.',
      'ik-es': 'Pusuladaki yazı benim.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  S.ekle('ik-selma', {
    ad: 'Selma', konuAdlari: IK_KONU,
    serbest: ['Ben dükkân işlerini bilmem, eşim anlatmazdı.', 'Anlamadım. Eşimi mi soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Selma Tuncer. Elli altı yaşındayım. Sönmez’in ikinci eşiyim, on yedi yıldır.' },
      { id: 'aksam', k: k(AKS, ['aradin', 'telefon']), ifade: { id: 'ik-sl1a', t: '19.55’te dükkânı aradım; ikizlerden biri açtı, ayıramadım.' }, c: 'Pazartesi akşamı 18.30’da eve geldim, yemek yaptım. 19.55’te dükkânı aradım; ikizlerden biri açtı, “Usta çıktı, eve geliyor” dedi. Sesinden hangisi olduğunu ayıramadım. Eşim gelmeyince 22.00’de komşuyu aradım.' },
      DOG('Komşum Nazlı Hanım yemekte bir ara geldi, sonra ben yalnız bekledim.'),
      { id: 'sonmez', k: IK.sonmez, ifade: { id: 'ik-sl1c', t: 'Eşim son zamanlarda sinirliydi, yine de bana bir şey anlatmazdı.' }, c: function (x) { return x.goster('ik-stok') ? 'Eşim bir şeye sinirliydi. Defterine yazmış demek; ben okuyamam, yazısı çok küçüktür.' : 'Eşim son zamanlarda sinirliydi, yine de bana bir şey anlatmazdı. Zor biriydi ama kötü değildi.'; } },
      { id: 'para', k: IK.para, ifade: { id: 'ik-sl1b', t: 'Eşimle aramızda para meselesi yoktu.' }, c: function (x) { return x.goster('ik-sayim') ? 'Altın düştü demek. Evde bol vardı, hepsi altınmış. Bilmiyordum.' : 'Eşimle aramızda para meselesi yoktu; kasada hep yeter, evde bol.'; } },
      { id: 'telefon', k: IK.telefon, c: 'Dükkânın telefonunu hep tezgâhtar açar. O akşam da biri açtı; not aldığını söyledi.' },
      { id: 'ikiz', k: IK.ikiz, c: 'İkizleri ayırt edemem; ikisi de aynı ceketle gelir. Kerem sol elini kullanırdı, onu bilirim.' },
      { id: 'ender', k: IK.ender, c: function (x) { return x.goster('ik-yazi') ? 'Ender açmış demek. Sesi öyle sakin geldi ki... [Gözlem: Alyansını çevirip duruyor.]' : 'Ender nazik bir çocuktur. Eşim ona güvenirdi.'; } },
      { id: 'kerem', k: IK.kerem, c: 'Kerem taksici; bir kez dükkâna Ender’i beklerken gördüm. Sessiz biri.' },
      { id: 'aziz', k: IK.aziz, c: 'Aziz Usta otuz yıldır bizimle. Eşimin sağ koluydu.' },
      { id: 'stok', k: IK.stok, c: 'Altın işlerini bilmem. Eşim, ayar komisyonuyla bir sorunu olduğunu söylemişti ama ayrıntı vermedi.' },
      { id: 'alet', k: IK.alet, c: 'Kesici aletleri evde bile görmek istemezdim. Eşim atölyede neler yapardı, bilmem.' },
      { id: 'han', k: IK.han, c: 'Kızlarağası Hanı’na iki kez gittim. Kapıcı sürekli deftere yazar.' },
      { id: 'ceket', k: IK.ceket, c: 'Ender’in ceketi gridir, Kerem’inki de. Ayırt edemem.' },
      { id: 'dilek', k: IK.dilek, c: 'Eşimin başka kadınla ilgisi yok. Böyle düşünmek bile... [Gözlem: Başını yana çeviriyor.]' },
      { id: 'karar', k: IK.karar, c: 'Dosya İstanbul’a gitmiş, haber verdiler. Yanıt gelmedi.' },
      { id: 'sabah', k: K.sabah, c: 'Sabah polis geldi; eşimin dükkânda öldüğünü söylediler. Hemen gitmek istedim, bırakmadılar.' },
      { id: 'vapur', k: IK.vapur, c: 'Vapur, Karşıyaka... Eşim vapura çok binmezdi. Benim bildiğim bir şey yok.' },
      { id: 'durak', k: IK.durak, c: 'Taksi durağı mı? Kerem’i orada gördüğüm olmadı.' },
      { id: 'el', k: IK.el, c: 'Yazıdan anlamam. Eşimin yazısı çok küçüktür, okuyamazdım.' },
      { id: 'sence', k: K.sence, c: 'Bilmiyorum. Çarşıda eşimin düşmanı yoktu; ama ayar komisyonu bir şeyler istiyordu. O yüzden birileri.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Eşime on yedi yıl baktım. [Gözlem: Alyansını sıkıyor.]' }
    ],
    devam: { aksam: true, sonmez: true, katil: 'Başka bir şey söylemeyeceğim.' },
    belge: {
      'ik-telefon': '[Gözlem: Üçüncü satıra bakıyor.] Evet. Benim aradığım saat.',
      'ik-yazi': 'Yazıyı Ender yazmış... İyi biri sanırdım.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });
})();
