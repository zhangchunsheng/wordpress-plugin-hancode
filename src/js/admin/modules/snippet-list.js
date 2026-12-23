/**
 * Recovered from the Hancode distribution bundle (module 18).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module18() {
  !(function (e, t, n) {
    const o = {
      l10n: hancode,
      isAjaxInProgress: !1,
      init: function () {
        o.should_init() &&
          (o.init_status_toggle(),
          o.move_screen_options(),
          o.init_copy(),
          o.init_type_filter(),
          o.init_pagination(),
          o.init_code_type_mobile());
      },
      init_type_filter: function () {
        n("#hancode-snippet-type-buttons a").on("click", function (event) {
          if (n(this).hasClass("active")) {
            return;
          }

          event.preventDefault();
          const type = n(this).data("type");
          n(this).closest("ul").find("a").removeClass("active");
          n(this).addClass("active");
          o.show_loader();
          o.update_url_and_filter(type);
        });
      },
      show_loader() {
        try {
          const e = n("#hancode-code-snippets-table .wp-list-table");
          if (0 === e.length) throw new Error("Table element not found");
          const t = e.offset().top - n("#wpadminbar").outerHeight(),
            o = e.outerHeight();
          (n("#hancode-loader .hancode-loader-overlay").css({
            top: t,
            height: o,
          }),
            n("#hancode-loader").show());
        } catch (e) {
          console.error("Failed to show loader:", e.message);
        }
      },
      init_pagination: function () {
        (n(e).on("click", ".pagination-links a", function (e) {
          e.preventDefault();
          const t = n(this).attr("href").split("paged=")[1];
          o.changePage(t);
        }),
          n(e).on("blur", "#current-page-selector", function () {
            const e = parseInt(n(this).val(), 10);
            isNaN(e) || o.changePage(e);
          }),
          n(e).on("keypress", "#current-page-selector", function (e) {
            "Enter" === e.key && (e.preventDefault(), n(this).blur());
          }));
      },
      changePage: function (e) {
        const n = new URLSearchParams(t.location.search).get("type") || "",
          i = new URLSearchParams(t.location.search).get("location") || "",
          s = new URLSearchParams(t.location.search).get("s") || "";
        (o.show_loader(),
          o.filter_by_type(n, i, s, e).done(function (n) {
            if (n.success) {
              const n = new URL(t.location);
              (n.searchParams.set("paged", e), history.replaceState({}, "", n));
            }
          }));
      },
      update_url_and_filter: function (e) {
        const i = new URL(t.location),
          s = new URLSearchParams(t.location.search),
          r = n("#total_pages").val(),
          a = s.get("s") || "",
          c = s.get("location") || "",
          l = s.get("view") || "all",
          d = s.get("filter_action") || "Filter";
        (e ? i.searchParams.set("type", e) : i.searchParams.delete("type"),
          parseInt(r) > 1
            ? i.searchParams.set("paged", s.get("paged") || "1")
            : i.searchParams.delete("paged"),
          i.searchParams.delete("action"),
          i.searchParams.delete("action2"),
          i.searchParams.set("page", "hancode"),
          i.searchParams.set("view", l),
          i.searchParams.set("filter_action", d),
          i.searchParams.set("s", a),
          i.searchParams.set("location", c),
          history.pushState({}, "", i),
          o.filter_by_type(e, c, a));
      },
      show_button_spinner(e) {
        t.HancodeSpinner.show_button_spinner(e);
      },
      filter_by_type: function (e, i, s, r = "1") {
        if (o.isAjaxInProgress) return;
        o.isAjaxInProgress = !0;
        const a = new URLSearchParams(t.location.search);
        return n
          .post(ajaxurl, {
            _wpnonce: hancode.nonce,
            action: "hancode_filter_snippets_by_type",
            snippet_type: e,
            location: i,
            s,
            view: a.get("view") || "",
            tag: a.get("tag") || "",
            orderby: a.get("orderby") || "",
            order: a.get("order") || "",
            paged: r,
          })
          .done(function (e) {
            (n("#hancode-loader").hide(),
              e.success
                ? (n("#wpbody-content #hancode-code-snippets-table").html(
                    e.data.html,
                  ),
                  n("#wpbody-content .hancode-content > table").remove())
                : console.error("Failed to update snippets:", e.data));
          })
          .fail(function (e, t, o) {
            (n("#hancode-loader").hide(),
              console.error("AJAX request failed:", t, o));
          })
          .always(function () {
            o.isAjaxInProgress = !1;
          });
      },
      should_init: function () {
        return null !== e.getElementById("hancode-code-snippets-table");
      },
      init_status_toggle: function () {
        n("#wpbody-content").on(
          "change",
          ".hancode-status-toggle",
          function () {
            const e = n(this),
              t = e.is(":checked"),
              i = e.data("id");
            o.update_status(t, i)
              .fail(function () {
                e.prop("checked", !1);
              })
              .done(function (n) {
                !1 === n.success &&
                  (e.prop("checked", !t),
                  n.data.message &&
                    HancodeAdminNotices.add_notice(n.data.message, "error"));
              })
              .fail(function (e) {
                e.responseText &&
                  HancodeAdminNotices.add_notice(e.responseText, "error");
              });
          },
        );
      },
      update_status: function (e, t) {
        return n.post(ajaxurl, {
          _wpnonce: o.l10n.nonce,
          action: "hancode_update_snippet_status",
          snippet_id: t,
          active: e,
          multisite: o.l10n.multisite,
        });
      },
      move_screen_options: function () {
        n("#screen-meta-links, #screen-meta")
          .prependTo("#hancode-header-between")
          .show();
      },
      init_copy: function () {
        n("#wpbody-content").on("click", ".hancode-copy", function (e) {
          e.preventDefault();
          const t = n(this).data("copy-value"),
            o = n(this);
          t &&
            (navigator.clipboard.writeText(t),
            o.addClass("hancode-show-success-icon"),
            setTimeout(function () {
              o.removeClass("hancode-show-success-icon");
            }, 500));
        });
      },
      init_code_type_mobile: function () {
        n(".hancode-mobile-dropdown-toggle").on("click", function () {
          const e = n(this).data("target");
          (n(e).toggleClass("hancode-open"),
            n(e).one("click", "a", function () {
              n(e).removeClass("hancode-open");
            }));
        });
      },
    };
    ((t.HancodeSnippetsTable = o), o.init());
  })(document, window, jQuery);
}
