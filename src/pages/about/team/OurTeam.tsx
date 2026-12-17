
// import { motion } from "framer-motion";
// import {
//   Code2,
//   Handshake,
//   Lightbulb,
//   Network,
//   ShieldCheck,
//   Star,
//   UserRound,
//   Users,
//   Headphones,
//   ClipboardList,
//   Blocks,
//   Eye,
//   Award,
//   UsersRound,
//   GraduationCap,
//   HeartHandshake,
//   TrendingUp,
//   ChartNoAxesCombined,
//   type LucideIcon,
// } from "lucide-react";

// import Container from "../../../components/Container";
// import SectionHeading from "../../../components/SectionHeading";
// import Button from "../../../components/Button";
// import { useTalkModal } from "../../../components/TalkModalContext";

// interface TeamProfile {
//   name: string;
//   role?: string;
//   image: string;
// }

// const teamSectionContent = {
//   leadership: {
//     title: "Leadership",
//     accent: "Team",
//   },
//   team: {
//     title: "Core",
//     accent: "Team",
//     description:
//       "Our strength lies in the people behind our work. At WIZMAVEN, our diverse teams bring together expertise across Software Development, IT Infrastructure & Networking, Hardware & System Integration, AI & Intelligent Automation, Cloud & Cybersecurity, Technical Support & Managed Services. Each team works collaboratively to understand business requirements, develop effective technology solutions, manage projects and deliver reliable results. United by a shared commitment to innovation, quality and continuous growth, we transform ideas into possibilities and business goals into progress.",
//   },
//   principles: {
//     title: "The Principles Behind",
//     accent: "Our Team.",
//     description:
//       "The qualities that shape our working approach and influence the solutions we aim to deliver.",
//   },
// };

// const leadershipCharacteristics: {
//   icon: LucideIcon;
//   title: string;
//   description: string;
// }[] = [
//   {
//     icon: Eye,
//     title: "Strategic Vision",
//     description:
//       "Defining clear goals and guiding the organisation towards sustainable growth.",
//   },
//   {
//     icon: Lightbulb,
//     title: "Innovation & Forward Thinking",
//     description:
//       "Exploring new ideas, emerging technologies and better ways to solve business challenges.",
//   },
//   {
//     icon: Award,
//     title: "Business Excellence",
//     description:
//       "Promoting effective planning, informed decisions and operational efficiency.",
//   },
//   {
//     icon: Handshake,
//     title: "Customer-Centric Approach",
//     description:
//       "Understanding customer needs and building solutions that deliver meaningful value.",
//   },
//   {
//     icon: ShieldCheck,
//     title: "Ownership & Accountability",
//     description:
//       "Encouraging responsibility, commitment and excellence in execution.",
//   },
//   {
//     icon: UsersRound,
//     title: "Collaborative Leadership",
//     description:
//       "Bringing people, expertise and ideas together to achieve shared objectives.",
//   },
//   {
//     icon: GraduationCap,
//     title: "People Development",
//     description:
//       "Supporting professional growth, teamwork and continuous learning.",
//   },
//   {
//     icon: HeartHandshake,
//     title: "Trust & Relationships",
//     description:
//       "Building lasting relationships with customers, employees and business partners.",
//   },
//   {
//     icon: TrendingUp,
//     title: "Continuous Improvement",
//     description:
//       "Strengthening capabilities, improving processes and adapting to changing business needs.",
//   },
//   {
//     icon: ChartNoAxesCombined,
//     title: "Sustainable Growth",
//     description:
//       "Creating long-term value through responsible leadership and consistent performance.",
//   },
// ];

// const leadershipMembers: TeamProfile[] = [
//   {
//     name: "MAHENDRA PRATAP SINGH",
//     role: "Chairperson of the Board",
//     image: "/images/mpimage.png",
//   },
//   {
//     name: "INDERJEET SINGH",
//     role: "Finance Director & Business Consultant",
//     image: "/images/inderjeetphoto.png",
//   },
// ];

// const teamMembers: TeamProfile[] = [
//   { name: "WIZMAVEN Team", image: "/images/teamimage.png" },
// ];

