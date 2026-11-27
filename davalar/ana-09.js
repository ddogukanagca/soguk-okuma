/* Dosya: ana-09 (Karanfil 09, Üçüncü Karanfil). Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'ana-09', ana: 9, zorluk: 2,
    no: 'Karanfil 09', tarih: '2 Mayıs 2026',
    baslik: 'Üçüncü Karanfil',
    yer: 'Florya, İstanbul',
    brifing: [
      'Rauf Ateşli (74), bu akşam 18.05’te Florya’daki Sahil Konağı Huzurevi’nde, odasında ölü bulundu. Dört gün önce bu birimin masasında ifade veren adam. Gazeteler akşama “üçüncü Karanfil” diyecek: yatağın yanındaki çay bardağının dibinde bir karanfil tanesi var. Çiçek yok. Ziyaretçi defterinde bugün için üç kayıt görünüyor.',
      'Hayri Kalın cumartesi olmasına rağmen gönüllü mesaiye gelmişti; akşam masanıza çay bırakmış, kalemleri hizalamış, ceketinizi askıya asmış. Arşivin kapı kaydı ve zimmet defteri de bugün için ayrıca istendi, çünkü ziyaretçi saatleri bütün kayıtları ilgilendiriyor. Savcı Ferda Aral.',
      'Kom. Bal, görevden uzaklaştırılmış olmasına rağmen öğleden sonra aynı huzurevine gitmiş. Bunu ben söylemiyorum, defter söylüyor. Ölümün saatini ve ziyaretçilerin sırasını birbirinden ayırın; sonra da hangisinin kim olduğunu.'
    ],
    supheliler: [
      { id: 'bal', ad: 'Tahsin Bal', rol: '64, komiser; görevden uzaklaştırılmış. 14.00-14.40 arasında huzurevinde.' },
      { id: 'ana9-hemsire', ad: 'Selma Taş', rol: '41, huzurevinin hemşiresi; ilaçları o dağıtır.' },
      { id: 'ana9-yegen', ad: 'Mine Ateşli', rol: '44, Rauf Ateşli’nin yeğeni ve tek yasal mirasçısı.' },
      { id: 'hayri', ad: 'Hayri Kalın', rol: '64, arşiv memuru. Tanık: o gün cumartesi mesaisinde arşivdeydi.' }
    ],
    belgeler: [
      {
        id: 'b9-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '2 Mayıs 2026, 19.10'], ['Yer', 'Florya, Sahil Konağı Huzurevi, zemin kat, 12 numaralı oda'], ['Düzenleyen', 'Polis Memuru Burak Aslan']],
        metin: [
          'Rauf Ateşli (74) yatağında sırtüstü, üstü örtülü bulundu. Hemşire Selma Taş 18.05’te akşam ilacını götürürken fark etmiş ve 112’yi aramıştır. Oda kapısı kilitli değildi; pencereler kapalı.',
          'Komodinin üstünde ince belli bir cam çay bardağı ve kaşık duruyor. Bardakta soğumuş çay artığı var, dibinde bir karanfil tanesi görülüyor. Odada çiçek, termos ya da ikinci bir bardak yok. Komodinin üstünde, bardağın yanında üstü boş bir A4 kâğıt ve kapağı açık bir tükenmez kalem duruyor.',
          'Huzurevinin mutfağı çayı poşetle ve semaverden verir; odada demlik yoktur. Odaya en son girenin kim olduğu bu aşamada bilinmiyor.',
          'Ziyaretçi defteri ve giriş kamerası kaydı alınmıştır (ayrı belgeler).'
        ]
      },
      {
        id: 'b9-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Adli tıp ön raporu',
        alanlar: [['Rapor', '3 Mayıs 2026'], ['Hekim', 'Dr. Gülsüm Aktaş'], ['Maktul', 'Rauf Ateşli, 74']],
        metin: [
          'Ölüm nedeni: solunum ve kalp durması. Kanda yüksek düzeyde bir yatıştırıcı etkisi var; kimyasal inceleme sürüyor. Yaşlı ve kalp hastası bir kişide bu düzey tek başına öldürücü olabilir. Dış etkiyle boğulma ya da darp bulgusu yok.',
          'Tahmini ölüm zamanı: 2 Mayıs, 16.30 ile 17.30 arası.',
          'Midede yarı sindirilmiş sıvı (çay) var. Yatıştırıcı içeren sıvı alındıktan sonra ölüm ortalama 45 ile 90 dakika arasında gelişir.'
        ]
      },
      {
        id: 'b9-defter', grup: 'Kayıtlar', tur: 'tablo', ad: 'Huzurevi ziyaretçi defteri (2 Mayıs)',
        aciklama: 'Resepsiyondaki güvenlik görevlisi her ziyaretçiyi deftere yazdırır. Kimlik ibrazı yalnız aile dışı ziyaretçiden istenir; “yakını” diyenlere kimlik sorulmaz.',
        sutunlar: ['Giriş', 'Çıkış', 'Ad soyad', 'Yakınlık', 'Not'],
        satirlar: [
          ['11.20', '11.50', 'Mine Ateşli', 'Yeğen', 'İmza okunuyor.'],
          ['14.00', '14.40', 'Tahsin Bal', 'Eski meslektaş', 'Polis kimliği gösterdi; imza okunuyor.'],
          ['16.10', '16.52', '(silik)', '“Oğlu”', 'İmza silik, el yazısı sola yatık. “Kimliğim evde, babam beni tanır” dedi; kimlik sorulmadı. Elinde bez bir termos çantası.']
        ]
      },
      {
        id: 'b9-kamera', grup: 'Kayıtlar', tur: 'tablo', ad: 'Huzurevi giriş kamerası (2 Mayıs)',
        aciklama: 'Resepsiyon ve kapı önü kamerası. Görüntü renkli ama düşük çözünürlüklü; yüzler gölgeli.',
        sutunlar: ['Saat', 'Görülen', 'Not'],
        satirlar: [
          ['11.18', 'Orta yaşlı bir kadın giriyor (Mine Ateşli olarak tanındı)', 'Sinirli görünüyor.'],
          ['11.52', 'Aynı kadın çıkıyor, mendille yüzünü siliyor', 'Taksiye biniyor.'],
          ['13.58', 'Uzun boylu, grisaçlı yaşlı bir erkek giriyor (Tahsin Bal olarak tanındı)', 'Sol eli cebinde.'],
          ['14.42', 'Aynı erkek çıkıyor, otoparktaki arabasına gidiyor', 'Hızlı yürüyor.'],
          ['16.08', 'Orta boylu, yaşlıca bir erkek giriyor; şapkalı, yüzü kameradan kaçıyor', 'Sağ elinde bez torba; sol eli ceketinin cebinde.'],
          ['16.53', 'Aynı erkek çıkıyor; sahile doğru yürüyor, araç görünmüyor', 'Sağ elinde torba hâlâ var; sol eli cepte.']
        ]
      },
      {
        id: 'b9-nufus', grup: 'Kayıtlar', tur: 'rapor', ad: 'Nüfus kaydı: Rauf Ateşli',
        alanlar: [['Doğum', '1952, Sivas'], ['Medeni hâl', 'Dul (eşi Hatice Ateşli, 2011’de ölmüş)'], ['Çocuk', 'Yok']],
        metin: [
          'Nüfus kaydına göre Rauf Ateşli’nin evlilikten ya da evlilik dışı kayıtlı hiçbir çocuğu yoktur. Tek kardeşi Rıza Ateşli 2003’te ölmüştür.',
          'Yasal mirasçı: kardeşinin kızı Mine Ateşli (1982). Terekesi: Moda’da bir daire ve bir banka hesabı.'
        ]
      },
      {
        id: 'b9-gunluk', grup: 'Kayıtlar', tur: 'tablo', ad: 'Huzurevi vardiya günlüğü ve ilaç çizelgesi (2 Mayıs)',
        aciklama: 'Gün vardiyasının hemşire günlüğü. İlaç dolabı kilitlidir, anahtar hemşirede durur. İlaç sayımı her vardiya sonunda yapılır.',
        sutunlar: ['Saat', 'Kayıt', 'İmza'],
        satirlar: [
          ['08.00', 'Oda 12: sabah ilaçları (kalp ilaçları) verildi, hasta uyanık.', 'S. Taş'],
          ['15.00', 'Ortak salonda çay saati. Rauf Bey salonda, çay içti; 15.25’te odasına döndü.', 'S. Taş'],
          ['16.15-16.50', 'Hemşire odası ve idari ofis: evrak, kısa mola.', 'S. Taş'],
          ['16.58', 'Oda 12: kapı aralık, hasta uyuyor görünüyor; bardak masada, bırakıldı.', 'S. Taş'],
          ['17.00', 'Akşam ilaç turu: Oda 12 atlandı (uyuyor).', 'S. Taş'],
          ['18.05', 'Oda 12: akşam ilacı için girildi, hasta ölü bulundu; 112 arandı.', 'S. Taş'],
          ['18.30', 'İlaç dolabı sayımı: diazepam 5 mg 50/50, kalp ilaçları tam. Dolapta lorazepam yoktur (huzurevi stoğunda bulunmaz).', 'S. Taş']
        ]
      },
      {
        id: 'b9-kapi', grup: 'Hayri’nin kayıtları', tur: 'tablo', ad: 'Arşiv iç kapı okuyucu kaydı (2 Mayıs, cumartesi)',
        aciklama: 'Arşiv iç kapısının kart okuyucu günlüğü. Cumartesi günleri yalnız gönüllü mesai kartları geçer. Sistem yalnız girişi ve çıkışı yazar.',
        sutunlar: ['Saat', 'Kart no', 'İşlem'],
        satirlar: [
          ['15.30', '0061', 'Arşiv iç kapı (giriş)'],
          ['18.00', '0061', 'Arşiv iç kapı (çıkış)'],
          ['—', '—', 'Başka kart okunmamış.']
        ]
      },
      {
        id: 'b9-zimmet', grup: 'Hayri’nin kayıtları', tur: 'tablo', ad: 'Arşiv zimmet ve iç işlem defteri (2 Mayıs)',
        aciklama: 'El yazısıyla tutulan defter: dik, düzgün, tek elden. İç işlemler raf düzeltmesi ve sayım gibi, dışarıya dosya çıkmayan işlerdir; karşı imza gerekmez.',
        sutunlar: ['Saat', 'İşlem', 'Yazan'],
        satirlar: [
          ['16.20', 'İç işlem: 2008/0715, raf D-21 → D-22 düzeltmesi', 'H. Kalın'],
          ['16.45', 'İç işlem: 2017/0306, sayfa sayısı yeniden sayıldı (97)', 'H. Kalın'],
          ['—', 'Başka işlem yok; dosya çıkışı ve iadesi olmamış.', '—']
        ]
      },
      {
        id: 'b9-sirala', grup: 'Kayıtlar', tur: 'bulmaca', tip: 'sirala', ad: 'Bir günün ziyaretleri ve ilaç saatleri',
        aciklama: 'Ziyaretçi defteri, kamera, vardiya günlüğü ve olay tutanağı aynı günün parçalarını tutuyor. Hepsini 2 Mayıs sabahından akşamına tek bir çizelgeye diz; çayın içildiği saat aralığını bu çizelge belirleyecek.',
        kartlar: [
          { id: 'a', t: 'Sabah ilaçları veriliyor; hasta uyanık', alt: '08.00, vardiya günlüğü' },
          { id: 'b', t: 'Mine Ateşli huzurevine giriyor', alt: '11.20, ziyaretçi defteri' },
          { id: 'c', t: 'Tahsin Bal huzurevine giriyor', alt: '14.00, ziyaretçi defteri' },
          { id: 'd', t: 'Tahsin Bal huzurevinden çıkıyor', alt: '14.40, ziyaretçi defteri' },
          { id: 'e', t: 'Ortak salonda çay saati; Rauf Bey çay içiyor', alt: '15.00, vardiya günlüğü' },
          { id: 'f', t: '“Oğlu” diye bir ziyaretçi giriyor, elinde termos çantası', alt: '16.10, ziyaretçi defteri' },
          { id: 'g', t: 'Aynı ziyaretçi çıkıyor', alt: '16.52, ziyaretçi defteri' },
          { id: 'h', t: 'Hemşire 12 numaralı odanın kapısını aralıyor', alt: '16.58, vardiya günlüğü' },
          { id: 'i', t: 'Akşam ilaç turu; Oda 12 atlanıyor', alt: '17.00, vardiya günlüğü' },
          { id: 'j', t: 'Hasta ölü bulunuyor, 112 aranıyor', alt: '18.05, olay tutanağı' }
        ],
        dogru: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'],
        acar: ['b9-kimya'],
        basari: 'Çizelge tamam: Rauf Bey 15.00’te hâlâ ortak salonda sağlıklı çay içiyor; Bal ondan yirmi dakika önce çıkmış. Odaya ikinci ziyaretçiden başka kimse çay getirmemiş. Kimyasal inceleme sonucu da dosyaya girdi.'
      },
      {
        id: 'b9-kimya', grup: 'Olay yeri', tur: 'rapor', ad: 'Kimyasal inceleme raporu: çay bardağı ve vücut sıvıları', kilitli: true,
        alanlar: [['Rapor', '3 Mayıs 2026'], ['Hazırlayan', 'Emniyet Kriminal Laboratuvarı'], ['Konu', '12 numaralı odadaki çay bardağı, kan ve mide içeriği']],
        metin: [
          'Bardak artığında ve mide içeriğinde lorazepam (benzodiazepin) yüksek konsantrasyonda bulunmuştur. Huzurevinin ilaç stoğunda lorazepam yoktur; stokta yalnız diazepam vardır ve sayım tamdır. İlaç dışarıdan getirilmiştir.',
          'Çay, demlikte demlenmiş siyah çaydır; huzurevi mutfağındaki poşet çay ya da semaver çayı değildir. Bardağın dibindeki karanfil tanesi (baharat, eugenol kalıntılı) çayın demlenmesi sırasında içine atılmıştır.',
          'Çayın içilmesinden ölüme kadar geçen süre kırk beş ile doksan dakikadır. Ölüm 16.30-17.30 arasında olduğundan çay en erken 15.00, en geç 16.45’te içilmiştir.'
        ]
      },
      {
        id: 'b9-baz', grup: 'Kayıtlar', tur: 'tablo', ad: 'Baz istasyonu ve geçiş kayıtları (2 Mayıs)', kilitli: true,
        aciklama: 'Mine Ateşli ve Tahsin Bal’ın telefonlarının baz istasyonu bölgeleri ve Bal’ın otoyol/site giriş kayıtları.',
        sutunlar: ['Saat', 'Kişi', 'Kayıt'],
        satirlar: [
          ['11.10-11.55', 'Mine Ateşli', 'Florya bölgesi'],
          ['12.40-18.30', 'Mine Ateşli', 'Moda bölgesi (kuaför 15.10-17.45, adisyon 17.48)'],
          ['13.55-14.45', 'Tahsin Bal', 'Florya bölgesi'],
          ['14.52', 'Tahsin Bal', 'Otoyol geçişi: Florya çıkışı'],
          ['15.38', 'Tahsin Bal', 'Ataşehir, site otopark bariyeri (giriş)'],
          ['15.40-18.20', 'Tahsin Bal', 'Ataşehir bölgesi; site bariyerinde çıkış yok']
        ]
      },
      {
        id: 'b9-bal1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Tahsin Bal (1)', kisi: 'Bal',
        satirlar: [
          { k: 'C', id: 'ba1a', t: 'Rauf Ateşli’yi ziyaret etmedim; adını yalnız duydum, bir huzurevinde olduğunu bile bilmiyordum.' },
          { k: 'C', id: 'ba1b', t: 'Rauf Ateşli babamın bir meslektaşıydı; aramızda ondan başka bir şey yok.' },
          { k: 'C', id: 'ba1c', t: 'Karanfil kim olursa olsun, bir tanığa zarar verecek biri olduğumu düşünmenizi kabul etmiyorum.' },
          { k: 'G', t: 'Sol elini ceketinin cebinde tutuyor.' }
        ]
      },
      {
        id: 'b9-bal2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Tahsin Bal (2)', kisi: 'Bal', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ba2a', t: 'Gittim. 14.00’te girdim, 14.40’ta çıktım. Babamın ortağıydı; 1994’teki kontak kararını babamın neden verdiğini sormak istedim.' },
          { k: 'C', id: 'ba2b', t: 'Rauf “Bana bir şey sorma Tahsin, bu iş ölürüm demez” dedi; kızdım, çıktım. O sırada canlıydı, salonda çay içmeye gidecekti.' },
          { k: 'C', id: 'ba2c', t: 'Eve, Ataşehir’e gittim; akşam beşe kadar çıkmadım. Yanık izimi insanlara göstermemeyi alışkanlık edindim; elimi cepte tutarım.' }
        ]
      },
      {
        id: 'b9-hemsire1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Selma Taş (1)', kisi: 'Selma',
        satirlar: [
          { k: 'C', id: 'he1a', t: 'Rauf Bey’in odasına bugün hiç girmedim; akşam ilacını götürürken onu bulduk.' },
          { k: 'C', id: 'he1b', t: 'Gün boyu koridordaydım, hasta odalarını kapılarından denetledim.' },
          { k: 'C', id: 'he1c', t: 'İlaç dolabı kilitlidir, anahtar bende durur; kimse yatıştırıcıya dokunamaz.' },
          { k: 'G', t: 'Önlüğünün cebindeki anahtar demetini çevirip duruyor.' }
        ]
      },
      {
        id: 'b9-hemsire2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Selma Taş (2)', kisi: 'Selma', kilitli: true,
        satirlar: [
          { k: 'C', id: 'he2a', t: '16.58’de girdim. Kapı aralıktı, oğlu denen adam çıkmıştı. Odada karanfil kokusu vardı; çiçek getirmemişti ama.' },
          { k: 'C', id: 'he2b', t: 'Rauf Bey yatağında uzanmıştı, uyuyor sandım. Nefesini dinlemedim, nabzına bakmadım. Bardağı da toplamadım.' },
          { k: 'C', id: 'he2c', t: 'Ölü bulunca korktum, girmediğimi söyledim. 17.00’de bakmış olsam belki kurtulurdu. Kimse bilmesin istedim.' }
        ]
      },
      {
        id: 'b9-yegen1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Mine Ateşli (1)', kisi: 'Mine',
        satirlar: [
          { k: 'C', id: 'ye1a', t: 'Amcamı iki aydır görmedim; bugün ziyaretine gitmedim.' },
          { k: 'C', id: 'ye1b', t: 'Amcamın mirasında gözüm yok; dairesi huzurevi giderlerine gitsin, bana bir şey kalmasın.' },
          { k: 'C', id: 'ye1c', t: 'Amcamı çok severdim; ölümünü duyunca bayıldım.' },
          { k: 'G', t: 'Mendilini avucunda büküp duruyor.' }
        ]
      },
      {
        id: 'b9-yegen2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Mine Ateşli (2)', kisi: 'Mine', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ye2a', t: 'Gittim: 11.20’de girdim, 11.50’de çıktım. Amcamdan Moda’daki daireyi bana yazmasını istedim; kavga ettik.' },
          { k: 'C', id: 'ye2b', t: 'Çıkarken ağlıyordum; Moda’ya döndüm, öğleden sonra kuaförde, akşam evdeydim.' },
          { k: 'C', id: 'ye2c', t: 'Borcum var; kredi kartlarım dört yüz seksen bin lira. Tek mirasçıyım, beni süzeceğinizi bildiğim için söylemedim.' }
        ]
      },
      {
        id: 'b9-hayri1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Hayri Kalın', kisi: 'Hayri',
        satirlar: [
          { k: 'C', id: 'hy1a', t: '2 Mayıs cumartesi gönüllü mesaiye geldim; 15.30’da girdim, 18.00’de çıktım. O saatler arşivdeydim.' },
          { k: 'C', id: 'hy1b', t: 'Rauf Bey’i geçen hafta ifade için geldiğinde gördüm. Huzurevine hiç gitmedim, gitmeyi de düşünmedim.' },
          { k: 'C', id: 'hy1c', t: 'Zimmet ve iç işlem defterine cumartesi günleri işlemleri saat saat yazarım.' },
          { k: 'G', t: 'Sol elindeki beyaz pamuk eldivenle çay tepsisini tutuyor.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'b9-c1', ifade: 'ba1a', kanit: 'b9-defter', satir: 'r1', acar: ['b9-bal2', 'b9-baz'], sonuc: 'Bal Rauf Ateşli’yi ziyaret etmediğini söylemişti; ziyaretçi defterinde 14.00-14.40 arasında “Tahsin Bal” yazıyor, kamera da onu çekmiş. Bal yeniden ifade verdi; telefon ve geçiş kayıtları istendi.' },
      { id: 'b9-c2', ifade: 'ye1a', kanit: 'b9-defter', satir: 'r0', acar: ['b9-yegen2'], sonuc: 'Mine bugün amcasını ziyaret etmediğini söylemişti; defterde 11.20-11.50 arasında adı yazıyor. Mine yeniden ifade verdi.' },
      { id: 'b9-c3', ifade: 'he1a', kanit: 'b9-gunluk', satir: 'r3', acar: ['b9-hemsire2'], sonuc: 'Selma Taş Rauf Bey’in odasına hiç girmediğini söylemişti; kendi vardiya günlüğünde 16.58’de “Oda 12: kapı aralık, hasta uyuyor görünüyor” yazıyor. Selma yeniden ifade verdi.' },
      { id: 'b9-c4', ifade: 'he1b', kanit: 'b9-gunluk', satir: 'r2', acar: [], sonuc: 'Selma gün boyu koridorda olduğunu söylemişti; günlükte 16.15-16.50 arası hemşire odasında ve idari ofiste. “Oğlu” denen ziyaretçi tam bu aralıkta odadaydı.' }
    ],
    rapor: {
      sorular: [
        {
          id: 'bal', soru: 'Bal, Rauf Ateşli’yi öldürdü mü?',
          secenekler: [
            { id: 'hayir', t: 'Hayır; Bal 14.40’ta çıktı, çay üçten sonra içilmiş ve o saatlerde Ataşehir’deydi.' },
            { id: 'evet', t: 'Evet; son görüşen oydu ve ilacı kendisi getirmiş olmalı.' },
            { id: 'sonra', t: 'Hayır; ama ölümden sonra odaya girip bardağı bırakan oydu.' },
            { id: 'oglu', t: 'Evet; kamerada sol eli cepte görünen adam odur, “oğlu” diyerek girdi.' }
          ],
          dogru: 'hayir',
          ret: 'Savcı: “Bal’ın çıkış saati ile çayın içildiği saat aralığını yan yana koyun; sonra ikinci ziyaretçinin giriş saatini ve Bal’ın o saatteki yerini.”'
        },
        {
          id: 'oglu', soru: 'İkinci ziyaretçi gerçekten Rauf Ateşli’nin oğlu muydu?',
          secenekler: [
            { id: 'degil', t: 'Hayır; nüfus kaydına göre Rauf Ateşli’nin hiç çocuğu yoktur, “oğlu” demek kimliğini saklamak içindi.' },
            { id: 'olabilir', t: 'Belirsiz; kimlik sorulmadığı için kimin geldiği kayıttan bilinemez, kayıtsız bir oğlu olabilir.' },
            { id: 'bal', t: 'Hayır; gelen Tahsin Bal’dı, ikinci kez, başka bir adla girmişti.' },
            { id: 'mine', t: 'Hayır; yeğeni Mine ikinci kez geldi, yalnız kendini “oğlu” diye tanıttı.' }
          ],
          dogru: 'degil',
          ret: 'Savcı: “Nüfus kaydında Rauf Ateşli’nin çocuğu var mı? Bal ve yeğen o saatte nerede? Defter, kamera ve baz kayıtlarını birlikte okuyun.”'
        },
        {
          id: 'yontem', soru: 'Rauf Ateşli nasıl öldü?',
          secenekler: [
            { id: 'cay', t: 'Ziyaretçinin getirdiği çaya yatıştırıcı katıldı; yaşlı kalp bunu kaldıramadı.' },
            { id: 'dolap', t: 'Huzurevi ilaç dolabından hatalı verilen bir yatıştırıcı doz yüzünden öldü.' },
            { id: 'dogal', t: 'Doğal kalp durması; çay ve ilaç ölümde bir rol oynamadı, bir tesadüf.' },
            { id: 'boguldu', t: 'Ağzı kapatılarak boğuldu; çaydaki ilaç yalnızca bir örtü sahnesiydi.' }
          ],
          dogru: 'cay',
          ret: 'Savcı: “İlaç huzurevinin stoğunda var mı? Çay odada mı demlendi, dışarıdan mı geldi? Kimya raporunu okuyun.”'
        }
      ],
      kanit: {
        anahtar: ['b9-kimya', 'b9-baz', 'b9-bal2', 'b9-hemsire2', 'b9-yegen2', 'b9-defter', 'b9-kamera', 'b9-nufus', 'b9-gunluk', 'b9-otopsi'],
        agirlar: ['b9-kimya', 'b9-baz', 'b9-bal2', 'b9-hemsire2', 'b9-defter', 'b9-gunluk'],
        agir: 2
      },
      ekSorular: [
        {
          soru: 'Selma Taş 16.58’de odaya girdiğini neden saklamıştı?',
          secenekler: [
            { id: 'suc', t: 'Hastaya bakmadığı ve 17.00 turunu atladığı için kendini suçlu hissettiği için.' },
            { id: 'ilac', t: 'Hastaya fazla ilaç verdiği için.' },
            { id: 'ziyaret', t: 'Ziyaretçiyi içeri kendisi aldığı için.' },
            { id: 'bal', t: 'Bal’ın onu sustursun diye aramış olması yüzünden.' }
          ],
          dogru: 'suc'
        },
        {
          soru: 'Mine Ateşli ilk ifadesinde ziyaretini neden saklamıştı?',
          secenekler: [
            { id: 'borc', t: 'Borçlu bir tek mirasçı olarak şüphe çekeceğini bildiği için.' },
            { id: 'amca', t: 'Amcasıyla çok iyi anlaştığı için konuyu açmak istemedi.' },
            { id: 'bal', t: 'Bal’ı korumak istediği için.' },
            { id: 'unuttu', t: 'Ziyareti önemsiz bulup unuttuğu için.' }
          ],
          dogru: 'borc'
        },
        {
          soru: 'Kimya raporu çaya dair neyi gösteriyor?',
          secenekler: [
            { id: 'dis', t: 'Huzurevinde bulunmayan bir yatıştırıcı (lorazepam) ve evde demlenmiş, karanfil taneli bir çay: ikisi de dışarıdan.' },
            { id: 'ic', t: 'Huzurevi mutfağının poşet çayına karışmış diazepam.' },
            { id: 'zehir', t: 'Çayda siyanür kalıntısı.' },
            { id: 'temiz', t: 'Çay temiz; ilaç yalnız kanda bulunmuş.' }
          ],
          dogru: 'dis'
        }
      ]
    },
    itiraf: [
      'Dosya 2 Mayıs’ta kapandı: Rauf Ateşli’yi Kom. Tahsin Bal öldürmedi. 14.00-14.40 arasında babasının ortağına 1994’teki kontak kararını sormaya gitmişti; 14.52’de Florya’dan çıktı, 15.38’de Ataşehir’deki sitesine girdi, bir daha çıkmadı.',
      'Ölüm 16.30-17.30 arasında oldu. 16.10’da bir adam kendini Rauf Ateşli’nin “oğlu” diye kaydettirdi; kimlik sorulmadı, imzası silik ve sola yatık. Termosla getirdiği çaya lorazepam katılmıştı; bardağın dibinde bir karanfil tanesi kaldı. Nüfus kaydına göre Rauf Ateşli’nin hiç çocuğu yoktu. Adam kamerada şapkalı, yüzü gölgeli, sol eli cepte; sahile doğru yürüyüp kayboldu.',
      'Hemşire Selma Taş (41) 16.58’de odaya girdiğini, hastaya bakmadığını anlattı. Mine Ateşli (44) amcasıyla öğlen kavga ettiğini, tek mirasçı olduğunu ve borçlarını sakladığını söyledi; baz kayıtları onu öğleden sonra Moda’da gösteriyor. Kom. Bal, ziyaretini sakladığı için uyarıldı.',
      'Hayri Kalın (64) cumartesi gönüllü mesaiye gelmişti; arşiv kapı kaydı 15.30 giriş, 18.00 çıkış gösteriyor, zimmet ve iç işlem defterine 16.20 ve 16.45’te kendi dik, düzgün yazısıyla iki işlem düşülmüş. Tanık olarak dinlendi; huzurevine hiç gitmediğini söyledi.',
      'Akşam masanda daktiloyla yazılmış bir kâğıt vardı: “{{sonDosya}} kapandı. Bu da kapandı. Sıra gelen sıraya girer.”'
    ]
  });

  // ---- sorgu profilleri ----
  var B9 = {
    huzurevi: ['huzurevi', 'sahil', 'florya', 'oda', 'koridor', 'resepsiyon', 'guvenlik'],
    ziyaret: ['ziyaret', 'ziyaretci', 'defter', 'imza', 'gelen', 'giren', 'kimlik', 'kayit'],
    oglu: ['oglu', 'oglum', 'evlat', 'nufus', 'cocugu', 'ikinci ziyaretci', 'silik'],
    cay: ['cay', 'termos', 'bardak', 'karanfil', 'demlik', 'kasik', 'koku'],
    ilac: ['ilac', 'yatistirici', 'lorazepam', 'diazepam', 'hap', 'tablet', 'dolap', 'doz', 'eczane'],
    olum: ['olum', 'oldu', 'ceset', 'buldun', 'nefes', 'nabiz', 'cenaze', 'otopsi'],
    kamera: ['kamera', 'goruntu', 'sapka', 'cep', 'sol el', 'bez torba'],
    miras: ['miras', 'daire', 'moda', 'tapu', 'borc', 'kredi', 'vasiyet', 'mirasci', 'para'],
    bal: ['bal', 'tahsin', 'komiser', 'amir'],
    mine: ['mine', 'yegen', 'yeğen'],
    selma: ['selma', 'hemsire', 'tas'],
    hayri: ['hayri', 'arsiv memur', 'kalin', 'mesai'],
    rauf: ['rauf', 'atesli', 'amca', 'amcan'],
    kristal: ['kristal', 'pasaj', '1994', 'kontak', 'kontagi', 'turgut', 'baba'],
    karanfil: ['karanfil', 'seri', 'katil', 'ucuncu', 'cinayet'],
    savci: ['savci', 'aral', 'sorgu', 'ifade'],
    arsiv: ['arsiv', 'kapi kayd', 'zimmet', 'okuyucu', 'kart', 'ic islem']
  };
  var B9_KONU = '2 Mayıs, ziyaretler, çay, ilaç, huzurevi, ziyaretçi defteri';
  var SERBEST9 = ['Bunu bilmiyorum.', 'O konuda söyleyeceğim bir şey yok.', 'Anlamadım. Başka türlü sorar mısınız?'];

  S.ornekEkle('ana-09', {
    _: [
      { baslik: '2 Mayıs', sorular: ['Bugün öğleden sonra neredeydin?', 'Rauf Ateşli’yi en son ne zaman gördün?', { q: 'Ziyaretçi defterindeki üç satır kimin?', gerek: { belge: 'b9-defter' } }] },
      { baslik: 'Çay ve ilaç', sorular: ['Huzurevinde çayı kim verir?', 'Yatıştırıcı ilaçlar nerede durur?', { q: 'Kimya raporundaki ilaç nereden gelmiş olabilir?', gerek: { belge: 'b9-kimya' } }] }
    ],
    bal: [{ baslik: 'Bal', sorular: ['Rauf Ateşli’yi neden görmek istedin?', 'Huzurevinden çıkınca nereye gittin?', { q: 'Telefonun o saatlerde nerede?', gerek: { belge: 'b9-baz' } }] }],
    'ana9-hemsire': [{ baslik: 'Selma', sorular: ['Rauf Bey’in akşam ilaçları ne zaman verilir?', 'Ziyaretçileri kim karşılar?', { q: 'Odaya ne zaman girdin?', gerek: { belge: 'b9-gunluk' } }] }],
    'ana9-yegen': [{ baslik: 'Mine', sorular: ['Amcanla ilişkin nasıldı?', 'Mirasta ne bırakıyordu?', { q: 'Öğleden sonra nerede kaldın?', gerek: { belge: 'b9-baz' } }] }],
    hayri: [{ baslik: 'Hayri', sorular: ['Cumartesi mesaisinde neler yapıyorsun?', 'Arşive kaçta girdin?', { q: 'Zimmet defterine ne yazdın?', gerek: { belge: 'b9-zimmet' } }] }]
  });

  S.ekle('ana-09/bal', {
    ad: 'Bal', konuAdlari: B9_KONU, serbest: ['Bunu açıklamayacağım.', 'Sorunu düzgün sor.', 'Anlamadım. Kısa ve net.'],
    agirlar: ['b9-defter', 'b9-baz', 'b9-kimya', 'b9-kamera', 'b9-bal2'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Tahsin Bal. Altmış dört yaşındayım, komiser; şimdilik görevden uzaklaştırılmış durumdayım.' },
      {
        id: 'aksam', w: 2, k: k(K.aksam, ['2 mayis', 'bugun', 'ogleden sonra', 'ziyaret etti']), ifade: function (x) { return (x.goster('b9-defter') || x.celiski('b9-c1')) ? null : { id: 'ba1a', t: 'Rauf Ateşli’yi ziyaret etmedim; bir huzurevinde olduğunu bile bilmiyordum.' }; },
        c: function (x) {
          if (x.goster('b9-defter') || x.celiski('b9-c1')) return 'Gittim. 14.00’te girdim, 14.40’ta çıktım. Eve döndüm. [Gözlem: Sol eli cebinde.]';
          return 'Bugün eve kapandım. Rauf Ateşli’yi ziyaret etmedim; bir huzurevinde olduğunu bile bilmiyordum.';
        }
      },
      { id: 'rauf', w: 1.6, k: B9.rauf, c: function (x) { return (x.goster('b9-defter') || x.celiski('b9-c1')) ? 'Rauf babamın ortağıydı. Babamın hiç söylemediği şeyi ona soracaktım; “bana bir şey sorma” dedi. Kızdım.' : 'Rauf Ateşli babamın bir meslektaşıydı; emekliydi.'; } },
      { id: 'kristal', w: 1.6, k: B9.kristal, c: function (x) { return x.celiski('b9-c1') ? '1994 kararının babamın yazısı olduğunu biliyorum. Rauf o gece orada mıydı, neyi biliyordu, bunu sormak istedim.' : 'Kristal Pasajı’nı biliyorsunuz: elektrik kontağı.'; } },
      { id: 'cay', w: 1.6, k: B9.cay, c: function (x) { return x.celiski('b9-c1') ? 'Oda boştu; bir bardak çay vardı, soğumuş. Rauf ona dokunmadı bile. Sonra çıktım.' : 'Çay? Hayır, bir şey içmedim.'; } },
      { id: 'el', w: 1.4, k: ['sol el', 'cep', 'yanik', 'elin', 'cebin'], c: function (x) { return x.celiski('b9-c1') ? 'Sol elimin üstünde otuz iki yıllık bir yanık var. Cebimde tutarım; insanlar bakmasın diye. Kamerada cepte gören biri beni sanabilir; ama orada başka biri vardı.' : 'Sol elimdeki izin hikâyesi yok.'; } },
      { id: 'hgs', w: 1.4, k: ['hgs', 'telefon', 'eve gittin', 'ataşehir', 'atasehir', 'site', 'bariyer', 'karin', 'gulseren', 'nereye gittin', 'atasehir'], c: function (x) { return (x.goster('b9-baz') || x.celiski('b9-c1')) ? 'Florya’dan çıktım, doğrudan eve, Ataşehir’e. 15.38’de siteye girdim, karım Gülseren de orada. Akşam beşe kadar çıkmadım.' : 'Evdeydim. Karım Gülseren de bilir.'; } },
      { id: 'oglu', w: 1.6, k: B9.oglu, c: function (x) { return x.goster('b9-nufus') ? 'Rauf’un oğlu yoktu, nüfusta yazıyor. “Oğlu” diyen biri geldiyse, o başka biri. Yazıya bakın: sola yatık.' : 'Rauf’un çocuğu olduğunu bilmiyorum.'; } },
      { id: 'mine', w: 1.4, k: B9.mine, c: 'Rauf’un yeğeni mi? Tanımam, ama mirasçısı odur diye duydum.' },
      { id: 'selma', w: 1.4, k: B9.selma, c: 'Hemşireyi görmedim; resepsiyondaki güvenliği gördüm. Ziyaretçi defteri onun elinde.' },
      { id: 'hayri', w: 1.4, k: B9.hayri, c: function (x) { return x.goster('b9-kapi') ? 'Hayri cumartesi gelmiş mi? Her zaman gelir. Bu çocuk izin kullanmayı bilmez.' : 'Hayri bu binanın duvarı. Ona kim şüphe eder?'; } },
      { id: 'savci', k: B9.savci, c: 'Savcı Aral ziyaretimi öğrenmiş. Ona ilk söyleyeceğim yalan olmayacak: gittim.' },
      { id: 'kamera', k: B9.kamera, c: function (x) { return x.goster('b9-kamera') ? 'Kamerada ikinci adam benden kısa, yaşlı, şapkalı. Ben başımı açık gezerim; sağ elimle yazarım.' : 'Kamera mı? Bilmem.'; } },
      { id: 'ilac', k: B9.ilac, c: 'Ben ilaç taşımam; huzurevine eli boş girdim, eli boş çıktım.' },
      { id: 'olum', k: B9.olum, c: 'Rauf öldüğünde ben evdeydim. Haberi Savcı’nın telefonundan aldım.' },
      { id: 'arsiv', k: B9.arsiv, c: 'Arşive bu cumartesi uğramadım; görevden uzaklaştırılan biri arşive gitmez.' },
      { id: 'karanfil', k: B9.karanfil, c: 'Karanfil. Bu adamı yıllardır arıyorum; sonunda beni de buraya çekti.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Rauf’u susturan biri. Rauf konuşabilirdi; konuşmadan öldü. Bunu kimin istediğini sen bul.' },
      {
        id: 'katil', k: k(K.katil, ['sen mi oldurdun', 'sen mi zehirledin', 'sen mi yaptin', 'itiraf']), c: function (x) {
          return itiraf(x, 3, [
            'Ben mi? Rauf’u ziyaret ettim, öldürmedim. [Gözlem: Gözlerini tavana dikiyor.]',
            'Çıktığımda canlıydı. Telefonum, bariyer kaydım var; bunları sorun. [Gözlem: Sol elini cebinden çıkarıyor, eski yanık izi görünüyor.]',
            'Bir tanığı susturacak biri olsam, bu odada otururken senin sorularına cevap vermezdim. [Gözlem: Başını eğiyor.]'
          ], 'Kâğıtlarla gel.');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Ziyaretimi saklamıştım. Başka bir şey saklamadım.' : 'Yalan söylemem.'; } }
    ],
    devam: { aksam: true, rauf: true, hgs: true, katil: true },
    belge: {
      'b9-defter': 'Ziyaretçi defteri. [Gözlem: Sol elini cebinden çıkarmıyor.] İmza benim.',
      'b9-kamera': 'Kamera. Benden başka biri de var; ikinci adam.',
      'b9-baz': 'Telefon, bariyer. İyi ki var.',
      'b9-kimya': 'Lorazepam. Benim cebimde ilaç bulamazsınız.',
      'b9-bal2': 'Benim sözlerim.',
      'b9-nufus': 'Rauf’un çocuğu yoktu.',
      _: 'Bu belgeye bir şey diyemem.'
    }
  });

  S.ekle('ana-09/ana9-hemsire', {
    ad: 'Selma', konuAdlari: B9_KONU, serbest: ['Bilmiyorum Komiserim.', 'Hatırlamıyorum.', 'Anlamadım, bir daha söyler misiniz?'],
    agirlar: ['b9-gunluk', 'b9-hemsire2', 'b9-kimya', 'b9-defter'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Selma Taş. Kırk bir yaşındayım, hemşireyim. Sahil Konağı’nda altı yıldır çalışırım; gündüz vardiyasındaydım.' },
      {
        id: 'aksam', w: 2, k: k(K.aksam, ['2 mayis', 'bugun', 'odasina gir', 'girdin mi']), ifade: function (x) { return (x.goster('b9-gunluk') || x.celiski('b9-c3')) ? null : { id: 'he1a', t: 'Rauf Bey’in odasına bugün hiç girmedim; akşam ilacını götürürken onu bulduk.' }; },
        c: function (x) {
          if (x.goster('b9-gunluk') || x.celiski('b9-c3')) return 'Girdim: 16.58’de. Kapı aralıktı, ziyaretçi çıkmıştı. Uyuyor sandım. [Gözlem: Anahtar demetini sıkıyor.]';
          return 'Rauf Bey’in odasına bugün hiç girmedim. Akşam ilacını götürürken onu bulduk.';
        }
      },
      { id: 'koku', w: 1.8, k: ['koku', 'karanfil', 'cicek', 'ne kokuyordu'], c: function (x) { return (x.goster('b9-hemsire2') || x.celiski('b9-c3')) ? 'Odada karanfil kokusu vardı. Çiçek getirmemişti ama; yalnız bir torba taşıyordu. Koku çay gibi, baharat gibi.' : 'Koku mu? Huzurevi hep ilaç ve çorba kokar.'; } },
      { id: 'ziyaret', w: 1.6, k: B9.ziyaret, c: function (x) { return x.goster('b9-defter') ? 'Ziyaretçileri güvenlik yazar. Üç kişi geldi: yeğeni, bir polis, bir de “oğlu” diyen bey. “Oğlu” diye bir adamı ilk kez gördüm.' : 'Ziyaretçileri resepsiyondaki güvenlik yazar.'; } },
      { id: 'oglu', w: 1.6, k: B9.oglu, c: function (x) { return (x.goster('b9-hemsire2') || x.celiski('b9-c3')) ? 'Orta boylu, yaşlıca, kibar bir adam; “babam” diyordu. Elinde termos çantası vardı, çay getirmiş. Kapıdan bakınca arkasını döndü.' : 'Oğlu mu? Rauf Bey’in oğlu olduğunu bilmiyordum.'; } },
      { id: 'mola', w: 1.6, k: ['mola', 'koridor', 'nerede idin', 'neredeydin', 'idari', 'sigara', 'ofis'], ifade: function (x) { return (x.goster('b9-gunluk') || x.celiski('b9-c4')) ? null : { id: 'he1b', t: 'Gün boyu koridordaydım, hasta odalarını kapılarından denetledim.' }; }, c: function (x) { return (x.goster('b9-gunluk') || x.celiski('b9-c4')) ? 'Ofiste evrak yazıyordum, 16.15’ten 16.50’ye; bir de kısa mola. Ziyaretçi o aralıkta girip çıkmış. [Gözlem: Gözlerini kaçırıyor.]' : 'Gün boyu koridordaydım, hasta odalarını kapılarından denetledim.'; } },
      { id: 'dolap', w: 1.6, k: B9.ilac, ifade: { id: 'he1c', t: 'İlaç dolabı kilitlidir, anahtar bende durur; kimse yatıştırıcıya dokunamaz.' }, c: function (x) { return x.goster('b9-kimya') ? 'Dolapta yalnız diazepam var; lorazepam bizde yok, hiç olmadı. Sayım tam, anahtar bende. İlaç dışarıdan gelmiş.' : 'İlaç dolabı kilitlidir, anahtar bende durur. Kimse yatıştırıcıya dokunamaz.'; } },
      { id: 'cay', w: 1.4, k: B9.cay, c: function (x) { return x.goster('b9-hemsire2') ? 'Bardağı toplamadım; masadaydı. Çayın kokusu ağırdı. Sonradan bardak adli tıpa gitti.' : 'Çayı biz poşetle veririz; semaverden. Odada demlik yoktur.'; } },
      { id: 'saat', k: ['kacta', 'saat', 'ilac turu', 'akşam ilac', 'aksam ilac', '17 00', 'tur'], c: function (x) { return x.celiski('b9-c3') ? '17.00 turunda Oda 12’yi atladım; uyuyor sandım. 18.05’te girdiğimde ölüydü. [Gözlem: Yüzünü kapatıyor.]' : 'Akşam ilaç turu 17.00. 12 numaraya 18.05’te gittim, o zaman buldum.'; } },
      { id: 'rauf', w: 1.4, k: B9.rauf, c: 'Rauf Bey sakin bir hastaydı; kalbi zayıf, üç ilaç alırdı. Çok az konuşurdu, bir yeğeni uğrardı.' },
      { id: 'bal', w: 1.4, k: B9.bal, c: function (x) { return x.goster('b9-defter') ? 'Polis olan bey öğleden sonra geldi; kapıdan kimliğini gösterdi, yarım saat kaldı. Çıkarken yüzü kızarmıştı.' : 'Polis mi geldi? Güvenlik söylerdi.'; } },
      { id: 'mine', w: 1.4, k: B9.mine, c: 'Yeğeni sabah geldi, ses duydum; kavga ediyorlardı. Giderken ağlıyordu.' },
      { id: 'hayri', k: B9.hayri, c: 'Hayri kim? Tanımıyorum.' },
      { id: 'olum', w: 1.4, k: B9.olum, c: function (x) { return x.celiski('b9-c3') ? 'Girdiğimde nefes alıyor muydu, bakmadım; bunu düşünmek beni yiyor. Akşam ölü bulduğumda soğumaya başlamıştı.' : '18.05’te girdim, ölü bulduk. Ben 112’yi aradım.'; } },
      { id: 'huzurevi', k: B9.huzurevi, c: 'Sahil Konağı küçük bir yer: yirmi yatak, iki hemşire, bir güvenlik. Yaşlılar sakin; ziyaretçi azdır.' },
      { id: 'karanfil', k: B9.karanfil, c: 'Karanfil katili diye gazetede okudum; böyle bir şey burada olabileceğini düşünmedim.' },
      { id: 'savci', k: B9.savci, c: 'Savcı Hanım bu akşam beni dinledi; ellerim hâlâ titriyor.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Ziyaretçilerden biri. “Oğlu” denen adam çay getirmişti. Çay ve ilaç dışarıdan geldi.' },
      { id: 'katil', k: K.katil, c: function (x) { return x.agir() >= 3 ? 'Ben öldürmedim. Bakmadığım için suçluyum; bu başka bir suç. [Gözlem: Başını öne eğiyor.]' : 'Ben mi? Altı yıldır buradayım, hiçbirine zarar vermedim.'; } },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Odaya girdiğimi saklamıştım. Başka bir şey saklamadım.' : 'Yalan söylemem.'; } }
    ],
    devam: { aksam: true, koku: true, oglu: true, mola: true },
    belge: {
      'b9-gunluk': 'Günlüğüm. [Gözlem: Gözlerini kapatıp açıyor.] 16.58 satırı benim yazım.',
      'b9-hemsire2': 'Benim sözlerim.',
      'b9-kimya': 'Lorazepam bizde yok. Bunu hep söyledim.',
      'b9-defter': 'Defteri güvenlik tutar; ben yalnız bakarım.',
      'b9-kamera': 'O adam... kapıda arkasını döndü. Yüzünü görmedim.',
      _: 'Bu belgeyi bilmiyorum.'
    }
  });

  S.ekle('ana-09/ana9-yegen', {
    ad: 'Mine', konuAdlari: B9_KONU, serbest: ['Bilmiyorum.', 'Konuşmak istemiyorum.', 'Anlamadım, bir daha söyler misiniz?'],
    agirlar: ['b9-defter', 'b9-yegen2', 'b9-nufus', 'b9-baz', 'b9-kimya'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Mine Ateşli. Kırk dört yaşındayım, muhasebeciyim. Rauf Amca’nın kardeşinin kızıyım.' },
      {
        id: 'aksam', w: 2, k: k(K.aksam, ['2 mayis', 'bugun', 'ziyaret', 'huzurevine gittin', 'amcana gittin']), ifade: function (x) { return (x.goster('b9-defter') || x.celiski('b9-c2')) ? null : { id: 'ye1a', t: 'Amcamı iki aydır görmedim; bugün ziyaretine gitmedim.' }; },
        c: function (x) {
          if (x.goster('b9-defter') || x.celiski('b9-c2')) return 'Gittim, sabah 11.20’de. Amcamla kavga ettim, yarım saatte çıktım. [Gözlem: Mendilini büküyor.]';
          return 'Amcamı iki aydır görmedim; bugün ziyaretine gitmedim.';
        }
      },
      { id: 'kavga', w: 1.6, k: ['kavga', 'tartis', 'bagir', 'ne konustunuz', 'daire', 'moda'], c: function (x) { return (x.goster('b9-yegen2') || x.celiski('b9-c2')) ? 'Moda’daki daireyi bana yazmasını istedim. “Ölünce zaten senin” dedi; “şimdi lazım” dedim. Bağırdık. Biri kapıya baktı. Çıktım.' : 'Kavga mı? Hangi kavga?'; } },
      { id: 'miras', w: 1.6, k: B9.miras, ifade: { id: 'ye1b', t: 'Amcamın mirasında gözüm yok; dairesi huzurevi giderlerine gitsin.' }, c: function (x) { return (x.goster('b9-nufus') || x.goster('b9-yegen2') || x.celiski('b9-c2')) ? 'Tek mirasçıyım; nüfus yazıyor. Borcum var, kredi kartı, dört yüz seksen bin. Bunu sakladım çünkü sizin beni sorgulayacağınızı biliyordum. [Gözlem: Gözleri doluyor.]' : 'Amcamın mirasında gözüm yok. Dairesi huzurevi giderlerine gitsin.'; } },
      { id: 'amca', w: 1.4, k: B9.rauf, ifade: { id: 'ye1c', t: 'Amcamı çok severdim; ölümünü duyunca bayıldım.' }, c: 'Amcamı çok severdim; çocuğu yoktu, ben vardım. Ölümünü duyunca bayıldım.' },
      { id: 'kuafor', w: 1.6, k: ['kuafor', 'adisyon', 'moda', 'nerede kaldin', 'ogleden sonra', 'baz'], c: function (x) { return (x.goster('b9-baz') || x.celiski('b9-c2')) ? 'Öğleden sonra Moda’da kuaförde, ardından evdeydim. Adisyon 17.48’de, kuaförü arayabilirsiniz.' : 'Öğleden sonra evdeydim.'; } },
      { id: 'oglu', w: 1.6, k: B9.oglu, c: function (x) { return x.goster('b9-nufus') ? 'Amcamın oğlu yoktu; bilirim. “Oğlu” diye biri gelmiş demek, o kim?' : 'Amcamın oğlu yok. Yeğeni benim.'; } },
      { id: 'bal', w: 1.4, k: B9.bal, c: 'Bal’ı tanımam; eski meslektaşıymış. Amcam çoğu insanla görüşmezdi.' },
      { id: 'selma', w: 1.4, k: B9.selma, c: 'Hemşire Selma iyi kadın; amcamın ilaçlarını verirdi.' },
      { id: 'ilac', k: B9.ilac, c: 'Amcamın üç ilacı vardı: ikisi kalp için, biri tansiyon. Yatıştırıcı kullanmazdı.' },
      { id: 'cay', k: B9.cay, c: 'Amcam çayı sade içerdi, bardağı ince belli sever, her zaman sıcak ister.' },
      { id: 'huzurevi', k: B9.huzurevi, c: 'Huzurevini ben seçtim; Florya sakin, deniz kıyısında. Amcam evde yalnız kalamıyordu.' },
      { id: 'kristal', k: B9.kristal, c: 'Amcam eski işlerinden hiç söz etmezdi; polis ismi geçince susardı.' },
      { id: 'hayri', k: B9.hayri, c: 'Hayri kim? Tanımam.' },
      { id: 'olum', w: 1.4, k: B9.olum, c: 'Beni savcılıktan aradılar; hemen geldim. Amcamı görünce ayaklarım tutmadı.' },
      { id: 'savci', k: B9.savci, c: 'Savcı Hanım bana nazik davrandı; “mirasçısınız” dedi, ben de “biliyorum” dedim.' },
      { id: 'karanfil', k: B9.karanfil, c: 'Karanfil gazete işi. Amcam ölürken kimseyi kızdırmamıştı.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Amcamı çok kimse sevmezdi; ama neden şimdi? Dört gün önce ifade vermişti, hepsi bu.' },
      { id: 'katil', k: K.katil, c: function (x) { return x.agir() >= 3 ? 'Ben amcamı öldürmedim. Daireyi yazmasını istedim; evet. Ama o çay... Ben o saatte kuaförde. [Gözlem: Gözlerini siliyor.]' : 'Ben mi? Amcamı seviyordum.'; } },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Ziyaretimi ve borcumu saklamıştım. Başka bir şey saklamadım.' : 'Yalan söylemiyorum.'; } }
    ],
    devam: { aksam: true, kavga: true, miras: true },
    belge: {
      'b9-defter': 'Defter. [Gözlem: Parmağını “Mine Ateşli” satırına koyuyor.] Doğru. Gittim.',
      'b9-yegen2': 'Benim sözlerim.',
      'b9-nufus': 'Evet, tek mirasçı benim.',
      'b9-baz': 'Telefon konumları. Moda; kuaförde.',
      'b9-kimya': 'Lorazepam... Ben ilaç taşımam.',
      _: 'Bu belgeyi bilmiyorum.'
    }
  });

  S.ekle('ana-09/hayri', {
    ad: 'Hayri', konuAdlari: B9_KONU, serbest: ['Bunu bilemem Komiserim.', 'Bu konuda yardımcı olamam efendim.', 'Anlayamadım efendim, bir daha söyler misiniz?'],
    agirlar: ['b9-kapi', 'b9-zimmet', 'b9-kamera'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Hayri Kalın, efendim. Altmış dört yaşındayım. 1979’dan beri bu arşivdeyim; hizmetli olarak girdim, memur oldum.' },
      { id: 'aksam', k: k(K.aksam, ['2 mayis', 'cumartesi', 'bugun', 'mesai', 'arsivdeydin', 'kacta gir', 'kacta cik', 'arsive gir']), ifade: { id: 'hy1a', t: '2 Mayıs cumartesi gönüllü mesaiye geldim; 15.30’da girdim, 18.00’de çıktım. O saatler arşivdeydim.' }, c: 'Cumartesi gönüllü mesaiye geldim efendim; öğleye kadar evimde temizlik yaptım, 15.30’da arşive girdim, 18.00’de çıktım. İç işlemleri yazdım. Sonra çayı bıraktım, masanızı topladım.' },
      { id: 'zimmet', w: 1.8, k: B9.arsiv, ifade: { id: 'hy1c', t: 'Zimmet ve iç işlem defterine cumartesi günleri işlemleri saat saat yazarım.' }, c: function (x) { return x.goster('b9-zimmet') ? 'İç işlemleri saat saat yazarım efendim: 16.20’de raf düzeltmesi, 16.45’te sayım. Başka işlem olmadı; dosya çıkışı yok. Defter tek elden, benim yazım.' : 'Cumartesi iç işlemleri saat saat yazarım efendim; raf düzeltmesi, sayım.'; } },
      { id: 'huzurevi', w: 1.6, k: B9.huzurevi, ifade: { id: 'hy1b', t: 'Huzurevine hiç gitmedim, gitmeyi de düşünmedim.' }, c: 'Huzurevine hiç gitmedim, gitmeyi de düşünmedim efendim. Rauf Bey’i geçen hafta ifade için geldiğinde gördüm; bir daha görmedim.' },
      { id: 'rauf', w: 1.4, k: B9.rauf, c: 'Rauf Bey nazikti, çayını sade içerdi. Dört gün önce buraya geldi, ifadesinde konuşmadı. Allah rahmet eylesin.' },
      { id: 'cay', w: 1.8, k: ['cay', 'karanfil', 'demlik', 'fincan', 'ikram', 'termos'], c: 'Çayı ben demlerim; içine bir karanfil tanesi atarım, alışkanlık. Annemin yolu; yatıştırır.' },
      { id: 'eldiven', w: 1.6, k: ['eldiven', 'sol elin', 'kagit kes', 'pamuk', 'cep'], c: 'Kâğıt kesmesin diye efendim. Yıllar önce bir kesik kötü iyileşti.' },
      { id: 'kapi', w: 1.6, k: ['kapi', 'kart', 'okuyucu', 'giris', 'cikis', '0061'], c: function (x) { return x.goster('b9-kapi') ? 'Kapı kaydı benim kartım: 15.30’da giriş, 18.00’da çıkış. Cumartesi başka kimse kartla geçmez.' : 'Kartım 0061; sabah girer, akşam çıkarım.'; } },
      { id: 'bal', w: 1.4, k: B9.bal, c: 'Komiserim bugün öğleden sonra huzurevine gitmiş, duydum efendim. Eli ağrımıştır, Mayıs’ta ağrır.' },
      { id: 'yazi', w: 1.4, k: ['yazi', 'el yazi', 'sola yatik', 'imza', 'defter yazi', 'dik'], c: function (x) { return x.goster('b9-defter') ? 'Benim yazım dik, efendim; herkes bilir. O defterdeki imza sola yatık demişler; bana ait değil.' : 'Benim yazım dik, düzgündür efendim.'; } },
      { id: 'mine', k: B9.mine, c: 'Yeğen? Tanımam, efendim.' },
      { id: 'selma', k: B9.selma, c: 'Hemşire mi? Tanımam, efendim.' },
      { id: 'savci', k: B9.savci, c: 'Savcı Hanım bu akşam beni de dinledi. Kısa sordu, kısa cevap verdim.' },
      { id: 'olum', k: B9.olum, c: 'Rauf Bey’in vefatını akşam duydum, efendim. Allah rahmet eylesin.' },
      { id: 'kristal', k: B9.kristal, c: 'O yıllar benim için eski kayıtlar, efendim. Pasaj yangını 1994’te; ben arşivdeydim.' },
      { id: 'sise', k: ['sise', 'masandaki', 'ince', 'annem', 'kurumus cicek'], c: 'Masamdaki şişe annemden kalma, efendim. Kurumuş tek bir çiçek.' },
      { id: 'karanfil', k: B9.karanfil, c: 'Gazeteler Karanfil diyor efendim. Ben gazete okumam.' },
      { id: 'sence', w: 0.9, k: K.sence, c: 'Benim yerim değil, efendim. Ben her şeyi yazıp kayda geçerim, kimseyi suçlamam.' },
      { id: 'katil', k: K.katil, c: 'Estağfurullah. Ben kimseye zarar veremem; kâğıt bile kesmez bu el. [Gözlem: Eldivenli sol elini göğsüne bastırıyor.]' },
      { id: 'yalan', k: K.yalan, c: 'Yalan söylemem; ben her şeyi kayda geçiririm.' }
    ],
    devam: { aksam: true, zimmet: true, huzurevi: true, cay: true },
    belge: {
      'b9-kapi': 'Kapı kaydı. Kartım. Evet, efendim.',
      'b9-zimmet': 'Defter benim yazım. [Gözlem: Defteri iki eliyle tutup yerine bırakıyor.] Her satır doğru.',
      'b9-kamera': 'Kamera görüntüsü. Yüzü görünmüyor, efendim.',
      'b9-defter': 'Huzurevi defteri. Sola yatık bir imza. Benim yazım değil.',
      'b9-nufus': 'Nüfus kaydı. Çocuğu yokmuş, Allah rahmet eylesin.',
      _: 'Bu belge bana bir şey söylemiyor efendim.'
    }
  });
})();
