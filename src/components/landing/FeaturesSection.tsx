import { motion } from "framer-motion";
import {
  MousePointer2,
  Palette,
  BarChart3,
  Table2,
  ImagePlus,
  FileDown,
  Sparkles,
  ArrowUpRight,
  Check,
  Save,
} from "lucide-react";

const features = [
  {
    number: "01",
    title: "Drag. Drop. Design.",
    description:
      "Build reports your way. Add elements to your canvas, position them freely, and resize them with precision.",
    icon: MousePointer2,
    tag: "VISUAL BUILDER",
    className: "md:col-span-2",
    preview: "builder",
  },
  {
    number: "02",
    title: "Make it yours.",
    description:
      "Fine-tune colors, typography, sizes, and styles with instant visual feedback.",
    icon: Palette,
    tag: "LIVE CUSTOMIZATION",
    className: "md:col-span-1",
    preview: "customize",
  },
  {
    number: "03",
    title: "Data that speaks.",
    description:
      "Turn numbers into clear stories with customizable bar, line, and pie charts.",
    icon: BarChart3,
    tag: "CHARTS & VISUALS",
    className: "md:col-span-1",
    preview: "charts",
  },
  {
    number: "04",
    title: "Tables without limits.",
    description:
      "Edit cells, add rows and columns, and adjust column widths to organize your data.",
    icon: Table2,
    tag: "FLEXIBLE TABLES",
    className: "md:col-span-2",
    preview: "table",
  },
  {
    number: "05",
    title: "Bring your visuals.",
    description:
      "Add your own images to make reports more expressive and meaningful.",
    icon: ImagePlus,
    tag: "IMAGE INTEGRATION",
    className: "md:col-span-1",
    preview: "image",
  },
  {
    number: "06",
    title: "Ready when you are.",
    description: "Preview your work and export your finished report as a PDF.",
    icon: FileDown,
    tag: "PREVIEW & EXPORT",
    className: "md:col-span-1",
    preview: "export",
  },
  {
    number: "07",
    title: "Your work, always saved.",
    description:
      "Focus on creating. Your report changes are automatically saved in your browser as you work.",
    icon: Save,
    tag: "AUTOMATIC SAVING",
    className: "md:col-span-1",
    preview: "autosave",
  },
];

