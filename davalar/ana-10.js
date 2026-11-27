/* Dosya: ana-10 (Karanfil 10, Sahte Defter). Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'ana-10', ana: 10, zorluk: 2,
    no: 'Karanfil 10', tarih: '4 Mayıs 2026',
    baslik: 'Sahte Defter',
    yer: 'Arşiv, bodrum kat, İstanbul',
    brifing: [
      'Kom. Sinan Erol bu sabah 09.10’da nöbetçi amirliğe, savcılığa iletilmek üzere bir karton kutu bıraktı. İçinde Rauf Ateşli’ye ait olduğunu söylediği bir ödeme defteri, Kom. Tahsin Bal adına düzenlenmiş üç tahsilat makbuzu ve bir dilekçe var. Karşılığında korunma istiyor ve “Bal da ağın içinde” diyor. Kutunun bir kısmı gerçek, bir kısmı gerçek olamaz; hangisinin hangisi olduğunu kâğıdın kendisi söyleyecek.',
      'Hayri Kalın kutuyu savcılıktan bodrum kata kendi indirdi; çayınızı masanıza bırakıp kalemleri hizaladı. Kutudaki her yazının hangi makineden çıktığı, hangi elin yazdığı değerlendirilecek. Kriminal laboratuvar bu sabah emniyet binasındaki dört daktilonun karşılaştırma raporunu yetiştirdi; onu okumayı öğrenin. Savcı Ferda Aral.',
      'Sinan Erol ifadesini verdikten sonra serbesttir; korunma kararı verilmemiştir. Bal da çağrıldı. Kutuyu getirenin neyi getirmediğine de bakın.'
    ],
    supheliler: [
      { id: 'sinan-erol', ad: 'Sinan Erol', rol: '48, komiser; kutuyu getiren. Hırsızlık dosyasıyla savcılıkta.' },
      { id: 'bal', ad: 'Tahsin Bal', rol: '64, komiser; görevden uzaklaştırılmış. Makbuzlar onun adına.' },
      { id: 'muzeyyen', ad: 'Müzeyyen Öz', rol: '72, emekli arşiv şefi; Rauf Ateşli’nin eski bir tanıdığı.' },
      { id: 'ana10-sekreter', ad: 'Sevgül Yazgan', rol: '58, Komiserlik odalarının sekreteri; 26 yıllık memur.' }
    ],
    belgeler: [
      {
        id: 'b10-emir', grup: 'Kutu', tur: 'rapor', ad: 'Kutu teslim tutanağı (savcılık)',
        alanlar: [['Tarih', '4 Mayıs 2026, 09.10'], ['Yazan', 'Savcı Ferda Aral'], ['Konu', 'Kom. Sinan Erol’un nöbetçi amirliğe bıraktığı kutu']],
        metin: [
          'Kom. Sinan Erol, 09.10’da nöbetçi amirliğe bıraktığı karton kutunun savcılığa iletilmesini istemiş ve korunma talebinde bulunmuştur. Kutu amirlikten savcılığa aktarılmıştır; talep karara bağlanmamıştır.',
          'Kutunun içinde şunlar vardır: (1) “Rauf Ateşli’nin ödeme defteri” denen, el yazısıyla tutulmuş bir defter; (2) Kom. Tahsin Bal adına düzenlenmiş üç tahsilat makbuzu; (3) Sinan Erol’un dilekçesi.',
          'Sinan Erol’un iddiası: “Bal, gömme ağının içindedir; makbuzlar bunu gösterir.” Belgelerin gerçekliği, yazı ve makine incelemesiyle sınanacaktır.'
        ]
      },
      {
        id: 'b10-dilekce', grup: 'Kutu', tur: 'el', ad: 'Sinan Erol’un dilekçesi', daktilo: true,
        satirlar: [
          { t: 'Cumhuriyet Savcılığına,' },
          { t: 'Ben Kom. Sinan Erol. Sakladığım belgeleri korunma karsılığında teslim ediyorum.' },
          { t: 'Kutuda iki tür belge var: Rauf Atesli’nin ödeme defteri ve üç tahsilat makbuzu.' },
          { t: 'Makbuzlar Kom. Tahsin Bal’ın ağdan pay aldığını gösterir. Bunlar Sube Müdürlüğü’ndeki daktiloda, Bal’ın odasında yazılmıstır.' },
          { t: 'Defter 2008’de bana devredildi; içine dokunmadım. Kendi güvenliğim için bir karar bekliyorum.' },
          { t: 'Sinan Erol' }
        ]
      },
      {
        id: 'b10-makbuz', grup: 'Kutu', tur: 'el', ad: 'Üç tahsilat makbuzu (kutudan)', daktilo: true,
        satirlar: [
          { t: 'TAHSİLAT MAKBUZU (1)' },
          { t: 'Tarih: 12 Mart 2019. Tutar: 120.000 TL.' },
          { t: 'Ödeme nedeni: dosya kapanıs islemleri.' },
          { t: 'Teslim alan: T. Bal.' },
          { t: 'TAHSİLAT MAKBUZU (2)' },
          { t: 'Tarih: 18 Ocak 2021. Tutar: 200.000 TL.' },
          { t: 'Ödeme nedeni: dosya kapanıs islemleri.' },
          { t: 'Teslim alan: T. Bal.' },
          { t: 'TAHSİLAT MAKBUZU (3)' },
          { t: 'Tarih: 9 Haziran 2022. Tutar: 350.000 TL.' },
          { t: 'Ödeme nedeni: dosya kapanıs islemleri.' },
          { t: 'Teslim alan: T. Bal.' }
        ]
      },
      {
        id: 'b10-defter', grup: 'Kutu', tur: 'el', ad: 'Ödeme defteri (kutudan; “R. A.” defteri)',
        satirlar: [
          { t: 'Mavi kapaklı, kareli bir defter; mavi tükenmez kalemle, eğik ve hızlı bir el yazısıyla:' },
          { t: 'Kas. 1989. 1986/0618: 4.000 $. Yarısı T.B., yarısı bende.' },
          { t: 'Haz. 1991. 1988/1231: 5.000 $. T.B. 3.000, ben 2.000.' },
          { t: 'Mar. 1993. 1991/0605: 6.000 $. T.B. 3.500, ben 2.500.' },
          { t: 'Oca. 1994. 1993/1031: 8.000 $. T.B. 4.500, ben 3.500.' },
          { t: 'Mart 1995. T.B. gitti. Payını ben devraldım; kimse bilmez, bilmesin.' },
          { t: 'Eyl. 1999. 1998/0606: 10.000 $. Hepsi bende. M.’ye bir şey vermedim; yalnız kapıyı açık tuttu.' },
          { t: 'Eki. 2001. 1995/0919: 12.000 $. Şub. 2003. 2000/0118: 12.000 $.' },
          { t: 'Eki. 2003. 1992/0217: 15.000 $. Bir çırak yardım etti, payını istemedi.' },
          { t: 'Mar. 2005. 2003/0728: 18.000 $. Oca. 2006. 2005/0321: 20.000 $.' },
          { t: 'Eyl. 2008. Defteri kapatıyorum. Bundan sonrası genç adamın; kâğıt yazılmasın, her şey ağızdan.' }
        ]
      },
      {
        id: 'b10-rapor', grup: 'Daktilo incelemesi', tur: 'tablo', ad: 'Kriminal laboratuvar raporu: emniyet binasındaki dört daktilo',
        aciklama: 'Binada resmî yazı yazılan dört daktilo vardır. Laboratuvar her biriyle aynı numune cümleyi yazdı; kusurlar numunede ve gerçek belgelerde aynen çıkar. Kusurlar bir harfin biçiminden ya da konumundan gelir; her makinenin kendi harf kusuru vardır.',
        sutunlar: ['Daktilo', 'Bulunduğu yer', 'Kusur', 'Numune cümle'],
        satirlar: [
          ['A', 'Şube Müdürlüğü', '“a” harfi satır çizgisinin altına düşer.', 'Pijamalı hasta yağız şoföre çabucak güvendi. [inceleme: tüm “a”lar satırın altında]'],
          ['B', 'Bodrum kat ortak makine (arşiv, evrak ve kalorifer dairesi yazışmaları)', '“ğ” harfinin sapı kırık; “g” gibi basar. “a” harfi hafifçe yukarıdadır.', 'Pijamalı hasta yagız şoföre çabucak güvendi. [inceleme: “a”lar satırın biraz üstünde]'],
          ['C', 'Komiserlik odası, 2. kat', '“ş” harfinin çengeli yok; “s” gibi basar.', 'Pijamalı hasta yağız soföre çabucak güvendi.'],
          ['D', 'Nöbetçi amirlik', '“e” harflerinin içi mürekkeple dolar.', 'Pijamalı hasta yağız şoföre çabucak güvendi. [inceleme: “e”lerin içi dolu]']
        ]
      },
      {
        id: 'b10-yazilar', grup: 'Daktilo incelemesi', tur: 'el', ad: 'Karşılaştırma yazıları: üç resmî belge', daktilo: true,
        satirlar: [
          { t: '[Belge 1] T.C. Emniyet Müdürlüğü, Şube Müdürlüğü. Sayı: 2026/114. Konu: Kutu teslimi. Kom. Sinan Erol’un 4 Mayıs 2026 tarihli teslimi kayda alınmıştır. [inceleme: tüm “a”lar satırın altında]' },
          { t: '[Belge 2] Arşiv Servisi, bodrum kat. Konu: Haftalık sayım çizelgesi. Dogru sayım için raflar yeniden dizilmiştir; çizelge ilgililere dagıtılmıştır. [inceleme: “a”lar satırın biraz üstünde]' },
          { t: '[Belge 3] Nöbetçi Amirlik tutanağı. 4 Mayıs 2026, 09.10: Kom. Sinan Erol, savcılığa teslim edilmek üzere bir karton kutu bırakmıştır. Kutu mühürlenmemiştir. [inceleme: “e”lerin içi dolu]' }
        ]
      },
      {
        id: 'b10-eslestir', grup: 'Daktilo incelemesi', tur: 'bulmaca', tip: 'eslestir', ad: 'Belgeler ve daktilolar',
        aciklama: 'Kutudaki yazılı belgeler ile karşılaştırma yazılarını, onları yazan daktiloyla eşleştir. Her makinenin harf kusuru kendi yazdığı her satırda çıkar; kusuru hangi harfte aradığını laboratuvar raporu söylüyor. Makbuzlarla dilekçe aynı makineden mi, farklı makinelerden mi?',
        solBaslik: 'Belge', sagBaslik: 'Yazıldığı daktilo',
        sol: [
          { id: 'm1', t: 'Tahsilat makbuzu (1), 12 Mart 2019' },
          { id: 'm2', t: 'Tahsilat makbuzu (2), 18 Ocak 2021' },
          { id: 'm3', t: 'Tahsilat makbuzu (3), 9 Haziran 2022' },
          { id: 'dilekce', t: 'Sinan Erol’un dilekçesi' },
          { id: 'sube', t: 'Şube Müdürlüğü yazısı (Belge 1)' },
          { id: 'arsiv', t: 'Arşiv Servisi yazısı (Belge 2)' },
          { id: 'nobet', t: 'Nöbetçi amirlik tutanağı (Belge 3)' }
        ],
        sag: [
          { id: 'A', t: 'A: Şube Müdürlüğü' },
          { id: 'B', t: 'B: Bodrum kat ortak makine' },
          { id: 'C', t: 'C: Komiserlik odası, 2. kat' },
          { id: 'D', t: 'D: Nöbetçi amirlik' }
        ],
        dogru: { m1: 'C', m2: 'C', m3: 'C', dilekce: 'C', sube: 'A', arsiv: 'B', nobet: 'D' },
        acar: ['b10-sonuc'],
        basari: 'Makbuzların üçü de, Sinan Erol’un dilekçesi de aynı makinede, C’de yazılmış: “ş” harfleri “s” basıyor. Şube Müdürlüğü’ndeki A ile yazılmış tek bir satır yok. Laboratuvarın sonuç yazısı dosyaya girdi.'
      },
      {
        id: 'b10-sonuc', grup: 'Daktilo incelemesi', tur: 'rapor', ad: 'Kriminal laboratuvar sonuç yazısı', kilitli: true,
        alanlar: [['Tarih', '4 Mayıs 2026'], ['Hazırlayan', 'Emniyet Kriminal Laboratuvarı, Dr. Ayten Korkmaz'], ['Konu', 'Üç makbuz ve dilekçenin daktilo incelemesi']],
        metin: [
          'Üç tahsilat makbuzu ve Sinan Erol’un dilekçesi aynı daktiloda yazılmıştır: C, Komiserlik odası, 2. kat. Şube Müdürlüğü’ndeki makine (A) ile yazılmış hiçbir belge yoktur.',
          'C daktilosunun şeridi 17 Nisan 2026’da değiştirilmiştir (talep eden: S. Yazgan). Makbuzlardaki mürekkep bu şeritle uyumlu ve tazedir: 2019, 2021 ve 2022 tarihli üç belge olamaz; en erken 17 Nisan 2026’dan sonra yazılmıştır.',
          'C’nin bulunduğu odada üç komiser (Erol, Aksoy, Yücel) ve iki memur çalışır; daktilo sekreter masasındadır, resmî yazılar için kullanılır.'
        ]
      },
      {
        id: 'b10-ornek', grup: 'El yazısı', tur: 'el', ad: 'Rauf Ateşli’nin el yazısı örneği (1999 danışman kartı notu)', kilitli: true,
        satirlar: [
          { t: 'Arşiv danışman kartı başvuru formunun altına, Eylül 1999, mavi tükenmez kalemle:' },
          { t: '“Müzeyyen Hanım’a, kartım için teşekkürler. Haftaya perşembe geleceğim. R. Ateşli”' },
          { t: 'Yazı uzmanı notu: “f” harfinin kuyruğu satırın altına uzar, “t”nin çaprazı sağa taşar. Kutudaki defterin “f” ve “t” harfleri bu biçimle aynıdır; defter aynı elden çıkmıştır.' }
        ]
      },
      {
        id: 'b10-sinan1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Sinan Erol', kisi: 'Sinan',
        satirlar: [
          { k: 'C', id: 'sn1a', t: 'Kutuyu Rauf Ateşli bana 2008’de devretti; içindekilere dokunmadım, bulduğum gibi getirdim.' },
          { k: 'C', id: 'sn1b', t: 'Makbuzlar Şube Müdürlüğü’nde, Bal’ın odasındaki daktiloda yazıldı; bilirkişi de bunu söyler.' },
          { k: 'C', id: 'sn1c', t: 'Korunma istiyorum, çünkü ağın içindekiler beni susturabilir; Rauf Ateşli ölmeden önce beni uyarmıştı.' },
          { k: 'G', t: 'Kravatını düzeltiyor, ellerini kucağında kenetliyor.' }
        ]
      },
      {
        id: 'b10-bal1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Tahsin Bal (1)', kisi: 'Bal',
        satirlar: [
          { k: 'C', id: 'ba1a', t: 'Babamın bu işlerle bir ilgisi yoktu; temiz bir polisti.' },
          { k: 'C', id: 'ba1b', t: 'Bu makbuzları hiç görmedim. Üstünde imza değil, yalnız daktiloyla “T. Bal” yazıyor.' },
          { k: 'C', id: 'ba1c', t: 'Rauf Ateşli ile 2 Mayıs’ta son kez konuştum; ondan sonra bir şey duymadım.' },
          { k: 'G', t: 'Sol elini cebinden çıkarmıyor.' }
        ]
      },
      {
        id: 'b10-bal2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Tahsin Bal (2)', kisi: 'Bal', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ba2a', t: 'Defter doğru. Babamın payı yazılı: 1989’dan 1995’e. Bunu 1987’de, zarfı açtığım gün anladım.' },
          { k: 'C', id: 'ba2b', t: 'Ağda olmadım, bir kuruş almadım. Makbuzlardaki “T. Bal” benim adım ama hiç görmediğim tutarlar.' },
          { k: 'C', id: 'ba2c', t: 'Bunu şimdi söylüyorum çünkü defter yazılı ve yalan söylemek artık babamı korumaz.' }
        ]
      },
      {
        id: 'b10-muz1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Müzeyyen Öz (1)', kisi: 'Müzeyyen',
        satirlar: [
          { k: 'C', id: 'mu1a', t: 'Rauf Bey’in el yazısını tanımam; onunla hiç yazışmadım.' },
          { k: 'C', id: 'mu1b', t: 'Defterdeki yazıya bakıp kimin olduğunu söyleyemem; gözlerim zayıf.' },
          { k: 'C', id: 'mu1c', t: 'Arşivde makine yazısıyla el yazısını ayırt etmek benim işimdi; ama bu kutuyu görmeden fikir yürütemem.' },
          { k: 'G', t: 'Çantasını dizinin üstünde sıkıca tutuyor.' }
        ]
      },
      {
        id: 'b10-muz2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Müzeyyen Öz (2)', kisi: 'Müzeyyen', kilitli: true,
        satirlar: [
          { k: 'C', id: 'mu2a', t: 'Tanıdım. Bu “f”leri, bu “t”leri yıllarca gördüm; defter Rauf Bey’in.' },
          { k: 'C', id: 'mu2b', t: 'Danışman kartı başvurusunun altına bana yazdığı notu hâlâ saklıyorum; o not da aynı elden.' },
          { k: 'C', id: 'mu2c', t: 'Korkmuştum: yazısını tanırsam “defteri nereden biliyorsun” derler diye.' }
        ]
      },
      {
        id: 'b10-sek1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Sevgül Yazgan (1)', kisi: 'Sevgül',
        satirlar: [
          { k: 'C', id: 'se1a', t: 'C daktilosunda son bir yıl makbuz ya da para ile ilgili hiçbir şey yazmadım.' },
          { k: 'C', id: 'se1b', t: 'Odamızda herkes bilgisayar kullanır; daktiloyu yalnız ben, resmî yazılar için kullanırım.' },
          { k: 'C', id: 'se1c', t: 'Komiserlik odasında üç komiser ve iki memur çalışır; ben yirmi altı yıldır sekreterim.' },
          { k: 'G', t: 'Gözlüğünü çıkarıp siliyor.' }
        ]
      },
      {
        id: 'b10-sek2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Sevgül Yazgan (2)', kisi: 'Sevgül', kilitli: true,
        satirlar: [
          { k: 'C', id: 'se2a', t: 'Yazdım. Nisan’da, Sinan Bey “bir seminer için örnek tahsilat makbuzu” dedi; tarihleri, tutarları verdi. Üç tane. Altına “T. Bal” yazdırdı.' },
          { k: 'C', id: 'se2b', t: 'Şablon sandım; “makbuz” kelimesi bile bana tuhaf gelmedi. Kopyasını sakladım.' },
          { k: 'C', id: 'se2c', t: 'Sormadım, çünkü o benim amirim. Savcılığa teslim edilen kutuyu duyunca ne yazdığımı anladım.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'b10-c1', ifade: 'sn1a', kanit: 'b10-makbuz', satir: ['s1', 's5', 's9'], acar: ['b10-ornek'], sonuc: 'Sinan kutuyu 2008’de devraldığını, içine dokunmadığını söylemişti; makbuzların tarihleri 2019, 2021 ve 2022. 2008’de devredilmiş bir kutuda bulunamazlar. Kutudaki defterin gerçekliği için Rauf Ateşli’nin el yazısı örneği istendi.' },
      { id: 'b10-c2', ifade: 'sn1b', kanit: 'b10-sonuc', satir: 'm0', acar: [], sonuc: 'Sinan makbuzların Şube Müdürlüğü’nde, Bal’ın odasındaki daktiloda yazıldığını söylemişti; laboratuvar üç makbuzun da Komiserlik odasındaki C daktilosunda yazıldığını, A ile hiçbir belge yazılmadığını bildirdi.' },
      { id: 'b10-c3', ifade: 'ba1a', kanit: 'b10-defter', satir: ['s1', 's2', 's3', 's4'], acar: ['b10-bal2'], sonuc: 'Bal babasının bu işlerle ilgisi olmadığını söylemişti; defterde 1989’dan 1994’e dört satırda “T.B.” payı yazılı. Bal yeniden ifade verdi.' },
      { id: 'b10-c4', ifade: 'mu1a', kanit: 'b10-ornek', satir: 's1', acar: ['b10-muz2'], sonuc: 'Müzeyyen Rauf Ateşli’nin el yazısını tanımadığını, onunla hiç yazışmadığını söylemişti; 1999 danışman kartı başvurusunun altında Rauf’un ona yazdığı not var. Müzeyyen yeniden ifade verdi.' },
      { id: 'b10-c5', ifade: 'se1a', kanit: 'b10-sonuc', satir: ['m0', 'm1'], acar: ['b10-sek2'], sonuc: 'Sevgül C daktilosunda son bir yıl makbuz yazmadığını söylemişti; üç makbuz C’de, 17 Nisan 2026’daki yeni şeritle yazılmış. Sevgül yeniden ifade verdi.' }
    ],
    rapor: {
      sorular: [
        {
          id: 'sahte', soru: 'Kutudaki belgelerden hangileri sahte?',
          secenekler: [
            { id: 'makbuz', t: 'Yalnız üç tahsilat makbuzu; Rauf Ateşli’nin defteri gerçek.' },
            { id: 'ikisi', t: 'Makbuzların hepsi ve defter; ikisi de sonradan hazırlanmış.' },
            { id: 'defter', t: 'Yalnız defter sahte; makbuzlar gerçek ve Bal’a ait.' },
            { id: 'hicbiri', t: 'Hiçbiri sahte değil; makbuzlar da defter de Bal’ı kapsıyor.' }
          ],
          dogru: 'makbuz',
          ret: 'Savcı: “Makbuzların tarihleri ile kutunun devir yılını yan yana koyun. Defterde Bal adına tek satır var mı?”'
        },
        {
          id: 'daktilo', soru: 'Sahte makbuzlar hangi daktiloda yazıldı?',
          secenekler: [
            { id: 'C', t: 'C: Komiserlik odasının daktilosu (“ş” harfini “s” basıyor).' },
            { id: 'A', t: 'A: Şube Müdürlüğü’nün daktilosu (“a” harfi satırın altında).' },
            { id: 'B', t: 'B: Bodrum kat ortak daktilo (“ğ” harfini “g” basıyor).' },
            { id: 'D', t: 'D: Nöbetçi amirliğin daktilosu (“e” harflerinin içi dolu).' }
          ],
          dogru: 'C',
          ret: 'Savcı: “Makbuzlardaki “kapanış” ve “işlemleri” kelimelerine, laboratuvarın dört numune cümlesine bakın. Hangi harf yanlış basıyor?”'
        },
        {
          id: 'defter', soru: 'Kutudaki gerçek ödeme defteri kimin?',
          secenekler: [
            { id: 'rauf', t: 'Rauf Ateşli’nin; el yazısı 1999 tarihli başvuru notuyla aynı elden.' },
            { id: 'turgut', t: 'Turgut Bal’ın; paylar onun adına yazılmış ve defter ona ait.' },
            { id: 'tahsin', t: 'Tahsin Bal’ın; babasının payını devralıp kaydetmiş.' },
            { id: 'sinan', t: 'Sinan Erol’un; Rauf’tan kalan hesabı kendisi tutmuş.' }
          ],
          dogru: 'rauf',
          ret: 'Savcı: “Defterin “f” ve “t” harfleri kimin el yazısıyla uyuşuyor? Defterde “bende” diyen kim?”'
        },
        {
          id: 'neden', soru: 'Sinan Erol kutuyu neden getirdi?',
          secenekler: [
            { id: 'bal', t: 'Kendi payını gölgelemek ve korunma karşılığında Bal’ı hedefe koymak için.' },
            { id: 'soz', t: 'Rauf Ateşli ölmeden önce ondan aldığı sözü tutmak için.' },
            { id: 'dogru', t: 'Bal’ın gerçekten ağda olduğunu belgelerle ortaya çıkarmak için.' },
            { id: 'yardim', t: 'Savcılığın gömücü ağını çözmesine gönüllü olarak yardım etmek için.' }
          ],
          dogru: 'bal',
          ret: 'Savcı: “Makbuzları yazdıran kim, kutuyu getiren kim, karşılığında ne istiyor? Üçünü birleştirin.”'
        }
      ],
      kanit: {
        anahtar: ['b10-sonuc', 'b10-ornek', 'b10-sek2', 'b10-bal2', 'b10-muz2', 'b10-makbuz', 'b10-defter', 'b10-rapor', 'b10-dilekce'],
        agirlar: ['b10-sonuc', 'b10-ornek', 'b10-sek2', 'b10-bal2', 'b10-makbuz', 'b10-defter'],
        agir: 2
      },
      ekSorular: [
        {
          soru: 'Rauf Ateşli’nin defterinde Turgut Bal’ın payı hangi tarihten sonra yazılmıyor?',
          secenekler: [
            { id: 'mart95', t: 'Mart 1995’ten sonra; Turgut Bal o ay ölmüştü.' },
            { id: 'a2005', t: '2005’ten sonra; o yıl Bal terfi aldı.' },
            { id: 'a1989', t: '1989’dan sonra; defter o yıl başladı.' },
            { id: 'hic', t: 'Hiçbir tarihten sonra; payı bütün yıllarda yazılı.' }
          ],
          dogru: 'mart95'
        },
        {
          soru: 'Sevgül Yazgan makbuzları neden yazdı?',
          secenekler: [
            { id: 'seminer', t: 'Sinan Erol’un “seminer için örnek” dediğine inandı, amiri olduğu için sormadı.' },
            { id: 'para', t: 'Sinan Erol ona karşılığında para verdi.' },
            { id: 'bal', t: 'Bal’a zarar vermek istedi.' },
            { id: 'bilmez', t: 'Makbuzları yazdığını hiç hatırlamıyor.' }
          ],
          dogru: 'seminer'
        },
        {
          soru: 'Makbuzların yazıldığı C daktilosunun şeridi ne zaman değişmişti ve bu neyi gösteriyor?',
          secenekler: [
            { id: 'nisan', t: '17 Nisan 2026’da; makbuzlar 2019-2022 tarihli görünse de bu tarihten sonra yazılmış.' },
            { id: 'hepsi', t: '2008’de; makbuzlar devir sırasında kutuya konmuş, tarihleri doğru.' },
            { id: 'sube', t: '2021’de; makbuzlar Şube Müdürlüğü’nden C’ye taşınmış gerçek evrak.' },
            { id: 'hic', t: 'Hiç değişmemiş; şerit izi makbuzların yaşını belirlemeye yetmez.' }
          ],
          dogru: 'nisan'
        }
      ]
    },
    itiraf: [
      'Dosya 4 Mayıs’ta kapandı: Sinan Erol’un getirdiği kutunun yarısı sahteydi. Üç tahsilat makbuzu 2019, 2021 ve 2022 tarihli görünüyordu ama Komiserlik odasındaki C daktilosunda, 17 Nisan 2026’da takılan yeni şeritle yazılmıştı. Sinan Erol’un dilekçesi de aynı makinedeydi; “Şube Müdürlüğü’ndeki daktilo” sözü yalandı.',
      'Makbuzları Sevgül Yazgan (58) “seminer için örnek” diye yazmıştı; amiri Sinan Erol isim ve tutarları vermiş, altına “T. Bal” yazdırmıştı. Gerçek olan, Rauf Ateşli’nin 1989’dan 2008’e tuttuğu ödeme defteriydi: Müzeyyen Öz (72), yazıyı tanıyıp kendisine yazılmış 1999 tarihli bir notla doğruladı.',
      'Defterde 1989-1994 arası “T.B.” payı yazılı: Turgut Bal. Mart 1995’ten sonra T.B. yok; Rauf “payını ben devraldım” diyor. Tahsin Bal (64) babasının payını görünce susmayı bıraktı: “Defter doğru. Ben ağda olmadım, bir kuruş almadım.” 2009-2022 arası için defterde tek satır yok; ağı o yıllarda kim yürüttüyse defter ondan sonrasını tutmuyor.',
      'Savcı Aral, Sinan Erol’un korunma talebini reddetti. Çıkarken Sinan, kapıda durup yalnız sana baktı: “Sana bu dosyaları kim seçti, hiç sordun mu?” Ertesi sabah evinde değildi; arabası Ataşehir’deki sitesinin önünde duruyordu, telefonu kapalıydı.',
      'Akşam masanda daktiloyla yazılmış bir kâğıt vardı: “Sahteyi dogrudan ayırdın. Herkes yalan söylerken kendini yazıyor, biliyor muydun?”'
    ]
  });

  // ---- sorgu profilleri ----
  var B10 = {
    kutu: ['kutu', 'karton', 'getirdin', 'teslim', 'devret', 'devir', '2008'],
    makbuz: ['makbuz', 'tahsilat', 'bal adina', 'pay', 'odeme', 'tutar', 'imza'],
    defter: ['defter', 'rauf', 'atesli', 'dolar', 'pay', 'kayit', 'el yazi'],
    daktilo: ['daktilo', 'makine', 'harf', 'kusur', 'sube mudur', 'komiserlik', 'serit', 'yazi makine', 'laboratuvar', 'bilirkisi'],
    korunma: ['korunma', 'koruma', 'susturur', 'tehdit', 'ag', 'gomme', 'gomucu'],
    bal: ['bal', 'tahsin', 'amir', 'komiser bal'],
    turgut: ['turgut', 'babam', 'baba', 'sube mudur v'],
    muz: ['muzeyyen', 'arsiv sefi'],
    sinan: ['sinan', 'erol', 'komiser sinan'],
    sevgul: ['sevgul', 'yazgan', 'sekreter'],
    rauf: ['rauf', 'atesli', 'huzurevi', 'oldu', 'olum'],
    savci: ['savci', 'aral', 'sorgu', 'ifade'],
    hayri: ['hayri', 'cay', 'memur'],
    yazi: ['el yazi', 'yazi', 'f harf', 't harf', 'not', '1999', 'danisman karti']
  };
  var B10_KONU = 'kutu, makbuzlar, defter, daktilo kusurları, el yazısı, korunma';
  var SERBEST10 = ['Bunu bilmiyorum.', 'O konuda söyleyeceğim bir şey yok.', 'Anlamadım. Başka türlü sorar mısınız?'];

  S.ornekEkle('ana-10', {
    _: [
      { baslik: 'Kutu', sorular: ['Kutu kimin?', 'İçindeki belgeler ne zaman hazırlanmış olabilir?', { q: 'Makbuzların tarihleri kutunun devir yılıyla tutuyor mu?', gerek: { belge: 'b10-makbuz' } }] },
      { baslik: 'Daktilolar', sorular: ['Bu binada kaç daktilo var?', 'Bir daktilonun kusuru nasıl okunur?', { q: 'Makbuzlardaki hangi harf yanlış basıyor?', gerek: { belge: 'b10-rapor' } }] }
    ],
    'sinan-erol': [{ baslik: 'Sinan', sorular: ['Kutuyu Rauf’tan ne zaman aldın?', 'Bal’la neden bir derdin var?', { q: 'Dilekçeni hangi makinede yazdın?', gerek: { belge: 'b10-dilekce' } }] }],
    bal: [{ baslik: 'Bal', sorular: ['Makbuzlardaki “T. Bal” sen misin?', 'Babanın adı geçiyor; ne diyorsun?', { q: 'Defterdeki T.B. payları kimin?', gerek: { belge: 'b10-defter' } }] }],
    muzeyyen: [{ baslik: 'Müzeyyen', sorular: ['Rauf Bey’in yazısını görür müydün?', 'Danışman kartı başvurusunu hatırlıyor musun?', { q: 'Bu not kimin elinden?', gerek: { belge: 'b10-ornek' } }] }],
    'ana10-sekreter': [{ baslik: 'Sevgül', sorular: ['C daktilosunu kimler kullanır?', 'Nisan’da şerit neden değişti?', { q: 'Bu makbuzları sen mi yazdın?', gerek: { belge: 'b10-sonuc' } }] }]
  });

  S.ekle('ana-10/sinan-erol', {
    ad: 'Sinan', konuAdlari: B10_KONU, serbest: SERBEST10,
    agirlar: ['b10-sonuc', 'b10-makbuz', 'b10-sek2', 'b10-defter', 'b10-dilekce'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Sinan Erol. Kırk sekiz yaşında bir komiserim; savcılıkta tanık ve sanık arasında bir yerdeyim.' },
      { id: 'aksam', k: k(K.aksam, ['bu sabah', 'bugun', 'kutuyu nereden', 'nerede buldun']), c: 'Bu sabah dokuza kadar evdeydim; kutuyu nöbetçi amirliğe bıraktım, sonra savcılığa çıktım. Kimseyle konuşmadım.' },
      {
        id: 'devir', w: 2, k: B10.kutu, ifade: function (x) { return (x.goster('b10-makbuz') || x.celiski('b10-c1')) ? null : { id: 'sn1a', t: 'Kutuyu Rauf Ateşli bana 2008’de devretti; içindekilere dokunmadım.' }; },
        c: function (x) {
          if (x.goster('b10-makbuz') || x.celiski('b10-c1')) return 'Kutu 2008’de devredilmişti, doğru. Makbuzları... sonradan eklendi, bir ek yapmak gerekti. Ben ekledim demiyorum, ama kutunun bir yeri olsun diye. [Gözlem: Kravatını gevşetiyor.]';
          return 'Kutuyu Rauf Bey bana 2008’de devretti; içindekilere dokunmadım, bulduğum gibi getirdim.';
        }
      },
      {
        id: 'daktilo', w: 2, k: B10.daktilo, ifade: function (x) { return (x.goster('b10-sonuc') || x.celiski('b10-c2')) ? null : { id: 'sn1b', t: 'Makbuzlar Şube Müdürlüğü’nde, Bal’ın odasındaki daktiloda yazıldı.' }; },
        c: function (x) {
          if (x.goster('b10-sonuc') || x.celiski('b10-c2')) return 'C benim katımdaki makine, evet. Aynı kat, aynı koridor; herkesin giriş çıkışı olur. Makineyi benim yazdığımı söyleyemezsiniz. [Gözlem: Gözlerini kaçırıyor.]';
          return 'Makbuzlar Şube Müdürlüğü’nde, Bal’ın odasındaki daktiloda yazıldı. Bilirkişi de bunu söyler.';
        }
      },
      { id: 'dilekce', w: 1.6, k: ['dilekce', 'dilekcen', 'metnin', 'yazdigin'], c: function (x) { return x.goster('b10-dilekce') ? 'Dilekçeyi odamda yazdım; makine odamızdaki. Dilekçe de bir kâğıt, makbuz da; ikisini ayırmak için bilirkişi gerek.' : 'Dilekçemi savcılığa verdim; metni orada.'; } },
      { id: 'makbuz', w: 1.6, k: B10.makbuz, c: function (x) { return x.goster('b10-sonuc') ? 'Makbuzlar yeni şeritle yazılmış, diyorlar. Bunu bana söylemeyin; ben yalnız gelen belgeyi aktardım.' : 'Üç makbuz, Bal’ın ağdan aldığını gösterir. Kimin yazdığını sormayın, yaptığıma dair bir şey yok.'; } },
      { id: 'defter', w: 1.6, k: B10.defter, c: function (x) { return (x.goster('b10-ornek') || x.goster('b10-defter')) ? 'Defter Rauf Bey’in; yazısı belli. 1989’dan 2008’e her şey yazılı. Son sayfaya bakmadım derim, kimse inanmaz.' : 'Rauf Bey’in defteri; 2008’de bana verdi.'; } },
      { id: 'korunma', w: 1.4, k: B10.korunma, ifade: { id: 'sn1c', t: 'Korunma istiyorum; Rauf Ateşli ölmeden önce beni uyarmıştı.' }, c: 'Korunma istiyorum, çünkü ağın içindekiler beni susturabilir. Rauf Bey ölmeden önce beni uyarmıştı. Gazete “üçüncü Karanfil” diyor; ben dördüncü olmak istemem.' },
      { id: 'bal', w: 1.4, k: B10.bal, c: function (x) { return x.celiski('b10-c2') ? 'Bal’a bir şey yapmak istemedim. Ama Komiser kızgın, birim kapanıyor, herkes benim üzerime geliyor; birini göstermem gerekti.' : 'Bal ağdadır. Babası kurdu, o devam ettirdi.'; } },
      { id: 'turgut', k: B10.turgut, c: 'Turgut Bal ağın ilk kuruculuğuydu; defterde yazılı. Oğul da sahip çıktı derlerse inanırım.' },
      { id: 'rauf', k: B10.rauf, c: 'Rauf Bey iki gün önce huzurevinde öldürüldü. Hayatta kalan eski gömücü benim; bu yüzden korunma istiyorum.' },
      { id: 'sevgul', w: 1.4, k: B10.sevgul, c: function (x) { return (x.goster('b10-sonuc') || x.celiski('b10-c5')) ? 'Sevgül Hanım yazıları yazar. Makbuzu ona yazdırdığımı söylerse, seminerdi.' : 'Sevgül Hanım odamızın sekreteri; çok iyi bir kadın.'; } },
      { id: 'muz', w: 1.4, k: B10.muz, c: 'Müzeyyen Hanım Rauf Bey’in yazısını tanır diye düşündüm; yanılmışım.' },
      { id: 'hayri', w: 1.4, k: B10.hayri, c: function (x) { return x.agir() >= 2 ? 'Hayri Efendi... [Gözlem: Durup bir süre susuyor.] Arşivin sessiz adamıdır. Her sabah beni selamlar. Çayımı soğuk içerim, bilir.' : 'Hayri Efendi çayı iyi demler.'; } },
      { id: 'savci', k: B10.savci, c: 'Savcı Hanım korunma kararı vermedi; kararın çıkmasını bekliyorum.' },
      { id: 'yazi', k: B10.yazi, c: 'Rauf Bey’in yazısını tanırım; tanıdığım için kutuyu getirdim.' },
      { id: 'ag', k: ['ag', 'gomucu', 'gomme', 'rusvet', 'para'], c: function (x) { return x.agir() >= 3 ? 'Ben ağı devraldım, Rauf Bey bana “kâğıt yazılmasın” dedi. Devraldığım şey bir düzen. Kimin ne aldığı bende yazılı değil, ağızdan.' : 'Ağ, ağ. Herkes bir ağdan söz ediyor.'; } },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Beni korumazsanız bir sonraki ben olurum; Rauf Bey’i kim bitirdiyse beni de bulur.' },
      {
        id: 'katil', k: k(K.katil, ['sen mi yazdin', 'sen mi uydurdun', 'sen mi hazirladin', 'sahte']), c: function (x) {
          return itiraf(x, 3, [
            'Makbuzları ben yazmadım. Ama ben yazdırmadım demiyorum. [Gözlem: Boğazını temizliyor.]',
            'Bir seminer için bir örnek isteyen bir komiser olabilir. Ben adını koymam. [Gözlem: Gözlerini kaçırıyor.]',
            'Konuşmam bitti. Korunma kararı çıkmadan bir kelime daha etmem. [Gözlem: Ayağa kalkıyor.]'
          ], 'Beni mi suçluyorsunuz? Kanıt getirin.');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Makbuzların sonradan eklendiğini saklamıştım. Başka bir şey saklamadım.' : 'Yalan söylemiyorum.'; } }
    ],
    devam: { aksam: true, devir: true, daktilo: true, katil: true },
    belge: {
      'b10-makbuz': 'Makbuzlar. [Gözlem: Tarihlere bakıp kâğıdı yavaşça bırakıyor.] Tarihleri benim yazım değil.',
      'b10-sonuc': 'Laboratuvar sonucu. [Gözlem: Kravatını düzeltiyor, saatine bakıyor.] C bizim kat; bütün kat C’yi kullanır.',
      'b10-dilekce': 'Dilekçem. Kendi yazım.',
      'b10-defter': 'Rauf Bey’in defteri. Bu bölüm bana ait değil.',
      'b10-sek2': 'Sevgül Hanım yanılıyor olabilir. [Gözlem: Gözlerini tavana dikiyor.]',
      'b10-rapor': 'Dört daktilo. Çocuk oyuncağı.',
      _: 'Bunun bana bir faydası yok.'
    }
  });

  S.ekle('ana-10/bal', {
    ad: 'Bal', konuAdlari: B10_KONU, serbest: ['Bunu açıklamayacağım.', 'Sorunu düzgün sor.', 'Anlamadım. Kısa ve net.'],
    agirlar: ['b10-defter', 'b10-sonuc', 'b10-bal2', 'b10-sek2'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Tahsin Bal. Altmış dört yaşında, görevden uzaklaştırılmış bir komiser.' },
      { id: 'aksam', k: k(K.aksam, ['bu sabah', 'bugun', 'iki mayis', '2 mayis']), ifade: { id: 'ba1c', t: 'Rauf Ateşli ile 2 Mayıs’ta son kez konuştum; ondan sonra bir şey duymadım.' }, c: 'Rauf Ateşli ile 2 Mayıs’ta son kez konuştum; ondan sonra bir şey duymadım. Bu sabah beni çağırdılar, buradayım.' },
      {
        id: 'turgut', w: 2, k: B10.turgut, ifade: function (x) { return (x.goster('b10-defter') || x.celiski('b10-c3')) ? null : { id: 'ba1a', t: 'Babamın bu işlerle bir ilgisi yoktu; temiz bir polisti.' }; },
        c: function (x) {
          if (x.goster('b10-defter') || x.celiski('b10-c3')) return 'Defterde babamın payı yazılı. Bunu 1987’den beri biliyordum; sorulmadıkça söylemedim. [Gözlem: Sol elini cebinden çıkarıp yanık izine bakıyor.]';
          return 'Babamın bu işlerle bir ilgisi yoktu. Temiz bir polisti.';
        }
      },
      { id: 'makbuz', w: 1.6, k: B10.makbuz, ifade: { id: 'ba1b', t: 'Bu makbuzları hiç görmedim; üstünde imza değil, yalnız daktiloyla “T. Bal” yazıyor.' }, c: function (x) { return x.goster('b10-makbuz') ? 'Hiç görmediğim tutarlar; üstünde imza da yok, yalnız daktiloyla “T. Bal” yazılmış. Ben imza atarım.' : 'Bu makbuzları hiç görmedim.'; } },
      { id: 'defter', w: 1.6, k: B10.defter, c: function (x) { return x.goster('b10-ornek') ? 'Defter doğru. Yazı Rauf’un; babamın yazısını bilirim, bu o değil.' : x.goster('b10-defter') ? 'Defterdeki paylar doğru görünüyor; yazı bana tanıdık gelmiyor. Kimin elinden çıktığını uzman söylesin.' : 'Rauf’un defterini görmedim.'; } },
      { id: 'daktilo', w: 1.6, k: B10.daktilo, c: function (x) { return x.goster('b10-sonuc') ? 'C, Komiserlik odasındaki makine; benim odamdaki makine A. Sinan’ın odası C’nin yanında. Bu bir tesadüf değil.' : 'Daktilolar... odamdaki makineyi bilirim; resmî yazı yazdırırdım.'; } },
      { id: 'sinan', w: 1.4, k: B10.sinan, c: function (x) { return x.celiski('b10-c2') ? 'Sinan beni feda etmek istedi; ama bunu bir kutuyla yapabileceğini sanması şaşırtıcı.' : 'Sinan altı yıldır yanımda. Kutuyu bu sabah getirdiğini duydum.'; } },
      { id: 'sevgul', w: 1.4, k: B10.sevgul, c: 'Sevgül Hanım bizim sekreter. Yirmi altı yıldır aynı masada; bir yazıyı yanlış yazdığını görmedim.' },
      { id: 'rauf', k: B10.rauf, c: 'İki gün önce Rauf’u gördüm; “bana bir şey sorma” dedi. Şimdi ölü. Dosyayı bekliyorum.' },
      { id: 'muz', k: B10.muz, c: 'Müzeyyen Hanım Rauf’un yazısını bilir mi? Bilirdi; yıllarca onunla çalıştı.' },
      { id: 'hayri', k: B10.hayri, c: 'Hayri bu sabah kutuyu bodrum kata indirdi; çayımı da getirdi, bardağın dibinde bir karanfil tanesi vardı. Nedense bu sefer ilk kez dikkatimi çekti.' },
      { id: 'savci', k: B10.savci, c: 'Savcı Aral iyi bir hukukçu. Ona ilk günden “babamı sormayın” demedim; o sormadı.' },
      { id: 'korunma', k: B10.korunma, c: 'Korunma mı? Sinan’ı korumak bana düşmez. Ama bir tanığın ölmesini de istemem.' },
      { id: 'kutu', k: B10.kutu, c: 'Kutu Sinan’ın. İçinden bir kısmı Rauf’un, bir kısmı benim aleyhime hazırlanmış.' },
      { id: 'el', k: ['sol el', 'cep', 'yanik', 'elin'], c: 'Sol elimdeki yanık otuz iki yıllık. Cebimde tutarım; alışkanlık.' },
      { id: 'birim', k: ['birim', 'inceleme', 'eylul', 'kurdun'], c: 'Birimi Eylül’de kurdum; bu yüzden kutu geldi. Bir bakıma birim bunu çıkardı.' },
      { id: 'nur', k: ['nur', 'sezer', 'gazeteci', 'faili'], c: 'Nur Sezer’in defteri ve stüdyosu bu dosyanın dışında.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Sahteyi hazırlayan, makinesi ve mürekkebi olan. Kimin makinesi, kimin mürekkebi: laboratuvar söylesin.' },
      {
        id: 'katil', k: k(K.katil, ['sen mi aldin', 'sen mi yazdin', 'rusvet aldin mi', 'itiraf']), c: function (x) {
          return itiraf(x, 3, [
            'Ağda olmadım, makbuzlar sahte. Bunu ispatlamak benim değil, sizin işiniz. [Gözlem: Sol elini cebine sokuyor.]',
            'Babamın hatalarını bilmek, ağda olmak değildir. Bilip susmak başka bir suç; ona razıyım. [Gözlem: Başını eğiyor.]',
            'Defter yazılı, babam öldü, ben burada. Sorunuz bitti mi? [Gözlem: Gözlerini kapatıyor.]'
          ], 'Beni mi suçluyorsun? Kâğıtlarla gel.');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Babamın bu işlerle ilgisi olmadığını söylemiştim; yalandı. Başka bir şey söylemedim.' : 'Yalan söylemem.'; } }
    ],
    devam: { aksam: true, turgut: true, makbuz: true, katil: true },
    belge: {
      'b10-defter': 'Defter. [Gözlem: Sol elini cebinden çıkarıyor, kâğıdı elinin üstünde tutuyor.] Babamın payı yazılı. Doğru.',
      'b10-makbuz': 'Makbuzlar. İmza yok. Bir “T. Bal” yazılmış, daktiloyla.',
      'b10-sonuc': 'Makine C. Bu kutu benim katımdan çıkmamış.',
      'b10-bal2': 'Benim sözlerim.',
      'b10-sek2': 'Sevgül Hanım’a haksızlık edildi. O yalnız yazdı.',
      'b10-rapor': 'Daktilolar. Bunu iyi okuyun.',
      _: 'Bu belgeye bir şey diyemem.'
    }
  });

  S.ekle('ana-10/muzeyyen', {
    ad: 'Müzeyyen', konuAdlari: B10_KONU, serbest: SERBEST10,
    agirlar: ['b10-ornek', 'b10-muz2', 'b10-defter', 'b10-sonuc'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Müzeyyen Öz. Yetmiş iki yaşındayım. 1976’dan 2012’ye arşivde çalıştım; şimdi gönüllüyüm.' },
      { id: 'aksam', k: k(K.aksam, ['bu sabah', 'bugun', 'kutuyu gordun']), c: 'Bu sabah dokuzda geldim, Hayri çayı hazırlamıştı. Kutuyu gördüm; kapağı açık değildi.' },
      {
        id: 'yazi', w: 2, k: k(B10.yazi, ['el yazisini', 'yazisini tanir', 'yazisini gor']), ifade: function (x) { return (x.goster('b10-ornek') || x.celiski('b10-c4')) ? null : { id: 'mu1a', t: 'Rauf Bey’in el yazısını tanımam; onunla hiç yazışmadım.' }; },
        c: function (x) {
          if (x.goster('b10-ornek') || x.celiski('b10-c4')) return 'Tanırım. Bu “f”in kuyruğunu bilirim; kartı için yazdığı notu hâlâ saklıyorum. Defter onun. [Gözlem: Gözlüğünü takıp kâğıda eğiliyor.]';
          return 'Rauf Bey’in el yazısını tanımam. Onunla hiç yazışmadım.';
        }
      },
      { id: 'defter', w: 1.6, k: B10.defter, c: function (x) { return (x.goster('b10-defter') || x.celiski('b10-c4')) ? 'Defter Rauf Bey’in. İçinde benim adım var: “M.’ye bir şey vermedim; yalnız kapıyı açık tuttu.” Doğru: almadım.' : 'Bir ödeme defteri mi? Görmedim.'; } },
      { id: 'not', w: 1.6, k: ['not', '1999', 'danisman karti', 'kart basvuru', 'tesekkur', 'perşembe', 'persembe'], c: function (x) { return (x.goster('b10-ornek') || x.celiski('b10-c4')) ? 'Eylül 1999’da kartın başvuru formunun altına yazmıştı: “Müzeyyen Hanım’a, kartım için teşekkürler.” Hâlâ bende, bir zarfın içinde.' : 'Bir not mu? Çok eski kâğıtlarım var.'; } },
      { id: 'korku', w: 1.6, k: ['korku', 'sustun', 'sakla', 'neden sakla', 'tanimadim', 'neden soylemedin'], c: function (x) { return (x.goster('b10-muz2') || x.celiski('b10-c4')) ? 'Yazısını tanırsam “defteri nereden biliyorsun” derler diye korktum. Bu yaşta insan dört duvardan korkar. [Gözlem: Gözleri dolu.]' : 'Neyden korkacağım?'; } },
      { id: 'daktilo', w: 1.4, k: B10.daktilo, c: function (x) { return x.goster('b10-rapor') ? 'Arşivdeki makine B. “ğ”si bozuktur, “a”sı da biraz yukarıdadır. Otuz yıldır aynı; Şakir Usta ayarlamıştı, düzelmedi.' : 'Arşivin bir daktilosu var; yirmi yıldır aynı, bozuktur.'; } },
      { id: 'makbuz', k: B10.makbuz, c: function (x) { return x.goster('b10-sonuc') ? 'Makbuzlar Komiserlik odasında yazılmış. Orası bizim daktilo değil; sormayın, ben oraya çıkmam.' : 'Makbuz mu? Arşivde makbuz tutulmaz; hepsi zimmet kartıdır.'; } },
      { id: 'rauf', k: B10.rauf, c: 'Rauf Bey iki gün önce öldü, duydum. Allah rahmet eylesin. Kötü bir adamdı, ama kimseyi bilerek öldürtmedi.' },
      { id: 'bal', w: 1.4, k: B10.bal, c: 'Bal Bey’in adı geçiyormuş kutuda. Hiç inanmadım; makbuzlar her yerden okunur.' },
      { id: 'turgut', k: B10.turgut, c: 'Turgut Bey’in payı o defterde yazılı olsa da, oğlunun adı yok. Bunu bilirim.' },
      { id: 'sinan', w: 1.4, k: B10.sinan, c: 'Sinan Bey o yıllarda Rauf Bey’in yanında evrak taşırdı. Kutuyu o getirdiyse, her şeyi bilir.' },
      { id: 'sevgul', k: B10.sevgul, c: 'Sevgül Hanım komiserlik odasının sekreteri; sessiz, titiz.' },
      { id: 'hayri', w: 1.4, k: B10.hayri, c: 'Hayri bu sabah kutuyu iki eliyle indirdi, bana “dikkat Müzeyyen Hanım, eski kâğıt” dedi. Bu çocuk kâğıt taşırken bile nazik.' },
      { id: 'savci', k: B10.savci, c: 'Savcı Hanım beni yine çağırdı. Her çağrılışta biraz daha ihtiyarlıyorum.' },
      { id: 'ag', k: B10.korunma, c: 'Ağ ile benim bir işim olmadı; gözümü yumdum, bu bir suçtur. Bunu zaten söyledim.' },
      { id: 'serit', k: ['serit', 'nisan', 'degisti', 'nisanda'], c: 'Şerit mi? Bodrumdaki makinenin şeridini Ocak’ta değiştirdik.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Sahteyi hazırlayan makineyi ve mürekkebi bilir. Mürekkep yaşlanır, kâğıt yalan söylemez.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Bu kutu bana yabancı.' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Yazıyı tanıdığımı saklamıştım. Başka bir şey saklamadım.' : 'Doğruyu söylüyorum.'; } }
    ],
    devam: { aksam: true, yazi: true, defter: true },
    belge: {
      'b10-ornek': 'Rauf Bey’in notu... [Gözlem: Kâğıdı iki eliyle tutuyor.] Benim kâğıdım.',
      'b10-defter': 'Defter. [Gözlem: Parmağını satırlarda gezdiriyor.] Rauf Bey’in yazısı.',
      'b10-muz2': 'Benim sözlerim.',
      'b10-rapor': 'Dört daktilo. B bodrum katın makinesi; yıllardır aynı.',
      'b10-sonuc': 'C komiserlik odasında. Bizimle ilgisi yok.',
      _: 'Bu belgeye bir şey diyemem.'
    }
  });

  S.ekle('ana-10/ana10-sekreter', {
    ad: 'Sevgül', konuAdlari: B10_KONU, serbest: ['Bilmiyorum Komiserim.', 'Hatırlamıyorum.', 'Anlamadım, bir daha söyler misiniz?'],
    agirlar: ['b10-sonuc', 'b10-makbuz', 'b10-sek2', 'b10-rapor'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Sevgül Yazgan. Elli sekiz yaşındayım. Komiserlik odasının sekreteriyim; yirmi altı yıldır buradayım.' },
      { id: 'aksam', k: k(K.aksam, ['bu sabah', 'bugun', 'nisanda']), c: 'Bu sabah sekizde geldim; odada üç komiser, iki memur vardı. Sinan Bey bugün yoktu.' },
      {
        id: 'makbuz', w: 2, k: B10.makbuz, ifade: function (x) { return (x.goster('b10-sonuc') || x.celiski('b10-c5')) ? null : { id: 'se1a', t: 'C daktilosunda son bir yıl makbuz ya da para ile ilgili hiçbir şey yazmadım.' }; },
        c: function (x) {
          if (x.goster('b10-sonuc') || x.celiski('b10-c5')) return 'Yazdım. Nisan’da, Sinan Bey “bir seminer için örnek” dedi; üç makbuz. Şablon sandım. [Gözlem: Gözlüğünü çıkarıp siliyor.]';
          return 'C daktilosunda son bir yıl makbuz ya da para ile ilgili hiçbir şey yazmadım.';
        }
      },
      { id: 'daktilo', w: 1.6, k: B10.daktilo, ifade: { id: 'se1b', t: 'Odamızda herkes bilgisayar kullanır; daktiloyu yalnız ben, resmî yazılar için kullanırım.' }, c: 'Odamızda herkes bilgisayar kullanır. Daktiloyu yalnız ben, resmî yazılar için kullanırım. “ş” harfi bozuk; bunu yıllardır herkes bilir.' },
      { id: 'serit', w: 1.6, k: ['serit', 'nisan', '17 nisan', 'degisti', 'ne zaman'], c: function (x) { return x.goster('b10-sonuc') ? 'Şeridi 17 Nisan’da değiştirdim; yeni geldi. Üç makbuzu ondan sonraki günlerde, o yeni şeritle yazdım.' : 'Şerit zaman zaman değişir, ben isterim.'; } },
      { id: 'sinan', w: 1.6, k: B10.sinan, c: function (x) { return (x.goster('b10-sek2') || x.celiski('b10-c5')) ? 'Sinan Bey benim amirim. “Seminer” dedi; bana güveniyordu, ben ona. Şimdi ne diyeceğimi bilmiyorum. [Gözlem: Elleri titriyor.]' : 'Sinan Bey benim amirim; bana hep nazik davranır.'; } },
      { id: 'tarih', w: 1.6, k: ['tarih', '2019', '2021', '2022', 'eski tarih', 'neden eski', 'bu tarihler'], c: function (x) { return (x.goster('b10-sek2') || x.celiski('b10-c5')) ? 'Tarihleri o verdi; “örnek olsun, eski tarih yazın” dedi. Şimdi anlıyorum, tarihler eski diye yazdırılmış.' : 'Hangi tarihler?'; } },
      { id: 'bal', w: 1.4, k: B10.bal, c: 'Bal Komiser iyi adamdı; bir makbuzu ona yazdığımı bilsem yazmazdım.' },
      { id: 'muz', k: B10.muz, c: 'Müzeyyen Hanım arşivde. Biz yukarıdayız; onu pek görmeyiz.' },
      { id: 'rauf', k: B10.rauf, c: 'Rauf Ateşli’yi tanımam. Adını gazetede okudum.' },
      { id: 'hayri', k: B10.hayri, c: 'Hayri Efendi bu sabah yukarı bir kâğıt getirmişti. Çok nazik. Çayı herkese ayrı ayrı sorar.' },
      { id: 'savci', k: B10.savci, c: 'Savcı Hanım beni dinledi; ne yazdığımı sordu. Sinan Bey’in “seminer” dediğini söyledim.' },
      { id: 'kopya', w: 1.4, k: ['kopya', 'sakladin', 'karbon', 'sakla'], c: function (x) { return (x.goster('b10-sek2') || x.celiski('b10-c5')) ? 'Her yazının karbon kopyasını saklarım; kuralımdır. Üç makbuzun kopyası çekmecemde, tarihli.' : 'Her yazının kopyasını saklarım; yazı işleri öyle yürür.'; } },
      { id: 'serbest', k: ['neden yazdin', 'niye yazdin', 'sormadin', 'sormadin mi', 'neden sormadin'], c: function (x) { return (x.goster('b10-sek2') || x.celiski('b10-c5')) ? 'O benim amirim. Bir sekreter amirine “bunu neden yazdırıyorsunuz” demez; demeliymiş.' : 'Neyi?'; } },
      { id: 'oda', k: ['oda', 'kat', 'komiserlik', 'ikinci kat', 'kim girer'], c: 'Komiserlik odası ikinci katta; üç komiser, iki memur. Daktilo benim masamda, kapıdan görünür.' },
      { id: 'ag', k: B10.korunma, c: 'Ağ mı? Bu odada kimse ağdan söz etmez; kâğıt işi yaparız.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Makbuzları isteyen biri; yazdıran, yazan değil. Bunu bana sormayın, kendime sorduğum bir soru.' },
      { id: 'katil', k: k(K.katil, ['sen mi yazdin', 'sen yazdin']), c: function (x) { return x.agir() >= 3 ? 'Ben yazdım, doğru; ama kimseyi suçlamak için değil, bir örnek diye. Bunu bilseydim yazmazdım. [Gözlem: Başını öne eğiyor.]' : 'Ben mi? Yirmi altı yıllık memurum.'; } },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Makbuzları yazdığımı saklamıştım. Başka bir şey saklamadım.' : 'Yalan söylemem.'; } }
    ],
    devam: { aksam: true, makbuz: true, sinan: true },
    belge: {
      'b10-sonuc': 'Makine C. Benim masamdaki. [Gözlem: Gözlerini kapatıp açıyor.]',
      'b10-makbuz': 'Makbuzlar. Evet, benim yazdığım. [Gözlem: Parmağını “ş” harflerinin yerine koyuyor.]',
      'b10-sek2': 'Benim sözlerim.',
      'b10-rapor': 'Dört daktilo. Benimki C.',
      'b10-dilekce': 'Sinan Bey’in dilekçesi. Aynı makine.',
      _: 'Bu belgeyi bilmiyorum.'
    }
  });
})();
