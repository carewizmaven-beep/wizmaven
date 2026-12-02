import PageHeroArtwork from "../../../components/PageHeroArtwork";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  MonitorSmartphone,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../../components/Container";
import SectionHeading from "../../../components/SectionHeading";
import ProductCard from "../../../components/ProductCard";
import { products } from "../../../data/products";

const softwareCapabilities = [
  {
    icon: Workflow,
    title: "Business Process Automation",
    description:
      "Streamline workflows and reduce repetitive operational tasks through purpose-driven software.",
  },
  {
    icon: Database,
    title: "Data Management",
    description:
      "Organise business information and support better access, management and decision-making.",
  },
  {
    icon: ShieldCheck,
    title: "Security & Reliability",
    description:
      "Explore software experiences designed for data protection, stability and dependable operation.",
  },
  {
    icon: MonitorSmartphone,
    title: "Digital Experiences",
    description:
      "Develop accessible, responsive digital platforms for modern devices and environments.",
  },
];

const SoftwareProducts = () => {
  const softwareProducts = products.filter(
    (product) => product.category === "software"
  );

  return (
    <main className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-[#020617] py-24 text-white sm:py-32 page-hero">
        <PageHeroArtwork variant="software" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_15%,rgba(6,182,212,0.25),transparent_35%),radial-gradient(circle_at_10%_90%,rgba(6,182,212,0.16),transparent_35%)]" />

        <div className="absolute -right-32 top-10 -z-10 h-96 w-96 rounded-full border border-[#00BFFF]/10" />
        <div className="absolute -right-20 top-24 -z-10 h-72 w-72 rounded-full border border-[#00BFFF]/10" />

        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              

              <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Software That
                <span className="block text-white">
                  Moves Business Forward.
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
                Explore software solutions designed to simplify operations,
                connect business processes and deliver better digital
                experiences.
              </p>

              <p className="mt-4 max-w-2xl leading-7 text-slate-400">
                From business applications to integrated digital platforms,
                <strong className="font-bold">WIZMAVEN</strong> focuses on
                technology that addresses practical
                business requirements.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-7 py-3.5 font-semibold text-[#020617] transition hover:brightness-110"
                >
                  Discuss Your Requirements
                  <ArrowUpRight size={18} />
                </Link>

                <Link
                  to="/technology-portfolio"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-semibold text-white transition hover:border-[#00BFFF] hover:bg-[#020617]/40"
                >
                  All Products
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>

           
          </div>
        </Container>
      </section>

      {/* Introduction */}
      <section className="py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                title="Turning Business Requirements into Digital Capabilities."
                description="The right software can simplify complex processes, improve information flow and help organisations operate with greater clarity."
                align="left"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-8 sm:p-10"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF8FF] text-[#0060DF]">
                <MonitorSmartphone size={29} />
              </div>

              <h3 className="text-2xl font-bold text-slate-900">
                Technology with a Clear Purpose
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                We focus on practical digital capabilities that align with
                business goals. Our approach considers usability, integration,
                scalability and long-term value rather than technology for
                technology's sake.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Capabilities */}
      <section className="bg-slate-50 py-24">
        <Container>
          <SectionHeading
            title="Software Designed Around the Way Businesses Work."
            description="Explore the capabilities that form the foundation of effective business software."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {softwareCapabilities.map((capability, index) => {
              const Icon = capability.icon;

              return (
                <motion.div
                  key={capability.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                  className="group rounded-3xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-[#A9EFFF] hover:shadow-xl"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EFFAFF] to-[#EFFAFF] text-[#0060DF] transition group-hover:scale-110">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-xl font-semibold text-slate-900">
                    {capability.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {capability.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Software Products */}
      <section className="py-24">
        <Container>
          <SectionHeading
            title="Explore Our Software Products."
            description="Discover software offerings designed to support different business needs and digital environments."
            align="center"
          />

          {softwareProducts.length > 0 ? (
            <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {softwareProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mx-auto mt-14 max-w-3xl rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-7 py-14 text-center sm:px-12"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#DDF8FF] text-[#0060DF]">
                <Code2 size={31} />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-slate-900">
                Software Portfolio Is Growing
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                Our software product portfolio is being developed. Contact
                our team to discuss your requirements and explore suitable
                digital solutions.
              </p>

              <Link
                to="/contact"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-gradient px-7 py-3.5 font-semibold text-[#020617] transition hover:brightness-110"
              >
                Enquire About Software
                <ArrowUpRight size={18} />
              </Link>
            </motion.div>
          )}
        </Container>
      </section>

      
    </main>
  );
};

export default SoftwareProducts;
