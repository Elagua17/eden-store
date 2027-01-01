import React from "react";
import { CatalogSection } from "@/components/CatalogSection";
import { Footer } from "@/components/Footer";
import { getCatalogProducts } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await getCatalogProducts(false);

  return (
    <>
      <CatalogSection products={products} />

      {/* Editorial Manifesto Band */}
      <section
        id="manifiesto"
        className="border-t border-[#EAE8E3] bg-[#F5F3EE]"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
          <div className="md:col-span-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C99A49]">
              Manifiesto EDÉN.
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase leading-[1.02] tracking-[-0.03em] text-[#111111]">
              Menos ruido.
              <br />
              Más propósito.
            </h2>
            <p className="mt-6 max-w-lg text-sm font-light leading-relaxed text-[#4A4A4A]">
              Cada prenda de EDÉN. nace desde la calma de las formas limpias y la
              solidez del algodón heavyweight 280 gsm. Paletas neutras, cortes
              estudiados y detalles sutiles pensados para perdurar temporada tras
              temporada.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#D6D4CE] pt-8">
              <div>
                <p className="font-display text-2xl font-black text-[#111111]">
                  280
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#4A4A4A]">
                  GSM Algodón
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-black text-[#111111]">
                  02
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#4A4A4A]">
                  Líneas Base
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-black text-[#111111]">
                  100%
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#4A4A4A]">
                  Confección Local
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-6 grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] overflow-hidden bg-[#EAE8E3]">
              <img
                src="/images/fabric-detail.jpg"
                alt="Detalle de tela algodón heavyweight EDÉN."
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden bg-[#EAE8E3] translate-y-6">
              <img
                src="/images/oversize-back.jpg"
                alt="Lookbook espalda EDÉN."
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
