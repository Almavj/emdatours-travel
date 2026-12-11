"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Destination } from "@/lib/data";
import { Coordinate, ExpeditionSeal } from "./Decor";

export function DestinationCard({ destination, index = 0 }: { destination: Destination; index?: number }) {
  return <Link href={`/destinations/${destination.slug}`} className="group block">
    <article className="frame relative overflow-hidden bg-[#243626]">
      <div className="relative aspect-[.95] overflow-hidden"><img src={destination.image} alt={destination.title} className="h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-100" /><div className="absolute inset-0 bg-gradient-to-t from-[#090B0A]/90 via-[#090B0A]/10 to-transparent" /><div className="absolute left-4 top-4"><Coordinate>{destination.coordinates} · ELEV. {destination.elevation}</Coordinate></div><div className="absolute right-3 top-3"><ExpeditionSeal label={`${destination.ecosystem.toUpperCase()} • EMDA CURATED • `} /></div><div className="absolute bottom-0 left-0 right-0 p-4 md:p-5"><div className="eyebrow text-[#F5EFE4]/75">0{index + 1} / {destination.ecosystem}</div><h3 className="display mt-2 max-w-[270px] text-3xl leading-[.95] text-[#F5EFE4] md:text-4xl">{destination.title}</h3><div className="mt-4 flex items-center justify-between border-t border-[#F5EFE4]/30 pt-3"><span className="mono text-[10px] text-[#F5EFE4]/75">FROM <b className="font-normal text-[#D4A338]">{destination.price}</b> · {destination.duration}</span><span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4A338]/70 text-[#D4A338] transition group-hover:bg-[#D4A338] group-hover:text-[#090B0A]"><ArrowUpRight size={15} /></span></div></div></div>
    </article>
  </Link>;
}
