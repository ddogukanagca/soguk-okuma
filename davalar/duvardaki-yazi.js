/* Dosya: duvardaki-yazi. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'duvardaki-yazi', zorluk: 1,
    no: 'Dosya 1975/0830',
    baslik: 'Duvardaki Yazı',
    yer: 'Tarlabaşı, İstanbul',
    brifing: [
      '30 Ağustos 1975 Cumartesi sabahı Tarlabaşı’nda, Kalyoncu Kulluğu Caddesi’ndeki Boray Odun–Kömür deposunda kömür tüccarı Nazım Boray (66), kantar odasında başı ezik hâlde ölü bulundu. Odanın beyaz duvarında, kömürle yazılmış iri harflerle tek bir sözcük vardı: AFFET. Altında daha küçük, titrek bir satır daha.',
      'O günkü soruşturma yazıyı “pişman bir failin işi” saydı. Çırak Mahir Aksu olaydan sonra ortadan kaybolunca aranan adam belliydi; ama çırak üç gün sonra bulunduğunda elde delil yoktu ve dosya faili meçhul kapandı.',
      'Duvardaki yazıyı herkes okudu. Kimse, yazıdaki sözcüklerin kime ait olduğuna bakmadı.'
    ],
    supheliler: [
      { id: 'dy-mahir', ad: 'Mahir Aksu', rol: '22, depoda üç yıldır çalışan çırak.' },
      { id: 'dy-sukru', ad: 'Şükrü Tamer', rol: '54, Nazım Boray’ın eski ortağı, simitçi.' },
      { id: 'dy-cemal', ad: 'Cemal Yaman', rol: '39, depoda yirmi yıl çalışmış kantarcı; o hafta işten çıkarılmış.' },
      { id: 'dy-feriha', ad: 'Feriha Boray', rol: '50, ölenin eşi.' }
    ],
    belgeler: [
      {
        id: 'dy-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '30 Ağustos 1975 Cumartesi, 07.20'], ['Yer', 'Tarlabaşı, Kalyoncu Kulluğu Cad. 41, Boray Odun–Kömür deposu'], ['Düzenleyen', 'Kom. Muavini Fehmi Doğanay']],
        metin: [
          'Nazım Boray (66) kantar odasında, doğu duvarın dibinde sırtüstü yatıyor. Başının sol arkasında ezilme ve kırık var; zemin kanlı. Ölü muayenesine göre ölüm 29 Ağustos gecesi 23.30 ile 00.30 arasıdır.',
          'Odanın beyaz badanalı doğu duvarında, yerden yaklaşık 1,40 m yükseklikte kömürle iri harflerle “AFFET” yazılı. Altında daha küçük ve titrek ikinci satır: “HAKKINI HELÂL ET HESAB ÂHİRETTE GÖRÜLÜR”. Harfler sağ aşağıya doğru kayıyor; son harflerde çizgi duvar boyunca uzanıyor. Odada ya da ölünün çevresinde yazıda kullanılmış bir kömür parçası bulunamamıştır.',
          'Ölünün iki eli kömür tozu içinde; mesleği gereği olağan sayılmıştır. Sağ el duvara yakın, avuç içi açık.',
          'Demir uçlu, ahşap saplı kömür küreği kantar tablasının yanında yatıyor; ucunda kan ve saç var. Sapında parmak izi yoktur, sap bezle silinmiş gibi.',
          'Caddeye açılan ana kapı kilitli. Çukur Sokak’a açılan yan kapı da kilitli; kilitlerde zorlama izi yok. Kantar odasının kapısı açık. Üç takım anahtar vardır: biri ölünün ceketinde bulundu, biri eşi Feriha Boray’da, üçüncüsü kantarcı Cemal Yaman’da olması gereken takımdır.',
          'Kantar odasındaki ahşap para çekmecesi açık ve boş. Feriha Boray çekmecede cuma akşamları dağıtılacak ücret zarflarının durduğunu, içlerinden “Mahir” yazılı olanın şimdi bulunmadığını söylüyor.',
          'Kanaat: Duvardaki yazı, ölümcül darbeyi vuran kişinin pişmanlığıdır. Fail, yazıyı ölünün başında yazmış, sonra yan kapıyı kilitleyerek çıkmıştır.',
          'Ekler: Ek-1 kroki; Ek-2 yazının yedi fotoğrafı; Ek-3 kürek ve sap lifi örneği. Dosyada Ek-1 ile Ek-3 yan yana; Ek-2 yok.'
        ]
      },
      {
        id: 'dy-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Otopsi raporu',
        alanlar: [['Tarih', '31 Ağustos 1975'], ['Kurum', 'Adli Tıp Kurumu, İstanbul Morgu'], ['Maktul', 'Nazım Boray']],
        metin: [
          'Ölüm nedeni sol yan kafatası kırığı ve kafa içi kanamadır. Darbe geniş, sert ve kenarlı bir yüzeyle, arkadan ve sol yandan vurulmuştur; aletin kömür küreği ağzıyla uyumludur.',
          'Kanama bulguları, ölümün darbeden yirmi ile kırk dakika sonra geldiğini gösterir. Bu sürede adam kendi kendine hareket edebilmiştir: kantar tablasından duvara kadar yaklaşık dört metre sürünme ve doğrulma izi vardır.',
          'Sağ işaret parmağının ucunda taze sıyrık ve ezilme; yüzeyinde kömür tozunun yanında ince beyaz kireç tozu var. Sol elde kireç yoktur. Her iki el kömür tozu içindedir.',
          'Ölüm saati 23.30 ile 00.30 arasıdır. Mide boştur; son yemek akşam sekiz sularında yenmiştir.'
        ]
      },
      {
        id: 'dy-defter', grup: 'Evden', tur: 'el', ad: 'Nazım Boray’ın cep defteri',
        satirlar: [
          { t: '23 Ağustos. Mahir yine ücret istedi. Cumartesi vereceğim, zarfı hazırladım. Çocuk haklı lâkin vaktim yok.' },
          { t: '26 Ağustos. Belediyeden ölçü memuru geldi, kantarın altını açtı. Cemal’i dışarı çıkardım, ne konuştuk yazmam. Hesab görülür elbet.' },
          { t: '28 Ağustos. Şükrü’yle Cuma gecesi 22.30’da buluşacağız, depoda. Hesab kapanacak. Elli yıllık ömrün hesabı. Allah affetsin.' },
          { t: '29 Ağustos Cuma. Feriha akşam Kasımpaşa’ya, Nadide’ye gitti. Kasayı sayacağım. Cemal’in anahtarını almadım, yarın alırım.' }
        ]
      },
      {
        id: 'dy-yangin', grup: 'Kayıtlar', tur: 'rapor', ad: 'İstanbul Ağır Ceza Mahkemesi kararı özeti, 1959',
        alanlar: [['Tarih', '12 Mart 1959'], ['Konu', '14 Eylül 1958 tarihli Boray Odun–Kömür deposu yangını'], ['Sanık', 'Şükrü Tamer']],
        metin: [
          'Depo ortaklarından Şükrü Tamer (37), yangını sigorta bedelini almak için çıkarmaktan suçlu bulunarak dört yıl hapse mahkûm edilmiştir. Tazminat olarak 60.000 TL, depo sahibi Nazım Boray’a ödenmiştir.',
          'Sanık, yangını “Nazım ağanın isteğiyle” çıkardığını savunmuş, mahkeme sözünü destekleyen delil bulamamıştır.',
          'Sanık 1962’de tahliye olmuştur.'
        ]
      },
      {
        id: 'dy-komsu', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Ayten Sönmez, komşu', kisi: 'Ayten Sönmez',
        satirlar: [
          { k: 'G', t: 'Tanık 48 yaşında, Çukur Sokak’ta depo duvarına bakan evde oturuyor.' },
          { k: 'C', id: 'dy-ay1a', t: 'Cuma gecesi yatmadan önce sokağı seyrederken, on ikiyi on geçe depo duvarından atlayan bir genç gördüm. Mahalleden çırak Mahir’e benziyordu.' },
          { k: 'C', id: 'dy-ay1b', t: 'Beş dakika sonra aynı yerden yine atlayıp Tarlabaşı yönüne koştu. Elinde beyaz bir zarf vardı.' }
        ]
      },
      {
        id: 'dy-mahir1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Mahir Aksu', kisi: 'Mahir Aksu',
        satirlar: [
          { k: 'C', id: 'dy-mh1a', t: 'Cuma akşamı 21.30’da ustamla ücret yüzünden bağıştık, çıktım. Bir daha dönmedim. Geceyi Gebze’de annemde geçirdim.' },
          { k: 'C', id: 'dy-mh1b', t: 'Üç aydır ücretimi vermiyordu. Kızgındım ama öldürecek kadar değil.' },
          { k: 'C', id: 'dy-mh1c', t: 'Duvardaki yazıyı görmedim, bana anlattılar.' },
          { k: 'G', t: 'Ellerini dizlerinin arasına sıkıştırmış, gözünü kapıdan ayırmıyor.' }
        ]
      },
      {
        id: 'dy-sukru1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Şükrü Tamer', kisi: 'Şükrü Tamer',
        satirlar: [
          { k: 'C', id: 'dy-sk1a', t: 'Cuma gecesi sekizden ikiye kadar Ordu Kahvesi’ndeydim. Depoya hiç uğramadım.' },
          { k: 'C', id: 'dy-sk1b', t: 'Nazım’la 1958’deki yangından beri bir kelime konuşmadım.' },
          { k: 'C', id: 'dy-sk1c', t: 'Yangının suçunu bana yüklediler, dört yıl yattım. Öfkem var, saklamayacağım; ama o öfke yıllar önce kül oldu.' },
          { k: 'G', t: 'Parmaklarının ucunda simit unu; konuşurken elini boğazına götürüyor.' }
        ]
      },
      {
        id: 'dy-cemal1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Cemal Yaman', kisi: 'Cemal Yaman',
        satirlar: [
          { k: 'C', id: 'dy-cm1a', t: 'Cuma akşamı sekizden sabaha kadar Dolapdere’deki evimdeydim, çıkmadım. Eşim Rabia bilir.' },
          { k: 'C', id: 'dy-cm1b', t: 'Çarşamba günü belediye memuru kantara baktı, ardından beni işten çıkardılar. Bende bir suç yok.' },
          { k: 'C', id: 'dy-cm1c', t: 'Anahtarı çıkarıldığım gün Feriha Hanım’a teslim ettim.' },
          { k: 'C', id: 'dy-cm1d', t: 'Yirmi yıl ekmeğini yedim. Nazım Bey’e elimi kaldırmam.' },
          { k: 'G', t: 'Tırnak aralarında kömür tozu; ellerini masanın altına çekiyor.' }
        ]
      },
      {
        id: 'dy-feriha1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Feriha Boray', kisi: 'Feriha Boray',
        satirlar: [
          { k: 'C', id: 'dy-fr1a', t: 'O akşam sekizde kız kardeşim Nadide’nin Kasımpaşa’daki evine gittim; kızı doğum yapıyordu. Sabaha kadar oradaydım, 06.30’da döndüm.' },
          { k: 'C', id: 'dy-fr1b', t: 'Kocamın düşmanı yoktu. Mahir ücret diye bağırıyordu, o kadar.' },
          { k: 'C', id: 'dy-fr1c', t: 'Cemal kantarcıyı Çarşamba günü kovdu; anahtarını bırakmadı, “yarın getiririm” dedi, hiç getirmedi.' },
          { k: 'C', id: 'dy-fr1d', t: 'Depoyu yeğenim Kâzım’a devretmek istiyordu; ben istemedim ama kavga etmedik.' },
          { k: 'G', t: 'Mendilini avucunda yumak yapmış.' }
        ]
      },
      {
        id: 'dy-imla', grup: 'Olay yeri', tur: 'bulmaca', tip: 'isaretle', mod: 'metin', ad: 'Duvardaki yazı ve üç el',
        aciklama: 'Duvardaki yazıyı, çırağın ücret dilekçesini ve bir şüphelinin ifadesini yan yana koy. Yazıda, 1975’te yirmilik biri değil ancak çocukluğunda eski harfle okuyup yazmış bir kuşağın kullanacağı yazımı gösteren sözcükleri işaretle. Nazım Boray’ın cep defteri de aynı kuşağın yazısıyla doludur.',
        metin: [
          'Duvardaki yazı, zabıt kopyası: AFFET. HAKKINI HELÂL ET. HESAB ÂHİRETTE GÖRÜLÜR.',
          'Çırak Mahir Aksu’nun ücret dilekçesi, Haziran 1975: Ustam üç aydır maaşımı vermiyor. Hesap görülsün istiyorum, hakkımı helal etmem, mahkemeye giderim.',
          'Cemal Yaman’ın kantar defterine düştüğü not, Ağustos 1975: Bugün helal rızkımı kazandım, hesap tamam, ahirette de yüzüm ak.'
        ],
        hedefler: [
          { id: 'h1', paragraf: 0, kelime: 'HELÂL', t: '“HELÂL”: eski yazımla, uzatma işaretiyle; çırak ve kantarcı “helal” yazıyor.' },
          { id: 'h2', paragraf: 0, kelime: 'HESAB', t: '“HESAB”: sonda b; öbürleri “hesap” yazıyor.' },
          { id: 'h3', paragraf: 0, kelime: 'ÂHİRETTE', t: '“ÂHİRETTE”: başta uzatma işareti; öbürleri “ahirette” yazıyor.' }
        ],
        acar: ['dy-hat'],
        basari: 'Yazıdaki üç sözcük, yirmi yaşındaki çırağın da kırk yaşındaki kantarcının da yazmayacağı biçimde yazılmış. Defterle karşılaştırması için yazı inceleme servisine gönderildi.'
      },
      {
        id: 'dy-hat', grup: 'Olay yeri', tur: 'rapor', ad: 'Yazı inceleme raporu', kilitli: true,
        alanlar: [['Tarih', '6 Eylül 1975'], ['Konu', 'Duvardaki yazı ile cep defterinin karşılaştırılması'], ['Hazırlayan', 'Bilirkişi Rıfkı Sevinç, Kriminal Polis Laboratuvarı Yazı Servisi']],
        metin: [
          'Duvardaki “AFFET” ve ikinci satırdaki yazım, Nazım Boray’ın cep defterindeki yazımla birebir aynıdır: “hesab”, “âhiret”, “helâl”. Bu yazım, 1928’den önce eski harflerle okuma yazma öğrenmiş bir kuşağa özgüdür. Şüpheliler arasında bu kuşaktan yalnız ölenin kendisi vardır.',
          'Yazı kömür parçasıyla değil, parmak ucuyla yazılmıştır: çizgiler tek genişliktedir, “F” harfinin altında sağ işaret parmağının ezik izi görülür. Harfler yukarıdan aşağıya doğru kayıyor; yazı ayakta başlamış, diz üstünde bitirilmiştir.',
          'Sonuç: Yazıyı yazan Nazım Boray’dır. Yazı failin pişmanlığı değil, ölünün failden dilediği bağışlanmadır. Kime hitap ettiği yazıdan çıkarılamaz.'
        ]
      },
      {
        id: 'dy-mahir2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Mahir Aksu (2)', kisi: 'Mahir Aksu', kilitli: true,
        satirlar: [
          { k: 'C', id: 'dy-mh2a', t: 'Döndüm. Ücretimi almak için gece yarısından sonra döndüm; yan kapı kilitliydi, Çukur Sokak duvarından atladım.' },
          { k: 'C', id: 'dy-mh2b', t: 'Kantar odasının kapısı açıktı. Ustam duvarın dibinde yatıyordu, soğumaya başlamıştı. Yazı duvardaydı; sağ elinin işaret parmağı “F” harfinin altında duruyordu, elinde kömür parçası yoktu.' },
          { k: 'C', id: 'dy-mh2c', t: 'Çekmeceden “Mahir 1.200” yazılı zarfı aldım; kendi hakkımdı. Korktum, tekrar duvardan atlayıp koştum. Başka bir şeye dokunmadım. Sonra Sirkeci’den kalkan bir kamyona atlayıp Gebze’ye gece üçte vardım.' },
          { k: 'G', t: 'Sesi çatallaşıyor, bir süre cümlesini bitiremiyor.' }
        ]
      },
      {
        id: 'dy-bekci', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Abdurrahman Çelik, gece bekçisi', kisi: 'Abdurrahman Çelik', kilitli: true,
        satirlar: [
          { k: 'G', t: 'Tanık 59 yaşında, Tarlabaşı gece bekçisi. İfade 18 Eylül’de alınmış, dosyaya işlenmemiş.' },
          { k: 'C', id: 'dy-bk1a', t: 'Cuma gecesi saat on bir sularında Kalyoncu Kulluğu’nda depo yan kapısından Şükrü Tamer çıktı, Sakızağacı yokuşuna yürüdü. Şükrü’yü simitçiliğinden tanırım.' },
          { k: 'C', id: 'dy-bk1b', t: 'Beş dakika sonra Şükrü’yü Ordu Kahvesi’ne girerken gördüm. İkide kahveyi kapatırken hâlâ oradaydı.' },
          { k: 'C', id: 'dy-bk1c', t: 'On bire yirmi kala yan kapının önünde fenerli biri vardı; kantarcı Cemal’i tanıdım. Kapıyı anahtarla kilitledi, selamıma cevap vermedi, Çukur Sokak’a doğru yürüdü.' }
        ]
      },
      {
        id: 'dy-kantar', grup: 'Kayıtlar', tur: 'rapor', ad: 'Ölçü ve Ayar Müdürlüğü muayene tutanağı', kilitli: true,
        alanlar: [['Tarih', '26 Ağustos 1975'], ['Yer', 'Boray Odun–Kömür deposu, köprü kantarı'], ['Düzenleyen', 'Ölçü Ayar Müfettişi Selahattin Tuna']],
        metin: [
          'Kantar tablasının sol ön ayağının altında, el yazısıyla “N.B.” harfleri kazınmış gizli bir takoz bulunmuştur. Takoz, her tartıda gerçek ağırlığa yüzde dokuz fazla gösterir.',
          'Kantarcı Cemal Yaman, ayarın ustasının emriyle yapıldığını, kendisinin yıllardır bu yüzden müşterilerden azar işittiğini söylemiştir. İşletme sahibi Nazım Boray ise takozdan haberi olmadığını, hilenin kantarcıya ait olduğunu beyan etmiştir.',
          'Tutanak, kantarcı hakkında suç duyurusu için savcılığa gönderilmiştir; işletme sahibi hakkında işlem yapılmamıştır.'
        ]
      }
    ],
    celiskiler: [
      { id: 'dy-c1', ifade: 'dy-mh1a', kanit: 'dy-komsu', satir: 'dy-ay1a', acar: ['dy-mahir2'], sonuc: 'Mahir Aksu o gece depoya bir daha dönmediğini söylemişti; komşu, gece yarısını on geçe onu depo duvarından atlarken gördü. Mahir yeniden sorgulandı.' },
      { id: 'dy-c2', ifade: ['dy-sk1a', 'dy-sk1b'], kanit: 'dy-defter', satir: 's2', acar: ['dy-bekci'], sonuc: 'Şükrü Tamer depoya hiç uğramadığını ve Nazım’la 1958’den beri bir kelime konuşmadığını söylemişti; Nazım Boray defterine Cuma gecesi 22.30’da onunla depoda buluşacağını yazmış. Buluşma ancak konuşularak kararlaştırılır: iki cümle de bu satırla çürüyor. Gece bekçisinin dosyaya işlenmemiş ifadesi çıktı.' },
      { id: 'dy-c3', ifade: 'dy-cm1c', kanit: 'dy-feriha1', satir: 'dy-fr1c', acar: ['dy-kantar'], sonuc: 'Cemal Yaman anahtarı teslim ettiğini söylemişti; Feriha Boray anahtarın hiç getirilmediğini söylüyor. Kantar muayene tutanağı dosyaya girdi.' },
      { id: 'dy-c4', ifade: 'dy-cm1a', kanit: 'dy-bekci', satir: 'dy-bk1c', acar: [], sonuc: 'Cemal Yaman o gece evinden hiç çıkmadığını söylemişti; bekçi, on bire yirmi kala onu depo yan kapısını kilitlerken gördü.' }
    ],
    rapor: {
      katil: {
        soru: 'Nazım Boray’ı kim öldürdü?',
        secenekler: [
          { id: 'dy-mahir', t: 'Mahir Aksu' }, { id: 'dy-sukru', t: 'Şükrü Tamer' }, { id: 'dy-cemal', t: 'Cemal Yaman' },
          { id: 'dy-feriha', t: 'Feriha Boray' }, { id: 'kimse', t: 'Kimse; adam düşüp başını çarptı' }
        ],
        dogru: 'dy-cemal'
      },
      yontem: {
        soru: 'Nasıl?',
        secenekler: [
          { id: 'kurek', t: 'Kömür küreğiyle başına tek darbe vuruldu; adam yarım saat yaşadı ve duvardaki yazıyı kendisi yazdı.' },
          { id: 'pismanlik', t: 'Kömür küreğiyle başına tek darbe vuruldu; fail ölünün başında bekleyip pişmanlık yazısını yazdı.' },
          { id: 'kaza', t: 'Kantar tablasının kenarına çarparak yere düştü; yazıyı bayılmadan önce kendi eliyle yazıp çöktü.' },
          { id: 'soygun', t: 'Para için dışarıdan giren biri başına vurdu; duvardaki yazıyı polisi şaşırtmak için bilerek yazdı.' }
        ],
        dogru: 'kurek'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'haksizlik', t: 'Kendi yaptırdığı kantar hilesini yıllarca bir çalışanın üstüne yıkıp onu işinden ve adından etmişti.' },
          { id: 'ucret', t: 'Çırağın üç aylık ücretini vermemişti; çırak parasını almak için gece depoya geri dönmüştü.' },
          { id: 'yangin', t: 'Yıllar önceki yangının suçunu ortağına yıkmıştı; ortağı o gece eski hesabı kapatmaya gelmişti.' },
          { id: 'tapu', t: 'Depoyu karısına danışmadan bir akrabaya devretmeye karar vermişti; evlilik bu yüzden bozulmuştu.' }
        ],
        dogru: 'haksizlik'
      },
      kanit: {
        anahtar: ['dy-olay', 'dy-otopsi', 'dy-defter', 'dy-yangin', 'dy-komsu', 'dy-mahir1', 'dy-sukru1', 'dy-cemal1', 'dy-feriha1', 'dy-hat', 'dy-mahir2', 'dy-bekci', 'dy-kantar'],
        agirlar: ['dy-hat', 'dy-mahir2', 'dy-bekci', 'dy-kantar', 'dy-komsu', 'dy-defter', 'dy-feriha1'],
        agir: 3
      }
    },
    iz: {
      belge: 'dy-olay', satir: 'm7',
      bulundu: 'Ekler satırında Ek-1, Ek-2 ve Ek-3 sayılıyor; dosyada Ek-1 ile Ek-3 yan yana. Arada, kurumuş bir karanfil yaprağı. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: duvardaki yazının fotoğrafları, 1983’te nakliyat işine girip belediye ihalesi alan eski kantarcının işine yaradı. Sayfa mart 1983’te çıkarıldı.',
      kart: {
        baslik: 'Dosya zimmet kartı: 1975/0830',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '09.09.1975 | giriş | Ş. Ayhan    | -',
          '18.02.1976 | çıkış | Ş. Ayhan    | F.D.',
          '25.02.1976 | iade  | Ş. Ayhan    | F.D.',
          '14.03.1983 | çıkış | H. Kalın    | T.B.',
          '30.09.1983 | iade  | H. Kalın    | T.B.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle.'
      }
    },
    itiraf: [
      'Cemal Yaman 2011’de, yetmiş beş yaşında öldü. Oğlu Hamit Yaman (60), babasının “ben ölünce komiserlere ver” diye bıraktığı mühürlü zarfı Tarlabaşı karakoluna getirdi. Zarfı açan Kom. Yrd., mektubu bir kez sessizce okudu.',
      '“Nazım Efendi’ye o gece anahtarla girdim. Kantarı sormaya gittim; yıllarca suçu bana yıkmıştı, savcılığa gidecek, beni hapse atacaktı. Bana “hesab ahirette görülür” dedi, arkasını döndü. Elimdeki küreği ne zaman kaldırdım bilmiyorum. Çıktım, kapıyı kilitledim; bekçi beni gördü, ona bile bakmadım.',
      'Duvardaki yazıyı yıllar sonra, gazete kupürlerinde okudum. “AFFET” bana yazılmıştı. Otuz altı yıl o yazıyı kafamda taşıdım. Affetmedim ama çağırdığımı da unutmadım. Mahir’e ve Şükrü’ye haksızlık ettim; biri korktu, öbürü yine hapis yattı gibi bakıldı. Hamit, bunu onlara da söyle.”',
      'Mahir Aksu (73), Gebze’de emekli. Şükrü Tamer 1989’da öldü. Depo 1991’de yıkılıp yerine apartman yapıldı; kantar tablası hurdaya gitti.'
    ]
  });

  var AKS = K.aksam.filter(function (w) { return !/dogrula|kanitla|goren|kim gordu/.test(w); });
  var DY = {
    yazi: ['yazi', 'duvar', 'affet', 'harf', 'yazan', 'yazmis', 'yazdi', 'imla', 'helal', 'hesab', 'ahiret', 'ikinci satir'],
    kantar: ['kantar', 'tarti', 'hile', 'ayar', 'belediye', 'memur', 'takoz', 'muayene', 'olcu', 'musteri'],
    anahtar: ['anahtar', 'kilit', 'yan kapi', 'ana kapi', 'kapi', 'zorlama', 'atladi', 'atladin', 'kilitle'],
    kurek: ['kurek', 'darbe', 'vurdu', 'vurul', 'alet', 'sap', 'silah', 'oldurul'],
    para: k(K.para, ['ucret', 'zarf', 'cekmece', 'maas', 'kasa']),
    yangin: ['yangin', '1958', 'sigorta', 'hapis', 'yattin', 'cezaevi', 'mahkum', 'tazminat'],
    defter: ['defter', 'ajanda', 'not ', 'notlar'],
    nazim: ['nazim', 'boray', 'patron', 'maktul', 'kocan', 'kocaniz', 'ustan', 'ustaniz'],
    mahir: ['mahir', 'cirak', 'genc'],
    sukru: ['sukru', 'tamer', 'simitci', 'ortak'],
    cemal: ['cemal', 'kantarci', 'yaman'],
    feriha: ['feriha', 'esi ', 'esiniz', 'karisi', 'hanim'],
    kahve: ['kahve', 'ordu', 'adem', 'kahveci'],
    bekci: ['bekci', 'abdurrahman', 'fener', 'gece yarisi'],
    komsu: ['komsu', 'ayten', 'pencere', 'sokak'],
    tapu: ['tapu', 'kazim', 'yegen', 'devir', 'miras', 'varis', 'satis'],
    ev: ['kasimpasa', 'nadide', 'dolapdere', 'gebze', 'annen', 'rabia', 'evin', 'eviniz'],
    kahveci: ['komsu']
  };
  var DY_AGIR = ['dy-hat', 'dy-mahir2', 'dy-bekci', 'dy-kantar'];
  var DY_KONU = 'o gece, duvardaki yazı, kantar ve ayar, anahtar ve kapılar, kömür küreği, ücret ve para, 1958 yangını, depoyu devretmek';

  S.ornekEkle('duvardaki-yazi', {
    _: [
      { baslik: 'Depo', sorular: ['Duvardaki yazıyı kim yazdı?', 'Depoda kimlerin anahtarı vardı?', 'Nazım Bey kimlerle kavgalıydı?', { q: 'Cuma gecesi depoya kim geldi?', gerek: { okundu: 'dy-defter' } }] },
      { baslik: 'Belge', sorular: [{ q: 'Defterdeki “hesab” sözü neyi anlatıyor?', gerek: { okundu: 'dy-defter' } }, { q: 'Yan kapıyı kim kilitledi?', gerek: { okundu: 'dy-olay' } }, { q: 'Kantarın altındaki takozu kim koydu?', gerek: { belge: 'dy-kantar' } }] }
    ],
    'dy-mahir': [{ baslik: 'Mahir', sorular: ['Ücretini neden alamadın?', 'Depodan kaçta çıktın?', 'Zarfa ne oldu?'] }],
    'dy-sukru': [{ baslik: 'Şükrü', sorular: ['Yangın davasında ne oldu?', 'Nazım Bey’le son görüşmeniz?', 'Ordu Kahvesi’nde sizi kim gördü?'] }],
    'dy-cemal': [{ baslik: 'Cemal', sorular: ['Neden işten çıkarıldınız?', 'Anahtarınız nerede?', 'Kantar kimin işiydi?'] }],
    'dy-feriha': [{ baslik: 'Feriha', sorular: ['Kocanızla aranız nasıldı?', 'Depoyu kime devretmek istiyordu?', 'Cesedi siz mi buldunuz?'] }]
  });

  S.ekle('dy-mahir', {
    ad: 'Mahir', konuAdlari: DY_KONU, agirlar: DY_AGIR,
    serbest: ['Bilmiyorum abi. [Gözlem: Omuz silkiyor.]', 'Anlamadım. Depoyu mu soruyorsunuz, ustayı mı?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Mahir Aksu. Yirmi iki yaşındayım. Üç yıldır Nazım Usta’nın yanında çırağım; kömür çuvalı taşırım, kantara bakarım.' },
      { id: 'aksam', k: k(AKS, ['gebze', 'annende', 'geri don', 'tekrar don']), ifade: { id: 'dy-mh1a', t: 'Cuma akşamı 21.30’da çıktım, bir daha dönmedim.' }, c: function (x) {
          if (x.goster('dy-komsu') || x.celiski('dy-c1')) return 'Döndüm, evet. Parama muhtaçtım. Duvardan atladım. [Gözlem: Başını öne eğiyor.]';
          return 'Cuma akşamı 21.30’da çıktım, bir daha dönmedim. Geceyi Gebze’de annemde geçirdim.';
        } },
      { id: 'para', k: DY.para, ifade: { id: 'dy-mh1b', t: 'Üç aydır ücretimi vermiyordu.' }, c: function (x) {
          if (x.goster('dy-mahir2') || x.celiski('dy-c1')) return 'Zarf kendi hakkımdı. Kasadan başka bir şey almadım, yeminim olsun.';
          return 'Üç aydır ücretimi vermiyordu. Cumartesi vereceğim dedi, bin iki yüz lira. Kızgındım.';
        } },
      { id: 'yazi', k: DY.yazi, ifade: { id: 'dy-mh1c', t: 'Duvardaki yazıyı görmedim.' }, c: function (x) {
          if (x.goster('dy-mahir2') || x.celiski('dy-c1')) return 'Gördüm. “Affet” yazıyordu. Ustamın elleri o yazının altındaydı.';
          return 'Duvardaki yazıyı görmedim, bana anlattılar.';
        } },
      { id: 'nazim', k: DY.nazim, c: 'Nazım Usta sertti ama adildi sanırdım. Para konusunda değil, belki. Sabah beşte kalkar, depoyu kendisi açardı.' },
      { id: 'kurek', k: DY.kurek, c: 'Kömür küreği hepimizin elinin altındadır. Hangisi olduğunu bilemem; kantarın yanında dururdu.' },
      { id: 'anahtar', k: DY.anahtar, c: function (x) { return (x.goster('dy-mahir2') || x.celiski('dy-c1')) ? 'Yan kapı kilitliydi, ben de bu yüzden duvarı aştım. Kantar odasının kapısı açıktı.' : 'Bende anahtar yoktu. Sabah usta açardı, akşam o kilitlerdi.'; } },
      { id: 'cemal', k: DY.cemal, c: 'Cemal Abi yirmi yıllık kantarcıydı. Çarşamba günü kovuldu, çok sinirliydi; neden kovulduğunu bana anlatmadı.' },
      { id: 'sukru', k: DY.sukru, c: 'Şükrü Abi simitçi. Bazen kapıda ustayı bekler, konuşmadan giderdi. Eski ortakmış.' },
      { id: 'feriha', k: DY.feriha, c: 'Feriha Hanım iyi kalpli bir kadındır, bana bazen yemek getirirdi. Usta ona sert davranırdı.' },
      { id: 'yangin', k: DY.yangin, c: 'Yangını duydum, ben doğmadan önceydi. Şükrü Abi suçlu bulunmuş, mahalle hep onu anlatır.' },
      { id: 'kantar', k: DY.kantar, c: 'Kantarla ben ilgilenmezdim, o Cemal Abi’nin işiydi. Belediyeden biri geldi bu hafta, sonrasını bilmem.' },
      { id: 'defter', k: DY.defter, c: 'Ustanın cep defterini bilirim, hep ceketindeydi. Yazdıklarını okumam, ben okuma yazmayı yeni öğrendim.' },
      { id: 'komsu', k: DY.komsu, c: function (x) { return x.goster('dy-komsu') ? 'Ayten Teyze mi görmüş beni? [Gözlem: Gözlerini kapıya çeviriyor.] Her şeyi görür o.' : 'Çukur Sokak’taki komşular depoya bakar, hepsi bizi bilir.'; } },
      { id: 'sabah', k: K.sabah, c: 'Sabah Feriha Hanım’ın çığlığıyla öğrendim. O sabah yanımda değildim; Gebze’den dönüyordum.' },
      { id: 'dogrula', w: 1.4, k: ['dogrula', 'kim gordu', 'tanigin', 'kanitla', 'seni goren', 'sizi goren', 'tanik'], c: 'Annem Sakine Hanım doğrular; Gebze’de bir komşusu da beni sabaha doğru görmüştür.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('dy-hat') ? 'Yazıyı ustanın kendisi yazmışsa... bu bir yalvarış. Yalvardığı biri vardı demek.' : 'Şükrü Abi’den korkardım, sesi sertti. Ama bilmem.'; } },
      { id: 'katil', k: K.katil, c: function (x) {
          if (x.agir() >= 2) return 'Ben öldürmedim. Öldüğünü gördüm, ölüyü bıraktım, parayı aldım. Kaçtım. Bunun için ceza çekerim ama o kadar. [Gözlem: Sesi kısılıyor.]';
          return 'Ben öldürmedim. Bin iki yüz liraya kim öldürür? [Gözlem: Gözlerini kaçırıyor.]';
        } }
    ],
    devam: { aksam: true, para: true, yazi: 'Görmedim dedim.', katil: 'Neden öldüreyim? Parama kıyar mıydım?', sence: 'Daha fazlasını bilmiyorum.' },
    belge: {
      'dy-komsu': '[Gözlem: İfadeyi iki kez okuyor.] Ayten Teyze... Doğru söylüyor.',
      'dy-mahir2': '[Gözlem: Kâğıdı itiyor.] Evet. Bunu ben söyledim.',
      'dy-hat': 'Ustam yazmış. Yani o ölürken de yalvarıyormuş.',
      'dy-defter': 'Ustanın defteri. Bende zarfım yazıyor orada.',
      'dy-kantar': 'Kantarın altı... Ben bunu bilmezdim.',
      _: 'Bununla ilgili bir şey bilmiyorum abi.'
    }
  });

  S.ekle('dy-sukru', {
    ad: 'Şükrü', konuAdlari: DY_KONU, agirlar: DY_AGIR,
    serbest: ['Elim tezgâhta, işim var. Net sorun.', 'Anlamadım. Yangını mı soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Şükrü Tamer. Elli dört yaşındayım, Tarlabaşı’nda simit satarım. Eskiden Boray’ın ortağıydım.' },
      { id: 'aksam', k: k(AKS, DY.kahve), ifade: { id: 'dy-sk1a', t: 'Cuma gecesi sekizden ikiye kadar Ordu Kahvesi’ndeydim; depoya hiç uğramadım.' }, c: function (x) {
          if (x.goster('dy-defter') || x.celiski('dy-c2')) return 'Gittim. Yarım saat konuştuk, 23.00’te çıktım. Sağ salim çıktım depodan, canlıydı Nazım. Ben bunu söylemedim çünkü hapisten çıktığım adamım. [Gözlem: Elini boğazına götürüyor.]';
          return 'Cuma gecesi sekizden ikiye kadar Ordu Kahvesi’ndeydim. Depoya hiç uğramadım.';
        } },
      { id: 'yangin', k: DY.yangin, ifade: { id: 'dy-sk1c', t: 'Yangının suçunu bana yüklediler, dört yıl yattım.' }, c: function (x) {
          if (x.goster('dy-yangin')) return 'Kararı okudunuz. “Nazım ağanın isteğiyle” dedim, kimse inanmadı. Sigorta parası ona ödendi, ben yattım. Hepsi doğru.';
          return 'Yangının suçunu bana yüklediler, dört yıl yattım. Öfkem var, saklamayacağım; ama o öfke yıllar önce kül oldu.';
        } },
      { id: 'nazim', k: DY.nazim, ifade: { id: 'dy-sk1b', t: 'Nazım’la 1958’den beri bir kelime konuşmadım.' }, c: function (x) {
          if (x.goster('dy-defter') || x.celiski('dy-c2')) return 'Konuştuk. Cuma gecesi. “Hesab kapanacak” demiş, kâğıda yazmış demek. Bana “beş bin lira vereyim, bir daha kapıma gelme” dedi, almadım.';
          return 'Nazım’la 1958’deki yangından beri bir kelime konuşmadım.';
        } },
      { id: 'para', k: DY.para, c: function (x) { return x.celiski('dy-c2') ? 'Beş bin lirayı reddettim. Para istemedim, bir özür istedim. Vermedi.' : 'Para mı? Simitten kazanırım. Yetmese de yeter.'; } },
      { id: 'kahve', k: DY.kahve, c: 'Ordu Kahvesi’nin sahibi Adem Usta beni tanır; sabaha kadar tavla oynadım, kapanışa dek kalktığım olmadı.' },
      { id: 'anahtar', k: DY.anahtar, c: 'Bende anahtar yok. Yan kapıdan çıktım, kendiliğinden kilitleniyordu zannediyordum.' },
      { id: 'yazi', k: DY.yazi, c: 'Duvardaki yazıyı polisten duydum. “Affet” demiş failin biri. Kime demiş, bilmem.' },
      { id: 'kurek', k: DY.kurek, c: 'Silah deseniz anlarım. Kürek mürek bilmem, ben un çuvalı taşırım.' },
      { id: 'cemal', k: DY.cemal, c: function (x) { return x.goster('dy-bekci') ? 'Cemal mi? Yan kapıyı çıkarken benden sonra ışık gördüm. Kantarcıymış demek. [Gözlem: Başını çeviriyor.]' : 'Cemal kantarcıydı. İyi adamdır, kimseyle işi olmaz.'; } },
      { id: 'mahir', k: DY.mahir, c: 'Çırak çocuk. Ücret meselesini bilirim, bütün mahalle bilir. Kaçmış ama o kadar.' },
      { id: 'feriha', k: DY.feriha, c: 'Feriha Hanım bana bir kez ekmek verdi, hapisten çıktığımda. Kötü kadın değildir.' },
      { id: 'kantar', k: DY.kantar, c: 'Kantarın altından bana ne? Ben ortaklık yaparken kantar sağlamdı.' },
      { id: 'defter', k: DY.defter, c: function (x) { return x.goster('dy-defter') ? 'Defterine “Allah affetsin” yazmış. Bana mı yazmış, kendine mi, bilmem.' : 'Nazım’ın defterini bilmem; okuma yazmam zayıftır.'; } },
      { id: 'tapu', k: DY.tapu, c: 'Depoyu kime bırakacağı beni ilgilendirmezdi. Duyduğum, yeğene devredecekmiş.' },
      { id: 'sabah', k: K.sabah, c: 'Sabah simidimi dizerken öğrendim. Mahalle çalkalandı.' },
      { id: 'dogrula', w: 1.4, k: ['dogrula', 'kim gordu', 'tanigin', 'kanitla', 'seni goren', 'sizi goren', 'tanik'], c: 'Ordu Kahvesi’nin sahibi Adem Usta ve tavla arkadaşlarım doğrular.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('dy-kantar') ? 'Kantar işinde Nazım birini haksız yere suçlamış olmalı. O adamın kini yıllarca birikir. Bilirim, ben yattım.' : 'Çırak mıdır, bilmem. Kaçan kişi hep şüpheli görünür.'; } },
      { id: 'katil', k: K.katil, c: function (x) { return (x.goster('dy-defter') || x.celiski('dy-c2')) ? 'Hayır. Ben ölüyü bırakıp çıkmadım, canlıyı bırakıp çıktım. Bekçi görmüştür beni. [Gözlem: Parmakları masayı tıkırdatıyor.]' : 'Hayır. Hapse girmiş adama herkes bakar, bunu bilirim ama ben değilim. [Gözlem: Parmakları masayı tıkırdatıyor.]'; } }
    ],
    devam: { aksam: true, yangin: true, nazim: true, katil: 'Hapis yattım, bir daha yatmak istemem. Ben değilim.', sence: 'Bir tahminim yok.' },
    belge: {
      'dy-defter': '[Gözlem: Üçüncü satırda duruyor.] Cuma gecesi, 22.30... Evet.',
      'dy-yangin': 'Mahkemenin kararı. Okudum bunu hapiste de, dışarıda da.',
      'dy-bekci': 'Bekçi görmüş beni. Doğru, çıktım. Canlıydı.',
      'dy-hat': 'Yazı ustanın mıymış? Bunu bilmek bana bir şey değiştirmez.',
      'dy-kantar': 'Hileyi onun yaptığını biliyordum, 1958’de de.',
      _: 'Bu kâğıtta bana ait bir şey yok.'
    }
  });

  S.ekle('dy-cemal', {
    ad: 'Cemal', konuAdlari: DY_KONU, agirlar: DY_AGIR,
    serbest: ['Sorunuzu anlamadım. Bana kantarı sorun, ben ondan anlarım.', 'Bilmiyorum. [Gözlem: Elini alnına siliyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Cemal Yaman. Otuz dokuz yaşındayım. Yirmi yıl kantarcılık yaptım, Çarşamba günü kapı gösterildi.' },
      { id: 'aksam', k: k(AKS, ['dolapdere', 'rabia', 'evinde', 'evdeydin']), ifade: { id: 'dy-cm1a', t: 'Cuma akşamı sekizden sabaha kadar evimdeydim.' }, c: function (x) {
          if (x.goster('dy-bekci') || x.celiski('dy-c4')) return '[Gözlem: Uzun bir sessizlik.] Çıktım. Bir saat dolaştım, kafam kızıktı. Depoya gittim, kapıdan geçtim. Bekçi beni görmüş. Ama içeri girmedim. [Gözlem: Gözleri yana kayıyor.]';
          return 'Cuma akşamı sekizden sabaha kadar Dolapdere’deki evimdeydim. Eşim Rabia bilir.';
        } },
      { id: 'kantar', k: DY.kantar, ifade: { id: 'dy-cm1b', t: 'Belediye memuru kantara baktı, ardından beni işten çıkardılar.' }, c: function (x) {
          if (x.goster('dy-kantar') || x.celiski('dy-c3')) return 'Takozu ben koymadım. Nazım Efendi koydurdu, yıllardır “müşteri azıtacak, sus” derdi. Müfettişe söyledim, Nazım Efendi “Cemal yapmıştır” dedi. Yirmi yıl, bir cümleyle.';
          return 'Çarşamba günü belediye memuru kantara baktı, ardından beni işten çıkardılar. Bende bir suç yok.';
        } },
      { id: 'anahtar', k: DY.anahtar, ifade: { id: 'dy-cm1c', t: 'Anahtarı çıkarıldığım gün Feriha Hanım’a teslim ettim.' }, c: function (x) {
          if (x.goster('dy-feriha1') || x.celiski('dy-c3')) return 'Teslim etmedim. Elimde kaldı; o akşam, kendimi savunmak için... Anahtar bendeydi, evet. [Gözlem: Parmaklarını birbirine geçiriyor.]';
          return 'Anahtarı çıkarıldığım gün Feriha Hanım’a teslim ettim.';
        } },
      { id: 'nazim', k: DY.nazim, ifade: { id: 'dy-cm1d', t: 'Yirmi yıl ekmeğini yedim. Ona elimi kaldırmam.' }, c: 'Nazım Bey’i sevmezdim demem. Yirmi yıl ekmeğini yedim. Ama beni korumadı.' },
      { id: 'para', k: DY.para, c: 'Kıdem tazminatımı bile ödemeden gönderdi. Evde dört çocuk var.' },
      { id: 'yazi', k: DY.yazi, c: function (x) { return x.goster('dy-hat') ? '[Gözlem: Gözünü belgeden ayıramıyor.] Ustanın yazısı mı... Hesab... O hep böyle yazardı.' : 'Duvardaki yazıyı duydum. Failin pişmanlığı diyorlar. Bilemem.'; } },
      { id: 'kurek', k: DY.kurek, c: 'Kürek benim elimin altındaydı yirmi yıl, kantar yanındaki. Hepimiz kullanırdık.' },
      { id: 'mahir', k: DY.mahir, c: 'Mahir çocuk. Ustaya kızgındı, doğru. Ama onun ağzı kalabalıktır, eli değil.' },
      { id: 'sukru', k: DY.sukru, c: 'Şükrü’yü eskiden bilirim; yangında hapis yattı. Nazım ona da kötülük etti, mahalle bilir.' },
      { id: 'feriha', k: DY.feriha, c: 'Feriha Hanım temiz kadındır. Ustam ona bile soğuk davranırdı.' },
      { id: 'bekci', k: DY.bekci, c: function (x) { return x.goster('dy-bekci') ? 'Bekçi beni tanımış demek. [Gözlem: Kolunu masaya yaslıyor.] Fener gözümü almıştı, gördüğünü sandım.' : 'Bekçi gece yarısı mahalleyi dolaşır. Ben görmedim.'; } },
      { id: 'yangin', k: DY.yangin, c: 'O yangını bilirim, hikâyesini mahalle anlatır. Benim işim değil.' },
      { id: 'defter', k: DY.defter, c: 'Ustanın ceketindeki defteri bilirim. “Hesab” derdi hep, ağzından düşmezdi.' },
      { id: 'tapu', k: DY.tapu, c: 'Depoyu yeğenine bırakacakmış, duydum. Ben yirmi yıl bekledim.' },
      { id: 'sabah', k: K.sabah, c: 'Sabah haber geldi, Tarlabaşı’nda herkes birbirine söyledi. Gitmedim.' },
      { id: 'dogrula', w: 1.4, k: ['dogrula', 'kim gordu', 'tanigin', 'kanitla', 'seni goren', 'sizi goren', 'tanik'], c: 'Eşim Rabia doğrular. Komşular uyuyordu, başka kimse görmedi.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('dy-hat') ? 'Yazı ölenin yazısıysa... “affet” dediği birine yazmış. O kim, bilmem.' : 'Çırak kaçtı, şüphe ona kalır herhalde. Ya da eski ortak.'; } },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Ellerini yüzüne kapatıyor.] Kantarın altındaki takozu sordum ona. “Hesab ahirette görülür” dedi, arkasını döndü. O sırada elimde küreğin sapı vardı.',
            'Vurdum. Bir kez. Düştü. Yüzüne bakmadım; kapıdan çıktım, yan kapıyı kilitledim. Anahtar bendeydi.',
            'Yazının ölünün yazısı olduğunu bilmiyordum. Pişman olduğumu sandılar, ben ise Nazım Efendi’nin yalvardığını yıllar sonra anladım.'
          ], 'Ben mi? Yirmi yıl ekmek yedim ben o adamın. [Gözlem: Elleri titriyor.]');
        }
      }
    ],
    devam: { aksam: true, anahtar: true, kantar: true, nazim: true, katil: true, sence: 'Başkasını suçlayacak adam değilim.' },
    belge: {
      'dy-feriha1': '[Gözlem: Üçüncü satırı okuyor.] Hanım böyle demiş...',
      'dy-bekci': '[Gözlem: Bekçinin ifadesine bakıp yutkunuyor.] Fener gözümü almıştı.',
      'dy-kantar': 'Belediye tutanağı. Doğru yazılmış. Müfettiş benim sözümü yazdı, ustanınkini de.',
      'dy-hat': '[Gözlem: Belgeye uzun uzun bakıyor.] Hesab... ustanın yazısı.',
      'dy-mahir2': 'Çocuk görmüş demek. Yazıyı ve eli.',
      'dy-otopsi': 'Yarım saat yaşamış... [Gözlem: Gözleri duvara kayıyor.]',
      _: 'Bununla bir ilgim yok.'
    }
  });

  S.ekle('dy-feriha', {
    ad: 'Feriha', konuAdlari: DY_KONU,
    serbest: ['Ne dediniz? Kulağım ağır. Tekrar eder misiniz?', 'Bilmiyorum, ben evimde hesabı bile tutmazdım.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Feriha Boray. Elli yaşındayım. Nazım’la yirmi sekiz yıl evli kaldım.' },
      { id: 'aksam', k: k(AKS, ['kasimpasa', 'nadide', 'evinde', 'ayrildiniz']), ifade: { id: 'dy-fr1a', t: 'Sekizde Kasımpaşa’ya, kız kardeşime gittim; sabaha kadar oradaydım.' }, c: 'O akşam sekizde Nadide’nin evine gittim; kızı doğum yapıyordu. Sabaha kadar yanındaydım, 06.30’da döndüm, kapıyı kendi anahtarımla açtım. Nadide ve ebe bilir.' },
      { id: 'nazim', k: DY.nazim, ifade: { id: 'dy-fr1b', t: 'Kocamın düşmanı yoktu.' }, c: function (x) {
          if (x.goster('dy-kantar') || x.goster('dy-yangin')) return 'Düşmanı yoktu diyemem. Eski ortağı kinliydi; kantarcı da yıllardır sinirliydi. Ama hepsi onun bildiğini söylemezdi bana.';
          return 'Kocamın düşmanı yoktu. Mahir çocuk ücret diye bağırıyordu, o kadar.';
        } },
      { id: 'anahtar', k: DY.anahtar, ifade: { id: 'dy-fr1c', t: 'Cemal anahtarını bırakmadı, “yarın getiririm” dedi.' }, c: 'Üç takım anahtar vardı. Birini ben taşırdım, birini kocam, üçüncüsü Cemal’deydi. Cemal’i Çarşamba kovdu; anahtarını bırakmadı, “yarın getiririm” dedi, hiç getirmedi.' },
      { id: 'tapu', k: DY.tapu, ifade: { id: 'dy-fr1d', t: 'Depoyu yeğenim Kâzım’a devretmek istiyordu.' }, c: 'Depoyu yeğeni Kâzım’a devretmek istiyordu. Ben, çocuğumuz olmadığı için, depo benim güvencemdi; istemedim. Ama kavga etmedik, ben sustum.' },
      { id: 'cemal', k: DY.cemal, c: function (x) { return (x.goster('dy-kantar') || x.celiski('dy-c3')) ? 'Cemal’in suçu yoktu, biliyorum. Ben bile bilirdim, kocam kantarın altına bir şey koydurmuştu. Söylemedim, ayıp olurdu.' : 'Cemal sadık bir adamdı. Çarşamba günü kocam onu kovdu; neden kovduğunu bana demedi.'; } },
      { id: 'mahir', k: DY.mahir, c: 'Mahir iyi çocuk. Ücreti vermemesine ben de karşıydım. Çekmecede zarfını hazırlamıştı, Cumartesi verecekti.' },
      { id: 'sukru', k: DY.sukru, c: 'Şükrü Bey’i yıllar önce gördüm. Hapisten çıkınca gelip kapıya bakardı; kocam görmezden gelirdi.' },
      { id: 'yazi', k: DY.yazi, c: function (x) { return x.goster('dy-hat') ? '[Gözlem: Mendilini ağzına götürüyor.] Nazım hep “hesab” yazardı. O yazmış... Kime yazdı?' : 'Duvarda “affet” yazıyormuş. Ben görmek istemedim, gözümü kapadım.'; } },
      { id: 'defter', k: DY.defter, c: 'Defterini ceketinden ayırmazdı. Ben okumazdım, yazısı bana yabancıydı.' },
      { id: 'para', k: DY.para, c: 'Çekmeceden boşalan zarf Mahir’indi. Geri kalan parayı Nazım ceketinde taşırdı, ceketinde bulundu.' },
      { id: 'kantar', k: DY.kantar, c: function (x) { return x.goster('dy-kantar') ? 'Müfettişin gelişini hatırlıyorum. O akşam kocamla konuşmadık, yemekte bile konuşmadık.' : 'Belediyeden bir adam gelmişti geçen hafta. Kocam çok sinirliydi.'; } },
      { id: 'yangin', k: DY.yangin, c: 'O yangın 1958’deydi. Kocam o yıl çok değişti; konuşmazdı, ben de sormazdım.' },
      { id: 'kurek', k: DY.kurek, c: 'Kürek kantarın yanında dururdu. Her gün baktığım yer değildi.' },
      { id: 'sabah', k: K.sabah, c: '06.30’da kendi anahtarımla yan kapıyı açtım. Kantar odasının kapısı aralıktı. Kocam yerdeydi. Çığlık attım.' },
      { id: 'dogrula', w: 1.4, k: ['dogrula', 'kim gordu', 'tanigin', 'kanitla', 'seni goren', 'sizi goren', 'tanik'], c: 'Kız kardeşim Nadide, eniştem ve ebe doğrular.' },
      { id: 'sence', k: K.sence, c: 'Kimseden şüphelenmek istemiyorum. Ama kocamın yaptıkları bir gün karşısına çıkacaktı, bunu içten içe biliyordum.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? O gece Nadide’nin yanındaydım, kızı doğuruyordu. [Gözlem: Mendili parmaklarına dolanıyor.]' }
    ],
    devam: { aksam: true, anahtar: true, tapu: 'Başka diyecek bir şeyim yok.', katil: 'Kocamı ben öldürmedim, yirmi sekiz yıl ona baktım.', sence: 'Bilmiyorum, dedim.' },
    belge: {
      'dy-defter': '[Gözlem: Üçüncü satıra bakıyor.] Şükrü’yle buluşacakmış... Bana söylemedi.',
      'dy-kantar': '[Gözlem: Gözleri doluyor.] Bunu biliyordum. Ama kimseye söylemedim.',
      'dy-hat': 'Yazıyı o yazmış demek. Hep öyle yazardı: hesab, âhiret.',
      'dy-bekci': 'Bekçi mi görmüş? Geceleri uyumaz o.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });
})();
