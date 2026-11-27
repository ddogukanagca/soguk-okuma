/*
 * Yan yana iki belge (split-view) ve kırpıntıya sabitleme.
 * oyun.js yalnız küçük kancalar çağırır: BOLME.yenile(viewer), BOLME.eylem(act, el), BOLME.ikinciMi(id).
 * Bağlam: window.Oyun.baglam (oyun.js verir). Durum dosya kaydındadır: st.bolme = { doc, son }.
 *
 *  - Belge başlığında "Yan yana aç". İkinci bölmenin kendi belge seçicisi, "Kanıt olarak sun", "Sabitle" ve kapat düğmesi var.
 *  - "Sabitle": belgeyi sağ paneldeki Kırpıntılar'a iliştirir; kırpıntıdaki "Yan yana aç" onu ikinci bölmede açar
 *    (seçili pasaj kırpıntısıysa ilgili satır vurgulanır).
 *  - Listede Shift+tık (ya da Ctrl+tık) belgeyi doğrudan ikinci bölmede açar.
 *  - 1100 pikselden dar ekranda bölmeler üst üste, 700 pikselden darda sekmeli.
 */
(function () {
  'use strict';

  var kaydirma = { p1: 0, p2: 0, d1: null, d2: null };
  var sekme = 1;

  function C() { return window.Oyun && window.Oyun.baglam; }
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return C().esc(s); }

  function durum() { var c = C(); return c && c.aktif() ? c.aktif().st : null; }
  function acikBolme(st) { return !!(st && st.bolme && st.bolme.doc); }
  function ikinciMi(id) { var st = durum(); return acikBolme(st) && st.bolme.doc === id; }

  function secilebilir() {
    var c = C(), A = c.aktif();
    return c.sira().filter(function (id) { var b = c.belge(id); return b && b.tur !== 'kasa' && b.tur !== 'bulmaca'; });
  }

  // "Yan yana aç" önerisi: ilişkili belge çiftini akıllıca seç
  function oner(st) {
    var c = C(), A = c.aktif(), d = A.d, ana = st.son, b0 = c.belge(ana);
    var uygun = secilebilir();
    function gecerli(id) { return id && id !== ana && uygun.indexOf(id) !== -1; }
    if (st.bolme && gecerli(st.bolme.son)) return st.bolme.son;
    var liste = function (x) { return x == null ? [] : [].concat(x); };
    if (b0 && b0.tur === 'sorgu') {
      // bulunmamış bir çelişkinin kanıt belgesi
      var hedef = null;
      d.celiskiler.forEach(function (cl) {
        if (hedef || st.celiski.indexOf(cl.id) !== -1) return;
        var ids = liste(cl.ifade);
        if (!b0.satirlar.some(function (r) { return ids.indexOf(r.id) !== -1; })) return;
        liste(cl.kanit).forEach(function (k) { if (!hedef && gecerli(k)) hedef = k; });
      });
      if (hedef) return hedef;
      var olay = uygun.filter(function (id) { return gecerli(id) && c.belge(id).grup === 'Olay yeri'; })[0];
      if (olay) return olay;
    } else {
      var sorgu = uygun.filter(function (id) { return gecerli(id) && c.belge(id).tur === 'sorgu'; })[0];
      if (sorgu) return sorgu;
    }
    var i = uygun.indexOf(ana);
    return uygun.filter(gecerli).sort(function (a, b) { return Math.abs(uygun.indexOf(a) - i) - Math.abs(uygun.indexOf(b) - i); })[0] || null;
  }

  function ac(id, ekstra) {
    var c = C(), st = durum();
    if (!st || !c.belge(id)) return;
    st.bolme = { doc: id, son: id };
    sekme = 2;
    if (ekstra) st.bolme.vurgu = { satir: ekstra.satir || null, t: ekstra.t || null };
    c.okundu(id);
    c.yaz();
    c.yeniden();
  }
  function kapat() {
    var st = durum();
    if (!st || !st.bolme) return;
    st.bolme.doc = null;
    sekme = 1;
    C().yaz();
    C().yeniden();
  }

  function sabitle(id) {
    var c = C(), st = durum(), b = c.belge(id);
    if (!b) return;
    var var_ = st.kirpi.some(function (k) { return k.sabit && k.doc === id; });
    if (!var_) st.kirpi.push({ doc: id, sorgu: null, t: b.ad, etiket: 'Sabit belge', sabit: true });
    c.yaz();
    c.notlarGoster();
    c.bildirim(var_ ? 'Bu belge zaten sabitlenmiş. Kırpıntılar sekmesinde “Yan yana aç” ile açabilirsin.' : 'Belge kırpıntılara sabitlendi.');
  }

  function dugme(act, metin, ek, sinif) {
    return '<button type="button" class="' + (sinif || 'sun-btn bolme-d') + '" data-act="' + act + '"' + (ek || '') + '>' + metin + '</button>';
  }

  function barEkle(v, st) {
    var bar = $('.view-bar', v);
    if (!bar || $('.bolme-grup', bar)) return;
    var acik = acikBolme(st), g = document.createElement('div');
    g.className = 'bolme-grup';
    g.innerHTML = (acik ? dugme('bolme-kapat', 'Yan yanayı kapat') : dugme('bolme-ac', 'Yan yana aç')) +
      dugme('bolme-sabit1', 'Sabitle', ' title="Bu belgeyi sağ paneldeki Kırpıntılara sabitle"');
    bar.appendChild(g);
  }

  function ikinciPane(st) {
    var c = C(), id = st.bolme.doc, b = c.belge(id);
    var secenek = secilebilir().map(function (x) {
      return '<option value="' + x + '"' + (x === id ? ' selected' : '') + '>' + esc(c.belge(x).ad) + '</option>';
    }).join('');
    var sira = secilebilir(), no = sira.indexOf(id);
    var sunuldu = c.secim().kanit === id;
    var not = sunuldu ? '<p class="satir-not" role="status">' + (c.secim().satir ? 'Yalanlayan satır işaretlendi. Komisere götürebilirsin.' : 'Bu belgede ifadeyi yalanlayan satıra tıkla.') + '</p>' : '';
    var p = document.createElement('section');
    p.className = 'bolme-pane p2';
    p.setAttribute('aria-label', 'İkinci belge');
    p.innerHTML =
      '<div class="view-bar bolme-bar2">' +
      '<div class="bolme-sec"><button type="button" class="gez-btn" data-act="bolme-onceki" aria-label="Önceki belge">' + c.OK_SOL + '</button>' +
      '<select class="bolme-secici" aria-label="İkinci bölmede açık belge">' + secenek + '</select>' +
      '<button type="button" class="gez-btn" data-act="bolme-sonraki" aria-label="Sonraki belge">' + c.OK_SAG + '</button></div>' +
      '<div class="bolme-grup">' +
      dugme('bolme-sun', '<span class="etiket-delik" aria-hidden="true"></span>' + (sunuldu ? 'Kanıt olarak seçildi' : 'Kanıt olarak sun'), ' data-doc="' + id + '"', 'sun-btn bolme-d' + (sunuldu ? ' secili' : '')) +
      dugme('bolme-sabit2', 'Sabitle', ' title="Bu belgeyi sağ paneldeki Kırpıntılara sabitle"') +
      dugme('bolme-kapat', 'Kapat', ' aria-label="İkinci bölmeyi kapat"') +
      '</div></div>' + not +
      '<div class="bolme-kagit" data-pane-doc="' + id + '">' + c.kagit(b) + '</div>';
    return p;
  }

  function vurgula(p2, st) {
    var vg = st.bolme && st.bolme.vurgu;
    if (!vg) return;
    st.bolme.vurgu = null;
    var hedef = null;
    if (vg.satir) hedef = p2.querySelector('[data-s="' + vg.satir + '"]');
    if (!hedef && vg.t) {
      var norm = function (s) { return String(s).replace(/\s+/g, ' ').trim().toLowerCase(); };
      var aranan = norm(vg.t).slice(0, 60);
      var adaylar = p2.querySelectorAll('.paper p, .paper tr, .paper dd, .paper li');
      for (var i = 0; i < adaylar.length && !hedef; i++) if (norm(adaylar[i].textContent).indexOf(aranan) !== -1) hedef = adaylar[i];
    }
    if (hedef) {
      hedef.classList.add('bolme-vurgu');
      setTimeout(function () { try { hedef.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { hedef.scrollIntoView(); } }, 60);
    }
  }

  function yenile(v) {
    var c = C(), st = durum();
    if (!c || !st || !v) return;
    var cols = v.parentNode;
    var p1doc = st.son;
    if (!acikBolme(st) || !c.belge(st.bolme.doc) || st.acik.indexOf(st.bolme.doc) === -1) {
      if (st.bolme && st.bolme.doc) st.bolme.doc = null;
      v.classList.remove('bolmeli');
      if (cols) cols.classList.remove('bolme-acik');
      var eskiIp = document.querySelector('.index .bolme-ipucu'); if (eskiIp) eskiIp.remove();
      barEkle(v, st);
      kaydirma.d1 = p1doc;
      return;
    }
    // birinci bölme: mevcut içerik
    var p1 = document.createElement('section');
    p1.className = 'bolme-pane p1';
    p1.setAttribute('aria-label', 'Birinci belge');
    while (v.firstChild) p1.appendChild(v.firstChild);
    barEkle(p1, st);
    var p2 = ikinciPane(st);
    v.appendChild(p1);
    v.appendChild(p2);
    v.classList.add('bolmeli');
    v.setAttribute('data-sekme', String(sekme));
    if (cols) cols.classList.add('bolme-acik');
    // dar ekran sekmeleri
    var sk = document.createElement('div');
    sk.className = 'bolme-sekmeler';
    sk.innerHTML = '<button type="button" data-act="bolme-sek1" class="' + (sekme === 1 ? 'aktif' : '') + '">1. belge</button><button type="button" data-act="bolme-sek2" class="' + (sekme === 2 ? 'aktif' : '') + '">2. belge</button>';
    v.insertBefore(sk, p1);
    // kaydırma konumunu koru (aynı belge ise)
    if (kaydirma.d1 === p1doc) p1.scrollTop = kaydirma.p1;
    if (kaydirma.d2 === st.bolme.doc) p2.scrollTop = kaydirma.p2;
    kaydirma.d1 = p1doc; kaydirma.d2 = st.bolme.doc;
    p1.addEventListener('scroll', function () { kaydirma.p1 = p1.scrollTop; }, { passive: true });
    p2.addEventListener('scroll', function () { kaydirma.p2 = p2.scrollTop; }, { passive: true });
    vurgula(p2, st);
    // Shift/Ctrl+tık ipucu
    var h2 = document.querySelector('.index h2');
    if (h2 && !$('.bolme-ipucu', h2.parentNode)) {
      var ip = document.createElement('p');
      ip.className = 'bolme-ipucu';
      ip.textContent = 'Shift+tık: belgeyi ikinci bölmede aç';
      h2.insertAdjacentElement('afterend', ip);
    }
  }

  function eylem(a, el) {
    var c = C(), st = durum();
    if (!st) return false;
    if (a === 'bolme-ac') {
      var id = oner(st);
      if (!id) { c.bildirim('Yan yana açılacak başka bir belge yok.'); return true; }
      ac(id);
    } else if (a === 'bolme-kapat') kapat();
    else if (a === 'bolme-sabit1') sabitle(st.son);
    else if (a === 'bolme-sabit2') sabitle(st.bolme && st.bolme.doc);
    else if (a === 'bolme-sun') c.sunKal(el.getAttribute('data-doc'));
    else if (a === 'bolme-onceki' || a === 'bolme-sonraki') {
      var l = secilebilir(), i = l.indexOf(st.bolme.doc);
      if (!l.length) return true;
      ac(l[(i + (a === 'bolme-sonraki' ? 1 : -1) + l.length) % l.length]);
    } else if (a === 'bolme-sek1' || a === 'bolme-sek2') {
      sekme = a === 'bolme-sek1' ? 1 : 2;
      var v = $('#viewer');
      if (v) {
        v.setAttribute('data-sekme', String(sekme));
        [].forEach.call(v.querySelectorAll('.bolme-sekmeler button'), function (b) { b.classList.toggle('aktif', b.getAttribute('data-act') === a); });
      }
    } else if (a === 'bolme-kirp') {
      var k = st.kirpi[+el.getAttribute('data-i')];
      if (k && k.doc) ac(k.doc, k.sabit ? null : { satir: k.satir, t: k.t });
    } else return false;
    return true;
  }

  document.addEventListener('change', function (e) {
    var t = e.target;
    if (!t || !t.classList || !t.classList.contains('bolme-secici')) return;
    ac(t.value);
  });
  // Shift/Ctrl+tık ile listeden ikinci bölmede aç
  document.addEventListener('click', function (e) {
    if (!(e.shiftKey || e.ctrlKey || e.metaKey)) return;
    var b = e.target.closest && e.target.closest('#liste .doc-btn');
    if (!b || !C() || !durum()) return;
    var id = b.getAttribute('data-doc'), bb = C().belge(id);
    if (!bb || bb.tur === 'kasa' || bb.tur === 'bulmaca') return;
    e.preventDefault(); e.stopPropagation();
    ac(id);
  }, true);

  window.BOLME = { yenile: yenile, eylem: eylem, ikinciMi: ikinciMi, ac: ac, kapat: kapat };
})();
