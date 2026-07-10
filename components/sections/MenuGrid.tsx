"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MENU_DATA, MENU_CATEGORIES } from "@/lib/menu-data";
import { SECTION_PADDING, FADE_UP_VARIANT, STAGGER_CONTAINER } from "@/lib/theme";

export default function MenuGrid() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filteredMenu = activeCategory === "Semua" 
    ? MENU_DATA 
    : MENU_DATA.filter(item => item.category === activeCategory);

  return (
    <section className={`bg-neutral-50 ${SECTION_PADDING.y} ${SECTION_PADDING.x}`}>
      <motion.div 
        variants={STAGGER_CONTAINER}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-7xl mx-auto"
      >
        
        {/* Header */}
        <motion.div variants={FADE_UP_VARIANT} className="text-center mb-12">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-4">
            Menu Pilihan Kami
          </h2>
          <p className="font-lato text-neutral-600 text-lg">
            Dibuat dengan bahan berkualitas dan penuh cinta untuk menemani hari Anda.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div variants={FADE_UP_VARIANT} className="flex overflow-x-auto hide-scrollbar space-x-3 md:justify-center mb-12 pb-2">
          {MENU_CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`whitespace-nowrap px-6 py-2.5 rounded-full font-lato font-bold transition-all duration-300 ${
                activeCategory === category
                  ? "bg-primary text-white shadow-md"
                  : "bg-white text-primary border border-neutral-200 hover:border-primary hover:bg-neutral-100"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Grid Cards */}
        <motion.div 
          key={activeCategory} // Force re-animation when category changes
          variants={STAGGER_CONTAINER}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredMenu.map(item => (
            <motion.div 
              variants={FADE_UP_VARIANT}
              key={item.id} 
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group flex flex-col border border-neutral-100"
            >
              {/* Image Container */}
              <div className="relative w-full h-64 overflow-hidden bg-neutral-200">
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
                <p className="font-lato text-neutral-600 text-sm leading-relaxed mt-auto">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Fallback empty state */}
        {filteredMenu.length === 0 && (
          <motion.div variants={FADE_UP_VARIANT} className="text-center py-20">
            <p className="font-lato text-neutral-500 text-lg">Tidak ada menu untuk kategori ini.</p>
          </motion.div>
        )}

      </motion.div>
    </section>
  );
}
