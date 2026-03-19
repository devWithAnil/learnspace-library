"use client";

import { useState } from "react";
import { useScrollAnimation } from "./useScrollAnimation";

const faqs = [
  {
    q: "What are the library timings?",
    a: "LearnSpace Library is open from 7:00 AM to 8:00 PM, 7 days a week. We understand that students need flexible study hours, so we maintain extended timings.",
  },
  {
    q: "Is AC available throughout the day?",
    a: "Yes! Our reading halls are fully air-conditioned and the AC runs during all operating hours to keep you comfortable while studying.",
  },
  {
    q: "What are the library rules?",
    a: "We maintain a strict quiet environment. Mobile phones must be on silent, food is not allowed in the reading area (separate pantry available), and students must carry their ID. We encourage mutual respect among all members.",
  },
  {
    q: "Can I get a fixed/reserved seat?",
    a: "Yes, our Monthly Plan members can request a fixed seat that will be reserved for them throughout the month. Subject to availability.",
  },
  {
    q: "Is there a trial or daily pass available?",
    a: "Absolutely! We offer one day trial Pass so you can experience our facilities before committing to a longer plan.",
  },
  {
    q: "Is the library safe for female students?",
    a: "Yes, 100%. We have CCTV surveillance throughout the premises, separate seating options, and a safe, well-lit environment. Female students are welcome and safe here.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-medium text-gray-900 pr-4">{q}</span>
        <svg
          className={`w-5 h-5 text-primary-500 flex-shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">{a}</div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="faq" className="py-20 md:py-28 bg-gray-50">
      <div ref={ref} className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="inline-block text-primary-600 font-semibold text-sm tracking-wider uppercase mb-3">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked <span className="text-primary-600">Questions</span>
          </h2>
          <p className="text-gray-500">
            Got questions? We&apos;ve got answers.
          </p>
        </div>

        <div className={`space-y-3 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {faqs.map((faq) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
