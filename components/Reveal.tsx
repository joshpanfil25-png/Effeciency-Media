"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  // "rise" = subtle upward fade-in (default). "fade" = opacity only.
  as?: "div" | "section" | "li" | "article" | "header" | "footer" | "h1" | "h2" | "p" | "span";
  variant?: "rise" | "fade";
  amount?: number;
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
  as = "div",
  variant = "rise",
  amount = 0.18,
}: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;

  const variants: Variants = reduce
    ? { hidden: { opacity: 1, y: 0 }, show: { opacity: 1, y: 0 } }
    : variant === "fade"
      ? {
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { duration: 0.7, ease: [0.2, 0.65, 0.2, 1], delay } },
        }
      : {
          hidden: { opacity: 0, y: 18 },
          show: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.7, ease: [0.2, 0.65, 0.2, 1], delay },
          },
        };

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={variants}
    >
      {children}
    </MotionTag>
  );
}
