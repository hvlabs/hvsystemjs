(function () {
  var hostMode = document.body.getAttribute('data-host') === 'true';
  var results = [];
  function check(name, ok, detail) {
    results.push({ name: name, ok: !!ok, detail: detail });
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

  // Prove the CSP really forbids eval on this page
  var evalBlocked = false;
  try { eval('1'); } catch (e) { evalBlocked = e instanceof EvalError; }
  check('CSP blocks eval (no unsafe-eval)', evalBlocked);

  check('HVSystemJS is defined', typeof HVSystemJS === 'object' && typeof HVSystemJS.import === 'function');
  if (hostMode)
    check('window.System is the host\'s (untouched)', window.System && window.System.isHostSystem === true);
  else
    check('System is undefined', typeof System === 'undefined', 'typeof System = ' + typeof System);

  HVSystemJS.import(new URL('./mod-a.js', location.href).href).then(function (m) {
    check('HVSystemJS.import loads System.register modules', m.message === 'hello from mod-b via mod-a', m.message);
    if (hostMode)
      check('window.System still the host\'s after import', window.System && window.System.isHostSystem === true);
    else
      check('System still undefined after import', typeof System === 'undefined', 'typeof System = ' + typeof System);
  }, function (e) {
    check('HVSystemJS.import loads System.register modules', false, String(e));
  }).then(render);
})();
