import { createChart, LineSeries } from "lightweight-charts";
import { useEffect, useRef } from "react";

export default function RSIChart({ data }) {
  const chartRef = useRef(null);

  useEffect(() => {
    if (!data || data.length === 0) return;

    const chart = createChart(chartRef.current, {
      height: 180,
      width: chartRef.current.clientWidth,
      layout: { background: { color: "#0f172a" }, textColor: "#e2e8f0" },
      grid: { vertLines: { color: "#334155" }, horzLines: { color: "#334155" } },
      timeScale: { borderColor: "#334155" },
    });

    const rsiSeries = chart.addSeries(LineSeries, {
      color: "#a855f7",
      lineWidth: 2,
    });

    rsiSeries.setData(data);

    const resize = new ResizeObserver(() => {
      chart.applyOptions({ width: chartRef.current.clientWidth });
    });
    resize.observe(chartRef.current);

    return () => { resize.disconnect(); chart.remove(); };
  }, [data]);

  return (
    <div ref={chartRef} className="w-full rounded-3xl overflow-hidden border border-slate-800" />
  );
}