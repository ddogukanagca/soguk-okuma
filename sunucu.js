/*
 * Sunucu bağdaştırıcısı: hesap + ilerleme eşitleme. Tak-çıkar bir katman; oyun koduna dokunmaz.
 *
 *   window.SUNUCU_AYAR = { tur: 'yerel' | 'rest' | 'supabase', ... }   (sunucu-ayar.js)
 *
 *   Sunucu.kayitOl(ad, sifre)   → Promise<{ ad }>
 *   Sunucu.girisYap(ad, sifre)  → Promise<{ ad }>
 *   Sunucu.cikisYap()           → Promise<{ yedek: bool }>
 *   Sunucu.oturum()             → Promise<{ ad, tur } | null>   (ağa çıkmaz)
 *   Sunucu.ilerlemeKaydet(d)    → Promise<{ surum, guncelleme }>
 *   Sunucu.ilerlemeYukle()      → Promise<{ durum, surum, guncelleme } | null>
 *
 * Oyunun kaydı localStorage "arsiv-kayit-1" anahtarındadır. Bu katman Storage.setItem'ı sarar:
 * oturum açıkken o anahtara her yazışta (birkaç saniye bekleyip) sunucuya iter; sayfa açılırken
 * ve girişte sunucudakiyle karşılaştırır. Ağ yoksa ya da sunucu hata verirse oyun sessizce yerelde
 * sürer, bir sonraki fırsatta yeniden dener. Hata hiçbir zaman oyuna fırlatılmaz.
 *
 * Sunucuya giden "durum" nesnesi: { kayit: <arsiv-kayit-1>, ayar: <arsiv-ayar> }.
 */
