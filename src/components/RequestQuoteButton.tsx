import type { ReactNode } from "react";
import { useTalkModal } from "./TalkModalContext";

interface RequestQuoteButtonProps {
  children: ReactNode;
  className?: string;
}

export default function RequestQuoteButton({
  children,
  className = "",
}: RequestQuoteButtonProps) {
  const { openTalkModal } = useTalkModal();

  return (
    <button type="button" onClick={openTalkModal} className={className}>
      {children}
    </button>
  );
}