// const teamPrinciples: { icon: LucideIcon; title: string }[] = [
//   { icon: Lightbulb, title: "Innovation" },
//   { icon: Handshake, title: "Collaboration" },
//   { icon: Star, title: "Excellence" },
//   { icon: ShieldCheck, title: "Integrity" },
// ];

// const capabilities = [
//   {
//     icon: Code2,
//     title: "Software & Digital Development",
//     description:
//       "Designing and developing digital experiences and software solutions around business requirements.",
//   },
//   {
//     icon: Network,
//     title: "IT & Infrastructure",
//     description:
//       "Supporting technology environments through infrastructure, networking and integrated IT solutions.",
//   },
//   {
//     icon: Users,
//     title: "Client Collaboration",
//     description:
//       "Understanding client objectives, communicating clearly and maintaining a solution-focused approach.",
//   },
// ];

// export default function OurTeam() {
//   const { openTalkModal } = useTalkModal();

//   return (
//     <main className="overflow-hidden bg-white">
//       {/* Hero Section */}
//       <section className="relative isolate overflow-hidden bg-[#020617] py-24 text-white md:py-32 page-hero">
//         <img
//           src="/images/our_team_banner.png"
//           alt=""
//           aria-hidden="true"
//           className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
//         />

//         <div
//           aria-hidden="true"
//           className="absolute inset-0 -z-10 bg-gradient-to-r from-[#020617]/80 via-[#020617]/50 to-transparent"
//         />

//         <Container className="relative z-10">
//           <motion.div
//             initial={{ opacity: 0, y: 25 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.7 }}
//             className="max-w-4xl"
//           >
//             <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
//               People Ideas
//               <span className="block text-white">
//                 Technology in Motion
//               </span>
//             </h1>

//             <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
//               Technology moves forward when knowledge, creativity and
//               collaboration come together. Our approach places these
//               principles at the heart of every solution.
//             </p>

//             <div className="mt-7 flex flex-wrap gap-3">
//               <Button to="/our-story/why-us" showArrow>
//                 Why Choose Us
//               </Button>

//               <Button
//                 onClick={openTalkModal}
//                 variant="outline"
//                 showArrow
//                 className="border-[#00BFFF]/70"
//               >
//                 Let&apos;s Talk
//               </Button>
//             </div>
//           </motion.div>
//         </Container>

//         <div className="absolute -right-32 top-10 -z-10 h-96 w-96 rounded-full border border-[#00BFFF]/10" />
//         <div className="absolute -right-20 top-24 -z-10 h-72 w-72 rounded-full border border-[#00BFFF]/10" />
//       </section>

//       {/* Leadership Team */}
//       <section id="leadership-team" className="bg-white py-14 md:py-20">
//         <Container>
//           <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.75fr] lg:gap-14">
//             <div>
//               <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-950 md:text-4xl">
//                 {teamSectionContent.leadership.title}{" "}
//                 <span className="text-[#009FE3]">
//                   {teamSectionContent.leadership.accent}
//                 </span>
//               </h2>

//               <p className="mt-5 max-w-md text-sm leading-6 text-slate-600 md:text-base">
//                 Leadership That Inspires. Vision That Builds.
//               </p>

//               <div className="mt-6 space-y-5">
//                 {leadershipCharacteristics.map(
//                   ({ icon: Icon, title, description }, index) => (
//                     <motion.div
//                       key={title}
//                       initial={{ opacity: 0, x: -15 }}
//                       whileInView={{ opacity: 1, x: 0 }}
//                       viewport={{ once: true }}
//                       transition={{
//                         duration: 0.4,
//                         delay: index * 0.05,
//                       }}
//                       className="flex items-start gap-3"
//                     >
//                       <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF7FC] text-[#006DFA]">
//                         <Icon size={19} strokeWidth={1.9} />
//                       </div>

//                       <div>
//                         <h3 className="text-sm font-semibold leading-5 text-slate-900">
//                           {title}
//                         </h3>

//                         <p className="mt-1 text-xs leading-5 text-slate-600 md:text-sm">
//                           {description}
//                         </p>
//                       </div>
//                     </motion.div>
//                   )
//                 )}
//               </div>
//             </div>

