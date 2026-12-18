import {
  ArrowUpRight,
  BrainCircuit,
  ChartNoAxesCombined,
  Code2,
  Cpu,
  Gauge,
  Lightbulb,
  Network,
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
  "IT Infrastructure & System Integration": Network,
  Cybersecurity: ShieldCheck,
  "Digital Transformation": RefreshCw,
};

function prioritizeExisting<T>(
  items: T[],
  getSearchText: (item: T) => string,
  industryItems = false
): T[] {
  const getPriority = (item: T) => {
    const value = getSearchText(item);

    if (industryItems) {
      return /it infrastructure/i.test(value) ? 0 : 1;
    }

    if (/it infrastructure/i.test(value)) return 0;
    if (/software development/i.test(value)) return 1;
    if (/hardware/i.test(value)) return 2;
    return 3;
  };

  return items
    .map((item, originalIndex) => ({ item, originalIndex }))
    .sort(
      (a, b) =>
        getPriority(a.item) - getPriority(b.item) ||
        a.originalIndex - b.originalIndex
    )
    .map(({ item }) => item);
}

export default function Home() {
  const reduceMotion = useReducedMotion();
  const { openTalkModal } = useTalkModal();

  const infrastructureService = services.find((service) =>
    /it infrastructure/i.test(
      `${service.id} ${service.title} ${service.category ?? ""}`
    )
  );

  const softwareService = services.find((service) =>
    /software development/i.test(
      `${service.id} ${service.title} ${service.category ?? ""}`
    )
  );

  const hardwareService = services.find((service) =>
    /hardware/i.test(
      `${service.id} ${service.title} ${service.category ?? ""}`
    )
  );

  const selectedServiceIds = [
    infrastructureService?.id,
    softwareService?.id,
    hardwareService?.id,
  ];

  const featuredServices = prioritizeExisting(
    [
      infrastructureService,
      softwareService,
      hardwareService,
      services.find(
        (service) => !selectedServiceIds.includes(service.id)
      ),
    ].filter((service): service is (typeof services)[number] =>
      service !== undefined
    ),
    (service) =>
      `${service.id} ${service.title} ${service.category ?? ""}`
  );

  const featuredIndustries = prioritizeExisting(
    industries.slice(0, 3),
    (industry) =>
      `${industry.id} ${industry.title} ${industry.shortTitle ?? ""}`,
    true
  );

  const capabilities = prioritizeExisting(
    company.capabilities.slice(0, 6),
    (item) => item.title
  );

  const coreCapabilities = prioritizeExisting(
    [
      ...company.capabilities.slice(0, 3),
      ...company.capabilities.filter(
        (item) =>
          item.title === "IT Infrastructure & System Integration"
      ),
    ],
    (item) => item.title
  );

  return (
    <div className="overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative isolate min-h-[500px] w-full overflow-hidden bg-[#020617] text-white sm:min-h-[560px] lg:min-h-[680px]">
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
          className="relative z-10 mx-auto flex min-h-[500px] max-w-7xl items-start px-6 pb-12 pt-24 sm:min-h-[560px] sm:px-8 sm:pt-28 lg:min-h-[680px] lg:pb-16 lg:pt-24"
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
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, y: 18, filter: "blur(5px)" }
                    }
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
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, y: 18, filter: "blur(5px)" }
                    }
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
                    transition={{
                      duration: 0.9,
                      repeat: Infinity,
                      ease: "linear",
                    }}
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
              <Button
                to="/what-we-do"
                showArrow
                className="shadow-lg shadow-[#020617]/30"
              >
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
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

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

              <div className="mt-9 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    Icon: Lightbulb,
                    title: "Innovative Technology",
                    description:
                      "Leveraging modern technologies to transform business challenges into smarter solutions.",
                  },
                  {
                    Icon: Gauge,
                    title: "Operational Excellence",
                    description:
                      "Simplifying processes, improving efficiency and optimising business performance.",
                  },
                  {
                    Icon: Target,
                    title: "Expertise That Delivers",
                    description:
                      "Combining technical knowledge, industry experience and business process understanding.",
                  },
                  {
                    Icon: Users,
                    title: "Dynamic Team, Shared Vision",
                    description:
                      "Bringing together young, skilled professionals driven by innovation and customer success.",
                  },
                ].map(({ Icon, title, description }, index) => (
                  <div
                    key={title}
                    className="group relative flex gap-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/60 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#006DFA]/40 hover:shadow-lg hover:shadow-blue-900/5"
                  >
                    <div className="absolute bottom-3 left-0 top-3 w-[3px] rounded-full bg-[#006DFA] opacity-50 transition-all duration-300 group-hover:opacity-100" />

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DDF8FF] text-[#0060DF] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#006DFA] group-hover:text-white">
                      <Icon size={20} strokeWidth={1.8} />
                    </div>

                    <div className="min-w-0">

                      <h3 className="text-sm font-bold leading-5 text-slate-900 sm:text-base">
                        {title}
                      </h3>

                      <p className="mt-2 text-xs leading-6 text-slate-500 sm:text-sm">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                to="/our-story/company"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-[#0052C2] transition-all duration-300 hover:gap-3"
              >
                Discover Our Company
                <ArrowUpRight size={18} />
              </Link>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50 p-6 sm:p-9 md:p-11">

                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#006DFA]/[0.06] blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-[#00BFFF]/[0.08] blur-3xl" />

                <div className="relative z-10 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0052C2] sm:text-sm">
                      Our Core Technology Capabilities
                    </p>
                    <div className="mt-3 h-[3px] w-16 rounded-full bg-[#006DFA]" />
                  </div>

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#006DFA]/15 bg-white text-[#006DFA] shadow-sm sm:h-14 sm:w-14">
                    <Cpu size={27} strokeWidth={1.6} />
                  </div>
                </div>

                <div className="relative z-10 mt-10">

                  <div className="absolute bottom-8 left-[23px] top-8 w-px bg-gradient-to-b from-[#006DFA] via-[#00BFFF]/60 to-transparent sm:left-[27px]" />

                  <div className="space-y-3">
                    {coreCapabilities.map((item, index) => {
                      const Icon = capabilityIcons[item.title] ?? Cpu;

                      return (
                        <div
                          key={item.title}
                          className="group relative flex gap-4 rounded-2xl p-3 transition-all duration-300 hover:bg-white hover:shadow-md hover:shadow-blue-950/5 sm:gap-5 sm:p-4"
                        >
                          <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#006DFA]/15 bg-white text-[#0052C2] shadow-sm transition-all duration-300 group-hover:border-[#006DFA] group-hover:bg-[#006DFA] group-hover:text-white sm:h-14 sm:w-14">
                            <Icon size={23} strokeWidth={1.7} />
                          </div>

                          <div className="min-w-0 flex-1 pt-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <h3 className="text-base font-bold leading-6 text-slate-900 transition-colors duration-300 group-hover:text-[#0052C2] sm:text-lg">
                                {item.title}
                              </h3>

                            </div>
                                                  <p className="mt-2 text-sm leading-6 text-slate-500">
                              {item.description}
                            </p>
                          </div>

                          <div className="absolute bottom-3 right-3 h-1.5 w-1.5 rounded-full bg-[#00BFFF] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        </div>
                      );
                    })}
                  </div>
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

          <div className="relative mt-16">

            <div className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-0 z-0 hidden h-[2px] bg-gradient-to-r from-[#00BFFF]/30 via-[#006DFA] to-[#00BFFF]/30 lg:block" />

            <div className="relative z-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {featuredServices.map((service, index) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  index={index}
                  featured
                />
              ))}
            </div>
          </div>

          <div className="mt-14 text-center">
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

          <div className="relative mt-16">

            <div className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-0 z-0 hidden h-[2px] bg-gradient-to-r from-[#00BFFF]/30 via-[#006DFA] to-[#00BFFF]/30 lg:block" />

            <div className="relative z-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {featuredIndustries.map((industry, index) => (
                <IndustryCard
                  key={industry.id}
                  industry={industry}
                  index={index}
                  featured
                />
              ))}
            </div>
          </div>

          <div className="mt-14 text-center">
            <Button
              to="/industries-we-serve"
              variant="outline"
              showArrow
            >
              Explore All Industries
            </Button>
          </div>
        </Container>
      </section>


      {/* CAPABILITIES SECTION - TECHNOLOGY CONSTELLATION */}
      <section className="relative isolate overflow-hidden bg-slate-950 py-24 text-white lg:py-32">

        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#EFFAFF]/10 blur-[120px]" />

        <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#006DFA]/10 blur-[120px]" />

        <Container>
          <SectionHeading
            title="Connecting Technology Unlocking Possibilities..."
            description="We unite technical expertise, intelligent technologies and digital capabilities to meet evolving business requirements."
            light
          />

          <div className="relative mt-20 lg:mt-24">

            <div className="pointer-events-none absolute bottom-10 left-1/2 top-10 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#00BFFF]/50 to-transparent lg:block" />

            <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#00BFFF]/20 bg-[#020617] shadow-[0_0_60px_rgba(0,109,250,0.12)] lg:flex">
              <div className="absolute inset-3 rounded-full border border-dashed border-[#00BFFF]/30 animate-[spin_25s_linear_infinite]" />
              <div className="absolute inset-6 rounded-full border border-[#006DFA]/30" />
              <Cpu size={30} className="text-[#00BFFF]" strokeWidth={1.4} />
              <div className="absolute h-2 w-2 rounded-full bg-[#00BFFF] shadow-[0_0_15px_5px_rgba(0,191,255,0.45)]" />
            </div>

            <div className="relative grid gap-x-24 gap-y-14 lg:grid-cols-2 lg:gap-y-20">

              {capabilities.map((item, index) => {
                const Icon = capabilityIcons[item.title] ?? Cpu;
                const isLeft = index % 2 === 0;

                return (
                  <AnimatedSection
                    key={item.title}
                    delay={index * 0.08}
                    direction={isLeft ? "left" : "right"}
                    className="h-full"
                  >
                    <div
                      className={`
                        group relative flex h-full flex-col
                        border-b border-white/10 pb-9
                        transition-all duration-500
                        lg:border-b-0 lg:pb-0
                        ${isLeft ? "lg:pr-5" : "lg:pl-5"}
                      `}
                    >

                      <div
                        className={`
                          pointer-events-none absolute top-7 hidden h-px
                          w-12 bg-gradient-to-r from-[#00BFFF]/10
                          to-[#00BFFF]/70 lg:block
                          ${isLeft ? "right-[-3rem]" : "left-[-3rem]"}
                        `}
                      />

                      <div
                        className={`
                          pointer-events-none absolute top-[1.55rem] hidden
                          h-2.5 w-2.5 rounded-full border border-[#00BFFF]
                          bg-slate-950 shadow-[0_0_12px_3px_rgba(0,191,255,0.35)]
                          lg:block
                          ${isLeft ? "right-[-3.3rem]" : "left-[-3.3rem]"}
                        `}
                      />

                      <div className="relative mb-7 flex items-center gap-5">

                        <div className="relative flex h-[68px] w-[68px] shrink-0 items-center justify-center">

                          <div className="absolute inset-0 rounded-[22px] border border-[#00BFFF]/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-[#00BFFF]/60" />

                          <div className="absolute inset-[7px] rounded-2xl bg-[#00BFFF]/[0.07] transition-all duration-500 group-hover:bg-[#006DFA]/20 group-hover:shadow-[0_0_25px_rgba(0,191,255,0.16)]" />

                          <Icon
                            size={27}
                            strokeWidth={1.6}
                            className="relative z-10 text-[#00BFFF] transition-all duration-500 group-hover:scale-110 group-hover:text-white"
                          />
                        </div>

                        <div className="h-px max-w-32 flex-1 bg-gradient-to-r from-[#00BFFF]/40 to-transparent transition-all duration-500 group-hover:from-[#00BFFF] lg:max-w-40" />
                      </div>

                      <div className="relative">

                        <h3 className="max-w-md text-xl font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-[#00BFFF] sm:text-2xl">
                          {item.title}
                        </h3>

                        <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400 transition-colors duration-300 group-hover:text-slate-300 sm:text-base">
                          {item.description}
                        </p>

                      </div>

                      <div className="mt-7 h-px w-full max-w-sm origin-left bg-gradient-to-r from-[#006DFA]/60 via-[#00BFFF]/20 to-transparent transition-transform duration-500 group-hover:scale-x-110" />

                    </div>
                  </AnimatedSection>
                );
              })}

            </div>
          </div>

          <div className="mt-16 text-center">
            <Button to="/our-story" variant="outline" showArrow>
              Discover <strong className="font-bold">WIZMAVEN</strong>
            </Button>
          </div>

        </Container>
      </section>

    </div>
  );
}
