import { ImagePlaceholder } from "./ImagePlaceholder";

export const LifestyleGrid = () => (
  <section className="py-12 bg-gray-50 md:py-16">
    <div className="mx-auto w-full max-w-[420px] px-5 sm:max-w-2xl sm:px-6 lg:max-w-6xl lg:px-8">
      <div className="space-y-8">
        <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
          {[
            {
              src: "/images/ChatGPT_Image_Jan_20_2026_11_34_30_AM.png",
              alt: "Pulldown with straps visible"
            },
            {
              src: "/images/herobgL1.png",
              alt: "Seated row with straps visible"
            },
            {
              src: "/images/anchor-strap-product.png",
              alt: "ANCHOR wrist strap with carabiner and rope attachment"
            }
          ].map((image) => (
            <div key={image.src} className="aspect-[4/5] w-full overflow-hidden rounded-3xl border-2 border-gray-200 bg-white shadow-sm">
              <ImagePlaceholder src={image.src} alt={image.alt} />
            </div>
          ))}
        </div>
        <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-gray-700">
          BUILT FOR PEOPLE WHO TRAIN WITH INTENT.
        </p>
      </div>
    </div>
  </section>
);
