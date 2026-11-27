/*
 * Görsel belgeler (A2): olay yeri krokisi (tur:'kroki') ve sorgu tutanaklarındaki dönem vesikalıkları.
 * Veri: gorsel-veri.js (window.GORSEL_VERI). oyun.js'ten ÖNCE yüklenir.
 *
 * oyun.js kancaları (hepsi tek satır):
 *   window.GORSEL.belgeHTML(b, d)   bilinmeyen belge türü için kâğıt HTML'i (kagitHTML sonu)
 *   window.GORSEL.portreHTML(b, d)  sorgu tutanağı başlığından sonra eklenen vesikalık
 *   window.GORSEL.ikon(tur)         dosya listesi simgesi
 *   window.GORSEL.kayitUyar(d, st)  eski kayıtlarda yeni görsel belgeyi açık belge listesine ekler
 */
(function () {
  'use strict';
  var V = window.GORSEL_VERI || {};
  var DAV = window.DAVALAR || [];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hash(s) { var h = 2166136261 >>> 0; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; }
  var sayac = 0;

  /* ---------- dava yılı ---------- */
  function davaYili(d) {
    var v = V[d.id];
    if (v && v.yil) return v.yil;
    var m = /(\d{4})\/\d{4}/.exec(d.no || '');
    if (m) return +m[1];
    for (var i = 0; i < d.belgeler.length; i++) {
      var b = d.belgeler[i];
      if (b.tur === 'rapor' && b.alanlar) {
        var t = b.alanlar.filter(function (a) { return /^tarih/i.test(a[0]); })[0];
        var y = t && /(19\d\d|20\d\d)/.exec(t[1]);
        if (y) return +y[1];
      }
    }
    return 2026;
  }
  function donem(yil) { return yil < 1975 ? 'eski' : (yil < 1995 ? 'orta' : (yil < 2010 ? 'yakin' : 'modern')); }

  /* ---------- belge bağlama (çalışma zamanı) ---------- */
  function baglan() {
    DAV.forEach(function (d) {
      var v = V[d.id];
      if (!v || !v.kroki) return;
      var id = d.id + '-kroki';
      if (d.belgeler.some(function (b) { return b.id === id; })) return;
      var ilk = d.belgeler[0];
      var yer = d.belgeler.filter(function (b) { return /olay yeri/i.test(b.grup); })[0] || ilk;
      var konum = d.belgeler.indexOf(yer) + 1;
      d.belgeler.splice(konum, 0, { id: id, grup: yer.grup, tur: 'kroki', ad: 'Olay yeri krokisi (Ek-1)', kroki: v.kroki, gorsel: true });
    });
  }
  baglan();

  function kayitUyar(d, st) {
    if (!d || !st || !st.acik) return;
    d.belgeler.forEach(function (b) {
      if (b.gorsel && !b.kilitli && st.acik.indexOf(b.id) === -1) {
        st.acik.push(b.id);
        if (st.yeniler && st.yeniler.indexOf(b.id) === -1) st.yeniler.push(b.id);
      }
    });
  }

  /* =========================================================
     KROKİ
     ========================================================= */
  var INK = '#2b2a27', ZEMIN = '#e6dbbf', KAGIT = '#f3ecd8', MOB = '#f6efdb', MOBK = '#6a5d46', TYPE = 'Courier Prime, Courier New, monospace';
  function ln(a, b, c, d, w, ex) { return '<line x1="' + a + '" y1="' + b + '" x2="' + c + '" y2="' + d + '" stroke-width="' + w + '"' + (ex || '') + '/>'; }
  function yazi(t, x, y, size, ex) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" text-anchor="middle" fill="#3d362b" stroke="' + ZEMIN + '" stroke-width="3.2" stroke-linejoin="round" paint-order="stroke" font-family="' + TYPE + '"' + (ex || '') + '>' + esc(t) + '</text>';
  }
  function tur(ad) {
    var a = String(ad).toLocaleLowerCase('tr');
    if (/sandalye/.test(a)) return 'sandalye';
    if (/yatak|karyola/.test(a)) return 'yatak';
    if (/küvet/.test(a)) return 'kuvet';
    if (/kanepe|koltuk/.test(a)) return 'kanepe';
    if (/soba/.test(a)) return 'soba';
    if (/sandık|valiz|torba/.test(a)) return 'sandik';
    if (/komodin|dolap|dolab|çekmece/.test(a)) return 'dolap';
    if (/masa|sehpa/.test(a)) return 'masa';
    if (/^halı/.test(a)) return 'hali';
    if (/merdiven/.test(a)) return 'merdiven';
    if (/kolon|sütun|baca|direk/.test(a)) return 'kolon';
    return '';
  }
  function mobilyaSVG(e, tum, mk, lab) {
    var Y = function () { lab.push(yazi.apply(null, arguments)); return ''; };
    mk = mk || [];
    var x = e.x, y = e.y, w = e.w, h = e.h, t = tur(e.ad), s = '', cx = x + w / 2, cy = y + h / 2;
    var st = ' fill="' + MOB + '" stroke="' + MOBK + '" stroke-width="1.6"';
    var ince = ' fill="none" stroke="' + MOBK + '" stroke-width="1" stroke-linecap="round"';
    if (e.tur === 'yuvarlak') {
      s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + w / 2 + '" ry="' + h / 2 + '"' + st + '/><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + Math.max(2, w / 2 - 4) + '" ry="' + Math.max(2, h / 2 - 4) + '"' + ince + '/>';
      if (Math.min(w, h) > 44) s += Y(e.ad, cx, cy + 4, 11);
      else s += Y(e.ad, cx, y + h + 14, 10.5);
      return s;
    }
    if (t === 'hali') {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#d8c7a2" fill-opacity=".55" stroke="#8b7a55" stroke-width="1.2" stroke-dasharray="3 3"/><rect x="' + (x + 7) + '" y="' + (y + 7) + '" width="' + (w - 14) + '" height="' + (h - 14) + '" fill="none" stroke="#8b7a55" stroke-width=".8"/>' + Y(e.ad, cx, cy + 4, 10.5, ' opacity=".8"');
    }
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (t === 'masa' || t === 'sandalye' ? 3 : 2) + '"' + st + '/>';
    if (t === 'yatak') {
      var pl = Math.min(30, w * 0.2);
      if (w >= h) {
        var np = h > 90 ? 2 : 1, ph = (h - 12 - (np - 1) * 6) / np;
        for (var i = 0; i < np; i++) s += '<rect x="' + (x + 5) + '" y="' + (y + 6 + i * (ph + 6)) + '" width="' + pl + '" height="' + ph + '" rx="5" fill="#fffaf0" stroke="' + MOBK + '" stroke-width="1.2"/>';
        s += '<path d="M' + (x + pl + 12) + ' ' + (y + 4) + ' q10 ' + (h / 2 - 4) + ' 0 ' + (h - 8) + '"' + ince + '/>';
        s += Y(e.ad, x + w * 0.64, cy + 4, 11);
      } else {
        var ql = Math.min(26, h * 0.2), np2 = w > 90 ? 2 : 1, pw = (w - 12 - (np2 - 1) * 6) / np2;
        for (var j = 0; j < np2; j++) s += '<rect x="' + (x + 6 + j * (pw + 6)) + '" y="' + (y + 5) + '" width="' + pw + '" height="' + ql + '" rx="5" fill="#fffaf0" stroke="' + MOBK + '" stroke-width="1.2"/>';
        s += '<path d="M' + x + ' ' + (y + ql + 12) + ' H' + (x + w) + '"' + ince + '/>' + Y(e.ad, cx, y + h * 0.66, 11);
      }
      return s;
    }
    if (t === 'masa') {
      s += '<rect x="' + (x + 5) + '" y="' + (y + 5) + '" width="' + (w - 10) + '" height="' + (h - 10) + '" rx="2"' + ince + '/>';
    } else if (t === 'kuvet') {
      s += '<rect x="' + (x + 5) + '" y="' + (y + 5) + '" width="' + (w - 10) + '" height="' + (h - 10) + '" rx="' + Math.min(14, h / 3) + '" fill="#eef2ee" stroke="' + MOBK + '" stroke-width="1.2"/><circle cx="' + (x + 14) + '" cy="' + cy + '" r="2.6"' + ince + '/>' + ln(x + w - 4, y + 12, x + w - 4, y + h - 12, 3, ' stroke="' + MOBK + '"');
      return s + Y(e.ad, cx + 6, cy + 4, 10.5);
    } else if (t === 'kanepe') {
      if (w >= h) {
        var bk = Math.min(14, h * 0.25), kl = Math.min(12, w * 0.1);
        s += '<rect x="' + (x + 3) + '" y="' + (y + 3) + '" width="' + (w - 6) + '" height="' + bk + '" rx="4"' + ince + '/><rect x="' + (x + 3) + '" y="' + (y + 3) + '" width="' + kl + '" height="' + (h - 6) + '" rx="4"' + ince + '/><rect x="' + (x + w - 3 - kl) + '" y="' + (y + 3) + '" width="' + kl + '" height="' + (h - 6) + '" rx="4"' + ince + '/>';
        if (w > 90) s += ln(cx, y + 3 + bk, cx, y + h - 3, 1, ' stroke="' + MOBK + '"');
      } else s += '<rect x="' + (x + 3) + '" y="' + (y + 3) + '" width="' + Math.min(14, w * 0.25) + '" height="' + (h - 6) + '" rx="4"' + ince + '/>';
    } else if (t === 'soba') {
      s += '<circle cx="' + (x + w - 14) + '" cy="' + (y + 14) + '" r="' + Math.min(8, w / 6) + '" fill="#9a8f78" stroke="' + MOBK + '" stroke-width="1.2"/><rect x="' + (x + 8) + '" y="' + (y + h - 16) + '" width="' + Math.max(6, w - 16) + '" height="6" rx="1"' + ince + '/>';
    } else if (t === 'sandik') {
      s += ln(x + 4, y + h * 0.38, x + w - 4, y + h * 0.38, 1, ' stroke="' + MOBK + '"') + '<rect x="' + (cx - 4) + '" y="' + (y + h * 0.38 - 3) + '" width="8" height="7" rx="1.5" fill="' + MOBK + '"/>';
    } else if (t === 'dolap') {
      if (w >= h) s += ln(cx, y + 2, cx, y + h - 2, 1, ' stroke="' + MOBK + '"') + '<circle cx="' + (cx - 5) + '" cy="' + cy + '" r="1.5" fill="' + MOBK + '"/><circle cx="' + (cx + 5) + '" cy="' + cy + '" r="1.5" fill="' + MOBK + '"/>';
      else s += ln(x + 2, cy, x + w - 2, cy, 1, ' stroke="' + MOBK + '"') + '<circle cx="' + cx + '" cy="' + (cy - 5) + '" r="1.5" fill="' + MOBK + '"/><circle cx="' + cx + '" cy="' + (cy + 5) + '" r="1.5" fill="' + MOBK + '"/>';
    } else if (t === 'merdiven') {
      var v = h > w, n = (v ? h : w) / 12;
      for (var k = 1; k < n; k++) s += v ? ln(x, y + k * 12, x + w, y + k * 12, 1, ' stroke="' + MOBK + '"') : ln(x + k * 12, y, x + k * 12, y + h, 1, ' stroke="' + MOBK + '"');
    } else if (t === 'kolon') {
      s += ln(x + 3, y + 3, x + w - 3, y + h - 3, 1.2, ' stroke="' + MOBK + '"') + ln(x + w - 3, y + 3, x + 3, y + h - 3, 1.2, ' stroke="' + MOBK + '"');
    } else if (t === 'sandalye') {
      var m = null, md = 1e9;
      tum.forEach(function (o) { if (tur(o.ad) === 'masa') { var dd = Math.abs(o.x + o.w / 2 - cx) + Math.abs(o.y + o.h / 2 - cy); if (dd < md) { md = dd; m = o; } } });
      var dx = m ? (m.x + m.w / 2) - cx : 0, dy = m ? (m.y + m.h / 2) - cy : -1, bw = 5;
      if (Math.abs(dy) * (m ? m.w : 1) >= Math.abs(dx) * (m ? m.h : 1)) s += '<rect x="' + x + '" y="' + (dy < 0 ? y + h - bw : y) + '" width="' + w + '" height="' + bw + '" rx="2" fill="' + MOBK + '"/>';
      else s += '<rect x="' + (dx < 0 ? x + w - bw : x) + '" y="' + y + '" width="' + bw + '" height="' + h + '" rx="2" fill="' + MOBK + '"/>';
      return s;
    }
    var uzn = String(e.ad).length * 6.6 + 8, fs = 11;
    if (h > w * 1.8 && uzn > w) { lab.push('<text transform="translate(' + (cx + 4) + ' ' + cy + ') rotate(-90)" font-size="10.5" text-anchor="middle" fill="#3d362b" stroke="' + ZEMIN + '" stroke-width="3" paint-order="stroke" font-family="' + TYPE + '">' + esc(e.ad) + '</text>'); return s; }
    if (uzn > w) fs = Math.max(8.5, 11 * (w - 6) / uzn);
    var tw = String(e.ad).length * 0.6 * fs + 4;
    if (tw > w + 8 && h >= 30) return s + Y(e.ad, cx, y + h + 13, 10);
    var lx = cx, vur = function (px) { return mk.some(function (m) { return Math.abs(m[0] - px) < tw / 2 + 14 && Math.abs(m[1] - (cy + 1)) < 20; }); };
    if (vur(lx)) { var alt = [x + tw / 2 + 2, x + w - tw / 2 - 2].filter(function (px) { return px - tw / 2 >= x - 2 && !vur(px); }); if (alt.length) lx = alt[0]; else if (h >= 30) return s + Y(e.ad, cx, y + h + 13, 10); }
    return s + Y(e.ad, lx, cy + 4, fs);
  }

  var SILUET = '<circle cx="0" cy="-37" r="10"/><path d="M-9 -25 L-24 -22 L-38 -8 L-34 -3 L-21 -12 L-17 6 L-14 40 L-14 52 L-5 52 L-2 22 L0 18 L2 22 L5 52 L14 52 L14 40 L17 6 L21 -12 L34 -3 L38 -8 L24 -22 L9 -25 Z"/>';
  function insanSiluet(c) {
    return '<g transform="translate(' + c.x + ' ' + c.y + ') rotate(' + (c.aci || 0) + ')" stroke-linejoin="round" stroke-linecap="round" fill="none">' +
      '<g stroke="#5a4b33" stroke-opacity=".35" stroke-width="4.6" transform="translate(1.2 1.6)">' + SILUET + '</g>' +
      '<g stroke="#fffdf4" stroke-width="2.6" fill="rgba(255,253,244,.16)">' + SILUET + '</g></g>';
  }

  function krokiSVG(k, uid) {
    var W = k.w || 800, H = k.h || 520, s = '', od = k.odalar || [];
    s += '<svg class="gr-kroki-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(k.ad) + ' krokisi">';
    s += '<defs><filter id="gw' + uid + '" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.4"/></filter>' +
      '<filter id="gk' + uid + '" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 .42  0 0 0 0 .32  0 0 0 0 .16  0 0 0 .55 -.18"/></filter>' +
      '<filter id="gl' + uid + '" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012 .02" numOctaves="3" seed="21"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .4  0 0 0 0 .18  0 0 0 .9 -.32"/></filter>' +
      '<radialGradient id="gv' + uid + '" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#8b6b36" stop-opacity="0"/><stop offset="1" stop-color="#8b6b36" stop-opacity=".28"/></radialGradient>' +
      '<pattern id="gg' + uid + '" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#b9ab88" stroke-width=".5" opacity=".35"/></pattern></defs>';
    s += '<rect width="' + W + '" height="' + H + '" fill="' + KAGIT + '"/><rect width="' + W + '" height="' + H + '" filter="url(#gl' + uid + ')" opacity=".55"/><rect width="' + W + '" height="' + H + '" filter="url(#gk' + uid + ')" opacity=".5"/><rect width="' + W + '" height="' + H + '" fill="url(#gg' + uid + ')"/>';
    s += '<line x1="' + W / 2 + '" y1="0" x2="' + W / 2 + '" y2="' + H + '" stroke="#8b7a55" stroke-width="1" opacity=".18"/>';
    var mnx = 1e9, mny = 1e9, mxx = -1e9, mxy = -1e9;
    od.forEach(function (o) { mnx = Math.min(mnx, o.x); mny = Math.min(mny, o.y); mxx = Math.max(mxx, o.x + o.w); mxy = Math.max(mxy, o.y + o.h); });
    od.forEach(function (o) { s += '<rect x="' + o.x + '" y="' + o.y + '" width="' + o.w + '" height="' + o.h + '" fill="' + ZEMIN + '"/><rect x="' + o.x + '" y="' + o.y + '" width="' + o.w + '" height="' + o.h + '" filter="url(#gl' + uid + ')" opacity=".25"/>'; });
    var ZW = 7, IW = 3.2;
    s += '<g filter="url(#gw' + uid + ')" stroke="' + INK + '" stroke-linecap="round" fill="none">';
    od.forEach(function (o) {
      var r = o.x + o.w, b = o.y + o.h;
      [[o.x, o.y, r, o.y, Math.abs(o.y - mny) < 1], [o.x, b, r, b, Math.abs(b - mxy) < 1], [o.x, o.y, o.x, b, Math.abs(o.x - mnx) < 1], [r, o.y, r, b, Math.abs(r - mxx) < 1]].forEach(function (q) {
        s += ln(q[0], q[1], q[2], q[3], q[4] ? ZW : IW);
      });
    });
    (k.duvarlar || []).forEach(function (l) { s += ln(l[0], l[1], l[2], l[3], IW + 0.6); });
    (k.kapilar || []).forEach(function (a) {
      if (a.yon === 'd') s += '<rect x="' + (a.x - 6) + '" y="' + a.y + '" width="12" height="' + a.w + '" fill="' + ZEMIN + '" stroke="none"/>';
      else s += '<rect x="' + a.x + '" y="' + (a.y - 6) + '" width="' + a.w + '" height="12" fill="' + ZEMIN + '" stroke="none"/>';
    });
    (k.pencereler || []).forEach(function (a) {
      if (a.yon === 'd') s += '<rect x="' + (a.x - 5) + '" y="' + a.y + '" width="10" height="' + a.w + '" fill="#dbe6e6" stroke="' + INK + '" stroke-width="1.4"/>' + ln(a.x, a.y, a.x, a.y + a.w, 1.4, ' stroke="#4f6d78"') + ln(a.x - 5, a.y + a.w / 2, a.x + 5, a.y + a.w / 2, 1.2);
      else s += '<rect x="' + a.x + '" y="' + (a.y - 5) + '" width="' + a.w + '" height="10" fill="#dbe6e6" stroke="' + INK + '" stroke-width="1.4"/>' + ln(a.x, a.y, a.x + a.w, a.y, 1.4, ' stroke="#4f6d78"') + ln(a.x + a.w / 2, a.y - 5, a.x + a.w / 2, a.y + 5, 1.2);
    });
    s += '</g>';
    (k.kapilar || []).forEach(function (a) {
      var w = a.w, ya = ' fill="none" stroke="' + INK + '" stroke-width="1" stroke-dasharray="4 3" opacity=".75"';
      if (a.yon === 'd') s += '<path d="M' + (a.x + w) + ' ' + a.y + ' A' + w + ' ' + w + ' 0 0 1 ' + a.x + ' ' + (a.y + w) + '"' + ya + '/>' + ln(a.x, a.y, a.x + w, a.y, 2.4, ' stroke="' + INK + '" stroke-linecap="round"');
      else s += '<path d="M' + a.x + ' ' + (a.y + w) + ' A' + w + ' ' + w + ' 0 0 0 ' + (a.x + w) + ' ' + a.y + '"' + ya + '/>' + ln(a.x, a.y, a.x, a.y + w, 2.4, ' stroke="' + INK + '" stroke-linecap="round"');
    });
    var es = k.esyalar || [], sira = es.filter(function (e) { return tur(e.ad) === 'hali'; }).concat(es.filter(function (e) { return tur(e.ad) !== 'hali'; }));
    var mk = (k.deliller || []).map(function (d) { return [d.x, d.y]; });
    var lab = [];
    sira.forEach(function (e) { s += mobilyaSVG(e, es, mk, lab); });
    var etik = lab.join('');
    od.forEach(function (o) {
      s += '<text x="' + (o.x + 12) + '" y="' + (o.y + 22) + '" font-size="13" font-weight="700" letter-spacing="1.6" fill="#4a4033" stroke="' + ZEMIN + '" stroke-width="3.4" stroke-linejoin="round" paint-order="stroke" font-family="' + TYPE + '">' + esc(String(o.ad).toLocaleUpperCase('tr')) + '</text>';
    });
    (k.yazilar || []).forEach(function (y) {
      s += '<text x="' + y.x + '" y="' + y.y + '" font-size="' + Math.max(12, y.boy || 12) + '" text-anchor="middle" fill="#5b523f" font-style="italic" stroke="' + KAGIT + '" stroke-width="3" paint-order="stroke" font-family="' + TYPE + '"' + (y.aci ? ' transform="rotate(' + y.aci + ' ' + y.x + ' ' + y.y + ')"' : '') + '>' + esc(y.t) + '</text>';
    });
    if (k.ceset) s += insanSiluet(k.ceset);
    s += etik;
    var yer = [], aci = [0, 180, 90, 270, 45, 225, 135, 315];
    (k.deliller || []).forEach(function (e) {
      var px = e.x, py = e.y, i = 0;
      var cakis = function (x, y) {
        return yer.some(function (q) { return Math.hypot(q[0] - x, q[1] - y) < 36; }) || od.some(function (o) { return x > o.x - 6 && x < o.x + 24 + String(o.ad).length * 9.4 && y > o.y - 6 && y < o.y + 36; });
      };
      while (cakis(px, py) && i < 24) {
        var a = aci[i % 8] * Math.PI / 180, dr = 36 + 18 * Math.floor(i / 8);
        px = Math.max(18, Math.min(W - 18, e.x + dr * Math.cos(a))); py = Math.max(18, Math.min(H - 30, e.y + dr * Math.sin(a))); i++;
      }
      yer.push([px, py]);
      var kay = (px !== e.x || py !== e.y);
      s += '<g class="gr-isaret" data-no="' + e.no + '" tabindex="0" role="button" aria-label="Delil ' + e.no + ': ' + esc(e.ad) + '" onclick="window.GORSEL.sec(this)" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();window.GORSEL.sec(this)}">' +
        (kay ? '<line x1="' + e.x + '" y1="' + e.y + '" x2="' + px + '" y2="' + py + '" stroke="#8f2a22" stroke-width="1.4"/><circle cx="' + e.x + '" cy="' + e.y + '" r="3" fill="#8f2a22"/>' : '') +
        '<circle cx="' + px + '" cy="' + py + '" r="24" fill="transparent"/>' +
        '<g class="gr-isaret-g" style="transform-origin:' + px + 'px ' + py + 'px"><circle cx="' + px + '" cy="' + (py + 1.5) + '" r="13" fill="#3a2a10" opacity=".22"/>' +
        '<circle class="gr-isaret-ic" cx="' + px + '" cy="' + py + '" r="13" fill="#fff8f0" stroke="#8f2a22" stroke-width="2.4"/>' +
        '<text x="' + px + '" y="' + (py + 5) + '" font-size="14" font-weight="700" text-anchor="middle" fill="#8f2a22" font-family="Archivo, Arial, sans-serif">' + e.no + '</text></g></g>';
    });
    if (k.kuzey) s += '<g transform="translate(' + (W - 50) + ' 50)" fill="' + INK + '" font-family="' + TYPE + '"><circle r="26" fill="none" stroke="' + INK + '" stroke-width="1" opacity=".5"/><path d="M0 -22 L8 4 L0 -3 L-8 4 Z"/><text y="20" font-size="13" text-anchor="middle" font-weight="700">K</text></g>';
    s += '<text x="20" y="' + (H - 14) + '" font-size="12" fill="#5b523f" font-family="' + TYPE + '">' + esc(k.olcek || 'Ölçeksiz kroki') + '</text>';
    s += '<rect x="1.5" y="1.5" width="' + (W - 3) + '" height="' + (H - 3) + '" fill="url(#gv' + uid + ')" pointer-events="none"/>';
    return s + '</svg>';
  }

  function krokiHTML(b, d) {
    var k = b.kroki, uid = ++sayac;
    var h = '<article class="paper kroki gr-kroki" data-gr-kroki="' + esc(b.id) + '">';
    h += '<div class="p-head"><p class="kurum">Asayiş Şube, Cinayet Büro. Olay yeri krokisi (Ek-1)</p><h2>' + esc(k.ad) + '</h2>' + (k.yer ? '<p class="gr-yer">' + esc(k.yer) + '</p>' : '') + '</div>';
    h += '<figure class="gr-sahne">' + krokiSVG(k, uid) + '</figure>';
    h += '<p class="gr-kay">Krokiyi yatay kaydırabilirsin.</p>';
    h += '<p class="gr-ipucu">Krokideki numaralı işaretlere ya da aşağıdaki listeye dokun: delilin açıklaması altta açılır.</p>';
    h += '<ol class="gr-liste">' + (k.deliller || []).map(function (e) {
      return '<li><button type="button" class="gr-satir" data-no="' + e.no + '" onclick="window.GORSEL.sec(this)"><span class="gr-no">' + e.no + '</span><span>' + esc(e.ad) + '</span></button></li>';
    }).join('') + '</ol>';
    h += '<div class="gr-detay" role="status" aria-live="polite"><p class="gr-detay-bos">Henüz bir delil seçilmedi.</p></div>';
    h += '<span class="gr-damga" aria-hidden="true">Delil</span>';
    // delil verisi (belge bağları için)
    h += '<script type="application/json" class="gr-veri">' + JSON.stringify((k.deliller || []).map(function (e) {
      var belge = e.belge && d.belgeler.filter(function (x) { return x.id === e.belge; })[0];
      return { no: e.no, ad: e.ad, not: e.not || '', belge: belge && !belge.kilitli ? belge.id : '', belgeAd: belge && !belge.kilitli ? belge.ad : '' };
    })).replace(/</g, '\\u003c') + '</script>';
    return h + '</article>';
  }

  function sec(el) {
    var kok = el.closest('.gr-kroki');
    if (!kok) return;
    var no = el.getAttribute('data-no');
    var v = [];
    try { v = JSON.parse(kok.querySelector('.gr-veri').textContent); } catch (e) { /* veri yok */ }
    var e = v.filter(function (x) { return String(x.no) === String(no); })[0];
    [].forEach.call(kok.querySelectorAll('[data-no]'), function (n) { n.classList.toggle('secili', n.getAttribute('data-no') === String(no)); });
    var det = kok.querySelector('.gr-detay');
    if (!e) return;
    det.innerHTML = '<h3><span class="gr-no">' + e.no + '</span> ' + esc(e.ad) + '</h3><p>' + esc(e.not) + '</p>' +
      (e.belge ? '<button type="button" class="sun-btn gr-belge-btn" data-act="ac" data-doc="' + esc(e.belge) + '">İlgili belge: ' + esc(e.belgeAd) + '</button>' : '');
  }

  /* =========================================================
     PORTRE: dönemine göre vesikalık (siyah-beyaz → sepya → renkli → modern kimlik)
     ========================================================= */
  var HAIR = {
    kisa: 'M32 42 C30 20 70 20 68 42 C64 32 36 32 32 42 Z',
    yan: 'M31 44 C29 19 71 18 69 42 C62 30 50 34 44 28 C40 33 34 36 31 44 Z',
    geri: 'M32 40 C31 21 69 21 68 40 C63 27 37 27 32 40 Z',
    seyrek: 'M33 38 C36 27 64 27 67 38 C60 33 40 33 33 38 Z',
    daginik: 'M31 40 C29 17 71 15 69 40 C66 31 61 35 57 28 C52 34 45 27 41 33 C38 29 34 34 31 40 Z',
    uzun: 'M31 46 C28 18 72 18 69 46 L73 94 L62 92 L64 58 C58 43 42 43 36 58 L38 92 L27 94 Z',
    omuz: 'M31 46 C28 18 72 18 69 46 L71 74 L64 72 L64 55 C58 41 42 41 36 55 L36 72 L29 74 Z',
    topuz: 'M32 42 C31 22 69 22 68 42 C62 33 38 33 32 42 Z M50 11 a8.5 8.5 0 1 0 .1 0 Z',
    at: 'M32 42 C30 20 70 20 68 42 C64 32 36 32 32 42 Z M66 33 C82 41 80 70 71 80 C73 63 71 50 64 41 Z',
    orgu: 'M31 44 C29 19 71 18 69 44 C62 32 38 32 31 44 Z M66 46 C75 60 73 80 66 94 L60 92 C66 76 66 62 62 48 Z',
    kel: 'M32 50 C30 42 33 37 37 35 L37 51 Z M68 50 C70 42 67 37 63 35 L63 51 Z'
  };
  var SAC_RENK = { koyu: '#1c1511', kumral: '#4a3222', kul: '#8d8778', beyaz: '#d8d4ca', sarisin: '#b79a5a', kizil: '#8a3d22' };
  var TENLER = ['#e8c7a4', '#d9ab80', '#c48f64', '#a87250'];
  var GIYSI = {
    gomlek: ['#86a0bd', '#cfd6dc', '#9fb08a'], kazak: ['#6b4f3a', '#4d5a6b', '#7a3f3a'], takim: ['#2b2c36', '#33332d', '#3a2e2b'],
    ceket: ['#4a4636', '#5a4a3a', '#3d4650'], bluz: ['#8a4b61', '#4f6f7a', '#a0825a'], mont: ['#3b4a3a', '#2f3f55', '#54483a']
  };

  function portreParam(d, id, supheli, yilBelge) {
    var v = V[d.id], o = (v && v.portre && v.portre[id]) || null;
    var h = hash(d.id + ':' + id);
    var p = { cins: 'n', yas: 0, sac: null, sacRenk: null, gozluk: false, biyik: false, sakal: '', giysi: null, ten: null, yil: yilBelge };
    var yas = supheli && /^(\d{1,2})\b/.exec(supheli.rol || '');
    p.yas = yas ? +yas[1] : 30 + (h % 35);
    if (o) { for (var k in o) { if (o.hasOwnProperty(k)) p[k] = o[k]; } }
    if (!o) {
      // tanımsız kişi: yalnız yaştan ve kimlikten türeyen, cinsiyet belirtmeyen kısa saçlı jenerik portre
      var nt = ['kisa', 'yan', 'geri', 'seyrek', 'daginik'];
      p.sac = nt[h % nt.length];
      p.sacRenk = p.yas >= 62 ? 'beyaz' : (p.yas >= 48 ? (h % 2 ? 'kul' : 'koyu') : (h % 3 ? 'koyu' : 'kumral'));
      p.gozluk = (h >>> 3) % 4 === 0;
      p.giysi = ['gomlek', 'kazak', 'ceket', 'mont'][(h >>> 5) % 4];
    }
    if (p.ten == null) p.ten = (h >>> 7) % 4 === 3 ? 2 : (h >>> 7) % 4 === 2 ? 1 : 0;
    if (!p.giysi) p.giysi = 'gomlek';
    if (!p.sacRenk) p.sacRenk = 'koyu';
    if (!p.sac) p.sac = 'kisa';
    p.h = h;
    return p;
  }

  function portreSVG(p, era, uid) {
    var cilt = TENLER[Math.min(3, p.ten)], renk = SAC_RENK[p.sacRenk] || SAC_RENK.koyu;
    var giysiR = GIYSI[p.giysi][p.h % 3];
    var arka = { eski: '#9b9b95', orta: '#b3a183', yakin: '#4f7fb8', modern: '#e6e9ec' }[era];
    var s = '<svg class="gr-p-svg" viewBox="0 0 100 125" xmlns="http://www.w3.org/2000/svg">';
    s += '<defs>';
    s += '<radialGradient id="gb' + uid + '" cx=".5" cy=".38" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient>';
    if (era === 'eski') s += '<filter id="gf' + uid + '" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="1.25" intercept="-.08"/><feFuncG type="linear" slope="1.25" intercept="-.08"/><feFuncB type="linear" slope="1.25" intercept="-.08"/></feComponentTransfer><feGaussianBlur stdDeviation=".55"/></filter>';
    if (era === 'orta') s += '<filter id="gf' + uid + '" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".393 .769 .189 0 .02  .349 .686 .168 0 .01  .272 .534 .131 0 0  0 0 0 1 0"/><feComponentTransfer><feFuncR type="linear" slope=".92" intercept=".08"/><feFuncG type="linear" slope=".9" intercept=".07"/><feFuncB type="linear" slope=".85" intercept=".08"/></feComponentTransfer><feGaussianBlur stdDeviation=".4"/></filter>';
    if (era === 'yakin') s += '<filter id="gf' + uid + '" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="1.15"/></filter>';
    if (era === 'eski' || era === 'orta') s += '<filter id="gn' + uid + '"><feTurbulence type="fractalNoise" baseFrequency=".95" numOctaves="2" seed="' + (p.h % 90) + '"/><feColorMatrix type="saturate" values="0"/></filter>';
    s += '</defs>';
    s += '<g' + (era === 'modern' ? '' : ' filter="url(#gf' + uid + ')"') + '>';
    s += '<rect width="100" height="125" fill="' + arka + '"/><rect width="100" height="125" fill="url(#gb' + uid + ')"/>';
    if (era === 'modern') s += '<path d="M0 100 Q50 80 100 100 V125 H0Z" fill="#d6dade" opacity=".7"/>';
    // omuz ve giysi
    s += '<path d="M6 125 C8 98 28 89 50 89 C72 89 92 98 94 125 Z" fill="' + giysiR + '"/>';
    if (p.giysi === 'takim') s += '<path d="M40 89 L50 108 L60 89 Z" fill="#e9e6df"/><path d="M47 92 L53 92 L55 110 L50 116 L45 110 Z" fill="' + (p.h % 2 ? '#7a2a2a' : '#2a3a5a') + '"/><path d="M30 92 L40 89 L47 125 L24 125 Z M70 92 L60 89 L53 125 L76 125 Z" fill="#000" opacity=".18"/>';
    else if (p.giysi === 'gomlek') s += '<path d="M38 89 L50 104 L62 89 L56 86 L50 94 L44 86 Z" fill="#f1efe8"/>';
    else if (p.giysi === 'kazak') s += '<path d="M36 88 C42 98 58 98 64 88 L60 84 C55 90 45 90 40 84 Z" fill="#000" opacity=".22"/>';
    else if (p.giysi === 'bluz') s += '<path d="M36 89 L50 102 L64 89 L58 85 L50 92 L42 85 Z" fill="#f1ece4"/>';
    else if (p.giysi === 'ceket') s += '<path d="M34 90 L44 86 L50 125 L22 125 Z M66 90 L56 86 L50 125 L78 125 Z" fill="#000" opacity=".2"/><path d="M44 86 L50 100 L56 86 Z" fill="#e9e6df"/>';
    else if (p.giysi === 'mont') s += '<path d="M34 90 C40 84 60 84 66 90 L64 97 C58 92 42 92 36 97 Z" fill="#000" opacity=".28"/>';
    // boyun
    s += '<path d="M42 66 L58 66 L59 90 C54 96 46 96 41 90 Z" fill="' + cilt + '"/><path d="M42 80 C47 86 53 86 58 80 L58 90 C53 94 47 94 42 90 Z" fill="#000" opacity=".16"/>';
    // arka uzun saç
    if (p.sac === 'uzun' || p.sac === 'omuz') s += '<path d="' + HAIR[p.sac] + '" fill="' + renk + '"/>';
    // kulaklar ve baş
    s += '<ellipse cx="33.5" cy="52" rx="3" ry="5" fill="' + cilt + '"/><ellipse cx="66.5" cy="52" rx="3" ry="5" fill="' + cilt + '"/>';
    s += '<ellipse cx="50" cy="48" rx="17" ry="21.5" fill="' + cilt + '"/>';
    s += '<path d="M36 56 C38 70 62 70 64 56 C60 66 40 66 36 56 Z" fill="#000" opacity=".07"/>';
    // sakal
    if (p.sakal === 'tam') s += '<path d="M33 52 C34 75 46 74 50 74 C54 74 66 75 67 52 C62 66 38 66 33 52 Z" fill="' + renk + '"/>';
    if (p.sakal === 'kirli') s += '<path d="M34 54 C36 71 46 70 50 70 C54 70 64 71 66 54 C62 65 38 65 34 54 Z" fill="' + renk + '" opacity=".4"/>';
    // saç
    if (p.sac !== 'uzun' && p.sac !== 'omuz') s += '<path d="' + HAIR[p.sac] + '" fill="' + renk + '"/>';
    else s += '<path d="M33 40 C36 28 64 28 67 40 C62 34 38 34 33 40 Z" fill="' + renk + '"/>';
    // yüz hatları: bilerek belirsiz
    s += '<g opacity=".5" fill="#2a1d15"><ellipse cx="43" cy="47.5" rx="2.6" ry="1.3"/><ellipse cx="57" cy="47.5" rx="2.6" ry="1.3"/></g>';
    s += '<g opacity=".28" stroke="#2a1d15" stroke-width="1.1" fill="none" stroke-linecap="round"><path d="M39 43.5 Q43 42 47 43.5 M53 43.5 Q57 42 61 43.5"/><path d="M50 49 L49 56 Q50 57.5 52 56.5"/><path d="M44.5 62 Q50 64.5 55.5 62"/></g>';
    if (p.yas >= 55) s += '<g opacity=".14" stroke="#2a1d15" stroke-width="1" fill="none"><path d="M42 57 Q40 62 43 65 M58 57 Q60 62 57 65 M40 40 Q50 38 60 40"/></g>';
    if (p.biyik) s += '<path d="M42 59.5 C46 56.5 54 56.5 58 59.5 C54 62.5 46 62.5 42 59.5 Z" fill="' + renk + '"/>';
    if (p.gozluk) s += '<g fill="none" stroke="#2b2622" stroke-width="1.5" opacity=".85"><rect x="36.5" y="43" width="12" height="9" rx="3"/><rect x="51.5" y="43" width="12" height="9" rx="3"/><path d="M48.5 47 H51.5 M36.5 46 L33.5 45 M63.5 46 L66.5 45"/></g>';
    if (p.cins === 'k') s += '<circle cx="33.5" cy="57.5" r="1.5" fill="#d8c39a"/><circle cx="66.5" cy="57.5" r="1.5" fill="#d8c39a"/>';
    s += '</g>';
    // dönem katmanları
    if (era === 'eski') s += '<rect width="100" height="125" filter="url(#gn' + uid + ')" opacity=".38" style="mix-blend-mode:multiply"/><rect width="100" height="125" fill="url(#gb' + uid + ')" opacity=".55"/>';
    if (era === 'orta') s += '<rect width="100" height="125" filter="url(#gn' + uid + ')" opacity=".2" style="mix-blend-mode:multiply"/><rect width="100" height="125" fill="#e9d9b0" opacity=".14"/><rect width="100" height="125" fill="url(#gb' + uid + ')" opacity=".4"/>';
    if (era === 'yakin') s += '<path d="M0 0 L100 0 L100 30 Q50 18 0 30Z" fill="#fff" opacity=".07"/>';
    if (era === 'modern') s += '<g opacity=".08" stroke="#2b3a55" stroke-width=".6" fill="none"><path d="M0 8 Q25 0 50 8 T100 8 M0 16 Q25 8 50 16 T100 16"/></g><circle cx="86" cy="112" r="9" fill="none" stroke="#6a7f9a" stroke-width=".8" opacity=".35"/>';
    return s + '</svg>';
  }

  function sorguKisi(b, d) {
    var ad = String(b.ad || ''), kisi = String(b.kisi || '');
    var s = d.supheliler.filter(function (x) { return ad.toLowerCase().indexOf(x.ad.toLowerCase()) !== -1; })[0] ||
      d.supheliler.filter(function (x) { return kisi && (x.ad === kisi || x.ad.split(' ')[0] === kisi.split(' ')[0]); })[0] || null;
    return s;
  }
  var ONBELLEK = {};
  function portreHTML(b, d) {
    if (!b || b.tur !== 'sorgu' || !d) return '';
    var s = sorguKisi(b, d);
    var id = s ? s.id : 'tanik-' + String(b.kisi || b.ad).toLowerCase().replace(/[^a-zçğıöşü]/g, '');
    var my = /\((?:[^)]*?)(19\d\d|20\d\d)[^)]*\)/.exec(String(b.ad || ''));
    var yil = (V[d.id] && V[d.id].portre && V[d.id].portre[id] && V[d.id].portre[id].yil) || (my ? +my[1] : davaYili(d));
    var era = donem(yil);
    var anahtar = d.id + '|' + id + '|' + era;
    if (ONBELLEK[anahtar]) return ONBELLEK[anahtar];
    var p = portreParam(d, id, s, yil);
    var ad = (s ? s.ad : (b.kisi || '')).split(' ');
    var baslik = era === 'modern' ? 'Kimlik fotoğrafı' : (era === 'yakin' ? 'Vesikalık' : 'Vesikalık, ' + yil);
    var html = '<figure class="gr-portre gr-e-' + era + '" role="img" aria-label="' + esc((s ? s.ad : b.kisi) + ': ' + baslik + ' (jenerik çizim)') + '">' +
      portreSVG(p, era, ++sayac) + '<figcaption>' + esc(baslik) + '</figcaption></figure>';
    ONBELLEK[anahtar] = html;
    return html;
  }

  /* ---------- oyun.js kancaları ---------- */
  var IKON = '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" d="M2 2.5h12v11H2z M2 7.5h7 M9 2.5v11 M5.5 10.5h1.5 M11.5 5l1 1 M12.5 5l-1 1"/></svg>';
  function belgeHTML(b, d) {
    if (b && b.tur === 'kroki') return krokiHTML(b, d);
    return '';
  }

  /* ---------- doğrulama (araçlar için) ---------- */
  function dogrula(d) {
    var h = [], ids = d.belgeler.map(function (x) { return x.id; });
    var v = V[d.id];
    if (!v) return h;
    if (v.kroki) {
      var k = v.kroki, no = {};
      if (!(k.odalar || []).length) h.push('kroki: oda yok: ' + d.id);
      (k.deliller || []).forEach(function (e) {
        if (no[e.no]) h.push('kroki: tekrarlayan delil no: ' + d.id + ' ' + e.no);
        no[e.no] = 1;
        if (!e.not) h.push('kroki: delil açıklaması yok: ' + d.id + ' ' + e.no);
        if (e.belge) {
          var bb = d.belgeler.filter(function (x) { return x.id === e.belge; })[0];
          if (!bb) h.push('kroki: bağlı belge yok: ' + d.id + ' ' + e.belge);
          else if (bb.kilitli) h.push('kroki: bağlı belge kilitli: ' + d.id + ' ' + e.belge);
        }
      });
    }
    Object.keys(v.portre || {}).forEach(function (sid) {
      if (!d.supheliler.some(function (s) { return s.id === sid; })) h.push('portre: şüpheli yok: ' + d.id + ' ' + sid);
    });
    return h;
  }

  window.GORSEL = {
    veri: V, belgeHTML: belgeHTML, portreHTML: portreHTML, ikon: function (tur) { return tur === 'kroki' ? IKON : ''; },
    kayitUyar: kayitUyar, sec: sec, dogrula: dogrula, davaYili: davaYili, donem: donem, portreSVG: portreSVG, portreParam: portreParam,
    baglan: baglan, krokiSVG: krokiSVG
  };
})();
