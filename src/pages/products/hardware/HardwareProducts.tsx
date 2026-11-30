import PageHeroArtwork from "../../../components/PageHeroArtwork";
import RequestQuoteButton from "../../../components/RequestQuoteButton";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Cpu,
  HardDrive,
  Monitor,
  Network,
  Server,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../../components/Container";
import SectionHeading from "../../../components/SectionHeading";
import { hardwareCategories } from "../../../data/hardware";

const categoryIcons: Record<string, LucideIcon> = {
  computing: Monitor,
  computer: Monitor,
  networking: Network,
  network: Network,
  storage: HardDrive,
  security: ShieldCheck,
  peripherals: Cpu,
  infrastructure: Server,
  "it infrastructure": Server,
};

function getCategoryIcon(value: string): LucideIcon {
  return categoryIcons[value.toLowerCase()] ?? Boxes;
}

export default function HardwareProducts() {
  return (
    <div className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-[#07111f] py-28 text-white md:py-36 page-hero">
        <PageHeroArtwork variant="hardware" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(6,182,212,0.2),transparent_50%)]" />

        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300"
              >
                Hardware Products
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="mt-7 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
              >
                Technology That
                <span className="block bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                  Powers Possibilities.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="mt-7 max-w-xl text-base leading-8 text-slate-300"
              >
                Explore hardware categories that support business computing,
                connected workplaces, secure infrastructure, and dependable
                technology environments.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-9 flex flex-wrap gap-4"
              >
                <a
                  href="#hardware-categories"
                  className="inline-flex items-center gap-3 rounded-full bg-cyan-400 px-7 py-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  Explore Categories
                  <ArrowRight size={17} />
                </a>

                <RequestQuoteButton
                  className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-300"
                >
                  Request a Quote
                  <ArrowUpRight size={17} />
                </RequestQuoteButton>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center"
            >
              <div className="absolute inset-8 rounded-full border border-cyan-300/20" />
              <div className="absolute inset-16 rounded-full border border-blue-400/20" />
              <div className="absolute inset-24 rounded-full border border-cyan-300/20" />
              <div className="absolute h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />

              <div className="relative flex h-44 w-44 items-center justify-center rounded-[2rem] border border-cyan-300/30 bg-gradient-to-br from-slate-800 to-slate-950 shadow-[0_0_80px_rgba(6,182,212,0.15)]">
                <Cpu
                  size={88}
                  strokeWidth={1}
                  className="text-cyan-300"
                />
              </div>

              <div className="absolute right-8 top-12 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
                <Network size={27} className="text-blue-300" />
              </div>

              <div className="absolute bottom-12 left-5 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
                <HardDrive size={27} className="text-cyan-300" />
              </div>

              <div className="absolute bottom-8 right-12 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
                <ShieldCheck size={27} className="text-cyan-300" />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Hardware Categories */}
      <section id="hardware-categories" className="py-24 md:py-32">
        <Container>
          <SectionHeading
            title="Hardware Categories"
            description="Discover essential hardware categories designed to build capable, connected, and dependable IT environments."
          />

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {hardwareCategories.map((category, index) => {
              const Icon = getCategoryIcon(category.icon);

              return (
                <motion.article
                  key={category.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: (index % 3) * 0.1,
                  }}
                  whileHover={{ y: -7 }}
                  className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-cyan-200 hover:shadow-xl"
                >
                  <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-cyan-400/5 transition-transform duration-500 group-hover:scale-150" />

                  <div className="relative">
                    <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-cyan-300 transition-colors duration-300 group-hover:bg-cyan-400 group-hover:text-slate-950">
                      <Icon size={27} strokeWidth={1.7} />
                    </div>

                    <h3 className="text-xl font-semibold text-slate-900">
                      {category.title}
                    </h3>

                    <p className="mt-4 min-h-[76px] text-sm leading-7 text-slate-600">
                      {category.description}
                    </p>

                    <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                        Hardware Category
                      </span>

                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-all group-hover:bg-cyan-400 group-hover:text-slate-950">
                        <ArrowUpRight size={17} />
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Technology Approach */}
      <section className="bg-slate-50 py-24 md:py-28">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              

              <h2 className="text-3xl font-semibold leading-tight tracking-tight text-slate-950 md:text-4xl">
                The Right Hardware for Smarter Business Operations.
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-600">
                Strong IT environments begin with the right technology.
                Hardware choices should align with operational requirements,
                business priorities, and long-term growth.
              </p>

              <Link
                to="/hardware/solutions"
                className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-slate-950 transition hover:text-cyan-600"
              >
                Explore Hardware Solutions
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: Monitor,
                  title: "Computing",
                  description: "Technology for everyday productivity.",
                },
                {
                  icon: Network,
                  title: "Connectivity",
                  description: "Infrastructure for connected operations.",
                },
                {
                  icon: HardDrive,
                  title: "Data Storage",
                  description: "Storage foundations for business data.",
                },
                {
                  icon: ShieldCheck,
                  title: "IT Security",
                  description: "Hardware supporting secure environments.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <Icon
                      size={27}
                      strokeWidth={1.7}
                      className="text-cyan-600"
                    />

                    <h3 className="mt-5 font-semibold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      
    </div>
  );
}
