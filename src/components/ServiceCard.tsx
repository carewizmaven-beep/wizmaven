
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { Service } from "../data/services";

interface ServiceCardProps {
  service: Service;
  index?: number;
  featured?: boolean;
}

export default function ServiceCard({
  service,
  index = 0,
  featured = false,
}: ServiceCardProps) {
  const Icon = service.icon;
  const isCenter = index === 1;

  const cardStyle = featured
    ? isCenter
      ? "border-[#006DFA] bg-white shadow-[0_18px_45px_rgba(0,109,250,0.12)]"
      : "border-slate-200/90 bg-white shadow-[0_12px_35px_rgba(2,6,23,0.045)]"
    : "border-slate-200/80 bg-white shadow-sm";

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
      whileHover={{ y: -7 }}
      className={`
        group relative flex h-full min-w-0 flex-col overflow-visible
        rounded-[1.65rem] border p-7 transition-all duration-500
        hover:border-[#00BFFF]
        hover:shadow-[0_22px_50px_rgba(0,109,250,0.13)]
        sm:p-8
        ${cardStyle}
        ${featured ? "pt-9 sm:pt-10" : "overflow-hidden rounded-2xl"}
      `}
    >
      {/* Soft decorative glow */}
      <div
        className={`
          pointer-events-none absolute -right-10 -top-10 h-40 w-40
          rounded-full bg-[#00BFFF]/10 blur-3xl
          transition-all duration-500
          group-hover:bg-[#00BFFF]/20
          ${featured ? "overflow-hidden rounded-[1.65rem]" : ""}
        `}
      />

      {featured && (
        <>
          {/* Connector point */}
          <div className="absolute -top-[7px] left-1/2 z-20 h-4 w-4 -translate-x-1/2 rounded-full border-[4px] border-white bg-[#00BFFF] shadow-[0_0_0_4px_rgba(0,191,255,0.15),0_0_16px_rgba(0,109,250,0.45)]" />

          {/* Subtle top accent */}
          <div
            className={`
              absolute left-1/2 top-0 h-[3px] w-24
              -translate-x-1/2 rounded-full bg-gradient-to-r
              from-[#00BFFF] to-[#006DFA]
              transition-all duration-500
              group-hover:w-36
              ${isCenter ? "w-32" : ""}
            `}
          />
        </>
      )}

      <div className="relative z-10 flex flex-1 flex-col">
        {/* Icon */}
        <div
          className={`
            mb-7 flex h-14 w-14 items-center justify-center
            rounded-2xl border border-[#DDF8FF]
            bg-[#EFFAFF] text-[#0052C2]
            transition-all duration-300
            group-hover:scale-110 group-hover:border-[#00BFFF]
            group-hover:bg-[#006DFA] group-hover:text-white
            ${isCenter && featured
              ? "border-[#00BFFF]/40 bg-[#DDF8FF]"
              : ""}
          `}
        >
          <Icon size={26} strokeWidth={1.8} />
        </div>

        {/* Category */}
        {service.category && (
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#0052C2]">
            {service.category}
          </p>
        )}

        {/* Title */}
        <h3
          className={`
            mb-3 text-xl font-bold leading-snug text-slate-950
            transition-colors duration-300
            group-hover:text-[#00439A]
            ${isCenter && featured ? "text-[#003B8F]" : ""}
          `}
        >
          {service.title}
        </h3>

        {/* Description */}
        <p className="mb-6 text-sm leading-7 text-slate-600">
          {service.description}
        </p>

        {/* Existing features */}
        {service.features?.length > 0 && (
          <ul className="mb-7 space-y-3">
            {service.features.slice(0, 3).map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-sm leading-6 text-slate-600"
              >
                {featured ? (
                  <CheckCircle2
                    size={16}
                    strokeWidth={2.2}
                    className="mt-1 shrink-0 text-[#006DFA]"
                  />
                ) : (
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00BFFF]" />
                )}

                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Existing Explore Service link */}
        <div className="mt-auto border-t border-slate-100 pt-5">
          <Link
            to={service.route}
            className="
              inline-flex items-center gap-2 text-sm font-bold
              text-slate-900 transition-all duration-300
              hover:gap-3 hover:text-[#0052C2]
            "
          >
            Explore Service
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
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
