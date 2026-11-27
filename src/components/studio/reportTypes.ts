export type ElementType =
  | "heading"
  | "text"
  | "statistic"
  | "bar-chart"
  | "line-chart"
  | "pie-chart"
  | "table"
  | "image"
  | "shape";

export type ShapeType =
  | "rectangle"
  | "rounded-rectangle"
  | "circle"
  | "ellipse"
  | "triangle"
  | "horizontal-line"
  | "vertical-line";

export interface TableData {
  headers: string[];
  rows: string[][];
  columnWidths?: number[];
}

export interface TableStyle {
  headerBackground: string;
  headerColor: string;
  cellBackground: string;
  cellColor: string;
  borderColor: string;
  borderWidth: number;
  cellPadding: number;
}

export interface ChartData {
  labels: string[];
  values: number[];
  colors: string[];
}
export const defaultChartColors = [
  "#8b5cf6",
  "#a78bfa",
  "#c4b5fd",
  "#ec4899",
  "#6366f1",
  "#06b6d4",
  "#f59e0b",
  "#10b981",
];

export const defaultChartData: ChartData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  values: [120, 190, 150, 240, 210, 300],
  colors: [...defaultChartColors],
};

export function normalizeChartData(chartData?: ChartData): ChartData {
  const source = chartData ?? defaultChartData;

  const labels = source.labels?.length ? [...source.labels] : ["Category 1"];

  const values = labels.map((_, index) => {
    const value = source.values?.[index] ?? 0;
    return Number.isFinite(Number(value)) ? Number(value) : 0;
  });

  const colors = labels.map(
    (_, index) =>
      source.colors?.[index] ??
      defaultChartColors[index % defaultChartColors.length],
  );

  return { labels, values, colors };
}
export interface ReportElement {
  id: string;
  type: ElementType;
  content: string;
  label?: string;
  value?: string;
  color: string;
  fontSize: number;
  shapeType?: ShapeType;
  fillMode?: "solid" | "none";
  fillColor?: string;
  borderColor?: string;
  borderWidth?: number;
  opacity?: number;
  cornerRadius?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  scale?: number;
  tableData?: TableData;
  tableStyle?: TableStyle;
  chartData?: ChartData;
  imageSrc?: string;
  titleColor?: string;
  lineColor?: string;
  pointColor?: string;
}

export const initialElements: ReportElement[] = [
  {
    id: "heading-1",
    type: "heading",
    content: "Your business, in perspective.",
    color: "#ffffff",
    fontSize: 34,
  },
  {
    id: "text-1",
    type: "text",
    content:
      "A clear overview of your business performance, growth and opportunities this month.",
    color: "#a8a0b8",
    fontSize: 14,
  },
  {
    id: "stat-1",
    type: "statistic",
    content: "Total Revenue",
    label: "Total Revenue",
    value: "$48,290",
    color: "#ffffff",
    fontSize: 25,
  },
  {
    id: "stat-2",
    type: "statistic",
    content: "Active Customers",
    label: "Active Customers",
    value: "2,840",
    color: "#ffffff",
    fontSize: 25,
  },
  {
    id: "stat-3",
    type: "statistic",
    content: "Conversion Rate",
    label: "Conversion Rate",
    value: "6.24%",
    color: "#ffffff",
    fontSize: 25,
  },
  {
    id: "stat-4",
    type: "statistic",
    content: "Growth",
    label: "Growth",
    value: "18.6%",
    color: "#ffffff",
    fontSize: 25,
  },
  {
    id: "chart-1",
    type: "bar-chart",
    content: "Performance overview",
    color: "#a78bfa",
    fontSize: 16,
    chartData: defaultChartData,
  },
];

export function createElement(type: ElementType): ReportElement {
  const defaults: Record<ElementType, Omit<ReportElement, "id" | "type">> = {
    heading: {
      content: "New Heading",
      color: "#ffffff",
      fontSize: 28,
    },
    text: {
      content: "Start writing your report here...",
      color: "#a8a0b8",
      fontSize: 14,
    },
    statistic: {
      content: "New Statistic",
      label: "New Statistic",
      value: "0",
      color: "#ffffff",
      fontSize: 25,
    },
    "bar-chart": {
      content: "Bar Chart",
      color: "#a78bfa",
      fontSize: 16,
      chartData: defaultChartData,
    },
    "line-chart": {
      content: "Line Chart",
      color: "#a78bfa",
      fontSize: 16,
      chartData: defaultChartData,
    },
    "pie-chart": {
      content: "Pie Chart",
      color: "#a78bfa",
      fontSize: 16,
      chartData: defaultChartData,
    },
    table: {
      content: "Performance Report",
      color: "#ffffff",
      fontSize: 14,
      tableData: {
        headers: ["Category", "Value", "Growth"],
        rows: [
          ["Revenue", "$48,290", "+12.8%"],
          ["Customers", "2,840", "+8.4%"],
        ],
      },
      tableStyle: {
        headerBackground: "#2b2040",
        headerColor: "#c4b5fd",
        cellBackground: "#171020",
        cellColor: "#ffffff",
        borderColor: "#49366a",
        borderWidth: 1,
        cellPadding: 12,
      },
    },
    image: {
      content: "Image placeholder",
      color: "#ffffff",
      fontSize: 14,
    },
    shape: {
      content: "Shape",
      color: "#8b5cf6",
      fontSize: 14,
      shapeType: "rounded-rectangle",
      fillMode: "solid",
      fillColor: "#8b5cf6",
      borderColor: "#c4b5fd",
      borderWidth: 1,
      opacity: 100,
      cornerRadius: 16,
      width: 220,
      height: 120,
      scale: 1,
    },
  };

  return {
    id: crypto.randomUUID(),
    type,
    ...defaults[type],
  };
}
