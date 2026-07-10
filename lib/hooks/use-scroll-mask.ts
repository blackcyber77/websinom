"use client";

import { useMotionValue, useMotionValueEvent, animate, MotionValue } from "framer-motion";

export function useScrollOverflowMask(scrollXProgress: MotionValue<number>) {
  // Start with right edge faded (scroll at 0)
  const maskImage = useMotionValue(
    "linear-gradient(to right, black, black 90%, transparent)"
  );

  useMotionValueEvent(scrollXProgress, "change", (value) => {
    if (value === 0) {
      // At start: fade only on right
      animate(
        maskImage,
        "linear-gradient(to right, black, black 90%, transparent)",
        { duration: 0.3 }
      );
    } else if (value >= 0.99) {
      // At end: fade only on left (using 0.99 to account for rounding errors on some browsers)
      animate(
        maskImage,
        "linear-gradient(to right, transparent, black 10%, black)",
        { duration: 0.3 }
      );
    } else {
      // In middle: fade both left and right
      animate(
        maskImage,
        "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
        { duration: 0.3 }
      );
    }
  });

  return maskImage;
}
