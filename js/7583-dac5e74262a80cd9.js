!(function () {
  try {
    var e =
        "undefined" != typeof window
          ? window
          : "undefined" != typeof global
          ? global
          : "undefined" != typeof self
          ? self
          : {},
      t = new e.Error().stack;
    t &&
      ((e._sentryDebugIds = e._sentryDebugIds || {}),
      (e._sentryDebugIds[t] = "3dac9217-705a-4b09-b312-45d52d711bcd"),
      (e._sentryDebugIdIdentifier =
        "sentry-dbid-3dac9217-705a-4b09-b312-45d52d711bcd"));
  } catch (e) {}
})();
("use strict");
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [7583],
  {
    9138: function (e, t, n) {
      n.d(t, {
        d: function () {
          return d;
        },
        f: function () {
          return c;
        },
      });
      var r = n(7294),
        o = n(8354),
        l = n(9656),
        a = n(7110),
        i = n(6577),
        u = n(3619);
      let s = (0, r.createContext)(null);
      function c() {
        let [e, t] = (0, r.useState)([]);
        return [
          e.length > 0 ? e.join(" ") : void 0,
          (0, r.useMemo)(
            () =>
              function (e) {
                let n = (0, o.z)(
                    (e) => (
                      t((t) => [...t, e]),
                      () =>
                        t((t) => {
                          let n = t.slice(),
                            r = n.indexOf(e);
                          return -1 !== r && n.splice(r, 1), n;
                        })
                    )
                  ),
                  l = (0, r.useMemo)(
                    () => ({
                      register: n,
                      slot: e.slot,
                      name: e.name,
                      props: e.props,
                    }),
                    [n, e.slot, e.name, e.props]
                  );
                return r.createElement(s.Provider, { value: l }, e.children);
              },
            [t]
          ),
        ];
      }
      let d = Object.assign(
        (0, u.yV)(function (e, t) {
          let n = (0, l.M)(),
            { id: o = "headlessui-description-".concat(n), ...c } = e,
            d = (function e() {
              let t = (0, r.useContext)(s);
              if (null === t) {
                let t = Error(
                  "You used a <Description /> component, but it is not inside a relevant parent."
                );
                throw (
                  (Error.captureStackTrace && Error.captureStackTrace(t, e), t)
                );
              }
              return t;
            })(),
            f = (0, i.T)(t);
          (0, a.e)(() => d.register(o), [o, d.register]);
          let p = { ref: f, ...d.props, id: o };
          return (0,
          u.sY)({ ourProps: p, theirProps: c, slot: d.slot || {}, defaultTag: "p", name: d.name || "Description" });
        }),
        {}
      );
    },
    7583: function (e, t, n) {
      let r, o, l, a, i, u, s;
      n.d(t, {
        V: function () {
          return ew;
        },
      });
      var c,
        d,
        f = n(7294),
        p = n.t(f, 2),
        m = n(5655),
        v = n(8354),
        g = n(9438);
      function h(e, t, n, r) {
        let o = (0, g.E)(n);
        (0, f.useEffect)(() => {
          function n(e) {
            o.current(e);
          }
          return (
            (e = null != e ? e : window).addEventListener(t, n, r),
            () => e.removeEventListener(t, n, r)
          );
        }, [e, t, r]);
      }
      var E = n(5729),
        w = n(7378);
      function b(e) {
        let t = (0, v.z)(e),
          n = (0, f.useRef)(!1);
        (0, f.useEffect)(
          () => (
            (n.current = !1),
            () => {
              (n.current = !0),
                (0, w.Y)(() => {
                  n.current && t();
                });
            }
          ),
          [t]
        );
      }
      var y = n(9523),
        T = n(7563),
        C = n(6577),
        P = n(5495),
        L =
          (((r = L || {})[(r.Forwards = 0)] = "Forwards"),
          (r[(r.Backwards = 1)] = "Backwards"),
          r);
      function D(e, t) {
        let n = (0, f.useRef)([]),
          r = (0, v.z)(e);
        (0, f.useEffect)(() => {
          let e = [...n.current];
          for (let [o, l] of t.entries())
            if (n.current[o] !== l) {
              let o = r(t, e);
              return (n.current = t), o;
            }
        }, [r, ...t]);
      }
      var M = n(1228);
      let R = [];
      !(function (e) {
        function t() {
          "loading" !== document.readyState &&
            (e(), document.removeEventListener("DOMContentLoaded", t));
        }
        "undefined" != typeof document &&
          (document.addEventListener("DOMContentLoaded", t), t());
      })(() => {
        function e(e) {
          e.target instanceof HTMLElement &&
            e.target !== document.body &&
            R[0] !== e.target &&
            (R.unshift(e.target),
            (R = R.filter((e) => null != e && e.isConnected)).splice(10));
        }
        window.addEventListener("click", e, { capture: !0 }),
          window.addEventListener("mousedown", e, { capture: !0 }),
          window.addEventListener("focus", e, { capture: !0 }),
          document.body.addEventListener("click", e, { capture: !0 }),
          document.body.addEventListener("mousedown", e, { capture: !0 }),
          document.body.addEventListener("focus", e, { capture: !0 });
      });
      var S = n(8766),
        k = n(6116),
        O = n(3619);
      function A(e) {
        if (!e) return new Set();
        if ("function" == typeof e) return new Set(e());
        let t = new Set();
        for (let n of e.current)
          n.current instanceof HTMLElement && t.add(n.current);
        return t;
      }
      var F =
        (((o = F || {})[(o.None = 1)] = "None"),
        (o[(o.InitialFocus = 2)] = "InitialFocus"),
        (o[(o.TabLock = 4)] = "TabLock"),
        (o[(o.FocusLock = 8)] = "FocusLock"),
        (o[(o.RestoreFocus = 16)] = "RestoreFocus"),
        (o[(o.All = 30)] = "All"),
        o);
      let H = Object.assign(
        (0, O.yV)(function (e, t) {
          let n,
            r = (0, f.useRef)(null),
            o = (0, C.T)(r, t),
            { initialFocus: l, containers: a, features: i = 30, ...u } = e;
          (0, T.H)() || (i = 1);
          let s = (0, y.i)(r);
          !(function (e, t) {
            let { ownerDocument: n } = e,
              r = (function () {
                let e =
                    !(arguments.length > 0) ||
                    void 0 === arguments[0] ||
                    arguments[0],
                  t = (0, f.useRef)(R.slice());
                return (
                  D(
                    (e, n) => {
                      let [r] = e,
                        [o] = n;
                      !0 === o &&
                        !1 === r &&
                        (0, w.Y)(() => {
                          t.current.splice(0);
                        }),
                        !1 === o && !0 === r && (t.current = R.slice());
                    },
                    [e, R, t]
                  ),
                  (0, v.z)(() => {
                    var e;
                    return null !=
                      (e = t.current.find((e) => null != e && e.isConnected))
                      ? e
                      : null;
                  })
                );
              })(t);
            D(() => {
              t ||
                ((null == n ? void 0 : n.activeElement) ===
                  (null == n ? void 0 : n.body) &&
                  (0, S.C5)(r()));
            }, [t]),
              b(() => {
                t && (0, S.C5)(r());
              });
          })({ ownerDocument: s }, !!(16 & i));
          let c = (function (e, t) {
            let { ownerDocument: n, container: r, initialFocus: o } = e,
              l = (0, f.useRef)(null),
              a = (0, E.t)();
            return (
              D(() => {
                if (!t) return;
                let e = r.current;
                e &&
                  (0, w.Y)(() => {
                    if (!a.current) return;
                    let t = null == n ? void 0 : n.activeElement;
                    if (null != o && o.current) {
                      if ((null == o ? void 0 : o.current) === t) {
                        l.current = t;
                        return;
                      }
                    } else if (e.contains(t)) {
                      l.current = t;
                      return;
                    }
                    null != o && o.current
                      ? (0, S.C5)(o.current)
                      : (0, S.jA)(e, S.TO.First) === S.fE.Error &&
                        console.warn(
                          "There are no focusable elements inside the <FocusTrap />"
                        ),
                      (l.current = null == n ? void 0 : n.activeElement);
                  });
              }, [t]),
              l
            );
          })({ ownerDocument: s, container: r, initialFocus: l }, !!(2 & i));
          !(function (e, t) {
            let {
                ownerDocument: n,
                container: r,
                containers: o,
                previousActiveElement: l,
              } = e,
              a = (0, E.t)();
            h(
              null == n ? void 0 : n.defaultView,
              "focus",
              (e) => {
                if (!t || !a.current) return;
                let n = A(o);
                r.current instanceof HTMLElement && n.add(r.current);
                let i = l.current;
                if (!i) return;
                let u = e.target;
                u && u instanceof HTMLElement
                  ? N(n, u)
                    ? ((l.current = u), (0, S.C5)(u))
                    : (e.preventDefault(), e.stopPropagation(), (0, S.C5)(i))
                  : (0, S.C5)(l.current);
              },
              !0
            );
          })(
            {
              ownerDocument: s,
              container: r,
              containers: a,
              previousActiveElement: c,
            },
            !!(8 & i)
          );
          let d =
              ((n = (0, f.useRef)(0)),
              (0, P.s)(
                "keydown",
                (e) => {
                  "Tab" === e.key && (n.current = e.shiftKey ? 1 : 0);
                },
                !0
              ),
              n),
            p = (0, v.z)((e) => {
              let t = r.current;
              t &&
                (0, k.E)(d.current, {
                  [L.Forwards]: () => {
                    (0, S.jA)(t, S.TO.First, {
                      skipElements: [e.relatedTarget],
                    });
                  },
                  [L.Backwards]: () => {
                    (0, S.jA)(t, S.TO.Last, {
                      skipElements: [e.relatedTarget],
                    });
                  },
                });
            }),
            g = (0, m.G)(),
            F = (0, f.useRef)(!1);
          return f.createElement(
            f.Fragment,
            null,
            !!(4 & i) &&
              f.createElement(M._, {
                as: "button",
                type: "button",
                "data-headlessui-focus-guard": !0,
                onFocus: p,
                features: M.A.Focusable,
              }),
            (0, O.sY)({
              ourProps: {
                ref: o,
                onKeyDown(e) {
                  "Tab" == e.key &&
                    ((F.current = !0),
                    g.requestAnimationFrame(() => {
                      F.current = !1;
                    }));
                },
                onBlur(e) {
                  let t = A(a);
                  r.current instanceof HTMLElement && t.add(r.current);
                  let n = e.relatedTarget;
                  n instanceof HTMLElement &&
                    "true" !== n.dataset.headlessuiFocusGuard &&
                    (N(t, n) ||
                      (F.current
                        ? (0, S.jA)(
                            r.current,
                            (0, k.E)(d.current, {
                              [L.Forwards]: () => S.TO.Next,
                              [L.Backwards]: () => S.TO.Previous,
                            }) | S.TO.WrapAround,
                            { relativeTo: e.target }
                          )
                        : e.target instanceof HTMLElement &&
                          (0, S.C5)(e.target)));
                },
              },
              theirProps: u,
              defaultTag: "div",
              name: "FocusTrap",
            }),
            !!(4 & i) &&
              f.createElement(M._, {
                as: "button",
                type: "button",
                "data-headlessui-focus-guard": !0,
                onFocus: p,
                features: M.A.Focusable,
              })
          );
        }),
        { features: F }
      );
      function N(e, t) {
        for (let n of e) if (n.contains(t)) return !0;
        return !1;
      }
      var x = n(3935),
        Y = n(7110);
      let I = (0, f.createContext)(!1);
      function V(e) {
        return f.createElement(I.Provider, { value: e.force }, e.children);
      }
      var _ = n(3659);
      let z = f.Fragment,
        B = f.Fragment,
        W = (0, f.createContext)(null),
        j = (0, f.createContext)(null),
        U = Object.assign(
          (0, O.yV)(function (e, t) {
            let n = (0, f.useRef)(null),
              r = (0, C.T)(
                (0, C.h)((e) => {
                  n.current = e;
                }),
                t
              ),
              o = (0, y.i)(n),
              l = (function (e) {
                let t = (0, f.useContext)(I),
                  n = (0, f.useContext)(W),
                  r = (0, y.i)(e),
                  [o, l] = (0, f.useState)(() => {
                    if ((!t && null !== n) || _.O.isServer) return null;
                    let e =
                      null == r
                        ? void 0
                        : r.getElementById("headlessui-portal-root");
                    if (e) return e;
                    if (null === r) return null;
                    let o = r.createElement("div");
                    return (
                      o.setAttribute("id", "headlessui-portal-root"),
                      r.body.appendChild(o)
                    );
                  });
                return (
                  (0, f.useEffect)(() => {
                    null !== o &&
                      ((null != r && r.body.contains(o)) ||
                        null == r ||
                        r.body.appendChild(o));
                  }, [o, r]),
                  (0, f.useEffect)(() => {
                    t || (null !== n && l(n.current));
                  }, [n, l, t]),
                  o
                );
              })(n),
              [a] = (0, f.useState)(() => {
                var e;
                return _.O.isServer
                  ? null
                  : null != (e = null == o ? void 0 : o.createElement("div"))
                  ? e
                  : null;
              }),
              i = (0, f.useContext)(j),
              u = (0, T.H)();
            return (
              (0, Y.e)(() => {
                !l ||
                  !a ||
                  l.contains(a) ||
                  (a.setAttribute("data-headlessui-portal", ""),
                  l.appendChild(a));
              }, [l, a]),
              (0, Y.e)(() => {
                if (a && i) return i.register(a);
              }, [i, a]),
              b(() => {
                var e;
                l &&
                  a &&
                  (a instanceof Node && l.contains(a) && l.removeChild(a),
                  l.childNodes.length <= 0 &&
                    (null == (e = l.parentElement) || e.removeChild(l)));
              }),
              u && l && a
                ? (0, x.createPortal)(
                    (0, O.sY)({
                      ourProps: { ref: r },
                      theirProps: e,
                      defaultTag: z,
                      name: "Portal",
                    }),
                    a
                  )
                : null
            );
          }),
          {
            Group: (0, O.yV)(function (e, t) {
              let { target: n, ...r } = e,
                o = { ref: (0, C.T)(t) };
              return f.createElement(
                W.Provider,
                { value: n },
                (0, O.sY)({
                  ourProps: o,
                  theirProps: r,
                  defaultTag: B,
                  name: "Popover.Group",
                })
              );
            }),
          }
        ),
        { useState: q, useEffect: G, useLayoutEffect: Z, useDebugValue: K } = p;
      void 0 !== window.document && window.document.createElement;
      let J = p.useSyncExternalStore;
      var Q = n(7122),
        X = n(6061);
      let $ =
        ((c = () => new Map()),
        (d = {
          PUSH(e, t) {
            var n;
            let r =
              null != (n = this.get(e))
                ? n
                : { doc: e, count: 0, d: (0, Q.k)(), meta: new Set() };
            return r.count++, r.meta.add(t), this.set(e, r), this;
          },
          POP(e, t) {
            let n = this.get(e);
            return n && (n.count--, n.meta.delete(t)), this;
          },
          SCROLL_PREVENT(e) {
            let t,
              { doc: n, d: r, meta: o } = e,
              l = {
                doc: n,
                d: r,
                meta: (function (e) {
                  let t = {};
                  for (let n of e) Object.assign(t, n(t));
                  return t;
                })(o),
              },
              a = [
                (0, X.gn)()
                  ? {
                      before(e) {
                        let { doc: t, d: n, meta: r } = e;
                        function o(e) {
                          return r.containers
                            .flatMap((e) => e())
                            .some((t) => t.contains(e));
                        }
                        n.microTask(() => {
                          var e;
                          if (
                            "auto" !==
                            window.getComputedStyle(t.documentElement)
                              .scrollBehavior
                          ) {
                            let e = (0, Q.k)();
                            e.style(
                              t.documentElement,
                              "scrollBehavior",
                              "auto"
                            ),
                              n.add(() => n.microTask(() => e.dispose()));
                          }
                          let r =
                              null != (e = window.scrollY)
                                ? e
                                : window.pageYOffset,
                            l = null;
                          n.addEventListener(
                            t,
                            "click",
                            (e) => {
                              if (e.target instanceof HTMLElement)
                                try {
                                  let n = e.target.closest("a");
                                  if (!n) return;
                                  let { hash: r } = new URL(n.href),
                                    a = t.querySelector(r);
                                  a && !o(a) && (l = a);
                                } catch (e) {}
                            },
                            !0
                          ),
                            n.addEventListener(t, "touchstart", (e) => {
                              if (e.target instanceof HTMLElement) {
                                if (o(e.target)) {
                                  let t = e.target;
                                  for (
                                    ;
                                    t.parentElement && o(t.parentElement);

                                  )
                                    t = t.parentElement;
                                  n.style(t, "overscrollBehavior", "contain");
                                } else n.style(e.target, "touchAction", "none");
                              }
                            }),
                            n.addEventListener(
                              t,
                              "touchmove",
                              (e) => {
                                if (e.target instanceof HTMLElement) {
                                  if (o(e.target)) {
                                    let t = e.target;
                                    for (
                                      ;
                                      t.parentElement &&
                                      "" !== t.dataset.headlessuiPortal &&
                                      !(
                                        t.scrollHeight > t.clientHeight ||
                                        t.scrollWidth > t.clientWidth
                                      );

                                    )
                                      t = t.parentElement;
                                    "" === t.dataset.headlessuiPortal &&
                                      e.preventDefault();
                                  } else e.preventDefault();
                                }
                              },
                              { passive: !1 }
                            ),
                            n.add(() => {
                              var e;
                              r !==
                                (null != (e = window.scrollY)
                                  ? e
                                  : window.pageYOffset) &&
                                window.scrollTo(0, r),
                                l &&
                                  l.isConnected &&
                                  (l.scrollIntoView({ block: "nearest" }),
                                  (l = null));
                            });
                        });
                      },
                    }
                  : {},
                {
                  before(e) {
                    var n;
                    let { doc: r } = e,
                      o = r.documentElement;
                    t =
                      (null != (n = r.defaultView) ? n : window).innerWidth -
                      o.clientWidth;
                  },
                  after(e) {
                    let { doc: n, d: r } = e,
                      o = n.documentElement,
                      l = o.clientWidth - o.offsetWidth,
                      a = t - l;
                    r.style(o, "paddingRight", "".concat(a, "px"));
                  },
                },
                {
                  before(e) {
                    let { doc: t, d: n } = e;
                    n.style(t.documentElement, "overflow", "hidden");
                  },
                },
              ];
            a.forEach((e) => {
              let { before: t } = e;
              return null == t ? void 0 : t(l);
            }),
              a.forEach((e) => {
                let { after: t } = e;
                return null == t ? void 0 : t(l);
              });
          },
          SCROLL_ALLOW(e) {
            let { d: t } = e;
            t.dispose();
          },
          TEARDOWN(e) {
            let { doc: t } = e;
            this.delete(t);
          },
        }),
        (l = c()),
        (a = new Set()),
        {
          getSnapshot: () => l,
          subscribe: (e) => (a.add(e), () => a.delete(e)),
          dispatch(e) {
            for (
              var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), r = 1;
              r < t;
              r++
            )
              n[r - 1] = arguments[r];
            let o = d[e].call(l, ...n);
            o && ((l = o), a.forEach((e) => e()));
          },
        });
      $.subscribe(() => {
        let e = $.getSnapshot(),
          t = new Map();
        for (let [n] of e) t.set(n, n.documentElement.style.overflow);
        for (let n of e.values()) {
          let e = "hidden" === t.get(n.doc),
            r = 0 !== n.count;
          ((r && !e) || (!r && e)) &&
            $.dispatch(n.count > 0 ? "SCROLL_PREVENT" : "SCROLL_ALLOW", n),
            0 === n.count && $.dispatch("TEARDOWN", n);
        }
      });
      var ee = n(9656);
      let et = new Map(),
        en = new Map();
      function er(e) {
        let t =
          !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
        (0, Y.e)(() => {
          var n;
          if (!t) return;
          let r = "function" == typeof e ? e() : e.current;
          if (!r) return;
          let o = null != (n = en.get(r)) ? n : 0;
          return (
            en.set(r, o + 1),
            0 !== o ||
              (et.set(r, {
                "aria-hidden": r.getAttribute("aria-hidden"),
                inert: r.inert,
              }),
              r.setAttribute("aria-hidden", "true"),
              (r.inert = !0)),
            function () {
              var e;
              if (!r) return;
              let t = null != (e = en.get(r)) ? e : 1;
              if ((1 === t ? en.delete(r) : en.set(r, t - 1), 1 !== t)) return;
              let n = et.get(r);
              n &&
                (null === n["aria-hidden"]
                  ? r.removeAttribute("aria-hidden")
                  : r.setAttribute("aria-hidden", n["aria-hidden"]),
                (r.inert = n.inert),
                et.delete(r));
            }
          );
        }, [e, t]);
      }
      var eo = n(382),
        el = n(1365);
      let ea = (0, f.createContext)(() => {});
      ea.displayName = "StackContext";
      var ei =
        (((i = ei || {})[(i.Add = 0)] = "Add"),
        (i[(i.Remove = 1)] = "Remove"),
        i);
      function eu(e) {
        let { children: t, onUpdate: n, type: r, element: o, enabled: l } = e,
          a = (0, f.useContext)(ea),
          i = (0, v.z)(function () {
            for (var e = arguments.length, t = Array(e), r = 0; r < e; r++)
              t[r] = arguments[r];
            null == n || n(...t), a(...t);
          });
        return (
          (0, Y.e)(() => {
            let e = void 0 === l || !0 === l;
            return (
              e && i(0, r, o),
              () => {
                e && i(1, r, o);
              }
            );
          }, [i, r, o, l]),
          f.createElement(ea.Provider, { value: i }, t)
        );
      }
      var es = n(7257),
        ec = n(9138),
        ed = n(1237),
        ef =
          (((u = ef || {})[(u.Open = 0)] = "Open"),
          (u[(u.Closed = 1)] = "Closed"),
          u),
        ep = (((s = ep || {})[(s.SetTitleId = 0)] = "SetTitleId"), s);
      let em = {
          0: (e, t) => (e.titleId === t.id ? e : { ...e, titleId: t.id }),
        },
        ev = (0, f.createContext)(null);
      function eg(e) {
        let t = (0, f.useContext)(ev);
        if (null === t) {
          let t = Error(
            "<".concat(e, " /> is missing a parent <Dialog /> component.")
          );
          throw (Error.captureStackTrace && Error.captureStackTrace(t, eg), t);
        }
        return t;
      }
      function eh(e, t) {
        return (0, k.E)(t.type, em, e, t);
      }
      ev.displayName = "DialogContext";
      let eE = O.AN.RenderStrategy | O.AN.Static,
        ew = Object.assign(
          (0, O.yV)(function (e, t) {
            let n,
              r,
              o,
              l,
              a,
              i = (0, ee.M)(),
              {
                id: u = "headlessui-dialog-".concat(i),
                open: s,
                onClose: c,
                initialFocus: d,
                role: p = "dialog",
                __demoMode: m = !1,
                ...g
              } = e,
              [E, w] = (0, f.useState)(0),
              b = (0, f.useRef)(!1);
            p =
              "dialog" === p || "alertdialog" === p
                ? p
                : (b.current ||
                    ((b.current = !0),
                    console.warn(
                      "Invalid role [".concat(
                        p,
                        "] passed to <Dialog />. Only `dialog` and and `alertdialog` are supported. Using `dialog` instead."
                      )
                    )),
                  "dialog");
            let P = (0, el.oJ)();
            void 0 === s && null !== P && (s = (P & el.ZM.Open) === el.ZM.Open);
            let L = (0, f.useRef)(null),
              D = (0, C.T)(L, t),
              R = (0, y.i)(L),
              S = e.hasOwnProperty("open") || null !== P,
              A = e.hasOwnProperty("onClose");
            if (!S && !A)
              throw Error(
                "You have to provide an `open` and an `onClose` prop to the `Dialog` component."
              );
            if (!S)
              throw Error(
                "You provided an `onClose` prop to the `Dialog`, but forgot an `open` prop."
              );
            if (!A)
              throw Error(
                "You provided an `open` prop to the `Dialog`, but forgot an `onClose` prop."
              );
            if ("boolean" != typeof s)
              throw Error(
                "You provided an `open` prop to the `Dialog`, but the value is not a boolean. Received: ".concat(
                  s
                )
              );
            if ("function" != typeof c)
              throw Error(
                "You provided an `onClose` prop to the `Dialog`, but the value is not a function. Received: ".concat(
                  c
                )
              );
            let F = s ? 0 : 1,
              [N, x] = (0, f.useReducer)(eh, {
                titleId: null,
                descriptionId: null,
                panelRef: (0, f.createRef)(),
              }),
              I = (0, v.z)(() => c(!1)),
              _ = (0, v.z)((e) => x({ type: 0, id: e })),
              z = !!(0, T.H)() && !m && 0 === F,
              B = E > 1,
              W = null !== (0, f.useContext)(ev),
              [q, G] =
                ((n = (0, f.useContext)(j)),
                (r = (0, f.useRef)([])),
                (o = (0, v.z)(
                  (e) => (r.current.push(e), n && n.register(e), () => l(e))
                )),
                (l = (0, v.z)((e) => {
                  let t = r.current.indexOf(e);
                  -1 !== t && r.current.splice(t, 1), n && n.unregister(e);
                })),
                (a = (0, f.useMemo)(
                  () => ({ register: o, unregister: l, portals: r }),
                  [o, l, r]
                )),
                [
                  r,
                  (0, f.useMemo)(
                    () =>
                      function (e) {
                        let { children: t } = e;
                        return f.createElement(j.Provider, { value: a }, t);
                      },
                    [a]
                  ),
                ]),
              {
                resolveContainers: Z,
                mainTreeNodeRef: K,
                MainTreeNode: Q,
              } = (function () {
                var e;
                let {
                    defaultContainers: t = [],
                    portals: n,
                    mainTreeNodeRef: r,
                  } = arguments.length > 0 && void 0 !== arguments[0]
                    ? arguments[0]
                    : {},
                  o = (0, f.useRef)(
                    null != (e = null == r ? void 0 : r.current) ? e : null
                  ),
                  l = (0, y.i)(o),
                  a = (0, v.z)(() => {
                    var e, r, a;
                    let i = [];
                    for (let e of t)
                      null !== e &&
                        (e instanceof HTMLElement
                          ? i.push(e)
                          : "current" in e &&
                            e.current instanceof HTMLElement &&
                            i.push(e.current));
                    if (null != n && n.current)
                      for (let e of n.current) i.push(e);
                    for (let t of null !=
                    (e =
                      null == l
                        ? void 0
                        : l.querySelectorAll("html > *, body > *"))
                      ? e
                      : [])
                      t !== document.body &&
                        t !== document.head &&
                        t instanceof HTMLElement &&
                        "headlessui-portal-root" !== t.id &&
                        (t.contains(o.current) ||
                          t.contains(
                            null ==
                              (a =
                                null == (r = o.current)
                                  ? void 0
                                  : r.getRootNode())
                              ? void 0
                              : a.host
                          ) ||
                          i.some((e) => t.contains(e)) ||
                          i.push(t));
                    return i;
                  });
                return {
                  resolveContainers: a,
                  contains: (0, v.z)((e) => a().some((t) => t.contains(e))),
                  mainTreeNodeRef: o,
                  MainTreeNode: (0, f.useMemo)(
                    () =>
                      function () {
                        return null != r
                          ? null
                          : f.createElement(M._, {
                              features: M.A.Hidden,
                              ref: o,
                            });
                      },
                    [o, r]
                  ),
                };
              })({
                portals: q,
                defaultContainers: [
                  {
                    get current() {
                      var X;
                      return null != (X = N.panelRef.current) ? X : L.current;
                    },
                  },
                ],
              }),
              et = null !== P && (P & el.ZM.Closing) === el.ZM.Closing,
              en = !W && !et && z;
            er(
              (0, f.useCallback)(() => {
                var e, t;
                return null !=
                  (t = Array.from(
                    null !=
                      (e = null == R ? void 0 : R.querySelectorAll("body > *"))
                      ? e
                      : []
                  ).find(
                    (e) =>
                      "headlessui-portal-root" !== e.id &&
                      e.contains(K.current) &&
                      e instanceof HTMLElement
                  ))
                  ? t
                  : null;
              }, [K]),
              en
            );
            let ea = !!B || z;
            er(
              (0, f.useCallback)(() => {
                var e, t;
                return null !=
                  (t = Array.from(
                    null !=
                      (e =
                        null == R
                          ? void 0
                          : R.querySelectorAll("[data-headlessui-portal]"))
                      ? e
                      : []
                  ).find(
                    (e) => e.contains(K.current) && e instanceof HTMLElement
                  ))
                  ? t
                  : null;
              }, [K]),
              ea
            );
            let es = !(!z || B);
            (0, eo.O)(
              Z,
              (e) => {
                e.preventDefault(), I();
              },
              es
            );
            let ef = !(B || 0 !== F);
            h(null == R ? void 0 : R.defaultView, "keydown", (e) => {
              ef &&
                (e.defaultPrevented ||
                  (e.key === ed.R.Escape &&
                    (e.preventDefault(), e.stopPropagation(), I())));
            }),
              (function (e, t) {
                var n;
                let r,
                  o,
                  l =
                    arguments.length > 2 && void 0 !== arguments[2]
                      ? arguments[2]
                      : () => [document.body];
                (n = (e) => {
                  var t;
                  return {
                    containers: [...(null != (t = e.containers) ? t : []), l],
                  };
                }),
                  (r = J($.subscribe, $.getSnapshot, $.getSnapshot)),
                  (o = e ? r.get(e) : void 0) && o.count,
                  (0, Y.e)(() => {
                    if (!(!e || !t))
                      return (
                        $.dispatch("PUSH", e, n), () => $.dispatch("POP", e, n)
                      );
                  }, [t, e]);
              })(R, !(et || 0 !== F || W), Z),
              (0, f.useEffect)(() => {
                if (0 !== F || !L.current) return;
                let e = new ResizeObserver((e) => {
                  for (let t of e) {
                    let e = t.target.getBoundingClientRect();
                    0 === e.x &&
                      0 === e.y &&
                      0 === e.width &&
                      0 === e.height &&
                      I();
                  }
                });
                return e.observe(L.current), () => e.disconnect();
              }, [F, L, I]);
            let [ep, em] = (0, ec.f)(),
              eg = (0, f.useMemo)(
                () => [{ dialogState: F, close: I, setTitleId: _ }, N],
                [F, N, I, _]
              ),
              ew = (0, f.useMemo)(() => ({ open: 0 === F }), [F]),
              eb = {
                ref: D,
                id: u,
                role: p,
                "aria-modal": 0 === F || void 0,
                "aria-labelledby": N.titleId,
                "aria-describedby": ep,
              };
            return f.createElement(
              eu,
              {
                type: "Dialog",
                enabled: 0 === F,
                element: L,
                onUpdate: (0, v.z)((e, t) => {
                  "Dialog" === t &&
                    (0, k.E)(e, {
                      [ei.Add]: () => w((e) => e + 1),
                      [ei.Remove]: () => w((e) => e - 1),
                    });
                }),
              },
              f.createElement(
                V,
                { force: !0 },
                f.createElement(
                  U,
                  null,
                  f.createElement(
                    ev.Provider,
                    { value: eg },
                    f.createElement(
                      U.Group,
                      { target: L },
                      f.createElement(
                        V,
                        { force: !1 },
                        f.createElement(
                          em,
                          { slot: ew, name: "Dialog.Description" },
                          f.createElement(
                            H,
                            {
                              initialFocus: d,
                              containers: Z,
                              features: z
                                ? (0, k.E)(B ? "parent" : "leaf", {
                                    parent: H.features.RestoreFocus,
                                    leaf:
                                      H.features.All & ~H.features.FocusLock,
                                  })
                                : H.features.None,
                            },
                            f.createElement(
                              G,
                              null,
                              (0, O.sY)({
                                ourProps: eb,
                                theirProps: g,
                                slot: ew,
                                defaultTag: "div",
                                features: eE,
                                visible: 0 === F,
                                name: "Dialog",
                              })
                            )
                          )
                        )
                      )
                    )
                  )
                )
              ),
              f.createElement(Q, null)
            );
          }),
          {
            Backdrop: (0, O.yV)(function (e, t) {
              let n = (0, ee.M)(),
                { id: r = "headlessui-dialog-backdrop-".concat(n), ...o } = e,
                [{ dialogState: l }, a] = eg("Dialog.Backdrop"),
                i = (0, C.T)(t);
              (0, f.useEffect)(() => {
                if (null === a.panelRef.current)
                  throw Error(
                    "A <Dialog.Backdrop /> component is being used, but a <Dialog.Panel /> component is missing."
                  );
              }, [a.panelRef]);
              let u = (0, f.useMemo)(() => ({ open: 0 === l }), [l]);
              return f.createElement(
                V,
                { force: !0 },
                f.createElement(
                  U,
                  null,
                  (0, O.sY)({
                    ourProps: { ref: i, id: r, "aria-hidden": !0 },
                    theirProps: o,
                    slot: u,
                    defaultTag: "div",
                    name: "Dialog.Backdrop",
                  })
                )
              );
            }),
            Panel: (0, O.yV)(function (e, t) {
              let n = (0, ee.M)(),
                { id: r = "headlessui-dialog-panel-".concat(n), ...o } = e,
                [{ dialogState: l }, a] = eg("Dialog.Panel"),
                i = (0, C.T)(t, a.panelRef),
                u = (0, f.useMemo)(() => ({ open: 0 === l }), [l]),
                s = (0, v.z)((e) => {
                  e.stopPropagation();
                });
              return (0,
              O.sY)({ ourProps: { ref: i, id: r, onClick: s }, theirProps: o, slot: u, defaultTag: "div", name: "Dialog.Panel" });
            }),
            Overlay: (0, O.yV)(function (e, t) {
              let n = (0, ee.M)(),
                { id: r = "headlessui-dialog-overlay-".concat(n), ...o } = e,
                [{ dialogState: l, close: a }] = eg("Dialog.Overlay"),
                i = (0, C.T)(t),
                u = (0, v.z)((e) => {
                  if (e.target === e.currentTarget) {
                    if ((0, es.P)(e.currentTarget)) return e.preventDefault();
                    e.preventDefault(), e.stopPropagation(), a();
                  }
                }),
                s = (0, f.useMemo)(() => ({ open: 0 === l }), [l]);
              return (0,
              O.sY)({ ourProps: { ref: i, id: r, "aria-hidden": !0, onClick: u }, theirProps: o, slot: s, defaultTag: "div", name: "Dialog.Overlay" });
            }),
            Title: (0, O.yV)(function (e, t) {
              let n = (0, ee.M)(),
                { id: r = "headlessui-dialog-title-".concat(n), ...o } = e,
                [{ dialogState: l, setTitleId: a }] = eg("Dialog.Title"),
                i = (0, C.T)(t);
              (0, f.useEffect)(() => (a(r), () => a(null)), [r, a]);
              let u = (0, f.useMemo)(() => ({ open: 0 === l }), [l]);
              return (0,
              O.sY)({ ourProps: { ref: i, id: r }, theirProps: o, slot: u, defaultTag: "h2", name: "Dialog.Title" });
            }),
            Description: ec.d,
          }
        );
    },
    1228: function (e, t, n) {
      let r;
      n.d(t, {
        A: function () {
          return l;
        },
        _: function () {
          return a;
        },
      });
      var o = n(3619),
        l =
          (((r = l || {})[(r.None = 1)] = "None"),
          (r[(r.Focusable = 2)] = "Focusable"),
          (r[(r.Hidden = 4)] = "Hidden"),
          r);
      let a = (0, o.yV)(function (e, t) {
        var n;
        let { features: r = 1, ...l } = e,
          a = {
            ref: t,
            "aria-hidden":
              (2 & r) == 2 || (null != (n = l["aria-hidden"]) ? n : void 0),
            hidden: (4 & r) == 4 || void 0,
            style: {
              position: "fixed",
              top: 1,
              left: 1,
              width: 1,
              height: 0,
              padding: 0,
              margin: -1,
              overflow: "hidden",
              clip: "rect(0, 0, 0, 0)",
              whiteSpace: "nowrap",
              borderWidth: "0",
              ...((4 & r) == 4 && (2 & r) != 2 && { display: "none" }),
            },
          };
        return (0,
        o.sY)({ ourProps: a, theirProps: l, slot: {}, defaultTag: "div", name: "Hidden" });
      });
    },
  },
]);
