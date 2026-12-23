/**
 * Recovered from the Hancode distribution bundle (module 47).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module47() {
  (
    window.HancodeLivePreviewEditor ||
    (function (e, t, n) {
      const o = {
        l10n: hancode,
        editor: null,
        iframe: null,
        iframeWindow: null,
        hasChanges: !1,
        debounceTimer: null,
        storeDebounceTimer: null,
        previewReady: !1,
        currentDevice: "desktop",
        init: function () {
          (o.init_live_preview_button(),
            "undefined" != typeof hancode &&
              void 0 !== hancode.livePreview &&
              ((o.config = hancode.livePreview),
              o.find_elements(),
              o.init_editor(),
              o.init_resizer(),
              o.init_iframe(),
              o.init_device_toggles(),
              o.init_save_button(),
              o.init_discard_button(),
              o.init_message_listener(),
              o.prevent_unload()));
        },
        find_elements: function () {
          ((o.iframeEl = n(e.getElementById(o.config.iframeId))),
            (o.saveButtonEl = n(e.getElementById("hancode-live-preview-save"))),
            (o.discardButtonEl = n(
              e.getElementById("hancode-live-preview-discard"),
            )),
            (o.deviceTogglesEl = n(
              e.getElementsByClassName("hancode-device-toggle"),
            )),
            (o.iframeWrapperEl = n(
              e.getElementsByClassName("hancode-live-preview-iframe-wrapper"),
            )),
            (o.loadingEl = n(
              e.getElementsByClassName("hancode-live-preview-loading"),
            )));
        },
        init_editor: function () {
          if (!e.getElementById(o.config.editorId)) return;
          const n = function (e) {
            if (
              ((e = "number" == typeof e ? e : 0),
              void 0 !== t.HancodeAdminCodeEditor)
            ) {
              const e = t.HancodeAdminCodeEditor.get_editor(o.config.editorId);
              if (e)
                return (
                  (o.editor = e),
                  o.editor.on("change", function () {
                    (o.mark_as_changed(),
                      o.send_css_to_preview(),
                      o.schedule_store_preview_css());
                  }),
                  void o.send_css_to_preview()
                );
            }
            e < 100 &&
              setTimeout(function () {
                n(e + 1);
              }, 50);
          };
          n(0);
        },
        init_resizer: function () {
          const n = e.querySelector(".hancode-live-preview-resizer"),
            i = e.querySelector(".hancode-live-preview-editor"),
            s = e.querySelector(".hancode-live-preview-container");
          if (!n || !i || !s) return;
          const r = 200,
            a = function () {
              return t.matchMedia("(max-width: 1200px)").matches;
            },
            c = function () {
              return a()
                ? "hancodeLivePreviewEditorHeight"
                : "hancodeLivePreviewEditorWidth";
            },
            l = function () {
              o.editor &&
                "function" == typeof o.editor.refresh &&
                o.editor.refresh();
            },
            d = function () {
              let e = null;
              try {
                e = t.localStorage.getItem(c());
              } catch (t) {
                e = null;
              }
              if (e) {
                const t = a() ? s.clientHeight : s.clientWidth,
                  n = Math.min(Math.max(parseInt(e, 10), r), t - r);
                i.style.flexBasis = n + "px";
              } else i.style.flexBasis = "";
              l();
            };
          let u = 0,
            p = 0,
            h = !1;
          const f = function (e) {
              const t = h ? s.clientHeight : s.clientWidth,
                n = (h ? e.clientY : e.clientX) - u,
                o = Math.min(Math.max(p + n, r), t - r);
              i.style.flexBasis = o + "px";
            },
            m = function () {
              (e.removeEventListener("mousemove", f),
                t.removeEventListener("mouseup", m),
                s.classList.remove("hancode-live-preview-resizing"));
              const n = h ? i.offsetHeight : i.offsetWidth;
              try {
                t.localStorage.setItem(c(), n);
              } catch (e) {}
              l();
            };
          (n.addEventListener("mousedown", function (n) {
            (n.preventDefault(),
              (h = a()),
              (u = h ? n.clientY : n.clientX),
              (p = h ? i.offsetHeight : i.offsetWidth),
              s.classList.add("hancode-live-preview-resizing"),
              e.addEventListener("mousemove", f),
              t.addEventListener("mouseup", m));
          }),
            d());
          let g = null;
          t.addEventListener("resize", function () {
            (g && clearTimeout(g), (g = setTimeout(d, 150)));
          });
        },
        init_iframe: function () {
          0 !== o.iframeEl.length &&
            ((o.iframe = o.iframeEl[0]),
            o.iframeEl.on("load", function () {
              ((o.iframeWindow = o.iframe.contentWindow),
                o.loadingEl.fadeOut());
            }));
        },
        init_device_toggles: function () {
          o.deviceTogglesEl.on("click", function () {
            const e = n(this).data("device");
            o.switch_device(e);
          });
        },
        switch_device: function (e) {
          o.currentDevice !== e &&
            ((o.currentDevice = e),
            o.deviceTogglesEl.removeClass("hancode-active"),
            o.deviceTogglesEl
              .filter('[data-device="' + e + '"]')
              .addClass("hancode-active"),
            o.iframeWrapperEl.removeClass(
              "hancode-device-desktop hancode-device-tablet hancode-device-mobile",
            ),
            o.iframeWrapperEl.addClass("hancode-device-" + e));
        },
        send_css_to_preview: function () {
          o.previewReady &&
            (o.debounceTimer && clearTimeout(o.debounceTimer),
            (o.debounceTimer = setTimeout(function () {
              const e = o.get_editor_value();
              o.is_scss() && "function" == typeof o.compile_scss
                ? o.compile_scss(e, function (e) {
                    o.post_css_to_iframe(e);
                  })
                : o.post_css_to_iframe(e);
            }, 300)));
        },
        post_css_to_iframe: function (e) {
          o.iframeWindow &&
            o.iframeWindow.postMessage(
              { action: "updateCSS", css: e },
              t.location.origin,
            );
        },
        schedule_store_preview_css: function () {
          (o.storeDebounceTimer && clearTimeout(o.storeDebounceTimer),
            (o.storeDebounceTimer = setTimeout(function () {
              const e = o.get_editor_value();
              o.is_scss() && "function" == typeof o.compile_scss
                ? o.compile_scss(e, function (t) {
                    o.store_preview_css(t, e, "scss");
                  })
                : o.store_preview_css(e, "", "");
            }, 1e3)));
        },
        store_preview_css: function (e, t, i) {
          const s = {
            action: "hancode_set_preview_css",
            nonce: hancode.nonce,
            snippet_id: o.config.snippetId,
            css: e,
          };
          ("scss" === i && ((s.source_code = t), (s.code_type = "scss")),
            n.ajax({ url: ajaxurl, type: "POST", data: s }));
        },
        init_message_listener: function () {
          t.addEventListener("message", function (e) {
            if (e.origin !== t.location.origin) return;
            const n = e.data;
            if (
              "previewReady" === n.action &&
              String(n.snippetId) === String(o.config.snippetId)
            )
              return ((o.previewReady = !0), void o.send_css_to_preview());
            "cssNotFound" !== n.action ||
            String(n.snippetId) !== String(o.config.snippetId)
              ? "cssFound" !== n.action ||
                String(n.snippetId) !== String(o.config.snippetId) ||
                o.hide_missing_css_notice()
              : o.show_missing_css_notice();
          });
        },
        show_missing_css_notice: function () {
          if (e.getElementById("hancode-live-preview-missing-css")) return;
          const t = e.getElementById("hancode-live-preview-discard"),
            n = e.getElementsByClassName("hancode-live-preview-actions")[0];
          if (!n) return;
          const i = e.createElement("div");
          ((i.id = "hancode-live-preview-missing-css"),
            (i.className = "hancode-live-preview-notice"));
          const s = e.createElement("div");
          ((s.className = "excl-mark"), (s.textContent = "!"));
          const r = e.createElement("span");
          ((r.className = "hancode-live-preview-notice-text"),
            (r.textContent =
              o.l10n && o.l10n.live_preview_not_loaded
                ? o.l10n.live_preview_not_loaded
                : "This CSS snippet is not loaded on this page. Navigate to a page where it should load based on its location and conditional logic."),
            i.appendChild(s),
            i.appendChild(r),
            n.insertBefore(i, t));
        },
        hide_missing_css_notice: function () {
          const t = e.getElementById("hancode-live-preview-missing-css");
          t && t.parentNode && t.parentNode.removeChild(t);
        },
        get_editor_value: function () {
          return o.editor ? o.editor.getValue() : "";
        },
        is_scss: function () {
          return !1;
        },
        mark_as_changed: function () {
          o.hasChanges || ((o.hasChanges = !0), (o.config.hasChanges = !0));
        },
        init_save_button: function () {
          o.saveButtonEl.on("click", function (e) {
            (e.preventDefault(), o.save_changes());
          });
        },
        save_changes: function () {
          const e = o.get_editor_value();
          o.show_button_spinner(o.saveButtonEl);
          const i = function (e, i, s) {
            const r = {
              action: "hancode_save_preview_css",
              nonce: hancode.nonce,
              snippet_id: o.config.snippetId,
              css: e,
            };
            ("scss" === s && ((r.source_code = i), (r.code_type = "scss")),
              n.ajax({
                url: ajaxurl,
                type: "POST",
                data: r,
                success: function (e) {
                  e.success
                    ? ((o.hasChanges = !1),
                      (o.config.hasChanges = !1),
                      (t.location.href = o.config.snippetUrl))
                    : (o.hide_button_spinner(o.saveButtonEl),
                      alert(e.data.message || hancode.please_wait));
                },
                error: function () {
                  (o.hide_button_spinner(o.saveButtonEl),
                    alert(hancode.please_wait));
                },
              }));
          };
          o.is_scss() && "function" == typeof o.compile_scss
            ? o.compile_scss(e, function (t) {
                i(t, e, "scss");
              })
            : i(e, "", "");
        },
        init_discard_button: function () {
          o.discardButtonEl.on("click", function (e) {
            (e.preventDefault(), o.discard_changes());
          });
        },
        discard_changes: function () {
          (o.hasChanges && !confirm(o.config.exitConfirm)) ||
            n.ajax({
              url: ajaxurl,
              type: "POST",
              data: {
                action: "hancode_clear_preview_css",
                nonce: hancode.nonce,
                snippet_id: o.config.snippetId,
              },
              complete: function () {
                ((o.hasChanges = !1),
                  (o.config.hasChanges = !1),
                  (t.location.href = o.config.snippetUrl));
              },
            });
        },
        prevent_unload: function () {
          n(t).on("beforeunload", function (e) {
            if (o.hasChanges) return (e.preventDefault(), o.config.exitConfirm);
          });
        },
        show_button_spinner: function (e) {
          void 0 !== t.HancodeSpinner
            ? t.HancodeSpinner.show_button_spinner(e)
            : e.prop("disabled", !0);
        },
        init_live_preview_button: function () {
          const i = n(e.getElementById("hancode-live-preview-button"));
          0 !== i.length &&
            i.on("click", function (s) {
              s.preventDefault();
              const r = i.attr("href"),
                a = 1 === i.data("is-new") || "1" === i.data("is-new"),
                c = (i.data("allowed-locations") || "").toString(),
                l = c ? c.split(",") : [];
              let d = n(
                'input[name="hancode_auto_insert_location"]:checked',
              ).val();
              if (
                (d || (d = (i.data("current-location") || "").toString()), a)
              ) {
                const t = hancode.live_preview_save_title,
                  o = hancode.live_preview_save_text;
                if ("function" == typeof n.confirm)
                  n.confirm({
                    title: t,
                    content: o,
                    type: "blue",
                    backgroundDismiss: !0,
                    buttons: {
                      save: {
                        text:
                          hancode.live_preview_save_button || "Save Snippet",
                        btnClass: "hancode-btn-confirm",
                        action: function () {
                          const t = e.getElementById(
                            "hancode-snippet-manager-form",
                          );
                          t && t.submit();
                        },
                      },
                      cancel: { text: hancode.cancel || "Cancel" },
                    },
                  });
                else if (confirm(o)) {
                  const t = e.getElementById("hancode-snippet-manager-form");
                  t && t.submit();
                }
                return !1;
              }
              if (l.length && d && -1 === l.indexOf(d)) {
                const e = hancode.live_preview_block_title,
                  t = hancode.live_preview_block_text;
                return (
                  "function" == typeof n.confirm
                    ? n.confirm({
                        title: e,
                        content: t,
                        type: "blue",
                        backgroundDismiss: !0,
                        buttons: { ok: { btnClass: "hancode-btn-confirm" } },
                      })
                    : alert(t),
                  !1
                );
              }
              let u = "";
              u =
                void 0 !== t.HancodeAdminCodeEditor
                  ? t.HancodeAdminCodeEditor.get_value("hancode_snippet_code")
                  : n(e.getElementById("hancode_snippet_code")).val() || "";
              let p = 0;
              p =
                void 0 !== t.hancode && void 0 !== t.hancode.snippet_id
                  ? t.hancode.snippet_id
                  : parseInt(n(e.getElementsByName("id")[0]).val(), 10) || 0;
              let h = "css";
              const f = e.getElementById("hancode_snippet_type");
              f && (h = f.value);
              const m = function (e, o, i) {
                const s = {
                  action: "hancode_set_preview_css",
                  nonce: t.hancode && t.hancode.nonce ? t.hancode.nonce : "",
                  snippet_id: p,
                  css: e,
                };
                ("scss" === i && ((s.source_code = o), (s.code_type = "scss")),
                  n.post(ajaxurl, s).always(function () {
                    t.location.href = r;
                  }));
              };
              "scss" === h &&
              "function" == typeof o.load_sass_library &&
              "function" == typeof o.compile_scss
                ? o.load_sass_library(function () {
                    o.compile_scss(u, function (e) {
                      m(e, u, "scss");
                    });
                  })
                : m(u, "", "");
            });
        },
        hide_button_spinner: function (e) {
          void 0 !== t.HancodeSpinner
            ? t.HancodeSpinner.hide_button_spinner(e)
            : e.prop("disabled", !1);
        },
      };
      return o;
    })(document, window, jQuery)
  ).init();
}
