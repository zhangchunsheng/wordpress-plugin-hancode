/**
 * Recovered from the Hancode distribution bundle (module 327).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module327() {
  (
    window.HancodeHeader ||
    (function (e, t, n) {
      const o = {
        init() {
          o.should_init() &&
            n(e).ready(function () {
              o.init_sticky_header();
            });
        },
        should_init: () =>
          n("#hancode_snippet_code").length > 0 ||
          n("#ihaf_insert_header").length > 0,
        init_sticky_header() {
          const e = n(".hancode-header-bottom"),
            o = e.height(),
            i = e.offset().top,
            s = e.parent();
          n(t).scroll(function () {
            const r = n(t).scrollTop();
            i < r + 32
              ? (e.addClass("hancode-sticky"), s.css("paddingBottom", o + "px"))
              : (e.removeClass("hancode-sticky"), s.css("paddingBottom", 0));
          });
        },
      };
      return o;
    })(document, window, jQuery)
  ).init();
}
