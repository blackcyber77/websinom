"use client";

import { motion } from "framer-motion";
import { FEATURES_DATA } from "@/lib/features";
import { SECTION_PADDING, FADE_UP_VARIANT, STAGGER_CONTAINER } from "@/lib/theme";

export default function FeatureGrid() {
  return (
    <section className={`bg-white ${SECTION_PADDING.y} ${SECTION_PADDING.x}`}>
      <motion.div 
        variants={STAGGER_CONTAINER}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-7xl mx-auto flex flex-col items-center"
      >
        
        {/* Section Header */}
        <motion.div variants={FADE_UP_VARIANT} className="text-center mb-16 max-w-3xl">
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-primary mb-4">
            Lebih Dari Sekadar Tempat Ngopi
          </h2>
          <p className="font-lato text-neutral-600 text-lg md:text-xl">
            Kami merancang setiap sudut ruang dan fasilitas untuk memastikan kenyamanan produktivitas serta waktu bersantai Anda.
          </p>
        </motion.div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {FEATURES_DATA.map((feature, index) => {
            const IconComponent = feature.icon;
            
            return (
              <motion.div 
                key={index} 
                variants={FADE_UP_VARIANT}
                className="flex flex-col items-start p-8 bg-neutral-50 rounded-xl border border-neutral-100 hover:shadow-lg transition-all duration-300 group"
              >
                {/* Icon Container - Background Accent */}
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                  className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mb-6 text-white shadow-md cursor-default"
                >
                  <IconComponent size={32} />
                </motion.div>
                
                {/* Content */}
                <h3 className="font-playfair text-xl font-bold text-primary mb-3">
                  {feature.title}
                </h3>
                <p className="font-lato text-neutral-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
