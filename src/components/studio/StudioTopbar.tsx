import {
  ArrowLeft,
  ChevronDown,
  Cloud,
  Eye,
  Redo2,
  Undo2,
  LoaderCircle,
  Download,
  AlertCircle,
} from "lucide-react";

interface StudioTopbarProps {
  onUndo: () => void;
  onRedo: () => void;
  onPreview: () => void;
  canUndo: boolean;
  canRedo: boolean;
  saveStatus: "saving" | "saved" | "error";
  onExport: () => void;
}

export default function StudioTopbar({
  onUndo,
  onRedo,
  onPreview,
  canUndo,
  canRedo,
  onExport,
  saveStatus,
}: StudioTopbarProps) {
  const saveStatusContent = {
    saving: {
      icon: <LoaderCircle size={12} className="animate-spin" />,
      text: "Saving changes...",
      color: "text-violet-400",
    },
    saved: {
      icon: <Cloud size={12} />,
      text: "All changes saved",
      color: "text-white/35",
    },
    error: {
      icon: <AlertCircle size={12} />,
      text: "Save failed",
      color: "text-red-400",
    },
  };

  const status = saveStatusContent[saveStatus];

  return (
    <header className="flex h-[72px] shrink-0 items-center justify-between border-b border-white/[0.07] bg-[#0b0813] px-6">
      <div className="flex items-center gap-4">
        <button className="text-white/40 transition hover:text-white">
          <ArrowLeft size={19} />
        </button>

        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-semibold">Untitled Report</h1>
            <ChevronDown size={14} className="text-white/40" />
          </div>

          <p
            className={`mt-1 flex items-center gap-1 ${status.color} text-[11px]`}
          >
            {status.icon}
            {status.text}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo (Ctrl + Z)"
          className="rounded-lg p-2 text-white/40 transition hover:bg-white/[0.06] hover:text-white disabled:cursor-not-allowed disabled:opacity-20"
        >
          <Undo2 size={17} />
        </button>

        <button
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo (Ctrl + Shift + Z)"
          className="rounded-lg p-2 text-white/40 transition hover:bg-white/[0.06] hover:text-white disabled:cursor-not-allowed disabled:opacity-20"
        >
          <Redo2 size={17} />
        </button>

        <div className="mx-2 h-7 w-px bg-white/10" />

        <button
          onClick={onPreview}
          className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-white/70 transition hover:bg-white/[0.06]"
        >
          <Eye size={15} /> Preview
        </button>

        <button
          onClick={onExport}
          className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2 text-xs font-semibold shadow-lg shadow-violet-600/20 transition hover:brightness-110"
        >
          <Download size={15} /> Export
        </button>
      </div>
    </header>
  );
}
