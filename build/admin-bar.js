(() => {
  // src/js/admin-bar.js
  function createSnippetList(snippets) {
    const list = document.createElement("ul");
    list.className = "ab-submenu";
    snippets.forEach((snippet) => {
      const item = document.createElement("li");
      item.className = "hancode-admin-bar-info-snippet";
      item.setAttribute("data-snippet-id", snippet.id);
      item.innerHTML = `<a href="${snippet.edit_link}" class="ab-item">${snippet.title}</a>`;
      list.appendChild(item);
    });
    return list;
  }
  function createLocationMenu(location) {
    const item = document.createElement("li");
    item.className = "hancode-admin-bar-info-location menupop";
    item.setAttribute("data-location-id", location.location_id);
    item.innerHTML = `<a class="ab-item" aria-haspopup="true" href="${location.href}"><span class="wp-admin-bar-arrow" aria-hidden="true"></span>${location.label}</a>`;
    const wrapper = document.createElement("div");
    wrapper.className = "ab-sub-wrapper";
    wrapper.appendChild(createSnippetList(location.snippets));
    item.appendChild(wrapper);
    return item;
  }
  function initializeAdminBar() {
    const locations = window.hancode_admin_bar_info;
    if (!locations) {
      return;
    }
    const loadedOnPage = document.getElementById(
      "wp-admin-bar-hancode-loaded-on-this-page"
    );
    if (loadedOnPage) {
      const submenu = loadedOnPage.querySelector(".ab-submenu");
      submenu.innerHTML = "";
      locations.forEach((location) => {
        submenu.appendChild(createLocationMenu(location));
      });
    }
    const count = window.hancode_admin_bar_info_count;
    if (count === 0) {
      const arrow = document.querySelector(
        "#wp-admin-bar-hancode-loaded-on-this-page .wp-admin-bar-arrow"
      );
      if (arrow) {
        arrow.style.display = "none";
      }
    }
    const topLevelLink = document.querySelector(
      "#wp-admin-bar-hancode-loaded-on-this-page > .ab-item"
    );
    if (topLevelLink) {
      topLevelLink.innerHTML += ` (${count})`;
    }
  }
  document.addEventListener("DOMContentLoaded", initializeAdminBar);
})();
