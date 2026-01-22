import { notFound } from "next/navigation";
import { getProductByHandle } from "../../../lib/shopify";
import { CartProvider } from "../../../components/CartContext";
import { CartDrawer } from "../../../components/CartDrawer";
import { Header } from "../../../components/Header";
import { ProductDisplay } from "../../../components/ProductDisplay";
import { BuyModule } from "../../../components/BuyModule";
import { StickyBuyBar } from "../../../components/StickyBuyBar";

type ProductPageProps = {
  params: Promise<{ handle: string }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { handle } = await params;
  const product = await getProductByHandle(handle);

  console.log("[ProductPage] Handle:", handle);
  console.log("[ProductPage] Product:", product ? "Found" : "Not found");
  if (product) {
    console.log("[ProductPage] Product title:", product.title);
    console.log("[ProductPage] Images count:", product.images.length);
    console.log("[ProductPage] Variants count:", product.variants.length);
  }

  if (!product) {
    notFound();
  }

  return (
    <CartProvider>
      <Header />
      <main>
        {/* Debug banner - should always show if we get here */}
        <div className="bg-yellow-200 border-4 border-yellow-600 p-6 text-center sticky top-0 z-50">
          <p className="text-lg font-bold text-black">🔍 DEBUG: ProductPage Rendered</p>
          <p className="text-sm text-black">Handle: <strong>{handle}</strong></p>
          <p className="text-sm text-black">Product: <strong>{product ? product.title : "NULL"}</strong></p>
          <p className="text-xs text-black mt-2">If you see this, the page is loading. ProductDisplay should be below.</p>
        </div>
        
        {product ? (
          <>
            <ProductDisplay product={product} />
            <BuyModule product={product} />
            <StickyBuyBar product={product} />
          </>
        ) : (
          <div className="section-pad">
            <p className="text-red-500 text-xl">Error: Product is null but page rendered</p>
          </div>
        )}
      </main>
      <CartDrawer />
    </CartProvider>
  );
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { handle } = await params;
  const product = await getProductByHandle(handle);

  if (!product) {
    return {
      title: "Product Not Found"
    };
  }

  return {
    title: `${product.title} | ANCHOR`,
    description: product.description
  };
}