function FeaturePreview({ type }: { type: string }) {
  if (type === "builder") {
    return (
      <div className="relative mt-8 flex h-36 items-center justify-center overflow-hidden rounded-xl border border-white/[0.07] bg-[#100b19] p-4">
        <div className="flex w-full max-w-[360px] items-center gap-3">
          <div className="flex w-20 shrink-0 flex-col gap-2 rounded-lg border border-white/[0.07] bg-white/[0.025] p-2">
            <div className="mb-1 h-1.5 w-10 rounded-full bg-white/20" />
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="flex items-center gap-1.5 rounded-md bg-white/[0.04] p-1.5"
              >
                <div className="h-3 w-3 rounded bg-violet-400/30" />
                <div className="h-1 w-7 rounded-full bg-white/15" />
              </div>
            ))}
          </div>

          <div className="relative flex-1 rounded-lg border border-violet-400/30 bg-[#1b1326] p-3 shadow-[0_0_30px_rgba(139,92,246,0.12)]">
            <div className="mb-3 h-2 w-24 rounded-full bg-white/70" />
            <div className="mb-2 h-1.5 w-32 rounded-full bg-white/20" />
            <div className="flex h-12 items-end gap-2 rounded-md border border-dashed border-violet-400/40 p-2">
              {[45, 75, 55, 90, 65].map((height, index) => (
                <motion.div
                  key={index}
                  animate={{ height: [`${height - 12}%`, `${height}%`] }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    repeatType: "reverse",
                    delay: index * 0.12,
                  }}
                  className="flex-1 rounded-t-sm bg-gradient-to-t from-violet-700 to-fuchsia-400"
                />
              ))}
            </div>
            <div className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-md border border-violet-300/40 bg-violet-500 text-white shadow-lg shadow-violet-500/30">
              <MousePointer2 size={12} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "customize") {
    return (
      <div className="mt-8 flex h-36 items-center justify-center rounded-xl border border-white/[0.07] bg-[#100b19] p-4">
        <div className="w-full max-w-[210px] rounded-lg border border-white/[0.08] bg-[#1b1326] p-3">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[10px] font-medium text-white/70">
              Text appearance
            </span>
            <Palette size={13} className="text-violet-300" />
          </div>
          <div className="mb-3 h-2 w-20 rounded-full bg-white/70" />
          <div className="flex items-center gap-2">
            {["#A78BFA", "#D946EF", "#818CF8", "#F0ABFC", "#FFFFFF"].map(
              (color, index) => (
                <motion.div
                  key={color}
                  animate={{
                    scale: index === 1 ? [1, 1.15, 1] : 1,
                  }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                  className={`h-6 w-6 rounded-full ${
                    index === 1
                      ? "ring-2 ring-fuchsia-300 ring-offset-2 ring-offset-[#1b1326]"
                      : ""
                  }`}
                  style={{ backgroundColor: color }}
                />
              ),
            )}
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
            <motion.div
              animate={{ width: ["40%", "75%", "40%"] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400"
            />
          </div>
        </div>
      </div>
    );
  }

  if (type === "charts") {
    return (
      <div className="mt-8 flex h-36 items-end justify-center gap-3 rounded-xl border border-white/[0.07] bg-[#100b19] px-6 pb-5 pt-4">
        {[38, 65, 48, 88, 60, 95, 72].map((height, index) => (
          <motion.div
            key={index}
            initial={{ height: `${height - 15}%` }}
            animate={{ height: [`${height - 15}%`, `${height}%`] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              repeatType: "reverse",
              delay: index * 0.1,
            }}
            className="w-5 rounded-t-md bg-gradient-to-t from-violet-700 to-fuchsia-400"
          />
        ))}
      </div>
    );
  }

  if (type === "table") {
    return (
      <div className="mt-8 rounded-xl border border-white/[0.07] bg-[#100b19] p-3">
        <div className="overflow-hidden rounded-lg border border-white/[0.07]">
          {["", "", "", ""].map((_, row) => (
            <div
              key={row}
              className="grid grid-cols-3 border-b border-white/[0.06] last:border-0"
            >
              {[0, 1, 2].map((col) => (
                <div
                  key={col}
                  className={`border-r border-white/[0.06] p-2 last:border-0 ${
                    row === 0 ? "bg-violet-500/[0.12]" : ""
                  }`}
                >
                  <div
                    className={`h-1.5 rounded-full ${
                      row === 0 ? "w-12 bg-violet-300/60" : "w-10 bg-white/15"
                    }`}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center gap-1.5 text-[9px] text-violet-300/70">
          <Sparkles size={10} />
          Fully editable cells and columns
        </div>
      </div>
    );
  }

  if (type === "image") {
    return (
      <div className="relative mt-8 flex h-36 items-center justify-center overflow-hidden rounded-xl border border-white/[0.07] bg-[#100b19]">
        <div className="relative flex h-24 w-40 items-center justify-center overflow-hidden rounded-lg border border-violet-400/20 bg-gradient-to-br from-violet-500/20 via-fuchsia-500/10 to-[#171020]">
          <div className="absolute -right-5 -top-5 h-20 w-20 rounded-full bg-fuchsia-500/20 blur-2xl" />
          <div className="absolute -bottom-8 -left-3 h-20 w-20 rounded-full bg-violet-500/30 blur-2xl" />
          <motion.div
            animate={{ scale: [1, 1.08, 1], rotate: [0, 4, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <ImagePlus size={28} className="text-violet-200" />
          </motion.div>
        </div>
        <div className="absolute bottom-3 right-4 rounded-full border border-white/10 bg-white/[0.05] px-2 py-1 text-[9px] text-white/50">
          image.png
        </div>
      </div>
    );
  }

  if (type === "autosave") {
    return (
      <div className="mt-8 flex h-36 items-center justify-center rounded-xl border border-white/[0.07] bg-[#100b19] p-4">
        <div className="w-full max-w-[220px] rounded-xl border border-white/[0.08] bg-[#1b1326] p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-500/10 text-violet-300">
                <Save size={15} />
              </div>
              <div>
                <p className="text-[11px] font-medium text-white/80">
                  Your report
                </p>
                <p className="text-[9px] text-white/35">Nexora Studio</p>
              </div>
            </div>

            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex items-center gap-1.5 text-[9px] text-emerald-300"
            >
              <Check size={11} />
              Saved
            </motion.div>
          </div>

          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
            <motion.div
              animate={{ width: ["35%", "85%", "60%"] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400"
            />
          </div>

          <p className="mt-2 text-[9px] text-white/35">
            Changes saved automatically
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8 flex h-36 items-center justify-center gap-3 rounded-xl border border-white/[0.07] bg-[#100b19]">
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/10 text-violet-300 shadow-[0_0_25px_rgba(139,92,246,0.15)]"
      >
        <FileDown size={24} />
      </motion.div>
      <div className="space-y-2">
        <div className="h-2 w-24 rounded-full bg-white/60" />
        <div className="h-1.5 w-16 rounded-full bg-white/20" />
        <div className="flex items-center gap-1 text-[9px] text-emerald-300">
          <Check size={10} />
          Ready to export
        </div>
      </div>
    </div>
  );
}

export default function FeaturesSection() {
  return (
    <section className="relative overflow-hidden bg-[#09060f] px-5 py-24 sm:px-8 lg:px-12">
      {/* Ambient background */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-600/[0.09] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-fuchsia-600/[0.07] blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/[0.08] px-4 py-2 text-[10px] font-semibold tracking-[0.2em] text-violet-300">
            <Sparkles size={13} />
            BUILT FOR BETTER REPORTS
          </div>

          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Everything you need to create{" "}
            <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-violet-400 bg-clip-text text-transparent">
              better reports.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-white/45 sm:text-base">
            From your first element to the final export, Nexora gives you the
            tools to turn information into something worth sharing.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div id="features" className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {" "}
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.08,
                }}
                whileHover={{ y: -5 }}
                className={`group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#171020] to-[#0e0a16] p-5 transition-colors duration-300 hover:border-violet-400/30 sm:p-6 ${feature.className}`}
              >
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-500/[0.06] blur-3xl transition-all duration-500 group-hover:bg-violet-500/[0.13]" />

                <div className="relative flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300 transition-all duration-300 group-hover:border-violet-400/40 group-hover:bg-violet-500/20">
                    <Icon size={19} />
                  </div>

                  <span className="text-[10px] font-medium tracking-widest text-white/20">
                    {feature.number}
                  </span>
                </div>

                <div className="relative mt-5">
                  <span className="text-[9px] font-semibold tracking-[0.18em] text-violet-300/60">
                    {feature.tag}
                  </span>

                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">
                    {feature.title}
                  </h3>

                  <p className="mt-2 max-w-md text-xs leading-6 text-white/45 sm:text-sm">
                    {feature.description}
                  </p>
                </div>

                <FeaturePreview type={feature.preview} />

                <ArrowUpRight
                  size={16}
                  className="absolute bottom-6 right-6 text-white/20 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
