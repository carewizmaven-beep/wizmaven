import PageHeroArtwork from "../../../components/PageHeroArtwork";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Landmark,
  ShieldCheck,
  Database,
  Network,
  LockKeyhole,
  CheckCircle2,
  CreditCard,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../../components/Container";
import SectionHeading from "../../../components/SectionHeading";
import { industries } from "../../../data/industries";

const solutionIcons = [ShieldCheck, Database, Network, LockKeyhole];

const bankingFinance = industries.find(
  (industry) => industry.route === "/industries/banking-finance"
);

const BankingFinance = () => {
  if (!bankingFinance) {
    return null;
  }

  return (
    <main className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-[#07172f] py-24 text-white sm:py-28 lg:py-36 page-hero">
        <PageHeroArtwork variant="banking-finance" />
        <div className="absolute inset-0 -z-10">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />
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
              Powering Financial
              <span className="block bg-gradient-to-r from-cyan-300 to-cyan-300 bg-clip-text text-transparent">
                Innovation Through IT.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              {bankingFinance.tagline}
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              {bankingFinance.description}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-cyan-300 px-7 py-4 text-sm font-semibold text-[#07172f] transition-all duration-300 hover:bg-white"
              >
                Discuss Your Project
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href="#finance-solutions"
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
            <div className="relative flex h-80 w-80 items-center justify-center rounded-full border border-cyan-300/20">
              <div className="absolute inset-8 rounded-full border border-cyan-300/20" />
              <div className="absolute inset-16 rounded-full border border-cyan-300/20" />

              <div className="flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400/30 to-cyan-500/30 shadow-[0_0_80px_rgba(6,182,212,0.2)]">
                <Landmark
                  size={76}
                  strokeWidth={1.2}
                  className="text-cyan-200"
                />
              </div>

              <div className="absolute right-10 top-12 rounded-xl border border-cyan-300/20 bg-[#10263c] p-3 text-cyan-200">
                <TrendingUp size={24} />
              </div>

              <div className="absolute bottom-12 left-8 rounded-xl border border-cyan-300/20 bg-[#10263c] p-3 text-cyan-200">
                <CreditCard size={24} />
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
                title="Building Secure and Connected Financial Systems"
                description={bankingFinance.overview}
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
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-700">
                <Wallet size={28} />
              </div>

              <h3 className="text-2xl font-semibold text-slate-900">
                Trust Begins with Technology
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                We help financial organizations strengthen their technology
                environments through secure infrastructure, connected
                systems, dependable networks, and well-managed IT operations.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Challenges */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <Container>
          <SectionHeading
            title="Addressing Critical Financial Technology Challenges"
            description="Financial organizations operate in environments where security, reliability, and system performance are essential. We help address technology challenges that affect these priorities."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bankingFinance.challenges.map((challenge, index) => (
              <motion.div
                key={challenge}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-300 hover:shadow-xl hover:shadow-cyan-900/5"
              >
                <span className="mb-6 block text-sm font-semibold tracking-widest text-cyan-700">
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
      <section id="finance-solutions" className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            title="Technology Solutions for Modern Financial Operations"
            description="Integrated IT capabilities designed to support secure financial environments, reliable infrastructure, connected systems, and efficient business operations."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {bankingFinance.solutions.map((solution, index) => {
              const Icon = solutionIcons[index % solutionIcons.length];

              return (
                <motion.div
                  key={solution.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group rounded-3xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl hover:shadow-slate-900/5 sm:p-9"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700 transition-colors group-hover:bg-cyan-600 group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-xl font-semibold text-slate-900">
                    {solution.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {solution.description}
                  </p>

                  <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-cyan-700">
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
        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[100px]" />

        <Container className="relative">
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <SectionHeading
                title="Strengthening Financial Operations with IT"
                description="A reliable technology foundation can help financial organizations improve system availability, strengthen information security, and support consistent operational performance."
                align="left"
                light
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {bankingFinance.benefits.map((benefit, index) => (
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
                    className="mt-1 shrink-0 text-cyan-300"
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
            title="Supporting the Financial Services Ecosystem"
            description="Technology capabilities can support different financial operations, institutional environments, and digital business processes."
          />

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {bankingFinance.applications.map((application) => (
              <div
                key={application}
                className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 shadow-sm transition-all duration-300 hover:border-cyan-300 hover:bg-cyan-50 hover:text-cyan-800"
              >
                <CheckCircle2 size={17} className="text-cyan-600" />
                {application}
              </div>
            ))}
          </div>
        </Container>
      </section>

      
    </main>
  );
};

export default BankingFinance;
