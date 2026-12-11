"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { destinations } from "@/lib/data";
import { ConciergeDrawer } from "./ConciergeDrawer";
import { DestinationCard } from "./DestinationCard";
import { BrandMark } from "./BrandMark";
import { ContourField } from "./Decor";

const filters = ["All", "Savannah", "Mountain & savannah", "Coast", "Arid frontier", "Highlands"];

export function DestinationsExplorer() {
  const [filter, setFilter] = useState("All");
  const [plannerOpen, setPlannerOpen] = useState(false);
  const visible = useMemo(() => filter === "All" ? destinations : destinations.filter((destination) => destination.ecosystem === filter), [filter]);
  return <main className="grain min-h-screen bg-[#090B0A]"><header className="relative z-20 flex items-center justify-between px-6 py-5 md:px-12 md:py-6"><Link href="/"><BrandMark /></Link><button onClick={() => setPlannerOpen(true)} className="border border-[#D4A338]/60 px-5 py-3 text-[10px] uppercase tracking-[.2em] text-[#D4A338] transition hover:bg-[#D4A338] hover:text-[#090B0A]">Plan your journey</button></header><section className="relative overflow-hidden px-6 pb-12 pt-8 md:px-12 md:pb-16 md:pt-10"><ContourField /><div className="relative mx-auto max-w-[1200px]"><Link href="/" className="mb-6 flex w-fit items-center gap-3 text-[10px] uppercase tracking-[.18em] text-[#D4A338]"><ArrowLeft size={14} /> Back to journal</Link><div className="grid gap-6 md:grid-cols-[1fr_.55fr] md:items-end"><div><div className="eyebrow">The Emda atlas / 2026</div><h1 className="display mt-4 max-w-4xl text-5xl leading-[.82] md:text-6xl">Go where<br />the map turns <em className="text-[#D4A338]">gold.</em></h1></div><p className="max-w-sm text-sm leading-6 text-[#F5EFE4]/70">Five landscapes, one considered approach. Explore the places, species and seasons behind our signature journeys.</p></div><div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#F5EFE4]/20 pt-4 md:flex-row md:items-center"><div className="flex items-center gap-3"><SlidersHorizontal size={14} className="text-[#D4A338]" /><span className="eyebrow text-[#F5EFE4]/70">Filter by ecosystem</span></div><div className="flex flex-wrap gap-2">{filters.map((item) => <button key={item} onClick={() => setFilter(item)} className={`px-3 py-2 text-[10px] uppercase tracking-[.12em] transition ${filter === item ? "bg-[#D4A338] text-[#090B0A]" : "border border-[#F5EFE4]/25 text-[#F5EFE4]/70 hover:border-[#D4A338] hover:text-[#D4A338]"}`}>{item}</button>)}</div></div><div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{visible.map((destination, index) => <DestinationCard key={destination.slug} destination={destination} index={index} />)}</div><div className="mt-6 flex items-center justify-between border-t border-[#F5EFE4]/15 pt-4"><span className="mono text-[10px] uppercase tracking-[.14em] text-[#F5EFE4]/55">{String(visible.length).padStart(2, "0")} journeys in view</span><span className="mono text-[10px] uppercase tracking-[.14em] text-[#D4A338]">Kenya / East Africa / 2026</span></div></div></section><ConciergeDrawer open={plannerOpen} onClose={() => setPlannerOpen(false)} /></main>;
}
