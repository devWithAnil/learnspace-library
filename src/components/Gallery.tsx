"use client";

import { useScrollAnimation } from "./useScrollAnimation";

const galleryItems = [
  { title: "Study Hall", desc: "Spacious AC reading hall", img: "/gallery-1.jpeg" },
  { title: "Seating Area", desc: "Comfortable individual desks", img: "/gallery-2.jpeg" },
  { title: "Study Environment", desc: "Well-lit, focused atmosphere", img: "/gallery-3.jpeg" },
];

export default function Gallery() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="gallery" className="py-20 md:py-28 bg-gray-50">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="inline-block text-primary-600 font-semibold text-sm tracking-wider uppercase mb-3">
            Gallery
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Take a <span className="text-primary-600">Look Inside</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            See our clean, modern study space designed for your success.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, i) => (
            <div
              key={item.title}
              className={`group relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-primary-100 to-indigo-100 cursor-pointer transition-all duration-500 hover:shadow-xl ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Real image */}
              <img
                src={item.img}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-primary-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                <div>
                  <h3 className="text-white font-semibold">{item.title}</h3>
                  <p className="text-white/70 text-sm">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
