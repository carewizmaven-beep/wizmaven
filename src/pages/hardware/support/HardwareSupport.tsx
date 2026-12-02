import PageHeroArtwork from "../../../components/PageHeroArtwork";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Headphones,
  Settings,
  ShieldCheck,
  Wrench,
  ClipboardCheck,
  MonitorCheck,
  LifeBuoy,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../../components/Container";
import SectionHeading from "../../../components/SectionHeading";
import { hardwareSupportItems } from "../../../data/hardware";

const supportIcons = [
  Headphones,
  ClipboardCheck,
  Settings,
  Wrench,
];

const supportFeatures = [
  {
    icon: MonitorCheck,
    title: "Reliable Assistance",
    description:
      "Practical support to help maintain dependable hardware operations.",
  },
  {
    icon: ShieldCheck,
    title: "Business Continuity",
    description:
      "Hardware support focused on reducing operational disruptions.",
  },
  {
    icon: LifeBuoy,
    title: "Requirement-Based Support",
    description:
      "Support guidance aligned with your technology environment and needs.",
  },
];

export default function HardwareSupport() {
  return (
    <div className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-slate-950 py-24 text-white md:py-32 page-hero">
        <PageHeroArtwork variant="hardware-support" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(6,182,212,0.3),transparent_55%)]" />
        <div className="absolute -right-32 top-10 -z-10 h-80 w-80 rounded-full bg-[#0060DF]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 -z-10 h-80 w-80 rounded-full bg-[#EFFAFF]/10 blur-3xl" />

        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="mt-7 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
              >
                Support That Keeps
                <span className="block text-white">
                  Technology Moving.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="mt-7 max-w-xl text-base leading-8 text-slate-300"
              >
                Keep your technology environment dependable with hardware
                consultation, installation assistance, maintenance, and
                requirement-based technical support.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-9 flex flex-wrap gap-4"
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 rounded-full bg-brand-gradient px-7 py-4 text-sm font-semibold text-slate-950 transition hover:brightness-110"
                >
                  Get Support
                  <ArrowUpRight size={17} />
                </Link>

                <Link
                  to="/what-we-do/hardware/products"
                  className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:border-[#00BFFF] hover:text-[#00BFFF]"
                >
                  Explore Hardware
                  <ArrowRight size={17} />
                </Link>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center"
            >
              <div className="absolute inset-8 rounded-full border border-[#00BFFF]/20" />
              <div className="absolute inset-16 rounded-full border border-[#00BFFF]/20" />
              <div className="absolute inset-24 rounded-full border border-[#00BFFF]/20" />
              <div className="absolute h-64 w-64 rounded-full bg-[#00BFFF]/10 blur-3xl" />

              <div className="relative flex h-48 w-48 items-center justify-center rounded-[2rem] border border-[#00BFFF]/30 bg-gradient-to-br from-slate-800 to-slate-950 shadow-[0_0_80px_rgba(6,182,212,0.15)]">
                <Headphones
                  size={90}
                  strokeWidth={1}
                  className="bg-gradient-to-r from-[#006DFA] to-[#00BFFF] bg-clip-text text-transparent"
                />
              </div>

              <div className="absolute right-8 top-12 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
                <ShieldCheck size={27} className="bg-gradient-to-r from-[#006DFA] to-[#00BFFF] bg-clip-text text-transparent" />
              </div>

              <div className="absolute bottom-12 left-5 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
                <Wrench size={27} className="bg-gradient-to-r from-[#006DFA] to-[#00BFFF] bg-clip-text text-transparent" />
              </div>

              <div className="absolute bottom-8 right-12 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
                <Settings size={27} className="bg-gradient-to-r from-[#006DFA] to-[#00BFFF] bg-clip-text text-transparent" />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Support Services */}
      <section className="py-24 md:py-32">
        <Container>
          <SectionHeading
            title="Hardware Support for Every Stage"
            description="From selecting the right equipment to maintaining your technology environment, explore support services designed around your business requirements."
          />

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {hardwareSupportItems.map((item, index) => {
              const Icon = supportIcons[index % supportIcons.length];

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  whileHover={{ y: -7 }}
                  className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:border-[#A9EFFF] hover:shadow-xl"
                >
                  <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#00BFFF]/5 transition-transform duration-500 group-hover:scale-150" />

                  <div className="relative">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-[#00BFFF] transition-colors duration-300 group-hover:bg-[#00BFFF] group-hover:text-slate-950">
                      <Icon size={26} strokeWidth={1.7} />
                    </div>

                    <h3 className="mt-7 text-lg font-semibold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>

                    <div className="mt-7 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0060DF]">
                      Business Support
                      <ArrowUpRight size={15} />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Support Approach */}
      <section className="bg-slate-50 py-24 md:py-28">
        <Container>
          <SectionHeading
            title="Keeping Your IT Environment Dependable"
            description="Effective hardware support goes beyond resolving individual issues. It helps businesses maintain reliable technology and prepare for changing operational requirements."
          />

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {supportFeatures.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EFFAFF] text-[#0060DF]">
                    <Icon size={28} strokeWidth={1.7} />
                  </div>

                  <h3 className="mt-7 text-xl font-semibold text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      
    </div>
  );
}
