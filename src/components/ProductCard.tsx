
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Monitor } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "../data/products";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({
  product,
  index = 0,
}: ProductCardProps) {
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
      className="
        group flex h-full flex-col overflow-hidden
        rounded-2xl border border-slate-200
        bg-white shadow-sm transition-shadow duration-500
        hover:border-[#00BFFF] hover:shadow-xl hover:shadow-[#020617]/10
      "
    >
      <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-slate-100">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="
              h-full w-full object-cover
              transition-transform duration-700
              group-hover:scale-105
            "
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 via-[#EFFAFF] to-slate-200">
            {product.category === "software" ? (
              <Code2
                size={64}
                strokeWidth={1}
                className="text-[#0052C2]/50 transition-transform duration-500 group-hover:scale-110"
              />
            ) : (
              <Monitor
                size={64}
                strokeWidth={1}
                className="text-[#0052C2]/50 transition-transform duration-500 group-hover:scale-110"
              />
            )}
          </div>
        )}

        {product.featured && (
          <span className="absolute left-4 top-4 rounded-full bg-[#00BFFF] px-4 py-1.5 text-xs font-semibold text-slate-950">
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0052C2]">
          {product.category === "software" ? "Software Product" : "Hardware Product"}
        </p>

        <h3 className="mb-3 text-xl font-semibold text-slate-950">
          {product.name}
        </h3>

        <p className="mb-6 text-sm leading-7 text-slate-600">
          {product.shortDescription}
        </p>

        <div className="mt-auto border-t border-slate-100 pt-5">
          <Link
            to={product.route}
            className="
              inline-flex items-center gap-2
              text-sm font-semibold text-slate-900
              transition-colors hover:text-[#0052C2]
            "
          >
            View Details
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
