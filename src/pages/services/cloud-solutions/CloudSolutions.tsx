import PageHeroArtwork from "../../../components/PageHeroArtwork";
import RequestQuoteButton from "../../../components/RequestQuoteButton";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cloud,
  CloudCog,
  Database,
  GitBranch,
  LockKeyhole,
  Network,
  Server,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../../components/Container";
import SectionHeading from "../../../components/SectionHeading";
import { services } from "../../../data/services";

const cloudService = services.find(
  (service) => service.route === "/what-we-do/cloud-solutions"
);

const cloudCapabilities = [
  {
    icon: Cloud,
    title: "Cloud Migration",
    description:
      "Plan and move suitable applications, workloads, and data toward cloud environments based on business requirements.",
  },
  {
    icon: CloudCog,
    title: "Cloud Infrastructure",
    description:
      "Design cloud environments that support application hosting, business operations, and changing workloads.",
  },
  {
    icon: Database,
    title: "Cloud Data Solutions",
    description:
      "Explore cloud-based storage and data services to support accessibility, organization, and business continuity.",
  },
  {
    icon: GitBranch,
    title: "Cloud Integration",
    description:
      "Connect cloud services with applications and existing systems to support more unified workflows.",
  },
];

const cloudBenefits = [
  "Flexible infrastructure for changing business needs",
  "Access to cloud-based applications and services",
  "Support for business continuity planning",
  "Integration with existing technology environments",
  "Scalable options for evolving workloads",
  "A foundation for modern digital operations",
];

const cloudProcess = [
  {
    number: "01",
    title: "Assess",
    description:
      "We review your current systems, business needs, workloads, and cloud readiness.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We define the cloud approach, architecture, migration priorities, and implementation roadmap.",
  },
  {
    number: "03",
    title: "Implement",
    description:
      "We help configure the required cloud environment and move suitable workloads and services.",
  },
  {
    number: "04",
    title: "Optimize",
    description:
      "We review the environment and identify opportunities to improve performance, security, and efficiency.",
  },
];

export default function CloudSolution() {
  if (!cloudService) {
    return (
      <Container className="py-24">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            Service information unavailable
          </h1>
          <p className="mt-4 text-slate-600">
            Please check the cloud solutions service entry in services.ts.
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
        <PageHeroArtwork variant="cloud-solutions" />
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
              {cloudService.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
              Make your technology infrastructure more agile, accessible and
              scalable. Our cloud-focused approach helps organisations improve
              resource utilisation, simplify IT management, enable seamless
              system integration and establish a flexible technology
              foundation that grows with business requirements.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-brand-gradient px-7 py-4 text-sm font-bold text-[#020617] transition-colors hover:brightness-110"
              >
                Discuss Your Cloud Needs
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
                title="A More Flexible Foundation for Your Digital Future."
                description={cloudService.overview}
              />

              <p className="mt-6 leading-8 text-slate-600">
                Cloud technology can help organizations rethink how they
                host applications, manage data, and connect digital services.
                We focus on identifying suitable cloud opportunities and
                planning solutions around your operational requirements.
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
                  <CloudCog size={32} />
                </div>

                

                <h3 className="text-2xl font-bold leading-snug text-slate-900 md:text-3xl">
                  Connect your technology with greater flexibility.
                </h3>

                <p className="mt-5 leading-7 text-slate-600">
                  A suitable cloud strategy can help bring applications,
                  infrastructure, and data services together in a way that
                  supports your business priorities.
                </p>

                <div className="mt-8 flex items-center gap-3 border-t border-slate-200 pt-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DDF8FF] text-[#0052C2]">
                    <Cloud size={20} />
                  </div>
                  <span className="font-semibold text-slate-800">
                    Flexible and connected environments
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
            title="Cloud Services for Evolving Businesses."
            description="We help organizations explore cloud infrastructure, migration, data services, and integration opportunities based on their technology needs."
            align="center"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {cloudCapabilities.map((item, index) => {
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
                title="Make Your Technology More Adaptable."
                description="The right cloud approach can help your organization respond to changing workloads, connect services, and plan for future digital needs."
              />

              <div className="mt-9 space-y-5">
                {cloudBenefits.map((benefit) => (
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
                  Flexibility with a focus on security and control.
                </h3>

                <p className="mt-5 leading-8 text-slate-300">
                  Cloud adoption needs careful planning. We consider
                  workloads, access, data, integration, and operational
                  requirements when shaping a cloud approach.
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
            title="A Structured Approach to Cloud Adoption."
            description="We approach cloud projects step by step, keeping your current environment and business priorities in view."
            align="center"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {cloudProcess.map((step, index) => (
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

      {/* Infrastructure Highlight */}
      <section className="bg-white py-20 md:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 p-8">
              <Server size={30} className="text-[#0060DF]" />
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Cloud Infrastructure
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Consider suitable hosting and infrastructure options for
                your applications and workloads.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-8">
              <Network size={30} className="text-[#0060DF]" />
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Connected Systems
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Bring cloud services and existing business applications
                together through planned integrations.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-8">
              <LockKeyhole size={30} className="text-[#0060DF]" />
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Security Considerations
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Include access, data protection, and security requirements
                in your cloud planning.
              </p>
            </div>
          </div>
        </Container>
      </section>

      
    </main>
  );
}
