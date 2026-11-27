import { motion } from "framer-motion";
import { Activity, ArrowUpRight, BarChart3, Users, Zap } from "lucide-react";

import FloatingCard from "./FloatingCard";

export default function HeroVisual() {
  return (
    <div className="relative mx-auto h-[520px] w-full max-w-[620px]">
      {/* Ambient glow behind everything */}
      <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[100px]" />

      {/* Outer orbit */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-400/15"
      >
        <div className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-fuchsia-400 shadow-[0_0_20px_#d946ef]" />
      </motion.div>

      {/* Inner orbit */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-purple-400/20"
      >
        <div className="absolute right-3 top-1/2 h-2.5 w-2.5 rounded-full bg-violet-300 shadow-[0_0_18px_#a855f7]" />
      </motion.div>

      {/* Central energy sphere */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          boxShadow: [
            "0 0 35px rgba(139,92,246,0.25)",
            "0 0 85px rgba(139,92,246,0.5)",
            "0 0 35px rgba(139,92,246,0.25)",
          ],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-1/2 top-1/2 z-10 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-violet-300/30 bg-gradient-to-br from-violet-500 via-purple-700 to-[#170b2c]"
      >
        <div className="absolute inset-3 rounded-full border border-white/10" />
        <Zap size={42} className="text-white drop-shadow-[0_0_15px_#c084fc]" />
      </motion.div>

      {/* Revenue card */}
      <FloatingCard
        delay={0.2}
        duration={5}
        rotate={-5}
        className="left-[1%] top-[12%] z-20 w-[215px]"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">Total Revenue</span>
          <div className="rounded-lg bg-violet-500/15 p-2">
            <BarChart3 size={16} className="text-violet-300" />
          </div>
        </div>

        <h3 className="mt-3 text-2xl font-bold text-white">$84,254</h3>

        <div className="mt-2 flex items-center gap-1 text-xs text-emerald-400">
          <ArrowUpRight size={14} />
          +18.6%
          <span className="text-gray-500">this month</span>
        </div>

        <div className="mt-5 flex h-12 items-end gap-1.5">
          {[30, 48, 38, 65, 45, 78, 55, 95, 70, 100, 76, 90].map(
            (height, index) => (
              <motion.div
                key={index}
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 0.8, delay: 0.4 + index * 0.05 }}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-violet-700 to-fuchsia-400"
              />
            ),
          )}
        </div>
      </FloatingCard>

      {/* Customer card */}
      <FloatingCard
        delay={0.8}
        duration={6}
        rotate={5}
        className="right-[0%] top-[20%] z-20 w-[195px]"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">Active Users</span>
          <Users size={17} className="text-fuchsia-300" />
        </div>

        <h3 className="mt-3 text-2xl font-bold text-white">24.8K</h3>

        <div className="mt-2 flex items-center gap-1 text-xs text-emerald-400">
          <ArrowUpRight size={14} />
          +12.4%
        </div>

        <div className="mt-4 flex -space-x-2">
          {["A", "J", "M", "S", "R"].map((letter, index) => (
            <div
              key={index}
              className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#171023] bg-gradient-to-br from-violet-500 to-fuchsia-700 text-[10px] font-bold text-white"
            >
              {letter}
            </div>
          ))}
          <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#171023] bg-[#302044] text-[9px] text-white">
            +8
          </div>
        </div>
      </FloatingCard>

      {/* Growth card */}
      <FloatingCard
        delay={1.2}
        duration={5.5}
        rotate={3}
        className="bottom-[9%] left-[13%] z-20 w-[205px]"
      >
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-emerald-500/10 p-2">
            <Activity size={16} className="text-emerald-400" />
          </div>
          <span className="text-xs text-gray-400">Growth rate</span>
        </div>

        <h3 className="mt-3 text-3xl font-bold text-white">+32.8%</h3>

        <p className="mt-1 text-xs text-gray-500">Compared to last quarter</p>

        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "82%" }}
            transition={{ duration: 1.5, delay: 0.8 }}
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400"
          />
        </div>
      </FloatingCard>

      {/* Small floating notification */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 3, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[17%] right-[2%] z-30 rounded-xl border border-violet-400/20 bg-[#1a102b]/90 px-4 py-3 shadow-xl shadow-purple-950/40 backdrop-blur-xl"
      >
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
          <span className="text-xs text-gray-300">Analytics updated</span>
        </div>
      </motion.div>
    </div>
  );
}
