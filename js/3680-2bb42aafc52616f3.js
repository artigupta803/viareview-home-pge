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
      (e._sentryDebugIds[t] = "da231b16-f4af-4410-9164-692840e7a784"),
      (e._sentryDebugIdIdentifier =
        "sentry-dbid-da231b16-f4af-4410-9164-692840e7a784"));
  } catch (e) {}
})();
("use strict");
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [3680],
  {
    5977: function (e, t, i) {
      i.d(t, {
        Z: function () {
          return r;
        },
      });
      var s = i(5893),
        o = i(9008),
        a = i.n(o),
        n = {
          "/": {
            metaTitle: "Review Management Software | Jabio by Sitejabber",
            metaDescription:
              "Jabio is the leading AI-enabled reviews platform to collect, manage, and leverage customer reviews for your business & products. Boost your reputation, build loyalty, increase sales, & grow your business.",
          },
          plans: {
            metaTitle: "Jabio Pricing | Find the Perfect Jabio Plan & Package",
            metaDescription:
              "Get the right reviews management plan for your business with Jabio. Plans and pricing tailored to your needs, from basic to high-volume environments. Get started today.",
          },
          contact: {
            metaTitle: "Contact Us | Jabio",
            metaDescription:
              "Need answers about Jabio? Contact us for help with your business reviews, review management, and more. Start a conversation with Jabio today.",
          },
          login: {
            metaTitle: "Log In | Jabio",
            metaDescription:
              "Welcome back to Jabio! Log in to access your dashboard and dive into your powerful review management tools. Let&apos;s get things done.",
          },
          register: {
            metaTitle: "Sign Up for a Free Business Account | Jabio",
            metaDescription:
              "It&apos;s free to register your business on Jabio! Begin collecting, responding to, and distributing customer reviews today.",
          },
          "how-it-works": {
            metaTitle: "Jabio Features & Benefits | How It Works",
            metaDescription:
              "Boost your online presence with Jabio&apos;s powerful reviews management software. Get more reviews, monitor and publish on multiple platforms, showcase product ratings, gain valuable insights, &amp; improve customer experience.",
          },
          "review-sourcing": {
            metaTitle: "Effortlessly Collect More Reviews | Jabio",
            metaDescription:
              "Engage your buyers with the right channels, timing, and messaging to capture more reviews at industry-leading rates. Our review sourcing tools include online checkout surveys, automated emails, SMS requests, and much more.",
          },
          "review-monitoring-publishing": {
            metaTitle: "Powerful Review Monitoring & Publishing | Jabio",
            metaDescription:
              "With Jabio&apos;s automated review monitoring &amp; publishing tools, stay on top of customer feedback, resolve negative reviews, &amp; distribute reviews to tons of sites and platforms.",
          },
          "product-reviews": {
            metaTitle: "Boost Sales with Product Reviews | Jabio",
            metaDescription:
              "Leverage Jabio&apos;s complete toolset for sourcing and showcasing authentic product reviews to increase sales. Collect reviews with customizable templates, showcase them on your website, ads, social media.",
          },
          analytics: {
            metaTitle: "Customer Reviews Insights & Analytics | Jabio",
            metaDescription:
              "Actionable insights and competitive intelligence with Jabio. Analyze customer reviews, track keywords, topics, and geographics for smarter marketing and higher revenues.",
          },
          "customer-experience": {
            metaTitle: "Improve Your Customer Experience | Jabio",
            metaDescription:
              "Get insights into customer sentiment and improve connections with your buyers. Inform business growth and CX management strategy with key metrics like NPS.",
          },
          "why-us": {
            metaTitle: "Why Choose Jabio? | Trusted Online Reviews",
            metaDescription:
              "Learn about our customer-centric approach, team-driven culture, and relentless focus on innovation. Discover our mission-driven principles and commitment to your success.",
          },
          "solutions-for-marketing": {
            metaTitle: "Boost Your Marketing with Reviews | Jabio",
            metaDescription:
              "Turn customer reviews into a marketing powerhouse with Jabio. Here&apos;s how to boost your ROI, stand out in the marketplace, and create compelling content using reviews.",
          },
          "solutions-for-sales": {
            metaTitle:
              "Close More Sales, Increase Conversions & Revenue | Jabio",
            metaDescription:
              "Positive reviews drive confident purchasing decisions. Attract more prospects, eliminate sales obstacles, and crush your sales targets with Jabio.",
          },
          "solutions-for-every-role": {
            metaTitle: "Reviews Management Solutions for Business | Jabio",
            metaDescription:
              "Jabio&apos;s reviews platform strengthens every pillar of your business: from product and customer service, to strategeic growth and finance. Here&apos;s how.",
          },
          partners: {
            metaTitle: "Partnership Opportunities | Jabio",
            metaDescription:
              "Join forces with Jabio and unlock a world of partnership incentives, personalized strategies, and co-marketing opportunities.",
          },
          integrations: {
            metaTitle: "Simplify Review Management | Jabio Integrations",
            metaDescription:
              "Connect Jabio with your ecommerce, marketing, and customer support platforms for seamless functionality. Sign up or log in to your Jabio account now.",
          },
          widgets: {
            metaTitle: "Show Off Reviews and Boost Conversions | Jabio Widgets",
            metaDescription:
              "Customizable widgets from Jabio help you increase buyer confidence and collect more reviews. Optimize for any screen. Install in a flash.",
          },
          resources: {
            metaTitle:
              "Expert Tips for Reviews Management | Sitejabber Resources",
            metaDescription:
              "Stay informed with our guides to reviews, review management, marketing, ecommerce, and more. Expert tips to optimize your online presence & reputation.",
          },
          "culture-careers": {
            metaTitle: "Join Our Dynamic Team | Sitejabber Culture & Careers",
            metaDescription:
              "Sitejabber is a diverse and inclusive workplace where every voice matters. Join our team and enjoy competitive pay, unlimited PTO, generous benefits, and more.",
          },
          "case-studies": {
            metaTitle: "Jabio Case Studies | Real Business Success Stories",
            metaDescription:
              "Learn from real businesses that have leveraged Jabio to collect more reviews, drive growth, enhance online reputation, and boost sales.",
          },
          press: { metaTitle: "Press | Jabio" },
          privacy: { metaTitle: "Privacy Policy | Sitejabber" },
          terms: { metaTitle: "Terms of Service | Sitejabber" },
        };
      function r(e) {
        let { slug: t = null } = e,
          i = null,
          o = null;
        return (
          n.hasOwnProperty(t) &&
            ((i = n[t].metaTitle), (o = n[t].metaDescription)),
          (0, s.jsxs)(a(), {
            children: [
              i && (0, s.jsx)("title", { children: i }),
              o &&
                (0, s.jsx)("meta", { name: "description", content: o }, "desc"),
            ],
          })
        );
      }
    },
    8625: function (e, t, i) {
      i.d(t, {
        Z: function () {
          return n;
        },
      });
      var s = i(9879),
        o = i(4651),
        a = i(7294);
      function n(e) {
        let {
            children: t,
            formName: i = "biz-demo-request-form",
            isFormSubmitted: n = !1,
          } = e,
          { values: r } = (0, s.u6)(),
          l = (0, a.useRef)({}),
          c = (0, a.useRef)({}),
          m = (0, a.useRef)(!1);
        return (
          (0, a.useEffect)(
            () => (
              (l.current = r),
              (c.current = () => {
                if (Object.values(l.current).join("").length > 0) {
                  var e;
                  o.ZP.capture(i + "-abandoned", { form_values: l.current }),
                    (null === (e = window) || void 0 === e ? void 0 : e.gtag) &&
                      window.gtag("event", i + "-abandoned", {
                        send_to: "G-P3BSQGTNRR",
                        event_category: "Form Actions",
                        event_label: "Form abandoned",
                        ...l.current,
                      });
                }
              }),
              window.addEventListener("beforeunload", c.current, !1),
              () => {
                if (
                  (window.removeEventListener("beforeunload", c.current),
                  !m.current && Object.values(l.current).join("").length > 0)
                ) {
                  var e;
                  o.ZP.capture(i + "-abandoned", { form_values: l.current }),
                    (null === (e = window) || void 0 === e ? void 0 : e.gtag) &&
                      window.gtag("event", i + "-abandoned", {
                        send_to: "G-P3BSQGTNRR",
                        event_category: "Form Actions",
                        event_label: "Form abandoned",
                        ...l.current,
                      });
                }
              }
            ),
            []
          ),
          (0, a.useEffect)(() => {
            if (n) {
              var e;
              (m.current = !0),
                (l.current = {}),
                window.removeEventListener("beforeunload", c.current),
                o.ZP.capture(i + "-submitted", { form_values: l.current }),
                (null === (e = window) || void 0 === e ? void 0 : e.gtag) &&
                  window.gtag("event", i + "-submitted", {
                    send_to: "G-P3BSQGTNRR",
                    event_category: "Form Actions",
                    event_label: "Form submitted",
                  });
            }
          }, [n]),
          (0, a.useEffect)(() => {
            let e = Object.values(r).join("").length > 0,
              t = { ...r };
            delete t.password,
              delete t.verification_country,
              delete t.agree,
              e && (l.current = t);
          }, [r]),
          t
        );
      }
    },
    8042: function (e, t, i) {
      i.d(t, {
        Z: function () {
          return k;
        },
      });
      var s = i(5893),
        o = i(4019),
        a = i(7583),
        n = i(7294),
        r = i(8378),
        l = i(512),
        c = i(6584),
        m = i(5594),
        u = i(9879),
        d = i(4651),
        p = i(9422),
        g = i(850),
        v = i(7853),
        b = i(2276),
        h = i(8592),
        f = i(5219),
        w = i(8798),
        x = i(9279),
        y = i(8625),
        j = i(6310);
      let D = j.Ry().shape({
        name: j
          .Z_()
          .required("Required")
          .matches(/^[a-zA-Z\s\-]+$/i, {
            message: "First and last name may contain only letters and dashes",
          })
          .matches(/^[a-zA-Z-]+\s[a-zA-Z-\s]+$/i, {
            message: "Please enter a first and last name",
          })
          .matches(/^[a-zA-Z-]+\s[a-zA-Z-\s]+$/i, {
            message: "Please enter a first and last name",
          }),
        email: j.Z_().email("Email must be a valid email").required("Required"),
        company: j.Z_().required("Required"),
        website: j
          .Z_()
          .required("Required")
          .matches(
            /(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}/i,
            { message: "Invalid domain" }
          ),
        phone: j.Z_().required("Required"),
      });
      var J = function (e) {
          var t;
          let { onClose: i, onSuccess: o } = e;
          (null === (t = window) || void 0 === t ? void 0 : t.gtag) &&
            gtag("event", "conversion", {
              send_to: "AW-1039159873/oiVlCMnHw50BEMGkwe8D",
            });
          let [a, r] = (0, n.useState)(!1),
            [l, c] = (0, n.useState)(!1);
          return (
            (0, n.useEffect)(
              () => (
                d.ZP.capture("demo-opened"),
                () => {
                  d.ZP.capture("demo-closed", { property: "value" });
                }
              ),
              []
            ),
            (0, s.jsx)("div", {
              className: "flex flex-col gap-8",
              children: (0, s.jsx)(u.J9, {
                validateOnBlur: !0,
                validateOnChange: !1,
                initialValues: {
                  name: "",
                  email: "",
                  company: "",
                  website: "",
                  phone: "",
                },
                validationSchema: D,
                onSubmit: (e) => {
                  (0, v.GD)(), r(!0);
                  let t = (0, v.F3)(e);
                  x.kR
                    .post(w.d_, t)
                    .then(function (e) {
                      var t, i;
                      (null == e
                        ? void 0
                        : null === (t = e.data) || void 0 === t
                        ? void 0
                        : t.status) === "ERROR"
                        ? (0, p.Rb)({
                            message:
                              null == e
                                ? void 0
                                : null === (i = e.data) || void 0 === i
                                ? void 0
                                : i.message,
                            role: "error",
                          })
                        : (c(!0),
                          setTimeout(() => {
                            o();
                          }, 100)),
                        r(!1);
                    })
                    .catch(function (e) {
                      (0, p.Rb)({
                        message:
                          "Something went wrong. Please try again later.",
                        role: "error",
                      }),
                        r(!1),
                        console.error(
                          "An error occurred during form submission:",
                          e
                        );
                    });
                },
                children: (e) => {
                  let { values: t, setFieldValue: o } = e;
                  return (0, s.jsx)(y.Z, {
                    formName: "biz-demo-request-form",
                    isFormSubmitted: l,
                    children: (0, s.jsxs)(u.l0, {
                      id: "demo-request-form",
                      className: "flex flex-col gap-7 md:max-w-[504px]",
                      children: [
                        (0, s.jsxs)("div", {
                          className: "flex flex-col gap-4",
                          children: [
                            (0, s.jsx)(b.Z, {
                              inputName: "name",
                              children: "Your Name",
                            }),
                            (0, s.jsx)(b.Z, {
                              inputName: "company",
                              children: "Company Name",
                            }),
                            (0, s.jsx)(f.Z, {}),
                            (0, s.jsx)(b.Z, {
                              inputName: "email",
                              children: "Work Email",
                            }),
                            (0, s.jsx)(h.Z, {
                              inputClass: "md:!text-sm md:!pl-12 md:!pr-4",
                              buttonClass: "md:!pl-1",
                              containerClass: "md:!rounded-lg",
                              value: t.phone,
                              onChange: (e) => o("phone", e),
                            }),
                          ],
                        }),
                        (0, s.jsxs)("div", {
                          className: "grid grid-cols-2 gap-6",
                          children: [
                            (0, s.jsx)(g.Z, {
                              type: "cancel",
                              onClick: i,
                              variant: "gray",
                              children: "Cancel",
                            }),
                            (0, s.jsx)(g.Z, {
                              loading: a,
                              type: "submit",
                              variant: "primary",
                              children: "Submit",
                            }),
                          ],
                        }),
                      ],
                    }),
                  });
                },
              }),
            })
          );
        },
        S = function (e) {
          let { onClose: t, onSuccess: i } = e;
          return (0, s.jsxs)("div", {
            className:
              "bg-[url(/business/biz/components/request-demo/request-demo-header-icons.svg),_url(/business/biz/components/request-demo/request-demo-header-bg.webp)] bg-[size:auto_250px,_calc(100%-1rem)_75px] bg-[position:center_top_-40px,_center_top_0.25rem] bg-no-repeat px-4 lg:pt-[152px] pt-[140px] md:px-6",
            children: [
              (0, s.jsx)(m.Z, {
                el: "h2",
                className: (0, l.Z)(
                  "m-0 mb-4 text-left text-2xl font-medium leading-6 lg:text-2xl"
                ),
                children: "See Jabio in action",
              }),
              (0, s.jsx)(c.Z, {
                className: (0, l.Z)(
                  "text-left text-[14px] font-medium leading-[22px] text-first-colors-sub lg:text-base lg:leading-6"
                ),
                children:
                  "Uncover how customer reviews can increase trust and sales. Get a live walkthrough, customized to your needs.",
              }),
              (0, s.jsx)("hr", { className: "my-6 m- bg-sub-stroke-15" }),
              (0, s.jsx)(J, { onSuccess: i, onClose: t }),
            ],
          });
        },
        Z = i(9828),
        T = i(5157),
        C = i(3830),
        R = function (e) {
          let { onClose: t } = e;
          return (0, s.jsxs)("div", {
            className:
              "flex flex-col items-center gap-6 px-4 pt-8 md:pb-5 relative",
            children: [
              (0, s.jsx)(g.Z, {
                title: "Close dialog",
                variant: "gray",
                className:
                  "absolute right-4 top-4 aspect-square  bg-white p-2.5",
                onClick: t,
                children: (0, s.jsx)(Z.Z, {
                  className: "text-[14px] sj-ico-times ",
                }),
              }),
              (0, s.jsx)(T.Z, {
                className: "h-12 mb-2",
                src: "/biz/components/request-demo/success-mail-icon.svg",
                alt: "envelope icon",
              }),
              (0, s.jsxs)(_, {
                children: [
                  "Thanks. ",
                  (0, s.jsx)("br", {}),
                  "One of our specialists will be in touch ",
                  (0, s.jsx)("br", {}),
                  " – keep an eye on that inbox. \uD83D\uDC40",
                ],
              }),
              (0, s.jsx)(g.Z, {
                href: "/resources",
                children: "Check out the blog",
              }),
            ],
          });
        };
      function _(e) {
        let { children: t } = e;
        return (0, s.jsx)("div", {
          className: (0, l.Z)(
            C.Z.className,
            "max-w-[400px] text-center text-xl font-medium leading-8 text-first-colors-main md:text-2xl"
          ),
          children: t,
        });
      }
      function k(e) {
        let { button: t } = e,
          {
            isShowDemoDialog: i,
            showDemoDialog: l,
            hideDemoDialog: c,
          } = (0, r.Z)(),
          [m, u] = (0, n.useState)("form"),
          d = (0, n.useRef)(null),
          [p, g] = (0, n.useState)(!1),
          v = () => {
            g(!1);
          };
        return (
          (0, n.useEffect)(() => {
            i && g(!0), "success" === m && u("form");
          }, [i]),
          (0, s.jsxs)(s.Fragment, {
            children: [
              t && n.cloneElement(t, { onClick: () => l(!0) }),
              (0, s.jsx)(o.u, {
                as: n.Fragment,
                show: p,
                afterLeave: () => {
                  c();
                },
                children: (0, s.jsxs)(a.V, {
                  initialFocus: d,
                  open: i,
                  onClose: () => {
                    v();
                  },
                  className: "relative z-50",
                  children: [
                    (0, s.jsx)(o.u.Child, {
                      className: "fixed inset-0",
                      "aria-hidden": "true",
                      enter: "ease-out duration-200",
                      enterFrom: "opacity-0",
                      enterTo: "opacity-100",
                      leave: "ease-in duration-200",
                      leaveFrom: "opacity-100 ",
                      leaveTo: "opacity-0 ",
                      children: (0, s.jsx)(a.V.Overlay, {
                        className: "fixed inset-0 bg-coverblue/80",
                      }),
                    }),
                    (0, s.jsx)(o.u.Child, {
                      className:
                        "fixed inset-x-0 bottom-0 sm:bottom-auto sm:top-[10dvh] sm:mb-auto ",
                      enter: "ease-out duration-300",
                      enterFrom: "opacity-0 sm:scale-0 translate-y-full",
                      enterTo: "opacity-100 sm:scale-100 translate-y-0",
                      leave: "ease-in duration-300",
                      leaveFrom: "sm:opacity-100 sm:scale-100 translate-y-0",
                      leaveTo: "sm:opacity-0 sm:scale-0 translate-y-full",
                      children: (0, s.jsxs)(a.V.Panel, {
                        className:
                          "mx w-full bg-white py-10 pt-1 md:w-[500px] md:rounded-b-2xl md:pb-5 relative z-50 m-auto mb-0 flex max-h-[80dvh] flex-col rounded-t-2xl  sm:max-h-[80dvh] sm:max-w-[604px] sm:rounded-2xl",
                        children: [
                          (0, s.jsx)("input", {
                            type: "hidden",
                            name: "none",
                            ref: d,
                          }),
                          (0, s.jsx)("div", {
                            className:
                              "md:fancy-scroll max-h-[calc(100svh-90px)] pb-1 overflow-auto lg:max-h-[calc(100vh-150px)]",
                            children:
                              "success" === m
                                ? (0, s.jsx)(R, { onClose: v })
                                : (0, s.jsx)(S, {
                                    onClose: v,
                                    onSuccess: () => u("success"),
                                  }),
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              }),
            ],
          })
        );
      }
    },
    8378: function (e, t, i) {
      let s = (0, i(4529).Ue)((e) => ({
        isShowDemoDialog: !1,
        showDemoDialog: () => e((e) => ({ isShowDemoDialog: !0 })),
        hideDemoDialog: () => e((e) => ({ isShowDemoDialog: !1 })),
        toggleDemoDialog: () =>
          e((e) => ({ isShowDemoDialog: !e.isShowDemoDialog })),
      }));
      t.Z = s;
    },
  },
]);
