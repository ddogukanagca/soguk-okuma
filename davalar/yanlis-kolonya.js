/* Dosya: yanlis-kolonya. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'yanlis-kolonya', zorluk: 1,
    no: 'Dosya 2021/0118',
    baslik: 'Yanlış Kolonya',
    yer: 'Cebeci, Ankara',
    brifing: [
      '18 Ocak 2021 pazartesi sabahı, Ankara Cebeci’de tek başına yaşayan emekli makinist Kâmil Ertunç (81) yatağında ölü bulundu. Hafta sonu tam kapanma vardı; cuma akşamı dokuzdan pazartesi sabahı beşe kadar kimse sokağa çıkamamıştı.',
      'Ölüm nedeni metanol zehirlenmesi. Komodinin çekmecesinde eczaneden doldurulmuş bir kolonya şişesi vardı; içindekinin yarısından çoğu metanoldü. Doktor rakıyı yasaklayınca yaşlı adamın gizlice kolonya içtiğini aile de komşu da biliyordu. Dosya kaza diye kapandı, sahte alkol soruşturmasına eklenip İstanbul’a gönderildi.',
      'Cüzdanından o sabah aldığı kolonyanın fişi çıktı, herkes de bununla yetindi. Elinde bir fiş, bir saat, bir şişe var. Üçü aynı şeyi söylüyor mu, bir bak.'
    ],
    supheliler: [
      { id: 'yk-nesrin', ad: 'Nesrin Aydemir', rol: '52, maktulün kızı. Babasının vekâletini taşıyor; eşinin Siteler’deki mobilya atölyesinin hesaplarını tutuyor.' },
      { id: 'yk-baris', ad: 'Barış Ertunç', rol: '24, maktulün torunu. Motokurye; dedesinin alışverişini o yapıyor.' },
      { id: 'yk-saniye', ad: 'Saniye Kurt', rol: '63, alt kat komşusu. Evin yedek anahtarı onda; cesedi o buldu.' },
      { id: 'yk-oguz', ad: 'Oğuz Tamer', rol: '31, mahalledeki Şifa Eczanesi’nin teknisyeni. Kolonya dolumlarını o yapıyor.' }
    ],
    belgeler: [
      {
        id: 'yk-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '18 Ocak 2021, 10.15'], ['Yer', 'Cebeci, Şehit Mehmet Sokak, Gül Apt. Daire 5'], ['Düzenleyen', 'Cebeci Polis Merkezi, Kom. Yrd. Serdar Özgen']],
        metin: [
          'Maktul Kâmil Ertunç yatağında, sırtüstü. Ceset alt kat komşusu Saniye Kurt tarafından 09.40’ta, yedek anahtarla girilerek bulundu. Kapı kilitliydi, zorlama yok.',
          'Komodinin çekmecesinde 250 ml’lik plastik kolonya şişesi: Şifa Eczanesi etiketli, limon kolonyası, üçte biri dolu. Etiketin numara hanesi ıslanıp yırtılmış; okunan: “03.8”.',
          'Mutfak dolabında aynı eczanenin 250 ml’lik limon kolonyası: mühür bandı açılmamış, etiket okunaklı: 0381. Mutfak çöpünde boş bir 250 ml limon kolonyası şişesi, etiket 0350.',
          'Buzdolabında açılmamış insülin kalemi kutusu; üstünde Şifa Eczanesi’nin 15.01.2021 tarihli fiyat etiketi. Tezgâhta dünkü market poşeti, içinde ekmek, peynir, çay.',
          'Buzdolabı kapağında maktulün HES kodu yazılı kâğıt ve el yazısıyla bir not: “PZT 18 – NOTER 10.30”.',
          'Salondaki telsiz ev telefonunun arama hafızası: son giden arama 16.01.2021, 19.14, “Saniye komşu”, 2 dk 40 sn. Ondan sonra giden ya da gelen arama yok.',
          'Maktulün cüzdanında 120 TL, banka kartı (son dört hane 6127) ve Şifa Eczanesi fişi (ayrı tutanak). Evde rakı ya da başka içki bulunmadı.'
        ]
      },
      {
        id: 'yk-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Adli Tıp ve toksikoloji raporu',
        alanlar: [['Tarih', '27 Ocak 2021'], ['Kurum', 'Adli Tıp Kurumu Ankara Grup Başkanlığı'], ['Konu', 'Kâmil Ertunç ve evden alınan üç şişe']],
        metin: [
          'Ölüm nedeni: metanol zehirlenmesi. Kanda yüksek metanol ve format düzeyi. Metanolün ölümden 24–36 saat önce alındığı değerlendirilmiştir. Tahmini ölüm zamanı: 16 Ocak 22.00 ile 17 Ocak 06.00 arası.',
          'Karaciğerde ileri yağlanma ve başlangıç düzeyinde siroz. Uzun süreli alkol kullanımıyla uyumlu.',
          'Komodindeki şişe (etiket “03.8”): yüzde 55 metanol, yüzde 25 etanol, limon esansı.',
          'Mutfak dolabındaki şişe (0381): yüzde 80 etanol, limon esansı. Metanol yok.',
          'Çöpteki boş şişe (0350): dipte etanol ve limon esansı kalıntısı. Metanol yok.'
        ]
      },
      {
        id: 'yk-fis', grup: 'Evden', tur: 'fis', ad: 'Eczane fişi (maktulün cüzdanından)',
        satirlar: ['ŞİFA ECZANESİ · CEBECİ / ANKARA', 'Tarih: 15.01.2021   Saat: 10:54', 'Limon kolonyası 80° dolum 250 ml ...... 22,50', '   Etiket no: 0381', 'Cerrahi maske 10’lu ...... 12,00', 'TOPLAM ...... 34,50', 'NAKİT', 'Geçmiş olsun. Maskenizi takın, mesafenizi koruyun.']
      },
      {
        id: 'yk-dolum', grup: 'Kayıtlar', tur: 'tablo', ad: 'Şifa Eczanesi kolonya dolum defteri (suret)',
        aciklama: 'Eczanenin tuttuğu dolum defteri, 2 Ocak – 16 Ocak 2021. Her dolumda şişeye sıra numaralı etiket yapıştırılır.',
        sutunlar: ['Etiket', 'Tarih', 'Saat', 'Kolonya', 'Hacim', 'Not'],
        satirlar: [
          ['0350', '02.01.2021', '11.40', 'Limon', '250 ml', 'Yaşlı bey, nakit'],
          ['0358', '05.01.2021', '17.15', 'Lavanta', '250 ml', 'Kart'],
          ['0366', '09.01.2021', '12.20', 'Limon', '400 ml', 'Nakit'],
          ['0374', '13.01.2021', '18.05', 'Tütün', '250 ml', 'Kart'],
          ['0381', '15.01.2021', '10.54', 'Limon', '250 ml', 'Yaşlı bey, nakit'],
          ['0385', '15.01.2021', '16.30', 'Lavanta', '400 ml', 'Kart'],
          ['0388', '15.01.2021', '18.40', 'Limon', '250 ml', 'Kart, ilaçla birlikte'],
          ['0390', '16.01.2021', '11.10', 'Limon', '400 ml', 'Nöbetçi eczane, nakit']
        ]
      },
      {
        id: 'yk-sise', grup: 'Olay yeri', tur: 'bulmaca', tip: 'eslestir', ad: 'Üç şişe, bir defter',
        aciklama: 'Evden üç kolonya şişesi çıktı. Her birini olay yeri tutanağındaki yeriyle ve dolum defterindeki kaydıyla eşleştir. Komodindeki şişenin etiketi yırtık; kolonyanın cinsine ve hacmine bak; mutfaktaki mühürlü şişenin numarası zaten okunuyor.',
        solBaslik: 'Evdeki şişe', sagBaslik: 'Dolum defterindeki kayıt',
        sol: [
          { id: 'komodin', t: 'Komodin çekmecesi: limon, 250 ml, etiket “03.8”, üçte biri dolu' },
          { id: 'mutfak', t: 'Mutfak dolabı: limon, 250 ml, mühürlü, etiket 0381' },
          { id: 'cop', t: 'Mutfak çöpü: limon, 250 ml, boş, etiket 0350' }
        ],
        sag: [
          { id: 'd0350', t: '0350 · 02.01 · 11.40 · limon 250 ml · yaşlı bey, nakit' },
          { id: 'd0358', t: '0358 · 05.01 · 17.15 · lavanta 250 ml · kart' },
          { id: 'd0366', t: '0366 · 09.01 · 12.20 · limon 400 ml · nakit' },
          { id: 'd0381', t: '0381 · 15.01 · 10.54 · limon 250 ml · yaşlı bey, nakit' },
          { id: 'd0388', t: '0388 · 15.01 · 18.40 · limon 250 ml · kart, ilaçla birlikte' }
        ],
        dogru: { komodin: 'd0388', mutfak: 'd0381', cop: 'd0350' },
        acar: ['yk-satis'],
        basari: 'Komodindeki şişe, maktulün o sabah aldığı şişe değil. 0388 cuma akşamı 18.40’ta, 65 yaş üstüne sokağın kapalı olduğu saatte, kartla ve bir ilaçla birlikte satılmış. Eczanenin o akşamki satış dökümü istendi.'
      },
      {
        id: 'yk-satis', grup: 'Kayıtlar', tur: 'tablo', ad: 'Şifa Eczanesi satış dökümü, 15 Ocak akşamı', kilitli: true,
        aciklama: 'Eczane programından alınan döküm. 15.01.2021, 16.00–21.00. Kasada: O. Tamer.',
        sutunlar: ['Saat', 'Fiş', 'Kalem', 'Tutar', 'Ödeme'],
        satirlar: [
          ['16.30', '2236', 'Lavanta kolonyası dolum 400 ml (0385)', '31,00', 'Kart ****2210'],
          ['17.05', '2237', 'Ağrı kesici, vitamin', '46,80', 'Nakit'],
          ['18.41', '2241', 'İnsülin kalemi, e-reçete (hasta: Kâmil Ertunç) + limon kolonyası dolum 250 ml (0388)', '27,30', 'Temassız kart ****9054'],
          ['19.20', '2244', 'Maske 50’li', '35,00', 'Nakit'],
          ['20.48', '2249', 'Ateş düşürücü şurup', '18,40', 'Kart ****7731']
        ]
      },
      {
        id: 'yk-denetim', grup: 'Kayıtlar', tur: 'tablo', ad: 'Sokağa çıkma kısıtlaması denetim kaydı',
        aciklama: 'Cebeci–Kurtuluş denetim noktası, 15 Ocak 2021. Kısıtlama 21.00’de başladı. HES sorgusu yapılmıştır.',
        sutunlar: ['Saat', 'Kişi', 'Araç / durum', 'Beyan ve işlem'],
        satirlar: [
          ['21.04', 'Mert Yıldız', 'Yaya', 'Fırın çalışanı, çalışma belgesi var. Geçti.'],
          ['21.08', 'Nesrin Aydemir', '06 NA 418, özel araç', 'Babasına ilaç götürdüğünü beyan etti. HES risksiz. Sözlü uyarı.'],
          ['21.15', 'Oğuz Tamer', 'Yaya', 'Eczane çalışanı, kapanış. Çalışma belgesi var. Geçti.'],
          ['21.32', 'Barış Ertunç', 'Motosiklet', 'Motokurye, muafiyet belgesi var. Geçti.'],
          ['21.50', 'İsimsiz', 'Taksi', 'Hastaneye yolcu. Geçti.']
        ]
      },
      {
        id: 'yk-ekstre', grup: 'Kayıtlar', tur: 'tablo', ad: 'Maktulün banka hesap ekstresi', kilitli: true,
        aciklama: 'Emekli maaş hesabı, 1–16 Ocak 2021. Ana kart ****6127 (Kâmil Ertunç). Ek kart ****9054 (Nesrin Aydemir, vekâleten).',
        sutunlar: ['Tarih', 'Saat', 'İşlem', 'Kart / kanal', 'Tutar (TL)'],
        satirlar: [
          ['04.01', '14.22', 'Havale: Aydemir Mobilya (vekâleten)', 'Şube', '-35.000,00'],
          ['07.01', '10.05', 'Havale: Saniye Kurt, “ocak bakım”', 'Şube', '-1.500,00'],
          ['08.01', '15.40', 'Havale: Aydemir Mobilya (vekâleten)', 'Şube', '-12.000,00'],
          ['11.01', '13.12', 'Siteler Boya Kimya Ltd.', 'Ek kart ****9054', '-85,00'],
          ['15.01', '18.41', 'Şifa Eczanesi', 'Ek kart ****9054', '-27,30'],
          ['15.01', '19.05', 'Ucuzcu Market Cebeci', 'Ana kart ****6127', '-214,60'],
          ['15.01', '19.12', 'ATM para çekme, Cebeci', 'Ana kart ****6127', '-500,00']
        ]
      },
      {
        id: 'yk-karar', grup: 'Kayıtlar', tur: 'rapor', ad: 'Karar ve devir tutanağı',
        alanlar: [['Tarih', '26 Şubat 2021'], ['Düzenleyen', 'Cebeci Polis Merkezi Amirliği'], ['Karar', 'Kaza. Dosya İstanbul’a devredildi.']],
        metin: [
          'Maktulün alkol bağımlılığı ve doktor yasağına rağmen gizlice kolonya içtiği yakınlarınca bildirilmiştir.',
          'Cüzdandan çıkan 15.01.2021 tarihli eczane fişi, komodindeki şişenin maktul tarafından alındığını göstermektedir. Maktulün eczane şişesini dışarıdan temin ettiği metanollü sıvıyla tazelediği değerlendirilmiştir.',
          'Metanolün, Ocak 2021’de İstanbul’da çökertilen sahte alkol şebekesinin Ankara’ya sevk ettiği ürünlerden olabileceği değerlendirildiğinden dosya, şebeke soruşturmasıyla birleştirilmek üzere İstanbul’a devredildi.',
          'Ekler: Ek-1 olay yeri tutanağı. Ek-2 Adli Tıp raporu. Ek-3 eczane dolum defteri sureti. Ek-4 denetim kaydı. Ek-5 eczane kamerasından basılmış kare (1 sayfa). Ek-6 ifade tutanakları (4 adet).'
        ]
      },
      {
        id: 'yk-nesrin1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Nesrin Aydemir (1)', kisi: 'Nesrin',
        satirlar: [
          { k: 'S', t: 'Babanızı en son ne zaman gördünüz?' },
          { k: 'C', id: 'yn1a', t: 'Perşembe. Cuma akşamı yanına gitmedim; atölyeden çıkıp doğruca Dikmen’e, evime gittim.' },
          { k: 'C', id: 'yn1b', t: 'Kolonya içtiğini biliyordum. Rakısını ben sakladım, doktor yasakladı. Kolonyasını bulup döküyordum, o yenisini buluyordu.' },
          { k: 'G', t: 'Maskesini konuşurken çenesine indiriyor, her cümleden sonra yukarı çekiyor.' },
          { k: 'C', id: 'yn1c', t: 'Babamın parasını ben yönetirdim. Vekâletim var, kendisi istedi.' },
          { k: 'C', id: 'yn1d', t: 'Barış her hafta dedesinin kartıyla alışveriş yapar. Kartla ne yaptığını bir de ona sorun.' }
        ]
      },
      {
        id: 'yk-baris1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Barış Ertunç', kisi: 'Barış',
        satirlar: [
          { k: 'C', id: 'yb1a', t: 'Cuma akşamı yedi buçukta dedeme market götürdüm. Kart onun, alışverişi ben yapıyorum. Yediyi kırk beş geçe çıktım, siparişlerim vardı.' },
          { k: 'C', id: 'yb1b', t: 'Kolonya götürmedim. Eskiden ben de alırdım ona; kasımda halam duyup kıyameti koparınca bıraktım.' },
          { k: 'C', id: 'yb1c', t: 'Dedem iyiydi. Televizyonda sahte içki ölümlerini izliyordu. “Bak, zıkkımlanıyorlar” dedi, güldü.' },
          { k: 'G', t: 'Kurye montunu çıkarmıyor. Masadaki telefonu sürekli titriyor; bakmıyor.' },
          { k: 'C', id: 'yb1d', t: 'Evin anahtarı bende de var, Saniye Teyzede de. Halamda yok, dedem vermedi.' }
        ]
      },
      {
        id: 'yk-saniye1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Saniye Kurt (1)', kisi: 'Saniye',
        satirlar: [
          { k: 'C', id: 'ys1a', t: 'Pazartesi sabahı ekmeği kapı kolunda asılı duruyordu, almamıştı. Yedek anahtarla girdim, dokuz buçuk gibi.' },
          { k: 'C', id: 'ys1b', t: 'Hafta sonu kendisiyle hiç konuşmadım. Yasak vardı, herkes evindeydi.' },
          { k: 'C', id: 'ys1c', t: 'Cuma sabahı merdivende karşılaştık, eczaneden geliyordu. Elinde kolonya, maske, bir de gazete.' },
          { k: 'G', t: 'Elindeki tespihi çekmiyor, avucunda sıkıyor.' },
          { k: 'C', id: 'ys1d', t: 'Kâmil Bey eczanedeki o çocuğa kızgındı. “Arka kapıdan bidon bidon alkol satıyor, ihbar edeceğim” derdi.' }
        ]
      },
      {
        id: 'yk-oguz1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Oğuz Tamer', kisi: 'Oğuz',
        satirlar: [
          { k: 'C', id: 'yo1a', t: 'Dolumları ben yaparım. Şişeye sıra numaralı etiket yapıştırırız, deftere de yazarız. Pandemiden beri müdürlük soruyor diye tutuyoruz.' },
          { k: 'C', id: 'yo1b', t: 'Bizim kolonyamız 80 derece, bidonu faturalı. İçinde metanol olsa bu mahallede yüz kişi ölürdü.' },
          { k: 'C', id: 'yo1c', t: 'Kâmil Amca sabahları gelirdi, on ile bir arası, yaşlılara izin o saatte. Akşam onu hiç görmedim.' },
          { k: 'G', t: 'Önlüğünün cebinde katlanmış bir model uçak dergisi.' },
          { k: 'C', id: 'yo1d', t: 'Akşam kim kolonya aldı, bilemem. Maskeden yüz görünmüyor, herkes birbirine benziyor.' }
        ]
      },
      {
        id: 'yk-nesrin2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Nesrin Aydemir (2)', kisi: 'Nesrin', kilitli: true,
        satirlar: [
          { k: 'C', id: 'yn2a', t: 'Peki, gittim. Sekizi yirmi geçe. İnsülini bitiyordu, eczaneden aldım, götürdüm. Yasak dokuzdaydı, yarım saat oturdum.' },
          { k: 'C', id: 'yn2b', t: 'Eczaneden yalnızca babamın ilacını aldım. Başka bir şey almadım.' },
          { k: 'G', t: 'Çantasını kucağına alıp iki eliyle tutuyor.' },
          { k: 'C', id: 'yn2c', t: 'Söylemedim çünkü yasak saatinde yakalandım, ceza yazarlar sandım. Babamın ölümüyle ne ilgisi var?' }
        ]
      },
      {
        id: 'yk-saniye2', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Saniye Kurt (2)', kisi: 'Saniye', kilitli: true,
        satirlar: [
          { k: 'C', id: 'ys2a', t: 'Cumartesi akşamı aradı, yediyi çeyrek geçe. “Gözlerim buğulu, midem kalkıyor” dedi. Şekeri sandım. “İnsülinini yap, sabah gelirim” dedim.' },
          { k: 'C', id: 'ys2b', t: 'Pazar da gitmedim. Yasak vardı, korktum. Allah beni affetsin.' },
          { k: 'C', id: 'ys2c', t: 'Cuma akşamı sekizi yirmi geçe kapısı açıldı. Delikten baktım: maskeli bir kadın, elinde beyaz eczane poşeti. Dokuza beş kala çıktı.' },
          { k: 'C', id: 'ys2d', t: 'Geçen hafta bana “pazartesi noter işim var, kızımla bozuştuk” dedi. Ne işi olduğunu sormadım.' }
        ]
      }
    ],
    celiskiler: [
      { id: 'yk-c1', ifade: 'yn1a', kanit: 'yk-denetim', satir: 'r1', acar: ['yk-nesrin2'], sonuc: 'Nesrin cuma akşamı babasının yanına gitmediğini söylemişti; Cebeci denetim noktası onu 21.08’de, “babasına ilaç götürdüğünü” beyan ederken kaydetmiş. Nesrin yeniden ifade verdi.' },
      { id: 'yk-c2', ifade: 'ys1b', kanit: 'yk-olay', satir: 'm5', acar: ['yk-saniye2'], sonuc: 'Saniye hafta sonu Kâmil Bey’le hiç konuşmadığını söylemişti; maktulün telefonundaki son arama cumartesi 19.14’te ona yapılmış, iki dakika kırk saniye sürmüş. Saniye yeniden ifade verdi.' },
      { id: 'yk-c3', ifade: 'yn2b', kanit: 'yk-satis', satir: 'r2', acar: ['yk-ekstre'], sonuc: 'Nesrin eczaneden yalnızca babasının ilacını aldığını söylemişti; satış dökümünde insülin, 0388 numaralı kolonyayla aynı fişte, 18.41’de ****9054 numaralı kartla ödenmiş. Maktulün hesap ekstresi istendi.' }
    ],
    rapor: {
      katil: {
        soru: 'Kâmil Ertunç’u kim öldürdü?',
        secenekler: [
          { id: 'yk-nesrin', t: 'Nesrin Aydemir' }, { id: 'yk-baris', t: 'Barış Ertunç' }, { id: 'yk-saniye', t: 'Saniye Kurt' },
          { id: 'yk-oguz', t: 'Oğuz Tamer' }, { id: 'kimse', t: 'Kimse. Şişeyi sahte kolonyayla kendisi doldurdu.' }
        ],
        dogru: 'yk-nesrin'
      },
      yontem: {
        soru: 'Metanol komodindeki şişeye nasıl girdi?',
        secenekler: [
          { id: 'sise', t: 'Akşam eczaneden ikinci bir şişe alındı, içine metanol katıldı ve çekmecedeki eski şişenin yerine kondu.' },
          { id: 'bidon', t: 'Eczanenin dolum bidonuna önceden metanol karışmıştı; o sabah doldurulan şişe baştan zehirliydi.' },
          { id: 'market', t: 'Akşam getirilen market poşetinde bir şişe metanol vardı; çekmecedeki kolonyaya sonradan eklendi.' },
          { id: 'kaza', t: 'Maktul boşalan eski şişesini dışarıdan bulduğu ucuz kolonyayla kendisi doldurdu, kendisi içti.' }
        ],
        dogru: 'sise'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'vekalet', t: 'Vekâletle hesaptan çekilen paralar pazartesi noterde ortaya çıkacak, vekâlet de kaldırılacaktı.' },
          { id: 'borc', t: 'Büyüyen bir bahis borcu vardı; evin yarısı mirasla hemen gelecek, borç kapanacaktı.' },
          { id: 'ihbar', t: 'Arka kapıdan yapılan faturasız alkol satışı, maktulün ihbarıyla ortaya çıkacaktı.' },
          { id: 'bakim', t: 'Her ay ödenen bakım parası kesilecek, yıllardır verilen emek boşa gidecekti.' }
        ],
        dogru: 'vekalet'
      },
      kanit: {
        anahtar: ['yk-olay', 'yk-otopsi', 'yk-fis', 'yk-dolum', 'yk-satis', 'yk-denetim', 'yk-ekstre', 'yk-nesrin2', 'yk-saniye2'],
        agirlar: ['yk-satis', 'yk-ekstre', 'yk-nesrin2', 'yk-dolum', 'yk-denetim', 'yk-olay'],
        agir: 2
      }
    },
    iz: {
      belge: 'yk-karar', satir: 'm3',
      bulundu: 'Ek-5’in yerinde, Ek-4 ile Ek-6 arasında kurumuş bir karanfil yaprağı. Eczane kamerasından basılan kare dosyada yok. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: babasının hesabını vekâletle boşaltan kızın. Eczane kamerasının karesi çıkınca akşamki alıcının yüzü dosyadan silindi.',
      kart: {
        baslik: 'Dosya zimmet kartı: 2021/0118',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '08.03.2021 | giriş | H. Kalın    | -',
          '15.03.2021 | çıkış | H. Kalın    | M.Y.',
          '29.03.2021 | iade  | H. Kalın    | M.Y.',
          '06.04.2021 | çıkış | H. Kalın    | S.E.',
          '21.09.2021 | iade  | H. Kalın    | S.E.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle. Kartın altında daktiloyla: “Ankara’dan devir, sahte alkol dosyasına ek.”'
      }
    },
    itiraf: [
      'Nesrin Aydemir (57), satış dökümündeki ****9054’ü görünce uzun süre konuşmadı. Sonra ilk kez maskesiz bir ifade verdi.',
      '“Babam pazartesi noterde vekâleti kaldıracaktı. Kırk yedi bin lira yoktu, atölyeye gitmişti, geri koyamazdım. Kolonya içtiğini herkesten iyi ben biliyordum; şişelerini ben döküyordum.',
      'İnsülinini alırken bir şişe de kolonya aldım. Metanol atölyede vardı, cila için. Arabada karıştırdım. Çekmecedeki eski şişeyi çöpe attım, yenisini koydum. Sabah bir şişe daha aldığını bilmiyordum. Fişini cüzdanına koymuş.”',
      'Dosya 2026’da Ankara Cumhuriyet Başsavcılığı’na gönderildi. Barış Ertunç, ATM’den çektiği beş yüz lirayı dedesinin cenazesinde halasına itiraf etmişti; Nesrin bunu yıllarca ona karşı kullanmış.'
    ]
  });

  var YK = {
    kolonya: ['kolonya', 'sise', 'limon', 'etiket', 'dolum', '0388', '0381', '0350', 'cekmece', 'komodin'],
    metanol: ['metanol', 'metil', 'ispirto', 'sahte', 'zehir', 'alkol', 'cila'],
    raki: ['raki', 'icki', 'icerdi', 'ictigi', 'bagimli', 'sakla', 'yasakla'],
    insulin: ['insulin', 'ilac', 'recete', 'seker', 'diyabet'],
    kart: ['kart', 'ekstre', 'banka', 'hesap', 'atm', 'para cek', '9054', '6127', 'ek kart', 'temassiz'],
    vekalet: ['vekalet', 'noter', 'azil', 'havale', 'mobilya', 'atolye', 'siteler'],
    kisitlama: ['kisitlama', 'yasak', 'sokaga cikma', 'denetim', '=hes', 'maske', 'polis durdur', 'uyari', 'ceza'],
    telefon: k(K.telefon, ['cumartesi', 'hafta sonu', '19 14']),
    anahtar: ['anahtar', 'yedek', 'kapi', 'delik', 'zil'],
    market: ['market', 'poset', 'alisveris', 'kurye', 'siparis', 'motosiklet'],
    kamera: ['kamera', 'goruntu', 'fotograf', 'kare'],
    model: ['model', 'ucak', 'yakit', 'hobi', 'dergi'],
    bidon: ['bidon', 'fatura', 'arka kapi', 'ihbar'],
    bahis: ['bahis', 'kumar', 'iddaa', 'borc'],
    bakim: ['bakim', '1500', '1 500', 'yemek', 'temizlik'],
    nesrin: ['nesrin', 'halan', 'halam', 'halaniz', 'kizi', 'kiziniz', 'aydemir'],
    baris: ['baris', 'torun'],
    saniye: ['saniye', 'komsu', 'teyze'],
    oguz: ['oguz', 'teknisyen', 'eczaci', 'eczanedeki'],
    kamil: ['kamil', 'ertunc', 'baban', 'babaniz', 'deden', 'dedeniz', 'maktul', 'rahmetli', 'amca']
  };
  var YK_AGIR = ['yk-satis', 'yk-ekstre', 'yk-nesrin2', 'yk-dolum'];
  var YK_KONU = 'cuma akşamı, kolonya şişeleri, dolum defteri, insülin, kart ve ekstre, vekâlet, kısıtlama, telefon, anahtar, Kâmil Bey';
  S.ornekEkle('yanlis-kolonya', {
    _: [
      { baslik: 'Şişeler', sorular: ['Kolonyayı kim aldı?', 'Kâmil Bey kolonya içer miydi?', 'Rakısını kim sakladı?', { q: '0388 numaralı şişeyi kim aldı?', gerek: { okundu: 'yk-dolum' } }] },
      { baslik: 'Cuma akşamı', sorular: ['Cuma akşamı neredeydin?', 'Yasak başlamadan önce kim geldi?', 'Kapının anahtarı kimlerde var?'] },
      { baslik: 'Para', sorular: ['Kâmil Bey’in kartını kim kullanırdı?', 'Vekâlet kimdeydi?', { q: 'Ek kart kimin?', gerek: { okundu: 'yk-ekstre' } }] }
    ],
    'yk-nesrin': [{ baslik: 'Nesrin', sorular: ['Babanızla neden bozuştunuz?', 'Pazartesi noterde ne vardı?', { q: 'Denetim noktasında ne yapıyordunuz?', gerek: { okundu: 'yk-denetim' } }] }],
    'yk-baris': [{ baslik: 'Barış', sorular: ['Dedenin kartından para çektin mi?', 'Borcun var mı?', 'Market poşetinde ne vardı?'] }],
    'yk-saniye': [{ baslik: 'Saniye', sorular: ['Cesedi nasıl buldunuz?', 'Kâmil Bey size para verir miydi?', 'Cuma akşamı kapıda kimi gördünüz?'] }],
    'yk-oguz': [{ baslik: 'Oğuz', sorular: ['Cuma akşamı eczanede kim vardı?', 'Kamerada ne görünüyor?', 'Model uçak yakıtında ne var?'] }]
  });

  S.ekle('yk-nesrin', {
    ad: 'Nesrin', konuAdlari: YK_KONU, agirlar: YK_AGIR,
    serbest: ['Babamı gömdük, siz hâlâ soru soruyorsunuz. [Gözlem: Maskesini düzeltiyor.]', 'Neyi kastettiğinizi anlamadım. Açık sorun.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Nesrin Aydemir. Kâmil Ertunç’un kızıyım. Eşimin Siteler’de mobilya atölyesi var, hesaplarına ben bakarım.' },
      {
        id: 'aksam', k: k(K.aksam, ['cuma', 'yaninda', 'ziyaret', 'dikmen']), ifade: { id: 'yn1a', t: 'Cuma akşamı babasının yanına gitmedi.' }, c: function (x) {
          if (x.celiski('yk-c1') || x.goster('yk-denetim') || x.goster('yk-nesrin2')) return 'Peki, gittim. Sekizi yirmi geçe. İnsülinini götürdüm, yarım saat oturdum. Yasak saatine kaldım, ondan söylemedim.';
          return 'Perşembe gördüm en son. Cuma atölyeden çıkıp doğruca Dikmen’e gittim.';
        }
      },
      {
        id: 'kolonya', k: YK.kolonya, c: function (x) {
          if (x.goster('yk-satis')) return '[Gözlem: Dökümdeki 18.41 satırına bakıyor, gözünü kaldırmıyor.] Kolonyayı... babam hep isterdi. Hayır deseydim kendisi çıkacaktı.';
          return 'Kolonya içtiğini biliyordum. Şişelerini bulup döküyordum, o yenisini buluyordu. Yaşlı adam, ne yapacaksınız.';
        }
      },
      { id: 'raki', k: YK.raki, c: 'Rakısını ben sakladım, doktor yasakladı. Karaciğeri bitmişti. Kızım diye kızdı bana, yine de sakladım.' },
      {
        id: 'insulin', k: YK.insulin, c: function (x) {
          if (x.celiski('yk-c1') || x.goster('yk-nesrin2')) return 'İnsülinini her ay ben alırım. Reçete onun adına, eczane Şifa. O akşam da aldım.';
          return 'İlaçlarını ben takip ederim. Şekeri vardı.';
        }
      },
      {
        id: 'kart', k: YK.kart, c: function (x) {
          if (x.goster('yk-ekstre')) return 'Ek kart bende, vekâleten. Faturalarını onunla öderdim. [Gözlem: “Aydemir Mobilya” satırını parmağıyla kapatıyor.]';
          return 'Babamın kartı Barış’taydı genelde. Market, ATM, ne yaptığını ona sorun.';
        }
      },
      {
        id: 'vekalet', k: YK.vekalet, c: function (x) {
          if (x.goster('yk-ekstre')) return 'O para borç. Atölye zor durumdaydı, babam biliyordu. [Gözlem: Sesi yükseliyor.] Geri koyacaktık.';
          if (x.goster('yk-saniye2')) return 'Noter mi? Babamın ne işi olduğunu bilmiyorum. Yaşlıydı, aklına bir şey takılırdı.';
          return 'Vekâletim var, kendisi istedi. Bankaya yürüyemiyordu, yasaklar da vardı.';
        }
      },
      {
        id: 'metanol', k: k(YK.metanol, YK.bidon), c: function (x) {
          if (x.goster('yk-ekstre')) return 'Siteler Boya Kimya mı? Atölyeye cila malzemesi alırız, her ay. Bunun ne ilgisi var? [Gözlem: Çantasını kucağına alıyor.]';
          return 'Televizyonda her gün sahte içki ölümü. Babam da onlardan biri oldu. Kim sattıysa onu bulun.';
        }
      },
      { id: 'kisitlama', k: YK.kisitlama, c: function (x) { return (x.celiski('yk-c1') || x.goster('yk-denetim')) ? 'Dokuzu sekiz geçe durdurdular, ilaç götürdüm dedim, uyarıp bıraktılar. Ceza yazacaklar sandım.' : 'Yasaklar yüzünden babamı haftada bir görebiliyordum.'; } },
      { id: 'anahtar', k: YK.anahtar, c: 'Benim anahtarım yok. Babam vermedi, “Saniye var” dedi. Zil çalarım, açar.' },
      { id: 'telefon', k: YK.telefon, c: 'Hafta sonu aramadım. Yasak vardı, uyuyordur dedim. [Gözlem: Telefonunu masada ters çeviriyor.]' },
      { id: 'kamera', k: YK.kamera, c: 'Kamera mı? Benim bildiğim bir kamera yok.' },
      { id: 'baris', k: YK.baris, c: 'Barış iyi çocuk ama telefonla kumar oynuyor. Dedesinin kartı onda. Ben söylemeyeyim, siz bakın.' },
      { id: 'saniye', k: YK.saniye, c: 'Saniye Hanım’a babam her ay para verirdi, yemek temizlik için. Fazla verirdi bence.' },
      { id: 'oguz', k: YK.oguz, c: 'Eczanedeki çocuk mu? Kolonyayı o dolduruyor. Bidonunda ne var, bir sorun.' },
      { id: 'kamil', k: YK.kamil, c: 'Babam inatçı bir makinistti. Kırk yıl tren sürdü, kimseden emir almadı. Benden hiç almadı.' },
      { id: 'sence', k: K.sence, c: 'Sahte alkolcüler. Ya da o eczane. Ben bilmem, siz bulun.' },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Maskesini çıkarıp masaya koyuyor.] Pazartesi noterde vekâleti kaldıracaktı. Kırk yedi bin lira atölyeye gitmişti. Geri koyamazdım.',
            'İnsülinini alırken bir şişe de kolonya aldım. Metanol atölyede vardı, cila için. Arabada karıştırdım. Çekmecedeki eski şişeyi çöpe attım, yenisini koydum.',
            'Sabah bir şişe daha aldığını bilmiyordum. Fişini cüzdanına koymuş. Kırk yıl makinist; her şeyin fişini saklardı.'
          ], 'Babamı ben mi öldürdüm? Ben onun içkisini döken kızıyım. [Gözlem: Çantasının sapını sıkıyor.]');
        }
      },
      { id: 'yalan', k: K.yalan, c: function (x) { return x.agir() >= 2 ? 'Cuma akşamını eksik söyledim. Ceza korkusundan. Hepsi bu.' : 'Babamın ölümünde yalan söyleyecek değilim.'; } },
      { id: 'avukat', k: K.avukat, c: 'Avukatım yolda. Ama soracağınız varsa sorun.' }
    ],
    devam: { aksam: true, kolonya: true, katil: true, vekalet: 'Babam bana güvenirdi. Son aylar dışında.' },
    belge: {
      'yk-denetim': '[Gözlem: 21.08 satırına bakıyor.] Evet, oradaydım. İlaç götürdüm.',
      'yk-dolum': 'Bunlar eczanenin işi. Ben şişe numarası mı tutacağım?',
      'yk-satis': '[Gözlem: Uzun süre bakıyor; ****9054’te duruyor.] İlaç... ilaçla beraber yazmışlar.',
      'yk-ekstre': '[Gözlem: Havale satırlarına bakarken nefesi hızlanıyor.] Bunlar atölye için. Babam biliyordu.',
      'yk-fis': 'Babam her fişi saklardı. Makinistlik alışkanlığı.',
      'yk-olay': 'Noter... [Gözlem: Buzdolabı notunun satırında duraksıyor.] Bilmiyorum ne işi vardı.',
      'yk-saniye2': 'Saniye Hanım delikten bakmış. Maskeli kadın; bütün Ankara maskeli.',
      'yk-otopsi': 'Karaciğeri zaten bitmişti. Ben demiştim.',
      _: 'Bu kâğıt bana bir şey söylemiyor.'
    }
  });

  S.ekle('yk-baris', {
    ad: 'Barış', konuAdlari: YK_KONU, agirlar: YK_AGIR,
    serbest: ['Abi ne soruyorsun anlamadım. Dedemi sor. [Gözlem: Telefon yine titriyor.]', 'Bilmiyorum ki. Ben kuryeyim, adres bilirim.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Barış Ertunç. Yirmi dört yaşındayım, motokuryeyim. Kâmil Ertunç’un torunuyum; babam öldü, dedemle ben kaldık sayılır.' },
      { id: 'aksam', k: k(K.aksam, ['cuma', 'yedi bucuk', 'gotur']), c: 'Yedi buçukta market götürdüm. Kart dedemin, alışverişi ben yapıyorum. Kırk beş geçe çıktım, siparişlerim vardı. Gece dokuz buçukta Kurtuluş’ta durdurdular, kurye belgem var.' },
      {
        id: 'kart', k: k(YK.kart, K.para), c: function (x) {
          if (x.goster('yk-ekstre')) return '[Gözlem: 19.12 satırına bakıp yutkunuyor.] Beş yüz lirayı ben çektim. Dedem bilmiyordu. Ayın sonunda koyacaktım. Ama 9054 benim değil, o halamın ek kartı.';
          return 'Kartla market aldım, kartı da cüzdanına geri koydum. Başka bir şey yapmadım.';
        }
      },
      { id: 'bahis', k: YK.bahis, c: function (x) { return x.goster('yk-ekstre') ? 'Borcum var, evet. Telefonda bahis. Dedeme hiç söylemedim. Ama dedemi bunun için öldürecek değilim.' : 'Borcum yok. Kim söyledi? Halam mı?'; } },
      { id: 'kolonya', k: YK.kolonya, c: 'Kolonya götürmedim. Eskiden alırdım; kasımda halam duyunca kıyameti kopardı, bıraktım. Dedem kendisi alırdı sabahları.' },
      { id: 'market', k: YK.market, c: 'Ekmek, peynir, çay, bir de zeytin. Fişi poşette. İçki yok, halam öldürür beni.' },
      { id: 'kamil', k: YK.kamil, c: 'Dedem iyiydi o akşam. Haberlerde sahte içki ölümleri vardı. “Bak, zıkkımlanıyorlar” dedi, güldü. [Gözlem: Gözlerini siliyor.]' },
      {
        id: 'nesrin', k: YK.nesrin, c: function (x) {
          if (x.goster('yk-denetim') || x.celiski('yk-c1')) return 'Halam o akşam oradaymış demek. Dedem bana “halan ilacımı getirecek” demişti zaten. Bana gitmedim dedi.';
          return 'Halam dedemin parasına bakar. Bana hep kartı soruyor, kendine hiç sormuyor.';
        }
      },
      { id: 'anahtar', k: YK.anahtar, c: 'Anahtar bende de var, Saniye Teyzede de. Halamda yok, dedem vermedi. Neden vermedi bilmem.' },
      { id: 'raki', k: YK.raki, c: 'Rakıyı halam sakladı. Dedem buldu bir kere, halam bu sefer döktü.' },
      { id: 'kisitlama', k: YK.kisitlama, c: 'Bizde yasak yok ki, kuryeyiz. Bütün şehir evde, biz sokakta.' },
      { id: 'saniye', k: YK.saniye, c: 'Saniye Teyze iyidir. Dedeme yemek yapardı. Cumartesi aramış mı dedem? Bilmiyordum.' },
      { id: 'oguz', k: YK.oguz, c: 'Eczanedeki Oğuz Abi model uçak uçurur, Dikmen vadisinde. Dedem onu sevmezdi.' },
      { id: 'metanol', k: YK.metanol, c: 'Metanol nereden bulunur bilmem. Kuryeyiz, her şeyi taşırız ama kutunun içine bakmayız.' },
      { id: 'eczane', k: k(YK.insulin, ['eczane', 'ilac']), c: 'Eczaneye ben girmem, kapıda beklerim. Dedemin insülinini halam alırdı, her ay.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('yk-ekstre') ? 'Halamın kartı eczanede. Ben bir şey demiyorum. Siz bakın.' : 'Bilmiyorum. Eczaneye bakın, kolonya oradan.'; } },
      { id: 'katil', k: K.katil, c: 'Dedemi mi? O bana babalık yaptı. [Gözlem: Kaskını masaya koyup elini üstünde tutuyor.]' }
    ],
    devam: { kart: true, aksam: 'Dokuz buçukta Kurtuluş’ta durdurdular. Kayıtta vardır.' },
    belge: {
      'yk-ekstre': '[Gözlem: 19.12 satırında duruyor.] Beş yüzü ben çektim. Gerisi benim değil.',
      'yk-denetim': '21.32, ben. Halam da 21.08’de orada...',
      'yk-dolum': '0388 akşam altı kırk mı? Ben o saatte Kızılay’da paket alıyordum.',
      'yk-fis': 'Dedemin fişi. Sabah kendisi almış.',
      _: 'Bunu bilmiyorum abi.'
    }
  });

  S.ekle('yk-saniye', {
    ad: 'Saniye', konuAdlari: YK_KONU, agirlar: YK_AGIR,
    serbest: ['Ben okumuş biri değilim evladım, düz sorun. [Gözlem: Tespihi avucunda sıkıyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Saniye Kurt. Altmış üç yaşındayım. Kâmil Bey’in alt katındayım, yirmi yıldır komşuyuz.' },
      { id: 'sabah', k: k(K.sabah, ['pazartesi', 'ekmek']), c: 'Ekmeği kapı kolunda duruyordu, almamıştı. Yedek anahtarla girdim, dokuz buçuk gibi. Yatağında... [Gözlem: Susuyor.]' },
      {
        id: 'telefon', k: k(YK.telefon, ['konustu', 'hafta sonu']), ifade: { id: 'ys1b', t: 'Hafta sonu Kâmil Bey’le hiç konuşmadı.' }, c: function (x) {
          if (x.celiski('yk-c2') || x.goster('yk-saniye2')) return 'Cumartesi aradı. “Gözlerim buğulu, midem kalkıyor” dedi. Şekeri sandım. Gitmedim. [Gözlem: Gözleri doluyor.] Allah beni affetsin.';
          return 'Hafta sonu konuşmadık. Yasak vardı, herkes evindeydi.';
        }
      },
      {
        id: 'aksam', k: k(K.aksam, ['cuma aksam', 'delik', 'ses', 'kapi acil']), c: function (x) {
          if (x.celiski('yk-c2') || x.goster('yk-saniye2')) return 'Cuma akşamı sekizi yirmi geçe kapısı açıldı. Delikten baktım: maskeli bir kadın, beyaz eczane poşeti. Dokuza beş kala çıktı.';
          return 'Cuma akşamı evdeydim, televizyon. Dokuzdan sonra kimse çıkamaz zaten.';
        }
      },
      { id: 'kolonya', k: YK.kolonya, c: 'Cuma sabahı merdivende karşılaştık, eczaneden geliyordu; elinde kolonya, maske, gazete. İçtiğini bilirdim. Kızı kızardı, döktürürdü.' },
      { id: 'bidon', k: k(YK.bidon, YK.oguz), c: 'Eczanedeki o çocuğa Kâmil Bey çok kızgındı. “Arka kapıdan bidon bidon alkol satıyor, ihbar edeceğim” derdi.' },
      { id: 'bakim', k: k(YK.bakim, K.para), c: function (x) { return x.goster('yk-ekstre') ? 'Ayda bin beş yüz verirdi, yemeğini, temizliğini yapıyordum. Nesrin Hanım çok bulurdu. Kesecekti zaten.' : 'Para mı? Komşuluk parayla olmaz.'; } },
      {
        id: 'nesrin', k: k(YK.nesrin, YK.vekalet), c: function (x) {
          if (x.celiski('yk-c2') || x.goster('yk-saniye2')) return 'Geçen hafta “pazartesi noter işim var, kızımla bozuştuk” dedi. Ne işi olduğunu sormadım. Sormak lazımmış.';
          return 'Nesrin Hanım babasının parasına bakar. Bize pek uğramaz.';
        }
      },
      { id: 'anahtar', k: YK.anahtar, c: 'Yedek anahtar bende, bir de Barış’ta. Kızına vermemiş, bilmem neden.' },
      { id: 'baris', k: YK.baris, c: 'Barış iyi çocuk, ama telefondan başını kaldırmıyor. Dedesine market getirir.' },
      { id: 'insulin', k: YK.insulin, c: 'Şekeri vardı, iğnesini kendisi yapardı. İlacını kızı getirirdi.' },
      { id: 'eczane', k: k(['eczane', 'ilac', 'recete']), c: 'Eczaneye Kâmil Bey kendi giderdi sabahları. Akşam, yasaktan sonra giden olmadı bildiğim.' },
      { id: 'kisitlama', k: YK.kisitlama, c: 'Yasak vardı, kapıdan çıkan olmadı. Delikten bakarım, bir de televizyon.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('yk-saniye2') ? 'Kapıdaki kadın... Yüzünü görmedim. Ben iftira etmem.' : 'Eczanedeki çocuk. Kâmil Bey ihbar edecekti onu.'; } },
      { id: 'katil', k: K.katil, c: 'Ben mi? Ona yirmi yıl çorba taşıdım. [Gözlem: Tespihi masaya bırakıyor.] Ama cumartesi gitmedim, orası doğru.' }
    ],
    devam: { telefon: true, aksam: true },
    belge: {
      'yk-olay': '[Gözlem: Telefon satırını okuyor, tespihi bırakıyor.] Aradı, evet...',
      'yk-ekstre': 'Bin beş yüz, benim. Gerisini bilmem.',
      'yk-denetim': 'Nesrin Hanım dokuzu sekiz geçe oradaymış... Kapıdaki kadın oymuş demek.',
      _: 'Gözlüğüm yanımda değil evladım, siz okuyun.'
    }
  });

  S.ekle('yk-oguz', {
    ad: 'Oğuz', konuAdlari: YK_KONU, agirlar: YK_AGIR,
    serbest: ['Ben eczanede çalışıyorum, polisiye bilmem. [Gözlem: Dergiyi cebine itiyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Oğuz Tamer. Şifa Eczanesi’nde teknisyenim, altı yıldır. Dolumlar, kasa, depo bende.' },
      {
        id: 'aksam', k: k(K.aksam, ['cuma aksam', 'vardiya', 'eczacin', 'ayla']), c: function (x) {
          if (x.goster('yk-satis') || x.goster('yk-dolum')) return 'Akşam ben yalnızdım. Ayla Hanım o hafta karantinadaydı, testi pozitif. Eczacısız açık tutmak yasak, biliyorum. Ondan sustum.';
          return 'Akşam eczanedeydim, dokuzda kapattım. Denetimde kaydım vardır.';
        }
      },
      { id: 'kolonya', k: YK.kolonya, c: function (x) { return x.goster('yk-satis') ? 'İnsülinle beraber kolonya aldı, kartla. Maskeliydi, kadındı. İlacı reçeteden verdim, kimlik sormadım; yakını alır hep.' : 'Dolumu ben yaparım. Etikete sıra numarası, deftere de saat. Müdürlük soruyor diye.'; } },
      { id: 'bidon', k: k(YK.bidon, YK.metanol), c: function (x) { return x.goster('yk-otopsi') ? 'Mutfaktaki şişe temiz çıkmış, gördünüz. Bizim bidonda metanol yok. Olsa bu mahallede yüz kişi ölürdü.' : 'Bidonumuz faturalı. Arka kapı lafı dedikodu. [Gözlem: Kulakları kızarıyor.]'; } },
      { id: 'model', k: YK.model, c: 'Model uçak uçururum, evet. Yakıtında metanol var, kutuyla hazır alırım. Şişeyle uğraşmam. Bunu da mı soracaksınız?' },
      { id: 'kamera', k: YK.kamera, c: function (x) { return x.goster('yk-satis') ? 'Polis kamera kaydını istedi, bir kare bastılar. 18.41 civarı, kasada o kadın. Maskeli, bereli. Başka bir şey görmedim.' : 'Polis kamera kaydını istedi, bir kare bastılar. Ne çıktığını bilmiyorum.'; } },
      { id: 'kamil', k: YK.kamil, c: 'Kâmil Amca sabahları gelirdi, on ile bir arası. Bana kızardı, arka kapıdan alkol satıyorsun diye. Satmıyordum. Bir kere bir esnafa bidon verdim, o kadar.' },
      { id: 'insulin', k: YK.insulin, c: 'Kâmil Amca’nın insülinini kızı alır, her ay. Reçete onun adına çıkar.' },
      { id: 'kart', k: YK.kart, c: function (x) { return x.goster('yk-satis') ? 'Temassız ödedi, 9054. Kart sahibinin adı fişte çıkmaz.' : 'Kartla ödeyenin adı bizde çıkmaz.'; } },
      { id: 'nesrin', k: YK.nesrin, c: 'Kızını tanırım, ilaç almaya gelir. Hep maskeli, hep acele.' },
      { id: 'saniye', k: YK.saniye, c: 'Saniye Teyze bazen onun yerine maske, ağrı kesici alır.' },
      { id: 'baris', k: YK.baris, c: 'Torunu kurye. Eczaneye pek girmez, kapıda bekler.' },
      { id: 'kisitlama', k: YK.kisitlama, c: 'Dokuzda kapattık, çalışma belgemle çıktım. Denetim noktasında kimlik gösterdim.' },
      { id: 'anahtar', k: k(YK.anahtar, ['depo', 'bidon deposu']), c: 'Eczanenin anahtarı bende ve Ayla Hanım’da. Evlerin anahtarını bilmem.' },
      { id: 'sence', k: K.sence, c: 'Sahte içkiden ölen çok. Ama bizim şişeye biri bir şey koymuşsa, eczaneden çıktıktan sonra koymuş.' },
      { id: 'katil', k: K.katil, c: 'Ben kolonya dolduruyorum, adam öldürmüyorum. [Gözlem: Ellerini önlüğüne siliyor.]' }
    ],
    devam: { kolonya: true, aksam: 'Ayla Hanım’a bir şey olmasın. Ruhsatı gider.' },
    belge: {
      'yk-dolum': 'Benim yazım. 0388, 18.40. İlaçla birlikte yazmışım, demek kalabalık değilmiş.',
      'yk-satis': '[Gözlem: 2241 numaralı fişe bakıyor.] Bu benim kasam. İnsülinle kolonya aynı fişte.',
      'yk-otopsi': 'Gördünüz mü, mutfaktaki temiz. Bizim kolonya temiz.',
      'yk-denetim': 'Dokuzu çeyrek geçe ben. Kapatıp çıktım.',
      _: 'Bu bizim kayıtlarımızdan değil.'
    }
  });
})();
