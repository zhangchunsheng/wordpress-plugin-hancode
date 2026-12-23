(() => {
  // src/js/admin-global-lite.js
  jQuery(($) => {
    $(".hancode-admin-tabs-navigation").on(
      "click",
      ".hancode-admin-tabs button",
      function handleTabClick(event) {
        event.preventDefault();
        const target = $(this).data("target");
        $(this).addClass("active").parent().siblings().find("button").removeClass("active");
        $(document.getElementById(target)).addClass("active").siblings().removeClass("active");
        $(document).trigger("hancode-tab-change", target);
        if (window.hancode_editor) {
          $.each(window.hancode_editor, (editorId, editor) => {
            editor.codemirror.refresh();
          });
        }
      }
    );
  });
})();
