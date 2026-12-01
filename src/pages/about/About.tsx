import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Compass,
  Lightbulb,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import { company } from "../../data/company";

const principles = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Exploring thoughtful technology approaches that address evolving business needs.",
  },
  {
    icon: ShieldCheck,
    title: "Reliability",
    description:
      "Earning trust through dependable solutions and a responsible approach to technology.",
  },
  {
    icon: Workflow,
    title: "Integration",
    description:
      "Connecting systems, processes and capabilities to create cohesive technology environments.",
  },
];

const About = () => {
  return (
    <main className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="page-hero-banner relative isolate min-h-[500px] w-full overflow-hidden bg-[#111827] text-white sm:min-h-[560px] lg:aspect-[2/1] lg:min-h-[560px]">
        <img
          src="/images/our-story-hero-background.png"
          alt=""
          aria-hidden="true"
          width={1365}
          height={768}
          className="absolute inset-0 h-full w-full object-cover object-[70%_center] sm:object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#031027]/90 via-[#031027]/65 to-[#031027]/15"
        />

        <div className="relative z-10 mx-auto flex min-h-[500px] max-w-7xl items-start px-6 pb-12 pt-24 sm:min-h-[560px] sm:px-8 sm:pt-28 lg:h-full lg:min-h-0 lg:pb-0 lg:pt-28">
          <div className="grid w-full items-start gap-14 lg:grid-cols-[1.15fr_0.85fr]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              

              <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Technology That Empowers a{" "}
                <span className="bg-gradient-to-r from-cyan-300 to-cyan-300 bg-clip-text text-transparent">
                  Smarter Tomorrow.
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
                {company.positioning}
              </p>

              <p className="mt-4 max-w-2xl leading-7 text-slate-400">
                {company.brand.identity}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/about/company"
                  className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-7 py-3.5 font-semibold text-white transition hover:bg-cyan-400"
                >
                  Discover Our Company
                  <ArrowUpRight size={18} />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-semibold text-white transition hover:border-cyan-300 hover:bg-white/5"
                >
                  Get in Touch
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>

           
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                title={company.overview.heading}
                description={company.overview.description}
                align="left"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl border border-slate-200 bg-slate-50 p-8 sm:p-10"
            >
              <div className="absolute right-7 top-7 text-cyan-100">
                <Building2 size={66} />
              </div>

              <div className="relative">
                

                <h3 className="text-2xl font-bold text-slate-900">
                  A Technology-Led Approach to Business Progress.
                </h3>

                <p className="mt-5 leading-8 text-slate-600">
                  {company.overview.secondaryDescription}
                </p>

                <div className="mt-8 flex items-center gap-3 border-t border-slate-200 pt-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-100 text-cyan-600">
                    <Compass size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">
                      Our Direction
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Purposeful technology. Meaningful progress.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Brand Philosophy */}
      <section className="bg-slate-50 py-24">
        <Container>
          <SectionHeading
            title="We Listen. We Plan. We Deliver."
            description="Technology should serve people and business. These principles guide every project we undertake."
          />

          <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
            {company.philosophy.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
              >
                <h3 className="text-2xl font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-4 leading-7 text-slate-600">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      {/* Purpose */}
      <section className="bg-slate-50 py-24">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-600">
              <Compass size={32} />
            </div>

            

            <h2 className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
              {company.purpose.heading}
            </h2>

            <p className="mt-7 text-lg leading-8 text-slate-600">
              {company.purpose.description}
            </p>
          </div>
        </Container>
      </section>

      {/* Principles */}
      <section className="py-24">
        <Container>
          <SectionHeading
            title="Principles Behind Our Technology Approach."
            description="The way we think, collaborate and deliver is grounded in purposeful, dependable technology."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {principles.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                  className="rounded-3xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-200 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-slate-900">
                    {principle.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {principle.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Future Goals */}
      <section className="relative overflow-hidden bg-[#07172f] py-24 text-white">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

        <Container>
          <div className="relative mx-auto max-w-6xl">
            <SectionHeading
              title="Where We Are Heading."
              description="Our next chapter is focused on deepening our technology expertise, expanding our reach and investing in our people."
              align="center"
              light
            />

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {company.futureGoals.map((goal) => (
                <div
                  key={goal.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-7"
                >
                  <h3 className="text-lg font-semibold text-white">
                    {goal.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {goal.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      
    </main>
  );
};

export default About;
