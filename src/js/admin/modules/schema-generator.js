/**
 * Recovered from the Hancode distribution bundle (module 481).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module481() {
  (
    window.HancodeSchemaGenerator ||
    (function (e, t, n) {
      const o = {
        l18n: t.hancode,
        init() {
          (o.bindEvents(),
            console.log("Schema Generator with Smart Tags initialized!"));
        },
        bindEvents() {
          (n(e).on(
            "click",
            ".hancode-media-library-button",
            o.openMediaLibrary,
          ),
            n(e).on(
              "focus",
              ".hancode-input-text, .hancode-input-textarea",
              function () {
                o.currentInputField = this;
              },
            ),
            n(e).on("click", ".hancode-insert-smart-tag", function (e) {
              const t = n(this)
                  .closest(".hancode-smart-tags")
                  .find(".hancode-smart-tags-dropdown"),
                o = t.data("upgrade-title");
              if (o)
                return (
                  e.preventDefault(),
                  e.stopImmediatePropagation(),
                  HancodeAdminNotices.show_pro_notice(
                    o,
                    t.data("upgrade-text"),
                    t.data("upgrade-link"),
                    t.data("upgrade-button"),
                  ),
                  !1
                );
            }));
        },
        openMediaLibrary(e) {
          e.preventDefault();
          const t = n(this),
            i = n("#" + t.data("target")),
            s = wp.media({
              title: o.l18n.select_image || "Select Image",
              button: { text: o.l18n.use_image || "Use Image" },
              multiple: !1,
            });
          (s.on("select", function () {
            const e = s.state().get("selection").first().toJSON();
            i.val(e.url).trigger("change");
          }),
            s.open());
        },
        insertAtCursor(e, t) {
          if (e.selectionStart || 0 === e.selectionStart) {
            const n = e.selectionStart,
              o = e.selectionEnd;
            ((e.value =
              e.value.substring(0, n) +
              t +
              e.value.substring(o, e.value.length)),
              (e.selectionStart = n + t.length),
              (e.selectionEnd = n + t.length));
          } else e.value += t;
          (n(e).trigger("change"), e.focus());
        },
      };
      return o;
    })(document, window, jQuery)
  ).init();
}
