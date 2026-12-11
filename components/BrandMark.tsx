export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${compact ? "scale-90 origin-left" : ""}`}>
      <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-label="Emda compass mark">
        <circle cx="21" cy="21" r="18.5" stroke="#D4A338" strokeOpacity=".7" />
        <path d="M21 5v32M5 21h32" stroke="#D4A338" strokeOpacity=".32" strokeWidth=".7" />
        <path d="M21 8.5 24 18l9.5 3-9.5 3L21 33.5 18 24l-9.5-3 9.5-3 3-9.5Z" fill="#D4A338" fillOpacity=".12" stroke="#D4A338" strokeWidth="1" />
        <path d="M7.5 27.5c3.3-2.4 6.5-2.6 9.7-.8 2.6 1.5 4.8 1.6 7.2.2 3.3-1.9 6.6-1.6 10.1.9" stroke="#D4A338" strokeWidth="1.1" />
        <circle cx="21" cy="21" r="2" fill="#D4A338" />
      </svg>
      <div className="leading-none">
        <div className="display text-[23px] tracking-[.16em] text-[#F5EFE4]">EMDA</div>
        <div className="mono mt-1 text-[8px] tracking-[.18em] text-[#D4A338]">TOURS &amp; TRAVELS</div>
      </div>
    </div>
  );
}
