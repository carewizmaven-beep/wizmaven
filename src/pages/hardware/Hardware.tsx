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
import { useTalkModal } from "../../components/TalkModalContext";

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
  const { openTalkModal } = useTalkModal();

  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative isolate min-h-[500px] w-full overflow-hidden bg-slate-950 text-white sm:min-h-[560px] lg:aspect-[2/1] lg:min-h-[560px]">
        <img
          src="/images/hardware-hero-background.png"
          alt=""
          aria-hidden="true"
          width={1365}
          height={768}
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
              Hardware That{" "}
              <span className="text-white">Powers Your Business...</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-200 sm:text-xl">
              Establish a dependable technology foundation with hardware
              solutions tailored to your organization&apos;s infrastructure,
              performance, and operational requirements. Explore computing,
              networking, storage, security, and workplace hardware to find
              solutions that support your business.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/what-we-do/hardware/categories"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-brand-gradient px-6 py-3.5 text-sm font-bold text-[#020617] transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Explore Categories
                <ArrowRight size={18} />
              </Link>
              <button
                type="button"
                onClick={openTalkModal}
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#00BFFF]/70 bg-slate-950/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#00BFFF] hover:bg-[#020617]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Let's Talk
                <ArrowRight size={18} />
              </button>
            </div>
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
                description="Hardware is essential to reliable, efficient and scalable business technology environments."
              />

              <p className="mt-6 leading-8 text-slate-600">
                From everyday computing devices to networking and
                infrastructure equipment, choosing suitable hardware helps
                organizations establish a strong foundation for their digital
                operations.
              </p>

              <Link
                to="/what-we-do/hardware/solutions"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-[#0060DF] transition hover:text-[#00439A]"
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
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#0060DF]/20 blur-3xl" />

              <div className="relative">
                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0060DF]">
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
            {hardwareCategories.map((category, index) => {
              const Icon = category.icon;

              return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#A9EFFF] hover:shadow-xl hover:shadow-[#020617]/5"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#EFFAFF] text-[#0060DF] transition group-hover:bg-[#0060DF] group-hover:text-[#00BFFF]">
                  <Icon size={27} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {category.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {category.description}
                </p>

                <Link
                  to="/what-we-do/hardware/categories"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0060DF]"
                >
                  Explore Category
                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/what-we-do/hardware/categories"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-7 py-3 font-semibold text-slate-800 transition hover:border-[#0060DF] hover:text-[#0060DF]"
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
                  className="rounded-2xl border border-slate-200 p-8 transition hover:border-[#A9EFFF] hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#EFFAFF] text-[#0060DF]">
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
                title="A Stronger Technology Foundation for Your Business."
                description="A considered hardware strategy helps align technology choices with operational requirements and business priorities."
              />

              <div className="mt-9 space-y-5">
                {hardwareBenefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <CheckCircle2
                      size={21}
                      className="mt-0.5 shrink-0 text-[#0060DF]"
                    />
                    <p className="leading-7 text-slate-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-slate-950 p-8 text-white md:p-10">
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#00BFFF]">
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
                className="mt-8 inline-flex items-center gap-2 font-semibold text-[#00BFFF] transition hover:text-[#00BFFF]"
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
              to="/what-we-do/hardware/support"
              className="mt-8 inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-brand-gradient px-7 py-4 font-semibold text-[#020617] transition hover:brightness-110 md:mt-0"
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
