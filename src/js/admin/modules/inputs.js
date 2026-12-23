/**
 * Recovered from the Hancode distribution bundle (module 615).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module615() {
  (
    window.HancodeInputs ||
    (function (e, t, n) {
      const o = {
        init() {
          n(o.ready);
        },
        ready() {
          (o.initFileUploads(), o.initCheckboxMultiselectColumns());
        },
        initFileUploads() {
          n(".hancode-file-upload").each(function () {
            const e = n(this).find("input[type=file]"),
              t = n(this).find("label"),
              o = t.html();
            (e.on("change", function (e) {
              let n = "";
              (this.files && this.files.length > 1
                ? (n = (
                    this.getAttribute("data-multiple-caption") || ""
                  ).replace("{count}", this.files.length))
                : e.target.value && (n = e.target.value.split("\\").pop()),
                n ? t.find(".hancode-file-field").html(n) : t.html(o));
            }),
              e
                .on("focus", function () {
                  e.addClass("has-focus");
                })
                .on("blur", function () {
                  e.removeClass("has-focus");
                }));
          });
        },
        initCheckboxMultiselectColumns() {
          (n(e).on(
            "change",
            ".hancode-checkbox-multiselect-columns input",
            function () {
              var e = n(this),
                t = e.parent(),
                o = e.closest(".hancode-checkbox-multiselect-columns"),
                i = t.text(),
                s = "check-item-" + e.val(),
                r = o.find("#" + s);
              e.prop("checked")
                ? (e.parent().addClass("checked"),
                  r.length ||
                    o
                      .find(".second-column ul")
                      .append('<li id="' + s + '">' + i + "</li>"))
                : (e.parent().removeClass("checked"), o.find("#" + s).remove());
            },
          ),
            n(e).on(
              "click",
              ".hancode-checkbox-multiselect-columns .all",
              function (e) {
                (e.preventDefault(),
                  n(this)
                    .closest(".hancode-checkbox-multiselect-columns")
                    .find("input[type=checkbox]")
                    .prop("checked", !0)
                    .trigger("change"));
              },
            ));
        },
      };
      return o;
    })(document, window, jQuery)
  ).init();
}
