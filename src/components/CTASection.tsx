
import { motion } from "framer-motion";
import Button from "./Button";
import Container from "./Container";
import { contactNavigation } from "../data/navigation";
import { useTalkModal } from "./TalkModalContext";

export default function CTASection() {
  const { openTalkModal } = useTalkModal();
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-950 px-6 py-12 shadow-xl shadow-slate-900/10 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#EFFAFF]/15 blur-[120px]" />
            <div className="absolute -bottom-48 -right-32 h-96 w-96 rounded-full bg-[#0060DF]/15 blur-[120px]" />
            <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:60px_60px]" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 mx-auto max-w-4xl text-center"
          >
            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Have a Technology Requirement?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Connect with our team to discuss your business goals and technology needs.
            </p>

            <div className="mt-8 flex justify-center">
              <Button onClick={openTalkModal} size="lg" showArrow>
                {contactNavigation.label}
              </Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
