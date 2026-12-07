import { motion } from "framer-motion";
import {
  Code2,
  Handshake,
  Lightbulb,
  Network,
  ShieldCheck,
  Star,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";

import Container from "../../../components/Container";
import SectionHeading from "../../../components/SectionHeading";
import Button from "../../../components/Button";
import { useTalkModal } from "../../../components/TalkModalContext";

interface TeamProfile {
  name: string;
  role?: string;
  image: string;
}

const teamSectionContent = {
  leadership: {
    title: "Leadership",
    accent: "Team",
    description:
      "Guided by experienced leaders, Our leadership team brings together strategic vision, business expertise and financial insight to guide WIZMAVEN’s growth. Through informed decisions, strong business relationships and a commitment to excellence, they provide the direction and leadership that shape our future and strengthen our organisational capabilities. leadership team drives innovation, builds strategic partnerships and steers WIZMAVEN towards a future of growth and excellence.",
  },
  team: {
    title: "Core",
    accent: "Team",
    description:
      "Our strength lies in the people behind our work. At WIZMAVEN, our diverse teams bring together expertise across Software Development, IT Infrastructure & Networking, Hardware & System Integration, AI & Intelligent Automation, Cloud & Cybersecurity, Technical Support & Managed Services. Each team works collaboratively to understand business requirements, develop effective technology solutions, manage projects and deliver reliable results. United by a shared commitment to innovation, quality and continuous growth, we transform ideas into possibilities and business goals into progress.",
  },
  principles: {
    title: "The Principles Behind",
    accent: "Our Team.",
    description:
      "The qualities that shape our working approach and influence the solutions we aim to deliver.",
  },
};

const leadershipMembers: TeamProfile[] = [
  { name: "MAHENDRA PRATAP SINGH", role: "Chairperson of the Board", image: "/images/mpimage.png" },
  { name: "INDERJEET SINGH", role: "Finance Director & Business Consultant", image: "/images/inderjeetphoto.png" },
];

const teamMembers: TeamProfile[] = [
  { name: "WIZMAVEN Team", image: "/images/teamimage.png" },
];

const teamPrinciples: { icon: LucideIcon; title: string }[] = [
  {
    icon: Lightbulb,
    title: "Innovation",
  },
  {
    icon: Handshake,
    title: "Collaboration",
  },
  {
    icon: Star,
    title: "Excellence",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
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
        <img
          src="/images/our_team_banner.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#020617]/80 via-[#020617]/50 to-transparent"
        />

        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              People Ideas
              <span className="block text-white">
                Technology in Motion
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

      {/* Leadership Team */}
      <section id="leadership-team" className="bg-white py-14 md:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.75fr] lg:gap-14">
            <div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-950 md:text-4xl">
                {teamSectionContent.leadership.title}{" "}
                <span className="text-[#009FE3]">
                  {teamSectionContent.leadership.accent}
                </span>
              </h2>
              <p className="mt-5 max-w-md text-sm leading-6 text-slate-600 md:text-base">
                {teamSectionContent.leadership.description}
              </p>
            </div>

            <div
              id="leadership-members"
              className="grid gap-4 sm:grid-cols-2"
            >
              {leadershipMembers.map((member, index) => (
                <motion.article
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-center shadow-sm"
                >
                  <div className="flex aspect-[3/4] items-center justify-center overflow-hidden rounded-t-2xl bg-[#EAF7FC] p-2">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        loading="lazy"
                        className="h-full w-full rounded-xl object-contain object-center"
                      />
                    ) : (
                      <UserRound
                        size={64}
                        strokeWidth={1.3}
                        aria-label={`Add a portrait for ${member.name}`}
                        className="text-[#0060DF]/50"
                      />
                    )}
                  </div>
                  <div className="px-3 py-3">
                    <h3 className="text-sm font-semibold text-slate-900">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#007DB8]">
                      {member.role}
                    </p>
                    <span className="mx-auto mt-3 block h-0.5 w-10 bg-[#00BFFF]" />
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Core Team */}
      <section id="team-members" className="bg-[#F4F8FC] py-14 md:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.75fr] lg:gap-14">
            <div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-950 md:text-4xl">
                {teamSectionContent.team.title}{" "}
                <span className="text-[#009FE3]">
                  {teamSectionContent.team.accent}
                </span>
              </h2>
              <p className="mt-5 max-w-md text-sm leading-6 text-slate-600 md:text-base">
                {teamSectionContent.team.description}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-1">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
                >
                  <div className="flex aspect-[16/9] min-h-[280px] items-center justify-center overflow-hidden bg-[#EAF7FC] md:min-h-[380px]">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <UserRound
                        size={64}
                        strokeWidth={1.3}
                        aria-label={`Add a portrait for ${member.name}`}
                        className="text-[#0060DF]/50"
                      />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Team Principles */}
      <section className="bg-white py-12 md:py-16">
        <Container>
          <div className="grid items-center gap-8 rounded-2xl bg-slate-950 px-6 py-8 text-white shadow-xl shadow-slate-950/10 sm:px-9 md:px-10 lg:grid-cols-[1.1fr_1.9fr]">
            <div>
              <h2 className="text-2xl font-bold leading-tight md:text-3xl">
                {teamSectionContent.principles.title}{" "}
                <span className="text-[#00BFFF]">
                  {teamSectionContent.principles.accent}
                </span>
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-6 text-slate-300">
                {teamSectionContent.principles.description}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4">
              {teamPrinciples.map(({ icon: Icon, title }, index) => (
                <div
                  key={title}
                  className={`flex flex-col items-center justify-center gap-2 px-3 py-4 text-center ${
                    index % 2 === 1 ? "border-l border-white/15" : ""
                  } ${
                    index > 1 ? "border-t border-white/15 md:border-t-0" : ""
                  } ${
                    index > 0 ? "md:border-l md:border-white/15" : ""
                  }`}
                >
                  <Icon
                    size={28}
                    strokeWidth={1.8}
                    className="text-[#00BFFF]"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium text-white sm:text-sm">
                    {title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Areas of Expertise */}
      <section id="areas-of-expertise" className="py-20 md:py-28">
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