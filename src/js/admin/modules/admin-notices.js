/**
 * Recovered from the Hancode distribution bundle (module 209).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module209() {
  (
    window.HancodeAdminNotices ||
    (function (e, t, n) {
      const o = {
        l10n: hancode,
        init: function () {
          ((t.HancodeAdminNotices = o),
            (o.notice_holder = n(e.getElementById("hancode-notice-area"))),
            (o.document = n(e)));
        },
        add_notice(e, t = "updated") {
          const n = o.get_notice(e, t);
          (o.notice_holder.append(n),
            o.document.trigger("wp-updates-notice-added"),
            n.find("button").focus());
        },
        get_notice(e, t) {
          const o = n("<div />"),
            i = n("<p />");
          return (
            i.html(e),
            o.addClass("fade notice is-dismissible"),
            o.addClass(t),
            o.append(i),
            o
          );
        },
        show_pro_notice(e, i, s, r) {
          const a = s.startsWith("hancode-"),
            c = HancodeSVG.HancodeIcon("lock", 22, 28, "0 0 22 28", "iconId");
          n.confirm({
            title: c + e,
            content: i,
            boxWidth: "560px",
            theme: "modern upsell-box",
            onOpenBefore() {
              (this.$btnc.after('<div class="hancode_check"></div>'),
                o.l10n.purchased &&
                  this.$btnc.after(
                    '<div class="hancode-already-purchased"><a href=" ' +
                      o.l10n.upgrade_link +
                      ' ">' +
                      o.l10n.purchased +
                      "</a></div>",
                  ),
                o.l10n.hancode_lite_users &&
                  (this.$btnc.after(
                    '<div class="hancode-discount-note"><strong> ' +
                      o.l10n.bonus +
                      ":</strong> " +
                      o.l10n.hancode_lite_users +
                      "<span> " +
                      o.l10n.price +
                      " </span> " +
                      o.l10n.regular_price +
                      " </div>",
                  ),
                  this.$body
                    .find(".jconfirm-content")
                    .addClass("hancode-lite-upgrade")));
            },
            buttons: {
              confirm: {
                text: r || o.l10n.upgrade_button,
                btnClass: "hancode-btn-orange",
                action: function () {
                  a
                    ? a &&
                      HancodeAddons &&
                      n.confirm({
                        title: o.l10n.please_wait,
                        content: function () {
                          (this.showLoading(),
                            HancodeAddons.install_addon(
                              n("<button></button>").data("addon", s),
                            ));
                        },
                      })
                    : t.open(s, "_blank", "noopener noreferrer");
                },
              },
            },
            closeIcon: !0,
            backgroundDismiss: !0,
            useBootstrap: !1,
          });
        },
      };
      return o;
    })(document, window, jQuery)
  ).init();
}
