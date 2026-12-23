/**
 * Recovered from the Hancode distribution bundle (module 474).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module474() {
  (
    window.HancodeSVG ||
    (function (e, t) {
      const n = {
        l18n: hancode,
        init() {
          t.HancodeSVG = n;
        },
        sanitizeSvg(e, t) {
          const n = new DOMParser().parseFromString(e, "image/svg+xml");
          return n.querySelector("parsererror")
            ? (console.error(
                "Error parsing SVG:",
                n.querySelector("parsererror").textContent,
              ),
              "")
            : (n.querySelectorAll("*").forEach((e) => {
                const n = e.tagName.toLowerCase();
                if (t[n])
                  for (let o of [...e.attributes])
                    t[n][o.name.toLowerCase()] || e.removeAttribute(o.name);
                else e.parentNode.removeChild(e);
              }),
              "svg" === n.documentElement.nodeName
                ? n.documentElement.outerHTML
                : "");
        },
        HancodeIcon(e, t = 20, o = 20, i = "", s = "", r = "") {
          const a = n.hancodeIcons();
          if (!a.hasOwnProperty(e)) return "";
          i || (i = `0 0 ${t} ${o}`);
          const c = `<svg class = "hancode-icon hancode-icon-${e} ${r}" width = "${t}" height = "${o}" viewBox = "${i}" fill = "none" xmlns = "http://www.w3.org/2000/svg" id = "${s}" > ${a[e]} </svg> `;
          return this.sanitizeSvg(c, {
            svg: {
              class: !0,
              "aria-hidden": !0,
              "aria-labelledby": !0,
              role: !0,
              xmlns: !0,
              width: !0,
              height: !0,
              viewbox: !0,
              id: !0,
            },
            g: { fill: !0, "clip-path": !0 },
            title: { title: !0 },
            path: {
              d: !0,
              fill: !0,
              "fill-rule": !0,
              "clip-rule": !0,
              "data-name": !0,
            },
            circle: {
              cx: !0,
              cy: !0,
              r: !0,
              stroke: !0,
              "stroke-width": !0,
              fill: !0,
            },
            rect: { x: !0, y: !0, width: !0, height: !0, fill: !0 },
            polyline: {
              points: !0,
              fill: !0,
              stroke: !0,
              "stroke-width": !0,
              "stroke-linecap": !0,
              "stroke-miterlimit": !0,
            },
            clipPath: { id: !0 },
            defs: {},
          });
        },
        hancodeIcons: () => ({
          logo: '<path fill-rule="evenodd" clip-rule="evenodd" d="M57.5706 64H6.56732C2.89985 64 0 61.1064 0 57.4468V6.55319C0 2.89362 2.89985 0 6.56732 0H57.5706C61.2381 0 64.1379 2.89362 64.1379 6.55319V57.4468C64.1379 61.1064 61.2381 64 57.5706 64ZM15.863 52.0855C15.5219 52.0855 15.0954 52.0004 14.7543 51.9153C13.2191 51.3196 12.4515 49.6175 13.0485 48.0855L26.439 13.7877C27.036 12.2558 28.7418 11.4898 30.277 12.0855C31.8122 12.6813 32.5798 14.3834 31.9828 15.9153L18.6776 50.2132C18.2512 51.4047 17.0571 52.0855 15.863 52.0855ZM35.0534 47.7445C35.6504 48.3403 36.418 48.5956 37.1856 48.5956C37.9532 48.5956 38.7208 48.3403 39.3179 47.7445L49.8085 37.3616C51.6849 35.4892 51.6849 32.3403 49.8085 30.468L39.3179 19.9999C38.2091 18.8084 36.3327 18.8084 35.1386 19.9999C33.9446 21.1063 33.9446 22.9786 35.1386 24.1701L44.7764 33.8722L35.0534 43.5743C33.8593 44.6807 33.8593 46.5531 35.0534 47.7445Z" fill="white"/>',
          checkmark:
            '<circle class="path circle" fill="none" stroke="#73AF55" stroke-width="6" stroke-miterlimit="10" cx="65.1" cy="65.1" r="62.1"/><polyline class="path check" fill="none" stroke="#73AF55" stroke-width="6" stroke-linecap="round" stroke-miterlimit="10" points="100.2,40.2 51.5,88.8 29.8,67.5 "/>',
          lock: '<path d="M19 9.33333H17.6666V6.66667C17.6666 2.98667 14.68 0 11 0C7.31998 0 4.33331 2.98667 4.33331 6.66667V9.33333H2.99998C1.53331 9.33333 0.333313 10.5333 0.333313 12V25.3333C0.333313 26.8 1.53331 28 2.99998 28H19C20.4666 28 21.6666 26.8 21.6666 25.3333V12C21.6666 10.5333 20.4666 9.33333 19 9.33333ZM6.99998 6.66667C6.99998 4.45333 8.78665 2.66667 11 2.66667C13.2133 2.66667 15 4.45333 15 6.66667V9.33333H6.99998V6.66667ZM19 25.3333H2.99998V12H19V25.3333ZM11 21.3333C12.4666 21.3333 13.6666 20.1333 13.6666 18.6667C13.6666 17.2 12.4666 16 11 16C9.53331 16 8.33331 17.2 8.33331 18.6667C8.33331 20.1333 9.53331 21.3333 11 21.3333Z" fill="#8A8A8A"/>',
        }),
      };
      return n;
    })(document, window, jQuery)
  ).init();
}
