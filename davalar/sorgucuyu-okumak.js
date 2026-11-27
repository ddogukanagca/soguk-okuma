/* Dosya: sorgucuyu-okumak. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'sorgucuyu-okumak', zorluk: 2,
    no: 'Dosya 2000/0118',
    baslik: 'Sorgucuyu Okumak',
    yer: 'Fatih, İstanbul',
    brifing: [
      '14 Ocak 2000 cuma akşamı Fatih Vatan Caddesi’ndeki Berk Sarraflık’ta sarraf Salih Berk (61), kasanın önünde başına vurulmuş hâlde bulundu. Kasa boşaltılmış, kapı dıştan anahtarla kilitlenmişti.',
      'Üç gün sonra Aksaray’da üstünde on bir kaplama bilezikle yakalanan küçük dolandırıcı Fikret Duman, Fatih Karakolu’nda on üç saat konuştu ve bir çete patronunu anlattı: Kara Hamdi. Üç ay Aksaray’da Hamdi arandı. Böyle biri bulunamadı. Dosya faili meçhul kaldı.',
      'Bir tutanağı okurken yalnız anlatanı değil, soranı da dinle. Bazı cevapların nereden geldiğini bilmek, bazı cevapları ağırlıksız bırakır.'
    ],
    supheliler: [
      { id: 'sk-fikret', ad: 'Fikret Duman', rol: '38, seyyar satıcı ve küçük dolandırıcı. Karakolda “patron”u anlatan adam.' },
      { id: 'sk-hilmi', ad: 'Hilmi Berk', rol: '33, maktulün oğlu. Dükkânı devralacak; kumar borcu var.' },
      { id: 'sk-necla', ad: 'Necla Yurt', rol: '47, dükkânın yirmi iki yıllık muhasebecisi ve kasiyeri.' },
      { id: 'sk-kazim', ad: 'Kâzım Oral', rol: '55, bitişikteki kuyumcu. Berk’in binasını satın almak istiyordu.' }
    ],
    belgeler: [
      {
        id: 'sk-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '15 Ocak 2000, 08.50'], ['Yer', 'Fatih, Vatan Caddesi 216, Berk Sarraflık'], ['Düzenleyen', 'Fatih Karakolu, Kom. Yrd. Nihat Sarı']],
        metin: [
          'Dükkânı cumartesi sabahı Kâzım Oral’ın çırağı Ali fark etti: camlı kapı kilitli, kepenk yarıya inik, içeride ışık sönük. Kapı, kilit zorlanmadan, Berk’in oğlu Hilmi Berk’in getirdiği anahtarla açıldı.',
          'Salih Berk kasanın önünde yüzükoyun. Yanında kanlı, bir kiloluk pirinç terazi ağırlığı; ağırlık dükkânın terazi takımından.',
          'Ana kasa açık; zorlama izi yok. İçinde altın ve döviz yok, yalnız defterler duruyor. Hilmi Berk ve muhasebeci Necla Yurt’un beyanına göre kasada 42 çeyrek, 9 bilezik, 2.800 dolar ve yaklaşık 600 milyon lira bulunuyordu. Kasa kombinasyonunu Berk, oğlu ve muhasebeci bilir.',
          'Kasanın alt gözünde dört haneli şifreli, ayrı bir çelik kutu var; açılmamış. Duvarda çerçeveli esnaf ruhsatı asılı: Esnaf Sicil No 3092.',
          'Dükkânın tek kapı kilidi dıştan anahtarla kilitlenebilir. Üç anahtar vardır (ayrı tutanak). Maktulün cebindeki anahtar yerinde.'
        ]
      },
      {
        id: 'sk-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Otopsi raporu',
        alanlar: [['Tarih', '17 Ocak 2000'], ['Kurum', 'Adli Tıp Kurumu İstanbul Morg İhtisas Dairesi'], ['Maktul', 'Salih Berk, 61']],
        metin: [
          'Ölüm nedeni: ensede künt cisim darbesi, kafatası kırığı. Tek darbe; ikinci vuruş yok.',
          'Ölüm zamanı: 14 Ocak akşamı, 18.30 ile 20.00 arası.',
          'Midede çay ve yarım simit; son yemek öğleden sonra.',
          'Maktulün sağ elinde sabit yazı kalemi lekesi. Savunma yarası yok; vurulduğunu görmemiş olabilir.'
        ]
      },
      {
        id: 'sk-anahtar', grup: 'Olay yeri', tur: 'tablo', ad: 'Dükkân anahtarları tespit tutanağı',
        aciklama: 'Berk Sarraflık dış kapısının üç anahtarı. Tespit: 15–16 Ocak 2000.',
        sutunlar: ['Anahtar sahibi', 'Anahtarlık', 'Nerede bulundu'],
        satirlar: [
          ['Salih Berk', 'Metal halka, ev anahtarıyla birlikte', 'Cebinde, olay yerinde'],
          ['Hilmi Berk', 'Deri kılıf, plaka tokalı', 'Evinde, Hilmi Berk’in beyanıyla alındı'],
          ['Necla Yurt', 'Halka ucunda kırmızı püskül', 'Çantasında, Necla Yurt’un beyanıyla alındı']
        ]
      },
      {
        id: 'sk-kutu', grup: 'Olay yeri', tur: 'kasa', ad: 'Kasadaki çelik kutuyu aç', kisa: 'kutu',
        aciklama: 'Kasanın alt gözünde dört haneli, ayrı bir çelik kutu var. Salih Berk’in ajandasındaki nota ve dükkânın duvarına bak.',
        sifre: '3092',
        acar: ['sk-ozel']
      },
      {
        id: 'sk-ozel', grup: 'Olay yeri', tur: 'rapor', ad: 'Salih Berk’in özel defteri', kilitli: true,
        alanlar: [['Bulunduğu yer', 'Kasa içindeki çelik kutu'], ['Yazan', 'Salih Berk, el yazısıyla']],
        metin: [
          'Defterin ilk sayfası: “Kasa sayımı ile gün sonu defteri tutmuyor. 1997’den beri yılda iki üç kilo.” Aşağıda her yıl için ayrı ayrı sayılar var; toplam “yaklaşık 11,5 kilo altın”. Bir yan notu: “Bilezik hesabı, çeyrek hesabı, Ziraat havalesi: hepsi N.Y.’nin yazısı.”',
          'Son sayfa, 13 Ocak: “Şahap Bey’e söyledim, Pazartesi 10.00’da hesaba bakacak. Necla’ya bir şey demedim. 22 yıl. Evine gidip yüzüne söylemek istiyorum ama cesaret edemiyorum. Kutuyu oğlan bile bilmez.”'
        ]
      },
      {
        id: 'sk-ajanda', grup: 'Olay yeri', tur: 'el', ad: 'Salih Berk’in cep ajandası',
        satirlar: [
          { t: '12 Ocak Çarşamba. Hilmi yine para istedi. Bu sefer elli milyar. “Dükkânı bana devret” diyor. Vermem.' },
          { t: '13 Ocak Perşembe. Kâzım bina için yine geldi. Bu sefer kapıyı çarptı. Binayı ona satmam.' },
          { t: '14 Cuma. Akşam kasayı kendim sayacağım. Şahap Bey’i ara. Pzt 17: 10.00 Şahap Bey, defterler.' },
          { t: 'Çelik kutunun şifresi, sicil numaram. Unutursam ruhsata bakarım. Kimse tahmin edemez.' }
        ]
      },
      {
        id: 'sk-telefon', grup: 'Kayıtlar', tur: 'tablo', ad: 'Berk Sarraflık telefon dökümü, 14 Ocak',
        aciklama: 'Dükkân sabit telefonunun Türk Telekom dökümü.',
        sutunlar: ['Saat', 'Yön', 'Numara / kişi', 'Süre'],
        satirlar: [
          ['16.40', 'Gelen', 'Hilmi Berk (cep)', '1 dk'],
          ['18.37', 'Giden', 'Şahap Tunç (mali müşavir), ev', '3 dk'],
          ['19.25', 'Gelen', 'Kâzım Oral Kuyumculuk', 'Cevapsız']
        ]
      },
      {
        id: 'sk-cirak', grup: 'Tanıklar', tur: 'sorgu', ad: 'İfade: Ali Kaplan (Kâzım Oral’ın çırağı)', kisi: 'Ali',
        satirlar: [
          { k: 'C', id: 'al1a', t: 'Çırağım, on beş yaşındayım. Cuma akşamı Oral Usta’nın vitrinine mal diziyordum, kapanışa kadar.' },
          { k: 'C', id: 'al1b', t: 'Hilmi Abi 18.20 gibi Berk Usta’nın dükkânından sinirli çıktı. Kapıyı çarptı. Aksaray tarafına yürüdü. Tanırım, her gün görürüm.' },
          { k: 'C', id: 'al1c', t: '18.45’te çay ocağına gittim, döndüğümde yediye beş vardı. Berk Usta’nın kepengi yarı inikti, ışık sönüktü, kapı kilitliydi. 19.30’a kadar vitrinde durdum; kimse girmedi, kimse çıkmadı.' },
          { k: 'C', id: 'al1d', t: 'Oral Usta o akşam kapanışta dükkândaydı. Gece sekize kadar burada oturdu, hesap yaptı.' }
        ]
      },
      {
        id: 'sk-yakalama', grup: 'Kayıtlar', tur: 'rapor', ad: 'Gözaltı ve yakalama tutanağı, Fikret Duman',
        alanlar: [['Tarih', '17 Ocak 2000, 22.40'], ['Yer', 'Aksaray, Valide Camii yanı'], ['Düzenleyen', 'Fatih Karakolu, Pol. Memuru Cengiz Tatar']],
        metin: [
          'Aksaray’da altın bilezik satmaya çalışan Fikret Duman (38), bir müşterinin şikâyeti üzerine yakalandı. Üstünden 11 adet 22 ayar damgalı kaplama bilezik çıktı.',
          'Sorgusu 18 Ocak 2000 sabahı 09.10’da başladı, 22.20’de bitti. Sorgucu: Kom. Ömer Hızal. Tutanak: Pol. Mem. Cengiz Tatar.',
          'Duman’ın anlattığı “Hamdi” lakaplı kişi için Aksaray, Laleli ve Fatih esnafı arasında üç ay araştırma yapıldı. Tarife uyan, bilezik ve araç bilgisini taşıyan bir kişi bulunamadı.',
          'Berk cinayetinin Duman’ın beyan ettiği şekilde işlendiğine dair dosyada kanıt yoktur. Takipsizlik önerilmiştir.',
          'Ekler: Ek-1 olay yeri tutanağı. Ek-2 otopsi raporu. Ek-3 anahtar tespiti. Ek-4 üst arama tutanağı. Ek-5 Fatih Kuyumcular Odası bilirkişi raporu (bileziklerin kaplama kaynağı; ekte sunulmuştur). Ek-6 sorgu tutanakları.'
        ]
      },
      {
        id: 'sk-ustarama', grup: 'Kayıtlar', tur: 'fis', ad: 'Üst arama tutanağı, Fikret Duman',
        satirlar: [
          'FATİH KARAKOLU · ÜST ARAMA · 17.01.2000 22.55',
          '11 adet kaplama bilezik. 41.000.000 TL nakit. 1 adet Akbil (bakiye 3.200.000).',
          'Kartvizit: KÂZIM ORAL KUYUMCULUK, Vatan Cad. No 218, Fatih. Arka yüzde kurşun kalemle: “12.01 – 6 bilezik teslim – K. Oral’dan 300 alındı”.',
          'Cep telefonu yok. Sağ cebinde katlanmış bir Beyoğlu–Aksaray çay ocağı fişi.'
        ]
      },
      {
        id: 'sk-fikret1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Fikret Duman (1), 18 Ocak 2000', kisi: 'Fikret',
        satirlar: [
          { k: 'G', t: 'Sorgu 09.10’da başladı. Sorgucu Kom. Ömer Hızal. Duman’ın eli titriyor, çay istiyor.' },
          { k: 'S', t: 'Adın, yaşın, ne iş yaparsın?' },
          { k: 'C', id: 'fd1a', t: 'Fikret Duman, otuz sekiz. Seyyar satıcıyım. Hurda alırım satarım, aracılık yaparım.' },
          { k: 'S', t: 'Aksaray’da üstünden on bir bilezik çıktı. Altın değil, kaplama. Kimden aldın?' },
          { k: 'C', id: 'fd1b', t: 'Bir adamdan aldım abi, tanımam. Altın diye verdi, ben de kandırıldım.' },
          { k: 'S', t: 'Kandırılan adam on bir bileziği yanında taşımaz. Bu işlerin arkasında hep bir patron olur. Aksaray’da eskiden Hamdi diye biri vardı, onun adamı mısın?' },
          { k: 'C', id: 'fd1c', t: 'Hamdi... Evet abi, Hamdi. Kara Hamdi derler. Beni o bu işe sokmuştu.' },
          { k: 'S', t: 'Elli yaşlarında, bıyıklı, iri yarı bir adamdı, değil mi?' },
          { k: 'C', id: 'fd1d', t: 'O, aynen o. Elli yaşlarında, bıyıklı, iri yarı.' },
          { k: 'S', t: 'Mavi bir Murat’la gezerdi. Altına bindin mi hiç?' },
          { k: 'C', id: 'fd1e', t: 'Mavi Murat. Binmez miyim abi, her gün altına binerdim.' },
          { k: 'G', t: 'Duman çayı bitirdi, bardağı iki eliyle tuttu. Hızal sigara ikram etti.' },
          { k: 'S', t: 'Fatih’te Berk’in sarraflığı vardı. Berk Hamdi’ye borçluydu, öyle mi?' },
          { k: 'C', id: 'fd1f', t: 'Borçluydu. Hamdi onu hep sıkıştırırdı.' },
          { k: 'S', t: 'Cuma akşamı yedi sularında Hamdi içeri girdi, değil mi?' },
          { k: 'C', id: 'fd1g', t: 'Yedi gibi girdi içeri, evet.' },
          { k: 'S', t: 'Sen ne yapıyordun o sırada? Dışarıda gözcülük mü?' },
          { k: 'C', id: 'fd1h', t: 'Karşı kaldırımda gözcülük yapıyordum. Hamdi öyle isterdi.' },
          { k: 'S', t: 'Karşıdan başka ne gördün? Anlat.' },
          { k: 'C', id: 'fd1i', t: 'Başka... Bir ara biri kapıyı kilitledi, gitti. Anahtarın ucunda kırmızı bir püskül sallanıyordu. Ben anahtara bakarım, mesleki.' },
          { k: 'S', t: 'Cuma günü Fatih’e kaçta geldin?' },
          { k: 'C', id: 'fd1j', t: 'Dört gibi. Çay ocağında oturdum, bir şey almadım.' },
          { k: 'G', t: 'Sorgu 22.20’de bitti. Duman, tutanağı okumadan imzaladı.' }
        ]
      },
      {
        id: 'sk-hilmi1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Hilmi Berk (1)', kisi: 'Hilmi',
        satirlar: [
          { k: 'C', id: 'hb1a', t: 'Cuma günü dükkâna hiç uğramadım. Öğleden sonra Kapalıçarşı’da müşteri bakıyordum, akşam eve geçtim.' },
          { k: 'C', id: 'hb1b', t: 'Babamla aram iyiydi. Para istemedim, ihtiyacım yok.' },
          { k: 'G', t: 'Cep telefonunu sürekli çeviriyor, ekranına bakıp kapatıyor.' },
          { k: 'C', id: 'hb1c', t: 'Dükkânın anahtarı bende var, evet. Cumartesi sabahı açan ben oldum.' }
        ]
      },
      {
        id: 'sk-necla1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Necla Yurt (1)', kisi: 'Necla',
        satirlar: [
          { k: 'C', id: 'ny1a', t: 'Cuma günü 18.00’de çıktım. Migrenim vardı. Doğruca Fındıkzade’deki eve gittim, bir daha dükkâna dönmedim.' },
          { k: 'C', id: 'ny1b', t: 'Salih Bey’le yirmi iki yıl çalıştım. Hesaplarında bir kuruş eksik çıkmaz.' },
          { k: 'G', t: 'Eldivenlerini çıkarmıyor. Konuşurken çantasını dizine bastırıyor.' },
          { k: 'C', id: 'ny1c', t: 'Hilmi’nin kumar borcunu herkes bilir. Babasıyla ay başından beri konuşmuyorlardı bile.' }
        ]
      },
      {
        id: 'sk-kazim1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Kâzım Oral (1)', kisi: 'Kâzım',
        satirlar: [
          { k: 'C', id: 'kz1a', t: 'Fikret Duman diye birini hiç tanımam. Adını ilk defa sizden duyuyorum.' },
          { k: 'C', id: 'kz1b', t: 'Cuma akşamı 18.30’da dükkânı kapattım, Bayrampaşa’daki eve gittim. Fatih’ten ayrıldım.' },
          { k: 'C', id: 'kz1c', t: 'Berk’le aramız iyiydi. Bir binayı konuşuyorduk, o kadar. Satmasa da küsmezdik.' },
          { k: 'G', t: 'Bıyığını sol eliyle düzeltiyor. Masanın altında ayağı oynuyor.' }
        ]
      },
      {
        id: 'sk-esles', grup: 'Sorgular', tur: 'bulmaca', tip: 'eslestir', ad: 'Cevabın sahibi: kim söyledi?',
        aciklama: 'Fikret Duman’ın “patron” anlatısındaki her ayrıntı sorgu tutanağında bir yerde geçiyor. Hangi cevabın hangi sorudan çıktığını eşleştir. Sorgucu sorusunda söylemediği bir ayrıntı varsa, ona “hiçbir soru” yaz.',
        solBaslik: 'Duman’ın cevabındaki ayrıntı', sagBaslik: 'Sorgucunun sorusu',
        sol: [
          { id: 'hamdi', t: 'Patronun adı Hamdi' },
          { id: 'tarif', t: 'Elli yaşlarında, bıyıklı, iri yarı' },
          { id: 'araba', t: 'Mavi Murat’ı var' },
          { id: 'borc', t: 'Berk patrona borçluydu' },
          { id: 'yedi', t: 'Yedi gibi içeri girdi' },
          { id: 'gozcu', t: 'Duman karşıda gözcülük yapıyordu' },
          { id: 'puskul', t: 'Anahtarın ucunda kırmızı püskül vardı' }
        ],
        sag: [
          { id: 'q3', t: '“...Aksaray’da eskiden Hamdi diye biri vardı, onun adamı mısın?”' },
          { id: 'q4', t: '“Elli yaşlarında, bıyıklı, iri yarı bir adamdı, değil mi?”' },
          { id: 'q5', t: '“Mavi bir Murat’la gezerdi. Altına bindin mi hiç?”' },
          { id: 'q6', t: '“Berk Hamdi’ye borçluydu, öyle mi?”' },
          { id: 'q7', t: '“Cuma akşamı yedi sularında Hamdi içeri girdi, değil mi?”' },
          { id: 'q8', t: '“Sen ne yapıyordun o sırada? Dışarıda gözcülük mü?”' },
          { id: 'yok', t: 'Hiçbir soru: kendiliğinden söylenmiş' },
          { id: 'q1', t: '“Adın, yaşın, ne iş yaparsın?”' },
          { id: 'q10', t: '“Cuma günü Fatih’e kaçta geldin?”' }
        ],
        dogru: { hamdi: 'q3', tarif: 'q4', araba: 'q5', borc: 'q6', yedi: 'q7', gozcu: 'q8', puskul: 'yok' },
        acar: ['sk-hizal'],
        basari: 'Hamdi, Hamdi’nin yaşı, arabası, borcu, saati, hatta Duman’ın gözcülüğü: hepsini Hızal sormuş, Duman “evet” demiş. Yalnız kırmızı püskül hiçbir sorudan gelmiyor. Onu Duman kendi gözüyle görmüş. Hızal’ın dosya notu masana kondu.'
      },
      {
        id: 'sk-hizal', grup: 'Sorgular', tur: 'el', ad: 'Kom. Hızal’ın cep defteri, 18 Ocak', kilitli: true,
        satirlar: [
          { t: '18 Ocak, akşam. Duman açılıyor. Hamdi’yi ben verdim, o aldı.' },
          { t: 'Kâzım Oral’dan şüphelenmiyor değilim: elli yaş, bıyık, iri, mavi Murat’ı var. Duman’a Oral’ı tarif ettim, “aynen o” dedi. Üç ay Aksaray’da yanlış kişiyi aradım.' },
          { t: 'Duman’ın bana vermediğim tek şey: anahtar halkası. O benim sorumdan çıkmadı.' },
          { t: 'Yarın yeniden sorarım. Oğlanın kasada ne arayacağını da sormak lazım.' }
        ]
      },
      {
        id: 'sk-fikret2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Fikret Duman (2), 24 Ocak 2000', kisi: 'Fikret', kilitli: true,
        satirlar: [
          { k: 'G', t: 'Duman bu kez avukatsız, çay istemeden oturdu. Ellerini masaya koydu.' },
          { k: 'C', id: 'fd2a', t: 'Hamdi diye biri yok. Siz söyledikçe ben evet dedim. Ceza hafifler diye, bir yerden sonra yalan beni taşıdı.' },
          { k: 'C', id: 'fd2b', t: 'Cuma akşamı oradaydım. “Altın düşürdüm” oyunu için sarraftan çıkan müşteri bekliyordum. Karşıda, çay ocağının önünde 18.15’ten 19.10’a kadar durdum.' },
          { k: 'C', id: 'fd2c', t: 'Hilmi, sarrafın oğlu, 18.20’de kızgın çıktı, Aksaray’a yürüdü. Dükkâna ondan sonra yediye kadar bir tek kişi girdi.' },
          { k: 'C', id: 'fd2d', t: '18.40 gibi muhasebeci Necla Hanım geri geldi. Akşamüstü “migren” deyip çıkmıştı. Kendi anahtarıyla girdi. On dakika sonra çıktı, çantasına bir şey tıkıştırdı, kapıyı kilitledi. Anahtarın ucunda kırmızı püskül vardı.' },
          { k: 'C', id: 'fd2e', t: 'Söylemedim çünkü “orada ne işin vardı” derdiniz. Bir de Necla Hanım bana bir kez “polisi çağıracağım” demişti, o gün de gözüme bakmadı.' }
        ]
      },
      {
        id: 'sk-hilmi2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Hilmi Berk (2)', kisi: 'Hilmi', kilitli: true,
        satirlar: [
          { k: 'C', id: 'hb2a', t: 'Tamam, uğradım. 18.10’da dükkâna girdim. Elli milyar istedim, tefeciye vadesi gelmişti. Babam “dükkânı sana vermem” dedi, bağıştık. Kapıyı çarpıp çıktım, 18.25’te.' },
          { k: 'C', id: 'hb2b', t: 'Aksaray’da Hilal Kahvesi’nde kâğıt oynadım. 18.40’tan 22.00’ye kadar. Garson de masadakiler de bilir.' },
          { k: 'C', id: 'hb2c', t: 'Çıkarken babam telefona uzandı. “Şahap’ı arayacağım” dedi. “Pazartesi birileri çok rahat uyuyamayacak” dedi. Ben kendimi sandım.' },
          { k: 'G', t: 'Gözlerini ovuşturuyor; avucunda kuruyan bir su damlası.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'sk-c1', ifade: 'fd1g', kanit: 'sk-cirak', satir: 'al1c', acar: ['sk-fikret2'], sonuc: 'Duman, Hamdi’nin yediye doğru dükkâna girdiğini söylemişti; çırak Ali, saat 19.05’te dükkânın kilitli ve ışıksız olduğunu, 19.30’a kadar kimsenin girmediğini söylüyor. Duman yeniden sorgulandı.' },
      { id: 'sk-c2', ifade: 'hb1a', kanit: 'sk-cirak', satir: 'al1b', acar: ['sk-hilmi2'], sonuc: 'Hilmi cuma günü dükkâna hiç uğramadığını söylemişti; çırak Ali onu 18.20’de dükkândan öfkeyle çıkarken görmüş. Hilmi yeniden sorgulandı.' },
      { id: 'sk-c3', ifade: 'ny1a', kanit: 'sk-fikret2', satir: 'fd2d', acar: [], sonuc: 'Necla 18.00’de çıktığını ve dükkâna dönmediğini söylemişti; Duman, onu 18.40’ta kendi anahtarıyla içeri girerken, on dakika sonra kilitleyip çıkarken görmüş. Anahtar tespit tutanağında Necla’nın halkası kırmızı püsküllü.' },
      { id: 'sk-c4', ifade: 'kz1a', kanit: 'sk-ustarama', satir: 's2', acar: [], sonuc: 'Kâzım, Fikret Duman’ı hiç tanımadığını söylemişti; Duman’ın cebinden çıkan kartvizitin arkasında Oral’ın adı, “6 bilezik teslim” ve “300 alındı” notu var.' }
    ],
    rapor: {
      katil: {
        soru: 'Salih Berk’i kim öldürdü?',
        secenekler: [
          { id: 'sk-fikret', t: 'Fikret Duman' }, { id: 'sk-hilmi', t: 'Hilmi Berk' }, { id: 'sk-necla', t: 'Necla Yurt' },
          { id: 'sk-kazim', t: 'Kâzım Oral' }, { id: 'kimse', t: 'Kara Hamdi adlı bir patron ve adamları' }
        ],
        dogru: 'sk-necla'
      },
      yontem: {
        soru: 'Ne oldu?',
        secenekler: [
          { id: 'geri', t: 'Katil 18.40’tan sonra kendi anahtarıyla dükkâna geri girdi, Berk’i terazi ağırlığıyla vurdu, kasayı boşaltıp soygun görüntüsü verdi ve kapıyı dıştan kilitledi.' },
          { id: 'cete', t: 'Bir çete üyesi yedi sularında Berk’in açtığı kapıdan girip onu vurdu, kasayı boşalttı ve Berk’in cebindeki anahtarla dükkânı dışarıdan kilitleyerek kaçtı.' },
          { id: 'kavga', t: 'Berk, 18.20’deki kavgada ağırlıkla vuruldu; katil kasayı boşaltıp kapıyı kilitledi ve 18.37’deki telefon konuşması sonradan karıştırılmış gibi görünüyor.' },
          { id: 'depo', t: 'Katil, komşu dükkânla ortak depo kapısından girdi, Berk’i vurup kasayı boşalttı ve ana kapıyı dıştan başka bir anahtarla kilitleyip çıktı.' }
        ],
        dogru: 'geri'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'acik', t: 'Yıllardır kasadan eksilen altının defterlerdeki açığı pazartesi günkü hesap kontrolüyle ortaya çıkacak ve katil sorumlu tutulacaktı.' },
          { id: 'borc', t: 'Katil, yüksek bir kumar borcunu kapatmak için kasadaki altına ve dolara ihtiyaç duyuyor, Berk’in para vermeyi reddetmesine öfkeleniyordu.' },
          { id: 'bina', t: 'Berk, yandaki binayı satmayı reddediyordu; katil o binayı almak için aylardır baskı yapıyor, son görüşme kavgaya dönmüştü.' },
          { id: 'sahte', t: 'Berk, çevre dükkânlara dağılan kaplama bileziklerin kaynağını bulmuştu ve çıkacak ihbar bir sahte altın hattını bitirecekti.' }
        ],
        dogru: 'acik'
      },
      kanit: {
        anahtar: ['sk-anahtar', 'sk-fikret1', 'sk-fikret2', 'sk-cirak', 'sk-ozel', 'sk-ajanda', 'sk-telefon', 'sk-olay', 'sk-esles', 'sk-hizal', 'sk-hilmi2', 'sk-ustarama'],
        agirlar: ['sk-fikret2', 'sk-ozel', 'sk-anahtar', 'sk-cirak', 'sk-ustarama'],
        agir: 3
      }
    },
    iz: {
      belge: 'sk-yakalama', satir: 'm4',
      bulundu: 'Ek-5’in yerinde, Ek-4 ile Ek-6 arasında kurumuş bir karanfil yaprağı. Kuyumcular Odası bilirkişi raporu dosyada yok. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: kaplama bileziklerin kaynağını gösteren rapor, Kâzım Oral’ın atölyesine çıkıyordu. Rapor kaybolunca sahte altın hattı da, Duman’ın ağzından çıkan Hamdi de kimsenin işine karışmadı.',
      kart: {
        baslik: 'Dosya zimmet kartı: 2000/0118',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '24.04.2000 | giriş | H. Kalın    | -',
          '11.09.2001 | çıkış | H. Kalın    | M.Y.',
          '02.10.2001 | iade  | H. Kalın    | M.Y.',
          '19.02.2003 | çıkış | H. Kalın    | R.A.',
          '08.09.2003 | iade  | H. Kalın    | R.A.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle. 2001 satırlarında paraf başka kalem.'
      }
    },
    itiraf: [
      'Necla Yurt (73), Hızal’ın cep defterinin ve Duman’ın ikinci ifadesinin kopyalarını görünce gözlüğünü çıkardı.',
      '“Kasadan on bir buçuk kilo altın aldım. Yirmi iki yıl. Önce borç diye başladı, sonra defteri ben yazdığım için kimse bakmadı. Salih Bey Pazartesi Şahap Bey’e gidecekti. Migren diye çıktım, yarım saat yürüdüm, geri döndüm. Yüzüne söyleyecektim. Önce bir şey dedi, sonra sırtını döndü, terazi masadaydı.',
      'Kasayı boşalttım, soygun olsun diye. Çelik kutuyu bilmiyordum. Anahtarımı çekerken karşı kaldırımda biri var mıydı, bakmadım.”',
      'Fikret Duman 2009’da öldü. Kâzım Oral’ın sahte altın ağı 2003’te, bir başka dosyada ortaya çıktı.'
    ]
  });

  var SK = {
    hamdi: ['hamdi', 'kara hamdi', 'patron', 'cete', 'cetenin', 'elebasi', 'arkasinda'],
    tarif: ['biyik', 'iri', 'elli yas', 'tarif', 'nasil biri', 'gorunus', 'boyu', 'kilolu'],
    araba: ['murat', 'araba', 'mavi', 'plaka', 'arac'],
    bilezik: ['bilezik', 'kaplama', 'altin', 'sahte', 'damga', 'ayar', 'kuyumcu'],
    gozcu: ['gozcu', 'karsi kaldirim', 'cay ocag', 'karsida', 'dusurdum', 'altin dusur', 'dusur'],
    puskul: ['puskul', 'anahtar', 'halka', 'kirmizi', 'kapiyi kilitle', 'kilitledi', 'kilit'],
    kasa: ['kasa', 'celik', 'kutu', 'sifre', 'kombinasyon', 'soygun', 'cekmece'],
    defter: ['defter', 'hesap', 'acik', 'kilo', 'zimmet', 'eksik', 'havale', 'muhasebe'],
    sahap: ['sahap', 'musavir', 'mali musavir', 'pazartesi', 'kontrol', 'denetim'],
    borc: k(K.para, ['kumar', 'tefeci', 'iskambil', 'kahve', 'milyar', 'elli milyar']),
    telefon: k(K.telefon, ['cep', 'sabit', '18 37', '19 25', 'arama']),
    cirak: ['cirak', 'ali ', 'vitrin', 'kepenk', 'isik'],
    bina: ['bina', 'satin', 'satis', 'satmak', 'satmaz', 'kira', 'arsa', 'tapu'],
    terazi: ['terazi', 'agirlik', 'kilo agir', 'darbe', 'vurul', 'oldur'],
    migren: ['migren', 'findikzade', 'eve gitt', 'ev ', 'sabah cik'],
    sorgucu: ['hizal', 'sorgucu', 'komiser', 'tutanak', 'ifade', 'sorular', 'karakol'],
    fikret: ['fikret', 'duman', 'dolandirici', 'seyyar'],
    hilmi: ['hilmi', 'oglu', 'oglan', 'ogul', 'oglunuz'],
    necla: ['necla', 'muhasebeci', 'kasiyer', 'hanim'],
    kazim: ['kazim', 'oral', 'komsu', 'bitisik', 'rakip'],
    salih: ['salih', 'berk', 'sarraf', 'maktul', 'baban', 'babaniz', 'patronunuz', 'usta']
  };
  var SK_AGIR = ['sk-fikret2', 'sk-ozel', 'sk-anahtar', 'sk-cirak'];
  var SK_KONU = 'cuma akşamı, Hamdi, anahtar ve püskül, kasa ve kutu, defterler, Pazartesi, borç, çırak, telefon, sorgucu';
  S.ornekEkle('sorgucuyu-okumak', {
    _: [
      { baslik: 'O akşam', sorular: ['Cuma akşamı kaçta ayrıldın?', 'Dükkâna kaçta girdin?', 'Karşı kaldırımda kimi gördün?', 'Anahtar kimlerde var?'] },
      { baslik: 'Dükkân', sorular: ['Kasayı kimler açabilir?', 'Salih Bey kimden korkuyordu?', 'Pazartesi ne olacaktı?', { q: 'Kırmızı püsküllü anahtarlık kimin?', gerek: { okundu: 'sk-anahtar' } }] }
    ],
    'sk-fikret': [{ baslik: 'Sorgu', sorular: ['Hamdi’yi nerede gördün?', 'Hamdi’nin arabası ne renkti?', 'Hızal’ın sorularından hangisini hatırlıyorsun?', 'Gözcülük kaçta başladı?'] }],
    'sk-hilmi': [{ baslik: 'Hilmi', sorular: ['Babanla ne konuştunuz?', 'Borcun kimde?', 'Cuma akşamı nerede kâğıt oynadın?', 'Dükkândan çıkarken ne yaptın?'] }],
    'sk-necla': [{ baslik: 'Necla', sorular: ['Migrenle nereye gittiniz?', 'Kasayı son kim saydı?', 'Defterleri kim yazar?', 'Anahtarlığınızda ne var?'] }],
    'sk-kazim': [{ baslik: 'Kâzım', sorular: ['Berk binayı neden satmadı?', 'Fikret Duman’dan ne aldın?', 'Cuma akşamı kaçta kapattın?', 'Berk’i aradın mı?'] }]
  });

  S.ekle('sk-fikret', {
    ad: 'Fikret', konuAdlari: SK_KONU, agirlar: SK_AGIR,
    serbest: ['Abi ben okumuşluğum yok, anlayacağım dilden sor. [Gözlem: Çay bardağını iki eliyle tutuyor.]', 'Siz ne dersiniz ben ona evet derim abi. [Gözlem: Gülümsüyor, sonra gülümsemesini yutuyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Fikret Duman. Otuz sekiz. Seyyar satıcı. Ne bulursam satarım, kime satarsam o benim müşterim.' },
      {
        id: 'aksam', k: k(K.aksam, SK.gozcu), c: function (x) {
          if (x.celiski('sk-c1') || x.goster('sk-fikret2') || x.goster('sk-cirak')) return 'Oradaydım abi. “Altın düşürdüm” için sarraftan çıkan müşteri bekliyordum. 18.15’ten 19.10’a kadar karşıdaydım. Hamdi’yi siz söylediniz.';
          return 'Karşı kaldırımda gözcülük yapıyordum. Hamdi öyle isterdi. Dört gibi geldim, çay ocağında oturdum.';
        }
      },
      {
        id: 'hamdi', k: k(SK.hamdi, SK.tarif, SK.araba), ifade: { id: 'fd1g', t: 'Hamdi cuma yedi gibi dükkâna girdi.' }, c: function (x) {
          if (x.celiski('sk-c1') || x.goster('sk-fikret2')) return 'Hamdi diye biri yok. Siz “Hamdi” dediniz, ben evet dedim. Sonra bıyık, Murat, hepsini siz verdiniz, ben tuttum. [Gözlem: Sesi kısık, ama düz konuşuyor.]';
          if (x.goster('sk-hizal')) return '[Gözlem: Hızal’ın notuna uzun uzun bakıyor.] Ben anlattım sandım... O verdi.';
          return 'Kara Hamdi. Elli yaşlarında, bıyıklı, iri yarı. Mavi Murat’ı var. Yedi gibi girdi içeri.';
        }
      },
      { id: 'bilezik', k: SK.bilezik, c: 'Bilezikleri Aksaray’da biri verdi, tanımam. Ben işi satarım, yapmam. [Gözlem: Bakışını kaçırıyor.]' },
      { id: 'borc', k: K.para, c: 'Üstümde kırk bir milyon vardı, hepsi bu. Hamdi’ye borcumuz yok.' },
      {
        id: 'puskul', k: SK.puskul, c: function (x) {
          if (x.goster('sk-anahtar') && !(x.celiski('sk-c1') || x.goster('sk-fikret2'))) return 'Anahtarlık... Kırmızı püskül o listede yazıyorsa kime aitse odur. Ben yalnız püskülü gördüm. [Gözlem: Tespit tutanağına eğiliyor.]';
          if (x.celiski('sk-c1') || x.goster('sk-fikret2')) return 'Kapıyı kilitleyen kadındı. Necla Hanım, muhasebeci. Kırmızı püskül onda. 18.40’ta girdi, 18.50’de çıktı, çantası doluydu. [Gözlem: “Doluydu” derken avuçlarını açıyor.]';
          return 'Biri kapıyı kilitleyip gitti. Anahtarın ucunda kırmızı püskül. Yüzüne bakmadım, anahtara baktım. Mesleki.';
        }
      },
      {
        id: 'hilmi', k: SK.hilmi, c: function (x) {
          if (x.celiski('sk-c1') || x.goster('sk-fikret2')) return 'Sarrafın oğlu 18.20’de kızgın çıktı, Aksaray’a yürüdü. Geri dönmedi. O dükkâna girmedi.';
          return 'Oğlunu tanımam abi. Gördüysem hatırlamam.';
        }
      },
      {
        id: 'necla', k: SK.necla, c: function (x) {
          if (x.celiski('sk-c1') || x.goster('sk-fikret2')) return 'Necla Hanım bir kez bana “polisi çağıracağım” demişti, çay ocağının önünde. O günden beri o dükkâna yaklaşmazdım. Cuma yaklaştım, ne işim vardı...';
          return 'Muhasebeci olabilir mi? Bilmem, bir kadın gördüm, o kadar.';
        }
      },
      { id: 'kazim', k: SK.kazim, c: function (x) { return x.goster('sk-ustarama') ? 'Oral Bey bilezik aldırırdı bana, “yenileme” derdi. Altın olmadığını bilirdi. [Gözlem: Gözü kartvizit satırına kayıyor.]' : 'Oral mı? Kuyumcu. Vatan’da çok kuyumcu var abi.'; } },
      { id: 'sorgucu', k: SK.sorgucu, c: function (x) { return x.goster('sk-hizal') ? 'Komiser Bey iyi adamdı. Kafası da iyi çalışır. Ben dinledim, o söyledi.' : 'Komiser Bey çok iyi adam. Çay söyledi, sigara verdi. Bana kötü davranmadı.'; } },
      { id: 'salih', k: SK.salih, c: 'Berk Usta’yı uzaktan tanırdım. Dükkânına bir kere girdim, bir bakmaya. Göz yoruyor, çıktım.' },
      { id: 'cirak', k: SK.cirak, c: function (x) { return x.goster('sk-cirak') ? 'Çocuk doğru söylüyor. Yediye beş vardı, ışık sönüktü. Hamdi girmedi, hiç girmedi.' : 'Çırak mı? Orası kalabalıktır, kim kimi görüyor.'; } },
      { id: 'sence', k: K.sence, c: function (x) { return x.celiski('sk-c1') ? 'Kapıyı kilitleyeni bulun. Ben ne dediysem Komiser söylettirdi, ama bu bir yalan değil.' : 'Hamdi’dir abi. Başka kim olur.'; } },
      {
        id: 'katil', k: K.katil, c: function (x) {
          if (x.celiski('sk-c1') || x.goster('sk-fikret2')) return 'Ben adam öldürmem abi. Cebimden kaplama bilezik çıkar, çıkar da kan çıkmaz. [Gözlem: Elini göğsüne koyuyor.]';
          return 'Ben mi? Ben değil. Hamdi.';
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Bir sürü şey söyledim abi, çoğu sizden duyduğumdu. Püskül benden.' : 'Yalan söylemiyorum abi.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukat paraya mal olur abi. Ben burada konuşurum.' }
    ],
    devam: { aksam: true, puskul: true, hamdi: 'Siz sordunuz, ben evet dedim. Başka ne diyeyim?' },
    belge: {
      'sk-fikret1': '[Gözlem: Tutanağı okurken dudakları kıpırdıyor.] İmzaladım, okumadım. Komiser Bey iyi niyetliydi.',
      'sk-cirak': 'Çocuk yanlış görmedi. Yediye beş vardı.',
      'sk-ustarama': 'Kartvizit Oral’ın. Altı bilezik verdim, üç yüz aldım. Bir yıl önceydi.',
      'sk-hizal': '[Gözlem: Not defterine bakarken yüzü sertleşiyor.] Üç ay Hamdi arandı demek...',
      'sk-esles': 'Püskülü ben söyledim. Başka hepsini siz.',
      'sk-anahtar': 'Kırmızı püskül... Necla Hanım’ın. Ben anahtara bakarım.',
      _: 'Bu kâğıtta ne yazıyor abi? Okumam yok.'
    }
  });

  S.ekle('sk-hilmi', {
    ad: 'Hilmi', konuAdlari: SK_KONU, agirlar: ['sk-hilmi2', 'sk-cirak', 'sk-telefon', 'sk-ajanda'],
    serbest: ['Bunu bilmiyorum. Babamı sorun. [Gözlem: Cep telefonunu ters çeviriyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Hilmi Berk. Otuz üç. Babamın dükkânında çalışıyorum, yani çalışıyordum.' },
      {
        id: 'aksam', k: k(K.aksam, ['cuma']), ifade: { id: 'hb1a', t: 'Cuma günü dükkâna hiç uğramadı.' }, c: function (x) {
          if (x.celiski('sk-c2') || x.goster('sk-hilmi2')) return 'Uğradım. 18.10’da girdim, 18.25’te çıktım. Para için. Sonra Hilal Kahvesi’nde kâğıt oynadım, 18.40’tan 22’ye kadar.';
          return 'Öğleden sonra Kapalıçarşı’da müşteri bakıyordum, akşam eve geçtim. Dükkâna hiç uğramadım.';
        }
      },
      { id: 'baba', k: SK.salih, c: function (x) { return x.goster('sk-ajanda') ? 'Para istedim, evet, elli milyar. Babam “dükkânı sana vermem” dedi. [Gözlem: Boğazını temizliyor.] Ama onu ben öldürmedim.' : 'Babamla aram iyiydi. Para istemedim.'; } },
      { id: 'borc', k: SK.borc, c: function (x) { return (x.celiski('sk-c2') || x.goster('sk-hilmi2')) ? 'Aksaray’daki tefeciye elli milyar borcum var, vadesi cumaya gelmişti. Kumar. Söylemek istemedim. [Gözlem: Telefonu ekranı yukarı bırakıyor.]' : 'Borcum yok. Kim söyledi?'; } },
      { id: 'kasa', k: SK.kasa, c: 'Kasanın kombinasyonunu bilirim. Çelik kutuyu bilmem, babam hiç söylemedi.' },
      { id: 'anahtar', k: SK.puskul, c: 'Benim anahtar deri kılıfta, evde duruyordu. Cumartesi sabahı dükkânı açan ben oldum.' },
      { id: 'necla', k: SK.necla, c: function (x) { return x.goster('sk-ozel') ? 'Necla Hanım mı? Babam “Necla’ya bir şey demedim” yazmış. Kasadan bir şey aldığını bilmiyordum. İnanın bilmiyordum.' : 'Necla Hanım bu dükkânın direğidir. Yirmi iki yıldır kapıyı o açar kapar.'; } },
      { id: 'kazim', k: SK.kazim, c: 'Kâzım Bey binayı istiyordu. Babamla bağırıştıklarını duydum. Ama kuyumcu adam öldürmez.' },
      { id: 'telefon', k: SK.telefon, c: function (x) { return x.goster('sk-telefon') ? 'Cepten 16.40’ta aradım, babam “gel” dedi. Sonra gittim, kavga ettik. 18.37’de Şahap Bey’i aramış, hayatta demek, ben çıktığımda...' : 'Babamı aradım mı? Bilmiyorum, hatırlamıyorum.'; } },
      { id: 'cirak', k: SK.cirak, c: function (x) { return x.goster('sk-cirak') ? 'Ali beni görmüş. Tanır beni, her gün selam veririz.' : 'Kâzım Bey’in çırağı mı? Çocuk.'; } },
      { id: 'fikret', k: k(SK.fikret, SK.hamdi), c: 'Fikret Duman’ı tanımam. Hamdi diye de biri varsa duymadım.' },
      { id: 'kavga', k: ['kavga', 'bagis', 'kapiyi carp', 'sinirli', 'kizgin'], c: function (x) { return (x.celiski('sk-c2') || x.goster('sk-hilmi2')) ? 'Bağırdım. Kapıyı çarptım. Çıkarken babam yaşıyordu, telefona uzanmıştı. Yemin ederim.' : 'Kavga etmedik.'; } },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('sk-ozel') ? 'Kasada açık varmış... Defteri Necla Hanım yazıyordu. Ben bir şey demiyorum.' : 'Kâzım Bey. Binayı istiyordu.'; } },
      { id: 'katil', k: K.katil, c: function (x) { return (x.celiski('sk-c2')) ? 'Babamı mı? Gördüm onu ayakta, elinde telefon. Ben çıktım. [Gözlem: Gözleri doluyor.]' : 'Ben mi? Babamı ben mi?'; } },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Borcu ve kavgayı söylemedim, evet. Babam ölünce herkes beni suçlar diye.' : 'Yalan söylemiyorum.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukatımı çağırın.' }
    ],
    devam: { aksam: true, borc: true },
    belge: {
      'sk-cirak': '[Gözlem: Ali’nin ifadesine bakarken çenesi sıkılıyor.] Çocuğun gözü iyi.',
      'sk-ajanda': '“Hilmi yine para istedi”... [Gözlem: Gözlerini kapatıyor.] Babam kayıt tutardı.',
      'sk-telefon': '18.37... Ben çıkalı on iki dakika olmuş. Babam yaşıyordu demek.',
      'sk-ozel': '[Gözlem: Sayfaları çevirirken eli titriyor.] Bunu bilmiyordum. “Necla’ya bir şey demedim” yazmış.',
      _: 'Bu belge hakkında bir şey bilmiyorum.'
    }
  });

  S.ekle('sk-necla', {
    ad: 'Necla', konuAdlari: SK_KONU, agirlar: SK_AGIR,
    serbest: ['Hesap kitap sorun, onları iyi bilirim. [Gözlem: Çantasını dizine bastırıyor.]', 'Bu konuda söyleyecek bir şeyim yok.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Necla Yurt. Kırk yedi yaşındayım. Yirmi iki yıldır Berk Sarraflık’ta muhasebeci ve kasiyerim.' },
      {
        id: 'aksam', k: k(K.aksam, SK.migren), ifade: { id: 'ny1a', t: 'Cuma günü 18.00’de çıktı ve dükkâna dönmedi.' }, c: function (x) {
          if (x.celiski('sk-c3') || x.goster('sk-fikret2')) return '[Gözlem: Uzun süre konuşmuyor.] Geri döndüm. Defteri almaya. Bir şey söylemem gerekiyordu Salih Bey’e. Yarım saat durdum.';
          return '18.00’de çıktım, migrenim vardı. Doğruca Fındıkzade’ye gittim, bir daha dükkâna dönmedim.';
        }
      },
      {
        id: 'anahtar', k: SK.puskul, c: function (x) {
          if (x.goster('sk-anahtar') && (x.celiski('sk-c3') || x.goster('sk-fikret2'))) return 'Püskül bende. Çok kişi vardır püsküllü anahtarlıkla. [Gözlem: Çantasının kapağını kapatıyor.]';
          return 'Anahtar bende de var, yirmi iki yıldır. Dükkânı ben açarım, ben kapatırım.';
        }
      },
      {
        id: 'defter', k: SK.defter, c: function (x) {
          if (x.goster('sk-ozel')) return '[Gözlem: Gözlüğünü çıkarıyor.] O defter... O defteri yazan ben değilim. Salih Bey yanlış anlamış.';
          return 'Hesaplarda bir kuruş eksik çıkmaz. Yirmi iki yılda bir kez bile.';
        }
      },
      { id: 'sahap', k: SK.sahap, c: function (x) { return x.goster('sk-ajanda') ? 'Pazartesi mi? Şahap Bey’in geleceğini bilmiyordum. Salih Bey bana söylemedi.' : 'Pazartesi bir şey mi vardı? Ben bilmem.'; } },
      { id: 'kasa', k: SK.kasa, c: 'Kasanın kombinasyonunu ben de bilirim. Çelik kutuyu bilmem, Salih Bey bana hiç göstermedi.' },
      { id: 'salih', k: SK.salih, c: 'Salih Bey iyi patrondu, katıydı. Ben ona sadık kaldım. Hep.' },
      { id: 'hilmi', k: SK.hilmi, c: 'Hilmi’nin kumar borcunu herkes bilir. Babasından para isterdi. Son zamanlarda kavga ediyorlardı.' },
      { id: 'kazim', k: SK.kazim, c: 'Kâzım Bey binayı almak için baskı yapıyordu, Salih Bey her seferinde “hayır” diyordu. Ben bütün konuşmaları dinlerdim.' },
      { id: 'fikret', k: k(SK.fikret, SK.hamdi), c: function (x) { return x.goster('sk-fikret2') ? 'O adam çay ocağının önünde beklerdi, uyardım onu bir kez. Yalan söylüyor, beni bilmez.' : 'Fikret Duman mı? Çay ocağının önündeki adam mı? Pek tanımam.'; } },
      { id: 'terazi', k: SK.terazi, c: function (x) { return x.goster('sk-olay') ? 'Terazi ağırlığı bizim. Her kuyumcuda vardır. [Gözlem: Elini çantadan çekiyor.]' : 'Ne vuruldu ne öldü, bilmiyorum. Sabah öğrendim.'; } },
      { id: 'telefon', k: SK.telefon, c: 'Ben onun telefonlarını bilmem. 18.37’de kimi aradıysa aramıştır.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('sk-ozel') ? 'Hilmi’yi suçlayamam, ama borcu vardı, kavga ettiler.' : 'Hilmi ya da Kâzım Bey. Hamdi diye biri de varmış, gazeteler yazdı.'; } },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Gözlüğünü masaya bırakıyor, uzun süre konuşmuyor.] Kasadan para aldım. Yıllarca. Pazartesi Şahap Bey’e gidecekti. Yüzüne söyleyeceğim diye geri döndüm.',
            'Bir şey söyledi, sırtını döndü. Terazi masadaydı. Tek vurdum. Sonra kasayı boşalttım, soygun olsun diye.',
            'Anahtarı çevirirken karşı kaldırımda biri var mıydı, bakmadım. Çelik kutuyu bilmiyordum. Orada her şey yazılıymış.'
          ], 'Salih Bey’i ben öldürseydim yirmi iki yıl çalışır mıydım? [Gözlem: Çantasının sapını iki eliyle tutuyor.]');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Dönmediğimi söyledim. Doğru değildi. Gerisi doğru.' : 'Yalan söylemem.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukata gerek görmüyorum. Henüz.' }
    ],
    devam: { aksam: true, defter: true, katil: true },
    belge: {
      'sk-anahtar': '[Gözlem: Üçüncü satıra bakıyor.] Anahtarlığımı herkes görür.',
      'sk-fikret2': '[Gözlem: Rengi atıyor.] Çay ocağının önündeki adam... Yalan söylüyor.',
      'sk-ozel': '[Gözlem: Defter sayfalarında “N.Y.” satırında duruyor.] Bu benim yazım değil.',
      'sk-ajanda': 'Pazartesi 10.00, Şahap Bey... [Gözlem: Yutkunuyor.] Bunu ben görmedim.',
      'sk-cirak': 'Çocuk yedide çaya gitmiş. Ondan önce ne olduğunu görmemiş.',
      _: 'Bu belgeyi bilmiyorum.'
    }
  });

  S.ekle('sk-kazim', {
    ad: 'Kâzım', konuAdlari: SK_KONU,
    serbest: ['Kuyumculuk sorarsanız anlatırım. Başka konuda bilgim sınırlı. [Gözlem: Bıyığını düzeltiyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Kâzım Oral. Elli beş yaşındayım. Vatan Caddesi’nde yirmi yıldır kuyumcuyum, Berk’in bitişiğinde.' },
      {
        id: 'aksam', k: k(K.aksam, ['cuma', '18 30', 'kapat']), ifade: { id: 'kz1b', t: 'Cuma akşamı 18.30’da kapatıp Bayrampaşa’ya gitti.' }, c: function (x) {
          if (x.goster('sk-cirak') || x.goster('sk-telefon')) return 'Dükkânda kaldım, hesap yapıyordum, sekize kadar. 19.20 gibi Berk’i aradım, açmadı. Kapıya baktım, kilitliydi, ışık yoktu. Ses yapmadım.';
          return '18.30’da dükkânı kapattım, Bayrampaşa’ya gittim. Fatih’ten ayrıldım.';
        }
      },
      {
        id: 'fikret', k: k(SK.fikret, SK.bilezik), ifade: { id: 'kz1a', t: 'Fikret Duman’ı hiç tanımıyor.' }, c: function (x) {
          if (x.celiski('sk-c4') || x.goster('sk-ustarama')) return 'Tamam, tanırım. Ona bilezik aldırırdım, “yenileme” diye. Altın olmadığını söylemedim. Satmadım ki, vitrine bile koymadım. [Gözlem: Sesi kısılıyor.]';
          return 'Fikret Duman diye birini tanımam. Adını sizden duydum.';
        }
      },
      { id: 'bina', k: SK.bina, c: 'Binayı almak istiyordum, doğru. Fiyatı konuştuk. Berk satmadı, küsmedim. [Gözlem: Bıyığına uzanıyor.]' },
      { id: 'salih', k: SK.salih, c: 'Berk’i otuz yıldır tanırım. Sert adamdı, yalan söylemezdi. Perşembe bina için son bir kez geldim, kapıyı çarptım, doğru.' },
      { id: 'tarif', k: k(SK.tarif, SK.araba, SK.hamdi), c: function (x) { return x.goster('sk-hizal') ? 'Hızal beni tarif etmiş Duman’a! Elli yaş, bıyık, iri, mavi Murat. [Gözlem: Yumruğunu masaya bırakıyor.] Üç ay yanlış adam aramışlar.' : 'Bıyıklı, iri yarı, mavi Murat... Bu bana benziyor! Hamdi ben miyim yani? [Gözlem: Kısa bir kahkaha atıyor.]'; } },
      { id: 'telefon', k: SK.telefon, c: function (x) { return x.goster('sk-telefon') ? '19.25’te Berk’in dükkânını aradım, cevap vermedi. Dükkândan aradım, evden değil. Bayrampaşa’da değildim.' : 'Berk’i aradım mı? Bilmiyorum.'; } },
      { id: 'cirak', k: SK.cirak, c: function (x) { return x.goster('sk-cirak') ? 'Ali dükkândaydı, evet. Kapanışta çay içtik. Gördüğünü anlattıysa doğrudur.' : 'Çırağım iyi çocuk, her şeyi görür.'; } },
      { id: 'hilmi', k: SK.hilmi, c: 'Hilmi’nin borcunu herkes bilir. Berk’in canını sıkan buydu.' },
      { id: 'necla', k: SK.necla, c: 'Necla Hanım dükkânın direği. Hesapları o tutar. Her gün çay içerken görürüm.' },
      { id: 'kasa', k: SK.kasa, c: 'Kasa, kutu... Ben onun kasasını bilmem. Kendi kasam yeter bana.' },
      { id: 'sence', k: K.sence, c: 'Hilmi. Borç insanı ne hâle getirir, bilirsiniz.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Ben ona binayı satın al diye dil dökerdim, kafasına vurmazdım. [Gözlem: Bıyığını sıvazlıyor.]' },
      { id: 'yalan', k: K.yalan, c: 'Yalan değil, atladım. Bilezik meselesini söylemek istemedim.' },
      { id: 'avukat', k: K.avukat, c: 'Avukat istemiyorum. Soru sorun.' }
    ],
    devam: { aksam: true },
    belge: {
      'sk-ustarama': '[Gözlem: Kartvizit satırında duruyor.] Benim kartvizitim. Bir kere verdim.',
      'sk-telefon': '19.25... benim. Berk’i aradım. Açmadı.',
      'sk-hizal': 'Ben ne yapayım, komiser beni tarif etmiş...',
      'sk-cirak': 'Çocuk doğru söyler.',
      _: 'Bu benimle ilgili değil.'
    }
  });
})();