//             <div
//               id="leadership-members"
//               className="grid gap-4 sm:grid-cols-2"
//             >
//               {leadershipMembers.map((member, index) => (
//                 <motion.article
//                   key={member.name}
//                   initial={{ opacity: 0, y: 20 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.45, delay: index * 0.08 }}
//                   className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-center shadow-sm"
//                 >
//                   <div className="flex aspect-[3/4] items-center justify-center overflow-hidden rounded-t-2xl bg-[#EAF7FC] p-2">
//                     {member.image ? (
//                       <img
//                         src={member.image}
//                         alt={member.name}
//                         loading="lazy"
//                         className="h-full w-full rounded-xl object-contain object-center"
//                       />
//                     ) : (
//                       <UserRound
//                         size={64}
//                         strokeWidth={1.3}
//                         aria-label={`Add a portrait for ${member.name}`}
//                         className="text-[#0060DF]/50"
//                       />
//                     )}
//                   </div>

//                   <div className="px-3 py-3">
//                     <h3 className="text-sm font-semibold text-slate-900">
//                       {member.name}
//                     </h3>

//                     <p className="mt-1 text-xs font-medium text-[#007DB8]">
//                       {member.role}
//                     </p>

//                     <span className="mx-auto mt-3 block h-0.5 w-10 bg-[#00BFFF]" />
//                   </div>
//                 </motion.article>
//               ))}
//             </div>
//           </div>
//         </Container>
//       </section>

//       {/* Core Team section remains commented out */}

//       {/* Wizmaven Approach & Team Principles */}
//       <section className="bg-white py-12 md:py-16">
//         <Container>
//           <motion.div
//             initial={{ opacity: 0, y: 25 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6 }}
//             className="relative isolate overflow-hidden rounded-3xl bg-[#020617] px-5 py-10 text-white shadow-2xl shadow-slate-950/15 sm:px-8 md:px-12 md:py-14"
//           >
//             {/* Decorative Background */}
//             <div
//               aria-hidden="true"
//               className="pointer-events-none absolute -right-24 -top-28 -z-10 h-80 w-80 rounded-full border border-[#00BFFF]/10"
//             />

//             <div
//               aria-hidden="true"
//               className="pointer-events-none absolute -right-12 -top-16 -z-10 h-60 w-60 rounded-full border border-[#00BFFF]/10"
//             />

//             <div
//               aria-hidden="true"
//               className="pointer-events-none absolute -bottom-32 -left-20 -z-10 h-72 w-72 rounded-full bg-[#0060DF]/10 blur-3xl"
//             />

//             {/* Main Approach Heading */}
//             <div className="text-center">
//               <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl italic">
//                 From Concept to{" "}
//                 <span className="text-[#00BFFF]">Creation.</span>
//               </h2>

//               <p className="mt-4 text-base font-semibold tracking-wide text-white md:text-xl italic">
//                 We Listen Better. Plan Better. Build Better…
//               </p>

//               <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">
//                 We turn customer requirements into thoughtful plans,
//                 practical solutions and meaningful results.
//               </p>
//             </div>

//             {/* Three Approach Cards */}
//             <div className="mt-10 grid gap-4 md:grid-cols-3">
//               {[
//                 {
//                   title: "We Listen",
//                   description:
//                     "Understanding your needs, challenges and business goals.",
//                   icon: Headphones,
//                 },
//                 {
//                   title: "We Plan",
//                   description:
//                     "Creating the right strategy through thoughtful planning.",
//                   icon: ClipboardList,
//                 },
//                 {
//                   title: "We Build Better",
//                   description:
//                     "Turning ideas into practical solutions through effective execution.",
//                   icon: Blocks,
//                 },
//               ].map((step, index) => {
//                 const Icon = step.icon;

