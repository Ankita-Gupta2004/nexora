import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Play,
  Sparkles,
  Zap,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import BackgroundEffects from "./BackgroundEffects";
import HeroVisual from "./HeroVisual";

export default function HeroSection() {
  const navigate = useNavigate();
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#08050f] text-white">
      <BackgroundEffects />

      {/* Main hero content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1600px] items-center px-5 py-20 sm:px-7 lg:px-10 xl:px-12">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          {/* LEFT CONTENT */}
          <div className="relative z-30 max-w-[600px]">
            {/* Announcement */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/[0.08] px-4 py-2"
            >
              <Sparkles size={14} className="text-violet-300" />

              <span className="text-xs font-medium tracking-wide text-violet-200">
                INTRODUCING THE NEXT ERA OF ANALYTICS
              </span>

              <ArrowRight size={13} className="text-violet-300" />
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="text-4xl font-semibold leading-[1.12] tracking-[-1.5px] sm:text-5xl lg:text-6xl"
            >
              Powerful analytics,
              <span className="mt-2 block bg-gradient-to-r from-violet-300 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                beautifully
              </span>
              <span className="block text-white">simplified.</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="mt-6 max-w-lg text-sm leading-7 text-white/60 sm:text-base"
            >
              Transform complex data into extraordinary clarity. Discover
              insights, understand your growth and make smarter decisions - all
              from one intelligent platform.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-9 flex flex-wrap items-center gap-5"
            >
              {/* Primary CTA */}
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={() => navigate("/studio")}
                className="group relative flex items-center gap-3 overflow-hidden rounded-full border border-violet-300/30 bg-gradient-to-r from-violet-600 via-purple-500 to-fuchsia-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(139,92,246,0.25)] transition-shadow duration-500 hover:shadow-[0_0_40px_rgba(168,85,247,0.55)]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                <span className="relative">Explore Nexora</span>

                <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white/20 transition-all duration-300 group-hover:rotate-[-45deg] group-hover:bg-white/30">
                  <ArrowRight size={16} />
                </span>
              </motion.button>

              {/* Secondary CTA */}
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={() =>
                  document.getElementById("product-showcase")?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  })
                }
                className="group relative flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-white/85 backdrop-blur-xl transition-all duration-300 hover:border-violet-400/60 hover:bg-violet-500/10 hover:text-white"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-500/15 text-violet-300 transition-all duration-300 group-hover:bg-violet-500 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(139,92,246,0.6)]">
                  <Play size={12} fill="currentColor" />
                </span>

                <span>Discover the experience</span>
              </motion.button>
            </motion.div>

            {/* Product highlights */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.8 }}
              className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-5 lg:flex-nowrap"
            >
              {/* Live status */}
              <div className="flex shrink-0 items-center gap-3">
                <span className="relative flex h-3 w-3 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-60" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.9)]" />
                </span>

                <div className="whitespace-nowrap">
                  <p className="text-sm font-semibold text-white">
                    Intelligence in motion
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Your data. A clearer perspective.
                  </p>
                </div>
              </div>

              <div className="hidden h-10 w-px shrink-0 bg-white/10 lg:block" />

              {/* Feature highlights */}
              <div className="flex w-full flex-wrap items-center gap-x-5 gap-y-3 sm:w-auto sm:flex-nowrap">
                <div className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs text-gray-400">
                  <Activity size={15} className="shrink-0 text-violet-400" />
                  Real-time insights
                </div>

                <div className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs text-gray-400">
                  <Zap size={15} className="shrink-0 text-purple-400" />
                  Smart analytics
                </div>

                <div className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs text-gray-400">
                  <BarChart3 size={15} className="shrink-0 text-fuchsia-400" />
                  Visual intelligence
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT ANIMATED VISUAL */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="relative"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>

      {/* Bottom decorative line */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
    </section>
  );
}
