import PageHeroArtwork from "../../../components/PageHeroArtwork";
import RequestQuoteButton from "../../../components/RequestQuoteButton";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Database,
  Eye,
  Fingerprint,
  LockKeyhole,
  Network,
  ScanEye,
  Shield,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../../components/Container";
import SectionHeading from "../../../components/SectionHeading";
import { services } from "../../../data/services";

const securityService = services.find(
  (service) => service.route === "/what-we-do/cybersecurity"
);

const securityCapabilities = [
  {
    icon: ShieldCheck,
    title: "Security Assessment",
    description:
      "Review your technology environment to identify potential security gaps, risks, and areas that need attention.",
  },
  {
    icon: Network,
    title: "Network Security",
    description:
      "Strengthen network protection through suitable security controls, access practices, and configuration reviews.",
  },
  {
    icon: LockKeyhole,
    title: "Data Protection",
    description:
      "Consider appropriate practices for protecting sensitive business information and managing data access.",
  },
  {
    icon: Fingerprint,
    title: "Identity & Access Management",
    description:
      "Support safer access to systems and information through identity controls and access management practices.",
  },
];

const securityBenefits = [
  "Better visibility into potential technology risks",
  "Improved protection of business information",
  "More structured access management practices",
  "Greater awareness of security requirements",
  "A security-conscious approach to IT operations",
  "Support for business continuity planning",
];

const securityProcess = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn about your business, systems, data, and current security requirements.",
  },
  {
    number: "02",
    title: "Assess",
    description:
      "We review the technology environment and identify potential risks and improvement areas.",
  },
  {
    number: "03",
    title: "Strengthen",
    description:
      "We help plan and implement suitable security improvements based on your requirements.",
  },
  {
    number: "04",
    title: "Review",
    description:
      "We help evaluate security practices and identify areas that may need ongoing attention.",
  },
];

export default function Cybersecurity() {
  if (!securityService) {
    return (
      <Container className="py-24">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            Service information unavailable
          </h1>
          <p className="mt-4 text-slate-600">
            Please check the cybersecurity service entry in services.ts.
          </p>
          <Link
            to="/what-we-do"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-[#0060DF]"
          >
            Back to Services <ArrowRight size={18} />
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-slate-950 py-24 text-white md:py-32 page-hero">
        <PageHeroArtwork variant="cybersecurity" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(6,182,212,0.28),transparent_55%)]" />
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
              to="/what-we-do"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#00BFFF] transition hover:text-[#00BFFF]"
            >
              <ArrowRight className="rotate-180" size={16} />
              Back to Services
            </Link>

            

            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              {securityService.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
              Protect what matters most to your business with a security
              approach built around your operational needs. From securing IT
              infrastructure and managing technology risks to safeguarding
              critical business information, we help organisations establish
              stronger protection and maintain operational confidence.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-brand-gradient px-7 py-4 text-sm font-bold text-[#020617] transition-colors hover:brightness-110"
              >
                Discuss Your Security Needs
                <ArrowUpRight size={19} />
              </Link>

              <RequestQuoteButton
                className="inline-flex items-center gap-3 rounded-full border border-[#00BFFF]/70 bg-slate-950/20 px-7 py-4 text-sm font-semibold text-white transition-colors hover:border-[#00BFFF] hover:bg-[#020617]/40"
              >
                Let's Talk
                <ArrowRight size={18} />
              </RequestQuoteButton>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Overview Section */}
      <section className="bg-white py-20 md:py-28">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionHeading
                title="Make Security Part of Your Technology Foundation."
                description={securityService.overview}
              />

              <p className="mt-6 leading-8 text-slate-600">
                Business systems and information need thoughtful protection.
                We focus on understanding your security requirements and
                identifying practical ways to strengthen your technology
                environment, access practices, and data protection approach.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-xl shadow-slate-200/50 md:p-10">
                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0060DF] text-white shadow-lg shadow-[#0060DF]/20">
                  <Shield size={32} />
                </div>

                

                <h3 className="text-2xl font-bold leading-snug text-slate-900 md:text-3xl">
                  Protect what matters to your business.
                </h3>

                <p className="mt-5 leading-7 text-slate-600">
                  A thoughtful security approach considers people, processes,
                  systems, and data together to support more responsible
                  technology operations.
                </p>

                <div className="mt-8 flex items-center gap-3 border-t border-slate-200 pt-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DDF8FF] text-[#0052C2]">
                    <LockKeyhole size={20} />
                  </div>
                  <span className="font-semibold text-slate-800">
                    Make security an integral part of every technology decision
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Capabilities Section */}
      <section className="bg-slate-50 py-20 md:py-28">
        <Container>
          <SectionHeading
            title="Practical Security for Digital Operations."
            description="We help organizations review important security areas and plan improvements around their systems, information, and business requirements."
            align="center"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {securityCapabilities.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group rounded-2xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-[#A9EFFF] hover:shadow-xl hover:shadow-[#020617]/5"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#EFFAFF] text-[#0060DF] transition group-hover:bg-[#0060DF] group-hover:text-[#00BFFF]">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {item.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#0060DF]">
                    Explore possibilities
                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Benefits Section */}
      <section className="bg-white py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                title="Foster a More Security-Conscious Organization."
                description="Security is an ongoing business consideration. A structured approach helps organizations understand risks and make more informed technology decisions."
              />

              <div className="mt-9 space-y-5">
                {securityBenefits.map((benefit) => (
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
                  <Eye size={28} />
                </div>

                

                <h3 className="text-3xl font-bold leading-snug">
                  Understand risks before they become bigger challenges.
                </h3>

                <p className="mt-5 leading-8 text-slate-300">
                  Security improvements begin with awareness. We help bring
                  attention to important areas such as access, data handling,
                  network protection, and system configuration.
                </p>

                <Link
                  to="/contact"
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-[#00BFFF] transition hover:text-[#00BFFF]"
                >
                  Start a Conversation <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Process Section */}
      <section className="bg-slate-50 py-20 md:py-28">
        <Container>
          <SectionHeading
            title="A Structured Approach to Better Security."
            description="We focus on understanding your environment, identifying areas for improvement, and supporting practical security measures."
            align="center"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {securityProcess.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="rounded-2xl border border-slate-200 bg-white p-7"
              >
                <span className="text-4xl font-bold text-[#DDF8FF]">
                  {step.number}
                </span>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Security Highlights */}
      <section className="bg-white py-20 md:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 p-8">
              <ScanEye size={30} className="text-[#0060DF]" />
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Risk Awareness
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Identify areas that may need attention through structured
                reviews of your technology environment.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-8">
              <Database size={30} className="text-[#0060DF]" />
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Data Protection
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Consider how business information is accessed, handled,
                stored, and protected.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-8">
              <Fingerprint size={30} className="text-[#0060DF]" />
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Access Controls
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Review identity and access practices to support appropriate
                access to business systems.
              </p>
            </div>
          </div>
        </Container>
      </section>

      
    </main>
  );
}
