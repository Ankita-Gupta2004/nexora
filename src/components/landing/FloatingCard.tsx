import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface FloatingCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  rotate?: number;
}

export default function FloatingCard({
  children,
  className = "",
  delay = 0,
  duration = 5,
  rotate = 0,
}: FloatingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{
        opacity: 1,
        y: [0, -12, 0],
        rotate: [rotate, rotate + 2, rotate],
      }}
      transition={{
        opacity: { duration: 0.8, delay },
        y: {
          duration,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        },
        rotate: {
          duration: duration + 1,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        },
      }}
      whileHover={{
        scale: 1.04,
        rotateX: 4,
        rotateY: -4,
        transition: { duration: 0.3 },
      }}
      style={{ transformPerspective: 1000 }}
      className={`absolute rounded-2xl border border-violet-300/15 bg-[#171023]/80 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl ${className}`}
    >
      {children}
    </motion.div>
  );
}
