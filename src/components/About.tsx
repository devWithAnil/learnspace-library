"use client";

import { useScrollAnimation } from "./useScrollAnimation";

export default function About() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Content */}
          <div>
            <span className="inline-block text-primary-600 font-semibold text-sm tracking-wider uppercase mb-3">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Your Ideal Study Space in{" "}
              <span className="text-primary-600">Khairthal</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              LearnSpace Library provides a शांत, distraction-free environment
              for students preparing for exams like SSC, UPSC, Banking, and
              Boards. We believe every student deserves a focused, comfortable
              place to study.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Located in the heart of Khairthal, Alwar, our library is equipped
              with modern facilities including air conditioning, high-speed WiFi,
              individual study desks, and a peaceful atmosphere that helps you
              concentrate and achieve your goals.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { num: "100+", text: "Happy Students" },
                { num: "122", text: "Seats Available" },
                { num: "100+", text: "Seats Reserved" },
                { num: "12hrs+", text: "Daily Open" },
              ].map((item) => (
                <div key={item.text} className="bg-primary-50 rounded-xl p-4">
                  <div className="text-2xl font-bold text-primary-700">{item.num}</div>
                  <div className="text-sm text-gray-600 mt-1">{item.text}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Video */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
              <video
                src="/library.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary-200 rounded-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-indigo-200 rounded-xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
