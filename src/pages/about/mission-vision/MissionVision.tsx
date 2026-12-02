import PageHeroArtwork from "../../../components/PageHeroArtwork";

import { motion } from "framer-motion";
import {
  CircleDollarSign,
  Compass,
  Eye,
  Lightbulb,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import Container from "../../../components/Container";
import SectionHeading from "../../../components/SectionHeading";
import Button from "../../../components/Button";
import { useTalkModal } from "../../../components/TalkModalContext";
import { company } from "../../../data/company";

const valueIcons: Record<string, LucideIcon> = {
  target: Target,
  "shield-check": ShieldCheck,
  users: Users,
  lightbulb: Lightbulb,
  "circle-dollar-sign": CircleDollarSign,
};

export default function MissionVision() {
  const { openTalkModal } = useTalkModal();

  return (
    <main className="overflow-hidden bg-white">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#111827] py-24 text-white md:py-32 page-hero">
        <PageHeroArtwork variant="mission-vision" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_15%,rgba(6,182,212,0.25),transparent_35%),radial-gradient(circle_at_10%_90%,rgba(6,182,212,0.16),transparent_35%)]" />

        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            

            <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Driven by Purpose.
              <span className="block bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                Guided by Vision.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              Our mission and vision define how we approach technology,
              innovation and the evolving needs of businesses.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/our-story/company" showArrow>
                Explore Company Overview
              </Button>
              <Button
                onClick={openTalkModal}
                variant="outline"
                showArrow
                className="border-cyan-300/70"
              >
                Let&apos;s Talk
              </Button>
            </div>
          </motion.div>
        </Container>
        <div className="absolute -right-32 top-10 -z-10 h-96 w-96 rounded-full border border-cyan-300/10" />
        <div className="absolute -right-20 top-24 -z-10 h-72 w-72 rounded-full border border-cyan-300/10" />
      </section>

      {/* Mission and Vision */}
      <section className="py-20 md:py-28">
        <Container>
          <SectionHeading
            title="A Clear Purpose. A Forward-Looking Vision."
            description="The principles that guide our decisions, shape our solutions and influence the value we aim to deliver."
            align="center"
          />

          <div className="mt-14 grid gap-7 lg:grid-cols-2">
            <motion.article
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl md:p-10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700">
                <Target size={28} />
              </div>

              

              <h2 className="text-3xl font-semibold leading-tight text-slate-950">
                {company.mission.heading}
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-600">
                {company.mission.description}
              </p>

              <div className="mt-9 h-1 w-16 rounded-full bg-cyan-500 transition-all duration-300 group-hover:w-28" />
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="group rounded-3xl border border-slate-800 bg-slate-950 p-8 text-white shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl md:p-10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                <Eye size={28} />
              </div>

              

              <h2 className="text-3xl font-semibold leading-tight text-white">
                {company.vision.heading}
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-300">
                {company.vision.description}
              </p>

              <div className="mt-9 h-1 w-16 rounded-full bg-cyan-400 transition-all duration-300 group-hover:w-28" />
            </motion.article>
          </div>
        </Container>
      </section>

      {/* Aim */}
      <section className="relative overflow-hidden bg-slate-50 py-20 md:py-28">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-cyan-100/60 blur-3xl" />

        <Container className="relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-950 text-cyan-300 shadow-lg"
            >
              <Lightbulb size={30} />
            </motion.div>

            <h2 className="text-3xl font-semibold leading-tight text-slate-950 md:text-5xl">
              {company.aim.heading}
            </h2>

            <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-slate-600 md:text-lg">
              {company.aim.description}
            </p>
          </div>
        </Container>
      </section>

      {/* Core Values */}
      <section className="py-20 md:py-28">
        <Container>
          <SectionHeading
            title="Our Core Values."
            description="The principles we bring to the quality of every solution and service."
            align="center"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {company.values.map((value, index) => {
              const Icon = valueIcons[value.icon] ?? Compass;

              return (
                <motion.article
                  key={value.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -7 }}
                  className="rounded-2xl border border-slate-200 bg-white p-8 transition-shadow hover:shadow-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-slate-950">
                    {value.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {value.description}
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
