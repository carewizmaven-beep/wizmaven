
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
    "bg-cyan-400 text-slate-950 border border-cyan-400 hover:bg-cyan-300 hover:border-cyan-300",
  secondary:
    "bg-white text-slate-950 border border-white hover:bg-slate-200 hover:border-slate-200",
  outline:
    "bg-transparent text-white border border-white/30 hover:border-cyan-400 hover:text-cyan-300",
  text:
    "bg-transparent text-cyan-300 border border-transparent hover:text-white",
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
    focus-visible:ring-cyan-400 focus-visible:ring-offset-2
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
