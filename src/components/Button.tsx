
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline" | "text";
  size?: "sm" | "md" | "lg";
  showArrow?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

const variants = {
  primary:
    "bg-brand-gradient text-white border border-[#00BFFF] hover:brightness-110",
  secondary:
    "bg-white text-slate-950 border border-white hover:bg-slate-200 hover:border-slate-200",
  outline:
    "bg-transparent text-white border border-white/30 hover:border-[#00BFFF] hover:text-[#00BFFF]",
  text:
    "bg-transparent text-[#00BFFF] border border-transparent hover:text-[#00BFFF]",
};

const sizes = {
  sm: "px-4 py-2.5 text-sm",
  md: "px-6 py-3.5 text-sm sm:text-base",
  lg: "px-8 py-4 text-base",
};

export default function Button({
  children,
  to,
  href,
  onClick,
  variant = "primary",
  size = "md",
  showArrow = false,
  className = "",
  type = "button",
  disabled = false,
}: ButtonProps) {
  const classes = `
    inline-flex items-center justify-center gap-2
    rounded-full font-semibold tracking-wide
    transition-colors duration-300
    focus-visible:outline-none focus-visible:ring-2
    focus-visible:ring-[#00BFFF] focus-visible:ring-offset-2
    focus-visible:ring-offset-slate-950
    disabled:pointer-events-none disabled:opacity-50
    ${variants[variant]}
    ${sizes[size]}
    ${className}
  `;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <motion.span
          className="inline-flex"
          whileHover={{ x: 4, y: -2 }}
          transition={{ duration: 0.2 }}
        >
          <ArrowUpRight size={18} strokeWidth={2} />
        </motion.span>
      )}
    </>
  );

  if (to) {
    return (
      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
        <Link
          to={to}
          className={classes}
          aria-disabled={disabled}
          onClick={disabled ? (event) => event.preventDefault() : undefined}
        >
          {content}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.a
        href={disabled ? undefined : href}
        className={classes}
        whileHover={disabled ? undefined : { y: -2 }}
        whileTap={disabled ? undefined : { scale: 0.97 }}
        aria-disabled={disabled}
        onClick={disabled ? (event) => event.preventDefault() : undefined}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      whileHover={disabled ? undefined : { y: -2 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
    >
      {content}
    </motion.button>
  );
}
