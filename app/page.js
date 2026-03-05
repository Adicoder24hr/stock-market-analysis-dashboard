"use client";

import { useEffect, useState } from "react";
import StockSelector from "./components/StockSelector";
import StockChart from "./components/StockChart";
import TrendAnalysis from "./components/TrendAnalysis";
import SupportResistance from "./components/SupportResistance";
import RSIChart from "./components/RSIChart";
import { calculateTrend, calculateSupportResistance, calculateRSI } from "./utils/analysis";

export default function Home() {
  const [selectedStock, setSelectedStock] = useState("RELIANCE.NS");
  const [stockData, setStockData] = useState([]);
  const [range, setRange] = useState("6mo");

  const trend = calculateTrend(stockData);
  const { support, resistance } = calculateSupportResistance(stockData);
  const rsiData = calculateRSI(stockData);
  const currentPrice = stockData.length > 0 ? stockData[stockData.length - 1].close.toFixed(2) : "—";

  useEffect(() => {
    fetch(`/api/stocks?symbol=${selectedStock}&range=${range}`)
      .then(res => res.json())
      .then(data => setStockData(data));
  }, [selectedStock, range]);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 pt-8 pb-6">
        <h1 className="text-5xl font-bold tracking-tighter">Indian Stock Market</h1>
        <p className="text-slate-400 mt-1">Real-time analysis • Technical indicators</p>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-6 mb-8 justify-between">
          <StockSelector selectedStock={selectedStock} setSelectedStock={setSelectedStock} />

          <div className="flex gap-2 flex-wrap">
            {["1mo", "3mo", "6mo", "1y"].map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`timeframe-btn px-5 py-2.5 rounded-2xl text-sm font-medium ${range === r ? "active" : "bg-slate-800 text-slate-300"}`}
              >
                {r.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4 flex items-baseline gap-3">
          <span className="text-6xl font-semibold tabular-nums">{currentPrice}</span>
          <span className="text-slate-400 text-xl">₹ {selectedStock.split(".")[0]}</span>
        </div>

        <div className="glass rounded-3xl p-4 shadow-2xl mb-8">
          <StockChart data={stockData} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <TrendAnalysis trend={trend} />
          <SupportResistance support={support} resistance={resistance} />
        </div>

        <div className="glass p-6 rounded-3xl">
          <h2 className="text-sm uppercase tracking-widest text-slate-400 mb-4">RSI (14)</h2>
          <RSIChart data={rsiData} />
        </div>
      </div>
    </main>
  );
}