
import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  duration?: number;
  once?: boolean;
  amount?: number;
  as?: "div" | "section" | "article";
}

const directions = {
  up: { x: 0, y: 35 },
  down: { x: 0, y: -35 },
  left: { x: 35, y: 0 },
  right: { x: -35, y: 0 },
};

export default function AnimatedSection({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 0.7,
  once = true,
  amount = 0.2,
  as = "section",
}: AnimatedSectionProps) {
  const variants: Variants = {
    hidden: {
      opacity: 0,
      ...directions[direction],
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const MotionTag = {
    div: motion.div,
    section: motion.section,
    article: motion.article,
  }[as];

  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={{
        once,
        amount,
        margin: "0px 0px -50px 0px",
      }}
      variants={variants}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
