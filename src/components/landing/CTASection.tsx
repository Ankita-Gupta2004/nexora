import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  FileText,
  BarChart3,
  Palette,
} from "lucide-react";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-[#09060f] px-5 pt-28 pb-20 sm:px-8 lg:pt-36 lg:pb-24">
      {/* Subtle ambient background */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/[0.045] blur-[110px]" />

      {/* Floating icons */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[12%] top-[24%] hidden h-11 w-11 items-center justify-center rounded-xl border border-violet-300/15 bg-violet-400/[0.04] text-violet-300/60 sm:flex"
      >
        <FileText size={19} />
      </motion.div>

      <motion.div
        animate={{ y: [0, 9, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[13%] top-[28%] hidden h-11 w-11 items-center justify-center rounded-xl border border-fuchsia-300/15 bg-fuchsia-400/[0.04] text-fuchsia-300/60 sm:flex"
      >
        <BarChart3 size={19} />
      </motion.div>

      <motion.div
        animate={{ y: [0, -7, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[23%] left-[21%] hidden h-10 w-10 items-center justify-center rounded-xl border border-violet-300/15 bg-violet-400/[0.04] text-violet-300/50 sm:flex"
      >
        <Palette size={17} />
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[25%] right-[21%] hidden h-9 w-9 items-center justify-center rounded-full border border-fuchsia-300/15 bg-fuchsia-400/[0.04] text-fuchsia-300/50 sm:flex"
      >
        <Sparkles size={15} />
      </motion.div>

      {/* CTA content */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8 }}
        className="relative mx-auto max-w-3xl text-center"
      >
        <div className="mb-8 inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.25em] text-violet-300/80">
          <Sparkles size={13} />
          YOUR NEXT REPORT STARTS HERE
        </div>

        <h2 className="text-4xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
          Your ideas deserve
          <span className="mt-2 block bg-gradient-to-r from-violet-300 via-fuchsia-300 to-violet-400 bg-clip-text text-transparent">
            better reports.
          </span>
        </h2>

        <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/45 sm:text-base">
          Bring your data, ideas, and creativity together. Design beautiful
          reports, customize every detail, and make your work stand out with
          Nexora.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => (window.location.href = "/studio")}
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_4px_20px_rgba(139,92,246,0.15)] transition-shadow duration-300 hover:shadow-[0_4px_26px_rgba(168,85,247,0.28)]"
          >
            Start Creating
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </motion.button>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() =>
              document
                .getElementById("features")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-7 py-3.5 text-sm font-medium text-white/60 transition-all duration-300 hover:border-violet-400/30 hover:text-violet-200"
          >
            Explore Features
            <ArrowRight size={15} />
          </motion.button>
        </div>

        <p className="mt-8 text-[11px] tracking-wide text-white/25">
          Create freely. Customize everything. Share with confidence.
        </p>
      </motion.div>

      {/* Bottom gradient divider */}
      <div className="relative mx-auto mt-24 h-px max-w-6xl bg-gradient-to-r from-transparent via-violet-400/30 to-transparent" />
    </section>
  );
}
