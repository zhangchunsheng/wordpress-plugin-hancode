(() => {
  // src/js/css-live-preview.js
  var HancodeCSSLivePreview = /* @__PURE__ */ (() => {
    let previewStyle = null;
    let adminOrigin = null;
    let previewParams = null;
    function config() {
      return window.hancodePreviewFrame;
    }
    function getPreviewUrl(value) {
      try {
        const url = new URL(value, window.location.href);
        if (url.origin !== window.location.origin) {
          return value;
        }
        url.searchParams.set("hancode_preview", previewParams.hancode_preview);
        url.searchParams.set("snippet_id", previewParams.snippet_id);
        return url.toString();
      } catch (error) {
        return value;
      }
    }
    function rewriteLink(link) {
      const href = link.getAttribute("href");
      if (!link.hasAttribute("href") || !href || href.trim() === "") {
        return;
      }
      const previewHref = getPreviewUrl(href);
      if (previewHref !== href) {
        link.setAttribute("href", previewHref);
      }
    }
    function ensureHiddenInput(form, name, value) {
      if (form.querySelector(`input[name="${name}"]`)) {
        return;
      }
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      input.value = value;
      form.appendChild(input);
    }
    function rewriteForm(form) {
      const method = (form.getAttribute("method") || "GET").toUpperCase();
      const action = form.getAttribute("action") || window.location.href;
      if (method === "GET") {
        const previewAction = getPreviewUrl(action);
        if (previewAction !== action) {
          form.setAttribute("action", previewAction);
        }
        return;
      }
      ensureHiddenInput(form, "hancode_preview", "1");
      ensureHiddenInput(form, "snippet_id", previewParams.snippet_id);
    }
    function rewriteTree(root) {
      if (root.tagName) {
        if (root.tagName.toLowerCase() === "a") {
          rewriteLink(root);
        }
        if (root.tagName.toLowerCase() === "form") {
          rewriteForm(root);
        }
      }
      const links = root.querySelectorAll ? root.querySelectorAll("a[href]") : [];
      links.forEach(rewriteLink);
      const forms = root.querySelectorAll ? root.querySelectorAll("form") : [];
      forms.forEach(rewriteForm);
    }
    function injectCss() {
      const settings = config();
      const styleId = `hancode-snippet-${settings.codeType || "css"}-${String(settings.snippetId)}`;
      previewStyle = document.getElementById(styleId);
      if (window.parent && window.parent !== window) {
        try {
          window.parent.postMessage(
            {
              action: previewStyle ? "cssFound" : "cssNotFound",
              snippetId: String(settings.snippetId)
            },
            adminOrigin
          );
        } catch (error) {
        }
      }
    }
    function listenForUpdates() {
      window.addEventListener("message", (event) => {
        if (event.origin !== adminOrigin) {
          return;
        }
        const data = event.data;
        if (data.action === "updateCSS" && data.css !== void 0 && previewStyle) {
          previewStyle.textContent = data.css;
        }
      });
    }
    function observePreviewNavigation() {
      document.querySelectorAll("a[href]").forEach(rewriteLink);
      document.querySelectorAll("form").forEach(rewriteForm);
      document.addEventListener(
        "click",
        (event) => {
          if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
          }
          let target = event.target;
          while (target && target !== document.body) {
            if (target.tagName && target.tagName.toLowerCase() === "a") {
              const href = target.getAttribute("href");
              if (href && !href.startsWith("#") && href.trim() !== "") {
                target.setAttribute("href", getPreviewUrl(href));
              }
              break;
            }
            target = target.parentNode;
          }
        },
        true
      );
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === 1) {
              rewriteTree(node);
            }
          });
        });
      });
      observer.observe(document.documentElement || document.body, {
        childList: true,
        subtree: true
      });
    }
    function sendReadyMessage() {
      if (window.parent !== window) {
        window.parent.postMessage(
          {
            action: "previewReady",
            snippetId: config().snippetId
          },
          adminOrigin
        );
      }
    }
    function initialize() {
      if (!config()) {
        return;
      }
      adminOrigin = new URL(config().adminUrl).origin;
      previewParams = {
        hancode_preview: "1",
        snippet_id: String(config().snippetId)
      };
      injectCss();
      listenForUpdates();
      observePreviewNavigation();
      sendReadyMessage();
    }
    return { initialize };
  })();
  HancodeCSSLivePreview.initialize();
})();
