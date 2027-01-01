"use client";

import React, { useRef } from "react";
import { ArrowDownRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export function Hero() {
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Subtle editorial parallax on background image & copy
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const opacityOut = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  // Magnetic CTA button spring
  const btnX = useMotionValue(0);
  const btnY = useMotionValue(0);
  const smoothX = useSpring(btnX, { stiffness: 220, damping: 18 });
  const smoothY = useSpring(btnY, { stiffness: 220, damping: 18 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    btnX.set(relX * 0.22);
    btnY.set(relY * 0.22);
  };

  const handleMouseLeave = () => {
    btnX.set(0);
    btnY.set(0);
  };

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[92vh] md:min-h-screen w-full items-end md:items-center overflow-hidden bg-[#F5F3EE]"
    >
      {/* Background Editorial Image with Slow Zoom + Parallax */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 z-0 overflow-hidden"
      >
        <img
          src="/images/hero-editorial.jpg"
          alt="EDÉN. Campaña Editorial Minimalista"
          className="h-full w-full object-cover object-[70%_25%] md:object-center animate-slow-zoom"
        />
        {/* Soft left-to-right gradient for effortless readability while preserving studio brightness */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#F5F3EE]/95 via-[#F5F3EE]/45 to-transparent md:bg-gradient-to-r md:from-[#F5F3EE]/92 md:via-[#F5F3EE]/45 md:to-transparent" />
      </motion.div>

      {/* Editorial Foreground Content */}
      <motion.div
        style={{ y: textY, opacity: opacityOut }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-16 pt-28 md:px-10 md:py-24"
      >
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.26em] text-[#4A4A4A]"
          >
            <span className="inline-block h-[1px] w-7 bg-[#111111]" />
            Cápsula 01 · Streetwear Contemporáneo
          </motion.p>

          {/* Kinetic Masked Title */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="font-display text-[58px] sm:text-[78px] md:text-[98px] font-black uppercase leading-[0.88] tracking-[-0.05em] text-[#111111]"
            >
              EDÉN.
            </motion.h1>
          </div>

          <div className="overflow-hidden mt-3">
            <motion.p
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.22 }}
              className="text-base sm:text-lg font-light leading-relaxed text-[#4A4A4A] max-w-md"
            >
              Siluetas puras en algodón de alto gramaje. Diseñadas con propósito,
              equilibrio y espacio negativo.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.38 }}
            className="mt-9 flex flex-wrap items-center gap-5"
          >
            <motion.a
              href="#catalogo"
              style={{ x: smoothX, y: smoothY }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-3 bg-[#111111] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white transition-colors hover:bg-[#223D30]"
            >
              Explorar Colección
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                strokeWidth={1.5}
              />
            </motion.a>

            <a
              href="#top-crop"
              className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#111111] underline underline-offset-8 decoration-[#D6D4CE] hover:decoration-[#111111] transition-colors"
            >
              Ver Línea Mujer
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Editorial Metadata */}
      <div className="pointer-events-none absolute bottom-6 right-10 hidden md:flex items-center gap-6 text-[10px] uppercase tracking-[0.24em] text-[#4A4A4A]">
        <span>280 GSM Heavy Cotton</span>
        <span className="h-1 w-1 rounded-full bg-[#C99A49]" />
        <span>Buenos Aires</span>
      </div>
    </section>
  );
}
