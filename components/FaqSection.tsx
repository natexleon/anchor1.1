"use client";

import { useState } from "react";

const items = [
  {
    q: "DO THESE WORK ON ALL CABLE MACHINES?",
    a: "Yes. The straps loop onto standard cable attachments used in most gyms."
  },
  {
    q: "ARE THEY BEGINNER-FRIENDLY?",
    a: "Absolutely. They remove grip fatigue so you can focus on form and control."
  },
  {
    q: "HOW ARE THESE DIFFERENT THAN STANDARD STRAPS?",
    a: "Metal D-rings minimize flex, creating a more direct transfer of force."
  },
  {
    q: "WHAT'S THE FIT LIKE?",
    a: "One size fits most wrists with adjustable wrap and secure closure."
  },
  {
    q: "WHAT'S YOUR RETURN POLICY?",
    a: "30-day guarantee with easy returns."
  },
  {
    q: "HOW LONG DOES SHIPPING TAKE?",
    a: "About one week to Canada and the USA."
  }
];

export const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-12 bg-white md:py-16">
      <div className="mx-auto w-full max-w-[420px] px-5 sm:max-w-2xl sm:px-6 lg:max-w-6xl lg:px-8">
        <div className="space-y-6">
          <div className="text-center md:text-left">
            <h2 className="text-[clamp(24px,6vw,36px)] font-bold leading-tight tracking-tight text-gray-900 md:text-3xl">
              FAQ
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 bg-blue md:ml-0" />
          </div>
          <div className="space-y-2">
            {items.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={item.q}
                  className="rounded-xl border-2 border-gray-100 bg-white shadow-sm transition-all hover:border-blue/50"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full p-5 text-left"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-sm font-bold leading-relaxed text-gray-900 md:text-base">
                        {item.q}
                      </span>
                      <span className="flex-shrink-0 text-xl font-bold text-gray-400">
                        {isOpen ? "−" : "+"}
                      </span>
                    </div>
                    {isOpen && (
                      <p className="mt-3 text-sm leading-relaxed text-gray-600 md:text-base">
                        {item.a}
                      </p>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
