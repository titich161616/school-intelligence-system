"use client";
import React from "react";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";

const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const FONT = "Outfit, sans-serif";
const PALETTE = ["#465fff", "#12b76a", "#f79009", "#9b8afb", "#36bffa", "#f04438"];

/* ---- Line / area trend ------------------------------------------- */
export function LineTrend({
  categories,
  series,
  height = 240,
  colors = PALETTE,
  area = true,
}: {
  categories: string[];
  series: { name: string; data: number[] }[];
  height?: number;
  colors?: string[];
  area?: boolean;
}) {
  const options: ApexOptions = {
    colors,
    chart: { fontFamily: FONT, type: area ? "area" : "line", height, toolbar: { show: false } },
    stroke: { curve: "smooth", width: 2.5 },
    fill: area
      ? { type: "gradient", gradient: { opacityFrom: 0.35, opacityTo: 0, stops: [0, 100] } }
      : { type: "solid", opacity: 1 },
    dataLabels: { enabled: false },
    grid: { borderColor: "#f1f1f4", strokeDashArray: 4, yaxis: { lines: { show: true } } },
    markers: { size: 0, hover: { size: 5 } },
    xaxis: {
      categories,
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: "#98a2b3", fontSize: "12px" } },
    },
    yaxis: { labels: { style: { colors: "#98a2b3", fontSize: "12px" } } },
    legend: { show: series.length > 1, position: "top", horizontalAlign: "left", fontFamily: FONT },
    tooltip: { x: { show: true } },
  };
  return <ReactApexChart options={options} series={series} type={area ? "area" : "line"} height={height} />;
}

/* ---- Bar (vertical or horizontal) -------------------------------- */
export function BarCompare({
  categories,
  series,
  height = 240,
  horizontal = false,
  colors = PALETTE,
  stacked = false,
  distributed = false,
}: {
  categories: string[];
  series: { name: string; data: number[] }[];
  height?: number;
  horizontal?: boolean;
  colors?: string[];
  stacked?: boolean;
  distributed?: boolean;
}) {
  const options: ApexOptions = {
    colors,
    chart: { fontFamily: FONT, type: "bar", height, stacked, toolbar: { show: false } },
    plotOptions: {
      bar: { horizontal, distributed, borderRadius: 5, borderRadiusApplication: "end", columnWidth: "45%", barHeight: "60%" },
    },
    dataLabels: { enabled: false },
    grid: { borderColor: "#f1f1f4", strokeDashArray: 4 },
    xaxis: {
      categories,
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: "#98a2b3", fontSize: "12px" } },
    },
    yaxis: { labels: { style: { colors: "#98a2b3", fontSize: "12px" } } },
    legend: { show: series.length > 1 && !distributed, position: "top", horizontalAlign: "left", fontFamily: FONT },
    fill: { opacity: 1 },
    tooltip: { y: { formatter: (v) => `${v}` } },
  };
  return <ReactApexChart options={options} series={series} type="bar" height={height} />;
}

/* ---- Radial gauge (single value) --------------------------------- */
export function RadialGauge({
  value,
  label,
  height = 240,
  color = "#465fff",
}: {
  value: number;
  label?: string;
  height?: number;
  color?: string;
}) {
  const options: ApexOptions = {
    colors: [color],
    chart: { fontFamily: FONT, type: "radialBar", height, sparkline: { enabled: true } },
    plotOptions: {
      radialBar: {
        startAngle: -135,
        endAngle: 135,
        hollow: { size: "68%" },
        track: { background: "#eef0f4", strokeWidth: "100%" },
        dataLabels: {
          name: { show: !!label, offsetY: 22, color: "#98a2b3", fontSize: "13px" },
          value: { fontSize: "30px", fontWeight: 700, offsetY: -10, color: "#1d2939", formatter: (v) => `${v}%` },
        },
      },
    },
    fill: { type: "solid", colors: [color] },
    stroke: { lineCap: "round" },
    labels: label ? [label] : [],
  };
  return <ReactApexChart options={options} series={[value]} type="radialBar" height={height} />;
}

/* ---- Radar (topic mastery) --------------------------------------- */
export function RadarMastery({
  categories,
  series,
  height = 300,
  colors = PALETTE,
}: {
  categories: string[];
  series: { name: string; data: number[] }[];
  height?: number;
  colors?: string[];
}) {
  const options: ApexOptions = {
    colors,
    chart: { fontFamily: FONT, type: "radar", height, toolbar: { show: false } },
    stroke: { width: 2 },
    fill: { opacity: 0.2 },
    markers: { size: 3 },
    dataLabels: { enabled: false },
    xaxis: { categories, labels: { style: { colors: Array(categories.length).fill("#667085"), fontSize: "12px" } } },
    yaxis: { show: false, max: 100, min: 0 },
    legend: { show: series.length > 1, position: "top", fontFamily: FONT },
  };
  return <ReactApexChart options={options} series={series} type="radar" height={height} />;
}

