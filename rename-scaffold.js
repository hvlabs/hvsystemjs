(function() {
var self = {};

// copy s.js to here
// ... content of s.js ...

var hvSystem = self.System;
var proto = hvSystem.constructor.prototype;
var MARK = 'data-hvsystemjs';

var createScript = proto.createScript;
proto.createScript = function (url) {
  var script = createScript.call(this, url);
  script.charset = 'utf-8';
  script.setAttribute(MARK, '');
  return script;
};

var hostSystem = window.System;
try {
  Object.defineProperty(window, 'System', {
    configurable: true,
    enumerable: false,
    get: function () {
      var cs = document.currentScript;
      return cs && cs.hasAttribute(MARK) ? hvSystem : hostSystem;
    },
    set: function (v) { hostSystem = v; }
  });
} catch (e) {
  if (typeof console !== 'undefined')
    console.warn('HVSystemJS: unable to scope window.System; System.register modules may not load', e);
}

window.HVSystemJS = hvSystem;

})();
