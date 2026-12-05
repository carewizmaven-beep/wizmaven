
import {
  ArrowUpRight,
  BrainCircuit,
  ChartNoAxesCombined,
  Cloud,
  Code2,
  Cpu,
  Gauge,
  Lightbulb,
  RefreshCw,
  ShieldCheck,
  Target,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";

import Container from "../../components/Container";
import Button from "../../components/Button";
import SectionHeading from "../../components/SectionHeading";
import AnimatedSection from "../../components/AnimatedSection";
import ServiceCard from "../../components/ServiceCard";
import IndustryCard from "../../components/IndustryCard";

import { company } from "../../data/company";
import { services } from "../../data/services";
import { industries } from "../../data/industries";
import { useTalkModal } from "../../components/TalkModalContext";

const capabilityIcons: Record<string, LucideIcon> = {
  "Software Development": Code2,
  "Artificial Intelligence": BrainCircuit,
  "Data Intelligence": ChartNoAxesCombined,
  "Intelligent Automation": Workflow,
  "Cloud & IT Infrastructure": Cloud,
  Cybersecurity: ShieldCheck,
  "Digital Transformation": RefreshCw,
};

export default function Home() {
  const reduceMotion = useReducedMotion();
  const { openTalkModal } = useTalkModal();
  const featuredServices = services.slice(0, 3);
  const featuredIndustries = industries.slice(0, 3);
  const capabilities = company.capabilities.slice(0, 6);

  return (
    <div className="overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative isolate min-h-[500px] w-full overflow-hidden bg-[#020617] text-white sm:min-h-[560px] lg:aspect-[2/1] lg:min-h-[560px]">
        <img
          src="/images/wizmaven-engineering-intelligence-banner.png"
          alt=""
          aria-hidden="true"
          width={1365}
          height={768}
          className="hero-banner-image absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="hero-aurora pointer-events-none absolute inset-0 z-[1]"
        />
        <div
          aria-hidden="true"
          className="hero-light-band hero-light-band-one pointer-events-none absolute z-[2]"
        />
        <div
          aria-hidden="true"
          className="hero-light-band hero-light-band-two pointer-events-none absolute z-[2]"
        />
        <div
          aria-hidden="true"
          className="hero-particles pointer-events-none absolute inset-0 z-[3]"
        >
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
          className="relative z-10 mx-auto flex min-h-[500px] max-w-7xl items-start px-6 pb-12 pt-24 sm:min-h-[560px] sm:px-8 sm:pt-28 lg:h-full lg:min-h-0 lg:pb-0 lg:pt-28"
        >
          <div className="max-w-2xl">
            <h1
              aria-label="Smarter Technology. Better Possibilities..."
              className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
            >
              <span aria-hidden="true" className="block">
                {"Smarter Technology".split("").map((character, index) => (
                  <motion.span
                    key={`title-first-${index}`}
                    className="inline-block"
                    style={{ whiteSpace: "pre" }}
                    initial={reduceMotion ? false : { opacity: 0, y: 18, filter: "blur(5px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.28,
                      delay: reduceMotion ? 0 : index * 0.045,
                      ease: "easeOut",
                    }}
                  >
                    {character}
                  </motion.span>
                ))}
              </span>
              <span aria-hidden="true" className="block text-white">
                {"Better Possibilities...".split("").map((character, index) => (
                  <motion.span
                    key={`title-second-${index}`}
                    className="inline-block"
                    style={{ whiteSpace: "pre" }}
                    initial={reduceMotion ? false : { opacity: 0, y: 18, filter: "blur(5px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.28,
                      delay: reduceMotion ? 0 : 0.95 + index * 0.045,
                      ease: "easeOut",
                    }}
                  >
                    {character}
                  </motion.span>
                ))}
                {!reduceMotion && (
                  <motion.span
                    aria-hidden="true"
                    className="ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] bg-[#A9EFFF] align-baseline"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
                  />
                )}
              </span>
            </h1>
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : 1.9,
              }}
              className="mt-4 max-w-xl text-lg leading-8 text-slate-200 sm:text-xl"
            >
              <strong className="font-bold">WIZMAVEN</strong> delivers
              intelligent, integrated and future-ready
              technology solutions that simplify complexity, strengthen
              business capabilities and accelerate digital transformation. We
              combine IT infrastructure, system integration and emerging
              technologies to create smarter, connected and scalable business
              ecosystems.
            </motion.p>
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : 2.15,
              }}
              className="mt-7 flex flex-col gap-3 sm:flex-row"
            >
              <Button to="/what-we-do" showArrow className="shadow-lg shadow-[#020617]/30">
                Explore Our Services
              </Button>
              <Button
                onClick={openTalkModal}
                variant="outline"
                showArrow
                className="border-[#00BFFF]/70 bg-slate-950/20"
              >
                Let&apos;s Talk
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* COMPANY OVERVIEW */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">

            <AnimatedSection
              direction="left"
              className="global-section-heading"
            >
              <h2 className="global-heading text-3xl font-bold leading-[1.12] tracking-[-0.035em] sm:text-4xl lg:text-5xl">
                {company.overview.heading}
              </h2>

              <p className="mt-7 text-base leading-8 text-slate-600">
                <strong className="font-bold">{company.name}</strong>
                {company.overview.description.slice(company.name.length)}
              </p>

              <div className="mt-5 grid gap-3 text-base leading-7 text-slate-600">
                {[
                  { Icon: Lightbulb, title: "Innovative Technology", description: "Leveraging modern technologies to transform business challenges into smarter solutions." },
                  { Icon: Gauge, title: "Operational Excellence", description: "Simplifying processes, improving efficiency and optimising business performance." },
                  { Icon: Target, title: "Expertise That Delivers", description: "Combining technical knowledge, industry experience and business process understanding." },
                  { Icon: Users, title: "Dynamic Team, Shared Vision", description: "Bringing together young, skilled professionals driven by innovation and customer success." },
                ].map(({ Icon, title, description }) => (
                  <div key={title} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#DDF8FF] text-[#0060DF]">
                      <Icon size={17} strokeWidth={2} />
                    </div>
                    <p>
                      <strong className="font-semibold text-slate-900">{title}:</strong>{" "}
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                to="/our-story/company"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-[#0052C2] transition-colors hover:text-[#0052C2]"
              >
                Discover Our Company
                <ArrowUpRight size={18} />
              </Link>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="relative rounded-[2rem] border border-slate-200 bg-slate-50 p-8 sm:p-12">
                <div className="absolute right-8 top-8 text-[#006DFA]/20">
                  <Cpu size={64} />
                </div>

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0052C2]">
                  Our Core Technology Capabilities
                </p>

                <div className="mt-10 space-y-7">
                  {company.capabilities.slice(0, 4).map((item) => {
                    const Icon = capabilityIcons[item.title] ?? Cpu;

                    return (
                      <div key={item.title} className="flex gap-5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#0052C2] shadow-sm">
                          <Icon size={22} />
                        </div>

                        <div>
                          <h3 className="font-semibold text-slate-900">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-6 text-slate-500">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </AnimatedSection>

          </div>
        </Container>
      </section>

      {/* SERVICES SECTION */}
      <section className="bg-slate-50 py-24 lg:py-32">
        <Container>
          <SectionHeading
            title="Technology Solutions Tailored to Your Business."
            description="Explore technology capabilities that help organizations address challenges, modernize operations and support adaptable digital systems."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button to="/what-we-do" variant="outline" showArrow>
              Explore All Services
            </Button>
          </div>
        </Container>
      </section>

      {/* INDUSTRIES SECTION */}
      <section className="py-24 lg:py-32">
        <Container>
          <SectionHeading
            title="Technology Tailored to Your Industry."
            description="Every industry faces distinct challenges. We align our technology solutions with your business requirements and operational priorities."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredIndustries.map((industry, index) => (
              <IndustryCard
                key={industry.id}
                industry={industry}
                index={index}
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button to="/industries-we-serve" variant="outline" showArrow>
              Explore All Industries
            </Button>
          </div>
        </Container>
      </section>

      {/* CAPABILITIES SECTION */}
      <section className="relative overflow-hidden bg-slate-950 py-24 text-white lg:py-32">
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#EFFAFF]/10 blur-[120px]" />

        <Container>
          <SectionHeading
            title="Connecting Technology Unlocking Possibilities..."
            description="We unite technical expertise, intelligent technologies and digital capabilities to meet evolving business requirements."
            light
          />

          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item, index) => {
              const Icon = capabilityIcons[item.title] ?? Cpu;

              return (
                <AnimatedSection
                  key={item.title}
                  delay={index * 0.08}
                  className="h-full"
                >
                  <div className="group h-full bg-slate-950 p-8 transition-colors duration-300 hover:bg-slate-900">
                    <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl border border-[#00BFFF]/20 bg-[#00BFFF]/10 text-[#00BFFF] transition-transform duration-300 group-hover:-translate-y-1">
                      <Icon size={23} />
                    </div>

                    <h3 className="text-lg font-semibold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Button to="/our-story" variant="outline" showArrow>
              Discover <strong className="font-bold">WIZMAVEN</strong>
            </Button>
          </div>
        </Container>
      </section>

      

    </div>
  );
}
