"use client";

import { useScrollAnimation } from "./useScrollAnimation";

const plans = [
  {
    name: "15-Day Plan",
    price: "₹300",
    period: "15 days",
    features: ["Full AC access", "WiFi included", "Drinking water", "Individual desk", "Flexible timing"],
    popular: false,
    cta: "Join 15-Day",
  },
  {
    name: "Monthly Plan",
    price: "₹500",
    period: "per month",
    features: [
      "Full AC access",
      "WiFi included",
      "Drinking water",
      "Individual desk",
      "Fixed seat option",
      "Locker facility",
    ],
    popular: true,
    cta: "Join Monthly",
  },
  {
    name: "Quarterly Plan",
    price: "₹1200",
    period: "3 months",
    features: ["Full AC access", "WiFi included", "Drinking water", "Individual desk", "Flexible timing"],
    popular: false,
    cta: "Join Quarterly",
  }
];

export default function Pricing() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="pricing" className="py-20 md:py-28 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="inline-block text-primary-600 font-semibold text-sm tracking-wider uppercase mb-3">
            Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Simple & <span className="text-primary-600">Affordable</span> Plans
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Choose the plan that fits your schedule. All plans include full
            access to our facilities.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 transition-all duration-500 ${
                plan.popular
                  ? "bg-primary-600 text-white shadow-xl shadow-primary-600/20 scale-[1.02] md:scale-105"
                  : "bg-white border border-gray-200 hover:border-primary-200 hover:shadow-lg"
              } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className={`text-lg font-semibold mb-4 ${plan.popular ? "text-white" : "text-gray-900"}`}>
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className={`text-4xl font-bold ${plan.popular ? "text-white" : "text-gray-900"}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm ${plan.popular ? "text-white/70" : "text-gray-400"}`}>
                    / {plan.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <svg
                      className={`w-5 h-5 flex-shrink-0 ${plan.popular ? "text-primary-200" : "text-primary-500"}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    <span className={`text-sm ${plan.popular ? "text-white/90" : "text-gray-600"}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/919460921174?text=Hi%2C%20I%20want%20to%20join%20the%20${encodeURIComponent(plan.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full text-center py-3 rounded-xl font-semibold transition-all ${
                  plan.popular
                    ? "bg-white text-primary-700 hover:bg-primary-50"
                    : "bg-primary-600 text-white hover:bg-primary-700"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