//                 return (
//                   <motion.article
//                     key={step.title}
//                     initial={{ opacity: 0, y: 20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     transition={{
//                       duration: 0.45,
//                       delay: index * 0.12,
//                     }}
//                     whileHover={{ y: -6 }}
//                     className="group flex items-center gap-4 rounded-2xl border border-[#007DB8]/50 bg-gradient-to-br from-[#061B3A] to-[#020D20] p-5 transition-all duration-300 hover:border-[#00BFFF] hover:shadow-lg hover:shadow-[#00BFFF]/10 sm:p-6"
//                   >
//                     <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#00BFFF]/20 bg-[#00BFFF]/10 text-[#00BFFF] transition-all duration-300 group-hover:bg-[#00BFFF] group-hover:text-[#020617]">
//                       <Icon size={30} strokeWidth={1.8} />
//                     </div>

//                     <div className="min-w-0 border-l border-[#00BFFF]/50 pl-4">
//                       <h3 className="text-lg font-bold leading-tight text-white md:text-xl">
//                         {step.title}
//                       </h3>

//                       <p className="mt-2 text-sm leading-6 text-slate-300">
//                         {step.description}
//                       </p>
//                     </div>
//                   </motion.article>
//                 );
//               })}
//             </div>

//             {/* Decorative Divider */}
//             <div className="my-10 flex items-center">
//               <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#00BFFF]/40 to-[#00BFFF]/60" />

//               <span className="mx-3 h-2 w-16 rounded-full bg-[#00BFFF] shadow-[0_0_15px_rgba(0,191,255,0.65)]" />

//               <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#00BFFF]/40 to-[#00BFFF]/60" />
//             </div>

//             {/* Team Principles Heading */}
//             <div className="mx-auto max-w-3xl text-center">
//               <h2 className="text-2xl font-bold leading-tight md:text-4xl italic">
//                 {teamSectionContent.principles.title}{" "}
//                 <span className="text-[#00BFFF]">
//                   {teamSectionContent.principles.accent}
//                 </span>
//               </h2>

//               <p className="mt-3 text-sm leading-7 text-slate-300 md:text-base">
//                 {teamSectionContent.principles.description}
//               </p>
//             </div>

//             {/* Four Team Principles */}
//             <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
//               {teamPrinciples.map(({ icon: Icon, title }, index) => (
//                 <motion.article
//                   key={title}
//                   initial={{ opacity: 0, y: 18 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{
//                     duration: 0.4,
//                     delay: index * 0.1,
//                   }}
//                   whileHover={{ y: -5 }}
//                   className="group flex min-h-[110px] items-center justify-center gap-3 rounded-2xl border border-[#007DB8]/50 bg-gradient-to-br from-[#061B3A] to-[#020D20] p-4 transition-all duration-300 hover:border-[#00BFFF] hover:bg-[#08264B] hover:shadow-lg hover:shadow-[#00BFFF]/10 sm:gap-4 sm:p-5"
//                 >
//                   <Icon
//                     size={34}
//                     strokeWidth={1.8}
//                     className="shrink-0 text-[#00BFFF] transition-transform duration-300 group-hover:scale-110"
//                     aria-hidden="true"
//                   />

//                   <h3 className="text-sm font-semibold text-white sm:text-base">
//                     {title}
//                   </h3>
//                 </motion.article>
//               ))}
//             </div>
//           </motion.div>
//         </Container>
//       </section>

//       {/* Areas of Expertise */}
//       <section id="areas-of-expertise" className="py-20 md:py-28">
//         <Container>
//           <SectionHeading
//             title="Connected Capabilities. Comprehensive Thinking."
//             description="Our work spans key technology areas that help businesses develop, connect and strengthen their digital environments."
//             align="center"
//           />

//           <div className="mt-14 grid gap-6 lg:grid-cols-3">
//             {capabilities.map((item, index) => {
//               const Icon = item.icon;

//               return (
//                 <motion.article
//                   key={item.title}
//                   initial={{ opacity: 0, y: 25 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.5, delay: index * 0.1 }}
//                   whileHover={{ y: -7 }}
//                   className="rounded-2xl border border-slate-200 bg-white p-8 transition-all hover:border-[#A9EFFF] hover:shadow-xl"
//                 >
//                   <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950 text-[#00BFFF]">
//                     <Icon size={24} />
//                   </div>

//                   <h3 className="mt-6 text-xl font-semibold text-slate-950">
//                     {item.title}
//                   </h3>

