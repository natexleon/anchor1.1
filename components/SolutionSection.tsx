export const SolutionSection = () => (
  <section
    id="solution"
    className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white py-12 md:py-20"
  >
    <div className="mx-auto w-full max-w-[420px] px-5 sm:max-w-2xl sm:px-6 lg:max-w-6xl lg:px-8">
      <div className="space-y-8 md:space-y-10 lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center">
        {/* Text Content */}
        <div className="lg:order-2">
          <h2 className="text-[clamp(24px,6vw,36px)] font-bold leading-tight tracking-tight text-gray-900 md:text-3xl">
            A STRONGER CONNECTION CHANGES EVERYTHING
          </h2>
          <div className="mt-4 h-1 w-16 bg-blue" />
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-gray-700 md:text-base">
            <p>Traditional straps introduce movement where there shouldn't be any.</p>
            <p>
              ANCHOR eliminates flex at the connection point — keeping force exactly
              where it belongs.
            </p>
            <p>
              The result is more control on cables, more effective reps, and no
              wasted energy. When your grip is locked in, the muscle does the work —
              not your gear.
            </p>
          </div>
          <a 
            href="/video/athlete-demo.mp4" 
            className="btn-outline inline-flex mt-6 min-h-[48px] text-base font-bold"
          >
            SEE HOW IT WORKS
          </a>
        </div>

        {/* Image Column */}
        <div className="lg:order-1">
          <div className="relative w-full aspect-[4/3] overflow-hidden rounded-3xl border-2 border-gray-200 bg-gray-50 shadow-lg">
            <img
              src="/images/solutiongbg.png"
              alt="ANCHOR straps product diagram"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);
