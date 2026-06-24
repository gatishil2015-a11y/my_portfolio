"use client";

const items = [
  "SUPPLY CHAIN", "POWER BI", "ORACLE ERP", "SQL", "TABLEAU",
  "INVENTORY PLANNING", "AWS", "AZURE", "DATA ANALYTICS",
  "DEMAND FORECASTING", "PROCUREMENT", "KPI REPORTING",
  "LOGISTICS", "WAREHOUSE OPS", "EXCEL", "DAX",
];

export default function Marquee() {
  const row = items.map((item, i) => (
    <span key={i} className="flex items-center gap-8 px-4">
      <span className="text-white/[0.06] text-sm font-bold tracking-[0.3em] uppercase whitespace-nowrap">
        {item}
      </span>
      <span className="w-1.5 h-1.5 rounded-full bg-white/[0.06] flex-shrink-0" />
    </span>
  ));

  return (
    <div className="py-8 overflow-hidden border-y border-white/[0.04]">
      <div className="marquee-track">
        <div className="flex">{row}</div>
        <div className="flex">{row}</div>
      </div>
    </div>
  );
}
