import {
  Document,
  Heading,
  Text,
  Column,
  Table,
  TableRow,
  TableCell,
  Image,
  Rect,
  Circle,
  Ellipse,
  Polygon,
  Line,
  Svg,
  Path,
  render,
  validate,
} from "@hyper-elements/react";
import type { ReactElement } from "react";
import type { ReportElement } from "./reportTypes";

export function validateNexoraReport(elements: ReportElement[]) {
  const document = createHyperElementsDocument(elements);

  return validate(document);
}

export async function renderNexoraReport(elements: ReportElement[]) {
  const document = createHyperElementsDocument(elements);

  const validation = validate(document);

  if (!validation.valid) {
    return {
      validation,
      rendered: null,
    };
  }

  const rendered = await render(document);

  return {
    validation,
    rendered,
  };
}

export function createHyperElementsDocument(
  elements: ReportElement[],
): ReactElement {
  return (
    <Document
      size="A4"
      orientation="portrait"
      title="Nexora Business Report"
      margin={32}
    >
      <Document.Page
        style={{
          backgroundColor: "#171020",
          gap: 20,
        }}
      >
        {elements.map((element) => {
          switch (element.type) {
            case "heading":
              return (
                <Heading
                  key={element.id}
                  level={1}
                  style={{
                    fontSize: element.fontSize,
                    color: element.color,
                  }}
                >
                  {element.content}
                </Heading>
              );

            case "text":
              return (
                <Text
                  key={element.id}
                  style={{
                    fontSize: element.fontSize,
                    color: element.color,
                  }}
                >
                  {element.content}
                </Text>
              );

            case "statistic":
              return (
                <Column
                  key={element.id}
                  style={{
                    padding: 16,
                    gap: 8,
                    backgroundColor: "#241b32",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 13,
                      color: "#a8a0b8",
                    }}
                  >
                    {element.label ?? element.content}
                  </Text>

                  <Heading
                    level={2}
                    style={{
                      fontSize: element.fontSize,
                      color: element.color,
                    }}
                  >
                    {element.value ?? element.content}
                  </Heading>
                </Column>
              );

            case "bar-chart": {
              const chartData = element.chartData;

              if (!chartData) return null;

              const chartWidth = 500;
              const chartHeight = 240;
              const maxValue = Math.max(...chartData.values, 1);
              const barWidth = 32;
              const gap =
                (chartWidth - chartData.values.length * barWidth) /
                (chartData.values.length + 1);

              return (
                <Column key={element.id} style={{ gap: 10 }}>
                  <Heading
                    level={3}
                    style={{
                      fontSize: element.fontSize,
                      color: element.titleColor ?? element.color,
                    }}
                  >
                    {element.content}
                  </Heading>

                  <Svg
                    width={chartWidth}
                    height={chartHeight}
                    viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                    style={{
                      border: "1px solid #49365f",
                      borderRadius: 10,
                      backgroundColor: "#241b32",
                    }}
                  >
                    {chartData.values.map((value, index) => {
                      const barHeight = (value / maxValue) * 170;
                      const x = gap + index * (barWidth + gap);
                      const y = 185 - barHeight;

                      return (
                        <Rect
                          key={`bar-${index}`}
                          x={x}
                          y={y}
                          width={barWidth}
                          height={barHeight}
                          rx={5}
                          style={{
                            fill: chartData.colors[index] ?? element.color,
                          }}
                        />
                      );
                    })}
                    <Line
                      x1={1}
                      y1={1}
                      x2={499}
                      y2={1}
                      style={{ stroke: "#49365f", strokeWidth: 2 }}
                    />
                    <Line
                      x1={1}
                      y1={1}
                      x2={1}
                      y2={219}
                      style={{ stroke: "#49365f", strokeWidth: 2 }}
                    />
                    <Line
                      x1={1}
                      y1={219}
                      x2={499}
                      y2={219}
                      style={{ stroke: "#49365f", strokeWidth: 2 }}
                    />
                    <Line
                      x1={499}
                      y1={1}
                      x2={499}
                      y2={219}
                      style={{ stroke: "#49365f", strokeWidth: 2 }}
                    />
                  </Svg>
                </Column>
              );
            }

            case "line-chart": {
              const chartData = element.chartData;

              if (!chartData) return null;

              const chartWidth = 500;
              const chartHeight = 240;
              const maxValue = Math.max(...chartData.values, 1);
              const minValue = Math.min(...chartData.values, 0);
              const range = maxValue - minValue || 1;

              const points = chartData.values.map((value, index) => ({
                x:
                  35 + (index * 430) / Math.max(chartData.values.length - 1, 1),
                y: 190 - ((value - minValue) / range) * 150,
              }));

              return (
                <Column key={element.id} style={{ gap: 10 }}>
                  <Heading
                    level={3}
                    style={{
                      fontSize: element.fontSize,
                      color: element.titleColor ?? element.color,
                    }}
                  >
                    {element.content}
                  </Heading>

                  <Svg
                    width={chartWidth}
                    height={chartHeight}
                    viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                    style={{
                      border: "1px solid #49365f",
                      borderRadius: 10,
                      backgroundColor: "#241b32",
                    }}
                  >
                    <Rect
                      x={0}
                      y={0}
                      width={chartWidth}
                      height={chartHeight}
                      rx={10}
                      style={{
                        fill: "#241b32",
                        stroke: "#49365f",
                        strokeWidth: 1,
                      }}
                    />
                    {points.slice(0, -1).map((point, index) => {
                      const nextPoint = points[index + 1];

                      return (
                        <Line
                          key={`line-${index}`}
                          x1={point.x}
                          y1={point.y}
                          x2={nextPoint.x}
                          y2={nextPoint.y}
                          style={{
                            stroke:
                              element.lineColor ??
                              chartData.colors[index] ??
                              element.color,
                            strokeWidth: 3,
                          }}
                        />
                      );
                    })}

                    {points.map((point, index) => (
                      <Circle
                        key={`point-${index}`}
                        cx={point.x}
                        cy={point.y}
                        r={5}
                        style={{
                          fill:
                            chartData.colors[index] ??
                            element.pointColor ??
                            element.color,
                        }}
                      />
                    ))}
                  </Svg>
                </Column>
              );
            }
            case "pie-chart": {
              const chartData = element.chartData;

              if (!chartData) return null;

              const total = chartData.values.reduce(
                (sum, value) => sum + Math.max(0, value),
                0,
              );

              if (total === 0) return null;

              const radius = 85;
              const centerX = 120;
              const centerY = 110;

              let currentAngle = -Math.PI / 2;

              return (
                <Column key={element.id} style={{ gap: 10 }}>
                  <Heading
                    level={3}
                    style={{
                      fontSize: element.fontSize,
                      color: element.titleColor ?? element.color,
                    }}
                  >
                    {element.content}
                  </Heading>

                  <Svg width={500} height={220} viewBox="0 0 500 220">
                    {chartData.values.map((value, index) => {
                      const sliceValue = Math.max(0, value);
                      const angle = (sliceValue / total) * Math.PI * 2;

                      if (angle === 0) return null;

                      const startAngle = currentAngle;
                      const endAngle = currentAngle + angle;

                      const x1 = centerX + radius * Math.cos(startAngle);
                      const y1 = centerY + radius * Math.sin(startAngle);
                      const x2 = centerX + radius * Math.cos(endAngle);
                      const y2 = centerY + radius * Math.sin(endAngle);

                      const largeArc = angle > Math.PI ? 1 : 0;

                      const path = [
                        `M ${centerX} ${centerY}`,
                        `L ${x1} ${y1}`,
                        `A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`,
                        "Z",
                      ].join(" ");

                      currentAngle = endAngle;

                      return (
                        <Path
                          key={`slice-${index}`}
                          d={path}
                          style={{
                            fill: chartData.colors[index] ?? element.color,
                            stroke: "#171020",
                            strokeWidth: 2,
                          }}
                        />
                      );
                    })}
                  </Svg>
                </Column>
              );
            }

            case "table": {
              const tableData = element.tableData;

              if (!tableData) return null;

              return (
                <Table
                  key={element.id}
                  style={{
                    width: "100%",
                    backgroundColor: "#241b32",
                    color: "#ffffff",
                    borderCollapse: "collapse",
                    cellPadding: 10,
                    rowBorder: { width: 1, style: "solid", color: "#49365f" },
                  }}
                >
                  <TableRow header style={{ backgroundColor: "#39264f" }}>
                    {" "}
                    {tableData.headers.map((header, index) => (
                      <TableCell
                        key={`header-${index}`}
                        style={{ padding: 10, color: "#d8b4fe" }}
                      >
                        {header}
                      </TableCell>
                    ))}
                  </TableRow>

                  {tableData.rows.map((row, rowIndex) => (
                    <TableRow key={`row-${rowIndex}`}>
                      {row.map((cell, cellIndex) => (
                        <TableCell
                          key={`cell-${rowIndex}-${cellIndex}`}
                          style={{ padding: 10 }}
                        >
                          {cell}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </Table>
              );
            }
            case "image":
              if (!element.imageSrc) return null;

              return (
                <Image
                  key={element.id}
                  src={element.imageSrc}
                  alt={element.content || "Report image"}
                  title={element.content || "Report image"}
                  style={{
                    width: "100%",
                    maxWidth: "100%",
                  }}
                />
              );
            case "shape": {
              const width = element.width ?? 220;
              const height = element.height ?? 120;
              const fill =
                element.fillMode === "none"
                  ? "none"
                  : (element.fillColor ?? element.color);

              const stroke = element.borderColor ?? "#c4b5fd";
              const strokeWidth = element.borderWidth ?? 1;
              const opacity = (element.opacity ?? 100) / 100;

              const commonProps = {
                fill,
                stroke,
                strokeWidth,
                opacity,
              };

              switch (element.shapeType) {
                case "rectangle":
                case "rounded-rectangle":
                  return (
                    <Rect
                      key={element.id}
                      width={width}
                      height={height}
                      rx={
                        element.shapeType === "rounded-rectangle"
                          ? (element.cornerRadius ?? 16)
                          : 0
                      }
                      {...commonProps}
                    />
                  );

                case "circle":
                  return (
                    <Circle
                      key={element.id}
                      cx={width / 2}
                      cy={height / 2}
                      r={Math.min(width, height) / 2}
                      {...commonProps}
                    />
                  );

                case "ellipse":
                  return (
                    <Ellipse
                      key={element.id}
                      cx={width / 2}
                      cy={height / 2}
                      rx={width / 2}
                      ry={height / 2}
                      {...commonProps}
                    />
                  );

                case "triangle":
                  return (
                    <Polygon
                      key={element.id}
                      points={`${width / 2},0 ${width},${height} 0,${height}`}
                      {...commonProps}
                    />
                  );

                case "horizontal-line":
                  return (
                    <Line
                      key={element.id}
                      x1={0}
                      y1={height / 2}
                      x2={width}
                      y2={height / 2}
                      style={{
                        stroke,
                        strokeWidth,
                        opacity,
                      }}
                    />
                  );

                case "vertical-line":
                  return (
                    <Line
                      key={element.id}
                      x1={width / 2}
                      y1={0}
                      x2={width / 2}
                      y2={height}
                      style={{
                        stroke,
                        strokeWidth,
                        opacity,
                      }}
                    />
                  );

                default:
                  return null;
              }
            }

            default:
              return null;
          }
        })}
      </Document.Page>
    </Document>
  );
}
