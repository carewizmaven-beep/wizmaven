import PageHeroArtwork from "../../../components/PageHeroArtwork";
import RequestQuoteButton from "../../../components/RequestQuoteButton";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CircuitBoard,
  Database,
  HardDrive,
  Network,
  Server,
  Settings,
  ShieldCheck,
  Wifi,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../../components/Container";
import SectionHeading from "../../../components/SectionHeading";
import { services } from "../../../data/services";

const infrastructureService = services.find(
  (service) => service.route === "/what-we-do/infrastructure"
);

const infrastructureCapabilities = [
  {
    icon: Server,
    title: "Server Infrastructure",
    description:
      "Plan and manage server environments that support business applications, workloads, and day-to-day operations.",
  },
  {
    icon: Network,
    title: "Network Solutions",
    description:
      "Design and enhance network environments that keep teams, devices and systems communicating reliably.",
  },
  {
    icon: HardDrive,
    title: "Storage & Data Infrastructure",
    description:
      "Explore storage solutions that support organized data management, accessibility, and operational requirements.",
  },
  {
    icon: Wifi,
    title: "Connectivity Solutions",
    description:
      "Improve connectivity across workplaces and technology environments with suitable networking solutions.",
  },
];

const infrastructureBenefits = [
  "A more organized and dependable IT environment",
  "Improved connectivity between systems and users",
  "Infrastructure aligned with business requirements",
  "Better visibility into technology resources",
  "A foundation that can adapt to changing workloads",
  "Support for continuity and operational reliability",
];

const infrastructureProcess = [
  {
    number: "01",
    title: "Assess",
    description:
      "We review your existing infrastructure, equipment, connectivity, and operational requirements.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We identify suitable improvements and prepare an infrastructure approach around your needs.",
  },
  {
    number: "03",
    title: "Implement",
    description:
      "We help configure and deploy the required infrastructure components and solutions.",
  },
  {
    number: "04",
    title: "Maintain",
    description:
      "We help review infrastructure performance and identify opportunities for ongoing improvement.",
  },
];

export default function ITInfrastructure() {
  if (!infrastructureService) {
    return (
      <Container className="py-24">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            Service information unavailable
          </h1>
          <p className="mt-4 text-slate-600">
            Please check the IT infrastructure service entry in services.ts.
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
        <PageHeroArtwork variant="infrastructure" />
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
              {infrastructureService.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
              Power your business operations with infrastructure built for
              performance and reliability. From enterprise networking to
              integrated IT environments, we help organisations establish
              dependable, scalable and efficient technology foundations that
              support daily operations and evolving business requirements.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-brand-gradient px-7 py-4 text-sm font-bold text-[#020617] transition-colors hover:brightness-110"
              >
                Discuss Your Infrastructure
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
                title="The Technology Foundation Your Business Needs."
                description={infrastructureService.overview}
              />

              <p className="mt-6 leading-8 text-slate-600">
                Reliable infrastructure plays an important role in keeping
                business systems connected and accessible. We focus on
                understanding your environment and identifying practical
                solutions for your servers, networks, storage, and workplace
                technology.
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
                  <CircuitBoard size={32} />
                </div>

                

                <h3 className="text-2xl font-bold leading-snug text-slate-900 md:text-3xl">
                  Keep your technology environment connected and dependable.
                </h3>

                <p className="mt-5 leading-7 text-slate-600">
                  From infrastructure planning to system improvements, we
                  help you establish an IT environment that supports everyday
                  operations and future requirements.
                </p>

                <div className="mt-8 flex items-center gap-3 border-t border-slate-200 pt-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DDF8FF] text-[#0052C2]">
                    <Network size={20} />
                  </div>
                  <span className="font-semibold text-slate-800">
                    Connected and structured IT environments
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
            title="Infrastructure Solutions for Business Operations."
            description="We help organizations plan and improve the technology components that keep their digital and workplace environments running."
            align="center"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {infrastructureCapabilities.map((item, index) => {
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
                title="Dependable IT, Designed Around Your Needs."
                description="A well-planned infrastructure helps your people, systems, and technology work together more effectively."
              />

              <div className="mt-9 space-y-5">
                {infrastructureBenefits.map((benefit) => (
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
                  <ShieldCheck size={28} />
                </div>

                

                <h3 className="text-3xl font-bold leading-snug">
                  A stronger foundation for everyday operations.
                </h3>

                <p className="mt-5 leading-8 text-slate-300">
                  Infrastructure decisions affect how your organization
                  operates. We consider reliability, connectivity, security,
                  and future requirements when planning improvements.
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
            title="A Practical Approach to IT Infrastructure."
            description="We follow a structured process to understand your environment, plan improvements, and support dependable technology operations."
            align="center"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {infrastructureProcess.map((step, index) => (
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

      {/* Infrastructure Highlights */}
      <section className="bg-white py-20 md:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 p-8">
              <Server size={30} className="text-[#0060DF]" />
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Server Management
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Consider server requirements, configuration, and management
                as part of your IT environment.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-8">
              <Database size={30} className="text-[#0060DF]" />
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Storage Solutions
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Plan storage environments around your data, access, and
                operational needs.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-8">
              <Settings size={30} className="text-[#0060DF]" />
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                System Configuration
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Review infrastructure configuration and identify practical
                opportunities for improvement.
              </p>
            </div>
          </div>
        </Container>
      </section>

      
    </main>
  );
}
