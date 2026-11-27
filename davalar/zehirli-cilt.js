/* Dosya: zehirli-cilt. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'zehirli-cilt', zorluk: 3,
    no: 'Dosya 1986/0618',
    baslik: 'Zehirli Cilt',
    yer: 'Sahaflar Çarşısı, Beyazıt, İstanbul',
    brifing: [
      'Sahaf Burhan Alpaslan (62) 12 Haziran 1986 Perşembe gecesi Fatih’teki evinde öldü; aile hekimi “kalp krizi” yazdı, gömüldü. Beş gün sonra çırağı Selim Doğru (19) kusma ve ağız kokusuyla Cerrahpaşa’ya kaldırıldı; kandaki arsenik, savcılığı 18 Haziran’da dosyayı açmaya, Alpaslan’ın mezarını açtırmaya götürdü.',
      'Arsenik her yerde arandı: çayda, yemekte, dükkânın tozunda. En çok, Alpaslan’ın son haftalarında masasında duran, nadir bir kitabın sayfalarında. Sayfalar temiz çıktı. Zehrin yolu bulunamadı; ölüm sebebi arsenik, fail meçhul yazıldı.',
      'Sahaflar kitabı sayfasından değerlendirir; kitaba bir bütün olarak bakan olmadı.'
    ],
    supheliler: [
      { id: 'zc-recep', ad: 'Recep Kandemir', rol: '61, Sahaflar’da mücellit; kitabı ciltleyen usta.' },
      { id: 'zc-hulki', ad: 'Hulki Aras', rol: '58, nadir kitap koleksiyoncusu, eski boya fabrikatörü; kitabın sahibi.' },
      { id: 'zc-gulseren', ad: 'Gülseren Alpaslan', rol: '33, ölenin kızı, eczacı.' },
      { id: 'zc-nuri', ad: 'Nuri Erten', rol: '49, çarşıda karşı dükkânın sahibi, rakip sahaf.' }
    ],
    belgeler: [
      {
        id: 'zc-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Dükkân keşif tutanağı',
        alanlar: [['Tarih', '18 Haziran 1986 Çarşamba, 16.00'], ['Yer', 'Sahaflar Çarşısı No. 14, Alpaslan Kitabevi'], ['Düzenleyen', 'Kom. Muavini Necdet Atay']],
        metin: [
          'Savcılığın talimatıyla, Cerrahpaşa Hastanesi’nin 17 Haziran tarihli arsenik zehirlenmesi bildirimi üzerine dükkân arandı. Dükkân 12 Haziran’dan beri kapalıydı; anahtar kızı Gülseren Alpaslan’dadır.',
          'Çalışma masasında nadir bir kitap: “Hayvânât Risalesi”, 1887 baskı, yeni yeşil bez ciltli. Sahibi koleksiyoncu Hulki Aras’tır; kitap Mayıs sonunda değerlemek ve yurt dışı alıcıya satmak üzere dükkâna bırakılmıştır.',
          'Masa çekmecesinde “Y” harfi yazılı küçük bir zarf; içinde iki santimlik yeşil bir bez parçası. Zarf delil torbasına konmuş, kimyasal analize gönderilmemiştir.',
          'Raflardan, tezgâhtan ve çay ocağından toz ve çay örnekleri alınmıştır. Dükkânda ölen ve hasta olan dışında kimsenin şikâyeti yoktur.',
          'Dükkân yardımcısı Selim Doğru her sabah vitrini ve masayı siler, rafları tozlar, öğle yemeğini dükkânda yer.'
        ]
      },
      {
        id: 'zc-doktor', grup: 'Olay yeri', tur: 'rapor', ad: 'Ölüm belgesi ve aile hekimi notu',
        alanlar: [['Tarih', '12 Haziran 1986 Perşembe, 03.10'], ['Hekim', 'Dr. Kâzım Yıldırım'], ['Yer', 'Fatih, Alpaslan konutu']],
        metin: [
          'Burhan Alpaslan evinde, yatağında ölü bulundu. Ölüm saati yaklaşık 02.30. Kalp ve mide yakınmaları son iki haftadır sürüyormuş.',
          'Yakınmalar: bulantı, ağızda metal tadı, parmak uçlarında yanma ve kaşıntı, bitkinlik. Hasta iki kez muayeneye gelmiş; “mide yangısı, sinir yorgunluğu” teşhisiyle ilaç yazılmıştır. Ölüm nedeni olarak “kalp yetmezliği” yazılmış, otopsi istenmemiştir.',
          'Kızı Gülseren Alpaslan (eczacı), babasının ellerinde son haftalarda yeşilimsi lekeler gördüğünü ve “kitap boyası” sandığını bildirmiştir.'
        ]
      },
      {
        id: 'zc-ekshum', grup: 'Olay yeri', tur: 'rapor', ad: 'Ekshümasyon ve toksikoloji raporu',
        alanlar: [['Tarih', '24–30 Haziran 1986'], ['Kurum', 'Adli Tıp Kurumu İstanbul, Kimya İhtisas'], ['Konu', 'Burhan Alpaslan ve Selim Doğru']],
        metin: [
          'Alpaslan’ın saçında ve tırnağında arsenik: kök bölümünden uca doğru üç bölümlü çözümleme, zehrin yaklaşık üç hafta boyunca, son günlerde artarak alındığını gösterir. Ölüm nedeni akut-kronik arsenik zehirlenmesidir.',
          'Selim Doğru’nun kanında ve idrarında arsenik; belirtiler 5 Haziran’da başlamış, düzeyler Alpaslan’ınkinden düşüktür. Çırak yaşayacaktır.',
          'Dükkân tozu ve raf örneklerinde eser miktarda bakır ve arsenik; eski boyalı raflara bağlanmış, kaynak saptanamamıştır. Çay, çay ocağı, yemek artıkları ve dükkândaki bütün sıvı örnekleri temizdir.',
          '“Hayvânât Risalesi”nin sayfaları (ön, orta ve arka kısımlardan 12 yaprak) temiz çıkmıştır. Kitap 1 Temmuz 1986’da sahibi Hulki Aras’a iade edilmiştir; cilt bezi ayrıca incelenmemiştir.',
          'Ekler: Ek-1 hastane bildirimi; Ek-2 saç çözümlemesi; Ek-3 toz ve çay örnekleri; Ek-5 iade tutanağı. Ek-4 dosyada yok.'
        ]
      },
      {
        id: 'zc-defter', grup: 'Evden', tur: 'el', ad: 'Burhan Alpaslan’ın cep defteri',
        satirlar: [
          { t: '27 Mayıs. Hulki Bey’in Hayvânât’ı geldi. Recep yeni ciltlemiş, güzel yeşil. Bezi Recep’in değilmiş; Hulki Bey kendisi getirmiş, eski İngiliz bezi imiş.' },
          { t: '30 Mayıs. Akşama dek kitapla uğraştım. Selim’i çay almaya yolladım, dönünce tezgâhtaydım.' },
          { t: '5 Haziran. Midem yanıyor, ağzımda bakır tadı. Parmak uçlarım kaşınıyor. Selim’in de rengi solmuş.' },
          { t: '8 Haziran. Gülseren ellerime baktı, “yıka” dedi. Bez boyası sabunla çıkmıyor.' },
          { t: '11 Haziran. Hulki Bey’i bir daha arayacağım. Pazartesi bir yere gideceğim, kimseye söylemedim.' }
        ]
      },
      {
        id: 'zc-katalog', grup: 'Kayıtlar', tur: 'tablo', ad: 'Alpaslan Kitabevi satış kataloğu (Mayıs–Haziran 1986)',
        aciklama: 'Ölenin masasındaki katalog defteri. Son satırdaki not şifreli yazılmış; Selim, ustanın “o gün hangi kitapla uğraşıyorsa onun adının ilk sözcüğüyle şifreler” yazdığını söylüyor.',
        sutunlar: ['Lot', 'Eser', 'Durum', 'Not'],
        satirlar: [
          ['9', 'Mecmua-i Fünûn, 1862, c.2', 'Satıldı (N. Erten’e)', 'Veresiye'],
          ['11', 'Tarih-i Cevdet, 4 cilt', 'Rafta', '-'],
          ['12', 'Kâmus-ı Fransevî', 'Satıldı', '-'],
          ['14', 'Hayvânât Risalesi, 1887', 'Değerleme (H. Aras’ın)', 'UÜGŞR AAŞPNKGŞ, ĞÜĞLYKVNYYZ. HRYÖ SNTDGOÖ. UEHİĞ ÇOV ZİBTOLN. VVRŞI MHKJV']
        ]
      },
      {
        id: 'zc-selim', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Selim Doğru, dükkân yardımcısı', kisi: 'Selim Doğru',
        satirlar: [
          { k: 'G', t: 'Tanık 19 yaşında, hastaneden taburcu edilmiş; sesi zayıf.' },
          { k: 'C', id: 'zc-sl1a', t: 'Sabahları vitrini ve masayı ben silerdim. Ustanın masasındaki yeşil ciltli kitaba el sürmemi yasaklamıştı ama tozunu alırdım.' },
          { k: 'C', id: 'zc-sl1b', t: 'Usta sayfa çevirirken parmağını yalardı. O kitap, son iki haftada en çok ellediği şeydi.' },
          { k: 'C', id: 'zc-sl1c', t: '10 Haziran Salı sabahı Nuri Bey Ustaya bir çay getirdi, yarım saat oturdu. Yeşil kitaba bakmadı bile.' },
          { k: 'C', id: 'zc-sl1d', t: 'Gülseren Hanım ölümden bir hafta önce Ustanın masa defterini çantasına koyup götürdü; ertesi gün geri getirdi.' }
        ]
      },
      {
        id: 'zc-arama', grup: 'Atölyeden', tur: 'rapor', ad: 'Recep Kandemir’in atölyesi arama tutanağı',
        alanlar: [['Tarih', '20 Haziran 1986 Cuma'], ['Yer', 'Sahaflar Çarşısı, cilt atölyesi'], ['Düzenleyen', 'Kom. Muavini Necdet Atay']],
        metin: [
          'Atölyede iki rulo bez (siyah ve kahverengi), keten ciltler, tutkal ve kalıplar var. Yeşil bez yoktur; ustaya göre “hepsi ciltte bitti”.',
          'Tezgâh üzerinde kalem kutusu olarak kullanılan boş bir karton rulo çekirdeği alınmıştır; yüzeyinde bastırılmış bir etiket izi vardır.'
        ]
      },
      {
        id: 'zc-recep1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Recep Kandemir', kisi: 'Recep Kandemir',
        satirlar: [
          { k: 'C', id: 'zc-rc1a', t: 'Hayvânât’ı Mayıs ortasında ciltledim. Yeşil bezi ben seçtim, kendi atölye stokumdandı.' },
          { k: 'C', id: 'zc-rc1b', t: 'Burhan’la aramız iyiydi, otuz yıllık komşuyuz. Zaman zaman şakalaşırdık.' },
          { k: 'C', id: 'zc-rc1c', t: 'Kitabı 27 Mayıs’ta Burhan’a elden teslim ettim; ücretimi Hulki Bey ödedi.' },
          { k: 'G', t: 'Ellerini önlüğüne siliyor; sol elinin başparmağında eski bir yara izi.' }
        ]
      },
      {
        id: 'zc-hulki1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Hulki Aras', kisi: 'Hulki Aras',
        satirlar: [
          { k: 'C', id: 'zc-hk1a', t: 'Cildi Burhan’ın isteğiyle Recep yaptı. Ben bezine ya da boyasına karışmadım.' },
          { k: 'C', id: 'zc-hk1b', t: 'Kitap temiz bir koleksiyondan, geçmişinde en küçük bir sorun yoktur.' },
          { k: 'C', id: 'zc-hk1c', t: 'Boya fabrikamda arsenikli hiçbir pigment üretilmedi; fabrikayı 1964’te sattım.' },
          { k: 'C', id: 'zc-hk1d', t: 'Burhan’ın en eski müşterisiyim; aramızda alışverişten başka bir şey yoktu.' },
          { k: 'G', t: 'Gümüş kalemini masaya vurup duruyor; kravatı özenle bağlı.' }
        ]
      },
      {
        id: 'zc-gulseren1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Gülseren Alpaslan (1)', kisi: 'Gülseren Alpaslan',
        satirlar: [
          { k: 'C', id: 'zc-gl1a', t: 'Babamın tek derdi sağlığıydı; kimseyle sorunu yoktu.' },
          { k: 'C', id: 'zc-gl1b', t: 'Babamın kitaplarına ve defterlerine ben hiç dokunmadım; benim işim eczanedir.' },
          { k: 'C', id: 'zc-gl1c', t: 'Son hafta ellerinde yeşil lekeler vardı, kitap boyası sandım. Yıkamasını söyledim.' },
          { k: 'G', t: 'Çantasının sapını iki eliyle sıkıyor; gözlerini tavana çeviriyor.' }
        ]
      },
      {
        id: 'zc-nuri1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Nuri Erten', kisi: 'Nuri Erten',
        satirlar: [
          { k: 'C', id: 'zc-nr1a', t: 'Burhan’a 150.000 lira borcum vardı, bunu saklamam. Ama borcu yüzünden kimseyi öldürmem.' },
          { k: 'C', id: 'zc-nr1b', t: '10 Haziran’da ona çay götürdüm, yarım saat konuştuk; barışmak istiyordum.' },
          { k: 'C', id: 'zc-nr1c', t: 'Yeşil kitaba hiç dokunmadım. Zaten onu kimse eline vermezdi.' },
          { k: 'G', t: 'Tespih çekiyor; her cümleden sonra boncuğu duraksıyor.' }
        ]
      },
      {
        id: 'zc-sifre', grup: 'Kayıtlar', tur: 'bulmaca', tip: 'sezar', mod: 'anahtar', anahtar: 'HAYVANAT', ad: 'Katalogdaki şifreli not',
        aciklama: 'Katalogda 14 numaralı lotun not hanesi şifreli. Selim, ustanın hangi kitapla uğraşıyorsa o kitabın adının ilk sözcüğünü anahtar yaptığını söylüyor. Anahtarı bul, notu oku.',
        sifreli: 'UÜGŞR AAŞPNKGŞ, ĞÜĞLYKVNYYZ. HRYÖ SNTDGOÖ. UEHİĞ ÇOV ZİBTOLN. VVRŞI MHKJV',
        cevap: 'Mühür kazınmış, Süleymaniye. Aras satıyor. Yeşil toz ciltten. Zarfı sakla',
        acar: ['zc-katalog-not', 'zc-kimya2'],
        basari: 'Not okundu. Ustanın çekmecesindeki “Y” zarfı yeniden açıldı; içindeki bez parçası kimya laboratuvarına gönderildi.'
      },
      {
        id: 'zc-rulo', grup: 'Atölyeden', tur: 'bulmaca', tip: 'tarama', ad: 'Karton rulo çekirdeği',
        aciklama: 'Recep’in tezgâhında kalem kutusu olarak duran karton rulonun yüzeyinde bastırılmış bir etiket izi var. Kurşun kalemi yan yatırıp yüzeyi tara.',
        metin: ['ARAS BOYA SAN. — KİTAP BEZİ', 'YEŞİL No.7 — PARİS YEŞİLİ', 'ZEHİRLİDİR, ISLAK ELLE TUTMAYINIZ', 'PARTİ 1962 / 12 MT'],
        acar: ['zc-aras'],
        basari: 'Etiket okundu. Rulo, Aras Boya’nın kitap bezi ürettiği yıllardan kalma; ticaret sicili ve eski ürün kayıtları istendi.'
      },
      {
        id: 'zc-katalog-not', grup: 'Kayıtlar', tur: 'el', ad: 'Katalogdaki şifreli notun çözümü', kilitli: true,
        satirlar: [
          { t: 'Çözülen not, Burhan Alpaslan’ın el yazısıyla, Lot 14’ün yanında:' },
          { t: '“Mühür kazınmış, Süleymaniye. Aras satıyor. Yeşil toz ciltten. Zarfı sakla.”' },
          { t: 'Not, 11 Haziran’dan sonra düşülmüştür; mürekkep aynıdır.' }
        ]
      },
      {
        id: 'zc-kimya2', grup: 'Olay yeri', tur: 'rapor', ad: 'Bez parçasının kimyasal incelemesi', kilitli: true,
        alanlar: [['Tarih', '3 Temmuz 1986'], ['Kurum', 'Kriminal Polis Laboratuvarı, Kimya Servisi'], ['Numune', 'Delil No. 7: çekmecedeki “Y” zarfından bez parçası']],
        metin: [
          'Bez parçası, bakır arsenit (Scheele yeşili) ile boyanmış ketendir; yüzeyde santimetrekare başına yaklaşık sekiz miligram arsenik vardır. Pigment dökülgendir; el temasıyla dahi toz hâlinde geçer ve sabunla çıkmaz.',
          'Bezin dokuması ve boyası 1890’ların İngiliz kitap bezlerine uygundur. Bu cins bez, günümüzde kitap cildi olarak kullanılmaz.',
          'Yorum: Ölen ve yardımcısı, zehri sayfalardan değil, ciltten almıştır. Ciltteki pigment parmağa geçmiş, sayfa çevirirken parmak yalanınca ağıza ulaşmıştır. Kitabın sayfaları bu nedenle temiz çıkmıştır.'
        ]
      },
      {
        id: 'zc-isdefteri', grup: 'Atölyeden', tur: 'tablo', ad: 'Recep Kandemir’in iş defteri, Mayıs 1986', kilitli: true,
        aciklama: 'Atölyeden alındı. Hayvânât Risalesi’ne ait satırlar.',
        sutunlar: ['Tarih', 'İş', 'Müşteri', 'Not'],
        satirlar: [
          ['14 Mayıs Çarşamba', 'Hayvânât Risalesi, yeniden cilt', 'H. Aras (iş emri sahibi)', 'Bez: müşteri getirdi, rulo hâlinde, 1 mt. “Yeşil olsun, eski İngiliz bezi” dedi.'],
          ['14 Mayıs Çarşamba', 'Aynı iş', 'H. Aras', 'Ben “zehirli olmasın, eski yeşiller arsenikli olur” dedim; güldü, “boş ver Recep Usta” dedi.'],
          ['27 Mayıs Salı', 'Hayvânât teslim', 'B. Alpaslan', 'Elden. Ücret H. Aras’tan, peşin 2.500 TL.']
        ]
      },
      {
        id: 'zc-aras', grup: 'Kayıtlar', tur: 'rapor', ad: 'Aras Boya San. A.Ş. kayıtları ve imha tutanağı', kilitli: true,
        alanlar: [['Tarih', '1962–1971 kayıtları; 24 Haziran 1986’da getirildi'], ['Kaynak', 'Ticaret Sicili ve Sağlık Müdürlüğü arşivi'], ['Konu', 'Arsenikli pigment ve kitap bezi']],
        metin: [
          'Aras Boya San. A.Ş. 1958–1963 arasında “Paris yeşili” (arsenikli) pigment ve bu pigmentle boyanmış kitap bezi üretmiştir. Şirketin kurucusu ve yönetim kurulu başkanı Hulki Aras’tır; fabrika 1971’de kapanmıştır, 1964’te satıldığı doğru değildir.',
          'Sağlık Müdürlüğü’nün 1971 tarihli tutanağına göre fabrika bodrumunda 140 kilo Paris yeşili pigment ve on iki rulo bez imha edilmeden bırakılmıştır. İmha tutanağı imzalanmış, uygulanmamıştır.'
        ]
      },
      {
        id: 'zc-muze', grup: 'Kayıtlar', tur: 'rapor', ad: 'Eski Eserler Müdürlüğü kayıt yazısı', kilitli: true,
        alanlar: [['Tarih', '4 Haziran 1986'], ['Kurum', 'İstanbul Eski Eserler ve Müzeler Müdürlüğü'], ['Konu', 'Sahaf B. Alpaslan’ın başvurusu']],
        metin: [
          'Sahaf Burhan Alpaslan, elinde bulunan basma bir eserin devlet kütüphanesinden çıkma olabileceği kuşkusuyla bilgi vermek istediğini bildirmiş; 16 Haziran 1986 Pazartesi saat 10.00 için randevu verilmiştir.',
          'Süleymaniye Kütüphanesi’nin 1983 sayım tutanağında aynı baskıdan bir nüshanın kayıp olduğu görülür; eserin ikinci sayfasında kütüphane mührü yeridir.'
        ]
      },
      {
        id: 'zc-gulseren2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Gülseren Alpaslan (2)', kisi: 'Gülseren Alpaslan', kilitli: true,
        satirlar: [
          { k: 'C', id: 'zc-gl2a', t: 'Defteri aldım, evet. Babama haber vermeden üç nadir cildi çarşıdan sattım; eczanenin borcu vardı. Defterden kimin neyi satın aldığını yazdım.' },
          { k: 'C', id: 'zc-gl2b', t: 'Babam 5 Haziran’da bir kitap yüzünden müzeye gideceğini söyledi, adını vermedi.' },
          { k: 'C', id: 'zc-gl2c', t: 'Ellerindeki yeşil lekeye bakıp arsenik aklıma geldi; “kitap boyası bu kadar çıkmaz” dedim. Babam “bırak” dedi. Sustum, çünkü borçlarım ortaya çıkacaktı.' },
          { k: 'G', t: 'Çantasını açıp kapatıyor; sesi düşüyor.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'zc-c1', ifade: 'zc-rc1a', kanit: 'zc-defter', satir: 's0', acar: ['zc-isdefteri'], sonuc: 'Recep yeşil bezi kendi stokundan seçtiğini söylemişti; Burhan’ın defterine göre bezi Hulki Aras getirmiş. Recep’in iş defteri istendi.' },
      { id: 'zc-c2', ifade: 'zc-hk1a', kanit: 'zc-isdefteri', satir: 'r0', acar: ['zc-muze'], sonuc: 'Hulki Aras cilt işine karışmadığını söylemişti; ciltçinin defteri bezi, rengi ve işi onun verdiğini gösteriyor. Hulki’nin kitabı neden ciltletmek istediği araştırıldı; Eski Eserler Müdürlüğü’nün kaydı çıktı.' },
      { id: 'zc-c3', ifade: 'zc-gl1b', kanit: 'zc-selim', satir: 'zc-sl1d', acar: ['zc-gulseren2'], sonuc: 'Gülseren babasının defterine hiç dokunmadığını söylemişti; Selim defteri götürüp geri getirdiğini gördü. Gülseren yeniden sorgulandı.' },
      { id: 'zc-c4', ifade: 'zc-hk1b', kanit: 'zc-katalog-not', satir: 's1', acar: [], sonuc: 'Hulki kitabın geçmişinde sorun olmadığını söylemişti; Alpaslan’ın şifreli notu, kitabın mührünün kazındığını ve Süleymaniye’den çıkma olduğunu yazıyor.' },
      { id: 'zc-c5', ifade: 'zc-hk1c', kanit: 'zc-aras', satir: 'm0', acar: [], sonuc: 'Hulki arsenikli pigment üretmediğini ve fabrikayı 1964’te sattığını söylemişti; kayıtlar 1958–63 arası Paris yeşili ürettiğini, 1971’de de şirketin başında olduğunu ve bodrumunda stok bıraktığını gösteriyor.' }
    ],
    rapor: {
      katil: {
        soru: 'Burhan Alpaslan’ı kim zehirledi?',
        secenekler: [
          { id: 'zc-recep', t: 'Recep Kandemir' }, { id: 'zc-hulki', t: 'Hulki Aras' }, { id: 'zc-gulseren', t: 'Gülseren Alpaslan' },
          { id: 'zc-nuri', t: 'Nuri Erten' }, { id: 'kimse', t: 'Kimse; eski boyalı raflardan gelen kaza' }
        ],
        dogru: 'zc-hulki'
      },
      yontem: {
        soru: 'Nasıl?',
        secenekler: [
          { id: 'cilt', t: 'Kitap arsenikli yeşil bezle ciltletilip masasına kondu; adam parmağını yalayarak sayfa çevirdikçe haftalarca zehri aldı.' },
          { id: 'sayfa', t: 'Kitabın yaprak kenarları arsenik emdirilmiş kâğıtla değiştirildi; adam parmağını yalayarak sayfa çevirdikçe zehri aldı.' },
          { id: 'cay', t: 'Her sabah çayına küçük dozda arsenik katıldı; yardımcı da aynı demlikten içtiği için hastalandı.' },
          { id: 'raf', t: 'Dükkânın rafları arsenikli boyayla boyatıldı; toz haftalarca havada kaldı, adam solukla zehirlendi.' }
        ],
        dogru: 'cilt'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'muhur', t: 'Ölen, kitabın devlet kütüphanesinden çıktığını fark etmişti; müzeye bildirmeden önce susturulması gerekiyordu.' },
          { id: 'miras', t: 'Dükkân ve koleksiyon tek çocuğuna kalacaktı; borçlarını kapatmak için beklemeye tahammülü kalmamıştı.' },
          { id: 'sahte', t: 'Ölen, sahte ciltle satılan kitapları ifşa etmekle tehdit etmişti; itibarını kaybetmekten korktu.' },
          { id: 'icra', t: 'Ölen, çarşıdaki rakibini borcu için icraya verecekti; iflası önlemek için susturmak istedi.' }
        ],
        dogru: 'muhur'
      },
      kanit: {
        anahtar: ['zc-olay', 'zc-doktor', 'zc-ekshum', 'zc-defter', 'zc-katalog', 'zc-selim', 'zc-arama', 'zc-recep1', 'zc-hulki1', 'zc-gulseren1', 'zc-nuri1', 'zc-katalog-not', 'zc-kimya2', 'zc-isdefteri', 'zc-aras', 'zc-muze', 'zc-gulseren2'],
        agirlar: ['zc-kimya2', 'zc-isdefteri', 'zc-aras', 'zc-muze', 'zc-defter', 'zc-selim', 'zc-katalog-not'],
        agir: 3
      }
    },
    iz: {
      belge: 'zc-ekshum', satir: 'm4',
      bulundu: 'Ekler satırında Ek-3 ile Ek-5 sayılıyor, Ek-4 yok. Dosyada Ek-3 ile Ek-5 yan yana; arada kurumuş bir karanfil yaprağı. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: Ek-4, Süleymaniye sayım tutanağının suretiydi; kitaplığını 1990’da “bağışlayıp” saygınlık kazanmak isteyen koleksiyoncunun işine yaradı. Sayfa kasım 1989’da çıkarıldı.',
      kart: {
        baslik: 'Dosya zimmet kartı: 1986/0618',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '18.06.1986 | giriş | H. Kalın    | -',
          '09.02.1987 | çıkış | H. Kalın    | N.T.',
          '16.02.1987 | iade  | H. Kalın    | N.T.',
          '20.11.1989 | çıkış | H. Kalın    | T.B.',
          '27.04.1990 | iade  | H. Kalın    | T.B.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle.'
      }
    },
    itiraf: [
      'Hulki Aras 2022’de, doksan dört yaşında öldü. Kızı Ayşe Aras (62), babasının kütüphanesini Süleymaniye’ye teslim ederken, bir cildin içinde Beyazıt Karakolu’na hitaben yazılmış, 1986 tarihli bir mektup buldu ve getirdi.',
      '“Süleymaniye’den çıkan o kitabı Hollandalı alıcıya yirmi bin dolara satacaktım. Burhan mührün kazındığını anladı, müzeye gidecekti. Fabrikamın bodrumundan 1962 bezini almıştım; Recep’e ciltletirken ‘zehirli olmasın’ dedi, güldüm. Burhan sayfa çevirirken parmağını yalardı; bütün çarşı bilirdi. Üç haftada geçer demiştim kendime. Selim’in hasta olmasını düşünmemiştim.',
      'Kitabı iade aldıktan sonra cildi yaktım, yerine siyah bez kaplattım. Dosyanın bir sayfasını da 1989’da bir polis dostum aracılığıyla yok ettirdim. Burhan’ın kızına borcum var; kütüphaneyi teslim ediyorum.”',
      'Recep Kandemir 1998’de, Burhan’ın karısı 2003’te, Gülseren Alpaslan (73) Nişantaşı’nda bir eczanede çalışarak hâlâ yaşıyor. Hayvânât Risalesi bugün Süleymaniye’de.'
    ]
  });

  var AKS = K.aksam.filter(function (w) { return !/dogrula|kanitla|goren|kim gordu/.test(w); });
  var ZC = {
    kitap: ['kitap', 'hayvanat', 'risale', 'nadir', 'eser', 'yazma', 'baski', '1887', 'deger', 'sayfa', 'yaprak', 'okur'],
    cilt: ['cilt', 'bez', 'yesil', 'kaplama', 'rulo', 'mucellit', 'boya', 'kumas', 'ciltle'],
    zehir: ['zehir', 'arsenik', 'toksik', 'tahlil', 'analiz', 'laboratuvar', 'hastane', 'cerrahpasa', 'zehirlen', 'ekshum', 'mezar'],
    pigment: ['pigment', 'paris yesil', 'scheele', 'fabrika', 'aras boya', 'boya fabrik', 'imalat', 'uretim', 'bodrum'],
    muhur: ['muhur', 'suleymaniye', 'kutuphane', 'muze', 'eski eser', 'kazin', 'kacak', 'hollanda', 'alici', 'yurt disi'],
    katalog: ['katalog', 'sifre', 'defter', 'lot', 'not '],
    para: k(K.para, ['alacak', 'icra', 'veresiye', 'satis', 'fiyat', 'dolar', 'komisyon', 'iflas']),
    burhan: ['burhan', 'alpaslan', 'baban', 'babaniz', 'usta ', 'maktul', 'sahaf '],
    recep: ['recep', 'mucellit', 'ciltci'],
    hulki: ['hulki', 'aras ', 'koleksiyoncu', 'fabrikator'],
    gulseren: ['gulseren', 'kizi', 'eczaci', 'eczane'],
    nuri: ['nuri', 'erten', 'rakip', 'karsi dukkan'],
    selim: ['selim', 'cirak', 'yardimci'],
    cay: ['cay', 'demlik', 'cay ocag', 'sut', 'yemek'],
    dukkan: ['dukkan', 'carsi', 'sahaflar', 'tezgah', 'cekmece', 'zarf', 'raf', 'anahtar'],
    belirti: ['belirti', 'hastalik', 'mide', 'bulanti', 'parmak', 'kasin', 'yanma', 'el ', 'eller', 'leke'],
    karar: ['kalp krizi', 'doktor', 'kazim', 'olum belge', 'sulh', 'savcilik']
  };
  var ZC_AGIR = ['zc-kimya2', 'zc-isdefteri', 'zc-aras', 'zc-muze'];
  var ZC_KONU = 'o hafta, Hayvânât Risalesi, yeşil cilt, arsenik, boya ve pigment, kütüphane mühürü, para ve borç, çay ve dükkân';
  function DOG(t) { return { id: 'dogrula', w: 1.4, k: ['dogrula', 'kim gordu', 'tanigin', 'kanitla', 'seni goren', 'sizi goren', 'tanik'], c: t }; }

  S.ornekEkle('zehirli-cilt', {
    _: [
      { baslik: 'Hafta', sorular: ['Kitap dükkâna ne zaman geldi?', 'Burhan Bey hastalandığında ne yaptınız?', 'Kitaba en çok kim dokundu?', { q: 'Katalogdaki şifreli notu biliyor musunuz?', gerek: { okundu: 'zc-katalog' } }] },
      { baslik: 'Belge', sorular: [{ q: 'Cilt bezi nereden geldi?', gerek: { okundu: 'zc-defter' } }, { q: 'Çekmecedeki zarfta ne vardı?', gerek: { okundu: 'zc-olay' } }, { q: 'Rulo çekirdeği kimin?', gerek: { okundu: 'zc-arama' } }] }
    ],
    'zc-recep': [{ baslik: 'Recep', sorular: ['Cildi kaç günde bitirdiniz?', 'Bezi kim seçti?', 'Burhan’la aranız nasıldı?'] }],
    'zc-hulki': [{ baslik: 'Hulki', sorular: ['Kitabı neden ciltlettiniz?', 'Fabrikanız ne üretirdi?', 'Hollandalı alıcı kimdi?'] }],
    'zc-gulseren': [{ baslik: 'Gülseren', sorular: ['Babanızın ellerindeki lekeyi nasıl yorumladınız?', 'Eczanenizde arsenik bulunur mu?', 'Dükkânın anahtarı sizde miydi?'] }],
    'zc-nuri': [{ baslik: 'Nuri', sorular: ['Borcunuz neydi?', 'Çayı kim demledi?', 'Burhan’ın kitaplarına bakar mıydınız?'] }]
  });

  S.ekle('zc-recep', {
    ad: 'Recep', konuAdlari: ZC_KONU, agirlar: ZC_AGIR,
    serbest: ['Ciltle ilgili bir şey sorun, usta.', 'Anlamadım. Tutkaldan mı konuşuyoruz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Recep Kandemir. Altmış bir yaşındayım. Kırk beş yıldır Sahaflar’da mücellidim.' },
      { id: 'aksam', k: k(AKS, ['hafta', 'atolye']), c: 'O hafta atölyedeydim, her zamanki gibi. Cilt bitince dükkâna dönmedim, Burhan’ı bir daha görmedim.' },
      DOG('Atölye çevresindeki esnaf beni görür; Hacı Salih’in çırağı sabah akşam benim kapıdan geçer.'),
      { id: 'cilt', k: ZC.cilt, ifade: { id: 'zc-rc1a', t: 'Yeşil bezi ben seçtim, kendi atölye stokumdandı.' }, c: function (x) {
          if (x.goster('zc-defter') || x.celiski('zc-c1')) return 'Bezi Hulki Bey getirdi. Doğru. Yalan söyledim, çünkü polis zehir deyince ağzım kurudu. [Gözlem: Ellerini önlüğüne siliyor.]';
          return 'Yeşil bezi ben seçtim, kendi atölye stokumdandı.';
        } },
      { id: 'kitap', k: ZC.kitap, c: 'Hayvânât’ın eski cildi çürümüştü, sayfalar sağlamdı. Yeni cilt iyi oldu, dokuması öyle sağlamdı ki...' },
      { id: 'teslim', k: ['teslim', 'elden', 'ucret', 'ucretini', 'odeme'], ifade: { id: 'zc-rc1c', t: 'Kitabı 27 Mayıs’ta Burhan’a elden teslim ettim; ücretimi Hulki Bey ödedi.' }, c: 'Kitabı 27 Mayıs’ta Burhan’a elden teslim ettim. Ücreti Hulki Bey peşin ödedi, ikibin beş yüz lira.' },
      { id: 'burhan', k: ZC.burhan, ifade: { id: 'zc-rc1b', t: 'Burhan’la aramız iyiydi, otuz yıllık komşuyuz.' }, c: 'Burhan’la otuz yıllık komşuyuz. Zaman zaman “senin ciltlerin sahte” diye şakalaşırdık; şaka değildi belki, ama kin de tutmazdım.' },
      { id: 'hulki', k: ZC.hulki, c: function (x) {
          if (x.goster('zc-isdefteri')) return 'Hulki Bey bezi eliyle getirdi, “eski İngiliz bezi, yeşil olsun” dedi. Ben “eski yeşiller arsenikli olur” dedim; güldü. Defterime yazmışım.';
          return 'Hulki Bey çarşının en ciddi müşterilerindendir. Kitapları sever, parasını eksiksiz öder.';
        } },
      { id: 'pigment', k: ZC.pigment, c: function (x) { return x.goster('zc-rulo') || x.goster('zc-aras') ? 'Rulo çekirdeğini kalem kutusu yapmıştım. Etikette Aras Boya yazıyormuş demek. Ben okumazdım, hep kalem soktum içine.' : 'Eski ustalar yeşil bezden korkardı. Ben pek umursamadım; Hulki Bey’in bezi sağlamdı.'; } },
      { id: 'zehir', k: ZC.zehir, c: function (x) { return (x.goster('zc-kimya2') || x.celiski('zc-c1')) ? 'Bez zehirliymiş. Ellerim... benim başparmağımda eski yara vardı, iyileşmedi diye hekime gitmiştim. [Gözlem: Başparmağına bakıyor.]' : 'Burhan’ın zehirlendiğini polisten duydum. Ben tutkalla uğraşırım, zehirle değil.'; } },
      { id: 'gulseren', k: ZC.gulseren, c: 'Gülseren Burhan’ın biricik kızıdır. Çarşıya sık gelmezdi, hep eczanesinde.' },
      { id: 'nuri', k: ZC.nuri, c: 'Nuri karşı dükkânda otururdu. Burhan’a borcu vardı; bütün çarşı bilir. Ama kötü adam değildir.' },
      { id: 'selim', k: ZC.selim, c: 'Selim iyi çocuktur, hastaneden çıktı mı bilmiyorum.' },
      { id: 'para', k: ZC.para, c: 'Parayı Hulki Bey peşin ödedi. Burhan’a borcum yoktu, alacağım da.' },
      { id: 'katalog', k: ZC.katalog, c: 'Burhan’ın katalog defteri çok kıskançtı. Kimseye okutmazdı, şifreyle yazardı.' },
      { id: 'dukkan', k: ZC.dukkan, c: 'Burhan’ın çekmecesinde benim bile görmediğim şeyler dururdu. Dükkânına nadiren girerdim.' },
      { id: 'belirti', k: ZC.belirti, c: 'Burhan son zamanlarda hastaydı, ellerini sık yıkıyordu. “Bez boyası” dedi, ben “önemli değil” dedim.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('zc-aras') ? 'Bezi veren kimse o. Ben yalnızca dikmişim.' : 'Çarşı Nuri der. Ama Nuri bez getirmedi. Bilmiyorum.'; } },
      { id: 'katil', k: K.katil, c: function (x) { return x.celiski('zc-c1') ? 'Ben ciltledim, zehirlemedim. Ne olduğunu bilmeden yaptım. [Gözlem: Ellerini kaldırıp bırakıyor.]' : 'Ben mi? Kırk beş yıllık ustayım. [Gözlem: Boğazını temizliyor.]'; } }
    ],
    devam: { aksam: true, cilt: true, hulki: true, katil: 'Başka diyecek bir şeyim yok.' },
    belge: {
      'zc-defter': '[Gözlem: Birinci satıra bakıyor.] Burhan yazmış. Evet.',
      'zc-isdefteri': '[Gözlem: Kendi yazısına bakıp yutkunuyor.] Ben ona söylemiştim; güldü.',
      'zc-rulo': 'Kalem kutum. Yıllardır orada duruyordu.',
      'zc-kimya2': 'Zehirli bez... Ben dikmişim, ben tutmuşum.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  S.ekle('zc-hulki', {
    ad: 'Hulki', konuAdlari: ZC_KONU, agirlar: ZC_AGIR,
    serbest: ['Avukatıma danışmadan konuşmayı sevmem. Net bir soru.', 'Anlamadım. Kitabı mı soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Hulki Aras. Elli sekiz yaşındayım. Eskiden boya fabrikam vardı, şimdi nadir kitap toplarım.' },
      { id: 'aksam', k: k(AKS, ['hafta', 'cenaze']), c: 'O hafta Moda’daki evimdeydim. Cenazeye gittim; Burhan’ın en eski müşterisiydim.' },
      DOG('Moda’daki kâhyam ve komşularım doğrular; ben akşamları dışarı çıkmam.'),
      { id: 'cilt', k: ZC.cilt, ifade: { id: 'zc-hk1a', t: 'Cildi Burhan’ın isteğiyle Recep yaptı; bezine ben karışmadım.' }, c: function (x) {
          if (x.goster('zc-isdefteri') || x.celiski('zc-c2')) return 'Bezi ben verdim. Eski bir İngiliz bezi buldum, yeşil istedim. Tehlikesini bilmiyordum. [Gözlem: Gümüş kalemi masaya vuruyor.]';
          return 'Cildi Burhan’ın isteğiyle Recep yaptı. Ben bezine ya da boyasına karışmadım.';
        } },
      { id: 'kitap', k: ZC.kitap, ifade: { id: 'zc-hk1b', t: 'Kitap temiz bir koleksiyondan; geçmişinde sorun yoktur.' }, c: function (x) {
          if (x.goster('zc-katalog-not') || x.celiski('zc-c4')) return 'Kitabı bir müzayede evinden aldım. Mührün kazınmış olduğunu görmedim. [Gözlem: Gözlerini kaçırıyor.]';
          return 'Kitap temiz bir koleksiyondan, geçmişinde en küçük bir sorun yoktur. Yüz yıl sandıkta yatmış.';
        } },
      { id: 'pigment', k: ZC.pigment, ifade: { id: 'zc-hk1c', t: 'Boya fabrikamda arsenikli hiçbir pigment üretilmedi; fabrikayı 1964’te sattım.' }, c: function (x) {
          if (x.goster('zc-aras') || x.celiski('zc-c5')) return '[Gözlem: Kalemi bırakıyor.] Paris yeşili üretildi, evet. 1963’e kadar. O bez... o bezlerden bir rulo evimde kalmıştı. Hatırlamıyordum.';
          return 'Boya fabrikamda arsenikli hiçbir pigment üretilmedi. Fabrikayı 1964’te sattım.';
        } },
      { id: 'burhan', k: ZC.burhan, ifade: { id: 'zc-hk1d', t: 'Burhan’ın en eski müşterisiyim; aramızda alışverişten başka bir şey yoktu.' }, c: function (x) {
          if (x.goster('zc-muze')) return 'Burhan ile ilişkimiz kitabın mührüne kadardı. O kitabı satmak istemediğini söyledi, bana kızdı. İş buraya vardı. [Gözlem: Kravatını düzeltiyor.]';
          return 'Burhan’ın en eski müşterisiyim. Aramızda alışverişten başka bir şey yoktu.';
        } },
      { id: 'muhur', k: ZC.muhur, c: function (x) { return x.goster('zc-muze') ? 'Hollandalı alıcı bir tanıdıktı. Yirmi bin dolar. Burhan’ın müzeye gideceğini son görüşmemizde öğrendim, 5 Haziran’da. [Gözlem: Sesi sertleşiyor.]' : 'Kitabı yurt dışı alıcıya göstermeyi düşünüyordum, bu kadar. Müze mühür gibi şeyler benim işim değil.'; } },
      { id: 'katalog', k: ZC.katalog, c: 'Burhan’ın kataloğunu hiç görmedim. Notlarını kendisi tutardı, bana göstermezdi.' },
      { id: 'zehir', k: ZC.zehir, c: function (x) { return x.goster('zc-kimya2') ? 'Bezin zehirli olduğunu... bilmediğimi söyleyemem artık. Eski ustalar yeşil bezden uzak durur, bilirdim. [Gözlem: Kravatını gevşetiyor.]' : 'Arsenik yaygın bir zehirdir. Burhan’ın nasıl aldığını bilmem. Çay mı, yemek mi, polis araştırdı.'; } },
      { id: 'para', k: ZC.para, c: 'Kitabın değeri yüz yirmi bin liraya çıkardı. Dolarla bunun üçte biri. Burhan komisyon alacaktı, o kadar.' },
      { id: 'recep', k: ZC.recep, c: function (x) { return x.goster('zc-isdefteri') ? 'Recep “zehirli olmasın” dedi, doğru. Ben “boş ver” dedim. Tehlikeli sanmadım; eski bez bu. [Gözlem: Gümüş kalemi tekrar eline alıyor.]' : 'Recep Usta işinin ehlidir. Bezi kendisi uygun gördü, ben karışmadım.'; } },
      { id: 'gulseren', k: ZC.gulseren, c: 'Gülseren Hanım babasına bağlıydı. Ama borçları vardı, duydum.' },
      { id: 'nuri', k: ZC.nuri, c: 'Nuri Bey Burhan’dan çok borçluydu. Çarşıda konuşulurdu.' },
      { id: 'selim', k: ZC.selim, c: 'Çırak çocuk zavallı. Hasta olmasına üzüldüm.' },
      { id: 'dukkan', k: ZC.dukkan, c: 'Dükkâna kitabı bırakmak için iki kez gittim. Çekmece falan bilmem.' },
      { id: 'belirti', k: ZC.belirti, c: 'Burhan son görüşmemizde ellerini silip duruyordu. Mide hastalığı sanmıştım.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('zc-gulseren2') ? 'Gülseren çok sıkışıktı, nadir ciltleri sattığını duyduk. Benim tahminim odur.' : 'Nuri. Borcu vardı. Ya da Gülseren; eczacı ve vârisi.'; } },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Gümüş kalemi masaya bırakıyor.] Müzeye gitmesini engellemem gerekiyordu. Mühür kazınmıştı; ben kazıtmıştım. Burhan fark etti.',
            'Fabrikamın bodrumundan o yeşil bezi aldım. Recep’e “eski İngiliz bezi” diye verdim. Burhan’ın parmağını yaladığını herkes bilirdi. Birkaç haftada geçer, kalp sanılır dedim.',
            'Selim’i düşünmemiştim. Kitabı sayfaları temiz çıkınca geri aldım, cildi yaktım.'
          ], 'Ben mi? Ben koleksiyoncuyum, hekim değilim. [Gözlem: Kravatını düzeltiyor.]');
        }
      }
    ],
    devam: { aksam: true, cilt: true, pigment: true, katil: true },
    belge: {
      'zc-isdefteri': '[Gözlem: Birinci satıra bakıyor.] Recep’in defteri. Kendini aklıyor.',
      'zc-kimya2': 'Laboratuvar. Bez zehirliymiş; demek öyle.',
      'zc-aras': '[Gözlem: Kâğıdı yavaşça masaya bırakıyor.] Eski kayıtlar. Fabrikanın kayıtları.',
      'zc-muze': '[Gözlem: Gözlerini kapatıp açıyor.] Burhan bunu yapacaktı.',
      'zc-katalog-not': 'Burhan’ın şifreli yazıları. Ben bilmem.',
      'zc-defter': 'Burhan’ın cep defteri. Bende bir şey yok.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  S.ekle('zc-gulseren', {
    ad: 'Gülseren', konuAdlari: ZC_KONU, agirlar: ZC_AGIR,
    serbest: ['Eczacı olarak sorunuzun tıbbi olduğunu varsayıyorum. Açık sorun.', 'Anlamadım. Babamı mı soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Gülseren Alpaslan. Otuz üç yaşındayım. Nişantaşı’nda bir eczanem var. Burhan Alpaslan’ın tek çocuğuyum.' },
      { id: 'aksam', k: k(AKS, ['hafta', '12 haziran']), c: 'O gece evimdeydim, babamın evinin iki sokak ötesinde. Annem aradı, gittim; babam ölmüştü. Dr. Kâzım Bey oradaydı.' },
      DOG('Annem ve komşu hanım gece ben gelince oradaydı. Eczanemin kalfası da sabah beni gördü.'),
      { id: 'burhan', k: ZC.burhan, ifade: { id: 'zc-gl1a', t: 'Babamın tek derdi sağlığıydı; kimseyle sorunu yoktu.' }, c: function (x) {
          if (x.goster('zc-gulseren2') || x.celiski('zc-c3')) return 'Babamla her şey yolundaydı derdim; ama bir kitap yüzünden müzeye gideceğini söyledi, çok gergindi. Kimseyle sorunu yok demek haksızlıktı.';
          return 'Babamın tek derdi sağlığıydı; kimseyle sorunu yoktu. Çarşının en saygın sahaflarındandı.';
        } },
      { id: 'katalog', k: ZC.katalog, ifade: { id: 'zc-gl1b', t: 'Babamın kitaplarına ve defterlerine ben hiç dokunmadım.' }, c: function (x) {
          if (x.goster('zc-selim') || x.celiski('zc-c3')) return 'Defteri aldım, evet. Çok nadir üç cildi borcum için sattım ve kimin kaç ödediğini deftere işlemek için baktım. Babama söylemedim. [Gözlem: Çantasını açıp kapatıyor.]';
          return 'Babamın kitaplarına ve defterlerine ben hiç dokunmadım; benim işim eczanedir.';
        } },
      { id: 'belirti', k: ZC.belirti, ifade: { id: 'zc-gl1c', t: 'Son hafta ellerinde yeşil lekeler vardı, kitap boyası sandım.' }, c: function (x) {
          if (x.goster('zc-gulseren2')) return 'Aklıma arsenik gelmişti. Ama “kitap boyası bu kadar çıkmaz” demekle kaldım, çünkü o zaman borçlarım ortaya çıkacaktı. Bunun için kendimi affetmem.';
          return 'Son hafta ellerinde yeşil lekeler vardı. Kitap boyası sandım; yıkamasını söyledim.';
        } },
      { id: 'zehir', k: ZC.zehir, c: function (x) { return x.goster('zc-kimya2') ? 'Bez... Evet, “kitap boyası”ydı ama zehirliydi. Eczacıyım, Scheele yeşilini kitapta biliyorum. Gözümün önündeydi.' : 'Arsenik eczanelerde nadir bulunur; sıçan zehirinde olur ama ilaç ruhsatı gerektirir. Benim eczanemde tüm kayıtlar tutuldu.'; } },
      { id: 'cilt', k: ZC.cilt, c: 'Kitabın yeni yeşil cildini görmüştüm, çok güzel diye övmüştüm. Ben dokunmadım.' },
      { id: 'kitap', k: ZC.kitap, c: 'Hayvânât Risalesi babamın çok değer verdiği bir kitaptı. Sahibi Hulki Bey, çarşıda saygın biri.' },
      { id: 'hulki', k: ZC.hulki, c: function (x) { return x.goster('zc-muze') ? 'Hulki Bey babamın dostuydu. Kitap yüzünden aranın bozulduğunu sonra anladım. [Gözlem: Gözlerini kısıyor.]' : 'Hulki Bey babamın en eski müşterilerindendi. Cenazeye geldi, çok üzgündü.'; } },
      { id: 'muhur', k: ZC.muhur, c: function (x) { return x.goster('zc-gulseren2') || x.goster('zc-muze') ? 'Babam 5 Haziran’da müzeye gideceğini söyledi. Kitabın adını vermedi. Biz bu konuyu bir daha açmadık.' : 'Müze mi? Babamın müzeyle ilgisi yoktu, o sahaftı.'; } },
      { id: 'para', k: ZC.para, c: function (x) { return (x.goster('zc-gulseren2') || x.celiski('zc-c3')) ? 'Eczanenin borcu vardı, 90.000 lira. Üç cildi bu yüzden sattım. Babam ölürse dükkân bana kalırdı; ama ben onun yaşamasını isterdim.' : 'Eczane iyi gidiyor, para sorunum yok.'; } },
      { id: 'recep', k: ZC.recep, c: 'Recep Usta babamın yakın dostuydu. Cildi ciltlerken ben dükkâna gitmedim.' },
      { id: 'nuri', k: ZC.nuri, c: 'Nuri Bey babama borçluydu; çarşıda bilinir. Barışmak istediğini söylemişti.' },
      { id: 'selim', k: ZC.selim, c: 'Selim çok iyi çocuktur. O da hastalanınca babamın zehirlendiğinden emin oldum.' },
      { id: 'dukkan', k: ZC.dukkan, c: 'Dükkânın anahtarı sende miydi diyorsunuz? Bende yedek vardı, evet; babamın ölümünden sonra kapadım.' },
      { id: 'karar', k: ZC.karar, c: 'Dr. Kâzım Bey “kalp” yazdı. Ben itiraz etmedim; ölünün arkasından kapıyı çalmak istemedim.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('zc-aras') ? 'Bezi getiren kişi... Hulki Bey. Fabrikasını kapatmıştı, ama bezi biliyormuş demek.' : 'Nuri Bey, belki. Ama o kitapla ilgilenmezdi. Bilmiyorum.'; } },
      { id: 'katil', k: K.katil, c: 'Babamı ben mi? Ben ona hap verirdim, zehir değil. [Gözlem: Sesi çatlıyor.]' }
    ],
    devam: { aksam: true, belirti: true, katalog: true, katil: 'Başka bir şey söylemeyeceğim.' },
    belge: {
      'zc-selim': '[Gözlem: Dördüncü satıra bakıyor.] Selim görmüş...',
      'zc-gulseren2': 'Bunu ben söyledim. Artık saklayacak bir şeyim yok.',
      'zc-kimya2': '[Gözlem: Raporu okurken dudaklarını ısırıyor.] Bez... evet.',
      'zc-aras': 'Aras Boya. Hulki Bey’in eski fabrikası.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  S.ekle('zc-nuri', {
    ad: 'Nuri', konuAdlari: ZC_KONU,
    serbest: ['Sahaflığın dedikodusu çoktur, doğrusu azdır. Neyi soruyorsunuz?', 'Anlamadım. Borcu mu soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Nuri Erten. Kırk dokuz yaşındayım. Burhan’ın karşı dükkânında sahaflık yaparım.' },
      { id: 'aksam', k: k(AKS, ['hafta', '10 haziran']), c: 'O hafta dükkândaydım. Salı günü Burhan’a çay götürdüm, yarım saat oturdum. Sonra dükkânıma döndüm.' },
      DOG('Çarşıdaki hemen herkes görür; Hacı Salih ve Zeki Bey o gün bizi birlikte oturur gördü.'),
      { id: 'para', k: ZC.para, ifade: { id: 'zc-nr1a', t: 'Burhan’a 150.000 lira borcum vardı.' }, c: 'Burhan’a 150.000 lira borcum vardı. İcraya vereceğini söylemişti, ama vermedi. Barışmak için çay götürdüm.' },
      { id: 'cay', k: ZC.cay, ifade: { id: 'zc-nr1b', t: '10 Haziran’da ona çay götürdüm.' }, c: function (x) { return x.goster('zc-ekshum') ? 'Çay temiz çıkmış, raporda yazıyor. Ben demledim, ben götürdüm; kendi bardağımdan da içtim.' : '10 Haziran’da ona çay götürdüm. Kendi demimden, iki bardak. Birini ben içtim.'; } },
      { id: 'cilt', k: ZC.cilt, ifade: { id: 'zc-nr1c', t: 'Yeşil kitaba hiç dokunmadım.' }, c: 'Yeşil kitaba hiç dokunmadım. Zaten onu kimse eline vermezdi; Burhan Hulki Bey’in malına titrerdi.' },
      { id: 'kitap', k: ZC.kitap, c: 'Hayvânât Risalesi nadir bir kitaptır. Yurt dışında bir alıcı da bulunduğunu çarşıda duydum.' },
      { id: 'burhan', k: ZC.burhan, c: 'Burhan’la yirmi yıl karşı karşıya oturduk. Sert adamdı, adildi. Bana yardım ettiği de olurdu.' },
      { id: 'hulki', k: ZC.hulki, c: function (x) { return x.goster('zc-aras') ? 'Hulki Bey eski fabrikatör. Boya işini bilir, eski yeşilleri de... Ama kötülük düşünemem.' : 'Hulki Bey saygın bir koleksiyoncudur; Burhan’ın parayı tuttuğu müşterilerden.'; } },
      { id: 'recep', k: ZC.recep, c: 'Recep Usta işini bilir. Cildi yeni yapmış, çarşı övüyordu.' },
      { id: 'gulseren', k: ZC.gulseren, c: 'Gülseren Hanım babasına çok bağlıydı. Ama eczanesinin borcu vardı, çarşıda konuşuluyordu.' },
      { id: 'selim', k: ZC.selim, c: 'Selim çocuk iyi biridir. Ona da zarar geldiğini duyunca çok üzüldüm.' },
      { id: 'zehir', k: ZC.zehir, c: 'Zehirlenmeyi hastane söyleyince duydum. Ben çaycıyım, ağızlara bakarım; kitabın cildinden zehir çıkacağını kim düşünür?' },
      { id: 'dukkan', k: ZC.dukkan, c: 'Burhan’ın çekmecesine bakmadım. Masa kenarında oturdum, çay içtik.' },
      { id: 'belirti', k: ZC.belirti, c: 'Burhan son görüşmemizde ellerini gömleğine siliyordu, yüzü soluktu. Sağlıksız görünüyordu.' },
      { id: 'katalog', k: ZC.katalog, c: 'Burhan’ın katalog defteri herkesin dilindeydi; şifreyle yazarmış, ama ben okuyamam.' },
      { id: 'muhur', k: ZC.muhur, c: function (x) { return (x.goster('zc-muze') || x.goster('zc-gulseren2')) ? 'Burhan bir keresinde “bir kitabı müzeye göstermeliyim” dedi, yarım ağızla; adını vermedi. Sonra bir daha açmadı.' : 'Müze mi? Sahaf müzeyle uğraşmaz, bilmem.'; } },
      { id: 'sence', k: K.sence, c: 'Bilmem. Eczacı kız olabilir, ama kız babasını sever. Hulki Bey kitabın sahibi; o da neden yapsın? Çözemiyorum.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Karşı dükkânda yirmi yıl çay içtik. [Gözlem: Tespihi sıkıyor.]' }
    ],
    devam: { aksam: true, para: true, cay: true, katil: 'Başka diyecek bir şeyim yok.' },
    belge: {
      'zc-selim': '[Gözlem: Üçüncü satıra bakıyor.] Çayı ben götürdüm. Doğru.',
      'zc-ekshum': 'Çay temiz çıkmış. Allah’a şükür.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });
})();
