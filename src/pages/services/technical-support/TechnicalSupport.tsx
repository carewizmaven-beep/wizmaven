import PageHeroArtwork from "../../../components/PageHeroArtwork";
import RequestQuoteButton from "../../../components/RequestQuoteButton";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Headphones,
  LifeBuoy,
  MonitorCog,
  Network,
  Settings,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../../components/Container";
import SectionHeading from "../../../components/SectionHeading";
import { services } from "../../../data/services";
import { useTalkModal } from "../../../components/TalkModalContext";

const supportService = services.find(
  (service) => service.route === "/what-we-do/technical-support"
);

const supportCapabilities = [
  {
    icon: Headphones,
    title: "IT Infrastructure Consulting, Integration & Audit",
    description:
      "Review existing infrastructure, integration needs and operational requirements.",
  },
  {
    icon: Network,
    title: "Structured Cabling & Switching (Active/Passive)",
    description:
      "Plan and maintain the structured cabling and switching that connects IT environments.",
  },
  {
    icon: MonitorCog,
    title: "Data Centre Management & Maintenance",
    description:
      "Support data centre operations, upkeep and ongoing maintenance.",
  },
  {
    icon: Clock3,
    title: "Helpdesk Support 24x7x365 (On Demand)",
    description:
      "On-demand helpdesk coverage supported by service levels and escalation processes.",
  },
  {
    icon: MonitorCog,
    title: "Server & Backup Management",
    description:
      "Manage server environments and backup operations for business systems.",
  },
  {
    icon: Network,
    title: "Network Management Services",
    description:
      "Monitor and manage business networks across connected environments.",
  },
  {
    icon: Wrench,
    title: "Annual Maintenance Contract (AMC) Support",
    description:
      "Provide planned maintenance and support under annual maintenance contracts.",
  },
  {
    icon: Settings,
    title: "IT Facility Management Services",
    description:
      "Coordinate IT facilities and day-to-day infrastructure operations.",
  },
  {
    icon: LifeBuoy,
    title: "On-site (RE) & On-call Services",
    description:
      "Provide on-site and on-call assistance for agreed service requirements.",
  },
  {
    icon: MonitorCog,
    title: "Device Procurement & Deployment",
    description:
      "Procure, configure and deploy devices for customer environments.",
  },
  {
    icon: ShieldCheck,
    title: "Software Version Control & License Management",
    description:
      "Keep software versions and licenses under managed control.",
  },
];

const supportBenefits = [
  "A structured approach to technical problem-solving",
  "Support for routine IT maintenance activities",
  "Better visibility into technology issues",
  "Help with common system and network concerns",
  "More organized IT support processes",
  "Technology assistance aligned with business needs",
];

const supportProcess = [
  {
    number: "01",
    title: "Initiation & Planning",
    description:
      "Sales handover (RFP, SOW, SLA and sign-offs); delivery kick-off; scope, sizing and risk review; skill, training and procurement plans; SPOC, organisation chart and escalation matrix.",
  },
  {
    number: "02",
    title: "Knowledge Acquisition",
    description:
      "Client transition kick-off; understand the business, departments and IT setup; verify and tag assets; collect and refine SOPs; validate details against the RFP and record gaps.",
  },
  {
    number: "03",
    title: "Handholding",
    description:
      "Design and document processes; train and induct resources; shadow operations and obtain sign-off; handle sample tickets; record risks and review them in meetings.",
  },
  {
    number: "04",
    title: "Go-Live",
    description:
      "Confirm primary shadow readiness and sign-off; run daily, weekly and monthly reviews; share dashboards and reports; act on customer feedback; hand over to the sustenance team.",
  },
];

export default function TechnicalSupport() {
  const { openTalkModal } = useTalkModal();
  if (!supportService) {
    return (
      <Container className="py-24">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            Service information unavailable
          </h1>
          <p className="mt-4 text-slate-600">
            Please check the technical support service entry in services.ts.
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
        <PageHeroArtwork variant="technical-support" />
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
              {supportService.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
              Technology should enable business progress, not become an
              operational challenge. We provide structured IT management and
              ongoing support to help organisations maintain infrastructure
              reliability, resolve technical issues, optimise system
              performance and create a dependable technology environment.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={openTalkModal}
                className="inline-flex items-center gap-3 rounded-full bg-brand-gradient px-7 py-4 text-sm font-bold text-[#020617] transition-colors hover:brightness-110"
              >
                Let's Talk
                <ArrowUpRight size={19} />
              </button>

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
                title="Keep Your Technology Working With Confidence."
                description={supportService.overview}
              />

              <p className="mt-6 leading-8 text-slate-600">
                Technology issues can interrupt everyday work. A structured
                support approach helps organizations address technical
                concerns, maintain their systems, and make informed decisions
                about their IT environment.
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
                  <LifeBuoy size={32} />
                </div>

                

                <h3 className="text-2xl font-bold leading-snug text-slate-900 md:text-3xl">
                  Technology support that understands your business.
                </h3>

                <p className="mt-5 leading-7 text-slate-600">
                  From everyday technical concerns to planned maintenance, we
                  focus on practical support aligned with your organization's
                  technology requirements.
                </p>

                <div className="mt-8 flex items-center gap-3 border-t border-slate-200 pt-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DDF8FF] text-[#0052C2]">
                    <Wrench size={20} />
                  </div>
                  <span className="font-semibold text-slate-800">
                    Practical help for everyday IT challenges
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
            title="Our Managed Services Portfolio."
            description="A service portfolio spanning infrastructure, data centres, helpdesk, networks, devices and software assets."
            align="center"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {supportCapabilities.map((item, index) => {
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
                title="Make Everyday Technology More Manageable."
                description="Reliable IT support helps teams focus on their work while giving technology concerns a more organized path toward resolution."
              />

              <div className="mt-9 space-y-5">
                {supportBenefits.map((benefit) => (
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
                  <Clock3 size={28} />
                </div>

                

                <h3 className="text-3xl font-bold leading-snug">
                  Give your IT environment the attention it needs.
                </h3>

                <p className="mt-5 leading-8 text-slate-300">
                  Regular reviews and planned maintenance can help identify
                  potential concerns and support more consistent technology
                  operations.
                </p>

                <button
                  type="button"
                  onClick={openTalkModal}
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-[#00BFFF] transition hover:text-[#00BFFF]"
                >
                  Let's Talk <ArrowUpRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Process Section */}
      <section className="bg-slate-50 py-20 md:py-28">
        <Container>
          <SectionHeading
            title="A Phased Service Transition."
            description="A documented handover, knowledge acquisition and handholding process supports a controlled go-live."
            align="center"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {supportProcess.map((step, index) => (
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

      {/* Support Highlight */}
      <section className="bg-white py-20 md:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 p-8">
              <Headphones size={30} className="text-[#0060DF]" />
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                User Assistance
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Help users navigate common technical issues and everyday IT
                requirements.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-8">
              <Settings size={30} className="text-[#0060DF]" />
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                System Care
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Support routine maintenance and reviews of important
                technology systems.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-8">
              <MonitorCog size={30} className="text-[#0060DF]" />
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                IT Management
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Take a more organized approach to managing technology
                requirements and support needs.
              </p>
            </div>
          </div>
        </Container>
      </section>

      
    </main>
  );
}
