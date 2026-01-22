"use client";

import Image from "next/image";
import { useHeroMedia } from "../hooks/useHeroMedia";

export const Hero = () => {
  const { choice } = useHeroMedia();

  // Different images for mobile and desktop
  const heroBackground = {
    mobile: "/images/GAYHAIRYASS.png", // Mobile image
    desktop: "/images/herobgL1.png", // Desktop image
  } as const;

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden"
      style={{
        height: "clamp(560px, 77vh, 760px)",
        minHeight: "560px",
        maxHeight: "760px"
      }}
      // Desktop height constraints
      // Using CSS custom properties for responsive heights
    >
      {/* Hero Media Container */}
      <div className="absolute inset-0 w-full h-full">
        {/* Mobile Image */}
        <div className="md:hidden absolute inset-0 w-full h-full">
          <Image
            src={heroBackground.mobile}
            alt="Anchor straps on cable"
            fill
            priority
            sizes="100vw"
            className="pointer-events-none select-none object-cover"
            style={{ objectPosition: "50% 30%" }}
            aria-hidden
            quality={90}
          />
        </div>

        {/* Tablet Image */}
        <div className="hidden md:block lg:hidden absolute inset-0 w-full h-full">
          <Image
            src={heroBackground.desktop}
            alt="Anchor straps on cable"
            fill
            priority
            sizes="100vw"
            className="pointer-events-none select-none object-cover"
            style={{ objectPosition: "70% 40%" }}
            aria-hidden
            quality={90}
          />
        </div>

        {/* Desktop Image */}
        <div className="hidden lg:block absolute inset-0 w-full h-full">
          <Image
            src={heroBackground.desktop}
            alt="Anchor straps on cable"
            fill
            priority
            sizes="100vw"
            className="pointer-events-none select-none object-cover"
            style={{ objectPosition: "60% 45%" }}
            aria-hidden
            quality={90}
          />
        </div>

        {/* Subtle gradient overlay behind card */}
        {/* Mobile/Tablet: Bottom gradient */}
        <div className="lg:hidden absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
        {/* Desktop: Left-side gradient */}
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
      </div>

      {/* Mobile/Tablet: Bottom Card Overlay */}
      <div className="relative z-10 h-full flex flex-col justify-end lg:hidden">
        <div className="w-full px-4 pb-4 sm:px-6" style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}>
          {/* Hero Card - Compressed */}
          <div className="mx-auto w-full max-w-[90%] sm:max-w-md">
            <div className="rounded-xl border border-white/20 bg-white/10 backdrop-blur-md shadow-2xl p-3 sm:p-4">
              <div className="space-y-2.5">
                {/* Headline */}
                <h1 className="text-[clamp(24px,4.5vw,40px)] font-bold leading-[1.1] tracking-tight text-white">
                  TRAIN PAST GRIP FAILURE.
                </h1>

                {/* Description */}
                <p className="text-[clamp(13px,2.2vw,17px)] leading-snug text-white/95">
                  Metal D-ring wrist straps engineered for maximum cable efficiency.
                </p>

                {/* Hero CTAs */}
                <div className="flex flex-col gap-2 pt-1">
                  <a 
                    href="#buy" 
                    className="btn-primary btn-glow text-center text-sm font-bold min-h-[44px] flex items-center justify-center w-full"
                  >
                    BUY NOW
                  </a>
                  <a 
                    href="#solution" 
                    className="btn-outline btn-glow text-center text-sm font-bold min-h-[44px] flex items-center justify-center w-full border-white/30 text-white hover:bg-white/10 hover:border-white/50"
                  >
                    SEE HOW IT WORKS
                  </a>
                </div>

                {/* Hero Badges */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-white">
                    ✓ Fast Shipping
                  </span>
                  <span className="rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-white">
                    ✓ 30-Day Returns
                  </span>
                  <span className="rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-white">
                    ✓ Satisfaction Guarantee
                  </span>
                </div>

                {/* Hero Rating */}
                <div className="flex items-center gap-1.5 pt-0.5">
                  <div className="flex text-yellow-400">
                    <span className="text-[10px]">★★★★★</span>
                  </div>
                  <span className="text-[9px] font-medium text-white/90">(4.9) Trusted by lifters</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop: Left-Side Card */}
      <div className="hidden lg:flex relative z-10 h-full items-center">
        <div className="w-full px-8 xl:px-12">
          <div className="max-w-2xl">
            <div className="rounded-xl border border-white/20 bg-white/10 backdrop-blur-md shadow-2xl p-6 xl:p-8">
              <div className="space-y-4">
                {/* Headline */}
                <h1 className="text-[clamp(32px,4vw,48px)] font-bold leading-[1.1] tracking-[0.08em] text-white">
                  TRAIN PAST GRIP FAILURE.
                </h1>

                {/* Description */}
                <p className="text-lg leading-relaxed text-white/95 max-w-[32ch]">
                  Metal D-ring wrist straps engineered for maximum cable efficiency.
                </p>

                {/* Hero CTAs */}
                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                  <a 
                    href="#buy" 
                    className="btn-primary btn-glow text-center text-base font-bold min-h-[52px] flex items-center justify-center sm:w-auto sm:px-8"
                  >
                    BUY NOW
                  </a>
                  <a 
                    href="#solution" 
                    className="btn-outline btn-glow text-center text-base font-bold min-h-[52px] flex items-center justify-center border-white/30 text-white hover:bg-white/10 hover:border-white/50 sm:w-auto sm:px-8"
                  >
                    SEE HOW IT WORKS
                  </a>
                </div>

                {/* Hero Badges */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <span className="rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-white">
                    ✓ Fast Shipping
                  </span>
                  <span className="rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-white">
                    ✓ 30-Day Returns
                  </span>
                  <span className="rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-white">
                    ✓ Satisfaction Guarantee
                  </span>
                </div>

                {/* Hero Rating */}
                <div className="flex items-center gap-2 pt-1">
                  <div className="flex text-yellow-400">
                    <span className="text-sm">★★★★★</span>
                  </div>
                  <span className="text-xs font-medium text-white/90">(4.9) Trusted by lifters</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
