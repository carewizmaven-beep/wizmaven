import { createContext, useContext } from "react";

interface TalkModalContextValue {
  openTalkModal: () => void;
}

export const TalkModalContext =
  createContext<TalkModalContextValue | null>(null);

export function useTalkModal() {
  const context = useContext(TalkModalContext);

  if (!context) {
    throw new Error("useTalkModal must be used within TalkModalProvider");
  }

  return context;
}
