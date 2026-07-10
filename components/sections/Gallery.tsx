"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { GALLERY_DATA } from "@/lib/gallery-data";
import { SECTION_PADDING, FADE_UP_VARIANT, STAGGER_CONTAINER } from "@/lib/theme";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<typeof GALLERY_DATA[0] | null>(null);

  // Fungsi buka modal & nonaktifkan scroll di background
  const openModal = (img: typeof GALLERY_DATA[0]) => {
    setSelectedImage(img);
    document.body.style.overflow = "hidden";
  };

  // Fungsi tutup modal & aktifkan kembali scroll
  const closeModal = () => {
    setSelectedImage(null);
    document.body.style.overflow = "auto";
  };

  return (
    <section className={`bg-white ${SECTION_PADDING.y} ${SECTION_PADDING.x}`}>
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
            Galeri Kami
          </h2>
          <p className="font-lato text-neutral-600 text-lg">
            Jelajahi suasana dan momen istimewa di Sinom Coffee & Space.
          </p>
        </motion.div>

        {/* Masonry Grid (CSS Columns) */}
        <motion.div variants={STAGGER_CONTAINER} className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {GALLERY_DATA.map((img) => (
            <motion.div 
              variants={FADE_UP_VARIANT}
              key={img.id} 
              className="relative overflow-hidden rounded-xl cursor-pointer group break-inside-avoid bg-neutral-100"
              onClick={() => openModal(img)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                // Mengikuti instruksi: tidak memakai priority agar ter-lazy load otomatis
              />
              {/* Overlay hover effect untuk indikasi klik */}
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 text-white font-lato font-bold tracking-wide transition-opacity duration-300">
                  Lihat Foto
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Lightbox Modal Custom dengan Framer Motion */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-12"
            onClick={closeModal}
          >
            {/* Close Button */}
            <button 
              className="absolute top-6 right-6 md:top-8 md:right-8 text-white/70 hover:text-white transition-colors z-[110]"
              onClick={(e) => {
                e.stopPropagation();
                closeModal();
              }}
              aria-label="Tutup galeri"
            >
              <X size={36} />
            </button>

            {/* Modal Image Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full h-[80vh] flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()} // Supaya klik gambar tidak ikut menutup modal
            >
              <div className="relative w-full h-full">
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  fill
                  className="object-contain"
                  sizes="100vw"
                  priority // Gambar modal di-priority agar cepat muncul setelah diklik
                />
              </div>
              
              {/* Caption */}
              <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black to-transparent text-center">
                <p className="font-lato text-white text-lg md:text-xl font-medium drop-shadow-md">
                  {selectedImage.alt}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
