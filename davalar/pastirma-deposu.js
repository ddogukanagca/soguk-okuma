/* Dosya: pastirma-deposu. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'pastirma-deposu', zorluk: 1,
    no: 'Dosya 2008/0715',
    baslik: 'Pastırma Deposu',
    yer: 'Kayseri',
    brifing: [
      '15 Temmuz 2008 salı sabahı, Kayseri Küçük Sanayi Sitesi’ndeki Sarıgül Pastırma Deposu’nun çemenleme salonunda depo sahibi Zeki Sarıgül (63) ölü bulundu. Ensesinde ezik vardı; devrilmiş bir çemen kazanı ve zemine yayılmış çemen hamuru yanı başındaydı.',
      'Gece bekçisi Yusuf Dağ, saat 22.00 turunda Zeki Bey’i salonda çalışırken gördüğünü söylemişti. Savcılık zeminin çemenden kaygan olduğunu, Zeki Bey’in 22.00 sularında düşüp başını çarptığını kabul etti ve dosyayı kaza diye kapattı. Sigorta incelemesi ve bilirkişi görüşü için dosya İstanbul’a devredildi.',
      'Bu depoda her şey beklemeye dayanır: et, hamur, dosya. Yerdeki hamura kimse sabırla bakmamış.'
    ],
    supheliler: [
      { id: 'pd-emin', ad: 'Emin Yalçın', rol: '54, depoda otuz bir yıllık kalfa. Zeki Bey’in sağ kolu.' },
      { id: 'pd-ferhat', ad: 'Ferhat Sarıgül', rol: '36, Zeki Bey’in oğlu, tek mirasçı. Borçlu.' },
      { id: 'pd-mustafa', ad: 'Mustafa Tuna', rol: '46, depoya et satan Develi’li besici ve tedarikçi.' },
      { id: 'pd-yusuf', ad: 'Yusuf Dağ', rol: '58, sanayi sitesinde depoya bakan gece bekçisi.' }
    ],
    belgeler: [
      {
        id: 'pd-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '15 Temmuz 2008, 07.20'], ['Yer', 'Kayseri Küçük Sanayi Sitesi, Sarıgül Pastırma Deposu, çemenleme salonu'], ['Düzenleyen', 'Kayseri Emniyeti, Pol. Memuru Orhun Taşkın']],
        metin: [
          'Depo sahibi Zeki Sarıgül çemenleme salonunda, kazanın dibinde, yüzükoyun ölü. Ensede yarım daire biçiminde ezik; yanında 5 kiloluk dökme demir terazi ağırlığı bulunuyor, üzerinde silinmiş leke var. Salon hep 22 derecede tutulur; klima ve havalandırma sabaha kadar çalışıyordu.',
          'Salonu 06.50’de işçi Dursun Kaya anahtarla açıp cesedi buldu. Devrilmiş çemen kazanından zemine yayılan hamur yaklaşık iki metre çapında. Dursun Kaya “ayağımla basınca kırıldı, taş gibiydi” diyor; yüzey tam kuru, çatlaklı, kenarları kalkık. Cesedin gövdesinin altında kalan hamur da kuru.',
          'Ayakkabı tabanları ve avuç içi taze çemen taşımıyor. Cep telefonu ve cüzdan üzerinde. Depodan bir şey eksik değil. Kapı zorlanmamış; depo anahtarı Zeki Sarıgül’de, kalfa Emin Yalçın’da ve oğul Ferhat Sarıgül’de bulunuyor.',
          'Muayene: ölüm zamanı “18.00 ile 02.00 arası”; ensedeki yara düşmeyle de, künt bir cisimle de uyumlu. Gece bekçisi Yusuf Dağ 22.00 turunda Zeki Sarıgül’ü pencereden çalışırken gördüğünü bildirmiştir; ölüm bu görüşten sonrasına yerleştirilmiştir.'
        ]
      },
      {
        id: 'pd-cemen', grup: 'Olay yeri', tur: 'tablo', ad: 'Çemen kuruma çizelgesi (Pastırma Üreticileri eğitim notu)',
        aciklama: 'Salon sıcaklığı 22 derece, havalandırma açık. Yere dökülen ya da bir yüzeye sürülen çemen hamurunun geçirdiği evreler. Saatler, hamurun dökülmesinden itibaren geçen süredir.',
        sutunlar: ['Geçen süre', 'Yüzeyin durumu'],
        satirlar: [
          ['1 saat', 'Parlak, akışkan; parmakla çekilince iz kalır'],
          ['3 saat', 'Mat; parmakta hamur kalır'],
          ['6 saat', 'İnce kabuk; kabuğun altı nemli'],
          ['9 saat', 'Kabuk sert; çatlaklar başlıyor'],
          ['12 saat', 'Tam kuru; çatlaklı, kenarlar kalkık; basınca kırılır']
        ]
      },
      {
        id: 'pd-sirala', grup: 'Olay yeri', tur: 'bulmaca', tip: 'sirala', ad: 'Hamurun saati',
        aciklama: 'Pazartesi akşamından salı sabahına kadar olanlar. Olay yeri tutanağında hamurun bulunduğunda hangi evrede olduğu yazıyor; kuruma çizelgesi her evrenin dökülmeden ne kadar sonra geldiğini söylüyor. Telefon dökümü ve ifadelerdeki saatleri de kullanarak olayları gerçek sırasına diz.',
        kartlar: [
          { id: 'z1', t: 'Zeki Bey depo hattından Mustafa Tuna’yı arar', alt: 'telefon dökümü' },
          { id: 'z2', t: 'Çemen kazanı devrilir, hamur zemine yayılır', alt: 'sabah tam kuruydu: dökülmeden 12 saat sonrası' },
          { id: 'z3', t: 'Yusuf Dağ nöbete başlar', alt: 'Yusuf’un ifadesi' },
          { id: 'z4', t: 'Yusuf’un Zeki Bey’i “çalışırken gördüm” dediği saat', alt: 'olay yeri tutanağı' },
          { id: 'z5', t: 'Dökülen hamur ince kabuk bağlar', alt: 'dökülmeden 6 saat sonrası' },
          { id: 'z6', t: 'Dursun Kaya salonu açıp cesedi bulur', alt: 'olay yeri tutanağı' }
        ],
        dogru: ['z1', 'z2', 'z3', 'z4', 'z5', 'z6'],
        acar: ['pd-bilirkisi'],
        basari: 'Hamur 06.50’de tam kuruysa 12 saat önce, yani akşam 18.50 sularında dökülmüş. Zeki Bey o saatte düşmüş; bekçi nöbete başlamadan önce. Çemen kabuğu için Ticaret Odası bilirkişisinden rapor istendi.'
      },
      {
        id: 'pd-bilirkisi', grup: 'Olay yeri', tur: 'rapor', ad: 'Bilirkişi raporu: çemen kuruma süresi', kilitli: true,
        alanlar: [['Tarih', '30 Temmuz 2008'], ['Bilirkişi', 'Gıda Müh. Ayten Kurtuluş, Kayseri Ticaret ve Sanayi Odası'], ['Konu', 'Çemenleme salonu zeminindeki çemen kabuğunun yaşı']],
        metin: [
          'Kabuk, fotoğraflar ve alınan örnek incelendiğinde tam kuru evresindedir: çatlaklı, kenarları kalkık, altı kuru. Salonun sabit 22 derecede ve havalandırmalı olduğu kayıtlıdır; bu koşulda bu evre dökülmeden en az 11, en çok 13 saat sonra oluşur.',
          'Bulunma saati olan 06.50’den geriye gidilirse çemen 17.50 ile 19.50 arasında dökülmüştür. 22.00’de çemen hâlâ mat ya da ince kabuk evresinde olurdu; tam kuru olamazdı.',
          'Cesedin altındaki hamur da kurudur ve kabuk cesedin yattığı yerde kırılmamıştır; gövde, hamur dökülür dökülmez o noktaya düşmüştür. Zeki Sarıgül’ün dökülmeden sonra bir süre ayakta kalıp çalıştığına dair bulgu yoktur.'
        ]
      },
      {
        id: 'pd-telefon', grup: 'Kayıtlar', tur: 'tablo', ad: 'Çağrı dökümü: depo hattı ve Zeki Sarıgül’ün cep hattı, 14 Temmuz',
        aciklama: 'Telefon şirketi dökümü. Baz bilgisi ancak cep hatlarında görünür.',
        sutunlar: ['Saat', 'Arayan', 'Aranan', 'Süre', 'Not'],
        satirlar: [
          ['16.12', 'Mustafa Tuna (cep)', 'Zeki Sarıgül (cep)', '1 dk', 'Mustafa’nın baz bilgisi: Develi'],
          ['17.58', 'Ferhat Sarıgül (cep)', 'Zeki Sarıgül (cep)', '0 dk', 'Cevapsız'],
          ['18.38', 'Depo sabit hattı', 'Mustafa Tuna (cep)', '3 dk', 'Mustafa’nın baz bilgisi: Develi'],
          ['20.40', 'Ferhat Sarıgül (cep)', 'Zeki Sarıgül (cep)', '0 dk', 'Cevapsız'],
          ['21.55', 'Ferhat Sarıgül (cep)', 'Zeki Sarıgül (cep)', '0 dk', 'Cevapsız']
        ]
      },
      {
        id: 'pd-protokol', grup: 'Evden', tur: 'rapor', ad: 'Zeki Sarıgül’ün masasındaki ön protokol taslağı',
        alanlar: [['Tarih', '3 Temmuz 2008'], ['Taraflar', 'Sarıgül Pastırma ile Kayra Gıda A.Ş.'], ['Durum', 'İmzasız taslak']],
        metin: [
          'Madde 1. Sarıgül Pastırma Deposu’nun tesisi, markası ve müşteri listesi 1.250.000 Yeni Türk Lirası bedelle Kayra Gıda’ya devredilir.',
          'Madde 4. Devir tarihinde depoda çalışan işçilerin iş akdi fesih edilir, kıdem tazminatları devir bedelinden ödenir. Kayra Gıda gerek gördüklerini yeniden işe alır.',
          'Madde 7. Satıcının kalfası Emin Yalçın üç ay süreyle “danışman” sıfatıyla çalıştırılır, ardından ilişiği kesilir. (Kenarda Zeki Sarıgül’ün kurşun kalemle notu: “Emin’e söylemedim. Cumaya söylerim.”)'
        ]
      },
      {
        id: 'pd-defter', grup: 'Evden', tur: 'el', ad: 'Zeki Sarıgül’ün cep defteri, son sayfalar',
        satirlar: [
          { t: '10 Temmuz. Mustafa Tuna’nın son iki partisi: sığırlar damgasız geldi. Veteriner raporu yok. Çemen altına yatırılmaz bu et, müşteriye zehir gider.' },
          { t: '12 Temmuz. Ferhat yine para istedi. 40 bin kadar borcu var, senetler tefecide. “Satışı yap, hepsi bana kalsın” diyor. Çocuğa güvenmek zor.' },
          { t: '14 Temmuz. 17.45’te çemeni kardım, kazanı salona aldım; yarın sürülecek. Mustafa’ya akşam telefon edeceğim, kesin söyleyeceğim: damgasız et gelirse veterinere giderim.' },
          { t: 'Emin otuz yıldır benimle. Hakkını ödeyeceğim. Ona hâlâ söyleyemedim.' }
        ]
      },
      {
        id: 'pd-site', grup: 'Kayıtlar', tur: 'tablo', ad: 'Sanayi Sitesi giriş-çıkış defteri, 14–15 Temmuz', kilitli: true,
        aciklama: 'Site giriş kapısındaki güvenlik kulübesinin defteri. Araç ve yayalar yazılır; saatler günlük saattir.',
        sutunlar: ['Saat', 'Kim / araç', 'Yön', 'Not'],
        satirlar: [
          ['07.05', 'İşçi servisi 38 DK 417 (9 işçi)', 'giriş', 'Sarıgül Pastırma'],
          ['17.31', 'İşçi servisi 38 DK 417 (8 işçi)', 'çıkış', 'Sarıgül Pastırma'],
          ['18.02', 'Ferhat Sarıgül, otomobil 38 FT 902', 'giriş', 'Babasına gidiyor dedi'],
          ['18.16', 'Ferhat Sarıgül, otomobil 38 FT 902', 'çıkış', 'Aceleyle çıktı'],
          ['19.07', 'E. Yalçın (Sarıgül kalfası), yaya', 'çıkış', 'Depo kapısından yürüyerek'],
          ['19.55', 'Y. Dağ (gece bekçisi), yaya', 'giriş', 'Nöbet devri'],
          ['23.40', 'Site devriyesi', '-', 'Sarıgül deposunun kapısı kilitli, salonda ışık yanıyor'],
          ['06.35', 'D. Kaya (Sarıgül işçisi), yaya', 'giriş', 'Erken geldi']
        ]
      },
      {
        id: 'pd-emin1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Emin Yalçın (1)', kisi: 'Emin',
        satirlar: [
          { k: 'C', id: 'em1a', t: 'Otuz bir yıldır Sarıgül’de çalışırım. Zeki Bey’in sağ koluyum, çemeni ben karardım, her şeye ben bakardım.' },
          { k: 'C', id: 'em1b', t: 'Pazartesi 17.30’da işçilerle servise bindim, eve gittim. Çıkarken Zeki Bey sağdı, çemen kazanının başındaydı.' },
          { k: 'C', id: 'em1c', t: 'Zeki Bey’le ortaklık sözümüz vardı; kâğıda dökmedik ama ben ona güvendim. Aramız iyiydi.' },
          { k: 'C', id: 'em1d', t: 'Bir satış görüşmesinden haberim yok. Depo satılacak diye bir şey duymadım.' },
          { k: 'G', t: 'Ellerini dizinin üstünde kenetlemiş, yere bakıyor.' }
        ]
      },
      {
        id: 'pd-ferhat1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Ferhat Sarıgül (1)', kisi: 'Ferhat',
        satirlar: [
          { k: 'C', id: 'fh1a', t: 'Pazartesi depoya hiç uğramadım. Babamı en son pazar günü yemekte gördüm.' },
          { k: 'C', id: 'fh1b', t: 'Pazartesi 19.00’dan sonra Talas’ta Çardak Bahçesi’nde arkadaşlarla oturdum, gece 01.00’de eve geldim.' },
          { k: 'C', id: 'fh1c', t: 'Evet borcum var; ama babam bana her zaman yardım ederdi. Onu niye öldüreyim, zaten her şey bana kalacaktı.' },
          { k: 'C', id: 'fh1d', t: 'Depo anahtarı bende de var. Hiç kullanmadım, babam varken ne işim olur.' }
        ]
      },
      {
        id: 'pd-mustafa1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Mustafa Tuna (1)', kisi: 'Mustafa',
        satirlar: [
          { k: 'C', id: 'mt1a', t: 'Pazartesi öğleden sonra 15.00’ten 21.30’a kadar Develi’de çiftliğimdeydim, hayvanları pazarlıyordum. Altı kişi gördü.' },
          { k: 'C', id: 'mt1b', t: 'Zeki Bey akşam depo hattından aradı, borcu sordu. Cuma ödeyeceğimi söyledim. Kızmadı.' },
          { k: 'C', id: 'mt1c', t: 'Bende kesimhane damgalı etten başkası çıkmaz. Kimseye hastalıklı et satmadım.' },
          { k: 'G', t: 'Bir süre telefon konuşmasını anlatırken parmaklarını masaya vuruyor.' }
        ]
      },
      {
        id: 'pd-yusuf1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Yusuf Dağ (1)', kisi: 'Yusuf',
        satirlar: [
          { k: 'C', id: 'yu1a', t: '20.00’de nöbete geldim. 22.00’deki turda salonun penceresinden baktım, Zeki Bey kazanın başında çalışıyordu, el salladım.' },
          { k: 'C', id: 'yu1b', t: 'Siteye yalnız bir kapıdan girilir. O gece sabaha kadar kimse girmedi, kimse çıkmadı.' },
          { k: 'C', id: 'yu1c', t: 'Depoya içeriden girme yetkim yok, yalnız dışarıdan turlarım.' },
          { k: 'G', t: 'Şapkasını dizinde çeviriyor.' }
        ]
      },
      {
        id: 'pd-yusuf2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Yusuf Dağ (2)', kisi: 'Yusuf', kilitli: true,
        satirlar: [
          { k: 'C', id: 'yu2a', t: '22.00’de salona bakmadım. Kulübeden çıkıp sitenin arka kapısından Sanayi Caddesi’ndeki kahveye gittim, 21.30’dan 00.45’e kadar okey oynadım.' },
          { k: 'C', id: 'yu2b', t: 'Sabah polis “Zeki Bey’i en son kim, ne zaman gördü” diye sorunca “22.00’de gördüm” dedim. Nöbeti bıraktığım anlaşılırsa işimi kaybederdim.' },
          { k: 'C', id: 'yu2c', t: 'Depoya baktığımda salonun ışığı hep yanıktı; ne Zeki Bey’i gördüm, ne başka birini. Yalan söylediğim için özür dilerim.' }
        ]
      },
      {
        id: 'pd-ferhat2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Ferhat Sarıgül (2)', kisi: 'Ferhat', kilitli: true,
        satirlar: [
          { k: 'C', id: 'fh2a', t: 'Yalan söyledim. Pazartesi 18.00’de depoya gittim; senet için yine para istedim. Babam “satışı yapacağım ama sana bir kuruş vermem, önce borçlarını öde” dedi, bağırıştık. 18.15’te çıktım.' },
          { k: 'C', id: 'fh2b', t: 'Çıkarken salonun kapısında Emin Usta’yı gördüm, çemen tezgâhının yanında duruyordu. Eli yüzü gergindi. “Zeki Bey’le hesaplaşacağız” dedi, geçip gitti.' },
          { k: 'C', id: 'fh2c', t: 'Babam o sırada sağdı. Ben yaralamadım. Polise gitmedim çünkü kavga ettiğimi herkes öğrenir, hemen beni suçlardı.' }
        ]
      },
      {
        id: 'pd-devir', grup: 'Kayıtlar', tur: 'rapor', ad: 'Karar ve devir tutanağı',
        alanlar: [['Tarih', '5 Eylül 2008'], ['Düzenleyen', 'Kayseri Cumhuriyet Başsavcılığı'], ['Karar', 'Kaza. Dosya İstanbul’a devredildi.']],
        metin: [
          'Zeki Sarıgül’ün 14 Temmuz 2008 gecesi, gece bekçisinin gördüğü 22.00 sularında çemenle kaygan zeminde düşerek öldüğü kabul edilmiştir.',
          'Depo sahibinin hayat sigortası ve depo devri nedeniyle taraf şirketlerin merkezi İstanbul’da bulunduğundan dosya İstanbul Asayiş Şube’ye devredilmiştir.',
          'Oğul Ferhat Sarıgül ve kalfa Emin Yalçın’ın ifadeleri ek-3 olarak, tedarikçi Mustafa Tuna’nın ifadesi ek-4 olarak dosyaya eklenmiştir.',
          'Ekler: Ek-1 olay yeri tutanağı. Ek-2 telefon dökümü. Ek-3 ifadeler. Ek-4 tedarikçi ifadesi. Ek-5 zeminden alınan çemen örneklerinin fotoğrafları (ekte sunulmuştur). Ek-6 sigorta yazısı.'
        ]
      }
    ],
    celiskiler: [
      { id: 'pd-c1', ifade: 'yu1a', kanit: 'pd-bilirkisi', satir: 'm1', acar: ['pd-yusuf2', 'pd-site'], sonuc: 'Yusuf 22.00’de Zeki Bey’i çalışırken gördüğünü söylemişti; bilirkişi çemenin 17.50–19.50 arasında döküldüğünü, 22.00’de tam kuru olamayacağını yazıyor. Yusuf yeniden sorgulandı; Sanayi Sitesi kapı defteri istendi.' },
      { id: 'pd-c2', ifade: 'em1b', kanit: 'pd-site', satir: ['r1', 'r4'], acar: [], sonuc: 'Emin 17.30’da servisle çıktığını söylemişti; defterde servis 8 işçiyle çıkmış (sabah 9 gelmişti) ve Emin 19.07’de yürüyerek ayrılmış. Çemenin döküldüğü saat aralığında depodaydı.' },
      { id: 'pd-c3', ifade: 'fh1a', kanit: 'pd-site', satir: ['r2', 'r3'], acar: ['pd-ferhat2'], sonuc: 'Ferhat Pazartesi depoya hiç uğramadığını söylemişti; defterde 18.02’de girip 18.16’da çıkmış. Ferhat yeniden sorgulandı.' }
    ],
    rapor: {
      katil: {
        soru: 'Zeki Sarıgül’ü kim öldürdü?',
        secenekler: [
          { id: 'pd-emin', t: 'Emin Yalçın' }, { id: 'pd-ferhat', t: 'Ferhat Sarıgül' }, { id: 'pd-mustafa', t: 'Mustafa Tuna' },
          { id: 'pd-yusuf', t: 'Yusuf Dağ' }, { id: 'kimse', t: 'Kimse. Çemenli zeminde düşüp öldü.' }
        ],
        dogru: 'pd-emin'
      },
      yontem: {
        soru: 'Ne oldu?',
        secenekler: [
          { id: 'aksam', t: 'Telefon konuşmasından sonra, akşam 18.45 sularında salonda tartı ağırlığıyla arkadan vurulup kazan devrilerek kaza görüntüsü verildi.' },
          { id: 'gece', t: 'Gece 22.00 sularında, bekçinin gördüğü sırada kavga edilip itildi; çemen dökülüp kaygan zeminde başını çarparak öldü.' },
          { id: 'kavga', t: 'Oğlu ile akşam 18.00’deki tartışma sırasında vuruldu; baba ölünce depodan çıkıp telefonla başkasıyla konuşmuş gibi gösterildi.' },
          { id: 'kaza', t: 'Gece çemeni karıştırırken ayağı kaydı, düşerken kazanı devirdi; ağırlık kafasının üstüne düşerek ölüme yol açtı.' }
        ],
        dogru: 'aksam'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'soz', t: 'Otuz yıllık emeğine karşılık verilen ortaklık sözünün tutulmayacağını, işinin biteceğini öğrenmek.' },
          { id: 'miras', t: 'Senetleri tefecide olan borcunu kapatmak için mirasa ve devir bedeline hemen ulaşmak.' },
          { id: 'et', t: 'Damgasız et ticaretinin ortaya çıkıp veterinere şikâyet edilerek kapısının kapanmasını önlemek.' },
          { id: 'is', t: 'Nöbeti terk ettiğinin ve depodaki ışığı kontrol etmediğinin anlaşılıp işinden atılmaktan korkmak.' }
        ],
        dogru: 'soz'
      },
      kanit: {
        anahtar: ['pd-bilirkisi', 'pd-site', 'pd-telefon', 'pd-ferhat2', 'pd-yusuf2', 'pd-protokol', 'pd-defter', 'pd-cemen', 'pd-olay'],
        agirlar: ['pd-bilirkisi', 'pd-site', 'pd-ferhat2', 'pd-telefon'],
        agir: 3
      }
    },
    iz: {
      belge: 'pd-devir', satir: 'm3',
      bulundu: 'Ek-5’in yerinde, Ek-4 ile Ek-6 arasında kurumuş bir karanfil yaprağı. Çemen örneklerinin fotoğrafları dosyada yok. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: fotoğraflar kaybolunca çemenin kuruma evresinden ölüm saati hesaplanamaz oldu. Depoyu devralan Kayra Gıda’da müdür yardımcılığına yükselen Emin Yalçın’ın.',
      kart: {
        baslik: 'Dosya zimmet kartı: 2008/0715',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '11.09.2008 | giriş | H. Kalın    | -',
          '09.02.2009 | çıkış | H. Kalın    | M.Y.',
          '20.02.2009 | iade  | H. Kalın    | M.Y.',
          '02.03.2010 | çıkış | H. Kalın    | S.E.',
          '14.09.2010 | iade  | H. Kalın    | S.E.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle. 2009 satırlarında paraf başka kalem.'
      }
    },
    itiraf: [
      'Emin Yalçın (72), eski depo kalfası, Ekim 2026’da Kayseri’den yaşlı bir adam olarak geldi. Bilirkişi raporu ve sanayi sitesi defteri önüne konunca konuştu.',
      '“Zeki Bey’in masasında protokolü gördüm. Beni üç ay danışman yapıp atacaklarmış, otuz bir yıl. Pazartesi servisi bilerek kaçırdım, salonda bekledim. Telefonu kapattıktan sonra Mustafa’yla yaptığı konuşmayı sordum, ‘Emin sana da söyleyeceğim’ dedi. Gülümsedi. Elim terazinin ağırlığına gitti.',
      'Kazanı devirdim, zemine yaydım, kaygan olsun, düşmüş sansınlar diye. Çıkarken kapıyı kilitledim. Gece bekçisi ‘gördüm’ derse işim tamam diye düşünmüştüm. Hamurun kuruyacağını, hamurun saatini söyleyeceğini hiç düşünmedim. Pastırmayı otuz yıl yaptım, o hamurun beni ele vereceğini bilmedim.”'
    ]
  });

  var PD = {
    cemen: ['cemen', 'hamur', 'kazan', 'kabuk', 'kabug', 'kuruma', 'karil', 'surul', 'sarimsak', 'biber', 'salon', 'zemin', 'kaygan', 'kurudu'],
    depo: ['pastirma', 'tuz', 'kurutma', 'asili', 'tarti', 'agirlik', 'agirlig', 'demir', 'terazi', 'klima'],
    servis: ['servis', 'minibus', 'paydos', 'isci', '17 30', 'mesai', 'yaya', 'yuruyerek', 'kacir'],
    kapi: ['site ', 'giris defter', 'kapi defter', 'guvenlik', 'kulube', 'kapi', 'giris', 'arka kapi', 'anahtar'],
    telefon: k(K.telefon, ['hat', 'cagri', 'dokum', '18 38']),
    protokol: ['protokol', 'kayra', 'satis', 'satilik', 'satil', 'satacak', 'devret', 'devir', 'ortak', 'danisman', 'tazminat', 'sozlesme', 'imza', 'isten'],
    borc: k(K.para, ['senet', 'alacak', 'tefeci', 'kira']),
    et: ['damga', 'veteriner', 'kesimhane', 'sigir', 'dana', 'hastalik', 'rapor', 'parti'],
    develi: ['develi', 'ciftlik', 'hayvan', 'pazarla', 'besi'],
    talas: ['talas', 'cardak', 'bahce', 'arkadas', 'okey', 'kahve', 'eglen', 'oturdu'],
    defter: ['defter', 'cep defteri', 'not ', 'yazdi', 'yazmis'],
    zeki: ['zeki', 'sarigul', 'maktul', 'patron', 'babam', 'baban', 'babaniz', 'usta', 'aran', 'iliski'],
    emin: ['emin', 'kalfa'],
    ferhat: ['ferhat', 'oglu', 'oglun', 'mirasci'],
    mustafa: ['mustafa', 'tuna', 'tedarik', 'besici'],
    yusuf: ['yusuf', 'bekci', 'nobetci']
  };
  var PD_AGIR = ['pd-bilirkisi', 'pd-site', 'pd-ferhat2', 'pd-telefon'];
  var PD_KONU = 'Pazartesi akşamı, çemen ve kuruma, çağrı dökümü, site defteri, servis, ortaklık ve satış, damgasız et, borç, Zeki Bey';
  S.ornekEkle('pastirma-deposu', {
    _: [
      { baslik: 'Depo', sorular: ['Çemen nasıl hazırlanır?', 'Depo anahtarı kimde?', 'Salonu en son kim gördü?', { q: 'Hamur kaç saatte kurur?', gerek: { okundu: 'pd-cemen' } }] },
      { baslik: 'Pazartesi', sorular: ['Pazartesi akşamı depoda kim vardı?', 'Servis kaçta çıktı?', 'Zeki Bey’i en son ne zaman gördün?'] }
    ],
    'pd-emin': [{ baslik: 'Emin', sorular: ['Ortaklık sözü neydi?', 'Zeki Bey’le aranız nasıldı?', 'Eve nasıl gittin?'] }],
    'pd-ferhat': [{ baslik: 'Ferhat', sorular: ['Borcun kime?', 'Babanla en son ne konuştun?', 'Çardak Bahçesi’nde seni kim gördü?'] }],
    'pd-mustafa': [{ baslik: 'Mustafa', sorular: ['Zeki Bey seni neden aradı?', 'Develi’de seni kim gördü?', 'Etlerin hepsi damgalı mıydı?'] }],
    'pd-yusuf': [{ baslik: 'Yusuf', sorular: ['Nöbet turunu anlat.', 'Salonda ışık yanıyor muydu?', 'Siteye kaç kapıdan girilir?'] }]
  });

  S.ekle('pd-emin', {
    ad: 'Emin', konuAdlari: PD_KONU, agirlar: PD_AGIR,
    serbest: ['Depoyu sorarsanız anlatırım. [Gözlem: Ellerini kenetliyor.]', 'Sorunuz net değil.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Emin Yalçın. Elli dört yaşındayım. Otuz bir yıldır Sarıgül Pastırma’da kalfayım.' },
      { id: 'dogr', w: 3, k: ['tek miydin', 'yalniz miydin', 'dogrula', 'kim gordu', 'kim gormus', 'goren', 'sahit', 'tanik', 'kanitla'], c: 'Servisteki arkadaşlar beni görmüştür. Eve vardığımda yalnızdım; karım o hafta yengesinde kalıyordu.' },
      {
        id: 'aksam', k: k(K.aksam, ['pazartesi', 'servis', 'paydos', '17 30', 'eve git']), ifade: { id: 'em1b', t: 'Pazartesi 17.30’da servisle çıktı; Zeki Bey o sırada sağdı.' }, c: function (x) {
          if (x.celiski('pd-c2') || x.goster('pd-site')) return 'Servisi kaçırdım, yürüyerek çıktım, o kadar. Saat on dokuz civarıydı. [Gözlem: Gözlerini kaçırıyor.] Zeki Bey o sırada sağdı.';
          return 'Pazartesi 17.30’da işçilerle servise bindim, eve gittim. Çıkarken Zeki Bey sağdı, çemen kazanının başındaydı.';
        }
      },
      { id: 'zeki', k: PD.zeki, c: 'Zeki Bey’le otuz yıl çalıştım. Sert adamdı ama haksızlık etmezdi. Yaptığı işi bilirdi.' },
      { id: 'ortak', k: ['ortak', 'soz', 'ortaklik', 'hak'], ifade: { id: 'em1c', t: 'Zeki Bey’le ortaklık sözü vardı; aramız iyiydi.' }, c: 'Kâğıda dökmedik ama ortak olacaktık, söz verdi. Ben de güvendim, ömrüm orada geçti.' },
      {
        id: 'protokol', k: PD.protokol, ifade: { id: 'em1d', t: 'Bir satış görüşmesinden haberi yok.' }, c: function (x) {
          if (x.goster('pd-protokol')) return 'Bu protokolü ben görmedim. Kayra Gıda’yı duymuştum ama satılacağını bilmiyordum. Üç ay sonra atılacakmışım... [Gözlem: Kâğıdın kenarındaki nota bakıyor.]';
          return 'Depo satılacak diye bir şey duymadım. Ben ortak olacaktım.';
        }
      },
      { id: 'cemen', k: PD.cemen, c: function (x) { return x.goster('pd-cemen') || x.goster('pd-bilirkisi') ? 'Çemen hamuru bir günde kurur, bilirim. [Gözlem: Tabloyu parmağıyla takip ediyor.] Ama kaç saatte kuruduğuna kimse bakmaz.' : 'Çemeni ben karardım. Sarımsak, çemen otu, biber, su. Ertesi sabah sürülür.'; } },
      { id: 'depo', k: PD.depo, c: 'Terazi ağırlığı tezgâhın yanında durur, herkes bilir. Tuz kalıpları, askılar, salon hep 22 derece.' },
      { id: 'servis', k: PD.servis, c: 'Servis her akşam 17.30’da kapıdan çıkar. Ben de her akşam binerim.' },
      { id: 'kapi', k: PD.kapi, c: function (x) { return x.goster('pd-site') ? 'Anahtar bende var. Siteden yaya çıktım, kulübeye bakmadım bile.' : 'Depo anahtarı bende, Zeki Bey’de, bir de Ferhat’ta. Site kapısında bekçi defter tutar.'; } },
      { id: 'telefon', k: PD.telefon, c: 'Telefon görüşmelerinden haberim olmaz, ben salonda çalışırım. Ofis hattı Zeki Bey’in.' },
      { id: 'ferhat', w: 2.2, k: PD.ferhat, c: 'Ferhat babasından para isterdi. Zeki Bey her seferinde verirdi ama son zamanlarda kızıyordu.' },
      { id: 'mustafa', w: 2.2, k: PD.mustafa, c: 'Mustafa et getirir. Zeki Bey etleri tek tek bakardı; son partilerde bir sorun mu vardı, bilmiyorum.' },
      { id: 'yusuf', w: 2.2, k: PD.yusuf, c: 'Yusuf gece bekçisi. Akşam geç gelir, sabah erken gider. Salona hiç girmez.' },
      { id: 'borc', k: PD.borc, c: 'Benim borcum yok, maaşım da vaktinde gelirdi. Para derdim olmadı.' },
      { id: 'sence', k: K.sence, c: 'Ferhat olabilir; borçlu, babasıyla da bozuşuyorlardı. Ya da Mustafa. Ben bilmem.' },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Uzun süre sessiz kalıyor.] Servisi kaçırdım. Salonda bekledim, evet.',
            'Zeki Bey protokolden bahsetmedi. Mustafa’yla telefonu kapatınca sordum, güldü. Terazi ağırlığı elimdeydi.',
            'Kazanı devirdim, kaza gibi olsun diye. Kapıyı kilitleyip yürüyerek çıktım. Hamurun beni konuşturacağını düşünmedim.'
          ], 'Ben mi? Otuz yıl o adamın ekmeğini yedim. [Gözlem: Başını iki yana sallıyor.]');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Geç çıktığımı söylemedim, evet. Başka bir şey yok.' : 'Yalan söylemem. Otuz yıldır bu işteyim.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukat tutacak param yok. Sorun.' }
    ],
    devam: { aksam: true, protokol: true, katil: true },
    belge: {
      'pd-bilirkisi': '[Gözlem: Rakamları dudaklarıyla sayıyor.] Demek hamur kuruyunca saat belli oluyor. Ben bilmem.',
      'pd-site': '[Gözlem: 19.07 satırında parmağı duruyor.] Geç çıktım, yanlış söylemişim. Servisi kaçırmıştım.',
      'pd-ferhat2': 'Ferhat beni gördüğünü söylemiş... [Gözlem: Sandalyede kıpırdıyor.] Orada vardım, evet. Ama bir şey yapmadım.',
      'pd-protokol': '[Gözlem: Madde 7’yi okurken çenesi sıkılıyor.] Bu bana söylenmedi.',
      'pd-telefon': 'Zeki Bey’in telefonları. Benim işim değil.',
      _: 'Bu belgeyi bilmiyorum.'
    }
  });

  S.ekle('pd-ferhat', {
    ad: 'Ferhat', konuAdlari: PD_KONU, agirlar: PD_AGIR,
    serbest: ['Babamı sormayın bana. [Gözlem: Parmaklarını çıtlatıyor.]', 'Anlamadım.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Ferhat Sarıgül. Otuz altı yaşındayım. Babamın tek oğluyum, işe pek karışmadım.' },
      { id: 'dogr', w: 3, k: ['tek miydin', 'yalniz miydin', 'dogrula', 'kim gordu', 'kim gormus', 'goren', 'sahit', 'tanik', 'kanitla'], c: 'Çardak’ta dört arkadaşım ve garson var; hesabı ben ödedim. İsimlerini veririm.' },
      {
        id: 'aksam', k: k(K.aksam, ['pazartesi', 'talas', 'cardak', 'depoya']), ifade: { id: 'fh1a', t: 'Pazartesi depoya hiç uğramadı; babasını en son pazar gördü.' }, c: function (x) {
          if (x.celiski('pd-c3') || x.goster('pd-ferhat2')) return 'Yalan söyledim; 18.00’de depoya gittim, bağırıştık, 18.15’te çıktım. Sonra Talas’a geçtim. Babam sağdı. [Gözlem: Gözlerini ovuşturuyor.]';
          if (x.goster('pd-site')) return '[Gözlem: Defterdeki saate bakıyor.] Uğramışım, evet. Uzatmayın, biraz konuştuk.';
          return 'Pazartesi depoya hiç uğramadım. Babamı en son pazar günü yemekte gördüm.';
        }
      },
      { id: 'talas', k: PD.talas, ifade: { id: 'fh1b', t: '19.00’dan sonra Talas’ta Çardak Bahçesi’nde arkadaşlarla; 01.00’de eve gitti.' }, c: 'Çardak Bahçesi’nde dört arkadaşla oturduk; garsonlar tanır. Gece 01.00’de eve geldim.' },
      { id: 'zeki', k: PD.zeki, c: 'Babam sert adamdı. Para konusunda sıkıydı, bana güvenmezdi. Ama babamdı.' },
      { id: 'borc', k: PD.borc, ifade: { id: 'fh1c', t: 'Borcu var ama babası her zaman yardım ederdi; her şey ona kalacaktı.' }, c: function (x) { return x.goster('pd-defter') ? 'Kırk bin kadar, senet. Babam tefeciye gitmememi, önce depoyu satmayı söyledi. Ama bana vermeyecekti, defterde yazıyor... [Gözlem: Omuzları düşüyor.]' : 'Evet borcum var. Ama babam her zaman yardım ederdi, her şey zaten bana kalacaktı.'; } },
      { id: 'anahtar', k: PD.kapi, ifade: { id: 'fh1d', t: 'Depo anahtarı var ama hiç kullanmadı.' }, c: function (x) { return x.goster('pd-site') ? 'Anahtarı kullanmadım; babam kapıyı açıktı.' : 'Depo anahtarı bende de var. Hiç kullanmadım, babam varken ne işim olur.'; } },
      { id: 'protokol', k: PD.protokol, c: function (x) { return x.goster('pd-protokol') ? 'Satış taslağını babam bana söyledi, “yapacağım ama sana bir şey yok” dedi. Emin’e söylemediğini bilmiyordum.' : 'Depoyu satacağını söylerdi ama ben ciddiye almazdım.'; } },
      { id: 'cemen', k: PD.cemen, c: 'Çemen işinden anlamam. Ben işe karışmadım, kokusu bile ağır gelir.' },
      { id: 'telefon', k: PD.telefon, c: function (x) { return x.goster('pd-telefon') ? 'Üç kez aradım, açmadı. Babam kızmıştı bana, o yüzden açmıyor sandım.' : 'Pazartesi babamı aradım, açmadı. Kızgındı.'; } },
      { id: 'emin', w: 2.2, k: PD.emin, c: function (x) { return x.celiski('pd-c3') || x.goster('pd-ferhat2') ? 'Emin Usta salonun kapısındaydı. “Zeki Bey’le hesaplaşacağız” dedi. O akşam gergindi.' : 'Emin Usta babamın sağ koluydu. Bizi sever, ama babamdan korkardı.'; } },
      { id: 'mustafa', w: 2.2, k: PD.mustafa, c: 'Mustafa babamdan borç istedi, sonra babam ona kızdı. Etleri bilmem.' },
      { id: 'yusuf', w: 2.2, k: PD.yusuf, c: 'Yusuf Bey gece bekçisi. Sabah babamın öldüğünü o söyledi, bir şey bilmiyor sanırım.' },
      { id: 'miras', k: K.miras, c: 'Evet tek mirasçıyım, depo da, ev de. Herkes bunu bilir. Ama babam sağken beni zor durumda bıraktı, öldürmem.' },
      { id: 'kavga', k: ['kavga', 'bagir', 'tartis', 'kizdi'], c: function (x) { return x.celiski('pd-c3') || x.goster('pd-ferhat2') ? 'Bağırıştık, evet; ben ittim sandılar diye saklamıştım. Hayır, elimi sürmedim.' : 'Babamla kavga etmedik.'; } },
      { id: 'sence', k: K.sence, c: function (x) { return x.celiski('pd-c3') ? 'Salondaki Emin Usta... bilmem, babamla otuz yıllık çalışmışlar. Bir şey yapmış olabileceğini düşünmek bile zor.' : 'Mustafa olabilir; babama kızgındı. Ya da bekçi.'; } },
      { id: 'katil', k: K.katil, c: function (x) { return x.agir() >= 3 ? 'Hayır! Çıkarken babam sağdı. Ben kavgadan sonra çıktım, saat 18.15’ti. [Gözlem: Sesi yükseliyor.]' : 'Ben mi? Babamı mı? [Gözlem: Gözlerini kapatıyor.] Hayır.'; } },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Uğradığımı sakladım. Korktum, hepsi bu.' : 'Yalan söylemedim.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukatım var ama şimdilik soru sorun.' }
    ],
    devam: { aksam: true, kavga: true },
    belge: {
      'pd-site': '[Gözlem: 18.02 satırına bakıyor.] Girmişim, tamam. Babamla konuştum.',
      'pd-ferhat2': 'Bunu ben söyledim. Keşke ilk gün söyleseydim. [Gözlem: Başını eğiyor.]',
      'pd-defter': '[Gözlem: İkinci satırda duruyor.] Babam benim hakkımda yazmış. Okumasam daha iyiydi.',
      'pd-protokol': 'Satışı biliyordum, taslağı görmedim. Madde 7... Emin Usta bilmiyordu.',
      'pd-telefon': 'Üç cevapsız arama benden. Açmadı.',
      _: 'Bununla ilgim yok.'
    }
  });

  S.ekle('pd-mustafa', {
    ad: 'Mustafa', konuAdlari: PD_KONU, agirlar: PD_AGIR,
    serbest: ['Et işini sorarsanız anlatırım. [Gözlem: Kaşlarını çatıyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Mustafa Tuna. Kırk altı yaşındayım. Develi’de besi çiftliğim var, Sarıgül’e on yıldır et veririm.' },
      { id: 'dogr', w: 3, k: ['tek miydin', 'yalniz miydin', 'dogrula', 'kim gordu', 'kim gormus', 'goren', 'sahit', 'tanik', 'kanitla'], c: 'Çiftlikte altı kişi, bir de veteriner arkadaşım. Cep hattımın baz kaydı da bellidir.' },
      {
        id: 'aksam', k: k(K.aksam, ['pazartesi']), ifade: { id: 'mt1a', t: 'Pazartesi 15.00–21.30 Develi’de çiftlikteydi; altı kişi gördü.' }, c: function (x) {
          if (x.goster('pd-telefon')) return 'Develi’deydim, baz bilgisi de öyle yazmış. Zeki Bey 18.38’de aradığında hâlâ çiftlikteydim. [Gözlem: Rahatlıyor.]';
          return 'Pazartesi öğleden sonra 15.00’ten 21.30’a kadar çiftlikteydim, hayvanları pazarlıyordum. Altı kişi görür.';
        }
      },
      { id: 'telefon', k: PD.telefon, ifade: { id: 'mt1b', t: 'Zeki Bey akşam aradı, borcu sordu; Cuma ödeyeceğini söyledi.' }, c: function (x) { return x.goster('pd-defter') ? 'Aradı; borcu da sordu, damgasız partileri de. “Veterinere giderim” dedi. Ben de korktum. Ama onu aradığımda ben Develi’deydim. [Gözlem: Boğazını temizliyor.]' : 'Zeki Bey akşam depo hattından aradı, borcu sordu. Cuma ödeyeceğimi söyledim. Kızmadı. Üç dakika konuştuk.'; } },
      { id: 'zeki', k: PD.zeki, c: 'Zeki Bey benim en eski müşterim. Hesabı kuruşu kuruşuna sorardı ama adamdı.' },
      { id: 'et', k: PD.et, ifade: { id: 'mt1c', t: 'Kesimhane damgalı etten başkası çıkmaz.' }, c: function (x) { return x.goster('pd-defter') ? 'Son iki parti damgasızdı, evet. Kesimhane o hafta kapalıydı, acele ettim. İlk kez oldu. [Gözlem: Gözlerini kaçırıyor.]' : 'Bende kesimhane damgalı etten başkası çıkmaz. Kimseye hastalıklı et satmadım.'; } },
      { id: 'borc', k: PD.borc, c: 'Zeki Bey’e kırk bir bin YTL’lik avans borcum var; eti teslim ederek kapatacaktım. Cuma günü diye söz verdim. Başka borcum yok.' },
      { id: 'develi', k: PD.develi, c: 'Develi Kayseri’ye elli beş kilometre. Çiftlikte üç işçi, iki alıcı, bir veteriner arkadaş vardı.' },
      { id: 'cemen', k: PD.cemen, c: 'Çemen benim işim değil. Etim gelir, hamuru onlar sürer.' },
      { id: 'depo', k: k(PD.depo, ['depoya', 'depoda']), c: 'Depoya hiç akşam girmem; öğleden önce teslim ederim. Salonu bilmem.' },
      { id: 'kapi', k: PD.kapi, c: 'Siteye kapıdan girilir, defter tutarlar. Pazartesi gitmedim, defterde adım yoktur.' },
      { id: 'ferhat', w: 2.2, k: PD.ferhat, c: 'Ferhat para dilencisi gibi gezerdi. Babası sıkıydı. Bir keresinde bana da borç sordu.' },
      { id: 'emin', w: 2.2, k: PD.emin, c: 'Emin Usta iyi adamdır, etin kalitesini bilir. Zeki Bey ona hep “benim sağ kolum” derdi.' },
      { id: 'yusuf', w: 2.2, k: PD.yusuf, c: 'Yusuf’u pek tanımam. Gece bekçisi.' },
      { id: 'protokol', k: PD.protokol, c: 'Kayra Gıda’yı duydum. Depoyu alırsa benden de et alır mı diye düşündüm. Başka bir şey bilmem.' },
      { id: 'sence', k: K.sence, c: 'Bilmem. Zeki Bey’in düşmanı çoktu. Oğlu para istiyordu, belki o.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Develi’deydim! Altı kişi gördü, baz kaydına bakın. [Gözlem: Sesi yükseliyor.]' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.goster('pd-defter') ? 'Damgasız etin sözünü etmedim, doğru. Başka yalanım yok.' : 'Yalan söylemedim.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukata gerek yok, Develi’de herkes beni görmüştür.' }
    ],
    devam: { aksam: true, et: true },
    belge: {
      'pd-telefon': '[Gözlem: Üçüncü satırda duruyor.] Evet o telefon. Develi’deydim, baz öyle diyor.',
      'pd-defter': '[Gözlem: Birinci satırı iki kez okuyor.] Zeki Bey bunu yazmış... Ama öldürmem için sebep değil, ceza öderdim sadece.',
      'pd-protokol': 'Bunu ilk kez görüyorum.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  S.ekle('pd-yusuf', {
    ad: 'Yusuf', konuAdlari: PD_KONU, agirlar: PD_AGIR,
    serbest: ['Ben bekçiyim, bildiğimi söylerim. [Gözlem: Şapkasını çeviriyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Yusuf Dağ. Elli sekiz yaşındayım. Sanayi sitesinde on iki yıldır gece bekçisiyim.' },
      { id: 'dogr', w: 3, k: ['tek miydin', 'yalniz miydin', 'dogrula', 'kim gordu', 'kim gormus', 'goren', 'sahit', 'tanik', 'kanitla'], c: function (x) { return x.celiski('pd-c1') ? 'Kimse yok. Kahvede Orhan ve okey arkadaşları beni görür, ama nöbette tek başımaydım.' : 'Gece nöbetinde tek başımayım, doğrulayacak kimse yok. Ama kulübede ışığım yanar.'; } },
      {
        id: 'aksam', k: k(K.aksam, ['nobet', 'tur', '22 00', 'pencere']), ifade: { id: 'yu1a', t: '22.00 turunda salonun penceresinden Zeki Bey’i çalışırken gördü.' }, c: function (x) {
          if (x.celiski('pd-c1') || x.goster('pd-yusuf2')) return 'Bakmadım. Kahvedeydim, 21.30’dan 00.45’e. “Gördüm” demek kolaydı. [Gözlem: Başı öne düşüyor.]';
          if (x.goster('pd-bilirkisi')) return 'Ben... gördüm sandım. Işık yanıktı, bir gölge vardı. [Gözlem: Yutkunuyor.]';
          return '20.00’de nöbete geldim. 22.00’deki turda salonun penceresinden baktım, Zeki Bey kazanın başında çalışıyordu, el salladım.';
        }
      },
      { id: 'kapi', k: PD.kapi, ifade: { id: 'yu1b', t: 'Siteye tek kapıdan girilir; o gece kimse girmedi, kimse çıkmadı.' }, c: function (x) { return x.celiski('pd-c1') ? 'Bir arka kapı var, anahtarı bende. Oradan çıkıp gittim. Ana kapıda defter tutan arkadaş beni görmez.' : 'Siteye yalnız bir kapıdan girilir. O gece sabaha kadar kimse girmedi, kimse çıkmadı.'; } },
      { id: 'isik', k: ['isik', 'yaniyor', 'aydinlik', 'lamba', 'pencere'], c: function (x) { return x.celiski('pd-c1') ? 'Işık hep yanıktı, evet; ama ışık yanıyor diye içeride biri çalışıyor demek değil. Gölgeye bakıp “çalışıyor” demek işime gelmişti.' : 'Salonun ışığı sabaha kadar yanar. Pencereden bakınca içerisi aydınlık görünür, bir gölge de olur.'; } },
      { id: 'yetki', k: ['yetki', 'iceri', 'icerden', 'anahtar'], ifade: { id: 'yu1c', t: 'Depoya içeriden girme yetkisi yok; yalnız dışarıdan turlar.' }, c: 'Depoya içeriden girme yetkim yok, yalnız dışarıdan turlarım. Işıklar sabaha kadar yanar, öyle bırakılır.' },
      { id: 'zeki', k: PD.zeki, c: 'Zeki Bey iyi insandı; her bayramda bahşiş verirdi. Gece geç çalışırdı bazen.' },
      { id: 'emin', w: 2.2, k: PD.emin, c: 'Emin Usta akşam servisle giderdi hep. O akşam kapıda gördüm mü, hatırlamıyorum; ben 20.00’de geldim.' },
      { id: 'ferhat', w: 2.2, k: PD.ferhat, c: 'Ferhat Bey ara sıra gelirdi, arabasıyla. O akşam görmedim, ben gelmeden gitmiş olabilir.' },
      { id: 'mustafa', w: 2.2, k: PD.mustafa, c: 'Mustafa sabahları et getirir, kamyonla. Gece hiç gelmez.' },
      { id: 'cemen', k: PD.cemen, c: 'Çemen kokusu sitenin yarısına yayılır. Hamur yerde kalırsa taş olur, hepsi bu kadar.' },
      { id: 'sabah', k: K.sabah, c: 'Sabah 06.35’te Dursun geldi, salonu açtı, bağırdı. Hemen 112’yi aradık.' },
      { id: 'servis', k: PD.servis, c: 'İşçi servisi 17.30’da çıkar. Ben o saatte evde uyurum, nöbet 20.00’de başlar.' },
      { id: 'telefon', k: PD.telefon, c: 'Kulübenin telefonu var, depoya hiç bağlanmaz. Zeki Bey’in görüşmelerinden haberim olmaz.' },
      { id: 'kahve', k: PD.talas, c: function (x) { return x.celiski('pd-c1') || x.goster('pd-yusuf2') ? 'Sanayi Caddesi’nde Orhan’ın kahvesi. Okey oynarım, nöbeti bırakıp gittim, evet.' : 'Gece nöbetten ayrılmam. Kulübede çay içerim.'; } },
      { id: 'borc', k: PD.borc, c: 'Maaşım iki yüz yirmi YTL. Borcum yok ama keseler dolu da değil.' },
      { id: 'protokol', k: PD.protokol, c: 'Satış falan duymadım. Bekçiye kimse bir şey söylemez.' },
      { id: 'sence', k: K.sence, c: 'Ferhat Bey’in borcu çoktu derler. Başka bir şey bilmem.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Ben bekçiyim; bir kedi öldürmedim. [Gözlem: Elleri titriyor.]' },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Gördüm demem yalandı. Nöbette değildim. Başka yalanım yok.' : 'Yalan söylemedim.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukat bilmem, kim tutar benim için?' }
    ],
    devam: { aksam: true },
    belge: {
      'pd-bilirkisi': '[Gözlem: Rapora bakıp bir süre bir şey söylemiyor.] Çemen kurumuşsa... ben o saatte görmemiş olabilirim.',
      'pd-site': '[Gözlem: 19.55 satırında duruyor.] Bu doğru, 19.55’te girdim.',
      'pd-yusuf2': 'Ben söyledim bunu. Utanıyorum.',
      _: 'Bu belgeyi bilmiyorum.'
    }
  });
})();
