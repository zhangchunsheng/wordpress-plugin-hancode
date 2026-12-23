/**
 * Recovered from the Hancode distribution bundle (module 799).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module799() {
  jQuery(function (e) {
    const t = e(".hancode-smart-tags");
    let n;
    function o() {
      (n.removeClass("hancode-smart-tags-open"),
        e(document).off("click.hancode"));
    }
    (t.on("click", ".hancode-smart-tags-toggle", function (t) {
      t.preventDefault();
      const i = e(this).closest(".hancode-smart-tags");
      (i.toggleClass("hancode-smart-tags-open"),
        (n = i),
        e(document).on("click.hancode", function (t) {
          e(t.target).closest(".hancode-smart-tags").length || o();
        }),
        i.hasClass("hancode-smart-tags-open") &&
          i.find(".hancode-smart-tags-search-input").focus());
    }),
      t.on("hancode_close_smart_tags_dropdown", o),
      t.on("input", ".hancode-smart-tags-search-input", function () {
        const t = e(this).val().toLowerCase(),
          n = e(this).closest(".hancode-smart-tags-dropdown"),
          o = n.find(".hancode-smart-tags-category"),
          i = n.find(".hancode-smart-tags-no-results");
        let s = 0;
        (o.each(function () {
          const n = e(this),
            o = n.find(".hancode-smart-tag-category-label"),
            i = n.find("li:not(.hancode-smart-tag-category-label)");
          let r = !1;
          (i.each(function () {
            const n = e(this);
            -1 !== n.text().toLowerCase().indexOf(t)
              ? (n.show(), (r = !0), s++)
              : n.hide();
          }),
            r ? (n.show(), o.show()) : n.hide());
        }),
          0 === s && "" !== t ? i.show() : i.hide());
      }),
      t.on("hancode_close_smart_tags_dropdown", function () {
        const e = n.find(".hancode-smart-tags-search-input");
        e.length && (e.val(""), e.trigger("input"));
      }),
      "undefined" != typeof HancodeSnippetManager &&
        t.on("click", ".hancode-insert-smart-tag", function (t) {
          const n = e(this).closest(".hancode-smart-tags-dropdown"),
            o = n.data("upgrade-title");
          if (o)
            return (
              t.preventDefault(),
              t.stopImmediatePropagation(),
              HancodeSnippetManager.show_pro_notice(
                o,
                n.data("upgrade-text"),
                n.data("upgrade-link"),
                n.data("upgrade-button"),
              ),
              !1
            );
        }));
  });
}
