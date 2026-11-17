System.register(['./mod-b.js'], function (_export) {
  var b;
  return {
    setters: [function (m) { b = m; }],
    execute: function () { _export('message', b.greeting + ' via mod-a'); }
  };
});
