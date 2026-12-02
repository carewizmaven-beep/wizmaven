
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Cloud,
  Database,
  Headphones,
  Laptop,
  Network,
  ShieldCheck,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { Service } from "../data/services";

const iconMap: Record<string, LucideIcon> = {
  code: Code2,
  "code-2": Code2,
  laptop: Laptop,
  smartphone: Smartphone,
  cloud: Cloud,
  database: Database,
  network: Network,
  shield: ShieldCheck,
  "shield-check": ShieldCheck,
  support: Headphones,
  headphones: Headphones,
};

interface ServiceCardProps {
  service: Service;
  index?: number;
}

export default function ServiceCard({
  service,
  index = 0,
}: ServiceCardProps) {
  const Icon = iconMap[service.icon] || Code2;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -8 }}
      className="
        group relative flex h-full flex-col overflow-hidden
        rounded-2xl border border-slate-200/80
        bg-white p-7 shadow-sm
        transition-shadow duration-500
        hover:border-[#00BFFF] hover:shadow-xl hover:shadow-[#020617]/10
      "
    >
      <div
        className="
          absolute -right-12 -top-12 h-36 w-36 rounded-full
          bg-[#DDF8FF]/70 blur-3xl transition-all duration-500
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

        {service.category && (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0052C2]">
            {service.category}
          </p>
        )}

        <h3 className="mb-3 text-xl font-semibold leading-snug text-slate-950 transition-colors group-hover:text-[#00439A]">
          {service.title}
        </h3>

        <p className="mb-6 text-sm leading-7 text-slate-600">
          {service.description}
        </p>

        {service.features?.length > 0 && (
          <ul className="mb-7 space-y-2.5">
            {service.features.slice(0, 3).map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-sm text-slate-600"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EFFAFF]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto border-t border-slate-100 pt-5">
          <Link
            to={service.route}
            className="
              inline-flex items-center gap-2 text-sm font-semibold
              text-slate-900 transition-colors
              hover:text-[#0052C2]
            "
          >
            Explore Service
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
