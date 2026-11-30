
import type { ReactNode } from "react";

interface InnerPageLayoutProps {
  children: ReactNode;
  className?: string;
}

export default function InnerPageLayout({
  children,
  className = "",
}: InnerPageLayoutProps) {
  return (
    <div className={`relative min-h-screen overflow-hidden bg-white ${className}`}>
      {children}
    </div>
  );
}
