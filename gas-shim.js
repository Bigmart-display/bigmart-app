/* ===== BIG MART DISPLAY CHECK – Google se baat karne wala pul (GitHub Pages ke liye) =====
   Purana code google.script.run use karta hai. Ye file wahi naam deti hai, par andar se
   Apps Script ke /exec link par POST bhejti hai (doPost API, Code.gs v3.0+). Isko mat badlo. */
(function () {
  var API = String(window.BM_API || '');
  function bad() { return !/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(API); }
  function send(fn, args, ok, fail) {
    if (bad()) { if (fail) fail(new Error('config.js me Apps Script ka /exec link nahi dala gaya')); return; }
    fetch(API, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify({fn: fn, args: args}), redirect: 'follow'})
      .then(function (r) { if (!r.ok) throw new Error('Server ' + r.status); return r.json(); })
      .then(function (o) { if (o && o.ok) { if (ok) ok(o.data); } else if (fail) fail(new Error((o && o.error) || 'Server error')); })
      .catch(function (e) { if (fail) fail(e instanceof Error ? e : new Error(String(e))); });
  }
  function runner(ok, fail) {
    return new Proxy({}, {get: function (t, k) {
      if (k === 'withSuccessHandler') return function (h) { return runner(h, fail); };
      if (k === 'withFailureHandler') return function (h) { return runner(ok, h); };
      if (k === 'withUserObject') return function () { return runner(ok, fail); };
      if (typeof k !== 'string') return undefined;
      return function () { send(k, Array.prototype.slice.call(arguments), ok, fail); };
    }});
  }
  window.google = window.google || {};
  window.google.script = {
    run: runner(null, null),
    url: {getLocation: function (cb) { var q = {}; new URLSearchParams(location.search).forEach(function (v, k) { q[k] = v; }); cb({parameter: q, parameters: {}, hash: location.hash.slice(1)}); }},
    host: {close: function () {}, setHeight: function () {}, setWidth: function () {}}
  };
  window.BM_PING = function () { return new Promise(function (res, rej) { send('ping', [], res, rej); }); };
})();
