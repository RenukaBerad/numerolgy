import { useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * Custom hook for parallax scrolling effects
 * @param speed - Multiplier for parallax speed (0-1, lower = faster parallax)
 * @returns object with y position transform
 */
export const useParallax = (speed: number = 0.5) => {
  const ref = useRef(null);
  const { scrollY } = useScroll();

  const y = useTransform(scrollY, (value) => value * speed);

  return { ref, y };
};

/**
 * Custom hook for scroll-triggered animations
 * @param margin - Margin before element enters viewport to trigger animation
 * @returns object with ref and y/opacity transforms
 */
export const useScrollTrigger = () => {
  const ref = useRef(null);
  const { scrollY } = useScroll();

  // Basic scroll-based animation transforms
  const y = useTransform(scrollY, (value) => Math.min(value * 0.1, 40));

  return { ref, y };
};
