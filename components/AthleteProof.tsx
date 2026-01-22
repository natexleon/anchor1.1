"use client";

import { ImagePlaceholder } from "./ImagePlaceholder";

export const AthleteProof = () => {
  const proofImage = "/images/solutiongbg.png";

  return (
    <section id="testimony" className="py-12 bg-white md:py-16">
      <div className="mx-auto w-full max-w-[420px] px-5 sm:max-w-2xl sm:px-6 lg:max-w-6xl lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 md:items-center md:gap-12">
          <div className="aspect-video w-full overflow-hidden rounded-3xl border-2 border-gray-200 bg-gray-50 shadow-lg">
            <ImagePlaceholder
              src={proofImage}
              alt="Athlete demo still with ANCHOR straps"
            />
          </div>
          <div className="space-y-4">
            <p className="text-[clamp(20px,5vw,28px)] font-bold leading-tight text-gray-900 md:text-2xl">
              "MY GRIP USED TO BE THE LIMITER. NOT ANYMORE."
            </p>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-600">
              ALEX M. — STRENGTH COACH
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
