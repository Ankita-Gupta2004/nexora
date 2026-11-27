import { useDraggable } from "@dnd-kit/react";
import {
  useState,
  type ReactNode,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { Grip } from "lucide-react";

interface DraggableReportElementProps {
  id: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  shapeType?: string;
  selected: boolean;
  className: string;
  onSelect: (id: string) => void;
  onResize: (id: string, width: number, height: number, scale: number) => void;
  onResizeComplete: (
    id: string,
    width: number,
    height: number,
    scale: number,
  ) => void;
  children: ReactNode;
  scale?: number;
  dragHandleOnly?: boolean;
}

export default function DraggableReportElement({
  id,
  x = 0,
  y = 0,
  width,
  height,
  selected,
  className,
  onSelect,
  onResize,
  onResizeComplete,
  children,
  scale = 1,
  shapeType,
  dragHandleOnly = false,
}: DraggableReportElementProps) {
  const { ref, handleRef, isDragging } = useDraggable({ id });
  const [resizing, setResizing] = useState(false);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(id);
    }
  };

  const startResize = (event: PointerEvent<HTMLDivElement>, corner: string) => {
    event.preventDefault();
    event.stopPropagation();

    onSelect(id);
    setResizing(true);

    const wrapper = event.currentTarget.parentElement;
    if (!wrapper) {
      setResizing(false);
      return;
    }

    const rect = wrapper.getBoundingClientRect();

    const startX = event.clientX;
    const startY = event.clientY;
    const startWidth = width ?? rect.width;
    const startHeight = height ?? rect.height;

    let finalWidth = startWidth;
    let finalHeight = startHeight;
    let finalScale = scale;

    const handlePointerMove = (moveEvent: globalThis.PointerEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const deltaY = moveEvent.clientY - startY;

      const newWidth = Math.min(
        550,
        Math.max(
          120,
          startWidth + (corner.includes("right") ? deltaX : -deltaX),
        ),
      );

      const newHeight = Math.min(
        500,
        Math.max(
          60,
          startHeight + (corner.includes("bottom") ? deltaY : -deltaY),
        ),
      );

      const widthRatio = newWidth / startWidth;
      const heightRatio = newHeight / startHeight;

      const scaleFactor = Math.sqrt(widthRatio * heightRatio);

      if (shapeType === "circle") {
        const size = Math.min(
          550,
          Math.max(60, Math.round((newWidth + newHeight) / 2)),
        );
        finalWidth = size;
        finalHeight = size;
        finalScale = Math.min(2.5, Math.max(0.5, scale * (size / startWidth)));
        onResize(id, size, size, finalScale);
        return;
      }

      finalWidth = newWidth;
      finalHeight = newHeight;
      finalScale = Math.min(2.5, Math.max(0.5, scale * scaleFactor));

      onResize(id, newWidth, newHeight, finalScale);
    };

    const handlePointerUp = () => {
      onResizeComplete(id, finalWidth, finalHeight, finalScale);
      setResizing(false);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  };

  const handles = [
    { corner: "top-left", position: "-top-1.5 -left-1.5" },
    { corner: "top-right", position: "-top-1.5 -right-1.5" },
    { corner: "bottom-left", position: "-bottom-1.5 -left-1.5" },
    { corner: "bottom-right", position: "-bottom-1.5 -right-1.5" },
  ];

  return (
    <div
      ref={ref}
      data-report-element-id={id}
      onPointerDownCapture={(event) => {
        const target = event.target as HTMLElement;

        if (target.closest("[data-resize-handle]")) return;

        onSelect(id);
      }}
      onClick={() => onSelect(id)}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      style={{
        position: "relative",
        left: x,
        top: y,
        width: width ?? undefined,
        height: height ?? undefined,
        minWidth: 0,
        touchAction: "none",
        opacity: isDragging ? 0.65 : 1,
        zIndex: isDragging || resizing ? 20 : 1,
      }}
      className={`${className} ${
        isDragging ? "shadow-xl shadow-violet-500/10" : ""
      }`}
    >
      <div
        ref={dragHandleOnly ? undefined : handleRef}
        style={{
          width: `${100 / scale}%`,
          height: `${100 / scale}%`,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          cursor: isDragging ? "grabbing" : "grab",
        }}
      >
        {children}
      </div>

      {dragHandleOnly && selected && (
        <button
          ref={handleRef}
          type="button"
          aria-label="Drag table"
          onClick={(event) => event.stopPropagation()}
          className="absolute -top-3 left-3 z-50 flex h-6 w-6 cursor-grab items-center justify-center rounded-md border border-violet-400/40 bg-[#21182d] text-violet-300 shadow-md active:cursor-grabbing"
        >
          <Grip size={14} />
        </button>
      )}

      {selected &&
        handles.map((handle) => (
          <div
            key={handle.corner}
            data-resize-handle
            onPointerDown={(event) => {
              event.stopPropagation();
              startResize(event, handle.corner);
            }}
            onClick={(event) => event.stopPropagation()}
            className={`absolute ${handle.position} z-50 h-3 w-3 rounded-full border-2 border-violet-300 bg-white shadow-[0_0_8px_rgba(139,92,246,0.7)] cursor-nwse-resize`}
          />
        ))}
    </div>
  );
}
