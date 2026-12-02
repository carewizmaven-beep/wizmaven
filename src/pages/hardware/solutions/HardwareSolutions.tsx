import PageHeroArtwork from "../../../components/PageHeroArtwork";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Building2,
  CheckCircle2,
  Cpu,
  HardDrive,
  Network,
  Server,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../../components/Container";
import SectionHeading from "../../../components/SectionHeading";

const hardwareSolutions = [
  {
    icon: Cpu,
    number: "01",
    title: "Computing Solutions",
    description:
      "Computing devices and systems designed to support business productivity, daily operations, and workplace requirements.",
    features: [
      "Business desktops and laptops",
      "Workstations and computing devices",
      "Workplace computing infrastructure",
    ],
  },
  {
    icon: Network,
    number: "02",
    title: "Networking Solutions",
    description:
      "Networking equipment and connectivity infrastructure that help organizations connect systems, users, and locations.",
    features: [
      "Network switches and routers",
      "Wireless networking equipment",
      "Business connectivity infrastructure",
    ],
  },
  {
    icon: HardDrive,
    number: "03",
    title: "Storage Solutions",
    description:
      "Storage technologies that support business data requirements, information management, and digital workloads.",
    features: [
      "Storage devices and drives",
      "Network storage solutions",
      "Business data storage infrastructure",
    ],
  },
  {
    icon: ShieldCheck,
    number: "04",
    title: "Security Hardware Solutions",
    description:
      "Hardware components that support security-focused technology environments and business infrastructure.",
    features: [
      "Security and monitoring devices",
      "Access control equipment",
      "Security infrastructure components",
    ],
  },
  {
    icon: Server,
    number: "05",
    title: "IT Infrastructure Solutions",
    description:
      "Infrastructure hardware that supports business systems, equipment deployment, and organized IT environments.",
    features: [
      "Servers and infrastructure equipment",
      "Racks and related accessories",
      "Power and infrastructure components",
    ],
  },
  {
    icon: Boxes,
    number: "06",
    title: "Workplace Hardware Solutions",
    description:
      "Hardware and peripheral equipment that support functional, productive business workspaces.",
    features: [
      "Monitors and display equipment",
      "Printers and peripherals",
      "Workplace accessories",
    ],
  },
];

const solutionBenefits = [
  "Hardware planning aligned with business requirements",
  "Technology options across key infrastructure areas",
  "Consideration of existing IT environments",
  "Support for organized technology deployment",
  "Hardware choices with future requirements in mind",
];

export default function HardwareSolutions() {
  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-slate-950 py-24 text-white md:py-32 page-hero">
        <PageHeroArtwork variant="hardware-solutions" />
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
              Hardware Solutions Tailored to Your Business.
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300 md:text-xl">
              Explore technology solutions across computing, networking,
              storage, security, and IT infrastructure.
            </p>

            <p className="mt-5 max-w-2xl leading-8 text-slate-400">
              Understand different hardware solution areas and discover
              technology options that can support your organization's
              operational requirements.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#solutions"
                className="inline-flex items-center gap-3 rounded-full bg-brand-gradient px-7 py-4 font-semibold text-[#020617] transition hover:brightness-110"
              >
                Explore Solutions
                <ArrowRight size={18} />
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition hover:border-[#00BFFF] hover:bg-[#020617]/40"
              >
                Discuss Your Requirements
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Introduction */}
      <section className="bg-white py-20 md:py-28">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <SectionHeading
                title="Technology That Supports Your Operations."
                description="The right hardware environment brings together devices, infrastructure, connectivity, and supporting equipment."
              />

              <p className="mt-6 leading-8 text-slate-600">
                Every business has different technology requirements. A
                suitable hardware approach considers the organization's
                current environment, operational priorities, and future
                infrastructure needs.
              </p>

              <Link
                to="/what-we-do/hardware/categories"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-[#0060DF] transition hover:text-[#00439A]"
              >
                Explore Hardware Categories
                <ArrowRight size={18} />
              </Link>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl bg-slate-950 p-8 text-white md:p-10"
            >
              <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0060DF]">
                <Building2 size={32} />
              </div>

              

              <h3 className="text-3xl font-bold leading-snug">
                Bring your technology requirements together.
              </h3>

              <p className="mt-5 leading-8 text-slate-300">
                Consider how different hardware components work together to
                support your workplace, business systems, and IT
                infrastructure.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Solutions Grid */}
      <section id="solutions" className="bg-slate-50 py-20 md:py-28">
        <Container>
          <SectionHeading
            title="Explore Solutions Across Technology Areas."
            description="Discover hardware solution areas that support different business functions and infrastructure requirements."
            align="center"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {hardwareSolutions.map((solution, index) => {
              const Icon = solution.icon;

              return (
                <motion.article
                  key={solution.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.07 }}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#A9EFFF] hover:shadow-xl hover:shadow-[#020617]/5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#EFFAFF] text-[#0060DF] transition group-hover:bg-[#0060DF] group-hover:text-[#00BFFF]">
                      <Icon size={27} />
                    </div>

                    <span className="text-3xl font-bold text-slate-100">
                      {solution.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {solution.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {solution.description}
                  </p>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
                      Solution Areas
                    </p>

                    <div className="space-y-3">
                      {solution.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-start gap-2"
                        >
                          <CheckCircle2
                            size={17}
                            className="mt-0.5 shrink-0 text-[#0060DF]"
                          />
                          <span className="text-sm leading-6 text-slate-600">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    to="/contact"
                    className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-[#0060DF] transition hover:text-[#00439A]"
                  >
                    Discuss This Solution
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

      {/* Benefits */}
      <section className="bg-white py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                title="Make Informed Hardware Decisions."
                description="A structured approach to hardware selection helps connect technology choices with business priorities."
              />

              <div className="mt-9 space-y-5">
                {solutionBenefits.map((benefit) => (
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

            <div className="relative overflow-hidden rounded-3xl bg-slate-950 p-8 text-white md:p-10">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#0060DF]/20 blur-3xl" />

              <div className="relative">
                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#00BFFF]">
                  <Boxes size={28} />
                </div>

                

                <h3 className="text-3xl font-bold leading-snug">
                  Think beyond individual devices.
                </h3>

                <p className="mt-5 leading-8 text-slate-300">
                  Hardware components work together as part of a larger
                  technology environment. Considering the complete setup
                  supports a more organized infrastructure plan.
                </p>

                <Link
                  to="/what-we-do/hardware/products"
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-[#00BFFF] transition hover:text-[#00BFFF]"
                >
                  Explore Hardware Products
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Support Section */}
      <section className="bg-slate-50 py-20 md:py-24">
        <Container>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 md:flex md:items-center md:justify-between md:gap-10 md:p-12">
            <div className="max-w-2xl">
              

              <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
                Need assistance with your hardware environment?
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                Explore our hardware support page for information about
                technical assistance and hardware-related support.
              </p>
            </div>

            <Link
              to="/what-we-do/hardware/support"
              className="mt-8 inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-brand-gradient px-7 py-4 font-semibold text-[#020617] transition hover:brightness-110 md:mt-0"
            >
              Explore Hardware Support
              <ArrowUpRight size={19} />
            </Link>
          </div>
        </Container>
      </section>

      
    </main>
  );
}
