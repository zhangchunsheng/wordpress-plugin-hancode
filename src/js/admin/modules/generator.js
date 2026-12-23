/**
 * Recovered from the Hancode distribution bundle (module 429).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module429() {
  (
    window.HancodeAdminGenerator ||
    (function (e, t, n) {
      const o = {
        doing_ajax_call: !1,
        ajax_snippet_update: !1,
        editor_id: "hancode_generator_code_preview",
        init: function () {
          o.should_init() &&
            (o.find_elements(),
            o.init_generator_form(),
            o.init_code_editor(),
            o.init_tabs(),
            o.init_use_snippet(),
            o.init_copy_editor(),
            o.init_repeater(),
            o.do_spacer(),
            n(e).ready(function () {
              o.init_autocomplete();
            }));
        },
        should_init: () => (
          (o.generator_form = n("#hancode_generator_form")),
          o.generator_form.length > 0
        ),
        find_elements() {
          ((o.tabs_buttons = n(".hancode-items-tabs")),
            (o.tabs_content = n(".hancode-items-list .hancode-form-tab")),
            (o.use_snippet = n("#hancode-generator-use-snippet")),
            (o.update_button = n("#hancode-generator-update-code")),
            (o.repeater_row = n("#hancode-generator-repeater-row").html()));
        },
        init_generator_form() {
          (o.generator_form.on("submit", function (e) {
            (e.preventDefault(), o.update_snippet());
          }),
            o.generator_form.on("change", "input, select", function () {
              o.update_snippet();
            }),
            o.update_snippet());
        },
        update_snippet() {
          o.doing_ajax_call ||
            (o.ajax_snippet_update && o.ajax_snippet_update.abort(),
            o.show_button_spinner(o.update_button),
            (o.ajax_snippet_update = n
              .post(ajaxurl, n(o.generator_form).serialize())
              .done(function (e) {
                ((o.ajax_snippet_update = !1),
                  HancodeAdminCodeEditor.set_value(o.editor_id, e),
                  o.hide_button_spinner(o.update_button));
              })));
        },
        init_tabs() {
          o.tabs_buttons.on("click", "button", function (e) {
            (e.preventDefault(), o.switch_active_tab(n(this)));
          });
        },
        switch_active_tab(e) {
          (o.tabs_buttons.find("button").removeClass("hancode-active"),
            e.addClass("hancode-active"));
          const t = e.data("category");
          (o.tabs_content.hide(),
            o.tabs_content
              .filter(function () {
                return n(this).data("tab") === t;
              })
              .show(),
            o.do_spacer(),
            HancodeAdminCodeEditor.refresh(o.editor_id));
        },
        init_use_snippet() {
          o.use_snippet.on("click", function (e) {
            if ((e.preventDefault(), o.doing_ajax_call)) return;
            o.doing_ajax_call = !0;
            const i = o.generator_form.serializeArray(),
              s = n(this);
            (n.each(i, function (e, t) {
              "action" === t.name &&
                (i[e].value = "hancode_save_generated_snippet");
            }),
              o.show_button_spinner(s),
              n.post(ajaxurl, n.param(i)).done(function (e) {
                ((o.doing_ajax_call = !1),
                  o.hide_button_spinner(s),
                  e.success && e.data.url
                    ? (t.location = e.data.url)
                    : n.alert({
                        title: !1,
                        content:
                          e.data && e.data.message
                            ? e.data.message
                            : hancode.save_failed,
                        icon: "fa fa-exclamation-circle",
                        type: "red",
                        buttons: {
                          confirm: {
                            text: hancode.ok,
                            btnClass: "hancode-btn-confirm",
                            keys: ["enter"],
                          },
                        },
                      }));
              }));
          });
        },
        show_button_spinner(e) {
          t.HancodeSpinner.show_button_spinner(e);
        },
        hide_button_spinner(e) {
          t.HancodeSpinner.hide_button_spinner(e);
        },
        init_copy_editor: function () {
          n(".hancode-copy-target").on("click", function (e) {
            e.preventDefault();
            const t = n(this),
              i = HancodeAdminCodeEditor.get_value(o.editor_id);
            i &&
              (navigator.clipboard.writeText(i),
              t.addClass("hancode-show-success-icon"),
              setTimeout(function () {
                t.removeClass("hancode-show-success-icon");
              }, 500));
          });
        },
        init_repeater() {
          ((o.row_id = 0),
            o.tabs_content.on("click", ".hancode-repeater-button", function () {
              const e = n(this).data("target"),
                t = n(
                  n('.hancode-generator-column > [data-repeater="' + e + '"]')
                    .get()
                    .reverse(),
                );
              let i,
                s,
                r = 0;
              (o.row_id++,
                t.each(function () {
                  const e = n(this).closest(".hancode-generator-column");
                  (e.is(i) ||
                    (r++,
                    (i = e),
                    (s = n(o.repeater_row)),
                    r > 1
                      ? s.find("button").remove()
                      : s.find("button").data("target", o.row_id),
                    s.attr("data-id", o.row_id),
                    e.append(s)),
                    n(this)
                      .clone()
                      .attr("data-repeater", null)
                      .prependTo(s)
                      .find("input")
                      .val(null));
                }));
              let a = 0,
                c = n('.hancode-repeater-group[data-id="' + o.row_id + '"]');
              (c.each(function () {
                const e = n(this).height();
                e > a && (a = e);
              }),
                c.height(a),
                c.first().find("input").first().focus());
            }),
            o.tabs_content.on("click", ".hancode-remove-row", function () {
              const e = n(this).data("target");
              n('.hancode-repeater-group[data-id="' + e + '"]').remove();
            }));
        },
        do_spacer() {
          n(".hancode-generator-field-spacer").each(function () {
            const e = n(this).closest(".hancode-generator-column"),
              t = n(this).closest(".hancode-generator-column").outerHeight();
            let o = 0;
            (e.siblings(".hancode-generator-column").each(function () {
              const e = n(this).height();
              e > o && (o = e);
            }),
              o > t && n(this).height(o - t + 3));
          });
        },
        init_autocomplete() {
          n(".hancode-generator-field-autocomplete").each(function () {
            const e = n(this).find('input[type="text"]'),
              t = n(this).find(".hancode-field-autocomplete").text();
            e.autocomplete({ source: JSON.parse(t) });
          });
        },
        init_code_editor() {
          const e = n(".hancode-generator-code");
          if (0 === e.length) return;
          const t = wp.codeEditor.initialize(e);
          ((o.CodeMirror = t.codemirror),
            o.CodeMirror.setOption("readOnly", !1),
            o.CodeMirror.refresh(),
            o.CodeMirror.on("change", function (e) {
              (clearTimeout(o.editor_change_handler),
                (o.editor_change_handler = setTimeout(function () {
                  (jQuery(e.getTextArea()).val(e.getValue()).change(),
                    o.update_snippet());
                }, 300)));
            }));
        },
      };
      return o;
    })(document, window, jQuery)
  ).init();
}
