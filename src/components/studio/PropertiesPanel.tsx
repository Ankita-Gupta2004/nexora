import {
  Palette,
  Type,
  Copy,
  Trash2,
  SlidersHorizontal,
  MousePointer2,
  ImagePlus,
} from "lucide-react";
import {
  normalizeChartData,
  defaultChartColors,
  type ReportElement,
} from "./reportTypes";
interface PropertiesPanelProps {
  selectedElement: ReportElement | null;
  onUpdateElement: (id: string, updates: Partial<ReportElement>) => void;
  onPreviewElement: (id: string, updates: Partial<ReportElement>) => void;
  onCompleteElementUpdate: (
    id: string,
    updates: Partial<ReportElement>,
  ) => void;
  onDeleteElement: (id: string) => void;
  onDuplicateElement: (id: string) => void;
  canvasBackground: string;
  onCanvasBackgroundChange: (color: string) => void;
}

export default function PropertiesPanel({
  selectedElement,
  onUpdateElement,
  onPreviewElement,
  onCompleteElementUpdate,
  onDeleteElement,
  onDuplicateElement,
  canvasBackground,
  onCanvasBackgroundChange,
}: PropertiesPanelProps) {
  const update = (updates: Partial<ReportElement>) => {
    if (selectedElement) {
      onUpdateElement(selectedElement.id, updates);
    }
  };

  return (
    <aside className="studio-scrollbar w-[265px] shrink-0 overflow-y-auto border-l border-white/[0.07] bg-[#0d0a16] p-5">
      <div className="mb-7">
        <h2 className="text-sm font-semibold">Properties</h2>
        <p className="mt-1 text-xs text-white/35">Customize selected element</p>
      </div>

      <section className="mb-7">
        <div className="mb-4 flex items-center gap-2">
          <Palette size={15} className="text-violet-300" />
          <h3 className="text-xs font-semibold">Canvas background</h3>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {[
            "#171020",
            "#ffffff",
            "#f3f0ff",
            "#101827",
            "#171717",
            "#f5f5f5",
            "#fff1f2",
            "#ecfdf5",
          ].map((color) => (
            <button
              key={color}
              onClick={() => onCanvasBackgroundChange(color)}
              title={color}
              className={`h-9 rounded-lg border transition hover:scale-105 ${
                canvasBackground === color
                  ? "border-violet-400 ring-2 ring-violet-400/30"
                  : "border-white/15"
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>

        <label className="mt-4 block text-[11px] text-white/45">
          Custom background
        </label>

        <input
          type="color"
          value={canvasBackground}
          onChange={(event) => onCanvasBackgroundChange(event.target.value)}
          className="mt-2 h-9 w-full cursor-pointer rounded-lg border border-white/10 bg-transparent"
        />
      </section>

      <div className="mb-6 h-px bg-white/[0.07]" />

      {selectedElement && selectedElement.type === "image" && (
        <section className="mb-7">
          <div className="mb-4 flex items-center gap-2">
            <ImagePlus size={15} className="text-violet-300" />
            <h3 className="text-xs font-semibold">Image</h3>
          </div>

          <label className="mb-2 block text-[11px] text-white/45">
            Upload from your computer
          </label>

          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-violet-400/30 bg-violet-500/[0.05] p-5 text-center transition hover:border-violet-400/60 hover:bg-violet-500/[0.09]">
            <ImagePlus size={22} className="mb-2 text-violet-300" />
            <span className="text-xs font-medium text-white/80">
              Choose an image
            </span>
            <span className="mt-1 text-[10px] text-white/35">
              PNG, JPG, WEBP
            </span>

            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];

                if (!file) return;

                if (file.size > 2 * 1024 * 1024) {
                  alert("Please choose an image smaller than 2 MB.");
                  event.target.value = "";
                  return;
                }

                const reader = new FileReader();

                reader.onload = () => {
                  if (typeof reader.result === "string") {
                    update({
                      imageSrc: reader.result,
                      content: file.name,
                    });
                  }
                };

                reader.readAsDataURL(file);
                event.target.value = "";
              }}
            />
          </label>

          {selectedElement.imageSrc && (
            <>
              <div className="mt-4 overflow-hidden rounded-lg border border-white/10">
                <img
                  src={selectedElement.imageSrc}
                  alt="Selected upload"
                  className="h-32 w-full object-contain bg-black/20"
                />
              </div>

              <button
                type="button"
                onClick={() =>
                  update({
                    imageSrc: undefined,
                    content: "Image placeholder",
                  })
                }
                className="mt-3 w-full rounded-lg border border-red-400/20 bg-red-500/[0.06] px-3 py-2 text-xs text-red-300 transition hover:bg-red-500/[0.12]"
              >
                Remove image
              </button>
            </>
          )}
        </section>
      )}

      {!selectedElement ? (
        <div className="flex flex-col items-center pt-16 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300">
            <MousePointer2 size={20} />
          </div>
          <p className="text-xs font-medium text-white/75">Nothing selected</p>
          <p className="mt-2 text-[11px] leading-5 text-white/35">
            Select an element on your canvas to customize its properties.
          </p>
        </div>
      ) : (
        <>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold capitalize text-violet-300">
                {selectedElement.type.replace("-", " ")}
              </p>
              <p className="mt-1 text-[10px] text-white/35">Element settings</p>
            </div>

            <div className="flex gap-1">
              <button
                title="Duplicate element"
                onClick={() => onDuplicateElement(selectedElement.id)}
                className="rounded-lg p-2 text-white/45 transition hover:bg-white/[0.07] hover:text-white"
              >
                <Copy size={15} />
              </button>

              <button
                title="Delete element"
                onClick={() => onDeleteElement(selectedElement.id)}
                className="rounded-lg p-2 text-white/45 transition hover:bg-red-500/10 hover:text-red-400"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>

          <div className="mb-6 h-px bg-white/[0.07]" />

          {(selectedElement.type === "heading" ||
            selectedElement.type === "text" ||
            selectedElement.type.includes("chart") ||
            selectedElement.type === "table") && (
            <section className="mb-7">
              <div className="mb-4 flex items-center gap-2">
                <Type size={15} className="text-violet-300" />
                <h3 className="text-xs font-semibold">Content</h3>
              </div>

              <label className="mb-2 block text-[11px] text-white/45">
                {selectedElement.type === "heading"
                  ? "Heading text"
                  : selectedElement.type === "text"
                    ? "Paragraph text"
                    : "Chart / element title"}
              </label>

              <textarea
                value={selectedElement.content}
                onChange={(event) => update({ content: event.target.value })}
                rows={selectedElement.type === "text" ? 5 : 2}
                className="studio-scrollbar w-full resize-y rounded-lg border border-white/10 bg-white/[0.03] p-3 text-xs leading-5 text-white outline-none transition focus:border-violet-400/50"
              />
            </section>
          )}

          {selectedElement.type.includes("chart") &&
            (() => {
              const chartData = normalizeChartData(selectedElement.chartData);

              const updateChartData = (
                index: number,
                field: "label" | "value" | "color",
                value: string,
              ) => {
                const updatedData = {
                  ...chartData,
                  labels: [...chartData.labels],
                  values: [...chartData.values],
                  colors: [...chartData.colors],
                };

                if (field === "label") {
                  updatedData.labels[index] = value;
                } else if (field === "value") {
                  updatedData.values[index] = Number(value) || 0;
                } else {
                  updatedData.colors[index] = value;
                }

                update({ chartData: updatedData });
              };

              return (
                <section className="mb-7">
                  <div className="mb-4 flex items-center gap-2">
                    <SlidersHorizontal size={15} className="text-violet-300" />
                    <h3 className="text-xs font-semibold">Chart data</h3>
                  </div>

                  <div className="mb-3 grid grid-cols-[1fr_75px_32px] gap-2">
                    <span className="text-[10px] text-white/40">Category</span>
                    <span className="text-[10px] text-white/40">Value</span>
                    <span />
                  </div>

                  <div className="space-y-2">
                    {chartData.labels.map((label, index) => (
                      <div
                        key={index}
                        className="grid grid-cols-[1fr_75px_32px] items-center gap-2"
                      >
                        <input
                          value={label}
                          onChange={(event) =>
                            updateChartData(index, "label", event.target.value)
                          }
                          className="min-w-0 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-2 text-xs text-white outline-none focus:border-violet-400/50"
                        />

                        <input
                          type="number"
                          value={chartData.values[index]}
                          onChange={(event) =>
                            updateChartData(index, "value", event.target.value)
                          }
                          className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-2 py-2 text-xs text-white outline-none focus:border-violet-400/50"
                        />

                        <input
                          type="color"
                          value={
                            chartData.colors[index] ||
                            defaultChartColors[
                              index % defaultChartColors.length
                            ]
                          }
                          onChange={(event) =>
                            updateChartData(index, "color", event.target.value)
                          }
                          className="h-8 w-8 cursor-pointer rounded border-0 bg-transparent"
                          title="Category color"
                        />
                      </div>
                    ))}
                  </div>
                </section>
              );
            })()}

          {selectedElement.type === "statistic" && (
            <section className="mb-7">
              <div className="mb-4 flex items-center gap-2">
                <SlidersHorizontal size={15} className="text-violet-300" />
                <h3 className="text-xs font-semibold">Statistic content</h3>
              </div>

              <label className="mb-2 block text-[11px] text-white/45">
                Metric label
              </label>
              <input
                value={selectedElement.label ?? ""}
                onChange={(event) => update({ label: event.target.value })}
                className="mb-4 w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs text-white outline-none focus:border-violet-400/50"
              />

              <label className="mb-2 block text-[11px] text-white/45">
                Metric value
              </label>
              <input
                value={selectedElement.value ?? ""}
                onChange={(event) => update({ value: event.target.value })}
                className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs text-white outline-none focus:border-violet-400/50"
              />
            </section>
          )}

          <div className="mb-6 h-px bg-white/[0.07]" />

          {selectedElement.type === "shape" && (
            <>
              <section className="mb-7">
                <div className="mb-4 flex items-center gap-2">
                  <SlidersHorizontal size={15} className="text-violet-300" />
                  <h3 className="text-xs font-semibold">Shape</h3>
                </div>

                <label className="mb-2 block text-[11px] text-white/45">
                  Shape type
                </label>
                <select
                  value={selectedElement.shapeType ?? "rounded-rectangle"}
                  onChange={(event) => {
                    const shapeType = event.target.value as
                      | "rectangle"
                      | "rounded-rectangle"
                      | "circle"
                      | "ellipse"
                      | "triangle"
                      | "horizontal-line"
                      | "vertical-line";

                    if (shapeType === "circle") {
                      const size = Math.min(
                        selectedElement.width ?? 120,
                        selectedElement.height ?? 120,
                      );
                      update({
                        shapeType,
                        width: size,
                        height: size,
                        cornerRadius: 999,
                      });
                    } else if (shapeType === "horizontal-line") {
                      update({
                        shapeType,
                        width:
                          selectedElement.width && selectedElement.width > 120
                            ? selectedElement.width
                            : 260,
                        height: 24,
                        borderWidth: Math.max(
                          selectedElement.borderWidth ?? 2,
                          2,
                        ),
                        fillMode: "none",
                      });
                    } else if (shapeType === "vertical-line") {
                      update({
                        shapeType,
                        width: 24,
                        height:
                          selectedElement.height && selectedElement.height > 60
                            ? selectedElement.height
                            : 260,
                        borderWidth: Math.max(
                          selectedElement.borderWidth ?? 2,
                          2,
                        ),
                        fillMode: "none",
                      });
                    } else {
                      update({ shapeType });
                    }
                  }}
                  className="mb-5 w-full rounded-lg border border-white/10 bg-[#171020] px-3 py-2.5 text-xs text-white outline-none focus:border-violet-400/50"
                >
                  <option value="rectangle">Rectangle</option>
                  <option value="rounded-rectangle">Rounded Rectangle</option>
                  <option value="circle">Circle</option>
                  <option value="ellipse">Ellipse</option>
                  <option value="triangle">Triangle</option>
                  <option value="horizontal-line">Horizontal Line</option>
                  <option value="vertical-line">Vertical Line</option>
                </select>

                <div className="mb-4 grid grid-cols-2 gap-3">
                  <label className="text-[11px] text-white/45">
                    <span className="mb-2 block">Border color</span>
                    <input
                      type="color"
                      value={
                        selectedElement.borderColor ?? selectedElement.color
                      }
                      onInput={(event) => {
                        const color = (event.target as HTMLInputElement).value;
                        onPreviewElement(selectedElement.id, {
                          borderColor: color,
                        });
                      }}
                      onPointerUp={(event) => {
                        const color = (event.target as HTMLInputElement).value;
                        onCompleteElementUpdate(selectedElement.id, {
                          borderColor: color,
                        });
                      }}
                      onBlur={(event) => {
                        const color = event.target.value;
                        onCompleteElementUpdate(selectedElement.id, {
                          borderColor: color,
                        });
                      }}
                      className="h-9 w-full cursor-pointer rounded-lg border border-white/10 bg-transparent"
                    />
                  </label>
                </div>

                <label className="mb-3 block text-[11px] text-white/45">
                  Fill mode
                </label>
                <div className="mb-4 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => update({ fillMode: "solid" })}
                    className={`rounded-lg border px-3 py-2.5 text-xs transition ${(selectedElement.fillMode ?? "solid") === "solid" ? "border-violet-400 bg-violet-500/15 text-violet-200" : "border-white/10 text-white/55 hover:border-white/20"}`}
                  >
                    Solid Fill
                  </button>
                  <button
                    type="button"
                    onClick={() => update({ fillMode: "none" })}
                    className={`rounded-lg border px-3 py-2.5 text-xs transition ${selectedElement.fillMode === "none" ? "border-violet-400 bg-violet-500/15 text-violet-200" : "border-white/10 text-white/55 hover:border-white/20"}`}
                  >
                    No Fill
                  </button>
                </div>

                <div className="mb-4 grid grid-cols-2 gap-3">
                  <label className="text-[11px] text-white/45">
                    <span className="mb-2 block">Fill color</span>
                    <input
                      type="color"
                      value={selectedElement.fillColor ?? selectedElement.color}
                      onInput={(event) => {
                        const color = (event.target as HTMLInputElement).value;
                        onPreviewElement(selectedElement.id, {
                          fillColor: color,
                          color,
                        });
                      }}
                      onPointerUp={(event) => {
                        const color = (event.target as HTMLInputElement).value;
                        onCompleteElementUpdate(selectedElement.id, {
                          fillColor: color,
                          color,
                        });
                      }}
                      onBlur={(event) => {
                        const color = event.target.value;
                        onCompleteElementUpdate(selectedElement.id, {
                          fillColor: color,
                          color,
                        });
                      }}
                      className="h-9 w-full cursor-pointer rounded-lg border border-white/10 bg-transparent"
                    />
                  </label>
                </div>

                <div className="mb-4 grid grid-cols-2 gap-3">
                  <label className="text-[11px] text-white/45">
                    <span className="mb-2 block">Border width</span>
                    <input
                      type="number"
                      min="0"
                      max="20"
                      value={selectedElement.borderWidth ?? 1}
                      onChange={(event) =>
                        update({
                          borderWidth: Math.max(0, Number(event.target.value)),
                        })
                      }
                      className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs text-white outline-none focus:border-violet-400/50"
                    />
                  </label>

                  <label className="text-[11px] text-white/45">
                    <span className="mb-2 block">Opacity</span>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={selectedElement.opacity ?? 100}
                      onChange={(event) =>
                        update({
                          opacity: Math.min(
                            100,
                            Math.max(0, Number(event.target.value)),
                          ),
                        })
                      }
                      className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs text-white outline-none focus:border-violet-400/50"
                    />
                  </label>
                </div>

                {(selectedElement.shapeType === "rectangle" ||
                  selectedElement.shapeType === "rounded-rectangle") && (
                  <label className="mb-4 block text-[11px] text-white/45">
                    <span className="mb-2 block">Corner radius</span>
                    <input
                      type="range"
                      min="0"
                      max="80"
                      value={selectedElement.cornerRadius ?? 0}
                      onInput={(event) => {
                        onPreviewElement(selectedElement.id, {
                          cornerRadius: Number(
                            (event.target as HTMLInputElement).value,
                          ),
                        });
                      }}
                      onPointerUp={(event) => {
                        onCompleteElementUpdate(selectedElement.id, {
                          cornerRadius: Number(
                            (event.target as HTMLInputElement).value,
                          ),
                        });
                      }}
                      onKeyUp={(event) => {
                        onCompleteElementUpdate(selectedElement.id, {
                          cornerRadius: Number(
                            (event.target as HTMLInputElement).value,
                          ),
                        });
                      }}
                      onBlur={(event) => {
                        onCompleteElementUpdate(selectedElement.id, {
                          cornerRadius: Number(event.target.value),
                        });
                      }}
                      className="w-full accent-violet-500"
                    />
                  </label>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <label className="text-[11px] text-white/45">
                    <span className="mb-2 block">Width</span>
                    <input
                      type="number"
                      min="20"
                      max="550"
                      value={selectedElement.width ?? 220}
                      onChange={(event) => {
                        const width = Math.min(
                          550,
                          Math.max(20, Number(event.target.value)),
                        );
                        update(
                          selectedElement.shapeType === "circle"
                            ? { width, height: width }
                            : { width },
                        );
                      }}
                      className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs text-white outline-none focus:border-violet-400/50"
                    />
                  </label>

                  <label className="text-[11px] text-white/45">
                    <span className="mb-2 block">Height</span>
                    <input
                      type="number"
                      min="20"
                      max="500"
                      value={selectedElement.height ?? 120}
                      onChange={(event) => {
                        const height = Math.min(
                          500,
                          Math.max(20, Number(event.target.value)),
                        );
                        update(
                          selectedElement.shapeType === "circle"
                            ? { width: height, height }
                            : { height },
                        );
                      }}
                      className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs text-white outline-none focus:border-violet-400/50"
                    />
                  </label>
                </div>
              </section>

              <div className="mb-6 h-px bg-white/[0.07]" />
            </>
          )}

          {selectedElement.type !== "shape" && (
            <section className="mb-7">
              <div className="mb-4 flex items-center gap-2">
                <Palette size={15} className="text-violet-300" />
                <h3 className="text-xs font-semibold">Appearance</h3>
              </div>

              {selectedElement.type === "line-chart" ? (
                <div className="space-y-4">
                  {[
                    {
                      label: "Title color",
                      field: "titleColor" as const,
                      value: selectedElement.titleColor ?? "#ffffff",
                    },
                    {
                      label: "Line color",
                      field: "lineColor" as const,
                      value: selectedElement.lineColor ?? selectedElement.color,
                    },
                  ].map((item) => (
                    <label
                      key={item.field}
                      className="block text-[11px] text-white/45"
                    >
                      <span className="mb-2 block">{item.label}</span>
                      <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-2">
                        <input
                          type="color"
                          value={item.value}
                          onChange={(event) =>
                            update({ [item.field]: event.target.value })
                          }
                          className="h-7 w-8 cursor-pointer rounded border-0 bg-transparent"
                        />
                        <span className="text-xs text-white/60">
                          {item.value.toUpperCase()}
                        </span>
                      </div>
                    </label>
                  ))}
                </div>
              ) : (
                <>
                  <label className="mb-2 block text-[11px] text-white/45">
                    Text / element colour
                  </label>

                  <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-2">
                    <input
                      type="color"
                      value={selectedElement.color}
                      onChange={(event) =>
                        update({ color: event.target.value })
                      }
                      className="h-7 w-8 cursor-pointer rounded border-0 bg-transparent"
                    />
                    <span className="text-xs text-white/60">
                      {selectedElement.color.toUpperCase()}
                    </span>
                  </div>
                </>
              )}
            </section>
          )}

          {selectedElement.type !== "shape" &&
            selectedElement.type !== "image" && (
              <>
                <div className="mb-6 h-px bg-white/[0.07]" />

                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <Type size={15} className="text-violet-300" />
                    <h3 className="text-xs font-semibold">Typography</h3>
                  </div>

                  <div className="mb-2 flex items-center justify-between">
                    <label className="text-[11px] text-white/45">
                      Font size
                    </label>
                    <span className="text-xs text-violet-300">
                      {selectedElement.fontSize}px
                    </span>
                  </div>

                  <input
                    type="range"
                    min="10"
                    max="56"
                    value={selectedElement.fontSize}
                    onChange={(event) =>
                      update({ fontSize: Number(event.target.value) })
                    }
                    className="w-full accent-violet-500"
                  />
                </section>
              </>
            )}
        </>
      )}
    </aside>
  );
}
