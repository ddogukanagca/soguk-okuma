/* Dosya: sifreli-mektuplar. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'sifreli-mektuplar', zorluk: 3,
    no: 'Dosya 2009/1103',
    baslik: 'Şifreli Mektuplar',
    yer: 'Karşıyaka, İzmir',
    brifing: [
      '1 Kasım 2009 pazar günü Karşıyaka’da emekli matematik öğretmeni ve Ege Haber gazetesinin bulmaca köşesi yazarı “Sfenks”, yani Ömer Yalın (63), şofbenden sızan gazla ölü bulundu. İlk inceleme kazaydı. 3 Kasım salı günü gazeteye “Sfenks” adresli, Karşıyaka PTT damgalı üç şifreli mektup geldi.',
      'Gazetenin okur mektupları ve bulmaca masasından sorumlu muhabiri Tolga Aksan mektupları çözdü; çözümü ertesi gün manşet oldu: “Katil beni susturdu: komşum.” Komşu ve bina yöneticisi Rüştü Taner tutuklandı, 2010’da delil yetersizliğinden beraat etti. Gazete İstanbul merkezli bir medya grubuna bağlı olduğundan basın yoluyla soruşturmaya yön verilmesi iddiası İstanbul’a devredildi.',
      'Mektuplar ölünün anlattığı kadar, çözenin anlattığı kadar konuşur.'
    ],
    supheliler: [
      { id: 'sm-tolga', ad: 'Tolga Aksan', rol: '35, Ege Haber muhabiri. Mektupları çözen ve haberi yazan.' },
      { id: 'sm-sukran', ad: 'Şükran Yalın', rol: '59, Ömer Yalın’ın tek kardeşi ve mirasçısı.' },
      { id: 'sm-rustu', ad: 'Rüştü Taner', rol: '66, apartman yöneticisi ve komşu. Gazın kokusunu ilk duyan.' },
      { id: 'sm-kerem', ad: 'Kerem Sönmez', rol: '49, Ege Haber genel yayın yönetmeni.' }
    ],
    belgeler: [
      {
        id: 'sm-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '1 Kasım 2009, 12.10'], ['Yer', 'Karşıyaka, İzmir, Yalın Apartmanı, 3. kat, daire 14'], ['Düzenleyen', 'Karşıyaka Karakolu, Komiser Yardımcısı Murat Kurtuluş']],
        metin: [
          'Emekli öğretmen Ömer Yalın (63) 1 Kasım Pazar 11.40’ta, bina yöneticisi Rüştü Taner’in gaz kokusu ihbarı üzerine yedek anahtarla girilen dairenin yatak odasında ölü bulundu. Pencereler kapalıydı.',
          'Banyodaki şofben pilotu yanıktı, doğalgaz musluğu açıktı. Şofben bacasının çıkışında içeri sıkıştırılmış bir mutfak bezi bulundu: “Ege Haber 20. Yıl” baskılı, abonelere dağıtılan hediye bez. Ölüm nedeni karbonmonoksit zehirlenmesi, zamanı 31 Ekim gecesi 23.00–03.00 arası.',
          'Mutfakta iki çay bardağı; birinin tortusunda uyku getirici (sakinleştirici) ilaç kalıntısı. Ömer Yalın’ın kendi kullandığı bir ilaçla uyuşuyor kabul edildi.',
          'Apartman yönetim kurulu zaptı (Ek-3): 14 Ekim 2009’da Ömer Yalın ile bina yöneticisi Rüştü Taner arasında doğalgaz sayacı ve şofben bacası yüzünden sözlü ve karşılıklı itişmeli bir tartışma çıkmış, zaptı Rüştü Taner tutmuştur.'
        ]
      },
      {
        id: 'sm-kose', grup: 'Evden', tur: 'el', ad: 'Sfenks’in bulmaca köşesi, 25 Ekim 2009 (son yazı)',
        satirlar: [
          { t: 'Sevgili okurlar, on beş yıldır “Sfenks” adıyla bu köşede soru soruyorum. Sfenks bilmece sorar, çözeni geçirir, çözemeyeni yutar.' },
          { t: 'Şifreli bulmacalarımda önce harfleri kaydırırım. Kaydırma sayısı hep aynıdır: ilk bulmacamı yazdığımda oturduğum dairenin kapı numarasını kullandım, vazgeçmedim.' },
          { t: 'İkinci ve üçüncü aşamada anahtar sözcük kullanırım. Bir aşamanın anahtarı önceki aşamanın çözümünde saklıdır; halat gibi.' },
          { t: 'Takma adımın anlamı bilmecedir. Çözenin eline sağlık.' }
        ]
      },
      {
        id: 'sm-mektup1', grup: 'Mektuplar', tur: 'bulmaca', tip: 'sezar', mod: 'kaydir', kaydir: 14, ad: 'Birinci mektup',
        aciklama: '“Sfenks” adresli birinci zarftaki şifreli satır. Sfenks’in son köşe yazısında şifreli bulmacalarının kuralı anlatılıyor: harfleri her zaman aynı sayıda kaydırır; bu sayı yaşadığı dairenin kapı numarasıdır. Olay yeri tutanağında daire numarası yazıyor.',
        sifreli: 'UYUBNU APYĞHMHB LBLTĞLEU DHFHZL',
        cevap: 'IKINCI MEKTUBUN ANAHTARI PUSULA',
        acar: ['sm-mektup2'],
        basari: 'Birinci mektup çözüldü: ikinci mektubun anahtar sözcüğü PUSULA.'
      },
      {
        id: 'sm-mektup2', grup: 'Mektuplar', tur: 'bulmaca', tip: 'sezar', mod: 'anahtar', anahtar: 'PUSULA', ad: 'İkinci mektup', kilitli: true,
        aciklama: 'İkinci zarftaki şifreli satır. Her harf, anahtar sözcüğün sıradaki harfi kadar kaydırılmış. Anahtar sözcük birinci mektubun çözümünde yazıyor.',
        sifreli: 'LVNİNUFPĞ UBAZÖSMU TPĞGU LDAI',
        cevap: 'UCUNCUNUN ANAHTARI TAKMA ADIM',
        acar: ['sm-mektup3'],
        basari: 'İkinci mektup çözüldü: üçüncü mektubun anahtarı Sfenks’in takma adı.'
      },
      {
        id: 'sm-mektup3', grup: 'Mektuplar', tur: 'bulmaca', tip: 'sezar', mod: 'anahtar', anahtar: 'SFENKS', ad: 'Üçüncü mektup', kilitli: true,
        aciklama: 'Üçüncü zarftaki uzun şifreli satır. Anahtar sözcük ikinci mektubun çözümünde tarif ediliyor: Sfenks’in takma adı.',
        sifreli: 'KFLIÖ HEBÜ CÖEMBUBKJCŞMÇ İSRFÜV GHFKE NVKSŞ FSAC KBVIĞJNVVN EHJBRBĞKN THİD',
        cevap: 'SAHTE OKUR MEKTUPLARININ YAZARI TOLGA AKSAN BENI SUSTURURSA SORUMLUSU ODUR',
        acar: ['sm-cozum'],
        basari: 'Üçüncü mektup çözüldü. Mesaj gazetede yayımlanandan çok farklı. Mektupların emniyet kriptoloji uzmanlarınca hazırlanan tam çözümü dosyaya eklendi.'
      },
      {
        id: 'sm-cozum', grup: 'Mektuplar', tur: 'rapor', ad: 'Mektupların gerçek çözümü', kilitli: true,
        alanlar: [['Tarih', 'Arşiv İnceleme Birimi'], ['Yöntem', 'Üç aşamalı: kaydırma 14, sonra anahtar PUSULA, sonra anahtar SFENKS'], ['Kaynak', 'Üç zarfın orijinalleri']],
        metin: [
          'Birinci mektup (kaydırma 14): “IKINCI MEKTUBUN ANAHTARI PUSULA”.',
          'İkinci mektup (anahtar PUSULA): “UCUNCUNUN ANAHTARI TAKMA ADIM”. Takma ad Sfenks’tir.',
          'Üçüncü mektup (anahtar SFENKS): “SAHTE OKUR MEKTUPLARININ YAZARI TOLGA AKSAN BENI SUSTURURSA SORUMLUSU ODUR”.',
          'Gazetede yayımlanan “ÖLÜMÜMDEN KOMŞUM RÜŞTÜ TANER SORUMLUDUR. GAZ.” cümlesi üç mektubun hiçbirinde yoktur; ne komşuya ne gaza değinen bir söz çıkmamaktadır.'
        ]
      },
      {
        id: 'sm-yayin', grup: 'Kayıtlar', tur: 'rapor', ad: 'Ege Haber, 4 Kasım 2009, birinci sayfa',
        alanlar: [['Tarih', '4 Kasım 2009'], ['Yayın', 'Ege Haber, manşet'], ['Yazan', 'Tolga Aksan']],
        metin: [
          '“KATİL BENİ SUSTURDU: KOMŞUM.” Bulmaca köşesi yazarı Sfenks’in ölümünden iki gün sonra gazeteye ulaşan üç şifreli mektubu Ege Haber muhabiri Tolga Aksan çözdü.',
          'Çözülen mesaj: “ÖLÜMÜMDEN KOMŞUM RÜŞTÜ TANER SORUMLUDUR. GAZ.” Mektupları kimin postaladığı bilinmiyor; mektupların kalan bölümü okunamadı.',
          'Aksan: “Çözümü, hiçbir kelimeyi değiştirmeden yayımladım.” Karşıyaka Cumhuriyet Başsavcılığı Rüştü Taner hakkında soruşturma başlattı.'
        ]
      },
      {
        id: 'sm-teslim', grup: 'Kayıtlar', tur: 'tablo', ad: 'Ege Haber okur mektupları ve bulmaca masası teslim defteri, 3 Kasım',
        aciklama: 'Gazetenin gelen evrak defteri. Saatler günlük saattir.',
        sutunlar: ['Saat', 'Gelen', 'Teslim alan', 'Not'],
        satirlar: [
          ['09.40', 'Üç zarf, Karşıyaka PTT damgalı (2 Kasım), “Sfenks” adresli', 'Tolga Aksan', 'Okur mektupları masası'],
          ['10.05', 'Aynı üç zarf', 'Kerem Sönmez (genel yayın yönetmeni)', 'Orijinaller yönetmen odasına gitti; çözüm için Tolga bekletildi'],
          ['11.20', 'Aynı üç zarf', 'Tolga Aksan', 'Yönetmen: “Çöz, öğlene getir”'],
          ['14.00', 'Çözüm fotokopisi', 'Karşıyaka Karakolu', 'Metin Tolga Aksan’dan; orijinaller gazetede kaldı']
        ]
      },
      {
        id: 'sm-ptt', grup: 'Kayıtlar', tur: 'tablo', ad: 'Karşıyaka PTT taahhütlü gönderi kaydı, 2 Kasım',
        aciklama: 'PTT taahhütlü gönderilerde gönderenin kimliği kaydedilir.',
        sutunlar: ['Saat', 'Gönderen', 'Alıcı', 'Not'],
        satirlar: [
          ['10.15', 'Şükran Yalın, Karşıyaka', '“Sfenks” / Ege Haber, Alsancak', 'Üç taahhütlü zarf, el yazısıyla adres; nüfus cüzdanı gösterildi'],
          ['10.40', 'Başka gönderi', '-', 'Mektupla ilgisiz']
        ]
      },
      {
        id: 'sm-baz', grup: 'Kayıtlar', tur: 'tablo', ad: 'GSM baz istasyonu dökümü: Tolga Aksan’ın hattı, 31 Ekim', kilitli: true,
        aciklama: 'Operatör kaydı. Yalın Apartmanı Karşıyaka’da Bostanlı sektöründedir.',
        sutunlar: ['Saat', 'İşlem', 'Baz'],
        satirlar: [
          ['19.52', 'Arama yapıldı (gazete)', 'Alsancak'],
          ['21.18', 'SMS gönderildi', 'Bostanlı (Karşıyaka)'],
          ['22.31', 'Arama alındı, 2 dakika', 'Karşıyaka, Yalın Apartmanı sektörü'],
          ['23.06', 'Arama yapıldı (arkadaş)', 'Karşıyaka, Yalın Apartmanı sektörü'],
          ['23.44', 'SMS gönderildi', 'Alsancak']
        ]
      },
      {
        id: 'sm-defter', grup: 'Evden', tur: 'el', ad: 'Ömer Yalın’ın çalışma defteri, son sayfalar', kilitli: true,
        satirlar: [
          { t: '29 Ekim. Okur mektupları masasındaki onbir “okur mektubu” aynı yazıcıyla, aynı kâğıt ve aynı yazı tipiyle çıkmış. Gazetede “bir okurdan” diye yayımlanan haberlerin kaynağı, masayı elinde tutan T.A.’nın kendisi.' },
          { t: '30 Ekim. T.A.’yı çağırdım: “Pazartesi Kerem’e götüreceğim” dedim. Yüzü bembeyaz oldu. “Bir daha konuşalım” dedi.' },
          { t: '30 Ekim akşam. Şükran’a üç zarf verdim. “Ben ölürsem pazartesi postaya ver, açma” dedim. Gazetede güvendiğim kimse kalmadı. Şifreyi bulmacadaki gibi yaptım.' },
          { t: 'Eğer bir şey olursa kimse çözmesin diye değil, doğru kişi çözsün diye yazdım.' }
        ]
      },
      {
        id: 'sm-tolga1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Tolga Aksan (1)', kisi: 'Tolga',
        satirlar: [
          { k: 'C', id: 'tg1a', t: 'Ege Haber’de beş yıldır muhabirim; okur mektupları ve bulmaca masası da bende. Sfenks’i, yani Ömer Bey’i tanırdım, saygı duyardım.' },
          { k: 'C', id: 'tg1b', t: 'Mektupları ilk ben çözdüm. Çözümü hiçbir kelimeyi değiştirmeden yayımladım.' },
          { k: 'C', id: 'tg1c', t: '31 Ekim cumartesi gecesi Alsancak’ta halı sahada maçtaydım. 20.00’den 01.00’e kadar kimse ayrılmadı; arkadaşlar şahit.' },
          { k: 'C', id: 'tg1d', t: 'Ömer Bey’le son kez perşembe gazetede konuştuk, sıradan bir konu. Sahte mektup gibi bir şey duymadım.' },
          { k: 'G', t: 'Dolma kalemin kapağını açıp kapatıyor.' }
        ]
      },
      {
        id: 'sm-sukran1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Şükran Yalın (1)', kisi: 'Şükran',
        satirlar: [
          { k: 'C', id: 'sk1a', t: 'Ömer’in tek kardeşiyim; bekârdı. Evi ve birikimi bana kalır. Borcum yok.' },
          { k: 'C', id: 'sk1b', t: 'Zarfları ben postalamadım, kimin postaladığını bilmiyorum. Ömer bana bir şey vermedi.' },
          { k: 'C', id: 'sk1c', t: 'Cuma günü Ömer’i en son ben gördüm. İyiydi, kaygılı değildi.' },
          { k: 'C', id: 'sk1d', t: 'Cumartesi gecesi Bornova’da kızımın evindeydim; pazar sabahı haberi aldım.' },
          { k: 'G', t: 'Çantasını dizinde iki eliyle tutuyor.' }
        ]
      },
      {
        id: 'sm-rustu1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Rüştü Taner (1)', kisi: 'Rüştü',
        satirlar: [
          { k: 'C', id: 'rs1a', t: 'Yirmi yıldır apartman yöneticisiyim. Yedek anahtarlar bende; pazar günü gaz kokusunu duyunca polisle girdik.' },
          { k: 'C', id: 'rs1b', t: 'Ömer Bey’le aramız iyiydi, hiç kavga etmedik.' },
          { k: 'C', id: 'rs1c', t: 'Cumartesi gecesi evimdeydim, televizyon izledim.' },
          { k: 'C', id: 'rs1d', t: 'Gazetenin yazdığı bir iftiradır. O mektupta “komşum” diye bir şey olamaz; ben ona bir kötülük yapmadım.' },
          { k: 'G', t: 'Gözlüğünü ikide bir burnuna itiyor.' }
        ]
      },
      {
        id: 'sm-kerem1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Kerem Sönmez (1)', kisi: 'Kerem',
        satirlar: [
          { k: 'C', id: 'kr1a', t: 'Ege Haber’in genel yayın yönetmeniyim. Bulmaca köşesini Ömer Bey on beş yıl yazdı; 30 Ekim’de sözleşmesini yenilemeyeceğimizi bildirdik.' },
          { k: 'C', id: 'kr1b', t: 'Mektuplar bana hiç gelmedi. Tolga çözümü bana hazır getirdi, ben de onayladım.' },
          { k: 'C', id: 'kr1c', t: '30 Ekim’de Ömer Bey’le kısa konuştuk, kavga etmedik; yalnızca teşekkür ettim.' },
          { k: 'C', id: 'kr1d', t: '31 Ekim gecesi İstanbul’daydım, medya grubunun toplantısında. 1 Kasım öğleden sonra döndüm.' },
          { k: 'G', t: 'Kravatını düzeltiyor.' }
        ]
      },
      {
        id: 'sm-sukran2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Şükran Yalın (2)', kisi: 'Şükran', kilitli: true,
        satirlar: [
          { k: 'C', id: 'sk2a', t: 'Yalan söyledim. Cuma akşamı Ömer bana üç zarf verdi: “Ben ölürsem pazartesi sabahı postaya ver, açma” dedi. Pazartesi 10.15’te Karşıyaka PTT’den taahhütlü yolladım.' },
          { k: 'C', id: 'sk2b', t: 'Korktum; polis “mektupları sen mi yolladın” diye sorunca “ben değilim” dedim. Ölümünden sonra yazı onun yazısıydı, ama içinde ne yazdığını bilmiyordum.' },
          { k: 'C', id: 'sk2c', t: 'Ömer gazetede güvendiği kimse kalmadığını söylemişti. Kimin adını verdiğini bilmiyorum; açsaydım anlayamazdım, şifreliydi.' }
        ]
      },
      {
        id: 'sm-rustu2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Rüştü Taner (2)', kisi: 'Rüştü', kilitli: true,
        satirlar: [
          { k: 'C', id: 'rs2a', t: 'Cumartesi gecesi 22.50’de çöp çıkarmak için dışarı çıktım; merdivende, Ömer Bey’in kapısından gri kabanlı genç bir adam indi. Cep telefonuyla konuşuyordu, bana “iyi geceler” dedi.' },
          { k: 'C', id: 'rs2b', t: 'Adamı tanımadım. Gazetede manşet çıkınca muhabirin fotoğrafını gördüm: aynı adam. Karakolda söyledim, “gazeteyi suçlama” dediler.' },
          { k: 'C', id: 'rs2c', t: 'Ömer’le kavga ettik, doğru; sayaç meselesiydi. Hiç kötülük istemedim. Yedek anahtarla girdiğimde gaz kokusu vardı, bez ve musluk benim işim değil.' }
        ]
      },
      {
        id: 'sm-devir', grup: 'Kayıtlar', tur: 'rapor', ad: 'Karar ve devir tutanağı',
        alanlar: [['Tarih', '16 Aralık 2009'], ['Düzenleyen', 'Karşıyaka Cumhuriyet Başsavcılığı'], ['Karar', 'Kaza (gaz). Rüştü Taner hakkında takip. Basın yoluyla yönlendirme iddiası İstanbul’a devredildi.']],
        metin: [
          'Ömer Yalın’ın 31 Ekim 2009 gecesi şofben gazından zehirlenerek öldüğü, olayın kaza olduğu kabul edilmiştir.',
          'Gazetede yayımlanan şifre çözümü üzerine bina yöneticisi Rüştü Taner hakkında açılan soruşturma delil yetersizliğinden sonuçlandırılmıştır.',
          'Gazetenin bağlı olduğu medya grubunun merkezi İstanbul’da olduğundan, mektupların çözümü ile yayınının doğruluğuna dair şikâyet İstanbul’a devredilmiştir.',
          'Ekler: Ek-1 olay yeri tutanağı. Ek-2 yayımlanan haber. Ek-3 apartman zaptı. Ek-4 üç zarfın orijinalleri (ekte sunulmuştur). Ek-5 teslim defteri ve PTT kaydı.'
        ]
      }
    ],
    celiskiler: [
      { id: 'sm-c1', ifade: 'tg1b', kanit: 'sm-cozum', satir: ['m2', 'm3'], acar: ['sm-baz', 'sm-rustu2'], sonuc: 'Tolga çözümü hiçbir kelimeyi değiştirmeden yayımladığını söylemişti; üç aşamalı şifrenin gerçek çözümü hiçbir söz komşudan ve gazdan söz etmiyor, aksine “sahte okur mektuplarının yazarı Tolga Aksan beni susturursa sorumlusu odur” diyor. Tolga’nın telefon kaydı ve Rüştü’nün ikinci ifadesi istendi.' },
      { id: 'sm-c2', ifade: 'tg1c', kanit: 'sm-baz', satir: ['r1', 'r2', 'r3'], acar: ['sm-defter'], sonuc: 'Tolga 20.00–01.00 arası halı sahada olduğunu söylemişti; telefonu 21.18’den 23.06’ya kadar Karşıyaka’da, Yalın Apartmanı sektöründe. Ömer’in çalışma defteri açıldı.' },
      { id: 'sm-c3', ifade: 'sk1b', kanit: 'sm-ptt', satir: 'r0', acar: ['sm-sukran2'], sonuc: 'Şükran zarfları postalamadığını söylemişti; PTT kaydı taahhütlü zarfları 2 Kasım 10.15’te kendisinin gönderdiğini, kimliğini gösterdiğini yazıyor. Şükran yeniden sorgulandı.' },
      { id: 'sm-c4', ifade: 'kr1b', kanit: 'sm-teslim', satir: 'r1', acar: [], sonuc: 'Kerem mektupların kendisine hiç gelmediğini söylemişti; teslim defterine göre üç zarf 3 Kasım 10.05’te yönetmen odasına gitmiş, Kerem Sönmez teslim almış. Orijinalleri görmüş; çözümü onaylamış.' },
      { id: 'sm-c5', ifade: 'rs1b', kanit: 'sm-olay', satir: 'm3', acar: [], sonuc: 'Rüştü Ömer’le hiç kavga etmediklerini söylemişti; yönetim kurulu zaptını kendisi tutmuş: 14 Ekim’de aralarında sayaç ve baca yüzünden itişmeli bir tartışma çıkmış.' }
    ],
    rapor: {
      katil: {
        soru: 'Ömer Yalın’ı kim öldürdü?',
        secenekler: [
          { id: 'sm-tolga', t: 'Tolga Aksan' }, { id: 'sm-sukran', t: 'Şükran Yalın' }, { id: 'sm-rustu', t: 'Rüştü Taner' },
          { id: 'sm-kerem', t: 'Kerem Sönmez' }, { id: 'kimse', t: 'Kimse. Şofbenden sızan gaz kazayla öldürdü.' }
        ],
        dogru: 'sm-tolga'
      },
      yontem: {
        soru: 'Ne oldu?',
        secenekler: [
          { id: 'gaz', t: 'Çayına uyku ilacı katılıp şofben bacası bir bezle tıkandı, gaz açık bırakıldı; ölüm kazaya benzetildi, mektuplar sonradan yanlış çözüldü.' },
          { id: 'darbe', t: 'Kavga sırasında başına darbe alıp bayıltıldı, ardından musluğu açık bırakılan şofbenle öldürüldü; mektuplar cesedin yanından alındı.' },
          { id: 'intihar', t: 'Şofbeni kendi isteğiyle açık bırakıp intihar etti; mektupları cinayet gibi göstermek için önceden yazıp bıraktı.' },
          { id: 'sayac', t: 'Yedek anahtarla girilip gaz sayacı kapatıp açıldı; sızıntı sonradan şofbene bağlanarak gizlendi, mektuplar bu yüzden yazılmadı.' }
        ],
        dogru: 'gaz'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'sahte', t: 'Sahte okur mektuplarının ve uydurma haber kaynaklarının pazartesi sabahı yönetime ifşa edilecek olması.' },
          { id: 'kose', t: 'Yıllardır süren bulmaca köşesinin kapatılması ve yılların emeğine karşı gösterilen saygısızlığa duyulan öfke.' },
          { id: 'miras', t: 'Evin satılıp birikimin hemen alınması; vasiyetin kardeşe değil kendisine yazılması.' },
          { id: 'sayacn', t: 'Yıllardır süren apartman ve doğalgaz sayacı kavgasının sonunda öfkesini komşusundan çıkarmak.' }
        ],
        dogru: 'sahte'
      },
      kanit: {
        anahtar: ['sm-cozum', 'sm-baz', 'sm-rustu2', 'sm-defter', 'sm-sukran2', 'sm-teslim', 'sm-ptt', 'sm-yayin', 'sm-kose', 'sm-olay'],
        agirlar: ['sm-cozum', 'sm-baz', 'sm-rustu2', 'sm-defter', 'sm-sukran2', 'sm-ptt', 'sm-teslim', 'sm-olay'],
        agir: 3
      }
    },
    iz: {
      belge: 'sm-devir', satir: 'm3',
      bulundu: 'Ek-4’ün yerinde, Ek-3 ile Ek-5 arasında kurumuş bir karanfil yaprağı. Üç zarfın orijinalleri dosyada yok. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: orijinal zarflar kaybolunca gazetede yayımlanan çözümü doğrulayacak ya da çürütecek tek belge kayboldu. Sonradan Ege Haber’in genel yayın yönetmenliğine yükselen Tolga Aksan’ın.',
      kart: {
        baslik: 'Dosya zimmet kartı: 2009/1103',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '14.12.2009 | giriş | H. Kalın    | -',
          '18.05.2010 | çıkış | H. Kalın    | F.K.',
          '01.06.2010 | iade  | H. Kalın    | F.K.',
          '03.02.2011 | çıkış | H. Kalın    | S.E.',
          '19.10.2011 | iade  | H. Kalın    | S.E.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle. 2010 satırlarında paraf başka kalem.'
      }
    },
    itiraf: [
      'Tolga Aksan (52), Ekim 2026’da, mektupların gerçek çözümü ve telefon kaydı önüne konunca anlattı. Rüştü Taner (83) 2020’de, aklanmış olarak öldü.',
      '“Ömer Bey okur mektuplarını yazıcıdan çıkaran benim olduğumu anlamıştı. Cumartesi gecesi barışmak için gittim; çaya sakinleştirici attım, uyudu. Şofben bacasına abone hediyesi bezi tıktım, gazı açtım, gittim. Merdivende yönetici beni gördü, ‘iyi geceler’ dedi; unuttum.',
      'Salı günü üç zarf elime geçti. Ömer Bey’in şifresini biliyordum, kaydırma sayısı kapı numarasıydı, çok kolaydı. Çözünce adımı gördüm. Kerem Bey de zarfları görmüştü ama ben çözene kadar bekledi. Metni kendi yazdım, komşuyu yazdım. Zarfların orijinalleri kaybolsun diye sonradan bir arkadaşa para verdim.”'
    ]
  });

  var SM = {
    mektup: ['mektup', 'zarf', 'sifre', 'sifreli', 'cozum', 'coz', 'kaydir', 'anahtar soz', 'pusula', 'sfenks', 'kose', 'bulmaca'],
    yayin: ['tiraj', 'manset', 'yayin', 'haber', 'gazete', 'yayimla', 'ege haber', 'kelime', 'degistir'],
    gaz: ['gaz', 'sofben', 'baca', 'musluk', 'bez', 'zehir', 'karbon', 'sayac', 'pilot', 'koku'],
    daire: ['evine', 'daire', 'merdiven', 'apartman', 'yonetici', 'yedek anahtar', 'anahtar', 'kapi', 'asansor'],
    posta: ['ptt', 'posta', 'postala', 'taahhut', 'zarfi kim'],
    telefon: k(K.telefon, ['baz', 'sms', 'mesaj', 'cep', 'dokum']),
    mac: ['mac', 'hali saha', 'alsancak', 'basket', 'spor', 'arkadaslar'],
    para: k(K.para, ['miras', 'vasiyet', 'birikim', 'tapu', 'satmak']),
    okur: ['okur mektup', 'sahte', 'yazici', 'kaynak', 'sizinti', 'ihbar', 'okur masasi', 'okur'],
    omer: ['omer', 'yalin', 'maktul', 'ogretmen', 'abin', 'kardesin', 'kardesiniz'],
    tolga: ['tolga', 'aksan', 'muhabir'],
    sukran: ['sukran', 'kiz kardes', 'kardesi'],
    rustu: ['rustu', 'taner', 'komsu', 'yonetici'],
    kerem: ['kerem', 'sonmez', 'yayin yonetmen', 'patron', 'yonetmen'],
    kavga: ['kavga', 'tartis', 'bagir', 'sozlesme', 'yenilem', 'kapat', 'itis'],
    ilac: ['ilac', 'cay', 'bardak', 'uyku', 'sakinlestirici', 'hap', 'uyuttu']
  };
  var SM_AGIR = ['sm-cozum', 'sm-baz', 'sm-rustu2', 'sm-defter', 'sm-sukran2'];
  var SM_KONU = '31 Ekim gecesi, şifreli mektuplar ve çözüm, gaz ve şofben, apartman, okur mektupları, PTT ve zarflar, telefon, Ömer Yalın';
  S.ornekEkle('sifreli-mektuplar', {
    _: [
      { baslik: 'Gece', sorular: ['31 Ekim gecesi neredeydin?', 'Ömer’i en son ne zaman gördün?', 'Şofben bacasına kim dokunmuş olabilir?', 'Merdivende kimseyle karşılaştın mı?'] },
      { baslik: 'Mektuplar', sorular: ['Mektupları kim çözdü?', 'Zarfları kim postalamış?', { q: 'Kaydırma sayısı neydi?', gerek: { okundu: 'sm-kose' } }, { q: 'Gazetedeki çözüm ile mektubun çözümü aynı mı?', gerek: { celiski: 'sm-c1' } }] }
    ],
    'sm-tolga': [{ baslik: 'Tolga', sorular: ['Okur mektupları masasında neler yapılır?', 'Ömer’le son konuşmanız ne hakkındaydı?', 'Halı sahada seni kim gördü?'] }],
    'sm-sukran': [{ baslik: 'Şükran', sorular: ['Ömer vasiyet bıraktı mı?', 'Cuma günü ne konuştunuz?', 'Evin anahtarı sende mi?'] }],
    'sm-rustu': [{ baslik: 'Rüştü', sorular: ['Yedek anahtarı kimlere verdin?', 'Sayaç meselesi neydi?', 'Çöpü kaçta çıkardın?'] }],
    'sm-kerem': [{ baslik: 'Kerem', sorular: ['Ömer’in sözleşmesi neden yenilenmedi?', 'Mektupları ne zaman gördün?', 'Tolga’nın haberleri tirajı artırdı mı?'] }]
  });

  S.ekle('sm-tolga', {
    ad: 'Tolga', konuAdlari: SM_KONU, agirlar: SM_AGIR,
    serbest: ['Haberciliği sorarsanız anlatırım. [Gözlem: Kalemin kapağını açıp kapatıyor.]', 'Sorunuz net değil.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Tolga Aksan. Otuz beş yaşındayım. Ege Haber’de beş yıldır muhabirim.' },
      {
        id: 'aksam', k: k(K.aksam, ['31 ekim', 'cumartesi', 'hali saha', 'alsancak', 'mac']), ifade: { id: 'tg1c', t: '31 Ekim cumartesi gecesi Alsancak’ta halı sahada maçtaydı; 20.00–01.00 hiç ayrılmadı.' }, c: function (x) {
          if (x.celiski('sm-c2') || x.goster('sm-baz')) return 'Karşıyaka’ya uğradım, evet; Ömer Bey’e bir şey vermem gerekiyordu. 22.30’dan 23.10’a kadar kaldım. [Gözlem: Kalemini bırakıyor.]';
          return '31 Ekim cumartesi gecesi Alsancak’ta halı sahada maçtaydım. 20.00’den 01.00’e kadar kimse ayrılmadı; arkadaşlar şahit.';
        }
      },
      { id: 'dogr', w: 3, k: ['dogrula', 'kim gordu', 'kim gormus', 'goren', 'sahit', 'tanik', 'kanitla'], c: 'Maçta on kişiydik; hepsi görmüştür. İsimlerini veririm.' },
      { id: 'cozum', k: SM.yayin, ifade: { id: 'tg1b', t: 'Mektupları ilk çözdü; çözümü hiçbir kelimeyi değiştirmeden yayımladı.' }, c: function (x) { return x.celiski('sm-c1') || x.goster('sm-cozum') ? 'Çözümü yeniden yazdığımı kabul ediyorum... şifrede bir hata yapmışım olabilir. [Gözlem: Gözlerini kaçırıyor.] Ama komşunun adı mektuptaydı.' : 'Mektupları ilk ben çözdüm. Çözümü hiçbir kelimeyi değiştirmeden yayımladım. Şifre kolay bir kaydırmaydı.'; } },
      { id: 'mektup', k: SM.mektup, c: function (x) { return x.goster('sm-cozum') ? 'Üç aşamalı, evet. Birincide kaydırma, ikinci ve üçüncüde anahtar sözcük. Gazeteye yalnız ilk iki satırı çözebildim sandım. [Gözlem: Boğazını temizliyor.]' : 'Üç zarf geldi; Sfenks’in bulmaca şifreleriydi. Kapı numarasıyla kaydırmıştı, kolaydı. İlk ben okudum.'; } },
      { id: 'okur', k: SM.okur, ifade: { id: 'tg1d', t: 'Ömer’le son kez perşembe konuştu; sahte mektup gibi bir şey duymadı.' }, c: function (x) { return x.goster('sm-defter') ? 'Ömer Bey’in defterinde yazdığı doğrudur. Yazıcıdan çıkardım; bazı okur mektuplarını bir haberin kaynağı eksik kalmasın diye ben yazdım. [Gözlem: Başını eğiyor.]' : 'Ömer Bey’le son kez perşembe konuştuk, sıradan bir konu. Sahte mektup diye bir şey duymadım.'; } },
      { id: 'omer', w: 2.2, k: SM.omer, ifade: { id: 'tg1a', t: 'Beş yıldır muhabir; okur mektupları ve bulmaca masası onda; Ömer’i tanır, saygı duyardı.' }, c: 'Ömer Bey köşenin ruhuydu. Sert ama adil bir öğretmendi. Köşesi kapanınca üzüldüm.' },
      { id: 'gaz', k: SM.gaz, c: function (x) { return x.goster('sm-olay') ? 'Bezi görmüştüm tutanakta; Ege Haber’in yirminci yıl hediyesi. Binlerce abone aldı, personel de aldı. [Gözlem: Kalemi parmaklarında duruyor.]' : 'Şofben kazası dediler, duydum. Çok üzücü.'; } },
      { id: 'posta', k: SM.posta, c: function (x) { return x.goster('sm-ptt') ? 'Şükran Hanım postalamış demek. Ben bilmiyordum, yazıya Karşıyaka damgası vardı yalnızca.' : 'Mektuplar Karşıyaka damgalı geldi; kimin postaladığı belli değildi.'; } },
      { id: 'telefon', k: SM.telefon, c: function (x) { return x.goster('sm-baz') ? 'Telefonum Karşıyaka’da çalmış, doğru. Maçtan çıkıp bir saat oraya gittim. [Gözlem: Omuzları düşüyor.]' : 'Telefonum o gün maçta, çantadaydı. Arayan olmadı.'; } },
      { id: 'ilac', k: SM.ilac, c: 'Çay mı, ilaç mı? Ben çay içmem, kahve içerim; ilaçlardan anlamam. Bardak meselesi polisin işi.' },
      { id: 'sukran', w: 2.2, k: SM.sukran, c: 'Şükran Hanım Ömer Bey’in kız kardeşi. Cenazede ağlıyordu. Mirasçı olduğunu duydum.' },
      { id: 'rustu', w: 2.2, k: SM.rustu, c: function (x) { return x.celiski('sm-c1') ? 'Rüştü Bey’i komşu diye yazmıştım. Savcılık da böyle buldu. Hata benim. [Gözlem: Gözlüğüne dokunur gibi yapıyor.]' : 'Rüştü Bey mektupta geçiyordu; çözümün mantığı oydu. Komşuyla kavga ettiklerini biliyorduk.'; } },
      { id: 'kerem', w: 2.2, k: SM.kerem, c: 'Kerem Bey bana güvendi. Çözümü onayladı, manşet atıldı. Tirajımız yüzde otuz arttı.' },
      { id: 'para', k: SM.para, c: 'Maaşım iyi. Ege Haber 2010’da bana yükselme sözü vermişti.' },
      { id: 'kavga', k: SM.kavga, c: 'Ömer Bey’le kavga etmedik. Perşembe günü sözleşmesinin yenilenmediğini söyledi, üzgündü.' },
      { id: 'daire', k: SM.daire, c: function (x) { return x.goster('sm-rustu2') ? 'Merdivende yönetici beni görmüş mü? Karanlıktı... [Gözlem: Boğazı kuruyor.]' : 'Yalın Apartmanı eski bir apartman; ben iki kez gittim, çay içtim.'; } },
      { id: 'sence', k: K.sence, c: function (x) { return x.celiski('sm-c1') ? 'Şükran Hanım ya da Kerem Bey; mektupları onlar gönderdi, ikisi de bir şey saklıyor.' : 'Rüştü Taner. Mektuplar öyle diyor. Başka kimse yok.'; } },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 4, [
            '[Gözlem: Uzun süre sessiz kalıyor.] Ömer Bey’in evine gittim, doğru. Çayına bir şey attım.',
            'Bacayı bezle tıkadım, gazı açtım. Gidince merdivende yönetici beni gördü.',
            'Mektupları ben çözdüm, evet. Adımı görünce komşunun adını yazdım. Zarfları da kaybettirdim.'
          ], 'Ben mi? Habercinin işi katil yazmaktır, olmak değil. [Gözlem: Kalemini sıkıyor.]');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Çözümü yeniden yazdım. Başka yalanım yok.' : 'Yalan söylemedim.'; } },
      { id: 'avukat', k: K.avukat, c: 'Gazete avukatı beni korur ama şimdilik sorun.' }
    ],
    devam: { aksam: true, cozum: true, katil: true },
    belge: {
      'sm-cozum': '[Gözlem: Üçüncü satırda durup bir süre bakıyor.] Bu bir çözüm, ben başka bir sonuca varmıştım. Şifre zordu.',
      'sm-baz': '[Gözlem: İkinci ve üçüncü satırda duruyor.] Telefon Karşıyaka’da... evet.',
      'sm-defter': '[Gözlem: Birinci satırı iki kez okuyor.] Ömer Bey bunu yazmış. Haklı olabilir.',
      'sm-rustu2': '[Gözlem: İkinci satırda duruyor.] Rüştü Bey yanlış görmüş olabilir; karanlıktı.',
      'sm-teslim': 'Mektupları önce ben aldım, sonra Kerem Bey’e gitti, sonra bana geri geldi. Doğru.',
      'sm-yayin': 'Yazdığım haber. Çözümü yazdım, hata olsa da iyi niyetliydi.',
      _: 'Bununla ilgim yok.'
    }
  });

  S.ekle('sm-sukran', {
    ad: 'Şükran', konuAdlari: SM_KONU, agirlar: SM_AGIR,
    serbest: ['Kardeşimi sorarsanız anlatırım. [Gözlem: Çantasını dizinde sıkıyor.]', 'Anlamadım.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Şükran Yalın. Elli dokuz yaşındayım. Ömer’in tek kardeşiyim, emekli hemşireyim.' },
      {
        id: 'aksam', k: k(K.aksam, ['31 ekim', 'cumartesi', 'bornova', 'kizim']), ifade: { id: 'sk1d', t: 'Cumartesi gecesi Bornova’da kızının evindeydi; pazar sabahı haberi aldı.' }, c: 'Cumartesi gecesi Bornova’da kızımın evindeydim; pazar sabahı Rüştü Bey aradı, haberi öyle aldım.'
      },
      { id: 'dogr', w: 3, k: ['dogrula', 'kim gordu', 'kim gormus', 'goren', 'sahit', 'tanik', 'kanitla'], c: 'Kızım, damadım ve torunum evdeydi; sabaha kadar oradaydım.' },
      { id: 'posta', k: SM.posta, ifade: { id: 'sk1b', t: 'Zarfları postalamadı; kimin postaladığını bilmiyor.' }, c: function (x) { return x.celiski('sm-c3') || x.goster('sm-sukran2') || x.goster('sm-ptt') ? 'Postaladım. Ömer verdi, “pazartesi ver” dedi. Korktum, ben değilim dedim. [Gözlem: Gözlerini siliyor.]' : 'Zarfları ben postalamadım, kimin postaladığını bilmiyorum. Ömer bana bir şey vermedi.'; } },
      { id: 'cuma', w: 2.6, k: ['cuma', 'ne konustunuz', 'son gorus'], c: 'Cuma akşamı çay içtik. Kafası bulmaca doluydu, ağırbaşlıydı. Ayrılırken sarıldı, bunu hiç unutmam.' },
      { id: 'omer', w: 2.2, k: SM.omer, ifade: { id: 'sk1c', t: 'Cuma günü Ömer’i en son ben gördü; iyiydi, kaygılı değildi.' }, c: 'Ömer’le çocukluğumuzdan beri yakındık. Cuma günü en son ben gördüm. İyiydi, kaygılı değildi; ama kafası bulmaca doluydu.' },
      { id: 'para', k: SM.para, ifade: { id: 'sk1a', t: 'Ömer’in tek kardeşi; evi ve birikimi ona kalır; borcu yok.' }, c: 'Ömer bekârdı, evi ve birikimi bana kalır. Ama ben ne yapayım o parayı? Borcum yok; emekli maaşım yeter.' },
      { id: 'mektup', k: SM.mektup, c: function (x) { return x.goster('sm-cozum') ? 'Üç aşamalı bir şifreymiş. Ömer bulmaca severdi, kaydırmayı bana çocukken öğretmişti; ama ben bunu çözemezdim. [Gözlem: Başını iki yana sallıyor.]' : 'Mektuplar şifreliydi, gazete çözmüş. Ben bulmacadan anlamam.'; } },
      { id: 'yayin', k: SM.yayin, c: function (x) { return x.goster('sm-cozum') ? 'Gazete “komşum” demiş; mektubun içinde Tolga’nın adı varmış, öyle mi? Ömer güvendiği kimse kalmadığını söylemişti. [Gözlem: Sesi kısılıyor.]' : 'Gazete Rüştü Bey’i suçladı; Rüştü Bey’le Ömer’in sayaç meselesi vardı, doğru.'; } },
      { id: 'tolga', w: 2.2, k: SM.tolga, c: 'Tolga Bey gazeteci. Cenazede bana taziye dedi, kartvizit verdi.' },
      { id: 'kerem', w: 2.2, k: SM.kerem, c: 'Kerem Bey Ömer’in patronu. Köşesini kapattığını duydum, üzülmüştü.' },
      { id: 'rustu', w: 2.2, k: SM.rustu, c: 'Rüştü Bey bina yöneticisi; yedek anahtar onda. Ömer’le sayaç yüzünden tartışırlardı.' },
      { id: 'gaz', k: SM.gaz, c: 'Şofben kazası dediler. Ömer şofbeni hep kontrol ettirirdi; neden gaz sızdırsın, anlayamıyorum.' },
      { id: 'daire', k: SM.daire, c: 'Dairenin yedek anahtarı bende de var, Rüştü Bey’de de. Cuma akşamı oraya gittim.' },
      { id: 'okur', k: SM.okur, c: function (x) { return x.goster('sm-sukran2') || x.goster('sm-defter') ? 'Ömer gazetedeki okur mektuplarından söz etmişti; “sahtecilik” gibi bir laf etti, anlamamıştım. [Gözlem: Gözleri doluyor.]' : 'Okur mektupları mı? Ömer gazeteden hoşnut değildi ama ayrıntı vermezdi.'; } },
      { id: 'ilac', k: SM.ilac, c: 'Ömer uyku ilacı kullanmazdı; bardak meselesi bana tuhaf geldi.' },
      { id: 'telefon', k: SM.telefon, c: 'O gece telefonum kapalıydı; kızım açardı. Kimse aramadı.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('sm-sukran2') || x.celiski('sm-c3') ? 'Ömer gazetede güvendiği kimse kalmadığını söylemişti. Rüştü Bey değildir diye düşünürüm; o sert ama kötü değildir.' : 'Bilmem. Rüştü Bey’le sayaç yüzünden tartışırlardı ama o sert, kötü değil. Gazeteyi bilmem.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Kardeşimi mi öldüreyim? [Gözlem: Gözlerinden yaşlar akıyor.]' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Zarfları postaladığımı sakladım, korktum. Başka yalan yok.' : 'Yalan söylemedim.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukat bilmem, kızım ararım.' }
    ],
    devam: { aksam: true, posta: true },
    belge: {
      'sm-ptt': '[Gözlem: İlk satırda duruyor.] Evet, kimliğimi göstermiştim. Korkuyordum.',
      'sm-sukran2': 'Ben söyledim bunu. Ömer’in son isteğiydi.',
      'sm-cozum': '[Gözlem: Üçüncü satırı iki kez okuyor.] Ömer’in korktuğu kişi bu muymuş...',
      'sm-defter': '[Gözlem: Üçüncü satırda duruyor.] Üç zarfı bana verdiğini yazmış. Evet.',
      _: 'Bunu bilmiyorum.'
    }
  });

  S.ekle('sm-rustu', {
    ad: 'Rüştü', konuAdlari: SM_KONU, agirlar: SM_AGIR,
    serbest: ['Apartmanı sorarsanız anlatırım. [Gözlem: Gözlüğünü itiyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Rüştü Taner. Altmış altı yaşındayım. Yalın Apartmanı’nın yöneticisiyim, emekli memurum.' },
      {
        id: 'aksam', k: k(K.aksam, ['31 ekim', 'cumartesi', 'televizyon', 'cop']), ifade: { id: 'rs1c', t: 'Cumartesi gecesi evindeydi, televizyon izledi.' }, c: function (x) {
          if (x.goster('sm-rustu2') || x.celiski('sm-c1')) return 'Evdeydim; yalnız 22.50’de çöp çıkarmaya indim, merdivende birini gördüm. [Gözlem: Gözlüğünü çıkarıyor.]';
          return 'Cumartesi gecesi evimdeydim, televizyon izledim.';
        }
      },
      { id: 'dogr', w: 3, k: ['dogrula', 'kim gordu', 'kim gormus', 'goren', 'sahit', 'tanik', 'kanitla'], c: 'Eşim ölalı üç yıl oldu; evde yalnızdım. Televizyon tek şahidimdi.' },
      { id: 'kavga', w: 3, k: k(SM.kavga, ['araniz', 'aramiz', 'sayac']), ifade: { id: 'rs1b', t: 'Ömer’le aralarında kavga olmadı; aralarının iyi olduğunu söyledi.' }, c: function (x) { return x.goster('sm-olay') || x.celiski('sm-c5') ? 'Sayaç yüzünden bağırıştık, itiştik; zaptı ben tuttum. Ama onu kimse öldürmez diye... [Gözlem: Sesi kısılıyor.]' : 'Ömer Bey’le aramız iyiydi, hiç kavga etmedik. Sayaç konusunda biraz fikir ayrılığı oldu.'; } },
      { id: 'yayin', k: SM.yayin, ifade: { id: 'rs1d', t: 'Gazetenin yazdığı iftira; mektupta “komşum” olamaz, kötülük yapmadı.' }, c: 'Gazetede “komşum” diye adım çıktı; polis gelip aldı beni. Aylarca sürdü. Gazetenin yazdığı bir iftiradır.' },
      { id: 'daire', k: SM.daire, ifade: { id: 'rs1a', t: 'Yirmi yıldır apartman yöneticisi; yedek anahtarlar onda; pazar günü gaz kokusunu duyunca polisle girdi.' }, c: 'Yirmi yıldır apartman yöneticisiyim. Yedek anahtarlar bende; pazar günü gaz kokusunu duyunca polisle girdik. Ömer’in kapısını zorlamadık.' },
      { id: 'gaz', k: SM.gaz, c: function (x) { return x.goster('sm-olay') ? 'Bacanın içindeki bez benim işim değil. Baca çıkışı çatıdadır; yönetici olarak ben bakardım ama o gece çatıya çıkmadım. [Gözlem: Gözlüğünü düzeltiyor.]' : 'Şofben bacasını yıllardır kontrol ederiz. Şikâyet ettiğim şey sayaçtı, baca değil.'; } },
      { id: 'tolga', w: 2.2, k: SM.tolga, c: function (x) { return x.goster('sm-rustu2') || x.celiski('sm-c1') ? 'Muhabir... merdivendeki adam. Gazetede fotoğrafını görünce hatırladım. Söylemedim ben. [Gözlem: Gözlüğünü ovuyor.]' : 'Tolga Aksan muhabir; haberi yazan. Onu tanımam, yüzünü gazetede gördüm.'; } },
      { id: 'omer', w: 2.2, k: SM.omer, c: 'Ömer Bey kırk yıl öğretmenlik yapmış. Bulmaca meraklısı, biraz inatçıydı. Apartmanda herkes saygı duyardı.' },
      { id: 'sukran', w: 2.2, k: SM.sukran, c: 'Şükran Hanım kardeşi. Cuma akşamı geldiğini duydum, ayağında topuklu ayakkabıyla çıktı. İyi bir insandır.' },
      { id: 'kerem', w: 2.2, k: SM.kerem, c: 'Kerem Sönmez gazetenin başındaki adam. Hiç tanımam.' },
      { id: 'mektup', k: SM.mektup, c: 'Şifreli mektupları gazete çözmüş. Ben bulmaca bilmem. Mesajı oradan öğrendim: komşunu öldürdü diye.' },
      { id: 'posta', k: SM.posta, c: 'Zarfları kim postalamış bilmiyorum. Polis bana sordu, “bilmem” dedim.' },
      { id: 'telefon', k: SM.telefon, c: 'Pazar sabahı gaz kokusu için karakolu aradım, 11.20’de. Başka telefon yok.' },
      { id: 'para', k: SM.para, c: 'Yöneticilik ücretim aylık yüz lira. Borcum yok.' },
      { id: 'okur', k: SM.okur, c: 'Okur mektubu yazmam. Gazeteyi sadece okurum.' },
      { id: 'ilac', k: SM.ilac, c: 'Ömer Bey uyku ilacı kullanır mıydı, bilmem. Çay içerdi çok.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.celiski('sm-c1') || x.goster('sm-rustu2') ? 'Muhabir, o genç adam. Merdivendeki o. Başka kimse olamaz.' : 'Bilmem; kız kardeşi mirasçı, gazete patronu da köşeyi kapattı. Ben değilim.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Komşumu mu? Aylarca tutuklu yattım! [Gözlem: Sesi çatlıyor.]' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Kavgayı küçülttüm, doğru. Gece çıktığımı da söylemedim. Başka yalan yok.' : 'Yalan söylemedim.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukatım beraat ettirmişti beni, onu ararım.' }
    ],
    devam: { aksam: true, kavga: true },
    belge: {
      'sm-olay': '[Gözlem: Son paragrafta duruyor.] Zabıt benim yazdığım. Bağırdık, evet.',
      'sm-rustu2': 'Ben söyledim bunu. Kimse inanmadı bana. [Gözlem: Gözlerini siliyor.]',
      'sm-cozum': '[Gözlem: Üçüncü satırı iki kez okuyor.] Demek ki gazete yanlış yazmış. Aylarca yattım...',
      'sm-yayin': '[Gözlem: İlk satırda duruyor.] Bu manşet beni çürüttü.',
      _: 'Bununla ilgim yok.'
    }
  });

  S.ekle('sm-kerem', {
    ad: 'Kerem', konuAdlari: SM_KONU, agirlar: SM_AGIR,
    serbest: ['Gazeteyi sorarsanız anlatırım. [Gözlem: Kravatını düzeltiyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Kerem Sönmez. Kırk dokuz yaşındayım. Ege Haber’in genel yayın yönetmeniyim.' },
      {
        id: 'aksam', k: k(K.aksam, ['31 ekim', 'cumartesi', 'istanbul', 'toplanti']), ifade: { id: 'kr1d', t: '31 Ekim gecesi İstanbul’daydı, medya grubunun toplantısında; 1 Kasım öğleden sonra döndü.' }, c: '31 Ekim gecesi İstanbul’daydım, medya grubunun toplantısında. Otel kaydım var. 1 Kasım öğleden sonra döndüm.'
      },
      { id: 'dogr', w: 3, k: ['dogrula', 'kim gordu', 'kim gormus', 'goren', 'sahit', 'tanik', 'kanitla', 'otel'], c: 'Toplantıda on iki kişi vardı, otel kaydım var. Uçakla döndüm.' },
      { id: 'kose', w: 3, k: SM.kavga, ifade: { id: 'kr1c', t: '30 Ekim’de Ömer’le kısa konuştu; kavga etmedi, teşekkür etti.' }, c: 'Ömer Bey’e sözleşmesini yenilemeyeceğimizi söyledim. Kısa konuştuk, kavga etmedik; yalnızca teşekkür ettim. O da teşekkür etti.' },
      { id: 'omer', w: 2.2, k: SM.omer, ifade: { id: 'kr1a', t: 'Genel yayın yönetmeni; bulmaca köşesini Ömer on beş yıl yazdı; 30 Ekim’de sözleşme yenilenmediği bildirildi.' }, c: 'Ömer Bey köşeyi on beş yıl yazdı, sevilen bir isimdi. Dijital dönüşüm gerekçesiyle sözleşmeyi yenilemedik. Açıkçası bulmaca köşesi artık reklam getirmiyordu.' },
      { id: 'mektup', w: 3, k: SM.mektup, ifade: { id: 'kr1b', t: 'Mektuplar kendisine hiç gelmedi; Tolga çözümü hazır getirdi, onayladı.' }, c: function (x) { return x.goster('sm-teslim') || x.celiski('sm-c4') ? 'Zarflar yanıma geldi, doğru; yalnız bir saat tuttum. Şifre çözmeye çalıştım, yapamadım, Tolga’ya geri verdim. Çözümü sonra o getirdi. [Gözlem: Kravatını gevşetiyor.]' : 'Mektuplar bana hiç gelmedi. Tolga çözümü bana hazır getirdi, ben de onayladım.'; } },
      { id: 'yayin', w: 3, k: SM.yayin, c: function (x) { return x.goster('sm-cozum') ? 'Çözüm yanlışsa gazetenin itibarı gider. Tolga’ya güvenmiştim; metni kontrol etmedik. [Gözlem: Başını eğiyor.]' : 'Manşet “Katil beni susturdu” benim kararımdı; tiraj yüzde otuz arttı. Tolga çözümü getirdi, ben de güvendim.'; } },
      { id: 'tolga', w: 2.2, k: SM.tolga, c: function (x) { return x.goster('sm-defter') ? 'Tolga’nın okur mektuplarını yazıcıdan çıkardığını ben de şüpheli bulmuştum; tirajı yükselttiği için sormadım. [Gözlem: Gözlerini kaçırıyor.]' : 'Tolga iyi muhabirdir; okur mektuplarını o düzenler. Çok çalışkandır.'; } },
      { id: 'okur', k: SM.okur, c: 'Okur mektupları masasına bakmam. Tolga haberleri getirirdi, kaynakları kontrol etmezdim.' },
      { id: 'sukran', w: 2.2, k: SM.sukran, c: 'Şükran Hanım’ı yalnız cenazede gördüm. Başsağlığı diledim.' },
      { id: 'rustu', w: 2.2, k: SM.rustu, c: 'Rüştü Taner’i haberde okudum. Sonradan beraat ettiğini öğrendim, kötü olmuş.' },
      { id: 'gaz', k: SM.gaz, c: 'Şofben kazası diyorlardı, ilk haber de öyleydi. Sonra mektuplar geldi, hikâye değişti.' },
      { id: 'posta', k: SM.posta, c: 'Zarflar Karşıyaka damgalıydı, gazeteye PTT’den geldi. Kimin attığını bilmiyorum.' },
      { id: 'telefon', k: SM.telefon, c: 'Telefonumla İstanbul’da toplantıdaydım; hat dökümüm de bunu gösterir.' },
      { id: 'para', k: SM.para, c: 'Ege Haber’in bütçesi dar. Ömer Bey’in köşesi yılda otuz bin lira maliyetliydi.' },
      { id: 'daire', w: 3, k: SM.daire, c: 'Ömer Bey’in evine hiç gitmedim.' },
      { id: 'ilac', k: SM.ilac, c: 'Çay, ilaç... bilmem. Gazete toplantısında çay içiyorduk.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.celiski('sm-c1') ? 'Tolga. Çözümü o getirdi. Ben mektubu okuyamadım, ona güvendim.' : 'Rüştü Taner gibi göründü; gazete öyle yazdı. Başka kimse bilemem.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? İstanbul’daydım! [Gözlem: Kravatını sıkıyor.]' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Mektupları gördüğümü saklamıştım, evet. Başka yalan yok.' : 'Yalan söylemedim.'; } },
      { id: 'avukat', k: K.avukat, c: 'Gazetenin avukatları var, ama şimdilik sorun.' }
    ],
    devam: { aksam: true, mektup: true },
    belge: {
      'sm-teslim': '[Gözlem: İkinci satırda duruyor.] Evet, zarflar yanıma gelmişti. Unutmuştum.',
      'sm-cozum': '[Gözlem: Üçüncü satırda duruyor.] Ya Tolga uydurdu bunu... yazdığım manşet yalanmış.',
      'sm-defter': '[Gözlem: Birinci satırı okuyor.] Tolga’yı Ömer yakalamış demek. Ben görmemiştim.',
      'sm-yayin': 'Benim onayladığım manşet. Pişmanım.',
      _: 'Bununla ilgim yok.'
    }
  });
})();
