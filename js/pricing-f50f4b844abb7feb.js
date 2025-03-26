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
      l = new e.Error().stack;
    l &&
      ((e._sentryDebugIds = e._sentryDebugIds || {}),
      (e._sentryDebugIds[l] = "de959006-80b6-4a65-9a49-186c204301f9"),
      (e._sentryDebugIdIdentifier =
        "sentry-dbid-de959006-80b6-4a65-9a49-186c204301f9"));
  } catch (e) {}
})(),
  (self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9939],
    {
      4223: function (e, l, t) {
        (window.__NEXT_P = window.__NEXT_P || []).push([
          "/pricing",
          function () {
            return t(6246);
          },
        ]);
      },
      7465: function (e, l, t) {
        "use strict";
        t.d(l, {
          Z: function () {
            return o;
          },
        });
        var s = t(5893),
          n = t(512),
          a = t(4281),
          i = t(9828),
          d = t(5157),
          r = t(6584);
        function o(e) {
          let { logo: l, text: t, author: o } = e;
          return (0, s.jsx)(a.Z, {
            className: "h-full",
            children: (0, s.jsxs)("div", {
              className:
                "flex flex-col items-stretch h-full gap-8 bg-white border border-solid border-1 lg:gap-0 rounded-2xl border-blue shadow-style-a lg:flex-row lg:border-0",
              children: [
                (0, s.jsx)("div", {
                  className: (0, n.Z)(
                    "flex min-h-[168px] w-full shrink-0 items-center justify-center rounded-[16px_16px_40px_40px] lg:min-h-[392px] lg:w-full lg:max-w-[392px] lg:rounded-[16px_48px_48px_16px]",
                    l.bg ? "bg-[" + l.bg + "]" : "bg-slate-400"
                  ),
                  children: (0, s.jsx)(d.Z, {
                    src: l.src,
                    alt: l.alt,
                    width: l.width,
                    height: l.height,
                    "aria-hidden": "true",
                    className: "h-auto max-w-[200px] lg:max-w-[260px]",
                  }),
                }),
                (0, s.jsx)("div", {
                  children: (0, s.jsxs)("div", {
                    className: "flex-1 px-6 py-5 lg:py-10 lg:px-10",
                    children: [
                      (0, s.jsx)(i.Z, {
                        className:
                          "sj-ico-quote mb-6 block text-[64px] text-blue lg:mb-8",
                      }),
                      (0, s.jsx)(r.Z, {
                        className:
                          "m-0 mb-10 text-[18px] font-medium leading-8 text-left text-first-colors-main",
                        reset: !0,
                        children: t,
                      }),
                      (0, s.jsxs)(r.Z, {
                        className:
                          "m-0 text-[18px] leading-none font-medium text-first-colors-sub",
                        reset: !0,
                        children: [
                          (0, s.jsx)("strong", {
                            className:
                              "block mb-2 font-medium text-first-colors-main",
                            children: o.name,
                          }),
                          (0, s.jsx)("span", {
                            className: "text-base leading-4",
                            children: o.title,
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              ],
            }),
          });
        }
      },
      7673: function (e, l, t) {
        "use strict";
        t.d(l, {
          Z: function () {
            return i;
          },
        });
        var s = t(5893),
          n = t(850),
          a = t(8378);
        function i(e) {
          let { children: l, ...t } = e,
            { toggleDemoDialog: i } = (0, a.Z)();
          return (0, s.jsx)(n.Z, { onClick: i, ...t, children: l });
        }
      },
      166: function (e, l, t) {
        "use strict";
        var s = t(5893);
        let n = {
          ecampus: {
            logo: {
              src: "/biz/testimonial/ecampus-university.webp",
              alt: "",
              width: 260,
              height: 98,
              bg: "#0067f41a",
            },
            text: (0, s.jsx)(s.Fragment, {
              children:
                "It was a challenge for us to effectively collect reviews, even after trying multiple services. Using Jabio's tools helped us not only streamline our entire review process, but also allowed us to get feedback from our customers when they are the most engaged.",
            }),
            author: {
              name: "Jacob Strange",
              title: "Digital Marketing Manager",
            },
          },
          fabfitfun: {
            logo: {
              src: "/biz/testimonial/fabfitfun.svg",
              alt: "",
              width: 260,
              height: 82,
              bg: "#0067f41a",
            },
            text: (0, s.jsx)(s.Fragment, {
              children:
                "We saw results literally within the first couple of weeks, and not just the first month and then dropping off, but monthly. We saw a huge increase in the number of reviews we were getting. We saw a big increase in our star rating. It also affects our Google Seller Rating, so when people search FabFitFun in general, they're seeing that we are rated highly across multiple review platforms.",
            }),
            author: { name: "Bailey Dowler", title: "Brand Manager" },
          },
          fabfitfunB: {
            logo: {
              src: "/biz/testimonial/fabfitfun.svg",
              alt: "",
              width: 260,
              height: 82,
              bg: "#0067f41a",
            },
            text: (0, s.jsx)(s.Fragment, {
              children:
                "Jabio’s reporting is super easy, super direct to use. It's really cool to see the progress of your star ratings. It's super helpful for seeing where we need to fine-tune certain processes, and what we are excelling in and can maximize internally.",
            }),
            author: { name: "Bailey Dowler", title: "Brand Manager" },
          },
          rakuten: {
            logo: {
              src: "/biz/testimonial/rakuten@2x.webp",
              alt: "",
              width: 260,
              height: 82,
              bg: "#0067f41a",
            },
            text: (0, s.jsx)(s.Fragment, {
              children:
                "Customer feedback is extremely important to Rakuten, and Jabio empowers us to do this in the most effective way possible.",
            }),
            author: { name: "Vivian Hoang", title: "Senior SEO Manager" },
          },
          tobi: {
            logo: {
              src: "/biz/testimonial/tobi.webp",
              alt: "",
              width: 190,
              height: 80,
              bg: "#0067f41a",
            },
            text: (0, s.jsx)(s.Fragment, {
              children:
                "We’ve tried other solutions. Jabio is simply more innovative when it comes to addressing the needs of business owners. They adapt quickly and launch features based on real issues encountered by our business.",
            }),
            author: { name: "Kenneth Chan", title: "CEO" },
          },
          alibaba: {
            logo: {
              src: "/biz/testimonial/alibaba@2x.webp",
              alt: "",
              width: 240,
              height: 135,
              bg: "#0067f41a",
            },
            text: (0, s.jsx)(s.Fragment, {
              children:
                "Jabio helped us improve our reputation by collecting reviews that enabled us to better understand our customers’ key issues and then improve these to enhance our customer experience. Jabio has been instrumental in improving our reputation across the web.",
            }),
            author: { name: "Vicky Chung", title: "Marketing Manager" },
          },
          herroom: {
            logo: {
              src: "/biz/testimonial/herroom@2x.webp",
              alt: "",
              width: 240,
              height: 135,
              bg: "#0067f41a",
            },
            text: (0, s.jsx)(s.Fragment, {
              children:
                "We consistently strive to offer our customers the best possible buying experience … and wanted this to show through in our customer reviews. We couldn’t be more pleased with the results and the high value of using Sitejabber. We quickly started using Sitejabber on our second website, HisRoom.com, as well.",
            }),
            author: { name: "Randy Cohen", title: "CMO" },
          },
        };
        l.Z = n;
      },
      6246: function (e, l, t) {
        "use strict";
        t.r(l),
          t.d(l, {
            default: function () {
              return G;
            },
          });
        var s = t(5893),
          n = t(7294),
          a = t(4281),
          i = t(9828),
          d = t(5157),
          r = t(6082),
          o = t(5977),
          c = t(7465),
          u = t(6584),
          m = t(5594),
          x = t(8042),
          p = t(7673);
        let g = [
          {
            img: {
              alt: "group of people icon",
              src: "/biz/plans/sections/add-ons/group-icon.svg",
            },
            title: "In-person Reviews",
            list: [
              {
                icon: {
                  src: "/biz/plans/sections/add-ons/check-icon.svg",
                  alt: "checkmark icon",
                },
                text: "Tablet-based",
              },
              {
                icon: {
                  src: "/biz/plans/sections/add-ons/check-icon.svg",
                  alt: "checkmark icon",
                },
                text: "SMS-based",
              },
              {
                icon: {
                  src: "/biz/plans/sections/add-ons/check-icon.svg",
                  alt: "checkmark icon",
                },
                text: "QR Code-based",
              },
            ],
          },
          {
            img: {
              alt: "headset icon",
              src: "/biz/plans/sections/add-ons/headset-icon.svg",
            },
            title: "Customer Service Moderation",
            list: [
              {
                icon: {
                  src: "/biz/plans/sections/add-ons/check-icon.svg",
                  alt: "checkmark icon",
                },
                text: "Automated Responses",
              },
              {
                icon: {
                  src: "/biz/plans/sections/add-ons/check-icon.svg",
                  alt: "Zendesk Integration",
                },
                text: "Zendesk Integration",
              },
            ],
          },
        ];
        var h = function () {
          return (0, s.jsx)(a.Z, {
            className: "",
            children: (0, s.jsxs)("div", {
              className:
                "flex flex-col w-full text-first-colors-main lg:flex-row lg:items-center lg:gap-6",
              children: [
                (0, s.jsx)(f, { children: "Add-ons" }),
                (0, s.jsx)("div", {
                  className:
                    "flex flex-col items-start justify-start gap-4 text-lg sm:flex-row sm:items-stretch md:w-full md:gap-8",
                  children: g.map((e, l) => (0, s.jsx)(b, { data: e }, l)),
                }),
              ],
            }),
          });
        };
        function f(e) {
          let { children: l } = e;
          return (0, s.jsx)("div", {
            children: (0, s.jsx)("h3", {
              className:
                "mt-0 lg:m-0 w-[286px] text-2xl font-medium leading-[24px]",
              children: l,
            }),
          });
        }
        function b(e) {
          let { data: l } = e;
          return (0, s.jsx)("div", {
            className:
              "flex w-full flex-col gap-8 rounded-2xl bg-alice-blue md:max-w-[292px]",
            children: (0, s.jsxs)("div", {
              className: "px-6 py-10",
              children: [
                (0, s.jsx)(d.Z, {
                  className: "relative w-10 h-10 mb-4 shrink-0",
                  alt: l.img.alt,
                  src: l.img.src,
                }),
                (0, s.jsxs)("div", {
                  className: "flex flex-col gap-5",
                  children: [
                    (0, s.jsx)("div", {
                      className: "text-lg font-medium",
                      children: l.title,
                    }),
                    (0, s.jsx)("div", {
                      className:
                        "flex flex-col items-start justify-start gap-2 text-base ",
                      children: l.list.map((e, l) =>
                        (0, s.jsxs)(
                          "div",
                          {
                            className:
                              "flex flex-row items-center justify-start gap-2",
                            children: [
                              (0, s.jsx)(d.Z, {
                                className:
                                  "relative w-6 h-6 overflow-hidden shrink-0",
                                alt: e.icon.alt,
                                src: e.icon.src,
                              }),
                              (0, s.jsx)("div", {
                                className: "font-medium text-first-colors-sub",
                                children: e.text,
                              }),
                            ],
                          },
                          l
                        )
                      ),
                    }),
                  ],
                }),
              ],
            }),
          });
        }
        function v(e) {
          let { children: l } = e;
          return (0, s.jsx)("div", {
            className:
              "w-fit rounded-xl bg-royalblue px-4 py-2 text-xs font-medium tracking-[0.08em] text-blue",
            children: l,
          });
        }
        function I(e) {
          let { children: l } = e;
          return (0, s.jsx)("h1", {
            className:
              "m-0 w-[343px] text-4xl font-medium leading-10 text-first-colors-main md:w-full lg:text-8xl lg:leading-[4rem]",
            children: l,
          });
        }
        function w(e) {
          let { children: l } = e;
          return (0, s.jsx)("div", {
            className: "text-lg leading-8 text-first-colors-sub lg:text-2xl",
            children: l,
          });
        }
        function j() {
          return (0, s.jsx)("div", {
            className: "flex items-center justify-center px-8",
            children: (0, s.jsx)(d.Z, {
              className:
                "relative h-[349px] w-[256px] shrink-0 lg:h-[420px] lg:w-[320px] ",
              alt: "starting rocket picture",
              src: "/biz/plans/sections/hero/hero-rocket.svg",
            }),
          });
        }
        var N = function () {
            return (0, s.jsx)(a.Z, {
              className: "pt-10 pb-16 lg:py-20",
              children: (0, s.jsxs)("div", {
                className:
                  "flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between ",
                children: [
                  (0, s.jsxs)("div", {
                    className:
                      "flex flex-col gap-4 sm:max-w-[343px] md:max-w-[460px] lg:max-w-[640px] lg:gap-6 ",
                    children: [
                      (0, s.jsx)(v, { children: "PLANS" }),
                      (0, s.jsxs)("div", {
                        className: "flex flex-col gap-4 ",
                        children: [
                          (0, s.jsx)(I, { children: "Ready to get started?" }),
                          (0, s.jsx)(w, {
                            children:
                              "Better review management awaits – whether you’re a small business, large-scale enterprise, or somewhere in between.",
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, s.jsx)(j, {}),
                ],
              }),
            });
          },
          y = {
            plans: [
              {
                id: 1,
                name: "Liftoff",
                description:
                  "Basic review sourcing capabilities for the budget-minded",
                price: 49,
                icon: {
                  src: "/biz/plans/haze-line 1.svg",
                  height: 32,
                  width: 32,
                },
                action: { text: "Get started", demo: !0 },
              },
              {
                id: 2,
                name: "Accelerate",
                description:
                  "All the essentials for company reviews at lower volumes",
                price: 99,
                icon: {
                  src: "/biz/plans/dashboard-2-line 1.svg",
                  height: 32,
                  width: 32,
                },
                action: { text: "Get started", demo: !0 },
                popular: !0,
              },
              {
                id: 3,
                name: "Ascend",
                description:
                  "The full suite of review management tools – best for most businesses",
                price: 149,
                icon: { src: "/biz/plans/ranking.svg", height: 32, width: 32 },
                action: { text: "Get started", demo: !0 },
              },
              {
                id: 4,
                name: "Custom",
                description:
                  "Perfect for high-volume product review environments",
                price: "Talk to Sales",
                icon: {
                  src: "/biz/plans/custom-plan-icon.svg",
                  height: 32,
                  width: 32,
                },
                action: { text: "Get started", href: "#" },
              },
            ],
            features: [
              {
                name: "Essentials",
                is_collapsed: !0,
                subFeatures: [
                  {
                    name: "Enhanced Review Management",
                    plans: [
                      { planId: 1, value: "Included" },
                      { planId: 2, value: "Included" },
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                  {
                    name: "International Language Support",
                    plans: [
                      { planId: 1, value: "Included" },
                      { planId: 2, value: "Included" },
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                  {
                    name: "Review Flagging",
                    plans: [
                      { planId: 1, value: "Included" },
                      { planId: 2, value: "Included" },
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                ],
              },
              {
                name: "Review Sourcing",
                subFeatures: [
                  {
                    name: "Review Requests",
                    plans: [
                      { planId: 1, value: "Included" },
                      { planId: 2, value: "Included" },
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                  {
                    name: "Monthly Allocation",
                    is_monthly_numbers: !0,
                    is_list_item: !0,
                    icon: { src: "/biz/plans/dot.svg", height: 6, width: 6 },
                    plans: [
                      { planId: 1, value: "500" },
                      { planId: 2, value: "1,000" },
                      { planId: 3, value: "2,000" },
                      { planId: 4, value: "Unlimited" },
                    ],
                  },
                  {
                    name: "Email Review Requests",
                    is_list_item: !0,
                    icon: { src: "/biz/plans/dot.svg", height: 6, width: 6 },
                    plans: [
                      { planId: 1, value: "Included" },
                      { planId: 2, value: "Included" },
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                  {
                    name: "Automated Requests",
                    is_list_item: !0,
                    icon: { src: "/biz/plans/dot.svg", height: 6, width: 6 },
                    plans: [
                      { planId: 1, value: "Included" },
                      { planId: 2, value: "Included" },
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                  {
                    name: "Bulk Collection",
                    is_list_item: !0,
                    icon: { src: "/biz/plans/dot.svg", height: 6, width: 6 },
                    plans: [
                      { planId: 1, value: "Included" },
                      { planId: 2, value: "Included" },
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                  {
                    name: "Online Checkout Survey",
                    is_list_item: !0,
                    icon: { src: "/biz/plans/dot.svg", height: 6, width: 6 },
                    plans: [
                      { planId: 1 },
                      { planId: 2, value: "Included" },
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                  {
                    name: "Post-purchase Follow-up Email",
                    is_list_item: !0,
                    icon: { src: "/biz/plans/dot.svg", height: 6, width: 6 },
                    plans: [
                      { planId: 1 },
                      { planId: 2, value: "Included" },
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                  {
                    name: "Feedback Link",
                    is_list_item: !0,
                    icon: { src: "/biz/plans/dot.svg", height: 6, width: 6 },
                    plans: [
                      { planId: 1 },
                      { planId: 2, value: "Included" },
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                  {
                    name: "SMS Review Requests",
                    is_list_item: !0,
                    icon: { src: "/biz/plans/dot.svg", height: 6, width: 6 },
                    plans: [
                      { planId: 1 },
                      { planId: 2, value: "Included" },
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                  {
                    name: "Request Scheduling",
                    is_list_item: !0,
                    icon: { src: "/biz/plans/dot.svg", height: 6, width: 6 },
                    plans: [
                      { planId: 1 },
                      { planId: 2, value: "Included" },
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                  {
                    name: "Request Customization",
                    is_list_item: !0,
                    icon: { src: "/biz/plans/dot.svg", height: 6, width: 6 },
                    plans: [
                      { planId: 1 },
                      { planId: 2, value: "Included" },
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                  {
                    name: "Request Templates",
                    is_list_item: !0,
                    icon: { src: "/biz/plans/dot.svg", height: 6, width: 6 },
                    plans: [
                      { planId: 1 },
                      { planId: 2 },
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                  {
                    name: "Review Verification",
                    plans: [
                      { planId: 1, value: "Included" },
                      { planId: 2, value: "Included" },
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                  {
                    name: "Collection Widgets",
                    plans: [
                      { planId: 1, value: "Included" },
                      { planId: 2, value: "Included" },
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                  {
                    name: "Collection Widget Customization",
                    is_list_item: !0,
                    icon: { src: "/biz/plans/dot.svg", height: 6, width: 6 },
                    plans: [
                      { planId: 1 },
                      { planId: 2, value: "Included" },
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                ],
              },
              {
                name: "Review Monitoring & Reviewer Distribution",
                subFeatures: [
                  {
                    name: "Google Seller Ratings Integration",
                    icon: {
                      src: "/biz/plans/ga-icon.svg",
                      height: 24,
                      width: 24,
                    },
                    plans: [
                      { planId: 1, value: "Included" },
                      { planId: 2, value: "Included" },
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                  {
                    name: "Review Publishing",
                    plans: [
                      { planId: 2, value: "Included" },
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Unlimited" },
                    ],
                  },
                  {
                    name: "Review Aggregation",
                    plans: [
                      { planId: 2, value: "Included" },
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Unlimited" },
                    ],
                  },
                  {
                    name: "Showcasing Widgets",
                    plans: [
                      { planId: 2, value: "Included" },
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                  {
                    name: "Showcasing Widget Customization",
                    is_list_item: !0,
                    icon: { src: "/biz/plans/dot.svg", height: 6, width: 6 },
                    plans: [
                      { planId: 2, value: "Included" },
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                ],
              },
              {
                name: "Profile Page Customization",
                plans: [
                  { planId: 1 },
                  { planId: 2, value: "Included" },
                  { planId: 3, value: "Included" },
                  { planId: 4, value: "Included" },
                ],
              },
              {
                name: "Ad Removal",
                plans: [
                  { planId: 1, value: "Partial" },
                  { planId: 2, value: "Partial" },
                  { planId: 3, value: "Total" },
                  { planId: 4, value: "Total" },
                ],
              },
              {
                name: "Video Testimonials",
                plans: [
                  { planId: 1 },
                  { planId: 2 },
                  { planId: 3, value: "Included" },
                  { planId: 4, value: "Included" },
                ],
              },
              {
                name: "API",
                plans: [
                  { planId: 3, value: "Included" },
                  { planId: 4, value: "Included" },
                ],
              },
              {
                name: "Analytics & Insights",
                subFeatures: [
                  {
                    name: "Keywords",
                    plans: [
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                  {
                    name: "Topics and Sentiment",
                    plans: [
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                  {
                    name: "Geographic",
                    plans: [
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                ],
              },
              {
                name: "Competitive Intelligence",
                subFeatures: [
                  {
                    name: "Competitor Insights Dashboard",
                    plans: [
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Unlimited" },
                    ],
                  },
                ],
              },
              {
                name: "Customer Experience",
                subFeatures: [
                  {
                    name: "Custom Survey Questions",
                    plans: [
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                  {
                    name: "NPS Survey and Dashboard",
                    plans: [
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                  {
                    name: "Custom Review Labels",
                    plans: [
                      { planId: 3, value: "Included" },
                      { planId: 4, value: "Included" },
                    ],
                  },
                ],
              },
            ],
          },
          Z = t(512),
          k = t(5894),
          _ = (e) =>
            (0, s.jsx)("svg", {
              xmlns: "http://www.w3.org/2000/svg",
              width: 24,
              height: 24,
              fill: "none",
              ...e,
              children: (0, s.jsx)("path", {
                stroke: "#00234B",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                strokeMiterlimit: 10,
                strokeWidth: 1.5,
                d: "M14.43 5.93 20.5 12l-6.07 6.07M3.5 12h16.83",
              }),
            }),
          F = (e) =>
            (0, s.jsx)("svg", {
              xmlns: "http://www.w3.org/2000/svg",
              width: 24,
              height: 24,
              fill: "none",
              ...e,
              children: (0, s.jsx)("path", {
                fill: "#0067F4",
                d: "m12 10.828 4.95 4.95 1.414-1.414L12 8l-6.364 6.364 1.414 1.414 4.95-4.95Z",
              }),
            }),
          z = (e) =>
            (0, s.jsx)("svg", {
              xmlns: "http://www.w3.org/2000/svg",
              width: 24,
              height: 24,
              fill: "none",
              ...e,
              children: (0, s.jsx)("path", {
                fill: "#32BD65",
                fillRule: "evenodd",
                d: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Zm4.592-12.54a.75.75 0 0 0-1.184-.92l-4.007 5.151a.25.25 0 0 1-.365.033l-2.534-2.281a.75.75 0 1 0-1.004 1.114l2.535 2.282a1.75 1.75 0 0 0 2.552-.227l4.007-5.152Z",
                clipRule: "evenodd",
              }),
            }),
          R = function (e) {
            let { plans: l, features: t } = e;
            return (0, s.jsx)("div", {
              className: "relative flex flex-col gap-0 lg:space-y-6 space-y-5",
              children: t.map((e, n) =>
                e.subFeatures
                  ? (0, s.jsx)(C, { plans: l, featuresGroup: e }, n)
                  : (0, s.jsx)(
                      E,
                      {
                        root: !0,
                        plans: l,
                        feature: e,
                        id: n,
                        length: t.length,
                        subFeatures: !!e.subFeatures,
                      },
                      n
                    )
              ),
            });
          };
        function C(e) {
          let { plans: l, featuresGroup: t } = e,
            [a, i] = (0, n.useState)(null == t || !t.is_collapsed),
            d = (0, n.useCallback)(() => {
              i(!a);
            }, [a]);
          return (
            (0, n.useEffect)(() => {
              void 0 === (null == t ? void 0 : t.is_collapsed) &&
                i(window.innerWidth > 1024);
            }, []),
            (0, s.jsxs)("div", {
              className: (0, Z.Z)("lg:mt-0", a && "lg:pb-0 pb-5"),
              children: [
                (0, s.jsxs)("div", {
                  className: "flex",
                  children: [
                    (0, s.jsx)("div", {
                      className: "w-full lg:w-auto",
                      children: (0, s.jsxs)("div", {
                        onClick: d,
                        className: (0, Z.Z)(
                          "box-border flex lg:min-w-[320px] lg:max-w-[320px] cursor-pointer items-center justify-between rounded-2xl border-0 bg-alice-blue px-6 py-4 font-medium lg:border-[1px] default-transition",
                          a
                            ? "rounded-b-none border-b-0 border-[#D9D9D9]/20"
                            : "border-transparent"
                        ),
                        children: [
                          (0, s.jsx)("div", {
                            className: "text-base text-first-colors-main",
                            children: t.name,
                          }),
                          (0, s.jsx)(F, {
                            className: (0, Z.Z)(
                              "transition",
                              a ? "rotate-0" : "rotate-180"
                            ),
                          }),
                        ],
                      }),
                    }),
                    (0, s.jsx)("div", {
                      className: "justify-between hidden w-full lg:flex",
                      children: l.map((e, l) =>
                        (0, s.jsx)(
                          "div",
                          {
                            className: (0, Z.Z)(
                              "relative flex w-full flex-1 items-center justify-center px-0 py-3 lg:px-5 lg:py-6",
                              e.popular && ""
                            ),
                          },
                          l
                        )
                      ),
                    }),
                  ],
                }),
                (0, s.jsx)(k.Z, {
                  show: a,
                  children: (0, s.jsx)("div", {
                    className: (0, Z.Z)(
                      "flex flex-col",
                      !a && "pointer-events-none"
                    ),
                    children: t.subFeatures.map((e, n) =>
                      (0, s.jsx)(
                        E,
                        {
                          plans: l,
                          feature: e,
                          id: n,
                          length: t.subFeatures.length,
                        },
                        n
                      )
                    ),
                  }),
                }),
              ],
            })
          );
        }
        function E(e) {
          let {
            root: l,
            plans: t,
            feature: n,
            id: a,
            length: i,
            subFeatures: r = !1,
          } = e;
          return (0, s.jsxs)("div", {
            className: (0, Z.Z)("flex flex-col lg:flex-row"),
            children: [
              (0, s.jsx)("div", {
                className: (0, Z.Z)(
                  "flex w-full items-center border-0 font-medium lg:min-w-[320px]  lg:max-w-[320px] lg:px-6",
                  l
                    ? "rounded-2xl bg-alice-blue text-first-colors-main px-6 py-4 "
                    : "border-first-colors-sub/15 lg:border-[#D9D9D9]/20 lg:bg-[#fcfcfc] text-sm font-medium text-first-colors-sub lg:border-x px-1 border-b lg:border-y-0 ",
                  1 == a + 1 && "pt-6 pb-2",
                  1 < a + 1 &&
                    i > a + 1 &&
                    (null == n || n.is_list_item, "py-2"),
                  i == a + 1 && "lg:rounded-b-2xl lg:border-b-[1px] pt-2 pb-6"
                ),
                children: (null == n ? void 0 : n.is_monthly_numbers)
                  ? (0, s.jsxs)("div", {
                      className: "relative flex",
                      children: [
                        (0, s.jsx)("div", {
                          className:
                            "w-4 h-4 relative -rotate-45 -mr-2.5 mt-1 rounded-[4px] bg-[#F7F7F7]",
                        }),
                        (0, s.jsx)("div", {
                          className:
                            "font-medium text-xs leading-6 text-[#6E6E6E] rounded-[4px] bg-[#F7F7F7] px-3 relative z-10",
                          children: n.name,
                        }),
                      ],
                    })
                  : (0, s.jsxs)(s.Fragment, {
                      children: [
                        n.icon &&
                          (0, s.jsx)(d.Z, {
                            className: "mr-2 mt-2.5 self-start lg:mr-4",
                            ...n.icon,
                            alt: n.name,
                          }),
                        n.name,
                      ],
                    }),
              }),
              (0, s.jsx)("div", {
                className: (0, Z.Z)(
                  "flex justify-between flex-1 w-full mt-1 lg:mt-0",
                  1 == a + 1 && "pt-6 pb-2",
                  1 < a + 1 &&
                    i > a + 1 &&
                    (null == n || n.is_list_item, "py-2"),
                  i == a + 1 && "lg:pb-6 lg:pt-2 pb-0 pt-4"
                ),
                children: t.map((e, l) =>
                  (0, s.jsx)(
                    "div",
                    {
                      className: (0, Z.Z)(
                        "relative flex w-full justify-center text-[#6E6E6E]",
                        e.popular && ""
                      ),
                      children: (0, s.jsx)(S, { plan: e, feature: n }),
                    },
                    l
                  )
                ),
              }),
            ],
          });
        }
        function S(e) {
          let { plan: l, feature: t } = e,
            n = t.plans.find((e) => e.planId === l.id);
          return !!n && ("Included" === n.value ? (0, s.jsx)(z, {}) : n.value);
        }
        var A = t(8502),
          D = t(4019),
          P = function (e) {
            let { plans: l } = e,
              [t, a] = (0, n.useState)(!1),
              i = (0, n.useRef)(null),
              d = (0, n.useRef)(!1);
            return (
              (0, n.useEffect)(() => {
                let e = !1;
                function l() {
                  e ||
                    (window.requestAnimationFrame(() => {
                      (null == i
                        ? void 0
                        : i.current.getBoundingClientRect().top) <= 80
                        ? (null == d ? void 0 : d.current) ||
                          ((d.current = !0), a(!0))
                        : (null == d ? void 0 : d.current) &&
                          ((d.current = !1), a(!1)),
                        (e = !1);
                    }),
                    (e = !0));
                }
                return (
                  window.innerWidth > 1024
                    ? window.addEventListener("scroll", l)
                    : a(!0),
                  () => {
                    window.innerWidth > 1024 &&
                      window.removeEventListener("scroll", l);
                  }
                );
              }, []),
              (0, s.jsxs)(s.Fragment, {
                children: [
                  (0, s.jsxs)("div", {
                    className: (0, Z.Z)(
                      "lg:rounded-0 mb-8 box-border flex min-w-[320px] flex-col justify-center rounded-xl border border-slategray-24 p-6 py-5 lg:mb-0 lg:hidden lg:border-0 lg:p-0"
                    ),
                    children: [
                      (0, s.jsx)(m.Z, {
                        className:
                          "m-0 mb-1 text-left text-[18px] font-medium leading-5 lg:mb-3 lg:text-2xl lg:leading-8",
                        el: "h3",
                        children: "All Features",
                      }),
                      (0, s.jsx)(u.Z, {
                        className:
                          "m-0 max-w-[300px] text-left text-sm font-medium leading-5 text-first-colors-sub lg:text-base lg:leading-7",
                        children:
                          "Discover exactly how Jabio can supercharge your business",
                      }),
                    ],
                  }),
                  (0, s.jsxs)("div", {
                    className: (0, Z.Z)(
                      "z-20 mb-8 flex flex-col origin-top lg:mb-0 lg:flex-row sticky top-[80px] bg-white lg:bg-transparent"
                    ),
                    children: [
                      (0, s.jsxs)("div", {
                        className: (0, Z.Z)(
                          "lg:rounded-0 mb-8 box-border hidden min-w-[320px] flex-col justify-start rounded-xl border border-slategray-24 p-6 py-5 lg:mb-0 lg:flex lg:border-0 lg:rounded-none lg:p-0",
                          "bg-[url(/business/biz/plans/all-feat-bg.svg)] bg-white bg-contain bg-center bg-no-repeat lg:pt-[120px] items-start"
                        ),
                        children: [
                          (0, s.jsx)(m.Z, {
                            className:
                              "m-0 mb-1 text-left text-[18px] font-medium leading-5 lg:mb-3  lg:text-2xl lg:font-semibold",
                            el: "h3",
                            children: "All Features",
                          }),
                          (0, s.jsx)(u.Z, {
                            className:
                              "m-0 max-w-[300px] text-left text-sm font-medium leading-5 text-first-colors-sub lg:text-base lg:leading-7",
                            children:
                              "Discover exactly how Jabio can supercharge your business",
                          }),
                        ],
                      }),
                      (0, s.jsx)("div", {
                        className: "flex justify-between w-full lg:gap-2",
                        ref: i,
                        children: l.map((e) =>
                          (0, s.jsx)(W, { plan: e, minimal: t }, e.id)
                        ),
                      }),
                    ],
                  }),
                ],
              })
            );
          };
        function W(e) {
          let { plan: l, minimal: t, othersProps: n } = e;
          return (0, s.jsx)("div", {
            className: (0, Z.Z)(
              "flex flex-1 justify-center px-0 py-3 lg:px-4 lg:pt-6 lg:pb-4 lg:border rounded-lg lg:rounded-3xl lg:border-solid",
              l.popular && "rounded-lg border-[#ABCDFF] bg-[#E6F0FF]",
              !l.popular && "border-[#D8DAE1] bg-white"
            ),
            children: (0, s.jsxs)("div", {
              className: "flex flex-col flex-1",
              children: [
                l.popular
                  ? (0, s.jsx)("div", {
                      className:
                        "px-2 py-0.5 lg:px-3 lg:py-1 rounded-[80px] bg-white mx-auto mb-2 lg:mb-4 font-semibold text-[8px] lg:text-xs leading-4 text-center text-[#0368FE]",
                      children: "MOST POPULAR",
                    })
                  : (0, s.jsx)(s.Fragment, {
                      children: (0, s.jsx)("div", {
                        className: "h-5 lg:h-6 mb-2 lg:mb-4",
                      }),
                    }),
                (0, s.jsxs)("div", {
                  className: "flex flex-col flex-1",
                  children: [
                    (0, s.jsx)("div", {
                      className: "flex justify-center",
                      children: (0, s.jsx)(d.Z, { ...l.icon, alt: l.name }),
                    }),
                    (0, s.jsx)(m.Z, {
                      className:
                        "mt-2 mb-4 text-sm text-center lg:mb-4 lg:mt-2 lg:text-[18px] font-semibold leading-6",
                      children: l.name,
                    }),
                    (0, s.jsx)(u.Z, {
                      className: (0, Z.Z)(
                        "hidden text-center text-[14px] font-medium leading-6 text-first-colors-sub lg:px-0 mb-0",
                        !t && "lg:block"
                      ),
                      children: l.description,
                    }),
                    !t &&
                      (0, s.jsx)("hr", {
                        className: (0, Z.Z)(
                          "my-6 h-[1px] hidden lg:block",
                          l.popular ? "border-[#ABCDFF]" : "border-[#E8E8E8]"
                        ),
                      }),
                    isNaN(l.price)
                      ? (0, s.jsx)("div", {
                          className: "h-2.5 lg:h-3.5 lg:mb-2",
                        })
                      : (0, s.jsx)("span", {
                          className:
                            "font-semibold text-[10px] lg:text-sm leading-[100%] text-center text-first-colors-main lg:mb-2",
                          children: "Starting at",
                        }),
                    (0, s.jsxs)(u.Z, {
                      className: (0, Z.Z)(
                        isNaN(l.price)
                          ? " text-base leading-[34px] font-semibold tracking-normal text-center text-first-colors-main lg:text-2xl lg:leading-6 mb-6"
                          : "text-center text-xl leading-5 flex flex-col gap-1 text-first-colors-main font-semibold lg:text-2xl lg:leading-6 mb-6",
                        "hidden lg:block flex-1"
                      ),
                      children: [
                        (0, s.jsxs)("span", {
                          className: "flex flex-wrap justify-center mb-4",
                          children: [
                            (0, s.jsxs)("span", {
                              className: "flex",
                              children: [
                                !isNaN(l.price) &&
                                  (0, s.jsx)("span", { children: "$" }),
                                l.price,
                              ],
                            }),
                            !t &&
                              !isNaN(l.price) &&
                              (0, s.jsxs)(s.Fragment, {
                                children: [
                                  "\xa0",
                                  (0, s.jsx)("small", {
                                    className:
                                      "text-xs font-medium leading-4 mt-auto mb-0 text-center text-first-colors-sub/80",
                                    children: "/mo",
                                  }),
                                ],
                              }),
                          ],
                        }),
                        !t &&
                          !isNaN(l.price) &&
                          (0, s.jsxs)("span", {
                            className:
                              "font-medium text-xs leading-4 text-center text-first-colors-sub flex flex-col",
                            children: [
                              (0, s.jsx)("span", { children: "per domain" }),
                              (0, s.jsx)("span", {
                                children: "billed annually*",
                              }),
                            ],
                          }),
                      ],
                    }),
                    (0, s.jsxs)(u.Z, {
                      className:
                        "text-xl font-semibold leading-5 text-center lg:my-4 my-4 mt-2 block text-first-colors-main lg:hidden",
                      children: [
                        !isNaN(l.price) &&
                          (0, s.jsx)("span", { children: "$" }),
                        isNaN(l.price) ? "Custom" : l.price,
                      ],
                    }),
                    (0, s.jsx)(p.Z, {
                      className:
                        "hidden h-12 py-0 m-auto text-base w-fit px-7 lg:block",
                      children: l.action.text,
                    }),
                    (0, s.jsx)(M, { plan: l }),
                    (0, s.jsx)(p.Z, {
                      className:
                        "flex px-3 py-1 m-auto text-base w-fit lg:hidden",
                      children: (0, s.jsx)(_, {}),
                    }),
                  ],
                }),
              ],
            }),
          });
        }
        function M(e) {
          let { plan: l } = e,
            t = (0, n.useRef)(null),
            [a, r] = (0, n.useState)(0),
            [o, c] = (0, n.useState)(0),
            [x, p] = (0, n.useState)(0),
            g = () => {
              let e = t.current.getBoundingClientRect();
              console.log(e);
              let l = document.documentElement.clientWidth,
                s = 0;
              console.log(e.left + 212),
                e.left + 212 > l
                  ? ((s = l - 212), console.log(l - 212))
                  : (s =
                      e.right - 212 < 0
                        ? 0
                        : e.left + (t.current.offsetWidth - 212) / 2),
                r(210),
                c(e.left - e.width + 12),
                p(s);
            };
          return (0, s.jsx)("div", {
            className: "flex justify-center mb-4 group lg:hidden",
            children: (0, s.jsx)(A.v, {
              children: (e) => {
                let { open: n } = e;
                return (0, s.jsxs)(s.Fragment, {
                  children: [
                    (0, s.jsx)(A.v.Button, {
                      ref: t,
                      onClick: g,
                      className: (0, Z.Z)(
                        "border-0 bg-transparent p-0 text-2xl",
                        n ? "text-blue" : "text-first-colors-sub"
                      ),
                      children: (0, s.jsx)(i.Z, {
                        className: "sj-ico-help-icon",
                      }),
                    }),
                    (0, s.jsxs)(D.u, {
                      show: n,
                      enter: "transition duration-100 ease-out",
                      enterFrom: "transform scale-95 opacity-0",
                      enterTo: "transform scale-100 opacity-100",
                      leave: "transition duration-75 ease-out",
                      leaveFrom: "transform scale-100 opacity-100",
                      leaveTo: "transform scale-95 opacity-0",
                      className:
                        "absolute inset-x-0 z-50 drop-shadow-drop-down-sm",
                      style: { top: a },
                      children: [
                        (0, s.jsx)(i.Z, {
                          className:
                            "sj-ico-up-arrow absolute top-[-12px] mx-auto w-[20px] text-xl text-white",
                          style: { left: o },
                        }),
                        (0, s.jsx)(A.v.Items, {
                          className:
                            "absolute z-50 mx-auto flex w-[180px] flex-col rounded-xl bg-white p-4 ",
                          style: { left: x },
                          children: (0, s.jsxs)(A.v.Item, {
                            as: "div",
                            className: "flex flex-col",
                            children: [
                              (0, s.jsxs)("div", {
                                className: "flex items-center gap-2 mb-2",
                                children: [
                                  (0, s.jsx)(d.Z, {
                                    className: "w-3 h-3",
                                    ...l.icon,
                                    alt: l.name,
                                  }),
                                  (0, s.jsx)(m.Z, {
                                    el: "h4",
                                    className:
                                      "m-0 text-sm font-medium leading-4 text-left",
                                    children: l.name,
                                  }),
                                ],
                              }),
                              (0, s.jsx)(u.Z, {
                                className: "m-0 text-xs text-left",
                                children: l.description,
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                  ],
                });
              },
            }),
          });
        }
        var B = function () {
            let { plans: e, features: l } = y;
            return (0, s.jsxs)("div", {
              className: "relative",
              children: [
                (0, s.jsxs)("div", {
                  className:
                    "absolute inset-0 ml-[320px] hidden grid-cols-4 lg:grid gap-2",
                  children: [
                    (0, s.jsx)("div", {}),
                    (0, s.jsx)("div", {
                      className:
                        "rounded-lg lg:rounded-3xl lg:border-solid border-[#ABCDFF] bg-[#E6F0FF]",
                    }),
                  ],
                }),
                (0, s.jsx)(P, { plans: e }),
                (0, s.jsx)(R, { plans: e, features: l }),
              ],
            });
          },
          T = function () {
            return (0, s.jsxs)(a.Z, {
              className: "pt-0 pb-16 lg:pb-20 lg:pt-0",
              children: [
                (0, s.jsx)("div", {
                  className:
                    "flex justify-center mb-8 lg:mb-16 lg:border-b lg:border-b-[#E8E8E8] lg:pb-12",
                  children: (0, s.jsxs)("div", {
                    className: "flex flex-col",
                    children: [
                      (0, s.jsxs)(m.Z, {
                        el: "h4",
                        className:
                          "mt-0 text-2xl font-medium leading-8 lg:leading-[56px] text-center sm:text-4xl",
                        children: [
                          "Choose the package that ",
                          (0, s.jsxs)("span", {
                            className: "text-[#31A7B9] inline-block",
                            children: [
                              "fits",
                              (0, s.jsx)("span", {
                                className:
                                  "bg-no-repeat bg-contain lg:bg-auto bg-bottom pb-2.5 bg-[url(/business/biz/plans/text-line-mark.svg)]",
                                children: " you ",
                              }),
                              "best",
                            ],
                          }),
                        ],
                      }),
                      (0, s.jsx)(u.Z, {
                        className:
                          "mt-0 text-base leading-loose text-center sm:text-lg sm:leading-normal",
                        children:
                          "With complimentary concierge onboarding so you’re up and running in no time",
                      }),
                    ],
                  }),
                }),
                (0, s.jsx)(B, {}),
                (0, s.jsx)("hr", {
                  className:
                    "mt-8 mb-6 lg:mt-12 lg:mb-10 border-[#E8E8E8] h-[1px]",
                }),
                (0, s.jsx)(u.Z, {
                  className:
                    "text-xs leading-6 text-first-colors-sub lg:text-sm mb-6",
                  children:
                    "Liftoff plans include two user licenses and a live session with an implementation specialist. Accelerate plans include the previous, plus Review Aggregation and two concurrent platforms for Reviewer Distribution. Ascend plans additionally include Analytics and Competitive Intelligence (CI), with two competitors for CI. Concurrent platform thresholds apply for Reviewer Distribution, Review Aggregation, and Competitive Intelligence. Please contact your sales representative for more information and to purchase additional volume.",
                }),
                (0, s.jsx)(u.Z, {
                  className:
                    "text-xs leading-6 text-first-colors-sub lg:text-sm",
                  children:
                    "* Final pricing is determined by your specific needs, your site traffic and the size of your business.",
                }),
              ],
            });
          },
          L = t(166),
          q = t(8490);
        function G() {
          return (
            (0, n.useEffect)(() => {
              (0, q.i6)("plansUpgrade");
            }, []),
            (0, s.jsxs)(r.Z, {
              children: [
                (0, s.jsx)(o.Z, { slug: "plans" }),
                (0, s.jsx)("section", { children: (0, s.jsx)(N, {}) }),
                (0, s.jsx)("section", { children: (0, s.jsx)(T, {}) }),
                (0, s.jsx)("div", { className: "h-[1px] bg-sub-stroke-15" }),
                (0, s.jsx)("section", {
                  className: "my-10 lg:mb-24 lg:mt-[120px]",
                  children: (0, s.jsx)(h, {}),
                }),
                (0, s.jsx)("section", {
                  className: "my-16 lg:my-24",
                  children: (0, s.jsx)(a.Z, {
                    children: (0, s.jsxs)("div", {
                      className:
                        'flex flex-col items-center justify-center gap-6 rounded-2xl bg-[url("/business/biz/plans/product-bg.svg")] px-4 pb-6 pt-8 lg:flex-row lg:gap-16 lg:px-12 lg:py-10',
                      children: [
                        (0, s.jsxs)("div", {
                          children: [
                            (0, s.jsx)(d.Z, {
                              src: "/biz/plans/ratings.png",
                              width: "40",
                              height: "40",
                              "aria-hidden": "true",
                              alt: "stars icon",
                              className: "mb-8",
                            }),
                            (0, s.jsx)(m.Z, {
                              el: "h2",
                              className:
                                "m-0 mb-3 text-2xl font-medium leading-6 text-left lg:text-left lg:text-2xl lg:font-medium lg:leading-6",
                              children: "Product Reviews",
                            }),
                            (0, s.jsx)(u.Z, {
                              className:
                                "text-sm font-medium leading-6 text-left lg:text-base lg:font-medium lg:leading-7",
                              children:
                                "Want sales-boosting product reviews? Grab this essential tool, as either an add-on or by itself.",
                            }),
                            (0, s.jsx)(p.Z, {
                              variant: "primary",
                              className: "inline-block px-6 py-2.5",
                              children: "Get Product Reviews",
                            }),
                          ],
                        }),
                        (0, s.jsxs)("div", {
                          className:
                            "w-full gap-8 px-4 py-6 bg-white shrink-0 rounded-xl shadow-style-a lg:w-auto lg:p-10",
                          children: [
                            (0, s.jsx)(m.Z, {
                              el: "h2",
                              className:
                                "m-0 mb-6 text-base font-medium leading-6 text-left",
                              children: "Features Include:",
                            }),
                            (0, s.jsxs)("div", {
                              className: "grid grid-cols-1 lg:grid-cols-2",
                              children: [
                                (0, s.jsx)("div", {
                                  className:
                                    "mb-6 border-b border-[hsla(212,100%,15%,0.102)] pb-6 lg:mb-0 lg:border-b-0 lg:border-r lg:pr-8",
                                  children: (0, s.jsxs)(u.Z, {
                                    className:
                                      "flex gap-3 m-0 mb-3 text-sm font-medium leading-6 text-left text-first-colors-main",
                                    children: [
                                      (0, s.jsx)(i.Z, {
                                        className:
                                          "text-2xl sj-ico-subtract text-green",
                                      }),
                                      " ",
                                      "Review Sourcing",
                                    ],
                                  }),
                                }),
                                (0, s.jsxs)("div", {
                                  className: "flex flex-col gap-4 lg:pl-8",
                                  children: [
                                    (0, s.jsxs)(u.Z, {
                                      className:
                                        "flex gap-3 m-0 text-sm font-medium leading-6 text-left text-first-colors-main",
                                      children: [
                                        (0, s.jsx)(i.Z, {
                                          className:
                                            "text-2xl sj-ico-subtract text-green",
                                        }),
                                        " ",
                                        "Product Page Showcasing Widgets",
                                      ],
                                    }),
                                    (0, s.jsxs)(u.Z, {
                                      className:
                                        "flex gap-3 m-0 text-sm font-medium leading-6 text-left text-first-colors-main",
                                      children: [
                                        (0, s.jsx)(i.Z, {
                                          className:
                                            "text-2xl sj-ico-subtract text-green",
                                        }),
                                        " ",
                                        "Product Q&A",
                                      ],
                                    }),
                                    (0, s.jsxs)(u.Z, {
                                      className:
                                        "flex gap-3 m-0 text-sm font-medium leading-6 text-left text-first-colors-main",
                                      children: [
                                        (0, s.jsx)(i.Z, {
                                          className:
                                            "text-2xl sj-ico-subtract text-green",
                                        }),
                                        " ",
                                        "Product Photos",
                                      ],
                                    }),
                                    (0, s.jsxs)(u.Z, {
                                      className:
                                        "flex gap-3 m-0 text-sm font-medium leading-6 text-left text-first-colors-main",
                                      children: [
                                        (0, s.jsx)(i.Z, {
                                          className:
                                            "text-2xl sj-ico-subtract text-green",
                                        }),
                                        " ",
                                        "Google PLA Integration",
                                        " ",
                                        (0, s.jsx)(i.Z, {
                                          className:
                                            "self-end text-xl  sj-ico-google-price-tag-color-alt text-blue",
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                }),
                (0, s.jsx)("section", {
                  className:
                    "border-t border-t-[#525F7F26] bg-[radial-gradient(159.76%_159.76%_at_50%_14.64%,_rgba(242,_246,_255,_0)_0%,_#F2F6FF_100%)] py-16 lg:bg-none lg:py-24",
                  children: (0, s.jsx)(c.Z, { ...L.Z.herroom }),
                }),
                (0, s.jsx)(x.Z, {}),
              ],
            })
          );
        }
      },
      8490: function (e, l, t) {
        "use strict";
        t.d(l, {
          gy: function () {
            return a;
          },
          i6: function () {
            return i;
          },
          vQ: function () {
            return n;
          },
        }),
          t(7294);
        var s = t(9279);
        async function n(e, l) {
          try {
            await navigator.clipboard.writeText(e), l && l();
          } catch (e) {}
        }
        function a(e) {
          return e.replace(/(^|\.\s+)([a-z])/g, function (e, l, t) {
            return l + t.toUpperCase();
          });
        }
        async function i() {
          let e =
            arguments.length > 0 && void 0 !== arguments[0]
              ? arguments[0]
              : "plansUpgrade";
          try {
            let { data: l } = await s.kR.post("/send-notification", {
              type: e,
            });
            return l;
          } catch (e) {
            return (
              console.error("An error occurred during post notification:", e),
              !1
            );
          }
        }
      },
    },
    function (e) {
      e.O(
        0,
        [8502, 2573, 8225, 7583, 6582, 6082, 2115, 3680, 2888, 9774, 179],
        function () {
          return e((e.s = 4223));
        }
      ),
        (_N_E = e.O());
    },
  ]);
