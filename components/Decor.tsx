export function ContourField({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`pointer-events-none absolute inset-0 contours ${className}`} />;
}

export function ExpeditionSeal({ label = "CURATED KENYAN EXPEDITIONS • EMDA TOURS & TRAVELS" }: { label?: string }) {
  return (
    <div aria-hidden className="relative h-24 w-24 shrink-0">
      <svg className="seal-spin absolute inset-0 h-full w-full" viewBox="0 0 100 100">
        <defs><path id="sealPath" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" /></defs>
        <circle cx="50" cy="50" r="34" fill="none" stroke="#D4A338" strokeOpacity=".65" />
        <circle cx="50" cy="50" r="28" fill="none" stroke="#D4A338" strokeOpacity=".25" strokeDasharray="1 4" />
        <text fill="#D4A338" fontSize="5.2" letterSpacing="1.6"><textPath href="#sealPath">{label}</textPath></text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-[#D4A338]"><span className="text-lg">✦</span></div>
    </div>
  );
}

export function Coordinate({ children }: { children: React.ReactNode }) {
  return <span className="mono text-[10px] uppercase tracking-[.13em] text-[#D4A338]">{children}</span>;
}

export function SectionLabel({ number, children, light = false }: { number: string; children: React.ReactNode; light?: boolean }) {
  return <div className={`eyebrow flex items-center gap-3 ${light ? "text-[#243626]" : ""}`}><span className="text-[#C45B33]">{number}</span><span className="h-px w-10 bg-current opacity-60" />{children}</div>;
}
