/**
 * Recovered from the Hancode distribution bundle (module 145).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module145() {
  (
    window.HancodeAdminCodeEditor ||
    (function (e, t, n) {
      const o = {
        l18n: hancode,
        init() {
          t.HancodeAdminCodeEditor = o;
        },
        switch_code_mode(e, t) {
          const n = o.get_editor(e);
          if (void 0 === n) return !1;
          (n.setOption("mode", o.get_mime_for_code_type(t)),
            n.setOption("lint", o.get_lint_for_code_type(t)),
            jQuery(n.getTextArea())
              .closest(".hancode-code-textarea")
              .attr("data-code-type", t));
        },
        get_editor(e) {
          if ("undefined" != typeof hancode_editor)
            return hancode_editor[e] ? hancode_editor[e].codemirror : void 0;
        },
        set_value(e, t) {
          const n = o.get_editor(e);
          if (void 0 === n) return !1;
          n.getValue() !== t && n.getDoc().setValue(t);
        },
        get_mime_for_code_type: (e) => o.l18n.code_type_options[e].mime,
        get_lint_for_code_type: (e) => o.l18n.code_type_options[e].lint,
        refresh(e) {
          "undefined" != typeof hancode_editor && o.get_editor(e).refresh();
        },
        get_value: (e) =>
          void 0 === o.get_editor(e)
            ? n("#" + e).val()
            : o.get_editor(e).getValue(),
        refresh_all() {
          "undefined" != typeof hancode_editor &&
            n.each(hancode_editor, function (e, t) {
              t.codemirror.refresh();
            });
        },
      };
      return o;
    })(document, window, jQuery)
  ).init();
}
