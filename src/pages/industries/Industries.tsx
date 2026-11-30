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
      <section className="page-hero-banner relative isolate aspect-[1672/941] w-full overflow-hidden bg-[#020d22] text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
        <div className="hero-banner-shift absolute inset-0">
        <img
          src="/images/technology-solutions-across-industries.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-fill"
        />
        <h1 className="sr-only">Technology Solutions Across Industries.</h1>
        <p className="sr-only">
          Every industry has distinct challenges and opportunities. We bring
          technology, digital capabilities, and IT solutions together to
          support evolving business requirements.
        </p>

        <a
          href="#industry-list"
          aria-label="Explore Industries"
          className="absolute left-[4%] top-[72.8%] z-10 h-[max(44px,8.35%)] w-[20.5%] -translate-y-1/2 cursor-pointer rounded-full transition-shadow hover:shadow-[0_0_24px_rgba(34,211,238,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        />
        <Link
          to="/contact"
          aria-label="Discuss Your Needs"
          className="absolute left-[26.2%] top-[72.8%] z-10 h-[max(44px,8.35%)] w-[20.2%] -translate-y-1/2 cursor-pointer rounded-full transition-shadow hover:shadow-[0_0_24px_rgba(34,211,238,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        >
          <span className="sr-only">Discuss Your Needs</span>
        </Link>

        <Link
          to="/industries/banking-finance"
          aria-label="Explore Banking and Finance"
          className="absolute left-[53.5%] top-[42%] z-10 h-[40%] w-[8.1%] -translate-y-1/2 rounded-lg hover:bg-cyan-300/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
        />
        <Link
          to="/industries/education"
          aria-label="Explore Education"
          className="absolute left-[62.4%] top-[40.5%] z-10 h-[41%] w-[7.8%] -translate-y-1/2 rounded-lg hover:bg-cyan-300/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
        />
        <Link
          to="/industries/manufacturing"
          aria-label="Explore Manufacturing"
          className="absolute left-[70.4%] top-[40%] z-10 h-[42%] w-[7.8%] -translate-y-1/2 rounded-lg hover:bg-cyan-300/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
        />
        <Link
          to="/industries/healthcare"
          aria-label="Explore Healthcare"
          className="absolute left-[78.7%] top-[39%] z-10 h-[42%] w-[7.8%] -translate-y-1/2 rounded-lg hover:bg-cyan-300/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
        />
        <Link
          to="/industries/retail"
          aria-label="Explore Retail"
          className="absolute left-[85.6%] top-[40.5%] z-10 h-[41%] w-[6.4%] -translate-y-1/2 rounded-lg hover:bg-cyan-300/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
        />
        <Link
          to="/industries/enterprise"
          aria-label="Explore Enterprises"
          className="absolute left-[92.5%] top-[43%] z-10 h-[38%] w-[4.4%] -translate-y-1/2 rounded-lg hover:bg-cyan-300/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
        />
        </div>
        </motion.div>
      </section>
      {/* Industries Grid */}
      <section id="industry-list" className="py-24 md:py-32">
        <Container>
          <SectionHeading
            title="Technology Built Around Industry Needs"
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
                  className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-cyan-200 hover:shadow-xl"
                >
                  <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-cyan-400/5 transition-transform duration-500 group-hover:scale-150" />

                  <div className="relative">
                    <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-cyan-300 transition-colors duration-300 group-hover:bg-cyan-400 group-hover:text-slate-950">
                      <Icon size={27} strokeWidth={1.7} />
                    </div>

                    <h2 className="text-xl font-semibold text-slate-900">
                      {industry.title}
                    </h2>

                    <p className="mt-3 text-sm font-medium leading-6 text-cyan-700">
                      {industry.tagline}
                    </p>

                    <p className="mt-4 min-h-[100px] text-sm leading-7 text-slate-600">
                      {industry.description}
                    </p>

                    <Link
                      to={industry.route}
                      className="mt-7 inline-flex items-center gap-2 border-t border-slate-100 pt-5 text-sm font-semibold text-slate-900 transition-colors hover:text-cyan-600"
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
                to="/services"
                className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-slate-950 transition hover:text-cyan-600"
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
                  description: "Build adaptable and dependable environments.",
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
                      className="text-cyan-600"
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