/* ---- Donut / pie ------------------------------------------------- */
export function DonutChart({
  labels,
  series,
  height = 240,
  colors = PALETTE,
  total,
}: {
  labels: string[];
  series: number[];
  height?: number;
  colors?: string[];
  total?: string;
}) {
  const options: ApexOptions = {
    colors,
    labels,
    chart: { fontFamily: FONT, type: "donut", height },
    stroke: { width: 0 },
    dataLabels: { enabled: false },
    legend: { position: "bottom", fontFamily: FONT, fontSize: "12px", markers: { strokeWidth: 0 } },
    plotOptions: {
      pie: {
        donut: {
          size: "70%",
          labels: {
            show: true,
            total: { show: true, label: "Total", formatter: () => total ?? `${series.reduce((a, b) => a + b, 0)}` },
          },
        },
      },
    },
  };
  return <ReactApexChart options={options} series={series} type="donut" height={height} />;
}

/* ---- Tiny sparkline (inline SVG) --------------------------------- */
export function Sparkline({ data, color = "#465fff", width = 88, height = 28 }: { data: number[]; color?: string; width?: number; height?: number }) {
  if (!data.length) return null;
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * (width - 2) + 1;
    const y = height - 2 - ((v - min) / range) * (height - 4);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return (
    <svg width={width} height={height} className="overflow-visible">
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ---- Scatter / quadrant (coverage vs outcome) -------------------- */
export function ScatterPlot({
  series,
  xTitle,
  yTitle,
  height = 320,
  colors = PALETTE,
}: {
  series: { name: string; data: { x: number; y: number; label?: string }[] }[];
  xTitle?: string;
  yTitle?: string;
  height?: number;
  colors?: string[];
}) {
  const options: ApexOptions = {
    colors,
    chart: { fontFamily: FONT, type: "scatter", height, toolbar: { show: false }, zoom: { enabled: false } },
    grid: { borderColor: "#f1f1f4", strokeDashArray: 4, xaxis: { lines: { show: true } } },
    xaxis: { min: 0, max: 100, tickAmount: 5, title: { text: xTitle, style: { color: "#98a2b3", fontWeight: 500 } }, labels: { style: { colors: "#98a2b3" } }, axisBorder: { show: false } },
    yaxis: { min: 0, max: 100, tickAmount: 5, title: { text: yTitle, style: { color: "#98a2b3", fontWeight: 500 } }, labels: { style: { colors: "#98a2b3" } } },
    markers: { size: 7, strokeWidth: 0 },
    legend: { show: true, position: "bottom", fontFamily: FONT, markers: { strokeWidth: 0 } },
    tooltip: { custom: ({ seriesIndex, dataPointIndex, w }) => {
      const p = w.config.series[seriesIndex].data[dataPointIndex];
      return `<div style="padding:6px 10px;font-size:12px"><strong>${p.label ?? ""}</strong><br/>Coverage ${p.x}% · Outcome ${p.y}%</div>`;
    } },
  };
  return <ReactApexChart options={options} series={series} type="scatter" height={height} />;
}

/* ---- Simple CSS heatmap (topic mastery grid) --------------------- */
export function MasteryHeatmap({
  rows,
}: {
  rows: { label: string; cells: { v: number; t?: string }[] }[];
}) {
  const colorFor = (v: number) => {
    if (v >= 80) return "bg-success-500 text-white";
    if (v >= 65) return "bg-success-200 text-success-700 dark:text-success-100";
    if (v >= 50) return "bg-warning-200 text-orange-700 dark:text-orange-200";
    if (v >= 35) return "bg-warning-400 text-white";
    return "bg-error-400 text-white";
  };
  return (
    <div className="space-y-2">
      {rows.map((r) => (
        <div key={r.label} className="flex items-center gap-3">
          <span className="w-28 shrink-0 truncate text-xs text-gray-500 dark:text-gray-400">{r.label}</span>
          <div className="flex flex-1 gap-1.5">
            {r.cells.map((c, i) => (
              <div
                key={i}
                title={c.t ? `${c.t}: ${c.v}%` : `${c.v}%`}
                className={`flex h-8 flex-1 items-center justify-center rounded-md text-[11px] font-semibold ${colorFor(c.v)}`}
              >
                {c.v}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
