import { motion } from "framer-motion";
import {
  BarChart3,
  FileText,
  Layers3,
  MousePointer2,
  Settings2,
  Sparkles,
  Type,
  Eye,
  Download,
  Cloud,
} from "lucide-react";

const duration = 36;

const elements = [
  { icon: Type, label: "Heading" },
  { icon: FileText, label: "Subheading" },
  { icon: BarChart3, label: "Bar Chart" },
  { icon: Layers3, label: "Stat Card" },
];

const cursorTimes = [
  0, 0.04, 0.08, 0.12, 0.16, 0.2, 0.24, 0.28, 0.32, 0.36, 0.4, 0.44, 0.48, 0.52,
  0.56, 0.6, 0.64, 0.68, 0.72, 0.76, 0.8, 0.84, 0.88, 0.92, 1,
];

export default function ProductShowcase() {
  return (
    <section
      id="product-showcase"
      className="relative overflow-hidden bg-[#08050f] px-5 py-24 text-white sm:px-8 lg:px-12"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-violet-600/[0.07] blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-[1400px]">
        {/* Section heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/[0.07] px-4 py-2 text-xs font-medium text-violet-300"
          >
            <Sparkles size={14} />
            MEET YOUR CREATIVE WORKSPACE
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl font-semibold tracking-tight sm:text-5xl"
          >
            From blank canvas
            <span className="block bg-gradient-to-r from-violet-300 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
              to brilliant reports.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/50 sm:text-base"
          >
            Build beautiful reports by adding elements, customizing every
            detail, and exporting your work.
          </motion.p>
        </div>

        {/* Studio preview */}
        <motion.div
          initial={{ opacity: 0, y: 35, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9 }}
          className="relative mx-auto max-w-[1200px]"
        >
          {/* Outer glow */}
          <div className="absolute -inset-5 rounded-[32px] bg-gradient-to-r from-violet-600/10 via-fuchsia-500/[0.08] to-purple-600/10 blur-2xl" />

          {/* Editor window */}
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#110c1b] shadow-[0_30px_100px_rgba(0,0,0,0.5)] sm:rounded-3xl">
            {/* Topbar */}
            <div className="relative z-10 flex h-14 items-center justify-between border-b border-white/[0.07] bg-[#130d1d] px-4 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                </div>

                <div className="hidden h-5 w-px bg-white/10 sm:block" />

                <span className="hidden text-xs font-semibold text-white/70 sm:block">
                  Nexora Studio
                </span>
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <motion.span
                  animate={{
                    color: [
                      "rgba(255,255,255,0.35)",
                      "rgba(255,255,255,0.35)",
                      "#86efac",
                      "#86efac",
                    ],
                  }}
                  transition={{
                    duration,
                    times: [0, 0.68, 0.72, 1],
                    repeat: Infinity,
                  }}
                  className="flex items-center gap-1.5 text-[10px] sm:text-xs"
                >
                  <Cloud size={12} />
                  Saved
                </motion.span>

                <motion.div
                  animate={{
                    borderColor: [
                      "rgba(139,92,246,0.3)",
                      "rgba(139,92,246,0.3)",
                      "rgba(139,92,246,0.9)",
                      "rgba(139,92,246,0.9)",
                      "rgba(139,92,246,0.3)",
                    ],
                    backgroundColor: [
                      "rgba(139,92,246,0.1)",
                      "rgba(139,92,246,0.1)",
                      "rgba(139,92,246,0.25)",
                      "rgba(139,92,246,0.25)",
                      "rgba(139,92,246,0.1)",
                    ],
                  }}
                  transition={{
                    duration,
                    times: [0, 0.78, 0.82, 0.9, 0.94],
                    repeat: Infinity,
                  }}
                  className="flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-medium text-violet-300 sm:px-4 sm:text-xs"
                >
                  <Eye size={13} />
                  Preview
                </motion.div>

                <motion.div
                  animate={{
                    scale: [1, 1, 1.06, 1.06, 1],
                    boxShadow: [
                      "0 0 0px rgba(139,92,246,0)",
                      "0 0 0px rgba(139,92,246,0)",
                      "0 0 18px rgba(139,92,246,0.35)",
                      "0 0 18px rgba(139,92,246,0.35)",
                      "0 0 0px rgba(139,92,246,0)",
                    ],
                  }}
                  transition={{
                    duration,
                    times: [0, 0.86, 0.9, 0.95, 1],
                    repeat: Infinity,
                  }}
                  className="flex items-center gap-1.5 rounded-full border border-violet-400/50 bg-gradient-to-r from-violet-600/90 to-fuchsia-600/90 px-3 py-1.5 text-[10px] font-semibold text-white sm:px-4 sm:text-xs"
                >
                  <Download size={13} />
                  Export
                </motion.div>
              </div>
            </div>

            {/* Editor body */}
            <div className="grid min-h-[440px] grid-cols-[58px_1fr] sm:grid-cols-[170px_1fr_180px] lg:grid-cols-[190px_1fr_220px]">
              {/* Left panel */}
              <div className="border-r border-white/[0.07] bg-[#100b18] p-2 sm:p-4">
                <div className="mb-4 hidden items-center gap-2 sm:flex">
                  <Layers3 size={14} className="text-violet-400" />
                  <span className="text-[11px] font-semibold text-white/60">
                    Elements
                  </span>
                </div>

                <div className="space-y-2">
                  {elements.map((element, index) => (
                    <motion.div
                      key={element.label}
                      animate={
                        index === 0
                          ? {
                              borderColor: [
                                "rgba(255,255,255,0.05)",
                                "rgba(139,92,246,0.7)",
                                "rgba(139,92,246,0.7)",
                                "rgba(255,255,255,0.05)",
                              ],
                              backgroundColor: [
                                "rgba(255,255,255,0.02)",
                                "rgba(139,92,246,0.16)",
                                "rgba(139,92,246,0.16)",
                                "rgba(255,255,255,0.02)",
                              ],
                            }
                          : index === 1
                            ? {
                                borderColor: [
                                  "rgba(255,255,255,0.05)",
                                  "rgba(255,255,255,0.05)",
                                  "rgba(139,92,246,0.7)",
                                  "rgba(139,92,246,0.7)",
                                  "rgba(255,255,255,0.05)",
                                ],
                                backgroundColor: [
                                  "rgba(255,255,255,0.02)",
                                  "rgba(255,255,255,0.02)",
                                  "rgba(139,92,246,0.16)",
                                  "rgba(139,92,246,0.16)",
                                  "rgba(255,255,255,0.02)",
                                ],
                              }
                            : index === 2
                              ? {
                                  borderColor: [
                                    "rgba(255,255,255,0.05)",
                                    "rgba(255,255,255,0.05)",
                                    "rgba(139,92,246,0.7)",
                                    "rgba(139,92,246,0.7)",
                                    "rgba(255,255,255,0.05)",
                                  ],
                                  backgroundColor: [
                                    "rgba(255,255,255,0.02)",
                                    "rgba(255,255,255,0.02)",
                                    "rgba(139,92,246,0.16)",
                                    "rgba(139,92,246,0.16)",
                                    "rgba(255,255,255,0.02)",
                                  ],
                                }
                              : {}
                      }
                      transition={{
                        duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                        times:
                          index === 0
                            ? [0, 0.04, 0.08, 0.12]
                            : index === 1
                              ? [0, 0.28, 0.32, 0.36, 0.4]
                              : [0, 0.52, 0.56, 0.6, 0.64],
                      }}
                      className="flex items-center justify-center gap-2 rounded-lg border border-white/[0.05] bg-white/[0.02] px-2 py-2.5 sm:justify-start sm:px-3"
                    >
                      <element.icon
                        size={14}
                        className="shrink-0 text-violet-300/70"
                      />
                      <span className="hidden text-[10px] text-white/50 sm:block">
                        {element.label}
                      </span>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-5 hidden border-t border-white/[0.06] pt-4 sm:block">
                  <span className="text-[9px] uppercase tracking-widest text-white/25">
                    Your elements
                  </span>
                </div>
              </div>

              {/* Canvas */}
              <div className="relative flex items-center justify-center overflow-hidden bg-[#08060d] p-3 sm:p-6 lg:p-10">
                {/* Canvas grid */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.035]"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />

                {/* Report paper */}
                <div className="relative min-h-[340px] w-full max-w-[460px] overflow-hidden rounded-lg border border-white/[0.08] bg-[#171020] p-4 shadow-2xl sm:min-h-[360px] sm:p-6">
                  {/* Heading */}
                  <div className="relative inline-block">
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{
                        opacity: [0, 0, 1, 1],
                        y: [12, 12, 0, 0],
                        color: ["#ffffff", "#ffffff", "#ffffff", "#d8b4fe"],
                        fontSize: ["20px", "20px", "20px", "26px"],
                      }}
                      transition={{
                        duration,
                        times: [0, 0.04, 0.08, 0.24],
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="font-semibold tracking-tight"
                    >
                      <div className="mb-2 flex items-center gap-1.5">
                        <Sparkles size={10} className="text-violet-400" />
                        <span className="text-[8px] uppercase tracking-[0.2em] text-violet-300">
                          Performance overview
                        </span>
                      </div>
                      Business Report
                    </motion.div>

                    {/* Heading selection border */}
                    <motion.div
                      animate={{ opacity: [0, 0, 1, 1, 0] }}
                      transition={{
                        duration,
                        times: [0, 0.08, 0.12, 0.22, 0.25],
                        repeat: Infinity,
                      }}
                      className="pointer-events-none absolute -inset-2 rounded-sm border border-violet-400 shadow-[0_0_15px_rgba(139,92,246,0.2)]"
                    />

                    {/* Heading resize handle */}
                    <motion.div
                      animate={{ opacity: [0, 0, 1, 1, 0] }}
                      transition={{
                        duration,
                        times: [0, 0.08, 0.12, 0.22, 0.25],
                        repeat: Infinity,
                      }}
                      className="pointer-events-none absolute -right-2 -top-2 h-2 w-2 rounded-full border border-violet-300 bg-[#171020]"
                    />
                  </div>

                  {/* Subheading */}
                  <div className="relative mt-3 inline-block">
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{
                        opacity: [0, 0, 1, 1],
                        y: [10, 10, 0, 0],
                        color: [
                          "rgba(255,255,255,0.45)",
                          "rgba(255,255,255,0.45)",
                          "rgba(255,255,255,0.45)",
                          "#d8b4fe",
                        ],
                        fontSize: ["10px", "10px", "10px", "12px"],
                      }}
                      transition={{
                        duration,
                        times: [0, 0.28, 0.32, 0.48],
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="leading-5"
                    >
                      A clear overview of your business performance and key
                      insights.
                    </motion.p>

                    {/* Subheading selection border */}
                    <motion.div
                      animate={{ opacity: [0, 0, 1, 1, 0] }}
                      transition={{
                        duration,
                        times: [0, 0.32, 0.36, 0.46, 0.49],
                        repeat: Infinity,
                      }}
                      className="pointer-events-none absolute -inset-2 rounded-sm border border-violet-400 shadow-[0_0_12px_rgba(139,92,246,0.18)]"
                    />

                    {/* Subheading resize handle */}
                    <motion.div
                      animate={{ opacity: [0, 0, 1, 1, 0] }}
                      transition={{
                        duration,
                        times: [0, 0.32, 0.36, 0.46, 0.49],
                        repeat: Infinity,
                      }}
                      className="pointer-events-none absolute -right-2 -top-2 h-2 w-2 rounded-full border border-violet-300 bg-[#171020]"
                    />
                  </div>

                  {/* Bar chart */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{
                      opacity: [0, 0, 1, 1],
                      y: [12, 12, 0, 0],
                    }}
                    transition={{
                      duration,
                      times: [0, 0.52, 0.56, 1],
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative mt-8 rounded-lg border border-white/[0.06] bg-white/[0.02] p-4"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-semibold text-white/80">
                          Monthly Performance
                        </p>
                        <p className="mt-1 text-[8px] text-white/35">
                          Revenue overview
                        </p>
                      </div>

                      <span className="rounded-md bg-violet-500/10 px-2 py-1 text-[8px] text-violet-300">
                        2026
                      </span>
                    </div>

                    <div className="flex h-[105px] items-end gap-3 border-b border-l border-white/10 px-3">
                      {[45, 70, 55, 88, 65, 100].map((height, index) => (
                        <motion.div
                          key={index}
                          initial={{ height: "0%" }}
                          animate={{
                            height: ["0%", "0%", `${height}%`, `${height}%`],
                            backgroundColor: [
                              "#6d28d9",
                              "#6d28d9",
                              "#c084fc",
                              "#c084fc",
                            ],
                          }}
                          transition={{
                            duration,
                            times: [0, 0.54, 0.59, 1],
                            repeat: Infinity,
                            ease: "easeOut",
                          }}
                          className="relative flex-1 rounded-t-sm"
                        />
                      ))}
                    </div>

                    <div className="mt-2 flex justify-between px-2 text-[7px] text-white/30">
                      <span>Jan</span>
                      <span>Feb</span>
                      <span>Mar</span>
                      <span>Apr</span>
                      <span>May</span>
                      <span>Jun</span>
                    </div>

                    {/* Chart selection border */}
                    <motion.div
                      animate={{ opacity: [0, 0, 1, 1, 0] }}
                      transition={{
                        duration,
                        times: [0, 0.56, 0.6, 0.7, 0.73],
                        repeat: Infinity,
                      }}
                      className="pointer-events-none absolute -inset-1 rounded-lg border border-violet-400 shadow-[0_0_14px_rgba(139,92,246,0.2)]"
                    />

                    {/* Chart resize handle */}
                    <motion.div
                      animate={{ opacity: [0, 0, 1, 1, 0] }}
                      transition={{
                        duration,
                        times: [0, 0.56, 0.6, 0.7, 0.73],
                        repeat: Infinity,
                      }}
                      className="pointer-events-none absolute -right-1.5 -top-1.5 h-2.5 w-2.5 rounded-full border border-violet-300 bg-[#171020]"
                    />
                  </motion.div>
                </div>
              </div>

              {/* Right properties panel */}
              <div className="hidden border-l border-white/[0.07] bg-[#100b18] p-4 sm:block">
                <div className="mb-5 flex items-center gap-2">
                  <Settings2 size={14} className="text-violet-400" />
                  <span className="text-[11px] font-semibold text-white/60">
                    Properties
                  </span>
                </div>

                <div className="rounded-lg border border-violet-400/20 bg-violet-500/[0.04] p-3">
                  {/* Dynamic properties title */}
                  <div className="relative mb-4 flex h-4 items-center gap-2">
                    <Type size={12} className="text-violet-300" />

                    <motion.span
                      animate={{ opacity: [1, 1, 0, 0, 0] }}
                      transition={{
                        duration,
                        times: [0, 0.22, 0.25, 1, 1],
                        repeat: Infinity,
                      }}
                      className="absolute left-5 text-[9px] font-medium text-white/60"
                    >
                      Heading Properties
                    </motion.span>

                    <motion.span
                      animate={{ opacity: [0, 0, 1, 1, 0] }}
                      transition={{
                        duration,
                        times: [0, 0.25, 0.28, 0.46, 0.49],
                        repeat: Infinity,
                      }}
                      className="absolute left-5 text-[9px] font-medium text-white/60"
                    >
                      Subheading Properties
                    </motion.span>

                    <motion.span
                      animate={{ opacity: [0, 0, 1, 1, 0] }}
                      transition={{
                        duration,
                        times: [0, 0.49, 0.52, 0.7, 0.73],
                        repeat: Infinity,
                      }}
                      className="absolute left-5 text-[9px] font-medium text-white/60"
                    >
                      Chart Properties
                    </motion.span>
                  </div>

                  {/* Color property */}
                  <div>
                    <motion.span
                      animate={{
                        opacity: [1, 1, 1, 0, 0, 0, 1],
                      }}
                      transition={{
                        duration,
                        times: [0, 0.22, 0.25, 0.49, 0.52, 0.7, 0.73],
                        repeat: Infinity,
                      }}
                      className="text-[8px] text-white/35"
                    >
                      Text Color
                    </motion.span>

                    <motion.span
                      animate={{ opacity: [0, 0, 0, 1, 1, 0] }}
                      transition={{
                        duration,
                        times: [0, 0.49, 0.52, 0.55, 0.7, 0.73],
                        repeat: Infinity,
                      }}
                      className="text-[8px] text-white/35"
                    >
                      Bar Color
                    </motion.span>

                    <div className="mt-2 flex gap-2">
                      {["#ffffff", "#d8b4fe", "#d946ef", "#8b5cf6"].map(
                        (color, index) => (
                          <motion.div
                            key={color}
                            animate={
                              index === 1
                                ? {
                                    scale: [1, 1, 1.18, 1.18, 1],
                                    borderColor: [
                                      "rgba(255,255,255,0.15)",
                                      "rgba(255,255,255,0.15)",
                                      "#ffffff",
                                      "#ffffff",
                                      "rgba(255,255,255,0.15)",
                                    ],
                                  }
                                : index === 2
                                  ? {
                                      scale: [1, 1, 1, 1.18, 1.18, 1],
                                      borderColor: [
                                        "rgba(255,255,255,0.15)",
                                        "rgba(255,255,255,0.15)",
                                        "rgba(255,255,255,0.15)",
                                        "#ffffff",
                                        "#ffffff",
                                        "rgba(255,255,255,0.15)",
                                      ],
                                    }
                                  : {}
                            }
                            transition={{
                              duration,
                              times:
                                index === 1
                                  ? [0, 0.14, 0.17, 0.2, 0.24]
                                  : [0, 0.56, 0.6, 0.63, 0.7, 0.73],
                              repeat: Infinity,
                            }}
                            className="h-5 w-5 rounded-md border border-white/10"
                            style={{ backgroundColor: color }}
                          />
                        ),
                      )}
                    </div>
                  </div>

                  {/* Font size property */}
                  <div className="mt-5">
                    <span className="text-[8px] text-white/35">Font Size</span>

                    <motion.div
                      animate={{
                        borderColor: [
                          "rgba(255,255,255,0.07)",
                          "rgba(255,255,255,0.07)",
                          "rgba(139,92,246,0.9)",
                          "rgba(139,92,246,0.9)",
                          "rgba(255,255,255,0.07)",
                        ],
                      }}
                      transition={{
                        duration,
                        times: [0, 0.14, 0.17, 0.22, 0.25],
                        repeat: Infinity,
                      }}
                      className="mt-1.5 flex h-7 items-center justify-between rounded border border-white/[0.07] bg-white/[0.03] px-2 text-[9px] text-white/60"
                    >
                      <span>26 px</span>
                      <span className="text-white/30">Aa</span>
                    </motion.div>

                    <motion.div
                      animate={{
                        borderColor: [
                          "rgba(255,255,255,0.07)",
                          "rgba(255,255,255,0.07)",
                          "rgba(139,92,246,0.9)",
                          "rgba(139,92,246,0.9)",
                          "rgba(255,255,255,0.07)",
                        ],
                      }}
                      transition={{
                        duration,
                        times: [0, 0.4, 0.43, 0.46, 0.49],
                        repeat: Infinity,
                      }}
                      className="mt-1.5 flex h-7 items-center justify-between rounded border border-white/[0.07] bg-white/[0.03] px-2 text-[9px] text-white/60"
                    >
                      <span>12 px</span>
                      <span className="text-white/30">Aa</span>
                    </motion.div>
                  </div>

                  {/* Chart style property */}
                  <motion.div
                    animate={{ opacity: [0, 0, 1, 1, 0] }}
                    transition={{
                      duration,
                      times: [0, 0.49, 0.52, 0.7, 0.73],
                      repeat: Infinity,
                    }}
                    className="mt-5"
                  >
                    <span className="text-[8px] text-white/35">
                      Chart Style
                    </span>
                    <div className="mt-2 flex items-end gap-1.5">
                      {[35, 60, 45, 85].map((height, index) => (
                        <div
                          key={index}
                          style={{ height }}
                          className="w-3 rounded-t-sm bg-gradient-to-t from-violet-700 to-fuchsia-400"
                        />
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Selected element information */}
                <div className="relative mt-4 h-14 rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
                  <motion.div
                    animate={{ opacity: [1, 1, 0, 0, 0] }}
                    transition={{
                      duration,
                      times: [0, 0.22, 0.25, 1, 1],
                      repeat: Infinity,
                    }}
                    className="absolute flex items-center gap-2"
                  >
                    <Type size={13} className="text-violet-300" />
                    <span className="text-[9px] text-white/60">
                      Heading selected
                    </span>
                  </motion.div>

                  <motion.div
                    animate={{ opacity: [0, 0, 1, 1, 0] }}
                    transition={{
                      duration,
                      times: [0, 0.25, 0.28, 0.46, 0.49],
                      repeat: Infinity,
                    }}
                    className="absolute flex items-center gap-2"
                  >
                    <FileText size={13} className="text-violet-300" />
                    <span className="text-[9px] text-white/60">
                      Subheading selected
                    </span>
                  </motion.div>

                  <motion.div
                    animate={{ opacity: [0, 0, 1, 1, 0] }}
                    transition={{
                      duration,
                      times: [0, 0.49, 0.52, 0.7, 0.73],
                      repeat: Infinity,
                    }}
                    className="absolute flex items-center gap-2"
                  >
                    <BarChart3 size={13} className="text-violet-300" />
                    <span className="text-[9px] text-white/60">
                      Bar Chart selected
                    </span>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Guided cursor */}
            <motion.div
              initial={{ left: "9%", top: "30%", opacity: 0 }}
              animate={{
                left: [
                  "9%",
                  "9%",
                  "47%",
                  "47%",
                  "88%",
                  "88%",
                  "9%",
                  "9%",
                  "47%",
                  "47%",
                  "88%",
                  "88%",
                  "9%",
                  "9%",
                  "47%",
                  "47%",
                  "88%",
                  "88%",
                  "90%",
                  "90%",
                  "90%",
                  "90%",
                  "90%",
                  "90%",
                  "9%",
                ],
                top: [
                  "30%",
                  "30%",
                  "29%",
                  "29%",
                  "39%",
                  "50%",
                  "37%",
                  "37%",
                  "36%",
                  "36%",
                  "39%",
                  "50%",
                  "44%",
                  "44%",
                  "45%",
                  "45%",
                  "39%",
                  "50%",
                  "5%",
                  "5%",
                  "5%",
                  "5%",
                  "5%",
                  "5%",
                  "30%",
                ],
                opacity: [
                  0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
                  1, 1, 1, 0,
                ],
              }}
              transition={{
                duration,
                repeat: Infinity,
                ease: "easeInOut",
                times: cursorTimes,
              }}
              className="pointer-events-none absolute z-50"
            >
              <MousePointer2
                size={22}
                className="fill-violet-500 text-white drop-shadow-[0_0_8px_rgba(139,92,246,0.9)]"
              />

              {/* Click ripple */}
              <motion.span
                animate={{
                  scale: [0.4, 1.4, 0.4],
                  opacity: [0, 0.7, 0],
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -left-2 -top-2 h-8 w-8 rounded-full border border-violet-400"
              />
            </motion.div>

            {/* Bottom status bar */}
            <div className="flex h-9 items-center justify-between border-t border-white/[0.06] bg-[#130d1d] px-4 sm:px-6">
              <span className="text-[8px] text-white/25 sm:text-[10px]">
                A4 · Report canvas
              </span>

              <div className="flex items-center gap-2">
                <span className="text-[8px] text-white/25 sm:text-[10px]">
                  100%
                </span>
                <div className="h-1 w-12 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-1/2 rounded-full bg-violet-400/60" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom feature labels */}
        <div className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-5">
          {[
            "Drag & drop elements",
            "Customize every detail",
            "Preview & export",
          ].map((feature, index) => (
            <motion.div
              key={feature}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + index * 0.15 }}
              className="flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.025] px-4 py-2"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
              <span className="text-[10px] text-white/45 sm:text-xs">
                {feature}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
