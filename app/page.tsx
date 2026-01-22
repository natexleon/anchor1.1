import { getProductByHandle } from "../lib/shopify";
import { CartProvider } from "../components/CartContext";
import { CartDrawer } from "../components/CartDrawer";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { TrustStrip } from "../components/TrustStrip";
import { ProblemSection } from "../components/ProblemSection";
import { SolutionSection } from "../components/SolutionSection";
import { AthleteProof } from "../components/AthleteProof";
import { LifestyleGrid } from "../components/LifestyleGrid";
import { ProductDisplay } from "../components/ProductDisplay";
import { BuyModule } from "../components/BuyModule";
import { FaqSection } from "../components/FaqSection";
import { FinalCta } from "../components/FinalCta";
import { StickyBuyBar } from "../components/StickyBuyBar";

export default async function HomePage() {
  // Fetch product from Shopify
  // Product handle can be set via NEXT_PUBLIC_SHOPIFY_PRODUCT_HANDLE env var, or defaults to "anchor-straps"
  const productHandle = process.env.NEXT_PUBLIC_SHOPIFY_PRODUCT_HANDLE || "anchor-straps";
  const product = await getProductByHandle(productHandle);

  return (
    <CartProvider>
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        {product && <ProductDisplay product={product} />}
        <ProblemSection />
        <SolutionSection />
        <AthleteProof />
        <LifestyleGrid />
        {product && <StickyBuyBar product={product} />}
        <FaqSection />
        <FinalCta />
      </main>
      <CartDrawer />
    </CartProvider>
  );
}
