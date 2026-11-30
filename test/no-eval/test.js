(function () {
  var mode = document.body.getAttribute('data-mode');
  var hostMode = mode === 'host';
  var results = [];
  function check(name, ok, detail) {
    results.push({ name: name, ok: !!ok, detail: detail });
  }
  function checkGlobal(suffix) {
    if (hostMode)
      check('window.System is the host\'s' + suffix, window.System && window.System.isHostSystem === true);
    else
      check('System is undefined' + suffix, typeof System === 'undefined', 'typeof System = ' + typeof System);
  }
  function url(path) {
    return new URL(path, location.href).href;
  }
  function render() {
    window.__results = results;
    var ul = document.getElementById('results');
    results.forEach(function (r) {
      var li = document.createElement('li');
      li.textContent = (r.ok ? 'PASS  ' : 'FAIL  ') + r.name + (r.detail ? '  (' + r.detail + ')' : '');
      li.className = r.ok ? 'pass' : 'fail';
      ul.appendChild(li);
    });
    var all = results.every(function (r) { return r.ok; });
    document.getElementById('summary').textContent = all ? 'ALL PASSED' : 'FAILURES';
    document.getElementById('summary').className = all ? 'pass' : 'fail';
  }

  var evalBlocked = false;
  try { eval('1'); } catch (e) { evalBlocked = e instanceof EvalError; }
  check('CSP blocks eval (no unsafe-eval)', evalBlocked);
  check('HVSystemJS is defined', typeof HVSystemJS === 'object' && typeof HVSystemJS.import === 'function');
  checkGlobal('');
  if (mode === 'nocharset')
    check('page is not decoded as UTF-8', document.characterSet !== 'UTF-8', 'document.characterSet = ' + document.characterSet);

  var expectedText = '\u0928\u092e\u0938\u094d\u0924\u0947';

  HVSystemJS.import(url('./mod-a.js')).then(function (m) {
    check('HVSystemJS.import loads System.register modules', m.message === 'hello from mod-b via mod-a', m.message);
    return HVSystemJS.import(url('./mod-utf8.js?run=' + Date.now()));
  }).then(function (m) {
    check('non-ASCII module text decoded as UTF-8', m.text === expectedText, 'length ' + m.text.length + ', expected ' + expectedText.length);
    checkGlobal(' after import');
  }, function (e) {
    check('imports succeed', false, String(e));
  }).then(render);
})();
