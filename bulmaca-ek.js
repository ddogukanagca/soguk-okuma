/*
 * Bulmaca eki (B1): her bulmacaya sade bir açıklama ("Dosyadan"), kısa bir görev cümlesi ve kabul edilen
 * birden çok cevap bilgisi bindirir. Dava dosyalarına dokunmadan, bulmaca belgelerine kimliğine göre uygulanır
 * (oyun.js'ten ÖNCE yüklenir). "Bakılacak belgeler" bağlantı kutusu kaldırıldı: oyuncu neye bakacağını açıklamadan anlar.
 *
 * METIN[id] = [aciklama, ne, nasil?]   aciklama: "Dosyadan" bölümü; ne: görev cümlesi; nasil: yalnız tür varsayılanından farklıysa
 * YAPI[id] alanları (hepsi isteğe bağlı):
 *   uc       ['üst etiket', 'alt etiket']  sirala
 *   esit     [[kart-id, kart-id]]  sirala: yeri değişebilen kartlar;  dogruAlt: [[...]]  kabul edilen başka sıralar
 *   cevaplar ['...']  sezar: kabul edilen başka çözüm metinleri
 *   ara      ['aranan 1', ...] ya da { hedefId: 'aranan' }  isaretle: hedeflerin kısa adı (kontrol listesi)
 *   hedef    { hedefId: { yerler:[{paragraf, kelime}], ipucu:'...' } }  isaretle: ek kabul edilen yerler / yönlendirme
 *   kartAlt  { kartId: 'yeni alt yazı' }  sirala: kartın alt satırını değiştirir (örn. saati gizleyip belgeyi aratır)
 * Yeni dava yazarı aynı alanları doğrudan dava dosyasındaki bulmacaya da yazabilir (dosyadaki değer önceliklidir;
 * yalnız aciklama ek dosyadan ezilir).
 */
