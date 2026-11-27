/*
 * Görsel belge verisi (A2). window.GORSEL_VERI = { davaId: { yil?, kroki?, portre? } }
 *
 *   yil     dava yılı (yoksa dosya numarasından ya da ilk belgenin tarihinden çıkarılır; portre dönemi buna göre seçilir)
 *   kroki   olay yeri krokisi: dosyaya "Olay yeri krokisi (Ek-1)" belgesi olarak eklenir (tur:'kroki')
 *   portre  { suspheliId: {...} }  sorgu tutanaklarının köşesindeki vesikalık; yazılmayan şüpheli kimlikten türetilir
 *
 * kroki alanları (tuval 800x520, ölçeksiz):
 *   ad, yer          başlık ve alt başlık
 *   w, h             tuval boyu (varsayılan 800, 520)
 *   odalar:   [{ ad, x, y, w, h }]                 duvarlı alan (oda, kulübe, depo...)
 *   duvarlar: [[x1, y1, x2, y2], ...]              ek duvar çizgileri
 *   kapilar:  [{ x, y, w, yon:'y'|'d' }]           duvarda açıklık (y: yatay duvar, d: dikey duvar)
 *   pencereler: [{ x, y, w, yon:'y'|'d' }]
 *   esyalar:  [{ ad, x, y, w, h, tur? }]           mobilya ve eşya (tur:'yuvarlak' daire çizer)
 *   yazilar:  [{ x, y, t, boy?, aci? }]            serbest yazı (bahçe, sokak, yön)
 *   ceset:    { x, y, aci? }                       tebeşir çizgisiyle gövde
 *   deliller: [{ no, x, y, ad, not, belge? }]      numaralı delil işareti; belge: ilgili belgenin kimliği (kilitsiz olmalı)
 *   kuzey:    true | false
 *   olcek:    'Ölçeksiz' gibi alt yazı
 * portre alanları (hepsi isteğe bağlı): cins:'e'|'k'|'n', yas, sac, sacRenk, gozluk, biyik, sakal, giysi, ten, yil
 *   sac:      kisa, yan, geri, seyrek, daginik, uzun, omuz, topuz, at, orgu, kel
 *   sacRenk:  koyu, kumral, kul, beyaz, sarisin, kizil
 *   sakal:    kirli, tam;  giysi: gomlek, kazak, takim, ceket, bluz, mont;  ten: 0 (açık) – 3 (koyu)
 */
