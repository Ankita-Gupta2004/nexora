import {
  Heading,
  AlignLeft,
  BarChart3,
  ChartPie,
  Activity,
  Image,
  Table2,
  Square,
  Hash,
} from "lucide-react";
import type { ElementType } from "./reportTypes";

interface ElementsPanelProps {
  onAddElement: (type: ElementType) => void;
}

const elements: {
  icon: typeof Heading;
  label: string;
  description: string;
  type: ElementType;
}[] = [
  {
    icon: Heading,
    label: "Heading",
    description: "Add a title",
    type: "heading",
  },
  {
    icon: AlignLeft,
    label: "Text",
    description: "Paragraph or body",
    type: "text",
  },
  {
    icon: Hash,
    label: "Statistic",
    description: "Highlight a metric",
    type: "statistic",
  },
  {
    icon: BarChart3,
    label: "Bar Chart",
    description: "Compare values",
    type: "bar-chart",
  },
  {
    icon: Activity,
    label: "Line Chart",
    description: "Show trends",
    type: "line-chart",
  },
  {
    icon: ChartPie,
    label: "Pie Chart",
    description: "Show distribution",
    type: "pie-chart",
  },
  { icon: Table2, label: "Table", description: "Organize data", type: "table" },
  { icon: Image, label: "Image", description: "Add visuals", type: "image" },
  {
    icon: Square,
    label: "Shape",
    description: "Add a divider or shape",
    type: "shape",
  },
];

export default function ElementsPanel({ onAddElement }: ElementsPanelProps) {
  return (
    <aside className="studio-scrollbar w-[245px] shrink-0 overflow-y-auto border-r border-white/[0.07] bg-[#0d0a16] p-5">
      <div className="mb-6">
        <h2 className="text-sm font-semibold">Elements</h2>
        <p className="mt-1 text-xs text-white/35">Build your report</p>
      </div>

      <div className="mb-5 flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2">
        <span className="text-xs text-white/35">
          Click an element to add it
        </span>
      </div>

      <div className="mb-3 text-[10px] font-semibold uppercase tracking-[1.5px] text-white/30">
        Content blocks
      </div>

      <div className="space-y-1.5">
        {elements.map(({ icon: Icon, label, description, type }) => (
          <button
            key={label}
            onClick={() => onAddElement(type)}
            className="group flex w-full items-center gap-3 rounded-xl border border-transparent p-3 text-left transition hover:border-violet-400/20 hover:bg-violet-500/[0.08]"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.05] text-violet-300 transition group-hover:bg-violet-500/15">
              <Icon size={17} />
            </div>

            <div>
              <p className="text-xs font-medium text-white/85">{label}</p>
              <p className="mt-1 text-[10px] text-white/35">{description}</p>
            </div>
          </button>
        ))}
      </div>
    </aside>
  );
}
