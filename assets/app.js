/* Shared helpers for the ONE SOUTH customer pages. */
var OS_APP = (function () {
  // The Apps Script JSON API (Execute as ops@, access Anyone). Override with ?api= for testing.
  var API_URL = new URLSearchParams(location.search).get('api') ||
    'https://script.google.com/macros/s/AKfycbx5rHuaqeH4u2bIMumQinRQD40yVqF5gazcbzQn2w3N9KPpQTsy1Vb_uMCAvaM0Ody3rw/exec';
  var TOKEN_KEY = 'os.passToken', PASS_KEY = 'os.passCache';

  /** text/plain on purpose: no CORS preflight, which Apps Script can't answer. */
  function api(body) {
    return fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json(); });
  }
  function show(el, text, kind) { el.textContent = text; el.className = 'msg show ' + (kind || 'err'); }
  function hide(el) { el.className = 'msg'; }
  function busy(btn, on, label) { btn.disabled = on; if (label) btn.textContent = label; }

  return {
    api: api, show: show, hide: hide, busy: busy,
    getToken: function () { try { return localStorage.getItem(TOKEN_KEY); } catch (e) { return null; } },
    setToken: function (t) { try { localStorage.setItem(TOKEN_KEY, t); } catch (e) {} },
    clear: function () { try { localStorage.removeItem(TOKEN_KEY); localStorage.removeItem(PASS_KEY); } catch (e) {} },
    getCachedPass: function () { try { return JSON.parse(localStorage.getItem(PASS_KEY) || 'null'); } catch (e) { return null; } },
    setCachedPass: function (p) { try { localStorage.setItem(PASS_KEY, JSON.stringify(p)); } catch (e) {} },
    NETWORK_MSG: 'We could not reach ONE SOUTH. Check your connection and try again.'
  };
})();
