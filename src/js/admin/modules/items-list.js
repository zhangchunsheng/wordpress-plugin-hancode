/**
 * Recovered from the Hancode distribution bundle (module 197).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module197() {
  window.HancodeItemsList ||
    (function (e, t, n) {
      const o = function (e) {
        ((this.container = n(e)),
          (this.category = "*"),
          (this.search_term = ""),
          (this.categories_list = this.container.find(
            ".hancode-items-filters",
          )),
          (this.search_input = this.container.find(
            ".hancode-items-search-input",
          )),
          (this.items = this.container.find(".hancode-list-item")),
          (this.banner = null),
          this.init());
      };
      ((o.prototype = {
        init: function () {
          this.should_init() &&
            (this.init_category_switch(),
            this.init_search(),
            this.show_connect_banner(),
            this.init_custom_event_handlers());
        },
        init_custom_event_handlers() {
          (this.container.on("hancode_reset_items", () => {
            this.reset_items();
          }),
            this.container.on("hancode_select_item", (e, t) => {
              this.set_item(t);
            }));
        },
        set_item(e) {
          this.reset_items();
          const t = this.items.filter(function () {
            return n(this).data("id") === e;
          });
          (this.items.removeClass("hancode-list-item-selected"),
            t.addClass("hancode-list-item-selected"));
          const o = t.data("categories"),
            i = o.length > 0 ? o[0] : "*";
          this.switch_to_category(i);
          const s = this.categories_list.find(`button[data-category="${i}"]`);
          this.switch_category_button(s);
          const r = t.find('input[type="radio"]');
          r.length > 0 && r.prop("checked", !0);
        },
        reset_items() {
          (this.search_input.val(""), (this.search_term = ""));
          const e = this.categories_list.find("button").first();
          (this.switch_to_category(e.data("category")),
            this.switch_category_button(e));
        },
        should_init: function () {
          return this.categories_list.length > 0;
        },
        init_category_switch: function () {
          const e = this;
          this.categories_list.on("click", "button", function () {
            const t = n(this);
            t.hasClass("hancode-active") ||
              (e.switch_to_category(t.data("category")),
              e.switch_category_button(t));
          });
        },
        switch_category_button: function (e) {
          (this.categories_list.find("button").removeClass("hancode-active"),
            e.addClass("hancode-active"));
        },
        switch_to_category: function (e) {
          ((this.category = e), this.filter_items());
        },
        filter_items: function () {
          let e;
          const t = this,
            o = this.items.filter(function () {
              return (
                "*" === t.category ||
                n(this).data("categories").indexOf(t.category) > -1
              );
            });
          if (t.search_term.length > 2) {
            const o = t.search_term.toLowerCase();
            e = this.items.filter(function () {
              return n(this).text().toLowerCase().indexOf(o) > -1;
            });
          } else e = o;
          (t.items.hide(), e.show(), this.update_banner_position());
        },
        init_search: function () {
          const e = this;
          this.search_input.on("keyup change search", function () {
            const t = n(this).val();
            ((e.search_term = t.length < 3 ? "" : t), e.filter_items());
          });
        },
        show_connect_banner: function () {
          const e = n("#tmpl-hancode-library-connect-banner");
          if (!e.length) return;
          const t = this.container.find(
            ".hancode-items-list-category .hancode-list-item:visible",
          );
          (t.length > 5 ? t.eq(5).after(e.html()) : t.last().after(e.html()),
            (this.banner = this.container.find(
              "#hancode-library-connect-banner",
            )));
        },
        update_banner_position: function () {
          const e = this.container.find(
            ".hancode-items-list-category .hancode-list-item:visible",
          );
          this.banner &&
            this.banner.length > 0 &&
            (e.length > 5
              ? this.banner.insertAfter(e.eq(5))
              : this.banner.insertAfter(e.last()));
        },
      }),
        n(e).ready(function () {
          n(".hancode-items-metabox").each(function () {
            new o(this);
          });
        }));
    })(document, window, jQuery);
}
