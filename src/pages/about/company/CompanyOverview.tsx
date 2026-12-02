import PageHeroArtwork from "../../../components/PageHeroArtwork";

import { motion } from "framer-motion";
import {
  Building2,
  Cpu,
  Layers3,
  Target,
  Workflow,
} from "lucide-react";

import Container from "../../../components/Container";
import CompanyAssociations from "../../../components/CompanyAssociations";
import SectionHeading from "../../../components/SectionHeading";
import Button from "../../../components/Button";
import { useTalkModal } from "../../../components/TalkModalContext";
import { company } from "../../../data/company";

const highlights = [
  {
    icon: Cpu,
    title: "Technology-Driven",
    description:
      "Applying modern technologies to create practical and future-ready business solutions.",
  },
  {
    icon: Layers3,
    title: "Integrated Capabilities",
    description:
      "Bringing software, hardware, infrastructure and digital expertise together.",
  },
  {
    icon: Workflow,
    title: "Solution-Oriented",
    description:
      "Understanding business requirements and translating them into meaningful technology solutions.",
  },
  {
    icon: Target,
    title: "Business-Focused",
    description:
      "Keeping performance, reliability, scalability and long-term value at the centre of every solution.",
  },
];

export default function CompanyOverview() {
  const { openTalkModal } = useTalkModal();

  return (
    <main className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-[#111827] py-24 text-white md:py-32 page-hero">
        <PageHeroArtwork variant="company" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_15%,rgba(6,182,212,0.25),transparent_35%),radial-gradient(circle_at_10%_90%,rgba(6,182,212,0.16),transparent_35%)]" />

        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            

            <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Technology
              <span className="block bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                That Moves Business Forward.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              Discover the vision, capabilities and technology-led approach
              behind {company.name}.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/our-story/mission-vision" showArrow>
                Explore Mission & Vision
              </Button>
              <Button
                onClick={openTalkModal}
                variant="outline"
                showArrow
                className="border-cyan-300/70"
              >
                Let&apos;s Talk
              </Button>
            </div>
          </motion.div>
        </Container>
        <div className="absolute -right-32 top-10 -z-10 h-96 w-96 rounded-full border border-cyan-300/10" />
        <div className="absolute -right-20 top-24 -z-10 h-72 w-72 rounded-full border border-cyan-300/10" />
      </section>

      {/* Company Overview */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid items-start gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div>
              <SectionHeading
                title={company.overview.heading}
                description={company.overview.description}
              />
            </div>

            <motion.div
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-8 md:p-10"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-cyan-300">
                <Building2 size={27} />
              </div>

              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">
                Our Approach
              </p>

              <p className="mt-5 text-lg leading-8 text-slate-700">
                {company.overview.secondaryDescription}
              </p>

              <div className="mt-8 h-px bg-slate-200" />

              <p className="mt-7 text-sm font-medium text-slate-500">
                Our Positioning
              </p>

              <p className="mt-2 text-xl font-semibold leading-8 text-slate-900">
                {company.positioning}
              </p>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Company History */}
      <section className="bg-slate-50 py-20 md:py-28">
        <Container>
          <SectionHeading
            title="From a Small Association to a Full-Stack IT Partner."
            description="The journey from a group of young technologists to an IT infrastructure and managed services partner."
            align="center"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {company.history.map((item, index) => (
              <motion.article
                key={item.period}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-700">
                  {item.period}
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-4 leading-8 text-slate-600">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      {/* Achievements and Credentials */}
      <section className="py-20 md:py-28">
        <Container>
          <SectionHeading
            title="Achievements & Credentials."
            description="The company profile's key milestones, service coverage and registrations."
            align="center"
          />

          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {company.achievements.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-6 text-center"
              >
                <p className="text-3xl font-semibold text-cyan-700">
                  {item.value}
                </p>
                <p className="mt-2 text-sm font-medium leading-6 text-slate-600">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {company.credentials.map((credential) => (
              <div
                key={credential.identifier}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-7"
              >
                <h3 className="text-lg font-semibold text-slate-950">
                  {credential.title}
                </h3>
                <p className="mt-2 font-semibold text-cyan-700">
                  {credential.identifier}
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {credential.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Our Strengths */}
      <section className="py-20 md:py-28">
        <Container>
          <SectionHeading
            title="Technology With Purpose."
            description="Our approach is shaped by practical thinking, connected capabilities and a commitment to meaningful outcomes."
            align="center"
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={{ y: -7 }}
                  className="rounded-2xl border border-slate-200 bg-white p-7 transition-shadow hover:shadow-xl hover:shadow-slate-200/60"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-6 text-lg font-semibold text-slate-950">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      <CompanyAssociations />
    </main>
  );
}
