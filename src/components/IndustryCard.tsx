
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Industry } from "../data/industries";

interface IndustryCardProps {
  industry: Industry;
  index?: number;
  featured?: boolean;
}

export default function IndustryCard({
  industry,
  index = 0,
  featured = false,
}: IndustryCardProps) {
  const Icon = industry.icon;
  const isCenter = index === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -7 }}
      className={`
        group relative flex h-full min-w-0 flex-col
        rounded-[1.75rem] border p-7 pt-9
        transition-all duration-500 sm:p-8 sm:pt-10
        ${
          featured && isCenter
            ? "border-[#00BFFF] bg-white shadow-[0_18px_45px_rgba(0,109,250,0.13)]"
            : "border-slate-200/90 bg-white shadow-[0_12px_35px_rgba(2,6,23,0.045)]"
        }
        hover:border-[#00BFFF]
        hover:shadow-[0_22px_50px_rgba(0,109,250,0.14)]
      `}
    >
      {/* Decorative glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
        <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#00BFFF]/10 blur-3xl transition-all duration-500 group-hover:bg-[#00BFFF]/20" />
        <div className="absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-[#006DFA]/[0.04] blur-3xl" />
      </div>

      {/* Top connecting point */}
      {featured && (
        <>
          <div className="absolute left-1/2 top-0 z-20 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[4px] border-white bg-[#00BFFF] shadow-[0_0_0_4px_rgba(0,191,255,0.15),0_0_18px_rgba(0,109,250,0.5)]" />

          <div
            className={`
              absolute left-1/2 top-0 h-[3px] -translate-x-1/2
              rounded-full bg-gradient-to-r from-[#00BFFF] to-[#006DFA]
              transition-all duration-500 group-hover:w-36
              ${isCenter ? "w-32" : "w-20"}
            `}
          />
        </>
      )}

      <div className="relative z-10 flex flex-1 flex-col">

        {/* Industry icon */}
        <div
          className={`
            mb-7 flex h-14 w-14 items-center justify-center
            rounded-2xl border border-[#DDF8FF]
            bg-[#EFFAFF] text-[#0052C2]
            transition-all duration-300
            group-hover:scale-110 group-hover:border-[#00BFFF]
            group-hover:bg-[#006DFA] group-hover:text-white
            ${
              featured && isCenter
                ? "border-[#00BFFF]/40 bg-[#DDF8FF]"
                : ""
            }
          `}
        >
          <Icon size={27} strokeWidth={1.7} />
        </div>

        {/* Existing industry title */}
        <h3 className="mb-3 text-xl font-bold leading-snug text-slate-950 transition-colors duration-300 group-hover:text-[#00439A]">
          {industry.title}
        </h3>

        {/* Existing industry description */}
        <p className="mb-7 text-sm leading-7 text-slate-600">
          {industry.description}
        </p>

        {/* Existing Explore Industry link */}
        <div className="mt-auto border-t border-slate-100 pt-5">
          <Link
            to={industry.route}
            className="
              inline-flex items-center gap-2
              text-sm font-bold text-slate-900
              transition-all duration-300
              hover:gap-3 hover:text-[#0052C2]
            "
          >
            Explore Industry
            <ArrowUpRight
              size={18}
              className="
                transition-transform duration-300
                group-hover:translate-x-1
                group-hover:-translate-y-1
              "
            />
          </Link>

          {featured && (
            <div className="mt-4 h-[2px] w-12 rounded-full bg-gradient-to-r from-[#006DFA] to-[#00BFFF] opacity-70 transition-all duration-300 group-hover:w-20" />
          )}
        </div>
      </div>
    </motion.article>
  );
}