(function () {
  'use strict';
  var V = {};

  /* ===================== KROKİLER ===================== */

  V['uc-anlati'] = {
    yil: 1977,
    kroki: {
      ad: 'Karıncalı orman kulübesi', yer: 'Kazdağı, Zeytinli köyünün 7 km yukarısı',
      odalar: [{ ad: 'Kulübe (tek oda)', x: 140, y: 100, w: 520, h: 300 }],
      pencereler: [{ x: 340, y: 100, w: 120, yon: 'y' }],
      kapilar: [{ x: 660, y: 230, w: 64, yon: 'd' }],
      esyalar: [
        { ad: 'Soba', x: 160, y: 120, w: 80, h: 70 },
        { ad: 'Karyola', x: 160, y: 320, w: 160, h: 66 },
        { ad: 'Sandık', x: 540, y: 320, w: 100, h: 60 },
        { ad: 'Masa', x: 320, y: 190, w: 180, h: 100 },
        { ad: 'Sandalye', x: 392, y: 300, w: 42, h: 32 },
        { ad: 'Kılıf', x: 560, y: 108, w: 60, h: 14 }
      ],
      yazilar: [
        { x: 400, y: 440, t: 'Zeytinli köyüne iniş yolu', boy: 13 },
        { x: 735, y: 262, t: 'kapı', boy: 12 },
        { x: 400, y: 470, t: 'Rasim Tosun’un bekçi kulübesi: 300 m aşağıda', boy: 12 }
      ],
      ceset: { x: 413, y: 335, aci: 90 },
      deliller: [
        { no: 1, x: 413, y: 335, ad: 'Cesedin yeri', not: 'Orman mühendisi Kemalettin Arıkan (47), masanın başında sandalyede, öne doğru düşmüş. Göğsünün sol yanında tek kurşun girişi. Kol saati camı çatlak, 21.34’te durmuş.', belge: 'ua-otopsi' },
        { no: 2, x: 345, y: 300, ad: 'Tabanca', not: 'Ölenin ruhsatlı Browning 7.65 mm tabancası masanın altında, yerde bulundu.', belge: 'ua-olay' },
        { no: 3, x: 285, y: 250, ad: 'Kovan', not: 'Kovan kulübenin içinde bulundu.' },
        { no: 4, x: 410, y: 240, ad: 'Masanın üstü', not: 'İki bardak çay, boş bir bakır yoğurt kabı ve iki kaşık. Eşya listesi ayrı belgede.', belge: 'ua-envanter' },
        { no: 5, x: 200, y: 155, ad: 'Soba', not: 'Sobada yarı yanmış defter sayfaları bulundu.' },
        { no: 6, x: 590, y: 150, ad: 'Duvardaki kılıf', not: 'Kılıf duvardaki kancada asılı.' },
        { no: 7, x: 660, y: 262, ad: 'Kapı ve pencere', not: 'Kapı ve pencerelerde zorlama izi yok.' }
      ],
      kuzey: true, olcek: 'Ölçeksiz kroki'
    }
  };

  V['canli-yayin'] = {
    yil: 1971,
    kroki: {
      ad: 'Ankara Radyosu, birinci kat', yer: 'Plak arşivi ve çevresi',
      odalar: [
        { ad: 'Stüdyo 2', x: 50, y: 60, w: 300, h: 170 },
        { ad: 'Kontrol odası', x: 350, y: 60, w: 220, h: 170 },
        { ad: 'Merdiven', x: 570, y: 60, w: 100, h: 170 },
        { ad: 'Plak arşivi', x: 50, y: 290, w: 280, h: 190 },
        { ad: 'Bant odası', x: 330, y: 290, w: 240, h: 190 },
        { ad: 'Kantin', x: 570, y: 290, w: 180, h: 190 },
        { ad: 'Koridor', x: 50, y: 230, w: 700, h: 60 }
      ],
      kapilar: [
        { x: 150, y: 230, w: 50, yon: 'y' }, { x: 440, y: 230, w: 50, yon: 'y' },
        { x: 130, y: 290, w: 50, yon: 'y' }, { x: 420, y: 290, w: 50, yon: 'y' }, { x: 640, y: 290, w: 50, yon: 'y' }
      ],
      esyalar: [
        { ad: 'plak rafları', x: 70, y: 310, w: 20, h: 150 }, { ad: 'plak rafları', x: 130, y: 330, w: 20, h: 130 },
        { ad: 'plak rafları', x: 250, y: 310, w: 60, h: 20 },
        { ad: 'mikrofon', x: 160, y: 120, w: 34, h: 34, tur: 'yuvarlak' },
        { ad: 'mikser', x: 400, y: 100, w: 120, h: 50 },
        { ad: 'yedek malzeme kutusu', x: 505, y: 175, w: 50, h: 40 },
        { ad: 'bant makineleri', x: 360, y: 330, w: 150, h: 40 }
      ],
      ceset: { x: 190, y: 400, aci: 0 },
      deliller: [
        { no: 1, x: 190, y: 400, ad: 'Cesedin yeri', not: 'Sadi Karaman (54), arşiv odasının zemininde, plak raflarının dibinde sırtüstü. Boynunda dolanmış 6 metrelik mikrofon kablosu. Cesedi 22.10’da gece odacısı bulmuş.' },
        { no: 2, x: 215, y: 375, ad: 'Kablo etiketi “KO-3”', not: 'Kablonun ucundaki etikette “KO-3” yazıyor; kontrol odasındaki yedek malzeme kutusundaki üç kablodan birinin etiketi.' },
        { no: 3, x: 150, y: 435, ad: 'Ceketin iç cebi', not: 'Karaman’ın ceketinin iç cebi dışarı çevrilmiş; cebinde kâğıt ya da mektup yok. Oda dağınık.' },
        { no: 4, x: 530, y: 195, ad: 'Yedek malzeme kutusu', not: 'Kontrol odasındaki kutuda üç kablodan yalnız ikisi kalmış. Kablo çizelgesi (Ek-4) dosyada yok.' },
        { no: 5, x: 400, y: 260, ad: 'Koridor: nöbet defteri', not: 'Birinci kat koridorundaki bina nöbet defteri (Ek-5).', belge: 'cy-nobet' },
        { no: 6, x: 435, y: 350, ad: 'Bant odası', not: 'Bant odasının makara defteri.', belge: 'cy-bantdefter' }
      ],
      kuzey: true, olcek: 'Ölçeksiz kroki (Ek-1)'
    }
  };

  V['gaz-lambasi'] = {
    yil: 1972,
    kroki: {
      ad: 'Erim Köşkü', yer: 'Kuzguncuk, Çarşı Cad. (ahşap, üç katlı)',
      odalar: [
        { ad: 'Çalışma odası', x: 40, y: 70, w: 270, h: 220 },
        { ad: 'Salon', x: 310, y: 70, w: 190, h: 220 },
        { ad: 'Koridor', x: 40, y: 290, w: 460, h: 60 },
        { ad: 'Mutfak', x: 40, y: 350, w: 220, h: 130 },
        { ad: 'Ön kapı', x: 260, y: 350, w: 240, h: 130 },
        { ad: 'ÇATI KATI', x: 560, y: 70, w: 210, h: 220 }
      ],
      kapilar: [{ x: 230, y: 290, w: 40, yon: 'y' }, { x: 380, y: 290, w: 40, yon: 'y' }, { x: 110, y: 350, w: 40, yon: 'y' }, { x: 380, y: 350, w: 40, yon: 'y' }],
      pencereler: [{ x: 90, y: 70, w: 90, yon: 'y' }],
      esyalar: [
        { ad: 'Kanepe', x: 60, y: 200, w: 120, h: 60 },
        { ad: 'Masa', x: 190, y: 110, w: 90, h: 60 },
        { ad: 'Sayaç', x: 60, y: 300, w: 36, h: 30 },
        { ad: 'Soba', x: 585, y: 90, w: 70, h: 50 },
        { ad: 'Fincan', x: 662, y: 98, w: 24, h: 24, tur: 'yuvarlak' }
      ],
      yazilar: [{ x: 380, y: 500, t: 'Arka (bahçe) kapısı kilitli; ön kapı içeriden sürgülü', boy: 12 }, { x: 665, y: 320, t: 'çatı katına merdiven', boy: 12 }],
      ceset: { x: 120, y: 230, aci: 0 },
      deliller: [
        { no: 1, x: 120, y: 230, ad: 'Cevdet Erim', not: 'Cevdet Erim (47) kanepede yatıyor; ceketli, ayakkabılı. Ölüm 00.00 ile 03.00 arası. Yüz ve dudaklar al renkte.', belge: 'gl-otopsi' },
        { no: 2, x: 235, y: 85, ad: 'Havagazı lambası', not: 'Tavandaki lambanın vanası tam açık, lamba yanmamış. Pencere kapalı, kapı aralık.' },
        { no: 3, x: 235, y: 140, ad: 'Süt bardağı', not: 'Masada yarısı içilmiş bir bardak süt; kenarında çözülmemiş beyaz bir tortu. Masada not ya da mektup yok.' },
        { no: 4, x: 78, y: 315, ad: 'Sayaç', not: 'Köşkün bütün hattı zemin kattaki tek sayaçtan beslenir. Gaz idaresi memuru 06.40’ta okumuş.', belge: 'gl-sayac' },
        { no: 5, x: 620, y: 115, ad: 'Çatı katı: soba', not: 'Eski gaz sobasının hortumu duvardaki hatta bağlı. Tozda taze izler: bir kadın ayağı, 38 numara lastik terlik.' },
        { no: 6, x: 674, y: 110, ad: 'Emaye fincan', not: 'Kenarı kırık, “R” harfi kazınmış emaye fincan; içinde soğumuş çay.' },
        { no: 7, x: 460, y: 410, ad: 'Ön ve arka kapı', not: 'Ön kapı içeriden sürgülü. Arka (bahçe) kapısı kilitli; anahtarlardan biri Nigar Erim’de.' }
      ],
      kuzey: true, olcek: 'Ölçeksiz kroki'
    }
  };

  V['kapali-oda'] = {
    yil: 2016,
    kroki: {
      ad: 'Kuyu Apartmanı, 2. kat, Daire 4', yer: 'Nişantaşı (ışıklığa bakan arka daire)',
      odalar: [
        { ad: 'Yatak odası', x: 60, y: 90, w: 280, h: 220 },
        { ad: 'Salon', x: 340, y: 90, w: 240, h: 220 },
        { ad: 'Antre', x: 60, y: 310, w: 160, h: 120 },
        { ad: 'Mutfak', x: 220, y: 310, w: 180, h: 120 },
        { ad: 'IŞIKLIK', x: 620, y: 90, w: 130, h: 340 }
      ],
      kapilar: [{ x: 150, y: 310, w: 44, yon: 'y' }, { x: 440, y: 310, w: 40, yon: 'y' }, { x: 60, y: 350, w: 44, yon: 'd' }],
      pencereler: [{ x: 120, y: 90, w: 100, yon: 'y' }],
      esyalar: [
        { ad: 'Yatak', x: 80, y: 160, w: 130, h: 120 },
        { ad: 'Komodin', x: 215, y: 160, w: 40, h: 40 },
        { ad: 'Valiz', x: 245, y: 235, w: 70, h: 40 },
        { ad: 'Soba', x: 285, y: 105, w: 44, h: 36 },
        { ad: 'Baca', x: 655, y: 110, w: 28, h: 60 }
      ],
      yazilar: [{ x: 230, y: 80, t: 'sokak', boy: 12 }, { x: 685, y: 190, t: 'poşet, gazete', boy: 11 }],
      ceset: { x: 145, y: 220, aci: 90 },
      deliller: [
        { no: 1, x: 145, y: 225, ad: 'Ayten Doğru', not: 'Ayten Doğru yatağında, uyur pozisyonda. Yatağın yanında yarı açılmış bir valiz.' },
        { no: 2, x: 60, y: 350, ad: 'Daire kapısı', not: 'Kapı içeriden kilitli, anahtar kilitte. Kapıcı omuzla kırarak açmış.' },
        { no: 3, x: 307, y: 123, ad: 'Bacalı soba', not: 'Bacalı doğalgaz sobası yanık bırakılmış. Odadan yanma havası alıyor; dış bacası apartmanın ışıklığına açılıyor.', belge: 'ko-baca' },
        { no: 4, x: 200, y: 105, ad: 'Dedektör', not: 'Tavandaki karbonmonoksit dedektörünün pili yok.' },
        { no: 5, x: 235, y: 180, ad: 'Komodin', not: 'Dedektörün pili komodinin çekmecesinde bulundu.', belge: 'ko-pil' },
        { no: 6, x: 170, y: 90, ad: 'Pencere', not: 'Oda penceresi sokağa bakıyor; kapalı ve içeriden sürgülü.' },
        { no: 7, x: 685, y: 150, ad: 'Işıklık', not: 'Işıklıkta bir poşet ve içinde gazete sayfası bulundu; parmak izi incelemesine gönderildi.', belge: 'ko-baca' }
      ],
      kuzey: true, olcek: 'Ölçeksiz kroki'
    }
  };

  V['bes-tanik'] = {
    yil: 1975,
    kroki: {
      ad: 'Taşkın Köşkü, zemin kat', yer: 'Çekirge Cad. 41, Bursa',
      odalar: [
        { ad: 'Çalışma odası', x: 280, y: 130, w: 220, h: 200 },
        { ad: 'Salon', x: 60, y: 130, w: 220, h: 200 },
        { ad: 'Koridor', x: 60, y: 70, w: 440, h: 60 },
        { ad: 'BAHÇE', x: 500, y: 70, w: 270, h: 380 }
      ],
      kapilar: [{ x: 360, y: 130, w: 44, yon: 'y' }],
      pencereler: [],
      esyalar: [
        { ad: 'Çalışma masası', x: 340, y: 190, w: 120, h: 60 },
        { ad: 'Pikap', x: 80, y: 150, w: 60, h: 36 },
        { ad: 'Uzun masa', x: 580, y: 190, w: 140, h: 40 },
        { ad: 'Tavla masası', x: 700, y: 360, w: 60, h: 50 },
        { ad: 'Çekmece', x: 460, y: 290, w: 30, h: 30 }
      ],
      yazilar: [{ x: 520, y: 300, t: '4–5 m', boy: 12 }, { x: 390, y: 350, t: 'batı duvarı: baştan başa duvar kâğıdı', boy: 11 }, { x: 150, y: 350, t: 'salon ile çalışma odası arasında kapı yok', boy: 11 }],
      ceset: { x: 400, y: 275, aci: 0 },
      deliller: [
        { no: 1, x: 400, y: 275, ad: 'Kemal Taşkın', not: 'Kemal Taşkın (54) çalışma masasının önünde yüzüstü yatıyor; sol göğsünde tek kurşun yarası. Ölüm hemen olmuş.', belge: 'bt-otopsi' },
        { no: 2, x: 430, y: 300, ad: 'Tabanca', not: 'Tabanca (Kırıkkale 7,65 mm) ölünün sağ yanında yerde.', belge: 'bt-silah1' },
        { no: 3, x: 295, y: 305, ad: 'Kovan', not: 'Kovan odanın batı duvarının dibinde bulundu; tepmeyle savrulmuş sayılmıştır.' },
        { no: 4, x: 475, y: 305, ad: 'Çekmece', not: 'Çekmece anahtarlı değil, açık.' },
        { no: 5, x: 500, y: 240, ad: 'Cam kapı', not: 'Doğuda bahçeye açılan cam kapı; uzun masa 4–5 m ötede.' },
        { no: 6, x: 382, y: 130, ad: 'Koridor kapısı', not: 'Kuzeyde koridora açılan kapı hizmetlinin gözü önünde. Kapılar içeriden kapalı değil.' },
        { no: 7, x: 110, y: 168, ad: 'Pikap', not: 'Salondaki pikap bahçeye hoparlörle bağlı.' }
      ],
      kuzey: true, olcek: 'Ölçeksiz kroki'
    }
  };

  V['mavi-zarf'] = {
    yil: 1987,
    kroki: {
      ad: 'Sabah Postası, 3. kat', yer: 'Haldun Sezer’in odası, Cağaloğlu',
      odalar: [{ ad: 'Haldun Sezer’in odası', x: 150, y: 90, w: 500, h: 340 }],
      kapilar: [{ x: 150, y: 330, w: 50, yon: 'd' }],
      pencereler: [{ x: 360, y: 90, w: 140, yon: 'y' }],
      esyalar: [
        { ad: 'Daktilo masası', x: 330, y: 190, w: 160, h: 80 },
        { ad: 'Mantar pano', x: 560, y: 100, w: 80, h: 16 },
        { ad: 'Çekmeceler', x: 170, y: 120, w: 70, h: 90 },
        { ad: 'Halı', x: 250, y: 300, w: 220, h: 100 },
        { ad: 'Kül tablası', x: 510, y: 215, w: 30, h: 30, tur: 'yuvarlak' }
      ],
      ceset: { x: 410, y: 245, aci: 0 },
      deliller: [
        { no: 1, x: 410, y: 245, ad: 'Haldun Sezer', not: 'Maktul daktilonun başında, masaya yığılmış. Ölüm 3 Kasım 21.00 ile 22.30 arası.' },
        { no: 2, x: 525, y: 230, ad: 'Kül tablası', not: 'Yerde kırık cam kül tablası; kırıkların birinde kan. Yanında iki tür izmarit: Samsun (maktulün sigarası) ve Maltepe.' },
        { no: 3, x: 600, y: 140, ad: 'Mantar pano', not: 'Duvardaki panoya iğnelenmiş kâğıtlara dokunulmamış; kâğıtlar sökülüp 1987/1103-2 numaralı delil kutusuna kondu.', belge: 'mz-pano' },
        { no: 4, x: 205, y: 165, ad: 'Çekmeceler', not: 'Oda didik didik aranmış: çekmeceler boşaltılmış, dosyalar yerde, kitapların arası açılmış.' },
        { no: 5, x: 330, y: 360, ad: 'Halının kenarı', not: 'Halının kenarı kaldırılmış.' },
        { no: 6, x: 360, y: 225, ad: 'Daktilo', not: 'Daktilonun kapağı sökülmüş. Daktilodaki yarım sayfa ayrı belgede.', belge: 'mz-not' }
      ],
      kuzey: false, olcek: 'Ölçeksiz kroki'
    }
  };

  V['ana-01'] = {
    yil: 2026,
    kroki: {
      ad: 'Cihangir, Kuyulu Sk. No: 7', yer: '3. kat, daire 5',
      odalar: [
        { ad: 'Salon', x: 60, y: 90, w: 300, h: 220 },
        { ad: 'Mutfak', x: 360, y: 90, w: 190, h: 140 },
        { ad: 'Banyo', x: 550, y: 90, w: 180, h: 220 },
        { ad: 'Antre', x: 60, y: 310, w: 240, h: 120 },
        { ad: 'İlaç dolabı', x: 360, y: 230, w: 190, h: 80 }
      ],
      kapilar: [{ x: 60, y: 350, w: 44, yon: 'd' }, { x: 640, y: 310, w: 44, yon: 'y' }],
      esyalar: [
        { ad: 'Salon masası', x: 130, y: 150, w: 130, h: 70 },
        { ad: 'Küvet', x: 590, y: 120, w: 120, h: 60 },
        { ad: 'Süzgeç', x: 400, y: 100, w: 70, h: 24 },
        { ad: 'Dolap', x: 380, y: 245, w: 60, h: 40 }
      ],
      yazilar: [{ x: 700, y: 330, t: 'banyo kapısı kilitli değil', boy: 11 }],
      ceset: { x: 650, y: 150, aci: 0 },
      deliller: [
        { no: 1, x: 650, y: 150, ad: 'Vedat Karaca', not: 'Vedat Karaca (78), banyoda dolu küvette sırtüstü bulundu. Su soğumuş. Boğuşma izi ya da kırık eşya yok.', belge: 'a1-otopsi' },
        { no: 2, x: 640, y: 310, ad: 'Banyo kapısı', not: 'Banyo kapısı kilitli değil.' },
        { no: 3, x: 430, y: 120, ad: 'Çay bardakları', not: 'Lavabonun yanındaki süzgeçte iki çay bardağı: biri ters çevrilmiş, ikisi de yıkanmış ve kuru.' },
        { no: 4, x: 465, y: 150, ad: 'Gider süzgeci', not: 'Gider süzgecinde tek bir karanfil tanesi (baharat) var. Mutfak dolabındaki baharatlar: tuz, karabiber, kekik, pul biber.' },
        { no: 5, x: 195, y: 185, ad: 'Salon masası', not: 'Kahverengi kâğıt bir paket açılmış: içinde 1994/0512 numaralı eski bir arşiv dosyası; arasında kurutulmuş bir karanfil çiçeği.', belge: 'a1-kart' },
        { no: 6, x: 235, y: 165, ad: 'Boş kâğıt', not: 'Dosyanın yanında üstü boş bir A4 kâğıt ve kapağı açık bir tükenmez kalem duruyor.' },
        { no: 7, x: 60, y: 350, ad: 'Daire kapısı', not: 'Kapı kendiliğinden kilitlenen türdendir: dışarıdan çekilip kapatıldığında kilit kendi kendine tutar. Zorlama izi yok.' },
        { no: 8, x: 410, y: 270, ad: 'İlaç dolabı', not: 'Kalp ve tansiyon ilaçları var; sakinleştirici ya da uyku ilacı yok.' }
      ],
      kuzey: true, olcek: 'Ölçeksiz kroki'
    }
  };

  V['ana-02'] = {
    yil: 1994,
    kroki: {
      ad: 'Kristal Pasajı', yer: 'Beyoğlu, zemin kat ve bodrum merdiveni',
      odalar: [
        { ad: 'Ana koridor', x: 120, y: 200, w: 560, h: 90 },
        { ad: 'Kuzey kol', x: 340, y: 60, w: 90, h: 140 },
        { ad: 'Güney kol', x: 340, y: 290, w: 90, h: 140 }
      ],
      kapilar: [{ x: 120, y: 225, w: 40, yon: 'd' }, { x: 680, y: 225, w: 40, yon: 'd' }],
      esyalar: [
        { ad: 'dükkânlar', x: 140, y: 120, w: 190, h: 80 }, { ad: 'dükkânlar', x: 440, y: 120, w: 200, h: 80 },
        { ad: 'dükkânlar', x: 140, y: 290, w: 190, h: 80 }, { ad: 'dükkânlar', x: 440, y: 290, w: 200, h: 80 },
        { ad: 'Çiçekçi tezgâhı (14)', x: 350, y: 340, w: 70, h: 40 },
        { ad: 'Bodrum merdiveni', x: 350, y: 395, w: 70, h: 30 }
      ],
      yazilar: [{ x: 400, y: 470, t: 'Pasajın zemin katında 22 dükkân, bodrumunda ortak depo bulunur', boy: 12 }],
      deliller: [
        { no: 1, x: 385, y: 360, ad: '14 numara: çiçekçi tezgâhı', not: 'Güney koldaki çiçekçi tezgâhı (14 numara) çevresinde hasar en yoğun.', belge: 'a2-olay' },
        { no: 2, x: 385, y: 410, ad: 'Bodrum deposu kapısı', not: 'Bodrum deposunun kapısı önünde hasar yoğun. Bekçi cihazına göre son kontrol noktası.', belge: 'a2-tur' },
        { no: 3, x: 140, y: 245, ad: 'Ana kapı', not: 'Bekçi saat kontrol cihazı noktası: Ana kapı.', belge: 'a2-tur' },
        { no: 4, x: 385, y: 130, ad: 'Kuzey kol', not: 'Bekçi saat kontrol cihazı noktası: Kuzey kol.', belge: 'a2-tur' }
      ],
      kuzey: true, olcek: 'Ölçeksiz kroki'
    }
  };

  V['ana-03'] = {
    yil: 2026,
    kroki: {
      ad: 'Arşiv, bodrum kat', yer: 'İç kapı ve D koridoru',
      odalar: [
        { ad: 'D koridoru', x: 150, y: 210, w: 560, h: 90 },
        { ad: 'Giriş holü', x: 50, y: 170, w: 100, h: 170 }
      ],
      kapilar: [{ x: 150, y: 235, w: 40, yon: 'd' }],
      esyalar: [
        { ad: 'raf sırası D-1…', x: 190, y: 150, w: 480, h: 50 },
        { ad: 'raf sırası D-21…', x: 190, y: 310, w: 480, h: 50 },
        { ad: 'Kamera', x: 400, y: 214, w: 22, h: 14, tur: 'yuvarlak' },
        { ad: 'Okuyucu', x: 135, y: 212, w: 12, h: 18 }
      ],
      yazilar: [{ x: 430, y: 420, t: 'Yeri değişen yedi dosya D koridorundaki raflardadır', boy: 12 }],
      deliller: [
        { no: 1, x: 140, y: 222, ad: 'İç kapı kilidi', not: 'Elektronik kilit 18 Şubat 02.14’te açılmış; zorlama izi yok. Kapıyı açan kart 0417 numaralı karttır.', belge: 'b3-okuyucu' },
        { no: 2, x: 411, y: 221, ad: 'Koridor kamerası', not: 'Kamera 02.05 ile 02.40 arasında kayıt yazmamış; neden belirlenemedi.', belge: 'b3-bakim' },
        { no: 3, x: 430, y: 255, ad: 'D koridoru', not: 'Yedi dosyanın raf yerleri değişmiş; dosyalar arşivde duruyor, yalnız yerleri karışmış.', belge: 'b3-yedi' }
      ],
      kuzey: false, olcek: 'Ölçeksiz kroki'
    }
  };

  V['ana-09'] = {
    yil: 2026,
    kroki: {
      ad: 'Sahil Konağı Huzurevi', yer: 'Florya, zemin kat, 12 numaralı oda',
      odalar: [
        { ad: 'Oda 12', x: 160, y: 90, w: 330, h: 260 },
        { ad: 'Koridor', x: 490, y: 90, w: 110, h: 260 }
      ],
      kapilar: [{ x: 490, y: 190, w: 50, yon: 'd' }],
      pencereler: [{ x: 250, y: 90, w: 120, yon: 'y' }],
      esyalar: [
        { ad: 'Yatak', x: 190, y: 160, w: 170, h: 120 },
        { ad: 'Komodin', x: 375, y: 160, w: 50, h: 50 },
        { ad: 'Dolap', x: 195, y: 295, w: 90, h: 40 }
      ],
      ceset: { x: 275, y: 220, aci: 0 },
      deliller: [
        { no: 1, x: 275, y: 220, ad: 'Rauf Ateşli', not: 'Rauf Ateşli (74) yatağında sırtüstü, üstü örtülü bulundu. Hemşire Selma Taş 18.05’te ilaç götürürken fark etmiş.', belge: 'b9-otopsi' },
        { no: 2, x: 400, y: 178, ad: 'Komodin: çay bardağı', not: 'İnce belli cam çay bardağı ve kaşık. Bardakta soğumuş çay artığı, dibinde bir karanfil tanesi. Odada çiçek, termos ya da ikinci bir bardak yok.' },
        { no: 3, x: 400, y: 198, ad: 'Boş kâğıt', not: 'Bardağın yanında üstü boş bir A4 kâğıt ve kapağı açık bir tükenmez kalem.' },
        { no: 4, x: 490, y: 190, ad: 'Oda kapısı', not: 'Oda kapısı kilitli değildi. Ziyaretçi defteri ve giriş kamerası kaydı ayrı belgelerde.', belge: 'b9-defter' },
        { no: 5, x: 310, y: 90, ad: 'Pencereler', not: 'Pencereler kapalı.' }
      ],
      kuzey: false, olcek: 'Ölçeksiz kroki'
    }
  };

  V['ana-12'] = {
    yil: 2026,
    kroki: {
      ad: 'Kazan dairesi', yer: 'Arşiv, bodrum kat',
      odalar: [
        { ad: 'Kazan dairesi', x: 120, y: 80, w: 560, h: 330 },
        { ad: 'KUYU', x: 680, y: 160, w: 90, h: 170 }
      ],
      kapilar: [{ x: 120, y: 330, w: 50, yon: 'd' }, { x: 680, y: 220, w: 50, yon: 'd' }],
      esyalar: [
        { ad: 'KAZAN', x: 260, y: 140, w: 200, h: 120, tur: 'yuvarlak' },
        { ad: 'Sehpa', x: 480, y: 280, w: 80, h: 44 },
        { ad: 'Sandalye', x: 440, y: 290, w: 32, h: 28 }
      ],
      yazilar: [{ x: 725, y: 350, t: 'eski yük asansörü kuyusu', boy: 11 }, { x: 640, y: 215, t: 'çelik kapı', boy: 11 }],
      ceset: { x: 456, y: 305, aci: 90 },
      deliller: [
        { no: 1, x: 456, y: 305, ad: 'Sinan Erol', not: 'Kom. Sinan Erol, kazanın yanındaki sehpanın önünde sandalyede oturur halde bulundu.', belge: 'b12-adli' },
        { no: 2, x: 520, y: 300, ad: 'Sehpa: termos, bardak', not: 'Sehpada bir termos ve bir cam bardak; bardağın dibinde bir karanfil tanesi.' },
        { no: 3, x: 545, y: 318, ad: 'Boş kâğıt', not: 'Bardağın yanında üstü boş bir A4 kâğıt ve kapağı açık bir tükenmez kalem var.' },
        { no: 4, x: 430, y: 340, ad: 'Ayakucunda dosya', not: 'Ayakucunda eski bir dosya; kapak sayfası ters, numarası ve adı tutanağa yazılmadı.' },
        { no: 5, x: 120, y: 330, ad: 'Ana kapı', not: 'Kazanın ana kapısı içeriden anahtarla kilitliydi; anahtar kilitte, etiketi “K.D. yedek / T. BAL”. Kapı 00.20’de zorlanarak açıldı.', belge: 'b12-anahtar' },
        { no: 6, x: 680, y: 220, ad: 'Çelik kapı (2004)', not: 'Arka duvarda 2004’te mühürlenen çelik kapı; mühür bandı kopuk, kapı kuyu tarafına aralık.', belge: 'b12-plan' },
        { no: 7, x: 400, y: 245, ad: 'Cebindeki not', not: 'Ceket cebinden el yazısıyla bir not ve içi boş küçük bir zarf çıktı.', belge: 'b12-not' }
      ],
      kuzey: false, olcek: 'Ölçeksiz kroki'
    }
  };

  V['ana-15'] = {
    yil: 2026,
    kroki: {
      ad: 'Eski bodrum deposu', yer: 'Otopark alt katı (eski Kristal Pasajı), 6 x 8 m',
      odalar: [{ ad: 'Depo (6 x 8 m, tavan alçak)', x: 160, y: 80, w: 480, h: 360 }],
      kapilar: [{ x: 160, y: 330, w: 56, yon: 'd' }],
      esyalar: [
        { ad: 'Masa', x: 330, y: 200, w: 140, h: 80 },
        { ad: 'Bal’ın sandalyesi', x: 360, y: 150, w: 80, h: 36 },
        { ad: 'Hayri’nin sandalyesi', x: 345, y: 292, w: 110, h: 36 },
        { ad: 'Torba', x: 480, y: 300, w: 40, h: 30 }
      ],
      yazilar: [{ x: 400, y: 470, t: 'Duvarlarda 1994’ten kalma yanık izleri', boy: 12 }, { x: 110, y: 372, t: 'ekip kapıda', boy: 11 }],
      deliller: [
        { no: 1, x: 400, y: 240, ad: 'Masa', not: 'Masada termos ve iki bardak. Bal’ın bardağı boş, dibinde karanfil tanesi.' },
        { no: 2, x: 500, y: 315, ad: 'Bez torba', not: 'Hayri Kalın’ın sandalyesinin yanında, masaya yakın bez bir torba: içinde kibrit, kapaklı bir şişe gaz yağı ve eski bir mektup zarfı.' },
        { no: 3, x: 400, y: 168, ad: 'Bal', not: 'Bal’ın nabzı yavaş; çay lorazepamlı olabilir. Dr. Murat Ilgaz ambulansla yolda.' },
        { no: 4, x: 400, y: 310, ad: 'Hayri Kalın', not: 'Hayri silahsız; görüşme izni sürdüğü için savcı torbaya müdahaleyi ertelemiştir.' },
        { no: 5, x: 160, y: 330, ad: 'Kapı', not: 'Ekip kapıda bekliyor.' },
        { no: 6, x: 220, y: 120, ad: 'Duvarlar', not: 'Duvarlarda yanık izleri 1994’ten kalma, kâğıt gibi soluk.' }
      ],
      kuzey: false, olcek: 'Ölçeksiz kroki'
    }
  };

  /* ===================== PORTRELER ===================== */
  // Yalnız dönem ve görünüm ipuçları; gerçek kişilere benzemeyen jenerik vesikalıklardır.
  function P(o) { return o; }
  V['ana-01'].portre = {
    'ana1-tarik': P({ cins: 'e', yas: 45, sac: 'yan', sacRenk: 'koyu', giysi: 'gomlek', sakal: 'kirli' }),
    'ana1-sevgi': P({ cins: 'k', yas: 44, sac: 'omuz', sacRenk: 'kumral', giysi: 'bluz' }),
    'ana1-hamdi': P({ cins: 'e', yas: 58, sac: 'seyrek', sacRenk: 'kul', biyik: true, giysi: 'ceket' }),
    'ana1-zeliha': P({ cins: 'k', yas: 51, sac: 'omuz', sacRenk: 'kul', giysi: 'kazak' })
  };
  V['ana-02'].portre = {
    'ana2-nazmi': P({ cins: 'e', yas: 52, sac: 'seyrek', sacRenk: 'kul', biyik: true, giysi: 'ceket' }),
    'ana2-selcuk': P({ cins: 'e', yas: 42, sac: 'yan', sacRenk: 'koyu', giysi: 'takim' }),
    'ana2-vedat': P({ cins: 'e', yas: 47, sac: 'geri', sacRenk: 'kumral', gozluk: true, giysi: 'takim' }),
    'ana2-cevat': P({ cins: 'e', yas: 50, sac: 'seyrek', sacRenk: 'kul', giysi: 'mont' })
  };
  V['ana-03'].portre = {
    'sinan-erol': P({ cins: 'e', yas: 48, sac: 'yan', sacRenk: 'koyu', giysi: 'takim' }),
    muzeyyen: P({ cins: 'k', yas: 72, sac: 'topuz', sacRenk: 'beyaz', gozluk: true, giysi: 'kazak' }),
    sakir: P({ cins: 'e', yas: 63, sac: 'seyrek', sacRenk: 'kul', biyik: true, giysi: 'mont' }),
    hayri: P({ cins: 'e', yas: 64, sac: 'geri', sacRenk: 'kul', gozluk: true, giysi: 'gomlek' }),
    bal: P({ cins: 'e', yas: 64, sac: 'kisa', sacRenk: 'kul', biyik: true, giysi: 'takim' })
  };
  V['ana-09'].portre = {
    'ana9-hemsire': P({ cins: 'k', yas: 41, sac: 'topuz', sacRenk: 'koyu', giysi: 'bluz' }),
    'ana9-yegen': P({ cins: 'k', yas: 44, sac: 'omuz', sacRenk: 'kumral', giysi: 'kazak' }),
    hayri: V['ana-03'].portre.hayri, bal: V['ana-03'].portre.bal
  };
  V['ana-12'].portre = { bal: V['ana-03'].portre.bal, muzeyyen: V['ana-03'].portre.muzeyyen, sakir: V['ana-03'].portre.sakir, hayri: V['ana-03'].portre.hayri };
  V['ana-15'].portre = { hayri: V['ana-03'].portre.hayri, bal: V['ana-03'].portre.bal, 'ana15-hekim': P({ cins: 'e', yas: 52, sac: 'yan', sacRenk: 'kul', gozluk: true, giysi: 'takim' }) };

  V['uc-anlati'].portre = {
    'ua-selami': P({ cins: 'e', yas: 50, sac: 'yan', sacRenk: 'kul', gozluk: true, giysi: 'takim' }),
    'ua-rasim': P({ cins: 'e', yas: 52, sac: 'seyrek', sacRenk: 'kul', biyik: true, giysi: 'mont', ten: 2 }),
    'ua-fadime': P({ cins: 'k', yas: 39, sac: 'orgu', sacRenk: 'koyu', giysi: 'kazak', ten: 2 }),
    'ua-ahmet': P({ cins: 'e', yas: 25, sac: 'daginik', sacRenk: 'koyu', giysi: 'gomlek' })
  };
  V['canli-yayin'].portre = {
    'cy-lutfu': P({ cins: 'e', yas: 44, sac: 'yan', sacRenk: 'koyu', gozluk: true, giysi: 'takim' }),
    'cy-nurettin': P({ cins: 'e', yas: 47, sac: 'geri', sacRenk: 'kumral', biyik: true, giysi: 'takim' }),
    'cy-aysel': P({ cins: 'k', yas: 38, sac: 'uzun', sacRenk: 'koyu', giysi: 'bluz' }),
    'cy-cevat': P({ cins: 'e', yas: 45, sac: 'daginik', sacRenk: 'kumral', giysi: 'gomlek' })
  };
  V['gaz-lambasi'].portre = {
    'gl-nigar': P({ cins: 'k', yas: 34, sac: 'omuz', sacRenk: 'koyu', giysi: 'bluz' }),
    'gl-doktor': P({ cins: 'e', yas: 52, sac: 'geri', sacRenk: 'kul', gozluk: true, biyik: true, giysi: 'takim' }),
    'gl-rukiye': P({ cins: 'k', yas: 49, sac: 'topuz', sacRenk: 'kul', giysi: 'kazak' }),
    'gl-ortak': P({ cins: 'e', yas: 50, sac: 'yan', sacRenk: 'koyu', giysi: 'takim' })
  };
  V['kapali-oda'].portre = {
    emre: P({ cins: 'e', yas: 38, sac: 'kisa', sacRenk: 'koyu', sakal: 'kirli', giysi: 'mont' }),
    cem: P({ cins: 'e', yas: 42, sac: 'kisa', sacRenk: 'kumral', gozluk: true, giysi: 'gomlek' }),
    remzi: P({ cins: 'e', yas: 61, sac: 'seyrek', sacRenk: 'kul', biyik: true, giysi: 'mont' }),
    selin: P({ cins: 'k', yas: 33, sac: 'uzun', sacRenk: 'kumral', giysi: 'bluz' })
  };
  V['bes-tanik'].portre = {
    'bt-sevim': P({ cins: 'k', yas: 61, sac: 'omuz', sacRenk: 'kul', giysi: 'bluz', yil: 1975 }),
    'bt-orhan': P({ cins: 'e', yas: 66, sac: 'seyrek', sacRenk: 'kul', gozluk: true, giysi: 'takim', yil: 1975 }),
    'bt-zehra': P({ cins: 'k', yas: 52, sac: 'topuz', sacRenk: 'koyu', giysi: 'kazak', yil: 1975 }),
    'bt-haydar': P({ cins: 'e', yas: 77, sac: 'seyrek', sacRenk: 'beyaz', giysi: 'mont', ten: 2, yil: 1975 })
  };
  V['mavi-zarf'].portre = {
    ahmet: P({ cins: 'e', yas: 40, sac: 'yan', sacRenk: 'koyu', biyik: true, giysi: 'takim' }),
    nevzat: P({ cins: 'e', yas: 34, sac: 'daginik', sacRenk: 'koyu', sakal: 'kirli', giysi: 'ceket' }),
    kemal: P({ cins: 'e', yas: 58, sac: 'geri', sacRenk: 'kul', gozluk: true, giysi: 'takim' }),
    saadet: P({ cins: 'k', yas: 43, sac: 'omuz', sacRenk: 'koyu', giysi: 'bluz' })
  };
  V.galata = { yil: 1984, portre: {
    'ga-nihat': P({ cins: 'e', yas: 53, sac: 'geri', sacRenk: 'kul', biyik: true, giysi: 'takim' }),
    'ga-orhan': P({ cins: 'e', yas: 49, sac: 'kisa', sacRenk: 'koyu', sakal: 'kirli', giysi: 'ceket' }),
    'ga-cenk': P({ cins: 'e', yas: 46, sac: 'yan', sacRenk: 'kumral', gozluk: true, giysi: 'takim' }),
    'ga-riza': P({ cins: 'e', yas: 61, sac: 'seyrek', sacRenk: 'kul', gozluk: true, giysi: 'ceket' })
  } };
  V['kar-pansiyonu'] = { yil: 1980, portre: {
    'ka-mazhar': P({ cins: 'e', yas: 60, sac: 'seyrek', sacRenk: 'kul', biyik: true, giysi: 'kazak' }),
    'ka-sevim': P({ cins: 'k', yas: 44, sac: 'topuz', sacRenk: 'kumral', giysi: 'bluz' }),
    'ka-kenan': P({ cins: 'e', yas: 35, sac: 'yan', sacRenk: 'koyu', gozluk: true, giysi: 'takim' }),
    'ka-umit': P({ cins: 'e', yas: 24, sac: 'daginik', sacRenk: 'kumral', giysi: 'kazak' })
  } };
  V['toros-ekspresi'] = { yil: 1979, portre: {
    'te-feride': P({ cins: 'k', yas: 46, sac: 'topuz', sacRenk: 'kumral', giysi: 'bluz' }),
    'te-yusuf': P({ cins: 'e', yas: 56, sac: 'seyrek', sacRenk: 'kul', biyik: true, giysi: 'ceket' }),
    'te-cengiz': P({ cins: 'e', yas: 31, sac: 'kisa', sacRenk: 'koyu', biyik: true, giysi: 'mont', ten: 2 }),
    'te-nesrin': P({ cins: 'k', yas: 27, sac: 'uzun', sacRenk: 'koyu', giysi: 'kazak' }),
    'te-kondukter': P({ cins: 'e', yas: 49, sac: 'kisa', sacRenk: 'kul', giysi: 'ceket' })
  } };
  V['duvardaki-yazi'] = { yil: 1975, portre: {
    'dy-mahir': P({ cins: 'e', yas: 22, sac: 'kisa', sacRenk: 'koyu', giysi: 'mont' }),
    'dy-sukru': P({ cins: 'e', yas: 54, sac: 'seyrek', sacRenk: 'kul', biyik: true, giysi: 'ceket' }),
    'dy-cemal': P({ cins: 'e', yas: 39, sac: 'kisa', sacRenk: 'koyu', biyik: true, giysi: 'gomlek' }),
    'dy-feriha': P({ cins: 'k', yas: 50, sac: 'topuz', sacRenk: 'kul', giysi: 'kazak' })
  } };

  window.GORSEL_VERI = V;
})();