(function () {
  'use strict';

  var AYAR = window.SUNUCU_AYAR || { tur: 'yerel', adres: '' };
  var K = {
    kayit: 'arsiv-kayit-1',          // oyunun kaydı (oyun.js / kariyer.js)
    ayar: 'arsiv-ayar',              // küçük tercihler: brifing görüldü vb. (ogretici.js)
    oturum: 'arsiv-oturum',          // { ad, tur, token }
    hesaplar: 'arsiv-yerel-hesaplar',// yalnız yerel mod: { ad: { tuz, karma, yontem } }
    yerelIlerleme: 'arsiv-yerel-ilerleme:', // yalnız yerel mod: + ad
    sahip: 'arsiv-kayit-sahip',      // yerel kayıt kimin: '' = misafir
    bekliyor: 'arsiv-sunucu-bekliyor',// '1' = sunucuya gitmemiş yerel değişiklik var
    surum: 'arsiv-sunucu-surum'      // { ad, surum } son bilinen sunucu sürümü
  };
  var TUR_YEREL = 'yerel', TUR_REST = 'rest', TUR_SUPA = 'supabase';
  // Supabase ayarı doldurulmamışsa (yer tutucu) sessizce yerel moda düş
  function supaHazir() {
    var u = String(AYAR.url || '').replace(/\/+$/, ''), a = String(AYAR.anahtar || '');
    return /^https?:\/\/[^\/\s]+$/.test(u) && !/PROJE/.test(u) && a.length >= 20 && !/ANON-KEY|ANAHTAR/.test(a);
  }
  var TUR = AYAR.tur === TUR_REST ? TUR_REST : (AYAR.tur === TUR_SUPA && supaHazir() ? TUR_SUPA : TUR_YEREL);
  var ZAMAN_ASIMI = 12000, BEKLEME = 2000;

  /* ---------- depolama (hata atmaz) ---------- */
  var depo = null;
  try { depo = window.localStorage; } catch (e) { depo = null; }
  var setItemOrijinal = null;
  try { setItemOrijinal = Storage.prototype.setItem; } catch (e) { setItemOrijinal = null; }

  function ham(k) { try { return depo ? depo.getItem(k) : null; } catch (e) { return null; } }
  function json(k) { try { return JSON.parse(ham(k)); } catch (e) { return null; } }
  // Sarmalayıcıyı tetiklemeyen yazma (yalnız bu katmanın kendi anahtarları ve uygulanan sunucu verisi için)
  function yazHam(k, v) {
    try { if (setItemOrijinal) setItemOrijinal.call(depo, k, v); else depo.setItem(k, v); return true; } catch (e) { return false; }
  }
  function yazJson(k, v) { return yazHam(k, JSON.stringify(v)); }
  function sil(k) { try { depo.removeItem(k); } catch (e) { /* yok say */ } }

  /* ---------- olaylar ---------- */
  var dinleyiciler = [];
  function bildir(o) { dinleyiciler.slice().forEach(function (f) { try { f(o); } catch (e) { /* yok say */ } }); }

  /* ---------- hata ---------- */
  function hata(kod, mesaj, ek) {
    var e = new Error(mesaj);
    e.kod = kod;
    if (ek) for (var a in ek) e[a] = ek[a];
    return e;
  }
  var MESAJ = {
    GECERSIZ_AD: 'Kullanıcı adı 3–24 karakter olmalı; harf, rakam, nokta, tire ve alt çizgi kullanılabilir.',
    GECERSIZ_SIFRE: 'Şifre en az 6 karakter olmalı.',
    AD_ALINMIS: 'Bu kullanıcı adı alınmış. Başka bir ad dene ya da giriş yap.',
    HATALI_GIRIS: 'Kullanıcı adı ya da şifre yanlış.',
    AG_HATASI: 'Sunucuya ulaşılamadı. Bağlantını kontrol et; istersen misafir olarak devam edebilirsin.',
    SUNUCU_HATASI: 'Sunucu bir hata verdi. Biraz sonra yeniden dene.',
    OTURUM_YOK: 'Oturum açık değil.',
    OTURUM_BITTI: 'Oturum süresi doldu. Yeniden giriş yap.',
    TARAYICI: 'Bu tarayıcıda hesap kaydı tutulamıyor (depolama kapalı).',
    COK_ISTEK: 'Çok sık denendi. Biraz bekleyip yeniden dene.',
    ADRES_RED: 'Sunucu bu kullanıcı adını kabul etmedi. Başka bir ad dene.',
    DOGRULAMA_ACIK: 'Hesap açıldı ama sunucuda e-posta doğrulaması açık; oyun hesabı kullanılamıyor. Oyun sahibine haber ver.'
  };
  function h(kod, ek) { return hata(kod, MESAJ[kod] || kod, ek); }

  /* ---------- doğrulama ---------- */
  function adNormal(ad) {
    var s = String(ad == null ? '' : ad).trim();
    try { s = s.normalize('NFC'); } catch (e) { /* eski tarayıcı */ }
    return s;
  }
  function adAnahtar(ad) { return adNormal(ad).toLocaleLowerCase('tr'); }
  function adGecerli(ad) { return /^[0-9A-Za-zÇĞİÖŞÜçğıöşü._-]{3,24}$/.test(ad); }
  function girdiKontrol(ad, sifre) {
    ad = adNormal(ad);
    if (!adGecerli(ad)) throw h('GECERSIZ_AD');
    if (typeof sifre !== 'string' || sifre.length < 6 || sifre.length > 200) throw h('GECERSIZ_SIFRE');
    return ad;
  }

  /* =========================================================
     YEREL MOD: hesaplar ve ilerleme localStorage'da.
     Güvenlik sağlamaz: veriye ve karmaya tarayıcıdan herkes erişir.
     ========================================================= */
  function rastgeleHex(n) {
    var a = new Uint8Array(n), s = '';
    try { (window.crypto || window.msCrypto).getRandomValues(a); } catch (e) { for (var i = 0; i < n; i++) a[i] = Math.floor(Math.random() * 256); }
    for (var j = 0; j < n; j++) s += ('0' + a[j].toString(16)).slice(-2);
    return s;
  }
  // Yedek özet (SubtleCrypto yoksa): cyrb53 tabanlı, güvenli DEĞİL, yalnız düz metin saklamamak için
  function cyrb53(str, tohum) {
    var h1 = 0xdeadbeef ^ tohum, h2 = 0x41c6ce57 ^ tohum;
    for (var i = 0, ch; i < str.length; i++) {
      ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
  }
  function yedekOzet(sifre, tuz) {
    var s = tuz + ':' + sifre, o = '';
    for (var i = 0; i < 4; i++) o += cyrb53(s, i + 1);
    return o;
  }
  function altKripto() {
    try { return window.crypto && window.crypto.subtle && window.TextEncoder ? window.crypto.subtle : null; } catch (e) { return null; }
  }
  function karmala(sifre, tuz, yontem) {
    var sub = altKripto();
    if (yontem === 'pbkdf2') {
      if (!sub) return Promise.reject(h('TARAYICI'));
      var enc = new TextEncoder();
      return sub.importKey('raw', enc.encode(sifre), 'PBKDF2', false, ['deriveBits']).then(function (anahtar) {
        return sub.deriveBits({ name: 'PBKDF2', salt: enc.encode(tuz), iterations: 100000, hash: 'SHA-256' }, anahtar, 256);
      }).then(function (bits) {
        var b = new Uint8Array(bits), s = '';
        for (var i = 0; i < b.length; i++) s += ('0' + b[i].toString(16)).slice(-2);
        return s;
      });
    }
    return Promise.resolve(yedekOzet(sifre, tuz));
  }
  function gecikme(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  // 'constructor', '__proto__' gibi adlar düz nesne anahtarı olarak çakışmasın
  function depoAnahtar(hs, an) {
    return (an in Object.prototype || an === '__proto__') ? '$' + an : an;
  }

  var yerel = {
    kayitOl: function (ad, sifre) {
      var hs = json(K.hesaplar) || {}, an = depoAnahtar(hs, adAnahtar(ad));
      if (Object.prototype.hasOwnProperty.call(hs, an)) return gecikme(250).then(function () { throw h('AD_ALINMIS'); });
      var tuz = rastgeleHex(16), yontem = altKripto() ? 'pbkdf2' : 'yedek';
      return karmala(sifre, tuz, yontem).then(function (karma) {
        hs[an] = { ad: ad, tuz: tuz, karma: karma, yontem: yontem, olusturma: Date.now() };
        if (!yazJson(K.hesaplar, hs)) throw h('TARAYICI');
        return { ad: ad, token: 'yerel-' + rastgeleHex(12) };
      });
    },
    girisYap: function (ad, sifre) {
      var hs = json(K.hesaplar) || {}, an2 = depoAnahtar(hs, adAnahtar(ad));
      var hesap = Object.prototype.hasOwnProperty.call(hs, an2) ? hs[an2] : null;
      if (!hesap || typeof hesap !== 'object') return gecikme(400).then(function () { throw h('HATALI_GIRIS'); });
      return karmala(sifre, hesap.tuz, hesap.yontem).then(function (karma) {
        if (karma !== hesap.karma) return gecikme(400).then(function () { throw h('HATALI_GIRIS'); });
        return { ad: hesap.ad, token: 'yerel-' + rastgeleHex(12) };
      });
    },
    cikis: function () { return Promise.resolve(); },
    yukle: function (oturum) {
      var o = json(K.yerelIlerleme + adAnahtar(oturum.ad));
      return Promise.resolve(o && o.durum ? { durum: o.durum, surum: o.surum || 1, guncelleme: o.guncelleme } : null);
    },
    kaydet: function (oturum, durum, beklenen) {
      var an = adAnahtar(oturum.ad), eski = json(K.yerelIlerleme + an);
      if (eski && beklenen != null && eski.surum !== beklenen) {
        return Promise.reject(hata('CAKISMA', 'İlerleme başka bir yerde değişmiş.', { sunucu: { durum: eski.durum, surum: eski.surum, guncelleme: eski.guncelleme } }));
      }
      var kayit = { durum: durum, surum: (eski ? eski.surum : 0) + 1, guncelleme: new Date().toISOString() };
      if (!yazJson(K.yerelIlerleme + an, kayit)) return Promise.reject(h('TARAYICI'));
      return Promise.resolve({ surum: kayit.surum, guncelleme: kayit.guncelleme });
    }
  };

  /* =========================================================
     REST MOD: bkz. tasarim/sunucu-sozlesmesi.md
     ========================================================= */
  function istek(yontem, yol, govde, token, secenek) {
    secenek = secenek || {};
    var url = String(AYAR.adres || '').replace(/\/+$/, '') + yol;
    var bas = { Accept: 'application/json' };
    if (govde !== undefined) bas['Content-Type'] = 'application/json';
    if (token) bas.Authorization = 'Bearer ' + token;
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var zaman = ctrl ? setTimeout(function () { ctrl.abort(); }, ZAMAN_ASIMI) : null;
    var govdeMetin = govde !== undefined ? JSON.stringify(govde) : undefined;
    var ayrinti = { method: yontem, headers: bas, body: govdeMetin, credentials: 'omit', cache: 'no-store' };
    if (ctrl) ayrinti.signal = ctrl.signal;
    if (secenek.keepalive && govdeMetin && govdeMetin.length < 60000) ayrinti.keepalive = true;
    if (typeof fetch !== 'function') return Promise.reject(h('AG_HATASI'));
    return fetch(url, ayrinti).then(function (r) {
      if (zaman) clearTimeout(zaman);
      return r.text().then(function (t) {
        var j = null;
        try { j = t ? JSON.parse(t) : null; } catch (e) { j = null; }
        if (r.ok) return { http: r.status, govde: j };
        var kod = (j && j.hata && j.hata.kod) || (r.status === 401 ? 'OTURUM_BITTI' : r.status === 409 ? 'CAKISMA' : 'SUNUCU_HATASI');
        var mesaj = (j && j.hata && j.hata.mesaj) || MESAJ[kod] || ('Sunucu hata verdi (' + r.status + ').');
        throw hata(kod, mesaj, { http: r.status, sunucu: j && j.sunucu });
      });
    }, function () {
      if (zaman) clearTimeout(zaman);
      throw h('AG_HATASI');
    });
  }
  function yanitOturum(r, ad) {
    var g = r.govde || {};
    if (!g.token) throw h('SUNUCU_HATASI');
    return { ad: (g.kullanici && g.kullanici.ad) || ad, token: g.token };
  }
  var rest = {
    kayitOl: function (ad, sifre) { return istek('POST', '/api/kayit', { ad: ad, sifre: sifre }).then(function (r) { return yanitOturum(r, ad); }); },
    girisYap: function (ad, sifre) { return istek('POST', '/api/giris', { ad: ad, sifre: sifre }).then(function (r) { return yanitOturum(r, ad); }); },
    cikis: function (oturum) { return istek('POST', '/api/cikis', {}, oturum.token).then(function () {}, function () {}); },
    yukle: function (oturum) {
      return istek('GET', '/api/ilerleme', undefined, oturum.token).then(function (r) {
        var g = r.govde || {};
        return g.durum ? { durum: g.durum, surum: g.surum || 0, guncelleme: g.guncelleme } : null;
      }, function (e) { if (e.http === 404) return null; throw e; });
    },
    kaydet: function (oturum, durum, beklenen, secenek) {
      return istek('PUT', '/api/ilerleme', { durum: durum, beklenen: beklenen == null ? null : beklenen }, oturum.token, secenek).then(function (r) {
        var g = r.govde || {};
        return { surum: g.surum, guncelleme: g.guncelleme };
      });
    }
  };

  rest.degerlendir = function (oturum, k) {
    return istek('POST', '/api/degerlendirme', { dava: k.dava, yildiz: k.yildiz, yorum: k.yorum || null, tarih: k.tarih }, oturum.token).then(function () { return true; });
  };

  /* =========================================================
     SUPABASE MOD: Auth (GoTrue) + PostgREST'e doğrudan fetch. Bağımlılık yok.
     Yalnız herkese açık anon anahtar kullanılır; yetki RLS ile veritabanında.
     Kullanıcı adı → sahte e-posta (ad@epostaAlani); e-posta doğrulaması sunucuda KAPALI olmalı.
     Kurulum: tasarim/supabase/kurulum.md
     ========================================================= */
  function supaKok() { return String(AYAR.url || '').replace(/\/+$/, ''); }
  var TR_ASCII = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u' };
  function adEposta(ad) {
    var s = adAnahtar(ad).replace(/[çğıöşü]/g, function (c) { return TR_ASCII[c]; })
      .replace(/\./g, '-nokta-').replace(/[^a-z0-9_-]/g, '-');
    return s + '@' + (AYAR.epostaAlani || 'oyun.local');
  }
  function supaIstek(yontem, yol, govde, jetonDeger, secenek) {
    secenek = secenek || {};
    var bas = { Accept: 'application/json', apikey: AYAR.anahtar };
    if (jetonDeger) bas.Authorization = 'Bearer ' + jetonDeger;
    if (govde !== undefined) bas['Content-Type'] = 'application/json';
    if (secenek.tercih) bas.Prefer = secenek.tercih;
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var zaman = ctrl ? setTimeout(function () { ctrl.abort(); }, ZAMAN_ASIMI) : null;
    var metin = govde !== undefined ? JSON.stringify(govde) : undefined;
    var ay = { method: yontem, headers: bas, body: metin, credentials: 'omit', cache: 'no-store' };
    if (ctrl) ay.signal = ctrl.signal;
    if (secenek.keepalive && metin && metin.length < 60000) ay.keepalive = true;
    if (typeof fetch !== 'function') return Promise.reject(h('AG_HATASI'));
    return fetch(supaKok() + yol, ay).then(function (r) {
      if (zaman) clearTimeout(zaman);
      return r.text().then(function (t) {
        var j = null;
        try { j = t ? JSON.parse(t) : null; } catch (e) { j = null; }
        if (r.ok) return { http: r.status, govde: j };
        throw supaHata(r.status, j);
      });
    }, function () {
      if (zaman) clearTimeout(zaman);
      throw h('AG_HATASI');
    });
  }
  function supaHata(durum, j) {
    j = j || {};
    var ek = String(j.error_code || j.code || ''), ileti = String(j.msg || j.message || j.error_description || '');
    var kod = 'SUNUCU_HATASI';
    if (/user_already_exists|email_exists/.test(ek)) kod = 'AD_ALINMIS';
    else if (/invalid_credentials/.test(ek)) kod = 'HATALI_GIRIS';
    else if (/weak_password/.test(ek)) kod = 'GECERSIZ_SIFRE';
    else if (/validation_failed|email_address_invalid|email_address_not_authorized/.test(ek) || /email.*invalid/i.test(ileti)) kod = 'ADRES_RED';
    else if (/over_.*rate_limit/.test(ek) || durum === 429) kod = 'COK_ISTEK';
    else if (durum === 401 || /PGRST301|PGRST303/.test(ek) || /jwt/i.test(ileti)) kod = 'OTURUM_BITTI';
    return hata(kod, MESAJ[kod], { http: durum, ayrinti: ileti });
  }
  // GoTrue oturum yanıtından saklanacak alanlar
  function supaOturum(g, ad) {
    if (!g || !g.access_token) throw h('DOGRULAMA_ACIK');
    var u = g.user || {};
    return {
      ad: (u.user_metadata && u.user_metadata.ad) || ad, token: g.access_token, yenileme: g.refresh_token || '',
      bitis: g.expires_at ? g.expires_at * 1000 : Date.now() + (g.expires_in || 3600) * 1000, uid: u.id || ''
    };
  }
  var yenileSoz = null;
  // Geçerli erişim jetonu; süresi dolmak üzereyse yenileme jetonuyla tazele (tek uçuşta)
  function jeton(o) {
    if (o.token && o.bitis && Date.now() < o.bitis - 60000) return Promise.resolve(o.token);
    if (yenileSoz) return yenileSoz;
    if (!o.yenileme) return Promise.reject(h('OTURUM_BITTI', { http: 401 }));
    yenileSoz = supaIstek('POST', '/auth/v1/token?grant_type=refresh_token', { refresh_token: o.yenileme }).then(function (r) {
      var y = supaOturum(r.govde, o.ad), g = oturumOku() || o;
      g.token = y.token; g.yenileme = y.yenileme || g.yenileme; g.bitis = y.bitis;
      oturumYaz(g);
      return y.token;
    }, function (e) {
      if (e && (e.http === 400 || e.http === 401 || e.http === 403)) throw h('OTURUM_BITTI', { http: 401 });
      throw e;
    }).then(function (v) { yenileSoz = null; return v; }, function (e) { yenileSoz = null; throw e; });
    return yenileSoz;
  }
  var supa = {
    kayitOl: function (ad, sifre) {
      return supaIstek('POST', '/auth/v1/signup', { email: adEposta(ad), password: sifre, data: { ad: ad } }).then(function (r) { return supaOturum(r.govde, ad); });
    },
    girisYap: function (ad, sifre) {
      return supaIstek('POST', '/auth/v1/token?grant_type=password', { email: adEposta(ad), password: sifre }).then(function (r) { return supaOturum(r.govde, ad); });
    },
    cikis: function (o) {
      return jeton(o).then(function (t) { return supaIstek('POST', '/auth/v1/logout?scope=local', {}, t); }).then(function () {}, function () {});
    },
    yukle: function (o) {
      return jeton(o).then(function (t) {
        return supaIstek('GET', '/rest/v1/ilerleme?select=durum,surum,guncelleme&limit=1', undefined, t);
      }).then(function (r) {
        var s = r.govde && r.govde[0];
        return s && s.durum ? { durum: s.durum, surum: s.surum || 0, guncelleme: s.guncelleme } : null;
      });
    },
    kaydet: function (o, durum, beklenen, secenek) {
      return jeton(o).then(function (t) {
        return supaIstek('POST', '/rest/v1/rpc/ilerleme_yaz', { p_durum: durum, p_beklenen: beklenen == null ? null : beklenen }, t, secenek);
      }).then(function (r) {
        var g = r.govde || {};
        if (g.tamam === false) throw hata('CAKISMA', 'İlerleme başka bir yerde değişmiş.', { sunucu: { durum: g.durum, surum: g.surum, guncelleme: g.guncelleme } });
        return { surum: g.surum, guncelleme: g.guncelleme };
      });
    },
    degerlendir: function (o, k) {
      return jeton(o).then(function (t) {
        return supaIstek('POST', '/rest/v1/degerlendirme?on_conflict=user_id,dava_id',
          { dava_id: k.dava, yildiz: k.yildiz, yorum: k.yorum || null, ad: o.ad, olusturma: k.tarih },
          t, { tercih: 'resolution=ignore-duplicates,return=minimal' });
      }).then(function () { return true; });
    }
  };

  function arka() { return TUR === TUR_SUPA ? supa : TUR === TUR_REST ? rest : yerel; }

  /* =========================================================
     Oturum
     ========================================================= */
  function oturumOku() {
    var o = json(K.oturum);
    return o && o.ad ? o : null;
  }
  function oturumYaz(o) { return yazJson(K.oturum, o); }

  /* =========================================================
     İlerleme: yerel durum, özet, uygulama
     ========================================================= */
  function yerelDurum() { return { kayit: json(K.kayit) || {}, ayar: json(K.ayar) || {} }; }
  function ozet(durum) {
    var k = (durum && durum.kayit) || {}, y = 0, d = 0;
    Object.keys(k).forEach(function (id) { if (id.charAt(0) !== '_' && k[id] && typeof k[id] === 'object') d++; });
    var e = (k._kariyer && k._kariyer.enIyi) || {};
    Object.keys(e).forEach(function (id) { y += (e[id] && e[id].y) || 0; });
    return { dosya: d, yildiz: y, bos: !d && !y };
  }
  function yerelUygula(durum) {
    yazHam(K.kayit, JSON.stringify((durum && durum.kayit) || {}));
    yazHam(K.ayar, JSON.stringify((durum && durum.ayar) || {}));
  }
  function yedekle(etiket) {
    var d = yerelDurum();
    if (ozet(d).bos && !Object.keys(d.ayar).length) return null;
    var ad = 'arsiv-kayit-yedek-' + etiket + '-' + Date.now();
    yazJson(ad, d);
    // eski yedekleri temizle: en çok 3 tane kalsın
    try {
      var l = [];
      for (var i = 0; i < depo.length; i++) { var k = depo.key(i); if (k && k.indexOf('arsiv-kayit-yedek-') === 0) l.push(k); }
      l.sort();
      while (l.length > 3) sil(l.shift());
    } catch (e) { /* yok say */ }
    return ad;
  }
  function surumOku(ad) { var s = json(K.surum); return s && s.ad === adAnahtar(ad) ? (s.surum == null ? null : s.surum) : null; }
  function surumYaz(ad, surum) { yazJson(K.surum, { ad: adAnahtar(ad), surum: surum }); }
  function bekliyorMu() { return ham(K.bekliyor) === '1'; }
  function bekliyorYaz(v) { if (v) yazHam(K.bekliyor, '1'); else sil(K.bekliyor); }

  /* ---------- durum göstergesi ---------- */
  var son = { durum: 'yok', zaman: 0, mesaj: '' };   // yok | eslendi | bekliyor | hata
  function durumYaz(d, mesaj) {
    son = { durum: d, zaman: Date.now(), mesaj: mesaj || '' };
    bildir({ tip: 'durum', durum: son.durum, mesaj: son.mesaj });
  }

  /* ---------- sunucuya itme (kuyruklu, tek uçuşta) ---------- */
  var ucusta = null, tekrar = false, zamanlayici = null;
  function it(secenek) {
    var o = oturumOku();
    if (!o) return Promise.resolve(null);
    if (ucusta) { tekrar = true; return ucusta; }
    var durum = yerelDurum();
    var beklenen = surumOku(o.ad);
    ucusta = arka().kaydet(o, durum, beklenen, secenek).then(function (s) {
      surumYaz(o.ad, s.surum);
      bekliyorYaz(false);
      durumYaz('eslendi');
      return s;
    }, function (e) {
      if (e && e.kod === 'CAKISMA' && e.sunucu && e.sunucu.durum) return cakismaCoz(o, durum, e.sunucu, secenek);
      if (e && (e.kod === 'OTURUM_BITTI' || e.http === 401)) {
        bekliyorYaz(true);
        durumYaz('hata', MESAJ.OTURUM_BITTI);
        bildir({ tip: 'oturum-bitti' });
        return null;
      }
      bekliyorYaz(true);
      durumYaz(e && e.kod === 'AG_HATASI' ? 'bekliyor' : 'hata', e && e.message);
      clearTimeout(zamanlayici);
      zamanlayici = setTimeout(function () { it(); }, 30000);   // ağ/sunucu dönünce kendiliğinden yeniden dene
      return null;
    }).then(function (s) {
      ucusta = null;
      if (tekrar) { tekrar = false; return it(); }
      return s;
    });
    return ucusta;
  }
  // Aynı hesap iki yerden değişmiş: yıldızı çok olan kazanır, öbürü yedeklenir.
  function cakismaCoz(o, yerelD, sunucuD, secenek) {
    var yy = ozet(yerelD).yildiz, sy = ozet(sunucuD.durum).yildiz;
    if (yy >= sy) {
      surumYaz(o.ad, sunucuD.surum);
      return arka().kaydet(o, yerelD, sunucuD.surum, secenek).then(function (s) {
        surumYaz(o.ad, s.surum); bekliyorYaz(false); durumYaz('eslendi'); return s;
      });
    }
    var yedek = yedekle('yerel');
    yerelUygula(sunucuD.durum);
    surumYaz(o.ad, sunucuD.surum);
    bekliyorYaz(false);
    durumYaz('eslendi');
    bildir({ tip: 'yeniden-yukle', neden: 'cakisma', yedek: yedek });
    return null;
  }
  function planla() {
    if (!oturumOku()) return;
    bekliyorYaz(true);
    durumYaz('bekliyor');
    clearTimeout(zamanlayici);
    zamanlayici = setTimeout(function () { it(); }, BEKLEME);
  }
  function acil() {
    if (!oturumOku() || !bekliyorMu()) return;
    clearTimeout(zamanlayici);
    it({ keepalive: true });
  }

  /* ---------- Storage.setItem sarmalayıcısı ---------- */
  (function sar() {
    if (!setItemOrijinal || !depo) return;
    try {
      Storage.prototype.setItem = function (k, v) {
        var sonuc = setItemOrijinal.apply(this, arguments);
        try {
          if (this === depo && (k === K.kayit || k === K.ayar)) {
            yazHam('arsiv-kayit-zaman', String(Date.now()));
            planla();
          }
        } catch (e) { /* oyunu asla bozma */ }
        return sonuc;
      };
    } catch (e) { /* salt okunur: eşitleme olmaz, oyun sürer */ }
  })();
  window.addEventListener('pagehide', acil);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') acil(); });
  window.addEventListener('online', function () { if (oturumOku() && bekliyorMu()) it(); });

  /* =========================================================
     Eşitleme: girişte ve sayfa açılırken
     sonuç: { sonuc, yenidenYukle, yerel, sunucu }
       sonuc: 'ayni' | 'sunucudan' | 'sunucuya' | 'yeni' | 'cakisma'
     'cakisma' (misafir/başka hesap ilerlemesi ile hesabın ilerlemesi ikisi de dolu): kullanıcı seçer,
     sonra Sunucu.cakismaSec('sunucu' | 'yerel') çağrılır.
     ========================================================= */
  var bekleyenCakisma = null;
  function esitle(ilkGiris) {
    var o = oturumOku();
    if (!o) return Promise.resolve({ sonuc: 'ayni', yenidenYukle: false });
    var yerelD = yerelDurum(), yo = ozet(yerelD), sahip = ham(K.sahip) || '';
    var benim = sahip === adAnahtar(o.ad);
    return arka().yukle(o).then(function (s) {
      var lastSurum = surumOku(o.ad);
      if (!s) {
        // sunucuda bu hesabın kaydı yok
        if (!yo.bos && (benim || sahip === '')) {
          yazHam(K.sahip, adAnahtar(o.ad));
          return it().then(function () { return { sonuc: 'sunucuya', yenidenYukle: false, yerel: yo }; });
        }
        if (!yo.bos && !benim) { // başka hesabın kaydı bu cihazda: bu hesaba taşıma
          yedekle('onceki');
          yerelUygula({ kayit: {}, ayar: {} });
          yazHam(K.sahip, adAnahtar(o.ad)); bekliyorYaz(false);
          return { sonuc: 'yeni', yenidenYukle: true, yerel: yo };
        }
        yazHam(K.sahip, adAnahtar(o.ad));
        return { sonuc: 'ayni', yenidenYukle: false };
      }
      var so = ozet(s.durum);
      if (benim) {
        if (lastSurum === s.surum) {
          if (bekliyorMu()) return it().then(function () { return { sonuc: 'sunucuya', yenidenYukle: false, yerel: yo, sunucu: so }; });
          return { sonuc: 'ayni', yenidenYukle: false, yerel: yo, sunucu: so };
        }
        if (!bekliyorMu() || yo.bos) {
          if (JSON.stringify(s.durum.kayit || {}) === JSON.stringify(yerelD.kayit)) { surumYaz(o.ad, s.surum); return { sonuc: 'ayni', yenidenYukle: false, yerel: yo, sunucu: so }; }
          yerelUygula(s.durum); surumYaz(o.ad, s.surum); bekliyorYaz(false);
          return { sonuc: 'sunucudan', yenidenYukle: true, yerel: yo, sunucu: so };
        }
        // iki taraf da değişmiş
        return cakismaYonet(o, yerelD, s, yo, so, true);
      }
      // bu cihazdaki kayıt bu hesaba ait değil (misafir ya da başka hesap)
      if (yo.bos || (sahip !== '' && sahip !== adAnahtar(o.ad))) {
        if (sahip !== '' && !yo.bos) yedekle('onceki');
        yerelUygula(s.durum); surumYaz(o.ad, s.surum); bekliyorYaz(false);
        yazHam(K.sahip, adAnahtar(o.ad));
        return { sonuc: 'sunucudan', yenidenYukle: true, yerel: yo, sunucu: so };
      }
      // misafir ilerlemesi dolu ve hesapta da var
      return cakismaYonet(o, yerelD, s, yo, so, false);
    }).then(function (r) {
      if (r && r.sonuc !== 'cakisma' && !son.mesaj) durumYaz(bekliyorMu() ? 'bekliyor' : 'eslendi');
      return r;
    }, function (e) {
      durumYaz(e && e.kod === 'AG_HATASI' ? 'bekliyor' : 'hata', e && e.message);
      if (e && (e.kod === 'OTURUM_BITTI' || e.http === 401)) bildir({ tip: 'oturum-bitti' });
      return { sonuc: 'ayni', yenidenYukle: false, hata: e };
    });
  }
  function cakismaYonet(o, yerelD, s, yo, so, ayniHesap) {
    if (ayniHesap) { // sessiz çöz: yıldızı çok olan kalır
      return cakismaCoz(o, yerelD, { durum: s.durum, surum: s.surum }).then(function () {
        return { sonuc: 'sunucudan', yenidenYukle: yo.yildiz < so.yildiz, yerel: yo, sunucu: so };
      });
    }
    bekleyenCakisma = { o: o, yerelD: yerelD, s: s };
    return { sonuc: 'cakisma', yenidenYukle: false, yerel: yo, sunucu: so };
  }
  function cakismaSec(secim) {
    var b = bekleyenCakisma;
    if (!b) return Promise.resolve({ yenidenYukle: false });
    bekleyenCakisma = null;
    var ad = adAnahtar(b.o.ad);
    if (secim === 'sunucu') {
      yedekle('misafir');
      yerelUygula(b.s.durum); surumYaz(b.o.ad, b.s.surum); bekliyorYaz(false); yazHam(K.sahip, ad);
      return Promise.resolve({ yenidenYukle: true });
    }
    yazHam(K.sahip, ad);
    surumYaz(b.o.ad, b.s.surum);
    return it().then(function () { return { yenidenYukle: false }; });
  }

  /* =========================================================
     Genel arayüz
     ========================================================= */
  function girisOturumu(r) {
    var o = { ad: r.ad, tur: TUR, token: r.token || '' };
    if (r.yenileme) { o.yenileme = r.yenileme; o.bitis = r.bitis; o.uid = r.uid; }
    if (!oturumYaz(o)) throw h('TARAYICI');
    bildir({ tip: 'oturum', ad: o.ad });
    return o;
  }

  window.Sunucu = {
    tur: function () { return TUR; },
    ayar: function () { return { tur: TUR, adres: AYAR.adres || AYAR.url || '' }; },
    kayitOl: function (ad, sifre) {
      return Promise.resolve().then(function () { ad = girdiKontrol(ad, sifre); return arka().kayitOl(ad, sifre); })
        .then(function (r) { var o = girisOturumu(r); return { ad: o.ad }; });
    },
    girisYap: function (ad, sifre) {
      return Promise.resolve().then(function () { ad = girdiKontrol(ad, sifre); return arka().girisYap(ad, sifre); })
        .then(function (r) { var o = girisOturumu(r); return { ad: o.ad }; });
    },
    cikisYap: function () {
      var o = oturumOku();
      if (!o) return Promise.resolve({ yedek: false });
      clearTimeout(zamanlayici);
      var bitis = bekliyorMu() ? Promise.race([it(), gecikme(4000)]) : Promise.resolve();
      return bitis.then(function () {
        var yedek = null;
        if (bekliyorMu()) yedek = yedekle('cikis'); // gönderilememiş değişiklik: kaybolmasın
        return Promise.resolve(arka().cikis(o)).then(function () {}, function () {}).then(function () {
          sil(K.oturum); sil(K.kayit); sil(K.ayar); sil(K.surum); sil(K.bekliyor); sil('arsiv-kayit-zaman');
          yazHam(K.sahip, '');
          try { sessionStorage.removeItem('arsiv-girildi'); } catch (e) { /* yok say */ }
          durumYaz('yok');
          bildir({ tip: 'oturum', ad: null });
          return { yedek: !!yedek };
        });
      });
    },
    oturum: function () { var o = oturumOku(); return Promise.resolve(o ? { ad: o.ad, tur: o.tur } : null); },
    oturumHemen: function () { var o = oturumOku(); return o ? { ad: o.ad, tur: o.tur } : null; },
    ilerlemeKaydet: function (durum) {
      var o = oturumOku();
      if (!o) return Promise.reject(h('OTURUM_YOK'));
      return arka().kaydet(o, durum, surumOku(o.ad));
    },
    ilerlemeYukle: function () {
      var o = oturumOku();
      if (!o) return Promise.reject(h('OTURUM_YOK'));
      return arka().yukle(o);
    },
    esitle: esitle,
    cakismaSec: cakismaSec,
    // Değerlendirme gönderimi (degerlendirme.js). Yerel modda sunucu yok: reddeder, kuyrukta kalır.
    degerlendirmeGonder: function (k) {
      var o = oturumOku();
      if (!o) return Promise.reject(h('OTURUM_YOK'));
      var a = arka();
      if (!a.degerlendir) return Promise.reject(hata('SUNUCU_YOK', 'Bu modda sunucu yok.'));
      return a.degerlendir(o, k);
    },
    simdiKaydet: function () { clearTimeout(zamanlayici); return it(); },
    durum: function () { return { durum: son.durum, mesaj: son.mesaj, zaman: son.zaman, tur: TUR }; },
    ozet: ozet,
    yerelDurum: yerelDurum,
    dinle: function (f) { dinleyiciler.push(f); return function () { dinleyiciler = dinleyiciler.filter(function (x) { return x !== f; }); }; },
    ADLAR: { ad: adGecerli }
  };

  // Sahip işareti: ilk kez açılıyorsa ve zaten bir oturum varsa
  if (oturumOku() && ham(K.sahip) == null) yazHam(K.sahip, adAnahtar(oturumOku().ad));
})();
