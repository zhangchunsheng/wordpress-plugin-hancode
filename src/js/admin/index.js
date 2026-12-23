import { createRuntime } from "./runtime.js";
import module18 from "./modules/snippet-list.js";
import module47 from "./modules/live-preview-editor.js";
import module75 from "./modules/jquery-confirm-defaults.js";
import module132 from "./modules/library-tabs.js";
import module145 from "./modules/code-editor.js";
import module197 from "./modules/items-list.js";
import module209 from "./modules/admin-notices.js";
import module327 from "./modules/sticky-header.js";
import module332 from "./modules/admin-notifications.js";
import module350 from "./modules/vendor/jquery-confirm.js";
import module405 from "./modules/help.js";
import module428 from "./modules/vendor/jquery-external.js";
import module429 from "./modules/generator.js";
import module474 from "./modules/svg.js";
import module481 from "./modules/schema-generator.js";
import module512 from "./modules/welcome.js";
import module596 from "./modules/vendor/selectwoo.js";
import module609 from "./modules/spinner.js";
import module615 from "./modules/inputs.js";
import module632 from "./modules/vendor/select2.js";
import module695 from "./modules/code-type-picker.js";
import module719 from "./modules/admin-library.js";
import module790 from "./modules/shortcode-locations.js";
import module799 from "./modules/smart-tags.js";
import module866 from "./modules/library-auth.js";
import module875 from "./modules/admin-tools.js";
import module960 from "./modules/plugins.js";
import module967 from "./modules/settings.js";
import module990 from "./modules/object-assign-polyfill.js";

const modules = {
  18: module18,
  47: module47,
  75: module75,
  132: module132,
  145: module145,
  197: module197,
  209: module209,
  327: module327,
  332: module332,
  350: module350,
  405: module405,
  428: module428,
  429: module429,
  474: module474,
  481: module481,
  512: module512,
  596: module596,
  609: module609,
  615: module615,
  632: module632,
  695: module695,
  719: module719,
  790: module790,
  799: module799,
  866: module866,
  875: module875,
  960: module960,
  967: module967,
  990: module990,
};
const n = createRuntime(modules);

