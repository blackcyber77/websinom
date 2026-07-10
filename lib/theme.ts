/**
 * Animasi konstan yang digunakan bersama Framer Motion.
 * Digunakan agar seluruh interaksi animasi di website seragam.
 */
export const ANIMATION_DURATION = 0.6; // dalam detik
export const STAGGER_DELAY = 0.15; // delay antar elemen children

// Easing cubic-bezier lembut dan elegan khas premium website
export const EASING = [0.22, 1, 0.36, 1] as const;

// Helper variants untuk Framer Motion agar mudah di-reuse
export const FADE_UP_VARIANT = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: ANIMATION_DURATION,
      ease: EASING,
    },
  },
};

export const STAGGER_CONTAINER = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: STAGGER_DELAY,
    },
  },
};

/**
 * Padding classes helper untuk keseragaman section.
 * Bisa digunakan dalam string interpolations (clsx/tailwind-merge).
 */
export const SECTION_PADDING = {
  // Penggunaan: <section className={`w-full ${SECTION_PADDING.y}`}>
  y: "py-section-sm md:py-section-md lg:py-section-lg",
  x: "px-6 md:px-12 lg:px-24",
};
