
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  GraduationCap,
  HeartPulse,
  Landmark,
  ShoppingCart,
  Factory,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { Industry } from "../data/industries"

const iconMap: Record<string, LucideIcon> = {
  healthcare: HeartPulse,
  education: GraduationCap,
  banking: Landmark,
  finance: Landmark,
  retail: ShoppingCart,
  manufacturing: Factory,
  enterprise: Building2,
  building: Building2,
};

interface IndustryCardProps {
  industry: Industry;
  index?: number;
}

export default function IndustryCard({
  industry,
  index = 0,
}: IndustryCardProps) {
  const normalizedIcon = industry.icon.toLowerCase();
  const Icon = iconMap[normalizedIcon] || Building2;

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
      whileHover={{ y: -8 }}
      className="
        group relative flex h-full flex-col overflow-hidden
        rounded-2xl border border-slate-200
        bg-white p-7 shadow-sm
        transition-all duration-500
        hover:border-[#00BFFF] hover:shadow-xl hover:shadow-[#020617]/10
      "
    >
      <div
        className="
          absolute -right-14 -top-14 h-40 w-40
          rounded-full bg-[#DDF8FF]/60 blur-3xl
          transition-colors duration-500
          group-hover:bg-[#A9EFFF]/80
        "
      />

      <div className="relative z-10 flex flex-1 flex-col">
        <div
          className="
            mb-7 flex h-14 w-14 items-center justify-center
            rounded-xl border border-[#DDF8FF] bg-[#EFFAFF]
            text-[#0052C2] transition-all duration-300
            group-hover:scale-105 group-hover:bg-[#00BFFF]
            group-hover:text-slate-950
          "
        >
          <Icon size={27} strokeWidth={1.7} />
        </div>

        

        <h3 className="mb-3 text-xl font-semibold leading-snug text-slate-950">
          {industry.title}
        </h3>

        <p className="mb-7 text-sm leading-7 text-slate-600">
          {industry.description}
        </p>

        <div className="mt-auto border-t border-slate-100 pt-5">
          <Link
            to={industry.route}
            className="
              inline-flex items-center gap-2
              text-sm font-semibold text-slate-900
              transition-colors hover:text-[#0052C2]
            "
          >
            Explore Industry
            <ArrowUpRight
              size={17}
              className="
                transition-transform duration-300
                group-hover:translate-x-1
                group-hover:-translate-y-1
              "
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
