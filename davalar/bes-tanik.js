/* Dosya: bes-tanik. Dava verisi ve şüphelilerin sorgu profilleri. */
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
    id: 'bes-tanik', zorluk: 2,
    no: 'Dosya 1991/0605',
    baslik: 'Beş Tanık',
    yer: 'Çekirge, Bursa (İstanbul’a devredildi)',
    brifing: [
      '14 Haziran 1975 Cumartesi gecesi Bursa’da, Çekirge’deki Taşkın Köşkü’nde doğum günü yemeği sürerken ipek tüccarı Kemal Taşkın (54) çalışma odasında vurularak öldürüldü. Tabanca ölünün kendi tabancasıydı ve üzerinde muhasebecisi Süleyman Aktan’ın parmak izleri vardı. Aktan yirmi dört yıla mahkûm edildi, 1987’de cezaevinde öldü.',
      '5 Haziran 1991’de kızı Nergis Aktan’ın avukatı yargılamanın yenilenmesini istedi. Dilekçe, duruşmada dinlenen beş kişinin anlatısını yeniden okumayı öneriyordu. Tanıkların üçü İstanbul’a taşındığından dosya Bursa’dan İstanbul’a devredildi; bunlardan biri ilk ifadesini bile hatırlamadığını söyledi.',
      'Beş anlatı da aynı geceyi anlatıyor. Birinin anlattığı gece ötekilerinki gibi akmıyor.'
    ],
    supheliler: [
      { id: 'bt-sevim', ad: 'Sevim Taşkın', rol: '61, ölenin eşi; şimdi Moda’da oturuyor.' },
      { id: 'bt-orhan', ad: 'Orhan Beyaz', rol: '66, ailenin eski dostu, hekim; şimdi Nişantaşı’nda özel muayenehanesi var.' },
      { id: 'bt-zehra', ad: 'Zehra Gül', rol: '52, köşkün o zamanki hizmetçisi; şimdi İstanbul’da kat hizmetlisi.' },
      { id: 'bt-haydar', ad: 'Haydar Çelik', rol: '77, köşkün bahçıvanı; Bursa’da, kulağı ağır.' }
    ],
    belgeler: [
      {
        id: 'bt-karar', grup: 'Dosya', tur: 'rapor', ad: 'Bursa Ağır Ceza Mahkemesi kararı (özet)',
        alanlar: [['Tarih', '20 Kasım 1975 Perşembe'], ['Sanık', 'Süleyman Aktan (49), muhasebeci'], ['Hüküm', '24 yıl ağır hapis']],
        metin: [
          'Mahkeme, ölen Kemal Taşkın’ın, 14 Haziran 1975 günü saat 21.50 sularında çalışma odasından çıkan sanık tarafından vurulduğu kanaatine varmıştır.',
          'Gerekçe: tabancanın ölünün çekmecesinden alınıp kullanıldığı, şarjörde sanığın parmak izleri bulunduğu, sanığın firmadan 40.000 TL zimmetine geçirdiği ve ölenle o gün sert bir konuşma yaptığı, hizmetçi Zehra Gül’ün sanık odadan çıktıktan “az sonra” bir silah sesi duyduğunu söylemesi.',
          'Bahçıvan Haydar Çelik’in, sanıkla birlikte tavla oynarken patlama sesini duyduğu yolundaki beyanı, saati tutmayan ve kulağı ağır bir tanığın tahmini sayılarak itibar edilmemiştir.',
          'Doktor Orhan Beyaz’ın bildirdiği ölüm saati aralığı 21.45 ile 22.30 arasıdır.',
          'Ekler: Ek-1 olay yeri krokisi; Ek-2 tabanca ve kovan tutanağı; Ek-3 silahçı fişi; Ek-4 otopsi. Ek-5 ve Ek-7 dosyada var; arada Ek-6 yok.'
        ]
      },
      {
        id: 'bt-dilekce', grup: 'Dosya', tur: 'rapor', ad: 'Yargılamanın yenilenmesi dilekçesi ve devir yazısı',
        alanlar: [['Tarih', '5 Haziran 1991 Çarşamba'], ['Dilekçe sahibi', 'Nergis Aktan (34), Av. Berrin Saygın aracılığıyla'], ['Devir', 'Bursa Cumhuriyet Başsavcılığı’ndan İstanbul’a']],
        metin: [
          'Müvekkilin babası, tabancayı o akşam silahçıdan alıp ölenin çekmecesine kendisi koymuştur; parmak izlerinin tabancada bulunması bu yüzdendir. Mahkeme tanıkların anlatılarını sırasıyla değil, “sanığın aleyhine olanlar” ayıklanarak okumuştur.',
          'Talep: duruşmada dinlenen beş kişinin anlatısının yeniden ve birbirleriyle karşılaştırılarak alınması; olay saatinin plak, pasta ve kadeh gibi dönemin gece sırasını belirleyen olaylara göre yeniden kurulması.',
          'Tanıklardan üçü (Sevim Taşkın, Orhan Beyaz, Zehra Gül) İstanbul’da ikamet ettiğinden soruşturma İstanbul Emniyeti’ne devredilmiştir. Süleyman Aktan’ın 1975’teki savunma tutanağı ve Bahçıvan Haydar Çelik’in Bursa’da alınan ifadesi dosyaya eklidir.'
        ]
      },
      {
        id: 'bt-olay', grup: 'Olay yeri', tur: 'rapor', ad: 'Olay yeri inceleme tutanağı',
        alanlar: [['Tarih', '15 Haziran 1975 Pazar, 00.40'], ['Yer', 'Çekirge Cad. 41, Taşkın Köşkü, zemin kat çalışma odası'], ['Düzenleyen', 'Kom. Muavini Rahmi Aydoğdu']],
        metin: [
          'Kemal Taşkın (54) çalışma masasının önünde yüzüstü yatıyor; sol göğsünde tek kurşun yarası. Ölüm hemen olmuştur.',
          'Oda planı: kuzeyde koridora açılan kapı, doğuda bahçeye açılan cam kapı. Batı duvarı baştan başa duvar kâğıdı kaplı. Odanın batısında bitişik salon bulunuyor; salon ile çalışma odası arasındaki duvarda kapı yoktur.',
          'Tabanca (Kırıkkale 7,65 mm) ölünün sağ yanında yerde. Kovan odanın batı duvarının dibinde bulundu; tepmeyle savrulmuş sayılmıştır. Çekmece anahtarlı değil, açık.',
          'Bahçede o gece on iki davetli bulunuyordu. Uzun masa bahçenin ortasında, tavla masası köşede, çalışma odasının cam kapısının dört beş metre ötesindedir. Salondaki pikap bahçeye hoparlörle bağlıdır.',
          'Ölümü hekim Dr. Orhan Beyaz 22.20’de doğrulamış, ölüm saati aralığını 21.45 ile 22.30 arası olarak bildirmiştir.',
          'Odanın kapıları içeriden kapalı değil; koridor kapısı hizmetlinin gözü önündedir.'
        ]
      },
      {
        id: 'bt-otopsi', grup: 'Olay yeri', tur: 'rapor', ad: 'Otopsi raporu',
        alanlar: [['Tarih', '15 Haziran 1975'], ['Kurum', 'Adli Tıp Bursa Şubesi'], ['Maktul', 'Kemal Taşkın']],
        metin: [
          'Ölüm nedeni tek kurşunla kalbin parçalanmasıdır. Giriş yarasında barut yanığı ve is yoktur; atış mesafesi üç metreden fazladır.',
          'Kurşunun girişi sol önden, hafif sağdan sola ve aşağı doğrudur; atış yapan, ölüye göre odanın batı yarısında durmuştur.',
          'Mide içeriği akşam yemeği ve rakıdır. Ölüm saati kesin olarak belirlenemez; 21.30 ile 22.30 arasıdır.'
        ]
      },
      {
        id: 'bt-silah1', grup: 'Olay yeri', tur: 'rapor', ad: 'Tabanca muayene tutanağı (1975)',
        alanlar: [['Tarih', '16 Haziran 1975'], ['Kurum', 'Bursa Emniyeti Kriminal Servisi'], ['Eşya', 'Kırıkkale 7,65 mm tabanca']],
        metin: [
          'Tabanca bir kurşun atmıştır; kovan ve mermi ölünün bedenindeki kurşunla uyumludur. Şarjörün alt yüzünde ve namlu gövdesinde Süleyman Aktan’ın parmak izleri bulunmuştur.',
          'Kabza ve tetik koruyucusunda okunabilir iz yoktur; yüzeyler “bulanık” kayda geçmiştir. Bu durumun sanığın silahı silmiş olmasından kaynaklanabileceği kanaati belirtilmiştir.'
        ]
      },
      {
        id: 'bt-fis', grup: 'Kayıtlar', tur: 'fis', ad: 'Silahçı fişi, 14 Haziran 1975',
        satirlar: [
          'CEMİL KIRAN — SİLAH TAMİR VE BAKIM — KAPALI ÇARŞI, BURSA',
          'Tarih: 14.6.1975 Cumartesi',
          'Müşteri: K. Taşkın. Kırıkkale 7,65 mm',
          'Temizlik, yağlama, yay değişimi: 35 TL',
          'Şarjör doldurulup takılı teslim edilmiştir.',
          'Teslim alan: S. Aktan, saat 17.10'
        ]
      },
      {
        id: 'bt-ajanda', grup: 'Evden', tur: 'el', ad: 'Kemal Taşkın’ın cep ajandası, Haziran 1975',
        satirlar: [
          { t: '12 Haziran Perşembe. Bankaya yazıyı verdim. Pazartesi 09.00 denetçi gelecek. Kimseye söylemedim.' },
          { t: '13 Cuma. Hanımın hâli tuhaf. Süleyman’la sert konuştuk; “yarın akşam gel, son sözümü söyleyeceğim” dedim.' },
          { t: '14 Cumartesi. Doğum günü. Akşam 21.30’da Süleyman. Ondan önce Sevim’le konuşmam gerek. Pazartesiden sonra herkes yerine oturur.' }
        ]
      },
      {
        id: 'bt-suleyman', grup: 'Sorgular', tur: 'sorgu', ad: 'Savunma tutanağı: Süleyman Aktan (1975)', kisi: 'Süleyman Aktan',
        satirlar: [
          { k: 'G', t: 'Tutanak 1975’te alınmış; Aktan 1987’de cezaevinde öldü.' },
          { k: 'C', id: 'bt-su1a', t: '21.30’da Kemal Bey’in çağrısıyla çalışma odasına girdim; 21.50’de bahçe kapısından çıktım. O zaman diriydi, bana “defol” dedi.' },
          { k: 'C', id: 'bt-su1b', t: 'Tabancayı silahçıdan 17.10’da ben aldım; 20.35’te Kemal Bey’in emriyle çekmeceye kendim koydum. Parmak izlerim bu yüzden.' },
          { k: 'C', id: 'bt-su1c', t: 'Cuma günü Kemal Bey bana, “Orhan’ın imzalı avans fişleri çıktı, pazartesi denetçi geliyor” demişti. Ben de 40.000 lira eksiltmiştim, bunu inkâr etmiyorum.' },
          { k: 'C', id: 'bt-su1d', t: 'Çıktıktan sonra bahçede Haydar’la tavla oynadım; patlama sesini orada, tavla masasında duydum.' }
        ]
      },
      {
        id: 'bt-sevim1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Sevim Taşkın (1991)', kisi: 'Sevim Taşkın',
        satirlar: [
          { k: 'C', id: 'bt-sv1a', t: 'O akşam Kemal’le yalnız konuşmadım. Onu son kez 21.00’de sofrada gördüm.' },
          { k: 'C', id: 'bt-sv1b', t: 'Başım ağrıdı, odama çıktım. Mehter başlayınca, ilk kös vuruşlarından sonra indim; kadehler kalkarken bahçedeydim.' },
          { k: 'C', id: 'bt-sv1c', t: 'Orhan ailemizin dostudur, başka bir şey değil.' },
          { k: 'C', id: 'bt-sv1d', t: 'Süleyman’ın kocamı tehdit ettiğini Han’da herkes biliyordu.' },
          { k: 'G', t: 'Eşarbının ucunu parmaklarına dolayıp çözüyor.' }
        ]
      },
      {
        id: 'bt-orhan1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Orhan Beyaz (1991)', kisi: 'Orhan Beyaz',
        satirlar: [
          { k: 'C', id: 'bt-or1a', t: 'Akşam boyunca bahçedeydim, tavla izledim. Saat ona doğru, kadeh kaldırmadan önce Mehter plağını koymak için salona geçtim.' },
          { k: 'C', id: 'bt-or1b', t: 'Plağı koyar koymaz bahçeye döndüm; kadeh kalkıncaya kadar masadaydım. Salonda bir dakika bile fazla kalmadım.' },
          { k: 'C', id: 'bt-or1c', t: 'Kemal’le aramızda para meselesi yoktu. Kooperatifin defterleri temizdir.' },
          { k: 'C', id: 'bt-or1d', t: 'Ölümü 22.20’de ben doğruladım; nabız yoktu. Saati 21.45–22.30 diye yazdım, çünkü hekim kesin saat veremez.' },
          { k: 'G', t: 'Gözlüğünü çıkarıp camını mendille siliyor.' }
        ]
      },
      {
        id: 'bt-zehra1', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Zehra Gül (1991)', kisi: 'Zehra Gül',
        satirlar: [
          { k: 'C', id: 'bt-zh1a', t: 'Saat 22.00’de mutfakta pastanın mumlarını yakmaya başladım; Doktor Bey salona geçerken “Mehter’i koyuyorum” dedi.' },
          { k: 'C', id: 'bt-zh1b', t: 'Mehter başlayınca, ilk kös vuruşlarında bir patlama duydum; kös’ün yayı koptu sandım. Süleyman Bey’in çıkışından “az sonra” dediysem, bu patlamayı kastetmiştim.' },
          { k: 'C', id: 'bt-zh1c', t: 'Çalışma odasına koridordan girilir; başka giriş yoktur. 21.50’den sonra o kapı hiç açılmadı, mutfaktan gözlerdim.' },
          { k: 'C', id: 'bt-zh1d', t: 'Hanım 21.15’te çalışma odasından ağlayarak çıktı; ben gördüm.' },
          { k: 'C', id: 'bt-zh1e', t: 'Pencerede doktor elini sallayınca mumları üfledik, pastayı Bey’e götürdüm. Kapıyı çaldım, cevap yoktu; açtım, Bey yerdeydi.' },
          { k: 'G', t: 'Parmaklarını önlüğünün cebine sokup çıkarıyor.' }
        ]
      },
      {
        id: 'bt-haydar1', grup: 'Sorgular', tur: 'sorgu', ad: 'İfade: Haydar Çelik (1991, Bursa’da alındı)', kisi: 'Haydar Çelik',
        satirlar: [
          { k: 'G', t: 'İfade yüksek sesle, soru yazılı tutularak alınmış; tanık sağ kulağından ağır işitiyor.' },
          { k: 'C', id: 'bt-hy1a', t: 'Süleyman Bey 21.50’de çalışma odasının cam kapısından çıktı, bana “bir el atalım” dedi; tavla masasına oturduk. Yüzü bembeyazdı.' },
          { k: 'C', id: 'bt-hy1b', t: 'Mehter başlayınca ilk kös vuruşlarıyla bir “pat” sesi geldi. Süleyman Bey o sırada elindeki pulu tahtaya koyuyordu, yanımdaydı.' },
          { k: 'C', id: 'bt-hy1c', t: 'Mehter bitti, kadehler kalktı; Doktor Bey masada yoktu. İki dakika sonra salon penceresinden el salladı, “geldim” der gibiydi. Saat 22.08’di.' },
          { k: 'C', id: 'bt-hy1d', t: 'Kulağım ağırdır ama kös’ü ben bile duyarım; mahkemede bana inanmadılar.' }
        ]
      },
      {
        id: 'bt-sira', grup: 'Kayıtlar', tur: 'bulmaca', tip: 'sirala', ad: 'Beş anlatı, tek gece',
        aciklama: 'Beş anlatıda saat yok; plak, pasta mumu, kadeh ve pencere var. Mehter plağı üç buçuk dakika sürer. Anlatıları yan yana koyup o gecenin olaylarını sıraya diz.',
        kartlar: [
          { id: 'a', t: 'Süleyman çalışma odasından çıkıp tavla masasına oturdu', alt: 'Süleyman’ın savunması' },
          { id: 'b', t: 'Zehra mutfakta pastanın mumlarını yakmaya başladı', alt: 'Zehra’nın anlatısı' },
          { id: 'c', t: 'Doktor “Mehter’i koyuyorum” deyip salona geçti', alt: 'Zehra ve Doktor’un anlatısı' },
          { id: 'd', t: 'Mehter başladı; ilk kös vuruşlarında tek bir patlama duyuldu', alt: 'Zehra ve Haydar’ın anlatısı' },
          { id: 'e', t: 'Sevim odasından inip bahçeye çıktı; kadehler kalktı', alt: 'Sevim ve Haydar’ın anlatısı' },
          { id: 'f', t: 'Doktor salon penceresinde el salladı', alt: 'Haydar ve Zehra’nın anlatısı' },
          { id: 'g', t: 'Zehra pastayla çalışma odasının kapısını çaldı, Kemal’i yerde buldu', alt: 'Zehra’nın anlatısı' }
        ],
        dogru: ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
        acar: ['bt-kroki'],
        basari: 'Sıra kuruldu. Patlama, Süleyman tavla masasındayken, Doktor ise salonda yalnızken duyulmuş; ondan sonra altı dakika boyunca doktoru kimse görmemiş. Salon çalışma odasıyla bitişik. Köşkün imar arşivindeki planı istendi.'
      },
      {
        id: 'bt-kroki', grup: 'Olay yeri', tur: 'rapor', ad: 'Taşkın Köşkü tadilat projesi (Belediye imar arşivi, 1968)', kilitli: true,
        alanlar: [['Tarih', '1968 projesi; 1991’de arşivden çıkarıldı'], ['Konu', 'Zemin kat: salon ve çalışma odası'], ['Kaynak', 'Bursa Belediyesi İmar Arşivi']],
        metin: [
          'Zemin katta salon (batı) ile çalışma odası (doğu) arasında, 1,10 metre genişliğinde çift kanatlı bir sürme kapı bulunmaktadır.',
          'Sürme kapı 1968 tadilatında duvar kâğıdıyla kaplanıp kullanım dışı bırakılmış; rayları ve kilidi yerinde bırakılmıştır. Kapı salon tarafından açılır.',
          'Salon tarafında sürme kapının hemen yanında pikap ve plak dolabı yer alır.'
        ]
      },
      {
        id: 'bt-sevim2', grup: 'Sorgular', tur: 'sorgu', ad: 'Sorgu: Sevim Taşkın (2)', kisi: 'Sevim Taşkın', kilitli: true,
        satirlar: [
          { k: 'C', id: 'bt-sv2a', t: 'Kemal 21.00’de beni çalışma odasına çağırdı: “Orhan’la ilişkini biliyorum, boşanıyoruz, vasiyeti de değiştireceğim.” Ağlayarak çıktım.' },
          { k: 'C', id: 'bt-sv2b', t: 'Bahçede Orhan’ın kulağına “Kemal biliyor” diye fısıldadım. Rengi attı.' },
          { k: 'C', id: 'bt-sv2c', t: 'İndiğimde Orhan salondan yeni gelmişti; mutfak lavabosunda uzun uzun ellerini yıkadı. Ellerinde ispirto kokusu vardı, mendili ıslaktı.' },
          { k: 'G', t: 'Sesi çok alçak; cümlelerin arasında uzun duraklıyor.' }
        ]
      },
      {
        id: 'bt-denetim', grup: 'Kayıtlar', tur: 'rapor', ad: 'Ziraat Bankası Bursa Şubesi yazısı, 12 Haziran 1975', kilitli: true,
        alanlar: [['Tarih', '12 Haziran 1975 Perşembe'], ['Konu', 'Bursa Koza Üreticileri Kooperatifi hesabının denetimi'], ['İmza', 'Kemal Taşkın (kooperatif başkanı)']],
        metin: [
          'Kooperatif başkanı Kemal Taşkın, hesabın 16 Haziran 1975 Pazartesi günü saat 09.00’da banka denetçisi tarafından incelenmesini yazılı istemiştir.',
          'Ek hesap hareketleri: Ocak–Mayıs 1975 arasında kooperatif veznedarı Orhan Beyaz imzasıyla, açıklamasız “avans” gerekçesiyle 310.000 TL çekilmiştir.',
          'Yazıya şube müdürünün “Başkan Bey’in ricasıyla ilgililere bildirilmemiştir” notu düşülmüştür.'
        ]
      },
      {
        id: 'bt-silah', grup: 'Olay yeri', tur: 'rapor', ad: 'Tabancanın yeniden incelenmesi (1991)', kilitli: true,
        alanlar: [['Tarih', '2 Temmuz 1991'], ['Kurum', 'Kriminal Polis Laboratuvarı, İstanbul'], ['Eşya', 'Kırıkkale 7,65 mm tabanca ve kovan']],
        metin: [
          'Kabza ve tetik koruyucusunda etil alkol kalıntısı ve ince pamuk lifleri bulunmuştur; yüzeyler bilinçli olarak silinmiştir. “Bulanık iz” yoktur, iz silinmiştir.',
          'Süleyman Aktan’ın parmak izleri yalnız şarjörün alt yüzünde ve namlu gövdesindedir; tabancanın ateşlenmesi için kavranması gereken kabzada hiç yoktur. Bu dağılım silahın taşınıp çekmeceye konmasıyla uyumludur, ateşleme ile uyumlu değildir.',
          'Kovanın düştüğü yer (batı duvarının dibi) ve atış açısı, tabancanın odanın batı duvarına çok yakın bir noktadan, ölüden yaklaşık üç buçuk metre öteden ateşlendiğini gösterir; bu nokta, batı duvarındaki sürme kapının eşiğidir.'
        ]
      }
    ],
    celiskiler: [
      { id: 'bt-c1', ifade: 'bt-or1b', kanit: 'bt-haydar1', satir: 'bt-hy1c', acar: ['bt-denetim'], sonuc: 'Orhan Beyaz plağı koyar koymaz bahçeye döndüğünü söylemişti; bahçıvan onu kadehler kalktığında masada görmemiş, salon penceresinde altı dakika sonra görmüş. Orhan’ın hesap yetkisi ve kooperatif kayıtları soruşturuldu.' },
      { id: 'bt-c2', ifade: 'bt-sv1a', kanit: 'bt-zehra1', satir: 'bt-zh1d', acar: ['bt-sevim2'], sonuc: 'Sevim Taşkın o akşam kocasıyla yalnız konuşmadığını söylemişti; hizmetçi onu 21.15’te çalışma odasından ağlayarak çıkarken görmüş. Sevim yeniden sorgulandı.' },
      { id: 'bt-c3', ifade: 'bt-zh1c', kanit: 'bt-kroki', satir: 'm0', acar: ['bt-silah'], sonuc: 'Zehra Gül çalışma odasına tek girişin koridordan olduğunu söylemişti; belediye planında salonla oda arasında sürme kapı var. Tabanca yeniden incelemeye gönderildi.' },
      { id: 'bt-c4', ifade: 'bt-or1c', kanit: 'bt-suleyman', satir: 'bt-su1c', acar: [], sonuc: 'Orhan Beyaz Kemal’le arasında para meselesi olmadığını söylemişti; Süleyman Aktan, 1975’te Kemal’in ona Orhan’ın imzalı avans fişlerini anlattığını söylemiş ve mahkeme bunu itham saymıştı.' }
    ],
    rapor: {
      katil: {
        soru: 'Kemal Taşkın’ı kim öldürdü?',
        secenekler: [
          { id: 'bt-sevim', t: 'Sevim Taşkın' }, { id: 'bt-orhan', t: 'Orhan Beyaz' }, { id: 'bt-zehra', t: 'Zehra Gül' },
          { id: 'bt-haydar', t: 'Haydar Çelik' }, { id: 'suleyman', t: 'Süleyman Aktan; 1975 hükmü doğruydu' }
        ],
        dogru: 'bt-orhan'
      },
      yontem: {
        soru: 'Nasıl?',
        secenekler: [
          { id: 'mehter', t: 'Mehter plağının kös sesleri altında, salondan sürme kapıya geçip ölenin kendi tabancasıyla ateş etti; silahı silip yere bıraktı.' },
          { id: 'kapi', t: 'Koridor kapısından girip ölenin tabancasıyla ateş etti; silahı silip Süleyman’ın üzerine yıkmak için ölünün yanına attı.' },
          { id: 'pencere', t: 'Bahçedeki cam kapıdan, başka bir silahla uzaktan ateş etti; Süleyman’ın tabancasını sonradan odaya bırakıp çıktı.' },
          { id: 'intihar', t: 'Ölenin kendi eliyle ateş ettiği bir intihardı; tabanca sonradan silinerek Süleyman’a ait gösterildi.' }
        ],
        dogru: 'mehter'
      },
      neden: {
        soru: 'Neden?',
        secenekler: [
          { id: 'zimmet', t: 'Kooperatif parasını zimmetine geçirmişti; ölen pazartesi sabahı denetçi getirtip her şeyi açığa çıkaracaktı.' },
          { id: 'ask', t: 'Karısıyla ilişkisini öğrenen ölen onu ortaklıktan ve çevreden dışlayacaktı; öfkesini bastıramadı.' },
          { id: 'ihanet', t: 'Firmanın parasını yıllardır eksiltiyordu; ölen onu pazartesi sabahı savcılığa verecekti.' },
          { id: 'vasiyet', t: 'Ölenin vasiyetine göre mal varlığının büyük kısmı vefalı bir çalışana kalacaktı; vasiyet değişmeden önce davrandı.' }
        ],
        dogru: 'zimmet'
      },
      kanit: {
        anahtar: ['bt-karar', 'bt-dilekce', 'bt-olay', 'bt-otopsi', 'bt-silah1', 'bt-fis', 'bt-ajanda', 'bt-suleyman', 'bt-sevim1', 'bt-orhan1', 'bt-zehra1', 'bt-haydar1', 'bt-kroki', 'bt-sevim2', 'bt-denetim', 'bt-silah'],
        agirlar: ['bt-kroki', 'bt-denetim', 'bt-silah', 'bt-sevim2', 'bt-haydar1', 'bt-zehra1', 'bt-suleyman'],
        agir: 3
      }
    },
    iz: {
      belge: 'bt-karar', satir: 'm4',
      bulundu: 'Ekler satırında Ek-5 ve Ek-7 var; Ek-6 yok. Dosyada Ek-5 ile Ek-7 yan yana, arada kurumuş bir karanfil yaprağı. Zimmet kartı panoya iliştirildi.',
      gomdurdu: 'Kimin işine yaradığı: Ek-6, kooperatifin banka ekleriydi; 1993’te özel hastane zincirini kuran hekimin işine yaradı. Sayfa mart 1993’te çıkarıldı.',
      kart: {
        baslik: 'Dosya zimmet kartı: 1991/0605',
        satirlar: [
          'Tarih      | İşlem | Teslim eden | Paraf',
          '05.06.1991 | giriş | H. Kalın    | -',
          '14.11.1991 | çıkış | H. Kalın    | M.Y.',
          '21.11.1991 | iade  | H. Kalın    | M.Y.',
          '16.03.1993 | çıkış | H. Kalın    | T.B.',
          '07.09.1993 | iade  | H. Kalın    | T.B.'
        ],
        not: 'Teslim eden sütunu yeşil mürekkeple, paraflar mavi tükenmez kalemle.'
      }
    },
    itiraf: [
      'Orhan Beyaz 1998’de, yetmiş üç yaşında öldü. Avukatı, vasiyetnamenin ekinde on yedi yıl önce yazılmış bir mektup buldu ve Nergis Aktan’a (69) götürdü. Nergis mektubu dosyanın üstüne bıraktı, uzun süre okumadı.',
      '“Kemal pazartesi sabahı denetçiyi getirtecekti, Sevim’in fısıltısıyla öğrendim. Hesaplarda 310.000 lira vardı; yarısını hastane için harcamıştım. Salondaki eski sürme kapıyı yıllar önce Kemal’le gizli görüşmelerimiz için kullanmıştık. Mehter başlayınca bu kapıdan girdim, çekmecedeki tabancayı aldım. Kös vuruşları arasında tek atış yaptım. Tabancayı ispirtolu pamukla sildim, ölüye yakın bıraktım. Süleyman’ın parmak izleri şarjördeydi, şarjörü silmeyi akıl edemedim, zaten gerek de kalmadı.',
      'Süleyman’ın mahkûm olduğunu duyduğumda ilk bir ay uyuyamadım; sonra uyudum. Nergis’den özür dilemeye cesaretim olmadı.”',
      'Sevim Taşkın (96) Moda’da bir bakım evinde; haberi, yanındaki hemşire okuyunca “biliyordum” dedi. Haydar Çelik 1994’te, Zehra Gül 2017’de öldü. Çekirge’deki köşk 1980’de yıkılmıştı.'
    ]
  });

  var AKS = K.aksam.filter(function (w) { return !/dogrula|kanitla|goren|kim gordu/.test(w); });
  var BT = {
    mehter: ['mehter', 'plak', 'pikap', 'kos ', 'kos vur', 'marsi', 'muzik', 'gramofon', 'toast', 'kadeh', 'pasta', 'mum', 'cal'],
    salon: ['salon', 'surme', 'duvar kagit', 'koridor', 'pencere', 'cam kapi', 'bahce kapi', 'kapidan', 'kapi', 'oda plani', 'kroki', 'tadilat'],
    silah: ['silah', 'tabanca', 'kirikkale', 'sarjor', 'kovan', 'patlama', 'ates', 'tetik', 'kabza', 'parmak izi', 'silahci', 'cemil', 'kursun', 'cekmece'],
    para: k(K.para, ['zimmet', 'kooperatif', 'denetim', 'denetci', 'banka', 'ziraat', 'avans', 'defter', '310', 'imza', 'veznedar']),
    kemal: ['kemal', 'taskin', 'maktul', 'kocan', 'kocaniz', 'patron', 'beyiniz', 'bey'],
    suleyman: ['suleyman', 'aktan', 'muhasebeci', 'mahkum', 'nergis'],
    orhan: ['orhan', 'beyaz', 'doktor', 'hekim'],
    sevim: ['sevim', 'hanim', 'esi ', 'karisi'],
    zehra: ['zehra', 'hizmetci', 'kalfa'],
    haydar: ['haydar', 'bahcivan', 'tavla'],
    ilis: ['iliski', 'sevgili', 'ask', 'bosan', 'gizli', 'aldatt'],
    vasiyet: ['vasiyet', 'miras', 'varis', 'mal varlig'],
    kosk: ['kosk', 'cekirge', 'bahce', 'davet', 'dogum gunu', 'misafir', 'davetli'],
    saat: ['olum saati', 'teyit', 'nabiz', 'otopsi', 'saat kac'],
    karar: ['mahkeme', 'karar', 'dava', 'hapis', '1975', 'ceza', 'yenilen'],
    ajanda: ['ajanda', 'not ', 'notlar']
  };
  var BT_AGIR = ['bt-kroki', 'bt-denetim', 'bt-silah', 'bt-sevim2'];
  var BT_KONU = 'o gece, Mehter plağı, salon ve sürme kapı, tabanca ve kovan, kooperatif parası, Süleyman Aktan, doğum günü yemeği, vasiyet';

  S.ornekEkle('bes-tanik', {
    _: [
      { baslik: 'O gece', sorular: ['Mehter plağını kim koydu?', 'Tabancayı çekmeceye kim koymuştu?', 'Süleyman Bey’in ne zaman çıktığını gördün mü?', 'Doğum günü yemeğinde kimler vardı?'] },
      { baslik: 'Köşk', sorular: [{ q: 'Salonla çalışma odası arasında bir geçit var mıydı?', gerek: { okundu: 'bt-olay' } }, { q: 'Kemal Bey’in ajandasında ne yazıyordu?', gerek: { okundu: 'bt-ajanda' } }, { q: 'Kooperatifin hesapları kimin elindeydi?', gerek: { okundu: 'bt-dilekce' } }] }
    ],
    'bt-sevim': [{ baslik: 'Sevim', sorular: ['Kocanızla aranız nasıldı?', 'Süleyman’dan neden şüphelendiniz?', 'Orhan Bey’le ilişkiniz nedir?'] }],
    'bt-orhan': [{ baslik: 'Orhan', sorular: ['Kooperatif veznedarı kimdi?', 'Ölüm saatini nasıl belirlediniz?', 'Salonda kaç dakika kaldınız?'] }],
    'bt-zehra': [{ baslik: 'Zehra', sorular: ['Çalışma odasına kim girdi çıktı?', 'Patlamayı ne zaman duydun?', 'Hanım ne zaman ağladı?'] }],
    'bt-haydar': [{ baslik: 'Haydar', sorular: ['Tavlayı kiminle oynuyordunuz?', 'Pat sesini nerede duydunuz?', 'Sürme kapıyı biliyor muydunuz?'] }]
  });

  S.ekle('bt-sevim', {
    ad: 'Sevim', konuAdlari: BT_KONU, agirlar: BT_AGIR,
    serbest: ['Sorunuzu duymadım, Kemal’i mi soruyorsunuz?', 'Bilmiyorum. [Gözlem: Eşarbını düzeltiyor.]'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Sevim Taşkın. Altmış bir yaşındayım, Moda’da oturuyorum. Kemal’le yirmi bir yıl evli kaldık.' },
      { id: 'aksam', k: k(AKS, ['odana', 'yukari cik', 'basin']), ifade: { id: 'bt-sv1b', t: 'Odama çıktım, Mehter başlayınca indim.' }, c: function (x) {
          if (x.goster('bt-zehra1') || x.celiski('bt-c2')) return 'Çalışma odasına girdim, evet; 21.00’de beni çağırdı. Sonra odama çıktım, ağladım. Mehter başlayınca indim, bahçedeki masaya oturdum. [Gözlem: Eşarbını gözlerine götürüyor.]';
          return 'Başım ağrıdı, odama çıktım. Mehter başlayınca, ilk kös vuruşlarından sonra indim; kadehler kalkarken bahçedeydim.';
        } },
      { id: 'dogrula', w: 1.4, k: ['dogrula', 'kim gordu', 'tanigin', 'kanitla', 'seni goren', 'sizi goren', 'tanik'], c: 'Zehra beni merdivende görmüştür. Bahçede de kadehler kalkarken yanımdakiler.' },
      { id: 'kemal', k: BT.kemal, ifade: { id: 'bt-sv1a', t: 'O akşam Kemal’le yalnız konuşmadım.' }, c: function (x) {
          if (x.goster('bt-sevim2') || x.celiski('bt-c2')) return 'Beni odasına çağırdı. “Biliyorum, boşanıyoruz, vasiyeti değiştireceğim” dedi. Sonra Süleyman’la konuşacaktı. Ben bunu hiç kimseye söylemedim.';
          return 'O akşam Kemal’le yalnız konuşmadım. Onu son kez 21.00’de sofrada gördüm.';
        } },
      { id: 'orhan', k: BT.orhan, ifade: { id: 'bt-sv1c', t: 'Orhan ailemizin dostudur, başka bir şey değil.' }, c: function (x) {
          if (x.goster('bt-sevim2') || x.celiski('bt-c2')) return 'İki yıldır sevgiliydik. Kemal öğrenmişti. Orhan’a bahçede söyledim, rengi attı. Sonra salona gitti.';
          return 'Orhan ailemizin dostudur, başka bir şey değil. Hekimimizdi, kooperatifte de Kemal’in sağ koluydu.';
        } },
      { id: 'ilis', k: BT.ilis, c: function (x) { return x.celiski('bt-c2') ? 'Evet. Utanç verici olduğunu bilirim. On altı yıl sustum.' : 'Böyle şeyler bana yakışmaz. Kemal’le yirmi bir yıl evli kaldık.'; } },
      { id: 'mehter', k: BT.mehter, c: function (x) { return x.goster('bt-sira') ? 'Mehter başladığında kös sesi bütün evi tuttu. Ses o kadar yüksekti ki odamda başka bir şey duymadım.' : 'Mehter plağı her doğum gününde çalınırdı, Kemal sevdiği için. Kadeh kaldırmadan önce.'; } },
      { id: 'silah', k: BT.silah, c: 'Tabancayı biliyordum, çekmecedeydi. Süleyman getirmiş, akşam Kemal bana “düzelttirdi” dedi.' },
      { id: 'suleyman', k: BT.suleyman, ifade: { id: 'bt-sv1d', t: 'Süleyman’ın kocamı tehdit ettiğini Han’da herkes biliyordu.' }, c: 'Süleyman eskiden iyi bir adamdı. Para eksiltince Kemal öfkelendi. Tehdit etti mi bilmem, bağırmışlardı.' },
      { id: 'para', k: BT.para, c: function (x) { return x.goster('bt-denetim') ? 'Banka yazısını bilmiyordum. Orhan kooperatifi yönetirdi, Kemal ona güvenirdi. Demek güvenmiyormuş. [Gözlem: Gözlerini kapıyor.]' : 'Kooperatifin işlerini bilmem, Kemal benden saklardı.'; } },
      { id: 'zehra', k: BT.zehra, c: 'Zehra iyi kadındır. O gece pasta için çok koşturdu, yorulmuştu.' },
      { id: 'haydar', k: BT.haydar, c: 'Haydar Usta yıllarca bahçeye baktı. Kulağı ağırdı, ama kös’ü duymayan olmaz.' },
      { id: 'vasiyet', k: BT.vasiyet, c: function (x) { return (x.goster('bt-sevim2') || x.celiski('bt-c2')) ? 'Kemal vasiyeti değiştirecekti, bana bir şey bırakmayacaktı. Bunu bilen biri için ölüm saati çok işe yarardı. Ama ben değildim.' : 'Vasiyet var mıydı, bilmem. Ben mal peşinde değildim.'; } },
      { id: 'kosk', k: BT.kosk, c: 'Doğum günü yemeği güzel gidiyordu. Hava sıcaktı, bahçede masa kurmuştuk. On iki kişiydik.' },
      { id: 'salon', k: BT.salon, c: function (x) { return x.goster('bt-kroki') ? 'O eski kapı... Kemal’le Orhan o kapıdan görüşürdü; ben pek umursamazdım. Duvar kâğıdı çekmişlerdi. [Gözlem: Başını eğiyor.]' : 'Salon ile çalışma odası ayrı odalardır. Koridordan geçilir.'; } },
      { id: 'karar', k: BT.karar, c: 'Mahkeme Süleyman’ı mahkûm etti. Ben dinlendim, gördüğümü söyledim; hepsi bu. On altı yıl sonra niye açılıyor, anlamıyorum.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('bt-silah') ? 'Silahı silen biri vardı. Süleyman bunu yapmazdı; o kendi izlerini şarjörde bıraktı. Başkası, kabzayı sildi.' : 'Süleyman, herkes öyle dedi. Ama bazen Orhan’a bakıyorum, rengi her seferinde atıyor.'; } },
      { id: 'katil', k: K.katil, c: function (x) { return x.celiski('bt-c2') ? 'Kocamı ben öldürmedim. Ama onu öldürten haberi ben verdim, bu yüzden on altı yıl sustum. [Gözlem: Eşarbı dizinde.]' : 'Ben mi? Kocamı yirmi bir yıl sevdim. [Gözlem: Eşarbını sıkıyor.]'; } }
    ],
    devam: { aksam: true, kemal: true, orhan: true, katil: 'Başka bir şey söylemeyeceğim.' },
    belge: {
      'bt-zehra1': '[Gözlem: Dördüncü satırı okuyor.] Zehra beni görmüş... Doğru.',
      'bt-ajanda': 'Kemal’in yazısı. Sevim’le konuşmam gerek, yazmış. Evet, konuştuk.',
      'bt-kroki': '[Gözlem: Planı uzun süre inceliyor.] Bu kapıyı unutmuştum.',
      'bt-sevim2': 'Bunu ben söyledim. Artık saklayacak bir şeyim kalmadı.',
      'bt-denetim': 'Orhan... Kemal ona güveniyordu.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  S.ekle('bt-orhan', {
    ad: 'Orhan', konuAdlari: BT_KONU, agirlar: BT_AGIR,
    serbest: ['Hekim sorusuz cevap vermez; net sorun.', 'Anlamadım. Tıbbi bir şey mi soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Orhan Beyaz. Altmış altı yaşındayım. Yıllarca Bursa’da hekimlik yaptım, şimdi Nişantaşı’nda muayenehanem var.' },
      { id: 'aksam', k: k(AKS, ['plak', 'salona']), ifade: { id: 'bt-or1b', t: 'Plağı koyar koymaz bahçeye döndüm.' }, c: function (x) {
          if (x.goster('bt-haydar1') || x.celiski('bt-c1')) return 'Birkaç dakika salonda kaldım. Plak iğnesi oturmadı, ayarladım. Bunu fazla önemsemedim. [Gözlem: Gözlüğünü çıkarıyor.]';
          return 'Plağı koyar koymaz bahçeye döndüm; kadeh kalkıncaya kadar masadaydım. Salonda bir dakika bile fazla kalmadım.';
        } },
      { id: 'dogrula', w: 1.4, k: ['dogrula', 'kim gordu', 'tanigin', 'kanitla', 'seni goren', 'sizi goren', 'tanik'], c: 'On iki davetli vardı, sofradaydım. Bahçede kim vardıysa beni görmüştür.' },
      { id: 'para', k: BT.para, ifade: { id: 'bt-or1c', t: 'Kemal’le aramızda para meselesi yoktu; kooperatif defterleri temizdir.' }, c: function (x) {
          if (x.goster('bt-denetim') || x.celiski('bt-c4')) return '[Gözlem: Boğazını temizliyor.] Avans çektim, evet. Hastane için. Kemal’in haberi yoktu sanıyordum. Ödeyecektim.';
          return 'Kemal’le aramızda para meselesi yoktu. Kooperatifin defterleri temizdir.';
        } },
      { id: 'saat', k: BT.saat, ifade: { id: 'bt-or1d', t: 'Ölümü 22.20’de doğruladım; saati 21.45–22.30 yazdım.' }, c: 'Ölümü 22.20’de doğruladım, nabız yoktu. Kapalı odada kan akışından saat kestirmek zordur; aralığı geniş tuttum.' },
      { id: 'mehter', k: BT.mehter, c: function (x) { return x.goster('bt-silah') ? 'Mehter benim seçimimdi, doğum günü armağanı gibi. Gürültü başkasının işine yaramış olabilir. [Gözlem: Mendilini ağzına götürüyor.]' : 'Mehter plağını Kemal sevdiği için benden isterdi. Pikap salondadır, hoparlör bahçeye bağlı.'; } },
      { id: 'salon', k: BT.salon, c: function (x) { return x.goster('bt-kroki') ? 'Eski sürme kapıyı biliyordum, evet. Kemal’le konuşmalarımız için eskiden kullanırdık. Duvar kâğıdı çekildikten sonra unuttum. [Gözlem: Gözlerini kaçırıyor.]' : 'Salon ile oda arasında geçit yok. Koridordan dolanılır.'; } },
      { id: 'silah', k: BT.silah, c: function (x) { return x.goster('bt-silah') ? 'Alkol ve pamuk... Hekim çantasında hep olur, ama pek çok kişide olur. [Gözlem: Çantasını arıyor gibi.]' : 'Kemal’in tabancasını çekmecede bilirdim. Süleyman’ın getirdiğini sonradan duydum.'; } },
      { id: 'kemal', k: BT.kemal, c: 'Kemal otuz yıllık dostumdu. Sert ama adildi. Doğum günü gecesi böyle bitti.' },
      { id: 'sevim', k: BT.sevim, c: function (x) { return x.goster('bt-sevim2') ? 'Sevim konuştu demek. Evet, yakınlığımız vardı. Kemal öğrenmişti. Hiçbir şeyi inkâr etmiyorum ama öldürmedim. [Gözlem: Gözlüğünü takıyor.]' : 'Sevim Hanım ailenin dostu. Hastam olurdu.'; } },
      { id: 'suleyman', k: BT.suleyman, c: function (x) { return x.goster('bt-suleyman') ? 'Süleyman böyle söylemiş. Kendini savunan her sanık başkasına iftira atar. Ben onu hiç sevmedim, zimmetçiydi.' : 'Süleyman Kemal’in muhasebecisiydi. Zimmet yaptığı kesindi, mahkeme ispat etti.'; } },
      { id: 'zehra', k: BT.zehra, c: 'Zehra çalışkandı. Mumları o yaktı, doğru.' },
      { id: 'haydar', k: BT.haydar, c: 'Haydar Usta tavla ustasıydı ama saat tutmazdı. Mahkeme haklı olarak ona itibar etmedi.' },
      { id: 'vasiyet', k: BT.vasiyet, c: 'Vasiyeti bilmem. Kemal bana hiç söylemedi.' },
      { id: 'kosk', k: BT.kosk, c: 'Doğum günü yemeği güzeldi. Bahçede tavla masası, uzun sofra, hoparlörden müzik.' },
      { id: 'karar', k: BT.karar, c: 'Mahkeme kararı ortada. Aktan mahkûm oldu, ölünce de dava kapandı. On altı yıl sonra bu girişim neden, anlamıyorum.' },
      { id: 'sence', k: K.sence, c: function (x) { return x.goster('bt-denetim') ? 'Kemal denetçi getirtiyordu; o yazıyı herkes göremezdi. Süleyman muhasebeci olarak bilebilirdi.' : 'Süleyman. Hâlâ öyle düşünüyorum.'; } },
      {
        id: 'katil', k: K.katil, c: function (x) {
          return itiraf(x, 3, [
            '[Gözlem: Gözlüğünü masaya bırakıyor.] Kemal pazartesi sabahı denetçi getirtecekti. Sevim bahçede fısıldadı. Ben iki yıldır o açığı kapatamıyordum.',
            'Plağı koymaya gittim. Sürme kapının duvar kâğıdını açıp girdim. Kemal sırtı bana dönük, masadaydı. Kös vuruşlarına denk getirdim, tek atış.',
            'Ispirtolu pamukla kabzayı sildim, kapıyı kapattım, duvar kâğıdını düzelttim. Süleyman’ın izleri şarjördeydi. Altı dakika sonra pencerede el sallıyordum.'
          ], 'Ben mi? Kemal’in dostuydum. [Gözlem: Gözlüğünü siliyor.]');
        }
      }
    ],
    devam: { aksam: true, para: true, silah: 'Başka diyecek bir şeyim yok.', katil: true },
    belge: {
      'bt-haydar1': 'Haydar Usta saat tutmazdı. Altı dakika demiş, ben iki dakika diyorum.',
      'bt-denetim': '[Gözlem: Kâğıdın altındaki imzaya bakıyor.] O imza benim.',
      'bt-kroki': '[Gözlem: Planı kendinden uzağa itiyor.] 1968 projesi. Kapı kapatılmıştı.',
      'bt-silah': 'Pamuk lifi... hastane pamuğu mu? Her hekimde olur.',
      'bt-sevim2': 'Sevim ne diyorsa. Kadın üzgündü.',
      'bt-suleyman': 'Süleyman’ın savunması. Kendini savunuyor.',
      _: 'Bununla ilgili bir şey bilmiyorum.'
    }
  });

  S.ekle('bt-zehra', {
    ad: 'Zehra', konuAdlari: BT_KONU,
    serbest: ['Ben ne bileyim efendim, ben mutfak insanıyım.', 'Anlamadım. Pastayı mı soruyorsunuz?'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Zehra Gül. Elli iki yaşındayım. Köşkte on yıl hizmetçilik yaptım, şimdi İstanbul’da bir apartmanda kat hizmetlisiyim.' },
      { id: 'aksam', k: k(AKS, ['mutfak', 'pasta']), ifade: { id: 'bt-zh1a', t: 'Saat 22.00’de mutfakta pastanın mumlarını yakmaya başladım.' }, c: 'Mutfaktaydım. Saat ona gelince pastanın mumlarını yakmaya başladım; Doktor Bey salona geçerken “Mehter’i koyuyorum” dedi, duydum. Pencerede el sallayınca mumları üfledik, pastayı Bey’e götürdüm. Kapıyı çaldım, açtım, Bey yerdeydi.' },
      { id: 'dogrula', w: 1.4, k: ['dogrula', 'kim gordu', 'tanigin', 'kanitla', 'seni goren', 'sizi goren', 'tanik'], c: 'Mutfakta ben, bir de komşudan gelen yardımcı vardı, Şükran Hanım. Ama o artık ölmüştür.' },
      { id: 'silah', k: BT.silah, ifade: { id: 'bt-zh1b', t: 'Mehter başlayınca ilk kös vuruşlarında bir patlama duydum.' }, c: 'Mehter başlayınca ilk kös vuruşlarında bir patlama duydum; kös’ün yayı koptu sandım. Süleyman Bey’in çıkışından “az sonra” dediysem, bu patlamayı kastetmiştim; mahkeme “hemen” anlamış.' },
      { id: 'salon', k: BT.salon, ifade: { id: 'bt-zh1c', t: 'Çalışma odasına koridordan girilir; başka giriş yok.' }, c: function (x) {
          if (x.goster('bt-kroki') || x.celiski('bt-c3')) return 'Salonla oda arasında eski bir kapı varmış, duvar kâğıdının altında. Ben bilmezdim. Hep koridoru gözledim. [Gözlem: Başını iki yana sallıyor.]';
          return 'Çalışma odasına koridordan girilir; başka giriş yoktur. 21.50’den sonra o kapı hiç açılmadı, mutfaktan gözlerdim.';
        } },
      { id: 'sevim', k: BT.sevim, ifade: { id: 'bt-zh1d', t: 'Hanım 21.15’te çalışma odasından ağlayarak çıktı.' }, c: 'Hanım 21.15’te çalışma odasından ağlayarak çıktı; ben gördüm. Odasına çıktı, kapıyı kapattı. Bir saat çıkmadı.' },
      { id: 'orhan', k: BT.orhan, c: function (x) { return x.goster('bt-haydar1') ? 'Doktor Bey salona gittiğinde “Mehter’i koyuyorum” dedi. Sonra mumları yaktım, onu görmedim. Pencerede el sallayana kadar.' : 'Doktor Bey ailenin dostuydu. Çok tatlı konuşurdu, bana hep “Zehra kızım” derdi.'; } },
      { id: 'kemal', k: BT.kemal, c: 'Kemal Bey sert adamdı ama adildi. Kocamı geçen ay işten çıkardı, sebebini söylemedi. Yine de kötü demem.' },
      { id: 'suleyman', k: BT.suleyman, c: function (x) { return x.goster('bt-sira') ? 'Süleyman Bey tavla masasındaydı, Haydar Usta yanındaydı. Yüzü kâğıt gibiydi. Silahı o sırada atamazdı; mutfak penceresinden masayı görüyordum.' : 'Süleyman Bey zimmet yapmıştı, duydum. Kahve götürdüm, kapıdan öfkeli ses geldi.'; } },
      { id: 'haydar', k: BT.haydar, c: 'Haydar Usta bahçeyi çok severdi. Kulağı ağırdı ama kös sesini duymamak mümkün değildi.' },
      { id: 'mehter', k: BT.mehter, c: 'Mehter plağı her doğum gününde çalardı. Bey sevdiği için. O gece sesi sonuna kadar açıktı, ev titredi.' },
      { id: 'para', k: BT.para, c: 'Para işlerini bilmem. Bey her şeyi odasında yapardı.' },
      { id: 'kosk', k: BT.kosk, c: 'On iki davetliydi. Yemek, rakı, meyve, pasta. Bahçe masası kuruldu, ben mutfaktan taşıdım.' },
      { id: 'sabah', k: K.sabah, c: 'Kapıyı çaldım, cevap vermedi. Açtım; yerdeydi, kan vardı. Çığlık attım, herkes koştu.' },
      { id: 'karar', k: BT.karar, c: 'Mahkemede “az sonra” dedim; hâkim “hemen” yazdı. Düzeltmeye cesaretim olmadı, hizmetçiydim.' },
      { id: 'vasiyet', k: BT.vasiyet, c: 'Vasiyet mi? Bey bana hiçbir şey bırakmazdı, ben de beklemezdim.' },
      { id: 'sence', k: K.sence, c: 'Ben ne bileyim. Mahkeme Süleyman Bey dedi; ama Süleyman Bey o sırada bahçede, tavla masasındaydı.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Ben tek bir sinek öldürmedim. [Gözlem: Önlüğünün ucunu sıkıyor.]' }
    ],
    devam: { aksam: true, silah: true, katil: 'Başka bir şey bilmiyorum.' },
    belge: {
      'bt-sira': '[Gözlem: Kartlara sırayla bakıyor.] Evet. Bu sıra doğru.',
      'bt-kroki': 'Bu eski kapıyı ben hiç görmedim.',
      'bt-haydar1': 'Haydar Usta doğru söylüyor. Doktor Bey’i pencerede ben de gördüm.',
      _: 'Okuma yazmam az, siz okuyun.'
    }
  });

  S.ekle('bt-haydar', {
    ad: 'Haydar', konuAdlari: BT_KONU,
    serbest: ['Ha? Ne dedin? Yüksek sesle söyle.', 'Kulağım ağır oğlum, tekrar et.'],
    konular: [
      { id: 'kim', k: K.kim, c: 'Haydar Çelik. Yetmiş yedi yaşındayım. Taşkın Köşkü’nün bahçesine otuz yıl baktım.' },
      { id: 'aksam', k: k(AKS, ['tavla', 'masa']), ifade: { id: 'bt-hy1a', t: 'Süleyman Bey 21.50’de çıktı, tavla masasına oturduk.' }, c: 'Süleyman Bey çalışma odasının cam kapısından 21.50’de çıktı. “Bir el atalım” dedi. Oturduk, zarı ben attım. Yüzü bembeyazdı.' },
      { id: 'dogrula', w: 1.4, k: ['dogrula', 'kim gordu', 'tanigin', 'kanitla', 'seni goren', 'sizi goren', 'tanik'], c: 'Masanın arkasında iki bey vardı, tavlayı izliyordu. Birinin adı Hamdi Bey’di. Onlar da gördü ama mahkemede çağırılmadılar.' },
      { id: 'silah', k: BT.silah, ifade: { id: 'bt-hy1b', t: 'Mehter başlayınca ilk kös vuruşlarıyla bir “pat” sesi geldi.' }, c: 'Mehter başlayınca ilk kös vuruşlarıyla bir “pat” sesi geldi. Süleyman Bey o sırada elindeki pulu tahtaya koyuyordu, yanımdaydı. Benim kulağım ağır, ama o sesi duydum.' },
      { id: 'orhan', k: BT.orhan, ifade: { id: 'bt-hy1c', t: 'Doktor Bey salon penceresinden 22.08’de el salladı.' }, c: function (x) {
          if (x.goster('bt-kroki')) return 'Doktor Bey o sürme kapının yanındaki dolaba plak koyardı. Kapıyı ben yağladım, Pazartesi boyacı gelecekti diye. Haziranın on ikisinde.';
          return 'Mehter bitti, kadehler kalktı; Doktor Bey masada yoktu. İki dakika sonra salon penceresinden el salladı. Saat 22.08’di.';
        } },
      { id: 'salon', k: BT.salon, c: function (x) { return x.goster('bt-kroki') ? 'Evet, o kapı. Kemal Bey Perşembe günü “rayları yağla” dedi; boyacı gelecekmiş. Ben yağladım. Kimseye söylemedim, soran olmadı.' : 'Salon bitişikti. Pencere bahçeye bakar, dışarıdan görünürdü.'; } },
      { id: 'suleyman', k: BT.suleyman, c: 'Süleyman Bey iyi bir adamdı. O gece masama geldiğinde elleri titriyordu. Bana “Kemal beni kovdu” dedi.' },
      { id: 'kemal', k: BT.kemal, c: 'Kemal Bey iyi patrondu, ama o akşam gergindi. Kimseyle konuşmadı.' },
      { id: 'sevim', k: BT.sevim, c: 'Hanım o akşam iki kere ağladı. Birinde odanın penceresinden gördüm. Neden bilmem.' },
      { id: 'zehra', k: BT.zehra, c: 'Zehra kızım iyi kadındır, pastayı o hazırlamıştı.' },
      { id: 'mehter', k: BT.mehter, c: 'Mehter plağını doktor koyardı. Her doğum gününde. Üç buçuk dakika sürer, ben sayardım.' },
      { id: 'karar', k: BT.karar, c: 'Mahkemede “saati ne biliyorsun” dediler. Ben saat tutmam, plakla bilirim dedim. Gülüştüler.' },
      { id: 'para', k: BT.para, c: 'Ben para işini bilmem. Maaşımı Süleyman Bey verirdi, hiç eksik olmadı.' },
      { id: 'kosk', k: BT.kosk, c: 'O gece on iki kişiydik. Masa bahçenin ortasındaydı. Tavla masası cam kapıya yakın köşedeydi.' },
      { id: 'sabah', k: K.sabah, c: 'Zehra’nın çığlığını duymadım, eşim söyledi. Sonra herkes odaya koştu.' },
      { id: 'vasiyet', k: BT.vasiyet, c: 'Mal mülk işini bilmem. Ben bahçeyle ilgilenirdim.' },
      { id: 'sence', k: K.sence, c: 'Süleyman Bey değil, o yanımdaydı. Kim olduğunu bilmem; ama Doktor Bey’in elinde hep çanta olurdu.' },
      { id: 'katil', k: K.katil, c: 'Ben mi? Ben otuz yıl bahçe suladım, cana kıymam. [Gözlem: Elini kulağına götürüp bağırıyor.]' }
    ],
    devam: { aksam: true, silah: true, orhan: true, katil: 'Ha? Dedim ya, ben yapmadım.' },
    belge: {
      'bt-kroki': '[Gözlem: Planı yakından inceliyor.] Bu kapı... Ben yağlamıştım.',
      'bt-sira': 'Hah, işte doğru. Mehter üç buçuk dakika.',
      _: 'Okuyamam oğlum, sen oku.'
    }
  });
})();
