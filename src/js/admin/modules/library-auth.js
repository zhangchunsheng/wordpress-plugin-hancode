/**
 * Recovered from the Hancode distribution bundle (module 866).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module866() {
  (
    window.HancodeLibraryAuth ||
    (function (e, t, n) {
      const o = {
        i18n: t.hancode,
        init: function () {
          (o.load_elements(),
            o.add_event_listeners(),
            (t.HancodeLibraryAuth = o));
        },
        load_elements() {
          o.auth_delete_button = n(".hancode-delete-auth");
        },
        add_event_listeners() {
          (n(e).on("click", ".hancode-start-auth", function (e) {
            (e.preventDefault(), o.start_auth(n(this)));
          }),
            o.auth_delete_button.on("click", function (e) {
              (e.preventDefault(), o.delete_auth());
            }),
            t.addEventListener(
              "message",
              (e) => {
                e.isTrusted && o.store_auth(e.data, e.origin);
              },
              !1,
            ));
        },
        start_auth(e) {
          let i = t.open(
            o.i18n.connect_url,
            "_blank",
            "location=no,width=500,height=730,scrollbars=0",
          );
          null === i
            ? n.confirm({
                title:
                  "Your browser blocked the authorization window from opening. Please check your popup settings.",
                type: "blue",
                theme: "modern no-content",
                buttons: {
                  ok: {
                    text: "Ok",
                    btnClass: "hancode-btn-confirm",
                    action: function () {},
                  },
                },
              })
            : i.focus();
        },
        delete_auth() {
          const e = o.show_please_wait();
          n.post(
            ajaxurl,
            {
              action: "hancode_library_delete_auth",
              _ajax_nonce: o.i18n.nonce,
              multisite: o.i18n.multisite,
            },
            function (o) {
              (e.close(),
                o.success
                  ? t.location.reload()
                  : n.confirm({
                      title: "Error!",
                      content: "There was an issue processing your request.",
                      buttons: { ok: function () {} },
                    }));
            },
          );
        },
        store_auth(e, i) {
          if (void 0 === e.key || void 0 === e.username) return;
          const s = void 0 !== e.deploy_snippet_id ? e.deploy_snippet_id : 0,
            r = o.show_please_wait(),
            a = void 0 !== e.requires_passkey && e.requires_passkey ? 1 : 0,
            c = void 0 !== e.rp_id ? e.rp_id : "",
            l =
              void 0 !== e.authorized_public_keys
                ? JSON.stringify(e.authorized_public_keys)
                : "";
          n.post(
            ajaxurl,
            {
              action: "hancode_library_store_auth",
              key: e.key,
              username: e.username,
              webhook_secret: e.webhook_secret,
              client_id: e.client_id,
              deploy_snippet_id: s,
              origin: i,
              requires_passkey: a,
              rp_id: c,
              authorized_public_keys: l,
              _ajax_nonce: o.i18n.nonce,
              multisite: o.i18n.multisite,
            },
            function (e) {
              if ((r.close(), e.success)) {
                let o = '<div class="lds-dual-ring"></div>';
                n.confirm({
                  title: e.data.title,
                  content: e.data.text + o,
                  closeIcon: !1,
                  theme: "modern loader-spinner-completed",
                  buttons: !1,
                  boxWidth: "600px",
                  onOpen: function () {
                    const e = this;
                    setTimeout(function () {
                      (e.close(), t.location.reload());
                    }, 2e3);
                  },
                });
              }
            },
          );
        },
        show_please_wait: () =>
          n.confirm({
            title: o.i18n.please_wait,
            closeIcon: !1,
            content: '<div class="lds-dual-ring"></div>',
            boxWidth: "600px",
            theme: "modern loader-spinner",
            buttons: { close: { isHidden: !0 } },
            onOpenBefore: function () {
              (this.buttons.close.hide(),
                this.$content.parent().addClass("jconfirm-loading"));
            },
            onClose: function () {
              this.$content.parent().removeClass("jconfirm-loading");
            },
          }),
      };
      return o;
    })(document, window, jQuery)
  ).init();
}
