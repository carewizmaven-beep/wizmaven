import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { TalkModalContext } from "./TalkModalContext";

interface TalkModalProviderProps {
  children: ReactNode;
}

export default function TalkModalProvider({
  children,
}: TalkModalProviderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const openTalkModal = useCallback(() => {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setSubmitted(false);
    setIsOpen(true);
  }, []);

  const closeTalkModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() => {
      dialogRef.current?.querySelector<HTMLInputElement>("input")?.focus();
    });
    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") closeTalkModal();
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, closeTalkModal]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const service = String(formData.get("service") ?? "General enquiry");
    const message = String(formData.get("message") ?? "");
    const phoneInput = event.currentTarget.elements.namedItem("phone");

    const phoneIsValid =
      /^\+?[0-9\s()-]+$/.test(phone.trim()) &&
      phone.replace(/\D/g, "").length >= 7 &&
      phone.replace(/\D/g, "").length <= 15;

    if (phoneInput instanceof HTMLInputElement && !phoneIsValid) {
      phoneInput.setCustomValidity(
        "Enter a valid phone number with 7 to 15 digits."
      );
      phoneInput.reportValidity();
      return;
    }

    const subject = encodeURIComponent(`Website enquiry - ${service}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nEnquiry: ${service}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:contact@wizmaven.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handleDialogKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      closeTalkModal();
      return;
    }

    if (event.key !== "Tab" || !dialogRef.current) return;

    const focusableElements = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'
      )
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (!dialogRef.current.contains(document.activeElement)) {
      event.preventDefault();
      firstElement?.focus();
    } else if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement?.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement?.focus();
    }
  };

  return (
    <TalkModalContext.Provider value={{ openTalkModal }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[2000] flex items-center justify-center overflow-y-auto bg-slate-950/65 p-4 backdrop-blur-md sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeTalkModal();
            }}
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="talk-modal-title"
              aria-describedby="talk-modal-description"
              onKeyDown={handleDialogKeyDown}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="relative my-auto w-full max-w-xl rounded-3xl border border-white/10 bg-slate-950 p-6 text-white shadow-2xl shadow-black/50 sm:p-9"
            >
              <button
                type="button"
                aria-label="Close Let's Talk form"
                onClick={closeTalkModal}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-300 transition hover:border-[#00BFFF]/50 hover:text-[#00BFFF]"
              >
                <X size={20} />
              </button>

              {submitted ? (
                <div className="py-8 text-center">
                  <CheckCircle2
                    size={48}
                    className="mx-auto text-[#00BFFF]"
                    aria-hidden="true"
                  />
                  <h2
                    id="talk-modal-title"
                    className="mt-5 text-2xl font-semibold"
                  >
                    Your email app should open
                  </h2>
                  <p
                    id="talk-modal-description"
                    className="mt-3 leading-7 text-slate-300"
                  >
                    Review the enquiry draft there and send it to our team.
                  </p>
                  <button
                    type="button"
                    onClick={closeTalkModal}
                    className="mt-7 rounded-full bg-brand-gradient px-6 py-3 font-semibold text-slate-950 transition hover:brightness-110"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <>
                  <div className="pr-10">
                    <h2
                      id="talk-modal-title"
                      className="text-3xl font-semibold tracking-tight sm:text-4xl"
                    >
                      Let&apos;s Talk
                    </h2>
                    <p
                      id="talk-modal-description"
                      className="mt-3 text-sm leading-6 text-slate-300 sm:text-base"
                    >
                      Tell us a little about what you need. We&apos;ll help you
                      find the right next step.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block text-sm font-medium text-slate-200">
                        Name <span className="bg-gradient-to-r from-[#006DFA] to-[#00BFFF] bg-clip-text text-transparent">*</span>
                        <input
                          autoComplete="name"
                          name="name"
                          required
                          minLength={2}
                          maxLength={100}
                          className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-[#00BFFF] focus:ring-2 focus:ring-[#00BFFF]/20"
                          placeholder="Your name"
                        />
                      </label>

                      <label className="block text-sm font-medium text-slate-200">
                        Email <span className="bg-gradient-to-r from-[#006DFA] to-[#00BFFF] bg-clip-text text-transparent">*</span>
                        <input
                          autoComplete="email"
                          name="email"
                          type="email"
                          required
                          maxLength={254}
                          className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-[#00BFFF] focus:ring-2 focus:ring-[#00BFFF]/20"
                          placeholder="you@example.com"
                        />
                      </label>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block text-sm font-medium text-slate-200">
                        Phone <span className="bg-gradient-to-r from-[#006DFA] to-[#00BFFF] bg-clip-text text-transparent">*</span>
                        <input
                          autoComplete="tel"
                          name="phone"
                          type="tel"
                          required
                          onChange={(event) =>
                            event.currentTarget.setCustomValidity("")
                          }
                          className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-[#00BFFF] focus:ring-2 focus:ring-[#00BFFF]/20"
                          placeholder="+91 120 654 6094"
                        />
                      </label>

                      <label className="block text-sm font-medium text-slate-200">
                        Enquiry type <span className="bg-gradient-to-r from-[#006DFA] to-[#00BFFF] bg-clip-text text-transparent">*</span>
                        <select
                          name="service"
                          required
                          defaultValue=""
                          className="mt-2 w-full rounded-xl border border-white/15 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-[#00BFFF] focus:ring-2 focus:ring-[#00BFFF]/20"
                        >
                          <option value="" disabled>
                            Choose a topic
                          </option>
                          <option>General enquiry</option>
                          <option>IT consulting</option>
                          <option>Software or web development</option>
                          <option>Hardware solutions</option>
                          <option>Cloud or infrastructure</option>
                          <option>Cybersecurity or support</option>
                          <option>Other</option>
                        </select>
                      </label>
                    </div>

                    <label className="block text-sm font-medium text-slate-200">
                      How can we help? <span className="bg-gradient-to-r from-[#006DFA] to-[#00BFFF] bg-clip-text text-transparent">*</span>
                      <textarea
                        name="message"
                        required
                        minLength={10}
                        maxLength={2000}
                        rows={4}
                        className="mt-2 w-full resize-y rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-[#00BFFF] focus:ring-2 focus:ring-[#00BFFF]/20"
                        placeholder="Share a few details about your project or question"
                      />
                    </label>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-6 py-3.5 font-semibold text-slate-950 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                    >
                      Send enquiry
                      <ArrowRight size={18} />
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </TalkModalContext.Provider>
  );
}
