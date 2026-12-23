(() => {
  // src/js/notices.js
  var HancodeAdminWideNotices = /* @__PURE__ */ (($) => {
    function dismissNotice(event) {
      const notice = $(this).closest(".hancode-notice");
      if (event.target.classList.contains("hancode-notice-dismiss")) {
        notice.slideUp();
      }
      $.post(window.hancode_admin_notices.ajax_url, {
        action: "hancode_notice_dismiss",
        _wpnonce: window.hancode_admin_notices.nonce,
        id: (notice.attr("id") || "").replace("hancode-notice-", "")
      });
    }
    function initialize() {
      $(document).on(
        "click",
        ".hancode-notice .notice-dismiss, .hancode-notice .hancode-notice-dismiss",
        dismissNotice
      );
    }
    return { initialize };
  })(jQuery);
  jQuery(HancodeAdminWideNotices.initialize);
})();
