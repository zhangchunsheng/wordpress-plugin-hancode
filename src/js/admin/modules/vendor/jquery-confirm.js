/**
 * Recovered from the Hancode distribution bundle (module 350).
 * Maintain this module in source form; generated bundles belong in build/.
 */
export default function module350(e, t, n) {
  var o, i, s;
  ((i = [n(428)]),
    void 0 ===
      (s =
        "function" ==
        typeof (o = function (e) {
          var t = window;
          ((e.fn.confirm = function (n, o) {
            return (
              void 0 === n && (n = {}),
              "string" == typeof n && (n = { content: n, title: o || !1 }),
              e(this).each(function () {
                var o = e(this);
                o.attr("jc-attached")
                  ? console.warn(
                      "jConfirm has already been attached to this element ",
                      o[0],
                    )
                  : (o.on("click", function (i) {
                      i.preventDefault();
                      var s = e.extend({}, n);
                      if (
                        (o.attr("data-title") &&
                          (s.title = o.attr("data-title")),
                        o.attr("data-content") &&
                          (s.content = o.attr("data-content")),
                        void 0 === s.buttons && (s.buttons = {}),
                        (s.$target = o),
                        o.attr("href") && 0 === Object.keys(s.buttons).length)
                      ) {
                        var r = e.extend(
                            !0,
                            {},
                            t.jconfirm.pluginDefaults.defaultButtons,
                            (t.jconfirm.defaults || {}).defaultButtons || {},
                          ),
                          a = Object.keys(r)[0];
                        ((s.buttons = r),
                          (s.buttons[a].action = function () {
                            location.href = o.attr("href");
                          }));
                      }
                      ((s.closeIcon = !1), e.confirm(s));
                    }),
                    o.attr("jc-attached", !0));
              }),
              e(this)
            );
          }),
            (e.confirm = function (n, o) {
              (void 0 === n && (n = {}),
                "string" == typeof n && (n = { content: n, title: o || !1 }));
              var i = !(!1 === n.buttons);
              if (
                ("object" != typeof n.buttons && (n.buttons = {}),
                0 === Object.keys(n.buttons).length && i)
              ) {
                var s = e.extend(
                  !0,
                  {},
                  t.jconfirm.pluginDefaults.defaultButtons,
                  (t.jconfirm.defaults || {}).defaultButtons || {},
                );
                n.buttons = s;
              }
              return t.jconfirm(n);
            }),
            (e.alert = function (n, o) {
              (void 0 === n && (n = {}),
                "string" == typeof n && (n = { content: n, title: o || !1 }));
              var i = !(!1 === n.buttons);
              if (
                ("object" != typeof n.buttons && (n.buttons = {}),
                0 === Object.keys(n.buttons).length && i)
              ) {
                var s = e.extend(
                    !0,
                    {},
                    t.jconfirm.pluginDefaults.defaultButtons,
                    (t.jconfirm.defaults || {}).defaultButtons || {},
                  ),
                  r = Object.keys(s)[0];
                n.buttons[r] = s[r];
              }
              return t.jconfirm(n);
            }),
            (e.dialog = function (e, n) {
              return (
                void 0 === e && (e = {}),
                "string" == typeof e &&
                  (e = {
                    content: e,
                    title: n || !1,
                    closeIcon: function () {},
                  }),
                (e.buttons = {}),
                void 0 === e.closeIcon && (e.closeIcon = function () {}),
                (e.confirmKeys = [13]),
                t.jconfirm(e)
              );
            }),
            (t.jconfirm = function (n) {
              void 0 === n && (n = {});
              var o = e.extend(!0, {}, t.jconfirm.pluginDefaults);
              (t.jconfirm.defaults &&
                (o = e.extend(!0, o, t.jconfirm.defaults)),
                (o = e.extend(!0, {}, o, n)));
              var i = new t.Jconfirm(o);
              return (t.jconfirm.instances.push(i), i);
            }),
            (t.Jconfirm = function (t) {
              (e.extend(this, t), this._init());
            }),
            (t.Jconfirm.prototype = {
              _init: function () {
                var n = this;
                (t.jconfirm.instances.length ||
                  (t.jconfirm.lastFocused = e("body").find(":focus")),
                  (this._id = Math.round(99999 * Math.random())),
                  (this.contentParsed = e(document.createElement("div"))),
                  this.lazyOpen ||
                    setTimeout(function () {
                      n.open();
                    }, 0));
              },
              _buildHTML: function () {
                var t = this;
                (this._parseAnimation(this.animation, "o"),
                  this._parseAnimation(this.closeAnimation, "c"),
                  this._parseBgDismissAnimation(
                    this.backgroundDismissAnimation,
                  ),
                  this._parseColumnClass(this.columnClass),
                  this._parseTheme(this.theme),
                  this._parseType(this.type));
                var n = e(this.template);
                (n
                  .find(".jconfirm-box")
                  .addClass(this.animationParsed)
                  .addClass(this.backgroundDismissAnimationParsed)
                  .addClass(this.typeParsed),
                  this.typeAnimated &&
                    n.find(".jconfirm-box").addClass("jconfirm-type-animated"),
                  this.useBootstrap
                    ? (n
                        .find(".jc-bs3-row")
                        .addClass(this.bootstrapClasses.row),
                      n
                        .find(".jc-bs3-row")
                        .addClass(
                          "justify-content-md-center justify-content-sm-center justify-content-xs-center justify-content-lg-center",
                        ),
                      n
                        .find(".jconfirm-box-container")
                        .addClass(this.columnClassParsed),
                      this.containerFluid
                        ? n
                            .find(".jc-bs3-container")
                            .addClass(this.bootstrapClasses.containerFluid)
                        : n
                            .find(".jc-bs3-container")
                            .addClass(this.bootstrapClasses.container))
                    : n.find(".jconfirm-box").css("width", this.boxWidth),
                  this.titleClass &&
                    n.find(".jconfirm-title-c").addClass(this.titleClass),
                  n.addClass(this.themeParsed));
                var o = "jconfirm-box" + this._id;
                (n
                  .find(".jconfirm-box")
                  .attr("aria-labelledby", o)
                  .attr("tabindex", -1),
                  n.find(".jconfirm-content").attr("id", o),
                  null !== this.bgOpacity &&
                    n.find(".jconfirm-bg").css("opacity", this.bgOpacity),
                  this.rtl && n.addClass("jconfirm-rtl"),
                  (this.$el = n.appendTo(this.container)),
                  (this.$jconfirmBoxContainer = this.$el.find(
                    ".jconfirm-box-container",
                  )),
                  (this.$jconfirmBox = this.$body =
                    this.$el.find(".jconfirm-box")),
                  (this.$jconfirmBg = this.$el.find(".jconfirm-bg")),
                  (this.$title = this.$el.find(".jconfirm-title")),
                  (this.$titleContainer = this.$el.find(".jconfirm-title-c")),
                  (this.$content = this.$el.find("div.jconfirm-content")),
                  (this.$contentPane = this.$el.find(".jconfirm-content-pane")),
                  (this.$icon = this.$el.find(".jconfirm-icon-c")),
                  (this.$closeIcon = this.$el.find(".jconfirm-closeIcon")),
                  (this.$holder = this.$el.find(".jconfirm-holder")),
                  (this.$btnc = this.$el.find(".jconfirm-buttons")),
                  (this.$scrollPane = this.$el.find(".jconfirm-scrollpane")),
                  t.setStartingPoint(),
                  (this._contentReady = e.Deferred()),
                  (this._modalReady = e.Deferred()),
                  this.$holder.css({
                    "padding-top": this.offsetTop,
                    "padding-bottom": this.offsetBottom,
                  }),
                  this.setTitle(),
                  this.setIcon(),
                  this._setButtons(),
                  this._parseContent(),
                  this.initDraggable(),
                  this.isAjax && this.showLoading(!1),
                  e
                    .when(this._contentReady, this._modalReady)
                    .then(function () {
                      (t.isAjaxLoading
                        ? setTimeout(function () {
                            ((t.isAjaxLoading = !1),
                              t.setContent(),
                              t.setTitle(),
                              t.setIcon(),
                              setTimeout(function () {
                                (t.hideLoading(!1),
                                  t._updateContentMaxHeight());
                              }, 100),
                              "function" == typeof t.onContentReady &&
                                t.onContentReady());
                          }, 50)
                        : (t._updateContentMaxHeight(),
                          t.setTitle(),
                          t.setIcon(),
                          "function" == typeof t.onContentReady &&
                            t.onContentReady()),
                        t.autoClose && t._startCountDown());
                    })
                    .then(function () {
                      t._watchContent();
                    }),
                  "none" === this.animation &&
                    ((this.animationSpeed = 1), (this.animationBounce = 1)),
                  this.$body.css(
                    this._getCSS(this.animationSpeed, this.animationBounce),
                  ),
                  this.$contentPane.css(this._getCSS(this.animationSpeed, 1)),
                  this.$jconfirmBg.css(this._getCSS(this.animationSpeed, 1)),
                  this.$jconfirmBoxContainer.css(
                    this._getCSS(this.animationSpeed, 1),
                  ));
              },
              _typePrefix: "jconfirm-type-",
              typeParsed: "",
              _parseType: function (e) {
                this.typeParsed = this._typePrefix + e;
              },
              setType: function (e) {
                var t = this.typeParsed;
                (this._parseType(e),
                  this.$jconfirmBox.removeClass(t).addClass(this.typeParsed));
              },
              themeParsed: "",
              _themePrefix: "jconfirm-",
              setTheme: function (e) {
                var t = this.theme;
                ((this.theme = e || this.theme),
                  this._parseTheme(this.theme),
                  t && this.$el.removeClass(t),
                  this.$el.addClass(this.themeParsed),
                  (this.theme = e));
              },
              _parseTheme: function (t) {
                var n = this;
                ((t = t.split(",")),
                  e.each(t, function (o, i) {
                    -1 === i.indexOf(n._themePrefix) &&
                      (t[o] = n._themePrefix + e.trim(i));
                  }),
                  (this.themeParsed = t.join(" ").toLowerCase()));
              },
              backgroundDismissAnimationParsed: "",
              _bgDismissPrefix: "jconfirm-hilight-",
              _parseBgDismissAnimation: function (t) {
                var n = t.split(","),
                  o = this;
                (e.each(n, function (t, i) {
                  -1 === i.indexOf(o._bgDismissPrefix) &&
                    (n[t] = o._bgDismissPrefix + e.trim(i));
                }),
                  (this.backgroundDismissAnimationParsed = n
                    .join(" ")
                    .toLowerCase()));
              },
              animationParsed: "",
              closeAnimationParsed: "",
              _animationPrefix: "jconfirm-animation-",
              setAnimation: function (e) {
                ((this.animation = e || this.animation),
                  this._parseAnimation(this.animation, "o"));
              },
              _parseAnimation: function (t, n) {
                n = n || "o";
                var o = t.split(","),
                  i = this;
                e.each(o, function (t, n) {
                  -1 === n.indexOf(i._animationPrefix) &&
                    (o[t] = i._animationPrefix + e.trim(n));
                });
                var s = o.join(" ").toLowerCase();
                return (
                  "o" === n
                    ? (this.animationParsed = s)
                    : (this.closeAnimationParsed = s),
                  s
                );
              },
              setCloseAnimation: function (e) {
                ((this.closeAnimation = e || this.closeAnimation),
                  this._parseAnimation(this.closeAnimation, "c"));
              },
              setAnimationSpeed: function (e) {
                this.animationSpeed = e || this.animationSpeed;
              },
              columnClassParsed: "",
              setColumnClass: function (e) {
                this.useBootstrap
                  ? ((this.columnClass = e || this.columnClass),
                    this._parseColumnClass(this.columnClass),
                    this.$jconfirmBoxContainer.addClass(this.columnClassParsed))
                  : console.warn(
                      "cannot set columnClass, useBootstrap is set to false",
                    );
              },
              _updateContentMaxHeight: function () {
                var t =
                  e(window).height() -
                  (this.$jconfirmBox.outerHeight() -
                    this.$contentPane.outerHeight()) -
                  (this.offsetTop + this.offsetBottom);
                this.$contentPane.css({ "max-height": t + "px" });
              },
              setBoxWidth: function (e) {
                this.useBootstrap
                  ? console.warn(
                      "cannot set boxWidth, useBootstrap is set to true",
                    )
                  : ((this.boxWidth = e), this.$jconfirmBox.css("width", e));
              },
              _parseColumnClass: function (e) {
                var t;
                switch ((e = e.toLowerCase())) {
                  case "xl":
                  case "xlarge":
                    t = "col-md-12";
                    break;
                  case "l":
                  case "large":
                    t = "col-md-8 col-md-offset-2";
                    break;
                  case "m":
                  case "medium":
                    t = "col-md-6 col-md-offset-3";
                    break;
                  case "s":
                  case "small":
                    t = "col-md-4 col-md-offset-4";
                    break;
                  case "xs":
                  case "xsmall":
                    t = "col-md-2 col-md-offset-5";
                    break;
                  default:
                    t = e;
                }
                this.columnClassParsed = t;
              },
              initDraggable: function () {
                var t = this,
                  n = this.$titleContainer;
                (this.resetDrag(),
                  this.draggable &&
                    (n.on("mousedown", function (e) {
                      (n.addClass("jconfirm-hand"),
                        (t.mouseX = e.clientX),
                        (t.mouseY = e.clientY),
                        (t.isDrag = !0));
                    }),
                    e(window).on("mousemove." + this._id, function (e) {
                      t.isDrag &&
                        ((t.movingX = e.clientX - t.mouseX + t.initialX),
                        (t.movingY = e.clientY - t.mouseY + t.initialY),
                        t.setDrag());
                    }),
                    e(window).on("mouseup." + this._id, function () {
                      (n.removeClass("jconfirm-hand"),
                        t.isDrag &&
                          ((t.isDrag = !1),
                          (t.initialX = t.movingX),
                          (t.initialY = t.movingY)));
                    })));
              },
              resetDrag: function () {
                ((this.isDrag = !1),
                  (this.initialX = 0),
                  (this.initialY = 0),
                  (this.movingX = 0),
                  (this.movingY = 0),
                  (this.mouseX = 0),
                  (this.mouseY = 0),
                  this.$jconfirmBoxContainer.css(
                    "transform",
                    "translate(0px, 0px)",
                  ));
              },
              setDrag: function () {
                if (this.draggable) {
                  this.alignMiddle = !1;
                  var t = this.$jconfirmBox.outerWidth(),
                    n = this.$jconfirmBox.outerHeight(),
                    o = e(window).width(),
                    i = e(window).height(),
                    s = this;
                  if (s.movingX % 1 == 0 || s.movingY % 1 == 0) {
                    if (s.dragWindowBorder) {
                      var r = o / 2 - t / 2,
                        a = i / 2 - n / 2;
                      ((a -= s.dragWindowGap),
                        (r -= s.dragWindowGap) + s.movingX < 0
                          ? (s.movingX = -r)
                          : r - s.movingX < 0 && (s.movingX = r),
                        a + s.movingY < 0
                          ? (s.movingY = -a)
                          : a - s.movingY < 0 && (s.movingY = a));
                    }
                    s.$jconfirmBoxContainer.css(
                      "transform",
                      "translate(" + s.movingX + "px, " + s.movingY + "px)",
                    );
                  }
                }
              },
              _scrollTop: function () {
                if ("undefined" != typeof pageYOffset) return pageYOffset;
                var e = document.body,
                  t = document.documentElement;
                return (t = t.clientHeight ? t : e).scrollTop;
              },
              _watchContent: function () {
                var t = this;
                this._timer && clearInterval(this._timer);
                var n = 0;
                this._timer = setInterval(function () {
                  if (t.smoothContent) {
                    var o = t.$content.outerHeight() || 0;
                    o !== n && (n = o);
                    var i = e(window).height();
                    t.offsetTop +
                      t.offsetBottom +
                      t.$jconfirmBox.height() -
                      t.$contentPane.height() +
                      t.$content.height() <
                    i
                      ? t.$contentPane.addClass("no-scroll")
                      : t.$contentPane.removeClass("no-scroll");
                  }
                }, this.watchInterval);
              },
              _overflowClass: "jconfirm-overflow",
              _hilightAnimating: !1,
              highlight: function () {
                this.hiLightModal();
              },
              hiLightModal: function () {
                var e = this;
                if (!this._hilightAnimating) {
                  e.$body.addClass("hilight");
                  var t = parseFloat(e.$body.css("animation-duration")) || 2;
                  ((this._hilightAnimating = !0),
                    setTimeout(function () {
                      ((e._hilightAnimating = !1),
                        e.$body.removeClass("hilight"));
                    }, 1e3 * t));
                }
              },
              _bindEvents: function () {
                var t = this;
                ((this.boxClicked = !1),
                  this.$scrollPane.click(function (e) {
                    if (!t.boxClicked) {
                      var n,
                        o = !1,
                        i = !1;
                      if (
                        ("string" ==
                          typeof (n =
                            "function" == typeof t.backgroundDismiss
                              ? t.backgroundDismiss()
                              : t.backgroundDismiss) && void 0 !== t.buttons[n]
                          ? ((o = n), (i = !1))
                          : (i = void 0 === n || 1 == !!n),
                        o)
                      ) {
                        var s = t.buttons[o].action.apply(t);
                        i = void 0 === s || !!s;
                      }
                      i ? t.close() : t.hiLightModal();
                    }
                    t.boxClicked = !1;
                  }),
                  this.$jconfirmBox.click(function (e) {
                    t.boxClicked = !0;
                  }));
                var n = !1;
                (e(window).on("jcKeyDown." + t._id, function (e) {
                  n || (n = !0);
                }),
                  e(window).on("keyup." + t._id, function (e) {
                    n && (t.reactOnKey(e), (n = !1));
                  }),
                  e(window).on("resize." + this._id, function () {
                    (t._updateContentMaxHeight(),
                      setTimeout(function () {
                        t.resetDrag();
                      }, 100));
                  }));
              },
              _cubic_bezier: "0.36, 0.55, 0.19",
              _getCSS: function (e, t) {
                return {
                  "-webkit-transition-duration": e / 1e3 + "s",
                  "transition-duration": e / 1e3 + "s",
                  "-webkit-transition-timing-function":
                    "cubic-bezier(" + this._cubic_bezier + ", " + t + ")",
                  "transition-timing-function":
                    "cubic-bezier(" + this._cubic_bezier + ", " + t + ")",
                };
              },
              _setButtons: function () {
                var t = this,
                  n = 0;
                if (
                  ("object" != typeof this.buttons && (this.buttons = {}),
                  e.each(this.buttons, function (o, i) {
                    ((n += 1),
                      "function" == typeof i &&
                        (t.buttons[o] = i = { action: i }),
                      (t.buttons[o].text = i.text || o),
                      (t.buttons[o].btnClass = i.btnClass || "btn-default"),
                      (t.buttons[o].action = i.action || function () {}),
                      (t.buttons[o].keys = i.keys || []),
                      (t.buttons[o].isHidden = i.isHidden || !1),
                      (t.buttons[o].isDisabled = i.isDisabled || !1),
                      e.each(t.buttons[o].keys, function (e, n) {
                        t.buttons[o].keys[e] = n.toLowerCase();
                      }));
                    var s = e('<button type="button" class="btn"></button>')
                      .html(t.buttons[o].text)
                      .addClass(t.buttons[o].btnClass)
                      .prop("disabled", t.buttons[o].isDisabled)
                      .css("display", t.buttons[o].isHidden ? "none" : "")
                      .click(function (e) {
                        e.preventDefault();
                        var n = t.buttons[o].action.apply(t, [t.buttons[o]]);
                        (t.onAction.apply(t, [o, t.buttons[o]]),
                          t._stopCountDown(),
                          (void 0 === n || n) && t.close());
                      });
                    ((t.buttons[o].el = s),
                      (t.buttons[o].setText = function (e) {
                        s.html(e);
                      }),
                      (t.buttons[o].addClass = function (e) {
                        s.addClass(e);
                      }),
                      (t.buttons[o].removeClass = function (e) {
                        s.removeClass(e);
                      }),
                      (t.buttons[o].disable = function () {
                        ((t.buttons[o].isDisabled = !0),
                          s.prop("disabled", !0));
                      }),
                      (t.buttons[o].enable = function () {
                        ((t.buttons[o].isDisabled = !1),
                          s.prop("disabled", !1));
                      }),
                      (t.buttons[o].show = function () {
                        ((t.buttons[o].isHidden = !1), s.css("display", ""));
                      }),
                      (t.buttons[o].hide = function () {
                        ((t.buttons[o].isHidden = !0),
                          s.css("display", "none"));
                      }),
                      (t["$_" + o] = t["$$" + o] = s),
                      t.$btnc.append(s));
                  }),
                  0 === n && this.$btnc.hide(),
                  null === this.closeIcon && 0 === n && (this.closeIcon = !0),
                  this.closeIcon)
                ) {
                  if (this.closeIconClass) {
                    var o = '<i class="' + this.closeIconClass + '"></i>';
                    this.$closeIcon.html(o);
                  }
                  (this.$closeIcon.click(function (e) {
                    e.preventDefault();
                    var n,
                      o = !1,
                      i = !1;
                    if (
                      ("string" ==
                        typeof (n =
                          "function" == typeof t.closeIcon
                            ? t.closeIcon()
                            : t.closeIcon) && void 0 !== t.buttons[n]
                        ? ((o = n), (i = !1))
                        : (i = void 0 === n || 1 == !!n),
                      o)
                    ) {
                      var s = t.buttons[o].action.apply(t);
                      i = void 0 === s || !!s;
                    }
                    i && t.close();
                  }),
                    this.$closeIcon.show());
                } else this.$closeIcon.hide();
              },
              setTitle: function (e, t) {
                if (((t = t || !1), void 0 !== e))
                  if ("string" == typeof e) this.title = e;
                  else if ("function" == typeof e) {
                    "function" == typeof e.promise &&
                      console.error(
                        "Promise was returned from title function, this is not supported.",
                      );
                    var n = e();
                    this.title = "string" == typeof n && n;
                  } else this.title = !1;
                (this.isAjaxLoading && !t) ||
                  (this.$title.html(this.title || ""),
                  this.updateTitleContainer());
              },
              setIcon: function (e, t) {
                if (((t = t || !1), void 0 !== e))
                  if ("string" == typeof e) this.icon = e;
                  else if ("function" == typeof e) {
                    var n = e();
                    this.icon = "string" == typeof n && n;
                  } else this.icon = !1;
                (this.isAjaxLoading && !t) ||
                  (this.$icon.html(
                    this.icon ? '<i class="' + this.icon + '"></i>' : "",
                  ),
                  this.updateTitleContainer());
              },
              updateTitleContainer: function () {
                this.title || this.icon
                  ? this.$titleContainer.show()
                  : this.$titleContainer.hide();
              },
              setContentPrepend: function (e, t) {
                e && this.contentParsed.prepend(e);
              },
              setContentAppend: function (e) {
                e && this.contentParsed.append(e);
              },
              setContent: function (e, t) {
                t = !!t;
                var n = this;
                (e && this.contentParsed.html("").append(e),
                  (this.isAjaxLoading && !t) ||
                    (this.$content.html(""),
                    this.$content.append(this.contentParsed),
                    setTimeout(function () {
                      n.$body.find("input[autofocus]:visible:first").focus();
                    }, 100)));
              },
              loadingSpinner: !1,
              showLoading: function (e) {
                ((this.loadingSpinner = !0),
                  this.$jconfirmBox.addClass("loading"),
                  e && this.$btnc.find("button").prop("disabled", !0));
              },
              hideLoading: function (e) {
                ((this.loadingSpinner = !1),
                  this.$jconfirmBox.removeClass("loading"),
                  e && this.$btnc.find("button").prop("disabled", !1));
              },
              ajaxResponse: !1,
              contentParsed: "",
              isAjax: !1,
              isAjaxLoading: !1,
              _parseContent: function () {
                var t = this,
                  n = "&nbsp;";
                if ("function" == typeof this.content) {
                  var o = this.content.apply(this);
                  "string" == typeof o
                    ? (this.content = o)
                    : "object" == typeof o && "function" == typeof o.always
                      ? ((this.isAjax = !0),
                        (this.isAjaxLoading = !0),
                        o.always(function (e, n, o) {
                          ((t.ajaxResponse = { data: e, status: n, xhr: o }),
                            t._contentReady.resolve(e, n, o),
                            "function" == typeof t.contentLoaded &&
                              t.contentLoaded(e, n, o));
                        }),
                        (this.content = n))
                      : (this.content = n);
                }
                if (
                  "string" == typeof this.content &&
                  "url:" === this.content.substr(0, 4).toLowerCase()
                ) {
                  ((this.isAjax = !0), (this.isAjaxLoading = !0));
                  var i = this.content.substring(4, this.content.length);
                  e.get(i)
                    .done(function (e) {
                      t.contentParsed.html(e);
                    })
                    .always(function (e, n, o) {
                      ((t.ajaxResponse = { data: e, status: n, xhr: o }),
                        t._contentReady.resolve(e, n, o),
                        "function" == typeof t.contentLoaded &&
                          t.contentLoaded(e, n, o));
                    });
                }
                (this.content || (this.content = n),
                  this.isAjax ||
                    (this.contentParsed.html(this.content),
                    this.setContent(),
                    t._contentReady.resolve()));
              },
              _stopCountDown: function () {
                (clearInterval(this.autoCloseInterval),
                  this.$cd && this.$cd.remove());
              },
              _startCountDown: function () {
                var t = this,
                  n = this.autoClose.split("|");
                if (2 !== n.length)
                  return (
                    console.error(
                      "Invalid option for autoClose. example 'close|10000'",
                    ),
                    !1
                  );
                var o = n[0],
                  i = parseInt(n[1]);
                if (void 0 === this.buttons[o])
                  return (
                    console.error(
                      "Invalid button key '" + o + "' for autoClose",
                    ),
                    !1
                  );
                var s = Math.ceil(i / 1e3);
                ((this.$cd = e(
                  '<span class="countdown"> (' + s + ")</span>",
                ).appendTo(this["$_" + o])),
                  (this.autoCloseInterval = setInterval(function () {
                    (t.$cd.html(" (" + (s -= 1) + ") "),
                      s <= 0 &&
                        (t["$$" + o].trigger("click"), t._stopCountDown()));
                  }, 1e3)));
              },
              _getKey: function (e) {
                switch (e) {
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
                var t = String.fromCharCode(e);
                return !!/^[A-z0-9]+$/.test(t) && t.toLowerCase();
              },
              reactOnKey: function (t) {
                var n = this,
                  o = e(".jconfirm");
                if (o.eq(o.length - 1)[0] !== this.$el[0]) return !1;
                var i = t.which;
                if (
                  this.$content.find(":input").is(":focus") &&
                  /13|32/.test(i)
                )
                  return !1;
                var s,
                  r = this._getKey(i);
                ("esc" === r &&
                  this.escapeKey &&
                  (!0 === this.escapeKey
                    ? this.$scrollPane.trigger("click")
                    : ("string" != typeof this.escapeKey &&
                        "function" != typeof this.escapeKey) ||
                      ((s =
                        "function" == typeof this.escapeKey
                          ? this.escapeKey()
                          : this.escapeKey) &&
                        (void 0 === this.buttons[s]
                          ? console.warn(
                              "Invalid escapeKey, no buttons found with key " +
                                s,
                            )
                          : this["$_" + s].trigger("click")))),
                  e.each(this.buttons, function (e, t) {
                    -1 !== t.keys.indexOf(r) && n["$_" + e].trigger("click");
                  }));
              },
              setDialogCenter: function () {
                console.info(
                  "setDialogCenter is deprecated, dialogs are centered with CSS3 tables",
                );
              },
              _unwatchContent: function () {
                clearInterval(this._timer);
              },
              close: function (n) {
                var o = this;
                return (
                  "function" == typeof this.onClose && this.onClose(n),
                  this._unwatchContent(),
                  e(window).unbind("resize." + this._id),
                  e(window).unbind("keyup." + this._id),
                  e(window).unbind("jcKeyDown." + this._id),
                  this.draggable &&
                    (e(window).unbind("mousemove." + this._id),
                    e(window).unbind("mouseup." + this._id),
                    this.$titleContainer.unbind("mousedown")),
                  o.$el.removeClass(o.loadedClass),
                  e("body").removeClass("jconfirm-no-scroll-" + o._id),
                  o.$jconfirmBoxContainer.removeClass("jconfirm-no-transition"),
                  setTimeout(function () {
                    (o.$body.addClass(o.closeAnimationParsed),
                      o.$jconfirmBg.addClass("jconfirm-bg-h"));
                    var n = "none" === o.closeAnimation ? 1 : o.animationSpeed;
                    setTimeout(function () {
                      (o.$el.remove(), t.jconfirm.instances);
                      for (var n = t.jconfirm.instances.length - 1; n >= 0; n--)
                        t.jconfirm.instances[n]._id === o._id &&
                          t.jconfirm.instances.splice(n, 1);
                      if (
                        !t.jconfirm.instances.length &&
                        o.scrollToPreviousElement &&
                        t.jconfirm.lastFocused &&
                        t.jconfirm.lastFocused.length &&
                        e.contains(document, t.jconfirm.lastFocused[0])
                      ) {
                        var i = t.jconfirm.lastFocused;
                        if (o.scrollToPreviousElementAnimate) {
                          var s = e(window).scrollTop(),
                            r = t.jconfirm.lastFocused.offset().top,
                            a = e(window).height();
                          if (r > s && r < s + a) i.focus();
                          else {
                            var c = r - Math.round(a / 3);
                            e("html, body").animate(
                              { scrollTop: c },
                              o.animationSpeed,
                              "swing",
                              function () {
                                i.focus();
                              },
                            );
                          }
                        } else i.focus();
                        t.jconfirm.lastFocused = !1;
                      }
                      "function" == typeof o.onDestroy && o.onDestroy();
                    }, 0.4 * n);
                  }, 50),
                  !0
                );
              },
              open: function () {
                return (
                  !this.isOpen() &&
                  (this._buildHTML(), this._bindEvents(), this._open(), !0)
                );
              },
              setStartingPoint: function () {
                var n = !1;
                if (!0 !== this.animateFromElement && this.animateFromElement)
                  ((n = this.animateFromElement),
                    (t.jconfirm.lastClicked = !1));
                else {
                  if (!t.jconfirm.lastClicked || !0 !== this.animateFromElement)
                    return !1;
                  ((n = t.jconfirm.lastClicked), (t.jconfirm.lastClicked = !1));
                }
                if (!n) return !1;
                var o = n.offset(),
                  i = n.outerHeight() / 2,
                  s = n.outerWidth() / 2;
                ((i -= this.$jconfirmBox.outerHeight() / 2),
                  (s -= this.$jconfirmBox.outerWidth() / 2));
                var r = o.top + i;
                r -= this._scrollTop();
                var a = o.left + s,
                  c = e(window).height() / 2,
                  l = e(window).width() / 2;
                if (
                  ((r -= c - this.$jconfirmBox.outerHeight() / 2),
                  (a -= l - this.$jconfirmBox.outerWidth() / 2),
                  Math.abs(r) > c || Math.abs(a) > l)
                )
                  return !1;
                this.$jconfirmBoxContainer.css(
                  "transform",
                  "translate(" + a + "px, " + r + "px)",
                );
              },
              _open: function () {
                var e = this;
                ("function" == typeof e.onOpenBefore && e.onOpenBefore(),
                  this.$body.removeClass(this.animationParsed),
                  this.$jconfirmBg.removeClass("jconfirm-bg-h"),
                  this.$body.focus(),
                  e.$jconfirmBoxContainer.css(
                    "transform",
                    "translate(0px, 0px)",
                  ),
                  setTimeout(function () {
                    (e.$body.css(e._getCSS(e.animationSpeed, 1)),
                      e.$body.css({
                        "transition-property":
                          e.$body.css("transition-property") + ", margin",
                      }),
                      e.$jconfirmBoxContainer.addClass(
                        "jconfirm-no-transition",
                      ),
                      e._modalReady.resolve(),
                      "function" == typeof e.onOpen && e.onOpen(),
                      e.$el.addClass(e.loadedClass));
                  }, this.animationSpeed));
              },
              loadedClass: "jconfirm-open",
              isClosed: function () {
                return !this.$el || 0 === this.$el.parent().length;
              },
              isOpen: function () {
                return !this.isClosed();
              },
              toggle: function () {
                this.isOpen() ? this.close() : this.open();
              },
            }),
            (t.jconfirm.instances = []),
            (t.jconfirm.lastFocused = !1),
            (t.jconfirm.pluginDefaults = {
              template:
                '<div class="jconfirm"><div class="jconfirm-bg jconfirm-bg-h"></div><div class="jconfirm-scrollpane"><div class="jconfirm-row"><div class="jconfirm-cell"><div class="jconfirm-holder"><div class="jc-bs3-container"><div class="jc-bs3-row"><div class="jconfirm-box-container jconfirm-animated"><div class="jconfirm-box" role="dialog" aria-labelledby="labelled" tabindex="-1"><div class="jconfirm-closeIcon">&times;</div><div class="jconfirm-title-c"><span class="jconfirm-icon-c"></span><span class="jconfirm-title"></span></div><div class="jconfirm-content-pane"><div class="jconfirm-content"></div></div><div class="jconfirm-buttons"></div><div class="jconfirm-clear"></div></div></div></div></div></div></div></div></div></div>',
              title: "Hello",
              titleClass: "",
              type: "default",
              typeAnimated: !0,
              draggable: !0,
              dragWindowGap: 15,
              dragWindowBorder: !0,
              animateFromElement: !0,
              alignMiddle: !0,
              smoothContent: !0,
              content: "Are you sure to continue?",
              buttons: {},
              defaultButtons: {
                ok: { action: function () {} },
                close: { action: function () {} },
              },
              contentLoaded: function () {},
              icon: "",
              lazyOpen: !1,
              bgOpacity: null,
              theme: "light",
              animation: "scale",
              closeAnimation: "scale",
              animationSpeed: 400,
              animationBounce: 1,
              escapeKey: !0,
              rtl: !1,
              container: "body",
              containerFluid: !1,
              backgroundDismiss: !1,
              backgroundDismissAnimation: "shake",
              autoClose: !1,
              closeIcon: null,
              closeIconClass: !1,
              watchInterval: 100,
              columnClass:
                "col-md-4 col-md-offset-4 col-sm-6 col-sm-offset-3 col-xs-10 col-xs-offset-1",
              boxWidth: "50%",
              scrollToPreviousElement: !0,
              scrollToPreviousElementAnimate: !0,
              useBootstrap: !0,
              offsetTop: 40,
              offsetBottom: 40,
              bootstrapClasses: {
                container: "container",
                containerFluid: "container-fluid",
                row: "row",
              },
              onContentReady: function () {},
              onOpenBefore: function () {},
              onOpen: function () {},
              onClose: function () {},
              onDestroy: function () {},
              onAction: function () {},
            }));
          var n = !1;
          (e(window).on("keydown", function (t) {
            if (!n) {
              var o = !1;
              (e(t.target).closest(".jconfirm-box").length && (o = !0),
                o && e(window).trigger("jcKeyDown"),
                (n = !0));
            }
          }),
            e(window).on("keyup", function () {
              n = !1;
            }),
            (t.jconfirm.lastClicked = !1),
            e(document).on("mousedown", "button, a, [jc-source]", function () {
              t.jconfirm.lastClicked = e(this);
            }));
        })
          ? o.apply(t, i)
          : o) || (e.exports = s));
}
