/**
 * Recovered from the Hancode distribution bundle (module 512).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module512() {
  (
    window.HancodeAdminWelcome ||
    (function (e, t, n) {
      const o = {
        init: function () {
          o.add_listener();
        },
        add_listener() {
          n("#wpbody-content").on("click", ".hancode-scroll-to", function (e) {
            e.preventDefault();
            const t = n(this).attr("href"),
              o = n(t);
            n("html, body").animate({ scrollTop: o.offset().top }, 700);
          });
        },
      };
      return o;
    })(document, window, jQuery)
  ).init();
}