(function () {
  'use strict';
  var Y = {
    "ao-gorus": {"ara":["Kolon yüzünden aynayı görmeyen yer (1)","Kolon yüzünden aynayı görmeyen yer (2)"]},
    "bt-plan": {"ara":["Dingi nereye bağlı?","Platforma açılan kapak nerede?","Balık tokmağı dolabı nerede?"]},
    "bt-sirala": {"uc":["En erken","En geç"]},
    "bt-sira": {"uc":["En erken","En geç"]},
    "cy-dokum": {"ara":["Bandın yayına girdiği kesik (ilk “ÇIT”)","Bant sırasında oda sesinde eksik olan şey","Bandın bittiği kesik (ikinci “ÇIT”)"],"hedef":{"k1":{"yerler":[{"paragraf":1,"kelime":["ÇIT","211210"]}],"ipucu":"Doğru satırdasın, ama kesiğin kendisi başka bir sözcük. “ÇIT” yazan yere ya da kesiğin saatine dokun."},"k2":{"yerler":[{"paragraf":1,"kelime":["yok","tıkırtısı","şşş","gürültüsü"]},{"paragraf":2,"kelime":["aynı","ritim","gürültüsü"]}],"ipucu":"Bu satırda aradığın bir ayrıntı var ama bu sözcük değil. Bantta “oda sesi” nasıl bir ses? Canlı bölümde olan hangi ses burada yok?"},"k3":{"yerler":[{"paragraf":3,"kelime":["ÇIT","212420"]}],"ipucu":"Doğru satırdasın; kesiğin kendisine (“ÇIT” ya da saati) dokun."}}},
    "dy-imla": {"ara":["Eski imla izi taşıyan sözcük (1/3)","Eski imla izi taşıyan sözcük (2/3)","Eski imla izi taşıyan sözcük (3/3)"]},
    "ga-fark": {"ara":["Yüzde bir fark","Saçta bir fark","Küpede bir fark","Elde bir fark"]},
    "ga-sira": {"uc":["En erken","En geç"]},
    "hf-kartlar": {"uc":["İlk kart","Son kart"]},
    "ii-plan": {"ara":["Halıdaki suyun alınmış olabileceği yer"]},
    "ko-plan": {"ara":["Baca ağzına ulaşılabilen açıklık"]},
    "ka-fark": {"ara":["Yedide bir fark","Birde bir fark","Z’de bir fark"]},
    "ka-sirala": {"uc":["En erken","En geç"]},
    "kp-fark": {"ara":["Kadının boyu (levhaya göre)","Kaban kollarının boyu","Bileğinde bir şey"]},
    "kk-serit": {"uc":["Mektubun başı","Mektubun sonu"]},
    "mz-sira": {"uc":["En erken","En geç"]},
    "pd-sirala": {"uc":["En erken","En geç"]},
    "ri-sirala": {"uc":["Sayfa başı","Sayfa sonu"]},
    "ri-plan": {"ara":["Gölgenin ucu","Yedi gelin adımının bittiği yer"]},
    "st-sirala": {"uc":["En erken","En geç"]},
    "sp-seti": {"ara":["Cihazın ekranında bir yazı","Rafta açık duran bir şey","Piyano tuşlarının arasında bir şey"]},
    "mutfak": {"ara":["Havan ile ilgili bir iz","Lavabo kenarında bir şey","Çöpte bir şey"]},
    "ty-foto": {"ara":["Tarihte bir ayrıntı","İmzanın altında bir ayrıntı","Resmî senet düzeninde eksik bir şey"]},
    "ty-sirala": {"uc":["En eski (çözücü en az)","En yeni (çözücü en çok)"]},
    "te-sira": {"uc":["En erken","En geç"]},
    "ua-ozet": {"ara":["Bir ses: biri duymamış, biri duymuş","Biri gelip gitmiş; başka biri bir araç görmüş","Işık ve kulübe: kim içeride kim dışarıda","Ahmet’in ayrılış saati ve kulübede görülmesi","Motor sesi ve motosikletin yeri"],"hedef":{"h-duymadim":{"yerler":[{"paragraf":0,"kelime":["duymadım"]},{"paragraf":2,"kelime":["silah","sesi","geldi"]}]},"h-donmedim":{"yerler":[{"paragraf":1,"kelime":["dönmedim"]},{"paragraf":2,"kelime":["araba","inen","aşağı","yoldan"]}]},"h-isik":{"yerler":[{"paragraf":2,"kelime":["ışık","yoktu"]},{"paragraf":0,"kelime":["çekildim","çıkmadım","kulübeme"]}]},"h-yedide":{"yerler":[{"paragraf":3,"kelime":["yedide","Altınoluka"]},{"paragraf":1,"kelime":["stajyer","vardı"]}]},"h-motor":{"yerler":[{"paragraf":2,"kelime":["motor"]},{"paragraf":3,"kelime":["Motosikleti","bıraktım"]}]}}},
    "ua-kroki": {"ara":["Yarım bırakılmış, yakılmak istenmiş bir iş","İki kişilik bir sofra","Olması gereken yerde olmayan bir şey"]},
    "vy-sira": {"uc":["En erken","En geç"]},
    "yt-saatfoto": {"ara":["Kurma kolunda bir ayrıntı","Camdaki çatlakta bir ayrıntı"]},
    "ys-fark": {"ara":["Bir şahın yeri","Diyagramdaki karenin tahtadaki hâli"]},
    "a1-sirala": {"uc":["En erken","En geç"]},
    "a2-yirtik": {"uc":["Sayfa başı","Sayfa sonu"]},
    "a2-zaman": {"uc":["En erken","En geç"]},
    "b3-sirala": {"uc":["En erken","En geç"]},
    "b4-resim": {"ara":["Resmin altındaki yazı","Köşedeki imza","Köşedeki tarih"]},
    "b5-metin": {"ara":["Nur’un ofisten ayrılış saati","Ölümün başlangıç saati"],"hedef":{"h1":{"ipucu":"Bu saat öteki kayıtlarla tutuyor olabilir. Nur’un ofisten ayrılışı bariyer ve kayıt dosyasıyla karşılaştırıldığında hangi saat tutmuyor?"},"h2":{"ipucu":"Bu saat tutuyor olabilir. İlk tutanağın ölüm zamanı adli tıp raporuyla hangi saatte ayrışıyor?"}}},
    "b5-sirala": {"uc":["En erken","En geç"]},
    "b7-sirala": {"uc":["En eski","En yeni"]},
    "b9-sirala": {"uc":["En erken","En geç"]},
    "b12-sirala": {"uc":["En erken","En geç"]},
    "b12-plan": {"ara":["Kuyunun üst ağzı (arka avlu)","Kuyunun ara ağzı (arşiv deposu)","Kuyunun alt ağzı (kazan dairesi)"]},
    "b13-murekkep-b": {"ara":["Saat yazılı satır","Paraf","Yazının sahibinin adı"]},
    "b14-sirala": {"uc":["İlk verilen","Son verilen"]}
  };
  var METIN = {
    "af-eslestir": ["Mektubun dört satırı, gazetedeki vefat ilanlarından birinde geçen ayrıntıyla örtüşüyor. Mektup satırlarını ilanlarla karşılaştır.","Her mektup satırını, ayrıntısının geçtiği ilanla eşleştir. İlanlardan ikisi fazla."],
    "af-sezar": ["Aziz Aksoy’un kasa defterinin son sayfasında 13 Şubat tarihli şifreli bir satır var. Satırın başında “anahtar: dükkânın adı” yazıyor. Dükkân Aksoy Büro Makineleri; anahtar, adın ilk sözcüğü.","Anahtarı yaz; şifreli satır çözülür. Okuduğunu deftere yaz."],
    "a1-tarama": ["Telefonun yanındaki bloknotun üst yaprağı koparılmış. Alttaki sayfada kalem baskısı kalmış."],
    "a1-sirala": ["Bakkal kamerası, telefon dökümü ve POS fişi 14 Ocak akşamını ayrı ayrı kaydetmiş. Üçünü birleştirip akşamı baştan sona kur.","7 olayı 14 Ocak akşamından ertesi sabaha, en erkenden en geçe diz. Saat ve kaynak kartta yazılı."],
    "a2-yirtik": ["İtfaiye arşivinde 1994 raporunun yanık bir nüshası bulundu. Altı parça karışmış; her parçanın alt satırında sayfadaki konumu yazılı.","Altı parçayı sayfanın üstünden altına doğru okunacak sıraya diz."],
    "a2-zaman": ["Sözleşme taslağı, bekçinin kontrol cihazı, itfaiye kaydı ve tapu defteri aynı olayın ayrı parçalarını tutuyor. Kimi kartların saatini, altında adı yazılı kayıttan bulman gerekiyor.","7 olayı tek bir takvimde, en erkenden en geçe diz."],
    "b3-eslestir": ["Okuyucu günlüğünde kişi adı yok, yalnız kart numarası var. Kart dağıtım defterinde her numaranın veriliş yılı, birimi ve türü yazılı.","Beş kart numarasını sahibiyle eşleştir. Sağdaki kişilerden biri fazla."],
    "b3-sirala": ["Okuyucu günlüğü, bariyer kaydı, kamera bakım defteri ve olay tutanağı 17 Şubat gecesini ayrı ayrı kaydetmiş. Kimi kartların saatini, altında adı yazılı kayıttan bulman gerekiyor.","8 olayı 17 Şubat akşamından 18 Şubat sabahına, en erkenden en geçe diz."],
    "b4-resim": ["Delil kutusundaki pastel resmin tutanak fotoğrafı: yedi yaşında bir çocuk kırmızı karanfiller çizmiş. Altında çocuk yazısıyla küçük yazılar var. Defterin anahtarı bunlardan biri.","Büyüteçle resmi gez ve çocuk yazısıyla yazılmış 3 küçük ayrıntıyı bul.","Üçü de gerekli. Ayrıntının üstüne dokun. Boş dokunuş küçük bir hak götürür; çok yakınsan yalnız uyarılırsın."],
    "b4-sifre": ["Haldun Sezer’in cep defterinin son sayfası şifreli. Şifre bir anahtar sözcükle çalışıyor; sözcüğü pastel resimdeki yazılardan bul.","Anahtarı yaz; defterin son sayfası çözülür. Okuduğunu deftere yaz."],
    "b5-metin": ["İlk gözaltı tutanağındaki iki saat öteki kayıtlarla uyuşmuyor. Tutanağı bariyer kaydı, kayıt dosyası ve adli tıp raporuyla karşılaştır.","Tutanağın ilk paragrafında, öteki kayıtlara uymayan iki saati işaretle.","Saate dokun. Yanlış saat küçük bir hak götürür; doğru paragraftayken yanlış saate dokunursan yalnız uyarılırsın."],
    "b5-sirala": ["Telefon dökümü, bariyer kaydı, toplantı tutanağı, kasa günlüğü ve olay tutanağı 24 Mart gününü ayrı ayrı kaydetmiş. Kimi kartların saatini, altında adı yazılı kayıttan bulman gerekiyor.","10 olayı 24 Mart günü, en erkenden en geçe diz."],
    "b6-eslestir": ["Nur’un telefonu görüşmeleri otomatik kaydeder. Ekim 2025’ten kalan altı kayıt parçasının süresi saniye cinsinden; operatör dökümünde aynı aramalar dakika ve saniye olarak yazılı.","Her kayıt parçasını, süresi aynı olan aramayla eşleştir. Dökümde bir satır fazla.","Önce saniyeyi dakika ve saniyeye çevir (94 sn = 1 dk 34 sn)."],
    "b7-sirala": ["Personel Dairesi, Kom. Tahsin Bal’ın sicil sayfalarını karışık göndermiş. Her sayfanın üst köşesinde olay ya da dosya ve tarih yazılı.","9 sicil sayfasını olay tarihine göre, en eskiden en yeniye diz."],
    "b8-eslestir": ["Kartlardaki baş harfler, dosyaları arşivden çıkaran polise ve teslim eden arşiv memuruna ait paraflar. Yalnız baş harfe değil tarihe de bak: kişi o yılda görevde miydi?","Beş parafı sahibiyle eşleştir. Sağdaki kişilerden ikisi fazla.","Kimin hangi yıllarda görevde olduğu personel tablosunda yazılı."],
    "b8-izgara": ["Üç gömücü, dosyaları arşivden farklı yollarla çıkarmış. Her birinin hangi yolu kullandığını ifadelerden ve kayıtlardan çıkar.","Her gömücü için dosyayı çıkardığı yolu bul; bir yol hiç kullanılmamış. Doğru yolu ✓ yap.","Aşağıdaki ipuçlarından başla; elediklerini ✗ ile işaretle. Eksik ya da fazla ✓ ile denersen hak gitmez."],
    "b9-sirala": ["Ziyaretçi defteri, kamera, vardiya günlüğü ve olay tutanağı 2 Mayıs gününü parça parça anlatıyor. Kimi kartların saatini, altında adı yazılı kayıttan bulman gerekiyor. Sıra, çayın hangi saatler arasında içildiğini gösterecek.","10 olayı 2 Mayıs sabahından akşamına, en erkenden en geçe diz."],
    "b10-eslestir": ["Dosyadaki yazılı belgeleri hangi daktilonun yazdığını bul. Her makinenin bir harf kusuru vardır ve yazdığı her satırda çıkar; hangi harf olduğunu laboratuvar raporu söylüyor.","Yedi belgeyi, yazan daktiloyla (A, B, C, D) eşleştir.","Bir makine birden çok belge yazmış olabilir."],
    "b11-tarama": ["Karbon kâğıdıyla çıkan üçüncü nüsha otuz iki yılda neredeyse silinmiş; yalnız daktilonun bastırma izi kalmış."],
    "b11-eslestir": ["Bal, birimdeki herkese kendi usulüyle baş harf takmış: “efendi” dediğine E., “usta” dediğine U. Defterdeki satırların bağlamından kimin kim olduğunu çıkar.","Beş kısaltmayı kişilerle eşleştir. Sağdaki kişilerden ikisi fazla.","Satırın bağlamına bak: çayı kim koyuyor, mührü kim yokluyor, rafın başında kim duruyor?"],
    "b12-sirala": ["Giriş defteri, bakım kaydı, hastane kaydı ve olay yeri tutanağı Cuma gününü ve gecesini parça parça anlatıyor. Kimi kartların saatini, altında adı yazılı kayıttan bulman gerekiyor. Sıra, Bal’ın o gece nerede olabileceğini gösterecek.","9 olayı Cuma gününden gece yarısına, en erkenden en geçe diz."],
    "b12-plan": ["Teknik Büro’nun 1996 kesiti. Yük asansörü kuyusu binanın üç seviyesini birleştiriyordu: arka avluda bir kapak, arşiv deposunda bir kapı, kazan dairesinde bir kapı.","Kuyunun üç ağzını işaretle: arka avluda, arşiv deposunda ve kazan dairesinde."],
    "b13-eslestir": ["Notlarda “ğ” yerine “g” basılmış, daktilo satırlarında “a” harfleri hafif yukarıda. Hangi makinenin bunu yaptığını daktilo raporundan öğren. Ölçüt harf kusurudur; imza ya da kâğıt değil.","Beş yazıyı, yazan daktiloyla (A–D) eşleştir.","Bir makine birden çok yazıya düşebilir."],
    "b13-murekkep-b": ["Kartın laboratuvar fotoğrafı. Altı satır eski, bir satır yeni mürekkeple yazılmış. Yeni satırı üç ayrıntısından tanırsın.","Yeni mürekkeple yazılmış satırın 3 ayrıntısını bul: saat, paraf ve yazının sahibi.","Üçü de gerekli. Ayrıntının üstüne dokun. Boş dokunuş küçük bir hak götürür; çok yakınsan yalnız uyarılırsın."],
    "b14-sirala": ["Hayri’nin defterinin sayfaları karışık gelmiş. Her sayfanın köşesinde dosya ve tarih yazılı. Sıra bozulmadan okunursa taslak sayfalar da dosyaya girecek.","6 dosyayı, Hayri’nin deftere yazdığı veriliş sırasına, ilk verilenden başlayarak diz."],
    "b14-sezar": ["Hayri’nin defterinin son satırının kenarında yeşil mürekkeple şifreli bir satır var. Anahtar bir kadının adı: evde asılı iki fotoğraftaki, nüfus kaydında anne olarak yazılı kadın.","Anahtarı yaz; satır çözülür. Okuduğunu deftere yaz."],
    "b15-izgara": ["Hayri Kalın, vakalarda kayıtlarla mazeret kurmuş. “Taklit” yalnız Hayri’nin yapmadığı olaya, “henüz yok” yalnız bu geceye ait. Tarihlere, günlere ve kayıtlara bak.","Her vaka için Hayri’nin kurduğu mazeretin türünü bul. Doğru olanı ✓ yap.","İpuçlarından başla; elediklerini ✗ ile işaretle. Eksik ya da fazla ✓ ile denersen hak gitmez."],
    "b15-sezar": ["Birimin panosunun arkalığından çıkan zarfın üstünde, Hayri Kalın’ın yeşil mürekkeple yazdığı şifreli bir satır var. Anahtar, Nazmi’nin mektubunun kenarındaki kuralın ilk sözcüğü.","Anahtarı yaz; zarftaki satır çözülür. Okuduğunu yaz."],
    "ao-gorus": ["Tiyatro salonunun planı: sahnede altı aynalı bir dekor, ortada bir kolon var. İfadelere göre gölge sol arka aynadan kaçmış. Çizgiler, koltuklardan o aynaya çekilmiş bakış hatlarıdır.","Sol arka aynayı kolon yüzünden göremeyen iki koltuğu seç."],
    "ao-dolap": ["Fikret’in kulis dolabının kilidine şifreli bir şerit yapıştırılmış. Peri Hanım, Fikret’in notlarını afişindeki son vurgunun sözcüğüyle (“kanatlarıyla” sözcüğünün kökü) şifrelediğini söylüyor.","Anahtarı yaz; şerit çözülür. Okuduğunu deftere yaz."],
    "bt-sira": ["Beş anlatıda saat yok; plak, pasta mumu, kadeh ve pencere var. Mehter plağı üç buçuk dakika sürer. Anlatıları yan yana koyup olayları sıraya diz.","7 olayı gecenin gerçek sırasına, en erkenden en geçe diz.","Kartlarda saat yok: plağın dönüşü, mumun erimesi gibi ayrıntılardan sırayı kur. Kartı ▲ ▼ ile taşı; “Sırayı dene” kaç kartın yerinde olduğunu söyler, yanlış denemede 1 hak gider."],
    "bt-plan": ["Teknik inceleme tutanağı üç yeri ayrıca anıyor: dingi bağlı, platforma açılan kapak ve balık tokmağının dolabı. Aşağıda Gümüş Dalga’nın iki katlı planı var.","Tutanağı oku ve bu üç yeri planda işaretle."],
    "bt-sirala": ["Pazar gecesine ait altı olayın saatleri tarifede, ifadelerde ve olay tutanağında dağınık duruyor. Parçaları birleştir.","6 olayı pazar gecesi gerçekleştikleri sıraya, en erkenden en geçe diz."],
    "cy-dokum": ["Yayın, kontrol odasında bir banda daha kaydedilmiş. Canlı bölümlerde stüdyonun oda sesi (saat tıkırtısı, ayak sesi, uğultu) vardır; bantta ise oda sesi tek kez kaydedilmiş ve hiç değişmeden akar. Dökümde “ÇIT” yazan yerler kesiği gösterir.","Dökümde 3 şeyi işaretle: bandın yayına girdiği kesik, bant akarken oda sesinde eksik olan şey ve bandın bittiği kesik.","Satırlar 21.11’den 21.24’e sıralı. Kesikleri “ÇIT” yazan yerden, oda sesindeki farkı “Oda sesi:” notundan bul; ilgili sözcüğe dokun. Yanlış sözcük küçük bir hak götürür; doğru satırdaysan yalnız uyarılırsın."],
    "dy-imla": ["Duvardaki yazıyı, çırağın ücret dilekçesini ve şüphelilerin yazılarını karşılaştır. Yazıdaki bazı sözcükler, çocukluğunda eski harfle okuyup yazmış bir kuşağın imlasını taşıyor. Nazım Boray’ın cep defteri de aynı kuşağın yazısıyla dolu.","Duvardaki yazının ilk paragrafında, eski imlayla yazılmış 3 sözcüğü işaretle.","Çırağın dilekçesiyle kantarcının notu aynı sözcükleri bugünkü imlayla yazıyor; yazıda onlardan ayrılan sözcüklere dokun."],
    "en-es": ["Adli Tıp uzmanı bulguları sıralamış ama yorumlarını ayrı kâğıda yazmış; kâğıtlar karışmış. Kayıt listesi ile otopsi arasındaki farkı yakala.","Dört otopsi bulgusunu, söylediği şeyi anlatan yorumla eşleştir. Yorumlardan biri fazla."],
    "ga-fark": ["Solda Leman Sarıoğlu’nun 1977 düğün fotoğrafı, sağda Orhan Tezcan’ın 21 Nisan’da Cihangir’de çektiği takip fotoğrafı var. Aynı kadın mı? Sağlık karnesine ve takip defterindeki tarife de bak.","Sağdaki fotoğrafta, soldakinden farklı yerlerden en az 3’ünü işaretle (4 fark var)."],
    "gl-sira": ["Ev halkı gaz sayacını okuyup rakamı yazmış ama saati yazmamış. Hangi okumanın hangi saatte yapıldığını ifadelerdeki, defterdeki ve tutanaktaki saatlerden çıkar.","Beş sayaç okumasını, yapıldıkları saatle eşleştir. Saatlerden biri fazla.","Sayaç geri gitmez: küçük okuma önce, büyük okuma sonra yapılmıştır."],
    "ga-sira": ["1992’de dosyayı yürüten memur sabahın olaylarını kartlara yazmış ama saatleri yazmamış. Saatleri kapı defterinden, bayi defterinden ve ifadelerden bul.","9 olayı o sabahın sırasına, en erkenden en geçe diz."],
    "hf-kartlar": ["Kart kutusundaki kartlar karışmış, numaraları silinmiş. Ama Haluk her yeni kartın başına bir önceki kartın son cümlesini “Önceki:” diye kopyalamış. Sıra tamamlanınca zincirin bir halkasına dikkat et.","Haluk’un 8 kartını, yazdığı sıraya göre diz: ilk kart en üstte olsun.","Her kartın başındaki “Önceki:” satırı, bir önceki kartın son cümlesidir; zinciri bu cümlelerle kur."],
    "hf-pad": ["Süha Karabulut’un çalışma masasında, üst yaprağı koparılmış bir bloknot vardı. Koparılan yaprağın bastırma izi alttaki sayfada kalmış. Süha’nın en son yazdığını oku."],
    "ik-es": ["Yazı servisi dört yazı örneğini incelemiş ama yazanları söylememiş. Kimin hangi eli kullandığı ifadelerde, Aziz Ocak’ın kuyumcu rakamları atölye kayıtlarında geçiyor.","Dört yazı örneğini, yazanla eşleştir. Biri iki örneğin sahibi; sağdaki kişilerden biri hiçbirine ait değil."],
    "ii-plan": ["Yalının zemin kat planı. Kom. Erol evdeki bütün su kaynaklarını ve yanlarında ne bulunduğunu not etmiş. Laboratuvar, halıdaki suyun ne olduğunu söylüyor.","Halıdaki suyun alınmış olabileceği yeri planda işaretle."],
    "ko-plan": ["Teknik Büro’nun ışıklık kesiti. Sobanın dış baca ağzı ikinci kat tavan hizasında, ışıklığın batı duvarında. Pencereden uzanan biri kol boyundan fazlasına yetişemez; ölçek çizginin üstünde.","Baca ağzına pencereden uzanarak ulaşılabilecek açıklığı kesitte işaretle."],
    "ka-fark": ["Uludağ PTT iki telgrafın kayıt nüshasını saklamış; ikisi de “Nâzım Erdem” imzalı. Soldaki cuma günü Nâzım’ın bastonla gelip yazdığı, sağdaki pazar günkü. Aynı el mi yazmış?","Sağdaki telgrafta, soldakinden farklı 3 yeri işaretle.","Harflerin ve rakamların biçimine bak: 7, Z ve 1. Boş dokunuş küçük bir hak götürür; çok yakınsan yalnız uyarılırsın."],
    "ka-sirala": ["Pazar günü olanlar Mazhar’ın defterinde, kayak defterinde, PTT kaydında ve Emniyet kaydında ayrı ayrı yazılı. Kimi kartların saatini, altında adı yazılı kayıttan bulman gerekiyor.","8 olayı 27 Ocak günü, en erkenden en geçe diz."],
    "kp-fark": ["Nuri Tan’ın iki fotoğrafı aynı kapıdan, aynı açıdan çekilmiş: 2 Haziran akşamı ve 5 Haziran sabahı. İkisinde de kırmızı kaban var. Kapının üstündeki numara levhası yerinden oynamaz; onu cetvel gibi kullan.","Sağdaki karede, soldakinde olmayan 3 şeyi işaretle."],
    "kk-serit": ["Tandırda yarı yanmış bir kâğıt bulundu; okul defteri sayfasından şeritler hâlinde yırtılmış. Her şerit bir mektup satırı.","Şeritleri mektup olarak okunacak sıraya diz: ilk satır bir hitapla başlar, son satır imzayla biter."],
    "mz-sira": ["Bekçi defteri binadaki, matbaa defteri Topkapı’daki olayları yazıyor. İki defterin saatlerini tek bir akşamda birleştir. Doğru sıra, o gece kimin ifadesine bakılacağını gösterecek.","7 olayı o akşamın gerçek sırasına, en erkenden en geçe diz."],
    "md-masa": ["Masa yuvarlak, beş sandalye; Nevra Hanım aynanın önünde. Sağındaki sandalyenin öbür komşusu “karşı sağ”, solundakinin öbür komşusu “karşı sol”; ikisi yan yana. 1993’te kimse oturma planı çıkarmamış.","Dört kişinin masadaki yerini bul. Doğru yeri ✓ yap.","İpuçları ifadelerde ve olay yeri kaydında. Elediklerini ✗ ile işaretle; her satırda tek ✓ olmalı. Eksik ya da fazla ✓ ile denersen hak gitmez."],
    "md-isaret": ["Ufuk Ersoy’un ceketinin astarından çıkan kartta açık harflerle yalnız “L.A.” yazıyor; gerisi şifreli. Ufuk, kartları bir anahtar sözcükle şifrelediğini söylüyor.","Anahtarı yaz; kart çözülür. Okuduğunu deftere yaz."],
    "pd-sirala": ["Pazartesi akşamından salı sabahına kadar olanlar. Olay yeri tutanağında hamurun bulunduğunda hangi evrede olduğu yazıyor; kuruma çizelgesi her evrenin dökülmeden ne kadar sonra geldiğini söylüyor. Telefon dökümü ve ifadelerle birleştir.","6 olayı gerçekleştikleri sıraya, en erkenden en geçe diz."],
    "ri-sirala": ["Avlu mangalının külünde yarı yanmış beş kâğıt şeridi bulundu (Ek-3): kâhyanın cep defterinden yırtılan son sayfa.","Şeritleri sayfanın başından sonuna doğru okunacak sıraya diz."],
    "ri-plan": ["Mani, gölgenin ucundan güneye yedi “gelin adımı” der. Plan avlunun: mühür taşından güneye her 50 cm’de bir taş sırası var. Yırtık sayfayı ve kâhyanın defterini birlikte oku.","Önce gölgenin ucunu (mühür taşı), sonra yedi gelin adımının bittiği yeri planda işaretle."],
    "st-sirala": ["Cuma akşamından cumartesi sabahına meydanda duyulan sesler. Kule alaturka çalıyor: Şükrü’nün defterinde vuruşların akşam ezanına göre nasıl sayıldığı yazıyor; vakit cetveli ezanı günlük saate çeviriyor.","7 sesi o gecenin gerçek sırasına, en erkenden en geçe diz.","Kule saatini önce günlük saate çevir. Kartı ▲ ▼ ile taşı; yanlış denemede 1 hak gider."],
    "sp-seti": ["Olay yeri fotoğrafçısının çalışma odasındaki rafı çektiği kare. Hacer Hanım, Selim Bey’in müzik setini hiç açmadığını söylüyor.","Büyüteçle müzik setine ve çevresine bak; bu sözü çürüten ya da doğrulayan ayrıntılardan en az 2’sini bul (3 tane var)."],
    "sm-mektup1": ["“Sfenks” adresli birinci zarftaki satır şifreli. Sfenks, bulmacalarında harfleri hep aynı sayıda kaydırır; bu sayı yaşadığı dairenin kapı numarasıdır.","Çarkı Sfenks’in daire numarasına getir ve okunan satırı yaz.","Daire numarası olay yeri tutanağında. Kaydırıcıyı ya da ◀ ▶ düğmelerini kullan; alttaki satır anlamlı Türkçe olunca doğru sayıdasın."],
    "sm-mektup2": ["İkinci zarftaki satır şifreli. Her harf, anahtar sözcüğün sıradaki harfi kadar kaydırılmış. Anahtar, birinci mektubun çözümünde yazıyor.","Anahtarı yaz; ikinci zarftaki satır çözülür. Okuduğunu yaz."],
    "sm-mektup3": ["Üçüncü zarftaki uzun satır da şifreli. Anahtar, ikinci mektubun çözümünde tarif edilen takma ad.","Anahtarı yaz; uzun satır çözülür. Okuduğunu yaz."],
    "mutfak": ["Olay yeri fotoğrafçısının 4 Mart 2025 tarihli mutfak tezgâhı karesi. Biri burada bir şeyleri silip yerine koymuş.","Büyüteçle tezgâhı gez; tam silinememiş ayrıntılardan en az 2’sini bul (3 tane var)."],
    "sk-esles": ["Fikret Duman’ın “patron” anlatısındaki her ayrıntı sorgu tutanağında bir yerde geçiyor. Bazıları bir sorunun cevabı; bazılarını Fikret kendiliğinden söylemiş.","7 ayrıntının her birini, çıktığı sorgu sorusuyla eşleştir. Fikret’in kendiliğinden söylediğine “Hiçbir soru” de."],
    "ty-foto": ["Kriminal Laboratuvar senedin iri bir fotoğrafını çekmiş. Savcılık, tarihin doğru olup olmadığını yazının ve imzanın yanlış duran yerlerini görünce soracak.","Büyüteçle senedi gez; yazının ve imzanın yanlış duran yerlerinden en az 2’sini bul (3 tane var)."],
    "ty-sirala": ["Laboratuvarın ölçüm çizelgesinde kalan çözücü oranı ne kadar düşükse yazı o kadar eskidir. Sıra, senedin yazıldığı gün hakkında bir şey söyleyecek.","5 örneği mürekkep yaşına göre en eskiden en yeniye diz."],
    "te-izgara": ["Yolcu listesi Afyon’da ıslanmış; yalnız 5 (Sayar çifti) ve 7 (Nadir Koral) okunuyor. Kompartımanlar 1’den 8’e sıralı; 3 ve 8 boş.","Dört yolcuyu 1, 2, 4 ve 6 numaralı kompartımanlara yerleştir. Doğru yeri ✓ yap.","Bir kompartımanın komşuları yalnız sağındaki ve solundaki numaralardır. Elediklerini ✗ ile işaretle. Eksik ya da fazla ✓ ile denersen hak gitmez."],
    "te-sira": ["İfadeler saati değil istasyonu anar; kondüktör defteri saati yazar. Tarifeyi de kullanarak iki kaydı birleştir.","9 olayı gecenin gerçek sırasına, en erkenden en geçe diz."],
    "ua-defter": ["Selami Ünsal’ın aracının torpido gözünde küçük bir cep defteri bulundu. Yazılar anlamsız harflerden oluşuyor; kapağın içine kurşun kalemle “3” yazılmış.","Çarkı çevirerek satırı okunur Türkçe yap ve okuduğunu yaz.","Harfler 3 kaydırılmış olabilir. Kaydırıcıyla ya da ◀ ▶ ile çarkı çevir."],
    "ua-ozet": ["Jandarma, dört kişinin ifadesini aynı sayfada özetlemiş. Yan yana okuyunca birbirini tutmayan ayrıntılar çıkıyor: biri duyması gereken sesi duymamış, biri döndüğünü söylememiş, biri bir şeyi başka yerde görmüş.","Birbirini tutmayan ayrıntılardan en az 4’ünü bul (5 tane var). Çelişen iki sözden birine dokunmak yeter.","Doğru anlatıdaysan ama sözcük yanlışsa uyarılırsın, hak gitmez."],
    "ua-kroki": ["Jandarmanın kulübe krokisi ve envanter listesi elinde. Kroki üzerindeki noktalardan üçü ölüm gecesinin hikâyesini taşıyor.","Krokide şunları işaretle: yarım bırakılmış (yakılmak istenmiş) bir iş, iki kişilik bir sofra ve olması gereken yerde olmayan bir şey.","Her halkanın adı üstünde yazıyor; envanter listesine bakmak işe yarar. Yanlış nokta küçük bir hak götürür."],
    "vy-sira": ["Şehir Hatları’ndan hangi seferlerin kaydı isteneceğini bulmak için akşamı sıraya koy. Kartlarda saat yok; saatler kart dökümünde, konferans programında ve kâhyanın ifadesinde.","6 olayı 9 Eylül akşamı gerçekleştikleri sıraya, en erkenden en geçe diz."],
    "vy-tarama": ["2011’de Deniz Yalın’ın Moda’daki kafesinde, tezgâhın altında sipariş bloknotu bulundu. Üst sayfa yırtılmış; alttaki boş sayfada kalem bastırması var."],
    "yk-sise": ["Evden üç kolonya şişesi çıktı. Komodindeki şişenin etiketi yırtık; cinsine ve hacmine bak. Mutfaktaki mühürlü şişenin numarası okunuyor.","Üç şişeyi, dolum defterindeki kayıtla eşleştir (etiket numarası, hacim, cins). Kayıtlardan ikisi fazla."],
    "yt-saatfoto": ["Olay yeri fotoğrafçısının çektiği yakın plan: maktulün kol saati, kordonundan çıkarılmış. Darbeyle duran bir saat neye benzer, bu saat neye benziyor?","Büyüteçle saate bak ve 2 ayrıntı bul."],
    "ys-fark": ["Kulüp salonunda, arka oda kapısının karşısında çerçeveli bir diyagram asılı. Solda o diyagramın, sağda olay sabahı arka odadaki tahtanın fotoğrafı var. Benzerlik tesadüf mü?","Sağdaki tahtada, diyagramdan ayrılan yeri bul. 2 fark var; birini bulman yeter."],
    "ys-tarama": ["Arka odadaki masada bir bloknot kalmış. Üst yaprak koparılmış; alttaki sayfada kalemin bastırma izi var."],
    "yb-esles": ["Agop Usta çeyrek biletlerin sıra numaralarını koçanına yazmış ama alıcıları yazmamış. Kimin hangi numarayı aldığını ifadelerden çıkar.","Dört bileti sahipleriyle eşleştir. Seçeneklerden biri fazla."],
    "zc-sifre": ["Katalogda 14 numaralı lotun not hanesi şifreli. Selim, ustanın hangi kitapla uğraşıyorsa o kitabın adının ilk sözcüğünü anahtar yaptığını söylüyor.","Anahtarı yaz; notu oku ve deftere yaz."],
    "zc-rulo": ["Recep’in tezgâhında kalem kutusu olarak duran karton rulonun yüzeyinde bastırılmış bir etiket izi var."]
  };

  var DAV = window.DAVALAR || [];
  DAV.forEach(function (d) {
    d.belgeler.forEach(function (b) {
      if (b.tur !== 'bulmaca') return;
      var m = METIN[b.id], e = Y[b.id] || {};
      if (m) {
        b.aciklama = m[0];
        if (m[1] && b.gorev == null) b.gorev = m[2] ? { ne: m[1], nasil: m[2] } : m[1];
      }
      ['uc', 'esit', 'dogruAlt', 'cevaplar'].forEach(function (k) { if (e[k] != null && b[k] == null) b[k] = e[k]; });
      if (e.kartAlt && b.kartlar) b.kartlar.forEach(function (k) { if (e.kartAlt[k.id] != null) k.alt = e.kartAlt[k.id]; });
      if (e.ara && b.hedefler) {
        b.hedefler.forEach(function (h, i) {
          var a = Array.isArray(e.ara) ? e.ara[i] : e.ara[h.id];
          if (a && !h.ara) h.ara = a;
        });
      }
      if (e.hedef && b.hedefler) {
        b.hedefler.forEach(function (h) {
          var x = e.hedef[h.id];
          if (!x) return;
          Object.keys(x).forEach(function (k) { if (h[k] == null) h[k] = x[k]; });
        });
      }
    });
  });
  window.BULMACA_EK = { YAPI: Y, METIN: METIN };
})();
