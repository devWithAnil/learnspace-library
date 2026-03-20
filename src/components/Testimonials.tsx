"use client";

import { useScrollAnimation } from "./useScrollAnimation";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "SSC CGL Aspirant",
    text: "LearnSpace Library is the best place to study in Khairthal. The AC environment and quiet atmosphere helped me focus for hours without any distraction.",
    rating: 5,
  },
  {
    name: "Priya Meena",
    role: "UPSC Aspirant",
    text: "I was looking for a good reading room near me and found LearnSpace. The facilities are amazing — WiFi, individual desks, clean washrooms. Highly recommended!",
    rating: 5,
  },
  {
    name: "Amit Kumar",
    role: "Banking Exam Preparation",
    text: "Affordable pricing and excellent facilities. The monthly plan at ₹500 is a great deal. I cleared my IBPS exam while studying here!",
    rating: 5,
  },
  {
    name: "Sneha Yadav",
    role: "Board Exam Student",
    text: "The study environment here is peaceful and the staff is very supportive. Perfect for students who need a quiet place to prepare for exams.",
    rating: 4,
  },
  {
    name: "Vikash Gupta",
    role: "Railway Exam Aspirant",
    text: "Power backup and WiFi make this library stand out from others. I can study late without worrying about electricity issues. Best library in Khairthal!",
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < count ? "text-yellow-400" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="inline-block text-primary-600 font-semibold text-sm tracking-wider uppercase mb-3">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            What Our <span className="text-primary-600">Students Say</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Hear from students who achieved their goals with LearnSpace Library.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((t, i) => (
            <div
              key={t.name}
              className={`bg-gray-50 rounded-2xl p-6 border border-gray-100 transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <Stars count={t.rating} />
              <p className="text-gray-600 mt-4 mb-6 leading-relaxed text-sm">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                  <span className="text-primary-700 font-semibold text-sm">
                    {t.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                  <div className="text-gray-400 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional reviews in a smaller row */}
        <div className="grid md:grid-cols-2 gap-6 mt-6 max-w-4xl mx-auto">
          {testimonials.slice(3).map((t, i) => (
            <div
              key={t.name}
              className={`bg-gray-50 rounded-2xl p-6 border border-gray-100 transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${(i + 3) * 150}ms` }}
            >
              <Stars count={t.rating} />
              <p className="text-gray-600 mt-4 mb-6 leading-relaxed text-sm">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                  <span className="text-primary-700 font-semibold text-sm">
                    {t.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                  <div className="text-gray-400 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
