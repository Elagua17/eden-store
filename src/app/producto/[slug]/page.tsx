import React from "react";
import { notFound } from "next/navigation";
import { ProductDetailView } from "@/components/ProductDetailView";
import { ProductCard } from "@/components/ProductCard";
import { Footer } from "@/components/Footer";
import { getCatalogProducts, getProductBySlug } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, allProducts] = await Promise.all([
    getProductBySlug(slug),
    getCatalogProducts(false),
  ]);

  if (!product) {
    notFound();
  }

  const related = allProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <>
      <ProductDetailView product={product} />

      {related.length > 0 && (
        <section className="border-t border-[#EAE8E3] bg-[#F5F3EE]/50">
          <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#4A4A4A]">
              También en la colección
            </p>
            <h2 className="mt-2 font-display text-2xl font-black uppercase tracking-[-0.02em] text-[#111111]">
              Completá el look
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
              {related.map((item, idx) => (
                <ProductCard key={item.id} product={item} index={idx} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </>
  );
}
