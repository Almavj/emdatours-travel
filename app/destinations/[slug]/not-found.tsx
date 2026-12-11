import Link from "next/link";

export default function NotFound() {
  return <main className="flex min-h-screen items-center justify-center bg-[#090B0A] px-6 text-[#F5EFE4]"><div className="text-center"><div className="eyebrow">Off the map</div><h1 className="display mt-6 text-7xl">This trail<br /><em>is quiet.</em></h1><Link href="/destinations" className="mt-8 inline-flex border border-[#D4A338] px-5 py-4 text-[10px] uppercase tracking-[.18em] text-[#D4A338]">Return to the atlas</Link></div></main>;
}
