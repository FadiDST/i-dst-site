/* The versions of our digital cards. A version changes the picture on top, the lines on it, a news line, the text beneath and what is shown. Fadi makes them in nolo.
   The page asks our database for the one record that is meant for everybody (pub/live). If it does not answer, the card simply stays as it is. Every word is put in as plain text. */
(function () {
  var D = document, Q = function (s) { return D.querySelector(s); }, W = window.CARD, P = '', OK = ['a55b3e7097c3f53b39686ee13f76b219501a3b986bf954ce208763436ff2216f'], URL0 = 'https://firestore.googleapis.com/v1/projects/i-dock-60b8b/databases/(default)/documents/pub/live', BASE = {};
  var bn = Q('.ban'), t1 = Q('.tag b'), t2 = Q('.tag em'), nw = Q('#news'), en = Q('.tagl .tg>div:first-child b'), pn = Q('.tagl .tg>div:first-child p'), ar = Q('.tagl .ar b'), pa = Q('.tagl .ar p');
  var lines = function (el) { return [].reduce.call(el.childNodes, function (a, n) { if (n.nodeName === 'BR') return a + '|'; return a + (n.nodeName === 'EM' ? '*' + n.textContent + '*' : n.textContent); }, ''); };
  /* | starts a new line, *word* gets the orange */
  var put = function (el, t) { el.textContent = ''; String(t).split('|').forEach(function (l, i) { if (i) el.append(D.createElement('br')); l.split(/(\*[^*]+\*)/).forEach(function (x) { if (!x) return; if (/^\*.+\*$/.test(x)) { var m = D.createElement('em'); m.textContent = x.slice(1, -1); el.append(m); } else el.append(x); }); }); };
  BASE = { l1: t1.textContent, l2: t2.textContent, b1: lines(en), p: pn.textContent, a1: lines(ar), ap: pa.textContent };
  var PIC = /^[a-z]{2,8}$/, HEX = /^#[0-9A-Fa-f]{6}$/, OWN = /^pic_[a-z0-9]{8}$/, JPG = /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/;
  function show(v) {
    v = v || {}; var g = v.bg || '', dark = 1; bn.className = 'ban'; bn.style.background = '';
    var pic = function (u) { bn.className = 'ban pic'; bn.style.background = 'linear-gradient(90deg,rgba(18,49,60,.10),rgba(18,49,60,.42) 45%,rgba(18,49,60,.86)),url(' + u + ') center/cover'; };
    if (PIC.test(g)) pic('../bg/' + g + '.jpg');
    else if (OWN.test(g)) { if (JPG.test(v.pic || '')) pic(v.pic); else fetch(URL0.replace(/live$/, g), { cache: 'force-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { var d = j && j.fields && j.fields.d && j.fields.d.stringValue; if (JPG.test(d || '')) pic(d); }).catch(function () {}); }
    else if (HEX.test(g)) { var n = parseInt(g.slice(1), 16); dark = ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 < 150; bn.style.background = g; if (!dark) bn.className = 'ban lt'; }
    var x = function (k) { return typeof v[k] === 'string' && v[k].trim() ? v[k] : BASE[k]; }; t1.textContent = x('l1'); t2.textContent = x('l2'); put(en, x('b1')); pn.textContent = x('p'); put(ar, x('a1')); pa.textContent = x('ap');
    nw.textContent = ''; if (v.ev || v.eva) { nw.append(v.ev || ''); var s = D.createElement('span'); s.lang = 'ar'; s.textContent = v.eva || ''; nw.append(s); } nw.classList.toggle('on', !!(v.ev || v.eva));
    var off = Array.isArray(v.off) ? v.off : [], h = function (sel, k) { [].forEach.call(D.querySelectorAll(sel), function (e) { e.classList.toggle('hid', off.indexOf(k) >= 0); }); };
    h('.who .arb', 'ar'); h('.chip[aria-controls=p-call],#p-call', 'call'); h('.chip[aria-controls=p-wa],#p-wa', 'wa'); h('.chip[aria-controls=p-mail],#p-mail', 'mail'); h('.chip[aria-controls=p-web],#p-web', 'web'); h('.hv .qr,.qrcap', 'qr'); h('.cta.now', 'now'); h('.cta.sch', 'sch'); h('.tagl', 'text');
    var ch = [].filter.call(D.querySelectorAll('.chips .chip'), function (x) { x.style.gridColumn = ''; return !x.classList.contains('hid'); }); if (ch.length % 2) ch[ch.length - 1].style.gridColumn = '1 / -1';
    var hv = Q('.hv'), c = Q('.ctas'); hv.classList.toggle('nq', off.indexOf('qr') >= 0); c.classList.toggle('one', (off.indexOf('now') >= 0) !== (off.indexOf('sch') >= 0)); hv.classList.toggle('hid', ['qr', 'now', 'sch'].every(function (k) { return off.indexOf(k) >= 0; }));
  }
  /* which version is on today: one with dates goes before the one that is always there */
  function pick(L) { var t = new Date(Date.now() + 108e5).toISOString().slice(0, 10), M = (Array.isArray(L) ? L : []).filter(function (v) { return v && (!v.who || !v.who.length || v.who.indexOf(W) >= 0); }), a = M.filter(function (v) { return v.from && v.from <= t && (!v.to || v.to >= t); })[0]; return a || M.filter(function (v) { return !v.from; })[0]; }
  if (parent === window) { fetch(URL0, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { var s = j && j.fields && j.fields.cards && j.fields.cards.stringValue; if (s) show(pick(JSON.parse(s))); }).catch(function () {}); return; }
  /* inside nolo, and only there: the address has to prove itself first */
  var hex = function (s) { return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (b) { return [].map.call(new Uint8Array(b), function (x) { return x.toString(16).padStart(2, '0'); }).join(''); }); };
  var act = function (m) { if (m.open) { try { sessionStorage.setItem('idst_ok', '1'); } catch (e) {} D.documentElement.classList.remove('lk'); var g = D.getElementById('gate'); if (g) g.remove(); } if (m.ver) show(m.ver); };
  addEventListener('message', function (e) { var m = e.data; if (!m || m.hv !== 'card') return; if (P) return e.origin === P && act(m); hex(e.origin).then(function (h) { if (OK.indexOf(h) < 0) return; P = e.origin; act(m); }); });
  D.addEventListener('click', function (e) { if (e.target.closest('a')) e.preventDefault(); }, true); parent.postMessage({ hv: 'card', here: 1, base: BASE, who: W }, '*');
})();
