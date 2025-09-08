(function() {
var self = {};

// note: redefining eval like this is not supported in strict mode, but will work in a `loose` function
var eval = function(code) {
  var backupSystem = window.System;
  try{
    window.System = self.System;
    window.eval(code); // indirect call of eval -- will always execute in the global scope and is much safer
  } finally {
    window.System = backupSystem;
 }
};

// copy s.js to here
// ... content of s.js ...

self.System.constructor.prototype.shouldFetch = function () { return true; };
window.HVSystemJS = self.System; // or maybe `window.HVSystemJS = self.System` to be a little simpler

})();