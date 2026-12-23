/**
 * Recovered from the Hancode distribution bundle (module 967).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module967() {
  (
    window.HancodeAdminSettings ||
    (function (e, t, n) {
      const o = {
        init: function () {
          o.should_init() && (o.init_auto_height_toggle(), o.init_select2());
        },
        should_init: () => n("body").hasClass("hancode-settings"),
        init_auto_height_toggle() {
          const e = n("#editor_height_auto"),
            t = n("#hancode-editor-height");
          e.on("change", function () {
            n(this).is(":checked")
              ? t.prop("disabled", !0)
              : t.prop("disabled", !1);
          });
        },
        init_select2() {
          n(".hancode-select2").selectWoo();
        },
      };
      return o;
    })(document, window, jQuery)
  ).init();
}
