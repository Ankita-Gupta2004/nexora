import {
  LayoutDashboard,
  FileText,
  Layers3,
  ChartNoAxesCombined,
  Settings,
  Sparkles,
  ChevronLeft,
} from "lucide-react";

const navigation = [
  { icon: LayoutDashboard, label: "Overview" },
  { icon: FileText, label: "My Reports" },
  { icon: Layers3, label: "Templates" },
  { icon: ChartNoAxesCombined, label: "Analytics" },
];

export default function StudioSidebar() {
  return (
    <aside className="flex w-[76px] shrink-0 flex-col items-center border-r border-white/[0.07] bg-[#0b0813] py-5">
      <div className="mb-10 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 shadow-lg shadow-violet-500/20">
        <Sparkles size={21} />
      </div>

      <nav className="flex flex-1 flex-col gap-3">
        {navigation.map(({ icon: Icon, label }, index) => (
          <button
            key={label}
            title={label}
            className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
              index === 1
                ? "bg-violet-500/15 text-violet-300"
                : "text-white/40 hover:bg-white/[0.06] hover:text-white"
            }`}
          >
            <Icon size={19} />
          </button>
        ))}
      </nav>

      <div className="flex flex-col gap-3">
        <button
          title="Settings"
          className="flex h-11 w-11 items-center justify-center rounded-xl text-white/40 hover:bg-white/[0.06] hover:text-white"
        >
          <Settings size={19} />
        </button>
        <button
          title="Collapse sidebar"
          className="flex h-11 w-11 items-center justify-center rounded-xl text-white/40 hover:bg-white/[0.06] hover:text-white"
        >
          <ChevronLeft size={19} />
        </button>
      </div>
    </aside>
  );
}
