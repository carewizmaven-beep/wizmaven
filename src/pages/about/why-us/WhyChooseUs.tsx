import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  BrainCircuit,
  BriefcaseBusiness,
  CheckCircle2,
  CircleDollarSign,
  ClipboardCheck,
  Eye,
  Headphones,
  RefreshCw,
  UserRound,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import Container from "../../../components/Container";
import SectionHeading from "../../../components/SectionHeading";
import { company } from "../../../data/company";

const reasons = [
  {
    icon: BadgeCheck,
    number: "01",
    title: "Accountability",
    description:
      "One accountable partner from design through support, with a clear escalation path.",
  },
  {
    icon: BriefcaseBusiness,
    number: "02",
    title: "Technology Advice",
    description:
      "Vendor-neutral advice backed by multi-OEM alliances, not a single-brand sales pitch.",
  },
  {
    icon: RefreshCw,
    number: "03",
    title: "Transition",
    description:
      "Phased handover with shadowing, handholding and sign-offs helps reduce downtime risk.",
  },
  {
    icon: Headphones,
    number: "04",
    title: "Support",
    description:
      "24x7x365 helpdesk on demand, supported by SLAs and an escalation matrix.",
  },
  {
    icon: Wrench,
    number: "05",
    title: "Maintenance",
    description:
      "Pre-emptive maintenance and continuous monitoring instead of break-fix after a failure.",
  },
  {
    icon: CircleDollarSign,
    number: "06",
    title: "Cost & Value",
    description:
      "Right-sized, cost-effective solutions with clear scope and no surprise costs.",
  },
];

const commitmentIcons: Record<string, LucideIcon> = {
  "One Owner": UserRound,
  "No Surprises": ClipboardCheck,
  "No Disruption": RefreshCw,
  "Full Visibility": Eye,
};

export default function WhyChooseUs() {
  return (
    <main className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-[#020617] py-24 text-white md:py-32 page-hero">
        <img
          src="/images/why_choose_us_banner.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#020617]/80 via-[#020617]/50 to-transparent"
        />
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            

            <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Why Choose
              <span className="block text-white">
                <strong className="font-bold">WIZMAVEN</strong>?
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              Choosing the right technology partner means finding the right
              balance of expertise, practical thinking and business
              understanding. Discover the approach that defines our work.
            </p>

            <a
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-brand-gradient px-7 py-4 font-semibold text-slate-950 transition hover:brightness-110"
            >
              Discuss Your Requirements
              <ArrowUpRight size={19} />
            </a>
          </motion.div>
        </Container>

        <div className="absolute -right-32 top-10 -z-10 h-96 w-96 rounded-full border border-[#00BFFF]/10" />
        <div className="absolute -right-20 top-24 -z-10 h-72 w-72 rounded-full border border-[#00BFFF]/10" />
      </section>

      {/* Introduction */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeading
                title="Technology Should Deliver Lasting Business Value."
                description={
                  <>
                    At <strong className="font-bold">WIZMAVEN</strong>, we
                    believe technology should do more than solve immediate
                    problems. It should unlock opportunities to improve
                    efficiency and achieve sustainable progress.
                  </>
                }
              />

              <p className="mt-6 text-base leading-8 text-slate-600">
                We listen to your goals, plan a right-sized approach and deliver
                with ownership, drawing on experience across IT and business
                processes.
              </p>

              <div className="mt-8 flex items-start gap-3">
                <CheckCircle2
                  size={21}
                  className="mt-1 shrink-0 text-[#0060DF]"
                />
                <p className="text-sm leading-7 text-slate-600">
                  A practical, connected and forward-looking approach to
                  technology.
                </p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#EFFAFF] to-[#EFFAFF] blur-xl opacity-70" />

              <div className="relative overflow-hidden rounded-3xl bg-slate-950 p-8 text-white md:p-11">
                <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#EFFAFF]/20 blur-3xl" />

                <div className="relative z-10">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#00BFFF]/10 text-[#00BFFF]">
                    <BrainCircuit size={29} />
                  </div>

                  

                  <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
                    From Concept to Creation.
                  </h2>

                  <p className="mt-6 text-base leading-8 text-slate-300">
                    We combine technical expertise with an understanding
                    of business needs to shape technology solutions that
                    support progress.
                  </p>

                  <div className="mt-9 h-px bg-white/15" />

                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Reasons */}
      <section className="bg-slate-50 py-20 md:py-28">
        <Container>
          <SectionHeading
            title="What Makes Our Approach Different."
            description="A combination of technology understanding, connected capabilities and a focus on meaningful business outcomes."
            align="center"
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;

              return (
                <motion.article
                  key={reason.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.07 }}
                  whileHover={{ y: -7 }}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:border-[#A9EFFF] hover:shadow-xl md:p-8"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EFFAFF] text-[#0052C2] transition-colors group-hover:bg-slate-950 group-hover:text-[#00BFFF]">
                      <Icon size={24} />
                    </div>

                    <span className="text-sm font-semibold tracking-widest text-slate-300">
                      {reason.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-semibold text-slate-950">
                    {reason.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {reason.description}
                  </p>

                  <div className="mt-7 h-1 w-10 rounded-full bg-[#EFFAFF] transition-all duration-300 group-hover:w-20" />
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Advantages */}
      <section className="py-20 md:py-28">
        <Container>
          <SectionHeading
            title="Our Commitment to You."
            description="A clear and accountable service relationship throughout the engagement."
            align="center"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {company.commitments.map((item, index) => {
              const Icon = commitmentIcons[item.title] ?? BadgeCheck;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-2xl border border-slate-200 p-8 transition-all hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950 text-[#00BFFF]">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-slate-950">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Discovery Discussion */}
      <section className="bg-slate-50 py-20 md:py-24">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-[#00BFFF]">
              <BadgeCheck size={28} />
            </div>

            

            <h2 className="text-3xl font-semibold leading-tight text-slate-950 md:text-5xl">
              {company.commitment.heading}
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600 md:text-lg">
              {company.commitment.description}
            </p>
          </div>
        </Container>
      </section>

      
    </main>
  );
}
