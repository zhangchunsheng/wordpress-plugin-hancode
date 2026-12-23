/**
 * Recovered from the Hancode distribution bundle (module 596).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module596(e, t, n) {
  var o, i;
  !(function (s) {
    ((o = [n(428)]),
      (i = function (e) {
        return (function (e, t) {
          "use strict";
          var n = e.document,
            o = t(e),
            i = t.Deferred,
            s = t("html"),
            r = [],
            a = "aria-hidden",
            c = "lity-" + a,
            l =
              'a[href],area[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),button:not([disabled]),iframe,object,embed,[contenteditable],[tabindex]:not([tabindex^="-"])',
            d = {
              esc: !0,
              handler: null,
              handlers: {
                image: C,
                inline: function (e, n) {
                  var o, i, s;
                  try {
                    o = t(e);
                  } catch (e) {
                    return !1;
                  }
                  return (
                    !!o.length &&
                    ((i = t('<i style="display:none !important"></i>')),
                    (s = o.hasClass("lity-hide")),
                    n.element().one("lity:remove", function () {
                      (i.before(o).remove(),
                        s &&
                          !o.closest(".lity-content").length &&
                          o.addClass("lity-hide"));
                    }),
                    o.removeClass("lity-hide").after(i))
                  );
                },
                youtube: function (e) {
                  var n = p.exec(e);
                  return (
                    !!n &&
                    x(
                      b(
                        e,
                        y(
                          "https://www.youtube" +
                            (n[2] || "") +
                            ".com/embed/" +
                            n[4],
                          t.extend({ autoplay: 1 }, w(n[5] || "")),
                        ),
                      ),
                    )
                  );
                },
                vimeo: function (e) {
                  var n = h.exec(e);
                  return (
                    !!n &&
                    x(
                      b(
                        e,
                        y(
                          "https://player.vimeo.com/video/" + n[3],
                          t.extend({ autoplay: 1 }, w(n[4] || "")),
                        ),
                      ),
                    )
                  );
                },
                googlemaps: function (e) {
                  var t = f.exec(e);
                  return (
                    !!t &&
                    x(
                      b(
                        e,
                        y("https://www.google." + t[3] + "/maps?" + t[6], {
                          output:
                            t[6].indexOf("layer=c") > 0 ? "svembed" : "embed",
                        }),
                      ),
                    )
                  );
                },
                facebookvideo: function (e) {
                  var n = m.exec(e);
                  return (
                    !!n &&
                    (0 !== e.indexOf("http") && (e = "https:" + e),
                    x(
                      b(
                        e,
                        y(
                          "https://www.facebook.com/plugins/video.php?href=" +
                            e,
                          t.extend({ autoplay: 1 }, w(n[4] || "")),
                        ),
                      ),
                    ))
                  );
                },
                iframe: x,
              },
              template:
                '<div class="lity" role="dialog" aria-label="Dialog Window (Press escape to close)" tabindex="-1"><div class="lity-wrap" data-lity-close role="document"><div class="lity-loader" aria-hidden="true">Loading...</div><div class="lity-container"><div class="lity-content"></div><button class="lity-close" type="button" aria-label="Close (Press escape to close)" data-lity-close>&times;</button></div></div></div>',
            },
            u =
              /(^data:image\/)|(\.(png|jpe?g|gif|svg|webp|bmp|ico|tiff?)(\?\S*)?$)/i,
            p =
              /(youtube(-nocookie)?\.com|youtu\.be)\/(watch\?v=|v\/|u\/|embed\/?)?([\w-]{11})(.*)?/i,
            h = /(vimeo(pro)?.com)\/(?:[^\d]+)?(\d+)\??(.*)?$/,
            f = /((maps|www)\.)?google\.([^\/\?]+)\/?((maps\/?)?\?)(.*)/i,
            m = /(facebook\.com)\/([a-z0-9_-]*)\/videos\/([0-9]*)(.*)?$/i,
            g = (function () {
              var e = n.createElement("div"),
                t = {
                  WebkitTransition: "webkitTransitionEnd",
                  MozTransition: "transitionend",
                  OTransition: "oTransitionEnd otransitionend",
                  transition: "transitionend",
                };
              for (var o in t) if (void 0 !== e.style[o]) return t[o];
              return !1;
            })();
          function _(e) {
            var t = i();
            return (
              g && e.length
                ? (e.one(g, t.resolve), setTimeout(t.resolve, 500))
                : t.resolve(),
              t.promise()
            );
          }
          function v(e, n, o) {
            if (1 === arguments.length) return t.extend({}, e);
            if ("string" == typeof n) {
              if (void 0 === o) return void 0 === e[n] ? null : e[n];
              e[n] = o;
            } else t.extend(e, n);
            return this;
          }
          function w(e) {
            for (
              var t,
                n = decodeURI(e.split("#")[0]).split("&"),
                o = {},
                i = 0,
                s = n.length;
              i < s;
              i++
            )
              n[i] && (o[(t = n[i].split("="))[0]] = t[1]);
            return o;
          }
          function y(e, n) {
            return e + (e.indexOf("?") > -1 ? "&" : "?") + t.param(n);
          }
          function b(e, t) {
            var n = e.indexOf("#");
            return -1 === n ? t : (n > 0 && (e = e.substr(n)), t + e);
          }
          function C(e, n) {
            var o =
                (n.opener() && n.opener().data("lity-desc")) ||
                "Image with no description",
              s = t('<img src="' + e + '" alt="' + o + '"/>'),
              r = i(),
              a = function () {
                var e;
                r.reject(
                  ((e = "Failed loading image"),
                  t('<span class="lity-error"></span>').append(e)),
                );
              };
            return (
              s
                .on("load", function () {
                  if (0 === this.naturalWidth) return a();
                  r.resolve(s);
                })
                .on("error", a),
              r.promise()
            );
          }
          function x(e) {
            return (
              '<div class="lity-iframe-container"><iframe frameborder="0" allowfullscreen allow="autoplay; fullscreen" src="' +
              e +
              '"/></div>'
            );
          }
          function D() {
            return n.documentElement.clientHeight
              ? n.documentElement.clientHeight
              : Math.round(o.height());
          }
          function k(e) {
            var t = E();
            t &&
              (27 === e.keyCode && t.options("esc") && t.close(),
              9 === e.keyCode &&
                (function (e, t) {
                  var o = t.element().find(l),
                    i = o.index(n.activeElement);
                  e.shiftKey && i <= 0
                    ? (o.get(o.length - 1).focus(), e.preventDefault())
                    : e.shiftKey ||
                      i !== o.length - 1 ||
                      (o.get(0).focus(), e.preventDefault());
                })(e, t));
          }
          function $() {
            t.each(r, function (e, t) {
              t.resize();
            });
          }
          function E() {
            return 0 === r.length ? null : r[0];
          }
          function j(e, l, u, p) {
            var h,
              f,
              m,
              g,
              w = this,
              y = !1,
              b = !1;
            ((l = t.extend({}, d, l)),
              (f = t(l.template)),
              (w.element = function () {
                return f;
              }),
              (w.opener = function () {
                return u;
              }),
              (w.options = t.proxy(v, w, l)),
              (w.handlers = t.proxy(v, w, l.handlers)),
              (w.resize = function () {
                y &&
                  !b &&
                  m.css("max-height", D() + "px").trigger("lity:resize", [w]);
              }),
              (w.close = function () {
                if (y && !b) {
                  ((b = !0),
                    (l = w).element().attr(a, "true"),
                    1 === r.length &&
                      (s.removeClass("lity-active"),
                      o.off({ resize: $, keydown: k })),
                    ((r = t.grep(r, function (e) {
                      return l !== e;
                    })).length
                      ? r[0].element()
                      : t(".lity-hidden")
                    )
                      .removeClass("lity-hidden")
                      .each(function () {
                        var e = t(this),
                          n = e.data(c);
                        (n ? e.attr(a, n) : e.removeAttr(a), e.removeData(c));
                      }));
                  var e = i();
                  if (
                    p &&
                    (n.activeElement === f[0] ||
                      t.contains(f[0], n.activeElement))
                  )
                    try {
                      p.focus();
                    } catch (e) {}
                  return (
                    m.trigger("lity:close", [w]),
                    f.removeClass("lity-opened").addClass("lity-closed"),
                    _(m.add(f)).always(function () {
                      (m.trigger("lity:remove", [w]),
                        f.remove(),
                        (f = void 0),
                        e.resolve());
                    }),
                    e.promise()
                  );
                }
                var l;
              }),
              (h = (function (e, n, o, i) {
                var s,
                  r = "inline",
                  a = t.extend({}, o);
                return (
                  i && a[i]
                    ? ((s = a[i](e, n)), (r = i))
                    : (t.each(["inline", "iframe"], function (e, t) {
                        (delete a[t], (a[t] = o[t]));
                      }),
                      t.each(a, function (t, o) {
                        return (
                          !o ||
                          !(!o.test || o.test(e, n)) ||
                          (!1 !== (s = o(e, n)) ? ((r = t), !1) : void 0)
                        );
                      })),
                  { handler: r, content: s || "" }
                );
              })(e, w, l.handlers, l.handler)),
              f
                .attr(a, "false")
                .addClass("lity-loading lity-opened lity-" + h.handler)
                .appendTo("body")
                .focus()
                .on("click", "[data-lity-close]", function (e) {
                  t(e.target).is("[data-lity-close]") && w.close();
                })
                .trigger("lity:open", [w]),
              (g = w),
              1 === r.unshift(g) &&
                (s.addClass("lity-active"), o.on({ resize: $, keydown: k })),
              t("body > *")
                .not(g.element())
                .addClass("lity-hidden")
                .each(function () {
                  var e = t(this);
                  void 0 === e.data(c) && e.data(c, e.attr(a) || null);
                })
                .attr(a, "true"),
              t.when(h.content).always(function (e) {
                ((m = t(e).css("max-height", D() + "px")),
                  f.find(".lity-loader").each(function () {
                    var e = t(this);
                    _(e).always(function () {
                      e.remove();
                    });
                  }),
                  f
                    .removeClass("lity-loading")
                    .find(".lity-content")
                    .empty()
                    .append(m),
                  (y = !0),
                  m.trigger("lity:ready", [w]));
              }));
          }
          function A(e, o, i) {
            e.preventDefault
              ? (e.preventDefault(),
                (e =
                  (i = t(this)).data("lity-target") ||
                  i.attr("href") ||
                  i.attr("src")))
              : (i = t(i));
            var s = new j(
              e,
              t.extend({}, i.data("lity-options") || i.data("lity"), o),
              i,
              n.activeElement,
            );
            if (!e.preventDefault) return s;
          }
          return (
            (C.test = function (e) {
              return u.test(e);
            }),
            (A.version = "2.4.1"),
            (A.options = t.proxy(v, A, d)),
            (A.handlers = t.proxy(v, A, d.handlers)),
            (A.current = E),
            t(n).on("click.lity", "[data-lity]", A),
            A
          );
        })(s, e);
      }.apply(t, o)),
      void 0 === i || (e.exports = i));
  })("undefined" != typeof window ? window : this);
}
