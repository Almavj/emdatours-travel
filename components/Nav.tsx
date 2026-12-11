"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { BrandMark } from "./BrandMark";

export function Nav({ onPlan }: { onPlan: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-30 px-6 py-6 md:px-12 md:py-8">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between">
        <Link href="/" aria-label="Emda Tours and Travels home"><BrandMark /></Link>
        <nav className="hidden items-center gap-9 md:flex">
          <Link href="/destinations" className="text-[11px] uppercase tracking-[.18em] text-[#F5EFE4]/75 transition hover:text-[#D4A338]">Destinations</Link>
          <a href="#wildlife" className="text-[11px] uppercase tracking-[.18em] text-[#F5EFE4]/75 transition hover:text-[#D4A338]">Wildlife</a>
          <a href="#philosophy" className="text-[11px] uppercase tracking-[.18em] text-[#F5EFE4]/75 transition hover:text-[#D4A338]">Our way</a>
          <button onClick={onPlan} className="border border-[#D4A338]/60 px-5 py-3 text-[10px] uppercase tracking-[.2em] text-[#D4A338] transition hover:bg-[#D4A338] hover:text-[#090B0A]">Plan your journey</button>
        </nav>
        <button className="md:hidden" aria-label="Open menu" onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
      {open && <div className="absolute left-0 right-0 top-full border-y border-[#D4A338]/20 bg-[#090B0A]/95 px-6 py-8 backdrop-blur-xl md:hidden">
        <div className="flex flex-col gap-6 text-sm uppercase tracking-[.15em]">
          <Link href="/destinations" onClick={() => setOpen(false)}>Destinations</Link><a href="#wildlife" onClick={() => setOpen(false)}>Wildlife</a><a href="#philosophy" onClick={() => setOpen(false)}>Our way</a>
          <button onClick={() => { setOpen(false); onPlan(); }} className="w-full border border-[#D4A338] px-5 py-4 text-left text-[#D4A338]">Plan your journey ↗</button>
        </div>
      </div>}
    </header>
  );
}
