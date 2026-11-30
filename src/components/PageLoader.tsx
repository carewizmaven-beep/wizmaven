
import { AnimatePresence, motion } from "framer-motion";

interface PageLoaderProps {
  isLoading?: boolean;
}

export default function PageLoader({
  isLoading = true,
}: PageLoaderProps) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="
            fixed inset-0 z-[9999]
            flex flex-col items-center justify-center
            overflow-hidden bg-slate-950
          "
        >
          {/* Background glow */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[100px]" />
          </div>

          <div className="relative z-10 flex flex-col items-center">
            {/* Animated logo mark */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7, rotate: -15 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="
                mb-7 flex h-16 w-16 items-center
                justify-center rounded-2xl
                border border-cyan-400/30
                bg-cyan-400/10 text-3xl
                font-bold text-cyan-300
                shadow-[0_0_50px_rgba(34,211,238,0.12)]
              "
            >
              Y
            </motion.div>

            {/* Brand name */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="
                text-3xl font-bold tracking-[0.28em]
                text-white sm:text-4xl
              "
            >
              WIZMAVEN
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="
                mt-3 text-xs font-medium uppercase
                tracking-[0.25em] text-slate-400
              "
            >
              Technology in Motion
            </motion.p>

            {/* Loading line */}
            <div className="mt-12 h-[2px] w-48 overflow-hidden rounded-full bg-slate-800">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  duration: 1.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-full w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
              />
            </div>

            <motion.span
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="
                mt-5 text-[10px] font-medium
                uppercase tracking-[0.3em] text-slate-500
              "
            >
              Preparing Experience
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
