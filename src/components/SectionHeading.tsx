
import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  light?: boolean;
}

export default function SectionHeading({
  title,
  description,
  align = "left",
  className = "",
  light = false,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`
        global-section-heading
        max-w-3xl
        ${isCentered ? "mx-auto text-center" : "text-left"}
        ${className}
      `}
    >
      {/* Main Heading */}
      <h2
        className={`
          global-heading
          text-3xl font-bold leading-[1.12] tracking-[-0.035em]
          sm:text-4xl lg:text-5xl
          ${light ? "heading-light text-white" : "text-slate-950"}
        `}
      >
        {title}
      </h2>

      {/* Description */}
      {description && (
        <p
          className={`
            mt-5 max-w-2xl text-base leading-8
            sm:text-lg
            ${isCentered ? "mx-auto" : ""}
            ${light ? "text-slate-300" : "text-slate-600"}
          `}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
