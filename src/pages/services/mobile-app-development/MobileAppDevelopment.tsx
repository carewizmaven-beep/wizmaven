import PageHeroArtwork from "../../../components/PageHeroArtwork";
import RequestQuoteButton from "../../../components/RequestQuoteButton";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers3,
  LockKeyhole,
  MonitorSmartphone,
  Smartphone,
  TabletSmartphone,
  Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../../components/Container";
import SectionHeading from "../../../components/SectionHeading";
import { services } from "../../../data/services";

const mobileService = services.find(
  (service) => service.route === "/what-we-do/mobile-app-development"
);

const mobileCapabilities = [
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Mobile applications tailored to your business requirements, users and product goals.",
  },
  {
    icon: TabletSmartphone,
    title: "Cross-Platform Experiences",
    description:
      "Plan consistent application experiences across supported mobile devices and platforms.",
  },
  {
    icon: Workflow,
    title: "API & System Integration",
    description:
      "Connect mobile applications with backend services, APIs, and relevant business systems.",
  },
  {
    icon: Layers3,
    title: "App Modernization",
    description:
      "Improve existing application experiences, functionality, and structure as your requirements evolve.",
  },
];

const mobileBenefits = [
  "Convenient access to digital services",
  "Experiences designed around mobile users",
  "Consistent interface across supported devices",
  "Integration with business systems and services",
  "Focus on application reliability and security",
  "A flexible foundation for future enhancements",
];

const mobileProcess = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your app idea, target users, business goals, and functional requirements.",
  },
  {
    number: "02",
    title: "Plan & Design",
    description:
      "We define the application structure, user journeys, features, and experience direction.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "We develop the application and integrate the required services and functionality.",
  },
  {
    number: "04",
    title: "Test & Deliver",
    description:
      "We review the application, test important user flows, and prepare it for delivery.",
  },
];

export default function MobileAppDevelopment() {
  if (!mobileService) {
    return (
      <Container className="py-24">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            Service information unavailable
          </h1>
          <p className="mt-4 text-slate-600">
            Please check the mobile app development service entry in services.ts.
          </p>
          <Link
            to="/what-we-do"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-[#0060DF]"
          >
            Back to Services <ArrowRight size={18} />
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-slate-950 py-24 text-white md:py-32 page-hero">
        <PageHeroArtwork variant="mobile-app-development" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(6,182,212,0.28),transparent_55%)]" />
        <div className="absolute -right-32 top-10 -z-10 h-80 w-80 rounded-full bg-[#0060DF]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 -z-10 h-80 w-80 rounded-full bg-[#EFFAFF]/10 blur-3xl" />

        <Container>
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <Link
              to="/what-we-do"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#00BFFF] transition hover:text-[#00BFFF]"
            >
              <ArrowRight className="rotate-180" size={16} />
              Back to Services
            </Link>

            

            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              {mobileService.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
              Turn possibilities into powerful mobile experiences. From
              intuitive interfaces to seamless functionality, we develop
              mobile applications that combine modern technology, thoughtful
              design and reliable performance to support evolving business
              needs.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-brand-gradient px-7 py-4 text-sm font-bold text-[#020617] transition-colors hover:brightness-110"
              >
                Discuss Your App
                <ArrowUpRight size={19} />
              </Link>

              <RequestQuoteButton
                className="inline-flex items-center gap-3 rounded-full border border-[#00BFFF]/70 bg-slate-950/20 px-7 py-4 text-sm font-semibold text-white transition-colors hover:border-[#00BFFF] hover:bg-[#020617]/40"
              >
                Let's Talk
                <ArrowRight size={18} />
              </RequestQuoteButton>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Overview Section */}
      <section className="bg-white py-20 md:py-28">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionHeading
                title="Bring Your Digital Ideas Closer to Your Users."
                description={mobileService.overview}
              />

              <p className="mt-6 leading-8 text-slate-600">
                Mobile applications can make services more accessible and
                offer convenient ways for people to interact with your
                business. We focus on practical functionality, thoughtful
                user experiences, and dependable application foundations.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-xl shadow-slate-200/50 md:p-10">
                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0060DF] text-white shadow-lg shadow-[#0060DF]/20">
                  <MonitorSmartphone size={32} />
                </div>

                

                <h3 className="text-2xl font-bold leading-snug text-slate-900 md:text-3xl">
                  Useful experiences, wherever users are.
                </h3>

                <p className="mt-5 leading-7 text-slate-600">
                  From the first interaction to everyday use, we consider
                  how your application can make digital experiences simpler,
                  more accessible, and more connected.
                </p>

                <div className="mt-8 flex items-center gap-3 border-t border-slate-200 pt-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DDF8FF] text-[#0052C2]">
                    <Smartphone size={20} />
                  </div>
                  <span className="font-semibold text-slate-800">
                    Designed around mobile users
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Capabilities Section */}
      <section className="bg-slate-50 py-20 md:py-28">
        <Container>
          <SectionHeading
            title="Mobile Solutions for Modern Businesses."
            description="We focus on mobile application experiences that help businesses connect with users, support services, and extend digital capabilities."
            align="center"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {mobileCapabilities.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group rounded-2xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-[#A9EFFF] hover:shadow-xl hover:shadow-[#020617]/5"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#EFFAFF] text-[#0060DF] transition group-hover:bg-[#0060DF] group-hover:text-[#00BFFF]">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {item.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#0060DF]">
                    Explore possibilities
                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Benefits Section */}
      <section className="bg-white py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                title="Deliver More Connected User Experiences."
                description="A thoughtfully developed mobile application can make your services easier to access and enable more direct interactions with your users."
              />

              <div className="mt-9 space-y-5">
                {mobileBenefits.map((benefit) => (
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

            <div className="relative overflow-hidden rounded-3xl bg-slate-950 p-8 text-white md:p-10">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#0060DF]/20 blur-3xl" />

              <div className="relative">
                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#00BFFF]">
                  <LockKeyhole size={28} />
                </div>

                

                <h3 className="text-3xl font-bold leading-snug">
                  Focused on usability, reliability, and security.
                </h3>

                <p className="mt-5 leading-8 text-slate-300">
                  Mobile experiences should be intuitive and dependable.
                  We consider application structure, user flows, data
                  handling, and future enhancements throughout the process.
                </p>

                <Link
                  to="/contact"
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-[#00BFFF] transition hover:text-[#00BFFF]"
                >
                  Start a Conversation <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Process Section */}
      <section className="bg-slate-50 py-20 md:py-28">
        <Container>
          <SectionHeading
            title="From App Idea to User Experience."
            description="Our structured approach keeps your requirements, application goals, and user needs at the center of development."
            align="center"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {mobileProcess.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="rounded-2xl border border-slate-200 bg-white p-7"
              >
                <span className="text-4xl font-bold text-[#DDF8FF]">
                  {step.number}
                </span>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      
    </main>
  );
}
