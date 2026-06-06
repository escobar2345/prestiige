"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";


const services = [
  {
    image: "/images/serviceimg1.png",
    title: "Home Cleaning",
    alt: "Tidy, sunlit living room",
  },
  {
    image: "/images/serviceimg2.png",
    title: "Office Cleaning",
    alt: "Clean modern office workspace",
    desc: "",
  },
  {
    image: "/images/serviceimg4.png",
    title: "Laundry Service",
    alt: "Sparkling kitchen counter",
    desc: "",
  },
  {
    image: "/images/serviceimg5.png",
    title: "Post Construction",
    alt: "Keep your construction site clean and move-in ready",
    desc: "We remove the mess after construction and make it move in ready",
  },
  {
    image: "/images/serviceimg6.png",
    title: "Car Detailing",
    alt: "Keeping your car clean inside and out",
    desc: "Interior and exterior cleaning\nto keep your car looking brand\nnew.",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && e.target.classList.add("visible")
        ),
      { threshold: 0.1 }
    );
    sectionRef.current
      ?.querySelectorAll(".section-fade")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-teal/[0.03] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14 section-fade">
          <p className="text-brand-teal text-sm font-heading font-600 tracking-widest uppercase mb-3">
            Our Services
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl font-800 text-white mb-4">
            How Can We Help You
          </h2>
          <p className="font-body text-white/50 max-w-xl mx-auto text-lg">
            Top quality cleaning solutions tailored to your needs.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {services.map((s, i) => (
            <a
              key={s.title}
              href="/book"
              className="section-fade group relative rounded-2xl overflow-hidden border border-brand-border hover:border-brand-teal/40 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal/60"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="relative aspect-[3/4]">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-darker via-brand-darker/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-heading font-700 text-white text-sm leading-tight">
                    {s.title}
                  </p>
                  <span className="mt-1 inline-block text-brand-teal text-xs font-heading font-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    Book now →
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
