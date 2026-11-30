import PageHeroArtwork from "../../../components/PageHeroArtwork";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  Package,
} from "lucide-react";
import { Link, useLocation, useParams } from "react-router-dom";

import Container from "../../../components/Container";
import SectionHeading from "../../../components/SectionHeading";
import { products, productDetailsConfig } from "../../../data/products";

const ProductDetails = () => {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();

  const product = products.find(
    (item) =>
      item.slug === slug ||
      item.route === location.pathname
  );

  if (!product) {
    return (
      <main className="min-h-screen bg-slate-50">
        <section className="relative overflow-hidden bg-[#111827] py-20 text-white sm:py-28 page-hero">
          <PageHeroArtwork variant="details" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(6,182,212,0.25),transparent_35%),radial-gradient(circle_at_10%_90%,rgba(6,182,212,0.15),transparent_35%)]" />

          <Container>
            <div className="relative max-w-3xl">
              

              <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
                {productDetailsConfig.title}
              </h1>

              <p className="mt-6 text-lg leading-8 text-slate-300">
                {productDetailsConfig.description}
              </p>
            </div>
          </Container>
        </section>

        <section className="px-4 py-20">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mx-auto max-w-2xl rounded-3xl border border-dashed border-slate-300 bg-white px-7 py-14 text-center shadow-sm sm:px-12"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600">
                <Package size={32} />
              </div>

              <h2 className="mt-7 text-2xl font-bold text-slate-900">
                Product Details Coming Soon
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Product information is being updated. You can explore our
                product categories or contact our team to discuss your
                requirements.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  to={productDetailsConfig.backRoute}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:border-cyan-300 hover:text-cyan-600"
                >
                  <ArrowLeft size={18} />
                  Back to Products
                </Link>

                <Link
                  to={productDetailsConfig.inquiryRoute}
                  className="inline-flex items-center gap-2 rounded-full bg-cyan-600 px-6 py-3 font-semibold text-white transition hover:bg-cyan-500"
                >
                  Make an Enquiry
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </motion.div>
          </Container>
        </section>
      </main>
    );
  }

  const isSoftware = product.category === "software";
  const ProductIcon = isSoftware ? Code2 : Cpu;

  return (
    <main className="overflow-hidden bg-white">
      {/* Product Hero */}
      <section className="relative isolate overflow-hidden bg-[#111827] py-20 text-white sm:py-28 page-hero">
        <PageHeroArtwork variant="details" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_15%,rgba(6,182,212,0.25),transparent_35%),radial-gradient(circle_at_10%_90%,rgba(6,182,212,0.15),transparent_35%)]" />

        <Container>
          <Link
            to={productDetailsConfig.backRoute}
            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to Products
          </Link>

          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
            >
              

              <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                {product.name}
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                {product.shortDescription}
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  to={productDetailsConfig.inquiryRoute}
                  className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-7 py-3.5 font-semibold text-white transition hover:bg-cyan-400"
                >
                  Enquire About Product
                  <ArrowUpRight size={18} />
                </Link>

                <Link
                  to={productDetailsConfig.backRoute}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-semibold text-white transition hover:border-cyan-300 hover:bg-white/5"
                >
                  Explore More
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative mx-auto w-full max-w-md"
            >
              <div className="absolute inset-0 rounded-[2rem] bg-cyan-500/20 blur-3xl" />

              <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 backdrop-blur-xl">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-h-72 w-full rounded-2xl object-contain"
                  />
                ) : (
                  <div className="relative flex h-52 w-52 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-400/5">
                    <div className="absolute inset-5 rounded-full border border-cyan-300/20" />
                    <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-500 to-cyan-500 shadow-2xl shadow-cyan-500/20">
                      <ProductIcon size={52} />
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Product Overview */}
      <section className="py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <SectionHeading
              title="Understanding the Product."
              description="Explore the purpose, capabilities and business value of this technology offering."
              align="left"
            />

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-8"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-600">
                <Package size={28} />
              </div>

              <h2 className="text-2xl font-bold text-slate-900">
                {product.name}
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                {product.description}
              </p>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Features */}
      <section className="bg-slate-50 py-24">
        <Container>
          <SectionHeading
            title="Capabilities That Make a Difference."
            description="Explore the key features and capabilities included in this product."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-cyan-200 hover:shadow-lg"
              >
                <CheckCircle2
                  size={22}
                  className="mt-1 shrink-0 text-cyan-600"
                />

                <p className="leading-7 text-slate-700">{feature}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Specifications */}
      {product.specifications &&
        Object.keys(product.specifications).length > 0 && (
          <section className="py-24">
            <Container>
              <SectionHeading
                title="Product Specifications."
                description="Review the available technical information for this product."
              />

              <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-3xl border border-slate-200">
                {Object.entries(product.specifications).map(
                  ([label, value], index) => (
                    <div
                      key={label}
                      className={`grid gap-2 px-6 py-5 sm:grid-cols-2 sm:gap-8 ${
                        index % 2 === 0 ? "bg-slate-50" : "bg-white"
                      }`}
                    >
                      <span className="font-semibold text-slate-700">
                        {label}
                      </span>

                      <span className="text-slate-600">{value}</span>
                    </div>
                  )
                )}
              </div>
            </Container>
          </section>
        )}

      
    </main>
  );
};

export default ProductDetails;
