import { motion } from "framer-motion";
import Footer from "../components/landing/Footer";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  Hash,
  Heading,
  Image,
  Layers3,
  LineChart,
  MousePointer2,
  Palette,
  PieChart,
  Redo2,
  Shapes,
  SlidersHorizontal,
  Sparkles,
  Table2,
  Type,
  Undo2,
} from "lucide-react";
import Navbar from "../components/landing/Navbar";

const elementGroups = [
  {
    category: "TEXT",
    description: "Build your content and hierarchy",
    elements: [
      { name: "Heading", detail: "Titles & headings", icon: Heading },
      { name: "Text", detail: "Paragraphs & descriptions", icon: Type },
    ],
  },
  {
    category: "DATA",
    description: "Turn information into insights",
    elements: [
      { name: "Statistic", detail: "Key metrics", icon: Hash },
      { name: "Bar Chart", detail: "Compare values", icon: BarChart3 },
      { name: "Line Chart", detail: "Visualize trends", icon: LineChart },
      { name: "Pie Chart", detail: "Show proportions", icon: PieChart },
      { name: "Table", detail: "Organize information", icon: Table2 },
    ],
  },
  {
    category: "VISUAL",
    description: "Add visual structure to reports",
    elements: [
      { name: "Image", detail: "Insert images", icon: Image },
      { name: "Shape", detail: "Create visual layouts", icon: Shapes },
    ],
  },
];

const customization = [
  {
    title: "Typography",
    description: "Customize text content, font sizes and visual hierarchy.",
    icon: Type,
  },
  {
    title: "Colors & Appearance",
    description: "Adjust colors, fills, borders, opacity and corner radius.",
    icon: Palette,
  },
  {
    title: "Dimensions & Layout",
    description:
      "Control element size, position and arrangement on the canvas.",
    icon: SlidersHorizontal,
  },
  {
    title: "Data Customization",
    description: "Edit chart values, table content and individual categories.",
    icon: BarChart3,
  },
];

const studioFeatures = [
  {
    title: "Drag & Drop",
    description: "Place elements wherever you need them on the report canvas.",
    icon: MousePointer2,
  },
  {
    title: "Resize Elements",
    description: "Adjust component dimensions to create your desired layout.",
    icon: Layers3,
  },
  {
    title: "Undo & Redo",
    description: "Move backward or forward through your editing changes.",
    icon: Undo2,
  },
  {
    title: "Live Preview",
    description: "Review your report before exporting the final document.",
    icon: Eye,
  },
  {
    title: "PDF Export",
    description: "Export your completed report as a PDF document.",
    icon: Download,
  },
  {
    title: "Flexible Editing",
    description:
      "Select any element and customize it through the Properties panel.",
    icon: SlidersHorizontal,
  },
];

const steps = [
  {
    number: "01",
    title: "Create a report",
    description: "Open the Studio and start with a fresh report canvas.",
  },
  {
    number: "02",
    title: "Add elements",
    description: "Choose headings, text, charts, tables, images and shapes.",
  },
  {
    number: "03",
    title: "Customize",
    description:
      "Select elements and personalize them using the Properties panel.",
  },
  {
    number: "04",
    title: "Preview & Export",
    description: "Review your design and export your finished report as a PDF.",
  },
];

