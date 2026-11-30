import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface RequestQuoteButtonProps {
  children: ReactNode;
  className?: string;
}

export default function RequestQuoteButton({
  children,
  className = "",
}: RequestQuoteButtonProps) {
  return (
    <Link to="/contact/quote" className={className}>
      {children}
    </Link>
  );
}
