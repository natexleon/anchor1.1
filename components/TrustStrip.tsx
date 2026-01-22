"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";

const items = [
  {
    label: "BUILT FOR HEAVY TRAINING",
    icon: "/images/dumbbell.png",
    alt: "Dumbbell icon"
  },
  {
    label: "PREMIUM MATERIALS",
    icon: "/images/diamond.png",
    alt: "Diamond icon"
  },
  {
    label: "SECURE CONNECTION",
    icon: "/images/lock.png",
    alt: "Lock icon"
  },
  {
    label: "INCREASED HYPERTROPHY",
    icon: "/images/muscle.png",
    alt: "Muscle icon"
  }
];

export const TrustStrip = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="border-y border-gray-200 bg-gray-50">
      <div className="mx-auto w-full max-w-[420px] px-5 sm:max-w-2xl sm:px-6 lg:max-w-6xl lg:px-8">
        <div className="grid grid-cols-2 gap-6 py-6 md:grid-cols-4 md:gap-8 md:py-8">
          {items.map((item, index) => (
            <div
              key={item.label}
              className={`flex flex-col items-center gap-2 text-center transition-all duration-700 ease-out ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : "0ms"
              }}
            >
              <div
                className={`transition-all duration-700 ease-out ${
                  isVisible
                    ? "opacity-100 scale-100 rotate-0"
                    : "opacity-0 scale-75 rotate-12"
                }`}
                style={{
                  transitionDelay: isVisible ? `${index * 100 + 50}ms` : "0ms"
                }}
              >
                <Image
                  src={item.icon}
                  alt={item.alt}
                  width={48}
                  height={48}
                  className="h-12 w-12 flex-shrink-0 md:h-16 md:w-16"
                />
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.15em] leading-tight text-gray-700 md:text-xs">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
