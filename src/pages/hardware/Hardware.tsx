import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Building2,
  CheckCircle2,
  Cpu,
  HardDrive,
  Network,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import { hardwareCategories } from "../../data/hardware";

const hardwareHighlights = [
  {
    icon: Cpu,
    title: "Computing Solutions",
    description:
      "Technology products and computing systems for everyday business operations.",
  },
  {
    icon: Network,
    title: "Networking Infrastructure",
    description:
      "Networking equipment and connectivity solutions for connected workplaces.",
  },
  {
    icon: HardDrive,
    title: "Storage & Data Solutions",
    description:
      "Storage technologies that support business data and digital infrastructure.",
  },
  {
    icon: ShieldCheck,
    title: "Security Infrastructure",
    description:
      "Hardware solutions that help strengthen physical and digital IT environments.",
  },
];

const hardwareBenefits = [
  "Hardware options aligned with business requirements",
  "Technology for modern workplace environments",
  "Support for IT infrastructure planning",
  "Solutions across multiple hardware categories",
  "Scalable technology choices for growing organizations",
  "A practical approach to hardware requirements",
];

export default function Hardware() {
  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 page-hero">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="hero-banner-shift relative">
            <img
              src="/images/hardware-powering-your-business.png"
              alt="Hardware That Powers Your Business: computing, networking, storage, security and workplace hardware."
              width={1672}
              height={941}
              loading="eager"
              className="block h-auto w-full"
            />
            <Link
              to="/hardware/categories"
              aria-label="Explore Categories"
              className="absolute left-[3.8%] top-[64%] z-10 h-[8.1%] w-[20.4%] rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            />
            <Link
              to="/contact/quote"
              aria-label="Request a Quote"
              className="absolute left-[25.9%] top-[64%] z-10 h-[8.1%] w-[18.2%] rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            />
          </div>
        </motion.div>
      </section>

      {/* Introduction */}
      <section className="bg-white py-20 md:py-28">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <SectionHeading
                title="The Right Technology for Your Infrastructure."
                description="Hardware plays an important role in building reliable, efficient, and scalable business technology environments."
              />

              <p className="mt-6 leading-8 text-slate-600">
                From everyday computing devices to networking and
                infrastructure equipment, choosing suitable hardware helps
                organizations create a strong foundation for their digital
                operations.
              </p>

              <Link
                to="/hardware/solutions"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:text-blue-800"
              >
                Discover Our Solutions
                <ArrowRight size={18} />
              </Link>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-3xl bg-slate-950 p-8 text-white md:p-10"
            >
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />

              <div className="relative">
                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600">
                  <Boxes size={32} />
                </div>

                

                <h3 className="text-3xl font-bold leading-snug">
                  Hardware designed around your business needs.
                </h3>

                <p className="mt-5 leading-8 text-slate-300">
                  Explore different hardware categories and solution areas to
                  plan technology that supports your current operations and
                  future requirements.
                </p>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Hardware Categories */}
      <section className="bg-slate-50 py-20 md:py-28">
        <Container>
          <SectionHeading
            title="Hardware Categories for Every Business Need."
            description="Discover different areas of hardware technology and explore the equipment that supports modern business environments."
            align="center"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {hardwareCategories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  <Boxes size={27} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {category.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {category.description}
                </p>

                <Link
                  to="/hardware/categories"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600"
                >
                  Explore Category
                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/hardware/categories"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-7 py-3 font-semibold text-slate-800 transition hover:border-blue-600 hover:text-blue-600"
            >
              View All Categories
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </Container>
      </section>

      {/* Hardware Highlights */}
      <section className="bg-white py-20 md:py-28">
        <Container>
          <SectionHeading
            title="Technology Across Key Infrastructure Areas."
            description="Explore hardware areas that help organizations establish and maintain their technology environments."
            align="center"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {hardwareHighlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="rounded-2xl border border-slate-200 p-8 transition hover:border-blue-200 hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="bg-slate-50 py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                title="Build a Stronger Technology Foundation."
                description="A considered hardware strategy helps align technology choices with operational requirements and business priorities."
              />

              <div className="mt-9 space-y-5">
                {hardwareBenefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <CheckCircle2
                      size={21}
                      className="mt-0.5 shrink-0 text-blue-600"
                    />
                    <p className="leading-7 text-slate-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-slate-950 p-8 text-white md:p-10">
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-blue-300">
                <Building2 size={28} />
              </div>

              

              <h3 className="text-3xl font-bold leading-snug">
                Hardware choices that support your next stage of growth.
              </h3>

              <p className="mt-5 leading-8 text-slate-300">
                Every organization has different technology needs. Explore
                suitable hardware options and plan an infrastructure approach
                that fits your business environment.
              </p>

              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-300 transition hover:text-white"
              >
                Discuss Your Requirements
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Hardware Support */}
      <section className="bg-white py-20 md:py-24">
        <Container>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 md:flex md:items-center md:justify-between md:gap-10 md:p-12">
            <div className="max-w-2xl">
              

              <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
                Need help with your hardware environment?
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                Explore our hardware support services for assistance with
                technology requirements, maintenance, and infrastructure
                concerns.
              </p>
            </div>

            <Link
              to="/hardware/support"
              className="mt-8 inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-500 md:mt-0"
            >
              Explore Hardware Support
              <ArrowUpRight size={19} />
            </Link>
          </div>
        </Container>
      </section>

      
    </main>
  );
}
