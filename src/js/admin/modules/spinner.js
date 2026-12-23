/**
 * Recovered from the Hancode distribution bundle (module 609).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module609() {
  (
    window.HancodeSpinner ||
    (function (e, t, n) {
      const o = {
        init() {
          ((t.HancodeSpinner = o), (o.spinner = n("#hancode-admin-spinner")));
        },
        show_button_spinner(e, t = "right") {
          e.prop("disabled", !0);
          const i = e.offset(),
            s = n("#adminmenuwrap").width(),
            r = n("#wpadminbar").height();
          let a = {};
          (o.spinner.show(),
            (a =
              "right" === t
                ? {
                    left: i.left - s + e.outerWidth(),
                    top:
                      i.top - r + e.outerHeight() / 2 - o.spinner.height() / 2,
                  }
                : {
                    left: i.left - s - o.spinner.outerWidth() - 20,
                    top:
                      i.top - r + e.outerHeight() / 2 - o.spinner.height() / 2,
                  }),
            o.spinner.css(a));
        },
        hide_button_spinner(e) {
          (e.prop("disabled", !1), o.spinner.hide());
        },
      };
      return o;
    })(document, window, jQuery)
  ).init();
}
