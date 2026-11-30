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
      <section className="page-hero-banner relative isolate aspect-[1672/941] w-full overflow-hidden bg-[#071426] text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <div className="hero-banner-shift absolute inset-0">
            <img
              src="/images/technology-that-works-for-business.png"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-fill"
            />
            <div
              aria-hidden="true"
              className="hero-banner-sweep pointer-events-none absolute inset-y-0 left-[-30%] z-[1] w-[28%] rotate-12 bg-gradient-to-r from-transparent via-cyan-200/10 to-transparent"
            />

            <a
              href="#product-categories"
              aria-label={productsSection.primaryCta.label}
              className="absolute left-[3.9%] top-[67.5%] z-10 h-[max(44px,8.1%)] w-[19.4%] -translate-y-1/2 cursor-pointer rounded-full transition-shadow hover:shadow-[0_0_24px_rgba(34,211,238,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            />
            <Link
              to={productsSection.secondaryCta.route}
              aria-label={productsSection.secondaryCta.label}
              className="absolute left-[24.7%] top-[67.5%] z-10 h-[max(44px,8.1%)] w-[22.2%] -translate-y-1/2 cursor-pointer rounded-full transition-shadow hover:shadow-[0_0_24px_rgba(34,211,238,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <span className="sr-only">
                {productsSection.secondaryCta.label}
              </span>
            </Link>
          </div>
        </motion.div>

        <h1 className="sr-only">{productsSection.title}</h1>
        <p className="sr-only">{productsSection.description}</p>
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
            title="Purpose-Built Solutions. Practical Business Value."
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
                description="We focus on aligning technology choices with practical business needs, creating solutions that support reliability, integration and long-term growth."
                align="left"
              />

              <Link
                to="/about/why-us"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-cyan-600 transition hover:gap-3"
              >
                Discover Why YANTREVO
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
