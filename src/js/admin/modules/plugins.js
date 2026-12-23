/**
 * Recovered from the Hancode distribution bundle (module 960).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module960() {
  ((window.HancodePlugins =
    window.HancodePlugins ||
    (function (e, t, n) {
      const o = {
        l18n: t.hancode,
        init: function () {
          o.should_init() && o.init_install();
        },
        should_init: () => (
          (o.$install_buttons = n(".hancode-button-install-plugin")),
          o.$install_buttons.length > 0
        ),
        init_install() {
          o.$install_buttons.on("click", function (e) {
            e.preventDefault();
            const t = n(this);
            o.install_plugin(t);
          });
        },
        install_plugin(e) {
          const i = e.data("slug");
          i &&
            (o.show_button_spinner(e),
            n.post(
              ajaxurl,
              {
                action: "hancode_install_plugin",
                slug: i,
                _wpnonce: hancode.nonce,
                multisite: o.l18n.multisite,
              },
              function (i) {
                if (i.success) t.location.reload();
                else if ((o.hide_button_spinner(e), i.data.message)) {
                  const e = "<div class='excl-mark'>!</div>";
                  n.confirm({
                    title: !1,
                    content: e + i.data.message,
                    type: "blue",
                    buttons: {
                      ok: {
                        text: o.l18n.ok,
                        btnClass: "hancode-btn-confirm",
                        action: function () {},
                      },
                    },
                  });
                }
              },
            ));
        },
        show_button_spinner(e) {
          t.HancodeSpinner.show_button_spinner(e);
        },
        hide_button_spinner(e) {
          t.HancodeSpinner.hide_button_spinner(e);
        },
      };
      return o;
    })(document, window, jQuery)),
    HancodePlugins.init());
}
