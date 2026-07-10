"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SECTION_PADDING, FADE_UP_VARIANT, STAGGER_CONTAINER, EASING } from "@/lib/theme";

export default function Hero() {
  return (
    <section className="relative w-full h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <motion.div 
        className="absolute inset-0 w-full h-full z-0 bg-neutral-900"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: EASING }}
      >
        <Image
          src="/images/hero-bg.webp"
          alt="Suasana Sinom Coffee & Space"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Overlay Dark Gradient - Ensures text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </motion.div>

      {/* Content */}
      <motion.div 
        variants={STAGGER_CONTAINER}
        initial="hidden"
        animate="show"
        className={`relative z-10 w-full flex flex-col items-center justify-center text-center text-white ${SECTION_PADDING.x}`}
      >
        <motion.h1 variants={FADE_UP_VARIANT} className="font-playfair text-4xl md:text-5xl lg:text-7xl font-bold mb-6 max-w-4xl leading-tight">
          Temukan Inspirasi di Setiap Seduhan
        </motion.h1>
        <motion.p variants={FADE_UP_VARIANT} className="font-lato text-lg md:text-xl text-neutral-200 mb-10 max-w-2xl leading-relaxed">
          Nikmati kopi premium dengan suasana yang dirancang khusus untuk kenyamanan dan produktivitas Anda.
        </motion.p>
        <motion.div variants={FADE_UP_VARIANT}>
          <Link 
            href="/menu"
            className="inline-flex items-center justify-center bg-accent hover:bg-accent-hover text-white font-lato font-bold tracking-wide uppercase px-8 py-4 rounded-sm transition-all duration-300 transform hover:scale-105 min-w-[200px]"
          >
            Lihat Menu
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
