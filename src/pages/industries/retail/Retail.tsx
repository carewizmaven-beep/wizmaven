import PageHeroArtwork from "../../../components/PageHeroArtwork";

import { motion } from "framer-motion";
import {
  ShoppingBag,
  Store,
  CreditCard,
  Database,
  Network,
  ShieldCheck,
  BarChart3,
  Package,
  Truck,
  Workflow,
  Smartphone,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../../components/Container";
import SectionHeading from "../../../components/SectionHeading";
import { industries } from "../../../data/industries";

const solutionIcons = [
  ShoppingBag,
  Database,
  CreditCard,
  Network,
  BarChart3,
  ShieldCheck,
];

const applicationIcons = [
  Store,
  Smartphone,
  Package,
  Truck,
  TrendingUp,
  Workflow,
];

const Retail = () => {
  const industry = industries.find(
    (item) => item.route === "/industries-we-serve/retail"
  );

  if (!industry) {
    return (
      <Container className="py-24">
        <p className="text-center text-slate-600">
          Retail industry information is currently unavailable.
        </p>
      </Container>
    );
  }

  return (
    <main className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-[#07172f] py-24 text-white sm:py-32 page-hero">
        <PageHeroArtwork variant="retail" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_20%,rgba(6,182,212,0.22),transparent_35%),radial-gradient(circle_at_10%_90%,rgba(6,182,212,0.22),transparent_35%)]" />

        <div className="absolute -right-32 top-10 h-96 w-96 rounded-full border border-cyan-400/20" />
        <div className="absolute -right-20 top-24 h-72 w-72 rounded-full border border-cyan-300/20" />

        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              

              <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Smarter Technology for{" "}
                <span className="bg-gradient-to-r from-cyan-300 to-cyan-200 bg-clip-text text-transparent">
                  Modern Retail.
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
                {industry.tagline}
              </p>

              <p className="mt-4 max-w-2xl leading-7 text-slate-400">
                {industry.description}
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-7 py-3.5 font-semibold text-white transition hover:bg-cyan-400"
                >
                  Discuss Your Project
                  <TrendingUp size={18} />
                </Link>

                <Link
                  to="/what-we-do"
                  className="inline-flex items-center rounded-full border border-white/20 px-7 py-3.5 font-semibold text-white transition hover:border-cyan-300 hover:bg-white/5"
                >
                  Explore Services
                </Link>
              </div>
            </motion.div>

           
          </div>
        </Container>
      </section>

      {/* Overview Section */}
      <section className="py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                title="Connected, Customer-Centric Retail Experiences."
                align="left"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-8"
            >
              <div className="mb-5 inline-flex rounded-2xl bg-cyan-100 p-3 text-cyan-600">
                <Store size={28} />
              </div>
              <p className="leading-8 text-slate-600">
                {industry.overview}
              </p>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Challenges Section */}
      <section className="bg-slate-50 py-24">
        <Container>
          <SectionHeading
            title="Understanding the Complexities of Retail."
            description="Retail businesses need connected systems and reliable technology to manage changing customer expectations and operational demands."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industry.challenges.map((challenge, index) => (
              <motion.div
                key={challenge}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-xl"
              >
                <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 font-bold text-cyan-600">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="leading-7 text-slate-700">{challenge}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Solutions Section */}
      <section className="py-24">
        <Container>
          <SectionHeading
            title="Technology That Connects Every Part of Retail."
            description="We bring together digital platforms, infrastructure and intelligent systems to support efficient retail operations."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industry.solutions.map((solution, index) => {
              const Icon = solutionIcons[index % solutionIcons.length];

              return (
                <motion.div
                  key={solution.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.07 }}
                  className="group rounded-3xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-200 hover:shadow-xl"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-100 to-cyan-100 text-cyan-600 transition group-hover:scale-110">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-xl font-semibold text-slate-900">
                    {solution.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {solution.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Benefits Section */}
      <section className="relative overflow-hidden bg-[#07172f] py-24 text-white">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

        <Container>
          <div className="relative grid gap-14 lg:grid-cols-2">
            <div>
              <SectionHeading
                title="Technology That Delivers Value Beyond the Point of Sale."
                description="A connected technology foundation helps retail businesses improve customer experiences, strengthen operations and make informed decisions."
                align="left"
                light
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {industry.benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5"
                >
                  <CheckCircle2
                    className="mt-1 shrink-0 text-cyan-300"
                    size={21}
                  />
                  <p className="leading-7 text-slate-200">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Applications Section */}
      <section className="py-24">
        <Container>
          <SectionHeading
            title="Supporting the Complete Retail Ecosystem."
            description="Technology solutions designed to support different retail environments, channels and operational requirements."
          />

          <div className="mt-14 flex flex-wrap justify-center gap-4">
            {industry.applications.map((application, index) => {
              const Icon =
                applicationIcons[index % applicationIcons.length];

              return (
                <motion.div
                  key={application}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-6 py-4 shadow-sm transition hover:border-cyan-200 hover:shadow-md"
                >
                  <Icon size={20} className="text-cyan-600" />
                  <span className="font-medium text-slate-700">
                    {application}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      
    </main>
  );
};

export default Retail;
