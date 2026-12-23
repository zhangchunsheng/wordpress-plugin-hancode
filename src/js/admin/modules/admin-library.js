/**
 * Recovered from the Hancode distribution bundle (module 719).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module719() {
  (
    window.HancodeAdminLibrary ||
    (function (e, t, n) {
      const o = {
        l10n: hancode,
        init: function () {
          o.should_init() &&
            (o.find_elements(), o.init_preview(), o.init_ai_button());
        },
        should_init: () => n(".hancode-library-preview-button").length > 0,
        find_elements() {
          ((o.library_list = n(".hancode-items-list")),
            (o.code_preview_use = n("#hancode-preview-use-code")),
            (o.code_preview_edit = n("#hancode-preview-edit-snippet")),
            (o.code_preview_updated = n("#hancode-preview-updated")),
            (o.code_preview_title = n("#hancode-preview-title")));
        },
        init_preview() {
          (o.library_list.on(
            "click",
            ".hancode-library-preview-button",
            function (e) {
              e.preventDefault();
              const t = n(this).parent().find(".hancode-item-use-button"),
                i = n(this).closest(".hancode-list-item").data("id"),
                s = n(this).closest(".hancode-items-list").data("type");
              (o.show_code_preview(i, t.attr("href"), s),
                o.code_preview_use.text(t.text()));
            },
          ),
            n(".hancode-close-modal, .hancode-modal-overlay").on(
              "click",
              function () {
                n("body").removeClass("hancode-show-modal");
              },
            ));
        },
        show_code_preview(e, t, i = "library") {
          const s = (
            "library" === i
              ? o.l10n.library.snippets
              : o.l10n.library.mysnippets
          ).find((t) => t.library_id === e);
          (HancodeAdminCodeEditor.switch_code_mode(
            "hancode-code-preview",
            s.code_type,
          ),
            HancodeAdminCodeEditor.set_value("hancode-code-preview", s.code),
            o.code_preview_use.attr("href", t),
            o.code_preview_title.text(s.title),
            "mylibrary" === i
              ? (n(".hancode-my-library-buttons").show(),
                o.code_preview_edit.attr("href", o.l10n.cloud_edit_url + e))
              : n(".hancode-my-library-buttons").hide(),
            o.code_preview_updated &&
              o.code_preview_updated.text(s.updated_text),
            n("body").addClass("hancode-show-modal"),
            HancodeAdminCodeEditor.refresh("hancode-code-preview"));
          const r = HancodeAdminCodeEditor.get_editor("hancode-code-preview");
          r && (r.scrollTo(0, 0), r.setCursor(0, 0));
        },
        init_ai_button() {
          n(".hancode-library-item-ai-not-available").on("click", function (e) {
            (e.preventDefault(),
              e.stopPropagation(),
              HancodeAdminNotices.show_pro_notice(
                o.l10n.ai_title,
                o.l10n.ai_text,
                o.l10n.ai_url,
                o.l10n.ai_button,
              ));
          });
        },
      };
      return o;
    })(document, window, jQuery)
  ).init();
}
