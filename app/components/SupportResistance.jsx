export default function SupportResistance({ support, resistance }) {
  return (
    <div className="glass p-6 rounded-3xl border border-slate-700">
      <h2 className="text-lg font-semibold text-slate-400 mb-4">Support & Resistance</h2>
      
      <div className="grid grid-cols-2 gap-8">
        <div>
          <h3 className="text-xs uppercase tracking-widest text-emerald-400 mb-3">SUPPORT</h3>
          {support.map((level, i) => (
            <p key={i} className="text-2xl font-semibold text-emerald-400">₹{level.toFixed(2)}</p>
          ))}
        </div>
        
        <div>
          <h3 className="text-xs uppercase tracking-widest text-rose-400 mb-3">RESISTANCE</h3>
          {resistance.map((level, i) => (
            <p key={i} className="text-2xl font-semibold text-rose-400">₹{level.toFixed(2)}</p>
          ))}
        </div>
      </div>
    </div>
  );
}