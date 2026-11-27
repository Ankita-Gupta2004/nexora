import { motion } from "framer-motion";

export default function BackgroundEffects() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#08050f]">
      {/* Ambient violet glow */}
      <motion.div
        animate={{
          scale: [1, 1.18, 1],
          opacity: [0.15, 0.28, 0.15],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-40 -top-48 h-[650px] w-[650px] rounded-full bg-violet-700 blur-[150px]"
      />

      {/* Purple glow on the right */}
      <motion.div
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.12, 0.24, 0.12],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute -right-40 top-[10%] h-[550px] w-[550px] rounded-full bg-purple-600 blur-[150px]"
      />

      {/* Magenta bottom glow */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.08, 0.18, 0.08],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute -bottom-60 left-[25%] h-[600px] w-[600px] rounded-full bg-fuchsia-700 blur-[160px]"
      />

      {/* Center spotlight */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#08050f_85%)]" />

      {/* Fine atmospheric grid */}
      <div
        className="absolute inset-0"
        style={{
          opacity: 0.18,
          backgroundImage:
            "linear-gradient(rgba(192,132,300,0.72) 1px, transparent 1px), linear-gradient(90deg, rgba(192,132,252,0.72) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.72) 28%, rgba(0,0,0,0.32) 58%, transparent 82%), radial-gradient(circle 330px at 72% 50%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.28) 68%, rgba(0,0,0,0.72) 82%, rgba(0,0,0,1) 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.72) 28%, rgba(0,0,0,0.32) 58%, transparent 82%), radial-gradient(circle 330px at 72% 50%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.28) 68%, rgba(0,0,0,0.72) 82%, rgba(0,0,0,1) 100%)",
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      />
    </div>
  );
}
