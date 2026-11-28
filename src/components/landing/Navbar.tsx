import { motion } from "framer-motion";
import { Layers3, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="fixed left-1/2 top-5 z-50 w-[calc(100%-32px)] max-w-fit -translate-x-1/2"
    >
      <div className="flex items-center gap-5 rounded-full border border-white/[0.10] bg-[#171020]/85 px-4 py-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:gap-7 sm:px-5">
        {/* Logo */}

        {/* Navigation links */}
        <div className="flex items-center gap-4 sm:gap-6">
          <a
            href="/"
            className="text-xs font-medium text-white/55 transition-colors hover:text-white"
          >
            Home
          </a>
          <a
            href="/dashboard"
            className="text-xs font-medium text-white/55 transition-colors hover:text-white"
          >
            Dashboard
          </a>

          <a
            href="/studio"
            className="text-xs font-medium text-white/55 transition-colors hover:text-white"
          >
            Studio
          </a>
        </div>

        {/* Get Started */}
        <a
          href="/studio"
          className="group flex shrink-0 items-center gap-1.5 rounded-full bg-white/[0.09] px-3 py-2 text-xs font-medium text-white transition-all duration-300 hover:bg-violet-500/20 hover:text-violet-200"
        >
          Get Started
          <ArrowUpRight
            size={13}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </div>
    </motion.nav>
  );
}
