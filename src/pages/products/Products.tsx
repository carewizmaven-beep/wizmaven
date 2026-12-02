import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  Layers3,
  Package,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import { productCategories, products, productsSection } from "../../data/products";

const categoryIcons: Record<string, typeof Code2> = {
  software: Code2,
  hardware: Cpu,
};

const Products = () => {
  return (
    <main className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative isolate min-h-[500px] w-full overflow-hidden bg-[#071426] text-white sm:min-h-[560px] lg:aspect-[2/1] lg:min-h-[560px]">
        <img
          src="/images/technology-portfolio-hero-background.png"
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
              {productsSection.title}
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-200 sm:text-xl">
              {productsSection.description}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#product-categories"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-cyan-400 px-6 py-3.5 text-sm font-bold text-[#071426] transition-colors hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                {productsSection.primaryCta.label}
                <ArrowRight size={18} />
              </a>
              <Link
                to={productsSection.secondaryCta.route}
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-cyan-300/70 bg-slate-950/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                {productsSection.secondaryCta.label}
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Product Categories */}
      <section id="product-categories" className="py-24">
        <Container>

          <SectionHeading
            title="Technology Solutions for Every Business Need."
            description="Explore our software and hardware offerings, designed to support business operations, digital capabilities and technology infrastructure."
          />

          <div className="mt-14 grid gap-7 lg:grid-cols-2">
            {productCategories.map((category, index) => {
              const Icon = categoryIcons[category.id] ?? Package;

              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: index * 0.12 }}
                  className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-cyan-200 hover:shadow-xl sm:p-10"
                >
                  <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-100/60 blur-3xl transition group-hover:bg-cyan-200/70" />

                  <div className="relative">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-100 to-cyan-100 text-cyan-600 transition group-hover:scale-110">
                        <Icon size={31} />
                      </div>

                      <span className="rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {category.shortTitle}
                      </span>
                    </div>

                    <h3 className="mt-8 text-2xl font-bold text-slate-900 sm:text-3xl">
                      {category.title}
                    </h3>

                    <p className="mt-4 leading-7 text-slate-600">
                      {category.description}
                    </p>

                    <div className="mt-7">
                      <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">
                        Designed For
                      </p>
                      <p className="leading-7 text-slate-700">
                        {category.audience}
                      </p>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {category.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>

                    <Link
                      to={category.route}
                      className="mt-9 inline-flex items-center gap-2 font-semibold text-cyan-600 transition group-hover:gap-3"
                    >
                      Explore {category.shortTitle}
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Products Listing */}
      <section className="bg-slate-50 py-24">
        <Container>
          <SectionHeading
            title="Solutions Tailored to Your Business. Value That Matters."
            description="Discover products and technology offerings developed to address real business requirements."
          />

          {products.length > 0 ? (
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product, index) => (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
                    <Package size={24} />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-slate-900">
                    {product.name}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {product.shortDescription}
                  </p>

                  <Link
                    to={product.route}
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-cyan-600 hover:gap-3"
                  >
                    View Product
                    <ArrowRight size={17} />
                  </Link>
                </motion.article>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mx-auto mt-14 max-w-3xl rounded-3xl border border-dashed border-slate-300 bg-white px-7 py-14 text-center sm:px-12"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600">
                <Package size={31} />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-slate-900">
                Product Portfolio Is Growing
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                We are expanding our product portfolio. Connect with our team
                to discuss your requirements and explore suitable technology
                solutions.
              </p>

              <Link
                to="/contact"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-cyan-600 px-7 py-3.5 font-semibold text-white transition hover:bg-cyan-500"
              >
                Enquire About Products
                <ArrowUpRight size={18} />
              </Link>
            </motion.div>
          )}
        </Container>
      </section>

      {/* Why Our Products */}
      <section className="py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                title="More Than Products. A Foundation for Progress."
                description="We align technology choices with practical business needs, delivering solutions that support reliability, integration and long-term growth."
                align="left"
              />

              <Link
                to="/our-story/why-us"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-cyan-600 transition hover:gap-3"
              >
                Discover Why WIZMAVEN
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {[
                {
                  icon: Workflow,
                  title: "Business Alignment",
                  description:
                    "Technology choices guided by operational priorities and business objectives.",
                },
                {
                  icon: ShieldCheck,
                  title: "Reliable Foundation",
                  description:
                    "Solutions that consider security, stability and dependable performance.",
                },
                {
                  icon: Layers3,
                  title: "Connected Ecosystem",
                  description:
                    "Software and hardware capabilities that work together across environments.",
                },
                {
                  icon: Sparkles,
                  title: "Future Readiness",
                  description:
                    "Technology foundations designed to adapt as business needs evolve.",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-cyan-200 hover:shadow-lg"
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
                      <Icon size={24} />
                    </div>

                    <h3 className="text-lg font-semibold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

    </main>
  );
};

export default Products;
