import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  Table,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Trash2,
} from "lucide-react";
import { useState } from "react";

import type { ReportElement } from "./reportTypes";
import { DragDropProvider } from "@dnd-kit/react";
import DraggableReportElement from "./DraggableReportElement";

interface ReportCanvasProps {
  elements: ReportElement[];
  selectedId: string | null;
  onSelectElement: (id: string | null) => void;
  backgroundColor: string;
  onUpdatePosition: (id: string, x: number, y: number) => void;
  onResizeElement: (
    id: string,
    width: number,
    height: number,
    scale: number,
  ) => void;
  onResizeComplete: (
    id: string,
    width: number,
    height: number,
    scale: number,
  ) => void;
  onUpdateElement: (id: string, updates: Partial<ReportElement>) => void;
}

const getChartData = (element: ReportElement) => {
  const data = element.chartData;

  if (!data) return [];

  return data.labels.map((label, index) => ({
    name: label,
    value: data.values[index] ?? 0,
    color: data.colors[index] ?? element.color,
  }));
};

export default function ReportCanvas({
  elements,
  selectedId,
  onSelectElement,
  backgroundColor,
  onUpdatePosition,
  onResizeElement,
  onResizeComplete,
  onUpdateElement,
}: ReportCanvasProps) {
  const [alignmentGuides, setAlignmentGuides] = useState<
    { axis: "vertical" | "horizontal"; position: number }[]
  >([]);
  const [selectedCell, setSelectedCell] = useState<{
    elementId: string;
    rowIndex: number;
    colIndex: number;
    isHeader: boolean;
  } | null>(null);

  return (
    <DragDropProvider
      onDragMove={(event) => {
        const sourceId = event.operation.source?.id;
        if (sourceId === undefined) return;

        const page = document.querySelector<HTMLElement>("[data-report-page]");
        const reportElements = Array.from(
          document.querySelectorAll<HTMLElement>("[data-report-element-id]"),
        );
        const source = reportElements.find(
          (element) => element.dataset.reportElementId === String(sourceId),
        );

        if (!page || !source) return;

        const pageRect = page.getBoundingClientRect();
        const sourceRect = source.getBoundingClientRect();
        const sourceX = [
          sourceRect.left,
          sourceRect.left + sourceRect.width / 2,
          sourceRect.right,
        ];
        const sourceY = [
          sourceRect.top,
          sourceRect.top + sourceRect.height / 2,
          sourceRect.bottom,
        ];

        const guides: { axis: "vertical" | "horizontal"; position: number }[] =
          [];

        reportElements.forEach((element) => {
          if (element === source) return;

          const rect = element.getBoundingClientRect();
          const targetX = [rect.left, rect.left + rect.width / 2, rect.right];
          const targetY = [rect.top, rect.top + rect.height / 2, rect.bottom];

          sourceX.forEach((x) => {
            targetX.forEach((target) => {
              if (Math.abs(x - target) <= 6) {
                const position = target - pageRect.left;
                if (
                  !guides.some(
                    (guide) =>
                      guide.axis === "vertical" &&
                      Math.abs(guide.position - position) < 2,
                  )
                ) {
                  guides.push({ axis: "vertical", position });
                }
              }
            });
          });

          sourceY.forEach((y) => {
            targetY.forEach((target) => {
              if (Math.abs(y - target) <= 6) {
                const position = target - pageRect.top;
                if (
                  !guides.some(
                    (guide) =>
                      guide.axis === "horizontal" &&
                      Math.abs(guide.position - position) < 2,
                  )
                ) {
                  guides.push({ axis: "horizontal", position });
                }
              }
            });
          });
        });

        setAlignmentGuides(guides);
      }}
      onDragEnd={(event) => {
        setAlignmentGuides([]);
        if (event.canceled) return;

        const id = event.operation.source?.id;
        if (id === undefined) return;

        const { x, y } = event.operation.transform;

        onUpdatePosition(String(id), x, y);
      }}
    >
      <main className="flex min-w-0 flex-1 flex-col bg-[#100c1b]">
        <div className="flex h-12 shrink-0 items-center justify-between border-b border-white/[0.06] px-5">
          <span className="text-xs text-white/45">
            Untitled Report / Page 1
          </span>

          <span className="text-[11px] text-white/40">
            {elements.length} elements
          </span>
        </div>

        <div
          className="studio-scrollbar flex flex-1 items-start justify-center overflow-auto p-8"
          onPointerDownCapture={(event) => {
            const target = event.target as HTMLElement;

            if (target.closest("[data-report-element-id]")) return;

            onSelectElement(null);
          }}
        >
          <div
            data-report-page
            className="relative min-h-[820px] w-full max-w-[650px] shrink-0 p-12 shadow-2xl shadow-black/40"
            style={{ backgroundColor }}
          >
            <div className="mb-10 flex items-center justify-between">
              <div className="text-xs font-semibold tracking-[2px] text-violet-400">
                NEXORA INSIGHTS
              </div>
              <span className="text-[10px] text-white/35">NOVEMBER 2026</span>
            </div>

            <div
              data-alignment-guides
              className="pointer-events-none absolute inset-0 z-40 overflow-hidden"
            >
              {" "}
              {alignmentGuides.map((guide, index) =>
                guide.axis === "vertical" ? (
                  <div
                    key={`vertical-${index}`}
                    className="absolute bottom-0 top-0 w-px bg-violet-400/45 shadow-[0_0_3px_rgba(167,139,250,0.35)]"
                    style={{ left: guide.position }}
                  />
                ) : (
                  <div
                    key={`horizontal-${index}`}
                    className="absolute left-0 right-0 h-px bg-violet-400/45 shadow-[0_0_3px_rgba(167,139,250,0.35)]"
                    style={{ top: guide.position }}
                  />
                ),
              )}
            </div>

            <div className="flex flex-wrap gap-4">
              {elements.map((element) => {
                const isSelected = selectedId === element.id;

                const isChart = element.type.includes("chart");

                const wrapperClass = `relative cursor-pointer rounded-lg border p-3 transition ${
                  isSelected
                    ? "border-violet-400 bg-violet-500/[0.06]"
                    : isChart
                      ? "border-white/15 bg-white/[0.02] hover:border-violet-400/40"
                      : "border-transparent hover:border-violet-400/40"
                }`;

                const widthClass =
                  element.type === "statistic"
                    ? "w-[calc(50%_-_8px)]"
                    : "w-full";

                return (
                  <DraggableReportElement
                    key={element.id}
                    id={element.id}
                    dragHandleOnly={element.type === "table"}
                    x={element.x}
                    y={element.y}
                    width={element.width}
                    height={element.height}
                    shapeType={element.shapeType}
                    scale={element.scale}
                    selected={isSelected}
                    className={`${wrapperClass} ${widthClass}`}
                    onSelect={onSelectElement}
                    onResize={onResizeElement}
                    onResizeComplete={onResizeComplete}
                  >
                    {element.type === "heading" && (
                      <h2
                        className="font-semibold leading-tight tracking-tight"
                        style={{
                          color: element.color,
                          fontSize: `${element.fontSize}px`,
                        }}
                      >
                        {element.content}
                      </h2>
                    )}

                    {element.type === "text" && (
                      <p
                        className="leading-7"
                        style={{
                          color: element.color,
                          fontSize: `${element.fontSize}px`,
                        }}
                      >
                        {element.content}
                      </p>
                    )}

                    {element.type === "statistic" && (
                      <div>
                        <p className="text-[11px] text-white/45">
                          {element.label}
                        </p>
                        <p
                          className="mt-3 font-semibold"
                          style={{
                            color: element.color,
                            fontSize: `${element.fontSize}px`,
                          }}
                        >
                          {element.value}
                        </p>
                        <p className="mt-2 text-[11px] text-emerald-400">
                          +12.8% this month
                        </p>
                      </div>
                    )}

                    {(element.type === "bar-chart" ||
                      element.type === "line-chart" ||
                      element.type === "pie-chart") && (
                      <div className="w-full min-w-0">
                        <p
                          className="mb-3 font-medium text-white"
                          style={{
                            fontSize: `${element.fontSize}px`,
                            color:
                              element.type === "line-chart"
                                ? (element.titleColor ?? "#ffffff")
                                : "#ffffff",
                          }}
                        >
                          {element.content}
                        </p>

                        <div className="h-[240px] w-full min-w-0">
                          {" "}
                          <ResponsiveContainer width="100%" height="100%">
                            {element.type === "bar-chart" ? (
                              <BarChart data={getChartData(element)}>
                                <XAxis
                                  dataKey="name"
                                  stroke="#81778f"
                                  fontSize={10}
                                  tickLine={false}
                                  axisLine={false}
                                />
                                <YAxis hide />
                                <Tooltip
                                  contentStyle={{
                                    background: "#f8fafc",
                                    border: "1px solid #e2e8f0",
                                    borderRadius: "10px",
                                    color: "#171020",
                                  }}
                                  labelStyle={{ color: "#64748b" }}
                                  itemStyle={{ color: "#171020" }}
                                />
                                <Bar dataKey="value" radius={[5, 5, 0, 0]}>
                                  {getChartData(element).map((entry, index) => (
                                    <Cell
                                      key={`bar-${index}`}
                                      fill={entry.color}
                                    />
                                  ))}
                                </Bar>
                              </BarChart>
                            ) : element.type === "line-chart" ? (
                              <LineChart data={getChartData(element)}>
                                <XAxis
                                  dataKey="name"
                                  stroke="#81778f"
                                  fontSize={10}
                                  tickLine={false}
                                  axisLine={false}
                                  interval={0}
                                  minTickGap={0}
                                  padding={{ left: 10, right: 10 }}
                                />
                                <YAxis hide />
                                <Tooltip
                                  contentStyle={{
                                    background: "#f8fafc",
                                    border: "1px solid #e2e8f0",
                                    borderRadius: "10px",
                                    color: "#171020",
                                  }}
                                  labelStyle={{ color: "#64748b" }}
                                  itemStyle={{ color: "#171020" }}
                                />
                                <Line
                                  type="monotone"
                                  dataKey="value"
                                  stroke={element.lineColor ?? element.color}
                                  strokeWidth={3}
                                  dot={(props) => {
                                    const point =
                                      getChartData(element)[props.index ?? 0];

                                    return (
                                      <circle
                                        cx={props.cx}
                                        cy={props.cy}
                                        r={4}
                                        fill={point?.color ?? element.color}
                                        stroke={point?.color ?? element.color}
                                      />
                                    );
                                  }}
                                  activeDot={(props) => {
                                    const point =
                                      getChartData(element)[props.index ?? 0];

                                    return (
                                      <circle
                                        cx={props.cx}
                                        cy={props.cy}
                                        r={6}
                                        fill={point?.color ?? element.color}
                                        stroke="#ffffff"
                                        strokeWidth={1}
                                      />
                                    );
                                  }}
                                />
                              </LineChart>
                            ) : (
                              <PieChart>
                                <Pie
                                  data={getChartData(element)}
                                  dataKey="value"
                                  nameKey="name"
                                  cx="50%"
                                  cy="49%"
                                  outerRadius={65}
                                  label
                                >
                                  {getChartData(element).map((entry, index) => (
                                    <Cell
                                      key={`pie-${index}`}
                                      fill={entry.color}
                                    />
                                  ))}
                                </Pie>
                                <Legend
                                  verticalAlign="bottom"
                                  align="center"
                                  iconType="circle"
                                  formatter={(value) => {
                                    const chartData = getChartData(element);
                                    const item = chartData.find(
                                      (entry) => entry.name === String(value),
                                    );

                                    const total = chartData.reduce(
                                      (sum, entry) => sum + entry.value,
                                      0,
                                    );

                                    const percentage =
                                      item && total > 0
                                        ? ((item.value / total) * 100).toFixed(
                                            1,
                                          )
                                        : "0.0";

                                    return (
                                      <span
                                        style={{
                                          color: "#c4b5fd",
                                          fontSize: "11px",
                                        }}
                                      >
                                        {value} ({percentage}%)
                                      </span>
                                    );
                                  }}
                                />
                                <Tooltip
                                  contentStyle={{
                                    background: "#f8fafc",
                                    border: "1px solid #e2e8f0",
                                    borderRadius: "10px",
                                    color: "#171020",
                                  }}
                                  labelStyle={{ color: "#64748b" }}
                                  itemStyle={{ color: "#171020" }}
                                />
                              </PieChart>
                            )}
                          </ResponsiveContainer>
                        </div>
                      </div>
                    )}

                    {element.type === "table" &&
                      (() => {
                        const tableData = element.tableData ?? {
                          headers: ["Category", "Value", "Growth"],
                          rows: [
                            ["Revenue", "$48,290", "+12.8%"],
                            ["Customers", "2,840", "+8.4%"],
                          ],
                        };
                        const columnWidths = tableData.headers.map(
                          (_, index) => tableData.columnWidths?.[index] ?? 150,
                        );

                        const updateColumnWidth = (
                          colIndex: number,
                          width: number,
                        ) => {
                          const columnWidths = [...tableData.headers].map(
                            (_, index) =>
                              tableData.columnWidths?.[index] ?? 150,
                          );

                          columnWidths[colIndex] = Math.max(80, width);

                          onUpdateElement(element.id, {
                            tableData: { ...tableData, columnWidths },
                          });
                        };

                        const tableStyle = element.tableStyle
                          ? {
                              headerBackgroundColor:
                                element.tableStyle.headerBackground,
                              headerTextColor: element.tableStyle.headerColor,
                              cellBackgroundColor:
                                element.tableStyle.cellBackground,
                              cellTextColor: element.tableStyle.cellColor,
                              alternateRowColor: "#21182d",
                              borderColor: element.tableStyle.borderColor,
                              borderWidth: element.tableStyle.borderWidth,
                              cellPadding: element.tableStyle.cellPadding,
                              fontSize: element.fontSize,
                              textAlign: "left" as const,
                            }
                          : {
                              headerBackgroundColor: "#251b35",
                              headerTextColor: "#c4b5fd",
                              cellBackgroundColor: "#171020",
                              cellTextColor: "#ffffff",
                              alternateRowColor: "#21182d",
                              borderColor: "#ffffff20",
                              borderWidth: 1,
                              cellPadding: 12,
                              fontSize: 12,
                              textAlign: "left" as const,
                            };

                        const updateHeader = (
                          colIndex: number,
                          value: string,
                        ) => {
                          const headers = [...tableData.headers];
                          headers[colIndex] = value;

                          onUpdateElement(element.id, {
                            tableData: { ...tableData, headers },
                          });
                        };

                        const updateCell = (
                          rowIndex: number,
                          colIndex: number,
                          value: string,
                        ) => {
                          const rows = tableData.rows.map((row, index) =>
                            index === rowIndex
                              ? row.map((cell, cellIndex) =>
                                  cellIndex === colIndex ? value : cell,
                                )
                              : row,
                          );

                          onUpdateElement(element.id, {
                            tableData: { ...tableData, rows },
                          });
                        };

                        const insertRow = (position: "above" | "below") => {
                          if (
                            !selectedCell ||
                            selectedCell.elementId !== element.id
                          )
                            return;

                          const index = Math.max(selectedCell.rowIndex, 0);
                          const insertAt =
                            position === "above" ? index : index + 1;

                          const newRow = Array(tableData.headers.length).fill(
                            "",
                          );
                          const rows = [...tableData.rows];

                          rows.splice(insertAt, 0, newRow);

                          onUpdateElement(element.id, {
                            tableData: { ...tableData, rows },
                          });

                          setSelectedCell({
                            elementId: element.id,
                            rowIndex: insertAt,
                            colIndex: selectedCell.colIndex,
                            isHeader: false,
                          });
                        };

                        const deleteRow = () => {
                          if (
                            !selectedCell ||
                            selectedCell.elementId !== element.id ||
                            selectedCell.isHeader
                          )
                            return;

                          const rows = tableData.rows.filter(
                            (_, index) => index !== selectedCell.rowIndex,
                          );

                          onUpdateElement(element.id, {
                            tableData: { ...tableData, rows },
                          });

                          setSelectedCell(null);
                        };

                        const insertColumn = (position: "left" | "right") => {
                          if (
                            !selectedCell ||
                            selectedCell.elementId !== element.id
                          )
                            return;

                          const insertAt =
                            position === "left"
                              ? selectedCell.colIndex
                              : selectedCell.colIndex + 1;

                          const headers = [...tableData.headers];
                          headers.splice(insertAt, 0, "New column");

                          const rows = tableData.rows.map((row) => {
                            const newRow = [...row];
                            newRow.splice(insertAt, 0, "");
                            return newRow;
                          });

                          onUpdateElement(element.id, {
                            tableData: { headers, rows },
                          });

                          setSelectedCell({
                            elementId: element.id,
                            rowIndex: selectedCell.rowIndex,
                            colIndex: insertAt,
                            isHeader: selectedCell.isHeader,
                          });
                        };

                        const deleteColumn = () => {
                          if (
                            !selectedCell ||
                            selectedCell.elementId !== element.id ||
                            tableData.headers.length <= 1
                          )
                            return;

                          const colIndex = selectedCell.colIndex;

                          const headers = tableData.headers.filter(
                            (_, index) => index !== colIndex,
                          );

                          const rows = tableData.rows.map((row) =>
                            row.filter((_, index) => index !== colIndex),
                          );

                          onUpdateElement(element.id, {
                            tableData: { headers, rows },
                          });

                          setSelectedCell(null);
                        };

                        const inputClass =
                          "w-full min-w-0 bg-transparent outline-none focus:ring-1 focus:ring-violet-400/50 rounded px-1";

                        return (
                          <div className="w-full">
                            {selectedId === element.id &&
                              selectedCell?.elementId === element.id && (
                                <div
                                  data-table-toolbar
                                  className="mb-3 flex flex-wrap items-center gap-3 rounded-xl border border-violet-400/20 bg-[#1b1427]/95 px-3 py-2 shadow-lg shadow-black/20"
                                  onPointerDown={(event) =>
                                    event.stopPropagation()
                                  }
                                >
                                  <div className="flex items-center gap-2 pr-2">
                                    <Table
                                      size={15}
                                      className="text-violet-300"
                                    />
                                    <span className="text-[10px] font-semibold uppercase tracking-wider text-violet-300">
                                      Table
                                    </span>
                                  </div>

                                  <div className="h-6 w-px bg-white/10" />

                                  {/* Row actions */}
                                  <div className="flex items-center gap-1">
                                    <button
                                      type="button"
                                      title="Insert row above"
                                      aria-label="Insert row above"
                                      onMouseDown={(event) =>
                                        event.preventDefault()
                                      }
                                      onClick={() => insertRow("above")}
                                      className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.06] bg-white/[0.04] text-white/65 transition hover:border-violet-400/30 hover:bg-violet-500/15 hover:text-violet-200"
                                    >
                                      <ArrowUp size={15} />
                                    </button>

                                    <button
                                      type="button"
                                      title="Insert row below"
                                      aria-label="Insert row below"
                                      onMouseDown={(event) =>
                                        event.preventDefault()
                                      }
                                      onClick={() => insertRow("below")}
                                      className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.06] bg-white/[0.04] text-white/65 transition hover:border-violet-400/30 hover:bg-violet-500/15 hover:text-violet-200"
                                    >
                                      <ArrowDown size={15} />
                                    </button>

                                    <button
                                      type="button"
                                      title="Delete row"
                                      aria-label="Delete row"
                                      disabled={selectedCell.isHeader}
                                      onMouseDown={(event) =>
                                        event.preventDefault()
                                      }
                                      onClick={deleteRow}
                                      className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.06] bg-white/[0.04] text-red-300/70 transition hover:border-red-400/30 hover:bg-red-500/10 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-25"
                                    >
                                      <Trash2 size={14} />
                                    </button>
                                  </div>

                                  <div className="h-6 w-px bg-white/10" />

                                  {/* Column actions */}
                                  <div className="flex items-center gap-1">
                                    <button
                                      type="button"
                                      title="Insert column left"
                                      aria-label="Insert column left"
                                      onMouseDown={(event) =>
                                        event.preventDefault()
                                      }
                                      onClick={() => insertColumn("left")}
                                      className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.06] bg-white/[0.04] text-white/65 transition hover:border-violet-400/30 hover:bg-violet-500/15 hover:text-violet-200"
                                    >
                                      <ArrowLeft size={15} />
                                    </button>

                                    <button
                                      type="button"
                                      title="Insert column right"
                                      aria-label="Insert column right"
                                      onMouseDown={(event) =>
                                        event.preventDefault()
                                      }
                                      onClick={() => insertColumn("right")}
                                      className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.06] bg-white/[0.04] text-white/65 transition hover:border-violet-400/30 hover:bg-violet-500/15 hover:text-violet-200"
                                    >
                                      <ArrowRight size={15} />
                                    </button>

                                    <button
                                      type="button"
                                      title="Delete column"
                                      aria-label="Delete column"
                                      disabled={tableData.headers.length <= 1}
                                      onMouseDown={(event) =>
                                        event.preventDefault()
                                      }
                                      onClick={deleteColumn}
                                      className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.06] bg-white/[0.04] text-red-300/70 transition hover:border-red-400/30 hover:bg-red-500/10 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-25"
                                    >
                                      <Trash2 size={14} />
                                    </button>
                                  </div>
                                </div>
                              )}

                            <p className="mb-3 text-sm font-semibold text-white">
                              {element.content}
                            </p>

                            <div
                              className="w-full overflow-x-auto overflow-y-hidden rounded-lg"
                              style={{
                                border: `${tableStyle.borderWidth}px solid ${tableStyle.borderColor}`,
                              }}
                            >
                              <div className="min-w-max">
                                <div
                                  className="grid"
                                  style={{
                                    gridTemplateColumns: columnWidths
                                      .map((width) => `${width}px`)
                                      .join(" "),
                                    backgroundColor:
                                      tableStyle.headerBackgroundColor,
                                  }}
                                >
                                  {tableData.headers.map((header, colIndex) => (
                                    <div
                                      key={colIndex}
                                      className="relative min-w-0"
                                      style={{
                                        padding: tableStyle.cellPadding,
                                        borderRight:
                                          colIndex !==
                                          tableData.headers.length - 1
                                            ? `${tableStyle.borderWidth}px solid ${tableStyle.borderColor}`
                                            : undefined,
                                      }}
                                    >
                                      <input
                                        key={`${element.id}-header-${colIndex}-${header}`}
                                        defaultValue={header}
                                        className={inputClass}
                                        style={{
                                          color: tableStyle.headerTextColor,
                                          fontSize: tableStyle.fontSize,
                                          fontWeight: 600,
                                          textAlign: tableStyle.textAlign,
                                        }}
                                        onPointerDown={(event) =>
                                          event.stopPropagation()
                                        }
                                        onBlur={(event) =>
                                          updateHeader(
                                            colIndex,
                                            event.target.value,
                                          )
                                        }
                                        onKeyDown={(event) => {
                                          if (event.key === "Enter") {
                                            event.currentTarget.blur();
                                          }
                                        }}
                                        onFocus={() => {
                                          setSelectedCell({
                                            elementId: element.id,
                                            rowIndex: -1,
                                            colIndex,
                                            isHeader: true,
                                          });
                                          onSelectElement(element.id);
                                        }}
                                      />
                                    </div>
                                  ))}
                                </div>

                                {tableData.rows.map((row, rowIndex) => (
                                  <div
                                    key={rowIndex}
                                    className="grid"
                                    style={{
                                      gridTemplateColumns: columnWidths
                                        .map((width) => `${width}px`)
                                        .join(" "),
                                      backgroundColor:
                                        rowIndex % 2 === 0
                                          ? tableStyle.cellBackgroundColor
                                          : tableStyle.alternateRowColor,
                                      borderTop: `${tableStyle.borderWidth}px solid ${tableStyle.borderColor}`,
                                    }}
                                  >
                                    {tableData.headers.map((_, colIndex) => (
                                      <div
                                        key={colIndex}
                                        className="min-w-0"
                                        style={{
                                          padding: tableStyle.cellPadding,
                                          borderRight:
                                            colIndex !==
                                            tableData.headers.length - 1
                                              ? `${tableStyle.borderWidth}px solid ${tableStyle.borderColor}`
                                              : undefined,
                                        }}
                                      >
                                        <input
                                          key={`${element.id}-${rowIndex}-${colIndex}-${row[colIndex] ?? ""}`}
                                          defaultValue={row[colIndex] ?? ""}
                                          className={inputClass}
                                          style={{
                                            color: tableStyle.cellTextColor,
                                            fontSize: tableStyle.fontSize,
                                            textAlign: tableStyle.textAlign,
                                          }}
                                          onPointerDown={(event) =>
                                            event.stopPropagation()
                                          }
                                          onBlur={(event) =>
                                            updateCell(
                                              rowIndex,
                                              colIndex,
                                              event.target.value,
                                            )
                                          }
                                          onKeyDown={(event) => {
                                            if (event.key === "Enter") {
                                              event.currentTarget.blur();
                                            }
                                          }}
                                          onFocus={() => {
                                            setSelectedCell({
                                              elementId: element.id,
                                              rowIndex,
                                              colIndex,
                                              isHeader: false,
                                            });
                                            onSelectElement(element.id);
                                          }}
                                        />

                                        <div
                                          className="absolute right-[-3px] top-0 z-20 h-full w-[7px] cursor-col-resize touch-none hover:bg-violet-400/40"
                                          onPointerDown={(event) => {
                                            event.preventDefault();
                                            event.stopPropagation();

                                            const handle = event.currentTarget;
                                            const startX = event.clientX;
                                            const startWidth =
                                              columnWidths[colIndex];

                                            handle.setPointerCapture(
                                              event.pointerId,
                                            );

                                            const handlePointerMove = (
                                              moveEvent: PointerEvent,
                                            ) => {
                                              const newWidth =
                                                startWidth +
                                                moveEvent.clientX -
                                                startX;

                                              updateColumnWidth(
                                                colIndex,
                                                newWidth,
                                              );
                                            };

                                            const handlePointerUp = () => {
                                              handle.removeEventListener(
                                                "pointermove",
                                                handlePointerMove,
                                              );
                                              handle.removeEventListener(
                                                "pointerup",
                                                handlePointerUp,
                                              );
                                            };

                                            handle.addEventListener(
                                              "pointermove",
                                              handlePointerMove,
                                            );
                                            handle.addEventListener(
                                              "pointerup",
                                              handlePointerUp,
                                            );
                                          }}
                                        />
                                      </div>
                                    ))}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        );
                      })()}

                    {element.type === "image" &&
                      (element.imageSrc ? (
                        <img
                          src={element.imageSrc}
                          alt={element.content || "Report image"}
                          className="h-36 w-full rounded-lg object-contain"
                          draggable={false}
                        />
                      ) : (
                        <div className="flex h-36 w-full items-center justify-center rounded-lg border border-dashed border-white/20 bg-white/[0.03] text-xs text-white/40">
                          {element.content}
                        </div>
                      ))}

                    {element.type === "shape" && (
                      <div
                        className="h-full w-full overflow-hidden"
                        style={{ opacity: (element.opacity ?? 100) / 100 }}
                      >
                        {element.shapeType === "triangle" ? (
                          <svg
                            width="100%"
                            height="100%"
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            aria-label="Triangle shape"
                          >
                            <polygon
                              points="50,2 98,98 2,98"
                              fill={
                                element.fillMode === "none"
                                  ? "transparent"
                                  : (element.fillColor ?? element.color)
                              }
                              stroke={element.borderColor ?? element.color}
                              strokeWidth={element.borderWidth ?? 1}
                              vectorEffect="non-scaling-stroke"
                              strokeLinejoin="round"
                            />
                          </svg>
                        ) : element.shapeType === "horizontal-line" ? (
                          <div className="flex h-full w-full items-center">
                            <div
                              className="w-full"
                              style={{
                                height: `${Math.max(element.borderWidth ?? 2, 2)}px`,
                                backgroundColor:
                                  element.borderColor ??
                                  element.fillColor ??
                                  element.color,
                              }}
                            />
                          </div>
                        ) : element.shapeType === "vertical-line" ? (
                          <div className="flex h-full w-full justify-center">
                            <div
                              className="h-full"
                              style={{
                                width: `${Math.max(element.borderWidth ?? 2, 2)}px`,
                                backgroundColor:
                                  element.borderColor ??
                                  element.fillColor ??
                                  element.color,
                              }}
                            />
                          </div>
                        ) : (
                          <div
                            className="h-full w-full"
                            style={{
                              backgroundColor:
                                element.fillMode === "none"
                                  ? "transparent"
                                  : (element.fillColor ?? element.color),
                              border: `${element.borderWidth ?? 1}px solid ${element.borderColor ?? element.color}`,
                              borderRadius:
                                element.shapeType === "circle" ||
                                element.shapeType === "ellipse"
                                  ? "50%"
                                  : element.shapeType === "rounded-rectangle"
                                    ? `${element.cornerRadius ?? 16}px`
                                    : "0px",
                              boxSizing: "border-box",
                            }}
                          />
                        )}
                      </div>
                    )}
                  </DraggableReportElement>
                );
              })}
            </div>

            {elements.length === 0 && (
              <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-300">
                  +
                </div>
                <h3 className="text-sm font-medium text-white/80">
                  Your canvas is ready
                </h3>
                <p className="mt-2 text-xs text-white/40">
                  Add an element from the left panel to get started.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </DragDropProvider>
  );
}
