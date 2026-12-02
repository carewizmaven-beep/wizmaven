import PageHeroArtwork from "../../../components/PageHeroArtwork";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Handshake,
  Lightbulb,
  Network,
  Users,
} from "lucide-react";

import Container from "../../../components/Container";
import SectionHeading from "../../../components/SectionHeading";
import Button from "../../../components/Button";
import { useTalkModal } from "../../../components/TalkModalContext";

const teamPillars = [
  {
    icon: BrainCircuit,
    title: "Technical Thinking",
    description:
      "A problem-solving mindset focused on understanding challenges and developing effective technology solutions.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Innovation",
    description:
      "Embracing new ideas, continuous learning and adapting to evolving technology.",
  },
  {
    icon: Handshake,
    title: "Collaborative Approach",
    description:
      "Working across disciplines to align technical decisions with business requirements.",
  },
  {
    icon: Network,
    title: "Connected Expertise",
    description:
      "Bringing software, hardware, infrastructure and digital capabilities together to address diverse needs.",
  },
];

const capabilities = [
  {
    icon: Code2,
    title: "Software & Digital Development",
    description:
      "Designing and developing digital experiences and software solutions around business requirements.",
  },
  {
    icon: Network,
    title: "IT & Infrastructure",
    description:
      "Supporting technology environments through infrastructure, networking and integrated IT solutions.",
  },
  {
    icon: Users,
    title: "Client Collaboration",
    description:
      "Understanding client objectives, communicating clearly and maintaining a solution-focused approach.",
  },
];

export default function OurTeam() {
  const { openTalkModal } = useTalkModal();

  return (
    <main className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-[#020617] py-24 text-white md:py-32 page-hero">
        <PageHeroArtwork variant="team" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_15%,rgba(6,182,212,0.25),transparent_35%),radial-gradient(circle_at_10%_90%,rgba(6,182,212,0.16),transparent_35%)]" />

        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            

            <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              People. Ideas.
              <span className="block text-white">
                Technology in Motion.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              Technology moves forward when knowledge, creativity and
              collaboration come together. Our approach places these
              principles at the heart of every solution.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/our-story/why-us" showArrow>
                Why Choose Us
              </Button>
              <Button
                onClick={openTalkModal}
                variant="outline"
                showArrow
                className="border-[#00BFFF]/70"
              >
                Let&apos;s Talk
              </Button>
            </div>
          </motion.div>
        </Container>
        <div className="absolute -right-32 top-10 -z-10 h-96 w-96 rounded-full border border-[#00BFFF]/10" />
        <div className="absolute -right-20 top-24 -z-10 h-72 w-72 rounded-full border border-[#00BFFF]/10" />
      </section>

      {/* Team Introduction */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeading
                title="Different Perspectives. One Shared Direction."
                description={
                  <>
                    At <strong className="font-bold">WIZMAVEN</strong>, we
                    believe meaningful technology solutions begin with people
                    who understand challenges, exchange ideas and work towards
                    a common objective.
                  </>
                }
              />

              <p className="mt-6 text-base leading-8 text-slate-600">
                Our team brings together IT and business-process experience
                from varied industry verticals to improve efficiency,
                productivity and cost.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative overflow-hidden rounded-3xl bg-slate-950 p-8 text-white md:p-12"
            >
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#EFFAFF]/20 blur-3xl" />

              <div className="relative z-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#00BFFF]/10 text-[#00BFFF]">
                  <Users size={28} />
                </div>

                

                <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
                  Great technology starts with shared ideas.
                </h2>

                <p className="mt-6 leading-8 text-slate-300">
                  We value clear communication, continuous learning and
                  collaboration that connects technical capabilities with
                  real-world requirements.
                </p>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Team Principles */}
      <section className="bg-slate-50 py-20 md:py-28">
        <Container>
          <SectionHeading
            title="The Principles Behind Our Team."
            description="The qualities that shape our working approach and influence the solutions we aim to deliver."
            align="center"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {teamPillars.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="rounded-2xl border border-slate-200 bg-white p-8 transition-shadow hover:shadow-xl md:p-9"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EFFAFF] text-[#0052C2]">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-slate-950">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Areas of Expertise */}
      <section className="py-20 md:py-28">
        <Container>
          <SectionHeading
            title="Connected Capabilities. Comprehensive Thinking."
            description="Our work spans key technology areas that help businesses develop, connect and strengthen their digital environments."
            align="center"
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {capabilities.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -7 }}
                  className="rounded-2xl border border-slate-200 bg-white p-8 transition-all hover:border-[#A9EFFF] hover:shadow-xl"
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
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      
    </main>
  );
}
