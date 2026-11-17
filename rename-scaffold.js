(function() {
// Shadow `self` so s.js installs its loader on this private object
// instead of the real global (`envGlobal.System = new SystemJS()`).
var self = {};

// copy s.js to here
// ... content of s.js ...

var hvSystem = self.System;
var proto = hvSystem.constructor.prototype; // private SystemJS class, not shared with any host copy
var MARK = 'data-hvsystemjs';

// Tag every <script> this loader injects so we can recognise it while it runs.
var createScript = proto.createScript;
proto.createScript = function (url) {
  var script = createScript.call(this, url);
  script.setAttribute(MARK, '');
  return script;
};

// System.register bundles call the global `System.register(...)` at their top level.
// Expose HVSystemJS as `window.System` only while one of our own scripts is executing
// (document.currentScript is the injected tag); everyone else sees the host's value.
// This replaces the old fetch + eval path, so no CSP 'unsafe-eval' is needed.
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
  // window.System is non-configurable (host used a top-level `var System`).
  if (typeof console !== 'undefined')
    console.warn('HVSystemJS: unable to scope window.System; System.register modules may not load', e);
}

window.HVSystemJS = hvSystem;

})();