//                   <p className="mt-4 text-sm leading-7 text-slate-600">
//                     {item.description}
//                   </p>
//                 </motion.article>
//               );
//             })}
//           </div>
//         </Container>
//       </section>
//     </main>
//   );
// }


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
  Headphones,
  ClipboardList,
  Blocks,
  Eye,
  Award,
  UsersRound,
  GraduationCap,
  HeartHandshake,
  TrendingUp,
  ChartNoAxesCombined,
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

const leadershipCharacteristics: {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: Eye,
    title: "Strategic Vision",
    description:
      "Defining clear goals and guiding the organisation towards sustainable growth.",
  },
  {
    icon: Lightbulb,
    title: "Innovation & Forward Thinking",
    description:
      "Exploring new ideas, emerging technologies and better ways to solve business challenges.",
  },
  {
    icon: Award,
    title: "Business Excellence",
    description:
      "Promoting effective planning, informed decisions and operational efficiency.",
  },
  {
    icon: Handshake,
    title: "Customer-Centric Approach",
    description:
      "Understanding customer needs and building solutions that deliver meaningful value.",
  },
  {
    icon: ShieldCheck,
    title: "Ownership & Accountability",
    description:
      "Encouraging responsibility, commitment and excellence in execution.",
  },
  {
    icon: UsersRound,
    title: "Collaborative Leadership",
    description:
      "Bringing people, expertise and ideas together to achieve shared objectives.",
  },
  {
    icon: GraduationCap,
    title: "People Development",
    description:
      "Supporting professional growth, teamwork and continuous learning.",
  },
  {
    icon: HeartHandshake,
    title: "Trust & Relationships",
    description:
      "Building lasting relationships with customers, employees and business partners.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Improvement",
    description:
      "Strengthening capabilities, improving processes and adapting to changing business needs.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Sustainable Growth",
    description:
      "Creating long-term value through responsible leadership and consistent performance.",
  },
];

const leadershipMembers: TeamProfile[] = [
  {
    name: "MAHENDRA PRATAP SINGH",
    role: "Chairperson of the Board",
    image: "/images/mpimage.png",
  },
  {
    name: "INDERJEET SINGH",
    role: "Finance Director & Business Consultant",
    image: "/images/inderjeetphoto.png",
  },
];

