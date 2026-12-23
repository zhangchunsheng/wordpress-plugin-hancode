/**
 * Recovered from the Hancode distribution bundle (module 990).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module990() {
  "use strict";
  "function" != typeof Object.assign &&
    (Object.assign = function (e) {
      for (var t = [], n = 1; n < arguments.length; n++)
        t[n - 1] = arguments[n];
      if (!e) throw TypeError("Cannot convert undefined or null to object");
      for (
        var o = function (t) {
            t &&
              Object.keys(t).forEach(function (n) {
                return (e[n] = t[n]);
              });
          },
          i = 0,
          s = t;
        i < s.length;
        i++
      )
        o(s[i]);
      return e;
    });
}