function bootstrap() {
  "use strict";
  (n(350), n(75), n(474), n(145), n(632));
  const e =
    window.HancodeSnippetManager ||
    (function (e, t, n) {
      const o = {
        editor_id: "hancode_snippet_code",
        unload_set: !1,
        pending_text_sync: null,
        tinymce_retries: 0,
        icon_lock:
          '<svg width="22" height="28" viewBox="0 0 22 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M19 9.33333H17.6666V6.66667C17.6666 2.98667 14.68 0 11 0C7.31998 0 4.33331 2.98667 4.33331 6.66667V9.33333H2.99998C1.53331 9.33333 0.333313 10.5333 0.333313 12V25.3333C0.333313 26.8 1.53331 28 2.99998 28H19C20.4666 28 21.6666 26.8 21.6666 25.3333V12C21.6666 10.5333 20.4666 9.33333 19 9.33333ZM6.99998 6.66667C6.99998 4.45333 8.78665 2.66667 11 2.66667C13.2133 2.66667 15 4.45333 15 6.66667V9.33333H6.99998V6.66667ZM19 25.3333H2.99998V12H19V25.3333ZM11 21.3333C12.4666 21.3333 13.6666 20.1333 13.6666 18.6667C13.6666 17.2 12.4666 16 11 16C9.53331 16 8.33331 17.2 8.33331 18.6667C8.33331 20.1333 9.53331 21.3333 11 21.3333Z" fill="#8A8A8A"/></svg>',
        l10n: hancode,
        saving_height: !1,
        init: function () {
          o.should_init() &&
            ((t.HancodeSnippetManager = o),
            o.find_elements(),
            o.init_location_picker(),
            o.init_location_click(),
            o.prevent_multi_button_click(),
            o.init_snippet_type_switcher(),
            o.init_auto_insert_toggle(),
            o.init_dynamic_hide(),
            o.init_copy_target(),
            o.init_tags_picker(),
            o.init_metabox_toggler(),
            o.init_select2(),
            o.init_tinymce_listener(),
            o.unload_change_listener(),
            o.init_conditional_logic_notice(),
            o.init_shortcode_attributes(),
            o.update_smart_tags_attributes(),
            o.restore_cursor_position(),
            o.maybe_highlight_error_line(),
            o.init_edit_lock(),
            o.editor_resizer(),
            o.keyboard_shortcuts(),
            o.update_available_locations(o.switcher.val(), !1));
        },
        should_init: function () {
          return null !== e.getElementById(o.editor_id);
        },
        find_elements() {
          ((o.location_dropdown = n("#hancode_auto_insert_location")),
            (o.switcher = n(e.getElementById("hancode_snippet_type"))),
            (o.$body = n("body")),
            (o.$text_editor =
              "undefined" != typeof tinymce &&
              tinymce.get("hancode_snippet_text")),
            (o.$selected_location_display = n(
              "#hancode-selected-location-display",
            )),
            (o.code_type = o.switcher.val()));
        },
        init_snippet_type_switcher: function () {
          o.switcher.on("change", function () {
            let e = o.switcher.val();
            if (
              (o.flush_text_editor_sync(),
              o.set_before_unload(),
              t.HancodeAdminCodeEditor.switch_code_mode(
                o.editor_id,
                n(this).val(),
                n(this).find(":selected").data("mode"),
                n(this).find(":selected").data("lint"),
              ),
              o.$body.removeClass("hancode-code-type-" + o.code_type),
              o.$body.addClass("hancode-code-type-" + n(this).val()),
              o.is_text_type())
            ) {
              const e = t.HancodeAdminCodeEditor.get_value(o.editor_id);
              o.$text_editor
                ? o.$text_editor.setContent(e)
                : n("#hancode_snippet_text").val(e);
            } else t.HancodeAdminCodeEditor.refresh(o.editor_id);
            const i = o.switcher.val();
            (("php" !== o.code_type && "php" !== i) ||
              o.update_available_locations(i),
              o.switcher.data("previous-type", o.code_type),
              (o.code_type = i));
          });
        },
        update_available_locations(e, t = !0) {
          const i = o.location_dropdown.find(".hancode-list-item");
          (i.removeClass("hancode-list-item-disabled"),
            i.find('input[type="radio"]').prop("disabled", !1));
          const s = i.filter(function () {
            const t = n(this).data("code-type");
            return "all" !== t && e !== t;
          });
          if (
            (s.length > 0 &&
              (s.addClass("hancode-list-item-disabled"),
              s.find('input[type="radio"]').prop("disabled", !0)),
            o.location_dropdown
              .find(".hancode-items-list-category")
              .each(function () {
                const e = n(this).find(".hancode-list-item");
                (e.sort(function (e, t) {
                  return n(e).data("index") - n(t).data("index");
                }),
                  n(this).html(e));
              }),
            s
              .detach()
              .appendTo(
                o.location_dropdown.find(".hancode-items-list-category"),
              ),
            t)
          ) {
            const e = o.location_dropdown
              .find(
                ".hancode-list-item:not(.hancode-list-item-disabled):not(.hancode-list-item-separator)",
              )
              .first();
            e.length > 0 &&
              e
                .find('input[type="radio"]')
                .prop("checked", !0)
                .trigger("change");
          }
        },
        init_location_picker: function () {
          (o.location_dropdown.on(
            "keydown",
            ".hancode-list-item-location",
            function (e) {
              if ("Enter" === e.key || " " === e.key) {
                const e = n(this).find('input[type="radio"]');
                e.prop("disabled") ||
                  (e.prop("checked", !0).trigger("change"),
                  o.$selected_location_display.focus());
              }
            },
          ),
            o.location_dropdown.on(
              "change",
              'input[type="radio"]',
              function (e) {
                o.location_dropdown
                  .find(".hancode-list-item")
                  .removeClass("hancode-list-item-selected");
                const t = n(this).closest(".hancode-list-item");
                (t.addClass("hancode-list-item-selected"),
                  o.$selected_location_display.text(
                    t.find(".hancode-list-item-title").attr("title"),
                  ),
                  o.location_dropdown.is(":visible") &&
                    o.close_location_dropdown());
              },
            ));
        },
        prevent_multi_button_click: function () {
          n(
            '#hancode-snippet-manager-form .hancode-button[type="submit"]',
          ).click(function (e) {
            return !e.detail || 1 == e.detail;
          });
        },
        init_location_click: function () {
          (o.location_dropdown.hide(),
            n("body").on("click", ".hancode-list-item", function (e) {
              const t = n(this).find("label").first();
              t.data("upgrade-title") &&
                o.show_pro_notice(
                  t.data("upgrade-title"),
                  t.data("upgrade-text"),
                  t.data("upgrade-link"),
                  t.data("upgrade-button"),
                );
            }),
            o.$selected_location_display.on("click, focus", function () {
              (o.location_dropdown.slideDown(200, function () {
                o.init_dropdown_close();
              }),
                o.scroll_to_location_dropdown());
            }));
        },
        init_dropdown_close: function () {
          n(e).on("click.hancodelocation", function (e) {
            n(e.target).closest("#hancode_auto_insert_location").length ||
              n(e.target).closest(".jconfirm-box").length ||
              o.close_location_dropdown();
          });
        },
        close_location_dropdown: function () {
          (o.location_dropdown.hide(),
            n(e).off("click.hancodelocation"),
            o.scroll_to_location_dropdown(300),
            o.$selected_location_display.blur());
        },
        scroll_to_location_dropdown: function (e = 100) {
          const t = o.$selected_location_display.offset();
          t && n("html, body").animate({ scrollTop: t.top - e }, 200);
        },
        init_auto_insert_toggle: function () {
          const t = {
            toggles: "",
            init: function () {
              ((t.toggles = n(e.querySelectorAll(".hancode-button-toggle"))),
                t.listen_to_switch());
            },
            listen_to_switch: function () {
              t.toggles.each(function () {
                const e = n(this).find(".hancode-button-toggle-input");
                n(this).on("click", ".hancode-button", function (i) {
                  (i.preventDefault(),
                    o.set_before_unload(),
                    e.val(n(this).val()).change(),
                    t.make_button_active(n(this)));
                });
              });
            },
            make_button_active: function (e) {
              e.closest(".hancode-button-toggle")
                .find(".hancode-button")
                .each(function () {
                  e.is(n(this))
                    ? n(this).removeClass("hancode-button-secondary-inactive")
                    : n(this).addClass("hancode-button-secondary-inactive");
                });
            },
          };
          t.init();
        },
        init_dynamic_hide: function () {
          const e = {
            init: function () {
              ((e.elements = n("[data-show-if-id]")), e.add_listeners());
            },
            add_listeners: function () {
              e.elements.each(function () {
                const t = n(this),
                  o = t.data("show-if-id");
                if ("" === o) return;
                let i = !1,
                  s = String(t.data("show-if-value")).split(",");
                t.data("hide-if-value") &&
                  ((s = String(t.data("hide-if-value")).split(",")), (i = !0));
                const r = n(o);
                (n(".hancode-admin-page #wpbody-content").on(
                  "change",
                  o,
                  function () {
                    e.maybe_hide(n(this), t, s, i);
                  },
                ),
                  e.maybe_hide(r, t, s, i));
              });
            },
            maybe_hide: function (e, t, n, i) {
              let s = String(e.val());
              if (
                ("checkbox" === e.attr("type") &&
                  (s = e.prop("checked") ? "1" : "0"),
                "radio" === e.attr("type") &&
                  (s = e
                    .closest("form")
                    .find('input[name="' + e.attr("name") + '"]:checked')
                    .val()),
                i)
              ) {
                if (n.indexOf(s) >= 0) return void t.hide();
                (t.show(),
                  t.find(".hancode-select2").length > 0 && o.init_select2());
              } else
                n.indexOf(s) < 0
                  ? t.hide()
                  : (t.show(),
                    t.find(".hancode-select2").length > 0 && o.init_select2());
            },
          };
          e.init();
        },
        init_copy_target: function () {
          n(".hancode-copy-target").on("click", function (e) {
            e.preventDefault();
            const t = n(this),
              o = t.data("target"),
              i = t.data("prefix"),
              s = t.data("suffix"),
              r = n(o).val();
            r &&
              (navigator.clipboard.writeText(i + r + s),
              t.addClass("hancode-show-success-icon"),
              setTimeout(function () {
                t.removeClass("hancode-show-success-icon");
              }, 500));
          });
        },
        init_select2: function () {
          (n(".hancode-select2").selectWoo({
            templateResult: function (e) {
              const t = n(e.element),
                o = t.data("label-pill"),
                i = t.data("upgrade-title"),
                s = t.data("upgrade-text"),
                r = t.data("upgrade-link"),
                a = t.data("upgrade-button"),
                c = n('<span class="hancode-pro-pill">' + o + "</span>");
              return (
                "" !== i && c.attr("data-upgrade-title", i),
                "" !== s && c.attr("data-upgrade-text", s),
                "" !== r && c.attr("data-upgrade-link", r),
                "" !== a && c.attr("data-upgrade-button", a),
                void 0 !== o && "" !== o
                  ? ((e = n("<span>" + e.text + "</span>")).append(c), e)
                  : e.text
              );
            },
          }),
            n("body").on("click", ".select2-results__options", function (e) {
              const t = n(this)
                .closest(".select2-results__option")
                .find(".hancode-pro-pill");
              t.length > 0 &&
                o.show_pro_notice(
                  t.data("upgrade-title"),
                  t.data("upgrade-text"),
                  t.data("upgrade-link"),
                  t.data("upgrade-button"),
                );
            }));
        },
        init_tags_picker: function () {
          const e = n(".hancode-tags-picker");
          (e.selectWoo({
            tags: !0,
            ajax: {
              url: ajaxurl,
              data: function (e) {
                return {
                  action: "ajax-tag-search",
                  tax: "hancode_tags",
                  q: e.term ? e.term : "",
                };
              },
              processResults: function (e) {
                const t = e.split(","),
                  n = [];
                return (
                  t.forEach(function (e) {
                    "" !== e && n.push({ id: e, text: e });
                  }),
                  { results: n }
                );
              },
            },
          }),
            e.on("change", function () {
              o.set_before_unload();
              const e = n(this).data("target");
              n(e).val(n(this).val().join(","));
            }));
        },
        init_metabox_toggler: function () {
          n(".hancode-metabox-title").on("click", function () {
            n(this).parent().toggleClass("hancode-metabox-collapsed");
          });
        },
        init_tinymce_listener() {
          if (null === o.$text_editor) {
            if (
              ((o.$text_editor = tinymce.get("hancode_snippet_text")),
              o.tinymce_retries++,
              !(null === o.$text_editor && o.tinymce_retries > 50))
            )
              return void setTimeout(o.init_tinymce_listener, 100);
            o.$text_editor = !1;
          }
          (n("#hancode_snippet_text").on("paste change input", function () {
            (o.$text_editor && !o.$text_editor.isHidden()) ||
              o.maybe_sync_text_editor(function () {
                return n("#hancode_snippet_text").val();
              });
          }),
            !1 !== o.$text_editor &&
              o.$text_editor.on("Paste Change input Undo Redo", function () {
                o.maybe_sync_text_editor(function () {
                  return o.$text_editor.getContent();
                });
              }));
        },
        is_text_type: () => "text" === o.switcher.val(),
        maybe_sync_text_editor(e) {
          o.is_text_type() &&
            (o.set_before_unload(),
            clearTimeout(o.editor_change_handler),
            (o.pending_text_sync = e),
            (o.editor_change_handler = setTimeout(
              o.flush_text_editor_sync,
              100,
            )));
        },
        flush_text_editor_sync() {
          if (!o.pending_text_sync) return;
          const e = o.pending_text_sync;
          ((o.pending_text_sync = null),
            clearTimeout(o.editor_change_handler),
            t.HancodeAdminCodeEditor.set_value(o.editor_id, e()));
        },
        set_before_unload() {
          o.unload_set ||
            ((o.unload_set = !0),
            (o.catch_unsaved_button = !0),
            n(t).on("beforeunload", function () {
              return "Are you sure?";
            }));
        },
        unload_change_listener() {
          const e = t.HancodeAdminCodeEditor.get_editor(o.editor_id);
          e &&
            e.on("change", function () {
              o.set_before_unload();
            });
          const i = n("#hancode-snippet-manager-form");
          (i.on("change", "input, select", function () {
            o.set_before_unload();
          }),
            i.on("submit", function () {
              (n(t).off("beforeunload"), o.save_cursor_position());
            }));
        },
        save_cursor_position() {
          const e = t.HancodeAdminCodeEditor.get_editor(o.editor_id);
          e &&
            ((o.cursor_position = e.getCursor()),
            localStorage.setItem(
              "hancode_cursor_position",
              JSON.stringify(o.cursor_position),
            ),
            localStorage.setItem(
              "hancode_scroll_position",
              JSON.stringify(e.getScrollInfo()),
            ));
        },
        restore_cursor_position() {
          const e = localStorage.getItem("hancode_cursor_position");
          if (e) {
            const n = JSON.parse(e),
              i = localStorage.getItem("hancode_scroll_position");
            localStorage.removeItem("hancode_cursor_position");
            const s = t.HancodeAdminCodeEditor.get_editor(o.editor_id);
            if (s && (s.focus(), s.setCursor(n), i)) {
              const e = JSON.parse(i);
              s.scrollTo(e.left, e.top);
            }
          }
        },
        init_save_to_library() {
          n("#hancode_save_to_library").click(function (e) {
            (e.preventDefault(),
              o.show_pro_notice(
                o.l10n.save_to_library_title,
                o.l10n.save_to_library_text,
                o.l10n.save_to_library_url,
              ));
          });
        },
        init_custom_shortcode() {
          n("#hancode-custom-shortcode-lite").click(function (e) {
            (e.preventDefault(),
              o.show_pro_notice(
                o.l10n.shortcode_title,
                o.l10n.shortcode_text,
                o.l10n.shortcode_url,
              ));
          });
        },
        init_datetime_lite() {
          n(".hancode-input-datetime[readonly]").click(function (e) {
            (e.preventDefault(),
              o.show_pro_notice(
                o.l10n.datetime_title,
                o.l10n.datetime_text,
                o.l10n.datetime_url,
              ));
          });
        },
        init_device_type() {
          n(".hancode-device-type-picker-lite label").click(function (e) {
            (e.preventDefault(),
              o.show_pro_notice(
                o.l10n.device_title,
                o.l10n.device_text,
                o.l10n.device_url,
              ));
          });
        },
        init_load_as_file() {
          n("#hancode_snippet_as_file_option #hancode_snippet_as_file").on(
            "change",
            function (e) {
              (e.preventDefault(),
                n(this).prop("checked", !1),
                o.show_pro_notice(
                  o.l10n.laf_title,
                  o.l10n.laf_text,
                  o.l10n.laf_url,
                ));
            },
          );
        },
        init_compress_output() {
          n("#hancode_compress_output_option #hancode_compress_output").on(
            "change",
            function (e) {
              (e.preventDefault(),
                n(this).prop("checked", !1),
                o.show_pro_notice(
                  o.l10n.co_title,
                  o.l10n.co_text,
                  o.l10n.co_url,
                ));
            },
          );
        },
        show_pro_notice: (e, t, n, o) =>
          HancodeAdminNotices.show_pro_notice(e, t, n, o),
        init_conditional_logic_notice() {
          n("#hancode-conditions-holder").on(
            "change",
            ".hancode-cl-rule-type",
            function (e) {
              const t = n(this).find(":selected");
              if (t.data("upgrade-title")) {
                (e.stopPropagation(),
                  o.show_pro_notice(
                    t.data("upgrade-title"),
                    t.data("upgrade-text"),
                    t.data("upgrade-link"),
                    t.data("upgrade-button"),
                  ));
                const i = n(this).find("option").first();
                n(this).val(i.attr("value")).trigger("change");
              }
            },
          );
        },
        init_shortcode_attributes() {
          const e = n("#hancode-shortcode-attributes-list ul"),
            t = n("#hancode-shortcode-attribute-name"),
            i = n("#hancode_shortcode_attribute_list_item_template").html();
          (n("#hancode_add_attribute").on("click", function (s) {
            s.preventDefault();
            const r = o.sanitize_key(t.val());
            if ("" === r) return;
            const a = n(i);
            (a.find(".hancode-shortcode-attribute-name").text(r),
              a.find(".hancode-shortcode-attribute-item-input").val(r),
              e.append(a),
              t.val(""),
              o.update_smart_tags_attributes());
          }),
            e.on("click", ".hancode-shortcode-attribute-remove", function (e) {
              (e.preventDefault(),
                n(this).closest("li").remove(),
                o.update_smart_tags_attributes());
            }));
        },
        sanitize_key: (e) => e.replace(/[^a-z0-9_]/gi, "").toLowerCase(),
        update_smart_tags_attributes() {
          const e = n(".hancode-shortcode-attribute-item-input"),
            t = n(".hancode-smart-tags-dropdown"),
            i = t.find(".hancode-smart-tags-list");
          if ((t.find(".hancode-attribute-smart-tag").remove(), e.length > 0)) {
            let t = i.find(".hancode-attributes-category");
            (0 === t.length &&
              (i.append(
                '<ul class="hancode-smart-tags-category hancode-attributes-category"></ul>',
              ),
              (t = i.find(".hancode-attributes-category"))),
              t.append(
                '<li class="hancode-attribute-smart-tag hancode-smart-tag-category-label">' +
                  o.l10n.shortcode_attributes +
                  "</li>",
              ),
              e.each(function () {
                const e = n(this).val();
                t.append(
                  '<li class="hancode-attribute-smart-tag"><button class="hancode-insert-smart-tag" data-tag="{attr_' +
                    e +
                    '}" type="button"><code>{attr_' +
                    e +
                    "}</code> - " +
                    e +
                    "</button></li>",
                );
              }));
          }
        },
        maybe_highlight_error_line() {
          if (o.l10n.error_line <= 0) return;
          const t = hancode_editor[o.editor_id].codemirror;
          var n;
          (t.doc.setGutterMarker(
            o.l10n.error_line - 1,
            "CodeMirror-lint-markers",
            (((n = e.createElement("div")).innerHTML =
              '<div class="hancode-line-error-icon"></div>'),
            n.setAttribute("title", o.l10n.error_line_message),
            n),
          ),
            t.doc.addLineClass(
              o.l10n.error_line - 1,
              "background",
              "hancode-line-error-code",
            ));
        },
        init_edit_lock() {
          (n(e).on("heartbeat-send.refresh-lock", function (e, t) {
            t.hancode_lock = o.l10n.snippet_id;
          }),
            o.l10n.is_locked && o.show_locked_message(o.l10n.locked_by));
        },
        show_locked_message(e) {
          const t = HancodeSVG.HancodeIcon(
            "lock",
            22,
            28,
            "0 0 22 28",
            "iconId",
          );
          n.confirm({
            title: t + o.l10n.edited + e,
            boxWidth: "560px",
            theme: "modern no-content",
            type: "blue",
            buttons: {
              ok: {
                text: o.l10n.ok,
                btnClass: "hancode-btn-confirm",
                action: function () {},
              },
            },
          });
        },
        editor_resizer() {
          let n = e.querySelector(".hancode-resize-handle"),
            i = e.querySelector(".hancode-code-textarea"),
            s = 0;
          const r = t.HancodeAdminCodeEditor.get_editor(o.editor_id);
          var a, c;
          function l(e) {
            ((s = Math.max(200, c + e.y - a) + "px"), r.setSize(null, s));
          }
          function d(n) {
            (e.body.removeEventListener("mousemove", l),
              t.removeEventListener("mouseup", d),
              i.classList.remove("hancode-resizing"),
              o.save_editor_height(s));
          }
          n.addEventListener("mousedown", function (n) {
            var o;
            (n.x,
              (a = n.y),
              (o = i),
              (c = parseInt(t.getComputedStyle(o).height.replace(/px$/, ""))),
              i.classList.add("hancode-resizing"),
              e.body.addEventListener("mousemove", l),
              t.addEventListener("mouseup", d));
          });
        },
        save_editor_height(e) {
          (o.saving_height && o.saving_height.abort(),
            (o.saving_height = n.post(ajaxurl, {
              action: "hancode_save_editor_height",
              height: e,
              _wpnonce: o.l10n.nonce,
            })));
        },
        init_ai_button() {
          n(".hancode-button-ai-not-available").on("click", function (e) {
            (e.preventDefault(),
              e.stopPropagation(),
              HancodeAdminNotices.show_pro_notice(
                o.l10n.ai_improve_title,
                o.l10n.ai_text,
                o.l10n.ai_improve_url,
                o.l10n.ai_button,
              ));
          });
        },
        keyboard_shortcuts() {
          var i = {};
          n(e).on("keydown", function (e) {
            var t = /Mac/.test(navigator.userAgent),
              n = !t && e.ctrlKey,
              o = t && e.metaKey;
            if (n || o) {
              var s = String.fromCharCode(e.which).toUpperCase();
              i.hasOwnProperty(s) && (e.preventDefault(), i[s](e));
            }
          });
          const s = t.HancodeAdminCodeEditor.get_editor(o.editor_id);
          var r;
          ((r = function (e) {
            s.hasFocus() && n("#hancode-snippet-manager-form").submit();
          }),
            (i["S".toUpperCase()] = r));
        },
      };
      return o;
    })(document, window, jQuery);
  (jQuery(function () {
    e.init();
  }),
    n(18));
  var t = [
      "onChange",
      "onClose",
      "onDayCreate",
      "onDestroy",
      "onKeyDown",
      "onMonthChange",
      "onOpen",
      "onParseConfig",
      "onReady",
      "onValueUpdate",
      "onYearChange",
      "onPreCalendarPosition",
    ],
    o = {
      _disable: [],
      allowInput: !1,
      allowInvalidPreload: !1,
      altFormat: "F j, Y",
      altInput: !1,
      altInputClass: "form-control input",
      animate:
        "object" == typeof window &&
        -1 === window.navigator.userAgent.indexOf("MSIE"),
      ariaDateFormat: "F j, Y",
      autoFillDefaultTime: !0,
      clickOpens: !0,
      closeOnSelect: !0,
      conjunction: ", ",
      dateFormat: "Y-m-d",
      defaultHour: 12,
      defaultMinute: 0,
      defaultSeconds: 0,
      disable: [],
      disableMobile: !1,
      enableSeconds: !1,
      enableTime: !1,
      errorHandler: function (e) {
        return "undefined" != typeof console && console.warn(e);
      },
      getWeek: function (e) {
        var t = new Date(e.getTime());
        (t.setHours(0, 0, 0, 0),
          t.setDate(t.getDate() + 3 - ((t.getDay() + 6) % 7)));
        var n = new Date(t.getFullYear(), 0, 4);
        return (
          1 +
          Math.round(
            ((t.getTime() - n.getTime()) / 864e5 - 3 + ((n.getDay() + 6) % 7)) /
              7,
          )
        );
      },
      hourIncrement: 1,
      ignoredFocusElements: [],
      inline: !1,
      locale: "default",
      minuteIncrement: 5,
      mode: "single",
      monthSelectorType: "dropdown",
      nextArrow:
        "<svg version='1.1' xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' viewBox='0 0 17 17'><g></g><path d='M13.207 8.472l-7.854 7.854-0.707-0.707 7.146-7.146-7.146-7.148 0.707-0.707 7.854 7.854z' /></svg>",
      noCalendar: !1,
      now: new Date(),
      onChange: [],
      onClose: [],
      onDayCreate: [],
      onDestroy: [],
      onKeyDown: [],
      onMonthChange: [],
      onOpen: [],
      onParseConfig: [],
      onReady: [],
      onValueUpdate: [],
      onYearChange: [],
      onPreCalendarPosition: [],
      plugins: [],
      position: "auto",
      positionElement: void 0,
      prevArrow:
        "<svg version='1.1' xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' viewBox='0 0 17 17'><g></g><path d='M5.207 8.471l7.146 7.147-0.707 0.707-7.853-7.854 7.854-7.853 0.707 0.707-7.147 7.146z' /></svg>",
      shorthandCurrentMonth: !1,
      showMonths: 1,
      static: !1,
      time_24hr: !1,
      weekNumbers: !1,
      wrap: !1,
    },
    i = {
      weekdays: {
        shorthand: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        longhand: [
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
      },
      months: {
        shorthand: [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ],
        longhand: [
          "January",
          "February",
          "March",
          "April",
          "May",
          "June",
          "July",
          "August",
          "September",
          "October",
          "November",
          "December",
        ],
      },
      daysInMonth: [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
      firstDayOfWeek: 0,
      ordinal: function (e) {
        var t = e % 100;
        if (t > 3 && t < 21) return "th";
        switch (t % 10) {
          case 1:
            return "st";
          case 2:
            return "nd";
          case 3:
            return "rd";
          default:
            return "th";
        }
      },
      rangeSeparator: " to ",
      weekAbbreviation: "Wk",
      scrollTitle: "Scroll to increment",
      toggleTitle: "Click to toggle",
      amPM: ["AM", "PM"],
      yearAriaLabel: "Year",
      monthAriaLabel: "Month",
      hourAriaLabel: "Hour",
      minuteAriaLabel: "Minute",
      time_24hr: !1,
    };
  const s = i;
  var r = function (e, t) {
      return (void 0 === t && (t = 2), ("000" + e).slice(-1 * t));
    },
    a = function (e) {
      return !0 === e ? 1 : 0;
    };
  function c(e, t) {
    var n;
    return function () {
      var o = this,
        i = arguments;
      (clearTimeout(n),
        (n = setTimeout(function () {
          return e.apply(o, i);
        }, t)));
    };
  }
  var l = function (e) {
    return e instanceof Array ? e : [e];
  };
  function d(e, t, n) {
    if (!0 === n) return e.classList.add(t);
    e.classList.remove(t);
  }
  function u(e, t, n) {
    var o = window.document.createElement(e);
    return (
      (t = t || ""),
      (n = n || ""),
      (o.className = t),
      void 0 !== n && (o.textContent = n),
      o
    );
  }
  function p(e) {
    for (; e.firstChild;) e.removeChild(e.firstChild);
  }
  function h(e, t) {
    return t(e) ? e : e.parentNode ? h(e.parentNode, t) : void 0;
  }
  function f(e, t) {
    var n = u("div", "numInputWrapper"),
      o = u("input", "numInput " + e),
      i = u("span", "arrowUp"),
      s = u("span", "arrowDown");
    if (
      (-1 === navigator.userAgent.indexOf("MSIE 9.0")
        ? (o.type = "number")
        : ((o.type = "text"), (o.pattern = "\\d*")),
      void 0 !== t)
    )
      for (var r in t) o.setAttribute(r, t[r]);
    return (n.appendChild(o), n.appendChild(i), n.appendChild(s), n);
  }
  function m(e) {
    try {
      return "function" == typeof e.composedPath
        ? e.composedPath()[0]
        : e.target;
    } catch (t) {
      return e.target;
    }
  }
  var g = function () {},
    _ = function (e, t, n) {
      return n.months[t ? "shorthand" : "longhand"][e];
    },
    v = {
      D: g,
      F: function (e, t, n) {
        e.setMonth(n.months.longhand.indexOf(t));
      },
      G: function (e, t) {
        e.setHours((e.getHours() >= 12 ? 12 : 0) + parseFloat(t));
      },
      H: function (e, t) {
        e.setHours(parseFloat(t));
      },
      J: function (e, t) {
        e.setDate(parseFloat(t));
      },
      K: function (e, t, n) {
        e.setHours(
          (e.getHours() % 12) + 12 * a(new RegExp(n.amPM[1], "i").test(t)),
        );
      },
      M: function (e, t, n) {
        e.setMonth(n.months.shorthand.indexOf(t));
      },
      S: function (e, t) {
        e.setSeconds(parseFloat(t));
      },
      U: function (e, t) {
        return new Date(1e3 * parseFloat(t));
      },
      W: function (e, t, n) {
        var o = parseInt(t),
          i = new Date(e.getFullYear(), 0, 2 + 7 * (o - 1), 0, 0, 0, 0);
        return (i.setDate(i.getDate() - i.getDay() + n.firstDayOfWeek), i);
      },
      Y: function (e, t) {
        e.setFullYear(parseFloat(t));
      },
      Z: function (e, t) {
        return new Date(t);
      },
      d: function (e, t) {
        e.setDate(parseFloat(t));
      },
      h: function (e, t) {
        e.setHours((e.getHours() >= 12 ? 12 : 0) + parseFloat(t));
      },
      i: function (e, t) {
        e.setMinutes(parseFloat(t));
      },
      j: function (e, t) {
        e.setDate(parseFloat(t));
      },
      l: g,
      m: function (e, t) {
        e.setMonth(parseFloat(t) - 1);
      },
      n: function (e, t) {
        e.setMonth(parseFloat(t) - 1);
      },
      s: function (e, t) {
        e.setSeconds(parseFloat(t));
      },
      u: function (e, t) {
        return new Date(parseFloat(t));
      },
      w: g,
      y: function (e, t) {
        e.setFullYear(2e3 + parseFloat(t));
      },
    },
    w = {
      D: "",
      F: "",
      G: "(\\d\\d|\\d)",
      H: "(\\d\\d|\\d)",
      J: "(\\d\\d|\\d)\\w+",
      K: "",
      M: "",
      S: "(\\d\\d|\\d)",
      U: "(.+)",
      W: "(\\d\\d|\\d)",
      Y: "(\\d{4})",
      Z: "(.+)",
      d: "(\\d\\d|\\d)",
      h: "(\\d\\d|\\d)",
      i: "(\\d\\d|\\d)",
      j: "(\\d\\d|\\d)",
      l: "",
      m: "(\\d\\d|\\d)",
      n: "(\\d\\d|\\d)",
      s: "(\\d\\d|\\d)",
      u: "(.+)",
      w: "(\\d\\d|\\d)",
      y: "(\\d{2})",
    },
    y = {
      Z: function (e) {
        return e.toISOString();
      },
      D: function (e, t, n) {
        return t.weekdays.shorthand[y.w(e, t, n)];
      },
      F: function (e, t, n) {
        return _(y.n(e, t, n) - 1, !1, t);
      },
      G: function (e, t, n) {
        return r(y.h(e, t, n));
      },
      H: function (e) {
        return r(e.getHours());
      },
      J: function (e, t) {
        return void 0 !== t.ordinal
          ? e.getDate() + t.ordinal(e.getDate())
          : e.getDate();
      },
      K: function (e, t) {
        return t.amPM[a(e.getHours() > 11)];
      },
      M: function (e, t) {
        return _(e.getMonth(), !0, t);
      },
      S: function (e) {
        return r(e.getSeconds());
      },
      U: function (e) {
        return e.getTime() / 1e3;
      },
      W: function (e, t, n) {
        return n.getWeek(e);
      },
      Y: function (e) {
        return r(e.getFullYear(), 4);
      },
      d: function (e) {
        return r(e.getDate());
      },
      h: function (e) {
        return e.getHours() % 12 ? e.getHours() % 12 : 12;
      },
      i: function (e) {
        return r(e.getMinutes());
      },
      j: function (e) {
        return e.getDate();
      },
      l: function (e, t) {
        return t.weekdays.longhand[e.getDay()];
      },
      m: function (e) {
        return r(e.getMonth() + 1);
      },
      n: function (e) {
        return e.getMonth() + 1;
      },
      s: function (e) {
        return e.getSeconds();
      },
      u: function (e) {
        return e.getTime();
      },
      w: function (e) {
        return e.getDay();
      },
      y: function (e) {
        return String(e.getFullYear()).substring(2);
      },
    },
    b = function (e) {
      var t = e.config,
        n = void 0 === t ? o : t,
        s = e.l10n,
        r = void 0 === s ? i : s,
        a = e.isMobile,
        c = void 0 !== a && a;
      return function (e, t, o) {
        var i = o || r;
        return void 0 === n.formatDate || c
          ? t
              .split("")
              .map(function (t, o, s) {
                return y[t] && "\\" !== s[o - 1]
                  ? y[t](e, i, n)
                  : "\\" !== t
                    ? t
                    : "";
              })
              .join("")
          : n.formatDate(e, t, i);
      };
    },
    C = function (e) {
      var t = e.config,
        n = void 0 === t ? o : t,
        s = e.l10n,
        r = void 0 === s ? i : s;
      return function (e, t, i, s) {
        if (0 === e || e) {
          var a,
            c = s || r,
            l = e;
          if (e instanceof Date) a = new Date(e.getTime());
          else if ("string" != typeof e && void 0 !== e.toFixed)
            a = new Date(e);
          else if ("string" == typeof e) {
            var d = t || (n || o).dateFormat,
              u = String(e).trim();
            if ("today" === u) ((a = new Date()), (i = !0));
            else if (n && n.parseDate) a = n.parseDate(e, d);
            else if (/Z$/.test(u) || /GMT$/.test(u)) a = new Date(e);
            else {
              for (
                var p = void 0, h = [], f = 0, m = 0, g = "";
                f < d.length;
                f++
              ) {
                var _ = d[f],
                  y = "\\" === _,
                  b = "\\" === d[f - 1] || y;
                if (w[_] && !b) {
                  g += w[_];
                  var C = new RegExp(g).exec(e);
                  C &&
                    (p = !0) &&
                    h["Y" !== _ ? "push" : "unshift"]({
                      fn: v[_],
                      val: C[++m],
                    });
                } else y || (g += ".");
              }
              ((a =
                n && n.noCalendar
                  ? new Date(new Date().setHours(0, 0, 0, 0))
                  : new Date(new Date().getFullYear(), 0, 1, 0, 0, 0, 0)),
                h.forEach(function (e) {
                  var t = e.fn,
                    n = e.val;
                  return (a = t(a, n, c) || a);
                }),
                (a = p ? a : void 0));
            }
          }
          if (a instanceof Date && !isNaN(a.getTime()))
            return (!0 === i && a.setHours(0, 0, 0, 0), a);
          n.errorHandler(new Error("Invalid date provided: " + l));
        }
      };
    };
  function x(e, t, n) {
    return (
      void 0 === n && (n = !0),
      !1 !== n
        ? new Date(e.getTime()).setHours(0, 0, 0, 0) -
          new Date(t.getTime()).setHours(0, 0, 0, 0)
        : e.getTime() - t.getTime()
    );
  }
  var D = function (e, t, n) {
    return 3600 * e + 60 * t + n;
  };
  function k(e) {
    var t = e.defaultHour,
      n = e.defaultMinute,
      o = e.defaultSeconds;
    if (void 0 !== e.minDate) {
      var i = e.minDate.getHours(),
        s = e.minDate.getMinutes(),
        r = e.minDate.getSeconds();
      (t < i && (t = i),
        t === i && n < s && (n = s),
        t === i && n === s && o < r && (o = e.minDate.getSeconds()));
    }
    if (void 0 !== e.maxDate) {
      var a = e.maxDate.getHours(),
        c = e.maxDate.getMinutes();
      ((t = Math.min(t, a)) === a && (n = Math.min(c, n)),
        t === a && n === c && (o = e.maxDate.getSeconds()));
    }
    return { hours: t, minutes: n, seconds: o };
  }
  n(990);
  var $ = function () {
      return (
        ($ =
          Object.assign ||
          function (e) {
            for (var t, n = 1, o = arguments.length; n < o; n++)
              for (var i in (t = arguments[n]))
                Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
            return e;
          }),
        $.apply(this, arguments)
      );
    },
    E = function () {
      for (var e = 0, t = 0, n = arguments.length; t < n; t++)
        e += arguments[t].length;
      var o = Array(e),
        i = 0;
      for (t = 0; t < n; t++)
        for (var s = arguments[t], r = 0, a = s.length; r < a; r++, i++)
          o[i] = s[r];
      return o;
    };
  function j(e, n) {
    var i = { config: $($({}, o), P.defaultConfig), l10n: s };
    function g() {
      var e;
      return (
        (null === (e = i.calendarContainer) || void 0 === e
          ? void 0
          : e.getRootNode()
        ).activeElement || document.activeElement
      );
    }
    function v(e) {
      return e.bind(i);
    }
    function y() {
      var e = i.config;
      (!1 === e.weekNumbers && 1 === e.showMonths) ||
        (!0 !== e.noCalendar &&
          window.requestAnimationFrame(function () {
            if (
              (void 0 !== i.calendarContainer &&
                ((i.calendarContainer.style.visibility = "hidden"),
                (i.calendarContainer.style.display = "block")),
              void 0 !== i.daysContainer)
            ) {
              var t = (i.days.offsetWidth + 1) * e.showMonths;
              ((i.daysContainer.style.width = t + "px"),
                (i.calendarContainer.style.width =
                  t +
                  (void 0 !== i.weekWrapper ? i.weekWrapper.offsetWidth : 0) +
                  "px"),
                i.calendarContainer.style.removeProperty("visibility"),
                i.calendarContainer.style.removeProperty("display"));
            }
          }));
    }
    function j(e) {
      if (0 === i.selectedDates.length) {
        var t =
            void 0 === i.config.minDate || x(new Date(), i.config.minDate) >= 0
              ? new Date()
              : new Date(i.config.minDate.getTime()),
          n = k(i.config);
        (t.setHours(n.hours, n.minutes, n.seconds, t.getMilliseconds()),
          (i.selectedDates = [t]),
          (i.latestSelectedDateObj = t));
      }
      void 0 !== e &&
        "blur" !== e.type &&
        (function (e) {
          e.preventDefault();
          var t = "keydown" === e.type,
            n = m(e),
            o = n;
          void 0 !== i.amPM &&
            n === i.amPM &&
            (i.amPM.textContent =
              i.l10n.amPM[a(i.amPM.textContent === i.l10n.amPM[0])]);
          var s = parseFloat(o.getAttribute("min")),
            c = parseFloat(o.getAttribute("max")),
            l = parseFloat(o.getAttribute("step")),
            d = parseInt(o.value, 10),
            u = d + l * (e.delta || (t ? (38 === e.which ? 1 : -1) : 0));
          if (void 0 !== o.value && 2 === o.value.length) {
            var p = o === i.hourElement,
              h = o === i.minuteElement;
            (u < s
              ? ((u = c + u + a(!p) + (a(p) && a(!i.amPM))),
                h && H(void 0, -1, i.hourElement))
              : u > c &&
                ((u = o === i.hourElement ? u - c - a(!i.amPM) : s),
                h && H(void 0, 1, i.hourElement)),
              i.amPM &&
                p &&
                (1 === l ? u + d === 23 : Math.abs(u - d) > l) &&
                (i.amPM.textContent =
                  i.l10n.amPM[a(i.amPM.textContent === i.l10n.amPM[0])]),
              (o.value = r(u)));
          }
        })(e);
      var o = i._input.value;
      (A(), Ce(), i._input.value !== o && i._debouncedChange());
    }
    function A() {
      if (void 0 !== i.hourElement && void 0 !== i.minuteElement) {
        var e,
          t,
          n = (parseInt(i.hourElement.value.slice(-2), 10) || 0) % 24,
          o = (parseInt(i.minuteElement.value, 10) || 0) % 60,
          s =
            void 0 !== i.secondElement
              ? (parseInt(i.secondElement.value, 10) || 0) % 60
              : 0;
        void 0 !== i.amPM &&
          ((e = n),
          (t = i.amPM.textContent),
          (n = (e % 12) + 12 * a(t === i.l10n.amPM[1])));
        var r =
            void 0 !== i.config.minTime ||
            (i.config.minDate &&
              i.minDateHasTime &&
              i.latestSelectedDateObj &&
              0 === x(i.latestSelectedDateObj, i.config.minDate, !0)),
          c =
            void 0 !== i.config.maxTime ||
            (i.config.maxDate &&
              i.maxDateHasTime &&
              i.latestSelectedDateObj &&
              0 === x(i.latestSelectedDateObj, i.config.maxDate, !0));
        if (
          void 0 !== i.config.maxTime &&
          void 0 !== i.config.minTime &&
          i.config.minTime > i.config.maxTime
        ) {
          var l = D(
              i.config.minTime.getHours(),
              i.config.minTime.getMinutes(),
              i.config.minTime.getSeconds(),
            ),
            d = D(
              i.config.maxTime.getHours(),
              i.config.maxTime.getMinutes(),
              i.config.maxTime.getSeconds(),
            ),
            u = D(n, o, s);
          if (u > d && u < l) {
            var p = (function (e) {
              var t = Math.floor(e / 3600),
                n = (e - 3600 * t) / 60;
              return [t, n, e - 3600 * t - 60 * n];
            })(l);
            ((n = p[0]), (o = p[1]), (s = p[2]));
          }
        } else {
          if (c) {
            var h =
              void 0 !== i.config.maxTime ? i.config.maxTime : i.config.maxDate;
            ((n = Math.min(n, h.getHours())) === h.getHours() &&
              (o = Math.min(o, h.getMinutes())),
              o === h.getMinutes() && (s = Math.min(s, h.getSeconds())));
          }
          if (r) {
            var f =
              void 0 !== i.config.minTime ? i.config.minTime : i.config.minDate;
            ((n = Math.max(n, f.getHours())) === f.getHours() &&
              o < f.getMinutes() &&
              (o = f.getMinutes()),
              o === f.getMinutes() && (s = Math.max(s, f.getSeconds())));
          }
        }
        T(n, o, s);
      }
    }
    function M(e) {
      var t = e || i.latestSelectedDateObj;
      t && t instanceof Date && T(t.getHours(), t.getMinutes(), t.getSeconds());
    }
    function T(e, t, n) {
      (void 0 !== i.latestSelectedDateObj &&
        i.latestSelectedDateObj.setHours(e % 24, t, n || 0, 0),
        i.hourElement &&
          i.minuteElement &&
          !i.isMobile &&
          ((i.hourElement.value = r(
            i.config.time_24hr ? e : ((12 + e) % 12) + 12 * a(e % 12 == 0),
          )),
          (i.minuteElement.value = r(t)),
          void 0 !== i.amPM && (i.amPM.textContent = i.l10n.amPM[a(e >= 12)]),
          void 0 !== i.secondElement && (i.secondElement.value = r(n))));
    }
    function S(e) {
      var t = m(e),
        n = parseInt(t.value) + (e.delta || 0);
      (n / 1e3 > 1 || ("Enter" === e.key && !/[^\d]/.test(n.toString()))) &&
        X(n);
    }
    function I(e, t, n, o) {
      return t instanceof Array
        ? t.forEach(function (t) {
            return I(e, t, n, o);
          })
        : e instanceof Array
          ? e.forEach(function (e) {
              return I(e, t, n, o);
            })
          : (e.addEventListener(t, n, o),
            void i._handlers.push({
              remove: function () {
                return e.removeEventListener(t, n, o);
              },
            }));
    }
    function O() {
      _e("onChange");
    }
    function L(e, t) {
      var n =
          void 0 !== e
            ? i.parseDate(e)
            : i.latestSelectedDateObj ||
              (i.config.minDate && i.config.minDate > i.now
                ? i.config.minDate
                : i.config.maxDate && i.config.maxDate < i.now
                  ? i.config.maxDate
                  : i.now),
        o = i.currentYear,
        s = i.currentMonth;
      try {
        void 0 !== n &&
          ((i.currentYear = n.getFullYear()), (i.currentMonth = n.getMonth()));
      } catch (e) {
        ((e.message = "Invalid date supplied: " + n), i.config.errorHandler(e));
      }
      (t && i.currentYear !== o && (_e("onYearChange"), z()),
        !t ||
          (i.currentYear === o && i.currentMonth === s) ||
          _e("onMonthChange"),
        i.redraw());
    }
    function W(e) {
      var t = m(e);
      ~t.className.indexOf("arrow") &&
        H(e, t.classList.contains("arrowUp") ? 1 : -1);
    }
    function H(e, t, n) {
      var o = e && m(e),
        i = n || (o && o.parentNode && o.parentNode.firstChild),
        s = ve("increment");
      ((s.delta = t), i && i.dispatchEvent(s));
    }
    function N(e, t, n, o) {
      var s = ee(t, !0),
        r = u("span", e, t.getDate().toString());
      return (
        (r.dateObj = t),
        (r.$i = o),
        r.setAttribute("aria-label", i.formatDate(t, i.config.ariaDateFormat)),
        -1 === e.indexOf("hidden") &&
          0 === x(t, i.now) &&
          ((i.todayDateElem = r),
          r.classList.add("today"),
          r.setAttribute("aria-current", "date")),
        s
          ? ((r.tabIndex = -1),
            we(t) &&
              (r.classList.add("selected"),
              (i.selectedDateElem = r),
              "range" === i.config.mode &&
                (d(
                  r,
                  "startRange",
                  i.selectedDates[0] && 0 === x(t, i.selectedDates[0], !0),
                ),
                d(
                  r,
                  "endRange",
                  i.selectedDates[1] && 0 === x(t, i.selectedDates[1], !0),
                ),
                "nextMonthDay" === e && r.classList.add("inRange"))))
          : r.classList.add("flatpickr-disabled"),
        "range" === i.config.mode &&
          (function (e) {
            return (
              !("range" !== i.config.mode || i.selectedDates.length < 2) &&
              x(e, i.selectedDates[0]) >= 0 &&
              x(e, i.selectedDates[1]) <= 0
            );
          })(t) &&
          !we(t) &&
          r.classList.add("inRange"),
        i.weekNumbers &&
          1 === i.config.showMonths &&
          "prevMonthDay" !== e &&
          o % 7 == 6 &&
          i.weekNumbers.insertAdjacentHTML(
            "beforeend",
            "<span class='flatpickr-day'>" + i.config.getWeek(t) + "</span>",
          ),
        _e("onDayCreate", r),
        r
      );
    }
    function F(e) {
      (e.focus(), "range" === i.config.mode && ie(e));
    }
    function B(e) {
      for (
        var t = e > 0 ? 0 : i.config.showMonths - 1,
          n = e > 0 ? i.config.showMonths : -1,
          o = t;
        o != n;
        o += e
      )
        for (
          var s = i.daysContainer.children[o],
            r = e > 0 ? 0 : s.children.length - 1,
            a = e > 0 ? s.children.length : -1,
            c = r;
          c != a;
          c += e
        ) {
          var l = s.children[c];
          if (-1 === l.className.indexOf("hidden") && ee(l.dateObj)) return l;
        }
    }
    function Y(e, t) {
      var n = g(),
        o = te(n || document.body),
        s =
          void 0 !== e
            ? e
            : o
              ? n
              : void 0 !== i.selectedDateElem && te(i.selectedDateElem)
                ? i.selectedDateElem
                : void 0 !== i.todayDateElem && te(i.todayDateElem)
                  ? i.todayDateElem
                  : B(t > 0 ? 1 : -1);
      void 0 === s
        ? i._input.focus()
        : o
          ? (function (e, t) {
              for (
                var n =
                    -1 === e.className.indexOf("Month")
                      ? e.dateObj.getMonth()
                      : i.currentMonth,
                  o = t > 0 ? i.config.showMonths : -1,
                  s = t > 0 ? 1 : -1,
                  r = n - i.currentMonth;
                r != o;
                r += s
              )
                for (
                  var a = i.daysContainer.children[r],
                    c =
                      n - i.currentMonth === r
                        ? e.$i + t
                        : t < 0
                          ? a.children.length - 1
                          : 0,
                    l = a.children.length,
                    d = c;
                  d >= 0 && d < l && d != (t > 0 ? l : -1);
                  d += s
                ) {
                  var u = a.children[d];
                  if (
                    -1 === u.className.indexOf("hidden") &&
                    ee(u.dateObj) &&
                    Math.abs(e.$i - d) >= Math.abs(t)
                  )
                    return F(u);
                }
              (i.changeMonth(s), Y(B(s), 0));
            })(s, t)
          : F(s);
    }
    function q(e, t) {
      for (
        var n = (new Date(e, t, 1).getDay() - i.l10n.firstDayOfWeek + 7) % 7,
          o = i.utils.getDaysInMonth((t - 1 + 12) % 12, e),
          s = i.utils.getDaysInMonth(t, e),
          r = window.document.createDocumentFragment(),
          a = i.config.showMonths > 1,
          c = a ? "prevMonthDay hidden" : "prevMonthDay",
          l = a ? "nextMonthDay hidden" : "nextMonthDay",
          d = o + 1 - n,
          p = 0;
        d <= o;
        d++, p++
      )
        r.appendChild(N("flatpickr-day " + c, new Date(e, t - 1, d), 0, p));
      for (d = 1; d <= s; d++, p++)
        r.appendChild(N("flatpickr-day", new Date(e, t, d), 0, p));
      for (
        var h = s + 1;
        h <= 42 - n && (1 === i.config.showMonths || p % 7 != 0);
        h++, p++
      )
        r.appendChild(N("flatpickr-day " + l, new Date(e, t + 1, h % s), 0, p));
      var f = u("div", "dayContainer");
      return (f.appendChild(r), f);
    }
    function R() {
      if (void 0 !== i.daysContainer) {
        (p(i.daysContainer), i.weekNumbers && p(i.weekNumbers));
        for (
          var e = document.createDocumentFragment(), t = 0;
          t < i.config.showMonths;
          t++
        ) {
          var n = new Date(i.currentYear, i.currentMonth, 1);
          (n.setMonth(i.currentMonth + t),
            e.appendChild(q(n.getFullYear(), n.getMonth())));
        }
        (i.daysContainer.appendChild(e),
          (i.days = i.daysContainer.firstChild),
          "range" === i.config.mode && 1 === i.selectedDates.length && ie());
      }
    }
    function z() {
      if (!(
        i.config.showMonths > 1 || "dropdown" !== i.config.monthSelectorType
      )) {
        var e = function (e) {
          return !(
            (void 0 !== i.config.minDate &&
              i.currentYear === i.config.minDate.getFullYear() &&
              e < i.config.minDate.getMonth()) ||
            (void 0 !== i.config.maxDate &&
              i.currentYear === i.config.maxDate.getFullYear() &&
              e > i.config.maxDate.getMonth())
          );
        };
        ((i.monthsDropdownContainer.tabIndex = -1),
          (i.monthsDropdownContainer.innerHTML = ""));
        for (var t = 0; t < 12; t++)
          if (e(t)) {
            var n = u("option", "flatpickr-monthDropdown-month");
            ((n.value = new Date(i.currentYear, t).getMonth().toString()),
              (n.textContent = _(t, i.config.shorthandCurrentMonth, i.l10n)),
              (n.tabIndex = -1),
              i.currentMonth === t && (n.selected = !0),
              i.monthsDropdownContainer.appendChild(n));
          }
      }
    }
    function U() {
      var e,
        t = u("div", "flatpickr-month"),
        n = window.document.createDocumentFragment();
      i.config.showMonths > 1 || "static" === i.config.monthSelectorType
        ? (e = u("span", "cur-month"))
        : ((i.monthsDropdownContainer = u(
            "select",
            "flatpickr-monthDropdown-months",
          )),
          i.monthsDropdownContainer.setAttribute(
            "aria-label",
            i.l10n.monthAriaLabel,
          ),
          I(i.monthsDropdownContainer, "change", function (e) {
            var t = m(e),
              n = parseInt(t.value, 10);
            (i.changeMonth(n - i.currentMonth), _e("onMonthChange"));
          }),
          z(),
          (e = i.monthsDropdownContainer));
      var o = f("cur-year", { tabindex: "-1" }),
        s = o.getElementsByTagName("input")[0];
      (s.setAttribute("aria-label", i.l10n.yearAriaLabel),
        i.config.minDate &&
          s.setAttribute("min", i.config.minDate.getFullYear().toString()),
        i.config.maxDate &&
          (s.setAttribute("max", i.config.maxDate.getFullYear().toString()),
          (s.disabled =
            !!i.config.minDate &&
            i.config.minDate.getFullYear() ===
              i.config.maxDate.getFullYear())));
      var r = u("div", "flatpickr-current-month");
      return (
        r.appendChild(e),
        r.appendChild(o),
        n.appendChild(r),
        t.appendChild(n),
        { container: t, yearElement: s, monthElement: e }
      );
    }
    function K() {
      (p(i.monthNav),
        i.monthNav.appendChild(i.prevMonthNav),
        i.config.showMonths && ((i.yearElements = []), (i.monthElements = [])));
      for (var e = i.config.showMonths; e--;) {
        var t = U();
        (i.yearElements.push(t.yearElement),
          i.monthElements.push(t.monthElement),
          i.monthNav.appendChild(t.container));
      }
      i.monthNav.appendChild(i.nextMonthNav);
    }
    function V() {
      i.weekdayContainer
        ? p(i.weekdayContainer)
        : (i.weekdayContainer = u("div", "flatpickr-weekdays"));
      for (var e = i.config.showMonths; e--;) {
        var t = u("div", "flatpickr-weekdaycontainer");
        i.weekdayContainer.appendChild(t);
      }
      return (Q(), i.weekdayContainer);
    }
    function Q() {
      if (i.weekdayContainer) {
        var e = i.l10n.firstDayOfWeek,
          t = E(i.l10n.weekdays.shorthand);
        e > 0 && e < t.length && (t = E(t.splice(e, t.length), t.splice(0, e)));
        for (var n = i.config.showMonths; n--;)
          i.weekdayContainer.children[n].innerHTML =
            "\n      <span class='flatpickr-weekday'>\n        " +
            t.join("</span><span class='flatpickr-weekday'>") +
            "\n      </span>\n      ";
      }
    }
    function G(e, t) {
      void 0 === t && (t = !0);
      var n = t ? e : e - i.currentMonth;
      (n < 0 && !0 === i._hidePrevMonthArrow) ||
        (n > 0 && !0 === i._hideNextMonthArrow) ||
        ((i.currentMonth += n),
        (i.currentMonth < 0 || i.currentMonth > 11) &&
          ((i.currentYear += i.currentMonth > 11 ? 1 : -1),
          (i.currentMonth = (i.currentMonth + 12) % 12),
          _e("onYearChange"),
          z()),
        R(),
        _e("onMonthChange"),
        ye());
    }
    function J(e) {
      return i.calendarContainer.contains(e);
    }
    function Z(e) {
      if (i.isOpen && !i.config.inline) {
        var t = m(e),
          n = J(t),
          o = !(
            t === i.input ||
            t === i.altInput ||
            i.element.contains(t) ||
            (e.path &&
              e.path.indexOf &&
              (~e.path.indexOf(i.input) || ~e.path.indexOf(i.altInput))) ||
            n ||
            J(e.relatedTarget)
          ),
          s = !i.config.ignoredFocusElements.some(function (e) {
            return e.contains(t);
          });
        o &&
          s &&
          (i.config.allowInput &&
            i.setDate(
              i._input.value,
              !1,
              i.config.altInput ? i.config.altFormat : i.config.dateFormat,
            ),
          void 0 !== i.timeContainer &&
            void 0 !== i.minuteElement &&
            void 0 !== i.hourElement &&
            "" !== i.input.value &&
            void 0 !== i.input.value &&
            j(),
          i.close(),
          i.config &&
            "range" === i.config.mode &&
            1 === i.selectedDates.length &&
            i.clear(!1));
      }
    }
    function X(e) {
      if (!(
        !e ||
        (i.config.minDate && e < i.config.minDate.getFullYear()) ||
        (i.config.maxDate && e > i.config.maxDate.getFullYear())
      )) {
        var t = e,
          n = i.currentYear !== t;
        ((i.currentYear = t || i.currentYear),
          i.config.maxDate && i.currentYear === i.config.maxDate.getFullYear()
            ? (i.currentMonth = Math.min(
                i.config.maxDate.getMonth(),
                i.currentMonth,
              ))
            : i.config.minDate &&
              i.currentYear === i.config.minDate.getFullYear() &&
              (i.currentMonth = Math.max(
                i.config.minDate.getMonth(),
                i.currentMonth,
              )),
          n && (i.redraw(), _e("onYearChange"), z()));
      }
    }
    function ee(e, t) {
      var n;
      void 0 === t && (t = !0);
      var o = i.parseDate(e, void 0, t);
      if (
        (i.config.minDate &&
          o &&
          x(o, i.config.minDate, void 0 !== t ? t : !i.minDateHasTime) < 0) ||
        (i.config.maxDate &&
          o &&
          x(o, i.config.maxDate, void 0 !== t ? t : !i.maxDateHasTime) > 0)
      )
        return !1;
      if (!i.config.enable && 0 === i.config.disable.length) return !0;
      if (void 0 === o) return !1;
      for (
        var s = !!i.config.enable,
          r =
            null !== (n = i.config.enable) && void 0 !== n
              ? n
              : i.config.disable,
          a = 0,
          c = void 0;
        a < r.length;
        a++
      ) {
        if ("function" == typeof (c = r[a]) && c(o)) return s;
        if (c instanceof Date && void 0 !== o && c.getTime() === o.getTime())
          return s;
        if ("string" == typeof c) {
          var l = i.parseDate(c, void 0, !0);
          return l && l.getTime() === o.getTime() ? s : !s;
        }
        if (
          "object" == typeof c &&
          void 0 !== o &&
          c.from &&
          c.to &&
          o.getTime() >= c.from.getTime() &&
          o.getTime() <= c.to.getTime()
        )
          return s;
      }
      return !s;
    }
    function te(e) {
      return (
        void 0 !== i.daysContainer &&
        -1 === e.className.indexOf("hidden") &&
        -1 === e.className.indexOf("flatpickr-disabled") &&
        i.daysContainer.contains(e)
      );
    }
    function ne(e) {
      var t = e.target === i._input,
        n = i._input.value.trimEnd() !== be();
      !t ||
        !n ||
        (e.relatedTarget && J(e.relatedTarget)) ||
        i.setDate(
          i._input.value,
          !0,
          e.target === i.altInput ? i.config.altFormat : i.config.dateFormat,
        );
    }
    function oe(t) {
      var n = m(t),
        o = i.config.wrap ? e.contains(n) : n === i._input,
        s = i.config.allowInput,
        r = i.isOpen && (!s || !o),
        a = i.config.inline && o && !s;
      if (13 === t.keyCode && o) {
        if (s)
          return (
            i.setDate(
              i._input.value,
              !0,
              n === i.altInput ? i.config.altFormat : i.config.dateFormat,
            ),
            i.close(),
            n.blur()
          );
        i.open();
      } else if (J(n) || r || a) {
        var c = !!i.timeContainer && i.timeContainer.contains(n);
        switch (t.keyCode) {
          case 13:
            c ? (t.preventDefault(), j(), ue()) : pe(t);
            break;
          case 27:
            (t.preventDefault(), ue());
            break;
          case 8:
          case 46:
            o && !i.config.allowInput && (t.preventDefault(), i.clear());
            break;
          case 37:
          case 39:
            if (c || o) i.hourElement && i.hourElement.focus();
            else {
              t.preventDefault();
              var l = g();
              if (void 0 !== i.daysContainer && (!1 === s || (l && te(l)))) {
                var d = 39 === t.keyCode ? 1 : -1;
                t.ctrlKey
                  ? (t.stopPropagation(), G(d), Y(B(1), 0))
                  : Y(void 0, d);
              }
            }
            break;
          case 38:
          case 40:
            t.preventDefault();
            var u = 40 === t.keyCode ? 1 : -1;
            (i.daysContainer && void 0 !== n.$i) ||
            n === i.input ||
            n === i.altInput
              ? t.ctrlKey
                ? (t.stopPropagation(), X(i.currentYear - u), Y(B(1), 0))
                : c || Y(void 0, 7 * u)
              : n === i.currentYearElement
                ? X(i.currentYear - u)
                : i.config.enableTime &&
                  (!c && i.hourElement && i.hourElement.focus(),
                  j(t),
                  i._debouncedChange());
            break;
          case 9:
            if (c) {
              var p = [i.hourElement, i.minuteElement, i.secondElement, i.amPM]
                  .concat(i.pluginElements)
                  .filter(function (e) {
                    return e;
                  }),
                h = p.indexOf(n);
              if (-1 !== h) {
                var f = p[h + (t.shiftKey ? -1 : 1)];
                (t.preventDefault(), (f || i._input).focus());
              }
            } else
              !i.config.noCalendar &&
                i.daysContainer &&
                i.daysContainer.contains(n) &&
                t.shiftKey &&
                (t.preventDefault(), i._input.focus());
        }
      }
      if (void 0 !== i.amPM && n === i.amPM)
        switch (t.key) {
          case i.l10n.amPM[0].charAt(0):
          case i.l10n.amPM[0].charAt(0).toLowerCase():
            ((i.amPM.textContent = i.l10n.amPM[0]), A(), Ce());
            break;
          case i.l10n.amPM[1].charAt(0):
          case i.l10n.amPM[1].charAt(0).toLowerCase():
            ((i.amPM.textContent = i.l10n.amPM[1]), A(), Ce());
        }
      (o || J(n)) && _e("onKeyDown", t);
    }
    function ie(e, t) {
      if (
        (void 0 === t && (t = "flatpickr-day"),
        1 === i.selectedDates.length &&
          (!e ||
            (e.classList.contains(t) &&
              !e.classList.contains("flatpickr-disabled"))))
      ) {
        for (
          var n = e
              ? e.dateObj.getTime()
              : i.days.firstElementChild.dateObj.getTime(),
            o = i.parseDate(i.selectedDates[0], void 0, !0).getTime(),
            s = Math.min(n, i.selectedDates[0].getTime()),
            r = Math.max(n, i.selectedDates[0].getTime()),
            a = !1,
            c = 0,
            l = 0,
            d = s;
          d < r;
          d += 864e5
        )
          ee(new Date(d), !0) ||
            ((a = a || (d > s && d < r)),
            d < o && (!c || d > c)
              ? (c = d)
              : d > o && (!l || d < l) && (l = d));
        Array.from(
          i.rContainer.querySelectorAll(
            "*:nth-child(-n+" + i.config.showMonths + ") > ." + t,
          ),
        ).forEach(function (t) {
          var s,
            r,
            d,
            u = t.dateObj.getTime(),
            p = (c > 0 && u < c) || (l > 0 && u > l);
          if (p)
            return (
              t.classList.add("notAllowed"),
              void ["inRange", "startRange", "endRange"].forEach(function (e) {
                t.classList.remove(e);
              })
            );
          (a && !p) ||
            (["startRange", "inRange", "endRange", "notAllowed"].forEach(
              function (e) {
                t.classList.remove(e);
              },
            ),
            void 0 !== e &&
              (e.classList.add(
                n <= i.selectedDates[0].getTime() ? "startRange" : "endRange",
              ),
              o < n && u === o
                ? t.classList.add("startRange")
                : o > n && u === o && t.classList.add("endRange"),
              u >= c &&
                (0 === l || u <= l) &&
                ((r = o),
                (d = n),
                (s = u) > Math.min(r, d) && s < Math.max(r, d)) &&
                t.classList.add("inRange")));
        });
      }
    }
    function se() {
      !i.isOpen || i.config.static || i.config.inline || le();
    }
    function re(e) {
      return function (t) {
        var n = (i.config["_" + e + "Date"] = i.parseDate(
            t,
            i.config.dateFormat,
          )),
          o = i.config["_" + ("min" === e ? "max" : "min") + "Date"];
        (void 0 !== n &&
          (i["min" === e ? "minDateHasTime" : "maxDateHasTime"] =
            n.getHours() > 0 || n.getMinutes() > 0 || n.getSeconds() > 0),
          i.selectedDates &&
            ((i.selectedDates = i.selectedDates.filter(function (e) {
              return ee(e);
            })),
            i.selectedDates.length || "min" !== e || M(n),
            Ce()),
          i.daysContainer &&
            (de(),
            void 0 !== n
              ? (i.currentYearElement[e] = n.getFullYear().toString())
              : i.currentYearElement.removeAttribute(e),
            (i.currentYearElement.disabled =
              !!o && void 0 !== n && o.getFullYear() === n.getFullYear())));
      };
    }
    function ae() {
      return i.config.wrap ? e.querySelector("[data-input]") : e;
    }
    function ce() {
      ("object" != typeof i.config.locale &&
        void 0 === P.l10ns[i.config.locale] &&
        i.config.errorHandler(
          new Error("flatpickr: invalid locale " + i.config.locale),
        ),
        (i.l10n = $(
          $({}, P.l10ns.default),
          "object" == typeof i.config.locale
            ? i.config.locale
            : "default" !== i.config.locale
              ? P.l10ns[i.config.locale]
              : void 0,
        )),
        (w.D = "(" + i.l10n.weekdays.shorthand.join("|") + ")"),
        (w.l = "(" + i.l10n.weekdays.longhand.join("|") + ")"),
        (w.M = "(" + i.l10n.months.shorthand.join("|") + ")"),
        (w.F = "(" + i.l10n.months.longhand.join("|") + ")"),
        (w.K =
          "(" +
          i.l10n.amPM[0] +
          "|" +
          i.l10n.amPM[1] +
          "|" +
          i.l10n.amPM[0].toLowerCase() +
          "|" +
          i.l10n.amPM[1].toLowerCase() +
          ")"),
        void 0 ===
          $($({}, n), JSON.parse(JSON.stringify(e.dataset || {}))).time_24hr &&
          void 0 === P.defaultConfig.time_24hr &&
          (i.config.time_24hr = i.l10n.time_24hr),
        (i.formatDate = b(i)),
        (i.parseDate = C({ config: i.config, l10n: i.l10n })));
    }
    function le(e) {
      if ("function" != typeof i.config.position) {
        if (void 0 !== i.calendarContainer) {
          _e("onPreCalendarPosition");
          var t = e || i._positionElement,
            n = Array.prototype.reduce.call(
              i.calendarContainer.children,
              function (e, t) {
                return e + t.offsetHeight;
              },
              0,
            ),
            o = i.calendarContainer.offsetWidth,
            s = i.config.position.split(" "),
            r = s[0],
            a = s.length > 1 ? s[1] : null,
            c = t.getBoundingClientRect(),
            l = window.innerHeight - c.bottom,
            u = "above" === r || ("below" !== r && l < n && c.top > n),
            p = window.pageYOffset + c.top + (u ? -n - 2 : t.offsetHeight + 2);
          if (
            (d(i.calendarContainer, "arrowTop", !u),
            d(i.calendarContainer, "arrowBottom", u),
            !i.config.inline)
          ) {
            var h = window.pageXOffset + c.left,
              f = !1,
              m = !1;
            ("center" === a
              ? ((h -= (o - c.width) / 2), (f = !0))
              : "right" === a && ((h -= o - c.width), (m = !0)),
              d(i.calendarContainer, "arrowLeft", !f && !m),
              d(i.calendarContainer, "arrowCenter", f),
              d(i.calendarContainer, "arrowRight", m));
            var g =
                window.document.body.offsetWidth -
                (window.pageXOffset + c.right),
              _ = h + o > window.document.body.offsetWidth,
              v = g + o > window.document.body.offsetWidth;
            if ((d(i.calendarContainer, "rightMost", _), !i.config.static))
              if (((i.calendarContainer.style.top = p + "px"), _))
                if (v) {
                  var w = (function () {
                    for (
                      var e = null, t = 0;
                      t < document.styleSheets.length;
                      t++
                    ) {
                      var n = document.styleSheets[t];
                      if (n.cssRules) {
                        try {
                          n.cssRules;
                        } catch (e) {
                          continue;
                        }
                        e = n;
                        break;
                      }
                    }
                    return null != e
                      ? e
                      : ((o = document.createElement("style")),
                        document.head.appendChild(o),
                        o.sheet);
                    var o;
                  })();
                  if (void 0 === w) return;
                  var y = window.document.body.offsetWidth,
                    b = Math.max(0, y / 2 - o / 2),
                    C = w.cssRules.length,
                    x = "{left:" + c.left + "px;right:auto;}";
                  (d(i.calendarContainer, "rightMost", !1),
                    d(i.calendarContainer, "centerMost", !0),
                    w.insertRule(
                      ".flatpickr-calendar.centerMost:before,.flatpickr-calendar.centerMost:after" +
                        x,
                      C,
                    ),
                    (i.calendarContainer.style.left = b + "px"),
                    (i.calendarContainer.style.right = "auto"));
                } else
                  ((i.calendarContainer.style.left = "auto"),
                    (i.calendarContainer.style.right = g + "px"));
              else
                ((i.calendarContainer.style.left = h + "px"),
                  (i.calendarContainer.style.right = "auto"));
          }
        }
      } else i.config.position(i, e);
    }
    function de() {
      i.config.noCalendar || i.isMobile || (z(), ye(), R());
    }
    function ue() {
      (i._input.focus(),
        -1 !== window.navigator.userAgent.indexOf("MSIE") ||
        void 0 !== navigator.msMaxTouchPoints
          ? setTimeout(i.close, 0)
          : i.close());
    }
    function pe(e) {
      (e.preventDefault(), e.stopPropagation());
      var t = h(m(e), function (e) {
        return (
          e.classList &&
          e.classList.contains("flatpickr-day") &&
          !e.classList.contains("flatpickr-disabled") &&
          !e.classList.contains("notAllowed")
        );
      });
      if (void 0 !== t) {
        var n = t,
          o = (i.latestSelectedDateObj = new Date(n.dateObj.getTime())),
          s =
            (o.getMonth() < i.currentMonth ||
              o.getMonth() > i.currentMonth + i.config.showMonths - 1) &&
            "range" !== i.config.mode;
        if (((i.selectedDateElem = n), "single" === i.config.mode))
          i.selectedDates = [o];
        else if ("multiple" === i.config.mode) {
          var r = we(o);
          r ? i.selectedDates.splice(parseInt(r), 1) : i.selectedDates.push(o);
        } else
          "range" === i.config.mode &&
            (2 === i.selectedDates.length && i.clear(!1, !1),
            (i.latestSelectedDateObj = o),
            i.selectedDates.push(o),
            0 !== x(o, i.selectedDates[0], !0) &&
              i.selectedDates.sort(function (e, t) {
                return e.getTime() - t.getTime();
              }));
        if ((A(), s)) {
          var a = i.currentYear !== o.getFullYear();
          ((i.currentYear = o.getFullYear()),
            (i.currentMonth = o.getMonth()),
            a && (_e("onYearChange"), z()),
            _e("onMonthChange"));
        }
        if (
          (ye(),
          R(),
          Ce(),
          s || "range" === i.config.mode || 1 !== i.config.showMonths
            ? void 0 !== i.selectedDateElem &&
              void 0 === i.hourElement &&
              i.selectedDateElem &&
              i.selectedDateElem.focus()
            : F(n),
          void 0 !== i.hourElement &&
            void 0 !== i.hourElement &&
            i.hourElement.focus(),
          i.config.closeOnSelect)
        ) {
          var c = "single" === i.config.mode && !i.config.enableTime,
            l =
              "range" === i.config.mode &&
              2 === i.selectedDates.length &&
              !i.config.enableTime;
          (c || l) && ue();
        }
        O();
      }
    }
    ((i.parseDate = C({ config: i.config, l10n: i.l10n })),
      (i._handlers = []),
      (i.pluginElements = []),
      (i.loadedPlugins = []),
      (i._bind = I),
      (i._setHoursFromDate = M),
      (i._positionCalendar = le),
      (i.changeMonth = G),
      (i.changeYear = X),
      (i.clear = function (e, t) {
        if (
          (void 0 === e && (e = !0),
          void 0 === t && (t = !0),
          (i.input.value = ""),
          void 0 !== i.altInput && (i.altInput.value = ""),
          void 0 !== i.mobileInput && (i.mobileInput.value = ""),
          (i.selectedDates = []),
          (i.latestSelectedDateObj = void 0),
          !0 === t &&
            ((i.currentYear = i._initialDate.getFullYear()),
            (i.currentMonth = i._initialDate.getMonth())),
          !0 === i.config.enableTime)
        ) {
          var n = k(i.config);
          T(n.hours, n.minutes, n.seconds);
        }
        (i.redraw(), e && _e("onChange"));
      }),
      (i.close = function () {
        ((i.isOpen = !1),
          i.isMobile ||
            (void 0 !== i.calendarContainer &&
              i.calendarContainer.classList.remove("open"),
            void 0 !== i._input && i._input.classList.remove("active")),
          _e("onClose"));
      }),
      (i.onMouseOver = ie),
      (i._createElement = u),
      (i.createDay = N),
      (i.destroy = function () {
        void 0 !== i.config && _e("onDestroy");
        for (var e = i._handlers.length; e--;) i._handlers[e].remove();
        if (((i._handlers = []), i.mobileInput))
          (i.mobileInput.parentNode &&
            i.mobileInput.parentNode.removeChild(i.mobileInput),
            (i.mobileInput = void 0));
        else if (i.calendarContainer && i.calendarContainer.parentNode)
          if (i.config.static && i.calendarContainer.parentNode) {
            var t = i.calendarContainer.parentNode;
            if ((t.lastChild && t.removeChild(t.lastChild), t.parentNode)) {
              for (; t.firstChild;) t.parentNode.insertBefore(t.firstChild, t);
              t.parentNode.removeChild(t);
            }
          } else
            i.calendarContainer.parentNode.removeChild(i.calendarContainer);
        (i.altInput &&
          ((i.input.type = "text"),
          i.altInput.parentNode &&
            i.altInput.parentNode.removeChild(i.altInput),
          delete i.altInput),
          i.input &&
            ((i.input.type = i.input._type),
            i.input.classList.remove("flatpickr-input"),
            i.input.removeAttribute("readonly")),
          [
            "_showTimeInput",
            "latestSelectedDateObj",
            "_hideNextMonthArrow",
            "_hidePrevMonthArrow",
            "__hideNextMonthArrow",
            "__hidePrevMonthArrow",
            "isMobile",
            "isOpen",
            "selectedDateElem",
            "minDateHasTime",
            "maxDateHasTime",
            "days",
            "daysContainer",
            "_input",
            "_positionElement",
            "innerContainer",
            "rContainer",
            "monthNav",
            "todayDateElem",
            "calendarContainer",
            "weekdayContainer",
            "prevMonthNav",
            "nextMonthNav",
            "monthsDropdownContainer",
            "currentMonthElement",
            "currentYearElement",
            "navigationCurrentMonth",
            "selectedDateElem",
            "config",
          ].forEach(function (e) {
            try {
              delete i[e];
            } catch (e) {}
          }));
      }),
      (i.isEnabled = ee),
      (i.jumpToDate = L),
      (i.updateValue = Ce),
      (i.open = function (e, t) {
        if ((void 0 === t && (t = i._positionElement), !0 === i.isMobile)) {
          if (e) {
            e.preventDefault();
            var n = m(e);
            n && n.blur();
          }
          return (
            void 0 !== i.mobileInput &&
              (i.mobileInput.focus(), i.mobileInput.click()),
            void _e("onOpen")
          );
        }
        if (!i._input.disabled && !i.config.inline) {
          var o = i.isOpen;
          ((i.isOpen = !0),
            o ||
              (i.calendarContainer.classList.add("open"),
              i._input.classList.add("active"),
              _e("onOpen"),
              le(t)),
            !0 === i.config.enableTime &&
              !0 === i.config.noCalendar &&
              (!1 !== i.config.allowInput ||
                (void 0 !== e && i.timeContainer.contains(e.relatedTarget)) ||
                setTimeout(function () {
                  return i.hourElement.select();
                }, 50)));
        }
      }),
      (i.redraw = de),
      (i.set = function (e, n) {
        if (null !== e && "object" == typeof e)
          for (var o in (Object.assign(i.config, e), e))
            void 0 !== he[o] &&
              he[o].forEach(function (e) {
                return e();
              });
        else
          ((i.config[e] = n),
            void 0 !== he[e]
              ? he[e].forEach(function (e) {
                  return e();
                })
              : t.indexOf(e) > -1 && (i.config[e] = l(n)));
        (i.redraw(), Ce(!0));
      }),
      (i.setDate = function (e, t, n) {
        if (
          (void 0 === t && (t = !1),
          void 0 === n && (n = i.config.dateFormat),
          (0 !== e && !e) || (e instanceof Array && 0 === e.length))
        )
          return i.clear(t);
        (fe(e, n),
          (i.latestSelectedDateObj =
            i.selectedDates[i.selectedDates.length - 1]),
          i.redraw(),
          L(void 0, t),
          M(),
          0 === i.selectedDates.length && i.clear(!1),
          Ce(t),
          t && _e("onChange"));
      }),
      (i.toggle = function (e) {
        if (!0 === i.isOpen) return i.close();
        i.open(e);
      }));
    var he = {
      locale: [ce, Q],
      showMonths: [K, y, V],
      minDate: [L],
      maxDate: [L],
      positionElement: [ge],
      clickOpens: [
        function () {
          !0 === i.config.clickOpens
            ? (I(i._input, "focus", i.open), I(i._input, "click", i.open))
            : (i._input.removeEventListener("focus", i.open),
              i._input.removeEventListener("click", i.open));
        },
      ],
    };
    function fe(e, t) {
      var n = [];
      if (e instanceof Array)
        n = e.map(function (e) {
          return i.parseDate(e, t);
        });
      else if (e instanceof Date || "number" == typeof e)
        n = [i.parseDate(e, t)];
      else if ("string" == typeof e)
        switch (i.config.mode) {
          case "single":
          case "time":
            n = [i.parseDate(e, t)];
            break;
          case "multiple":
            n = e.split(i.config.conjunction).map(function (e) {
              return i.parseDate(e, t);
            });
            break;
          case "range":
            n = e.split(i.l10n.rangeSeparator).map(function (e) {
              return i.parseDate(e, t);
            });
        }
      else
        i.config.errorHandler(
          new Error("Invalid date supplied: " + JSON.stringify(e)),
        );
      ((i.selectedDates = i.config.allowInvalidPreload
        ? n
        : n.filter(function (e) {
            return e instanceof Date && ee(e, !1);
          })),
        "range" === i.config.mode &&
          i.selectedDates.sort(function (e, t) {
            return e.getTime() - t.getTime();
          }));
    }
    function me(e) {
      return e
        .slice()
        .map(function (e) {
          return "string" == typeof e ||
            "number" == typeof e ||
            e instanceof Date
            ? i.parseDate(e, void 0, !0)
            : e && "object" == typeof e && e.from && e.to
              ? {
                  from: i.parseDate(e.from, void 0),
                  to: i.parseDate(e.to, void 0),
                }
              : e;
        })
        .filter(function (e) {
          return e;
        });
    }
    function ge() {
      i._positionElement = i.config.positionElement || i._input;
    }
    function _e(e, t) {
      if (void 0 !== i.config) {
        var n = i.config[e];
        if (void 0 !== n && n.length > 0)
          for (var o = 0; n[o] && o < n.length; o++)
            n[o](i.selectedDates, i.input.value, i, t);
        "onChange" === e &&
          (i.input.dispatchEvent(ve("change")),
          i.input.dispatchEvent(ve("input")));
      }
    }
    function ve(e) {
      var t = document.createEvent("Event");
      return (t.initEvent(e, !0, !0), t);
    }
    function we(e) {
      for (var t = 0; t < i.selectedDates.length; t++) {
        var n = i.selectedDates[t];
        if (n instanceof Date && 0 === x(n, e)) return "" + t;
      }
      return !1;
    }
    function ye() {
      i.config.noCalendar ||
        i.isMobile ||
        !i.monthNav ||
        (i.yearElements.forEach(function (e, t) {
          var n = new Date(i.currentYear, i.currentMonth, 1);
          (n.setMonth(i.currentMonth + t),
            i.config.showMonths > 1 || "static" === i.config.monthSelectorType
              ? (i.monthElements[t].textContent =
                  _(n.getMonth(), i.config.shorthandCurrentMonth, i.l10n) + " ")
              : (i.monthsDropdownContainer.value = n.getMonth().toString()),
            (e.value = n.getFullYear().toString()));
        }),
        (i._hidePrevMonthArrow =
          void 0 !== i.config.minDate &&
          (i.currentYear === i.config.minDate.getFullYear()
            ? i.currentMonth <= i.config.minDate.getMonth()
            : i.currentYear < i.config.minDate.getFullYear())),
        (i._hideNextMonthArrow =
          void 0 !== i.config.maxDate &&
          (i.currentYear === i.config.maxDate.getFullYear()
            ? i.currentMonth + 1 > i.config.maxDate.getMonth()
            : i.currentYear > i.config.maxDate.getFullYear())));
    }
    function be(e) {
      var t =
        e || (i.config.altInput ? i.config.altFormat : i.config.dateFormat);
      return i.selectedDates
        .map(function (e) {
          return i.formatDate(e, t);
        })
        .filter(function (e, t, n) {
          return (
            "range" !== i.config.mode ||
            i.config.enableTime ||
            n.indexOf(e) === t
          );
        })
        .join(
          "range" !== i.config.mode
            ? i.config.conjunction
            : i.l10n.rangeSeparator,
        );
    }
    function Ce(e) {
      (void 0 === e && (e = !0),
        void 0 !== i.mobileInput &&
          i.mobileFormatStr &&
          (i.mobileInput.value =
            void 0 !== i.latestSelectedDateObj
              ? i.formatDate(i.latestSelectedDateObj, i.mobileFormatStr)
              : ""),
        (i.input.value = be(i.config.dateFormat)),
        void 0 !== i.altInput && (i.altInput.value = be(i.config.altFormat)),
        !1 !== e && _e("onValueUpdate"));
    }
    function xe(e) {
      var t = m(e),
        n = i.prevMonthNav.contains(t),
        o = i.nextMonthNav.contains(t);
      n || o
        ? G(n ? -1 : 1)
        : i.yearElements.indexOf(t) >= 0
          ? t.select()
          : t.classList.contains("arrowUp")
            ? i.changeYear(i.currentYear + 1)
            : t.classList.contains("arrowDown") &&
              i.changeYear(i.currentYear - 1);
    }
    return (
      (function () {
        ((i.element = i.input = e),
          (i.isOpen = !1),
          (function () {
            var s = [
                "wrap",
                "weekNumbers",
                "allowInput",
                "allowInvalidPreload",
                "clickOpens",
                "time_24hr",
                "enableTime",
                "noCalendar",
                "altInput",
                "shorthandCurrentMonth",
                "inline",
                "static",
                "enableSeconds",
                "disableMobile",
              ],
              r = $($({}, JSON.parse(JSON.stringify(e.dataset || {}))), n),
              a = {};
            ((i.config.parseDate = r.parseDate),
              (i.config.formatDate = r.formatDate),
              Object.defineProperty(i.config, "enable", {
                get: function () {
                  return i.config._enable;
                },
                set: function (e) {
                  i.config._enable = me(e);
                },
              }),
              Object.defineProperty(i.config, "disable", {
                get: function () {
                  return i.config._disable;
                },
                set: function (e) {
                  i.config._disable = me(e);
                },
              }));
            var c = "time" === r.mode;
            if (!r.dateFormat && (r.enableTime || c)) {
              var d = P.defaultConfig.dateFormat || o.dateFormat;
              a.dateFormat =
                r.noCalendar || c
                  ? "H:i" + (r.enableSeconds ? ":S" : "")
                  : d + " H:i" + (r.enableSeconds ? ":S" : "");
            }
            if (r.altInput && (r.enableTime || c) && !r.altFormat) {
              var u = P.defaultConfig.altFormat || o.altFormat;
              a.altFormat =
                r.noCalendar || c
                  ? "h:i" + (r.enableSeconds ? ":S K" : " K")
                  : u + " h:i" + (r.enableSeconds ? ":S" : "") + " K";
            }
            (Object.defineProperty(i.config, "minDate", {
              get: function () {
                return i.config._minDate;
              },
              set: re("min"),
            }),
              Object.defineProperty(i.config, "maxDate", {
                get: function () {
                  return i.config._maxDate;
                },
                set: re("max"),
              }));
            var p = function (e) {
              return function (t) {
                i.config["min" === e ? "_minTime" : "_maxTime"] = i.parseDate(
                  t,
                  "H:i:S",
                );
              };
            };
            (Object.defineProperty(i.config, "minTime", {
              get: function () {
                return i.config._minTime;
              },
              set: p("min"),
            }),
              Object.defineProperty(i.config, "maxTime", {
                get: function () {
                  return i.config._maxTime;
                },
                set: p("max"),
              }),
              "time" === r.mode &&
                ((i.config.noCalendar = !0), (i.config.enableTime = !0)),
              Object.assign(i.config, a, r));
            for (var h = 0; h < s.length; h++)
              i.config[s[h]] =
                !0 === i.config[s[h]] || "true" === i.config[s[h]];
            for (
              t
                .filter(function (e) {
                  return void 0 !== i.config[e];
                })
                .forEach(function (e) {
                  i.config[e] = l(i.config[e] || []).map(v);
                }),
                i.isMobile =
                  !i.config.disableMobile &&
                  !i.config.inline &&
                  "single" === i.config.mode &&
                  !i.config.disable.length &&
                  !i.config.enable &&
                  !i.config.weekNumbers &&
                  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
                    navigator.userAgent,
                  ),
                h = 0;
              h < i.config.plugins.length;
              h++
            ) {
              var f = i.config.plugins[h](i) || {};
              for (var m in f)
                t.indexOf(m) > -1
                  ? (i.config[m] = l(f[m]).map(v).concat(i.config[m]))
                  : void 0 === r[m] && (i.config[m] = f[m]);
            }
            (r.altInputClass ||
              (i.config.altInputClass =
                ae().className + " " + i.config.altInputClass),
              _e("onParseConfig"));
          })(),
          ce(),
          (i.input = ae()),
          i.input
            ? ((i.input._type = i.input.type),
              (i.input.type = "text"),
              i.input.classList.add("flatpickr-input"),
              (i._input = i.input),
              i.config.altInput &&
                ((i.altInput = u(i.input.nodeName, i.config.altInputClass)),
                (i._input = i.altInput),
                (i.altInput.placeholder = i.input.placeholder),
                (i.altInput.disabled = i.input.disabled),
                (i.altInput.required = i.input.required),
                (i.altInput.tabIndex = i.input.tabIndex),
                (i.altInput.type = "text"),
                i.input.setAttribute("type", "hidden"),
                !i.config.static &&
                  i.input.parentNode &&
                  i.input.parentNode.insertBefore(
                    i.altInput,
                    i.input.nextSibling,
                  )),
              i.config.allowInput ||
                i._input.setAttribute("readonly", "readonly"),
              ge())
            : i.config.errorHandler(
                new Error("Invalid input element specified"),
              ),
          (function () {
            ((i.selectedDates = []),
              (i.now = i.parseDate(i.config.now) || new Date()));
            var e =
              i.config.defaultDate ||
              (("INPUT" !== i.input.nodeName &&
                "TEXTAREA" !== i.input.nodeName) ||
              !i.input.placeholder ||
              i.input.value !== i.input.placeholder
                ? i.input.value
                : null);
            (e && fe(e, i.config.dateFormat),
              (i._initialDate =
                i.selectedDates.length > 0
                  ? i.selectedDates[0]
                  : i.config.minDate &&
                      i.config.minDate.getTime() > i.now.getTime()
                    ? i.config.minDate
                    : i.config.maxDate &&
                        i.config.maxDate.getTime() < i.now.getTime()
                      ? i.config.maxDate
                      : i.now),
              (i.currentYear = i._initialDate.getFullYear()),
              (i.currentMonth = i._initialDate.getMonth()),
              i.selectedDates.length > 0 &&
                (i.latestSelectedDateObj = i.selectedDates[0]),
              void 0 !== i.config.minTime &&
                (i.config.minTime = i.parseDate(i.config.minTime, "H:i")),
              void 0 !== i.config.maxTime &&
                (i.config.maxTime = i.parseDate(i.config.maxTime, "H:i")),
              (i.minDateHasTime =
                !!i.config.minDate &&
                (i.config.minDate.getHours() > 0 ||
                  i.config.minDate.getMinutes() > 0 ||
                  i.config.minDate.getSeconds() > 0)),
              (i.maxDateHasTime =
                !!i.config.maxDate &&
                (i.config.maxDate.getHours() > 0 ||
                  i.config.maxDate.getMinutes() > 0 ||
                  i.config.maxDate.getSeconds() > 0)));
          })(),
          (i.utils = {
            getDaysInMonth: function (e, t) {
              return (
                void 0 === e && (e = i.currentMonth),
                void 0 === t && (t = i.currentYear),
                1 === e && ((t % 4 == 0 && t % 100 != 0) || t % 400 == 0)
                  ? 29
                  : i.l10n.daysInMonth[e]
              );
            },
          }),
          i.isMobile ||
            (function () {
              var e = window.document.createDocumentFragment();
              if (
                ((i.calendarContainer = u("div", "flatpickr-calendar")),
                (i.calendarContainer.tabIndex = -1),
                !i.config.noCalendar)
              ) {
                if (
                  (e.appendChild(
                    ((i.monthNav = u("div", "flatpickr-months")),
                    (i.yearElements = []),
                    (i.monthElements = []),
                    (i.prevMonthNav = u("span", "flatpickr-prev-month")),
                    (i.prevMonthNav.innerHTML = i.config.prevArrow),
                    (i.nextMonthNav = u("span", "flatpickr-next-month")),
                    (i.nextMonthNav.innerHTML = i.config.nextArrow),
                    K(),
                    Object.defineProperty(i, "_hidePrevMonthArrow", {
                      get: function () {
                        return i.__hidePrevMonthArrow;
                      },
                      set: function (e) {
                        i.__hidePrevMonthArrow !== e &&
                          (d(i.prevMonthNav, "flatpickr-disabled", e),
                          (i.__hidePrevMonthArrow = e));
                      },
                    }),
                    Object.defineProperty(i, "_hideNextMonthArrow", {
                      get: function () {
                        return i.__hideNextMonthArrow;
                      },
                      set: function (e) {
                        i.__hideNextMonthArrow !== e &&
                          (d(i.nextMonthNav, "flatpickr-disabled", e),
                          (i.__hideNextMonthArrow = e));
                      },
                    }),
                    (i.currentYearElement = i.yearElements[0]),
                    ye(),
                    i.monthNav),
                  ),
                  (i.innerContainer = u("div", "flatpickr-innerContainer")),
                  i.config.weekNumbers)
                ) {
                  var t = (function () {
                      i.calendarContainer.classList.add("hasWeeks");
                      var e = u("div", "flatpickr-weekwrapper");
                      e.appendChild(
                        u("span", "flatpickr-weekday", i.l10n.weekAbbreviation),
                      );
                      var t = u("div", "flatpickr-weeks");
                      return (
                        e.appendChild(t),
                        { weekWrapper: e, weekNumbers: t }
                      );
                    })(),
                    n = t.weekWrapper,
                    o = t.weekNumbers;
                  (i.innerContainer.appendChild(n),
                    (i.weekNumbers = o),
                    (i.weekWrapper = n));
                }
                ((i.rContainer = u("div", "flatpickr-rContainer")),
                  i.rContainer.appendChild(V()),
                  i.daysContainer ||
                    ((i.daysContainer = u("div", "flatpickr-days")),
                    (i.daysContainer.tabIndex = -1)),
                  R(),
                  i.rContainer.appendChild(i.daysContainer),
                  i.innerContainer.appendChild(i.rContainer),
                  e.appendChild(i.innerContainer));
              }
              (i.config.enableTime &&
                e.appendChild(
                  (function () {
                    (i.calendarContainer.classList.add("hasTime"),
                      i.config.noCalendar &&
                        i.calendarContainer.classList.add("noCalendar"));
                    var e = k(i.config);
                    ((i.timeContainer = u("div", "flatpickr-time")),
                      (i.timeContainer.tabIndex = -1));
                    var t = u("span", "flatpickr-time-separator", ":"),
                      n = f("flatpickr-hour", {
                        "aria-label": i.l10n.hourAriaLabel,
                      });
                    i.hourElement = n.getElementsByTagName("input")[0];
                    var o = f("flatpickr-minute", {
                      "aria-label": i.l10n.minuteAriaLabel,
                    });
                    if (
                      ((i.minuteElement = o.getElementsByTagName("input")[0]),
                      (i.hourElement.tabIndex = i.minuteElement.tabIndex = -1),
                      (i.hourElement.value = r(
                        i.latestSelectedDateObj
                          ? i.latestSelectedDateObj.getHours()
                          : i.config.time_24hr
                            ? e.hours
                            : (function (e) {
                                switch (e % 24) {
                                  case 0:
                                  case 12:
                                    return 12;
                                  default:
                                    return e % 12;
                                }
                              })(e.hours),
                      )),
                      (i.minuteElement.value = r(
                        i.latestSelectedDateObj
                          ? i.latestSelectedDateObj.getMinutes()
                          : e.minutes,
                      )),
                      i.hourElement.setAttribute(
                        "step",
                        i.config.hourIncrement.toString(),
                      ),
                      i.minuteElement.setAttribute(
                        "step",
                        i.config.minuteIncrement.toString(),
                      ),
                      i.hourElement.setAttribute(
                        "min",
                        i.config.time_24hr ? "0" : "1",
                      ),
                      i.hourElement.setAttribute(
                        "max",
                        i.config.time_24hr ? "23" : "12",
                      ),
                      i.hourElement.setAttribute("maxlength", "2"),
                      i.minuteElement.setAttribute("min", "0"),
                      i.minuteElement.setAttribute("max", "59"),
                      i.minuteElement.setAttribute("maxlength", "2"),
                      i.timeContainer.appendChild(n),
                      i.timeContainer.appendChild(t),
                      i.timeContainer.appendChild(o),
                      i.config.time_24hr &&
                        i.timeContainer.classList.add("time24hr"),
                      i.config.enableSeconds)
                    ) {
                      i.timeContainer.classList.add("hasSeconds");
                      var s = f("flatpickr-second");
                      ((i.secondElement = s.getElementsByTagName("input")[0]),
                        (i.secondElement.value = r(
                          i.latestSelectedDateObj
                            ? i.latestSelectedDateObj.getSeconds()
                            : e.seconds,
                        )),
                        i.secondElement.setAttribute(
                          "step",
                          i.minuteElement.getAttribute("step"),
                        ),
                        i.secondElement.setAttribute("min", "0"),
                        i.secondElement.setAttribute("max", "59"),
                        i.secondElement.setAttribute("maxlength", "2"),
                        i.timeContainer.appendChild(
                          u("span", "flatpickr-time-separator", ":"),
                        ),
                        i.timeContainer.appendChild(s));
                    }
                    return (
                      i.config.time_24hr ||
                        ((i.amPM = u(
                          "span",
                          "flatpickr-am-pm",
                          i.l10n.amPM[
                            a(
                              (i.latestSelectedDateObj
                                ? i.hourElement.value
                                : i.config.defaultHour) > 11,
                            )
                          ],
                        )),
                        (i.amPM.title = i.l10n.toggleTitle),
                        (i.amPM.tabIndex = -1),
                        i.timeContainer.appendChild(i.amPM)),
                      i.timeContainer
                    );
                  })(),
                ),
                d(i.calendarContainer, "rangeMode", "range" === i.config.mode),
                d(i.calendarContainer, "animate", !0 === i.config.animate),
                d(i.calendarContainer, "multiMonth", i.config.showMonths > 1),
                i.calendarContainer.appendChild(e));
              var s =
                void 0 !== i.config.appendTo &&
                void 0 !== i.config.appendTo.nodeType;
              if (
                (i.config.inline || i.config.static) &&
                (i.calendarContainer.classList.add(
                  i.config.inline ? "inline" : "static",
                ),
                i.config.inline &&
                  (!s && i.element.parentNode
                    ? i.element.parentNode.insertBefore(
                        i.calendarContainer,
                        i._input.nextSibling,
                      )
                    : void 0 !== i.config.appendTo &&
                      i.config.appendTo.appendChild(i.calendarContainer)),
                i.config.static)
              ) {
                var c = u("div", "flatpickr-wrapper");
                (i.element.parentNode &&
                  i.element.parentNode.insertBefore(c, i.element),
                  c.appendChild(i.element),
                  i.altInput && c.appendChild(i.altInput),
                  c.appendChild(i.calendarContainer));
              }
              i.config.static ||
                i.config.inline ||
                (void 0 !== i.config.appendTo
                  ? i.config.appendTo
                  : window.document.body
                ).appendChild(i.calendarContainer);
            })(),
          (function () {
            if (
              (i.config.wrap &&
                ["open", "close", "toggle", "clear"].forEach(function (e) {
                  Array.prototype.forEach.call(
                    i.element.querySelectorAll("[data-" + e + "]"),
                    function (t) {
                      return I(t, "click", i[e]);
                    },
                  );
                }),
              i.isMobile)
            )
              !(function () {
                var e = i.config.enableTime
                  ? i.config.noCalendar
                    ? "time"
                    : "datetime-local"
                  : "date";
                ((i.mobileInput = u(
                  "input",
                  i.input.className + " flatpickr-mobile",
                )),
                  (i.mobileInput.tabIndex = 1),
                  (i.mobileInput.type = e),
                  (i.mobileInput.disabled = i.input.disabled),
                  (i.mobileInput.required = i.input.required),
                  (i.mobileInput.placeholder = i.input.placeholder),
                  (i.mobileFormatStr =
                    "datetime-local" === e
                      ? "Y-m-d\\TH:i:S"
                      : "date" === e
                        ? "Y-m-d"
                        : "H:i:S"),
                  i.selectedDates.length > 0 &&
                    (i.mobileInput.defaultValue = i.mobileInput.value =
                      i.formatDate(i.selectedDates[0], i.mobileFormatStr)),
                  i.config.minDate &&
                    (i.mobileInput.min = i.formatDate(
                      i.config.minDate,
                      "Y-m-d",
                    )),
                  i.config.maxDate &&
                    (i.mobileInput.max = i.formatDate(
                      i.config.maxDate,
                      "Y-m-d",
                    )),
                  i.input.getAttribute("step") &&
                    (i.mobileInput.step = String(i.input.getAttribute("step"))),
                  (i.input.type = "hidden"),
                  void 0 !== i.altInput && (i.altInput.type = "hidden"));
                try {
                  i.input.parentNode &&
                    i.input.parentNode.insertBefore(
                      i.mobileInput,
                      i.input.nextSibling,
                    );
                } catch (e) {}
                I(i.mobileInput, "change", function (e) {
                  (i.setDate(m(e).value, !1, i.mobileFormatStr),
                    _e("onChange"),
                    _e("onClose"));
                });
              })();
            else {
              var e = c(se, 50);
              if (
                ((i._debouncedChange = c(O, 300)),
                i.daysContainer &&
                  !/iPhone|iPad|iPod/i.test(navigator.userAgent) &&
                  I(i.daysContainer, "mouseover", function (e) {
                    "range" === i.config.mode && ie(m(e));
                  }),
                I(i._input, "keydown", oe),
                void 0 !== i.calendarContainer &&
                  I(i.calendarContainer, "keydown", oe),
                i.config.inline || i.config.static || I(window, "resize", e),
                void 0 !== window.ontouchstart
                  ? I(window.document, "touchstart", Z)
                  : I(window.document, "mousedown", Z),
                I(window.document, "focus", Z, { capture: !0 }),
                !0 === i.config.clickOpens &&
                  (I(i._input, "focus", i.open), I(i._input, "click", i.open)),
                void 0 !== i.daysContainer &&
                  (I(i.monthNav, "click", xe),
                  I(i.monthNav, ["keyup", "increment"], S),
                  I(i.daysContainer, "click", pe)),
                void 0 !== i.timeContainer &&
                  void 0 !== i.minuteElement &&
                  void 0 !== i.hourElement)
              ) {
                (I(i.timeContainer, ["increment"], j),
                  I(i.timeContainer, "blur", j, { capture: !0 }),
                  I(i.timeContainer, "click", W),
                  I(
                    [i.hourElement, i.minuteElement],
                    ["focus", "click"],
                    function (e) {
                      return m(e).select();
                    },
                  ),
                  void 0 !== i.secondElement &&
                    I(i.secondElement, "focus", function () {
                      return i.secondElement && i.secondElement.select();
                    }),
                  void 0 !== i.amPM &&
                    I(i.amPM, "click", function (e) {
                      j(e);
                    }));
              }
              i.config.allowInput && I(i._input, "blur", ne);
            }
          })(),
          (i.selectedDates.length || i.config.noCalendar) &&
            (i.config.enableTime &&
              M(i.config.noCalendar ? i.latestSelectedDateObj : void 0),
            Ce(!1)),
          y());
        var s = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
        (!i.isMobile && s && le(), _e("onReady"));
      })(),
      i
    );
  }
  function A(e, t) {
    for (
      var n = Array.prototype.slice.call(e).filter(function (e) {
          return e instanceof HTMLElement;
        }),
        o = [],
        i = 0;
      i < n.length;
      i++
    ) {
      var s = n[i];
      try {
        if (null !== s.getAttribute("data-fp-omit")) continue;
        (void 0 !== s._flatpickr &&
          (s._flatpickr.destroy(), (s._flatpickr = void 0)),
          (s._flatpickr = j(s, t || {})),
          o.push(s._flatpickr));
      } catch (e) {
        console.error(e);
      }
    }
    return 1 === o.length ? o[0] : o;
  }
  "undefined" != typeof HTMLElement &&
    "undefined" != typeof HTMLCollection &&
    "undefined" != typeof NodeList &&
    ((HTMLCollection.prototype.flatpickr = NodeList.prototype.flatpickr =
      function (e) {
        return A(this, e);
      }),
    (HTMLElement.prototype.flatpickr = function (e) {
      return A([this], e);
    }));
  var P = function (e, t) {
    return "string" == typeof e
      ? A(window.document.querySelectorAll(e), t)
      : e instanceof Node
        ? A([e], t)
        : A(e, t);
  };
  ((P.defaultConfig = {}),
    (P.l10ns = { en: $({}, s), default: $({}, s) }),
    (P.localize = function (e) {
      P.l10ns.default = $($({}, P.l10ns.default), e);
    }),
    (P.setDefaults = function (e) {
      P.defaultConfig = $($({}, P.defaultConfig), e);
    }),
    (P.parseDate = C({})),
    (P.formatDate = b({})),
    (P.compareDates = x),
    "undefined" != typeof jQuery &&
      void 0 !== jQuery.fn &&
      (jQuery.fn.flatpickr = function (e) {
        return A(this, e);
      }),
    (Date.prototype.fp_incr = function (e) {
      return new Date(
        this.getFullYear(),
        this.getMonth(),
        this.getDate() + ("string" == typeof e ? parseInt(e, 10) : e),
      );
    }),
    "undefined" != typeof window && (window.flatpickr = P),
    (
      window.HancodeConditionalLogic ||
      (function (e, t, n) {
        const o = {
          l10n: hancode,
          current_select: null,
          init: function () {
            o.should_init() &&
              (o.find_elements(),
              o.add_events(),
              o.show_relations_for_all_rows(),
              o.maybe_switch_location());
          },
          should_init: function () {
            return void 0 !== hancode.conditions;
          },
          find_elements: function () {
            ((o.conditions = hancode.conditions),
              (o.conditions_holder = n(
                e.getElementById("hancode-conditions-holder"),
              )),
              (o.conditions_input = n(e.getElementById("hancode-cl-rules"))),
              (o.add_group_button = n(
                e.getElementById("hancode-cl-add-group"),
              )),
              (o.group_template = n(
                e.getElementById("hancode-conditions-group-markup"),
              ).html()),
              (o.row_template = n(
                e.getElementById("hancode-conditions-group-row-markup"),
              ).html()),
              (o.show_hide_input = n(e.getElementById("hancode-cl-show-hide"))),
              (o.document = n(e)),
              (o.options_dropdown = n(e.getElementById("hancode_cl_picker"))));
          },
          add_events: function () {
            (o.init_add_group(),
              o.init_add_row(),
              o.init_remove_row(),
              o.init_change_type(),
              o.init_capture_rules(),
              o.init_change_show_hide(),
              o.init_select2(),
              jQuery(function () {
                o.trigger_row_loaded();
              }));
          },
          show_relations_for_all_rows() {
            o.conditions_holder.find(".hancode-cl-rules-row").each(function () {
              o.show_hide_relation_options(n(this));
            });
          },
          init_add_group: function () {
            o.add_group_button.on("click", function () {
              o.add_group();
            });
          },
          add_group() {
            const e = o.get_new_group();
            (o.conditions_holder.append(e),
              o.add_new_row(e.find(".hancode-cl-group-rules")),
              o.build_rules_from_inputs());
          },
          get_new_group: () => n(o.group_template),
          get_new_row: () => n(o.row_template),
          init_add_row() {
            o.conditions_holder.on("click", ".hancode-cl-add-row", function () {
              o.add_new_row(
                n(this)
                  .closest(".hancode-cl-group")
                  .find(".hancode-cl-group-rules"),
              );
            });
          },
          init_remove_row() {
            o.conditions_holder.on(
              "click",
              ".hancode-cl-remove-row",
              function () {
                const e = n(this).closest(".hancode-cl-group");
                (n(this).closest(".hancode-cl-rules-row").remove(),
                  o.maybe_remove_group(e),
                  o.build_rules_from_inputs(),
                  o.options_dropdown.addClass("hancode-hidden"),
                  (o.current_select = null));
              },
            );
          },
          maybe_remove_group(e) {
            0 ===
              e.find(".hancode-cl-group-rules .hancode-cl-rules-row").length &&
              (o.options_dropdown.appendTo("body"), o.remove_group(e));
          },
          remove_group(e) {
            (e.remove(), o.build_rules_from_inputs());
          },
          add_new_row(e) {
            const t = o.get_new_row();
            t.appendTo(e);
            const n = t.find(".hancode-cl-rule-type");
            (o.handle_type_change(n), o.build_rules_from_inputs(), n.focus());
          },
          init_change_type() {
            (o.conditions_holder.on(
              "click",
              ".hancode-cl-rule-type-container",
              function (e) {
                (e.preventDefault(), e.stopPropagation());
                const t = n(this).find(".hancode-cl-rule-type");
                o.options_dropdown.hasClass("hancode-hidden") ||
                !t.is(o.current_select)
                  ? (o.options_dropdown.trigger("hancode_select_item", t.val()),
                    (o.current_select = t),
                    o.options_dropdown.insertAfter(
                      t.closest(".hancode-cl-rules-row"),
                    ),
                    o.options_dropdown.removeClass("hancode-hidden"),
                    o.options_dropdown
                      .find(".hancode-items-search-input")
                      .focus())
                  : o.options_dropdown.addClass("hancode-hidden");
              },
            ),
              o.conditions_holder.on(
                "change",
                ".hancode-cl-rule-type",
                function () {
                  o.handle_type_change(n(this));
                },
              ),
              o.options_dropdown.on(
                "change",
                ".hancode-radio-cl-option",
                function () {
                  const e = n(this).val();
                  (o.current_select.val(e).trigger("change"),
                    o.options_dropdown.trigger("hancode_select_item", e),
                    o.options_dropdown.addClass("hancode-hidden"));
                },
              ));
          },
          init_change_show_hide() {
            o.show_hide_input.on("change", function () {
              o.build_rules_from_inputs();
            });
          },
          handle_type_change(e) {
            const t = e.find("option:selected"),
              n = e.val(),
              i = t.closest("optgroup").data("type"),
              s = e.closest(".hancode-cl-rules-row"),
              r = o.conditions[i].options[n];
            (s.find(".hancode-cl-rule-value").html(o.get_input_markup(r)),
              s.find(".hancode-cl-rule-relation option").prop("selected", !1),
              o.show_hide_relation_options(s, !0),
              o.init_select2(),
              o.trigger_row_loaded(e));
          },
          get_input_markup(e) {
            let t = "";
            switch (e.type) {
              case "select":
                t = o.get_input_select(e.options, e.multiple);
                break;
              case "text":
                t = o.get_input_text();
                break;
              case "ajax":
                t = o.get_input_ajax(e.options, e.multiple);
                break;
              case "time":
                t = o.get_input_time();
                break;
              case "date":
                t = o.get_input_date();
                break;
              case "datetime":
                t = o.get_input_datetime();
            }
            return t;
          },
          get_input_select(e, t = !1) {
            const o = n("<select/>");
            return (
              t &&
                (o.attr("multiple", "multiple"), o.addClass("hancode-select2")),
              n.each(e, function (e, t) {
                o.append(
                  n("<option />", {
                    value: t.value,
                    disabled: !0 === t.disabled,
                  }).text(t.label),
                );
              }),
              o
            );
          },
          get_input_text: () =>
            n('<input type="text" class="hancode-input-text" />'),
          get_input_ajax(e, t) {
            const o = n(
              '<select data-action="' + e + '" class="hancode-select2-ajax" />',
            );
            return (t && o.attr("multiple", "multiple"), o);
          },
          get_input_time: () =>
            n(
              '<input type="text" class="hancode-input-text hancode-input-time" />',
            ),
          get_input_date: () =>
            n(
              '<input type="text" class="hancode-input-text hancode-input-date" />',
            ),
          get_input_datetime: () =>
            n(
              '<input type="text" class="hancode-input-text hancode-input-datetime" />',
            ),
          init_capture_rules() {
            o.conditions_holder.on("change", "input,select", function () {
              o.build_rules_from_inputs();
            });
          },
          build_rules_from_inputs() {
            const e = o.conditions_holder.find(".hancode-cl-group"),
              t = [];
            e.each(function (e) {
              const i = n(this).find(".hancode-cl-rules-row");
              ((t[e] = []),
                i.each(function () {
                  const i = n(this),
                    s = i.find(".hancode-cl-rule-type"),
                    r = s
                      .find("option:selected")
                      .closest("optgroup")
                      .data("type"),
                    a = s.val(),
                    c = {},
                    l = o.conditions[r].options[a];
                  if (
                    ((c.type = r),
                    (c.option = a),
                    (c.relation = i.find(".hancode-cl-rule-relation").val()),
                    (c.value = o.get_input_value(l, i)),
                    "post_meta" === a || "user_meta" === a)
                  ) {
                    const e =
                        "post_meta" === a
                          ? ".hancode-cl-rule-meta-key"
                          : ".hancode-cl-rule-user-meta-key",
                      t = "post_meta" === a ? "meta_key" : "user_meta_key",
                      n = i.find(e).val();
                    c[t] = n || null;
                  }
                  null !== c.value && t[e].push(c);
                }));
            });
            const i = { show: o.show_hide_input.val(), groups: t };
            o.conditions_input.val(JSON.stringify(i));
          },
          get_input_value(e, t) {
            let n = "";
            switch (e.type) {
              case "select":
              case "ajax":
                n = t.find(".hancode-cl-rule-value select").val();
                break;
              case "text":
              case "time":
              case "date":
              case "datetime":
                n = t.find(".hancode-cl-rule-value input").val();
            }
            return n;
          },
          show_hide_relation_options(e, t = !1) {
            const i = e.find(".hancode-cl-rule-type"),
              s = i.val(),
              r = i.find("option:selected").closest("optgroup").data("type"),
              a = e.find(".hancode-cl-rule-relation"),
              c = a.find("option"),
              l = {
                select: ["=", "!="],
                ajax: ["=", "!="],
                text: ["contains", "notcontains", "=", "!="],
                date: ["=", "!=", "before", "after", "before-or", "after-or"],
                datetime: [
                  "=",
                  "!=",
                  "before",
                  "after",
                  "before-or",
                  "after-or",
                ],
                time: ["=", "before", "after", "before-or", "after-or"],
              }[o.conditions[r].options[s].type],
              d = o.l10n.cl_labels_custom[s];
            let u = null;
            if (
              (c.each(function () {
                const e = n(this).attr("value");
                l.indexOf(e) > -1
                  ? (null === u && (u = e),
                    n(this).show(),
                    d && d[e]
                      ? n(this).text(d[e])
                      : n(this).text(o.l10n.cl_labels[e]))
                  : n(this).hide();
              }),
              u && t && a.val(u),
              d && d.placeholder)
            ) {
              const t = e.find(".hancode-select2-ajax"),
                n = e.find(".hancode-input-text");
              (t.length > 0 && t.data("placeholder", d.placeholder),
                n.length > 0 && n.attr("placeholder", d.placeholder));
            }
          },
          init_select2() {
            (o.conditions_holder.find(".hancode-select2").selectWoo(),
              o.conditions_holder.find(".hancode-select2-ajax").selectWoo({
                ajax: {
                  url: ajaxurl,
                  data: function (e) {
                    return {
                      action: n(this).data("action"),
                      term: e.term,
                      _wpnonce: o.l10n.nonce,
                    };
                  },
                },
              }));
          },
          trigger_row_loaded(t = null) {
            n(e.body).trigger("hancode_cl_type_loaded", {
              conditions_holder: o.conditions_holder,
              element: t,
            });
          },
          maybe_switch_location() {
            const e = n('input[name="hancode_auto_insert_location"]:checked'),
              t = n("#hancode_snippet_type");
            n("#hancode_conditional_logic_enable").on("change", function () {
              if (
                "php" !== t.val() ||
                "everywhere" !== e.val() ||
                !n(this).is(":checked")
              )
                return;
              const i = n(this).closest(".hancode-metabox-form-row");
              (n(
                'input[name="hancode_auto_insert_location"][value="frontend_cl"]',
              )
                .prop("checked", !0)
                .trigger("change"),
                HancodeAdminNotices.get_notice(
                  o.l10n.php_cl_location_notice,
                  "notice-warning notice-alt",
                ).insertBefore(i),
                o.document.trigger("wp-updates-notice-added"));
            });
          },
        };
        return o;
      })(document, window, jQuery)
    ).init(),
    n(209),
    n(197),
    n(719),
    n(132),
    n(609),
    n(429),
    n(615),
    n(875),
    n(405),
    n(332),
    n(512),
    n(327),
    n(866),
    n(967),
    n(799),
    n(596),
    n(960),
    n(695),
    n(790),
    n(481),
    n(47));
}

bootstrap();
