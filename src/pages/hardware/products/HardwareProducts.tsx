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
  Monitor,
  Network,
  Search,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../../components/Container";
import SectionHeading from "../../../components/SectionHeading";
import { hardwareCategories } from "../../../data/hardware";

const productIcons = [Cpu, Network, HardDrive, ShieldCheck, Monitor, Boxes];

const productBenefits = [
  "Explore hardware options across different technology categories",
  "Understand common equipment used in business environments",
  "Identify hardware areas relevant to your IT requirements",
  "Plan technology purchases around operational needs",
];

export default function HardwareProucts() {
  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-slate-950 py-24 text-white md:py-32 page-hero">
        <PageHeroArtwork variant="hardware-products" />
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
              Explore Hardware Products.
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300 md:text-xl">
              Discover hardware equipment and technology options across
              computing, networking, storage, security, and infrastructure.
            </p>

            <p className="mt-5 max-w-2xl leading-8 text-slate-400">
              Find the hardware categories relevant to your organization and
              discuss your requirements with our team.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#hardware-products"
                className="inline-flex items-center gap-3 rounded-full bg-brand-gradient px-7 py-4 font-semibold text-[#020617] transition hover:brightness-110"
              >
                Explore Products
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
          <SectionHeading
            title="Technology Equipment for Modern Businesses."
            description="Explore the hardware that supports, operates and maintains modern business technology environments."
            align="center"
          />

          <div className="mx-auto mt-8 max-w-3xl text-center">
            <p className="leading-8 text-slate-600">
              From computing devices and networking equipment to storage and
              infrastructure components, selecting appropriate hardware helps
              organizations support their everyday technology requirements.
            </p>
          </div>
        </Container>
      </section>

      {/* Product Categories */}
      <section
        id="hardware-products"
        className="bg-slate-50 py-20 md:py-28"
      >
        <Container>
          <SectionHeading
            title="Explore Products by Category."
            description="Browse common hardware types within each technology category and identify areas relevant to your business."
            align="center"
          />

          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {hardwareCategories.map((category, index) => {
              const Icon = productIcons[index % productIcons.length];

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
                      Hardware Types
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
                    to="/contact"
                    className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-[#0060DF] transition hover:text-[#00439A]"
                  >
                    Enquire About This Category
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

      {/* Selection Guide */}
      <section className="bg-white py-20 md:py-28">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <SectionHeading
                title="Find Hardware That Fits Your Requirements."
                description="Choosing hardware involves understanding your business needs, existing infrastructure, and future technology plans."
              />

              <div className="mt-8 space-y-5">
                {productBenefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <CheckCircle2
                      size={21}
                      className="mt-0.5 shrink-0 text-[#0060DF]"
                    />
                    <p className="leading-7 text-slate-700">{benefit}</p>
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
                <Search size={28} />
              </div>

              

              <h3 className="text-3xl font-bold leading-snug">
                Start with your business requirements.
              </h3>

              <p className="mt-5 leading-8 text-slate-300">
                Tell us about your organization, technology environment, and
                hardware requirements. Our team can discuss suitable product
                categories and possible solutions.
              </p>

              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-[#00BFFF] transition hover:text-[#00BFFF]"
              >
                Discuss Your Requirements
                <ArrowUpRight size={18} />
              </Link>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Related Hardware Pages */}
      <section className="bg-slate-50 py-20 md:py-24">
        <Container>
          <SectionHeading
            title="Discover More About Our Hardware."
            description="Explore hardware categories, solutions, and support to understand the wider range of technology areas we cover."
            align="center"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Link
              to="/what-we-do/hardware/categories"
              className="group rounded-2xl border border-slate-200 bg-white p-8 transition hover:border-[#A9EFFF] hover:shadow-lg"
            >
              <Boxes size={30} className="text-[#0060DF]" />
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Hardware Categories
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Explore the different categories of hardware technology.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold text-[#0060DF]">
                Explore Categories
                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </span>
            </Link>

            <Link
              to="/what-we-do/hardware/solutions"
              className="group rounded-2xl border border-slate-200 bg-white p-8 transition hover:border-[#A9EFFF] hover:shadow-lg"
            >
              <Network size={30} className="text-[#0060DF]" />
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Hardware Solutions
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Discover hardware solution areas for business environments.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold text-[#0060DF]">
                Explore Solutions
                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </span>
            </Link>
          </div>
        </Container>
      </section>

      
    </main>
  );
}
