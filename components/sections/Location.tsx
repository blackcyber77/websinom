"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { SECTION_PADDING, FADE_UP_VARIANT, STAGGER_CONTAINER } from "@/lib/theme";

export default function Location() {
  return (
    <section className={`bg-neutral-50 ${SECTION_PADDING.y} ${SECTION_PADDING.x}`}>
      <motion.div 
        variants={STAGGER_CONTAINER}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={FADE_UP_VARIANT} className="text-center mb-12">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-4">
            Lokasi & Kontak
          </h2>
          <p className="font-lato text-neutral-600 text-lg">
            Temukan kami dan nikmati waktu santai Anda di Sinom Coffee & Space.
          </p>
        </motion.div>

        {/* Layout: Mobile (Stack, Map di atas), Desktop (Side by side) */}
        <motion.div 
          variants={FADE_UP_VARIANT}
          className="flex flex-col lg:flex-row gap-8 lg:gap-16 bg-white p-4 md:p-8 rounded-3xl shadow-sm border border-neutral-100"
        >
          
          {/* Map (Google Maps Embed) */}
          <div className="w-full lg:w-1/2 h-[400px] lg:h-auto min-h-[400px] rounded-2xl overflow-hidden bg-neutral-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126920.2405624747!2d106.7490409249028!3d-6.229746499999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x5371bf0fdad786a2!2sJakarta%2C%20Daerah%20Khusus%20Ibukota%20Jakarta!5e0!3m2!1sid!2sid!4v1714488316200!5m2!1sid!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Peta Lokasi Sinom Coffee"
            ></iframe>
          </div>

          {/* Info & Details */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center space-y-10 py-4 lg:py-8 lg:pr-8">
            
            {/* Alamat */}
            <div className="flex items-start space-x-5">
              <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center shrink-0 text-accent">
                <MapPin size={28} />
              </div>
              <div>
                <h3 className="font-playfair text-2xl font-bold text-primary mb-2">Alamat Lengkap</h3>
                <p className="font-lato text-neutral-600 leading-relaxed text-lg">
                  Jl. Kopi Harum No. 123<br />
                  Kecamatan Senopati, Jakarta Selatan<br />
                  DKI Jakarta 12345
                </p>
              </div>
            </div>

            {/* Jam Operasional */}
            <div className="flex items-start space-x-5">
              <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center shrink-0 text-accent">
                <Clock size={28} />
              </div>
              <div className="w-full">
                <h3 className="font-playfair text-2xl font-bold text-primary mb-2">Jam Operasional</h3>
                <div className="font-lato text-neutral-600 text-lg space-y-2">
                  <div className="flex justify-between w-full max-w-[240px] border-b border-neutral-100 pb-1">
                    <span className="font-medium">Senin - Kamis</span>
                    <span>08:00 - 22:00</span>
                  </div>
                  <div className="flex justify-between w-full max-w-[240px] border-b border-neutral-100 pb-1">
                    <span className="font-medium">Jumat - Sabtu</span>
                    <span>08:00 - 23:00</span>
                  </div>
                  <div className="flex justify-between w-full max-w-[240px] pb-1">
                    <span className="font-medium">Minggu</span>
                    <span>07:00 - 22:00</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Kontak & Reservasi */}
            <div className="flex items-start space-x-5">
              <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center shrink-0 text-accent">
                <Phone size={28} />
              </div>
              <div>
                <h3 className="font-playfair text-2xl font-bold text-primary mb-2">Kontak & Reservasi</h3>
                <p className="font-lato text-neutral-600 text-lg mb-4">
                  +62 812 3456 7890
                </p>
                <a 
                  href="https://wa.me/6281234567890" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-[#25D366] hover:bg-[#1EBE53] text-white font-lato font-bold tracking-wide px-6 py-3 rounded-full transition-all duration-300 shadow-sm hover:shadow-md transform hover:-translate-y-1"
                >
                  <MessageCircle size={22} className="mr-2" />
                  Chat via WhatsApp
                </a>
              </div>
            </div>

          </div>

        </motion.div>
      </motion.div>
    </section>
  );
}
