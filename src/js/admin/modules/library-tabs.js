/**
 * Recovered from the Hancode distribution bundle (module 132).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module132() {
  (
    window.HancodeLibraryTabs ||
    (function (e, t, n) {
      const o = {
        init: function () {
          (o.find_elements(),
            o.should_init() && (o.add_events(), o.restore_from_url()));
        },
        find_elements: function () {
          ((o.tabs = n(".hancode-library-tab")),
            (o.buttons = n(".hancode-library-tab-button")));
        },
        should_init: function () {
          return o.tabs.length > 0;
        },
        add_events: function () {
          o.buttons.on("click", function (e) {
            (e.preventDefault(), o.switch_tab(n(this)));
          });
        },
        switch_tab: function (e, n) {
          const i = e.data("tab");
          if (
            (o.buttons.removeClass("hancode-library-tab-button-active"),
            e.addClass("hancode-library-tab-button-active"),
            o.tabs.removeClass("hancode-library-tab-active"),
            o.tabs
              .filter('[data-tab="' + i + '"]')
              .addClass("hancode-library-tab-active"),
            !1 !== n && t.history && t.history.replaceState)
          ) {
            const e = new URL(t.location.href);
            (e.searchParams.set("tab", i), t.history.replaceState({}, "", e));
          }
        },
        restore_from_url: function () {
          const e = new URLSearchParams(t.location.search).get("tab");
          if (!e) return;
          const n = o.buttons.filter('[data-tab="' + e + '"]');
          n.length && o.switch_tab(n, !1);
        },
      };
      return o;
    })(document, window, jQuery)
  ).init();
}
