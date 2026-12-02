import PageHeroArtwork from "../../../components/PageHeroArtwork";
import RequestQuoteButton from "../../../components/RequestQuoteButton";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Database,
  Layers3,
  MonitorCog,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../../components/Container";
import SectionHeading from "../../../components/SectionHeading";
import { services } from "../../../data/services";

const softwareService = services.find(
  (service) => service.route === "/what-we-do/software-development"
);

const developmentAreas = [
  {
    icon: Code2,
    title: "Custom Software Development",
    description:
      "Custom software solutions tailored to your workflows, requirements and business objectives.",
  },
  {
    icon: Layers3,
    title: "Enterprise Applications",
    description:
      "Scalable applications that help connect teams, streamline operations, and support complex business processes.",
  },
  {
    icon: Database,
    title: "Database Solutions",
    description:
      "Structured data solutions designed to support reliable storage, efficient access, and informed decisions.",
  },
  {
    icon: Workflow,
    title: "System Integration",
    description:
      "Connect applications and business systems to streamline workflows and unify your technology environment.",
  },
];

const developmentBenefits = [
  "Solutions tailored to your business requirements",
  "Scalable architecture for evolving needs",
  "Improved workflow and operational efficiency",
  "Better integration between business systems",
  "Focus on reliability, security, and maintainability",
  "Technology designed to support long-term growth",
];

const developmentProcess = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your business goals, user needs, workflows, and software requirements.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "We plan the solution architecture, user experience, features, and development roadmap.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "We develop each solution with a focus on functionality, quality, performance and security.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "We test the application, prepare deployment, and support the next stages of improvement.",
  },
];

export default function SoftwareDevelopment() {
  if (!softwareService) {
    return (
      <Container className="py-24">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            Service information unavailable
          </h1>
          <p className="mt-4 text-slate-600">
            Please check the software development service entry in services.ts.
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
        <PageHeroArtwork variant="software-development" />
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
              {softwareService.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
              Every business has unique processes, challenges and ambitions
              that require more than off-the-shelf software. We develop
              customised software solutions tailored to specific business
              requirements, designed to streamline workflows, simplify complex
              operations, enhance productivity and support evolving business
              needs.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-brand-gradient px-7 py-4 text-sm font-bold text-[#020617] transition-colors hover:brightness-110"
              >
                Discuss Your Project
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
                title="Software Designed Around the Way Your Business Works."
                description={softwareService.overview}
              />

              <p className="mt-6 leading-8 text-slate-600">
                We focus on understanding the problem before designing the
                solution. From planning and design to development and
                deployment, our approach keeps your business requirements
                at the center of every decision.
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
                  <MonitorCog size={32} />
                </div>

                

                <h3 className="text-2xl font-bold leading-snug text-slate-900 md:text-3xl">
                  Turn complex requirements into practical software.
                </h3>

                <p className="mt-5 leading-7 text-slate-600">
                  Every business has different challenges. We help translate
                  those challenges into software experiences that are useful,
                  reliable, and ready to evolve.
                </p>

                <div className="mt-8 flex items-center gap-3 border-t border-slate-200 pt-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DDF8FF] text-[#0052C2]">
                    <Code2 size={20} />
                  </div>
                  <span className="font-semibold text-slate-800">
                    Software aligned with business goals
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Development Areas */}
      <section className="bg-slate-50 py-20 md:py-28">
        <Container>
          <SectionHeading
            title="Software Solutions for Real Business Needs."
            description="From custom applications to connected enterprise systems, we deliver technology that addresses practical challenges and supports business operations."
            align="center"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {developmentAreas.map((area, index) => {
              const Icon = area.icon;

              return (
                <motion.div
                  key={area.title}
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
                    {area.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {area.description}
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
                title="Technology That Adapts to Your Business."
                description="The right software should simplify work, support your people, and provide a foundation that can grow with your organization."
              />

              <div className="mt-9 space-y-5">
                {developmentBenefits.map((benefit) => (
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
                  Reliable by Design. Ready to Evolve.
                </h3>

                <p className="mt-5 leading-8 text-slate-300">
                  Good software is more than a collection of features. It
                  needs a thoughtful structure, dependable functionality,
                  and the flexibility to respond to changing business needs.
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

      {/* Development Process */}
      <section className="bg-slate-50 py-20 md:py-28">
        <Container>
          <SectionHeading
            title="From Idea to Working Software."
            description="A structured development process helps keep the project aligned with your requirements at every stage."
            align="center"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {developmentProcess.map((step, index) => (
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

      
    </main>
  );
}
