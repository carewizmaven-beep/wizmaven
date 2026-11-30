
import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Network,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import Container from "../../components/Container";
import Button from "../../components/Button";
import SectionHeading from "../../components/SectionHeading";
import AnimatedSection from "../../components/AnimatedSection";
import ServiceCard from "../../components/ServiceCard";
import IndustryCard from "../../components/IndustryCard";
import { useTalkModal } from "../../components/TalkModalContext";

import { company } from "../../data/company";
import { services } from "../../data/services";
import { industries } from "../../data/industries";

const capabilityIcons = [
  BrainCircuit,
  Code2,
  Database,
  Network,
  ShieldCheck,
  Cpu,
];

export default function Home() {
  const { openTalkModal } = useTalkModal();
  const featuredServices = services.slice(0, 3);
  const featuredIndustries = industries.slice(0, 3);
  const capabilities = company.capabilities.slice(0, 6);

  return (
    <div className="overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative isolate aspect-[1365/768] w-full overflow-hidden bg-[#07172f]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <div className="hero-banner-shift absolute inset-0">
            <img
              src="/images/wizmaven-engineering-intelligence-banner.png"
              alt="Engineering Intelligence. Enabling Evolution."
              className="hero-banner-image absolute inset-0 h-full w-full object-fill"
            />
            <div
              aria-hidden="true"
              className="hero-banner-sweep pointer-events-none absolute inset-y-0 left-[-30%] z-[1] w-[28%] rotate-12 bg-gradient-to-r from-transparent via-cyan-200/10 to-transparent"
            />

            <Link
              to="/services"
              aria-label="Explore Our Services"
              className="absolute bottom-[23.05%] left-[5.35%] z-10 h-[8.35%] w-[23.35%] cursor-pointer rounded-full"
            />
            <button
              type="button"
              onClick={openTalkModal}
              aria-label="Let's Talk"
              aria-haspopup="dialog"
              className="absolute bottom-[23.05%] left-[30.48%] z-10 h-[8.35%] w-[19.35%] cursor-pointer rounded-full border-0 bg-transparent p-0"
            />
          </div>
        </motion.div>
      </section>

      {/* COMPANY OVERVIEW */}
      <section className="py-24 lg:py-32">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">

            <AnimatedSection direction="left">
              <h2 className="text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl">
                {company.overview.heading}
              </h2>

              <p className="mt-7 text-base leading-8 text-slate-600">
                {company.overview.description}
              </p>

              <p className="mt-5 text-base leading-8 text-slate-600">
                {company.overview.secondaryDescription}
              </p>

              <Link
                to="/about/company"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-cyan-700 transition-colors hover:text-blue-700"
              >
                Discover Our Company
                <ArrowUpRight size={18} />
              </Link>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="relative rounded-[2rem] border border-slate-200 bg-slate-50 p-8 sm:p-12">
                <div className="absolute right-8 top-8 text-cyan-500/20">
                  <Sparkles size={64} />
                </div>

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
                  Our Technology Focus
                </p>

                <div className="mt-10 space-y-7">
                  {company.capabilities.slice(0, 4).map((item, index) => {
                    const Icon = capabilityIcons[index];

                    return (
                      <div key={item.title} className="flex gap-5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-cyan-700 shadow-sm">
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
            title="Technology Services Built Around Business Needs."
            description="Explore technology capabilities designed to help organizations solve challenges, modernize operations and build adaptable digital systems."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button to="/services" variant="outline" showArrow>
              Explore All Services
            </Button>
          </div>
        </Container>
      </section>

      {/* INDUSTRIES SECTION */}
      <section className="py-24 lg:py-32">
        <Container>
          <SectionHeading
            title="Technology That Adapts to Your Industry."
            description="Different industries face different challenges. Our technology approach focuses on understanding business requirements and aligning solutions with operational needs."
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
            <Button to="/industries" variant="outline" showArrow>
              Explore All Industries
            </Button>
          </div>
        </Container>
      </section>

      {/* CAPABILITIES SECTION */}
      <section className="relative overflow-hidden bg-slate-950 py-24 text-white lg:py-32">
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

        <Container>
          <SectionHeading
            title="Connecting Technology. Creating Possibilities."
            description="A combination of engineering, intelligent technologies and digital capabilities to address evolving business requirements."
            light
          />

          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item, index) => {
              const Icon = capabilityIcons[index];

              return (
                <AnimatedSection
                  key={item.title}
                  delay={index * 0.08}
                  className="h-full"
                >
                  <div className="group h-full bg-slate-950 p-8 transition-colors duration-300 hover:bg-slate-900">
                    <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 transition-transform duration-300 group-hover:-translate-y-1">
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
            <Button to="/about" variant="outline" showArrow>
              Know More About Us
            </Button>
          </div>
        </Container>
      </section>

      

    </div>
  );
}
