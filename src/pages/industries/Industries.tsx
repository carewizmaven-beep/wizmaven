import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  GraduationCap,
  Landmark,
  ShoppingBag,
  Factory,
  Building2,
  Layers3,
  Network,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import {
  additionalIndustryVerticals,
  industries,
} from "../../data/industries";

const industryIcons: Record<string, LucideIcon> = {
  healthcare: Activity,
  education: GraduationCap,
  "banking-finance": Landmark,
  banking: Landmark,
  finance: Landmark,
  retail: ShoppingBag,
  manufacturing: Factory,
  enterprise: Building2,
  corporate: Building2,
};

function getIndustryIcon(id: string): LucideIcon {
  return industryIcons[id.toLowerCase()] ?? Layers3;
}

export default function Industries() {
  return (
    <div className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative isolate min-h-[500px] w-full overflow-hidden bg-[#020617] text-white sm:min-h-[560px] lg:aspect-[2/1] lg:min-h-[560px]">
        <img
          src="/images/industries-hero-background.png"
          alt=""
          aria-hidden="true"
          width={1365}
          height={768}
          loading="eager"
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
              Technology Solutions Across{" "}
              <span className="text-white">Industries...</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-200 sm:text-xl">
              Every industry has distinct challenges and opportunities. We
              bring technology, digital capabilities, and IT solutions together
              to support evolving business requirements.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#industry-list"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-brand-gradient px-6 py-3.5 text-sm font-bold text-[#020617] transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Explore Industries
                <ArrowRight size={18} />
              </a>
              <Link
                to="/contact"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#00BFFF]/70 bg-slate-950/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#00BFFF] hover:bg-[#020617]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Discuss Your Needs
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
      {/* Industries Grid */}
      <section id="industry-list" className="py-24 md:py-32">
        <Container>
          <SectionHeading
            title="Technology Tailored to Every Industry."
            description="Explore the sectors we support with adaptable technology solutions, digital capabilities, and business-focused IT services."
          />

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => {
              const Icon = getIndustryIcon(industry.id);

              return (
                <motion.article
                  key={industry.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: (index % 3) * 0.1,
                  }}
                  whileHover={{ y: -7 }}
                  className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-[#A9EFFF] hover:shadow-xl"
                >
                  <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#00BFFF]/5 transition-transform duration-500 group-hover:scale-150" />

                  <div className="relative">
                    <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-[#00BFFF] transition-colors duration-300 group-hover:bg-[#00BFFF] group-hover:text-slate-950">
                      <Icon size={27} strokeWidth={1.7} />
                    </div>

                    <h2 className="text-xl font-semibold text-slate-900">
                      {industry.title}
                    </h2>

                    <p className="mt-3 text-sm font-medium leading-6 text-[#0052C2]">
                      {industry.tagline}
                    </p>

                    <p className="mt-4 min-h-[100px] text-sm leading-7 text-slate-600">
                      {industry.description}
                    </p>

                    <Link
                      to={industry.route}
                      className="mt-7 inline-flex items-center gap-2 border-t border-slate-100 pt-5 text-sm font-semibold text-slate-900 transition-colors hover:text-[#0060DF]"
                    >
                      Explore Industry
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-20 md:py-24">
        <Container>
          <SectionHeading
            title="More Industry Verticals & Domains We Serve."
            description="Our work also spans these sectors and public-sector organisations, alongside the industries above."
            align="center"
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {additionalIndustryVerticals.map((industry) => (
              <div
                key={industry}
                className="rounded-2xl border border-slate-200 bg-white p-5 text-center font-medium text-slate-700"
              >
                {industry}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Technology Approach */}
      <section className="bg-slate-50 py-24 md:py-28">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              

              <h2 className="text-3xl font-semibold leading-tight tracking-tight text-slate-950 md:text-4xl">
                One Technology Partner. Diverse Industry Requirements.
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-600">
                Effective technology begins with understanding how a business
                operates. Our approach focuses on aligning digital solutions
                and IT capabilities with industry-specific workflows,
                operational priorities, and long-term objectives.
              </p>

              <Link
                to="/what-we-do"
                className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-slate-950 transition hover:text-[#0060DF]"
              >
                Explore Our Services
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: Activity,
                  title: "Understand",
                  description: "Identify industry needs and business challenges.",
                },
                {
                  icon: Layers3,
                  title: "Strategize",
                  description: "Align technology with operational priorities.",
                },
                {
                  icon: Network,
                  title: "Integrate",
                  description: "Connect systems, processes, and capabilities.",
                },
                {
                  icon: ShieldCheck,
                  title: "Evolve",
                  description: "Adaptable, dependable environments designed for evolving needs.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <Icon
                      size={27}
                      strokeWidth={1.7}
                      className="text-[#0060DF]"
                    />

                    <h3 className="mt-5 font-semibold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      
    </div>
  );
}
