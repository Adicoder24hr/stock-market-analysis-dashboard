"use client";

export default function TrendAnalysis({ trend }) {
  const isBullish = trend === "Bullish";

  return (
    <div className="glass p-6 rounded-3xl border border-slate-700">
      <h2 className="text-lg font-semibold text-slate-400 mb-2">TREND ANALYSIS</h2>
      <div className={`text-5xl font-bold tracking-tighter ${isBullish ? "text-green-400" : "text-red-400"}`}>
        {trend} {isBullish ? "↑" : "↓"}
      </div>
    </div>
  );
}