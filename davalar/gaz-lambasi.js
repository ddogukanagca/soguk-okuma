/* Dosya: gaz-lambasi. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'gaz-lambasi', zorluk: 2,
    no: 'Dosya 1972/1115',
    baslik: 'Gaz Lambası',
    yer: 'Kuzguncuk, İstanbul',
    brifing: [
      '15 Kasım 1972 Çarşamba sabahı Kuzguncuk’taki ahşap Erim Köşkü’nde müteahhit Cevdet Erim (47), zemin kattaki çalışma odasında kanepede ölü bulundu. Odanın havagazı lambasının vanası sonuna kadar açıktı, lamba yanmamıştı; pencere kapalıydı.',
      'Köşkte aylardır geceleri lambalar titriyor, çatıdan ayak sesleri geliyormuş. Mahalle bunu “köşkteki sinir hastalığı” diye konuşuyordu; aile doktoru da ilaç yazmıştı. Cenazeden sonra dosya “akıl hastalığına bağlı intihar” diye kapandı.',
      'Senden istenen üç şey: (1) lambaların titremesini kimin, nasıl yaptığını; (2) Cevdet Erim’in o gece neden uyandırılamayacak kadar derin uyuduğunu; (3) vanayı gece yarısından sonra kimin açtığını bulmak. Bunun için sayaç okumaları, ilaç kayıtları ve hastane nöbet çizelgesi gecenin saatlerini tutuyor; onları şüphelilerin “evdeydim, nöbetteydim, çıkmadım” sözleriyle karşılaştır.'
    ],
    supheliler: [
      { id: 'gl-nigar', ad: 'Nigar Erim', rol: '34, köşkün sahibi ve ölenin eşi.' },
      { id: 'gl-doktor', ad: 'Fahri Alkın', rol: '52, Çengelköy’de muayenehanesi olan, ailenin hekimi.' },
      { id: 'gl-rukiye', ad: 'Rukiye Sarı', rol: '49, yirmi üç yıldır köşkte çalışan hizmetçi.' },
      { id: 'gl-ortak', ad: 'Şefik Tunç', rol: '50, ölenin yirmi yıllık iş ortağı.' }
    ],
    belgeler: [
      {
        id: 'gl-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '15 Kasım 1972 Çarşamba, 07.40'], ['Yer', 'Kuzguncuk, Çarşı Cad. Erim Köşkü (ahşap, üç katlı)'], ['Düzenleyen', 'Kom. Muavini Sabri Okçu']],
        metin: [
          'Cevdet Erim (47) zemin kattaki çalışma odasında kanepede yatıyor; ceketli, ayakkabılı. Ölü muayenesine göre ölüm 00.00 ile 03.00 arası. Yüz ve dudaklar al renkte.',
          'Odanın tavanındaki havagazı lambasının vanası tam açık, lamba yanmamış. Pencere kapalı, kapı aralık. Gaz kokusunu 06.30’da hizmetçi Rukiye Sarı fark edip kapıyı açmış; gaz idaresinin memuru 06.40’ta sayacı okumuştur.',
          'Masada yarısı içilmiş bir bardak süt, kenarında çözülmemiş beyaz bir tortu. Masada not ya da mektup yok.',
          'Çatı katı: kapı kilitli değil. Tozun üzerinde taze izler: bir kadın ayağı, 38 numara lastik terlik. Köşede eski bir gaz sobası, hortumu duvardaki hatta bağlı. Sobanın yanında kenarı kırık, “R” harfi kazınmış emaye bir fincan; içinde soğumuş çay.',
          'Köşkün bütün hattı zemin kattaki tek sayaçtan beslenir. Salon, koridor lambaları ve çatıdaki soba aynı hattadır. İdare mühendisine göre çatıdaki soba açılınca hattın basıncı düşer; lambalar kısılıp titrer.',
          'Evde o gece bulunanlar: Nigar Erim ve Rukiye Sarı. Akşam yemeğine gelenler: Şefik Tunç (22.00’de ayrıldı), Dr. Fahri Alkın (22.30’da ayrıldı).',
          'Ön kapı içeriden sürgülü. Arka (bahçe) kapısı kilitli; anahtarlarından biri olan Nigar Erim, anahtarını “iki gündür bulamadığını” söylüyor.'
        ]
      },
      {
        id: 'gl-ozet', grup: 'Olay yeri', tur: 'tablo', ad: 'Gecenin özeti: 14-15 Kasım (kesin bilinenler)',
        aciklama: 'Dosyayı açan kom. muavininin ilk özeti. Yalnız tutanaklarda ve raporlarda kesin yazanlar var; geri kalanı çelişkilerle ve ifadelerle dolacak.',
        sutunlar: ['Saat', 'Ne biliniyor', 'Nereden'],
        satirlar: [
          ['14 Kasım akşamı', 'Köşkte Nigar, Cevdet ve Rukiye var; akşam yemeğine iş ortağı Şefik Tunç ve aile hekimi Dr. Fahri Alkın gelmiş.', 'Olay yeri tutanağı'],
          ['22.00', 'Şefik Tunç köşkten ayrıldı.', 'Olay yeri tutanağı'],
          ['22.30', 'Dr. Fahri Alkın köşkten ayrıldı.', 'Olay yeri tutanağı'],
          ['23.45', 'Cevdet Erim cep defterine son notunu yazdı ve sayacı okudu: 2418,8.', 'Cep defteri'],
          ['00.30-02.30', 'Cevdet Erim bu aralıkta öldü: karbonmonoksit zehirlenmesi; kanda tedavi dozunun çok üstünde fenobarbital (uyku ilacı).', 'Otopsi raporu'],
          ['06.30-06.40', 'Rukiye gaz kokusunu fark edip kapıyı açtı; gaz idaresi memuru sayacı okudu: 2422,5.', 'Olay yeri tutanağı, sayaç kaydı'],
          ['?', 'Sorulacaklar: Lambaları kim titretti? Cevdet neden uyandırılamadı? Vana saat kaçta, kim tarafından açıldı?', 'Çelişkiler ve ifadeler']
        ]
      },
      {
        id: 'gl-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Otopsi raporu',
        alanlar: [['Tarih', '16 Kasım 1972'], ['Kurum', 'Adli Tıp, Üsküdar'], ['Maktul', 'Cevdet Erim']],
        metin: [
          'Ölüm nedeni karbonmonoksit zehirlenmesidir (karboksihemoglobin yüzde 62).',
          'Kanda ve mide içeriğinde fenobarbital bulundu. Kandaki düzey tedavi dozunun çok üstündedir; adam derin uykudaydı, uyandırılamazdı.',
          'Mide içeriği süt ve yemek artığıdır. Süt bardağındaki tortu da aynı ilaçtır.',
          'Vücutta mücadele izi yok. Ölüm 00.30 ile 02.30 arası.'
        ]
      },
      {
        id: 'gl-sayac', grup: 'Kayıtlar', tur: 'tablo', ad: 'Gaz idaresi sayaç okuma kaydı, abone 4118',
        aciklama: 'Kuzguncuk, Erim Köşkü. Ev halkı sayacı her gün okur, saatini yazmaz. 14–15 Kasım okumaları.',
        sutunlar: ['Okuma (m³)', 'Okuyan', 'Not'],
        satirlar: [
          ['2412,0', 'R. Sarı', '7 Kasım, haftalık okuma'],
          ['2418,2', 'R. Sarı', '14 Kasım, akşam yemeğinden önce'],
          ['2418,5', 'R. Sarı', '14 Kasım, Tunç Bey çıkınca'],
          ['2418,7', 'R. Sarı', '14 Kasım, doktor çıkınca'],
          ['2418,8', 'C. Erim', '14 Kasım, “son kontrol”; el yazısı Cevdet Bey’in'],
          ['2422,5', 'İ. Kurtul (memur)', '15 Kasım, gaz kokusu ihbarı'],
          ['Ekler', 'Ek-4: çatı katı ek hat başvurusu ve 6 fotoğraf', 'Ek-3 ile Ek-5 arasında Ek-4 yok']
        ]
      },
      {
        id: 'gl-defter', grup: 'Evden', tur: 'el', ad: 'Cevdet Erim’in cep defteri',
        satirlar: [
          { t: '22 Eylül. İlk kez gece lambalar kısıldı; salon, koridor. Nigar “rüzgâr” dedi. Gaz lambası rüzgârla kısılmaz.' },
          { t: '3 Ekim Salı. Titreme 21.10. Tavandan ayak sesi, tahta gıcırdadı. Nigar ve Alkın salondaydı, ikisi de duymadı. Alkın: “yorgunluk, bromür yazarım.”' },
          { t: '10 Ekim Salı. Titreme yok. Alkın akşam gelmedi.' },
          { t: '17 Ekim Salı. Titreme 21.00. Sayaç akşam 2415,0, titremeden sonra 2415,4. Alkın yine oradaydı.' },
          { t: '31 Ekim Salı. Titreme 21.20. Çatıya çıktım, kimse yok. Soba soğuk, ama köşede ıslak bir bez.' },
          { t: '7 Kasım Salı. Titreme. Hepsi Salı. Salı akşamları Alkın muayeneye gelir. Nigar “tesadüf” diyor.' },
          { t: '9 Kasım. Alkın beni “Bakırköy’e göstermek” istiyor. İki ay önce bana ilaç yazdı. Ben hasta değilim.' },
          { t: '12 Kasım. Avukat Nihat Özgür ile görüştüm. Titreme notlarımı ve sayaç okumalarımı getir dedi. Çarşamba 10.00 savcılık. Nigar’a söylemem.' },
          { t: '14 Kasım Salı. Titreme 21.30, Alkın’ın gözleri önünde. “Sanrı” dedi. 23.45, sayaç 2418,8. Rukiye süt getirdi, tadı acı. İçtim. Yarın 10.00. Defter yanımda.' }
        ]
      },
      {
        id: 'gl-vizit', grup: 'Kayıtlar', tur: 'tablo', ad: 'Dr. Fahri Alkın vizit defteri, Ekim–Kasım 1972',
        aciklama: 'Çengelköy muayenehanesinden alındı. Erim ailesine ait satırlar.',
        sutunlar: ['Tarih', 'Hasta', 'Yakınma ve teşhis', 'İlaç'],
        satirlar: [
          ['3 Ekim Salı, 19.30', 'Nigar Erim', 'Uykusuzluk, çarpıntı. Sinir yorgunluğu.', 'Bromür'],
          ['5 Ekim Perşembe', 'Cevdet Erim', 'Lambalar titriyor, çatıda ayak sesi. İşitsel sanrı?', 'Luminal 15 mg, geceleri 1'],
          ['19 Ekim Perşembe', 'Cevdet Erim', 'Yakınma sürüyor. Uzman görüşü gerekli.', 'Luminal 15 mg, geceleri 2'],
          ['31 Ekim Salı, 19.30', 'Nigar Erim', 'Düzelme var.', '-'],
          ['9 Kasım Perşembe', 'Cevdet Erim', 'Hacir için rapor taslağı hazırlandı, Bakırköy’e sevk.', '-'],
          ['14 Kasım Salı', 'Erim ailesi', 'Akşam yemeği ve vizit, evde.', '-']
        ]
      },
      {
        id: 'gl-hesap', grup: 'Kayıtlar', tur: 'tablo', ad: 'Erim–Tunç İnşaat hesap özeti',
        aciklama: 'Şirketin 1972 kasa defterinden. Muhasebeci Salih Kuru’nun tutanağı.',
        sutunlar: ['Tarih', 'İşlem', 'Tutar (TL)'],
        satirlar: [
          ['12 Mart 1972', 'Kasadan Ş. Tunç hesabına, açıklamasız', '120.000'],
          ['3 Temmuz 1972', 'Kasadan Ş. Tunç hesabına, açıklamasız', '140.000'],
          ['19 Eylül 1972', 'Kasadan Ş. Tunç hesabına, açıklamasız', '120.000'],
          ['9 Kasım 1972', 'C. Erim’in ihtarı: toplam 380.000 TL 15 günde iade edilecek, aksi hâlde suç duyurusu', '-']
        ]
      },
      {
        id: 'gl-nigar1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Nigar Erim (1)', kisi: 'Nigar Erim',
        satirlar: [
          { k: 'C', id: 'gl-ng1a', t: 'Lambaların titrediğini ve çatıdaki ayak seslerini yalnız ben duydum. Kocam bana “deli misin” dedi. Doktora giden de ilacı içen de bendim.' },
          { k: 'C', id: 'gl-ng1b', t: 'O gece dokuzdan sonra yukarı çıktım, Rukiye uyku ilacı verdi. Sabaha kadar çıkmadım.' },
          { k: 'C', id: 'gl-ng1c', t: 'Arka kapının anahtarını iki gündür bulamıyorum, bir yere düşürdüm.' },
          { k: 'C', id: 'gl-ng1d', t: 'Cevdet babamın köşkünü yıktırıp apartman yaptırmak istiyordu. İzin vermezdim; ama onu öldürmedim.' },
          { k: 'G', t: 'Doktorun adı anılınca evlilik yüzüğünü parmağında çeviriyor.' }
        ]
      },
      {
        id: 'gl-doktor1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Fahri Alkın', kisi: 'Fahri Alkın',
        satirlar: [
          { k: 'C', id: 'gl-dk1a', t: 'Salı akşamı 22.30’da köşkten çıktım, doğruca Üsküdar Devlet Hastanesi’ne gittim. 23.00’ten sabah yediye kadar nöbetteydim.' },
          { k: 'C', id: 'gl-dk1b', t: 'Nigar Hanım’ın sinir yorgunluğunu tedavi ettim. Başka hastalarım hakkında hekim sırrı gereği konuşmam.' },
          { k: 'C', id: 'gl-dk1c', t: 'Salıları evde yemeğe davet edilirdim; ön kapıdan girer, ön kapıdan çıkardım.' },
          { k: 'G', t: 'Çantasını dizinin üstünde tutuyor, kilidini kurcalıyor.' }
        ]
      },
      {
        id: 'gl-rukiye1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Rukiye Sarı (1)', kisi: 'Rukiye Sarı',
        satirlar: [
          { k: 'C', id: 'gl-rk1a', t: 'Çatıya hiç çıkmadım. Bel fıtığım var, merdiven çıkamam; çamaşırı bile aşağıda asarım.' },
          { k: 'C', id: 'gl-rk1b', t: 'Sayacı Bey öyle istediği için günde birkaç kez yazardım: yemekten önce 18.30’da, Tunç Bey 22.00’de, doktor 22.30’da çıkınca. Saatini deftere yazmazdım.' },
          { k: 'C', id: 'gl-rk1c', t: 'Cevdet Bey’e her gece saat on bir buçukta süt götürürdüm. O gece de götürdüm.' },
          { k: 'C', id: 'gl-rk1d', t: 'Hanım’ın kapısında sabaha kadar yattım. Sabah 06.30’da gaz kokusunu duydum.' },
          { k: 'G', t: 'Dizini ovuşturuyor; ellerini önlüğüne siliyor.' }
        ]
      },
      {
        id: 'gl-ortak1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Şefik Tunç', kisi: 'Şefik Tunç',
        satirlar: [
          { k: 'C', id: 'gl-sf1a', t: 'Cevdet’le aramızda para meselesi yoktu. Yirmi yıllık ortağımdı.' },
          { k: 'C', id: 'gl-sf1b', t: 'Yemekten sonra 22.00’de çıktım, Beyoğlu’na, Hacı Salih’e. Arkadaşlarla gece yarısından sonra yarım saat daha oturduk.' },
          { k: 'C', id: 'gl-sf1c', t: 'Köşkü yıktırmak Cevdet’in fikriydi, ben de tutuyordum. Nigar karşıydı.' },
          { k: 'G', t: 'Altın kol düğmelerini düzeltiyor; konuşurken parmakları masayı tıkırdatıyor.' }
        ]
      },
      {
        id: 'gl-sira', grup: 'Kayıtlar', tur: 'bulmaca', tip: 'eslestir', ad: 'Sayaç okumaları ve saatler',
        aciklama: 'Ev halkı sayacı okuyup rakamı yazmış ama saati yazmamış. Hangi okumanın hangi saatte yapıldığını, ifadelerdeki, defterdeki ve tutanaktaki saatlerden çıkar.',
        solBaslik: 'Okuma (m³)',
        sagBaslik: 'Saat',
        sol: [
          { id: 'o1', t: '2418,2' },
          { id: 'o2', t: '2418,5' },
          { id: 'o3', t: '2418,7' },
          { id: 'o4', t: '2418,8' },
          { id: 'o5', t: '2422,5' }
        ],
        sag: [
          { id: 't1', t: '18.30' }, { id: 't2', t: '22.00' }, { id: 't3', t: '22.30' },
          { id: 't4', t: '23.45' }, { id: 't5', t: '06.40' }, { id: 't6', t: '00.40' }
        ],
        dogru: { o1: 't1', o2: 't2', o3: 't3', o4: 't4', o5: 't5' },
        acar: ['gl-debi'],
        basari: 'Okumalar yerine oturdu. 23.45’te 2418,8, sabah 06.40’ta 2422,5. Aradaki fark gaz idaresi mühendisinin masasına gönderildi; hesabı geri geldi.'
      },
      {
        id: 'gl-debi', grup: 'Kayıtlar', tur: 'rapor', ad: 'Gaz idaresi debi ve zaman hesabı', kilitli: true,
        alanlar: [['Tarih', '17 Kasım 1972'], ['Konu', 'Abone 4118, 14–15 Kasım gecesi tüketim'], ['Hazırlayan', 'Müh. Aydın Yaman, Gaz İdaresi Teknik Müdürlüğü']],
        metin: [
          'Çalışma odası lambasının vanası tam açıkken debi 0,62 m³/saattir (16 Kasım denemesi).',
          '23.45’te sayaç 2418,8, 06.40’ta 2422,5; artış 3,7 m³. 3,7 bölü 0,62 yaklaşık 5,97 saattir; vana 00.40 civarında (artı eksi 10 dakika) açılmıştır.',
          '23.45 ile 00.40 arasında sayaç artışı yok denecek kadar azdır: bu sürede ne çatıdaki soba ne başka bir lamba yanmıştır. Gaz yalnız çalışma odasında, vana açıldıktan sonra harcanmıştır.',
          'Vana odanın içinde, kapıdan üç adım uzaklıktadır ve tek elle açılır.'
        ]
      },
      {
        id: 'gl-rukiye2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Rukiye Sarı (2)', kisi: 'Rukiye Sarı', kilitli: true,
        satirlar: [
          { k: 'C', id: 'gl-rk2a', t: 'Çatıya çıktım, evet. Salı akşamları sobayı yakıp ayak sesi için dolaşırdım. Hanım öyle istedi: “Cevdet Bey’i biraz yoralım, doktor da görsün” dedi.' },
          { k: 'C', id: 'gl-rk2b', t: 'O salı akşamı doktor Bey bana yeni bir kutu verdi: “Bundan sonra beyin sütüne tek tablet koy, eskisi bitti.” Eski kutudaki haplar mavi, yeni kutudakiler sarıydı.' },
          { k: 'C', id: 'gl-rk2c', t: 'O gece sütün içine tek tablet attım. Bey “acı” dedi, yine de içti. Hanım’a ayrı hap verdim, kapısında sabaha kadar yattım; hiç çıkmadı.' },
          { k: 'G', t: 'Önlüğünün cebini yoklayıp duruyor; sesi kısık.' }
        ]
      },
      {
        id: 'gl-nigar2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Nigar Erim (2)', kisi: 'Nigar Erim', kilitli: true,
        satirlar: [
          { k: 'C', id: 'gl-ng2a', t: 'Kocamı delirtmek istedik, evet. Hacir kararı çıkarsa hisselerini ben yönetecek, satışı durduracaktım. Titremeleri Rukiye çatıdaki sobayla yaptı; salı akşamları, Fahri’nin geldiği günler. Tanık olsun diye.' },
          { k: 'C', id: 'gl-ng2b', t: 'Kimsenin ölmesini istemedim. Cevdet Bakırköy’de birkaç yıl yatacaktı, o kadar.' },
          { k: 'C', id: 'gl-ng2c', t: 'Arka kapı anahtarımı Fahri’ye ödünç vermiştim; salı akşamları komşular görmesin diye. Pazartesi geri istedim, “kaybolmuş” dedi.' },
          { k: 'G', t: 'Yüzüğünü çıkarıp masaya bırakıyor; ellerini birbirine kenetliyor.' }
        ]
      },
      {
        id: 'gl-nobet', grup: 'Kayıtlar', tur: 'tablo', ad: 'Üsküdar Devlet Hastanesi gece nöbet çizelgesi, Kasım 1972', kilitli: true,
        aciklama: 'Dahiliye servisi. Başhekimliğin arşivinden istendi.',
        sutunlar: ['Gece', 'Nöbetçi', 'Not'],
        satirlar: [
          ['13 Kasım Pazartesi', 'Dr. M. Tekin', '-'],
          ['14 Kasım Salı, 23.00–07.00', 'Dr. S. Savaş', 'Dr. F. Alkın ile takas; Alkın’ın telefonla ricası, 22.40’ta'],
          ['15 Kasım Çarşamba', 'Dr. A. Barış', '-']
        ]
      },
      {
        id: 'gl-bekci', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Tevfik Gür, Kuzguncuk gece bekçisi', kisi: 'Tevfik Gür', kilitli: true,
        satirlar: [
          { k: 'G', t: 'Tanık 63 yaşında; on dokuz yıldır Kuzguncuk bekçisi. İfade 18 Kasım’da alınmış, dosyaya işlenmemiş.' },
          { k: 'C', id: 'gl-bk1a', t: 'Gece yarısını çeyrek geçe Bahçe Sokağı’nda, köşkün arka kapısının önünde farları kapalı kısa, siyah bir Renault durdu.' },
          { k: 'C', id: 'gl-bk1b', t: 'Arabadan çantalı, şişmanca biri indi; arka kapıyı anahtarla açıp girdi. Yürüyüşünden tanıdım: salı akşamları gelen doktor Bey.' },
          { k: 'C', id: 'gl-bk1c', t: 'Bir saat sonra, biri on geçe aynı adam çıktı, kapıyı kilitledi, Çengelköy yönüne gitti. Şefik Bey’in iri Chevrolet’si sesinden belli olur; o değildi.' }
        ]
      },
      {
        id: 'gl-kutu', grup: 'Olay yeri', tur: 'rapor', ad: 'Laboratuvar: ilaç kutusu ve süt bardağı', kilitli: true,
        alanlar: [['Tarih', '20 Kasım 1972'], ['Numune', 'Rukiye Sarı’nın önlük cebinden alınan karton kutu; süt bardağı'], ['Laboratuvar', 'Kriminal Polis Laboratuvarı']],
        metin: [
          'Kutunun etiketi: “Luminal 15 mg, 20 tablet”. Üzerine elle “Dr. F. Alkın, gece 1 tablet, 14.XI” yazılmıştır; el yazısı muayenehane reçetelerinin yazısıyla aynıdır.',
          'İçindeki on dokuz tabletin her biri etikete aykırı olarak 100 mg fenobarbital içermektedir; yani yazılı dozun yaklaşık altı buçuk katı.',
          'Süt bardağındaki tortu ve mide içeriğindeki ilaç, bu tabletlerle aynı bileşimdedir.'
        ]
      }
    ],
    celiskiler: [
      { id: 'gl-c1', ifade: 'gl-rk1a', kanit: 'gl-olay', satir: 'm3', acar: ['gl-rukiye2'], sonuc: 'Rukiye Sarı çatıya hiç çıkmadığını, bel fıtığı yüzünden merdiven çıkamadığını söylemişti. Çatı katının tozunda taze bir kadın izi (38 numara lastik terlik) ve “R” harfi kazınmış bir fincan var; köşkte R harfli, kadın ve çatıya çıkabilen kişi o. Rukiye yeniden sorgulandı.' },
      { id: 'gl-c2', ifade: 'gl-ng1a', kanit: ['gl-vizit', 'gl-defter'], satir: { 'gl-vizit': ['r1', 'r2', 'r4'], 'gl-defter': ['s0', 's1', 's4'] }, acar: ['gl-nigar2', 'gl-nobet'], sonuc: 'Nigar Erim lambaların titremesinden ve çatıdaki ayak seslerinden yalnız kendisinin yakındığını, hasta ve ilaçta olanın kendisi olduğunu söylemişti. Dr. Alkın’ın vizit defterinde bu yakınmalarla muayene edilen ve ilaç yazılan kişi Cevdet Erim’dir; Cevdet’in kendi cep defteri de titremeleri ve ayak seslerini ilk duyanın kendisi olduğunu gösteriyor. Nigar yeniden sorgulandı; doktorun hastane nöbet çizelgeleri istendi.' },
      { id: 'gl-c3', ifade: 'gl-dk1a', kanit: 'gl-nobet', satir: 'r1', acar: ['gl-bekci', 'gl-kutu'], sonuc: 'Dr. Fahri Alkın 14 Kasım gecesi 23.00’dan sabaha kadar hastanede nöbette olduğunu söylemişti. Hastane çizelgesine göre o geceki nöbetçi Dr. Savaş: Alkın, köşkten çıktıktan on dakika sonra, 22.40’ta telefonla nöbetini ona devretmiş. Yani Alkın gece boyunca hastanede değildi. Ne yaptığı sorusuyla Kuzguncuk bekçisinin dosyaya işlenmemiş ifadesi ve Rukiye’den alınan ilaç kutusunun analizi dosyaya girdi.' },
      { id: 'gl-c4', ifade: 'gl-sf1a', kanit: 'gl-hesap', satir: ['r0', 'r1', 'r2', 'r3'], acar: [], sonuc: 'Şefik Tunç aralarında para meselesi olmadığını söylemişti. Şirket kasa defterine göre 1972’de üç kez, toplam 380.000 TL, Şefik’in hesabına açıklamasız aktarılmış; Cevdet Erim 9 Kasım’da bu paranın on beş günde iade edilmesini, yoksa suç duyurusu yapacağını yazılı ihtar etmiş. Bu, Şefik’in saklamak istediği sırdır; ama ölüm gecesi ile bir ilgisi çıkmadı.' }
    ],
    rapor: {
      katil: {
        soru: 'Cevdet Erim’i kim öldürdü?',
        secenekler: [
          { id: 'gl-nigar', t: 'Nigar Erim' }, { id: 'gl-doktor', t: 'Fahri Alkın' }, { id: 'gl-rukiye', t: 'Rukiye Sarı' },
          { id: 'gl-ortak', t: 'Şefik Tunç' }, { id: 'kimse', t: 'Kimse; sanrılı adam vanayı kendi eliyle açtı' }
        ],
        dogru: 'gl-doktor'
      },
      yontem: {
        soru: 'Nasıl?',
        secenekler: [
          { id: 'sut', t: 'Uyku ilacı güçlü tabletlerle değiştirilip süte katıldı; adam derin uykudayken gece yarısından sonra içeri girilip lambanın vanası açıldı ve oda kapatıldı.' },
          { id: 'soba', t: 'Çatı katındaki soba hattı çalışma odasının lambasına bağlanmıştı; gece yarısı soba açılınca gaz çalışma odasına geçip odayı doldurdu.' },
          { id: 'kendi', t: 'Sanrıların etkisindeki adam gece yarısı vanayı kendisi açtı; uyku ilacını fazla aldığı için kalkıp pencereyi açamadı ve gaz odayı doldurdu.' },
          { id: 'bogma', t: 'Adam süt içtikten sonra gece yarısı boğuldu; gaz ölümden sonra vana açılarak intihar gibi gösterildi ve pencere içeriden kapatıldı.' }
        ],
        dogru: 'sut'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'kanit', t: 'Maktul titreme gecelerini sayaç notlarıyla belgelemişti ve ertesi sabah savcılığa gidecekti; kurulan oyun açığa çıkacak, birden çok kişi yargılanacaktı.' },
          { id: 'satis', t: 'Maktul köşkü yıktırıp yerine apartman yaptıracaktı ve sözleşmeyi ertesi sabah imzalayacaktı; evin sahibi bunu her yolla engellemek istiyordu.' },
          { id: 'borc', t: 'Maktul şirket kasasından çekilen parayı fark etmişti ve ertesi sabah ortaklığı bozup suç duyurusunda bulunacaktı; zimmeti saklamak gerekiyordu.' },
          { id: 'miras', t: 'Maktulün ölümüyle hisseler ve köşk tek eşe kalacaktı; bu servet, evlilik dışı bir ilişkinin önündeki son engeli de kaldıracaktı.' }
        ],
        dogru: 'kanit'
      },
      kanit: {
        anahtar: ['gl-olay', 'gl-otopsi', 'gl-sayac', 'gl-defter', 'gl-vizit', 'gl-debi', 'gl-nobet', 'gl-bekci', 'gl-kutu', 'gl-rukiye2', 'gl-nigar2', 'gl-hesap'],
        agirlar: ['gl-debi', 'gl-nobet', 'gl-bekci', 'gl-kutu', 'gl-rukiye2', 'gl-olay', 'gl-vizit', 'gl-defter', 'gl-hesap'],
        agir: 3
      }
    },
    iz: {
      belge: 'gl-sayac', satir: 'r6',
      bulundu: 'Ekler satırında “Ek-4: çatı katı ek hat başvurusu ve 6 fotoğraf” yazıyor; dosyada Ek-3 ile Ek-5 yan yana. Arada, kurumuş bir karanfil yaprağı. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: çatı soba hattının başvurusu ve fotoğrafları, 1980’de özel hastanesini açan hekimin işine yaradı. Sayfa 1980 baharında çıkarıldı.',
      kart: {
        baslik: 'Dosya zimmet kartı: 1972/1115',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '14.12.1972 | giriş | Ş. Ayhan    | -',
          '03.06.1975 | çıkış | Ş. Ayhan    | N.Ö.',
          '10.06.1975 | iade  | Ş. Ayhan    | N.Ö.',
          '28.04.1980 | çıkış | H. Kalın    | T.B.',
          '19.11.1980 | iade  | H. Kalın    | T.B.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle. 1980 satırının yanında kurşun kalemle: “özel hastane ruhsatı, bilgi”.'
      }
    },
    itiraf: [
      'Dosya kapandı. Kısaca: Cevdet Erim’i aile hekimi Dr. Fahri Alkın öldürdü. Lambaların titremesi bir oyundu: Nigar ve Rukiye salı akşamları çatıdaki sobayı yakıp hattın basıncını düşürüyor, ayak sesi çıkarıyor, Dr. Alkın da “sinir hastalığı” diyerek Cevdet’e uyku ilacı yazıyordu; amaç Cevdet’i hacir altına aldırmaktı. Cevdet 15 Kasım sabahı savcılığa gidip bunu belgeleriyle anlatacağını yazınca Alkın oyunun ortaya çıkmasından korktu.',
      'Kim ne zaman nerede? 22.00: Şefik Tunç çıktı. 22.30: Alkın çıktı; 22.40’ta hastane nöbetini telefonla devretti. 23.30: Rukiye, Alkın’ın verdiği yeni kutudan (etikette 15 mg, içinde 100 mg’lık haplar) bir tableti süte attı; Cevdet acı bulup içti, 23.45’te son notunu yazdı. 00.15: Alkın, Nigar’ın ona ödünç verdiği anahtarla arka kapıdan girdi. 00.40: Cevdet derin uykudayken çalışma odasının gaz vanasını açtı. 01.10: çıktı, kapıyı kilitledi. 06.30: Rukiye gaz kokusunu fark etti. Dava “akıl hastalığına bağlı intihar” diye kapanmıştı.',
      'Nigar Erim (88), Moda’daki evinde, bekçinin ifadesini ve ilaç kutusunun raporunu okuyunca çok uzun süre pencereden dışarı baktı.',
      '“Cevdet’i hacir altına aldıracaktık. Rukiye çatıda dolaşırdı, soba yanar, lambalar kısılırdı; Fahri de “yorgunluk” derdi. Ölmesini ben istemedim, bunu biliyorum. Arka kapının anahtarını Fahri’ye ben vermiştim.',
      'Fahri 1989’da, son günlerinde bana “o gece geri döndüm” dedi. Kutuyu değiştirmiş, vanayı açmış. Cevdet’in ertesi sabah savcıya gideceğini biliyordu. Ben ona Bakırköy’ü istemiştim, o ömür boyu hapisten korkmuştu. Otuz yedi yıl sustum, çünkü onun adı benimkine bağlıydı.”',
      'Rukiye Sarı 1991’de öldü. Çatı katındaki eski soba, köşk 1983’te yıkılırken sökülmüştü.'
    ]
  });

  var GL = {
    titreme: ['titre', 'kisil', 'soner', 'lamba', 'isik', 'sonuyor', 'gaz lamb', 'sallan', 'titriyor'],
    cati: ['cati', 'tavan', 'ayak ses', 'soba', 'yukari cik', 'gicir', 'dolas', 'terlik', 'fincan'],
    sayac: ['sayac', 'okuma', 'metrekup', 'tuketim', 'gaz idare', 'idare', 'rakam'],
    vana: ['vana', 'koku', 'gaz kokus', 'gaz ac', 'karbonmonoksit', 'havagaz', 'pencere', 'zehirlen', 'ceset', 'buldun'],
    sut: ['sut', 'bardak', 'tadi', ' hap ', ' hapi', ' hapl', 'ilac', 'luminal', 'tablet', 'kutu', 'fenobarbital', 'uyku', 'bromur', 'doz', 'sari', 'mavi'],
    anahtar: ['anahtar', 'arka kapi', 'bahce kapi', 'bahce sokak', 'surgu', 'kapidan gir', 'kapidan cik'],
    hacir: ['hacir', 'bakirkoy', 'akil hastan', 'delir', 'deli ', 'sanri', 'rapor', 'sinir', 'halusinasyon', 'yoralim'],
    satis: ['satis', 'yiktir', 'yikmak', 'apartman', 'hisse', 'insaat', 'tapu', 'babam', 'kosk', 'sozlesme'],
    para: k(K.para, ['zimmet', 'ihtar', '380', 'kasa', 'hesap', 'acik']),
    nobet: ['nobet', 'hastane', 'uskudar', 'takas', 'telefon'],
    araba: ['araba', 'renault', 'chevrolet', 'otomobil', 'bekci', 'gece yarisi', 'cengelkoy', 'bahcede', 'gorulme'],
    vizit: ['vizit', 'muayene', 'hasta', 'defter', 'sali', 'persembe'],
    nihat: ['avukat', 'nihat', 'savcilik', 'ozgur', 'sabah on'],
    nigar: ['nigar', 'hanim', 'esiniz', 'karisi', 'kocan', 'evli', 'erim hanim'],
    cevdet: ['cevdet', 'maktul', 'kocaniz', 'muteahhit', 'bay erim'],
    doktor: ['doktor', 'fahri', 'alkin', 'hekim'],
    rukiye: ['rukiye', 'hizmetci', 'hizmetci'],
    sefik: ['sefik', 'tunc', 'ortak', 'yemek'],
    ilis: ['ask', 'sevgili', 'iliski', 'kocasiz', 'evlenmek', 'gizli', 'yakin']
  };
  var GL_AGIR = ['gl-debi', 'gl-nobet', 'gl-bekci', 'gl-kutu', 'gl-rukiye2'];
  var GL_KONU = 'o gece, lambaların titremesi, çatıdaki ayak sesleri, sayaç, vana ve pencere, süt ve ilaç, arka kapı anahtarı, hacir, köşkün satışı, şirket parası';

  S.ornekEkle('gaz-lambasi', {
    _: [
      { baslik: 'Köşk', sorular: ['Lambalar ne zaman titriyordu?', 'Çatıdan ayak sesi gelir miydi?', 'Arka kapının anahtarı kimdeydi?', 'Cevdet Bey kimden şüpheleniyordu?'] },
      { baslik: 'Gece', sorular: ['Cevdet Bey’e son kim süt verdi?', 'Evden en son kim çıktı?', { q: 'Sayacı hangi saatlerde okudunuz?', gerek: { okundu: 'gl-sayac' } }, { q: 'Titremeler neden salı akşamları?', gerek: { okundu: 'gl-defter' } }] },
      { baslik: 'Belge', sorular: [{ q: 'Vizit defterinde Cevdet Bey ne yakınıyordu?', gerek: { okundu: 'gl-vizit' } }, { q: 'Kutudaki haplar kimin?', gerek: { belge: 'gl-kutu' } }] }
    ],
    'gl-nigar': [{ baslik: 'Nigar', sorular: ['Kocanızla aranız nasıldı?', 'Köşkü satmak istemiyor muydunuz?', 'Doktorla ilişkiniz nedir?'] }],
    'gl-doktor': [{ baslik: 'Fahri', sorular: ['Salıları neden evdeydiniz?', 'Cevdet Bey’i muayene ettiniz mi?', 'Nöbette miydiniz?'] }],
    'gl-rukiye': [{ baslik: 'Rukiye', sorular: ['Cevdet Bey’e süt kaçta götürdün?', 'Çatıya çıktın mı?', 'Sayacı neden her gün yazardın?'] }],
    'gl-ortak': [{ baslik: 'Şefik', sorular: ['Kasadan çekilen para ne?', 'Cevdet’le son görüşmeniz?', 'Yemekten sonra nereye gittiniz?'] }]
  });

  S.ekle('gl-nigar', {
    ad: 'Nigar', konuAdlari: GL_KONU, agirlar: GL_AGIR,
    serbest: ['Bunu bilmiyorum. [Gözlem: Yüzüğünü çeviriyor.]', 'Anlamadım. Cevdet’i mi soruyorsunuz, köşkü mü?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Nigar Erim. Bu köşk babamın, Ragıp Bey’in. Cevdet’le altı yıl evli kaldık.' },
      { id: 'aksam', k: k(K.aksam, ['yattin', 'yattiniz', 'uyudun']), ifade: { id: 'gl-ng1b', t: 'Dokuzdan sonra yukarı çıktım, sabaha kadar çıkmadım.' }, c: function (x) {
          if (x.goster('gl-rukiye2') || x.celiski('gl-c1')) return 'Rukiye bana uyku hapı verdi, kapıma yattı. Sabaha kadar çıkmadım. Gece yarısından sonra bir şey duymadım. [Gözlem: Gözünü masaya indiriyor.]';
          return 'O gece dokuzdan sonra yukarı çıktım, Rukiye uyku ilacı verdi. Sabaha kadar çıkmadım.';
        } },
      { id: 'titreme', k: k(GL.titreme, GL.cati), ifade: { id: 'gl-ng1a', t: 'Lambaların titrediğini ve çatı seslerini yalnız ben duydum; kocam bana “deli misin” dedi.' }, c: function (x) {
          if (x.goster('gl-vizit') || x.celiski('gl-c2')) return 'Cevdet de duyuyormuş, doğru. Doktorun defterinde yazıyor. [Gözlem: Yüzüğü çeviriyor.] Ben... Cevdet de duyuyordu, evet.';
          if (x.goster('gl-defter')) return 'Kocam bunları not ediyormuş, bilmiyordum. Ben duyardım. “Rüzgâr” derdi. [Gözlem: Sesi alçalıyor.]';
          return 'Lambalar geceleri kısılırdı. Çatıdan ayak sesi gelirdi. Yalnız ben duydum. Kocam bana “deli misin” dedi.';
        } },
      { id: 'anahtar', k: GL.anahtar, ifade: { id: 'gl-ng1c', t: 'Arka kapının anahtarını iki gündür bulamıyorum.' }, c: function (x) {
          if (x.goster('gl-nigar2') || x.celiski('gl-c2')) return 'Fahri’ye vermiştim. Salı akşamları kimse görmesin diye. Sonra “kaybolmuş” dedi. Ben de size “bulamıyorum” dedim.';
          return 'Arka kapının anahtarını iki gündür bulamıyorum, bir yere düşürdüm.';
        } },
      { id: 'satis', k: GL.satis, ifade: { id: 'gl-ng1d', t: 'Köşkün yıktırılmasına izin vermezdim.' }, c: 'Cevdet babamın köşkünü yıktırıp apartman yaptırmak istiyordu. Şefik’le ikisi planlamıştı. İzin vermezdim; ama onu öldürmedim. [Gözlem: Pencereye bakıyor.]' },
      { id: 'hacir', k: GL.hacir, c: function (x) {
          if (x.goster('gl-nigar2') || x.celiski('gl-c2')) return 'Hacir kararı çıksa hisselerini ben yönetecektim, satış dururdu. Doğru. Kimse ölsün istemedim.';
          return 'Doktor sinirlerimin bozuk olduğunu söyledi, bromür yazdı. Hacir mi? Kimden söz ediyorsunuz?';
        } },
      { id: 'doktor', k: GL.doktor, c: function (x) {
          if (x.goster('gl-nobet') || x.goster('gl-bekci')) return '[Gözlem: Uzun bir sessizlik.] Fahri o gece... Bilmiyorum. Bana nöbette olduğunu söylemişti.';
          if (x.goster('gl-nigar2') || x.celiski('gl-c2')) return 'Fahri bana iyi geldi. Sonra... yakınlaştık. Bunu söylemek zorunda mıydım? [Gözlem: Yüzüğünü masaya bırakıyor.]';
          return 'Fahri Bey ailenin doktoru. Babam zamanından beri. Çok yardımı oldu.';
        } },
      { id: 'rukiye', k: GL.rukiye, c: 'Rukiye benim sütninem gibidir, yirmi üç yıldır bu evde. Her gece Cevdet’e süt götürür.' },
      { id: 'sefik', k: GL.sefik, c: 'Şefik bey akşam yemeğine geldi, erken gitti. Cevdet’le bir tartışma olmadı; en azından ben duymadım.' },
      { id: 'cevdet', k: k(GL.cevdet, ['kocanla', 'evliliginiz', 'aran', 'kocam']), c: 'Cevdet zeki ve sabırlı bir adamdı. Sayaç okumak, ölçmek, not tutmak onun huyuydu.' },
      { id: 'sayac', k: GL.sayac, c: 'Sayacı hep Rukiye okurdu. Cevdet de bakardı.' },
      { id: 'sut', k: GL.sut, c: function (x) { return x.goster('gl-kutu') ? 'Kutu mu? [Gözlem: Raporu okurken elini ağzına götürüyor.] Bilmiyordum. Tabletlerin... bunu bilmiyordum.' : 'Cevdet gece süt içerdi. Rukiye götürürdü. Ben karışmazdım.'; } },
      { id: 'vana', k: GL.vana, c: 'Sabah Rukiye’nin bağırışıyla indim. Oda gaz kokuyordu. Cevdet kanepedeydi.' },
      { id: 'araba', k: GL.araba, c: function (x) { return x.goster('gl-bekci') ? 'Bekçi mi görmüş? [Gözlem: Başını iki yana sallıyor.] Ben yukarıdaydım.' : 'Gece sokakta ne olduğunu bilmem.'; } },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('gl-bekci') ? 'O gece yalnızca bir kişi gelip gitti. Başka bir şey söylemeyeceğim.' : 'Belki Şefik. Cevdet’le arasında para vardı, duydum. Ya da kocam kendi kendini...'; } },
      { id: 'katil', k: K.katil, c: function (x) {
          if (x.agir() >= 3) return 'Ben öldürmedim. Delirtmeye çalıştım, bunu söyledim. Öldürmedim. [Gözlem: Sesi çatlıyor.]';
          return 'Cevdet’i ben mi? Aklınızı mı kaçırdınız? [Gözlem: Yüzüğü çeviriyor.]';
        } }
    ],
    devam: { aksam: true, titreme: true, hacir: 'Daha fazla konuşmak istemiyorum.' },
    belge: {
      'gl-vizit': '[Gözlem: Beşinci satıra bakıyor.] Hacir taslağı... Ben bunu bilmiyordum.',
      'gl-defter': '“Alkın hep oradaydı.” [Gözlem: Parmaklarını birbirine kenetliyor.]',
      'gl-kutu': '[Gözlem: Raporu bırakıp dışarı bakıyor.]',
      'gl-rukiye2': 'Rukiye... Beni korumak istemiş. Yanlış yapmış.',
      'gl-bekci': 'Bahçe sokağı... Bekçi yanılmış olabilir.',
      'gl-debi': '00.40... O saatte ben uyuyordum.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  S.ekle('gl-doktor', {
    ad: 'Fahri', konuAdlari: GL_KONU, agirlar: GL_AGIR,
    serbest: ['Hekim sorusuz cevap vermez. Net sorun.', 'Anlamadım. Tıbbi bir şey mi soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Fahri Alkın. Yirmi beş yıldır hekimim. Çengelköy’de muayenehanem var, Üsküdar Devlet’te de çalışırım.' },
      { id: 'aksam', k: k(K.aksam, GL.nobet), ifade: { id: 'gl-dk1a', t: 'Salı akşamı 22.30’da çıktım, 23.00’ten sabah yediye kadar nöbetteydim.' }, c: function (x) {
          if (x.goster('gl-nobet') || x.celiski('gl-c3')) return 'Nöbetimi bir arkadaşımla değiştirdim, evet. Yorgundum, eve gittim, yattım. Bunu söylememek hatalıydı. [Gözlem: Çantasının kilidini kurcalıyor.]';
          return 'Salı akşamı 22.30’da köşkten çıktım, doğruca Üsküdar Devlet Hastanesi’ne gittim. 23.00’ten sabah yediye kadar nöbetteydim.';
        } },
      { id: 'vizit', k: GL.vizit, ifade: { id: 'gl-dk1b', t: 'Başka hastalarım hakkında konuşmam.' }, c: function (x) {
          if (x.goster('gl-vizit')) return 'Defterim. Cevdet Bey yakınmıştı, evet; ben de ilaç yazdım. Tıbbi sanrı olasılığı vardı. Bir hekim ihtiyatlı olur.';
          return 'Nigar Hanım’ın sinir yorgunluğunu tedavi ettim. Başka hastalarım hakkında hekim sırrı gereği konuşmam.';
        } },
      { id: 'hacir', k: GL.hacir, c: function (x) {
          if (x.goster('gl-vizit') || x.goster('gl-nigar2')) return 'Rapor taslağı hazırladım. Bir hekim hastasının tedavisi için hukuki yolları da düşünür. Ailenin isteğiydi.';
          return 'Sinir yorgunluğu yaygın bir hastalıktır. Daha fazlasını söylemem.';
        } },
      { id: 'sut', k: GL.sut, c: function (x) {
          if (x.goster('gl-kutu') || x.celiski('gl-c3')) return 'Luminal ürettiği yazı bende yok. O kutu benim değildir. [Gözlem: Gözleri kutunun yazı satırında duruyor.]';
          return 'Luminal bildiğiniz bir hap. Cevdet Bey’e gece bir tablet yazmıştım.';
        } },
      { id: 'anahtar', k: GL.anahtar, ifade: { id: 'gl-dk1c', t: 'Ön kapıdan girer, ön kapıdan çıkardım.' }, c: function (x) {
          if (x.goster('gl-nigar2') || x.goster('gl-bekci')) return 'Nigar Hanım bana arka kapının anahtarını ödünç vermişti; komşular görmesin diye. Kaybettim, sonra. [Gözlem: Çantasını kapıyor.]';
          return 'Salıları evde yemeğe davet edilirdim; ön kapıdan girer, ön kapıdan çıkardım.';
        } },
      { id: 'nigar', k: GL.nigar, c: function (x) { return (x.goster('gl-nigar2') || x.celiski('gl-c2')) ? 'Nigar Hanım hastamdı. Hastayla aramda ancak hekimlik vardı. [Gözlem: Yutkunuyor.]' : 'Nigar Hanım hassas bir kadındır. Sinirleri zayıf.'; } },
      { id: 'cevdet', k: GL.cevdet, c: 'Cevdet Bey’i sevmezdim demem. Ama inatçıydı, her şeyi ölçerdi.' },
      { id: 'titreme', k: k(GL.titreme, GL.cati), c: function (x) { return (x.goster('gl-defter') || x.goster('gl-rukiye2')) ? 'Salı akşamları lambalar kısılırdı, evet, ben de gördüm. “Yorgunluk” dedim. Başka ne diyecektim?' : 'Lambaların kısılması gaz basıncının işi olabilir. Bir hekimin işi değil.'; } },
      { id: 'rukiye', k: GL.rukiye, c: function (x) { return x.goster('gl-rukiye2') ? 'Rukiye mi? Bir hizmetçinin sözü... [Gözlem: Gözlerini kısıyor.] Hasta bakımında yanlış anlayabilir.' : 'Rukiye iyi bir kadın. Süt işini bilir.'; } },
      { id: 'sefik', k: GL.sefik, c: 'Şefik Bey’le aynı sofrada oturdum. Cevdet Bey’le para meselesi vardı sanırım, ima ettiler.' },
      { id: 'vana', k: GL.vana, c: 'Sabah haber geldi. Hekim olarak intihar ihtimalini düşündüm; sanrı yaşayan adamlar için bu ender değildir.' },
      { id: 'araba', k: ['renault', 'araba', 'otomobil', 'bekci', 'cengelkoy'], c: function (x) { return x.goster('gl-bekci') ? 'Çengelköy’de benden başka Renault yok mu? Karanlıkta bekçi kimi tanır? [Gözlem: Parmaklarını masaya vuruyor.]' : 'Evet, Renault sürerim. Gece eve gittim.'; } },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('gl-hesap') ? 'Şefik. Kasadan para çekmiş. Cevdet’in ihtarı onu sıkıştırıyordu.' : 'Cevdet Bey kendi kendine zarar verdi, bir hekim olarak bunu düşünürüm.'; } },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Çantasını masaya bırakıyor, kilidini açıp kapatıyor.] Cevdet Bey ertesi sabah savcıya gidecekti. Sayaç defterini, avukatı biliyordum. Bakırköy raporu o zaman bana dönecekti.',
            'Salı akşamı Rukiye’ye 100 miligramlık tabletlerin olduğu kutuyu verdim. Hanım’ın ricasıyla uyku hapı dedim. Nöbetimi 22.40’ta başkasına devrettim.',
            'On ikiyi çeyrek geçe arka kapıdan girdim; uyuyordu. Vanayı açtım, pencereyi kapattım, bir saat bekledim. Çıkarken kapıyı kilitledim.'
          ], 'Ben hekimim. Hayat kurtarırım, almam. [Gözlem: Gözünü çantasından ayırmıyor.]');
        }
      }
    ],
    devam: { aksam: true, vizit: true, katil: true },
    belge: {
      'gl-vizit': '[Gözlem: Beşinci satırı okuyor.] Hekim notu. Hastaya göre yazılır.',
      'gl-nobet': '[Gözlem: “22.40” satırında duruyor.] Takas, meslektaşlar arasında olağandır.',
      'gl-bekci': 'Bekçi yaşlı biri, gece, karanlık. Bu bir tanık değildir.',
      'gl-kutu': '[Gözlem: El yazısı satırına uzun süre bakıyor.] Başkası benim yazımı taklit edebilir.',
      'gl-rukiye2': 'Hizmetçiler hap renklerini karıştırır.',
      'gl-debi': '00.40... Ben yatmıştım.',
      'gl-defter': 'Cevdet Bey’in not defteri. Sanrılı bir adamın saplantısı.',
      'gl-hesap': 'Şefik’in işi. Bana sormayın.',
      _: 'Bu belge tıbbi bir şey içermiyor.'
    }
  });

  S.ekle('gl-rukiye', {
    ad: 'Rukiye', konuAdlari: GL_KONU, agirlar: GL_AGIR,
    serbest: ['Ben okumam yazmam bilmem efendim, işimi bilirim.', 'Anlamadım. Süt mü soruyorsunuz, sayaç mı?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Rukiye Sarı. Yirmi üç yıldır bu köşkteyim. Hanım’ı çocukken ben büyüttüm.' },
      { id: 'aksam', k: k(K.aksam, ['kapisinda yat']), ifade: { id: 'gl-rk1d', t: 'Hanım’ın kapısında sabaha kadar yattım.' }, c: 'Hanım’a hap verdim, kapısında sabaha kadar yattım. Sabah 06.30’da gaz kokusunu duydum, Bey’in kapısını açtım.' },
      { id: 'cati', k: GL.cati, ifade: { id: 'gl-rk1a', t: 'Çatıya hiç çıkmadım, bel fıtığım var.' }, c: function (x) {
          if (x.celiski('gl-c1') || x.goster('gl-rukiye2')) return 'Çıktım, evet. Salı akşamları. Hanım istedi: “Cevdet Bey’i yoralım, doktor da görsün” dedi. Fincan benim. [Gözlem: Başını eğiyor.]';
          if (x.goster('gl-olay')) return 'Terlik benimdir, evde herkes lastik giyer. Ama çıkmadım. Belimle merdiven çıkılır mı efendim?';
          return 'Çatıya hiç çıkmadım. Bel fıtığım var, merdiven çıkamam; çamaşırı bile aşağıda asarım.';
        } },
      { id: 'sayac', k: GL.sayac, c: 'Bey öyle istedi, sayaca bakar, rakamı yazardım. Yemekten önce, misafir gidince, yatmadan. Saatini yazmazdım.' },
      { id: 'sut', k: GL.sut, ifade: { id: 'gl-rk1c', t: 'Cevdet Bey’e her gece saat on bir buçukta süt götürürdüm.' }, c: function (x) {
          if (x.goster('gl-rukiye2') || x.celiski('gl-c1')) return 'O salı doktor Bey yeni kutu verdi, tek tablet dedi. Sarı haplar. Süte attım. Bey “acı” dedi, içti. [Gözlem: Ellerini önlüğünde eziyor.]';
          return 'Cevdet Bey’e her gece saat on bir buçukta süt götürürdüm. O gece de götürdüm. Hanım’a ayrı hap, ayrı bardak.';
        } },
      { id: 'doktor', k: GL.doktor, c: function (x) { return x.goster('gl-rukiye2') ? 'Doktor Bey bana kutuyu kendi elleriyle verdi. “Dikkat et, bundan fazla verme” dedi. Ben ne bilirim hap dozunu?' : 'Doktor Bey salı akşamları gelirdi. Hanım’ın hastası.'; } },
      { id: 'anahtar', k: GL.anahtar, c: function (x) { return x.goster('gl-nigar2') ? 'Hanım anahtarı doktor Bey’e vermişti, bilirim. Arka kapıyı salı akşamları ona açardım zaten.' : 'Arka kapıyı akşam ben kilitlerim. O gece de kilitledim.'; } },
      { id: 'nigar', k: GL.nigar, c: 'Hanım çok çekti. Cevdet Bey köşkü yıktıracaktı, babasının hatırasını. Ben Hanım’ın yanındayım.' },
      { id: 'cevdet', k: GL.cevdet, c: 'Cevdet Bey hesapçıydı ama kötü adam değildi. Bana hiç bağırmadı.' },
      { id: 'sefik', k: GL.sefik, c: 'Şefik Bey akşam yemeğine geldi, saat onda gitti. Çantasını unuttu, geri döndü, sonra gitti.' },
      { id: 'titreme', k: GL.titreme, c: function (x) { return (x.celiski('gl-c1') || x.goster('gl-rukiye2')) ? 'Sobayı ben yakardım. Lambalar kısılınca Bey “yine” derdi, Hanım “sen yorgunsun” derdi.' : 'Lambalar kısılırdı, Hanım korkardı. Ben dua okurdum.'; } },
      { id: 'vana', k: GL.vana, c: 'Sabah koku vardı. Kapıyı açtım, camı açtım. Bey kanepedeydi. Çok bağırdım.' },
      { id: 'araba', k: GL.araba, c: 'Gece sokakta ne olduğunu bilmem. Yatmıştım, Hanım’ın kapısında.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('gl-kutu') ? '[Gözlem: Uzun bir sessizlik.] Hap... Hap yüzünden mi?' : 'Bilmiyorum efendim. Allah bilir.'; } },
      { id: 'katil', k: K.katil, c: function (x) {
          if (x.goster('gl-kutu')) return 'Ben hap verdim, öldürmek için değil. Doktor “uyusun” dedi. [Gözlem: Gözlerinden yaşlar akıyor.]';
          return 'Tövbe estağfurullah. Ben Bey’e süt götürürdüm, zehir götürmezdim.';
        } }
    ],
    devam: { aksam: true, cati: true, sut: true },
    belge: {
      'gl-olay': '[Gözlem: Üçüncü ve dördüncü satırlarda duruyor.] Fincan... [Gözlem: Boğazını temizliyor.]',
      'gl-kutu': '[Gözlem: Raporu okuyamıyor; bir süre eliyle dokunuyor.] Bu benim cebimdeki kutu.',
      'gl-sayac': 'Benim rakamlarım. Bey öyle istedi.',
      'gl-defter': 'Bey bunları yazıyormuş. Bilmezdim.',
      'gl-nigar2': 'Hanım konuşmuş. Yoruldu çok.',
      _: 'Ben okuma yazma bilmem, siz okuyun.'
    }
  });

  S.ekle('gl-ortak', {
    ad: 'Şefik', konuAdlari: GL_KONU,
    serbest: ['Avukatıma söylerim, sorunuzu anlamadım.', 'Bu konuda bir şey bilmiyorum.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Şefik Tunç. Müteahhidim. Cevdet’le yirmi yıldır Erim–Tunç İnşaat’ı yürütüyorduk.' },
      { id: 'aksam', k: k(K.aksam, ['hacisalih', 'haci salih']), ifade: { id: 'gl-sf1b', t: '22.00’de çıktım, Beyoğlu’nda arkadaşlarla yemek yedim.' }, c: 'Yemekten sonra 22.00’de çıktım, Beyoğlu’na, Hacı Salih’e. Arkadaşlarla gece yarısından sonra yarım saat daha oturduk. Sonra eve.' },
      { id: 'para', k: GL.para, ifade: { id: 'gl-sf1a', t: 'Cevdet’le aramızda para meselesi yoktu.' }, c: function (x) {
          if (x.goster('gl-hesap') || x.celiski('gl-c4')) return '[Gözlem: Kol düğmesini sıkıca düzeltiyor.] Peki. Kasadan 380.000 aldım. Borçtu, ödeyecektim. Cevdet ihtar çekti, evet, 9 Kasım’da. Öldürmek için değil, birkaç hafta istemek için gittim.';
          return 'Cevdet’le aramızda para meselesi yoktu. Yirmi yıllık ortağımdı.';
        } },
      { id: 'satis', k: GL.satis, ifade: { id: 'gl-sf1c', t: 'Köşkü yıktırmak Cevdet’in fikriydi, ben de tutuyordum.' }, c: 'Köşk Boğaz’ın en güzel arsası. Cevdet apartman yaptıracaktı, ortaklığımızın kârı oradaydı. Nigar karşıydı.' },
      { id: 'cevdet', k: GL.cevdet, c: 'Cevdet dürüst adamdı. Hesabı kuruşuna kadar bilirdi. Bu, benim için hep bir zorluktu.' },
      { id: 'nigar', k: GL.nigar, c: 'Nigar Hanım soğuk bir kadın. Köşkün evrakları onun elinde, evlenirken bile şartı vardı.' },
      { id: 'doktor', k: GL.doktor, c: function (x) { return x.goster('gl-vizit') ? 'Cevdet’le doktorun arası bozuktu. Cevdet “ilaç yazdı ama hasta değilim” derdi.' : 'Fahri Bey ailenin doktoru. Salı akşamları yemeğe gelir. Benimle pek konuşmaz.'; } },
      { id: 'rukiye', k: GL.rukiye, c: 'Rukiye Hanım köşkün direği. Kapıyı açan, süt veren, sayaç yazan.' },
      { id: 'hacir', k: GL.hacir, c: 'Cevdet’in “çatıda ses” dediğini duydum, hepimiz duyduk. Ben Cevdet’in yorgun olduğunu sandım.' },
      { id: 'titreme', k: k(GL.titreme, GL.cati), c: 'O yemek akşamı da lambalar bir kez titredi, Cevdet de Alkın da bakıştı. Ben bir şey demedim.' },
      { id: 'araba', k: GL.araba, c: function (x) { return x.goster('gl-bekci') ? 'Chevrolet’im ses çıkarır, bilirim. Ben gece yarısı Beyoğlu’ndaydım.' : 'Arabam Chevrolet. Kuzguncuk’ta herkes tanır.'; } },
      { id: 'vana', k: GL.vana, c: 'Sabah telefonla haber verdiler. Gaz kazası dediler, sonra intihar. İnanamadım.' },
      { id: 'sence', k: K.sence, c: 'Cevdet kendi kendine bir şey yapacak adam değildi. Ama kimin yaptığını da bilmem.' },
      { id: 'katil', k: K.katil, c: function (x) { return x.goster('gl-hesap') ? 'Para yüzünden öldürseydim kasadan değil, Cevdet’ten hesap sorulmasını istemezdim. Ben hırsızım, katil değilim. [Gözlem: Sesi sert.]' : 'Cevdet’i ben mi? Yirmi yıllık ortağımı mı? [Gözlem: Gülümsemeye çalışıyor.]'; } }
    ],
    devam: { para: true, aksam: 'Garsonlar tanıktır, sorun.' },
    belge: {
      'gl-hesap': '[Gözlem: Dördüncü satırı okuyor.] Muhasebeci ihtarı da dosyalamış...',
      'gl-bekci': 'Bekçi Chevrolet demedi mi? O sesli araba benim, ben gece yarısı değildim orada.',
      'gl-kutu': 'Hap işi benimle ilgisiz.',
      _: 'Bununla bir ilgim yok.'
    }
  });
})();
