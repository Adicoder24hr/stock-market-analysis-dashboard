"use client";

import { useEffect, useRef, useState } from "react";
import { createChart, CandlestickSeries, LineSeries } from "lightweight-charts";

export default function StockChart({ data }) {
  const chartContainerRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || !data || data.length === 0) return;
    console.log("data: ", data);

    const chart = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth,
      height: 520,
      layout: {
        background: { color: "#0f172a" },
        textColor: "#e2e8f0",
      },
      grid: {
        vertLines: { color: "#334155" },
        horzLines: { color: "#334155" },
      },
      crosshair: { mode: 0 },
      timeScale: { borderColor: "#334155" },
    });

    const candlestickSeries = chart.addSeries(CandlestickSeries, {
      upColor: "#22c55e",
      downColor: "#ef4444",
      borderUpColor: "#22c55e",
      borderDownColor: "#ef4444",
      wickUpColor: "#22c55e",
      wickDownColor: "#ef4444",
    });

    const formattedData = data.map((item) => ({
      time: Math.floor(new Date(item.date).getTime() / 1000),
      open: item.open,
      high: item.high,
      low: item.low,
      close: item.close,
    })).filter((item, index, self)=>
        index === self.findIndex(d => d.time === item.time)
    )
    .sort((a,b)=> a.item - b.item);

    const maData = formattedData.map((item, i, arr) => {
      if (i < 10) return null;
      const avg = arr.slice(i - 10, i).reduce((sum, v) => sum + v.close, 0) / 10;
      return { time: item.time, value: avg };
    }).filter(Boolean);

    candlestickSeries.setData(formattedData);

    const maSeries = chart.addSeries(LineSeries, {
      color: "#3b82f6",
      lineWidth: 3,
    });
    maSeries.setData(maData);

    const resizeObserver = new ResizeObserver(() => {
      chart.applyOptions({ width: chartContainerRef.current.clientWidth });
    });
    resizeObserver.observe(chartContainerRef.current);

    return () => {
      resizeObserver.disconnect();
      chart.remove();
    };
  }, [data, mounted]);

  if (!mounted) return <div className="h-[520px] bg-slate-900 rounded-2xl animate-pulse" />;

  return (
    <div ref={chartContainerRef} className="w-full rounded-3xl overflow-hidden border border-slate-800" />
  );
}