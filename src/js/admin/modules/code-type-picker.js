/**
 * Recovered from the Hancode distribution bundle (module 695).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module695() {
  (jQuery(function (e) {
    HancodeCodeTypePicker.init();
  }),
    (window.HancodeCodeTypePicker = (function (e, t, n) {
      const o = {
        hidePicker: function () {
          o.body.removeClass("hancode-code-type-picker-visible");
        },
        findElements: function () {
          ((o.snippet_type_dropdown = n("#hancode_snippet_type")),
            (o.snippet_type_holder = n("#hancode_snippet_type-holder")),
            (o.backdrop = n("#hancode-code-type-picker-backdrop")),
            (o.close = n("#hancode-close-code-type-picker")),
            (o.body = n("body")),
            (o.code_type_list = n("#hancode-code-type-list")));
        },
        init: function () {
          o.findElements();
          const e = new URLSearchParams(t.location.search);
          (o.body.hasClass("hancode-new-snippet") &&
            !e.has("ai_generate") &&
            o.showPicker(),
            o.snippet_type_holder.click(function (e) {
              (e.preventDefault(), e.stopPropagation(), o.showPicker());
            }),
            o.backdrop.click(function () {
              o.hidePicker();
            }),
            o.close.click(function () {
              o.hidePicker();
            }),
            o.code_type_list.on("click", ".hancode-code-type", function (e) {
              e.preventDefault();
              const t = n(this).data("code-type");
              (o.snippet_type_dropdown.val(t).trigger("change"),
                n(".hancode-code-type").removeClass(
                  "hancode-code-type-selected",
                ),
                n(this).addClass("hancode-code-type-selected"),
                o.hidePicker());
            }));
        },
        showPicker: function () {
          (o.code_type_list.find(".hancode-code-type").each(function () {
            n(this).data("code-type") === o.snippet_type_dropdown.val()
              ? n(this).addClass("hancode-code-type-selected")
              : n(this).removeClass("hancode-code-type-selected");
          }),
            o.body.addClass("hancode-code-type-picker-visible"));
        },
      };
      return o;
    })(document, window, jQuery)));
}
