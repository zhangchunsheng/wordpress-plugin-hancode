/**
 * Recovered from the Hancode distribution bundle (module 405).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module405() {
  (
    window.HancodeHelp ||
    (function (e, t, n) {
      const o = {
        init: function () {
          o.should_init() &&
            (o.find_elements(),
            o.init_show(),
            o.init_close_button(),
            o.init_search(),
            o.init_accordion());
        },
        should_init: () => (
          (o.$overlay = n("#hancode-docs-overlay")),
          o.$overlay.length > 0
        ),
        find_elements() {
          ((o.$close_button = n("#hancode-help-close")),
            (o.$search = n("#hancode-help-search")),
            (o.$no_result = n("#hancode-help-no-result")),
            (o.$search_results = n("#hancode-help-result ul")),
            (o.$categories = n("#hancode-help-categories")));
        },
        init_close_button() {
          o.$close_button.on("click", function (e) {
            (e.preventDefault(), o.$overlay.fadeOut(200));
          });
        },
        init_show() {
          n(e).on("click", ".hancode-show-help", function (e) {
            (e.preventDefault(), o.$overlay.fadeIn(200));
          });
        },
        init_accordion() {
          (o.$categories.on(
            "click",
            ".hancode-help-category header",
            function () {
              const e = n(this).closest(".hancode-help-category");
              o.toggle_category(e);
            },
          ),
            o.$categories.on("click", ".viewall", function (e) {
              (e.preventDefault(),
                n(this).closest(".hancode-help-docs").find("div").slideDown(),
                n(this).hide());
            }));
        },
        toggle_category(e) {
          (e.toggleClass("open"), e.find(".hancode-help-docs").slideToggle());
        },
        init_search() {
          (o.$search.on("keyup", "input", o.input_search),
            o.$search.on(
              "click",
              "#hancode-help-search-clear",
              o.clear_search,
            ));
        },
        input_search() {
          o.$search_results.html("");
          const e = n(this).val().toLowerCase(),
            t = n("#hancode-help-categories .hancode-help-docs li").filter(
              function () {
                return (
                  n(this)
                    .text()
                    .toLowerCase()
                    .indexOf("" + e) > -1
                );
              },
            );
          (e.length > 2 && t.clone().appendTo(o.$search_results),
            0 === t.length ? o.$no_result.show() : o.$no_result.hide(),
            o.$search.toggleClass("hancode-search-empty", !e));
        },
        clear_search() {
          o.$search.find("input").val("").trigger("keyup");
        },
      };
      return o;
    })(document, window, jQuery)
  ).init();
}
