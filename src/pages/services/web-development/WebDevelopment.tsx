import PageHeroArtwork from "../../../components/PageHeroArtwork";
import RequestQuoteButton from "../../../components/RequestQuoteButton";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Gauge,
  Layout,
  Monitor,
  Search,
  ShieldCheck,
  Smartphone,
  Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../../components/Container";
import SectionHeading from "../../../components/SectionHeading";
import { services } from "../../../data/services";

const webService = services.find(
  (service) => service.route === "/what-we-do/web-development"
);

const webCapabilities = [
  {
    icon: Layout,
    title: "Website Design & Development",
    description:
      "Professional websites with thoughtful layouts, clear messaging and digital experiences tailored to your business goals.",
  },
  {
    icon: Code2,
    title: "Custom Web Applications",
    description:
      "Interactive web applications designed to support your workflows, users, and specific functional requirements.",
  },
  {
    icon: Smartphone,
    title: "Responsive Experiences",
    description:
      "Web experiences that adapt smoothly across desktops, tablets, and mobile devices.",
  },
  {
    icon: Workflow,
    title: "Web Integrations",
    description:
      "Connect your website with business tools, APIs, and digital platforms to support connected workflows.",
  },
];

const webBenefits = [
  "Professional digital presence for your business",
  "Responsive layouts across different screen sizes",
  "Clear navigation and user-friendly experiences",
  "Performance-focused development practices",
  "Maintainable and scalable website structure",
  "Integration with relevant business tools",
];

const webProcess = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn about your business, audience, goals, content, and website requirements.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "We plan the page structure, visual direction, navigation, and user experience.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "We develop responsive pages and functionality according to the agreed requirements.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "We test the website, prepare deployment, and help you move toward launch.",
  },
];

export default function WebDevelopment() {
  if (!webService) {
    return (
      <Container className="py-24">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            Service information unavailable
          </h1>
          <p className="mt-4 text-slate-600">
            Please check the web development service entry in services.ts.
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
        <PageHeroArtwork variant="web-development" />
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
              {webService.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
              A powerful digital presence begins with an exceptional online
              experience. We create modern, responsive and visually engaging
              websites and web applications that combine intuitive design,
              seamless functionality and reliable performance to help
              businesses strengthen their digital identity, connect with
              audiences and grow with confidence.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-brand-gradient px-7 py-4 text-sm font-bold text-[#020617] transition-colors hover:brightness-110"
              >
                Discuss Your Website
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
                title="Digital Experiences That Captivate and Perform."
                description={webService.overview}
              />

              <p className="mt-6 leading-8 text-slate-600">
                Your website is an important part of how people discover and
                understand your business. We focus on combining purposeful
                design, useful functionality, and responsive development to
                craft digital experiences that support your objectives.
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
                  <Monitor size={32} />
                </div>

                

                <h3 className="text-2xl font-bold leading-snug text-slate-900 md:text-3xl">
                  Make every digital interaction count.
                </h3>

                <p className="mt-5 leading-7 text-slate-600">
                  We bring design and technology together to help businesses
                  communicate clearly, serve users effectively, and establish a
                  stronger online presence.
                </p>

                <div className="mt-8 flex items-center gap-3 border-t border-slate-200 pt-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DDF8FF] text-[#0052C2]">
                    <Gauge size={20} />
                  </div>
                  <span className="font-semibold text-slate-800">
                    Usability and performance in focus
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
            title="Web Solutions Designed Around Your Goals."
            description="From business websites to custom web applications, we deliver digital experiences that unite practical functionality with thoughtful design."
            align="center"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {webCapabilities.map((item, index) => {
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
                title="A Better Website Starts With the Right Foundation."
                description="An effective website should be intuitive, work seamlessly across devices and provide a dependable foundation for your digital presence."
              />

              <div className="mt-9 space-y-5">
                {webBenefits.map((benefit) => (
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
                  <ShieldCheck size={28} />
                </div>

                

                <h3 className="text-3xl font-bold leading-snug">
                  Design with purpose. Develop with quality.
                </h3>

                <p className="mt-5 leading-8 text-slate-300">
                  We consider the complete experience, including structure,
                  accessibility, responsiveness, maintainability, and the
                  needs of the people who will use your website.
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
            title="From Concept to Online Experience."
            description="A clear process helps us turn your requirements into a website that is thoughtfully designed, developed, and prepared for launch."
            align="center"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {webProcess.map((step, index) => (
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

      {/* SEO and User Experience Section */}
      <section className="bg-white py-20 md:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-8">
              <Search size={30} className="text-[#0060DF]" />
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Search-Friendly Structure
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                We consider clear page structure, meaningful content
                organization, and technical foundations that can support
                search visibility.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-8">
              <Gauge size={30} className="text-[#0060DF]" />
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Performance-Conscious Design
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                We keep responsiveness, loading experience, and usability in
                mind while planning and developing your website.
              </p>
            </div>
          </div>
        </Container>
      </section>

      
    </main>
  );
}
