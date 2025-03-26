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
      (e._sentryDebugIds[t] = "9671c31b-30c7-4682-be99-5a12e8af7d9d"),
      (e._sentryDebugIdIdentifier =
        "sentry-dbid-9671c31b-30c7-4682-be99-5a12e8af7d9d"));
  } catch (e) {}
})();
("use strict");
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [2115],
  {
    7853: function (e, t, n) {
      n.d(t, {
        F3: function () {
          return a;
        },
        GD: function () {
          return l;
        },
        TK: function () {
          return s;
        },
      });
      var r = n(7041);
      let s =
        "e0d70031f86191f27f70c9e3a59b8fbc5a0414e968278d2b883073d5b247ebba159738287d95f801d11f511111c03dc754fb182b8ffb737cce164784c6b6f8b8";
      function l() {
        (0, r.setCookie)("csrfToken", s, { maxAge: 31536e3, path: "/" });
      }
      function a(e) {
        return { ...e, _csrfToken: s };
      }
    },
    2276: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return a;
        },
      });
      var r = n(5893),
        s = n(512),
        l = n(9879);
      function a(e) {
        let {
            inputName: t,
            labelHidden: n = !1,
            labelClassName: a,
            wrapperClassName: o,
            errorStrLimit: i = 35,
            as: u,
            label: c,
            className: d,
            type: f,
            children: p,
            inputPrepend: m = null,
            inputAppend: b = null,
            disabled: h = !1,
            ...x
          } = e,
          {
            errors: g,
            touched: v,
            setFieldError: y,
            setFieldTouched: j,
          } = (0, l.u6)(),
          w = g[t] && v[t];
        return (0, r.jsxs)("div", {
          className: (0, s.Z)("form-controller", o),
          children: [
            (0, r.jsxs)("div", {
              className: (0, s.Z)(
                "justify-between mb-3",
                n ? "hidden" : "flex"
              ),
              children: [
                (0, r.jsxs)("label", {
                  className: (0, s.Z)("label shrink-0", n && "sr-only", a),
                  htmlFor: t,
                  children: [c, p],
                }),
                w &&
                  g[t].length < i &&
                  !n &&
                  (0, r.jsx)(l.Bc, {
                    component: "span",
                    className: "form-controller-error",
                    name: t,
                  }),
              ],
            }),
            (0, r.jsxs)("div", {
              className: (0, s.Z)("relative flex w-full min-w-full"),
              children: [
                m,
                (0, r.jsx)(l.gN, {
                  id: t,
                  name: t,
                  as: u,
                  className: (0, s.Z)(
                    "input w-full resize-none",
                    u && "textarea" == u && "h-auto",
                    d,
                    w && "border-red-500 bg-[hsla(4,86%,58%,0.05)]"
                  ),
                  type: f,
                  disabled: h,
                  onFocus: () => {
                    y(t, ""), j(t, !1);
                  },
                  ...x,
                }),
                b,
              ],
            }),
            w &&
              (g[t].length >= i || n) &&
              (0, r.jsx)(l.Bc, {
                component: "span",
                className: "min-w-full mx-auto mt-1 form-controller-error",
                name: t,
              }),
          ],
        });
      }
    },
    8592: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return b;
        },
      });
      var r = n(5893);
      n(3778);
      var s = n(8502),
        l = n(7066),
        a = n(512),
        o = n(9879),
        i = n(7294),
        u = n(3641),
        c = n(9422),
        d = n(7853),
        f = n(9279),
        p = n(9828),
        m = n(2276);
      function b(e) {
        let {
            value: t = "",
            inputClass: n,
            labelClassName: s,
            children: b,
            inputName: h = "phone",
            label: g = "Phone Number",
            className: v,
            containerClass: y,
            buttonClass: j,
            countryCode: w = "US",
            labelHidden: N,
            onChange: C = (e, t) => {},
            ...k
          } = e,
          {
            setFieldValue: Z,
            values: S,
            setFieldError: _,
            setFieldTouched: A,
            touched: I,
            validateField: z,
          } = (0, o.u6)(),
          [R, D] = (0, i.useState)(w.toLowerCase()),
          [F, T] = (0, i.useState)({
            name: "United States",
            dialCode: "1",
            iso2: "us",
            format: "(...) ...-....",
          }),
          [O, P] = (0, i.useState)(""),
          [q, L] = (0, i.useState)(null),
          [B, $] = (0, i.useState)(null),
          E = (0, i.useMemo)(
            () => (null == F ? void 0 : F.format) || "(...) ...-....",
            [F]
          ),
          U = (0, i.useMemo)(() => G("5555551234", E), [E]);
        function G(e, t) {
          if (!e) return "";
          let n = e.replace(/\D/g, ""),
            r = "",
            s = 0;
          for (let e = 0; e < t.length; e++)
            if ("." === t[e]) {
              if (s < n.length) (r += n[s]), s++;
              else break;
            } else r += t[e];
          return r.replace(/\($|\)$|\-$|\s$|\)\s$/, "");
        }
        let M = (0, i.useRef)(null),
          W = (0, i.useRef)(null),
          [K, H] = (0, i.useState)(!1),
          J = async (e) => {
            if (!I[h]) return "";
            if (q == R + e && B) return B;
            if (K) return _(h, ""), "";
            if (!e) return "Required";
            if (!/(\d.*){8,12}/i.test(e))
              return "Phone number length should be 8-12";
            if (q == R + e) return "";
            try {
              M.current && M.current.cancel("Request canceled"), (0, d.GD)();
              let t = l.Z.CancelToken.source();
              M.current = t;
              let n = (0, d.F3)({
                SiteOwner: { phone: S[h].match(/\d/gi).join("") },
              });
              H(!0), $(null), _(h, "");
              let { data: r } = await f.f6.post("/check-phone", n, {
                params: { country: R.toUpperCase() },
                crossDomain: !0,
                cancelToken: t.token,
              });
              if ((H(!1), L(R + e), !0 != r))
                return $(r.replace(".", "")), r.replace(".", "");
              $(null);
            } catch (e) {
              if (!l.Z.isCancel(e))
                return (
                  H(!1),
                  (0, c.Rb)({
                    message:
                      "An error occurred during phone validation. Please contact support@sitejabber.com for further assistance.",
                    role: "error",
                  }),
                  console.error(
                    "An error occurred during phone validation:",
                    e
                  ),
                  "An error occurred during phone validation"
                );
            }
          },
          Q = function (e) {
            let t =
              !(arguments.length > 1) ||
              void 0 === arguments[1] ||
              arguments[1];
            T(e),
              D(e.iso2),
              Z("verification_country", e.iso2.toUpperCase()),
              t &&
                (A(h, !0),
                setTimeout(() => {
                  z(h);
                }, 100));
          },
          V = (e) => {
            if (/^\+/.test(e)) {
              let t = { prefix: "+" },
                n = /^\+7[8-9]/.test(e)
                  ? u.defaultCountries.filter((e) => {
                      let { iso2: t } = (0, u.parseCountry)(e);
                      return ["ru"].includes(t);
                    })
                  : /^\+77/.test(e)
                  ? u.defaultCountries.filter((e) => {
                      let { iso2: t } = (0, u.parseCountry)(e);
                      return ["kz"].includes(t);
                    })
                  : null;
              n && (t.countries = n);
              let { country: r } = (0, u.validatePhone)(e, t);
              r && Q(r, !1);
            }
            Y(e, I[h]);
          },
          X = (e) => {
            let t = e;
            if (/^\+/.test(t)) {
              let { country: e } = (0, u.validatePhone)(t, { prefix: "+" });
              e && (t = t.replace("+".concat(e.dialCode), "").trim());
            }
            Y(t);
          },
          Y = function (e) {
            let t =
              !(arguments.length > 1) ||
              void 0 === arguments[1] ||
              arguments[1];
            t
              ? (P(G(e, E)),
                A(h, !0),
                setTimeout(() => {
                  z(h);
                }, 100))
              : P(e);
          };
        return (0, r.jsxs)(r.Fragment, {
          children: [
            (0, r.jsx)(o.gN, {
              type: "hidden",
              name: "verification_country",
              value: w,
            }),
            (0, r.jsx)(m.Z, {
              innerRef: W,
              inputName: h,
              label: g,
              disabled: K,
              readOnly: K,
              value: O,
              autoComplete: "off",
              placeholder: U,
              onInput: (e) => {
                V(e.target.value);
              },
              onFocus: () => {
                A(h, !1);
              },
              onBlur: (e) => {
                X(e.target.value);
              },
              validate: J,
              className: (0, a.Z)(v, "pl-16"),
              ...k,
              inputPrepend: (0, r.jsx)("div", {
                className:
                  "absolute inset-y-0 z-20 flex items-center justify-center text-2xl left-2",
                children: (0, r.jsx)(x, {
                  selectedCountry: R,
                  className: "border-0",
                  disabled: K,
                  readOnly: K,
                  buttonStyle: { border: 0, borderRadius: "4px" },
                  onSelect: (e) => {
                    console.log(e), Q(e), W.current.focus();
                  },
                  renderButtonWrapper: (e) => {
                    let { children: t, rootProps: n } = e;
                    return (0, r.jsxs)("button", {
                      type: "button",
                      className: "bak",
                      onClick: () => {
                        console.log("asdasd");
                      },
                      ...n,
                      children: [t, " 54565"],
                    });
                  },
                }),
              }),
              inputAppend: (0, r.jsx)("div", {
                className:
                  "absolute inset-y-0 z-20 flex items-center justify-center text-2xl right-4",
                children:
                  K &&
                  (0, r.jsx)(p.Z, {
                    className: "sj-ico-spinner aspect-square animate-spin",
                  }),
              }),
            }),
          ],
        });
      }
      let h = u.defaultCountries.map((e) => (0, u.parseCountry)(e));
      function x(e) {
        let {
            selectedCountry: t = "us",
            disabled: n,
            readOnly: l,
            onSelect: o,
          } = e,
          [u, c] = (0, i.useState)(null),
          [d, f] = (0, i.useState)(""),
          m = (0, i.useMemo)(
            () =>
              d
                ? h.filter(
                    (e) => (
                      console.log(e),
                      e.iso2.toLowerCase().indexOf(d.toLowerCase()) > -1 ||
                        e.name.toLowerCase().indexOf(d.toLowerCase()) > -1 ||
                        e.dialCode.toLowerCase().indexOf(d) > -1
                    )
                  )
                : h,
            [d]
          );
        function b(e) {
          return m.filter((t) => [e].includes(t.iso2))[0];
        }
        return (
          (0, i.useEffect)(() => {
            c(b(t));
          }, [t]),
          (0, r.jsx)(s.v, {
            as: "div",
            className: (0, a.Z)(
              "relative z-10 inline-block text-left",
              (n || l) && "opacity-50 pointer-events-none"
            ),
            disabled: n,
            readOnly: l,
            children: (e) => {
              let { open: t } = e;
              return (0, r.jsxs)(r.Fragment, {
                children: [
                  (0, r.jsx)(s.v.Button, {
                    className: "flex items-center h-8 text-sm cursor-pointer",
                    children:
                      u &&
                      (0, r.jsxs)(
                        "div",
                        {
                          className: "flex items-center gap-1",
                          children: [
                            (0, r.jsx)("div", {
                              className:
                                "p-4 overflow-hidden bg-center bg-cover rounded-lg",
                              title: u.name,
                              style: {
                                backgroundImage:
                                  "url(https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/".concat(
                                    u.iso2,
                                    ".svg)"
                                  ),
                              },
                            }),
                            " ",
                            (0, r.jsx)(p.Z, {
                              className: (0, a.Z)(
                                "sj-ico-arrow-down-s-line default-transition mt-0.5",
                                t ? "-rotate-180" : ""
                              ),
                            }),
                          ],
                        },
                        u.iso2
                      ),
                  }),
                  (0, r.jsxs)(s.v.Items, {
                    as: "div",
                    className:
                      "shadow-lg absolute z-10 -left-2 mt-2 origin-top-left border-alice-blue shadow-[0px_0px_16px_rgba(0,0,0,0.08)] focus:outline-none rounded-xl bg-white py-2 flex flex-col gap-3",
                    children: [
                      (0, r.jsx)("input", {
                        value: d,
                        onInput: (e) => {
                          f(e.target.value);
                        },
                        className:
                          "h-auto py-1 mx-2 text-xs leading-6 rounded-lg input fle-1",
                        type: "text",
                        placeholder: "Filter (eg: america | us | 1 )",
                      }),
                      (0, r.jsx)("div", {
                        className: "pr-2",
                        children: (0, r.jsx)("ul", {
                          className:
                            "grid gap-2 max-h-[150px] w-[250px] overflow-auto fancy-scroll",
                          children: m.map((e) =>
                            (0, r.jsx)(
                              s.v.Item,
                              {
                                onClick: () => {
                                  f(""), c(b(e.iso2)), o && e && o(e);
                                },
                                children: (0, r.jsxs)("li", {
                                  className:
                                    "flex items-center gap-2 px-2 text-sm cursor-pointer hover:bg-gray-50",
                                  children: [
                                    (0, r.jsx)("div", {
                                      className:
                                        "p-4 overflow-hidden bg-center bg-cover rounded-lg",
                                      style: {
                                        backgroundImage:
                                          "url(https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/".concat(
                                            e.iso2,
                                            ".svg)"
                                          ),
                                      },
                                    }),
                                    (0, r.jsx)("span", { children: e.name }),
                                    " ",
                                    (0, r.jsxs)("span", {
                                      children: ["+", e.dialCode],
                                    }),
                                  ],
                                }),
                              },
                              e.iso2
                            )
                          ),
                        }),
                      }),
                    ],
                  }),
                ],
              });
            },
          })
        );
      }
    },
    5219: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return f;
        },
      });
      var r = n(5893),
        s = n(7066),
        l = n(9879),
        a = n(7294),
        o = n(9422),
        i = n(7853),
        u = n(9279),
        c = n(9828),
        d = n(2276);
      function f(e) {
        let {
            label: t = "Company Website",
            inputName: n = "website",
            placeholder: f = "example.com",
            ...p
          } = e,
          { setFieldError: m } = (0, l.u6)(),
          b = (0, a.useRef)(null),
          [h, x] = (0, a.useState)(!1),
          [g, v] = (0, a.useState)(null),
          [y, j] = (0, a.useState)(null),
          w = async (e) => {
            if (g == e && y) return y;
            if (h) return m(n, ""), "";
            if (!e) return "Required";
            if (
              !/(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}/i.test(
                e
              )
            )
              return "Invalid domain";
            if (g == e) return "";
            try {
              b.current && b.current.cancel("Request canceled"), (0, i.GD)();
              let t = s.Z.CancelToken.source();
              b.current = t;
              let r = (0, i.F3)({ [n]: e });
              x(!0), j(null), m(n, "");
              let { data: l } = await u.f6.post("/check-url", r, {
                crossDomain: !0,
                cancelToken: t.token,
              });
              if ((x(!1), v(e), !0 != l))
                return j(l.replace(".", "")), l.replace(".", "");
              j(null);
            } catch (e) {
              if (!s.Z.isCancel(e))
                return (
                  x(!1),
                  console.log(e),
                  (0, o.Rb)({
                    message:
                      "We were unable to validate your website. Please contact support@sitejabber.com for further assistance.",
                    role: "error",
                  }),
                  x(!1),
                  console.error("An error occurred during url validation:", e),
                  "An error occurred during url validation"
                );
            }
          };
        return (0, r.jsx)(d.Z, {
          inputName: n,
          label: t,
          placeholder: f,
          validate: w,
          disabled: h,
          readOnly: h,
          ...p,
          inputAppend: (0, r.jsx)("div", {
            className:
              "absolute inset-y-0 z-20 flex items-center justify-center text-2xl right-4",
            children:
              h &&
              (0, r.jsx)(c.Z, {
                className: "sj-ico-spinner aspect-square animate-spin",
              }),
          }),
        });
      }
    },
  },
]);
