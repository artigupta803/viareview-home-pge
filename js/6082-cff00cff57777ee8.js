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
      (e._sentryDebugIds[t] = "9ebc9bdb-5bb8-490f-afe2-d752b66b1562"),
      (e._sentryDebugIdIdentifier =
        "sentry-dbid-9ebc9bdb-5bb8-490f-afe2-d752b66b1562"));
  } catch (e) {}
})();
("use strict");
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [6082],
  {
    6082: function (e, t, s) {
      s.d(t, {
        Z: function () {
          return L;
        },
      });
      var r = s(5893),
        l = s(512),
        a = s(4281),
        i = s(1921),
        n = s(6584),
        o = s(8798),
        c = s(7e3),
        d = s(7232),
        x = s(9279);
      function u() {
        return (0, c.a)({
          queryKey: ["footer"],
          queryFn: () => m(),
          staleTime: 24e4,
          cacheTime: 3e5,
          onError: (e) => {
            console.error("An error occurred during fetching footer data:", e);
          },
        });
      }
      async function m() {
        let e = await x.O$.get("/footer?populate=*");
        return (0, d.Z)(null == e ? void 0 : e.data);
      }
      var f = () => {
          let { data: e } = u();
          return (0, r.jsxs)(a.Z, {
            className:
              "flex flex-col items-center justify-between flex-1 w-full gap-10 pt-10 pb-16 mt-16 border-0 border-t border-solid lg:mt-24 border-t-first-colors-sub border-opacity-20 lg:flex-row lg:py-6",
            children: [
              (0, r.jsxs)("div", {
                className: "flex gap-10 lg:order-2 lg:px-8",
                children: [
                  (0, r.jsx)(i.Z, {
                    href: "/terms",
                    className:
                      "text-[14px] font-medium leading-4 text-first-colors-sub hover:text-blue lg:text-xs",
                    children: "Terms of Service",
                  }),
                  (0, r.jsx)(i.Z, {
                    href: "/privacy",
                    className:
                      "text-[14px] font-medium leading-4 text-first-colors-sub hover:text-blue lg:text-xs",
                    children: "Privacy Policy",
                  }),
                ],
              }),
              (0, r.jsxs)(n.Z, {
                className:
                  "m-0 text-[14px] font-medium leading-4 text-first-colors-main lg:order-1 lg:px-8 lg:text-xs whitespace-pre-wrap",
                children: [
                  "\xa9 ",
                  new Date().getFullYear(),
                  " GGL Projects, Inc.",
                ],
              }),
            ],
          });
        },
        h = s(9828),
        b = s(5157),
        g = s(5594),
        p = () => {
          let { data: e } = u();
          return (0, r.jsxs)(a.Z, {
            className:
              "box-border flex flex-col w-full gap-10 md:justify-evenly lg:flex-row lg:gap-8 xl:justify-between",
            children: [
              (0, r.jsx)(i.Z, {
                href: (0, o.a4)(),
                "aria-label": "go to home",
                children: (0, r.jsx)(b.Z, {
                  src: "/biz/branding/sj-logo.svg",
                  alt: "site logo",
                  "aria-hidden": "true",
                  className: "max-w-[160px]",
                }),
              }),
              (0, r.jsxs)("div", {
                className:
                  "flex max-w-[455px] flex-1 flex-col flex-wrap justify-between gap-14  lg:flex-row",
                children: [
                  (0, r.jsxs)("div", {
                    className:
                      "flex max-w-[268px] flex-1 flex-col justify-between gap-6",
                    children: [
                      (0, r.jsx)(g.Z, {
                        el: "h2",
                        className:
                          "m-0 text-left text-[18px] font-medium leading-6 lg:font-medium",
                        children: "Discover",
                      }),
                      (0, r.jsxs)("div", {
                        className:
                          "flex flex-row justify-between flex-1 text-4",
                        children: [
                          (0, r.jsxs)("div", {
                            className: "flex flex-col gap-5",
                            children: [
                              (0, r.jsx)(i.Z, {
                                href: "/partners",
                                className:
                                  "text-base font-medium leading-5 text-first-colors-sub hover:text-blue lg:text-[14px]",
                                children: "Partners",
                              }),
                              (0, r.jsx)(i.Z, {
                                href: "/integrations",
                                className:
                                  "text-base font-medium leading-5 text-first-colors-sub hover:text-blue lg:text-[14px]",
                                children: "Integrations",
                              }),
                              (0, r.jsx)(i.Z, {
                                href: "/widgets",
                                className:
                                  "text-base font-medium leading-5 text-first-colors-sub hover:text-blue lg:text-[14px]",
                                children: "Widgets",
                              }),
                              (0, r.jsx)(i.Z, {
                                href: "/resources",
                                className:
                                  "text-base font-medium leading-5 text-first-colors-sub hover:text-blue lg:text-[14px]",
                                children: "Resources",
                              }),
                            ],
                          }),
                          (0, r.jsxs)("div", {
                            className: "flex flex-col gap-5",
                            children: [
                              (0, r.jsx)(i.Z, {
                                href: "/press",
                                className:
                                  "text-base font-medium leading-5 text-first-colors-sub hover:text-blue lg:text-[14px]",
                                children: "Press",
                              }),
                              (0, r.jsx)(i.Z, {
                                href: "/culture-careers",
                                className:
                                  "text-base font-medium leading-5 text-first-colors-sub hover:text-blue lg:text-[14px]",
                                children: "Culture & Careers",
                              }),
                              (0, r.jsx)(i.Z, {
                                href: "/contact",
                                className:
                                  "text-base font-medium leading-5 text-first-colors-sub hover:text-blue lg:text-[14px]",
                                children: "Support",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, r.jsxs)("div", {
                    className: "flex flex-col gap-6",
                    children: [
                      (0, r.jsx)(g.Z, {
                        el: "h2",
                        className:
                          "m-0 text-left text-[18px] font-medium leading-6 lg:font-medium",
                        children: "Follow us",
                      }),
                      (0, r.jsxs)("div", {
                        className: "flex flex-col items-start gap-4",
                        children: [
                          (0, r.jsxs)(i.Z, {
                            target: "_blank",
                            href: "https://www.linkedin.com/company/sitejabber",
                            className:
                              "flex items-center gap-2 text-[14px] font-medium leading-[21px] text-first-colors-sub hover:text-blue",
                            children: [
                              (0, r.jsx)(h.Z, {
                                className: "text-base sj-ico-linkedin",
                              }),
                              "Linkedin",
                            ],
                          }),
                          (0, r.jsxs)(i.Z, {
                            target: "_blank",
                            href: "https://x.com/sitejabber",
                            className:
                              "flex items-center gap-2 text-[14px] font-medium leading-[21px] text-first-colors-sub hover:text-blue",
                            children: [
                              (0, r.jsx)(h.Z, {
                                className: "text-base sj-ico-x",
                              }),
                              "X (formerly Twitter)",
                            ],
                          }),
                          (0, r.jsxs)(i.Z, {
                            target: "_blank",
                            href: "https://www.facebook.com/Sitejabber/",
                            className:
                              "flex items-center gap-2 text-[14px] font-medium leading-[21px] text-first-colors-sub hover:text-blue",
                            children: [
                              (0, r.jsx)(h.Z, {
                                className: "text-base sj-ico-facebook",
                              }),
                              "Facebook",
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, r.jsxs)("div", {
                className: "flex flex-col gap-6",
                children: [
                  (0, r.jsx)(b.Z, {
                    alt: "google partners logo",
                    width: "80",
                    height: "34",
                    src: "/biz/g8.svg",
                  }),
                  (0, r.jsxs)("div", {
                    className: "flex flex-row gap-4",
                    children: [
                      (0, r.jsx)(b.Z, {
                        className: "h-auto max-w-full",
                        width: "58",
                        height: "75",
                        alt: "g2 users love us badge",
                        src: "/biz/users-love-us-g2.svg",
                      }),
                      (0, r.jsx)(b.Z, {
                        className: "h-auto max-w-full",
                        width: "58",
                        height: "75",
                        alt: "review management momentum leader badge",
                        src: "/biz/reviewmanagement_momentumleader_leader.svg",
                      }),
                      (0, r.jsx)(b.Z, {
                        className: "h-auto max-w-full",
                        alt: "review management high performer small business badge",
                        width: "58",
                        height: "75",
                        src: "/biz/onlinereputationmanagement_highperformer_small-business_highperformer.svg",
                      }),
                      (0, r.jsx)(b.Z, {
                        className: "h-auto max-w-full",
                        alt: "review management high performer spring badge",
                        width: "58",
                        height: "75",
                        src: "/biz/onlinereputationmanagement_highperformer_spring.svg",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          });
        },
        v = () =>
          (0, r.jsxs)("section", {
            className:
              "flex flex-col pt-32 items-center justify-start gap-10 text-[1.13rem] text-first-colors-main border-t-[#d9d9d9] border-t border-solid",
            children: [(0, r.jsx)(p, {}), (0, r.jsx)(f, {})],
          }),
        j = s(4019),
        w = s(8502),
        Z = s(5152),
        N = s.n(Z),
        y = s(1163),
        k = s(7294),
        _ = s(850),
        F = s(2585),
        z = s(5894);
      function C() {
        return (0, c.a)({
          queryKey: ["header"],
          queryFn: () => E(),
          staleTime: 24e4,
          cacheTime: 3e5,
          onError: (e) => {
            console.error("An error occurred during fetching header data:", e);
          },
        });
      }
      async function E() {
        let e = await x.O$.get("/header?populate=*");
        return (0, d.Z)(null == e ? void 0 : e.data);
      }
      function I() {
        return (0, r.jsxs)("nav", {
          className: "flex flex-row items-start justify-start gap-10 ",
          children: [
            (0, r.jsx)(w.v, {
              as: "div",
              className: "relative z-10 inline-block text-left",
              children: (e) => {
                let { open: t } = e;
                return (0, r.jsxs)(r.Fragment, {
                  children: [
                    (0, r.jsxs)(w.v.Button, {
                      className:
                        "flex items-center gap-2 p-0 text-base font-medium leading-6 bg-transparent border-0 cursor-pointer default-transition text-first-colors-sub hover:text-blue",
                      children: [
                        "How it works",
                        (0, r.jsx)(h.Z, {
                          className: (0, l.Z)(
                            "sj-ico-arrow-down-s-line",
                            t ? "-rotate-180" : ""
                          ),
                        }),
                      ],
                    }),
                    (0, r.jsx)(j.u, {
                      show: t,
                      enter: "transition duration-100 ease-out",
                      enterFrom: "transform scale-95 opacity-0",
                      enterTo: "transform scale-100 opacity-100",
                      leave: "transition duration-75 ease-out",
                      leaveFrom: "transform scale-100 opacity-100",
                      leaveTo: "transform scale-95 opacity-0",
                      children: (0, r.jsxs)(w.v.Items, {
                        as: "div",
                        className:
                          "shadow-lg absolute left-0 z-10 mt-7 grid w-[564px] origin-top-right grid-cols-2 gap-10 rounded-lg border border-solid border-alice-blue bg-white p-10 shadow-[0px_0px_16px_rgba(0,0,0,0.08)] focus:outline-none",
                        children: [
                          (0, r.jsxs)("div", {
                            children: [
                              (0, r.jsx)(n.Z, {
                                className:
                                  "text-2xl font-medium leading-8 text-black",
                                children: "All-inclusive reviews management",
                              }),
                              (0, r.jsx)(w.v.Item, {
                                children: (0, r.jsx)(i.Z, {
                                  href: "/how-it-works",
                                  className:
                                    "inline-block mr-auto text-base font-medium button button-md text-first-colors-sub hover:text-blue",
                                  children: "Explore platform",
                                }),
                              }),
                            ],
                          }),
                          (0, r.jsx)("div", {
                            className: "flex flex-col items-start gap-4",
                            children: [
                              (0, r.jsx)(
                                i.Z,
                                {
                                  className: (0, l.Z)(
                                    "text-base font-medium text-first-colors-sub hover:text-blue"
                                  ),
                                  href: "/review-sourcing",
                                  children: "Review Sourcing",
                                },
                                1
                              ),
                              (0, r.jsx)(
                                i.Z,
                                {
                                  className: (0, l.Z)(
                                    "text-base font-medium text-first-colors-sub hover:text-blue"
                                  ),
                                  href: "/review-monitoring-publishing",
                                  children: "Monitoring & Publishing",
                                },
                                2
                              ),
                              (0, r.jsx)(
                                i.Z,
                                {
                                  className: (0, l.Z)(
                                    "text-base font-medium text-first-colors-sub hover:text-blue"
                                  ),
                                  href: "/analytics",
                                  children: "Analytics",
                                },
                                3
                              ),
                              (0, r.jsx)(
                                i.Z,
                                {
                                  className: (0, l.Z)(
                                    "text-base font-medium text-first-colors-sub hover:text-blue"
                                  ),
                                  href: "/customer-experience",
                                  children: "Customer Experience",
                                },
                                5
                              ),
                              (0, r.jsx)(
                                i.Z,
                                {
                                  className: (0, l.Z)(
                                    "text-base font-medium text-first-colors-sub hover:text-blue"
                                  ),
                                  href: "/product-reviews",
                                  children: "Product Reviews",
                                },
                                4
                              ),
                            ].map((e, t) =>
                              (0, r.jsx)(
                                w.v.Item,
                                {
                                  children: (t) => {
                                    let { active: s } = t;
                                    return e;
                                  },
                                },
                                t
                              )
                            ),
                          }),
                        ],
                      }),
                    }),
                  ],
                });
              },
            }),
            (0, r.jsx)(i.Z, {
              href: "/pricing",
              className:
                "text-base font-medium leading-6 text-first-colors-sub hover:text-blue",
              children: "Plans",
            }),
            (0, r.jsx)(i.Z, {
              href: "/about",
              className:
                "text-base font-medium leading-6 text-first-colors-sub hover:text-blue",
              children: "Why Us",
            }),
          ],
        });
      }
      let P = N()(() => s.e(743).then(s.bind(s, 743)), {
        loadableGenerated: { webpack: () => [743] },
        ssr: !1,
      });
      function T() {
        var e;
        let [t, s] = (0, k.useState)(!1),
          { asPath: l } = (0, y.useRouter)(),
          { data: i } = C();
        return (
          (0, k.useEffect)(
            () => (
              t
                ? document.body.classList.add("overflow-hidden")
                : document.body.classList.remove("overflow-hidden"),
              () => {
                document.body.classList.remove("overflow-hidden");
              }
            ),
            [t]
          ),
          (0, k.useEffect)(() => {
            s(!1);
          }, [l]),
          (0, r.jsxs)(r.Fragment, {
            children: [
              (0, r.jsx)("header", {
                className:
                  "sticky top-0 z-40 w-full border-b border-solid border-b-[#d9d9d9] bg-white py-3 min-h-[80px] flex flex-col justify-center items-stretch",
                children: (0, r.jsx)(a.Z, {
                  className: "w-full",
                  children: (0, r.jsxs)("div", {
                    className: "flex justify-between w-full",
                    children: [
                      (0, r.jsxs)("div", {
                        className: "flex items-center lg:gap-10",
                        children: [
                          (0, r.jsx)(F.Z, {
                            src:
                              (null == i
                                ? void 0
                                : null === (e = i.logo) || void 0 === e
                                ? void 0
                                : e.url) || "/biz/branding/logo.svg",
                            height: 45,
                          }),
                          (0, r.jsx)("div", {
                            className: "hidden lg:block",
                            children: (0, r.jsx)(I, {}),
                          }),
                        ],
                      }),
                      (0, r.jsxs)("div", {
                        className: "flex items-center gap-2 lg:hidden",
                        children: [
                          (0, r.jsx)(P, {
                            fallback: (0, r.jsx)(_.Z, {
                              href: "".concat((0, o.lW)(), "/login"),
                              variant: "primary",
                              title: "Go to login page",
                              className:
                                "flex p-2 leading-6 border aspect-square rounded-xl",
                              children: (0, r.jsx)(h.Z, {
                                className: "text-2xl sj-ico-login",
                              }),
                            }),
                            children: (0, r.jsx)(_.Z, {
                              href: "".concat((0, o.lW)()),
                              variant: "primary",
                              title: "Go to login page",
                              className:
                                "flex p-2 leading-6 border aspect-square rounded-xl",
                              children: (0, r.jsx)(h.Z, {
                                className: "text-2xl sj-ico-login",
                              }),
                            }),
                          }),
                          (0, r.jsx)(_.Z, {
                            title: "Open mobile menu",
                            className:
                              "flex aspect-square rounded-xl border-[#edeff2] bg-slategray-10 p-2 leading-6",
                            onClick: () => {
                              s(!t);
                            },
                            children: (0, r.jsx)(h.Z, {
                              className:
                                "text-2xl sj-ico-menu text-first-colors-main",
                            }),
                          }),
                        ],
                      }),
                      (0, r.jsxs)("div", {
                        className: "items-center hidden gap-3 lg:flex",
                        children: [
                          (0, r.jsx)(_.Z, {
                            href: "/contact",
                            className:
                              "flex gap-2 border-transparent px-6 py-2.5 text-base leading-6",
                            children: "Contact",
                          }),
                          (0, r.jsx)(P, {
                            fallback: (0, r.jsxs)(r.Fragment, {
                              children: [
                                (0, r.jsx)(_.Z, {
                                  href: "".concat((0, o.lW)(), "/login"),
                                  variant: "primary",
                                  className:
                                    "flex gap-2 px-6 py-2.5 text-base leading-6",
                                  children: "Log in",
                                }),
                                (0, r.jsx)(_.Z, {
                                  href: "".concat((0, o.lW)(), "/register"),
                                  variant: "primary",
                                  className:
                                    "flex gap-2 px-6 py-2.5 text-base leading-6",
                                  children: "Claim your free profile",
                                }),
                              ],
                            }),
                            children: (0, r.jsx)(_.Z, {
                              href: "".concat((0, o.lW)()),
                              variant: "primary",
                              className:
                                "flex gap-2 px-6 py-2.5 text-base leading-6",
                              children: "Return to Jabio",
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              }),
              (0, r.jsx)(W, {
                show: t,
                path: l,
                onClose: () => {
                  s(!1);
                },
              }),
            ],
          })
        );
      }
      function W(e) {
        var t;
        let { show: s, path: a, onClose: n } = e,
          { data: c } = C();
        return (0, r.jsxs)(j.u, {
          show: s,
          className: "fixed inset-0 z-50",
          children: [
            (0, r.jsx)(j.u.Child, {
              enter: "transition-opacity ease-linear duration-300",
              enterFrom: "opacity-0",
              enterTo: "opacity-100",
              leave: "transition-opacity ease-linear duration-300",
              leaveFrom: "opacity-100",
              leaveTo: "opacity-0",
              className: "absolute inset-0 z-10 bg-coverblue opacity-80",
            }),
            (0, r.jsxs)(j.u.Child, {
              enter: "transition ease-in-out duration-300 transform",
              enterFrom: "-translate-x-full",
              enterTo: "translate-x-0",
              leave: "transition ease-in-out duration-300 transform",
              leaveFrom: "translate-x-0",
              leaveTo: "-translate-x-full",
              className:
                "absolute inset-0 z-20 flex max-w-[300px] flex-col gap-10 bg-white px-4 pb-6 pt-16",
              children: [
                (0, r.jsx)(_.Z, {
                  title: "Close mobile menu",
                  variant: "secondary",
                  color: "inverse",
                  className:
                    " absolute -right-16 top-14 aspect-square rounded-xl bg-white p-2.5",
                  onClick: n,
                  children: (0, r.jsx)(h.Z, {
                    className: "text-base sj-ico-times text-blue",
                  }),
                }),
                (0, r.jsx)(F.Z, {
                  src:
                    (null == c
                      ? void 0
                      : null === (t = c.logo) || void 0 === t
                      ? void 0
                      : t.url) || "/biz/branding/logo.svg",
                }),
                (0, r.jsxs)("div", {
                  className: "flex flex-col flex-1 gap-10 overflow-auto",
                  children: [
                    (0, r.jsxs)("div", {
                      className: "flex flex-col flex-1 gap-10",
                      children: [
                        (0, r.jsx)(w.v, {
                          as: "div",
                          className: "relative z-10 inline-block text-left",
                          children: (e) => {
                            let { open: t } = e;
                            return (0, r.jsxs)(r.Fragment, {
                              children: [
                                (0, r.jsxs)(w.v.Button, {
                                  className: (0, l.Z)(
                                    "default-transition flex w-full cursor-pointer items-center justify-between gap-2 border-0 bg-transparent p-0 text-[18px] font-medium leading-6  hover:text-blue",
                                    t ? "text-blue" : "text-first-colors-sub"
                                  ),
                                  children: [
                                    "How it works",
                                    (0, r.jsx)(h.Z, {
                                      className: (0, l.Z)(
                                        "sj-ico-arrow-down-s-line",
                                        t ? "-rotate-180 text-blue" : ""
                                      ),
                                    }),
                                  ],
                                }),
                                (0, r.jsx)(z.Z, {
                                  show: t,
                                  children: (0, r.jsx)(w.v.Items, {
                                    children: (0, r.jsx)("div", {
                                      className:
                                        "flex flex-col gap-4 pt-5 pl-4 ",
                                      children: [
                                        (0, r.jsx)(
                                          i.Z,
                                          {
                                            className: (0, l.Z)(
                                              "text-base leading-6 font-medium text-first-colors-sub hover:text-blue border-b border-first-colors-sub/15 pb-4",
                                              "/how-it-works" == a
                                                ? "pointer-events-none opacity-50"
                                                : ""
                                            ),
                                            href: "/how-it-works",
                                            children: "Explore platform",
                                          },
                                          1
                                        ),
                                        (0, r.jsx)(
                                          i.Z,
                                          {
                                            className: (0, l.Z)(
                                              "text-base leading-6 font-medium text-first-colors-sub hover:text-blue",
                                              "/review-sourcing" == a
                                                ? "pointer-events-none opacity-50"
                                                : ""
                                            ),
                                            href: "/review-sourcing",
                                            children: "Review Sourcing",
                                          },
                                          1
                                        ),
                                        (0, r.jsx)(
                                          i.Z,
                                          {
                                            className: (0, l.Z)(
                                              "text-base leading-6 font-medium text-first-colors-sub hover:text-blue",
                                              "/review-monitoring-publishing" ==
                                                a
                                                ? "pointer-events-none opacity-50"
                                                : ""
                                            ),
                                            href: "/review-monitoring-publishing",
                                            children: "Monitoring & Publishing",
                                          },
                                          2
                                        ),
                                        (0, r.jsx)(
                                          i.Z,
                                          {
                                            className: (0, l.Z)(
                                              "text-base leading-6 font-medium text-first-colors-sub hover:text-blue",
                                              "/analytics" == a
                                                ? "pointer-events-none opacity-50"
                                                : ""
                                            ),
                                            href: "/analytics",
                                            children: "Analytics",
                                          },
                                          3
                                        ),
                                        (0, r.jsx)(
                                          i.Z,
                                          {
                                            className: (0, l.Z)(
                                              "text-base leading-6 font-medium text-first-colors-sub hover:text-blue",
                                              "/customer-experience" == a
                                                ? "pointer-events-none opacity-50"
                                                : ""
                                            ),
                                            href: "/customer-experience",
                                            children: "Customer Experience",
                                          },
                                          5
                                        ),
                                        (0, r.jsx)(
                                          i.Z,
                                          {
                                            className: (0, l.Z)(
                                              "text-base leading-6 font-medium text-first-colors-sub hover:text-blue",
                                              "/product-reviews" == a
                                                ? "pointer-events-none opacity-50"
                                                : ""
                                            ),
                                            href: "/product-reviews",
                                            children: "Product Reviews",
                                          },
                                          4
                                        ),
                                      ].map((e, t) =>
                                        (0, r.jsx)(w.v.Item, { children: e }, t)
                                      ),
                                    }),
                                  }),
                                }),
                              ],
                            });
                          },
                        }),
                        (0, r.jsx)(i.Z, {
                          href: "/pricing",
                          className: (0, l.Z)(
                            "text-[18px] font-medium leading-6 text-first-colors-sub hover:text-blue",
                            "/pricing" == a
                              ? "pointer-events-none opacity-50"
                              : ""
                          ),
                          children: "Plans",
                        }),
                        (0, r.jsx)(i.Z, {
                          href: "/about",
                          className: (0, l.Z)(
                            "text-[18px] font-medium leading-6 text-first-colors-sub hover:text-blue",
                            "/about" == a
                              ? "pointer-events-none opacity-50"
                              : ""
                          ),
                          disabled: !0,
                          ...("/about" == a ? "disabled" : ""),
                          children: "Why Us",
                        }),
                      ],
                    }),
                    (0, r.jsxs)("div", {
                      className: "flex flex-col gap-6",
                      children: [
                        (0, r.jsxs)(_.Z, {
                          href: "/contact",
                          className: (0, l.Z)(
                            "flex gap-2 border p-3 text-base font-medium leading-6 text-first-colors-main",
                            "/contact" == a
                              ? "pointer-events-none opacity-50"
                              : ""
                          ),
                          children: [
                            "Contact",
                            " ",
                            (0, r.jsx)(h.Z, {
                              className:
                                "text-2xl sj-ico-sent-fast text-first-colors-sub",
                            }),
                          ],
                        }),
                        (0, r.jsx)(P, {
                          fallback: (0, r.jsxs)(r.Fragment, {
                            children: [
                              (0, r.jsxs)(_.Z, {
                                href: "".concat((0, o.lW)(), "/login"),
                                className: (0, l.Z)(
                                  "flex gap-2 border p-3 text-base font-medium leading-6 text-first-colors-main",
                                  "/login" == a
                                    ? "pointer-events-none opacity-50"
                                    : ""
                                ),
                                children: [
                                  "Log in",
                                  (0, r.jsx)(h.Z, {
                                    className:
                                      "text-2xl sj-ico-login text-first-colors-sub",
                                  }),
                                ],
                              }),
                              (0, r.jsx)(_.Z, {
                                href: "".concat((0, o.lW)(), "/register"),
                                reset: !0,
                                className: (0, l.Z)(
                                  "border border-solid border-slategray-15 bg-brandeis-blue-01 p-3 text-base font-medium leading-6 text-first-colors-main",
                                  "/register" == a
                                    ? "pointer-events-none opacity-50"
                                    : ""
                                ),
                                children: "Claim your free profile",
                              }),
                            ],
                          }),
                          children: (0, r.jsx)(_.Z, {
                            href: "".concat((0, o.lW)()),
                            className: (0, l.Z)(
                              "flex gap-2 border p-3 text-base font-medium leading-6 text-first-colors-main"
                            ),
                            children: "Return to Jabio",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }
      function L(e) {
        let { children: t, className: s } = e;
        return (0, r.jsxs)(r.Fragment, {
          children: [
            (0, r.jsx)(T, {}),
            (0, r.jsx)("main", { className: (0, l.Z)(s), children: t }),
            (0, r.jsx)(v, {}),
          ],
        });
      }
    },
    2585: function (e, t, s) {
      s.d(t, {
        Z: function () {
          return o;
        },
      });
      var r = s(5893),
        l = s(512);
      s(7294);
      var a = s(5157),
        i = s(1921),
        n = s(8798);
      function o(e) {
        let { src: t, size: s = 140, height: o = null } = e,
          c = "max-w-[100px] lg:max-w-none";
        return (
          140 === s && (c = "max-w-[140px]"),
          (0, r.jsx)(i.Z, {
            href: "".concat((0, n.a4)(), "/business"),
            "aria-label": "go to home",
            children: (0, r.jsx)(a.Z, {
              src: t || "/biz/branding/logo.svg",
              alt: "site logo",
              "aria-hidden": "true",
              loading: "eager",
              className: (0, l.Z)("h-auto", c, { "max-h-[45px]": 45 == o }),
            }),
          })
        );
      }
    },
    5894: function (e, t, s) {
      s.d(t, {
        Z: function () {
          return n;
        },
      });
      var r = s(5893),
        l = s(4019),
        a = s(512),
        i = s(7294);
      function n(e) {
        let {
            show: t,
            duration: s = "normal",
            children: n,
            className: o,
            handleAfterLeave: c,
            handleAfterEnter: d,
          } = e,
          x = (0, i.useRef)(null);
        (0, i.useEffect)(() => {
          t &&
            x &&
            x.current &&
            (x.current.style.height = x.current.scrollHeight + "px");
        }, []);
        let u = {
          normal: { enter: "duration-300", leave: "duration-300" },
          testimonial: { enter: "duration-200", leave: "duration-100" },
        };
        return (0, r.jsx)(l.u, {
          show: t,
          ref: x,
          className: (0, a.Z)("overflow-hidden", o),
          enter: (0, a.Z)("transition-all origin-bottom", u[s].enter),
          enterFrom: "h-0",
          beforeEnter: () => {
            x.current.style.height = x.current.scrollHeight + "px";
          },
          leave: (0, a.Z)("transition-all origin-bottom", u[s].leave),
          beforeLeave: () => {
            x.current.style.height = 0;
          },
          afterEnter: () => {
            d && d();
          },
          afterLeave: () => {
            c && c();
          },
          children: n,
        });
      }
    },
    5594: function (e, t, s) {
      s.d(t, {
        Z: function () {
          return a;
        },
      });
      var r = s(5893),
        l = s(512);
      function a(e) {
        let { el: t = "h1", className: s, children: a, reset: i, ...n } = e;
        return (0, r.jsx)(t, {
          className: (0, l.Z)(!i && "h-title", t, s),
          ...n,
          children: a,
        });
      }
    },
    7232: function (e, t) {
      function s(e) {
        return e.attributes ? { id: e.id, ...e.attributes } : e;
      }
      function r(e) {
        if ("object" != typeof e) return e;
        let t = {};
        return (
          Object.keys(e).forEach((l) => {
            var a, i, n, o, c, d, x;
            if (
              "object" == typeof e[l] &&
              e[l] &&
              (null === (i = e[l]) || void 0 === i
                ? void 0
                : null === (a = i.data) || void 0 === a
                ? void 0
                : a.length) === 0
            ) {
              t[l] = [];
              return;
            }
            if (
              "object" == typeof e[l] &&
              e[l] &&
              (null === (o = e[l]) || void 0 === o
                ? void 0
                : null === (n = o.data) || void 0 === n
                ? void 0
                : n.length)
            ) {
              t[l] = e[l].data.map((e) => r(s(e)));
              return;
            }
            if (
              "object" == typeof e[l] &&
              (null === (c = e[l]) || void 0 === c ? void 0 : c.data) === null
            ) {
              t[l] = null;
              return;
            }
            if (
              e[l] &&
              (null === (x = e[l]) || void 0 === x
                ? void 0
                : null === (d = x.data) || void 0 === d
                ? void 0
                : d.attributes)
            ) {
              t[l] = r(s(e[l].data));
              return;
            }
            t[l] = e[l];
          }),
          t
        );
      }
      t.Z = function (e) {
        var t, l;
        return (null == e ? void 0 : e.data)
          ? (null === (t = e.data) || void 0 === t ? void 0 : t.length)
            ? e.data.map((e) => r(s(e)))
            : (null === (l = e.data) || void 0 === l ? void 0 : l.attributes)
            ? r(s(e.data))
            : e
          : e;
      };
    },
  },
]);
