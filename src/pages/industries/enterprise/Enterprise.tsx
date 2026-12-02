import PageHeroArtwork from "../../../components/PageHeroArtwork";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Network,
  Database,
  ShieldCheck,
  CheckCircle2,
  Cloud,
  BriefcaseBusiness,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../../components/Container";
import SectionHeading from "../../../components/SectionHeading";
import { industries } from "../../../data/industries";

const solutionIcons = [Network, Database, Cloud, ShieldCheck];

const enterprise = industries.find(
  (industry) => industry.route === "/industries-we-serve/enterprise"
);

const Enterprise = () => {
  if (!enterprise) {
    return null;
  }

  return (
    <main className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-[#07172f] py-24 text-white sm:py-28 lg:py-36 page-hero">
        <PageHeroArtwork variant="enterprise" />
        <div className="absolute inset-0 -z-10">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/20 blur-[120px]" />
          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:55px_55px]" />
        </div>

        <Container className="relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            

            <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
              Enterprise Technology
              <span className="block bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
                Progress Through Technology.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              {enterprise.tagline}
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              {enterprise.description}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-blue-300 px-7 py-4 text-sm font-semibold text-[#07172f] transition-all duration-300 hover:bg-white"
              >
                Discuss Your Project
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href="#enterprise-solutions"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:border-cyan-300 hover:text-cyan-300"
              >
                Explore Solutions
                <ArrowRight size={17} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute right-0 top-1/2 hidden -translate-y-1/2 lg:block"
          >
            <div className="relative flex h-80 w-80 items-center justify-center rounded-full border border-blue-300/20">
              <div className="absolute inset-8 rounded-full border border-blue-300/20" />
              <div className="absolute inset-16 rounded-full border border-cyan-300/20" />

              <div className="flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-blue-400/30 to-cyan-500/30 shadow-[0_0_80px_rgba(37,99,235,0.2)]">
                <Building2
                  size={76}
                  strokeWidth={1.2}
                  className="text-blue-200"
                />
              </div>

              <div className="absolute right-10 top-12 rounded-xl border border-blue-300/20 bg-[#10263c] p-3 text-blue-200">
                <Network size={24} />
              </div>

              <div className="absolute bottom-12 left-8 rounded-xl border border-cyan-300/20 bg-[#10263c] p-3 text-cyan-200">
                <Database size={24} />
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Overview */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <SectionHeading
                title="Technology That Connects the Entire Business"
                description={enterprise.overview}
                align="left"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl border border-slate-200 bg-slate-50 p-8 sm:p-10"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                <BriefcaseBusiness size={28} />
              </div>

              <h3 className="text-2xl font-semibold text-slate-900">
                One Connected Technology Ecosystem
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                We help organizations align their technology infrastructure,
                business applications, data environments, and digital
                operations through integrated and scalable IT solutions.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Challenges */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <Container>
          <SectionHeading
            title="Overcoming Complex Business Technology Needs"
            description="As organizations grow, disconnected systems, infrastructure limitations, and security concerns can affect operational efficiency. A structured technology approach helps address these challenges."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {enterprise.challenges.map((challenge, index) => (
              <motion.div
                key={challenge}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/5"
              >
                <span className="mb-6 block text-sm font-semibold tracking-widest text-blue-600">
                  0{index + 1}
                </span>

                <h3 className="text-lg font-semibold leading-7 text-slate-900">
                  {challenge}
                </h3>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Solutions */}
      <section id="enterprise-solutions" className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            title="Integrated Solutions for Enterprise Operations"
            description="We bring together infrastructure, software, cloud and security capabilities to help businesses establish connected, dependable technology environments."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {enterprise.solutions.map((solution, index) => {
              const Icon = solutionIcons[index % solutionIcons.length];

              return (
                <motion.div
                  key={solution.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group rounded-3xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-slate-900/5 sm:p-9"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-xl font-semibold text-slate-900">
                    {solution.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {solution.description}
                  </p>

                  <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-blue-700">
                    Explore capability
                    <ArrowUpRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="relative overflow-hidden bg-[#07172f] py-20 text-white sm:py-24">
        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[100px]" />

        <Container className="relative">
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <SectionHeading
                title="A Resilient Digital Enterprise, Ready for Growth"
                description="A well-planned technology ecosystem helps organizations improve coordination, strengthen operational reliability, and prepare their infrastructure for future business needs."
                align="left"
                light
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {enterprise.benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5"
                >
                  <CheckCircle2
                    size={21}
                    className="mt-1 shrink-0 text-blue-300"
                  />
                  <p className="leading-7 text-slate-200">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Applications */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            title="Supporting Every Layer of Enterprise IT"
            description="Our technology capabilities can support different business functions and operational environments through connected digital systems."
          />

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {enterprise.applications.map((application) => (
              <div
                key={application}
                className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 shadow-sm transition-all duration-300 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800"
              >
                <CheckCircle2 size={17} className="text-blue-600" />
                {application}
              </div>
            ))}
          </div>
        </Container>
      </section>

      
    </main>
  );
};

export default Enterprise;
