import RequestQuoteButton from "../../components/RequestQuoteButton";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Cloud,
  Code2,
  CodeXml,
  Headphones,
  Network,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
} from "lucide-react";

import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import { services } from "../../data/services";

const iconMap: Record<string, React.ElementType> = {
  consulting: Target,
  "software-development": Code2,
  "web-development": CodeXml,
  "mobile-app-development": Smartphone,
  "cloud-solutions": Cloud,
  infrastructure: Network,
  cybersecurity: ShieldCheck,
  "technical-support": Headphones,
};

const serviceBenefits = [
  {
    icon: Target,
    title: "Business-Focused Thinking",
    description:
      "Technology decisions aligned with your business goals and operational needs.",
  },
  {
    icon: Sparkles,
    title: "Purposeful Innovation",
    description:
      "Modern digital solutions designed to address real-world challenges.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Technology",
    description:
      "A focus on security, quality and dependable technology foundations.",
  },
];

const Services = () => {
  return (
    <main className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative isolate min-h-[500px] w-full overflow-hidden bg-[#020617] text-white sm:min-h-[560px] lg:aspect-[2/1] lg:min-h-[560px]">
        <img
          src="/images/technology-solutions-hero-background.png"
          alt=""
          aria-hidden="true"
          width={1365}
          height={768}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 mx-auto flex min-h-[500px] max-w-7xl items-start px-6 pb-12 pt-24 sm:min-h-[560px] sm:px-8 sm:pt-28 lg:h-full lg:min-h-0 lg:pb-0 lg:pt-28"
        >
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Technology Solutions{" "}
              <span className="text-white">
                Designed Around Your Business...
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-200 sm:text-xl">
              From strategic IT consulting to custom software, cloud
              infrastructure and cybersecurity, explore technology services
              designed to help businesses evolve with confidence.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#all-services"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-brand-gradient px-6 py-3.5 text-sm font-bold text-[#020617] transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Explore Our Services
                <ArrowRight size={18} />
              </a>
              <RequestQuoteButton className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#00BFFF]/70 bg-slate-950/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#00BFFF] hover:bg-[#020617]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">
                Let's Talk
                <ArrowRight size={18} />
              </RequestQuoteButton>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Introduction */}
      <section className="py-20 md:py-28">
        <Container>
          <SectionHeading
            title="Technology That Works for Your Business"
            description="Every organization has different challenges. We bring together technical expertise, thoughtful planning and practical implementation to support your digital journey."
            align="center"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {serviceBenefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#A9EFFF] hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EFFAFF] text-[#0052C2]">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* All Services */}
      <section
        id="all-services"
        className="relative overflow-hidden bg-slate-50 py-20 md:py-28"
      >
        <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#DDF8FF]/50 blur-[100px]" />

        <Container>
          <div className="relative">
            <SectionHeading
              title="Explore Our Services"
              description="Discover the technology capabilities that can help strengthen your operations, accelerate innovation and support long-term growth."
              align="center"
            />

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => {
                const Icon =
                  iconMap[service.id] ?? Code2;

                return (
                  <motion.a
                    key={service.id}
                    href={service.route}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: (index % 3) * 0.08,
                    }}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#00BFFF] hover:shadow-2xl hover:shadow-[#020617]/10"
                  >
                    <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#EFFAFF] transition-transform duration-500 group-hover:scale-150" />

                    <div className="relative flex items-start justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#020617] text-[#00BFFF] transition-all duration-300 group-hover:bg-[#EFFAFF] group-hover:text-[#020617]">
                        <Icon size={26} />
                      </div>

                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-all duration-300 group-hover:border-[#006DFA] group-hover:bg-[#EFFAFF] group-hover:text-[#00BFFF]">
                        <ArrowUpRight size={19} />
                      </span>
                    </div>

                    <div className="relative mt-7 flex flex-1 flex-col">
                      <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#0052C2]">
                        {service.category}
                      </span>

                      <h3 className="mt-3 text-xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#0052C2]">
                        {service.title}
                      </h3>

                      <p className="mt-3 text-sm font-medium leading-6 text-slate-600">
                        {service.tagline}
                      </p>

                      <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">
                        {service.description}
                      </p>

                      <div className="mt-7 flex items-center gap-2 text-sm font-bold text-slate-900 transition-colors group-hover:text-[#0052C2]">
                        Explore Service
                        <ArrowRight
                          size={17}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </div>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Working Approach */}
      <section className="py-20 md:py-28">
        <Container>
          <SectionHeading
            title="From Understanding to Implementation."
            description="We approach technology initiatives with a clear focus on business objectives, practical execution and long-term value."
            align="center"
          />

          <div className="mt-14 grid gap-5 md:grid-cols-4">
            {[
              {
                number: "01",
                title: "Assess",
                description:
                  "Analyze IT infrastructure and conduct due diligence before the transition.",
              },
              {
                number: "02",
                title: "Design",
                description:
                  "Plan transition activities and transfer service ownership.",
              },
              {
                number: "03",
                title: "Develop",
                description:
                  "Deploy resources, provide training and integrate components.",
              },
              {
                number: "04",
                title: "Manage",
                description:
                  "Provide end-user support, central service desk, network and server monitoring, escalation, asset and vendor management.",
              },
            ].map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative rounded-2xl border border-slate-200 bg-white p-7"
              >
                <span className="text-4xl font-bold text-[#DDF8FF]">
                  {step.number}
                </span>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      
    </main>
  );
};

export default Services;
