/**
 * Recovered from the Hancode distribution bundle (module 875).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module875() {
  (
    window.HancodeAdminTools ||
    (function (e, t, n) {
      const o = {
        i18n: t.hancode,
        init: function () {
          o.should_init() &&
            (o.find_elements(),
            o.init_importer(),
            o.init_ssl_verify(),
            o.init_confirm_delete_log());
        },
        should_init: () => n("body").hasClass("hancode-tools"),
        find_elements() {
          ((o.importer_button = n("#hancode-importer-snippets-submit")),
            (o.$import_progress = n("#hancode-importer-process")),
            (o.provider = n("#hancode-importer-provider").val()),
            (o.status_update = n("#hancode-importer-status-update").html()));
        },
        init_importer() {
          o.importer_button.on("click", function (e) {
            e.preventDefault();
            const t = n("#hancode-importer-snippets input:checked");
            if (t.length) {
              const e = [];
              (t.each(function () {
                e.push(n(this).val());
              }),
                o.import_snippets(e));
            }
          });
        },
        import_snippets(e) {
          (o.$import_progress.find(".snippet-total").text(e.length),
            o.$import_progress.find(".snippet-current").text("1"),
            n("#hancode-importer-snippets").hide(),
            o.$import_progress.show(),
            (o.import_queue = e),
            (o.imported = 0),
            o.import_snippet());
        },
        import_snippet() {
          const e = o.import_queue[0];
          n.post(ajaxurl, {
            action: "hancode_import_snippet_" + o.provider,
            snippet_id: e,
            _wpnonce: hancode.nonce,
          }).done(function (e) {
            if (e.success) {
              (o.import_queue.shift(), o.imported++);
              const t = n(o.status_update);
              (t.find(".name span").text(e.data.name),
                t.find(".actions a").attr("href", e.data.edit),
                o.$import_progress.find(".status").prepend(t),
                o.$import_progress.find(".status").show(),
                0 === o.import_queue.length
                  ? (o.$import_progress.find(".process-count").hide(),
                    o.$import_progress
                      .find(".snippets-completed")
                      .text(o.imported),
                    o.$import_progress.find(".process-completed").show())
                  : (o.$import_progress
                      .find(".snippet-current")
                      .text(o.imported + 1),
                    o.import_snippet()));
            }
          });
        },
        init_ssl_verify() {
          n(e).on("click", "#hancode-ssl-verify", function (e) {
            (e.preventDefault(), o.verify_ssl());
          });
        },
        verify_ssl() {
          const e = n("#hancode-ssl-verify"),
            t = e.text(),
            o = e.outerWidth(),
            i = e.parent(),
            s = { action: "hancode_verify_ssl", nonce: hancode.nonce };
          (e.css("width", o).prop("disabled", !0).text(hancode.testing),
            n.post(ajaxurl, s, function (n) {
              (console.log(n),
                i.find(".hancode-alert, .hancode-ssl-error").remove(),
                n.success &&
                  e.before(
                    '<div class="hancode-alert hancode-alert-success">' +
                      n.data.msg +
                      "</div>",
                  ),
                !n.success &&
                  n.data.msg &&
                  e.before(
                    '<div class="hancode-alert hancode-alert-danger">' +
                      n.data.msg +
                      "</div>",
                  ),
                !n.success &&
                  n.data.debug &&
                  e.before(
                    '<div class="hancode-ssl-error pre-error">' +
                      n.data.debug +
                      "</div>",
                  ),
                e.css("width", o).prop("disabled", !1).text(t));
            }));
        },
        init_confirm_delete_log() {
          n(".hancode-delete-log").on("click", function (e) {
            return (e.stopPropagation(), t.confirm(o.i18n.confirm_delete_log));
          });
        },
      };
      return o;
    })(document, window, jQuery)
  ).init();
}
