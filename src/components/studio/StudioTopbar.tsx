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
import { useNavigate } from "react-router-dom";

import { useState } from "react";

interface StudioTopbarProps {
  onUndo: () => void;
  onRedo: () => void;
  onPreview: () => void;
  canUndo: boolean;
  canRedo: boolean;
  saveStatus: "saving" | "saved" | "error";
  onExport: () => void;
  reportTitle: string;
  onReportTitleChange: (title: string) => void;
}

export default function StudioTopbar({
  onUndo,
  onRedo,
  onPreview,
  canUndo,
  canRedo,
  onExport,
  saveStatus,
  reportTitle,
  onReportTitleChange,
}: StudioTopbarProps) {
  const navigate = useNavigate();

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

  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [draftTitle, setDraftTitle] = useState(reportTitle);

  const saveTitle = () => {
    const trimmedTitle = draftTitle.trim();

    if (trimmedTitle) {
      onReportTitleChange(trimmedTitle);
    } else {
      setDraftTitle(reportTitle);
    }

    setIsEditingTitle(false);
  };

  return (
    <header className="flex h-[72px] shrink-0 items-center justify-between border-b border-white/[0.07] bg-[#0b0813] px-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/")}
          title="Back to Homepage"
          className="text-white/40 transition hover:text-white"
        >
          <ArrowLeft size={19} />
        </button>

        <div>
          <div className="flex items-center gap-2">
            {isEditingTitle ? (
              <input
                autoFocus
                value={draftTitle}
                onChange={(event) => setDraftTitle(event.target.value)}
                onBlur={saveTitle}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    saveTitle();
                  }

                  if (event.key === "Escape") {
                    setDraftTitle(reportTitle);
                    setIsEditingTitle(false);
                  }
                }}
                className="w-48 border-b border-violet-400 bg-transparent text-sm font-semibold text-white outline-none"
              />
            ) : (
              <button
                onClick={() => {
                  setDraftTitle(reportTitle);
                  setIsEditingTitle(true);
                }}
                className="flex max-w-64 items-center gap-2 text-sm font-semibold text-white transition hover:text-violet-300"
                title="Click to rename report"
              >
                <span className="truncate">{reportTitle}</span>
                <ChevronDown size={14} className="shrink-0 text-white/40" />
              </button>
            )}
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
          className="group flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/[0.04] px-4 py-2 text-xs font-medium text-violet-200/80 transition-all duration-300 hover:border-violet-400/70 hover:bg-violet-500/[0.12] hover:text-white hover:shadow-[0_0_18px_rgba(139,92,246,0.15)]"
        >
          <Eye
            size={15}
            className="text-violet-300 transition-transform duration-300 group-hover:scale-110"
          />
          Preview
        </button>

        <button
          onClick={onExport}
          className="group flex items-center gap-2 rounded-full border border-violet-400/60 bg-gradient-to-r from-violet-600/90 to-fuchsia-600/90 px-5 py-2 text-xs font-semibold text-white shadow-[0_0_16px_rgba(139,92,246,0.18)] transition-all duration-300 hover:border-fuchsia-300 hover:shadow-[0_0_24px_rgba(168,85,247,0.35)]"
        >
          <Download
            size={15}
            className="transition-transform duration-300 group-hover:translate-y-0.5"
          />
          Export
        </button>
      </div>
    </header>
  );
}
