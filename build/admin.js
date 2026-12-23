(() => {
  // src/js/admin/runtime.js
  function createRuntime(modules2) {
    const cache = {};
    return function requireModule(moduleId) {
      if (cache[moduleId] !== void 0) {
        return cache[moduleId].exports;
      }
      const moduleInstance = { exports: {} };
      cache[moduleId] = moduleInstance;
      modules2[moduleId].call(
        moduleInstance.exports,
        moduleInstance,
        moduleInstance.exports,
        requireModule
      );
      return moduleInstance.exports;
    };
  }

  // src/js/admin/modules/snippet-list.js
  function module18() {
    !(function(e, t, n2) {
      const o = {
        l10n: hancode,
        isAjaxInProgress: false,
        init: function() {
          o.should_init() && (o.init_status_toggle(), o.move_screen_options(), o.init_copy(), o.init_type_filter(), o.init_pagination(), o.init_code_type_mobile());
        },
        init_type_filter: function() {
          n2("#hancode-snippet-type-buttons a").on("click", function(event) {
            if (n2(this).hasClass("active")) {
              return;
            }
            event.preventDefault();
            const type = n2(this).data("type");
            n2(this).closest("ul").find("a").removeClass("active");
            n2(this).addClass("active");
            o.show_loader();
            o.update_url_and_filter(type);
          });
        },
        show_loader() {
          try {
            const e2 = n2("#hancode-code-snippets-table .wp-list-table");
            if (0 === e2.length) throw new Error("Table element not found");
            const t2 = e2.offset().top - n2("#wpadminbar").outerHeight(), o2 = e2.outerHeight();
            n2("#hancode-loader .hancode-loader-overlay").css({
              top: t2,
              height: o2
            }), n2("#hancode-loader").show();
          } catch (e2) {
            console.error("Failed to show loader:", e2.message);
          }
        },
        init_pagination: function() {
          n2(e).on("click", ".pagination-links a", function(e2) {
            e2.preventDefault();
            const t2 = n2(this).attr("href").split("paged=")[1];
            o.changePage(t2);
          }), n2(e).on("blur", "#current-page-selector", function() {
            const e2 = parseInt(n2(this).val(), 10);
            isNaN(e2) || o.changePage(e2);
          }), n2(e).on("keypress", "#current-page-selector", function(e2) {
            "Enter" === e2.key && (e2.preventDefault(), n2(this).blur());
          });
        },
        changePage: function(e2) {
          const n3 = new URLSearchParams(t.location.search).get("type") || "", i = new URLSearchParams(t.location.search).get("location") || "", s = new URLSearchParams(t.location.search).get("s") || "";
          o.show_loader(), o.filter_by_type(n3, i, s, e2).done(function(n4) {
            if (n4.success) {
              const n5 = new URL(t.location);
              n5.searchParams.set("paged", e2), history.replaceState({}, "", n5);
            }
          });
        },
        update_url_and_filter: function(e2) {
          const i = new URL(t.location), s = new URLSearchParams(t.location.search), r = n2("#total_pages").val(), a = s.get("s") || "", c = s.get("location") || "", l = s.get("view") || "all", d = s.get("filter_action") || "Filter";
          e2 ? i.searchParams.set("type", e2) : i.searchParams.delete("type"), parseInt(r) > 1 ? i.searchParams.set("paged", s.get("paged") || "1") : i.searchParams.delete("paged"), i.searchParams.delete("action"), i.searchParams.delete("action2"), i.searchParams.set("page", "hancode"), i.searchParams.set("view", l), i.searchParams.set("filter_action", d), i.searchParams.set("s", a), i.searchParams.set("location", c), history.pushState({}, "", i), o.filter_by_type(e2, c, a);
        },
        show_button_spinner(e2) {
          t.HancodeSpinner.show_button_spinner(e2);
        },
        filter_by_type: function(e2, i, s, r = "1") {
          if (o.isAjaxInProgress) return;
          o.isAjaxInProgress = true;
          const a = new URLSearchParams(t.location.search);
          return n2.post(ajaxurl, {
            _wpnonce: hancode.nonce,
            action: "hancode_filter_snippets_by_type",
            snippet_type: e2,
            location: i,
            s,
            view: a.get("view") || "",
            tag: a.get("tag") || "",
            orderby: a.get("orderby") || "",
            order: a.get("order") || "",
            paged: r
          }).done(function(e3) {
            n2("#hancode-loader").hide(), e3.success ? (n2("#wpbody-content #hancode-code-snippets-table").html(
              e3.data.html
            ), n2("#wpbody-content .hancode-content > table").remove()) : console.error("Failed to update snippets:", e3.data);
          }).fail(function(e3, t2, o2) {
            n2("#hancode-loader").hide(), console.error("AJAX request failed:", t2, o2);
          }).always(function() {
            o.isAjaxInProgress = false;
          });
        },
        should_init: function() {
          return null !== e.getElementById("hancode-code-snippets-table");
        },
        init_status_toggle: function() {
          n2("#wpbody-content").on(
            "change",
            ".hancode-status-toggle",
            function() {
              const e2 = n2(this), t2 = e2.is(":checked"), i = e2.data("id");
              o.update_status(t2, i).fail(function() {
                e2.prop("checked", false);
              }).done(function(n3) {
                false === n3.success && (e2.prop("checked", !t2), n3.data.message && HancodeAdminNotices.add_notice(n3.data.message, "error"));
              }).fail(function(e3) {
                e3.responseText && HancodeAdminNotices.add_notice(e3.responseText, "error");
              });
            }
          );
        },
        update_status: function(e2, t2) {
          return n2.post(ajaxurl, {
            _wpnonce: o.l10n.nonce,
            action: "hancode_update_snippet_status",
            snippet_id: t2,
            active: e2,
            multisite: o.l10n.multisite
          });
        },
        move_screen_options: function() {
          n2("#screen-meta-links, #screen-meta").prependTo("#hancode-header-between").show();
        },
        init_copy: function() {
          n2("#wpbody-content").on("click", ".hancode-copy", function(e2) {
            e2.preventDefault();
            const t2 = n2(this).data("copy-value"), o2 = n2(this);
            t2 && (navigator.clipboard.writeText(t2), o2.addClass("hancode-show-success-icon"), setTimeout(function() {
              o2.removeClass("hancode-show-success-icon");
            }, 500));
          });
        },
        init_code_type_mobile: function() {
          n2(".hancode-mobile-dropdown-toggle").on("click", function() {
            const e2 = n2(this).data("target");
            n2(e2).toggleClass("hancode-open"), n2(e2).one("click", "a", function() {
              n2(e2).removeClass("hancode-open");
            });
          });
        }
      };
      t.HancodeSnippetsTable = o, o.init();
    })(document, window, jQuery);
  }

  // src/js/admin/modules/live-preview-editor.js
  function module47() {
    (window.HancodeLivePreviewEditor || (function(e, t, n2) {
      const o = {
        l10n: hancode,
        editor: null,
        iframe: null,
        iframeWindow: null,
        hasChanges: false,
        debounceTimer: null,
        storeDebounceTimer: null,
        previewReady: false,
        currentDevice: "desktop",
        init: function() {
          o.init_live_preview_button(), "undefined" != typeof hancode && void 0 !== hancode.livePreview && (o.config = hancode.livePreview, o.find_elements(), o.init_editor(), o.init_resizer(), o.init_iframe(), o.init_device_toggles(), o.init_save_button(), o.init_discard_button(), o.init_message_listener(), o.prevent_unload());
        },
        find_elements: function() {
          o.iframeEl = n2(e.getElementById(o.config.iframeId)), o.saveButtonEl = n2(e.getElementById("hancode-live-preview-save")), o.discardButtonEl = n2(
            e.getElementById("hancode-live-preview-discard")
          ), o.deviceTogglesEl = n2(
            e.getElementsByClassName("hancode-device-toggle")
          ), o.iframeWrapperEl = n2(
            e.getElementsByClassName("hancode-live-preview-iframe-wrapper")
          ), o.loadingEl = n2(
            e.getElementsByClassName("hancode-live-preview-loading")
          );
        },
        init_editor: function() {
          if (!e.getElementById(o.config.editorId)) return;
          const n3 = function(e2) {
            if (e2 = "number" == typeof e2 ? e2 : 0, void 0 !== t.HancodeAdminCodeEditor) {
              const e3 = t.HancodeAdminCodeEditor.get_editor(o.config.editorId);
              if (e3)
                return o.editor = e3, o.editor.on("change", function() {
                  o.mark_as_changed(), o.send_css_to_preview(), o.schedule_store_preview_css();
                }), void o.send_css_to_preview();
            }
            e2 < 100 && setTimeout(function() {
              n3(e2 + 1);
            }, 50);
          };
          n3(0);
        },
        init_resizer: function() {
          const n3 = e.querySelector(".hancode-live-preview-resizer"), i = e.querySelector(".hancode-live-preview-editor"), s = e.querySelector(".hancode-live-preview-container");
          if (!n3 || !i || !s) return;
          const r = 200, a = function() {
            return t.matchMedia("(max-width: 1200px)").matches;
          }, c = function() {
            return a() ? "hancodeLivePreviewEditorHeight" : "hancodeLivePreviewEditorWidth";
          }, l = function() {
            o.editor && "function" == typeof o.editor.refresh && o.editor.refresh();
          }, d = function() {
            let e2 = null;
            try {
              e2 = t.localStorage.getItem(c());
            } catch (t2) {
              e2 = null;
            }
            if (e2) {
              const t2 = a() ? s.clientHeight : s.clientWidth, n4 = Math.min(Math.max(parseInt(e2, 10), r), t2 - r);
              i.style.flexBasis = n4 + "px";
            } else i.style.flexBasis = "";
            l();
          };
          let u = 0, p = 0, h = false;
          const f = function(e2) {
            const t2 = h ? s.clientHeight : s.clientWidth, n4 = (h ? e2.clientY : e2.clientX) - u, o2 = Math.min(Math.max(p + n4, r), t2 - r);
            i.style.flexBasis = o2 + "px";
          }, m = function() {
            e.removeEventListener("mousemove", f), t.removeEventListener("mouseup", m), s.classList.remove("hancode-live-preview-resizing");
            const n4 = h ? i.offsetHeight : i.offsetWidth;
            try {
              t.localStorage.setItem(c(), n4);
            } catch (e2) {
            }
            l();
          };
          n3.addEventListener("mousedown", function(n4) {
            n4.preventDefault(), h = a(), u = h ? n4.clientY : n4.clientX, p = h ? i.offsetHeight : i.offsetWidth, s.classList.add("hancode-live-preview-resizing"), e.addEventListener("mousemove", f), t.addEventListener("mouseup", m);
          }), d();
          let g = null;
          t.addEventListener("resize", function() {
            g && clearTimeout(g), g = setTimeout(d, 150);
          });
        },
        init_iframe: function() {
          0 !== o.iframeEl.length && (o.iframe = o.iframeEl[0], o.iframeEl.on("load", function() {
            o.iframeWindow = o.iframe.contentWindow, o.loadingEl.fadeOut();
          }));
        },
        init_device_toggles: function() {
          o.deviceTogglesEl.on("click", function() {
            const e2 = n2(this).data("device");
            o.switch_device(e2);
          });
        },
        switch_device: function(e2) {
          o.currentDevice !== e2 && (o.currentDevice = e2, o.deviceTogglesEl.removeClass("hancode-active"), o.deviceTogglesEl.filter('[data-device="' + e2 + '"]').addClass("hancode-active"), o.iframeWrapperEl.removeClass(
            "hancode-device-desktop hancode-device-tablet hancode-device-mobile"
          ), o.iframeWrapperEl.addClass("hancode-device-" + e2));
        },
        send_css_to_preview: function() {
          o.previewReady && (o.debounceTimer && clearTimeout(o.debounceTimer), o.debounceTimer = setTimeout(function() {
            const e2 = o.get_editor_value();
            o.is_scss() && "function" == typeof o.compile_scss ? o.compile_scss(e2, function(e3) {
              o.post_css_to_iframe(e3);
            }) : o.post_css_to_iframe(e2);
          }, 300));
        },
        post_css_to_iframe: function(e2) {
          o.iframeWindow && o.iframeWindow.postMessage(
            { action: "updateCSS", css: e2 },
            t.location.origin
          );
        },
        schedule_store_preview_css: function() {
          o.storeDebounceTimer && clearTimeout(o.storeDebounceTimer), o.storeDebounceTimer = setTimeout(function() {
            const e2 = o.get_editor_value();
            o.is_scss() && "function" == typeof o.compile_scss ? o.compile_scss(e2, function(t2) {
              o.store_preview_css(t2, e2, "scss");
            }) : o.store_preview_css(e2, "", "");
          }, 1e3);
        },
        store_preview_css: function(e2, t2, i) {
          const s = {
            action: "hancode_set_preview_css",
            nonce: hancode.nonce,
            snippet_id: o.config.snippetId,
            css: e2
          };
          "scss" === i && (s.source_code = t2, s.code_type = "scss"), n2.ajax({ url: ajaxurl, type: "POST", data: s });
        },
        init_message_listener: function() {
          t.addEventListener("message", function(e2) {
            if (e2.origin !== t.location.origin) return;
            const n3 = e2.data;
            if ("previewReady" === n3.action && String(n3.snippetId) === String(o.config.snippetId))
              return o.previewReady = true, void o.send_css_to_preview();
            "cssNotFound" !== n3.action || String(n3.snippetId) !== String(o.config.snippetId) ? "cssFound" !== n3.action || String(n3.snippetId) !== String(o.config.snippetId) || o.hide_missing_css_notice() : o.show_missing_css_notice();
          });
        },
        show_missing_css_notice: function() {
          if (e.getElementById("hancode-live-preview-missing-css")) return;
          const t2 = e.getElementById("hancode-live-preview-discard"), n3 = e.getElementsByClassName("hancode-live-preview-actions")[0];
          if (!n3) return;
          const i = e.createElement("div");
          i.id = "hancode-live-preview-missing-css", i.className = "hancode-live-preview-notice";
          const s = e.createElement("div");
          s.className = "excl-mark", s.textContent = "!";
          const r = e.createElement("span");
          r.className = "hancode-live-preview-notice-text", r.textContent = o.l10n && o.l10n.live_preview_not_loaded ? o.l10n.live_preview_not_loaded : "This CSS snippet is not loaded on this page. Navigate to a page where it should load based on its location and conditional logic.", i.appendChild(s), i.appendChild(r), n3.insertBefore(i, t2);
        },
        hide_missing_css_notice: function() {
          const t2 = e.getElementById("hancode-live-preview-missing-css");
          t2 && t2.parentNode && t2.parentNode.removeChild(t2);
        },
        get_editor_value: function() {
          return o.editor ? o.editor.getValue() : "";
        },
        is_scss: function() {
          return false;
        },
        mark_as_changed: function() {
          o.hasChanges || (o.hasChanges = true, o.config.hasChanges = true);
        },
        init_save_button: function() {
          o.saveButtonEl.on("click", function(e2) {
            e2.preventDefault(), o.save_changes();
          });
        },
        save_changes: function() {
          const e2 = o.get_editor_value();
          o.show_button_spinner(o.saveButtonEl);
          const i = function(e3, i2, s) {
            const r = {
              action: "hancode_save_preview_css",
              nonce: hancode.nonce,
              snippet_id: o.config.snippetId,
              css: e3
            };
            "scss" === s && (r.source_code = i2, r.code_type = "scss"), n2.ajax({
              url: ajaxurl,
              type: "POST",
              data: r,
              success: function(e4) {
                e4.success ? (o.hasChanges = false, o.config.hasChanges = false, t.location.href = o.config.snippetUrl) : (o.hide_button_spinner(o.saveButtonEl), alert(e4.data.message || hancode.please_wait));
              },
              error: function() {
                o.hide_button_spinner(o.saveButtonEl), alert(hancode.please_wait);
              }
            });
          };
          o.is_scss() && "function" == typeof o.compile_scss ? o.compile_scss(e2, function(t2) {
            i(t2, e2, "scss");
          }) : i(e2, "", "");
        },
        init_discard_button: function() {
          o.discardButtonEl.on("click", function(e2) {
            e2.preventDefault(), o.discard_changes();
          });
        },
        discard_changes: function() {
          o.hasChanges && !confirm(o.config.exitConfirm) || n2.ajax({
            url: ajaxurl,
            type: "POST",
            data: {
              action: "hancode_clear_preview_css",
              nonce: hancode.nonce,
              snippet_id: o.config.snippetId
            },
            complete: function() {
              o.hasChanges = false, o.config.hasChanges = false, t.location.href = o.config.snippetUrl;
            }
          });
        },
        prevent_unload: function() {
          n2(t).on("beforeunload", function(e2) {
            if (o.hasChanges) return e2.preventDefault(), o.config.exitConfirm;
          });
        },
        show_button_spinner: function(e2) {
          void 0 !== t.HancodeSpinner ? t.HancodeSpinner.show_button_spinner(e2) : e2.prop("disabled", true);
        },
        init_live_preview_button: function() {
          const i = n2(e.getElementById("hancode-live-preview-button"));
          0 !== i.length && i.on("click", function(s) {
            s.preventDefault();
            const r = i.attr("href"), a = 1 === i.data("is-new") || "1" === i.data("is-new"), c = (i.data("allowed-locations") || "").toString(), l = c ? c.split(",") : [];
            let d = n2(
              'input[name="hancode_auto_insert_location"]:checked'
            ).val();
            if (d || (d = (i.data("current-location") || "").toString()), a) {
              const t2 = hancode.live_preview_save_title, o2 = hancode.live_preview_save_text;
              if ("function" == typeof n2.confirm)
                n2.confirm({
                  title: t2,
                  content: o2,
                  type: "blue",
                  backgroundDismiss: true,
                  buttons: {
                    save: {
                      text: hancode.live_preview_save_button || "Save Snippet",
                      btnClass: "hancode-btn-confirm",
                      action: function() {
                        const t3 = e.getElementById(
                          "hancode-snippet-manager-form"
                        );
                        t3 && t3.submit();
                      }
                    },
                    cancel: { text: hancode.cancel || "Cancel" }
                  }
                });
              else if (confirm(o2)) {
                const t3 = e.getElementById("hancode-snippet-manager-form");
                t3 && t3.submit();
              }
              return false;
            }
            if (l.length && d && -1 === l.indexOf(d)) {
              const e2 = hancode.live_preview_block_title, t2 = hancode.live_preview_block_text;
              return "function" == typeof n2.confirm ? n2.confirm({
                title: e2,
                content: t2,
                type: "blue",
                backgroundDismiss: true,
                buttons: { ok: { btnClass: "hancode-btn-confirm" } }
              }) : alert(t2), false;
            }
            let u = "";
            u = void 0 !== t.HancodeAdminCodeEditor ? t.HancodeAdminCodeEditor.get_value("hancode_snippet_code") : n2(e.getElementById("hancode_snippet_code")).val() || "";
            let p = 0;
            p = void 0 !== t.hancode && void 0 !== t.hancode.snippet_id ? t.hancode.snippet_id : parseInt(n2(e.getElementsByName("id")[0]).val(), 10) || 0;
            let h = "css";
            const f = e.getElementById("hancode_snippet_type");
            f && (h = f.value);
            const m = function(e2, o2, i2) {
              const s2 = {
                action: "hancode_set_preview_css",
                nonce: t.hancode && t.hancode.nonce ? t.hancode.nonce : "",
                snippet_id: p,
                css: e2
              };
              "scss" === i2 && (s2.source_code = o2, s2.code_type = "scss"), n2.post(ajaxurl, s2).always(function() {
                t.location.href = r;
              });
            };
            "scss" === h && "function" == typeof o.load_sass_library && "function" == typeof o.compile_scss ? o.load_sass_library(function() {
              o.compile_scss(u, function(e2) {
                m(e2, u, "scss");
              });
            }) : m(u, "", "");
          });
        },
        hide_button_spinner: function(e2) {
          void 0 !== t.HancodeSpinner ? t.HancodeSpinner.hide_button_spinner(e2) : e2.prop("disabled", false);
        }
      };
      return o;
    })(document, window, jQuery)).init();
  }

  // src/js/admin/modules/jquery-confirm-defaults.js
  function module75() {
    jconfirm.defaults = {
      closeIcon: false,
      backgroundDismiss: false,
      escapeKey: true,
      animationBounce: 1,
      useBootstrap: false,
      theme: "modern",
      boxWidth: "560px",
      type: "blue",
      animateFromElement: false,
      scrollToPreviousElement: false
    };
  }

  // src/js/admin/modules/library-tabs.js
  function module132() {
    (window.HancodeLibraryTabs || /* @__PURE__ */ (function(e, t, n2) {
      const o = {
        init: function() {
          o.find_elements(), o.should_init() && (o.add_events(), o.restore_from_url());
        },
        find_elements: function() {
          o.tabs = n2(".hancode-library-tab"), o.buttons = n2(".hancode-library-tab-button");
        },
        should_init: function() {
          return o.tabs.length > 0;
        },
        add_events: function() {
          o.buttons.on("click", function(e2) {
            e2.preventDefault(), o.switch_tab(n2(this));
          });
        },
        switch_tab: function(e2, n3) {
          const i = e2.data("tab");
          if (o.buttons.removeClass("hancode-library-tab-button-active"), e2.addClass("hancode-library-tab-button-active"), o.tabs.removeClass("hancode-library-tab-active"), o.tabs.filter('[data-tab="' + i + '"]').addClass("hancode-library-tab-active"), false !== n3 && t.history && t.history.replaceState) {
            const e3 = new URL(t.location.href);
            e3.searchParams.set("tab", i), t.history.replaceState({}, "", e3);
          }
        },
        restore_from_url: function() {
          const e2 = new URLSearchParams(t.location.search).get("tab");
          if (!e2) return;
          const n3 = o.buttons.filter('[data-tab="' + e2 + '"]');
          n3.length && o.switch_tab(n3, false);
        }
      };
      return o;
    })(document, window, jQuery)).init();
  }

  // src/js/admin/modules/code-editor.js
  function module145() {
    (window.HancodeAdminCodeEditor || (function(e, t, n2) {
      const o = {
        l18n: hancode,
        init() {
          t.HancodeAdminCodeEditor = o;
        },
        switch_code_mode(e2, t2) {
          const n3 = o.get_editor(e2);
          if (void 0 === n3) return false;
          n3.setOption("mode", o.get_mime_for_code_type(t2)), n3.setOption("lint", o.get_lint_for_code_type(t2)), jQuery(n3.getTextArea()).closest(".hancode-code-textarea").attr("data-code-type", t2);
        },
        get_editor(e2) {
          if ("undefined" != typeof hancode_editor)
            return hancode_editor[e2] ? hancode_editor[e2].codemirror : void 0;
        },
        set_value(e2, t2) {
          const n3 = o.get_editor(e2);
          if (void 0 === n3) return false;
          n3.getValue() !== t2 && n3.getDoc().setValue(t2);
        },
        get_mime_for_code_type: (e2) => o.l18n.code_type_options[e2].mime,
        get_lint_for_code_type: (e2) => o.l18n.code_type_options[e2].lint,
        refresh(e2) {
          "undefined" != typeof hancode_editor && o.get_editor(e2).refresh();
        },
        get_value: (e2) => void 0 === o.get_editor(e2) ? n2("#" + e2).val() : o.get_editor(e2).getValue(),
        refresh_all() {
          "undefined" != typeof hancode_editor && n2.each(hancode_editor, function(e2, t2) {
            t2.codemirror.refresh();
          });
        }
      };
      return o;
    })(document, window, jQuery)).init();
  }

  // src/js/admin/modules/items-list.js
  function module197() {
    window.HancodeItemsList || (function(e, t, n2) {
      const o = function(e2) {
        this.container = n2(e2), this.category = "*", this.search_term = "", this.categories_list = this.container.find(
          ".hancode-items-filters"
        ), this.search_input = this.container.find(
          ".hancode-items-search-input"
        ), this.items = this.container.find(".hancode-list-item"), this.banner = null, this.init();
      };
      o.prototype = {
        init: function() {
          this.should_init() && (this.init_category_switch(), this.init_search(), this.show_connect_banner(), this.init_custom_event_handlers());
        },
        init_custom_event_handlers() {
          this.container.on("hancode_reset_items", () => {
            this.reset_items();
          }), this.container.on("hancode_select_item", (e2, t2) => {
            this.set_item(t2);
          });
        },
        set_item(e2) {
          this.reset_items();
          const t2 = this.items.filter(function() {
            return n2(this).data("id") === e2;
          });
          this.items.removeClass("hancode-list-item-selected"), t2.addClass("hancode-list-item-selected");
          const o2 = t2.data("categories"), i = o2.length > 0 ? o2[0] : "*";
          this.switch_to_category(i);
          const s = this.categories_list.find(`button[data-category="${i}"]`);
          this.switch_category_button(s);
          const r = t2.find('input[type="radio"]');
          r.length > 0 && r.prop("checked", true);
        },
        reset_items() {
          this.search_input.val(""), this.search_term = "";
          const e2 = this.categories_list.find("button").first();
          this.switch_to_category(e2.data("category")), this.switch_category_button(e2);
        },
        should_init: function() {
          return this.categories_list.length > 0;
        },
        init_category_switch: function() {
          const e2 = this;
          this.categories_list.on("click", "button", function() {
            const t2 = n2(this);
            t2.hasClass("hancode-active") || (e2.switch_to_category(t2.data("category")), e2.switch_category_button(t2));
          });
        },
        switch_category_button: function(e2) {
          this.categories_list.find("button").removeClass("hancode-active"), e2.addClass("hancode-active");
        },
        switch_to_category: function(e2) {
          this.category = e2, this.filter_items();
        },
        filter_items: function() {
          let e2;
          const t2 = this, o2 = this.items.filter(function() {
            return "*" === t2.category || n2(this).data("categories").indexOf(t2.category) > -1;
          });
          if (t2.search_term.length > 2) {
            const o3 = t2.search_term.toLowerCase();
            e2 = this.items.filter(function() {
              return n2(this).text().toLowerCase().indexOf(o3) > -1;
            });
          } else e2 = o2;
          t2.items.hide(), e2.show(), this.update_banner_position();
        },
        init_search: function() {
          const e2 = this;
          this.search_input.on("keyup change search", function() {
            const t2 = n2(this).val();
            e2.search_term = t2.length < 3 ? "" : t2, e2.filter_items();
          });
        },
        show_connect_banner: function() {
          const e2 = n2("#tmpl-hancode-library-connect-banner");
          if (!e2.length) return;
          const t2 = this.container.find(
            ".hancode-items-list-category .hancode-list-item:visible"
          );
          t2.length > 5 ? t2.eq(5).after(e2.html()) : t2.last().after(e2.html()), this.banner = this.container.find(
            "#hancode-library-connect-banner"
          );
        },
        update_banner_position: function() {
          const e2 = this.container.find(
            ".hancode-items-list-category .hancode-list-item:visible"
          );
          this.banner && this.banner.length > 0 && (e2.length > 5 ? this.banner.insertAfter(e2.eq(5)) : this.banner.insertAfter(e2.last()));
        }
      }, n2(e).ready(function() {
        n2(".hancode-items-metabox").each(function() {
          new o(this);
        });
      });
    })(document, window, jQuery);
  }

  // src/js/admin/modules/admin-notices.js
  function module209() {
    (window.HancodeAdminNotices || (function(e, t, n2) {
      const o = {
        l10n: hancode,
        init: function() {
          t.HancodeAdminNotices = o, o.notice_holder = n2(e.getElementById("hancode-notice-area")), o.document = n2(e);
        },
        add_notice(e2, t2 = "updated") {
          const n3 = o.get_notice(e2, t2);
          o.notice_holder.append(n3), o.document.trigger("wp-updates-notice-added"), n3.find("button").focus();
        },
        get_notice(e2, t2) {
          const o2 = n2("<div />"), i = n2("<p />");
          return i.html(e2), o2.addClass("fade notice is-dismissible"), o2.addClass(t2), o2.append(i), o2;
        },
        show_pro_notice(e2, i, s, r) {
          const a = s.startsWith("hancode-"), c = HancodeSVG.HancodeIcon("lock", 22, 28, "0 0 22 28", "iconId");
          n2.confirm({
            title: c + e2,
            content: i,
            boxWidth: "560px",
            theme: "modern upsell-box",
            onOpenBefore() {
              this.$btnc.after('<div class="hancode_check"></div>'), o.l10n.purchased && this.$btnc.after(
                '<div class="hancode-already-purchased"><a href=" ' + o.l10n.upgrade_link + ' ">' + o.l10n.purchased + "</a></div>"
              ), o.l10n.hancode_lite_users && (this.$btnc.after(
                '<div class="hancode-discount-note"><strong> ' + o.l10n.bonus + ":</strong> " + o.l10n.hancode_lite_users + "<span> " + o.l10n.price + " </span> " + o.l10n.regular_price + " </div>"
              ), this.$body.find(".jconfirm-content").addClass("hancode-lite-upgrade"));
            },
            buttons: {
              confirm: {
                text: r || o.l10n.upgrade_button,
                btnClass: "hancode-btn-orange",
                action: function() {
                  a ? a && HancodeAddons && n2.confirm({
                    title: o.l10n.please_wait,
                    content: function() {
                      this.showLoading(), HancodeAddons.install_addon(
                        n2("<button></button>").data("addon", s)
                      );
                    }
                  }) : t.open(s, "_blank", "noopener noreferrer");
                }
              }
            },
            closeIcon: true,
            backgroundDismiss: true,
            useBootstrap: false
          });
        }
      };
      return o;
    })(document, window, jQuery)).init();
  }

  // src/js/admin/modules/sticky-header.js
  function module327() {
    (window.HancodeHeader || /* @__PURE__ */ (function(e, t, n2) {
      const o = {
        init() {
          o.should_init() && n2(e).ready(function() {
            o.init_sticky_header();
          });
        },
        should_init: () => n2("#hancode_snippet_code").length > 0 || n2("#ihaf_insert_header").length > 0,
        init_sticky_header() {
          const e2 = n2(".hancode-header-bottom"), o2 = e2.height(), i = e2.offset().top, s = e2.parent();
          n2(t).scroll(function() {
            const r = n2(t).scrollTop();
            i < r + 32 ? (e2.addClass("hancode-sticky"), s.css("paddingBottom", o2 + "px")) : (e2.removeClass("hancode-sticky"), s.css("paddingBottom", 0));
          });
        }
      };
      return o;
    })(document, window, jQuery)).init();
  }

  // src/js/admin/modules/admin-notifications.js
  function module332() {
    (window.HancodeAdminNotifications || /* @__PURE__ */ (function(e, t, n2) {
      const o = {
        init() {
          o.should_init() && (o.find_elements(), o.init_open(), o.init_close(), o.init_dismiss(), o.init_view_switch(), o.update_count(o.active_count));
        },
        should_init: () => (o.$drawer = n2("#hancode-notifications-drawer"), o.$drawer.length > 0),
        find_elements() {
          o.$open_button = n2("#hancode-notifications-button"), o.$count = o.$drawer.find("#hancode-notifications-count"), o.$dismissed_count = o.$drawer.find(
            "#hancode-notifications-dismissed-count"
          ), o.active_count = o.$open_button.data("count") ? o.$open_button.data("count") : 0, o.dismissed_count = o.$open_button.data("dismissed"), o.$body = n2("body"), o.$dismissed_button = n2("#hancode-notifications-show-dismissed"), o.$active_button = n2("#hancode-notifications-show-active"), o.$active_list = n2(
            ".hancode-notifications-list .hancode-notifications-active"
          ), o.$dismissed_list = n2(
            ".hancode-notifications-list .hancode-notifications-dismissed"
          ), o.$dismiss_all = n2("#hancode-dismiss-all");
        },
        update_count(e2) {
          o.$open_button.data("count", e2).attr("data-count", e2), 0 === e2 && o.$open_button.removeAttr("data-count"), o.$count.text(e2), o.dismissed_count += Math.abs(e2 - o.active_count), o.active_count = e2, o.$dismissed_count.text(o.dismissed_count), 0 === o.active_count && o.$dismiss_all.hide();
        },
        init_open() {
          o.$open_button.on("click", function(e2) {
            e2.preventDefault(), o.$body.addClass("hancode-notifications-open");
          });
        },
        init_close() {
          o.$body.on(
            "click",
            ".hancode-notifications-close, .hancode-notifications-overlay",
            function(e2) {
              e2.preventDefault(), o.$body.removeClass("hancode-notifications-open");
            }
          );
        },
        init_dismiss() {
          o.$drawer.on("click", ".hancode-notification-dismiss", function(e2) {
            e2.preventDefault();
            const t2 = n2(this).data("id");
            if (o.dismiss_notification(t2), "all" === t2)
              return o.move_to_dismissed(o.$active_list.find("li")), void o.update_count(0);
            o.move_to_dismissed(n2(this).closest("li")), o.update_count(o.active_count - 1);
          });
        },
        move_to_dismissed(e2) {
          e2.slideUp(function() {
            n2(this).prependTo(o.$dismissed_list).show();
          });
        },
        dismiss_notification: (e2) => n2.post(ajaxurl, {
          action: "hancode_notification_dismiss",
          nonce: hancode.nonce,
          id: e2
        }),
        init_view_switch() {
          o.$dismissed_button.on("click", function(e2) {
            e2.preventDefault(), o.$drawer.addClass("show-dismissed");
          }), o.$active_button.on("click", function(e2) {
            e2.preventDefault(), o.$drawer.removeClass("show-dismissed");
          });
        }
      };
      return o;
    })(document, window, jQuery)).init();
  }

  // src/js/admin/modules/vendor/jquery-confirm.js
  function module350(e, t, n2) {
    var o, i, s;
    i = [n2(428)], void 0 === (s = "function" == typeof (o = function(e2) {
      var t2 = window;
      e2.fn.confirm = function(n4, o2) {
        return void 0 === n4 && (n4 = {}), "string" == typeof n4 && (n4 = { content: n4, title: o2 || false }), e2(this).each(function() {
          var o3 = e2(this);
          o3.attr("jc-attached") ? console.warn(
            "jConfirm has already been attached to this element ",
            o3[0]
          ) : (o3.on("click", function(i2) {
            i2.preventDefault();
            var s2 = e2.extend({}, n4);
            if (o3.attr("data-title") && (s2.title = o3.attr("data-title")), o3.attr("data-content") && (s2.content = o3.attr("data-content")), void 0 === s2.buttons && (s2.buttons = {}), s2.$target = o3, o3.attr("href") && 0 === Object.keys(s2.buttons).length) {
              var r = e2.extend(
                true,
                {},
                t2.jconfirm.pluginDefaults.defaultButtons,
                (t2.jconfirm.defaults || {}).defaultButtons || {}
              ), a = Object.keys(r)[0];
              s2.buttons = r, s2.buttons[a].action = function() {
                location.href = o3.attr("href");
              };
            }
            s2.closeIcon = false, e2.confirm(s2);
          }), o3.attr("jc-attached", true));
        }), e2(this);
      }, e2.confirm = function(n4, o2) {
        void 0 === n4 && (n4 = {}), "string" == typeof n4 && (n4 = { content: n4, title: o2 || false });
        var i2 = !(false === n4.buttons);
        if ("object" != typeof n4.buttons && (n4.buttons = {}), 0 === Object.keys(n4.buttons).length && i2) {
          var s2 = e2.extend(
            true,
            {},
            t2.jconfirm.pluginDefaults.defaultButtons,
            (t2.jconfirm.defaults || {}).defaultButtons || {}
          );
          n4.buttons = s2;
        }
        return t2.jconfirm(n4);
      }, e2.alert = function(n4, o2) {
        void 0 === n4 && (n4 = {}), "string" == typeof n4 && (n4 = { content: n4, title: o2 || false });
        var i2 = !(false === n4.buttons);
        if ("object" != typeof n4.buttons && (n4.buttons = {}), 0 === Object.keys(n4.buttons).length && i2) {
          var s2 = e2.extend(
            true,
            {},
            t2.jconfirm.pluginDefaults.defaultButtons,
            (t2.jconfirm.defaults || {}).defaultButtons || {}
          ), r = Object.keys(s2)[0];
          n4.buttons[r] = s2[r];
        }
        return t2.jconfirm(n4);
      }, e2.dialog = function(e3, n4) {
        return void 0 === e3 && (e3 = {}), "string" == typeof e3 && (e3 = {
          content: e3,
          title: n4 || false,
          closeIcon: function() {
          }
        }), e3.buttons = {}, void 0 === e3.closeIcon && (e3.closeIcon = function() {
        }), e3.confirmKeys = [13], t2.jconfirm(e3);
      }, t2.jconfirm = function(n4) {
        void 0 === n4 && (n4 = {});
        var o2 = e2.extend(true, {}, t2.jconfirm.pluginDefaults);
        t2.jconfirm.defaults && (o2 = e2.extend(true, o2, t2.jconfirm.defaults)), o2 = e2.extend(true, {}, o2, n4);
        var i2 = new t2.Jconfirm(o2);
        return t2.jconfirm.instances.push(i2), i2;
      }, t2.Jconfirm = function(t3) {
        e2.extend(this, t3), this._init();
      }, t2.Jconfirm.prototype = {
        _init: function() {
          var n4 = this;
          t2.jconfirm.instances.length || (t2.jconfirm.lastFocused = e2("body").find(":focus")), this._id = Math.round(99999 * Math.random()), this.contentParsed = e2(document.createElement("div")), this.lazyOpen || setTimeout(function() {
            n4.open();
          }, 0);
        },
        _buildHTML: function() {
          var t3 = this;
          this._parseAnimation(this.animation, "o"), this._parseAnimation(this.closeAnimation, "c"), this._parseBgDismissAnimation(
            this.backgroundDismissAnimation
          ), this._parseColumnClass(this.columnClass), this._parseTheme(this.theme), this._parseType(this.type);
          var n4 = e2(this.template);
          n4.find(".jconfirm-box").addClass(this.animationParsed).addClass(this.backgroundDismissAnimationParsed).addClass(this.typeParsed), this.typeAnimated && n4.find(".jconfirm-box").addClass("jconfirm-type-animated"), this.useBootstrap ? (n4.find(".jc-bs3-row").addClass(this.bootstrapClasses.row), n4.find(".jc-bs3-row").addClass(
            "justify-content-md-center justify-content-sm-center justify-content-xs-center justify-content-lg-center"
          ), n4.find(".jconfirm-box-container").addClass(this.columnClassParsed), this.containerFluid ? n4.find(".jc-bs3-container").addClass(this.bootstrapClasses.containerFluid) : n4.find(".jc-bs3-container").addClass(this.bootstrapClasses.container)) : n4.find(".jconfirm-box").css("width", this.boxWidth), this.titleClass && n4.find(".jconfirm-title-c").addClass(this.titleClass), n4.addClass(this.themeParsed);
          var o2 = "jconfirm-box" + this._id;
          n4.find(".jconfirm-box").attr("aria-labelledby", o2).attr("tabindex", -1), n4.find(".jconfirm-content").attr("id", o2), null !== this.bgOpacity && n4.find(".jconfirm-bg").css("opacity", this.bgOpacity), this.rtl && n4.addClass("jconfirm-rtl"), this.$el = n4.appendTo(this.container), this.$jconfirmBoxContainer = this.$el.find(
            ".jconfirm-box-container"
          ), this.$jconfirmBox = this.$body = this.$el.find(".jconfirm-box"), this.$jconfirmBg = this.$el.find(".jconfirm-bg"), this.$title = this.$el.find(".jconfirm-title"), this.$titleContainer = this.$el.find(".jconfirm-title-c"), this.$content = this.$el.find("div.jconfirm-content"), this.$contentPane = this.$el.find(".jconfirm-content-pane"), this.$icon = this.$el.find(".jconfirm-icon-c"), this.$closeIcon = this.$el.find(".jconfirm-closeIcon"), this.$holder = this.$el.find(".jconfirm-holder"), this.$btnc = this.$el.find(".jconfirm-buttons"), this.$scrollPane = this.$el.find(".jconfirm-scrollpane"), t3.setStartingPoint(), this._contentReady = e2.Deferred(), this._modalReady = e2.Deferred(), this.$holder.css({
            "padding-top": this.offsetTop,
            "padding-bottom": this.offsetBottom
          }), this.setTitle(), this.setIcon(), this._setButtons(), this._parseContent(), this.initDraggable(), this.isAjax && this.showLoading(false), e2.when(this._contentReady, this._modalReady).then(function() {
            t3.isAjaxLoading ? setTimeout(function() {
              t3.isAjaxLoading = false, t3.setContent(), t3.setTitle(), t3.setIcon(), setTimeout(function() {
                t3.hideLoading(false), t3._updateContentMaxHeight();
              }, 100), "function" == typeof t3.onContentReady && t3.onContentReady();
            }, 50) : (t3._updateContentMaxHeight(), t3.setTitle(), t3.setIcon(), "function" == typeof t3.onContentReady && t3.onContentReady()), t3.autoClose && t3._startCountDown();
          }).then(function() {
            t3._watchContent();
          }), "none" === this.animation && (this.animationSpeed = 1, this.animationBounce = 1), this.$body.css(
            this._getCSS(this.animationSpeed, this.animationBounce)
          ), this.$contentPane.css(this._getCSS(this.animationSpeed, 1)), this.$jconfirmBg.css(this._getCSS(this.animationSpeed, 1)), this.$jconfirmBoxContainer.css(
            this._getCSS(this.animationSpeed, 1)
          );
        },
        _typePrefix: "jconfirm-type-",
        typeParsed: "",
        _parseType: function(e3) {
          this.typeParsed = this._typePrefix + e3;
        },
        setType: function(e3) {
          var t3 = this.typeParsed;
          this._parseType(e3), this.$jconfirmBox.removeClass(t3).addClass(this.typeParsed);
        },
        themeParsed: "",
        _themePrefix: "jconfirm-",
        setTheme: function(e3) {
          var t3 = this.theme;
          this.theme = e3 || this.theme, this._parseTheme(this.theme), t3 && this.$el.removeClass(t3), this.$el.addClass(this.themeParsed), this.theme = e3;
        },
        _parseTheme: function(t3) {
          var n4 = this;
          t3 = t3.split(","), e2.each(t3, function(o2, i2) {
            -1 === i2.indexOf(n4._themePrefix) && (t3[o2] = n4._themePrefix + e2.trim(i2));
          }), this.themeParsed = t3.join(" ").toLowerCase();
        },
        backgroundDismissAnimationParsed: "",
        _bgDismissPrefix: "jconfirm-hilight-",
        _parseBgDismissAnimation: function(t3) {
          var n4 = t3.split(","), o2 = this;
          e2.each(n4, function(t4, i2) {
            -1 === i2.indexOf(o2._bgDismissPrefix) && (n4[t4] = o2._bgDismissPrefix + e2.trim(i2));
          }), this.backgroundDismissAnimationParsed = n4.join(" ").toLowerCase();
        },
        animationParsed: "",
        closeAnimationParsed: "",
        _animationPrefix: "jconfirm-animation-",
        setAnimation: function(e3) {
          this.animation = e3 || this.animation, this._parseAnimation(this.animation, "o");
        },
        _parseAnimation: function(t3, n4) {
          n4 = n4 || "o";
          var o2 = t3.split(","), i2 = this;
          e2.each(o2, function(t4, n5) {
            -1 === n5.indexOf(i2._animationPrefix) && (o2[t4] = i2._animationPrefix + e2.trim(n5));
          });
          var s2 = o2.join(" ").toLowerCase();
          return "o" === n4 ? this.animationParsed = s2 : this.closeAnimationParsed = s2, s2;
        },
        setCloseAnimation: function(e3) {
          this.closeAnimation = e3 || this.closeAnimation, this._parseAnimation(this.closeAnimation, "c");
        },
        setAnimationSpeed: function(e3) {
          this.animationSpeed = e3 || this.animationSpeed;
        },
        columnClassParsed: "",
        setColumnClass: function(e3) {
          this.useBootstrap ? (this.columnClass = e3 || this.columnClass, this._parseColumnClass(this.columnClass), this.$jconfirmBoxContainer.addClass(this.columnClassParsed)) : console.warn(
            "cannot set columnClass, useBootstrap is set to false"
          );
        },
        _updateContentMaxHeight: function() {
          var t3 = e2(window).height() - (this.$jconfirmBox.outerHeight() - this.$contentPane.outerHeight()) - (this.offsetTop + this.offsetBottom);
          this.$contentPane.css({ "max-height": t3 + "px" });
        },
        setBoxWidth: function(e3) {
          this.useBootstrap ? console.warn(
            "cannot set boxWidth, useBootstrap is set to true"
          ) : (this.boxWidth = e3, this.$jconfirmBox.css("width", e3));
        },
        _parseColumnClass: function(e3) {
          var t3;
          switch (e3 = e3.toLowerCase()) {
            case "xl":
            case "xlarge":
              t3 = "col-md-12";
              break;
            case "l":
            case "large":
              t3 = "col-md-8 col-md-offset-2";
              break;
            case "m":
            case "medium":
              t3 = "col-md-6 col-md-offset-3";
              break;
            case "s":
            case "small":
              t3 = "col-md-4 col-md-offset-4";
              break;
            case "xs":
            case "xsmall":
              t3 = "col-md-2 col-md-offset-5";
              break;
            default:
              t3 = e3;
          }
          this.columnClassParsed = t3;
        },
        initDraggable: function() {
          var t3 = this, n4 = this.$titleContainer;
          this.resetDrag(), this.draggable && (n4.on("mousedown", function(e3) {
            n4.addClass("jconfirm-hand"), t3.mouseX = e3.clientX, t3.mouseY = e3.clientY, t3.isDrag = true;
          }), e2(window).on("mousemove." + this._id, function(e3) {
            t3.isDrag && (t3.movingX = e3.clientX - t3.mouseX + t3.initialX, t3.movingY = e3.clientY - t3.mouseY + t3.initialY, t3.setDrag());
          }), e2(window).on("mouseup." + this._id, function() {
            n4.removeClass("jconfirm-hand"), t3.isDrag && (t3.isDrag = false, t3.initialX = t3.movingX, t3.initialY = t3.movingY);
          }));
        },
        resetDrag: function() {
          this.isDrag = false, this.initialX = 0, this.initialY = 0, this.movingX = 0, this.movingY = 0, this.mouseX = 0, this.mouseY = 0, this.$jconfirmBoxContainer.css(
            "transform",
            "translate(0px, 0px)"
          );
        },
        setDrag: function() {
          if (this.draggable) {
            this.alignMiddle = false;
            var t3 = this.$jconfirmBox.outerWidth(), n4 = this.$jconfirmBox.outerHeight(), o2 = e2(window).width(), i2 = e2(window).height(), s2 = this;
            if (s2.movingX % 1 == 0 || s2.movingY % 1 == 0) {
              if (s2.dragWindowBorder) {
                var r = o2 / 2 - t3 / 2, a = i2 / 2 - n4 / 2;
                a -= s2.dragWindowGap, (r -= s2.dragWindowGap) + s2.movingX < 0 ? s2.movingX = -r : r - s2.movingX < 0 && (s2.movingX = r), a + s2.movingY < 0 ? s2.movingY = -a : a - s2.movingY < 0 && (s2.movingY = a);
              }
              s2.$jconfirmBoxContainer.css(
                "transform",
                "translate(" + s2.movingX + "px, " + s2.movingY + "px)"
              );
            }
          }
        },
        _scrollTop: function() {
          if ("undefined" != typeof pageYOffset) return pageYOffset;
          var e3 = document.body, t3 = document.documentElement;
          return (t3 = t3.clientHeight ? t3 : e3).scrollTop;
        },
        _watchContent: function() {
          var t3 = this;
          this._timer && clearInterval(this._timer);
          var n4 = 0;
          this._timer = setInterval(function() {
            if (t3.smoothContent) {
              var o2 = t3.$content.outerHeight() || 0;
              o2 !== n4 && (n4 = o2);
              var i2 = e2(window).height();
              t3.offsetTop + t3.offsetBottom + t3.$jconfirmBox.height() - t3.$contentPane.height() + t3.$content.height() < i2 ? t3.$contentPane.addClass("no-scroll") : t3.$contentPane.removeClass("no-scroll");
            }
          }, this.watchInterval);
        },
        _overflowClass: "jconfirm-overflow",
        _hilightAnimating: false,
        highlight: function() {
          this.hiLightModal();
        },
        hiLightModal: function() {
          var e3 = this;
          if (!this._hilightAnimating) {
            e3.$body.addClass("hilight");
            var t3 = parseFloat(e3.$body.css("animation-duration")) || 2;
            this._hilightAnimating = true, setTimeout(function() {
              e3._hilightAnimating = false, e3.$body.removeClass("hilight");
            }, 1e3 * t3);
          }
        },
        _bindEvents: function() {
          var t3 = this;
          this.boxClicked = false, this.$scrollPane.click(function(e3) {
            if (!t3.boxClicked) {
              var n5, o2 = false, i2 = false;
              if ("string" == typeof (n5 = "function" == typeof t3.backgroundDismiss ? t3.backgroundDismiss() : t3.backgroundDismiss) && void 0 !== t3.buttons[n5] ? (o2 = n5, i2 = false) : i2 = void 0 === n5 || 1 == !!n5, o2) {
                var s2 = t3.buttons[o2].action.apply(t3);
                i2 = void 0 === s2 || !!s2;
              }
              i2 ? t3.close() : t3.hiLightModal();
            }
            t3.boxClicked = false;
          }), this.$jconfirmBox.click(function(e3) {
            t3.boxClicked = true;
          });
          var n4 = false;
          e2(window).on("jcKeyDown." + t3._id, function(e3) {
            n4 || (n4 = true);
          }), e2(window).on("keyup." + t3._id, function(e3) {
            n4 && (t3.reactOnKey(e3), n4 = false);
          }), e2(window).on("resize." + this._id, function() {
            t3._updateContentMaxHeight(), setTimeout(function() {
              t3.resetDrag();
            }, 100);
          });
        },
        _cubic_bezier: "0.36, 0.55, 0.19",
        _getCSS: function(e3, t3) {
          return {
            "-webkit-transition-duration": e3 / 1e3 + "s",
            "transition-duration": e3 / 1e3 + "s",
            "-webkit-transition-timing-function": "cubic-bezier(" + this._cubic_bezier + ", " + t3 + ")",
            "transition-timing-function": "cubic-bezier(" + this._cubic_bezier + ", " + t3 + ")"
          };
        },
        _setButtons: function() {
          var t3 = this, n4 = 0;
          if ("object" != typeof this.buttons && (this.buttons = {}), e2.each(this.buttons, function(o3, i2) {
            n4 += 1, "function" == typeof i2 && (t3.buttons[o3] = i2 = { action: i2 }), t3.buttons[o3].text = i2.text || o3, t3.buttons[o3].btnClass = i2.btnClass || "btn-default", t3.buttons[o3].action = i2.action || function() {
            }, t3.buttons[o3].keys = i2.keys || [], t3.buttons[o3].isHidden = i2.isHidden || false, t3.buttons[o3].isDisabled = i2.isDisabled || false, e2.each(t3.buttons[o3].keys, function(e3, n5) {
              t3.buttons[o3].keys[e3] = n5.toLowerCase();
            });
            var s2 = e2('<button type="button" class="btn"></button>').html(t3.buttons[o3].text).addClass(t3.buttons[o3].btnClass).prop("disabled", t3.buttons[o3].isDisabled).css("display", t3.buttons[o3].isHidden ? "none" : "").click(function(e3) {
              e3.preventDefault();
              var n5 = t3.buttons[o3].action.apply(t3, [t3.buttons[o3]]);
              t3.onAction.apply(t3, [o3, t3.buttons[o3]]), t3._stopCountDown(), (void 0 === n5 || n5) && t3.close();
            });
            t3.buttons[o3].el = s2, t3.buttons[o3].setText = function(e3) {
              s2.html(e3);
            }, t3.buttons[o3].addClass = function(e3) {
              s2.addClass(e3);
            }, t3.buttons[o3].removeClass = function(e3) {
              s2.removeClass(e3);
            }, t3.buttons[o3].disable = function() {
              t3.buttons[o3].isDisabled = true, s2.prop("disabled", true);
            }, t3.buttons[o3].enable = function() {
              t3.buttons[o3].isDisabled = false, s2.prop("disabled", false);
            }, t3.buttons[o3].show = function() {
              t3.buttons[o3].isHidden = false, s2.css("display", "");
            }, t3.buttons[o3].hide = function() {
              t3.buttons[o3].isHidden = true, s2.css("display", "none");
            }, t3["$_" + o3] = t3["$$" + o3] = s2, t3.$btnc.append(s2);
          }), 0 === n4 && this.$btnc.hide(), null === this.closeIcon && 0 === n4 && (this.closeIcon = true), this.closeIcon) {
            if (this.closeIconClass) {
              var o2 = '<i class="' + this.closeIconClass + '"></i>';
              this.$closeIcon.html(o2);
            }
            this.$closeIcon.click(function(e3) {
              e3.preventDefault();
              var n5, o3 = false, i2 = false;
              if ("string" == typeof (n5 = "function" == typeof t3.closeIcon ? t3.closeIcon() : t3.closeIcon) && void 0 !== t3.buttons[n5] ? (o3 = n5, i2 = false) : i2 = void 0 === n5 || 1 == !!n5, o3) {
                var s2 = t3.buttons[o3].action.apply(t3);
                i2 = void 0 === s2 || !!s2;
              }
              i2 && t3.close();
            }), this.$closeIcon.show();
          } else this.$closeIcon.hide();
        },
        setTitle: function(e3, t3) {
          if (t3 = t3 || false, void 0 !== e3)
            if ("string" == typeof e3) this.title = e3;
            else if ("function" == typeof e3) {
              "function" == typeof e3.promise && console.error(
                "Promise was returned from title function, this is not supported."
              );
              var n4 = e3();
              this.title = "string" == typeof n4 && n4;
            } else this.title = false;
          this.isAjaxLoading && !t3 || (this.$title.html(this.title || ""), this.updateTitleContainer());
        },
        setIcon: function(e3, t3) {
          if (t3 = t3 || false, void 0 !== e3)
            if ("string" == typeof e3) this.icon = e3;
            else if ("function" == typeof e3) {
              var n4 = e3();
              this.icon = "string" == typeof n4 && n4;
            } else this.icon = false;
          this.isAjaxLoading && !t3 || (this.$icon.html(
            this.icon ? '<i class="' + this.icon + '"></i>' : ""
          ), this.updateTitleContainer());
        },
        updateTitleContainer: function() {
          this.title || this.icon ? this.$titleContainer.show() : this.$titleContainer.hide();
        },
        setContentPrepend: function(e3, t3) {
          e3 && this.contentParsed.prepend(e3);
        },
        setContentAppend: function(e3) {
          e3 && this.contentParsed.append(e3);
        },
        setContent: function(e3, t3) {
          t3 = !!t3;
          var n4 = this;
          e3 && this.contentParsed.html("").append(e3), this.isAjaxLoading && !t3 || (this.$content.html(""), this.$content.append(this.contentParsed), setTimeout(function() {
            n4.$body.find("input[autofocus]:visible:first").focus();
          }, 100));
        },
        loadingSpinner: false,
        showLoading: function(e3) {
          this.loadingSpinner = true, this.$jconfirmBox.addClass("loading"), e3 && this.$btnc.find("button").prop("disabled", true);
        },
        hideLoading: function(e3) {
          this.loadingSpinner = false, this.$jconfirmBox.removeClass("loading"), e3 && this.$btnc.find("button").prop("disabled", false);
        },
        ajaxResponse: false,
        contentParsed: "",
        isAjax: false,
        isAjaxLoading: false,
        _parseContent: function() {
          var t3 = this, n4 = "&nbsp;";
          if ("function" == typeof this.content) {
            var o2 = this.content.apply(this);
            "string" == typeof o2 ? this.content = o2 : "object" == typeof o2 && "function" == typeof o2.always ? (this.isAjax = true, this.isAjaxLoading = true, o2.always(function(e3, n5, o3) {
              t3.ajaxResponse = { data: e3, status: n5, xhr: o3 }, t3._contentReady.resolve(e3, n5, o3), "function" == typeof t3.contentLoaded && t3.contentLoaded(e3, n5, o3);
            }), this.content = n4) : this.content = n4;
          }
          if ("string" == typeof this.content && "url:" === this.content.substr(0, 4).toLowerCase()) {
            this.isAjax = true, this.isAjaxLoading = true;
            var i2 = this.content.substring(4, this.content.length);
            e2.get(i2).done(function(e3) {
              t3.contentParsed.html(e3);
            }).always(function(e3, n5, o3) {
              t3.ajaxResponse = { data: e3, status: n5, xhr: o3 }, t3._contentReady.resolve(e3, n5, o3), "function" == typeof t3.contentLoaded && t3.contentLoaded(e3, n5, o3);
            });
          }
          this.content || (this.content = n4), this.isAjax || (this.contentParsed.html(this.content), this.setContent(), t3._contentReady.resolve());
        },
        _stopCountDown: function() {
          clearInterval(this.autoCloseInterval), this.$cd && this.$cd.remove();
        },
        _startCountDown: function() {
          var t3 = this, n4 = this.autoClose.split("|");
          if (2 !== n4.length)
            return console.error(
              "Invalid option for autoClose. example 'close|10000'"
            ), false;
          var o2 = n4[0], i2 = parseInt(n4[1]);
          if (void 0 === this.buttons[o2])
            return console.error(
              "Invalid button key '" + o2 + "' for autoClose"
            ), false;
          var s2 = Math.ceil(i2 / 1e3);
          this.$cd = e2(
            '<span class="countdown"> (' + s2 + ")</span>"
          ).appendTo(this["$_" + o2]), this.autoCloseInterval = setInterval(function() {
            t3.$cd.html(" (" + (s2 -= 1) + ") "), s2 <= 0 && (t3["$$" + o2].trigger("click"), t3._stopCountDown());
          }, 1e3);
        },
        _getKey: function(e3) {
          switch (e3) {
            case 192:
              return "tilde";
            case 13:
              return "enter";
            case 16:
              return "shift";
            case 9:
              return "tab";
            case 20:
              return "capslock";
            case 17:
              return "ctrl";
            case 91:
              return "win";
            case 18:
              return "alt";
            case 27:
              return "esc";
            case 32:
              return "space";
          }
          var t3 = String.fromCharCode(e3);
          return !!/^[A-z0-9]+$/.test(t3) && t3.toLowerCase();
        },
        reactOnKey: function(t3) {
          var n4 = this, o2 = e2(".jconfirm");
          if (o2.eq(o2.length - 1)[0] !== this.$el[0]) return false;
          var i2 = t3.which;
          if (this.$content.find(":input").is(":focus") && /13|32/.test(i2))
            return false;
          var s2, r = this._getKey(i2);
          "esc" === r && this.escapeKey && (true === this.escapeKey ? this.$scrollPane.trigger("click") : "string" != typeof this.escapeKey && "function" != typeof this.escapeKey || (s2 = "function" == typeof this.escapeKey ? this.escapeKey() : this.escapeKey) && (void 0 === this.buttons[s2] ? console.warn(
            "Invalid escapeKey, no buttons found with key " + s2
          ) : this["$_" + s2].trigger("click"))), e2.each(this.buttons, function(e3, t4) {
            -1 !== t4.keys.indexOf(r) && n4["$_" + e3].trigger("click");
          });
        },
        setDialogCenter: function() {
          console.info(
            "setDialogCenter is deprecated, dialogs are centered with CSS3 tables"
          );
        },
        _unwatchContent: function() {
          clearInterval(this._timer);
        },
        close: function(n4) {
          var o2 = this;
          return "function" == typeof this.onClose && this.onClose(n4), this._unwatchContent(), e2(window).unbind("resize." + this._id), e2(window).unbind("keyup." + this._id), e2(window).unbind("jcKeyDown." + this._id), this.draggable && (e2(window).unbind("mousemove." + this._id), e2(window).unbind("mouseup." + this._id), this.$titleContainer.unbind("mousedown")), o2.$el.removeClass(o2.loadedClass), e2("body").removeClass("jconfirm-no-scroll-" + o2._id), o2.$jconfirmBoxContainer.removeClass("jconfirm-no-transition"), setTimeout(function() {
            o2.$body.addClass(o2.closeAnimationParsed), o2.$jconfirmBg.addClass("jconfirm-bg-h");
            var n5 = "none" === o2.closeAnimation ? 1 : o2.animationSpeed;
            setTimeout(function() {
              o2.$el.remove(), t2.jconfirm.instances;
              for (var n6 = t2.jconfirm.instances.length - 1; n6 >= 0; n6--)
                t2.jconfirm.instances[n6]._id === o2._id && t2.jconfirm.instances.splice(n6, 1);
              if (!t2.jconfirm.instances.length && o2.scrollToPreviousElement && t2.jconfirm.lastFocused && t2.jconfirm.lastFocused.length && e2.contains(document, t2.jconfirm.lastFocused[0])) {
                var i2 = t2.jconfirm.lastFocused;
                if (o2.scrollToPreviousElementAnimate) {
                  var s2 = e2(window).scrollTop(), r = t2.jconfirm.lastFocused.offset().top, a = e2(window).height();
                  if (r > s2 && r < s2 + a) i2.focus();
                  else {
                    var c = r - Math.round(a / 3);
                    e2("html, body").animate(
                      { scrollTop: c },
                      o2.animationSpeed,
                      "swing",
                      function() {
                        i2.focus();
                      }
                    );
                  }
                } else i2.focus();
                t2.jconfirm.lastFocused = false;
              }
              "function" == typeof o2.onDestroy && o2.onDestroy();
            }, 0.4 * n5);
          }, 50), true;
        },
        open: function() {
          return !this.isOpen() && (this._buildHTML(), this._bindEvents(), this._open(), true);
        },
        setStartingPoint: function() {
          var n4 = false;
          if (true !== this.animateFromElement && this.animateFromElement)
            n4 = this.animateFromElement, t2.jconfirm.lastClicked = false;
          else {
            if (!t2.jconfirm.lastClicked || true !== this.animateFromElement)
              return false;
            n4 = t2.jconfirm.lastClicked, t2.jconfirm.lastClicked = false;
          }
          if (!n4) return false;
          var o2 = n4.offset(), i2 = n4.outerHeight() / 2, s2 = n4.outerWidth() / 2;
          i2 -= this.$jconfirmBox.outerHeight() / 2, s2 -= this.$jconfirmBox.outerWidth() / 2;
          var r = o2.top + i2;
          r -= this._scrollTop();
          var a = o2.left + s2, c = e2(window).height() / 2, l = e2(window).width() / 2;
          if (r -= c - this.$jconfirmBox.outerHeight() / 2, a -= l - this.$jconfirmBox.outerWidth() / 2, Math.abs(r) > c || Math.abs(a) > l)
            return false;
          this.$jconfirmBoxContainer.css(
            "transform",
            "translate(" + a + "px, " + r + "px)"
          );
        },
        _open: function() {
          var e3 = this;
          "function" == typeof e3.onOpenBefore && e3.onOpenBefore(), this.$body.removeClass(this.animationParsed), this.$jconfirmBg.removeClass("jconfirm-bg-h"), this.$body.focus(), e3.$jconfirmBoxContainer.css(
            "transform",
            "translate(0px, 0px)"
          ), setTimeout(function() {
            e3.$body.css(e3._getCSS(e3.animationSpeed, 1)), e3.$body.css({
              "transition-property": e3.$body.css("transition-property") + ", margin"
            }), e3.$jconfirmBoxContainer.addClass(
              "jconfirm-no-transition"
            ), e3._modalReady.resolve(), "function" == typeof e3.onOpen && e3.onOpen(), e3.$el.addClass(e3.loadedClass);
          }, this.animationSpeed);
        },
        loadedClass: "jconfirm-open",
        isClosed: function() {
          return !this.$el || 0 === this.$el.parent().length;
        },
        isOpen: function() {
          return !this.isClosed();
        },
        toggle: function() {
          this.isOpen() ? this.close() : this.open();
        }
      }, t2.jconfirm.instances = [], t2.jconfirm.lastFocused = false, t2.jconfirm.pluginDefaults = {
        template: '<div class="jconfirm"><div class="jconfirm-bg jconfirm-bg-h"></div><div class="jconfirm-scrollpane"><div class="jconfirm-row"><div class="jconfirm-cell"><div class="jconfirm-holder"><div class="jc-bs3-container"><div class="jc-bs3-row"><div class="jconfirm-box-container jconfirm-animated"><div class="jconfirm-box" role="dialog" aria-labelledby="labelled" tabindex="-1"><div class="jconfirm-closeIcon">&times;</div><div class="jconfirm-title-c"><span class="jconfirm-icon-c"></span><span class="jconfirm-title"></span></div><div class="jconfirm-content-pane"><div class="jconfirm-content"></div></div><div class="jconfirm-buttons"></div><div class="jconfirm-clear"></div></div></div></div></div></div></div></div></div></div>',
        title: "Hello",
        titleClass: "",
        type: "default",
        typeAnimated: true,
        draggable: true,
        dragWindowGap: 15,
        dragWindowBorder: true,
        animateFromElement: true,
        alignMiddle: true,
        smoothContent: true,
        content: "Are you sure to continue?",
        buttons: {},
        defaultButtons: {
          ok: { action: function() {
          } },
          close: { action: function() {
          } }
        },
        contentLoaded: function() {
        },
        icon: "",
        lazyOpen: false,
        bgOpacity: null,
        theme: "light",
        animation: "scale",
        closeAnimation: "scale",
        animationSpeed: 400,
        animationBounce: 1,
        escapeKey: true,
        rtl: false,
        container: "body",
        containerFluid: false,
        backgroundDismiss: false,
        backgroundDismissAnimation: "shake",
        autoClose: false,
        closeIcon: null,
        closeIconClass: false,
        watchInterval: 100,
        columnClass: "col-md-4 col-md-offset-4 col-sm-6 col-sm-offset-3 col-xs-10 col-xs-offset-1",
        boxWidth: "50%",
        scrollToPreviousElement: true,
        scrollToPreviousElementAnimate: true,
        useBootstrap: true,
        offsetTop: 40,
        offsetBottom: 40,
        bootstrapClasses: {
          container: "container",
          containerFluid: "container-fluid",
          row: "row"
        },
        onContentReady: function() {
        },
        onOpenBefore: function() {
        },
        onOpen: function() {
        },
        onClose: function() {
        },
        onDestroy: function() {
        },
        onAction: function() {
        }
      };
      var n3 = false;
      e2(window).on("keydown", function(t3) {
        if (!n3) {
          var o2 = false;
          e2(t3.target).closest(".jconfirm-box").length && (o2 = true), o2 && e2(window).trigger("jcKeyDown"), n3 = true;
        }
      }), e2(window).on("keyup", function() {
        n3 = false;
      }), t2.jconfirm.lastClicked = false, e2(document).on("mousedown", "button, a, [jc-source]", function() {
        t2.jconfirm.lastClicked = e2(this);
      });
    }) ? o.apply(t, i) : o) || (e.exports = s);
  }

  // src/js/admin/modules/help.js
  function module405() {
    (window.HancodeHelp || /* @__PURE__ */ (function(e, t, n2) {
      const o = {
        init: function() {
          o.should_init() && (o.find_elements(), o.init_show(), o.init_close_button(), o.init_search(), o.init_accordion());
        },
        should_init: () => (o.$overlay = n2("#hancode-docs-overlay"), o.$overlay.length > 0),
        find_elements() {
          o.$close_button = n2("#hancode-help-close"), o.$search = n2("#hancode-help-search"), o.$no_result = n2("#hancode-help-no-result"), o.$search_results = n2("#hancode-help-result ul"), o.$categories = n2("#hancode-help-categories");
        },
        init_close_button() {
          o.$close_button.on("click", function(e2) {
            e2.preventDefault(), o.$overlay.fadeOut(200);
          });
        },
        init_show() {
          n2(e).on("click", ".hancode-show-help", function(e2) {
            e2.preventDefault(), o.$overlay.fadeIn(200);
          });
        },
        init_accordion() {
          o.$categories.on(
            "click",
            ".hancode-help-category header",
            function() {
              const e2 = n2(this).closest(".hancode-help-category");
              o.toggle_category(e2);
            }
          ), o.$categories.on("click", ".viewall", function(e2) {
            e2.preventDefault(), n2(this).closest(".hancode-help-docs").find("div").slideDown(), n2(this).hide();
          });
        },
        toggle_category(e2) {
          e2.toggleClass("open"), e2.find(".hancode-help-docs").slideToggle();
        },
        init_search() {
          o.$search.on("keyup", "input", o.input_search), o.$search.on(
            "click",
            "#hancode-help-search-clear",
            o.clear_search
          );
        },
        input_search() {
          o.$search_results.html("");
          const e2 = n2(this).val().toLowerCase(), t2 = n2("#hancode-help-categories .hancode-help-docs li").filter(
            function() {
              return n2(this).text().toLowerCase().indexOf("" + e2) > -1;
            }
          );
          e2.length > 2 && t2.clone().appendTo(o.$search_results), 0 === t2.length ? o.$no_result.show() : o.$no_result.hide(), o.$search.toggleClass("hancode-search-empty", !e2);
        },
        clear_search() {
          o.$search.find("input").val("").trigger("keyup");
        }
      };
      return o;
    })(document, window, jQuery)).init();
  }

  // src/js/admin/modules/vendor/jquery-external.js
  function module428(e) {
    "use strict";
    e.exports = window.jQuery;
  }

  // src/js/admin/modules/generator.js
  function module429() {
    (window.HancodeAdminGenerator || /* @__PURE__ */ (function(e, t, n2) {
      const o = {
        doing_ajax_call: false,
        ajax_snippet_update: false,
        editor_id: "hancode_generator_code_preview",
        init: function() {
          o.should_init() && (o.find_elements(), o.init_generator_form(), o.init_code_editor(), o.init_tabs(), o.init_use_snippet(), o.init_copy_editor(), o.init_repeater(), o.do_spacer(), n2(e).ready(function() {
            o.init_autocomplete();
          }));
        },
        should_init: () => (o.generator_form = n2("#hancode_generator_form"), o.generator_form.length > 0),
        find_elements() {
          o.tabs_buttons = n2(".hancode-items-tabs"), o.tabs_content = n2(".hancode-items-list .hancode-form-tab"), o.use_snippet = n2("#hancode-generator-use-snippet"), o.update_button = n2("#hancode-generator-update-code"), o.repeater_row = n2("#hancode-generator-repeater-row").html();
        },
        init_generator_form() {
          o.generator_form.on("submit", function(e2) {
            e2.preventDefault(), o.update_snippet();
          }), o.generator_form.on("change", "input, select", function() {
            o.update_snippet();
          }), o.update_snippet();
        },
        update_snippet() {
          o.doing_ajax_call || (o.ajax_snippet_update && o.ajax_snippet_update.abort(), o.show_button_spinner(o.update_button), o.ajax_snippet_update = n2.post(ajaxurl, n2(o.generator_form).serialize()).done(function(e2) {
            o.ajax_snippet_update = false, HancodeAdminCodeEditor.set_value(o.editor_id, e2), o.hide_button_spinner(o.update_button);
          }));
        },
        init_tabs() {
          o.tabs_buttons.on("click", "button", function(e2) {
            e2.preventDefault(), o.switch_active_tab(n2(this));
          });
        },
        switch_active_tab(e2) {
          o.tabs_buttons.find("button").removeClass("hancode-active"), e2.addClass("hancode-active");
          const t2 = e2.data("category");
          o.tabs_content.hide(), o.tabs_content.filter(function() {
            return n2(this).data("tab") === t2;
          }).show(), o.do_spacer(), HancodeAdminCodeEditor.refresh(o.editor_id);
        },
        init_use_snippet() {
          o.use_snippet.on("click", function(e2) {
            if (e2.preventDefault(), o.doing_ajax_call) return;
            o.doing_ajax_call = true;
            const i = o.generator_form.serializeArray(), s = n2(this);
            n2.each(i, function(e3, t2) {
              "action" === t2.name && (i[e3].value = "hancode_save_generated_snippet");
            }), o.show_button_spinner(s), n2.post(ajaxurl, n2.param(i)).done(function(e3) {
              o.doing_ajax_call = false, o.hide_button_spinner(s), e3.success && e3.data.url ? t.location = e3.data.url : n2.alert({
                title: false,
                content: e3.data && e3.data.message ? e3.data.message : hancode.save_failed,
                icon: "fa fa-exclamation-circle",
                type: "red",
                buttons: {
                  confirm: {
                    text: hancode.ok,
                    btnClass: "hancode-btn-confirm",
                    keys: ["enter"]
                  }
                }
              });
            });
          });
        },
        show_button_spinner(e2) {
          t.HancodeSpinner.show_button_spinner(e2);
        },
        hide_button_spinner(e2) {
          t.HancodeSpinner.hide_button_spinner(e2);
        },
        init_copy_editor: function() {
          n2(".hancode-copy-target").on("click", function(e2) {
            e2.preventDefault();
            const t2 = n2(this), i = HancodeAdminCodeEditor.get_value(o.editor_id);
            i && (navigator.clipboard.writeText(i), t2.addClass("hancode-show-success-icon"), setTimeout(function() {
              t2.removeClass("hancode-show-success-icon");
            }, 500));
          });
        },
        init_repeater() {
          o.row_id = 0, o.tabs_content.on("click", ".hancode-repeater-button", function() {
            const e2 = n2(this).data("target"), t2 = n2(
              n2('.hancode-generator-column > [data-repeater="' + e2 + '"]').get().reverse()
            );
            let i, s, r = 0;
            o.row_id++, t2.each(function() {
              const e3 = n2(this).closest(".hancode-generator-column");
              e3.is(i) || (r++, i = e3, s = n2(o.repeater_row), r > 1 ? s.find("button").remove() : s.find("button").data("target", o.row_id), s.attr("data-id", o.row_id), e3.append(s)), n2(this).clone().attr("data-repeater", null).prependTo(s).find("input").val(null);
            });
            let a = 0, c = n2('.hancode-repeater-group[data-id="' + o.row_id + '"]');
            c.each(function() {
              const e3 = n2(this).height();
              e3 > a && (a = e3);
            }), c.height(a), c.first().find("input").first().focus();
          }), o.tabs_content.on("click", ".hancode-remove-row", function() {
            const e2 = n2(this).data("target");
            n2('.hancode-repeater-group[data-id="' + e2 + '"]').remove();
          });
        },
        do_spacer() {
          n2(".hancode-generator-field-spacer").each(function() {
            const e2 = n2(this).closest(".hancode-generator-column"), t2 = n2(this).closest(".hancode-generator-column").outerHeight();
            let o2 = 0;
            e2.siblings(".hancode-generator-column").each(function() {
              const e3 = n2(this).height();
              e3 > o2 && (o2 = e3);
            }), o2 > t2 && n2(this).height(o2 - t2 + 3);
          });
        },
        init_autocomplete() {
          n2(".hancode-generator-field-autocomplete").each(function() {
            const e2 = n2(this).find('input[type="text"]'), t2 = n2(this).find(".hancode-field-autocomplete").text();
            e2.autocomplete({ source: JSON.parse(t2) });
          });
        },
        init_code_editor() {
          const e2 = n2(".hancode-generator-code");
          if (0 === e2.length) return;
          const t2 = wp.codeEditor.initialize(e2);
          o.CodeMirror = t2.codemirror, o.CodeMirror.setOption("readOnly", false), o.CodeMirror.refresh(), o.CodeMirror.on("change", function(e3) {
            clearTimeout(o.editor_change_handler), o.editor_change_handler = setTimeout(function() {
              jQuery(e3.getTextArea()).val(e3.getValue()).change(), o.update_snippet();
            }, 300);
          });
        }
      };
      return o;
    })(document, window, jQuery)).init();
  }

  // src/js/admin/modules/svg.js
  function module474() {
    (window.HancodeSVG || (function(e, t) {
      const n2 = {
        l18n: hancode,
        init() {
          t.HancodeSVG = n2;
        },
        sanitizeSvg(e2, t2) {
          const n3 = new DOMParser().parseFromString(e2, "image/svg+xml");
          return n3.querySelector("parsererror") ? (console.error(
            "Error parsing SVG:",
            n3.querySelector("parsererror").textContent
          ), "") : (n3.querySelectorAll("*").forEach((e3) => {
            const n4 = e3.tagName.toLowerCase();
            if (t2[n4])
              for (let o of [...e3.attributes])
                t2[n4][o.name.toLowerCase()] || e3.removeAttribute(o.name);
            else e3.parentNode.removeChild(e3);
          }), "svg" === n3.documentElement.nodeName ? n3.documentElement.outerHTML : "");
        },
        HancodeIcon(e2, t2 = 20, o = 20, i = "", s = "", r = "") {
          const a = n2.hancodeIcons();
          if (!a.hasOwnProperty(e2)) return "";
          i || (i = `0 0 ${t2} ${o}`);
          const c = `<svg class = "hancode-icon hancode-icon-${e2} ${r}" width = "${t2}" height = "${o}" viewBox = "${i}" fill = "none" xmlns = "http://www.w3.org/2000/svg" id = "${s}" > ${a[e2]} </svg> `;
          return this.sanitizeSvg(c, {
            svg: {
              class: true,
              "aria-hidden": true,
              "aria-labelledby": true,
              role: true,
              xmlns: true,
              width: true,
              height: true,
              viewbox: true,
              id: true
            },
            g: { fill: true, "clip-path": true },
            title: { title: true },
            path: {
              d: true,
              fill: true,
              "fill-rule": true,
              "clip-rule": true,
              "data-name": true
            },
            circle: {
              cx: true,
              cy: true,
              r: true,
              stroke: true,
              "stroke-width": true,
              fill: true
            },
            rect: { x: true, y: true, width: true, height: true, fill: true },
            polyline: {
              points: true,
              fill: true,
              stroke: true,
              "stroke-width": true,
              "stroke-linecap": true,
              "stroke-miterlimit": true
            },
            clipPath: { id: true },
            defs: {}
          });
        },
        hancodeIcons: () => ({
          logo: '<path fill-rule="evenodd" clip-rule="evenodd" d="M57.5706 64H6.56732C2.89985 64 0 61.1064 0 57.4468V6.55319C0 2.89362 2.89985 0 6.56732 0H57.5706C61.2381 0 64.1379 2.89362 64.1379 6.55319V57.4468C64.1379 61.1064 61.2381 64 57.5706 64ZM15.863 52.0855C15.5219 52.0855 15.0954 52.0004 14.7543 51.9153C13.2191 51.3196 12.4515 49.6175 13.0485 48.0855L26.439 13.7877C27.036 12.2558 28.7418 11.4898 30.277 12.0855C31.8122 12.6813 32.5798 14.3834 31.9828 15.9153L18.6776 50.2132C18.2512 51.4047 17.0571 52.0855 15.863 52.0855ZM35.0534 47.7445C35.6504 48.3403 36.418 48.5956 37.1856 48.5956C37.9532 48.5956 38.7208 48.3403 39.3179 47.7445L49.8085 37.3616C51.6849 35.4892 51.6849 32.3403 49.8085 30.468L39.3179 19.9999C38.2091 18.8084 36.3327 18.8084 35.1386 19.9999C33.9446 21.1063 33.9446 22.9786 35.1386 24.1701L44.7764 33.8722L35.0534 43.5743C33.8593 44.6807 33.8593 46.5531 35.0534 47.7445Z" fill="white"/>',
          checkmark: '<circle class="path circle" fill="none" stroke="#73AF55" stroke-width="6" stroke-miterlimit="10" cx="65.1" cy="65.1" r="62.1"/><polyline class="path check" fill="none" stroke="#73AF55" stroke-width="6" stroke-linecap="round" stroke-miterlimit="10" points="100.2,40.2 51.5,88.8 29.8,67.5 "/>',
          lock: '<path d="M19 9.33333H17.6666V6.66667C17.6666 2.98667 14.68 0 11 0C7.31998 0 4.33331 2.98667 4.33331 6.66667V9.33333H2.99998C1.53331 9.33333 0.333313 10.5333 0.333313 12V25.3333C0.333313 26.8 1.53331 28 2.99998 28H19C20.4666 28 21.6666 26.8 21.6666 25.3333V12C21.6666 10.5333 20.4666 9.33333 19 9.33333ZM6.99998 6.66667C6.99998 4.45333 8.78665 2.66667 11 2.66667C13.2133 2.66667 15 4.45333 15 6.66667V9.33333H6.99998V6.66667ZM19 25.3333H2.99998V12H19V25.3333ZM11 21.3333C12.4666 21.3333 13.6666 20.1333 13.6666 18.6667C13.6666 17.2 12.4666 16 11 16C9.53331 16 8.33331 17.2 8.33331 18.6667C8.33331 20.1333 9.53331 21.3333 11 21.3333Z" fill="#8A8A8A"/>'
        })
      };
      return n2;
    })(document, window, jQuery)).init();
  }

  // src/js/admin/modules/schema-generator.js
  function module481() {
    (window.HancodeSchemaGenerator || (function(e, t, n2) {
      const o = {
        l18n: t.hancode,
        init() {
          o.bindEvents(), console.log("Schema Generator with Smart Tags initialized!");
        },
        bindEvents() {
          n2(e).on(
            "click",
            ".hancode-media-library-button",
            o.openMediaLibrary
          ), n2(e).on(
            "focus",
            ".hancode-input-text, .hancode-input-textarea",
            function() {
              o.currentInputField = this;
            }
          ), n2(e).on("click", ".hancode-insert-smart-tag", function(e2) {
            const t2 = n2(this).closest(".hancode-smart-tags").find(".hancode-smart-tags-dropdown"), o2 = t2.data("upgrade-title");
            if (o2)
              return e2.preventDefault(), e2.stopImmediatePropagation(), HancodeAdminNotices.show_pro_notice(
                o2,
                t2.data("upgrade-text"),
                t2.data("upgrade-link"),
                t2.data("upgrade-button")
              ), false;
          });
        },
        openMediaLibrary(e2) {
          e2.preventDefault();
          const t2 = n2(this), i = n2("#" + t2.data("target")), s = wp.media({
            title: o.l18n.select_image || "Select Image",
            button: { text: o.l18n.use_image || "Use Image" },
            multiple: false
          });
          s.on("select", function() {
            const e3 = s.state().get("selection").first().toJSON();
            i.val(e3.url).trigger("change");
          }), s.open();
        },
        insertAtCursor(e2, t2) {
          if (e2.selectionStart || 0 === e2.selectionStart) {
            const n3 = e2.selectionStart, o2 = e2.selectionEnd;
            e2.value = e2.value.substring(0, n3) + t2 + e2.value.substring(o2, e2.value.length), e2.selectionStart = n3 + t2.length, e2.selectionEnd = n3 + t2.length;
          } else e2.value += t2;
          n2(e2).trigger("change"), e2.focus();
        }
      };
      return o;
    })(document, window, jQuery)).init();
  }

  // src/js/admin/modules/welcome.js
  function module512() {
    (window.HancodeAdminWelcome || /* @__PURE__ */ (function(e, t, n2) {
      const o = {
        init: function() {
          o.add_listener();
        },
        add_listener() {
          n2("#wpbody-content").on("click", ".hancode-scroll-to", function(e2) {
            e2.preventDefault();
            const t2 = n2(this).attr("href"), o2 = n2(t2);
            n2("html, body").animate({ scrollTop: o2.offset().top }, 700);
          });
        }
      };
      return o;
    })(document, window, jQuery)).init();
  }

  // src/js/admin/modules/vendor/selectwoo.js
  function module596(e, t, n2) {
    var o, i;
    !(function(s) {
      o = [n2(428)], i = function(e2) {
        return (function(e3, t2) {
          "use strict";
          var n3 = e3.document, o2 = t2(e3), i2 = t2.Deferred, s2 = t2("html"), r = [], a = "aria-hidden", c = "lity-" + a, l = 'a[href],area[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),button:not([disabled]),iframe,object,embed,[contenteditable],[tabindex]:not([tabindex^="-"])', d = {
            esc: true,
            handler: null,
            handlers: {
              image: C,
              inline: function(e4, n4) {
                var o3, i3, s3;
                try {
                  o3 = t2(e4);
                } catch (e5) {
                  return false;
                }
                return !!o3.length && (i3 = t2('<i style="display:none !important"></i>'), s3 = o3.hasClass("lity-hide"), n4.element().one("lity:remove", function() {
                  i3.before(o3).remove(), s3 && !o3.closest(".lity-content").length && o3.addClass("lity-hide");
                }), o3.removeClass("lity-hide").after(i3));
              },
              youtube: function(e4) {
                var n4 = p.exec(e4);
                return !!n4 && x(
                  b(
                    e4,
                    y(
                      "https://www.youtube" + (n4[2] || "") + ".com/embed/" + n4[4],
                      t2.extend({ autoplay: 1 }, w(n4[5] || ""))
                    )
                  )
                );
              },
              vimeo: function(e4) {
                var n4 = h.exec(e4);
                return !!n4 && x(
                  b(
                    e4,
                    y(
                      "https://player.vimeo.com/video/" + n4[3],
                      t2.extend({ autoplay: 1 }, w(n4[4] || ""))
                    )
                  )
                );
              },
              googlemaps: function(e4) {
                var t3 = f.exec(e4);
                return !!t3 && x(
                  b(
                    e4,
                    y("https://www.google." + t3[3] + "/maps?" + t3[6], {
                      output: t3[6].indexOf("layer=c") > 0 ? "svembed" : "embed"
                    })
                  )
                );
              },
              facebookvideo: function(e4) {
                var n4 = m.exec(e4);
                return !!n4 && (0 !== e4.indexOf("http") && (e4 = "https:" + e4), x(
                  b(
                    e4,
                    y(
                      "https://www.facebook.com/plugins/video.php?href=" + e4,
                      t2.extend({ autoplay: 1 }, w(n4[4] || ""))
                    )
                  )
                ));
              },
              iframe: x
            },
            template: '<div class="lity" role="dialog" aria-label="Dialog Window (Press escape to close)" tabindex="-1"><div class="lity-wrap" data-lity-close role="document"><div class="lity-loader" aria-hidden="true">Loading...</div><div class="lity-container"><div class="lity-content"></div><button class="lity-close" type="button" aria-label="Close (Press escape to close)" data-lity-close>&times;</button></div></div></div>'
          }, u = /(^data:image\/)|(\.(png|jpe?g|gif|svg|webp|bmp|ico|tiff?)(\?\S*)?$)/i, p = /(youtube(-nocookie)?\.com|youtu\.be)\/(watch\?v=|v\/|u\/|embed\/?)?([\w-]{11})(.*)?/i, h = /(vimeo(pro)?.com)\/(?:[^\d]+)?(\d+)\??(.*)?$/, f = /((maps|www)\.)?google\.([^\/\?]+)\/?((maps\/?)?\?)(.*)/i, m = /(facebook\.com)\/([a-z0-9_-]*)\/videos\/([0-9]*)(.*)?$/i, g = (function() {
            var e4 = n3.createElement("div"), t3 = {
              WebkitTransition: "webkitTransitionEnd",
              MozTransition: "transitionend",
              OTransition: "oTransitionEnd otransitionend",
              transition: "transitionend"
            };
            for (var o3 in t3) if (void 0 !== e4.style[o3]) return t3[o3];
            return false;
          })();
          function _(e4) {
            var t3 = i2();
            return g && e4.length ? (e4.one(g, t3.resolve), setTimeout(t3.resolve, 500)) : t3.resolve(), t3.promise();
          }
          function v(e4, n4, o3) {
            if (1 === arguments.length) return t2.extend({}, e4);
            if ("string" == typeof n4) {
              if (void 0 === o3) return void 0 === e4[n4] ? null : e4[n4];
              e4[n4] = o3;
            } else t2.extend(e4, n4);
            return this;
          }
          function w(e4) {
            for (var t3, n4 = decodeURI(e4.split("#")[0]).split("&"), o3 = {}, i3 = 0, s3 = n4.length; i3 < s3; i3++)
              n4[i3] && (o3[(t3 = n4[i3].split("="))[0]] = t3[1]);
            return o3;
          }
          function y(e4, n4) {
            return e4 + (e4.indexOf("?") > -1 ? "&" : "?") + t2.param(n4);
          }
          function b(e4, t3) {
            var n4 = e4.indexOf("#");
            return -1 === n4 ? t3 : (n4 > 0 && (e4 = e4.substr(n4)), t3 + e4);
          }
          function C(e4, n4) {
            var o3 = n4.opener() && n4.opener().data("lity-desc") || "Image with no description", s3 = t2('<img src="' + e4 + '" alt="' + o3 + '"/>'), r2 = i2(), a2 = function() {
              var e5;
              r2.reject(
                (e5 = "Failed loading image", t2('<span class="lity-error"></span>').append(e5))
              );
            };
            return s3.on("load", function() {
              if (0 === this.naturalWidth) return a2();
              r2.resolve(s3);
            }).on("error", a2), r2.promise();
          }
          function x(e4) {
            return '<div class="lity-iframe-container"><iframe frameborder="0" allowfullscreen allow="autoplay; fullscreen" src="' + e4 + '"/></div>';
          }
          function D() {
            return n3.documentElement.clientHeight ? n3.documentElement.clientHeight : Math.round(o2.height());
          }
          function k(e4) {
            var t3 = E();
            t3 && (27 === e4.keyCode && t3.options("esc") && t3.close(), 9 === e4.keyCode && (function(e5, t4) {
              var o3 = t4.element().find(l), i3 = o3.index(n3.activeElement);
              e5.shiftKey && i3 <= 0 ? (o3.get(o3.length - 1).focus(), e5.preventDefault()) : e5.shiftKey || i3 !== o3.length - 1 || (o3.get(0).focus(), e5.preventDefault());
            })(e4, t3));
          }
          function $2() {
            t2.each(r, function(e4, t3) {
              t3.resize();
            });
          }
          function E() {
            return 0 === r.length ? null : r[0];
          }
          function j(e4, l2, u2, p2) {
            var h2, f2, m2, g2, w2 = this, y2 = false, b2 = false;
            l2 = t2.extend({}, d, l2), f2 = t2(l2.template), w2.element = function() {
              return f2;
            }, w2.opener = function() {
              return u2;
            }, w2.options = t2.proxy(v, w2, l2), w2.handlers = t2.proxy(v, w2, l2.handlers), w2.resize = function() {
              y2 && !b2 && m2.css("max-height", D() + "px").trigger("lity:resize", [w2]);
            }, w2.close = function() {
              if (y2 && !b2) {
                b2 = true, (l3 = w2).element().attr(a, "true"), 1 === r.length && (s2.removeClass("lity-active"), o2.off({ resize: $2, keydown: k })), ((r = t2.grep(r, function(e6) {
                  return l3 !== e6;
                })).length ? r[0].element() : t2(".lity-hidden")).removeClass("lity-hidden").each(function() {
                  var e6 = t2(this), n4 = e6.data(c);
                  n4 ? e6.attr(a, n4) : e6.removeAttr(a), e6.removeData(c);
                });
                var e5 = i2();
                if (p2 && (n3.activeElement === f2[0] || t2.contains(f2[0], n3.activeElement)))
                  try {
                    p2.focus();
                  } catch (e6) {
                  }
                return m2.trigger("lity:close", [w2]), f2.removeClass("lity-opened").addClass("lity-closed"), _(m2.add(f2)).always(function() {
                  m2.trigger("lity:remove", [w2]), f2.remove(), f2 = void 0, e5.resolve();
                }), e5.promise();
              }
              var l3;
            }, h2 = (function(e5, n4, o3, i3) {
              var s3, r2 = "inline", a2 = t2.extend({}, o3);
              return i3 && a2[i3] ? (s3 = a2[i3](e5, n4), r2 = i3) : (t2.each(["inline", "iframe"], function(e6, t3) {
                delete a2[t3], a2[t3] = o3[t3];
              }), t2.each(a2, function(t3, o4) {
                return !o4 || !(!o4.test || o4.test(e5, n4)) || (false !== (s3 = o4(e5, n4)) ? (r2 = t3, false) : void 0);
              })), { handler: r2, content: s3 || "" };
            })(e4, w2, l2.handlers, l2.handler), f2.attr(a, "false").addClass("lity-loading lity-opened lity-" + h2.handler).appendTo("body").focus().on("click", "[data-lity-close]", function(e5) {
              t2(e5.target).is("[data-lity-close]") && w2.close();
            }).trigger("lity:open", [w2]), g2 = w2, 1 === r.unshift(g2) && (s2.addClass("lity-active"), o2.on({ resize: $2, keydown: k })), t2("body > *").not(g2.element()).addClass("lity-hidden").each(function() {
              var e5 = t2(this);
              void 0 === e5.data(c) && e5.data(c, e5.attr(a) || null);
            }).attr(a, "true"), t2.when(h2.content).always(function(e5) {
              m2 = t2(e5).css("max-height", D() + "px"), f2.find(".lity-loader").each(function() {
                var e6 = t2(this);
                _(e6).always(function() {
                  e6.remove();
                });
              }), f2.removeClass("lity-loading").find(".lity-content").empty().append(m2), y2 = true, m2.trigger("lity:ready", [w2]);
            });
          }
          function A(e4, o3, i3) {
            e4.preventDefault ? (e4.preventDefault(), e4 = (i3 = t2(this)).data("lity-target") || i3.attr("href") || i3.attr("src")) : i3 = t2(i3);
            var s3 = new j(
              e4,
              t2.extend({}, i3.data("lity-options") || i3.data("lity"), o3),
              i3,
              n3.activeElement
            );
            if (!e4.preventDefault) return s3;
          }
          return C.test = function(e4) {
            return u.test(e4);
          }, A.version = "2.4.1", A.options = t2.proxy(v, A, d), A.handlers = t2.proxy(v, A, d.handlers), A.current = E, t2(n3).on("click.lity", "[data-lity]", A), A;
        })(s, e2);
      }.apply(t, o), void 0 === i || (e.exports = i);
    })("undefined" != typeof window ? window : this);
  }

  // src/js/admin/modules/spinner.js
  function module609() {
    (window.HancodeSpinner || /* @__PURE__ */ (function(e, t, n2) {
      const o = {
        init() {
          t.HancodeSpinner = o, o.spinner = n2("#hancode-admin-spinner");
        },
        show_button_spinner(e2, t2 = "right") {
          e2.prop("disabled", true);
          const i = e2.offset(), s = n2("#adminmenuwrap").width(), r = n2("#wpadminbar").height();
          let a = {};
          o.spinner.show(), a = "right" === t2 ? {
            left: i.left - s + e2.outerWidth(),
            top: i.top - r + e2.outerHeight() / 2 - o.spinner.height() / 2
          } : {
            left: i.left - s - o.spinner.outerWidth() - 20,
            top: i.top - r + e2.outerHeight() / 2 - o.spinner.height() / 2
          }, o.spinner.css(a);
        },
        hide_button_spinner(e2) {
          e2.prop("disabled", false), o.spinner.hide();
        }
      };
      return o;
    })(document, window, jQuery)).init();
  }

  // src/js/admin/modules/inputs.js
  function module615() {
    (window.HancodeInputs || /* @__PURE__ */ (function(e, t, n2) {
      const o = {
        init() {
          n2(o.ready);
        },
        ready() {
          o.initFileUploads(), o.initCheckboxMultiselectColumns();
        },
        initFileUploads() {
          n2(".hancode-file-upload").each(function() {
            const e2 = n2(this).find("input[type=file]"), t2 = n2(this).find("label"), o2 = t2.html();
            e2.on("change", function(e3) {
              let n3 = "";
              this.files && this.files.length > 1 ? n3 = (this.getAttribute("data-multiple-caption") || "").replace("{count}", this.files.length) : e3.target.value && (n3 = e3.target.value.split("\\").pop()), n3 ? t2.find(".hancode-file-field").html(n3) : t2.html(o2);
            }), e2.on("focus", function() {
              e2.addClass("has-focus");
            }).on("blur", function() {
              e2.removeClass("has-focus");
            });
          });
        },
        initCheckboxMultiselectColumns() {
          n2(e).on(
            "change",
            ".hancode-checkbox-multiselect-columns input",
            function() {
              var e2 = n2(this), t2 = e2.parent(), o2 = e2.closest(".hancode-checkbox-multiselect-columns"), i = t2.text(), s = "check-item-" + e2.val(), r = o2.find("#" + s);
              e2.prop("checked") ? (e2.parent().addClass("checked"), r.length || o2.find(".second-column ul").append('<li id="' + s + '">' + i + "</li>")) : (e2.parent().removeClass("checked"), o2.find("#" + s).remove());
            }
          ), n2(e).on(
            "click",
            ".hancode-checkbox-multiselect-columns .all",
            function(e2) {
              e2.preventDefault(), n2(this).closest(".hancode-checkbox-multiselect-columns").find("input[type=checkbox]").prop("checked", true).trigger("change");
            }
          );
        }
      };
      return o;
    })(document, window, jQuery)).init();
  }

  // src/js/admin/modules/vendor/select2.js
  function module632(e, t, n2) {
    var o, i, s;
    i = [n2(428)], o = function(e2) {
      var t2 = (function() {
        if (e2 && e2.fn && e2.fn.select2 && e2.fn.select2.amd)
          var t3 = e2.fn.select2.amd;
        var n4, o2, i2;
        return t3 && t3.requirejs || (t3 ? o2 = t3 : t3 = {}, (function(e3) {
          var t4, s2, r, a, c = {}, l = {}, d = {}, u = {}, p = Object.prototype.hasOwnProperty, h = [].slice, f = /\.js$/;
          function m(e4, t5) {
            return p.call(e4, t5);
          }
          function g(e4, t5) {
            var n5, o3, i3, s3, r2, a2, c2, l2, u2, p2, h2, m2 = t5 && t5.split("/"), g2 = d.map, _2 = g2 && g2["*"] || {};
            if (e4) {
              for (r2 = (e4 = e4.split("/")).length - 1, d.nodeIdCompat && f.test(e4[r2]) && (e4[r2] = e4[r2].replace(f, "")), "." === e4[0].charAt(0) && m2 && (e4 = m2.slice(0, m2.length - 1).concat(e4)), u2 = 0; u2 < e4.length; u2++)
                if ("." === (h2 = e4[u2])) e4.splice(u2, 1), u2 -= 1;
                else if (".." === h2) {
                  if (0 === u2 || 1 === u2 && ".." === e4[2] || ".." === e4[u2 - 1])
                    continue;
                  u2 > 0 && (e4.splice(u2 - 1, 2), u2 -= 2);
                }
              e4 = e4.join("/");
            }
            if ((m2 || _2) && g2) {
              for (u2 = (n5 = e4.split("/")).length; u2 > 0; u2 -= 1) {
                if (o3 = n5.slice(0, u2).join("/"), m2) {
                  for (p2 = m2.length; p2 > 0; p2 -= 1)
                    if ((i3 = g2[m2.slice(0, p2).join("/")]) && (i3 = i3[o3])) {
                      s3 = i3, a2 = u2;
                      break;
                    }
                }
                if (s3) break;
                !c2 && _2 && _2[o3] && (c2 = _2[o3], l2 = u2);
              }
              !s3 && c2 && (s3 = c2, a2 = l2), s3 && (n5.splice(0, a2, s3), e4 = n5.join("/"));
            }
            return e4;
          }
          function _(t5, n5) {
            return function() {
              var o3 = h.call(arguments, 0);
              return "string" != typeof o3[0] && 1 === o3.length && o3.push(null), s2.apply(e3, o3.concat([t5, n5]));
            };
          }
          function v(e4) {
            return function(t5) {
              c[e4] = t5;
            };
          }
          function w(n5) {
            if (m(l, n5)) {
              var o3 = l[n5];
              delete l[n5], u[n5] = true, t4.apply(e3, o3);
            }
            if (!m(c, n5) && !m(u, n5)) throw new Error("No " + n5);
            return c[n5];
          }
          function y(e4) {
            var t5, n5 = e4 ? e4.indexOf("!") : -1;
            return n5 > -1 && (t5 = e4.substring(0, n5), e4 = e4.substring(n5 + 1, e4.length)), [t5, e4];
          }
          function b(e4) {
            return e4 ? y(e4) : [];
          }
          function C(e4) {
            return function() {
              return d && d.config && d.config[e4] || {};
            };
          }
          r = function(e4, t5) {
            var n5, o3, i3 = y(e4), s3 = i3[0], r2 = t5[1];
            return e4 = i3[1], s3 && (n5 = w(s3 = g(s3, r2))), s3 ? e4 = n5 && n5.normalize ? n5.normalize(
              e4,
              (o3 = r2, function(e5) {
                return g(e5, o3);
              })
            ) : g(e4, r2) : (s3 = (i3 = y(e4 = g(e4, r2)))[0], e4 = i3[1], s3 && (n5 = w(s3))), { f: s3 ? s3 + "!" + e4 : e4, n: e4, pr: s3, p: n5 };
          }, a = {
            require: function(e4) {
              return _(e4);
            },
            exports: function(e4) {
              var t5 = c[e4];
              return void 0 !== t5 ? t5 : c[e4] = {};
            },
            module: function(e4) {
              return { id: e4, uri: "", exports: c[e4], config: C(e4) };
            }
          }, t4 = function(t5, n5, o3, i3) {
            var s3, d2, p2, h2, f2, g2, y2, C2 = [], x = typeof o3;
            if (g2 = b(i3 = i3 || t5), "undefined" === x || "function" === x) {
              for (n5 = !n5.length && o3.length ? ["require", "exports", "module"] : n5, f2 = 0; f2 < n5.length; f2 += 1)
                if ("require" === (d2 = (h2 = r(n5[f2], g2)).f))
                  C2[f2] = a.require(t5);
                else if ("exports" === d2)
                  C2[f2] = a.exports(t5), y2 = true;
                else if ("module" === d2) s3 = C2[f2] = a.module(t5);
                else if (m(c, d2) || m(l, d2) || m(u, d2)) C2[f2] = w(d2);
                else {
                  if (!h2.p) throw new Error(t5 + " missing " + d2);
                  h2.p.load(h2.n, _(i3, true), v(d2), {}), C2[f2] = c[d2];
                }
              p2 = o3 ? o3.apply(c[t5], C2) : void 0, t5 && (s3 && s3.exports !== e3 && s3.exports !== c[t5] ? c[t5] = s3.exports : p2 === e3 && y2 || (c[t5] = p2));
            } else t5 && (c[t5] = o3);
          }, n4 = o2 = s2 = function(n5, o3, i3, c2, l2) {
            if ("string" == typeof n5)
              return a[n5] ? a[n5](o3) : w(r(n5, b(o3)).f);
            if (!n5.splice) {
              if ((d = n5).deps && s2(d.deps, d.callback), !o3)
                return;
              o3.splice ? (n5 = o3, o3 = i3, i3 = null) : n5 = e3;
            }
            return o3 = o3 || function() {
            }, "function" == typeof i3 && (i3 = c2, c2 = l2), c2 ? t4(e3, n5, o3, i3) : setTimeout(function() {
              t4(e3, n5, o3, i3);
            }, 4), s2;
          }, s2.config = function(e4) {
            return s2(e4);
          }, n4._defined = c, (i2 = function(e4, t5, n5) {
            if ("string" != typeof e4)
              throw new Error(
                "See almond README: incorrect module build, no module name"
              );
            t5.splice || (n5 = t5, t5 = []), m(c, e4) || m(l, e4) || (l[e4] = [e4, t5, n5]);
          }).amd = { jQuery: true };
        })(), t3.requirejs = n4, t3.require = o2, t3.define = i2), t3.define("almond", function() {
        }), t3.define("jquery", [], function() {
          var t4 = e2 || $;
          return null == t4 && console && console.error && console.error(
            "Select2: An instance of jQuery or a jQuery-compatible library was not found. Make sure that you are including jQuery before Select2 on your web page."
          ), t4;
        }), t3.define("select2/utils", ["jquery"], function(e3) {
          var t4 = {};
          function n5(e4) {
            var t5 = e4.prototype, n6 = [];
            for (var o4 in t5)
              "function" == typeof t5[o4] && "constructor" !== o4 && n6.push(o4);
            return n6;
          }
          t4.Extend = function(e4, t5) {
            var n6 = {}.hasOwnProperty;
            function o4() {
              this.constructor = e4;
            }
            for (var i3 in t5) n6.call(t5, i3) && (e4[i3] = t5[i3]);
            return o4.prototype = t5.prototype, e4.prototype = new o4(), e4.__super__ = t5.prototype, e4;
          }, t4.Decorate = function(e4, t5) {
            var o4 = n5(t5), i3 = n5(e4);
            function s2() {
              var n6 = Array.prototype.unshift, o5 = t5.prototype.constructor.length, i4 = e4.prototype.constructor;
              o5 > 0 && (n6.call(arguments, e4.prototype.constructor), i4 = t5.prototype.constructor), i4.apply(this, arguments);
            }
            t5.displayName = e4.displayName, s2.prototype = new (function() {
              this.constructor = s2;
            })();
            for (var r = 0; r < i3.length; r++) {
              var a = i3[r];
              s2.prototype[a] = e4.prototype[a];
            }
            for (var c = function(e5) {
              var n6 = function() {
              };
              e5 in s2.prototype && (n6 = s2.prototype[e5]);
              var o5 = t5.prototype[e5];
              return function() {
                return Array.prototype.unshift.call(arguments, n6), o5.apply(this, arguments);
              };
            }, l = 0; l < o4.length; l++) {
              var d = o4[l];
              s2.prototype[d] = c(d);
            }
            return s2;
          };
          var o3 = function() {
            this.listeners = {};
          };
          return o3.prototype.on = function(e4, t5) {
            this.listeners = this.listeners || {}, e4 in this.listeners ? this.listeners[e4].push(t5) : this.listeners[e4] = [t5];
          }, o3.prototype.trigger = function(e4) {
            var t5 = Array.prototype.slice, n6 = t5.call(arguments, 1);
            this.listeners = this.listeners || {}, null == n6 && (n6 = []), 0 === n6.length && n6.push({}), n6[0]._type = e4, e4 in this.listeners && this.invoke(this.listeners[e4], t5.call(arguments, 1)), "*" in this.listeners && this.invoke(this.listeners["*"], arguments);
          }, o3.prototype.invoke = function(e4, t5) {
            for (var n6 = 0, o4 = e4.length; n6 < o4; n6++) e4[n6].apply(this, t5);
          }, t4.Observable = o3, t4.generateChars = function(e4) {
            for (var t5 = "", n6 = 0; n6 < e4; n6++)
              t5 += Math.floor(36 * Math.random()).toString(36);
            return t5;
          }, t4.bind = function(e4, t5) {
            return function() {
              e4.apply(t5, arguments);
            };
          }, t4._convertData = function(e4) {
            for (var t5 in e4) {
              var n6 = t5.split("-"), o4 = e4;
              if (1 !== n6.length) {
                for (var i3 = 0; i3 < n6.length; i3++) {
                  var s2 = n6[i3];
                  (s2 = s2.substring(0, 1).toLowerCase() + s2.substring(1)) in o4 || (o4[s2] = {}), i3 == n6.length - 1 && (o4[s2] = e4[t5]), o4 = o4[s2];
                }
                delete e4[t5];
              }
            }
            return e4;
          }, t4.hasScroll = function(t5, n6) {
            var o4 = e3(n6), i3 = n6.style.overflowX, s2 = n6.style.overflowY;
            return (i3 !== s2 || "hidden" !== s2 && "visible" !== s2) && ("scroll" === i3 || "scroll" === s2 || o4.innerHeight() < n6.scrollHeight || o4.innerWidth() < n6.scrollWidth);
          }, t4.escapeMarkup = function(e4) {
            var t5 = {
              "\\": "&#92;",
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
              "/": "&#47;"
            };
            return "string" != typeof e4 ? e4 : String(e4).replace(/[&<>"'\/\\]/g, function(e5) {
              return t5[e5];
            });
          }, t4.appendMany = function(t5, n6) {
            if ("1.7" === e3.fn.jquery.substr(0, 3)) {
              var o4 = e3();
              e3.map(n6, function(e4) {
                o4 = o4.add(e4);
              }), n6 = o4;
            }
            t5.append(n6);
          }, t4.isTouchscreen = function() {
            return void 0 === t4._isTouchscreenCache && (t4._isTouchscreenCache = "ontouchstart" in document.documentElement), t4._isTouchscreenCache;
          }, t4;
        }), t3.define("select2/results", ["jquery", "./utils"], function(e3, t4) {
          function n5(e4, t5, o3) {
            this.$element = e4, this.data = o3, this.options = t5, n5.__super__.constructor.call(this);
          }
          return t4.Extend(n5, t4.Observable), n5.prototype.render = function() {
            var t5 = e3(
              '<ul class="select2-results__options" role="listbox" tabindex="-1"></ul>'
            );
            return this.options.get("multiple") && t5.attr("aria-multiselectable", "true"), this.$results = t5, t5;
          }, n5.prototype.clear = function() {
            this.$results.empty();
          }, n5.prototype.displayMessage = function(t5) {
            var n6 = this.options.get("escapeMarkup");
            this.clear(), this.hideLoading();
            var o3 = e3(
              '<li role="alert" aria-live="assertive" class="select2-results__option"></li>'
            ), i3 = this.options.get("translations").get(t5.message);
            o3.append(n6(i3(t5.args))), o3[0].className += " select2-results__message", this.$results.append(o3);
          }, n5.prototype.hideMessages = function() {
            this.$results.find(".select2-results__message").remove();
          }, n5.prototype.append = function(e4) {
            this.hideLoading();
            var t5 = [];
            if (null != e4.results && 0 !== e4.results.length) {
              e4.results = this.sort(e4.results);
              for (var n6 = 0; n6 < e4.results.length; n6++) {
                var o3 = e4.results[n6], i3 = this.option(o3);
                t5.push(i3);
              }
              this.$results.append(t5);
            } else
              0 === this.$results.children().length && this.trigger("results:message", { message: "noResults" });
          }, n5.prototype.position = function(e4, t5) {
            t5.find(".select2-results").append(e4);
          }, n5.prototype.sort = function(e4) {
            return this.options.get("sorter")(e4);
          }, n5.prototype.highlightFirstItem = function() {
            var e4 = this.$results.find(
              ".select2-results__option[data-selected]"
            ), t5 = e4.filter("[data-selected=true]");
            t5.length > 0 ? t5.first().trigger("mouseenter") : e4.first().trigger("mouseenter"), this.ensureHighlightVisible();
          }, n5.prototype.setClasses = function() {
            var t5 = this;
            this.data.current(function(n6) {
              var o3 = e3.map(n6, function(e4) {
                return e4.id.toString();
              });
              t5.$results.find(".select2-results__option[data-selected]").each(function() {
                var t6 = e3(this), n7 = e3.data(this, "data"), i3 = "" + n7.id;
                null != n7.element && n7.element.selected || null == n7.element && e3.inArray(i3, o3) > -1 ? t6.attr("data-selected", "true") : t6.attr("data-selected", "false");
              });
            });
          }, n5.prototype.showLoading = function(e4) {
            this.hideLoading();
            var t5 = {
              disabled: true,
              loading: true,
              text: this.options.get("translations").get("searching")(
                e4
              )
            }, n6 = this.option(t5);
            n6.className += " loading-results", this.$results.prepend(n6);
          }, n5.prototype.hideLoading = function() {
            this.$results.find(".loading-results").remove();
          }, n5.prototype.option = function(t5) {
            var n6 = document.createElement("li");
            n6.className = "select2-results__option";
            var o3 = {
              role: "option",
              "data-selected": "false",
              tabindex: -1
            };
            for (var i3 in t5.disabled && (delete o3["data-selected"], o3["aria-disabled"] = "true"), null == t5.id && delete o3["data-selected"], null != t5._resultId && (n6.id = t5._resultId), t5.title && (n6.title = t5.title), t5.children && (o3["aria-label"] = t5.text, delete o3["data-selected"]), o3) {
              var s2 = o3[i3];
              n6.setAttribute(i3, s2);
            }
            if (t5.children) {
              var r = e3(n6), a = document.createElement("strong");
              a.className = "select2-results__group";
              var c = e3(a);
              this.template(t5, a), c.attr("role", "presentation");
              for (var l = [], d = 0; d < t5.children.length; d++) {
                var u = t5.children[d], p = this.option(u);
                l.push(p);
              }
              var h = e3("<ul></ul>", {
                class: "select2-results__options select2-results__options--nested",
                role: "listbox"
              });
              h.append(l), r.attr("role", "list"), r.append(a), r.append(h);
            } else this.template(t5, n6);
            return e3.data(n6, "data", t5), n6;
          }, n5.prototype.bind = function(t5, n6) {
            var o3 = this, i3 = t5.id + "-results";
            this.$results.attr("id", i3), t5.on("results:all", function(e4) {
              o3.clear(), o3.append(e4.data), t5.isOpen() && (o3.setClasses(), o3.highlightFirstItem());
            }), t5.on("results:append", function(e4) {
              o3.append(e4.data), t5.isOpen() && o3.setClasses();
            }), t5.on("query", function(e4) {
              o3.hideMessages(), o3.showLoading(e4);
            }), t5.on("select", function() {
              t5.isOpen() && (o3.setClasses(), o3.highlightFirstItem());
            }), t5.on("unselect", function() {
              t5.isOpen() && (o3.setClasses(), o3.highlightFirstItem());
            }), t5.on("open", function() {
              o3.$results.attr("aria-expanded", "true"), o3.$results.attr("aria-hidden", "false"), o3.setClasses(), o3.ensureHighlightVisible();
            }), t5.on("close", function() {
              o3.$results.attr("aria-expanded", "false"), o3.$results.attr("aria-hidden", "true"), o3.$results.removeAttr("aria-activedescendant");
            }), t5.on("results:toggle", function() {
              var e4 = o3.getHighlightedResults();
              0 !== e4.length && e4.trigger("mouseup");
            }), t5.on("results:select", function() {
              var e4 = o3.getHighlightedResults();
              if (0 !== e4.length) {
                var t6 = e4.data("data");
                "true" == e4.attr("data-selected") ? o3.trigger("close", {}) : o3.trigger("select", { data: t6 });
              }
            }), t5.on("results:previous", function() {
              var e4 = o3.getHighlightedResults(), t6 = o3.$results.find("[data-selected]"), n7 = t6.index(e4);
              if (0 !== n7) {
                var i4 = n7 - 1;
                0 === e4.length && (i4 = 0);
                var s2 = t6.eq(i4);
                s2.trigger("mouseenter");
                var r = o3.$results.offset().top, a = s2.offset().top, c = o3.$results.scrollTop() + (a - r);
                0 === i4 ? o3.$results.scrollTop(0) : a - r < 0 && o3.$results.scrollTop(c);
              }
            }), t5.on("results:next", function() {
              var e4 = o3.getHighlightedResults(), t6 = o3.$results.find("[data-selected]"), n7 = t6.index(e4) + 1;
              if (!(n7 >= t6.length)) {
                var i4 = t6.eq(n7);
                i4.trigger("mouseenter");
                var s2 = o3.$results.offset().top + o3.$results.outerHeight(false), r = i4.offset().top + i4.outerHeight(false), a = o3.$results.scrollTop() + r - s2;
                0 === n7 ? o3.$results.scrollTop(0) : r > s2 && o3.$results.scrollTop(a);
              }
            }), t5.on("results:focus", function(e4) {
              e4.element.addClass("select2-results__option--highlighted").attr("aria-selected", "true"), o3.$results.attr(
                "aria-activedescendant",
                e4.element.attr("id")
              );
            }), t5.on("results:message", function(e4) {
              o3.displayMessage(e4);
            }), e3.fn.mousewheel && this.$results.on("mousewheel", function(e4) {
              var t6 = o3.$results.scrollTop(), n7 = o3.$results.get(0).scrollHeight - t6 + e4.deltaY, i4 = e4.deltaY > 0 && t6 - e4.deltaY <= 0, s2 = e4.deltaY < 0 && n7 <= o3.$results.height();
              i4 ? (o3.$results.scrollTop(0), e4.preventDefault(), e4.stopPropagation()) : s2 && (o3.$results.scrollTop(
                o3.$results.get(0).scrollHeight - o3.$results.height()
              ), e4.preventDefault(), e4.stopPropagation());
            }), this.$results.on(
              "mouseup",
              ".select2-results__option[data-selected]",
              function(t6) {
                var n7 = e3(this), i4 = n7.data("data");
                "true" !== n7.attr("data-selected") ? o3.trigger("select", { originalEvent: t6, data: i4 }) : o3.options.get("multiple") ? o3.trigger("unselect", {
                  originalEvent: t6,
                  data: i4
                }) : o3.trigger("close", {});
              }
            ), this.$results.on(
              "mouseenter",
              ".select2-results__option[data-selected]",
              function(t6) {
                var n7 = e3(this).data("data");
                o3.getHighlightedResults().removeClass("select2-results__option--highlighted").attr("aria-selected", "false"), o3.trigger("results:focus", {
                  data: n7,
                  element: e3(this)
                });
              }
            );
          }, n5.prototype.getHighlightedResults = function() {
            return this.$results.find(
              ".select2-results__option--highlighted"
            );
          }, n5.prototype.destroy = function() {
            this.$results.remove();
          }, n5.prototype.ensureHighlightVisible = function() {
            var e4 = this.getHighlightedResults();
            if (0 !== e4.length) {
              var t5 = this.$results.find("[data-selected]").index(e4), n6 = this.$results.offset().top, o3 = e4.offset().top, i3 = this.$results.scrollTop() + (o3 - n6), s2 = o3 - n6;
              i3 -= 2 * e4.outerHeight(false), t5 <= 2 ? this.$results.scrollTop(0) : (s2 > this.$results.outerHeight() || s2 < 0) && this.$results.scrollTop(i3);
            }
          }, n5.prototype.template = function(t5, n6) {
            var o3 = this.options.get("templateResult"), i3 = this.options.get("escapeMarkup"), s2 = o3(t5, n6);
            null == s2 ? n6.style.display = "none" : "string" == typeof s2 ? n6.innerHTML = i3(s2) : e3(n6).append(s2);
          }, n5;
        }), t3.define("select2/keys", [], function() {
          return {
            BACKSPACE: 8,
            TAB: 9,
            ENTER: 13,
            SHIFT: 16,
            CTRL: 17,
            ALT: 18,
            ESC: 27,
            SPACE: 32,
            PAGE_UP: 33,
            PAGE_DOWN: 34,
            END: 35,
            HOME: 36,
            LEFT: 37,
            UP: 38,
            RIGHT: 39,
            DOWN: 40,
            DELETE: 46
          };
        }), t3.define(
          "select2/selection/base",
          ["jquery", "../utils", "../keys"],
          function(e3, t4, n5) {
            function o3(e4, t5) {
              this.$element = e4, this.options = t5, o3.__super__.constructor.call(this);
            }
            return t4.Extend(o3, t4.Observable), o3.prototype.render = function() {
              var t5 = e3(
                '<span class="select2-selection"  aria-haspopup="true" aria-expanded="false"></span>'
              );
              return this._tabindex = 0, null != this.$element.data("old-tabindex") ? this._tabindex = this.$element.data("old-tabindex") : null != this.$element.attr("tabindex") && (this._tabindex = this.$element.attr("tabindex")), t5.attr("title", this.$element.attr("title")), t5.attr("tabindex", this._tabindex), this.$selection = t5, t5;
            }, o3.prototype.bind = function(e4, t5) {
              var o4 = this, i3 = (e4.id, e4.id + "-results");
              this.options.get("minimumResultsForSearch"), this.container = e4, this.$selection.on("focus", function(e5) {
                o4.trigger("focus", e5);
              }), this.$selection.on("blur", function(e5) {
                o4._handleBlur(e5);
              }), this.$selection.on("keydown", function(e5) {
                o4.trigger("keypress", e5), e5.which === n5.SPACE && e5.preventDefault();
              }), e4.on("results:focus", function(e5) {
                o4.$selection.attr(
                  "aria-activedescendant",
                  e5.data._resultId
                );
              }), e4.on("selection:update", function(e5) {
                o4.update(e5.data);
              }), e4.on("open", function() {
                o4.$selection.attr("aria-expanded", "true"), o4.$selection.attr("aria-owns", i3), o4._attachCloseHandler(e4);
              }), e4.on("close", function() {
                o4.$selection.attr("aria-expanded", "false"), o4.$selection.removeAttr("aria-activedescendant"), o4.$selection.removeAttr("aria-owns"), window.setTimeout(function() {
                  o4.$selection.focus();
                }, 1), o4._detachCloseHandler(e4);
              }), e4.on("enable", function() {
                o4.$selection.attr("tabindex", o4._tabindex);
              }), e4.on("disable", function() {
                o4.$selection.attr("tabindex", "-1");
              });
            }, o3.prototype._handleBlur = function(t5) {
              var n6 = this;
              window.setTimeout(function() {
                document.activeElement == n6.$selection[0] || e3.contains(n6.$selection[0], document.activeElement) || n6.trigger("blur", t5);
              }, 1);
            }, o3.prototype._attachCloseHandler = function(t5) {
              e3(document.body).on(
                "mousedown.select2." + t5.id,
                function(t6) {
                  var n6 = e3(t6.target), o4 = n6.closest(".select2");
                  e3(".select2.select2-container--open").each(function() {
                    var t7 = e3(this);
                    this != o4[0] && (t7.data("element").select2("close"), setTimeout(function() {
                      t7.find("*:focus").blur(), n6.focus();
                    }, 1));
                  });
                }
              );
            }, o3.prototype._detachCloseHandler = function(t5) {
              e3(document.body).off("mousedown.select2." + t5.id);
            }, o3.prototype.position = function(e4, t5) {
              t5.find(".selection").append(e4);
            }, o3.prototype.destroy = function() {
              this._detachCloseHandler(this.container);
            }, o3.prototype.update = function(e4) {
              throw new Error(
                "The `update` method must be defined in child classes."
              );
            }, o3;
          }
        ), t3.define(
          "select2/selection/single",
          ["jquery", "./base", "../utils", "../keys"],
          function(e3, t4, n5, o3) {
            function i3() {
              i3.__super__.constructor.apply(this, arguments);
            }
            return n5.Extend(i3, t4), i3.prototype.render = function() {
              var e4 = i3.__super__.render.call(this);
              return e4.addClass("select2-selection--single"), e4.html(
                '<span class="select2-selection__rendered"></span><span class="select2-selection__arrow" role="presentation"><b role="presentation"></b></span>'
              ), e4;
            }, i3.prototype.bind = function(e4, t5) {
              var n6 = this;
              i3.__super__.bind.apply(this, arguments);
              var o4 = e4.id + "-container";
              this.$selection.find(".select2-selection__rendered").attr("id", o4).attr("role", "textbox").attr("aria-readonly", "true"), this.$selection.attr("aria-labelledby", o4), this.$selection.attr("role", "combobox"), this.$selection.on("mousedown", function(e5) {
                1 === e5.which && n6.trigger("toggle", { originalEvent: e5 });
              }), this.$selection.on("focus", function(e5) {
              }), this.$selection.on("keydown", function(t6) {
                !e4.isOpen() && t6.which >= 48 && t6.which <= 90 && e4.open();
              }), this.$selection.on("blur", function(e5) {
              }), e4.on("focus", function(t6) {
                e4.isOpen() || n6.$selection.focus();
              }), e4.on("selection:update", function(e5) {
                n6.update(e5.data);
              });
            }, i3.prototype.clear = function() {
              this.$selection.find(".select2-selection__rendered").empty();
            }, i3.prototype.display = function(e4, t5) {
              var n6 = this.options.get("templateSelection");
              return this.options.get("escapeMarkup")(n6(e4, t5));
            }, i3.prototype.selectionContainer = function() {
              return e3("<span></span>");
            }, i3.prototype.update = function(e4) {
              if (0 !== e4.length) {
                var t5 = e4[0], n6 = this.$selection.find(
                  ".select2-selection__rendered"
                ), o4 = this.display(t5, n6);
                n6.empty().append(o4), n6.prop("title", t5.title || t5.text);
              } else this.clear();
            }, i3;
          }
        ), t3.define(
          "select2/selection/multiple",
          ["jquery", "./base", "../utils"],
          function(e3, t4, n5) {
            function o3(e4, t5) {
              o3.__super__.constructor.apply(this, arguments);
            }
            return n5.Extend(o3, t4), o3.prototype.render = function() {
              var e4 = o3.__super__.render.call(this);
              return e4.addClass("select2-selection--multiple"), e4.html(
                '<ul class="select2-selection__rendered" aria-live="polite" aria-relevant="additions removals" aria-atomic="true"></ul>'
              ), e4;
            }, o3.prototype.bind = function(t5, n6) {
              var i3 = this;
              o3.__super__.bind.apply(this, arguments), this.$selection.on("click", function(e4) {
                i3.trigger("toggle", { originalEvent: e4 });
              }), this.$selection.on(
                "click",
                ".select2-selection__choice__remove",
                function(t6) {
                  if (!i3.options.get("disabled")) {
                    var n7 = e3(this).parent().data("data");
                    i3.trigger("unselect", {
                      originalEvent: t6,
                      data: n7
                    });
                  }
                }
              ), this.$selection.on("keydown", function(e4) {
                !t5.isOpen() && e4.which >= 48 && e4.which <= 90 && t5.open();
              }), t5.on("focus", function() {
                i3.focusOnSearch();
              });
            }, o3.prototype.clear = function() {
              this.$selection.find(".select2-selection__rendered").empty();
            }, o3.prototype.display = function(e4, t5) {
              var n6 = this.options.get("templateSelection");
              return this.options.get("escapeMarkup")(n6(e4, t5));
            }, o3.prototype.selectionContainer = function() {
              return e3(
                '<li class="select2-selection__choice"><span class="select2-selection__choice__remove" role="presentation" aria-hidden="true">&times;</span></li>'
              );
            }, o3.prototype.focusOnSearch = function() {
              var e4 = this;
              void 0 !== e4.$search && setTimeout(function() {
                e4._keyUpPrevented = true, e4.$search.focus();
              }, 1);
            }, o3.prototype.update = function(e4) {
              if (this.clear(), 0 !== e4.length) {
                for (var t5 = [], o4 = 0; o4 < e4.length; o4++) {
                  var i3 = e4[o4], s2 = this.selectionContainer(), r = this.display(i3, s2);
                  "string" == typeof r && (r = r.trim()), s2.append(r), s2.prop("title", i3.title || i3.text), s2.data("data", i3), t5.push(s2);
                }
                var a = this.$selection.find(
                  ".select2-selection__rendered"
                );
                n5.appendMany(a, t5);
              }
            }, o3;
          }
        ), t3.define(
          "select2/selection/placeholder",
          ["../utils"],
          function(e3) {
            function t4(e4, t5, n5) {
              this.placeholder = this.normalizePlaceholder(
                n5.get("placeholder")
              ), e4.call(this, t5, n5);
            }
            return t4.prototype.normalizePlaceholder = function(e4, t5) {
              return "string" == typeof t5 && (t5 = { id: "", text: t5 }), t5;
            }, t4.prototype.createPlaceholder = function(e4, t5) {
              var n5 = this.selectionContainer();
              return n5.html(this.display(t5)), n5.addClass("select2-selection__placeholder").removeClass("select2-selection__choice"), n5;
            }, t4.prototype.update = function(e4, t5) {
              var n5 = 1 == t5.length && t5[0].id != this.placeholder.id;
              if (t5.length > 1 || n5) return e4.call(this, t5);
              this.clear();
              var o3 = this.createPlaceholder(this.placeholder);
              this.$selection.find(".select2-selection__rendered").append(o3);
            }, t4;
          }
        ), t3.define(
          "select2/selection/allowClear",
          ["jquery", "../keys"],
          function(e3, t4) {
            function n5() {
            }
            return n5.prototype.bind = function(e4, t5, n6) {
              var o3 = this;
              e4.call(this, t5, n6), null == this.placeholder && this.options.get("debug") && window.console && console.error && console.error(
                "Select2: The `allowClear` option should be used in combination with the `placeholder` option."
              ), this.$selection.on(
                "mousedown",
                ".select2-selection__clear",
                function(e5) {
                  o3._handleClear(e5);
                }
              ), t5.on("keypress", function(e5) {
                o3._handleKeyboardClear(e5, t5);
              });
            }, n5.prototype._handleClear = function(e4, t5) {
              if (!this.options.get("disabled")) {
                var n6 = this.$selection.find(".select2-selection__clear");
                if (0 !== n6.length) {
                  t5.stopPropagation();
                  for (var o3 = n6.data("data"), i3 = 0; i3 < o3.length; i3++) {
                    var s2 = { data: o3[i3] };
                    if (this.trigger("unselect", s2), s2.prevented)
                      return;
                  }
                  this.$element.val(this.placeholder.id).trigger("change"), this.trigger("toggle", {});
                }
              }
            }, n5.prototype._handleKeyboardClear = function(e4, n6, o3) {
              o3.isOpen() || n6.which != t4.DELETE && n6.which != t4.BACKSPACE || this._handleClear(n6);
            }, n5.prototype.update = function(t5, n6) {
              if (t5.call(this, n6), !(this.$selection.find(".select2-selection__placeholder").length > 0 || 0 === n6.length)) {
                var o3 = e3(
                  '<span class="select2-selection__clear">&times;</span>'
                );
                o3.data("data", n6), this.$selection.find(".select2-selection__rendered").prepend(o3);
              }
            }, n5;
          }
        ), t3.define(
          "select2/selection/search",
          ["jquery", "../utils", "../keys"],
          function(e3, t4, n5) {
            function o3(e4, t5, n6) {
              e4.call(this, t5, n6);
            }
            return o3.prototype.render = function(t5) {
              var n6 = e3(
                '<li class="select2-search select2-search--inline"><input class="select2-search__field" type="text" tabindex="-1" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" role="textbox" aria-autocomplete="list" /></li>'
              );
              this.$searchContainer = n6, this.$search = n6.find("input");
              var o4 = t5.call(this);
              return this._transferTabIndex(), o4;
            }, o3.prototype.bind = function(e4, t5, o4) {
              var i3 = this, s2 = t5.id + "-results";
              e4.call(this, t5, o4), t5.on("open", function() {
                i3.$search.attr("aria-owns", s2), i3.$search.trigger("focus");
              }), t5.on("close", function() {
                i3.$search.val(""), i3.$search.removeAttr("aria-activedescendant"), i3.$search.removeAttr("aria-owns"), i3.$search.trigger("focus");
              }), t5.on("enable", function() {
                i3.$search.prop("disabled", false), i3._transferTabIndex();
              }), t5.on("disable", function() {
                i3.$search.prop("disabled", true);
              }), t5.on("focus", function(e5) {
                i3.$search.trigger("focus");
              }), t5.on("results:focus", function(e5) {
                i3.$search.attr(
                  "aria-activedescendant",
                  e5.data._resultId
                );
              }), this.$selection.on(
                "focusin",
                ".select2-search--inline",
                function(e5) {
                  i3.trigger("focus", e5);
                }
              ), this.$selection.on(
                "focusout",
                ".select2-search--inline",
                function(e5) {
                  i3._handleBlur(e5);
                }
              ), this.$selection.on(
                "keydown",
                ".select2-search--inline",
                function(e5) {
                  if (e5.stopPropagation(), i3.trigger("keypress", e5), i3._keyUpPrevented = e5.isDefaultPrevented(), e5.which === n5.BACKSPACE && "" === i3.$search.val()) {
                    var o5 = i3.$searchContainer.prev(
                      ".select2-selection__choice"
                    );
                    if (o5.length > 0) {
                      var s3 = o5.data("data");
                      i3.searchRemoveChoice(s3), e5.preventDefault();
                    }
                  } else
                    e5.which === n5.ENTER && (t5.open(), e5.preventDefault());
                }
              );
              var r = document.documentMode, a = r && r <= 11;
              this.$selection.on(
                "input.searchcheck",
                ".select2-search--inline",
                function(e5) {
                  a ? i3.$selection.off("input.search input.searchcheck") : i3.$selection.off("keyup.search");
                }
              ), this.$selection.on(
                "keyup.search input.search",
                ".select2-search--inline",
                function(e5) {
                  if (a && "input" === e5.type)
                    i3.$selection.off("input.search input.searchcheck");
                  else {
                    var t6 = e5.which;
                    t6 != n5.SHIFT && t6 != n5.CTRL && t6 != n5.ALT && t6 != n5.TAB && i3.handleSearch(e5);
                  }
                }
              );
            }, o3.prototype._transferTabIndex = function(e4) {
              this.$search.attr(
                "tabindex",
                this.$selection.attr("tabindex")
              ), this.$selection.attr("tabindex", "-1");
            }, o3.prototype.createPlaceholder = function(e4, t5) {
              this.$search.attr("placeholder", t5.text);
            }, o3.prototype.update = function(e4, t5) {
              var n6 = this.$search[0] == document.activeElement;
              this.$search.attr("placeholder", ""), e4.call(this, t5), this.$selection.find(".select2-selection__rendered").append(this.$searchContainer), this.resizeSearch(), n6 && this.$search.focus();
            }, o3.prototype.handleSearch = function() {
              if (this.resizeSearch(), !this._keyUpPrevented) {
                var e4 = this.$search.val();
                this.trigger("query", { term: e4 });
              }
              this._keyUpPrevented = false;
            }, o3.prototype.searchRemoveChoice = function(e4, t5) {
              this.trigger("unselect", { data: t5 }), this.$search.val(t5.text), this.handleSearch();
            }, o3.prototype.resizeSearch = function() {
              this.$search.css("width", "25px");
              var e4;
              e4 = "" !== this.$search.attr("placeholder") ? this.$selection.find(".select2-selection__rendered").innerWidth() : 0.75 * (this.$search.val().length + 1) + "em", this.$search.css("width", e4);
            }, o3;
          }
        ), t3.define("select2/selection/eventRelay", ["jquery"], function(e3) {
          function t4() {
          }
          return t4.prototype.bind = function(t5, n5, o3) {
            var i3 = this, s2 = [
              "open",
              "opening",
              "close",
              "closing",
              "select",
              "selecting",
              "unselect",
              "unselecting"
            ], r = ["opening", "closing", "selecting", "unselecting"];
            t5.call(this, n5, o3), n5.on("*", function(t6, n6) {
              if (-1 !== e3.inArray(t6, s2)) {
                n6 = n6 || {};
                var o4 = e3.Event("select2:" + t6, { params: n6 });
                i3.$element.trigger(o4), -1 !== e3.inArray(t6, r) && (n6.prevented = o4.isDefaultPrevented());
              }
            });
          }, t4;
        }), t3.define(
          "select2/translation",
          ["jquery", "require"],
          function(e3, t4) {
            function n5(e4) {
              this.dict = e4 || {};
            }
            return n5.prototype.all = function() {
              return this.dict;
            }, n5.prototype.get = function(e4) {
              return this.dict[e4];
            }, n5.prototype.extend = function(t5) {
              this.dict = e3.extend({}, t5.all(), this.dict);
            }, n5._cache = {}, n5.loadPath = function(e4) {
              if (!(e4 in n5._cache)) {
                var o3 = t4(e4);
                n5._cache[e4] = o3;
              }
              return new n5(n5._cache[e4]);
            }, n5;
          }
        ), t3.define("select2/diacritics", [], function() {
          return {
            "Ⓐ": "A",
            Ａ: "A",
            À: "A",
            Á: "A",
            Â: "A",
            Ầ: "A",
            Ấ: "A",
            Ẫ: "A",
            Ẩ: "A",
            Ã: "A",
            Ā: "A",
            Ă: "A",
            Ằ: "A",
            Ắ: "A",
            Ẵ: "A",
            Ẳ: "A",
            Ȧ: "A",
            Ǡ: "A",
            Ä: "A",
            Ǟ: "A",
            Ả: "A",
            Å: "A",
            Ǻ: "A",
            Ǎ: "A",
            Ȁ: "A",
            Ȃ: "A",
            Ạ: "A",
            Ậ: "A",
            Ặ: "A",
            Ḁ: "A",
            Ą: "A",
            "Ⱥ": "A",
            "Ɐ": "A",
            "Ꜳ": "AA",
            Æ: "AE",
            Ǽ: "AE",
            Ǣ: "AE",
            "Ꜵ": "AO",
            "Ꜷ": "AU",
            "Ꜹ": "AV",
            "Ꜻ": "AV",
            "Ꜽ": "AY",
            "Ⓑ": "B",
            Ｂ: "B",
            Ḃ: "B",
            Ḅ: "B",
            Ḇ: "B",
            "Ƀ": "B",
            Ƃ: "B",
            Ɓ: "B",
            "Ⓒ": "C",
            Ｃ: "C",
            Ć: "C",
            Ĉ: "C",
            Ċ: "C",
            Č: "C",
            Ç: "C",
            Ḉ: "C",
            Ƈ: "C",
            "Ȼ": "C",
            "Ꜿ": "C",
            "Ⓓ": "D",
            Ｄ: "D",
            Ḋ: "D",
            Ď: "D",
            Ḍ: "D",
            Ḑ: "D",
            Ḓ: "D",
            Ḏ: "D",
            Đ: "D",
            Ƌ: "D",
            Ɗ: "D",
            Ɖ: "D",
            "Ꝺ": "D",
            Ǳ: "DZ",
            Ǆ: "DZ",
            ǲ: "Dz",
            ǅ: "Dz",
            "Ⓔ": "E",
            Ｅ: "E",
            È: "E",
            É: "E",
            Ê: "E",
            Ề: "E",
            Ế: "E",
            Ễ: "E",
            Ể: "E",
            Ẽ: "E",
            Ē: "E",
            Ḕ: "E",
            Ḗ: "E",
            Ĕ: "E",
            Ė: "E",
            Ë: "E",
            Ẻ: "E",
            Ě: "E",
            Ȅ: "E",
            Ȇ: "E",
            Ẹ: "E",
            Ệ: "E",
            Ȩ: "E",
            Ḝ: "E",
            Ę: "E",
            Ḙ: "E",
            Ḛ: "E",
            Ɛ: "E",
            Ǝ: "E",
            "Ⓕ": "F",
            Ｆ: "F",
            Ḟ: "F",
            Ƒ: "F",
            "Ꝼ": "F",
            "Ⓖ": "G",
            Ｇ: "G",
            Ǵ: "G",
            Ĝ: "G",
            Ḡ: "G",
            Ğ: "G",
            Ġ: "G",
            Ǧ: "G",
            Ģ: "G",
            Ǥ: "G",
            Ɠ: "G",
            "Ꞡ": "G",
            "Ᵹ": "G",
            "Ꝿ": "G",
            "Ⓗ": "H",
            Ｈ: "H",
            Ĥ: "H",
            Ḣ: "H",
            Ḧ: "H",
            Ȟ: "H",
            Ḥ: "H",
            Ḩ: "H",
            Ḫ: "H",
            Ħ: "H",
            "Ⱨ": "H",
            "Ⱶ": "H",
            "Ɥ": "H",
            "Ⓘ": "I",
            Ｉ: "I",
            Ì: "I",
            Í: "I",
            Î: "I",
            Ĩ: "I",
            Ī: "I",
            Ĭ: "I",
            İ: "I",
            Ï: "I",
            Ḯ: "I",
            Ỉ: "I",
            Ǐ: "I",
            Ȉ: "I",
            Ȋ: "I",
            Ị: "I",
            Į: "I",
            Ḭ: "I",
            Ɨ: "I",
            "Ⓙ": "J",
            Ｊ: "J",
            Ĵ: "J",
            "Ɉ": "J",
            "Ⓚ": "K",
            Ｋ: "K",
            Ḱ: "K",
            Ǩ: "K",
            Ḳ: "K",
            Ķ: "K",
            Ḵ: "K",
            Ƙ: "K",
            "Ⱪ": "K",
            "Ꝁ": "K",
            "Ꝃ": "K",
            "Ꝅ": "K",
            "Ꞣ": "K",
            "Ⓛ": "L",
            Ｌ: "L",
            Ŀ: "L",
            Ĺ: "L",
            Ľ: "L",
            Ḷ: "L",
            Ḹ: "L",
            Ļ: "L",
            Ḽ: "L",
            Ḻ: "L",
            Ł: "L",
            "Ƚ": "L",
            "Ɫ": "L",
            "Ⱡ": "L",
            "Ꝉ": "L",
            "Ꝇ": "L",
            "Ꞁ": "L",
            Ǉ: "LJ",
            ǈ: "Lj",
            "Ⓜ": "M",
            Ｍ: "M",
            Ḿ: "M",
            Ṁ: "M",
            Ṃ: "M",
            "Ɱ": "M",
            Ɯ: "M",
            "Ⓝ": "N",
            Ｎ: "N",
            Ǹ: "N",
            Ń: "N",
            Ñ: "N",
            Ṅ: "N",
            Ň: "N",
            Ṇ: "N",
            Ņ: "N",
            Ṋ: "N",
            Ṉ: "N",
            "Ƞ": "N",
            Ɲ: "N",
            "Ꞑ": "N",
            "Ꞥ": "N",
            Ǌ: "NJ",
            ǋ: "Nj",
            "Ⓞ": "O",
            Ｏ: "O",
            Ò: "O",
            Ó: "O",
            Ô: "O",
            Ồ: "O",
            Ố: "O",
            Ỗ: "O",
            Ổ: "O",
            Õ: "O",
            Ṍ: "O",
            Ȭ: "O",
            Ṏ: "O",
            Ō: "O",
            Ṑ: "O",
            Ṓ: "O",
            Ŏ: "O",
            Ȯ: "O",
            Ȱ: "O",
            Ö: "O",
            Ȫ: "O",
            Ỏ: "O",
            Ő: "O",
            Ǒ: "O",
            Ȍ: "O",
            Ȏ: "O",
            Ơ: "O",
            Ờ: "O",
            Ớ: "O",
            Ỡ: "O",
            Ở: "O",
            Ợ: "O",
            Ọ: "O",
            Ộ: "O",
            Ǫ: "O",
            Ǭ: "O",
            Ø: "O",
            Ǿ: "O",
            Ɔ: "O",
            Ɵ: "O",
            "Ꝋ": "O",
            "Ꝍ": "O",
            Ƣ: "OI",
            "Ꝏ": "OO",
            Ȣ: "OU",
            "Ⓟ": "P",
            Ｐ: "P",
            Ṕ: "P",
            Ṗ: "P",
            Ƥ: "P",
            "Ᵽ": "P",
            "Ꝑ": "P",
            "Ꝓ": "P",
            "Ꝕ": "P",
            "Ⓠ": "Q",
            Ｑ: "Q",
            "Ꝗ": "Q",
            "Ꝙ": "Q",
            "Ɋ": "Q",
            "Ⓡ": "R",
            Ｒ: "R",
            Ŕ: "R",
            Ṙ: "R",
            Ř: "R",
            Ȑ: "R",
            Ȓ: "R",
            Ṛ: "R",
            Ṝ: "R",
            Ŗ: "R",
            Ṟ: "R",
            "Ɍ": "R",
            "Ɽ": "R",
            "Ꝛ": "R",
            "Ꞧ": "R",
            "Ꞃ": "R",
            "Ⓢ": "S",
            Ｓ: "S",
            "ẞ": "S",
            Ś: "S",
            Ṥ: "S",
            Ŝ: "S",
            Ṡ: "S",
            Š: "S",
            Ṧ: "S",
            Ṣ: "S",
            Ṩ: "S",
            Ș: "S",
            Ş: "S",
            "Ȿ": "S",
            "Ꞩ": "S",
            "Ꞅ": "S",
            "Ⓣ": "T",
            Ｔ: "T",
            Ṫ: "T",
            Ť: "T",
            Ṭ: "T",
            Ț: "T",
            Ţ: "T",
            Ṱ: "T",
            Ṯ: "T",
            Ŧ: "T",
            Ƭ: "T",
            Ʈ: "T",
            "Ⱦ": "T",
            "Ꞇ": "T",
            "Ꜩ": "TZ",
            "Ⓤ": "U",
            Ｕ: "U",
            Ù: "U",
            Ú: "U",
            Û: "U",
            Ũ: "U",
            Ṹ: "U",
            Ū: "U",
            Ṻ: "U",
            Ŭ: "U",
            Ü: "U",
            Ǜ: "U",
            Ǘ: "U",
            Ǖ: "U",
            Ǚ: "U",
            Ủ: "U",
            Ů: "U",
            Ű: "U",
            Ǔ: "U",
            Ȕ: "U",
            Ȗ: "U",
            Ư: "U",
            Ừ: "U",
            Ứ: "U",
            Ữ: "U",
            Ử: "U",
            Ự: "U",
            Ụ: "U",
            Ṳ: "U",
            Ų: "U",
            Ṷ: "U",
            Ṵ: "U",
            "Ʉ": "U",
            "Ⓥ": "V",
            Ｖ: "V",
            Ṽ: "V",
            Ṿ: "V",
            Ʋ: "V",
            "Ꝟ": "V",
            "Ʌ": "V",
            "Ꝡ": "VY",
            "Ⓦ": "W",
            Ｗ: "W",
            Ẁ: "W",
            Ẃ: "W",
            Ŵ: "W",
            Ẇ: "W",
            Ẅ: "W",
            Ẉ: "W",
            "Ⱳ": "W",
            "Ⓧ": "X",
            Ｘ: "X",
            Ẋ: "X",
            Ẍ: "X",
            "Ⓨ": "Y",
            Ｙ: "Y",
            Ỳ: "Y",
            Ý: "Y",
            Ŷ: "Y",
            Ỹ: "Y",
            Ȳ: "Y",
            Ẏ: "Y",
            Ÿ: "Y",
            Ỷ: "Y",
            Ỵ: "Y",
            Ƴ: "Y",
            "Ɏ": "Y",
            "Ỿ": "Y",
            "Ⓩ": "Z",
            Ｚ: "Z",
            Ź: "Z",
            Ẑ: "Z",
            Ż: "Z",
            Ž: "Z",
            Ẓ: "Z",
            Ẕ: "Z",
            Ƶ: "Z",
            Ȥ: "Z",
            "Ɀ": "Z",
            "Ⱬ": "Z",
            "Ꝣ": "Z",
            "ⓐ": "a",
            ａ: "a",
            ẚ: "a",
            à: "a",
            á: "a",
            â: "a",
            ầ: "a",
            ấ: "a",
            ẫ: "a",
            ẩ: "a",
            ã: "a",
            ā: "a",
            ă: "a",
            ằ: "a",
            ắ: "a",
            ẵ: "a",
            ẳ: "a",
            ȧ: "a",
            ǡ: "a",
            ä: "a",
            ǟ: "a",
            ả: "a",
            å: "a",
            ǻ: "a",
            ǎ: "a",
            ȁ: "a",
            ȃ: "a",
            ạ: "a",
            ậ: "a",
            ặ: "a",
            ḁ: "a",
            ą: "a",
            "ⱥ": "a",
            ɐ: "a",
            "ꜳ": "aa",
            æ: "ae",
            ǽ: "ae",
            ǣ: "ae",
            "ꜵ": "ao",
            "ꜷ": "au",
            "ꜹ": "av",
            "ꜻ": "av",
            "ꜽ": "ay",
            "ⓑ": "b",
            ｂ: "b",
            ḃ: "b",
            ḅ: "b",
            ḇ: "b",
            ƀ: "b",
            ƃ: "b",
            ɓ: "b",
            "ⓒ": "c",
            ｃ: "c",
            ć: "c",
            ĉ: "c",
            ċ: "c",
            č: "c",
            ç: "c",
            ḉ: "c",
            ƈ: "c",
            "ȼ": "c",
            "ꜿ": "c",
            "ↄ": "c",
            "ⓓ": "d",
            ｄ: "d",
            ḋ: "d",
            ď: "d",
            ḍ: "d",
            ḑ: "d",
            ḓ: "d",
            ḏ: "d",
            đ: "d",
            ƌ: "d",
            ɖ: "d",
            ɗ: "d",
            "ꝺ": "d",
            ǳ: "dz",
            ǆ: "dz",
            "ⓔ": "e",
            ｅ: "e",
            è: "e",
            é: "e",
            ê: "e",
            ề: "e",
            ế: "e",
            ễ: "e",
            ể: "e",
            ẽ: "e",
            ē: "e",
            ḕ: "e",
            ḗ: "e",
            ĕ: "e",
            ė: "e",
            ë: "e",
            ẻ: "e",
            ě: "e",
            ȅ: "e",
            ȇ: "e",
            ẹ: "e",
            ệ: "e",
            ȩ: "e",
            ḝ: "e",
            ę: "e",
            ḙ: "e",
            ḛ: "e",
            "ɇ": "e",
            ɛ: "e",
            ǝ: "e",
            "ⓕ": "f",
            ｆ: "f",
            ḟ: "f",
            ƒ: "f",
            "ꝼ": "f",
            "ⓖ": "g",
            ｇ: "g",
            ǵ: "g",
            ĝ: "g",
            ḡ: "g",
            ğ: "g",
            ġ: "g",
            ǧ: "g",
            ģ: "g",
            ǥ: "g",
            ɠ: "g",
            "ꞡ": "g",
            "ᵹ": "g",
            "ꝿ": "g",
            "ⓗ": "h",
            ｈ: "h",
            ĥ: "h",
            ḣ: "h",
            ḧ: "h",
            ȟ: "h",
            ḥ: "h",
            ḩ: "h",
            ḫ: "h",
            ẖ: "h",
            ħ: "h",
            "ⱨ": "h",
            "ⱶ": "h",
            ɥ: "h",
            ƕ: "hv",
            "ⓘ": "i",
            ｉ: "i",
            ì: "i",
            í: "i",
            î: "i",
            ĩ: "i",
            ī: "i",
            ĭ: "i",
            ï: "i",
            ḯ: "i",
            ỉ: "i",
            ǐ: "i",
            ȉ: "i",
            ȋ: "i",
            ị: "i",
            į: "i",
            ḭ: "i",
            ɨ: "i",
            ı: "i",
            "ⓙ": "j",
            ｊ: "j",
            ĵ: "j",
            ǰ: "j",
            "ɉ": "j",
            "ⓚ": "k",
            ｋ: "k",
            ḱ: "k",
            ǩ: "k",
            ḳ: "k",
            ķ: "k",
            ḵ: "k",
            ƙ: "k",
            "ⱪ": "k",
            "ꝁ": "k",
            "ꝃ": "k",
            "ꝅ": "k",
            "ꞣ": "k",
            "ⓛ": "l",
            ｌ: "l",
            ŀ: "l",
            ĺ: "l",
            ľ: "l",
            ḷ: "l",
            ḹ: "l",
            ļ: "l",
            ḽ: "l",
            ḻ: "l",
            ſ: "l",
            ł: "l",
            ƚ: "l",
            ɫ: "l",
            "ⱡ": "l",
            "ꝉ": "l",
            "ꞁ": "l",
            "ꝇ": "l",
            ǉ: "lj",
            "ⓜ": "m",
            ｍ: "m",
            ḿ: "m",
            ṁ: "m",
            ṃ: "m",
            ɱ: "m",
            ɯ: "m",
            "ⓝ": "n",
            ｎ: "n",
            ǹ: "n",
            ń: "n",
            ñ: "n",
            ṅ: "n",
            ň: "n",
            ṇ: "n",
            ņ: "n",
            ṋ: "n",
            ṉ: "n",
            ƞ: "n",
            ɲ: "n",
            ŉ: "n",
            "ꞑ": "n",
            "ꞥ": "n",
            ǌ: "nj",
            "ⓞ": "o",
            ｏ: "o",
            ò: "o",
            ó: "o",
            ô: "o",
            ồ: "o",
            ố: "o",
            ỗ: "o",
            ổ: "o",
            õ: "o",
            ṍ: "o",
            ȭ: "o",
            ṏ: "o",
            ō: "o",
            ṑ: "o",
            ṓ: "o",
            ŏ: "o",
            ȯ: "o",
            ȱ: "o",
            ö: "o",
            ȫ: "o",
            ỏ: "o",
            ő: "o",
            ǒ: "o",
            ȍ: "o",
            ȏ: "o",
            ơ: "o",
            ờ: "o",
            ớ: "o",
            ỡ: "o",
            ở: "o",
            ợ: "o",
            ọ: "o",
            ộ: "o",
            ǫ: "o",
            ǭ: "o",
            ø: "o",
            ǿ: "o",
            ɔ: "o",
            "ꝋ": "o",
            "ꝍ": "o",
            ɵ: "o",
            ƣ: "oi",
            ȣ: "ou",
            "ꝏ": "oo",
            "ⓟ": "p",
            ｐ: "p",
            ṕ: "p",
            ṗ: "p",
            ƥ: "p",
            "ᵽ": "p",
            "ꝑ": "p",
            "ꝓ": "p",
            "ꝕ": "p",
            "ⓠ": "q",
            ｑ: "q",
            "ɋ": "q",
            "ꝗ": "q",
            "ꝙ": "q",
            "ⓡ": "r",
            ｒ: "r",
            ŕ: "r",
            ṙ: "r",
            ř: "r",
            ȑ: "r",
            ȓ: "r",
            ṛ: "r",
            ṝ: "r",
            ŗ: "r",
            ṟ: "r",
            "ɍ": "r",
            ɽ: "r",
            "ꝛ": "r",
            "ꞧ": "r",
            "ꞃ": "r",
            "ⓢ": "s",
            ｓ: "s",
            ß: "s",
            ś: "s",
            ṥ: "s",
            ŝ: "s",
            ṡ: "s",
            š: "s",
            ṧ: "s",
            ṣ: "s",
            ṩ: "s",
            ș: "s",
            ş: "s",
            "ȿ": "s",
            "ꞩ": "s",
            "ꞅ": "s",
            ẛ: "s",
            "ⓣ": "t",
            ｔ: "t",
            ṫ: "t",
            ẗ: "t",
            ť: "t",
            ṭ: "t",
            ț: "t",
            ţ: "t",
            ṱ: "t",
            ṯ: "t",
            ŧ: "t",
            ƭ: "t",
            ʈ: "t",
            "ⱦ": "t",
            "ꞇ": "t",
            "ꜩ": "tz",
            "ⓤ": "u",
            ｕ: "u",
            ù: "u",
            ú: "u",
            û: "u",
            ũ: "u",
            ṹ: "u",
            ū: "u",
            ṻ: "u",
            ŭ: "u",
            ü: "u",
            ǜ: "u",
            ǘ: "u",
            ǖ: "u",
            ǚ: "u",
            ủ: "u",
            ů: "u",
            ű: "u",
            ǔ: "u",
            ȕ: "u",
            ȗ: "u",
            ư: "u",
            ừ: "u",
            ứ: "u",
            ữ: "u",
            ử: "u",
            ự: "u",
            ụ: "u",
            ṳ: "u",
            ų: "u",
            ṷ: "u",
            ṵ: "u",
            ʉ: "u",
            "ⓥ": "v",
            ｖ: "v",
            ṽ: "v",
            ṿ: "v",
            ʋ: "v",
            "ꝟ": "v",
            ʌ: "v",
            "ꝡ": "vy",
            "ⓦ": "w",
            ｗ: "w",
            ẁ: "w",
            ẃ: "w",
            ŵ: "w",
            ẇ: "w",
            ẅ: "w",
            ẘ: "w",
            ẉ: "w",
            "ⱳ": "w",
            "ⓧ": "x",
            ｘ: "x",
            ẋ: "x",
            ẍ: "x",
            "ⓨ": "y",
            ｙ: "y",
            ỳ: "y",
            ý: "y",
            ŷ: "y",
            ỹ: "y",
            ȳ: "y",
            ẏ: "y",
            ÿ: "y",
            ỷ: "y",
            ẙ: "y",
            ỵ: "y",
            ƴ: "y",
            "ɏ": "y",
            "ỿ": "y",
            "ⓩ": "z",
            ｚ: "z",
            ź: "z",
            ẑ: "z",
            ż: "z",
            ž: "z",
            ẓ: "z",
            ẕ: "z",
            ƶ: "z",
            ȥ: "z",
            "ɀ": "z",
            "ⱬ": "z",
            "ꝣ": "z",
            Ά: "Α",
            Έ: "Ε",
            Ή: "Η",
            Ί: "Ι",
            Ϊ: "Ι",
            Ό: "Ο",
            Ύ: "Υ",
            Ϋ: "Υ",
            Ώ: "Ω",
            ά: "α",
            έ: "ε",
            ή: "η",
            ί: "ι",
            ϊ: "ι",
            ΐ: "ι",
            ό: "ο",
            ύ: "υ",
            ϋ: "υ",
            ΰ: "υ",
            ω: "ω",
            ς: "σ"
          };
        }), t3.define("select2/data/base", ["../utils"], function(e3) {
          function t4(e4, n5) {
            t4.__super__.constructor.call(this);
          }
          return e3.Extend(t4, e3.Observable), t4.prototype.current = function(e4) {
            throw new Error(
              "The `current` method must be defined in child classes."
            );
          }, t4.prototype.query = function(e4, t5) {
            throw new Error(
              "The `query` method must be defined in child classes."
            );
          }, t4.prototype.bind = function(e4, t5) {
          }, t4.prototype.destroy = function() {
          }, t4.prototype.generateResultId = function(t5, n5) {
            var o3 = "";
            return o3 += null != t5 ? t5.id : e3.generateChars(4), o3 += "-result-", o3 += e3.generateChars(4), null != n5.id ? o3 += "-" + n5.id.toString() : o3 += "-" + e3.generateChars(4), o3;
          }, t4;
        }), t3.define(
          "select2/data/select",
          ["./base", "../utils", "jquery"],
          function(e3, t4, n5) {
            function o3(e4, t5) {
              this.$element = e4, this.options = t5, o3.__super__.constructor.call(this);
            }
            return t4.Extend(o3, e3), o3.prototype.current = function(e4) {
              var t5 = [], o4 = this;
              this.$element.find(":selected").each(function() {
                var e5 = n5(this), i3 = o4.item(e5);
                t5.push(i3);
              }), e4(t5);
            }, o3.prototype.select = function(e4) {
              var t5 = this;
              if (e4.selected = true, n5(e4.element).is("option"))
                return e4.element.selected = true, void this.$element.trigger("change");
              if (this.$element.prop("multiple"))
                this.current(function(o5) {
                  var i3 = [];
                  (e4 = [e4]).push.apply(e4, o5);
                  for (var s2 = 0; s2 < e4.length; s2++) {
                    var r = e4[s2].id;
                    -1 === n5.inArray(r, i3) && i3.push(r);
                  }
                  t5.$element.val(i3), t5.$element.trigger("change");
                });
              else {
                var o4 = e4.id;
                this.$element.val(o4), this.$element.trigger("change");
              }
            }, o3.prototype.unselect = function(e4) {
              var t5 = this;
              if (this.$element.prop("multiple")) {
                if (e4.selected = false, n5(e4.element).is("option"))
                  return e4.element.selected = false, void this.$element.trigger("change");
                this.current(function(o4) {
                  for (var i3 = [], s2 = 0; s2 < o4.length; s2++) {
                    var r = o4[s2].id;
                    r !== e4.id && -1 === n5.inArray(r, i3) && i3.push(r);
                  }
                  t5.$element.val(i3), t5.$element.trigger("change");
                });
              }
            }, o3.prototype.bind = function(e4, t5) {
              var n6 = this;
              this.container = e4, e4.on("select", function(e5) {
                n6.select(e5.data);
              }), e4.on("unselect", function(e5) {
                n6.unselect(e5.data);
              });
            }, o3.prototype.destroy = function() {
              this.$element.find("*").each(function() {
                n5.removeData(this, "data");
              });
            }, o3.prototype.query = function(e4, t5) {
              var o4 = [], i3 = this;
              this.$element.children().each(function() {
                var t6 = n5(this);
                if (t6.is("option") || t6.is("optgroup")) {
                  var s2 = i3.item(t6), r = i3.matches(e4, s2);
                  null !== r && o4.push(r);
                }
              }), t5({ results: o4 });
            }, o3.prototype.addOptions = function(e4) {
              t4.appendMany(this.$element, e4);
            }, o3.prototype.option = function(e4) {
              var t5;
              e4.children ? (t5 = document.createElement("optgroup")).label = e4.text : void 0 !== (t5 = document.createElement("option")).textContent ? t5.textContent = e4.text : t5.innerText = e4.text, void 0 !== e4.id && (t5.value = e4.id), e4.disabled && (t5.disabled = true), e4.selected && (t5.selected = true), e4.title && (t5.title = e4.title);
              var o4 = n5(t5), i3 = this._normalizeItem(e4);
              return i3.element = t5, n5.data(t5, "data", i3), o4;
            }, o3.prototype.item = function(e4) {
              var t5 = {};
              if (null != (t5 = n5.data(e4[0], "data"))) return t5;
              if (e4.is("option"))
                t5 = {
                  id: e4.val(),
                  text: e4.text(),
                  disabled: e4.prop("disabled"),
                  selected: e4.prop("selected"),
                  title: e4.prop("title")
                };
              else if (e4.is("optgroup")) {
                t5 = {
                  text: e4.prop("label"),
                  children: [],
                  title: e4.prop("title")
                };
                for (var o4 = e4.children("option"), i3 = [], s2 = 0; s2 < o4.length; s2++) {
                  var r = n5(o4[s2]), a = this.item(r);
                  i3.push(a);
                }
                t5.children = i3;
              }
              return (t5 = this._normalizeItem(t5)).element = e4[0], n5.data(e4[0], "data", t5), t5;
            }, o3.prototype._normalizeItem = function(e4) {
              n5.isPlainObject(e4) || (e4 = { id: e4, text: e4 });
              return null != (e4 = n5.extend({}, { text: "" }, e4)).id && (e4.id = e4.id.toString()), null != e4.text && (e4.text = e4.text.toString()), null == e4._resultId && e4.id && (e4._resultId = this.generateResultId(
                this.container,
                e4
              )), n5.extend({}, { selected: false, disabled: false }, e4);
            }, o3.prototype.matches = function(e4, t5) {
              return this.options.get("matcher")(e4, t5);
            }, o3;
          }
        ), t3.define(
          "select2/data/array",
          ["./select", "../utils", "jquery"],
          function(e3, t4, n5) {
            function o3(e4, t5) {
              var n6 = t5.get("data") || [];
              o3.__super__.constructor.call(this, e4, t5), this.addOptions(this.convertToOptions(n6));
            }
            return t4.Extend(o3, e3), o3.prototype.select = function(e4) {
              var t5 = this.$element.find("option").filter(function(t6, n6) {
                return n6.value == e4.id.toString();
              });
              0 === t5.length && (t5 = this.option(e4), this.addOptions(t5)), o3.__super__.select.call(this, e4);
            }, o3.prototype.convertToOptions = function(e4) {
              var o4 = this, i3 = this.$element.find("option"), s2 = i3.map(function() {
                return o4.item(n5(this)).id;
              }).get(), r = [];
              function a(e5) {
                return function() {
                  return n5(this).val() == e5.id;
                };
              }
              for (var c = 0; c < e4.length; c++) {
                var l = this._normalizeItem(e4[c]);
                if (n5.inArray(l.id, s2) >= 0) {
                  var d = i3.filter(a(l)), u = this.item(d), p = n5.extend(true, {}, l, u), h = this.option(p);
                  d.replaceWith(h);
                } else {
                  var f = this.option(l);
                  if (l.children) {
                    var m = this.convertToOptions(l.children);
                    t4.appendMany(f, m);
                  }
                  r.push(f);
                }
              }
              return r;
            }, o3;
          }
        ), t3.define(
          "select2/data/ajax",
          ["./array", "../utils", "jquery"],
          function(e3, t4, n5) {
            function o3(e4, t5) {
              this.ajaxOptions = this._applyDefaults(t5.get("ajax")), null != this.ajaxOptions.processResults && (this.processResults = this.ajaxOptions.processResults), o3.__super__.constructor.call(this, e4, t5);
            }
            return t4.Extend(o3, e3), o3.prototype._applyDefaults = function(e4) {
              var t5 = {
                data: function(e5) {
                  return n5.extend({}, e5, { q: e5.term });
                },
                transport: function(e5, t6, o4) {
                  var i3 = n5.ajax(e5);
                  return i3.then(t6), i3.fail(o4), i3;
                }
              };
              return n5.extend({}, t5, e4, true);
            }, o3.prototype.processResults = function(e4) {
              return e4;
            }, o3.prototype.query = function(e4, t5) {
              var o4 = this;
              null != this._request && (n5.isFunction(this._request.abort) && this._request.abort(), this._request = null);
              var i3 = n5.extend({ type: "GET" }, this.ajaxOptions);
              function s2() {
                var s3 = i3.transport(
                  i3,
                  function(i4) {
                    var s4 = o4.processResults(i4, e4);
                    o4.options.get("debug") && window.console && console.error && (s4 && s4.results && n5.isArray(s4.results) || console.error(
                      "Select2: The AJAX results did not return an array in the `results` key of the response."
                    )), t5(s4), o4.container.focusOnActiveElement();
                  },
                  function() {
                    s3.status && "0" === s3.status || o4.trigger("results:message", {
                      message: "errorLoading"
                    });
                  }
                );
                o4._request = s3;
              }
              "function" == typeof i3.url && (i3.url = i3.url.call(this.$element, e4)), "function" == typeof i3.data && (i3.data = i3.data.call(this.$element, e4)), this.ajaxOptions.delay && null != e4.term ? (this._queryTimeout && window.clearTimeout(this._queryTimeout), this._queryTimeout = window.setTimeout(
                s2,
                this.ajaxOptions.delay
              )) : s2();
            }, o3;
          }
        ), t3.define("select2/data/tags", ["jquery"], function(e3) {
          function t4(t5, n5, o3) {
            var i3 = o3.get("tags"), s2 = o3.get("createTag");
            void 0 !== s2 && (this.createTag = s2);
            var r = o3.get("insertTag");
            if (void 0 !== r && (this.insertTag = r), t5.call(this, n5, o3), e3.isArray(i3))
              for (var a = 0; a < i3.length; a++) {
                var c = i3[a], l = this._normalizeItem(c), d = this.option(l);
                this.$element.append(d);
              }
          }
          return t4.prototype.query = function(e4, t5, n5) {
            var o3 = this;
            this._removeOldTags(), null != t5.term && null == t5.page ? e4.call(this, t5, function e5(i3, s2) {
              for (var r = i3.results, a = 0; a < r.length; a++) {
                var c = r[a], l = null != c.children && !e5({ results: c.children }, true);
                if ((c.text || "").toUpperCase() === (t5.term || "").toUpperCase() || l)
                  return !s2 && (i3.data = r, void n5(i3));
              }
              if (s2) return true;
              var d = o3.createTag(t5);
              if (null != d) {
                var u = o3.option(d);
                u.attr("data-select2-tag", true), o3.addOptions([u]), o3.insertTag(r, d);
              }
              i3.results = r, n5(i3);
            }) : e4.call(this, t5, n5);
          }, t4.prototype.createTag = function(t5, n5) {
            var o3 = e3.trim(n5.term);
            return "" === o3 ? null : { id: o3, text: o3 };
          }, t4.prototype.insertTag = function(e4, t5, n5) {
            t5.unshift(n5);
          }, t4.prototype._removeOldTags = function(t5) {
            this._lastTag, this.$element.find("option[data-select2-tag]").each(function() {
              this.selected || e3(this).remove();
            });
          }, t4;
        }), t3.define("select2/data/tokenizer", ["jquery"], function(e3) {
          function t4(e4, t5, n5) {
            var o3 = n5.get("tokenizer");
            void 0 !== o3 && (this.tokenizer = o3), e4.call(this, t5, n5);
          }
          return t4.prototype.bind = function(e4, t5, n5) {
            e4.call(this, t5, n5), this.$search = t5.dropdown.$search || t5.selection.$search || n5.find(".select2-search__field");
          }, t4.prototype.query = function(t5, n5, o3) {
            var i3 = this;
            n5.term = n5.term || "";
            var s2 = this.tokenizer(n5, this.options, function(t6) {
              var n6 = i3._normalizeItem(t6);
              if (!i3.$element.find("option").filter(function() {
                return e3(this).val() === n6.id;
              }).length) {
                var o4 = i3.option(n6);
                o4.attr("data-select2-tag", true), i3._removeOldTags(), i3.addOptions([o4]);
              }
              !(function(e4) {
                i3.trigger("select", { data: e4 });
              })(n6);
            });
            s2.term !== n5.term && (this.$search.length && (this.$search.val(s2.term), this.$search.focus()), n5.term = s2.term), t5.call(this, n5, o3);
          }, t4.prototype.tokenizer = function(t5, n5, o3, i3) {
            for (var s2 = o3.get("tokenSeparators") || [], r = n5.term, a = 0, c = this.createTag || function(e4) {
              return { id: e4.term, text: e4.term };
            }; a < r.length; ) {
              var l = r[a];
              if (-1 !== e3.inArray(l, s2)) {
                var d = r.substr(0, a), u = c(e3.extend({}, n5, { term: d }));
                null != u ? (i3(u), r = r.substr(a + 1) || "", a = 0) : a++;
              } else a++;
            }
            return { term: r };
          }, t4;
        }), t3.define("select2/data/minimumInputLength", [], function() {
          function e3(e4, t4, n5) {
            this.minimumInputLength = n5.get("minimumInputLength"), e4.call(this, t4, n5);
          }
          return e3.prototype.query = function(e4, t4, n5) {
            t4.term = t4.term || "", t4.term.length < this.minimumInputLength ? this.trigger("results:message", {
              message: "inputTooShort",
              args: {
                minimum: this.minimumInputLength,
                input: t4.term,
                params: t4
              }
            }) : e4.call(this, t4, n5);
          }, e3;
        }), t3.define("select2/data/maximumInputLength", [], function() {
          function e3(e4, t4, n5) {
            this.maximumInputLength = n5.get("maximumInputLength"), e4.call(this, t4, n5);
          }
          return e3.prototype.query = function(e4, t4, n5) {
            t4.term = t4.term || "", this.maximumInputLength > 0 && t4.term.length > this.maximumInputLength ? this.trigger("results:message", {
              message: "inputTooLong",
              args: {
                maximum: this.maximumInputLength,
                input: t4.term,
                params: t4
              }
            }) : e4.call(this, t4, n5);
          }, e3;
        }), t3.define("select2/data/maximumSelectionLength", [], function() {
          function e3(e4, t4, n5) {
            this.maximumSelectionLength = n5.get(
              "maximumSelectionLength"
            ), e4.call(this, t4, n5);
          }
          return e3.prototype.query = function(e4, t4, n5) {
            var o3 = this;
            this.current(function(i3) {
              var s2 = null != i3 ? i3.length : 0;
              o3.maximumSelectionLength > 0 && s2 >= o3.maximumSelectionLength ? o3.trigger("results:message", {
                message: "maximumSelected",
                args: { maximum: o3.maximumSelectionLength }
              }) : e4.call(o3, t4, n5);
            });
          }, e3;
        }), t3.define(
          "select2/dropdown",
          ["jquery", "./utils"],
          function(e3, t4) {
            function n5(e4, t5) {
              this.$element = e4, this.options = t5, n5.__super__.constructor.call(this);
            }
            return t4.Extend(n5, t4.Observable), n5.prototype.render = function() {
              var t5 = e3(
                '<span class="select2-dropdown"><span class="select2-results"></span></span>'
              );
              return t5.attr("dir", this.options.get("dir")), this.$dropdown = t5, t5;
            }, n5.prototype.bind = function() {
            }, n5.prototype.position = function(e4, t5) {
            }, n5.prototype.destroy = function() {
              this.$dropdown.remove();
            }, n5;
          }
        ), t3.define(
          "select2/dropdown/search",
          ["jquery", "../utils"],
          function(e3, t4) {
            function n5() {
            }
            return n5.prototype.render = function(t5) {
              var n6 = t5.call(this), o3 = e3(
                '<span class="select2-search select2-search--dropdown"><input class="select2-search__field" type="text" tabindex="-1" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="true" /></span>'
              );
              return this.$searchContainer = o3, this.$search = o3.find("input"), n6.prepend(o3), n6;
            }, n5.prototype.bind = function(t5, n6, o3) {
              var i3 = this, s2 = n6.id + "-results";
              t5.call(this, n6, o3), this.$search.on("keydown", function(e4) {
                i3.trigger("keypress", e4), i3._keyUpPrevented = e4.isDefaultPrevented();
              }), this.$search.on("input", function(t6) {
                e3(this).off("keyup");
              }), this.$search.on("keyup input", function(e4) {
                i3.handleSearch(e4);
              }), n6.on("open", function() {
                i3.$search.attr("tabindex", 0), i3.$search.attr("aria-owns", s2), i3.$search.focus(), window.setTimeout(function() {
                  i3.$search.focus();
                }, 0);
              }), n6.on("close", function() {
                i3.$search.attr("tabindex", -1), i3.$search.removeAttr("aria-activedescendant"), i3.$search.removeAttr("aria-owns"), i3.$search.val("");
              }), n6.on("focus", function() {
                n6.isOpen() || i3.$search.focus();
              }), n6.on("results:all", function(e4) {
                null != e4.query.term && "" !== e4.query.term || (i3.showSearch(e4) ? i3.$searchContainer.removeClass(
                  "select2-search--hide"
                ) : i3.$searchContainer.addClass(
                  "select2-search--hide"
                ));
              }), n6.on("results:focus", function(e4) {
                i3.$search.attr(
                  "aria-activedescendant",
                  e4.data._resultId
                );
              });
            }, n5.prototype.handleSearch = function(e4) {
              if (!this._keyUpPrevented) {
                var t5 = this.$search.val();
                this.trigger("query", { term: t5 });
              }
              this._keyUpPrevented = false;
            }, n5.prototype.showSearch = function(e4, t5) {
              return true;
            }, n5;
          }
        ), t3.define("select2/dropdown/hidePlaceholder", [], function() {
          function e3(e4, t4, n5, o3) {
            this.placeholder = this.normalizePlaceholder(
              n5.get("placeholder")
            ), e4.call(this, t4, n5, o3);
          }
          return e3.prototype.append = function(e4, t4) {
            t4.results = this.removePlaceholder(t4.results), e4.call(this, t4);
          }, e3.prototype.normalizePlaceholder = function(e4, t4) {
            return "string" == typeof t4 && (t4 = { id: "", text: t4 }), t4;
          }, e3.prototype.removePlaceholder = function(e4, t4) {
            for (var n5 = t4.slice(0), o3 = t4.length - 1; o3 >= 0; o3--) {
              var i3 = t4[o3];
              this.placeholder.id === i3.id && n5.splice(o3, 1);
            }
            return n5;
          }, e3;
        }), t3.define(
          "select2/dropdown/infiniteScroll",
          ["jquery"],
          function(e3) {
            function t4(e4, t5, n5, o3) {
              this.lastParams = {}, e4.call(this, t5, n5, o3), this.$loadingMore = this.createLoadingMore(), this.loading = false;
            }
            return t4.prototype.append = function(e4, t5) {
              this.$loadingMore.remove(), this.loading = false, e4.call(this, t5), this.showLoadingMore(t5) && this.$results.append(this.$loadingMore);
            }, t4.prototype.bind = function(t5, n5, o3) {
              var i3 = this;
              t5.call(this, n5, o3), n5.on("query", function(e4) {
                i3.lastParams = e4, i3.loading = true;
              }), n5.on("query:append", function(e4) {
                i3.lastParams = e4, i3.loading = true;
              }), this.$results.on("scroll", function() {
                var t6 = e3.contains(
                  document.documentElement,
                  i3.$loadingMore[0]
                );
                !i3.loading && t6 && i3.$results.offset().top + i3.$results.outerHeight(false) + 50 >= i3.$loadingMore.offset().top + i3.$loadingMore.outerHeight(false) && i3.loadMore();
              });
            }, t4.prototype.loadMore = function() {
              this.loading = true;
              var t5 = e3.extend({}, { page: 1 }, this.lastParams);
              t5.page++, this.trigger("query:append", t5);
            }, t4.prototype.showLoadingMore = function(e4, t5) {
              return t5.pagination && t5.pagination.more;
            }, t4.prototype.createLoadingMore = function() {
              var t5 = e3(
                '<li class="select2-results__option select2-results__option--load-more"role="option" aria-disabled="true"></li>'
              ), n5 = this.options.get("translations").get("loadingMore");
              return t5.html(n5(this.lastParams)), t5;
            }, t4;
          }
        ), t3.define(
          "select2/dropdown/attachBody",
          ["jquery", "../utils"],
          function(e3, t4) {
            function n5(t5, n6, o3) {
              this.$dropdownParent = o3.get("dropdownParent") || e3(document.body), t5.call(this, n6, o3);
            }
            return n5.prototype.bind = function(e4, t5, n6) {
              var o3 = this, i3 = false;
              e4.call(this, t5, n6), t5.on("open", function() {
                o3._showDropdown(), o3._attachPositioningHandler(t5), i3 || (i3 = true, t5.on("results:all", function() {
                  o3._positionDropdown(), o3._resizeDropdown();
                }), t5.on("results:append", function() {
                  o3._positionDropdown(), o3._resizeDropdown();
                }));
              }), t5.on("close", function() {
                o3._hideDropdown(), o3._detachPositioningHandler(t5);
              }), this.$dropdownContainer.on("mousedown", function(e5) {
                e5.stopPropagation();
              });
            }, n5.prototype.destroy = function(e4) {
              e4.call(this), this.$dropdownContainer.remove();
            }, n5.prototype.position = function(e4, t5, n6) {
              t5.attr("class", n6.attr("class")), t5.removeClass("select2"), t5.addClass("select2-container--open"), t5.css({ position: "absolute", top: -999999 }), this.$container = n6;
            }, n5.prototype.render = function(t5) {
              var n6 = e3("<span></span>"), o3 = t5.call(this);
              return n6.append(o3), this.$dropdownContainer = n6, n6;
            }, n5.prototype._hideDropdown = function(e4) {
              this.$dropdownContainer.detach();
            }, n5.prototype._attachPositioningHandler = function(n6, o3) {
              var i3 = this, s2 = "scroll.select2." + o3.id, r = "resize.select2." + o3.id, a = "orientationchange.select2." + o3.id, c = this.$container.parents().filter(t4.hasScroll);
              c.each(function() {
                e3(this).data("select2-scroll-position", {
                  x: e3(this).scrollLeft(),
                  y: e3(this).scrollTop()
                });
              }), c.on(s2, function(t5) {
                var n7 = e3(this).data("select2-scroll-position");
                e3(this).scrollTop(n7.y);
              }), e3(window).on(s2 + " " + r + " " + a, function(e4) {
                i3._positionDropdown(), i3._resizeDropdown();
              });
            }, n5.prototype._detachPositioningHandler = function(n6, o3) {
              var i3 = "scroll.select2." + o3.id, s2 = "resize.select2." + o3.id, r = "orientationchange.select2." + o3.id;
              this.$container.parents().filter(t4.hasScroll).off(i3), e3(window).off(i3 + " " + s2 + " " + r);
            }, n5.prototype._positionDropdown = function() {
              var t5 = e3(window), n6 = this.$dropdown.hasClass("select2-dropdown--above"), o3 = this.$dropdown.hasClass("select2-dropdown--below"), i3 = null, s2 = this.$container.offset();
              s2.bottom = s2.top + this.$container.outerHeight(false);
              var r = { height: this.$container.outerHeight(false) };
              r.top = s2.top, r.bottom = s2.top + r.height;
              var a = this.$dropdown.outerHeight(false), c = t5.scrollTop(), l = t5.scrollTop() + t5.height(), d = c < s2.top - a, u = l > s2.bottom + a, p = { left: s2.left, top: r.bottom }, h = this.$dropdownParent;
              "static" === h.css("position") && (h = h.offsetParent());
              var f = h.offset();
              p.top -= f.top, p.left -= f.left, n6 || o3 || (i3 = "below"), u || !d || n6 ? !d && u && n6 && (i3 = "below") : i3 = "above", ("above" == i3 || n6 && "below" !== i3) && (p.top = r.top - f.top - a), null != i3 && (this.$dropdown.removeClass(
                "select2-dropdown--below select2-dropdown--above"
              ).addClass("select2-dropdown--" + i3), this.$container.removeClass(
                "select2-container--below select2-container--above"
              ).addClass("select2-container--" + i3)), this.$dropdownContainer.css(p);
            }, n5.prototype._resizeDropdown = function() {
              var e4 = { width: this.$container.outerWidth(false) + "px" };
              this.options.get("dropdownAutoWidth") && (e4.minWidth = e4.width, e4.position = "relative", e4.width = "auto"), this.$dropdown.css(e4);
            }, n5.prototype._showDropdown = function(e4) {
              this.$dropdownContainer.appendTo(this.$dropdownParent), this._positionDropdown(), this._resizeDropdown();
            }, n5;
          }
        ), t3.define(
          "select2/dropdown/minimumResultsForSearch",
          [],
          function() {
            function e3(t5) {
              for (var n5 = 0, o3 = 0; o3 < t5.length; o3++) {
                var i3 = t5[o3];
                i3.children ? n5 += e3(i3.children) : n5++;
              }
              return n5;
            }
            function t4(e4, t5, n5, o3) {
              this.minimumResultsForSearch = n5.get(
                "minimumResultsForSearch"
              ), this.minimumResultsForSearch < 0 && (this.minimumResultsForSearch = 1 / 0), e4.call(this, t5, n5, o3);
            }
            return t4.prototype.showSearch = function(t5, n5) {
              return !(e3(n5.data.results) < this.minimumResultsForSearch) && t5.call(this, n5);
            }, t4;
          }
        ), t3.define("select2/dropdown/selectOnClose", [], function() {
          function e3() {
          }
          return e3.prototype.bind = function(e4, t4, n5) {
            var o3 = this;
            e4.call(this, t4, n5), t4.on("close", function(e5) {
              o3._handleSelectOnClose(e5);
            });
          }, e3.prototype._handleSelectOnClose = function(e4, t4) {
            if (t4 && null != t4.originalSelect2Event) {
              var n5 = t4.originalSelect2Event;
              if ("select" === n5._type || "unselect" === n5._type) return;
            }
            var o3 = this.getHighlightedResults();
            if (!(o3.length < 1)) {
              var i3 = o3.data("data");
              null != i3.element && i3.element.selected || null == i3.element && i3.selected || this.trigger("select", { data: i3 });
            }
          }, e3;
        }), t3.define("select2/dropdown/closeOnSelect", [], function() {
          function e3() {
          }
          return e3.prototype.bind = function(e4, t4, n5) {
            var o3 = this;
            e4.call(this, t4, n5), t4.on("select", function(e5) {
              o3._selectTriggered(e5);
            }), t4.on("unselect", function(e5) {
              o3._selectTriggered(e5);
            });
          }, e3.prototype._selectTriggered = function(e4, t4) {
            var n5 = t4.originalEvent;
            n5 && n5.ctrlKey || this.trigger("close", {
              originalEvent: n5,
              originalSelect2Event: t4
            });
          }, e3;
        }), t3.define("select2/i18n/en", [], function() {
          return {
            errorLoading: function() {
              return "The results could not be loaded.";
            },
            inputTooLong: function(e3) {
              var t4 = e3.input.length - e3.maximum, n5 = "Please delete " + t4 + " character";
              return 1 != t4 && (n5 += "s"), n5;
            },
            inputTooShort: function(e3) {
              return "Please enter " + (e3.minimum - e3.input.length) + " or more characters";
            },
            loadingMore: function() {
              return "Loading more results…";
            },
            maximumSelected: function(e3) {
              var t4 = "You can only select " + e3.maximum + " item";
              return 1 != e3.maximum && (t4 += "s"), t4;
            },
            noResults: function() {
              return "No results found";
            },
            searching: function() {
              return "Searching…";
            }
          };
        }), t3.define(
          "select2/defaults",
          [
            "jquery",
            "require",
            "./results",
            "./selection/single",
            "./selection/multiple",
            "./selection/placeholder",
            "./selection/allowClear",
            "./selection/search",
            "./selection/eventRelay",
            "./utils",
            "./translation",
            "./diacritics",
            "./data/select",
            "./data/array",
            "./data/ajax",
            "./data/tags",
            "./data/tokenizer",
            "./data/minimumInputLength",
            "./data/maximumInputLength",
            "./data/maximumSelectionLength",
            "./dropdown",
            "./dropdown/search",
            "./dropdown/hidePlaceholder",
            "./dropdown/infiniteScroll",
            "./dropdown/attachBody",
            "./dropdown/minimumResultsForSearch",
            "./dropdown/selectOnClose",
            "./dropdown/closeOnSelect",
            "./i18n/en"
          ],
          function(e3, t4, n5, o3, i3, s2, r, a, c, l, d, u, p, h, f, m, g, _, v, w, y, b, C, x, D, k, $2, E, j) {
            function A() {
              this.reset();
            }
            return A.prototype.apply = function(u2) {
              if (null == (u2 = e3.extend(true, {}, this.defaults, u2)).dataAdapter) {
                if (null != u2.ajax ? u2.dataAdapter = f : null != u2.data ? u2.dataAdapter = h : u2.dataAdapter = p, u2.minimumInputLength > 0 && (u2.dataAdapter = l.Decorate(u2.dataAdapter, _)), u2.maximumInputLength > 0 && (u2.dataAdapter = l.Decorate(u2.dataAdapter, v)), u2.maximumSelectionLength > 0 && (u2.dataAdapter = l.Decorate(u2.dataAdapter, w)), u2.tags && (u2.dataAdapter = l.Decorate(u2.dataAdapter, m)), null == u2.tokenSeparators && null == u2.tokenizer || (u2.dataAdapter = l.Decorate(u2.dataAdapter, g)), null != u2.query) {
                  var j2 = t4(u2.amdBase + "compat/query");
                  u2.dataAdapter = l.Decorate(u2.dataAdapter, j2);
                }
                if (null != u2.initSelection) {
                  var A2 = t4(u2.amdBase + "compat/initSelection");
                  u2.dataAdapter = l.Decorate(u2.dataAdapter, A2);
                }
              }
              if (null == u2.resultsAdapter && (u2.resultsAdapter = n5, null != u2.ajax && (u2.resultsAdapter = l.Decorate(u2.resultsAdapter, x)), null != u2.placeholder && (u2.resultsAdapter = l.Decorate(u2.resultsAdapter, C)), u2.selectOnClose && (u2.resultsAdapter = l.Decorate(u2.resultsAdapter, $2))), null == u2.dropdownAdapter) {
                if (u2.multiple) u2.dropdownAdapter = y;
                else {
                  var P = l.Decorate(y, b);
                  u2.dropdownAdapter = P;
                }
                if (0 !== u2.minimumResultsForSearch && (u2.dropdownAdapter = l.Decorate(
                  u2.dropdownAdapter,
                  k
                )), u2.closeOnSelect && (u2.dropdownAdapter = l.Decorate(
                  u2.dropdownAdapter,
                  E
                )), null != u2.dropdownCssClass || null != u2.dropdownCss || null != u2.adaptDropdownCssClass) {
                  var M = t4(u2.amdBase + "compat/dropdownCss");
                  u2.dropdownAdapter = l.Decorate(u2.dropdownAdapter, M);
                }
                u2.dropdownAdapter = l.Decorate(u2.dropdownAdapter, D);
              }
              if (null == u2.selectionAdapter) {
                if (u2.multiple ? u2.selectionAdapter = i3 : u2.selectionAdapter = o3, null != u2.placeholder && (u2.selectionAdapter = l.Decorate(
                  u2.selectionAdapter,
                  s2
                )), u2.allowClear && (u2.selectionAdapter = l.Decorate(
                  u2.selectionAdapter,
                  r
                )), u2.multiple && (u2.selectionAdapter = l.Decorate(
                  u2.selectionAdapter,
                  a
                )), null != u2.containerCssClass || null != u2.containerCss || null != u2.adaptContainerCssClass) {
                  var T = t4(u2.amdBase + "compat/containerCss");
                  u2.selectionAdapter = l.Decorate(u2.selectionAdapter, T);
                }
                u2.selectionAdapter = l.Decorate(u2.selectionAdapter, c);
              }
              if ("string" == typeof u2.language)
                if (u2.language.indexOf("-") > 0) {
                  var S = u2.language.split("-")[0];
                  u2.language = [u2.language, S];
                } else u2.language = [u2.language];
              if (e3.isArray(u2.language)) {
                var I = new d();
                u2.language.push("en");
                for (var O = u2.language, L = 0; L < O.length; L++) {
                  var W = O[L], H = {};
                  try {
                    H = d.loadPath(W);
                  } catch (e4) {
                    try {
                      W = this.defaults.amdLanguageBase + W, H = d.loadPath(W);
                    } catch (e5) {
                      u2.debug && window.console && console.warn && console.warn(
                        'Select2: The language file for "' + W + '" could not be automatically loaded. A fallback will be used instead.'
                      );
                      continue;
                    }
                  }
                  I.extend(H);
                }
                u2.translations = I;
              } else {
                var N = d.loadPath(this.defaults.amdLanguageBase + "en"), F = new d(u2.language);
                F.extend(N), u2.translations = F;
              }
              return u2;
            }, A.prototype.reset = function() {
              function t5(e4) {
                return e4.replace(/[^\u0000-\u007E]/g, function(e5) {
                  return u[e5] || e5;
                });
              }
              this.defaults = {
                amdBase: "./",
                amdLanguageBase: "./i18n/",
                closeOnSelect: true,
                debug: false,
                dropdownAutoWidth: false,
                escapeMarkup: l.escapeMarkup,
                language: j,
                matcher: function n6(o4, i4) {
                  if ("" === e3.trim(o4.term)) return i4;
                  if (i4.children && i4.children.length > 0) {
                    for (var s3 = e3.extend(true, {}, i4), r2 = i4.children.length - 1; r2 >= 0; r2--)
                      null == n6(o4, i4.children[r2]) && s3.children.splice(r2, 1);
                    return s3.children.length > 0 ? s3 : n6(o4, s3);
                  }
                  var a2 = t5(i4.text).toUpperCase(), c2 = t5(o4.term).toUpperCase();
                  return a2.indexOf(c2) > -1 ? i4 : null;
                },
                minimumInputLength: 0,
                maximumInputLength: 0,
                maximumSelectionLength: 0,
                minimumResultsForSearch: 0,
                selectOnClose: false,
                sorter: function(e4) {
                  return e4;
                },
                templateResult: function(e4) {
                  return e4.text;
                },
                templateSelection: function(e4) {
                  return e4.text;
                },
                theme: "default",
                width: "resolve"
              };
            }, A.prototype.set = function(t5, n6) {
              var o4 = {};
              o4[e3.camelCase(t5)] = n6;
              var i4 = l._convertData(o4);
              e3.extend(this.defaults, i4);
            }, new A();
          }
        ), t3.define(
          "select2/options",
          ["require", "jquery", "./defaults", "./utils"],
          function(e3, t4, n5, o3) {
            function i3(t5, i4) {
              if (this.options = t5, null != i4 && this.fromElement(i4), this.options = n5.apply(this.options), i4 && i4.is("input")) {
                var s2 = e3(this.get("amdBase") + "compat/inputData");
                this.options.dataAdapter = o3.Decorate(
                  this.options.dataAdapter,
                  s2
                );
              }
            }
            return i3.prototype.fromElement = function(e4) {
              var n6 = ["select2"];
              null == this.options.multiple && (this.options.multiple = e4.prop("multiple")), null == this.options.disabled && (this.options.disabled = e4.prop("disabled")), null == this.options.language && (e4.prop("lang") ? this.options.language = e4.prop("lang").toLowerCase() : e4.closest("[lang]").prop("lang") && (this.options.language = e4.closest("[lang]").prop("lang"))), null == this.options.dir && (e4.prop("dir") ? this.options.dir = e4.prop("dir") : e4.closest("[dir]").prop("dir") ? this.options.dir = e4.closest("[dir]").prop("dir") : this.options.dir = "ltr"), e4.prop("disabled", this.options.disabled), e4.prop("multiple", this.options.multiple), e4.data("select2Tags") && (this.options.debug && window.console && console.warn && console.warn(
                'Select2: The `data-select2-tags` attribute has been changed to use the `data-data` and `data-tags="true"` attributes and will be removed in future versions of Select2.'
              ), e4.data("data", e4.data("select2Tags")), e4.data("tags", true)), e4.data("ajaxUrl") && (this.options.debug && window.console && console.warn && console.warn(
                "Select2: The `data-ajax-url` attribute has been changed to `data-ajax--url` and support for the old attribute will be removed in future versions of Select2."
              ), e4.attr("ajax--url", e4.data("ajaxUrl")), e4.data("ajax--url", e4.data("ajaxUrl")));
              var i4;
              i4 = t4.fn.jquery && "1." == t4.fn.jquery.substr(0, 2) && e4[0].dataset ? t4.extend(true, {}, e4[0].dataset, e4.data()) : e4.data();
              var s2 = t4.extend(true, {}, i4);
              for (var r in s2 = o3._convertData(s2))
                t4.inArray(r, n6) > -1 || (t4.isPlainObject(this.options[r]) ? t4.extend(this.options[r], s2[r]) : this.options[r] = s2[r]);
              return this;
            }, i3.prototype.get = function(e4) {
              return this.options[e4];
            }, i3.prototype.set = function(e4, t5) {
              this.options[e4] = t5;
            }, i3;
          }
        ), t3.define(
          "select2/core",
          ["jquery", "./options", "./utils", "./keys"],
          function(e3, t4, n5, o3) {
            var i3 = function(e4, n6) {
              null != e4.data("select2") && e4.data("select2").destroy(), this.$element = e4, this.id = this._generateId(e4), n6 = n6 || {}, this.options = new t4(n6, e4), i3.__super__.constructor.call(this);
              var o4 = e4.attr("tabindex") || 0;
              e4.data("old-tabindex", o4), e4.attr("tabindex", "-1");
              var s2 = this.options.get("dataAdapter");
              this.dataAdapter = new s2(e4, this.options);
              var r = this.render();
              this._placeContainer(r);
              var a = this.options.get("selectionAdapter");
              this.selection = new a(e4, this.options), this.$selection = this.selection.render(), this.selection.position(this.$selection, r);
              var c = this.options.get("dropdownAdapter");
              this.dropdown = new c(e4, this.options), this.$dropdown = this.dropdown.render(), this.dropdown.position(this.$dropdown, r);
              var l = this.options.get("resultsAdapter");
              this.results = new l(e4, this.options, this.dataAdapter), this.$results = this.results.render(), this.results.position(this.$results, this.$dropdown);
              var d = this;
              this._bindAdapters(), this._registerDomEvents(), this._registerDataEvents(), this._registerSelectionEvents(), this._registerDropdownEvents(), this._registerResultsEvents(), this._registerEvents(), this.dataAdapter.current(function(e5) {
                d.trigger("selection:update", { data: e5 });
              }), e4.addClass("select2-hidden-accessible"), e4.attr("aria-hidden", "true"), this._syncAttributes(), e4.data("select2", this);
            };
            return n5.Extend(i3, n5.Observable), i3.prototype._generateId = function(e4) {
              return "select2-" + (null != e4.attr("id") ? e4.attr("id") : null != e4.attr("name") ? e4.attr("name") + "-" + n5.generateChars(2) : n5.generateChars(4)).replace(/(:|\.|\[|\]|,)/g, "");
            }, i3.prototype._placeContainer = function(e4) {
              e4.insertAfter(this.$element);
              var t5 = this._resolveWidth(
                this.$element,
                this.options.get("width")
              );
              null != t5 && e4.css("width", t5);
            }, i3.prototype._resolveWidth = function(e4, t5) {
              var n6 = /^width:(([-+]?([0-9]*\.)?[0-9]+)(px|em|ex|%|in|cm|mm|pt|pc))/i;
              if ("resolve" == t5) {
                var o4 = this._resolveWidth(e4, "style");
                return null != o4 ? o4 : this._resolveWidth(e4, "element");
              }
              if ("element" == t5) {
                var i4 = e4.outerWidth(false);
                return i4 <= 0 ? "auto" : i4 + "px";
              }
              if ("style" == t5) {
                var s2 = e4.attr("style");
                if ("string" != typeof s2) return null;
                for (var r = s2.split(";"), a = 0, c = r.length; a < c; a += 1) {
                  var l = r[a].replace(/\s/g, "").match(n6);
                  if (null !== l && l.length >= 1) return l[1];
                }
                return null;
              }
              return t5;
            }, i3.prototype._bindAdapters = function() {
              this.dataAdapter.bind(this, this.$container), this.selection.bind(this, this.$container), this.dropdown.bind(this, this.$container), this.results.bind(this, this.$container);
            }, i3.prototype._registerDomEvents = function() {
              var t5 = this;
              this.$element.on("change.select2", function() {
                t5.dataAdapter.current(function(e4) {
                  t5.trigger("selection:update", { data: e4 });
                });
              }), this.$element.on("focus.select2", function(e4) {
                t5.trigger("focus", e4);
              }), this._syncA = n5.bind(this._syncAttributes, this), this._syncS = n5.bind(this._syncSubtree, this), this.$element[0].attachEvent && this.$element[0].attachEvent(
                "onpropertychange",
                this._syncA
              );
              var o4 = window.MutationObserver || window.WebKitMutationObserver || window.MozMutationObserver;
              null != o4 ? (this._observer = new o4(function(n6) {
                e3.each(n6, t5._syncA), e3.each(n6, t5._syncS);
              }), this._observer.observe(this.$element[0], {
                attributes: true,
                childList: true,
                subtree: false
              })) : this.$element[0].addEventListener && (this.$element[0].addEventListener(
                "DOMAttrModified",
                t5._syncA,
                false
              ), this.$element[0].addEventListener(
                "DOMNodeInserted",
                t5._syncS,
                false
              ), this.$element[0].addEventListener(
                "DOMNodeRemoved",
                t5._syncS,
                false
              ));
            }, i3.prototype._registerDataEvents = function() {
              var e4 = this;
              this.dataAdapter.on("*", function(t5, n6) {
                e4.trigger(t5, n6);
              });
            }, i3.prototype._registerSelectionEvents = function() {
              var t5 = this, n6 = ["toggle", "focus"];
              this.selection.on("toggle", function() {
                t5.toggleDropdown();
              }), this.selection.on("focus", function(e4) {
                t5.focus(e4);
              }), this.selection.on("*", function(o4, i4) {
                -1 === e3.inArray(o4, n6) && t5.trigger(o4, i4);
              });
            }, i3.prototype._registerDropdownEvents = function() {
              var e4 = this;
              this.dropdown.on("*", function(t5, n6) {
                e4.trigger(t5, n6);
              });
            }, i3.prototype._registerResultsEvents = function() {
              var e4 = this;
              this.results.on("*", function(t5, n6) {
                e4.trigger(t5, n6);
              });
            }, i3.prototype._registerEvents = function() {
              var t5 = this;
              this.on("open", function() {
                t5.$container.addClass("select2-container--open");
              }), this.on("close", function() {
                t5.$container.removeClass("select2-container--open");
              }), this.on("enable", function() {
                t5.$container.removeClass("select2-container--disabled");
              }), this.on("disable", function() {
                t5.$container.addClass("select2-container--disabled");
              }), this.on("blur", function() {
                t5.$container.removeClass("select2-container--focus");
              }), this.on("query", function(e4) {
                t5.isOpen() || t5.trigger("open", {}), this.dataAdapter.query(e4, function(n6) {
                  t5.trigger("results:all", { data: n6, query: e4 });
                });
              }), this.on("query:append", function(e4) {
                this.dataAdapter.query(e4, function(n6) {
                  t5.trigger("results:append", { data: n6, query: e4 });
                });
              }), this.on("open", function() {
                setTimeout(function() {
                  t5.focusOnActiveElement();
                }, 1);
              }), e3(document).on("keydown", function(e4) {
                var n6 = e4.which;
                if (t5.isOpen()) {
                  n6 === o3.ESC || n6 === o3.TAB || n6 === o3.UP && e4.altKey ? (t5.close(), e4.preventDefault()) : n6 === o3.ENTER ? (t5.trigger("results:select", {}), e4.preventDefault()) : n6 === o3.SPACE && e4.ctrlKey ? (t5.trigger("results:toggle", {}), e4.preventDefault()) : n6 === o3.UP ? (t5.trigger("results:previous", {}), e4.preventDefault()) : n6 === o3.DOWN && (t5.trigger("results:next", {}), e4.preventDefault());
                  var i4 = t5.$dropdown.find(".select2-search__field");
                  i4.length || (i4 = t5.$container.find(".select2-search__field")), n6 === o3.DOWN || n6 === o3.UP ? t5.focusOnActiveElement() : (i4.focus(), setTimeout(function() {
                    t5.focusOnActiveElement();
                  }, 1e3));
                } else
                  t5.hasFocus() && (n6 !== o3.ENTER && n6 !== o3.SPACE && n6 !== o3.DOWN || (t5.open(), e4.preventDefault()));
              });
            }, i3.prototype.focusOnActiveElement = function() {
              this.isOpen() && !n5.isTouchscreen() && this.$results.find("li.select2-results__option--highlighted").focus();
            }, i3.prototype._syncAttributes = function() {
              this.options.set(
                "disabled",
                this.$element.prop("disabled")
              ), this.options.get("disabled") ? (this.isOpen() && this.close(), this.trigger("disable", {})) : this.trigger("enable", {});
            }, i3.prototype._syncSubtree = function(e4, t5) {
              var n6 = false, o4 = this;
              if (!e4 || !e4.target || "OPTION" === e4.target.nodeName || "OPTGROUP" === e4.target.nodeName) {
                if (t5)
                  if (t5.addedNodes && t5.addedNodes.length > 0)
                    for (var i4 = 0; i4 < t5.addedNodes.length; i4++)
                      t5.addedNodes[i4].selected && (n6 = true);
                  else
                    t5.removedNodes && t5.removedNodes.length > 0 && (n6 = true);
                else n6 = true;
                n6 && this.dataAdapter.current(function(e5) {
                  o4.trigger("selection:update", { data: e5 });
                });
              }
            }, i3.prototype.trigger = function(e4, t5) {
              var n6 = i3.__super__.trigger, o4 = {
                open: "opening",
                close: "closing",
                select: "selecting",
                unselect: "unselecting"
              };
              if (void 0 === t5 && (t5 = {}), e4 in o4) {
                var s2 = o4[e4], r = { prevented: false, name: e4, args: t5 };
                if (n6.call(this, s2, r), r.prevented)
                  return void (t5.prevented = true);
              }
              n6.call(this, e4, t5);
            }, i3.prototype.toggleDropdown = function() {
              this.options.get("disabled") || (this.isOpen() ? this.close() : this.open());
            }, i3.prototype.open = function() {
              this.isOpen() || this.trigger("query", {});
            }, i3.prototype.close = function() {
              this.isOpen() && this.trigger("close", {});
            }, i3.prototype.isOpen = function() {
              return this.$container.hasClass("select2-container--open");
            }, i3.prototype.hasFocus = function() {
              return this.$container.hasClass("select2-container--focus");
            }, i3.prototype.focus = function(e4) {
              this.hasFocus() || (this.$container.addClass("select2-container--focus"), this.trigger("focus", {}));
            }, i3.prototype.enable = function(e4) {
              this.options.get("debug") && window.console && console.warn && console.warn(
                'Select2: The `select2("enable")` method has been deprecated and will be removed in later Select2 versions. Use $element.prop("disabled") instead.'
              ), null != e4 && 0 !== e4.length || (e4 = [true]);
              var t5 = !e4[0];
              this.$element.prop("disabled", t5);
            }, i3.prototype.data = function() {
              this.options.get("debug") && arguments.length > 0 && window.console && console.warn && console.warn(
                'Select2: Data can no longer be set using `select2("data")`. You should consider setting the value instead using `$element.val()`.'
              );
              var e4 = [];
              return this.dataAdapter.current(function(t5) {
                e4 = t5;
              }), e4;
            }, i3.prototype.val = function(t5) {
              if (this.options.get("debug") && window.console && console.warn && console.warn(
                'Select2: The `select2("val")` method has been deprecated and will be removed in later Select2 versions. Use $element.val() instead.'
              ), null == t5 || 0 === t5.length)
                return this.$element.val();
              var n6 = t5[0];
              e3.isArray(n6) && (n6 = e3.map(n6, function(e4) {
                return e4.toString();
              })), this.$element.val(n6).trigger("change");
            }, i3.prototype.destroy = function() {
              this.$container.remove(), this.$element[0].detachEvent && this.$element[0].detachEvent(
                "onpropertychange",
                this._syncA
              ), null != this._observer ? (this._observer.disconnect(), this._observer = null) : this.$element[0].removeEventListener && (this.$element[0].removeEventListener(
                "DOMAttrModified",
                this._syncA,
                false
              ), this.$element[0].removeEventListener(
                "DOMNodeInserted",
                this._syncS,
                false
              ), this.$element[0].removeEventListener(
                "DOMNodeRemoved",
                this._syncS,
                false
              )), this._syncA = null, this._syncS = null, this.$element.off(".select2"), this.$element.attr(
                "tabindex",
                this.$element.data("old-tabindex")
              ), this.$element.removeClass("select2-hidden-accessible"), this.$element.attr("aria-hidden", "false"), this.$element.removeData("select2"), this.dataAdapter.destroy(), this.selection.destroy(), this.dropdown.destroy(), this.results.destroy(), this.dataAdapter = null, this.selection = null, this.dropdown = null, this.results = null;
            }, i3.prototype.render = function() {
              var t5 = e3(
                '<span class="select2 select2-container"><span class="selection"></span><span class="dropdown-wrapper" aria-hidden="true"></span></span>'
              );
              return t5.attr("dir", this.options.get("dir")), this.$container = t5, this.$container.addClass(
                "select2-container--" + this.options.get("theme")
              ), t5.data("element", this.$element), t5;
            }, i3;
          }
        ), t3.define("jquery-mousewheel", ["jquery"], function(e3) {
          return e3;
        }), t3.define(
          "jquery.select2",
          [
            "jquery",
            "jquery-mousewheel",
            "./select2/core",
            "./select2/defaults"
          ],
          function(e3, t4, n5, o3) {
            if (null == e3.fn.selectWoo) {
              var i3 = ["open", "close", "destroy"];
              e3.fn.selectWoo = function(t5) {
                if ("object" == typeof (t5 = t5 || {}))
                  return this.each(function() {
                    var o5 = e3.extend(true, {}, t5);
                    new n5(e3(this), o5);
                  }), this;
                if ("string" == typeof t5) {
                  var o4, s2 = Array.prototype.slice.call(arguments, 1);
                  return this.each(function() {
                    var n6 = e3(this).data("select2");
                    null == n6 && window.console && console.error && console.error(
                      "The select2('" + t5 + "') method was called on an element that is not using Select2."
                    ), o4 = n6[t5].apply(n6, s2);
                  }), e3.inArray(t5, i3) > -1 ? this : o4;
                }
                throw new Error("Invalid arguments for Select2: " + t5);
              };
            }
            return null != e3.fn.select2 && null != e3.fn.select2.defaults && (e3.fn.selectWoo.defaults = e3.fn.select2.defaults), null == e3.fn.selectWoo.defaults && (e3.fn.selectWoo.defaults = o3), e3.fn.select2 = e3.fn.select2 || e3.fn.selectWoo, n5;
          }
        ), { define: t3.define, require: t3.require };
      })(), n3 = t2.require("jquery.select2");
      return e2.fn.select2.amd = t2, e2.fn.selectWoo.amd = t2, n3;
    }, void 0 === (s = o.apply(t, i)) || (e.exports = s);
  }

  // src/js/admin/modules/code-type-picker.js
  function module695() {
    jQuery(function(e) {
      HancodeCodeTypePicker.init();
    }), window.HancodeCodeTypePicker = /* @__PURE__ */ (function(e, t, n2) {
      const o = {
        hidePicker: function() {
          o.body.removeClass("hancode-code-type-picker-visible");
        },
        findElements: function() {
          o.snippet_type_dropdown = n2("#hancode_snippet_type"), o.snippet_type_holder = n2("#hancode_snippet_type-holder"), o.backdrop = n2("#hancode-code-type-picker-backdrop"), o.close = n2("#hancode-close-code-type-picker"), o.body = n2("body"), o.code_type_list = n2("#hancode-code-type-list");
        },
        init: function() {
          o.findElements();
          const e2 = new URLSearchParams(t.location.search);
          o.body.hasClass("hancode-new-snippet") && !e2.has("ai_generate") && o.showPicker(), o.snippet_type_holder.click(function(e3) {
            e3.preventDefault(), e3.stopPropagation(), o.showPicker();
          }), o.backdrop.click(function() {
            o.hidePicker();
          }), o.close.click(function() {
            o.hidePicker();
          }), o.code_type_list.on("click", ".hancode-code-type", function(e3) {
            e3.preventDefault();
            const t2 = n2(this).data("code-type");
            o.snippet_type_dropdown.val(t2).trigger("change"), n2(".hancode-code-type").removeClass(
              "hancode-code-type-selected"
            ), n2(this).addClass("hancode-code-type-selected"), o.hidePicker();
          });
        },
        showPicker: function() {
          o.code_type_list.find(".hancode-code-type").each(function() {
            n2(this).data("code-type") === o.snippet_type_dropdown.val() ? n2(this).addClass("hancode-code-type-selected") : n2(this).removeClass("hancode-code-type-selected");
          }), o.body.addClass("hancode-code-type-picker-visible");
        }
      };
      return o;
    })(document, window, jQuery);
  }

  // src/js/admin/modules/admin-library.js
  function module719() {
    (window.HancodeAdminLibrary || (function(e, t, n2) {
      const o = {
        l10n: hancode,
        init: function() {
          o.should_init() && (o.find_elements(), o.init_preview(), o.init_ai_button());
        },
        should_init: () => n2(".hancode-library-preview-button").length > 0,
        find_elements() {
          o.library_list = n2(".hancode-items-list"), o.code_preview_use = n2("#hancode-preview-use-code"), o.code_preview_edit = n2("#hancode-preview-edit-snippet"), o.code_preview_updated = n2("#hancode-preview-updated"), o.code_preview_title = n2("#hancode-preview-title");
        },
        init_preview() {
          o.library_list.on(
            "click",
            ".hancode-library-preview-button",
            function(e2) {
              e2.preventDefault();
              const t2 = n2(this).parent().find(".hancode-item-use-button"), i = n2(this).closest(".hancode-list-item").data("id"), s = n2(this).closest(".hancode-items-list").data("type");
              o.show_code_preview(i, t2.attr("href"), s), o.code_preview_use.text(t2.text());
            }
          ), n2(".hancode-close-modal, .hancode-modal-overlay").on(
            "click",
            function() {
              n2("body").removeClass("hancode-show-modal");
            }
          );
        },
        show_code_preview(e2, t2, i = "library") {
          const s = ("library" === i ? o.l10n.library.snippets : o.l10n.library.mysnippets).find((t3) => t3.library_id === e2);
          HancodeAdminCodeEditor.switch_code_mode(
            "hancode-code-preview",
            s.code_type
          ), HancodeAdminCodeEditor.set_value("hancode-code-preview", s.code), o.code_preview_use.attr("href", t2), o.code_preview_title.text(s.title), "mylibrary" === i ? (n2(".hancode-my-library-buttons").show(), o.code_preview_edit.attr("href", o.l10n.cloud_edit_url + e2)) : n2(".hancode-my-library-buttons").hide(), o.code_preview_updated && o.code_preview_updated.text(s.updated_text), n2("body").addClass("hancode-show-modal"), HancodeAdminCodeEditor.refresh("hancode-code-preview");
          const r = HancodeAdminCodeEditor.get_editor("hancode-code-preview");
          r && (r.scrollTo(0, 0), r.setCursor(0, 0));
        },
        init_ai_button() {
          n2(".hancode-library-item-ai-not-available").on("click", function(e2) {
            e2.preventDefault(), e2.stopPropagation(), HancodeAdminNotices.show_pro_notice(
              o.l10n.ai_title,
              o.l10n.ai_text,
              o.l10n.ai_url,
              o.l10n.ai_button
            );
          });
        }
      };
      return o;
    })(document, window, jQuery)).init();
  }

  // src/js/admin/modules/shortcode-locations.js
  function module790() {
    const e = window.HancodeShortcodeLocations || /* @__PURE__ */ (function(e2, t, n2) {
      const o = {
        init: function() {
          if (!hancode || !hancode.nonce) return;
          const t2 = e2.getElementById("hancode-find-locations");
          t2 && o.bindEvents(t2);
        },
        bindEvents(e3) {
          e3.addEventListener("click", o.handleButtonClick);
        },
        handleButtonClick() {
          const t2 = e2.getElementById("hancode-locations-list");
          t2.innerHTML = "";
          let o2 = 1, i = true;
          const s = () => {
            i && n2.ajax({
              url: ajaxurl,
              type: "POST",
              data: {
                action: "hancode_get_shortcode_locations",
                _wpnonce: hancode.nonce,
                snippet_id: hancode.snippet_id,
                page: o2
              },
              success: function(e3) {
                var _a;
                e3.success && e3.data ? (t2.innerHTML += e3.data.html, i = e3.data.has_more, o2++, i && s()) : (t2.innerHTML = '<div class="hancode-notice hancode-notice-error">' + (((_a = e3.data) == null ? void 0 : _a.message) || hancode.text.error) + "</div>", i = false);
              },
              error: function() {
                t2.innerHTML = '<div class="hancode-notice hancode-notice-error">' + hancode.text.error + "</div>", i = false;
              }
            });
          };
          s();
        }
      };
      return o;
    })(document, window, jQuery);
    document.addEventListener("DOMContentLoaded", e.init);
  }

  // src/js/admin/modules/smart-tags.js
  function module799() {
    jQuery(function(e) {
      const t = e(".hancode-smart-tags");
      let n2;
      function o() {
        n2.removeClass("hancode-smart-tags-open"), e(document).off("click.hancode");
      }
      t.on("click", ".hancode-smart-tags-toggle", function(t2) {
        t2.preventDefault();
        const i = e(this).closest(".hancode-smart-tags");
        i.toggleClass("hancode-smart-tags-open"), n2 = i, e(document).on("click.hancode", function(t3) {
          e(t3.target).closest(".hancode-smart-tags").length || o();
        }), i.hasClass("hancode-smart-tags-open") && i.find(".hancode-smart-tags-search-input").focus();
      }), t.on("hancode_close_smart_tags_dropdown", o), t.on("input", ".hancode-smart-tags-search-input", function() {
        const t2 = e(this).val().toLowerCase(), n3 = e(this).closest(".hancode-smart-tags-dropdown"), o2 = n3.find(".hancode-smart-tags-category"), i = n3.find(".hancode-smart-tags-no-results");
        let s = 0;
        o2.each(function() {
          const n4 = e(this), o3 = n4.find(".hancode-smart-tag-category-label"), i2 = n4.find("li:not(.hancode-smart-tag-category-label)");
          let r = false;
          i2.each(function() {
            const n5 = e(this);
            -1 !== n5.text().toLowerCase().indexOf(t2) ? (n5.show(), r = true, s++) : n5.hide();
          }), r ? (n4.show(), o3.show()) : n4.hide();
        }), 0 === s && "" !== t2 ? i.show() : i.hide();
      }), t.on("hancode_close_smart_tags_dropdown", function() {
        const e2 = n2.find(".hancode-smart-tags-search-input");
        e2.length && (e2.val(""), e2.trigger("input"));
      }), "undefined" != typeof HancodeSnippetManager && t.on("click", ".hancode-insert-smart-tag", function(t2) {
        const n3 = e(this).closest(".hancode-smart-tags-dropdown"), o2 = n3.data("upgrade-title");
        if (o2)
          return t2.preventDefault(), t2.stopImmediatePropagation(), HancodeSnippetManager.show_pro_notice(
            o2,
            n3.data("upgrade-text"),
            n3.data("upgrade-link"),
            n3.data("upgrade-button")
          ), false;
      });
    });
  }

  // src/js/admin/modules/library-auth.js
  function module866() {
    (window.HancodeLibraryAuth || (function(e, t, n2) {
      const o = {
        i18n: t.hancode,
        init: function() {
          o.load_elements(), o.add_event_listeners(), t.HancodeLibraryAuth = o;
        },
        load_elements() {
          o.auth_delete_button = n2(".hancode-delete-auth");
        },
        add_event_listeners() {
          n2(e).on("click", ".hancode-start-auth", function(e2) {
            e2.preventDefault(), o.start_auth(n2(this));
          }), o.auth_delete_button.on("click", function(e2) {
            e2.preventDefault(), o.delete_auth();
          }), t.addEventListener(
            "message",
            (e2) => {
              e2.isTrusted && o.store_auth(e2.data, e2.origin);
            },
            false
          );
        },
        start_auth(e2) {
          let i = t.open(
            o.i18n.connect_url,
            "_blank",
            "location=no,width=500,height=730,scrollbars=0"
          );
          null === i ? n2.confirm({
            title: "Your browser blocked the authorization window from opening. Please check your popup settings.",
            type: "blue",
            theme: "modern no-content",
            buttons: {
              ok: {
                text: "Ok",
                btnClass: "hancode-btn-confirm",
                action: function() {
                }
              }
            }
          }) : i.focus();
        },
        delete_auth() {
          const e2 = o.show_please_wait();
          n2.post(
            ajaxurl,
            {
              action: "hancode_library_delete_auth",
              _ajax_nonce: o.i18n.nonce,
              multisite: o.i18n.multisite
            },
            function(o2) {
              e2.close(), o2.success ? t.location.reload() : n2.confirm({
                title: "Error!",
                content: "There was an issue processing your request.",
                buttons: { ok: function() {
                } }
              });
            }
          );
        },
        store_auth(e2, i) {
          if (void 0 === e2.key || void 0 === e2.username) return;
          const s = void 0 !== e2.deploy_snippet_id ? e2.deploy_snippet_id : 0, r = o.show_please_wait(), a = void 0 !== e2.requires_passkey && e2.requires_passkey ? 1 : 0, c = void 0 !== e2.rp_id ? e2.rp_id : "", l = void 0 !== e2.authorized_public_keys ? JSON.stringify(e2.authorized_public_keys) : "";
          n2.post(
            ajaxurl,
            {
              action: "hancode_library_store_auth",
              key: e2.key,
              username: e2.username,
              webhook_secret: e2.webhook_secret,
              client_id: e2.client_id,
              deploy_snippet_id: s,
              origin: i,
              requires_passkey: a,
              rp_id: c,
              authorized_public_keys: l,
              _ajax_nonce: o.i18n.nonce,
              multisite: o.i18n.multisite
            },
            function(e3) {
              if (r.close(), e3.success) {
                let o2 = '<div class="lds-dual-ring"></div>';
                n2.confirm({
                  title: e3.data.title,
                  content: e3.data.text + o2,
                  closeIcon: false,
                  theme: "modern loader-spinner-completed",
                  buttons: false,
                  boxWidth: "600px",
                  onOpen: function() {
                    const e4 = this;
                    setTimeout(function() {
                      e4.close(), t.location.reload();
                    }, 2e3);
                  }
                });
              }
            }
          );
        },
        show_please_wait: () => n2.confirm({
          title: o.i18n.please_wait,
          closeIcon: false,
          content: '<div class="lds-dual-ring"></div>',
          boxWidth: "600px",
          theme: "modern loader-spinner",
          buttons: { close: { isHidden: true } },
          onOpenBefore: function() {
            this.buttons.close.hide(), this.$content.parent().addClass("jconfirm-loading");
          },
          onClose: function() {
            this.$content.parent().removeClass("jconfirm-loading");
          }
        })
      };
      return o;
    })(document, window, jQuery)).init();
  }

  // src/js/admin/modules/admin-tools.js
  function module875() {
    (window.HancodeAdminTools || (function(e, t, n2) {
      const o = {
        i18n: t.hancode,
        init: function() {
          o.should_init() && (o.find_elements(), o.init_importer(), o.init_ssl_verify(), o.init_confirm_delete_log());
        },
        should_init: () => n2("body").hasClass("hancode-tools"),
        find_elements() {
          o.importer_button = n2("#hancode-importer-snippets-submit"), o.$import_progress = n2("#hancode-importer-process"), o.provider = n2("#hancode-importer-provider").val(), o.status_update = n2("#hancode-importer-status-update").html();
        },
        init_importer() {
          o.importer_button.on("click", function(e2) {
            e2.preventDefault();
            const t2 = n2("#hancode-importer-snippets input:checked");
            if (t2.length) {
              const e3 = [];
              t2.each(function() {
                e3.push(n2(this).val());
              }), o.import_snippets(e3);
            }
          });
        },
        import_snippets(e2) {
          o.$import_progress.find(".snippet-total").text(e2.length), o.$import_progress.find(".snippet-current").text("1"), n2("#hancode-importer-snippets").hide(), o.$import_progress.show(), o.import_queue = e2, o.imported = 0, o.import_snippet();
        },
        import_snippet() {
          const e2 = o.import_queue[0];
          n2.post(ajaxurl, {
            action: "hancode_import_snippet_" + o.provider,
            snippet_id: e2,
            _wpnonce: hancode.nonce
          }).done(function(e3) {
            if (e3.success) {
              o.import_queue.shift(), o.imported++;
              const t2 = n2(o.status_update);
              t2.find(".name span").text(e3.data.name), t2.find(".actions a").attr("href", e3.data.edit), o.$import_progress.find(".status").prepend(t2), o.$import_progress.find(".status").show(), 0 === o.import_queue.length ? (o.$import_progress.find(".process-count").hide(), o.$import_progress.find(".snippets-completed").text(o.imported), o.$import_progress.find(".process-completed").show()) : (o.$import_progress.find(".snippet-current").text(o.imported + 1), o.import_snippet());
            }
          });
        },
        init_ssl_verify() {
          n2(e).on("click", "#hancode-ssl-verify", function(e2) {
            e2.preventDefault(), o.verify_ssl();
          });
        },
        verify_ssl() {
          const e2 = n2("#hancode-ssl-verify"), t2 = e2.text(), o2 = e2.outerWidth(), i = e2.parent(), s = { action: "hancode_verify_ssl", nonce: hancode.nonce };
          e2.css("width", o2).prop("disabled", true).text(hancode.testing), n2.post(ajaxurl, s, function(n3) {
            console.log(n3), i.find(".hancode-alert, .hancode-ssl-error").remove(), n3.success && e2.before(
              '<div class="hancode-alert hancode-alert-success">' + n3.data.msg + "</div>"
            ), !n3.success && n3.data.msg && e2.before(
              '<div class="hancode-alert hancode-alert-danger">' + n3.data.msg + "</div>"
            ), !n3.success && n3.data.debug && e2.before(
              '<div class="hancode-ssl-error pre-error">' + n3.data.debug + "</div>"
            ), e2.css("width", o2).prop("disabled", false).text(t2);
          });
        },
        init_confirm_delete_log() {
          n2(".hancode-delete-log").on("click", function(e2) {
            return e2.stopPropagation(), t.confirm(o.i18n.confirm_delete_log);
          });
        }
      };
      return o;
    })(document, window, jQuery)).init();
  }

  // src/js/admin/modules/plugins.js
  function module960() {
    window.HancodePlugins = window.HancodePlugins || (function(e, t, n2) {
      const o = {
        l18n: t.hancode,
        init: function() {
          o.should_init() && o.init_install();
        },
        should_init: () => (o.$install_buttons = n2(".hancode-button-install-plugin"), o.$install_buttons.length > 0),
        init_install() {
          o.$install_buttons.on("click", function(e2) {
            e2.preventDefault();
            const t2 = n2(this);
            o.install_plugin(t2);
          });
        },
        install_plugin(e2) {
          const i = e2.data("slug");
          i && (o.show_button_spinner(e2), n2.post(
            ajaxurl,
            {
              action: "hancode_install_plugin",
              slug: i,
              _wpnonce: hancode.nonce,
              multisite: o.l18n.multisite
            },
            function(i2) {
              if (i2.success) t.location.reload();
              else if (o.hide_button_spinner(e2), i2.data.message) {
                const e3 = "<div class='excl-mark'>!</div>";
                n2.confirm({
                  title: false,
                  content: e3 + i2.data.message,
                  type: "blue",
                  buttons: {
                    ok: {
                      text: o.l18n.ok,
                      btnClass: "hancode-btn-confirm",
                      action: function() {
                      }
                    }
                  }
                });
              }
            }
          ));
        },
        show_button_spinner(e2) {
          t.HancodeSpinner.show_button_spinner(e2);
        },
        hide_button_spinner(e2) {
          t.HancodeSpinner.hide_button_spinner(e2);
        }
      };
      return o;
    })(document, window, jQuery), HancodePlugins.init();
  }

  // src/js/admin/modules/settings.js
  function module967() {
    (window.HancodeAdminSettings || /* @__PURE__ */ (function(e, t, n2) {
      const o = {
        init: function() {
          o.should_init() && (o.init_auto_height_toggle(), o.init_select2());
        },
        should_init: () => n2("body").hasClass("hancode-settings"),
        init_auto_height_toggle() {
          const e2 = n2("#editor_height_auto"), t2 = n2("#hancode-editor-height");
          e2.on("change", function() {
            n2(this).is(":checked") ? t2.prop("disabled", true) : t2.prop("disabled", false);
          });
        },
        init_select2() {
          n2(".hancode-select2").selectWoo();
        }
      };
      return o;
    })(document, window, jQuery)).init();
  }

  // src/js/admin/modules/object-assign-polyfill.js
  function module990() {
    "use strict";
    "function" != typeof Object.assign && (Object.assign = function(e) {
      for (var t = [], n2 = 1; n2 < arguments.length; n2++)
        t[n2 - 1] = arguments[n2];
      if (!e) throw TypeError("Cannot convert undefined or null to object");
      for (var o = function(t2) {
        t2 && Object.keys(t2).forEach(function(n3) {
          return e[n3] = t2[n3];
        });
      }, i = 0, s = t; i < s.length; i++)
        o(s[i]);
      return e;
    });
  }

  // src/js/admin/index.js
  var modules = {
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
    990: module990
  };
  var n = createRuntime(modules);
  function bootstrap() {
    "use strict";
    n(350), n(75), n(474), n(145), n(632);
    const e = window.HancodeSnippetManager || (function(e2, t2, n2) {
      const o2 = {
        editor_id: "hancode_snippet_code",
        unload_set: false,
        pending_text_sync: null,
        tinymce_retries: 0,
        icon_lock: '<svg width="22" height="28" viewBox="0 0 22 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M19 9.33333H17.6666V6.66667C17.6666 2.98667 14.68 0 11 0C7.31998 0 4.33331 2.98667 4.33331 6.66667V9.33333H2.99998C1.53331 9.33333 0.333313 10.5333 0.333313 12V25.3333C0.333313 26.8 1.53331 28 2.99998 28H19C20.4666 28 21.6666 26.8 21.6666 25.3333V12C21.6666 10.5333 20.4666 9.33333 19 9.33333ZM6.99998 6.66667C6.99998 4.45333 8.78665 2.66667 11 2.66667C13.2133 2.66667 15 4.45333 15 6.66667V9.33333H6.99998V6.66667ZM19 25.3333H2.99998V12H19V25.3333ZM11 21.3333C12.4666 21.3333 13.6666 20.1333 13.6666 18.6667C13.6666 17.2 12.4666 16 11 16C9.53331 16 8.33331 17.2 8.33331 18.6667C8.33331 20.1333 9.53331 21.3333 11 21.3333Z" fill="#8A8A8A"/></svg>',
        l10n: hancode,
        saving_height: false,
        init: function() {
          o2.should_init() && (t2.HancodeSnippetManager = o2, o2.find_elements(), o2.init_location_picker(), o2.init_location_click(), o2.prevent_multi_button_click(), o2.init_snippet_type_switcher(), o2.init_auto_insert_toggle(), o2.init_dynamic_hide(), o2.init_copy_target(), o2.init_tags_picker(), o2.init_metabox_toggler(), o2.init_select2(), o2.init_tinymce_listener(), o2.unload_change_listener(), o2.init_conditional_logic_notice(), o2.init_shortcode_attributes(), o2.update_smart_tags_attributes(), o2.restore_cursor_position(), o2.maybe_highlight_error_line(), o2.init_edit_lock(), o2.editor_resizer(), o2.keyboard_shortcuts(), o2.update_available_locations(o2.switcher.val(), false));
        },
        should_init: function() {
          return null !== e2.getElementById(o2.editor_id);
        },
        find_elements() {
          o2.location_dropdown = n2("#hancode_auto_insert_location"), o2.switcher = n2(e2.getElementById("hancode_snippet_type")), o2.$body = n2("body"), o2.$text_editor = "undefined" != typeof tinymce && tinymce.get("hancode_snippet_text"), o2.$selected_location_display = n2(
            "#hancode-selected-location-display"
          ), o2.code_type = o2.switcher.val();
        },
        init_snippet_type_switcher: function() {
          o2.switcher.on("change", function() {
            let e3 = o2.switcher.val();
            if (o2.flush_text_editor_sync(), o2.set_before_unload(), t2.HancodeAdminCodeEditor.switch_code_mode(
              o2.editor_id,
              n2(this).val(),
              n2(this).find(":selected").data("mode"),
              n2(this).find(":selected").data("lint")
            ), o2.$body.removeClass("hancode-code-type-" + o2.code_type), o2.$body.addClass("hancode-code-type-" + n2(this).val()), o2.is_text_type()) {
              const e4 = t2.HancodeAdminCodeEditor.get_value(o2.editor_id);
              o2.$text_editor ? o2.$text_editor.setContent(e4) : n2("#hancode_snippet_text").val(e4);
            } else t2.HancodeAdminCodeEditor.refresh(o2.editor_id);
            const i2 = o2.switcher.val();
            "php" !== o2.code_type && "php" !== i2 || o2.update_available_locations(i2), o2.switcher.data("previous-type", o2.code_type), o2.code_type = i2;
          });
        },
        update_available_locations(e3, t3 = true) {
          const i2 = o2.location_dropdown.find(".hancode-list-item");
          i2.removeClass("hancode-list-item-disabled"), i2.find('input[type="radio"]').prop("disabled", false);
          const s2 = i2.filter(function() {
            const t4 = n2(this).data("code-type");
            return "all" !== t4 && e3 !== t4;
          });
          if (s2.length > 0 && (s2.addClass("hancode-list-item-disabled"), s2.find('input[type="radio"]').prop("disabled", true)), o2.location_dropdown.find(".hancode-items-list-category").each(function() {
            const e4 = n2(this).find(".hancode-list-item");
            e4.sort(function(e5, t4) {
              return n2(e5).data("index") - n2(t4).data("index");
            }), n2(this).html(e4);
          }), s2.detach().appendTo(
            o2.location_dropdown.find(".hancode-items-list-category")
          ), t3) {
            const e4 = o2.location_dropdown.find(
              ".hancode-list-item:not(.hancode-list-item-disabled):not(.hancode-list-item-separator)"
            ).first();
            e4.length > 0 && e4.find('input[type="radio"]').prop("checked", true).trigger("change");
          }
        },
        init_location_picker: function() {
          o2.location_dropdown.on(
            "keydown",
            ".hancode-list-item-location",
            function(e3) {
              if ("Enter" === e3.key || " " === e3.key) {
                const e4 = n2(this).find('input[type="radio"]');
                e4.prop("disabled") || (e4.prop("checked", true).trigger("change"), o2.$selected_location_display.focus());
              }
            }
          ), o2.location_dropdown.on(
            "change",
            'input[type="radio"]',
            function(e3) {
              o2.location_dropdown.find(".hancode-list-item").removeClass("hancode-list-item-selected");
              const t3 = n2(this).closest(".hancode-list-item");
              t3.addClass("hancode-list-item-selected"), o2.$selected_location_display.text(
                t3.find(".hancode-list-item-title").attr("title")
              ), o2.location_dropdown.is(":visible") && o2.close_location_dropdown();
            }
          );
        },
        prevent_multi_button_click: function() {
          n2(
            '#hancode-snippet-manager-form .hancode-button[type="submit"]'
          ).click(function(e3) {
            return !e3.detail || 1 == e3.detail;
          });
        },
        init_location_click: function() {
          o2.location_dropdown.hide(), n2("body").on("click", ".hancode-list-item", function(e3) {
            const t3 = n2(this).find("label").first();
            t3.data("upgrade-title") && o2.show_pro_notice(
              t3.data("upgrade-title"),
              t3.data("upgrade-text"),
              t3.data("upgrade-link"),
              t3.data("upgrade-button")
            );
          }), o2.$selected_location_display.on("click, focus", function() {
            o2.location_dropdown.slideDown(200, function() {
              o2.init_dropdown_close();
            }), o2.scroll_to_location_dropdown();
          });
        },
        init_dropdown_close: function() {
          n2(e2).on("click.hancodelocation", function(e3) {
            n2(e3.target).closest("#hancode_auto_insert_location").length || n2(e3.target).closest(".jconfirm-box").length || o2.close_location_dropdown();
          });
        },
        close_location_dropdown: function() {
          o2.location_dropdown.hide(), n2(e2).off("click.hancodelocation"), o2.scroll_to_location_dropdown(300), o2.$selected_location_display.blur();
        },
        scroll_to_location_dropdown: function(e3 = 100) {
          const t3 = o2.$selected_location_display.offset();
          t3 && n2("html, body").animate({ scrollTop: t3.top - e3 }, 200);
        },
        init_auto_insert_toggle: function() {
          const t3 = {
            toggles: "",
            init: function() {
              t3.toggles = n2(e2.querySelectorAll(".hancode-button-toggle")), t3.listen_to_switch();
            },
            listen_to_switch: function() {
              t3.toggles.each(function() {
                const e3 = n2(this).find(".hancode-button-toggle-input");
                n2(this).on("click", ".hancode-button", function(i2) {
                  i2.preventDefault(), o2.set_before_unload(), e3.val(n2(this).val()).change(), t3.make_button_active(n2(this));
                });
              });
            },
            make_button_active: function(e3) {
              e3.closest(".hancode-button-toggle").find(".hancode-button").each(function() {
                e3.is(n2(this)) ? n2(this).removeClass("hancode-button-secondary-inactive") : n2(this).addClass("hancode-button-secondary-inactive");
              });
            }
          };
          t3.init();
        },
        init_dynamic_hide: function() {
          const e3 = {
            init: function() {
              e3.elements = n2("[data-show-if-id]"), e3.add_listeners();
            },
            add_listeners: function() {
              e3.elements.each(function() {
                const t3 = n2(this), o3 = t3.data("show-if-id");
                if ("" === o3) return;
                let i2 = false, s2 = String(t3.data("show-if-value")).split(",");
                t3.data("hide-if-value") && (s2 = String(t3.data("hide-if-value")).split(","), i2 = true);
                const r2 = n2(o3);
                n2(".hancode-admin-page #wpbody-content").on(
                  "change",
                  o3,
                  function() {
                    e3.maybe_hide(n2(this), t3, s2, i2);
                  }
                ), e3.maybe_hide(r2, t3, s2, i2);
              });
            },
            maybe_hide: function(e4, t3, n3, i2) {
              let s2 = String(e4.val());
              if ("checkbox" === e4.attr("type") && (s2 = e4.prop("checked") ? "1" : "0"), "radio" === e4.attr("type") && (s2 = e4.closest("form").find('input[name="' + e4.attr("name") + '"]:checked').val()), i2) {
                if (n3.indexOf(s2) >= 0) return void t3.hide();
                t3.show(), t3.find(".hancode-select2").length > 0 && o2.init_select2();
              } else
                n3.indexOf(s2) < 0 ? t3.hide() : (t3.show(), t3.find(".hancode-select2").length > 0 && o2.init_select2());
            }
          };
          e3.init();
        },
        init_copy_target: function() {
          n2(".hancode-copy-target").on("click", function(e3) {
            e3.preventDefault();
            const t3 = n2(this), o3 = t3.data("target"), i2 = t3.data("prefix"), s2 = t3.data("suffix"), r2 = n2(o3).val();
            r2 && (navigator.clipboard.writeText(i2 + r2 + s2), t3.addClass("hancode-show-success-icon"), setTimeout(function() {
              t3.removeClass("hancode-show-success-icon");
            }, 500));
          });
        },
        init_select2: function() {
          n2(".hancode-select2").selectWoo({
            templateResult: function(e3) {
              const t3 = n2(e3.element), o3 = t3.data("label-pill"), i2 = t3.data("upgrade-title"), s2 = t3.data("upgrade-text"), r2 = t3.data("upgrade-link"), a2 = t3.data("upgrade-button"), c2 = n2('<span class="hancode-pro-pill">' + o3 + "</span>");
              return "" !== i2 && c2.attr("data-upgrade-title", i2), "" !== s2 && c2.attr("data-upgrade-text", s2), "" !== r2 && c2.attr("data-upgrade-link", r2), "" !== a2 && c2.attr("data-upgrade-button", a2), void 0 !== o3 && "" !== o3 ? ((e3 = n2("<span>" + e3.text + "</span>")).append(c2), e3) : e3.text;
            }
          }), n2("body").on("click", ".select2-results__options", function(e3) {
            const t3 = n2(this).closest(".select2-results__option").find(".hancode-pro-pill");
            t3.length > 0 && o2.show_pro_notice(
              t3.data("upgrade-title"),
              t3.data("upgrade-text"),
              t3.data("upgrade-link"),
              t3.data("upgrade-button")
            );
          });
        },
        init_tags_picker: function() {
          const e3 = n2(".hancode-tags-picker");
          e3.selectWoo({
            tags: true,
            ajax: {
              url: ajaxurl,
              data: function(e4) {
                return {
                  action: "ajax-tag-search",
                  tax: "hancode_tags",
                  q: e4.term ? e4.term : ""
                };
              },
              processResults: function(e4) {
                const t3 = e4.split(","), n3 = [];
                return t3.forEach(function(e5) {
                  "" !== e5 && n3.push({ id: e5, text: e5 });
                }), { results: n3 };
              }
            }
          }), e3.on("change", function() {
            o2.set_before_unload();
            const e4 = n2(this).data("target");
            n2(e4).val(n2(this).val().join(","));
          });
        },
        init_metabox_toggler: function() {
          n2(".hancode-metabox-title").on("click", function() {
            n2(this).parent().toggleClass("hancode-metabox-collapsed");
          });
        },
        init_tinymce_listener() {
          if (null === o2.$text_editor) {
            if (o2.$text_editor = tinymce.get("hancode_snippet_text"), o2.tinymce_retries++, !(null === o2.$text_editor && o2.tinymce_retries > 50))
              return void setTimeout(o2.init_tinymce_listener, 100);
            o2.$text_editor = false;
          }
          n2("#hancode_snippet_text").on("paste change input", function() {
            o2.$text_editor && !o2.$text_editor.isHidden() || o2.maybe_sync_text_editor(function() {
              return n2("#hancode_snippet_text").val();
            });
          }), false !== o2.$text_editor && o2.$text_editor.on("Paste Change input Undo Redo", function() {
            o2.maybe_sync_text_editor(function() {
              return o2.$text_editor.getContent();
            });
          });
        },
        is_text_type: () => "text" === o2.switcher.val(),
        maybe_sync_text_editor(e3) {
          o2.is_text_type() && (o2.set_before_unload(), clearTimeout(o2.editor_change_handler), o2.pending_text_sync = e3, o2.editor_change_handler = setTimeout(
            o2.flush_text_editor_sync,
            100
          ));
        },
        flush_text_editor_sync() {
          if (!o2.pending_text_sync) return;
          const e3 = o2.pending_text_sync;
          o2.pending_text_sync = null, clearTimeout(o2.editor_change_handler), t2.HancodeAdminCodeEditor.set_value(o2.editor_id, e3());
        },
        set_before_unload() {
          o2.unload_set || (o2.unload_set = true, o2.catch_unsaved_button = true, n2(t2).on("beforeunload", function() {
            return "Are you sure?";
          }));
        },
        unload_change_listener() {
          const e3 = t2.HancodeAdminCodeEditor.get_editor(o2.editor_id);
          e3 && e3.on("change", function() {
            o2.set_before_unload();
          });
          const i2 = n2("#hancode-snippet-manager-form");
          i2.on("change", "input, select", function() {
            o2.set_before_unload();
          }), i2.on("submit", function() {
            n2(t2).off("beforeunload"), o2.save_cursor_position();
          });
        },
        save_cursor_position() {
          const e3 = t2.HancodeAdminCodeEditor.get_editor(o2.editor_id);
          e3 && (o2.cursor_position = e3.getCursor(), localStorage.setItem(
            "hancode_cursor_position",
            JSON.stringify(o2.cursor_position)
          ), localStorage.setItem(
            "hancode_scroll_position",
            JSON.stringify(e3.getScrollInfo())
          ));
        },
        restore_cursor_position() {
          const e3 = localStorage.getItem("hancode_cursor_position");
          if (e3) {
            const n3 = JSON.parse(e3), i2 = localStorage.getItem("hancode_scroll_position");
            localStorage.removeItem("hancode_cursor_position");
            const s2 = t2.HancodeAdminCodeEditor.get_editor(o2.editor_id);
            if (s2 && (s2.focus(), s2.setCursor(n3), i2)) {
              const e4 = JSON.parse(i2);
              s2.scrollTo(e4.left, e4.top);
            }
          }
        },
        init_save_to_library() {
          n2("#hancode_save_to_library").click(function(e3) {
            e3.preventDefault(), o2.show_pro_notice(
              o2.l10n.save_to_library_title,
              o2.l10n.save_to_library_text,
              o2.l10n.save_to_library_url
            );
          });
        },
        init_custom_shortcode() {
          n2("#hancode-custom-shortcode-lite").click(function(e3) {
            e3.preventDefault(), o2.show_pro_notice(
              o2.l10n.shortcode_title,
              o2.l10n.shortcode_text,
              o2.l10n.shortcode_url
            );
          });
        },
        init_datetime_lite() {
          n2(".hancode-input-datetime[readonly]").click(function(e3) {
            e3.preventDefault(), o2.show_pro_notice(
              o2.l10n.datetime_title,
              o2.l10n.datetime_text,
              o2.l10n.datetime_url
            );
          });
        },
        init_device_type() {
          n2(".hancode-device-type-picker-lite label").click(function(e3) {
            e3.preventDefault(), o2.show_pro_notice(
              o2.l10n.device_title,
              o2.l10n.device_text,
              o2.l10n.device_url
            );
          });
        },
        init_load_as_file() {
          n2("#hancode_snippet_as_file_option #hancode_snippet_as_file").on(
            "change",
            function(e3) {
              e3.preventDefault(), n2(this).prop("checked", false), o2.show_pro_notice(
                o2.l10n.laf_title,
                o2.l10n.laf_text,
                o2.l10n.laf_url
              );
            }
          );
        },
        init_compress_output() {
          n2("#hancode_compress_output_option #hancode_compress_output").on(
            "change",
            function(e3) {
              e3.preventDefault(), n2(this).prop("checked", false), o2.show_pro_notice(
                o2.l10n.co_title,
                o2.l10n.co_text,
                o2.l10n.co_url
              );
            }
          );
        },
        show_pro_notice: (e3, t3, n3, o3) => HancodeAdminNotices.show_pro_notice(e3, t3, n3, o3),
        init_conditional_logic_notice() {
          n2("#hancode-conditions-holder").on(
            "change",
            ".hancode-cl-rule-type",
            function(e3) {
              const t3 = n2(this).find(":selected");
              if (t3.data("upgrade-title")) {
                e3.stopPropagation(), o2.show_pro_notice(
                  t3.data("upgrade-title"),
                  t3.data("upgrade-text"),
                  t3.data("upgrade-link"),
                  t3.data("upgrade-button")
                );
                const i2 = n2(this).find("option").first();
                n2(this).val(i2.attr("value")).trigger("change");
              }
            }
          );
        },
        init_shortcode_attributes() {
          const e3 = n2("#hancode-shortcode-attributes-list ul"), t3 = n2("#hancode-shortcode-attribute-name"), i2 = n2("#hancode_shortcode_attribute_list_item_template").html();
          n2("#hancode_add_attribute").on("click", function(s2) {
            s2.preventDefault();
            const r2 = o2.sanitize_key(t3.val());
            if ("" === r2) return;
            const a2 = n2(i2);
            a2.find(".hancode-shortcode-attribute-name").text(r2), a2.find(".hancode-shortcode-attribute-item-input").val(r2), e3.append(a2), t3.val(""), o2.update_smart_tags_attributes();
          }), e3.on("click", ".hancode-shortcode-attribute-remove", function(e4) {
            e4.preventDefault(), n2(this).closest("li").remove(), o2.update_smart_tags_attributes();
          });
        },
        sanitize_key: (e3) => e3.replace(/[^a-z0-9_]/gi, "").toLowerCase(),
        update_smart_tags_attributes() {
          const e3 = n2(".hancode-shortcode-attribute-item-input"), t3 = n2(".hancode-smart-tags-dropdown"), i2 = t3.find(".hancode-smart-tags-list");
          if (t3.find(".hancode-attribute-smart-tag").remove(), e3.length > 0) {
            let t4 = i2.find(".hancode-attributes-category");
            0 === t4.length && (i2.append(
              '<ul class="hancode-smart-tags-category hancode-attributes-category"></ul>'
            ), t4 = i2.find(".hancode-attributes-category")), t4.append(
              '<li class="hancode-attribute-smart-tag hancode-smart-tag-category-label">' + o2.l10n.shortcode_attributes + "</li>"
            ), e3.each(function() {
              const e4 = n2(this).val();
              t4.append(
                '<li class="hancode-attribute-smart-tag"><button class="hancode-insert-smart-tag" data-tag="{attr_' + e4 + '}" type="button"><code>{attr_' + e4 + "}</code> - " + e4 + "</button></li>"
              );
            });
          }
        },
        maybe_highlight_error_line() {
          if (o2.l10n.error_line <= 0) return;
          const t3 = hancode_editor[o2.editor_id].codemirror;
          var n3;
          t3.doc.setGutterMarker(
            o2.l10n.error_line - 1,
            "CodeMirror-lint-markers",
            ((n3 = e2.createElement("div")).innerHTML = '<div class="hancode-line-error-icon"></div>', n3.setAttribute("title", o2.l10n.error_line_message), n3)
          ), t3.doc.addLineClass(
            o2.l10n.error_line - 1,
            "background",
            "hancode-line-error-code"
          );
        },
        init_edit_lock() {
          n2(e2).on("heartbeat-send.refresh-lock", function(e3, t3) {
            t3.hancode_lock = o2.l10n.snippet_id;
          }), o2.l10n.is_locked && o2.show_locked_message(o2.l10n.locked_by);
        },
        show_locked_message(e3) {
          const t3 = HancodeSVG.HancodeIcon(
            "lock",
            22,
            28,
            "0 0 22 28",
            "iconId"
          );
          n2.confirm({
            title: t3 + o2.l10n.edited + e3,
            boxWidth: "560px",
            theme: "modern no-content",
            type: "blue",
            buttons: {
              ok: {
                text: o2.l10n.ok,
                btnClass: "hancode-btn-confirm",
                action: function() {
                }
              }
            }
          });
        },
        editor_resizer() {
          let n3 = e2.querySelector(".hancode-resize-handle"), i2 = e2.querySelector(".hancode-code-textarea"), s2 = 0;
          const r2 = t2.HancodeAdminCodeEditor.get_editor(o2.editor_id);
          var a2, c2;
          function l2(e3) {
            s2 = Math.max(200, c2 + e3.y - a2) + "px", r2.setSize(null, s2);
          }
          function d2(n4) {
            e2.body.removeEventListener("mousemove", l2), t2.removeEventListener("mouseup", d2), i2.classList.remove("hancode-resizing"), o2.save_editor_height(s2);
          }
          n3.addEventListener("mousedown", function(n4) {
            var o3;
            n4.x, a2 = n4.y, o3 = i2, c2 = parseInt(t2.getComputedStyle(o3).height.replace(/px$/, "")), i2.classList.add("hancode-resizing"), e2.body.addEventListener("mousemove", l2), t2.addEventListener("mouseup", d2);
          });
        },
        save_editor_height(e3) {
          o2.saving_height && o2.saving_height.abort(), o2.saving_height = n2.post(ajaxurl, {
            action: "hancode_save_editor_height",
            height: e3,
            _wpnonce: o2.l10n.nonce
          });
        },
        init_ai_button() {
          n2(".hancode-button-ai-not-available").on("click", function(e3) {
            e3.preventDefault(), e3.stopPropagation(), HancodeAdminNotices.show_pro_notice(
              o2.l10n.ai_improve_title,
              o2.l10n.ai_text,
              o2.l10n.ai_improve_url,
              o2.l10n.ai_button
            );
          });
        },
        keyboard_shortcuts() {
          var i2 = {};
          n2(e2).on("keydown", function(e3) {
            var t3 = /Mac/.test(navigator.userAgent), n3 = !t3 && e3.ctrlKey, o3 = t3 && e3.metaKey;
            if (n3 || o3) {
              var s3 = String.fromCharCode(e3.which).toUpperCase();
              i2.hasOwnProperty(s3) && (e3.preventDefault(), i2[s3](e3));
            }
          });
          const s2 = t2.HancodeAdminCodeEditor.get_editor(o2.editor_id);
          var r2;
          r2 = function(e3) {
            s2.hasFocus() && n2("#hancode-snippet-manager-form").submit();
          }, i2["S".toUpperCase()] = r2;
        }
      };
      return o2;
    })(document, window, jQuery);
    jQuery(function() {
      e.init();
    }), n(18);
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
      "onPreCalendarPosition"
    ], o = {
      _disable: [],
      allowInput: false,
      allowInvalidPreload: false,
      altFormat: "F j, Y",
      altInput: false,
      altInputClass: "form-control input",
      animate: "object" == typeof window && -1 === window.navigator.userAgent.indexOf("MSIE"),
      ariaDateFormat: "F j, Y",
      autoFillDefaultTime: true,
      clickOpens: true,
      closeOnSelect: true,
      conjunction: ", ",
      dateFormat: "Y-m-d",
      defaultHour: 12,
      defaultMinute: 0,
      defaultSeconds: 0,
      disable: [],
      disableMobile: false,
      enableSeconds: false,
      enableTime: false,
      errorHandler: function(e2) {
        return "undefined" != typeof console && console.warn(e2);
      },
      getWeek: function(e2) {
        var t2 = new Date(e2.getTime());
        t2.setHours(0, 0, 0, 0), t2.setDate(t2.getDate() + 3 - (t2.getDay() + 6) % 7);
        var n2 = new Date(t2.getFullYear(), 0, 4);
        return 1 + Math.round(
          ((t2.getTime() - n2.getTime()) / 864e5 - 3 + (n2.getDay() + 6) % 7) / 7
        );
      },
      hourIncrement: 1,
      ignoredFocusElements: [],
      inline: false,
      locale: "default",
      minuteIncrement: 5,
      mode: "single",
      monthSelectorType: "dropdown",
      nextArrow: "<svg version='1.1' xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' viewBox='0 0 17 17'><g></g><path d='M13.207 8.472l-7.854 7.854-0.707-0.707 7.146-7.146-7.146-7.148 0.707-0.707 7.854 7.854z' /></svg>",
      noCalendar: false,
      now: /* @__PURE__ */ new Date(),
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
      prevArrow: "<svg version='1.1' xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' viewBox='0 0 17 17'><g></g><path d='M5.207 8.471l7.146 7.147-0.707 0.707-7.853-7.854 7.854-7.853 0.707 0.707-7.147 7.146z' /></svg>",
      shorthandCurrentMonth: false,
      showMonths: 1,
      static: false,
      time_24hr: false,
      weekNumbers: false,
      wrap: false
    }, i = {
      weekdays: {
        shorthand: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        longhand: [
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday"
        ]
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
          "Dec"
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
          "December"
        ]
      },
      daysInMonth: [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
      firstDayOfWeek: 0,
      ordinal: function(e2) {
        var t2 = e2 % 100;
        if (t2 > 3 && t2 < 21) return "th";
        switch (t2 % 10) {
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
      time_24hr: false
    };
    const s = i;
    var r = function(e2, t2) {
      return void 0 === t2 && (t2 = 2), ("000" + e2).slice(-1 * t2);
    }, a = function(e2) {
      return true === e2 ? 1 : 0;
    };
    function c(e2, t2) {
      var n2;
      return function() {
        var o2 = this, i2 = arguments;
        clearTimeout(n2), n2 = setTimeout(function() {
          return e2.apply(o2, i2);
        }, t2);
      };
    }
    var l = function(e2) {
      return e2 instanceof Array ? e2 : [e2];
    };
    function d(e2, t2, n2) {
      if (true === n2) return e2.classList.add(t2);
      e2.classList.remove(t2);
    }
    function u(e2, t2, n2) {
      var o2 = window.document.createElement(e2);
      return t2 = t2 || "", n2 = n2 || "", o2.className = t2, void 0 !== n2 && (o2.textContent = n2), o2;
    }
    function p(e2) {
      for (; e2.firstChild; ) e2.removeChild(e2.firstChild);
    }
    function h(e2, t2) {
      return t2(e2) ? e2 : e2.parentNode ? h(e2.parentNode, t2) : void 0;
    }
    function f(e2, t2) {
      var n2 = u("div", "numInputWrapper"), o2 = u("input", "numInput " + e2), i2 = u("span", "arrowUp"), s2 = u("span", "arrowDown");
      if (-1 === navigator.userAgent.indexOf("MSIE 9.0") ? o2.type = "number" : (o2.type = "text", o2.pattern = "\\d*"), void 0 !== t2)
        for (var r2 in t2) o2.setAttribute(r2, t2[r2]);
      return n2.appendChild(o2), n2.appendChild(i2), n2.appendChild(s2), n2;
    }
    function m(e2) {
      try {
        return "function" == typeof e2.composedPath ? e2.composedPath()[0] : e2.target;
      } catch (t2) {
        return e2.target;
      }
    }
    var g = function() {
    }, _ = function(e2, t2, n2) {
      return n2.months[t2 ? "shorthand" : "longhand"][e2];
    }, v = {
      D: g,
      F: function(e2, t2, n2) {
        e2.setMonth(n2.months.longhand.indexOf(t2));
      },
      G: function(e2, t2) {
        e2.setHours((e2.getHours() >= 12 ? 12 : 0) + parseFloat(t2));
      },
      H: function(e2, t2) {
        e2.setHours(parseFloat(t2));
      },
      J: function(e2, t2) {
        e2.setDate(parseFloat(t2));
      },
      K: function(e2, t2, n2) {
        e2.setHours(
          e2.getHours() % 12 + 12 * a(new RegExp(n2.amPM[1], "i").test(t2))
        );
      },
      M: function(e2, t2, n2) {
        e2.setMonth(n2.months.shorthand.indexOf(t2));
      },
      S: function(e2, t2) {
        e2.setSeconds(parseFloat(t2));
      },
      U: function(e2, t2) {
        return new Date(1e3 * parseFloat(t2));
      },
      W: function(e2, t2, n2) {
        var o2 = parseInt(t2), i2 = new Date(e2.getFullYear(), 0, 2 + 7 * (o2 - 1), 0, 0, 0, 0);
        return i2.setDate(i2.getDate() - i2.getDay() + n2.firstDayOfWeek), i2;
      },
      Y: function(e2, t2) {
        e2.setFullYear(parseFloat(t2));
      },
      Z: function(e2, t2) {
        return new Date(t2);
      },
      d: function(e2, t2) {
        e2.setDate(parseFloat(t2));
      },
      h: function(e2, t2) {
        e2.setHours((e2.getHours() >= 12 ? 12 : 0) + parseFloat(t2));
      },
      i: function(e2, t2) {
        e2.setMinutes(parseFloat(t2));
      },
      j: function(e2, t2) {
        e2.setDate(parseFloat(t2));
      },
      l: g,
      m: function(e2, t2) {
        e2.setMonth(parseFloat(t2) - 1);
      },
      n: function(e2, t2) {
        e2.setMonth(parseFloat(t2) - 1);
      },
      s: function(e2, t2) {
        e2.setSeconds(parseFloat(t2));
      },
      u: function(e2, t2) {
        return new Date(parseFloat(t2));
      },
      w: g,
      y: function(e2, t2) {
        e2.setFullYear(2e3 + parseFloat(t2));
      }
    }, w = {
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
      y: "(\\d{2})"
    }, y = {
      Z: function(e2) {
        return e2.toISOString();
      },
      D: function(e2, t2, n2) {
        return t2.weekdays.shorthand[y.w(e2, t2, n2)];
      },
      F: function(e2, t2, n2) {
        return _(y.n(e2, t2, n2) - 1, false, t2);
      },
      G: function(e2, t2, n2) {
        return r(y.h(e2, t2, n2));
      },
      H: function(e2) {
        return r(e2.getHours());
      },
      J: function(e2, t2) {
        return void 0 !== t2.ordinal ? e2.getDate() + t2.ordinal(e2.getDate()) : e2.getDate();
      },
      K: function(e2, t2) {
        return t2.amPM[a(e2.getHours() > 11)];
      },
      M: function(e2, t2) {
        return _(e2.getMonth(), true, t2);
      },
      S: function(e2) {
        return r(e2.getSeconds());
      },
      U: function(e2) {
        return e2.getTime() / 1e3;
      },
      W: function(e2, t2, n2) {
        return n2.getWeek(e2);
      },
      Y: function(e2) {
        return r(e2.getFullYear(), 4);
      },
      d: function(e2) {
        return r(e2.getDate());
      },
      h: function(e2) {
        return e2.getHours() % 12 ? e2.getHours() % 12 : 12;
      },
      i: function(e2) {
        return r(e2.getMinutes());
      },
      j: function(e2) {
        return e2.getDate();
      },
      l: function(e2, t2) {
        return t2.weekdays.longhand[e2.getDay()];
      },
      m: function(e2) {
        return r(e2.getMonth() + 1);
      },
      n: function(e2) {
        return e2.getMonth() + 1;
      },
      s: function(e2) {
        return e2.getSeconds();
      },
      u: function(e2) {
        return e2.getTime();
      },
      w: function(e2) {
        return e2.getDay();
      },
      y: function(e2) {
        return String(e2.getFullYear()).substring(2);
      }
    }, b = function(e2) {
      var t2 = e2.config, n2 = void 0 === t2 ? o : t2, s2 = e2.l10n, r2 = void 0 === s2 ? i : s2, a2 = e2.isMobile, c2 = void 0 !== a2 && a2;
      return function(e3, t3, o2) {
        var i2 = o2 || r2;
        return void 0 === n2.formatDate || c2 ? t3.split("").map(function(t4, o3, s3) {
          return y[t4] && "\\" !== s3[o3 - 1] ? y[t4](e3, i2, n2) : "\\" !== t4 ? t4 : "";
        }).join("") : n2.formatDate(e3, t3, i2);
      };
    }, C = function(e2) {
      var t2 = e2.config, n2 = void 0 === t2 ? o : t2, s2 = e2.l10n, r2 = void 0 === s2 ? i : s2;
      return function(e3, t3, i2, s3) {
        if (0 === e3 || e3) {
          var a2, c2 = s3 || r2, l2 = e3;
          if (e3 instanceof Date) a2 = new Date(e3.getTime());
          else if ("string" != typeof e3 && void 0 !== e3.toFixed)
            a2 = new Date(e3);
          else if ("string" == typeof e3) {
            var d2 = t3 || (n2 || o).dateFormat, u2 = String(e3).trim();
            if ("today" === u2) a2 = /* @__PURE__ */ new Date(), i2 = true;
            else if (n2 && n2.parseDate) a2 = n2.parseDate(e3, d2);
            else if (/Z$/.test(u2) || /GMT$/.test(u2)) a2 = new Date(e3);
            else {
              for (var p2 = void 0, h2 = [], f2 = 0, m2 = 0, g2 = ""; f2 < d2.length; f2++) {
                var _2 = d2[f2], y2 = "\\" === _2, b2 = "\\" === d2[f2 - 1] || y2;
                if (w[_2] && !b2) {
                  g2 += w[_2];
                  var C2 = new RegExp(g2).exec(e3);
                  C2 && (p2 = true) && h2["Y" !== _2 ? "push" : "unshift"]({
                    fn: v[_2],
                    val: C2[++m2]
                  });
                } else y2 || (g2 += ".");
              }
              a2 = n2 && n2.noCalendar ? new Date((/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0)) : new Date((/* @__PURE__ */ new Date()).getFullYear(), 0, 1, 0, 0, 0, 0), h2.forEach(function(e4) {
                var t4 = e4.fn, n3 = e4.val;
                return a2 = t4(a2, n3, c2) || a2;
              }), a2 = p2 ? a2 : void 0;
            }
          }
          if (a2 instanceof Date && !isNaN(a2.getTime()))
            return true === i2 && a2.setHours(0, 0, 0, 0), a2;
          n2.errorHandler(new Error("Invalid date provided: " + l2));
        }
      };
    };
    function x(e2, t2, n2) {
      return void 0 === n2 && (n2 = true), false !== n2 ? new Date(e2.getTime()).setHours(0, 0, 0, 0) - new Date(t2.getTime()).setHours(0, 0, 0, 0) : e2.getTime() - t2.getTime();
    }
    var D = function(e2, t2, n2) {
      return 3600 * e2 + 60 * t2 + n2;
    };
    function k(e2) {
      var t2 = e2.defaultHour, n2 = e2.defaultMinute, o2 = e2.defaultSeconds;
      if (void 0 !== e2.minDate) {
        var i2 = e2.minDate.getHours(), s2 = e2.minDate.getMinutes(), r2 = e2.minDate.getSeconds();
        t2 < i2 && (t2 = i2), t2 === i2 && n2 < s2 && (n2 = s2), t2 === i2 && n2 === s2 && o2 < r2 && (o2 = e2.minDate.getSeconds());
      }
      if (void 0 !== e2.maxDate) {
        var a2 = e2.maxDate.getHours(), c2 = e2.maxDate.getMinutes();
        (t2 = Math.min(t2, a2)) === a2 && (n2 = Math.min(c2, n2)), t2 === a2 && n2 === c2 && (o2 = e2.maxDate.getSeconds());
      }
      return { hours: t2, minutes: n2, seconds: o2 };
    }
    n(990);
    var $2 = function() {
      return $2 = Object.assign || function(e2) {
        for (var t2, n2 = 1, o2 = arguments.length; n2 < o2; n2++)
          for (var i2 in t2 = arguments[n2])
            Object.prototype.hasOwnProperty.call(t2, i2) && (e2[i2] = t2[i2]);
        return e2;
      }, $2.apply(this, arguments);
    }, E = function() {
      for (var e2 = 0, t2 = 0, n2 = arguments.length; t2 < n2; t2++)
        e2 += arguments[t2].length;
      var o2 = Array(e2), i2 = 0;
      for (t2 = 0; t2 < n2; t2++)
        for (var s2 = arguments[t2], r2 = 0, a2 = s2.length; r2 < a2; r2++, i2++)
          o2[i2] = s2[r2];
      return o2;
    };
    function j(e2, n2) {
      var i2 = { config: $2($2({}, o), P.defaultConfig), l10n: s };
      function g2() {
        var e3;
        return (null === (e3 = i2.calendarContainer) || void 0 === e3 ? void 0 : e3.getRootNode()).activeElement || document.activeElement;
      }
      function v2(e3) {
        return e3.bind(i2);
      }
      function y2() {
        var e3 = i2.config;
        false === e3.weekNumbers && 1 === e3.showMonths || true !== e3.noCalendar && window.requestAnimationFrame(function() {
          if (void 0 !== i2.calendarContainer && (i2.calendarContainer.style.visibility = "hidden", i2.calendarContainer.style.display = "block"), void 0 !== i2.daysContainer) {
            var t2 = (i2.days.offsetWidth + 1) * e3.showMonths;
            i2.daysContainer.style.width = t2 + "px", i2.calendarContainer.style.width = t2 + (void 0 !== i2.weekWrapper ? i2.weekWrapper.offsetWidth : 0) + "px", i2.calendarContainer.style.removeProperty("visibility"), i2.calendarContainer.style.removeProperty("display");
          }
        });
      }
      function j2(e3) {
        if (0 === i2.selectedDates.length) {
          var t2 = void 0 === i2.config.minDate || x(/* @__PURE__ */ new Date(), i2.config.minDate) >= 0 ? /* @__PURE__ */ new Date() : new Date(i2.config.minDate.getTime()), n3 = k(i2.config);
          t2.setHours(n3.hours, n3.minutes, n3.seconds, t2.getMilliseconds()), i2.selectedDates = [t2], i2.latestSelectedDateObj = t2;
        }
        void 0 !== e3 && "blur" !== e3.type && (function(e4) {
          e4.preventDefault();
          var t3 = "keydown" === e4.type, n4 = m(e4), o3 = n4;
          void 0 !== i2.amPM && n4 === i2.amPM && (i2.amPM.textContent = i2.l10n.amPM[a(i2.amPM.textContent === i2.l10n.amPM[0])]);
          var s2 = parseFloat(o3.getAttribute("min")), c2 = parseFloat(o3.getAttribute("max")), l2 = parseFloat(o3.getAttribute("step")), d2 = parseInt(o3.value, 10), u2 = d2 + l2 * (e4.delta || (t3 ? 38 === e4.which ? 1 : -1 : 0));
          if (void 0 !== o3.value && 2 === o3.value.length) {
            var p2 = o3 === i2.hourElement, h2 = o3 === i2.minuteElement;
            u2 < s2 ? (u2 = c2 + u2 + a(!p2) + (a(p2) && a(!i2.amPM)), h2 && H(void 0, -1, i2.hourElement)) : u2 > c2 && (u2 = o3 === i2.hourElement ? u2 - c2 - a(!i2.amPM) : s2, h2 && H(void 0, 1, i2.hourElement)), i2.amPM && p2 && (1 === l2 ? u2 + d2 === 23 : Math.abs(u2 - d2) > l2) && (i2.amPM.textContent = i2.l10n.amPM[a(i2.amPM.textContent === i2.l10n.amPM[0])]), o3.value = r(u2);
          }
        })(e3);
        var o2 = i2._input.value;
        A2(), Ce(), i2._input.value !== o2 && i2._debouncedChange();
      }
      function A2() {
        if (void 0 !== i2.hourElement && void 0 !== i2.minuteElement) {
          var e3, t2, n3 = (parseInt(i2.hourElement.value.slice(-2), 10) || 0) % 24, o2 = (parseInt(i2.minuteElement.value, 10) || 0) % 60, s2 = void 0 !== i2.secondElement ? (parseInt(i2.secondElement.value, 10) || 0) % 60 : 0;
          void 0 !== i2.amPM && (e3 = n3, t2 = i2.amPM.textContent, n3 = e3 % 12 + 12 * a(t2 === i2.l10n.amPM[1]));
          var r2 = void 0 !== i2.config.minTime || i2.config.minDate && i2.minDateHasTime && i2.latestSelectedDateObj && 0 === x(i2.latestSelectedDateObj, i2.config.minDate, true), c2 = void 0 !== i2.config.maxTime || i2.config.maxDate && i2.maxDateHasTime && i2.latestSelectedDateObj && 0 === x(i2.latestSelectedDateObj, i2.config.maxDate, true);
          if (void 0 !== i2.config.maxTime && void 0 !== i2.config.minTime && i2.config.minTime > i2.config.maxTime) {
            var l2 = D(
              i2.config.minTime.getHours(),
              i2.config.minTime.getMinutes(),
              i2.config.minTime.getSeconds()
            ), d2 = D(
              i2.config.maxTime.getHours(),
              i2.config.maxTime.getMinutes(),
              i2.config.maxTime.getSeconds()
            ), u2 = D(n3, o2, s2);
            if (u2 > d2 && u2 < l2) {
              var p2 = (function(e4) {
                var t3 = Math.floor(e4 / 3600), n4 = (e4 - 3600 * t3) / 60;
                return [t3, n4, e4 - 3600 * t3 - 60 * n4];
              })(l2);
              n3 = p2[0], o2 = p2[1], s2 = p2[2];
            }
          } else {
            if (c2) {
              var h2 = void 0 !== i2.config.maxTime ? i2.config.maxTime : i2.config.maxDate;
              (n3 = Math.min(n3, h2.getHours())) === h2.getHours() && (o2 = Math.min(o2, h2.getMinutes())), o2 === h2.getMinutes() && (s2 = Math.min(s2, h2.getSeconds()));
            }
            if (r2) {
              var f2 = void 0 !== i2.config.minTime ? i2.config.minTime : i2.config.minDate;
              (n3 = Math.max(n3, f2.getHours())) === f2.getHours() && o2 < f2.getMinutes() && (o2 = f2.getMinutes()), o2 === f2.getMinutes() && (s2 = Math.max(s2, f2.getSeconds()));
            }
          }
          T(n3, o2, s2);
        }
      }
      function M(e3) {
        var t2 = e3 || i2.latestSelectedDateObj;
        t2 && t2 instanceof Date && T(t2.getHours(), t2.getMinutes(), t2.getSeconds());
      }
      function T(e3, t2, n3) {
        void 0 !== i2.latestSelectedDateObj && i2.latestSelectedDateObj.setHours(e3 % 24, t2, n3 || 0, 0), i2.hourElement && i2.minuteElement && !i2.isMobile && (i2.hourElement.value = r(
          i2.config.time_24hr ? e3 : (12 + e3) % 12 + 12 * a(e3 % 12 == 0)
        ), i2.minuteElement.value = r(t2), void 0 !== i2.amPM && (i2.amPM.textContent = i2.l10n.amPM[a(e3 >= 12)]), void 0 !== i2.secondElement && (i2.secondElement.value = r(n3)));
      }
      function S(e3) {
        var t2 = m(e3), n3 = parseInt(t2.value) + (e3.delta || 0);
        (n3 / 1e3 > 1 || "Enter" === e3.key && !/[^\d]/.test(n3.toString())) && X(n3);
      }
      function I(e3, t2, n3, o2) {
        return t2 instanceof Array ? t2.forEach(function(t3) {
          return I(e3, t3, n3, o2);
        }) : e3 instanceof Array ? e3.forEach(function(e4) {
          return I(e4, t2, n3, o2);
        }) : (e3.addEventListener(t2, n3, o2), void i2._handlers.push({
          remove: function() {
            return e3.removeEventListener(t2, n3, o2);
          }
        }));
      }
      function O() {
        _e("onChange");
      }
      function L(e3, t2) {
        var n3 = void 0 !== e3 ? i2.parseDate(e3) : i2.latestSelectedDateObj || (i2.config.minDate && i2.config.minDate > i2.now ? i2.config.minDate : i2.config.maxDate && i2.config.maxDate < i2.now ? i2.config.maxDate : i2.now), o2 = i2.currentYear, s2 = i2.currentMonth;
        try {
          void 0 !== n3 && (i2.currentYear = n3.getFullYear(), i2.currentMonth = n3.getMonth());
        } catch (e4) {
          e4.message = "Invalid date supplied: " + n3, i2.config.errorHandler(e4);
        }
        t2 && i2.currentYear !== o2 && (_e("onYearChange"), z()), !t2 || i2.currentYear === o2 && i2.currentMonth === s2 || _e("onMonthChange"), i2.redraw();
      }
      function W(e3) {
        var t2 = m(e3);
        ~t2.className.indexOf("arrow") && H(e3, t2.classList.contains("arrowUp") ? 1 : -1);
      }
      function H(e3, t2, n3) {
        var o2 = e3 && m(e3), i3 = n3 || o2 && o2.parentNode && o2.parentNode.firstChild, s2 = ve("increment");
        s2.delta = t2, i3 && i3.dispatchEvent(s2);
      }
      function N(e3, t2, n3, o2) {
        var s2 = ee(t2, true), r2 = u("span", e3, t2.getDate().toString());
        return r2.dateObj = t2, r2.$i = o2, r2.setAttribute("aria-label", i2.formatDate(t2, i2.config.ariaDateFormat)), -1 === e3.indexOf("hidden") && 0 === x(t2, i2.now) && (i2.todayDateElem = r2, r2.classList.add("today"), r2.setAttribute("aria-current", "date")), s2 ? (r2.tabIndex = -1, we(t2) && (r2.classList.add("selected"), i2.selectedDateElem = r2, "range" === i2.config.mode && (d(
          r2,
          "startRange",
          i2.selectedDates[0] && 0 === x(t2, i2.selectedDates[0], true)
        ), d(
          r2,
          "endRange",
          i2.selectedDates[1] && 0 === x(t2, i2.selectedDates[1], true)
        ), "nextMonthDay" === e3 && r2.classList.add("inRange")))) : r2.classList.add("flatpickr-disabled"), "range" === i2.config.mode && (function(e4) {
          return !("range" !== i2.config.mode || i2.selectedDates.length < 2) && x(e4, i2.selectedDates[0]) >= 0 && x(e4, i2.selectedDates[1]) <= 0;
        })(t2) && !we(t2) && r2.classList.add("inRange"), i2.weekNumbers && 1 === i2.config.showMonths && "prevMonthDay" !== e3 && o2 % 7 == 6 && i2.weekNumbers.insertAdjacentHTML(
          "beforeend",
          "<span class='flatpickr-day'>" + i2.config.getWeek(t2) + "</span>"
        ), _e("onDayCreate", r2), r2;
      }
      function F(e3) {
        e3.focus(), "range" === i2.config.mode && ie(e3);
      }
      function B(e3) {
        for (var t2 = e3 > 0 ? 0 : i2.config.showMonths - 1, n3 = e3 > 0 ? i2.config.showMonths : -1, o2 = t2; o2 != n3; o2 += e3)
          for (var s2 = i2.daysContainer.children[o2], r2 = e3 > 0 ? 0 : s2.children.length - 1, a2 = e3 > 0 ? s2.children.length : -1, c2 = r2; c2 != a2; c2 += e3) {
            var l2 = s2.children[c2];
            if (-1 === l2.className.indexOf("hidden") && ee(l2.dateObj)) return l2;
          }
      }
      function Y(e3, t2) {
        var n3 = g2(), o2 = te(n3 || document.body), s2 = void 0 !== e3 ? e3 : o2 ? n3 : void 0 !== i2.selectedDateElem && te(i2.selectedDateElem) ? i2.selectedDateElem : void 0 !== i2.todayDateElem && te(i2.todayDateElem) ? i2.todayDateElem : B(t2 > 0 ? 1 : -1);
        void 0 === s2 ? i2._input.focus() : o2 ? (function(e4, t3) {
          for (var n4 = -1 === e4.className.indexOf("Month") ? e4.dateObj.getMonth() : i2.currentMonth, o3 = t3 > 0 ? i2.config.showMonths : -1, s3 = t3 > 0 ? 1 : -1, r2 = n4 - i2.currentMonth; r2 != o3; r2 += s3)
            for (var a2 = i2.daysContainer.children[r2], c2 = n4 - i2.currentMonth === r2 ? e4.$i + t3 : t3 < 0 ? a2.children.length - 1 : 0, l2 = a2.children.length, d2 = c2; d2 >= 0 && d2 < l2 && d2 != (t3 > 0 ? l2 : -1); d2 += s3) {
              var u2 = a2.children[d2];
              if (-1 === u2.className.indexOf("hidden") && ee(u2.dateObj) && Math.abs(e4.$i - d2) >= Math.abs(t3))
                return F(u2);
            }
          i2.changeMonth(s3), Y(B(s3), 0);
        })(s2, t2) : F(s2);
      }
      function q(e3, t2) {
        for (var n3 = (new Date(e3, t2, 1).getDay() - i2.l10n.firstDayOfWeek + 7) % 7, o2 = i2.utils.getDaysInMonth((t2 - 1 + 12) % 12, e3), s2 = i2.utils.getDaysInMonth(t2, e3), r2 = window.document.createDocumentFragment(), a2 = i2.config.showMonths > 1, c2 = a2 ? "prevMonthDay hidden" : "prevMonthDay", l2 = a2 ? "nextMonthDay hidden" : "nextMonthDay", d2 = o2 + 1 - n3, p2 = 0; d2 <= o2; d2++, p2++)
          r2.appendChild(N("flatpickr-day " + c2, new Date(e3, t2 - 1, d2), 0, p2));
        for (d2 = 1; d2 <= s2; d2++, p2++)
          r2.appendChild(N("flatpickr-day", new Date(e3, t2, d2), 0, p2));
        for (var h2 = s2 + 1; h2 <= 42 - n3 && (1 === i2.config.showMonths || p2 % 7 != 0); h2++, p2++)
          r2.appendChild(N("flatpickr-day " + l2, new Date(e3, t2 + 1, h2 % s2), 0, p2));
        var f2 = u("div", "dayContainer");
        return f2.appendChild(r2), f2;
      }
      function R() {
        if (void 0 !== i2.daysContainer) {
          p(i2.daysContainer), i2.weekNumbers && p(i2.weekNumbers);
          for (var e3 = document.createDocumentFragment(), t2 = 0; t2 < i2.config.showMonths; t2++) {
            var n3 = new Date(i2.currentYear, i2.currentMonth, 1);
            n3.setMonth(i2.currentMonth + t2), e3.appendChild(q(n3.getFullYear(), n3.getMonth()));
          }
          i2.daysContainer.appendChild(e3), i2.days = i2.daysContainer.firstChild, "range" === i2.config.mode && 1 === i2.selectedDates.length && ie();
        }
      }
      function z() {
        if (!(i2.config.showMonths > 1 || "dropdown" !== i2.config.monthSelectorType)) {
          var e3 = function(e4) {
            return !(void 0 !== i2.config.minDate && i2.currentYear === i2.config.minDate.getFullYear() && e4 < i2.config.minDate.getMonth() || void 0 !== i2.config.maxDate && i2.currentYear === i2.config.maxDate.getFullYear() && e4 > i2.config.maxDate.getMonth());
          };
          i2.monthsDropdownContainer.tabIndex = -1, i2.monthsDropdownContainer.innerHTML = "";
          for (var t2 = 0; t2 < 12; t2++)
            if (e3(t2)) {
              var n3 = u("option", "flatpickr-monthDropdown-month");
              n3.value = new Date(i2.currentYear, t2).getMonth().toString(), n3.textContent = _(t2, i2.config.shorthandCurrentMonth, i2.l10n), n3.tabIndex = -1, i2.currentMonth === t2 && (n3.selected = true), i2.monthsDropdownContainer.appendChild(n3);
            }
        }
      }
      function U() {
        var e3, t2 = u("div", "flatpickr-month"), n3 = window.document.createDocumentFragment();
        i2.config.showMonths > 1 || "static" === i2.config.monthSelectorType ? e3 = u("span", "cur-month") : (i2.monthsDropdownContainer = u(
          "select",
          "flatpickr-monthDropdown-months"
        ), i2.monthsDropdownContainer.setAttribute(
          "aria-label",
          i2.l10n.monthAriaLabel
        ), I(i2.monthsDropdownContainer, "change", function(e4) {
          var t3 = m(e4), n4 = parseInt(t3.value, 10);
          i2.changeMonth(n4 - i2.currentMonth), _e("onMonthChange");
        }), z(), e3 = i2.monthsDropdownContainer);
        var o2 = f("cur-year", { tabindex: "-1" }), s2 = o2.getElementsByTagName("input")[0];
        s2.setAttribute("aria-label", i2.l10n.yearAriaLabel), i2.config.minDate && s2.setAttribute("min", i2.config.minDate.getFullYear().toString()), i2.config.maxDate && (s2.setAttribute("max", i2.config.maxDate.getFullYear().toString()), s2.disabled = !!i2.config.minDate && i2.config.minDate.getFullYear() === i2.config.maxDate.getFullYear());
        var r2 = u("div", "flatpickr-current-month");
        return r2.appendChild(e3), r2.appendChild(o2), n3.appendChild(r2), t2.appendChild(n3), { container: t2, yearElement: s2, monthElement: e3 };
      }
      function K() {
        p(i2.monthNav), i2.monthNav.appendChild(i2.prevMonthNav), i2.config.showMonths && (i2.yearElements = [], i2.monthElements = []);
        for (var e3 = i2.config.showMonths; e3--; ) {
          var t2 = U();
          i2.yearElements.push(t2.yearElement), i2.monthElements.push(t2.monthElement), i2.monthNav.appendChild(t2.container);
        }
        i2.monthNav.appendChild(i2.nextMonthNav);
      }
      function V() {
        i2.weekdayContainer ? p(i2.weekdayContainer) : i2.weekdayContainer = u("div", "flatpickr-weekdays");
        for (var e3 = i2.config.showMonths; e3--; ) {
          var t2 = u("div", "flatpickr-weekdaycontainer");
          i2.weekdayContainer.appendChild(t2);
        }
        return Q(), i2.weekdayContainer;
      }
      function Q() {
        if (i2.weekdayContainer) {
          var e3 = i2.l10n.firstDayOfWeek, t2 = E(i2.l10n.weekdays.shorthand);
          e3 > 0 && e3 < t2.length && (t2 = E(t2.splice(e3, t2.length), t2.splice(0, e3)));
          for (var n3 = i2.config.showMonths; n3--; )
            i2.weekdayContainer.children[n3].innerHTML = "\n      <span class='flatpickr-weekday'>\n        " + t2.join("</span><span class='flatpickr-weekday'>") + "\n      </span>\n      ";
        }
      }
      function G(e3, t2) {
        void 0 === t2 && (t2 = true);
        var n3 = t2 ? e3 : e3 - i2.currentMonth;
        n3 < 0 && true === i2._hidePrevMonthArrow || n3 > 0 && true === i2._hideNextMonthArrow || (i2.currentMonth += n3, (i2.currentMonth < 0 || i2.currentMonth > 11) && (i2.currentYear += i2.currentMonth > 11 ? 1 : -1, i2.currentMonth = (i2.currentMonth + 12) % 12, _e("onYearChange"), z()), R(), _e("onMonthChange"), ye());
      }
      function J(e3) {
        return i2.calendarContainer.contains(e3);
      }
      function Z(e3) {
        if (i2.isOpen && !i2.config.inline) {
          var t2 = m(e3), n3 = J(t2), o2 = !(t2 === i2.input || t2 === i2.altInput || i2.element.contains(t2) || e3.path && e3.path.indexOf && (~e3.path.indexOf(i2.input) || ~e3.path.indexOf(i2.altInput)) || n3 || J(e3.relatedTarget)), s2 = !i2.config.ignoredFocusElements.some(function(e4) {
            return e4.contains(t2);
          });
          o2 && s2 && (i2.config.allowInput && i2.setDate(
            i2._input.value,
            false,
            i2.config.altInput ? i2.config.altFormat : i2.config.dateFormat
          ), void 0 !== i2.timeContainer && void 0 !== i2.minuteElement && void 0 !== i2.hourElement && "" !== i2.input.value && void 0 !== i2.input.value && j2(), i2.close(), i2.config && "range" === i2.config.mode && 1 === i2.selectedDates.length && i2.clear(false));
        }
      }
      function X(e3) {
        if (!(!e3 || i2.config.minDate && e3 < i2.config.minDate.getFullYear() || i2.config.maxDate && e3 > i2.config.maxDate.getFullYear())) {
          var t2 = e3, n3 = i2.currentYear !== t2;
          i2.currentYear = t2 || i2.currentYear, i2.config.maxDate && i2.currentYear === i2.config.maxDate.getFullYear() ? i2.currentMonth = Math.min(
            i2.config.maxDate.getMonth(),
            i2.currentMonth
          ) : i2.config.minDate && i2.currentYear === i2.config.minDate.getFullYear() && (i2.currentMonth = Math.max(
            i2.config.minDate.getMonth(),
            i2.currentMonth
          )), n3 && (i2.redraw(), _e("onYearChange"), z());
        }
      }
      function ee(e3, t2) {
        var n3;
        void 0 === t2 && (t2 = true);
        var o2 = i2.parseDate(e3, void 0, t2);
        if (i2.config.minDate && o2 && x(o2, i2.config.minDate, void 0 !== t2 ? t2 : !i2.minDateHasTime) < 0 || i2.config.maxDate && o2 && x(o2, i2.config.maxDate, void 0 !== t2 ? t2 : !i2.maxDateHasTime) > 0)
          return false;
        if (!i2.config.enable && 0 === i2.config.disable.length) return true;
        if (void 0 === o2) return false;
        for (var s2 = !!i2.config.enable, r2 = null !== (n3 = i2.config.enable) && void 0 !== n3 ? n3 : i2.config.disable, a2 = 0, c2 = void 0; a2 < r2.length; a2++) {
          if ("function" == typeof (c2 = r2[a2]) && c2(o2)) return s2;
          if (c2 instanceof Date && void 0 !== o2 && c2.getTime() === o2.getTime())
            return s2;
          if ("string" == typeof c2) {
            var l2 = i2.parseDate(c2, void 0, true);
            return l2 && l2.getTime() === o2.getTime() ? s2 : !s2;
          }
          if ("object" == typeof c2 && void 0 !== o2 && c2.from && c2.to && o2.getTime() >= c2.from.getTime() && o2.getTime() <= c2.to.getTime())
            return s2;
        }
        return !s2;
      }
      function te(e3) {
        return void 0 !== i2.daysContainer && -1 === e3.className.indexOf("hidden") && -1 === e3.className.indexOf("flatpickr-disabled") && i2.daysContainer.contains(e3);
      }
      function ne(e3) {
        var t2 = e3.target === i2._input, n3 = i2._input.value.trimEnd() !== be();
        !t2 || !n3 || e3.relatedTarget && J(e3.relatedTarget) || i2.setDate(
          i2._input.value,
          true,
          e3.target === i2.altInput ? i2.config.altFormat : i2.config.dateFormat
        );
      }
      function oe(t2) {
        var n3 = m(t2), o2 = i2.config.wrap ? e2.contains(n3) : n3 === i2._input, s2 = i2.config.allowInput, r2 = i2.isOpen && (!s2 || !o2), a2 = i2.config.inline && o2 && !s2;
        if (13 === t2.keyCode && o2) {
          if (s2)
            return i2.setDate(
              i2._input.value,
              true,
              n3 === i2.altInput ? i2.config.altFormat : i2.config.dateFormat
            ), i2.close(), n3.blur();
          i2.open();
        } else if (J(n3) || r2 || a2) {
          var c2 = !!i2.timeContainer && i2.timeContainer.contains(n3);
          switch (t2.keyCode) {
            case 13:
              c2 ? (t2.preventDefault(), j2(), ue()) : pe(t2);
              break;
            case 27:
              t2.preventDefault(), ue();
              break;
            case 8:
            case 46:
              o2 && !i2.config.allowInput && (t2.preventDefault(), i2.clear());
              break;
            case 37:
            case 39:
              if (c2 || o2) i2.hourElement && i2.hourElement.focus();
              else {
                t2.preventDefault();
                var l2 = g2();
                if (void 0 !== i2.daysContainer && (false === s2 || l2 && te(l2))) {
                  var d2 = 39 === t2.keyCode ? 1 : -1;
                  t2.ctrlKey ? (t2.stopPropagation(), G(d2), Y(B(1), 0)) : Y(void 0, d2);
                }
              }
              break;
            case 38:
            case 40:
              t2.preventDefault();
              var u2 = 40 === t2.keyCode ? 1 : -1;
              i2.daysContainer && void 0 !== n3.$i || n3 === i2.input || n3 === i2.altInput ? t2.ctrlKey ? (t2.stopPropagation(), X(i2.currentYear - u2), Y(B(1), 0)) : c2 || Y(void 0, 7 * u2) : n3 === i2.currentYearElement ? X(i2.currentYear - u2) : i2.config.enableTime && (!c2 && i2.hourElement && i2.hourElement.focus(), j2(t2), i2._debouncedChange());
              break;
            case 9:
              if (c2) {
                var p2 = [i2.hourElement, i2.minuteElement, i2.secondElement, i2.amPM].concat(i2.pluginElements).filter(function(e3) {
                  return e3;
                }), h2 = p2.indexOf(n3);
                if (-1 !== h2) {
                  var f2 = p2[h2 + (t2.shiftKey ? -1 : 1)];
                  t2.preventDefault(), (f2 || i2._input).focus();
                }
              } else
                !i2.config.noCalendar && i2.daysContainer && i2.daysContainer.contains(n3) && t2.shiftKey && (t2.preventDefault(), i2._input.focus());
          }
        }
        if (void 0 !== i2.amPM && n3 === i2.amPM)
          switch (t2.key) {
            case i2.l10n.amPM[0].charAt(0):
            case i2.l10n.amPM[0].charAt(0).toLowerCase():
              i2.amPM.textContent = i2.l10n.amPM[0], A2(), Ce();
              break;
            case i2.l10n.amPM[1].charAt(0):
            case i2.l10n.amPM[1].charAt(0).toLowerCase():
              i2.amPM.textContent = i2.l10n.amPM[1], A2(), Ce();
          }
        (o2 || J(n3)) && _e("onKeyDown", t2);
      }
      function ie(e3, t2) {
        if (void 0 === t2 && (t2 = "flatpickr-day"), 1 === i2.selectedDates.length && (!e3 || e3.classList.contains(t2) && !e3.classList.contains("flatpickr-disabled"))) {
          for (var n3 = e3 ? e3.dateObj.getTime() : i2.days.firstElementChild.dateObj.getTime(), o2 = i2.parseDate(i2.selectedDates[0], void 0, true).getTime(), s2 = Math.min(n3, i2.selectedDates[0].getTime()), r2 = Math.max(n3, i2.selectedDates[0].getTime()), a2 = false, c2 = 0, l2 = 0, d2 = s2; d2 < r2; d2 += 864e5)
            ee(new Date(d2), true) || (a2 = a2 || d2 > s2 && d2 < r2, d2 < o2 && (!c2 || d2 > c2) ? c2 = d2 : d2 > o2 && (!l2 || d2 < l2) && (l2 = d2));
          Array.from(
            i2.rContainer.querySelectorAll(
              "*:nth-child(-n+" + i2.config.showMonths + ") > ." + t2
            )
          ).forEach(function(t3) {
            var s3, r3, d3, u2 = t3.dateObj.getTime(), p2 = c2 > 0 && u2 < c2 || l2 > 0 && u2 > l2;
            if (p2)
              return t3.classList.add("notAllowed"), void ["inRange", "startRange", "endRange"].forEach(function(e4) {
                t3.classList.remove(e4);
              });
            a2 && !p2 || (["startRange", "inRange", "endRange", "notAllowed"].forEach(
              function(e4) {
                t3.classList.remove(e4);
              }
            ), void 0 !== e3 && (e3.classList.add(
              n3 <= i2.selectedDates[0].getTime() ? "startRange" : "endRange"
            ), o2 < n3 && u2 === o2 ? t3.classList.add("startRange") : o2 > n3 && u2 === o2 && t3.classList.add("endRange"), u2 >= c2 && (0 === l2 || u2 <= l2) && (r3 = o2, d3 = n3, (s3 = u2) > Math.min(r3, d3) && s3 < Math.max(r3, d3)) && t3.classList.add("inRange")));
          });
        }
      }
      function se() {
        !i2.isOpen || i2.config.static || i2.config.inline || le();
      }
      function re(e3) {
        return function(t2) {
          var n3 = i2.config["_" + e3 + "Date"] = i2.parseDate(
            t2,
            i2.config.dateFormat
          ), o2 = i2.config["_" + ("min" === e3 ? "max" : "min") + "Date"];
          void 0 !== n3 && (i2["min" === e3 ? "minDateHasTime" : "maxDateHasTime"] = n3.getHours() > 0 || n3.getMinutes() > 0 || n3.getSeconds() > 0), i2.selectedDates && (i2.selectedDates = i2.selectedDates.filter(function(e4) {
            return ee(e4);
          }), i2.selectedDates.length || "min" !== e3 || M(n3), Ce()), i2.daysContainer && (de(), void 0 !== n3 ? i2.currentYearElement[e3] = n3.getFullYear().toString() : i2.currentYearElement.removeAttribute(e3), i2.currentYearElement.disabled = !!o2 && void 0 !== n3 && o2.getFullYear() === n3.getFullYear());
        };
      }
      function ae() {
        return i2.config.wrap ? e2.querySelector("[data-input]") : e2;
      }
      function ce() {
        "object" != typeof i2.config.locale && void 0 === P.l10ns[i2.config.locale] && i2.config.errorHandler(
          new Error("flatpickr: invalid locale " + i2.config.locale)
        ), i2.l10n = $2(
          $2({}, P.l10ns.default),
          "object" == typeof i2.config.locale ? i2.config.locale : "default" !== i2.config.locale ? P.l10ns[i2.config.locale] : void 0
        ), w.D = "(" + i2.l10n.weekdays.shorthand.join("|") + ")", w.l = "(" + i2.l10n.weekdays.longhand.join("|") + ")", w.M = "(" + i2.l10n.months.shorthand.join("|") + ")", w.F = "(" + i2.l10n.months.longhand.join("|") + ")", w.K = "(" + i2.l10n.amPM[0] + "|" + i2.l10n.amPM[1] + "|" + i2.l10n.amPM[0].toLowerCase() + "|" + i2.l10n.amPM[1].toLowerCase() + ")", void 0 === $2($2({}, n2), JSON.parse(JSON.stringify(e2.dataset || {}))).time_24hr && void 0 === P.defaultConfig.time_24hr && (i2.config.time_24hr = i2.l10n.time_24hr), i2.formatDate = b(i2), i2.parseDate = C({ config: i2.config, l10n: i2.l10n });
      }
      function le(e3) {
        if ("function" != typeof i2.config.position) {
          if (void 0 !== i2.calendarContainer) {
            _e("onPreCalendarPosition");
            var t2 = e3 || i2._positionElement, n3 = Array.prototype.reduce.call(
              i2.calendarContainer.children,
              function(e4, t3) {
                return e4 + t3.offsetHeight;
              },
              0
            ), o2 = i2.calendarContainer.offsetWidth, s2 = i2.config.position.split(" "), r2 = s2[0], a2 = s2.length > 1 ? s2[1] : null, c2 = t2.getBoundingClientRect(), l2 = window.innerHeight - c2.bottom, u2 = "above" === r2 || "below" !== r2 && l2 < n3 && c2.top > n3, p2 = window.pageYOffset + c2.top + (u2 ? -n3 - 2 : t2.offsetHeight + 2);
            if (d(i2.calendarContainer, "arrowTop", !u2), d(i2.calendarContainer, "arrowBottom", u2), !i2.config.inline) {
              var h2 = window.pageXOffset + c2.left, f2 = false, m2 = false;
              "center" === a2 ? (h2 -= (o2 - c2.width) / 2, f2 = true) : "right" === a2 && (h2 -= o2 - c2.width, m2 = true), d(i2.calendarContainer, "arrowLeft", !f2 && !m2), d(i2.calendarContainer, "arrowCenter", f2), d(i2.calendarContainer, "arrowRight", m2);
              var g3 = window.document.body.offsetWidth - (window.pageXOffset + c2.right), _2 = h2 + o2 > window.document.body.offsetWidth, v3 = g3 + o2 > window.document.body.offsetWidth;
              if (d(i2.calendarContainer, "rightMost", _2), !i2.config.static)
                if (i2.calendarContainer.style.top = p2 + "px", _2)
                  if (v3) {
                    var w2 = (function() {
                      for (var e4 = null, t3 = 0; t3 < document.styleSheets.length; t3++) {
                        var n4 = document.styleSheets[t3];
                        if (n4.cssRules) {
                          try {
                            n4.cssRules;
                          } catch (e5) {
                            continue;
                          }
                          e4 = n4;
                          break;
                        }
                      }
                      return null != e4 ? e4 : (o3 = document.createElement("style"), document.head.appendChild(o3), o3.sheet);
                      var o3;
                    })();
                    if (void 0 === w2) return;
                    var y3 = window.document.body.offsetWidth, b2 = Math.max(0, y3 / 2 - o2 / 2), C2 = w2.cssRules.length, x2 = "{left:" + c2.left + "px;right:auto;}";
                    d(i2.calendarContainer, "rightMost", false), d(i2.calendarContainer, "centerMost", true), w2.insertRule(
                      ".flatpickr-calendar.centerMost:before,.flatpickr-calendar.centerMost:after" + x2,
                      C2
                    ), i2.calendarContainer.style.left = b2 + "px", i2.calendarContainer.style.right = "auto";
                  } else
                    i2.calendarContainer.style.left = "auto", i2.calendarContainer.style.right = g3 + "px";
                else
                  i2.calendarContainer.style.left = h2 + "px", i2.calendarContainer.style.right = "auto";
            }
          }
        } else i2.config.position(i2, e3);
      }
      function de() {
        i2.config.noCalendar || i2.isMobile || (z(), ye(), R());
      }
      function ue() {
        i2._input.focus(), -1 !== window.navigator.userAgent.indexOf("MSIE") || void 0 !== navigator.msMaxTouchPoints ? setTimeout(i2.close, 0) : i2.close();
      }
      function pe(e3) {
        e3.preventDefault(), e3.stopPropagation();
        var t2 = h(m(e3), function(e4) {
          return e4.classList && e4.classList.contains("flatpickr-day") && !e4.classList.contains("flatpickr-disabled") && !e4.classList.contains("notAllowed");
        });
        if (void 0 !== t2) {
          var n3 = t2, o2 = i2.latestSelectedDateObj = new Date(n3.dateObj.getTime()), s2 = (o2.getMonth() < i2.currentMonth || o2.getMonth() > i2.currentMonth + i2.config.showMonths - 1) && "range" !== i2.config.mode;
          if (i2.selectedDateElem = n3, "single" === i2.config.mode)
            i2.selectedDates = [o2];
          else if ("multiple" === i2.config.mode) {
            var r2 = we(o2);
            r2 ? i2.selectedDates.splice(parseInt(r2), 1) : i2.selectedDates.push(o2);
          } else
            "range" === i2.config.mode && (2 === i2.selectedDates.length && i2.clear(false, false), i2.latestSelectedDateObj = o2, i2.selectedDates.push(o2), 0 !== x(o2, i2.selectedDates[0], true) && i2.selectedDates.sort(function(e4, t3) {
              return e4.getTime() - t3.getTime();
            }));
          if (A2(), s2) {
            var a2 = i2.currentYear !== o2.getFullYear();
            i2.currentYear = o2.getFullYear(), i2.currentMonth = o2.getMonth(), a2 && (_e("onYearChange"), z()), _e("onMonthChange");
          }
          if (ye(), R(), Ce(), s2 || "range" === i2.config.mode || 1 !== i2.config.showMonths ? void 0 !== i2.selectedDateElem && void 0 === i2.hourElement && i2.selectedDateElem && i2.selectedDateElem.focus() : F(n3), void 0 !== i2.hourElement && void 0 !== i2.hourElement && i2.hourElement.focus(), i2.config.closeOnSelect) {
            var c2 = "single" === i2.config.mode && !i2.config.enableTime, l2 = "range" === i2.config.mode && 2 === i2.selectedDates.length && !i2.config.enableTime;
            (c2 || l2) && ue();
          }
          O();
        }
      }
      i2.parseDate = C({ config: i2.config, l10n: i2.l10n }), i2._handlers = [], i2.pluginElements = [], i2.loadedPlugins = [], i2._bind = I, i2._setHoursFromDate = M, i2._positionCalendar = le, i2.changeMonth = G, i2.changeYear = X, i2.clear = function(e3, t2) {
        if (void 0 === e3 && (e3 = true), void 0 === t2 && (t2 = true), i2.input.value = "", void 0 !== i2.altInput && (i2.altInput.value = ""), void 0 !== i2.mobileInput && (i2.mobileInput.value = ""), i2.selectedDates = [], i2.latestSelectedDateObj = void 0, true === t2 && (i2.currentYear = i2._initialDate.getFullYear(), i2.currentMonth = i2._initialDate.getMonth()), true === i2.config.enableTime) {
          var n3 = k(i2.config);
          T(n3.hours, n3.minutes, n3.seconds);
        }
        i2.redraw(), e3 && _e("onChange");
      }, i2.close = function() {
        i2.isOpen = false, i2.isMobile || (void 0 !== i2.calendarContainer && i2.calendarContainer.classList.remove("open"), void 0 !== i2._input && i2._input.classList.remove("active")), _e("onClose");
      }, i2.onMouseOver = ie, i2._createElement = u, i2.createDay = N, i2.destroy = function() {
        void 0 !== i2.config && _e("onDestroy");
        for (var e3 = i2._handlers.length; e3--; ) i2._handlers[e3].remove();
        if (i2._handlers = [], i2.mobileInput)
          i2.mobileInput.parentNode && i2.mobileInput.parentNode.removeChild(i2.mobileInput), i2.mobileInput = void 0;
        else if (i2.calendarContainer && i2.calendarContainer.parentNode)
          if (i2.config.static && i2.calendarContainer.parentNode) {
            var t2 = i2.calendarContainer.parentNode;
            if (t2.lastChild && t2.removeChild(t2.lastChild), t2.parentNode) {
              for (; t2.firstChild; ) t2.parentNode.insertBefore(t2.firstChild, t2);
              t2.parentNode.removeChild(t2);
            }
          } else
            i2.calendarContainer.parentNode.removeChild(i2.calendarContainer);
        i2.altInput && (i2.input.type = "text", i2.altInput.parentNode && i2.altInput.parentNode.removeChild(i2.altInput), delete i2.altInput), i2.input && (i2.input.type = i2.input._type, i2.input.classList.remove("flatpickr-input"), i2.input.removeAttribute("readonly")), [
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
          "config"
        ].forEach(function(e4) {
          try {
            delete i2[e4];
          } catch (e5) {
          }
        });
      }, i2.isEnabled = ee, i2.jumpToDate = L, i2.updateValue = Ce, i2.open = function(e3, t2) {
        if (void 0 === t2 && (t2 = i2._positionElement), true === i2.isMobile) {
          if (e3) {
            e3.preventDefault();
            var n3 = m(e3);
            n3 && n3.blur();
          }
          return void 0 !== i2.mobileInput && (i2.mobileInput.focus(), i2.mobileInput.click()), void _e("onOpen");
        }
        if (!i2._input.disabled && !i2.config.inline) {
          var o2 = i2.isOpen;
          i2.isOpen = true, o2 || (i2.calendarContainer.classList.add("open"), i2._input.classList.add("active"), _e("onOpen"), le(t2)), true === i2.config.enableTime && true === i2.config.noCalendar && (false !== i2.config.allowInput || void 0 !== e3 && i2.timeContainer.contains(e3.relatedTarget) || setTimeout(function() {
            return i2.hourElement.select();
          }, 50));
        }
      }, i2.redraw = de, i2.set = function(e3, n3) {
        if (null !== e3 && "object" == typeof e3)
          for (var o2 in Object.assign(i2.config, e3), e3)
            void 0 !== he[o2] && he[o2].forEach(function(e4) {
              return e4();
            });
        else
          i2.config[e3] = n3, void 0 !== he[e3] ? he[e3].forEach(function(e4) {
            return e4();
          }) : t.indexOf(e3) > -1 && (i2.config[e3] = l(n3));
        i2.redraw(), Ce(true);
      }, i2.setDate = function(e3, t2, n3) {
        if (void 0 === t2 && (t2 = false), void 0 === n3 && (n3 = i2.config.dateFormat), 0 !== e3 && !e3 || e3 instanceof Array && 0 === e3.length)
          return i2.clear(t2);
        fe(e3, n3), i2.latestSelectedDateObj = i2.selectedDates[i2.selectedDates.length - 1], i2.redraw(), L(void 0, t2), M(), 0 === i2.selectedDates.length && i2.clear(false), Ce(t2), t2 && _e("onChange");
      }, i2.toggle = function(e3) {
        if (true === i2.isOpen) return i2.close();
        i2.open(e3);
      };
      var he = {
        locale: [ce, Q],
        showMonths: [K, y2, V],
        minDate: [L],
        maxDate: [L],
        positionElement: [ge],
        clickOpens: [
          function() {
            true === i2.config.clickOpens ? (I(i2._input, "focus", i2.open), I(i2._input, "click", i2.open)) : (i2._input.removeEventListener("focus", i2.open), i2._input.removeEventListener("click", i2.open));
          }
        ]
      };
      function fe(e3, t2) {
        var n3 = [];
        if (e3 instanceof Array)
          n3 = e3.map(function(e4) {
            return i2.parseDate(e4, t2);
          });
        else if (e3 instanceof Date || "number" == typeof e3)
          n3 = [i2.parseDate(e3, t2)];
        else if ("string" == typeof e3)
          switch (i2.config.mode) {
            case "single":
            case "time":
              n3 = [i2.parseDate(e3, t2)];
              break;
            case "multiple":
              n3 = e3.split(i2.config.conjunction).map(function(e4) {
                return i2.parseDate(e4, t2);
              });
              break;
            case "range":
              n3 = e3.split(i2.l10n.rangeSeparator).map(function(e4) {
                return i2.parseDate(e4, t2);
              });
          }
        else
          i2.config.errorHandler(
            new Error("Invalid date supplied: " + JSON.stringify(e3))
          );
        i2.selectedDates = i2.config.allowInvalidPreload ? n3 : n3.filter(function(e4) {
          return e4 instanceof Date && ee(e4, false);
        }), "range" === i2.config.mode && i2.selectedDates.sort(function(e4, t3) {
          return e4.getTime() - t3.getTime();
        });
      }
      function me(e3) {
        return e3.slice().map(function(e4) {
          return "string" == typeof e4 || "number" == typeof e4 || e4 instanceof Date ? i2.parseDate(e4, void 0, true) : e4 && "object" == typeof e4 && e4.from && e4.to ? {
            from: i2.parseDate(e4.from, void 0),
            to: i2.parseDate(e4.to, void 0)
          } : e4;
        }).filter(function(e4) {
          return e4;
        });
      }
      function ge() {
        i2._positionElement = i2.config.positionElement || i2._input;
      }
      function _e(e3, t2) {
        if (void 0 !== i2.config) {
          var n3 = i2.config[e3];
          if (void 0 !== n3 && n3.length > 0)
            for (var o2 = 0; n3[o2] && o2 < n3.length; o2++)
              n3[o2](i2.selectedDates, i2.input.value, i2, t2);
          "onChange" === e3 && (i2.input.dispatchEvent(ve("change")), i2.input.dispatchEvent(ve("input")));
        }
      }
      function ve(e3) {
        var t2 = document.createEvent("Event");
        return t2.initEvent(e3, true, true), t2;
      }
      function we(e3) {
        for (var t2 = 0; t2 < i2.selectedDates.length; t2++) {
          var n3 = i2.selectedDates[t2];
          if (n3 instanceof Date && 0 === x(n3, e3)) return "" + t2;
        }
        return false;
      }
      function ye() {
        i2.config.noCalendar || i2.isMobile || !i2.monthNav || (i2.yearElements.forEach(function(e3, t2) {
          var n3 = new Date(i2.currentYear, i2.currentMonth, 1);
          n3.setMonth(i2.currentMonth + t2), i2.config.showMonths > 1 || "static" === i2.config.monthSelectorType ? i2.monthElements[t2].textContent = _(n3.getMonth(), i2.config.shorthandCurrentMonth, i2.l10n) + " " : i2.monthsDropdownContainer.value = n3.getMonth().toString(), e3.value = n3.getFullYear().toString();
        }), i2._hidePrevMonthArrow = void 0 !== i2.config.minDate && (i2.currentYear === i2.config.minDate.getFullYear() ? i2.currentMonth <= i2.config.minDate.getMonth() : i2.currentYear < i2.config.minDate.getFullYear()), i2._hideNextMonthArrow = void 0 !== i2.config.maxDate && (i2.currentYear === i2.config.maxDate.getFullYear() ? i2.currentMonth + 1 > i2.config.maxDate.getMonth() : i2.currentYear > i2.config.maxDate.getFullYear()));
      }
      function be(e3) {
        var t2 = e3 || (i2.config.altInput ? i2.config.altFormat : i2.config.dateFormat);
        return i2.selectedDates.map(function(e4) {
          return i2.formatDate(e4, t2);
        }).filter(function(e4, t3, n3) {
          return "range" !== i2.config.mode || i2.config.enableTime || n3.indexOf(e4) === t3;
        }).join(
          "range" !== i2.config.mode ? i2.config.conjunction : i2.l10n.rangeSeparator
        );
      }
      function Ce(e3) {
        void 0 === e3 && (e3 = true), void 0 !== i2.mobileInput && i2.mobileFormatStr && (i2.mobileInput.value = void 0 !== i2.latestSelectedDateObj ? i2.formatDate(i2.latestSelectedDateObj, i2.mobileFormatStr) : ""), i2.input.value = be(i2.config.dateFormat), void 0 !== i2.altInput && (i2.altInput.value = be(i2.config.altFormat)), false !== e3 && _e("onValueUpdate");
      }
      function xe(e3) {
        var t2 = m(e3), n3 = i2.prevMonthNav.contains(t2), o2 = i2.nextMonthNav.contains(t2);
        n3 || o2 ? G(n3 ? -1 : 1) : i2.yearElements.indexOf(t2) >= 0 ? t2.select() : t2.classList.contains("arrowUp") ? i2.changeYear(i2.currentYear + 1) : t2.classList.contains("arrowDown") && i2.changeYear(i2.currentYear - 1);
      }
      return (function() {
        i2.element = i2.input = e2, i2.isOpen = false, (function() {
          var s3 = [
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
            "disableMobile"
          ], r2 = $2($2({}, JSON.parse(JSON.stringify(e2.dataset || {}))), n2), a2 = {};
          i2.config.parseDate = r2.parseDate, i2.config.formatDate = r2.formatDate, Object.defineProperty(i2.config, "enable", {
            get: function() {
              return i2.config._enable;
            },
            set: function(e3) {
              i2.config._enable = me(e3);
            }
          }), Object.defineProperty(i2.config, "disable", {
            get: function() {
              return i2.config._disable;
            },
            set: function(e3) {
              i2.config._disable = me(e3);
            }
          });
          var c2 = "time" === r2.mode;
          if (!r2.dateFormat && (r2.enableTime || c2)) {
            var d2 = P.defaultConfig.dateFormat || o.dateFormat;
            a2.dateFormat = r2.noCalendar || c2 ? "H:i" + (r2.enableSeconds ? ":S" : "") : d2 + " H:i" + (r2.enableSeconds ? ":S" : "");
          }
          if (r2.altInput && (r2.enableTime || c2) && !r2.altFormat) {
            var u2 = P.defaultConfig.altFormat || o.altFormat;
            a2.altFormat = r2.noCalendar || c2 ? "h:i" + (r2.enableSeconds ? ":S K" : " K") : u2 + " h:i" + (r2.enableSeconds ? ":S" : "") + " K";
          }
          Object.defineProperty(i2.config, "minDate", {
            get: function() {
              return i2.config._minDate;
            },
            set: re("min")
          }), Object.defineProperty(i2.config, "maxDate", {
            get: function() {
              return i2.config._maxDate;
            },
            set: re("max")
          });
          var p2 = function(e3) {
            return function(t2) {
              i2.config["min" === e3 ? "_minTime" : "_maxTime"] = i2.parseDate(
                t2,
                "H:i:S"
              );
            };
          };
          Object.defineProperty(i2.config, "minTime", {
            get: function() {
              return i2.config._minTime;
            },
            set: p2("min")
          }), Object.defineProperty(i2.config, "maxTime", {
            get: function() {
              return i2.config._maxTime;
            },
            set: p2("max")
          }), "time" === r2.mode && (i2.config.noCalendar = true, i2.config.enableTime = true), Object.assign(i2.config, a2, r2);
          for (var h2 = 0; h2 < s3.length; h2++)
            i2.config[s3[h2]] = true === i2.config[s3[h2]] || "true" === i2.config[s3[h2]];
          for (t.filter(function(e3) {
            return void 0 !== i2.config[e3];
          }).forEach(function(e3) {
            i2.config[e3] = l(i2.config[e3] || []).map(v2);
          }), i2.isMobile = !i2.config.disableMobile && !i2.config.inline && "single" === i2.config.mode && !i2.config.disable.length && !i2.config.enable && !i2.config.weekNumbers && /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
            navigator.userAgent
          ), h2 = 0; h2 < i2.config.plugins.length; h2++) {
            var f2 = i2.config.plugins[h2](i2) || {};
            for (var m2 in f2)
              t.indexOf(m2) > -1 ? i2.config[m2] = l(f2[m2]).map(v2).concat(i2.config[m2]) : void 0 === r2[m2] && (i2.config[m2] = f2[m2]);
          }
          r2.altInputClass || (i2.config.altInputClass = ae().className + " " + i2.config.altInputClass), _e("onParseConfig");
        })(), ce(), i2.input = ae(), i2.input ? (i2.input._type = i2.input.type, i2.input.type = "text", i2.input.classList.add("flatpickr-input"), i2._input = i2.input, i2.config.altInput && (i2.altInput = u(i2.input.nodeName, i2.config.altInputClass), i2._input = i2.altInput, i2.altInput.placeholder = i2.input.placeholder, i2.altInput.disabled = i2.input.disabled, i2.altInput.required = i2.input.required, i2.altInput.tabIndex = i2.input.tabIndex, i2.altInput.type = "text", i2.input.setAttribute("type", "hidden"), !i2.config.static && i2.input.parentNode && i2.input.parentNode.insertBefore(
          i2.altInput,
          i2.input.nextSibling
        )), i2.config.allowInput || i2._input.setAttribute("readonly", "readonly"), ge()) : i2.config.errorHandler(
          new Error("Invalid input element specified")
        ), (function() {
          i2.selectedDates = [], i2.now = i2.parseDate(i2.config.now) || /* @__PURE__ */ new Date();
          var e3 = i2.config.defaultDate || ("INPUT" !== i2.input.nodeName && "TEXTAREA" !== i2.input.nodeName || !i2.input.placeholder || i2.input.value !== i2.input.placeholder ? i2.input.value : null);
          e3 && fe(e3, i2.config.dateFormat), i2._initialDate = i2.selectedDates.length > 0 ? i2.selectedDates[0] : i2.config.minDate && i2.config.minDate.getTime() > i2.now.getTime() ? i2.config.minDate : i2.config.maxDate && i2.config.maxDate.getTime() < i2.now.getTime() ? i2.config.maxDate : i2.now, i2.currentYear = i2._initialDate.getFullYear(), i2.currentMonth = i2._initialDate.getMonth(), i2.selectedDates.length > 0 && (i2.latestSelectedDateObj = i2.selectedDates[0]), void 0 !== i2.config.minTime && (i2.config.minTime = i2.parseDate(i2.config.minTime, "H:i")), void 0 !== i2.config.maxTime && (i2.config.maxTime = i2.parseDate(i2.config.maxTime, "H:i")), i2.minDateHasTime = !!i2.config.minDate && (i2.config.minDate.getHours() > 0 || i2.config.minDate.getMinutes() > 0 || i2.config.minDate.getSeconds() > 0), i2.maxDateHasTime = !!i2.config.maxDate && (i2.config.maxDate.getHours() > 0 || i2.config.maxDate.getMinutes() > 0 || i2.config.maxDate.getSeconds() > 0);
        })(), i2.utils = {
          getDaysInMonth: function(e3, t2) {
            return void 0 === e3 && (e3 = i2.currentMonth), void 0 === t2 && (t2 = i2.currentYear), 1 === e3 && (t2 % 4 == 0 && t2 % 100 != 0 || t2 % 400 == 0) ? 29 : i2.l10n.daysInMonth[e3];
          }
        }, i2.isMobile || (function() {
          var e3 = window.document.createDocumentFragment();
          if (i2.calendarContainer = u("div", "flatpickr-calendar"), i2.calendarContainer.tabIndex = -1, !i2.config.noCalendar) {
            if (e3.appendChild(
              (i2.monthNav = u("div", "flatpickr-months"), i2.yearElements = [], i2.monthElements = [], i2.prevMonthNav = u("span", "flatpickr-prev-month"), i2.prevMonthNav.innerHTML = i2.config.prevArrow, i2.nextMonthNav = u("span", "flatpickr-next-month"), i2.nextMonthNav.innerHTML = i2.config.nextArrow, K(), Object.defineProperty(i2, "_hidePrevMonthArrow", {
                get: function() {
                  return i2.__hidePrevMonthArrow;
                },
                set: function(e4) {
                  i2.__hidePrevMonthArrow !== e4 && (d(i2.prevMonthNav, "flatpickr-disabled", e4), i2.__hidePrevMonthArrow = e4);
                }
              }), Object.defineProperty(i2, "_hideNextMonthArrow", {
                get: function() {
                  return i2.__hideNextMonthArrow;
                },
                set: function(e4) {
                  i2.__hideNextMonthArrow !== e4 && (d(i2.nextMonthNav, "flatpickr-disabled", e4), i2.__hideNextMonthArrow = e4);
                }
              }), i2.currentYearElement = i2.yearElements[0], ye(), i2.monthNav)
            ), i2.innerContainer = u("div", "flatpickr-innerContainer"), i2.config.weekNumbers) {
              var t2 = (function() {
                i2.calendarContainer.classList.add("hasWeeks");
                var e4 = u("div", "flatpickr-weekwrapper");
                e4.appendChild(
                  u("span", "flatpickr-weekday", i2.l10n.weekAbbreviation)
                );
                var t3 = u("div", "flatpickr-weeks");
                return e4.appendChild(t3), { weekWrapper: e4, weekNumbers: t3 };
              })(), n3 = t2.weekWrapper, o2 = t2.weekNumbers;
              i2.innerContainer.appendChild(n3), i2.weekNumbers = o2, i2.weekWrapper = n3;
            }
            i2.rContainer = u("div", "flatpickr-rContainer"), i2.rContainer.appendChild(V()), i2.daysContainer || (i2.daysContainer = u("div", "flatpickr-days"), i2.daysContainer.tabIndex = -1), R(), i2.rContainer.appendChild(i2.daysContainer), i2.innerContainer.appendChild(i2.rContainer), e3.appendChild(i2.innerContainer);
          }
          i2.config.enableTime && e3.appendChild(
            (function() {
              i2.calendarContainer.classList.add("hasTime"), i2.config.noCalendar && i2.calendarContainer.classList.add("noCalendar");
              var e4 = k(i2.config);
              i2.timeContainer = u("div", "flatpickr-time"), i2.timeContainer.tabIndex = -1;
              var t3 = u("span", "flatpickr-time-separator", ":"), n4 = f("flatpickr-hour", {
                "aria-label": i2.l10n.hourAriaLabel
              });
              i2.hourElement = n4.getElementsByTagName("input")[0];
              var o3 = f("flatpickr-minute", {
                "aria-label": i2.l10n.minuteAriaLabel
              });
              if (i2.minuteElement = o3.getElementsByTagName("input")[0], i2.hourElement.tabIndex = i2.minuteElement.tabIndex = -1, i2.hourElement.value = r(
                i2.latestSelectedDateObj ? i2.latestSelectedDateObj.getHours() : i2.config.time_24hr ? e4.hours : (function(e5) {
                  switch (e5 % 24) {
                    case 0:
                    case 12:
                      return 12;
                    default:
                      return e5 % 12;
                  }
                })(e4.hours)
              ), i2.minuteElement.value = r(
                i2.latestSelectedDateObj ? i2.latestSelectedDateObj.getMinutes() : e4.minutes
              ), i2.hourElement.setAttribute(
                "step",
                i2.config.hourIncrement.toString()
              ), i2.minuteElement.setAttribute(
                "step",
                i2.config.minuteIncrement.toString()
              ), i2.hourElement.setAttribute(
                "min",
                i2.config.time_24hr ? "0" : "1"
              ), i2.hourElement.setAttribute(
                "max",
                i2.config.time_24hr ? "23" : "12"
              ), i2.hourElement.setAttribute("maxlength", "2"), i2.minuteElement.setAttribute("min", "0"), i2.minuteElement.setAttribute("max", "59"), i2.minuteElement.setAttribute("maxlength", "2"), i2.timeContainer.appendChild(n4), i2.timeContainer.appendChild(t3), i2.timeContainer.appendChild(o3), i2.config.time_24hr && i2.timeContainer.classList.add("time24hr"), i2.config.enableSeconds) {
                i2.timeContainer.classList.add("hasSeconds");
                var s4 = f("flatpickr-second");
                i2.secondElement = s4.getElementsByTagName("input")[0], i2.secondElement.value = r(
                  i2.latestSelectedDateObj ? i2.latestSelectedDateObj.getSeconds() : e4.seconds
                ), i2.secondElement.setAttribute(
                  "step",
                  i2.minuteElement.getAttribute("step")
                ), i2.secondElement.setAttribute("min", "0"), i2.secondElement.setAttribute("max", "59"), i2.secondElement.setAttribute("maxlength", "2"), i2.timeContainer.appendChild(
                  u("span", "flatpickr-time-separator", ":")
                ), i2.timeContainer.appendChild(s4);
              }
              return i2.config.time_24hr || (i2.amPM = u(
                "span",
                "flatpickr-am-pm",
                i2.l10n.amPM[a(
                  (i2.latestSelectedDateObj ? i2.hourElement.value : i2.config.defaultHour) > 11
                )]
              ), i2.amPM.title = i2.l10n.toggleTitle, i2.amPM.tabIndex = -1, i2.timeContainer.appendChild(i2.amPM)), i2.timeContainer;
            })()
          ), d(i2.calendarContainer, "rangeMode", "range" === i2.config.mode), d(i2.calendarContainer, "animate", true === i2.config.animate), d(i2.calendarContainer, "multiMonth", i2.config.showMonths > 1), i2.calendarContainer.appendChild(e3);
          var s3 = void 0 !== i2.config.appendTo && void 0 !== i2.config.appendTo.nodeType;
          if ((i2.config.inline || i2.config.static) && (i2.calendarContainer.classList.add(
            i2.config.inline ? "inline" : "static"
          ), i2.config.inline && (!s3 && i2.element.parentNode ? i2.element.parentNode.insertBefore(
            i2.calendarContainer,
            i2._input.nextSibling
          ) : void 0 !== i2.config.appendTo && i2.config.appendTo.appendChild(i2.calendarContainer)), i2.config.static)) {
            var c2 = u("div", "flatpickr-wrapper");
            i2.element.parentNode && i2.element.parentNode.insertBefore(c2, i2.element), c2.appendChild(i2.element), i2.altInput && c2.appendChild(i2.altInput), c2.appendChild(i2.calendarContainer);
          }
          i2.config.static || i2.config.inline || (void 0 !== i2.config.appendTo ? i2.config.appendTo : window.document.body).appendChild(i2.calendarContainer);
        })(), (function() {
          if (i2.config.wrap && ["open", "close", "toggle", "clear"].forEach(function(e4) {
            Array.prototype.forEach.call(
              i2.element.querySelectorAll("[data-" + e4 + "]"),
              function(t2) {
                return I(t2, "click", i2[e4]);
              }
            );
          }), i2.isMobile)
            !(function() {
              var e4 = i2.config.enableTime ? i2.config.noCalendar ? "time" : "datetime-local" : "date";
              i2.mobileInput = u(
                "input",
                i2.input.className + " flatpickr-mobile"
              ), i2.mobileInput.tabIndex = 1, i2.mobileInput.type = e4, i2.mobileInput.disabled = i2.input.disabled, i2.mobileInput.required = i2.input.required, i2.mobileInput.placeholder = i2.input.placeholder, i2.mobileFormatStr = "datetime-local" === e4 ? "Y-m-d\\TH:i:S" : "date" === e4 ? "Y-m-d" : "H:i:S", i2.selectedDates.length > 0 && (i2.mobileInput.defaultValue = i2.mobileInput.value = i2.formatDate(i2.selectedDates[0], i2.mobileFormatStr)), i2.config.minDate && (i2.mobileInput.min = i2.formatDate(
                i2.config.minDate,
                "Y-m-d"
              )), i2.config.maxDate && (i2.mobileInput.max = i2.formatDate(
                i2.config.maxDate,
                "Y-m-d"
              )), i2.input.getAttribute("step") && (i2.mobileInput.step = String(i2.input.getAttribute("step"))), i2.input.type = "hidden", void 0 !== i2.altInput && (i2.altInput.type = "hidden");
              try {
                i2.input.parentNode && i2.input.parentNode.insertBefore(
                  i2.mobileInput,
                  i2.input.nextSibling
                );
              } catch (e5) {
              }
              I(i2.mobileInput, "change", function(e5) {
                i2.setDate(m(e5).value, false, i2.mobileFormatStr), _e("onChange"), _e("onClose");
              });
            })();
          else {
            var e3 = c(se, 50);
            if (i2._debouncedChange = c(O, 300), i2.daysContainer && !/iPhone|iPad|iPod/i.test(navigator.userAgent) && I(i2.daysContainer, "mouseover", function(e4) {
              "range" === i2.config.mode && ie(m(e4));
            }), I(i2._input, "keydown", oe), void 0 !== i2.calendarContainer && I(i2.calendarContainer, "keydown", oe), i2.config.inline || i2.config.static || I(window, "resize", e3), void 0 !== window.ontouchstart ? I(window.document, "touchstart", Z) : I(window.document, "mousedown", Z), I(window.document, "focus", Z, { capture: true }), true === i2.config.clickOpens && (I(i2._input, "focus", i2.open), I(i2._input, "click", i2.open)), void 0 !== i2.daysContainer && (I(i2.monthNav, "click", xe), I(i2.monthNav, ["keyup", "increment"], S), I(i2.daysContainer, "click", pe)), void 0 !== i2.timeContainer && void 0 !== i2.minuteElement && void 0 !== i2.hourElement) {
              I(i2.timeContainer, ["increment"], j2), I(i2.timeContainer, "blur", j2, { capture: true }), I(i2.timeContainer, "click", W), I(
                [i2.hourElement, i2.minuteElement],
                ["focus", "click"],
                function(e4) {
                  return m(e4).select();
                }
              ), void 0 !== i2.secondElement && I(i2.secondElement, "focus", function() {
                return i2.secondElement && i2.secondElement.select();
              }), void 0 !== i2.amPM && I(i2.amPM, "click", function(e4) {
                j2(e4);
              });
            }
            i2.config.allowInput && I(i2._input, "blur", ne);
          }
        })(), (i2.selectedDates.length || i2.config.noCalendar) && (i2.config.enableTime && M(i2.config.noCalendar ? i2.latestSelectedDateObj : void 0), Ce(false)), y2();
        var s2 = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
        !i2.isMobile && s2 && le(), _e("onReady");
      })(), i2;
    }
    function A(e2, t2) {
      for (var n2 = Array.prototype.slice.call(e2).filter(function(e3) {
        return e3 instanceof HTMLElement;
      }), o2 = [], i2 = 0; i2 < n2.length; i2++) {
        var s2 = n2[i2];
        try {
          if (null !== s2.getAttribute("data-fp-omit")) continue;
          void 0 !== s2._flatpickr && (s2._flatpickr.destroy(), s2._flatpickr = void 0), s2._flatpickr = j(s2, t2 || {}), o2.push(s2._flatpickr);
        } catch (e3) {
          console.error(e3);
        }
      }
      return 1 === o2.length ? o2[0] : o2;
    }
    "undefined" != typeof HTMLElement && "undefined" != typeof HTMLCollection && "undefined" != typeof NodeList && (HTMLCollection.prototype.flatpickr = NodeList.prototype.flatpickr = function(e2) {
      return A(this, e2);
    }, HTMLElement.prototype.flatpickr = function(e2) {
      return A([this], e2);
    });
    var P = function(e2, t2) {
      return "string" == typeof e2 ? A(window.document.querySelectorAll(e2), t2) : e2 instanceof Node ? A([e2], t2) : A(e2, t2);
    };
    P.defaultConfig = {}, P.l10ns = { en: $2({}, s), default: $2({}, s) }, P.localize = function(e2) {
      P.l10ns.default = $2($2({}, P.l10ns.default), e2);
    }, P.setDefaults = function(e2) {
      P.defaultConfig = $2($2({}, P.defaultConfig), e2);
    }, P.parseDate = C({}), P.formatDate = b({}), P.compareDates = x, "undefined" != typeof jQuery && void 0 !== jQuery.fn && (jQuery.fn.flatpickr = function(e2) {
      return A(this, e2);
    }), Date.prototype.fp_incr = function(e2) {
      return new Date(
        this.getFullYear(),
        this.getMonth(),
        this.getDate() + ("string" == typeof e2 ? parseInt(e2, 10) : e2)
      );
    }, "undefined" != typeof window && (window.flatpickr = P), (window.HancodeConditionalLogic || (function(e2, t2, n2) {
      const o2 = {
        l10n: hancode,
        current_select: null,
        init: function() {
          o2.should_init() && (o2.find_elements(), o2.add_events(), o2.show_relations_for_all_rows(), o2.maybe_switch_location());
        },
        should_init: function() {
          return void 0 !== hancode.conditions;
        },
        find_elements: function() {
          o2.conditions = hancode.conditions, o2.conditions_holder = n2(
            e2.getElementById("hancode-conditions-holder")
          ), o2.conditions_input = n2(e2.getElementById("hancode-cl-rules")), o2.add_group_button = n2(
            e2.getElementById("hancode-cl-add-group")
          ), o2.group_template = n2(
            e2.getElementById("hancode-conditions-group-markup")
          ).html(), o2.row_template = n2(
            e2.getElementById("hancode-conditions-group-row-markup")
          ).html(), o2.show_hide_input = n2(e2.getElementById("hancode-cl-show-hide")), o2.document = n2(e2), o2.options_dropdown = n2(e2.getElementById("hancode_cl_picker"));
        },
        add_events: function() {
          o2.init_add_group(), o2.init_add_row(), o2.init_remove_row(), o2.init_change_type(), o2.init_capture_rules(), o2.init_change_show_hide(), o2.init_select2(), jQuery(function() {
            o2.trigger_row_loaded();
          });
        },
        show_relations_for_all_rows() {
          o2.conditions_holder.find(".hancode-cl-rules-row").each(function() {
            o2.show_hide_relation_options(n2(this));
          });
        },
        init_add_group: function() {
          o2.add_group_button.on("click", function() {
            o2.add_group();
          });
        },
        add_group() {
          const e3 = o2.get_new_group();
          o2.conditions_holder.append(e3), o2.add_new_row(e3.find(".hancode-cl-group-rules")), o2.build_rules_from_inputs();
        },
        get_new_group: () => n2(o2.group_template),
        get_new_row: () => n2(o2.row_template),
        init_add_row() {
          o2.conditions_holder.on("click", ".hancode-cl-add-row", function() {
            o2.add_new_row(
              n2(this).closest(".hancode-cl-group").find(".hancode-cl-group-rules")
            );
          });
        },
        init_remove_row() {
          o2.conditions_holder.on(
            "click",
            ".hancode-cl-remove-row",
            function() {
              const e3 = n2(this).closest(".hancode-cl-group");
              n2(this).closest(".hancode-cl-rules-row").remove(), o2.maybe_remove_group(e3), o2.build_rules_from_inputs(), o2.options_dropdown.addClass("hancode-hidden"), o2.current_select = null;
            }
          );
        },
        maybe_remove_group(e3) {
          0 === e3.find(".hancode-cl-group-rules .hancode-cl-rules-row").length && (o2.options_dropdown.appendTo("body"), o2.remove_group(e3));
        },
        remove_group(e3) {
          e3.remove(), o2.build_rules_from_inputs();
        },
        add_new_row(e3) {
          const t3 = o2.get_new_row();
          t3.appendTo(e3);
          const n3 = t3.find(".hancode-cl-rule-type");
          o2.handle_type_change(n3), o2.build_rules_from_inputs(), n3.focus();
        },
        init_change_type() {
          o2.conditions_holder.on(
            "click",
            ".hancode-cl-rule-type-container",
            function(e3) {
              e3.preventDefault(), e3.stopPropagation();
              const t3 = n2(this).find(".hancode-cl-rule-type");
              o2.options_dropdown.hasClass("hancode-hidden") || !t3.is(o2.current_select) ? (o2.options_dropdown.trigger("hancode_select_item", t3.val()), o2.current_select = t3, o2.options_dropdown.insertAfter(
                t3.closest(".hancode-cl-rules-row")
              ), o2.options_dropdown.removeClass("hancode-hidden"), o2.options_dropdown.find(".hancode-items-search-input").focus()) : o2.options_dropdown.addClass("hancode-hidden");
            }
          ), o2.conditions_holder.on(
            "change",
            ".hancode-cl-rule-type",
            function() {
              o2.handle_type_change(n2(this));
            }
          ), o2.options_dropdown.on(
            "change",
            ".hancode-radio-cl-option",
            function() {
              const e3 = n2(this).val();
              o2.current_select.val(e3).trigger("change"), o2.options_dropdown.trigger("hancode_select_item", e3), o2.options_dropdown.addClass("hancode-hidden");
            }
          );
        },
        init_change_show_hide() {
          o2.show_hide_input.on("change", function() {
            o2.build_rules_from_inputs();
          });
        },
        handle_type_change(e3) {
          const t3 = e3.find("option:selected"), n3 = e3.val(), i2 = t3.closest("optgroup").data("type"), s2 = e3.closest(".hancode-cl-rules-row"), r2 = o2.conditions[i2].options[n3];
          s2.find(".hancode-cl-rule-value").html(o2.get_input_markup(r2)), s2.find(".hancode-cl-rule-relation option").prop("selected", false), o2.show_hide_relation_options(s2, true), o2.init_select2(), o2.trigger_row_loaded(e3);
        },
        get_input_markup(e3) {
          let t3 = "";
          switch (e3.type) {
            case "select":
              t3 = o2.get_input_select(e3.options, e3.multiple);
              break;
            case "text":
              t3 = o2.get_input_text();
              break;
            case "ajax":
              t3 = o2.get_input_ajax(e3.options, e3.multiple);
              break;
            case "time":
              t3 = o2.get_input_time();
              break;
            case "date":
              t3 = o2.get_input_date();
              break;
            case "datetime":
              t3 = o2.get_input_datetime();
          }
          return t3;
        },
        get_input_select(e3, t3 = false) {
          const o3 = n2("<select/>");
          return t3 && (o3.attr("multiple", "multiple"), o3.addClass("hancode-select2")), n2.each(e3, function(e4, t4) {
            o3.append(
              n2("<option />", {
                value: t4.value,
                disabled: true === t4.disabled
              }).text(t4.label)
            );
          }), o3;
        },
        get_input_text: () => n2('<input type="text" class="hancode-input-text" />'),
        get_input_ajax(e3, t3) {
          const o3 = n2(
            '<select data-action="' + e3 + '" class="hancode-select2-ajax" />'
          );
          return t3 && o3.attr("multiple", "multiple"), o3;
        },
        get_input_time: () => n2(
          '<input type="text" class="hancode-input-text hancode-input-time" />'
        ),
        get_input_date: () => n2(
          '<input type="text" class="hancode-input-text hancode-input-date" />'
        ),
        get_input_datetime: () => n2(
          '<input type="text" class="hancode-input-text hancode-input-datetime" />'
        ),
        init_capture_rules() {
          o2.conditions_holder.on("change", "input,select", function() {
            o2.build_rules_from_inputs();
          });
        },
        build_rules_from_inputs() {
          const e3 = o2.conditions_holder.find(".hancode-cl-group"), t3 = [];
          e3.each(function(e4) {
            const i3 = n2(this).find(".hancode-cl-rules-row");
            t3[e4] = [], i3.each(function() {
              const i4 = n2(this), s2 = i4.find(".hancode-cl-rule-type"), r2 = s2.find("option:selected").closest("optgroup").data("type"), a2 = s2.val(), c2 = {}, l2 = o2.conditions[r2].options[a2];
              if (c2.type = r2, c2.option = a2, c2.relation = i4.find(".hancode-cl-rule-relation").val(), c2.value = o2.get_input_value(l2, i4), "post_meta" === a2 || "user_meta" === a2) {
                const e5 = "post_meta" === a2 ? ".hancode-cl-rule-meta-key" : ".hancode-cl-rule-user-meta-key", t4 = "post_meta" === a2 ? "meta_key" : "user_meta_key", n3 = i4.find(e5).val();
                c2[t4] = n3 || null;
              }
              null !== c2.value && t3[e4].push(c2);
            });
          });
          const i2 = { show: o2.show_hide_input.val(), groups: t3 };
          o2.conditions_input.val(JSON.stringify(i2));
        },
        get_input_value(e3, t3) {
          let n3 = "";
          switch (e3.type) {
            case "select":
            case "ajax":
              n3 = t3.find(".hancode-cl-rule-value select").val();
              break;
            case "text":
            case "time":
            case "date":
            case "datetime":
              n3 = t3.find(".hancode-cl-rule-value input").val();
          }
          return n3;
        },
        show_hide_relation_options(e3, t3 = false) {
          const i2 = e3.find(".hancode-cl-rule-type"), s2 = i2.val(), r2 = i2.find("option:selected").closest("optgroup").data("type"), a2 = e3.find(".hancode-cl-rule-relation"), c2 = a2.find("option"), l2 = {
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
              "after-or"
            ],
            time: ["=", "before", "after", "before-or", "after-or"]
          }[o2.conditions[r2].options[s2].type], d2 = o2.l10n.cl_labels_custom[s2];
          let u2 = null;
          if (c2.each(function() {
            const e4 = n2(this).attr("value");
            l2.indexOf(e4) > -1 ? (null === u2 && (u2 = e4), n2(this).show(), d2 && d2[e4] ? n2(this).text(d2[e4]) : n2(this).text(o2.l10n.cl_labels[e4])) : n2(this).hide();
          }), u2 && t3 && a2.val(u2), d2 && d2.placeholder) {
            const t4 = e3.find(".hancode-select2-ajax"), n3 = e3.find(".hancode-input-text");
            t4.length > 0 && t4.data("placeholder", d2.placeholder), n3.length > 0 && n3.attr("placeholder", d2.placeholder);
          }
        },
        init_select2() {
          o2.conditions_holder.find(".hancode-select2").selectWoo(), o2.conditions_holder.find(".hancode-select2-ajax").selectWoo({
            ajax: {
              url: ajaxurl,
              data: function(e3) {
                return {
                  action: n2(this).data("action"),
                  term: e3.term,
                  _wpnonce: o2.l10n.nonce
                };
              }
            }
          });
        },
        trigger_row_loaded(t3 = null) {
          n2(e2.body).trigger("hancode_cl_type_loaded", {
            conditions_holder: o2.conditions_holder,
            element: t3
          });
        },
        maybe_switch_location() {
          const e3 = n2('input[name="hancode_auto_insert_location"]:checked'), t3 = n2("#hancode_snippet_type");
          n2("#hancode_conditional_logic_enable").on("change", function() {
            if ("php" !== t3.val() || "everywhere" !== e3.val() || !n2(this).is(":checked"))
              return;
            const i2 = n2(this).closest(".hancode-metabox-form-row");
            n2(
              'input[name="hancode_auto_insert_location"][value="frontend_cl"]'
            ).prop("checked", true).trigger("change"), HancodeAdminNotices.get_notice(
              o2.l10n.php_cl_location_notice,
              "notice-warning notice-alt"
            ).insertBefore(i2), o2.document.trigger("wp-updates-notice-added");
          });
        }
      };
      return o2;
    })(document, window, jQuery)).init(), n(209), n(197), n(719), n(132), n(609), n(429), n(615), n(875), n(405), n(332), n(512), n(327), n(866), n(967), n(799), n(596), n(960), n(695), n(790), n(481), n(47);
  }
  bootstrap();
})();
