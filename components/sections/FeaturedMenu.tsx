"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll } from "framer-motion";
import { getFeaturedMenu } from "@/lib/menu-data";
import { SECTION_PADDING, FADE_UP_VARIANT, STAGGER_CONTAINER } from "@/lib/theme";
import { useScrollOverflowMask } from "@/lib/hooks/use-scroll-mask";

export default function FeaturedMenu() {
  const featuredMenu = getFeaturedMenu();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollXProgress } = useScroll({ container: containerRef });
  const maskImage = useScrollOverflowMask(scrollXProgress);

  return (
    <section className={`bg-white ${SECTION_PADDING.y}`}>
      <motion.div 
        variants={STAGGER_CONTAINER}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={FADE_UP_VARIANT} className={`text-center mb-12 ${SECTION_PADDING.x}`}>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-4">
            Menu Unggulan
          </h2>
          <p className="font-lato text-neutral-600 text-lg">
            Pilihan favorit pelanggan kami yang wajib Anda coba.
          </p>
        </motion.div>

        {/* Scrollable Container with Masking */}
        <motion.div variants={FADE_UP_VARIANT} className="relative w-full">
          {/* We apply mask to an outer wrapper so it covers the scrollable area uniformly */}
          <motion.div 
            style={{ 
              maskImage, 
              WebkitMaskImage: maskImage 
            }}
            className="w-full"
          >
            <div 
              ref={containerRef}
              className={`flex overflow-x-auto hide-scrollbar snap-x snap-mandatory gap-6 py-4 px-6 md:px-12`}
            >
              {featuredMenu.map((item) => (
                <div 
                  key={item.id} 
                  className="w-[280px] md:w-[320px] flex-shrink-0 snap-center md:snap-start bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group flex flex-col border border-neutral-100"
                >
                  {/* Image Container */}
                  <div className="relative w-full h-56 overflow-hidden bg-neutral-200">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  
                  {/* Card Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-playfair text-xl font-bold text-primary leading-tight pr-4">
                        {item.name}
                      </h3>
                      <span className="font-lato font-bold text-accent whitespace-nowrap bg-accent/10 px-3 py-1 rounded-full text-sm">
                        {item.price}
                      </span>
                    </div>
                    <p className="font-lato text-neutral-600 text-sm leading-relaxed mt-auto line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

      </motion.div>
    </section>
  );
}
