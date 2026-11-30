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
  Settings,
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

const heroServices = [
  { icon: Cloud, label: "Cloud Solutions" },
  { icon: ShieldCheck, label: "Cybersecurity" },
  { icon: CodeXml, label: "Custom Software" },
  { icon: Headphones, label: "IT Consulting" },
  { icon: Settings, label: "Digital Transformation" },
];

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
      <section className="page-hero-banner relative isolate overflow-hidden bg-[#071426] text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative hidden aspect-[1672/941] w-full lg:block"
        >
          <div className="hero-banner-shift absolute inset-0">
            <img
              src="/images/technology-solutions-business-growth.png"
              alt=""
              aria-hidden="true"
              className="hero-banner-image absolute inset-0 h-full w-full object-fill"
            />
            <div
              aria-hidden="true"
              className="hero-banner-sweep pointer-events-none absolute inset-y-0 left-[-30%] z-[1] w-[28%] rotate-12 bg-gradient-to-r from-transparent via-cyan-200/10 to-transparent"
            />

            <h1 className="sr-only">
              Technology Solutions Built Around Your Business
            </h1>
            <p className="sr-only">
              From strategic IT consulting to custom software, cloud
              infrastructure and cybersecurity, explore technology services
              designed to help businesses evolve with confidence.
            </p>

            <a
              href="#all-services"
              aria-label="Explore Our Services"
              className="absolute bottom-[27.8%] left-[4.1%] z-10 h-[7.9%] w-[21.6%] cursor-pointer rounded-full transition-shadow hover:shadow-[0_0_24px_rgba(34,211,238,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            />
            <RequestQuoteButton className="absolute bottom-[27.8%] left-[27.7%] z-10 h-[7.9%] w-[19.6%] cursor-pointer rounded-full transition-shadow hover:shadow-[0_0_24px_rgba(34,211,238,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">
              <span className="sr-only">Request a Quote</span>
            </RequestQuoteButton>
          </div>
        </motion.div>

        <div className="relative overflow-hidden px-6 pt-4 pb-12 sm:px-8 sm:pb-16 lg:hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 top-0 h-80 w-80 rounded-full bg-cyan-500/20 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -left-28 h-80 w-80 rounded-full bg-blue-600/20 blur-[100px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="relative mx-auto max-w-2xl"
          >
            <div className="mb-5 h-1 w-20 bg-cyan-400" />
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
              <span className="text-cyan-400"># </span>
              Technology Solutions
              <span className="mt-1 block">
                Built Around{" "}
                <span className="text-cyan-400">Your Business.</span>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              From strategic IT consulting to custom software, cloud
              infrastructure and cybersecurity, explore technology services
              designed to help businesses evolve with confidence.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#all-services"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-cyan-400 px-6 py-4 text-sm font-bold text-[#071426] transition-colors hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:px-7"
              >
                Explore Our Services
                <ArrowRight size={18} />
              </a>

              <RequestQuoteButton className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-cyan-400 px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:px-7">
                Request a Quote
                <ArrowRight size={18} />
              </RequestQuoteButton>
            </div>

            <div className="mt-9 grid grid-cols-3 gap-y-6 border-t border-cyan-400/30 pt-6 sm:grid-cols-5 sm:gap-4">
              {heroServices.map(({ icon: Icon, label }, index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.08 }}
                  className="flex flex-col items-center gap-2 text-center text-xs font-medium text-slate-200 sm:text-sm"
                >
                  <Icon
                    size={30}
                    strokeWidth={1.8}
                    className="text-cyan-400"
                  />
                  <span>{label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 md:py-28">
        <Container>
          <SectionHeading
            title="Technology That Works for Your Business."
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
                  className="rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-200 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700">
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
        <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-cyan-100/50 blur-[100px]" />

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
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-300 hover:shadow-2xl hover:shadow-cyan-900/10"
                  >
                    <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan-50 transition-transform duration-500 group-hover:scale-150" />

                    <div className="relative flex items-start justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#071426] text-cyan-300 transition-all duration-300 group-hover:bg-cyan-500 group-hover:text-[#071426]">
                        <Icon size={26} />
                      </div>

                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-all duration-300 group-hover:border-cyan-500 group-hover:bg-cyan-500 group-hover:text-white">
                        <ArrowUpRight size={19} />
                      </span>
                    </div>

                    <div className="relative mt-7 flex flex-1 flex-col">
                      <span className="text-xs font-bold uppercase tracking-[0.15em] text-cyan-700">
                        {service.category}
                      </span>

                      <h3 className="mt-3 text-xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-cyan-700">
                        {service.title}
                      </h3>

                      <p className="mt-3 text-sm font-medium leading-6 text-slate-600">
                        {service.tagline}
                      </p>

                      <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">
                        {service.description}
                      </p>

                      <div className="mt-7 flex items-center gap-2 text-sm font-bold text-slate-900 transition-colors group-hover:text-cyan-700">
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
                title: "Build",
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
                <span className="text-4xl font-bold text-cyan-100">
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
