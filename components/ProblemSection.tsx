import { ImagePlaceholder } from "./ImagePlaceholder";

export const ProblemSection = () => (
  <section className="py-12 bg-white md:py-16">
    <div className="mx-auto w-full max-w-[420px] px-5 sm:max-w-2xl sm:px-6 lg:max-w-6xl lg:px-8">
      <div className="space-y-8 md:space-y-10">
        <div className="text-center md:text-left">
          <h2 className="text-[clamp(24px,6vw,36px)] font-bold leading-tight tracking-tight text-gray-900 md:text-3xl">
            WHY TRADITIONAL STRAPS FAIL
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 bg-blue md:ml-0" />
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 md:gap-8">
          {[
            { src: "/images/herobgL1.png", label: "Flex kills force" },
            { src: "/images/herobgS1.png", label: "Grip fails first" },
            { src: "/images/solutiongbg.png", label: "Bleed power every rep" }
          ].map((item) => (
            <div
              key={item.src}
              className="group rounded-2xl border-2 border-gray-100 bg-white p-6 shadow-sm transition-all hover:border-blue/50 hover:shadow-md"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl mb-4">
                <ImagePlaceholder src={item.src} alt={item.label} />
              </div>
              <p className="text-base font-bold text-gray-900">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
