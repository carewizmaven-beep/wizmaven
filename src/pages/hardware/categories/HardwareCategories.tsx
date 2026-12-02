import PageHeroArtwork from "../../../components/PageHeroArtwork";
import RequestQuoteButton from "../../../components/RequestQuoteButton";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  CheckCircle2,
  Cpu,
  HardDrive,
  Network,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../../components/Container";
import SectionHeading from "../../../components/SectionHeading";
import { hardwareCategories } from "../../../data/hardware";

const categoryIcons = [Cpu, Network, HardDrive, ShieldCheck, Boxes, Sparkles];

const categoryDescriptions = [
  "Computing devices and systems that support everyday business productivity and digital operations.",
  "Networking equipment and connectivity infrastructure for reliable communication and collaboration.",
  "Storage solutions and data infrastructure to support business information and digital workloads.",
  "Security-focused hardware for monitoring, protection, and safer technology environments.",
  "Workplace peripherals and accessories that support efficient day-to-day operations.",
  "Infrastructure equipment designed to support dependable and scalable IT environments.",
];

export default function HardwareCategories() {
  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-slate-950 py-24 text-white md:py-32 page-hero">
        <PageHeroArtwork variant="hardware-categories" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(6,182,212,0.3),transparent_55%)]" />
        <div className="absolute -right-32 top-10 -z-10 h-80 w-80 rounded-full bg-[#0060DF]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 -z-10 h-80 w-80 rounded-full bg-[#EFFAFF]/10 blur-3xl" />

        <Container>
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <Link
              to="/what-we-do/hardware"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#00BFFF] transition hover:text-[#00BFFF]"
            >
              <ArrowRight className="rotate-180" size={16} />
              Back to Hardware & Infrastructure
            </Link>

            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Explore Our Hardware Categories.
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300 md:text-xl">
              Discover hardware technologies across computing, networking,
              storage, security, peripherals, and infrastructure.
            </p>

            <p className="mt-5 max-w-2xl leading-8 text-slate-400">
              Explore the different technology areas that help organizations
              establish and maintain their business IT environments.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#categories"
                className="inline-flex items-center gap-3 rounded-full bg-brand-gradient px-7 py-4 font-semibold text-[#020617] transition hover:brightness-110"
              >
                Browse Categories
                <ArrowRight size={18} />
              </a>

              <RequestQuoteButton
                className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition hover:border-[#00BFFF] hover:bg-[#020617]/40"
              >
                Let's Talk
                <ArrowUpRight size={18} />
              </RequestQuoteButton>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Introduction */}
      <section className="bg-white py-20 md:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading
              title="Technology for Every Part of Your Business."
              description="Different business environments require different types of hardware. Explore our categories to understand the technology areas that can support your organization."
              align="center"
            />
          </div>
        </Container>
      </section>

      {/* Categories Grid */}
      <section id="categories" className="bg-slate-50 py-20 md:py-28">
        <Container>
          <SectionHeading
            title="Explore the Right Technology Areas."
            description="Browse our hardware categories and discover the types of equipment used across modern business and IT environments."
            align="center"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {hardwareCategories.map((category, index) => {
              const Icon = categoryIcons[index % categoryIcons.length];

              return (
                <motion.article
                  key={category.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.07 }}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#A9EFFF] hover:shadow-xl hover:shadow-[#020617]/5"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#EFFAFF] text-[#0060DF] transition group-hover:bg-[#0060DF] group-hover:text-[#00BFFF]">
                    <Icon size={27} />
                  </div>

                  <h2 className="mt-6 text-xl font-bold text-slate-900">
                    {category.title}
                  </h2>

                  <p className="mt-3 leading-7 text-slate-600">
                    {category.description}
                  </p>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
                      Common Examples
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {category.examples.map((example) => (
                        <span
                          key={example}
                          className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600"
                        >
                          {example}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    to="/what-we-do/hardware/products"
                    className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-[#0060DF] transition hover:text-[#00439A]"
                  >
                    Explore Hardware Products
                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                    />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Why Categories Matter */}
      <section className="bg-white py-20 md:py-28">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <SectionHeading
                title="Choose Hardware Around Your Requirements."
                description="Understanding hardware categories makes it easier to identify the technology needed for different business functions."
              />

              <div className="mt-8 space-y-5">
                {[
                  "Identify the technology requirements of your organization.",
                  "Understand the role of different hardware components.",
                  "Consider compatibility with your existing IT environment.",
                  "Plan for future operational and infrastructure needs.",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      size={21}
                      className="mt-0.5 shrink-0 text-[#0060DF]"
                    />
                    <p className="leading-7 text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl bg-slate-950 p-8 text-white md:p-10"
            >
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#00BFFF]">
                <Network size={28} />
              </div>

              

              <h3 className="text-3xl font-bold leading-snug">
                Every component plays a role in your IT environment.
              </h3>

              <p className="mt-5 leading-8 text-slate-300">
                Computing, networking, storage, and infrastructure work
                together to support the technology systems businesses rely on
                every day.
              </p>

              <Link
                to="/what-we-do/hardware/solutions"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-[#00BFFF] transition hover:text-[#00BFFF]"
              >
                Explore Hardware Solutions
                <ArrowUpRight size={18} />
              </Link>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Additional Category Information */}
      <section className="bg-slate-50 py-20 md:py-24">
        <Container>
          <SectionHeading
            title="Explore Different Areas of Hardware Technology."
            description="Each category contributes to a different part of a modern business technology environment."
            align="center"
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {categoryDescriptions.map((description, index) => (
              <div
                key={description}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <span className="text-sm font-bold text-[#0060DF]">
                  CATEGORY 0{index + 1}
                </span>
                <p className="mt-4 leading-7 text-slate-600">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      
    </main>
  );
}