const teamPrinciples: { icon: LucideIcon; title: string }[] = [
  { icon: Lightbulb, title: "Innovation" },
  { icon: Handshake, title: "Collaboration" },
  { icon: Star, title: "Excellence" },
  { icon: ShieldCheck, title: "Integrity" },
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
          {/* Leadership Heading */}
          <div className="mb-9">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-950 md:text-4xl">
              {teamSectionContent.leadership.title}{" "}
              <span className="text-[#009FE3]">
                {teamSectionContent.leadership.accent}
              </span>
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 md:text-base">
              Leadership That Inspires. Vision That Builds.
            </p>
          </div>

          {/* Leadership Characteristics - Full Width */}
          <div className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2 lg:gap-x-14 lg:gap-y-7">
            {leadershipCharacteristics.map(
              ({ icon: Icon, title, description }, index) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: (index % 4) * 0.05,
                  }}
                  className="flex min-w-0 items-start gap-3"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF7FC] text-[#006DFA]">
                    <Icon size={19} strokeWidth={1.9} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold leading-5 text-slate-900 md:text-base">
                      {title}
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-slate-600 md:text-sm md:leading-6">
                      {description}
                    </p>
                  </div>
                </motion.div>
              )
            )}
          </div>

          {/* Leadership Profiles */}
          <div className="mt-14 border-t border-slate-100 pt-10">
            <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
              {leadershipMembers.map((member, index) => (
                <motion.article
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                  }}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-center shadow-sm transition-shadow duration-300 hover:shadow-lg"
                >
                  <div className="flex aspect-[3/4] items-center justify-center overflow-hidden bg-[#EAF7FC] p-2">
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

                  <div className="px-3 py-4">
                    <h3 className="text-sm font-semibold text-slate-900 md:text-base">
                      {member.name}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-[#007DB8] md:text-sm">
                      {member.role}
                    </p>

                    <span className="mx-auto mt-3 block h-0.5 w-10 bg-[#00BFFF]" />
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Founder Introduction - Full Width */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-12 w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 md:p-9"
          >
            <div className="mb-5 border-b border-slate-100 pb-4">
              <h3 className="text-xl font-bold text-slate-950 md:text-2xl">
                The Vision Behind{" "}
                <span className="font-extrabold text-[#006DFA]">
                  WIZMAVEN
                </span>
              </h3>

              <p className="mt-2 text-sm font-semibold text-[#007DB8]">
                Mr. Mahendra Pratap Singh
              </p>

              <p className="mt-1 text-xs text-slate-500 md:text-sm">
                Founder & Visionary Leader
              </p>
            </div>

            <div className="space-y-4 text-sm leading-7 text-slate-600 md:text-base md:leading-8">
              <p>
                Mr. Mahendra Pratap Singh, Founder of{" "}
                <strong className="font-bold text-[#006DFA]">
                  WIZMAVEN
                </strong>
                , is an entrepreneur and technology leader driven by
                innovation, strategic thinking and a commitment to
                creating meaningful business value through technology.
                With experience spanning IT infrastructure, technology
                consulting and business management, he brings together
                technical understanding and entrepreneurial vision to
                develop solutions that address evolving business needs.
              </p>

              {/* Highlighted Leadership Philosophy */}
              <div className="rounded-xl border-l-4 border-[#00BFFF] bg-[#EAF7FC] px-5 py-4">
                <p className="text-base font-bold italic leading-7 text-[#020617] md:text-lg">
                  “We Listen Better. Plan Better. Build Better.”
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  His guiding philosophy reflects his approach to
                  understanding challenges, developing thoughtful
                  strategies and delivering solutions that make a
                  meaningful difference.
                </p>
              </div>

              <p>
                His entrepreneurial journey is rooted in the belief
                that technology, when combined with the right vision
                and execution, has the power to transform businesses
                and create new opportunities. With this vision, he
                established{" "}
                <strong className="font-bold text-[#006DFA]">
                  WIZMAVEN
                </strong>{" "}
                with the ambition of delivering reliable, innovative
                and effective technology solutions while building an
                organisation that values people, innovation and
                continuous improvement.
              </p>

              <p>
                As a leader, Mr. Singh believes in looking beyond
                conventional approaches, identifying emerging
                opportunities and transforming ideas into practical
                solutions. His leadership is shaped by ownership,
                resilience, calculated decision-making and a
                determination to pursue long-term goals. He places
                strong emphasis on understanding client requirements,
                developing strategic solutions and maintaining a
                consistent focus on quality, efficiency and customer
                satisfaction.
              </p>

              <p>
                He strongly believes that an organisation&apos;s
                success is built through its people. His leadership
                philosophy centres on bringing talented individuals
                together, encouraging professional development and
                fostering a workplace culture built on collaboration,
                accountability and continuous learning. He also
                believes in creating employment opportunities and
                enabling individuals to grow alongside the
                organisation.
              </p>

              <p>
                Combining strategic vision with execution-oriented
                thinking, Mr. Singh continues to champion innovation,
                operational excellence, strong business relationships
                and sustainable growth. For him, successful leadership
                is not simply about building a business, but about
                creating an institution that delivers lasting value to
                customers, employees, partners and the wider business
                ecosystem.
              </p>

              <p>
                Through his vision and entrepreneurial spirit, Mr.
                Mahendra Pratap Singh continues to guide{" "}
                <strong className="font-bold text-[#006DFA]">
                  WIZMAVEN
                </strong>{" "}
                on its journey of exploring innovation —{" "}
                <strong className="font-bold text-[#006DFA]">
                  From Concept to Creation.
                </strong>
              </p>
            </div>

            {/* LinkedIn Profile */}
            <div className="mt-6 border-t border-slate-100 pt-4">
              <a
                href="https://www.linkedin.com/in/mahendra-pratap-singh-8916057a/y"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Mahendra Pratap Singh LinkedIn profile"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#006DFA] transition-colors hover:text-[#004DB8]"
              >
                View LinkedIn Profile
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Core Team section remains commented out */}

      {/* Wizmaven Approach & Team Principles */}
      <section className="bg-white py-12 md:py-16">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative isolate overflow-hidden rounded-3xl bg-[#020617] px-5 py-10 text-white shadow-2xl shadow-slate-950/15 sm:px-8 md:px-12 md:py-14"
          >
            {/* Decorative Background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-28 -z-10 h-80 w-80 rounded-full border border-[#00BFFF]/10"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-16 -z-10 h-60 w-60 rounded-full border border-[#00BFFF]/10"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-20 -z-10 h-72 w-72 rounded-full bg-[#0060DF]/10 blur-3xl"
            />

            {/* Main Approach Heading */}
            <div className="text-center">
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl italic">
                From Concept to{" "}
                <span className="text-[#00BFFF]">Creation.</span>
              </h2>

              <p className="mt-4 text-base font-semibold tracking-wide text-white md:text-xl italic">
                We Listen Better. Plan Better. Build Better…
              </p>

              <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">
                We turn customer requirements into thoughtful plans,
                practical solutions and meaningful results.
              </p>
            </div>

            {/* Three Approach Cards */}
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                {
                  title: "We Listen",
                  description:
                    "Understanding your needs, challenges and business goals.",
                  icon: Headphones,
                },
                {
                  title: "We Plan",
                  description:
                    "Creating the right strategy through thoughtful planning.",
                  icon: ClipboardList,
                },
                {
                  title: "We Build Better",
                  description:
                    "Turning ideas into practical solutions through effective execution.",
                  icon: Blocks,
                },
              ].map((step, index) => {
                const Icon = step.icon;

                return (
                  <motion.article
                    key={step.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.12,
                    }}
                    whileHover={{ y: -6 }}
                    className="group flex items-center gap-4 rounded-2xl border border-[#007DB8]/50 bg-gradient-to-br from-[#061B3A] to-[#020D20] p-5 transition-all duration-300 hover:border-[#00BFFF] hover:shadow-lg hover:shadow-[#00BFFF]/10 sm:p-6"
                  >
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#00BFFF]/20 bg-[#00BFFF]/10 text-[#00BFFF] transition-all duration-300 group-hover:bg-[#00BFFF] group-hover:text-[#020617]">
                      <Icon size={30} strokeWidth={1.8} />
                    </div>

                    <div className="min-w-0 border-l border-[#00BFFF]/50 pl-4">
                      <h3 className="text-lg font-bold leading-tight text-white md:text-xl">
                        {step.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-slate-300">
                        {step.description}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Decorative Divider */}
            <div className="my-10 flex items-center">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#00BFFF]/40 to-[#00BFFF]/60" />

              <span className="mx-3 h-2 w-16 rounded-full bg-[#00BFFF] shadow-[0_0_15px_rgba(0,191,255,0.65)]" />

              <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#00BFFF]/40 to-[#00BFFF]/60" />
            </div>

            {/* Team Principles Heading */}
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-2xl font-bold leading-tight md:text-4xl italic">
                {teamSectionContent.principles.title}{" "}
                <span className="text-[#00BFFF]">
                  {teamSectionContent.principles.accent}
                </span>
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-300 md:text-base">
                {teamSectionContent.principles.description}
              </p>
            </div>

            {/* Four Team Principles */}
            <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
              {teamPrinciples.map(({ icon: Icon, title }, index) => (
                <motion.article
                  key={title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1,
                  }}
                  whileHover={{ y: -5 }}
                  className="group flex min-h-[110px] items-center justify-center gap-3 rounded-2xl border border-[#007DB8]/50 bg-gradient-to-br from-[#061B3A] to-[#020D20] p-4 transition-all duration-300 hover:border-[#00BFFF] hover:bg-[#08264B] hover:shadow-lg hover:shadow-[#00BFFF]/10 sm:gap-4 sm:p-5"
                >
                  <Icon
                    size={34}
                    strokeWidth={1.8}
                    className="shrink-0 text-[#00BFFF] transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  />

                  <h3 className="text-sm font-semibold text-white sm:text-base">
                    {title}
                  </h3>
                </motion.article>
              ))}
            </div>
          </motion.div>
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
