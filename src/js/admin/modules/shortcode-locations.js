/**
 * Recovered from the Hancode distribution bundle (module 790).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module790() {
  const e =
    window.HancodeShortcodeLocations ||
    (function (e, t, n) {
      const o = {
        init: function () {
          if (!hancode || !hancode.nonce) return;
          const t = e.getElementById("hancode-find-locations");
          t && o.bindEvents(t);
        },
        bindEvents(e) {
          e.addEventListener("click", o.handleButtonClick);
        },
        handleButtonClick() {
          const t = e.getElementById("hancode-locations-list");
          t.innerHTML = "";
          let o = 1,
            i = !0;
          const s = () => {
            i &&
              n.ajax({
                url: ajaxurl,
                type: "POST",
                data: {
                  action: "hancode_get_shortcode_locations",
                  _wpnonce: hancode.nonce,
                  snippet_id: hancode.snippet_id,
                  page: o,
                },
                success: function (e) {
                  e.success && e.data
                    ? ((t.innerHTML += e.data.html),
                      (i = e.data.has_more),
                      o++,
                      i && s())
                    : ((t.innerHTML =
                        '<div class="hancode-notice hancode-notice-error">' +
                        (e.data?.message || hancode.text.error) +
                        "</div>"),
                      (i = !1));
                },
                error: function () {
                  ((t.innerHTML =
                    '<div class="hancode-notice hancode-notice-error">' +
                    hancode.text.error +
                    "</div>"),
                    (i = !1));
                },
              });
          };
          s();
        },
      };
      return o;
    })(document, window, jQuery);
  document.addEventListener("DOMContentLoaded", e.init);
}
