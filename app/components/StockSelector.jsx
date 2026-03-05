"use client";

export default function StockSelector({ selectedStock, setSelectedStock }) {
  const stocks = [
    { name: "Reliance", symbol: "RELIANCE.NS" },
    { name: "HDFC Bank", symbol: "HDFCBANK.NS" },
    { name: "Infosys", symbol: "INFY.NS" },
    { name: "ITC", symbol: "ITC.NS" },
    { name: "Sun Pharma", symbol: "SUNPHARMA.NS" },
  ];

  return (
    <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
      {stocks.map((stock) => (
        <button
          key={stock.symbol}
          onClick={() => setSelectedStock(stock.symbol)}
          className={`stock-tab px-6 py-3 rounded-2xl text-sm font-semibold whitespace-nowrap active:scale-95
            ${selectedStock === stock.symbol
              ? "active"
              : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
        >
          {stock.name}
        </button>
      ))}
    </div>
  );
}