export default function Dashboard() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0b0711] text-white">
      <Navbar />
      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-violet-700/[0.09] blur-[130px]" />
        <div className="absolute -right-40 top-[35%] h-96 w-96 rounded-full bg-fuchsia-600/[0.07] blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-12 sm:px-10 lg:px-12">
        {/* Welcome section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative mb-20 overflow-hidden rounded-[28px] border border-violet-400/[0.16] bg-gradient-to-br from-[#241437] via-[#171020] to-[#110b19] px-7 py-12 sm:px-12 sm:py-16"
        >
          <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-violet-500/[0.16] blur-[100px]" />
          <div className="pointer-events-none absolute bottom-[-150px] right-[25%] h-72 w-72 rounded-full bg-fuchsia-500/[0.10] blur-[100px]" />

          <div className="relative z-10 max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-400/[0.08] px-4 py-2 text-xs font-medium text-violet-200">
              <Sparkles size={14} />
              YOUR CREATIVE WORKSPACE
            </div>

            <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Everything you need to
              <span className="block bg-gradient-to-r from-violet-300 via-fuchsia-300 to-purple-200 bg-clip-text text-transparent">
                create better reports.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/50 sm:text-base">
              Welcome to Nexora. Explore powerful editing tools, customize every
              element and transform your ideas into beautifully structured
              reports.
            </p>

            <a
              href="/studio"
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-950/30 transition duration-300 hover:scale-[1.03] hover:shadow-violet-500/20"
            >
              <FileText size={17} />
              Open Report Studio
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          <div className="pointer-events-none absolute bottom-[-35px] right-[-15px] hidden opacity-20 lg:block">
            <Layers3 size={280} strokeWidth={0.5} />
          </div>
        </motion.section>

        {/* Section heading */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
            <Layers3 size={15} />
            YOUR TOOLKIT
          </div>

          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Everything starts with an element.
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/40">
            Build your reports using a collection of flexible elements. Add them
            to your canvas and customize them to match your vision.
          </p>
        </motion.section>

        {/* Elements Library */}
        <section className="mb-24">
          {elementGroups.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: groupIndex * 0.1, duration: 0.5 }}
              className="mb-10"
            >
              {/* Category heading */}
              <div className="mb-5 flex items-center gap-3">
                <span className="text-[10px] font-bold tracking-[0.22em] text-violet-300">
                  {group.category}
                </span>

                <div className="h-px flex-1 bg-gradient-to-r from-violet-400/20 to-transparent" />

                <span className="text-xs text-white/30">
                  {group.description}
                </span>
              </div>

              {/* Element tiles */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {group.elements.map((element, index) => {
                  const Icon = element.icon;

                  return (
                    <motion.div
                      key={element.name}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: index * 0.05,
                        duration: 0.35,
                      }}
                      className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#130d1c] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-[#1a1125]"
                    >
                      {/* Hover glow */}
                      <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-violet-500/0 blur-3xl transition-all duration-500 group-hover:bg-violet-500/20" />

                      <div className="relative z-10">
                        <div className="mb-6 flex items-center justify-between">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/15 bg-gradient-to-br from-violet-500/15 to-fuchsia-500/[0.06] text-violet-300 transition-all duration-300 group-hover:border-violet-400/30 group-hover:text-fuchsia-300">
                            <Icon size={21} strokeWidth={1.7} />
                          </div>

                          <ArrowUpRight
                            size={15}
                            className="text-white/15 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300"
                          />
                        </div>

                        <h3 className="text-sm font-semibold text-white/90">
                          {element.name}
                        </h3>

                        <p className="mt-1.5 text-xs text-white/40">
                          {element.detail}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </section>

        {/* Properties section */}
        <section className="mb-24">
          <div className="mb-9">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-fuchsia-300">
              <SlidersHorizontal size={15} />
              COMPLETE CONTROL
            </div>

            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Make every detail yours.
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/40">
              The Properties panel gives you control over the appearance,
              content and dimensions of your selected elements.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {customization.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -12 : 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45 }}
                  className="flex gap-5 rounded-2xl border border-white/[0.07] bg-[#130d1c] p-6 transition hover:border-violet-400/20"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300">
                    <Icon size={20} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/40">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Studio capabilities */}
        <section className="mb-24">
          <div className="mb-9">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
              <Sparkles size={15} />
              BUILT FOR CREATIVITY
            </div>

            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              More than just a report editor.
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/40">
              A flexible workspace with tools that make designing and refining
              reports easier.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {studioFeatures.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06, duration: 0.4 }}
                  className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6"
                >
                  <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-fuchsia-500/[0.09] text-fuchsia-300">
                    <Icon size={19} />
                  </div>

                  <h3 className="text-sm font-semibold">{feature.title}</h3>

                  <p className="mt-2 text-sm leading-6 text-white/40">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Workflow */}
        <section className="mb-24">
          <div className="mb-10">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-fuchsia-300">
              <CheckCircle2 size={15} />
              SIMPLE WORKFLOW
            </div>

            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              From blank canvas to finished report.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
                className="relative rounded-2xl border border-white/[0.07] bg-[#130d1c] p-6"
              >
                <p className="mb-6 bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-3xl font-semibold text-transparent">
                  {step.number}
                </p>

                <h3 className="text-sm font-semibold">{step.title}</h3>

                <p className="mt-2 text-sm leading-6 text-white/40">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <ArrowRight
                    size={17}
                    className="absolute right-5 top-7 hidden text-violet-400/40 lg:block"
                  />
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[28px] border border-violet-400/15 bg-gradient-to-r from-[#241435] via-[#1a1026] to-[#21102b] px-7 py-12 text-center sm:px-12"
        >
          <div className="pointer-events-none absolute left-1/2 top-[-140px] h-72 w-72 -translate-x-1/2 rounded-full bg-violet-500/20 blur-[100px]" />

          <div className="relative z-10">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-300">
              <Sparkles size={23} />
            </div>

            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Ready to create something remarkable?
            </h2>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-white/45">
              Bring your ideas together and start building reports that look as
              good as the insights they contain.
            </p>

            <a
              href="/studio"
              className="group mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#170e22] transition duration-300 hover:scale-[1.04]"
            >
              Start Creating
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </motion.section>

        {/* Footer */}
      </div>
      <Footer />
    </main>
  );
}
