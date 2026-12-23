/**
 * Recovered from the Hancode distribution bundle (module 332).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module332() {
  (
    window.HancodeAdminNotifications ||
    (function (e, t, n) {
      const o = {
        init() {
          o.should_init() &&
            (o.find_elements(),
            o.init_open(),
            o.init_close(),
            o.init_dismiss(),
            o.init_view_switch(),
            o.update_count(o.active_count));
        },
        should_init: () => (
          (o.$drawer = n("#hancode-notifications-drawer")),
          o.$drawer.length > 0
        ),
        find_elements() {
          ((o.$open_button = n("#hancode-notifications-button")),
            (o.$count = o.$drawer.find("#hancode-notifications-count")),
            (o.$dismissed_count = o.$drawer.find(
              "#hancode-notifications-dismissed-count",
            )),
            (o.active_count = o.$open_button.data("count")
              ? o.$open_button.data("count")
              : 0),
            (o.dismissed_count = o.$open_button.data("dismissed")),
            (o.$body = n("body")),
            (o.$dismissed_button = n("#hancode-notifications-show-dismissed")),
            (o.$active_button = n("#hancode-notifications-show-active")),
            (o.$active_list = n(
              ".hancode-notifications-list .hancode-notifications-active",
            )),
            (o.$dismissed_list = n(
              ".hancode-notifications-list .hancode-notifications-dismissed",
            )),
            (o.$dismiss_all = n("#hancode-dismiss-all")));
        },
        update_count(e) {
          (o.$open_button.data("count", e).attr("data-count", e),
            0 === e && o.$open_button.removeAttr("data-count"),
            o.$count.text(e),
            (o.dismissed_count += Math.abs(e - o.active_count)),
            (o.active_count = e),
            o.$dismissed_count.text(o.dismissed_count),
            0 === o.active_count && o.$dismiss_all.hide());
        },
        init_open() {
          o.$open_button.on("click", function (e) {
            (e.preventDefault(),
              o.$body.addClass("hancode-notifications-open"));
          });
        },
        init_close() {
          o.$body.on(
            "click",
            ".hancode-notifications-close, .hancode-notifications-overlay",
            function (e) {
              (e.preventDefault(),
                o.$body.removeClass("hancode-notifications-open"));
            },
          );
        },
        init_dismiss() {
          o.$drawer.on("click", ".hancode-notification-dismiss", function (e) {
            e.preventDefault();
            const t = n(this).data("id");
            if ((o.dismiss_notification(t), "all" === t))
              return (
                o.move_to_dismissed(o.$active_list.find("li")),
                void o.update_count(0)
              );
            (o.move_to_dismissed(n(this).closest("li")),
              o.update_count(o.active_count - 1));
          });
        },
        move_to_dismissed(e) {
          e.slideUp(function () {
            n(this).prependTo(o.$dismissed_list).show();
          });
        },
        dismiss_notification: (e) =>
          n.post(ajaxurl, {
            action: "hancode_notification_dismiss",
            nonce: hancode.nonce,
            id: e,
          }),
        init_view_switch() {
          (o.$dismissed_button.on("click", function (e) {
            (e.preventDefault(), o.$drawer.addClass("show-dismissed"));
          }),
            o.$active_button.on("click", function (e) {
              (e.preventDefault(), o.$drawer.removeClass("show-dismissed"));
            }));
        },
      };
      return o;
    })(document, window, jQuery)
  ).init();
}
