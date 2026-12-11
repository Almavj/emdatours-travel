"use client";

import Link from "next/link";
import { ArrowDown, ArrowRight, Leaf, MapPin, Pause, Play, Sparkles } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { destinations, wildlife } from "@/lib/data";
import { Coordinate, ExpeditionSeal, SectionLabel } from "./Decor";
import { Nav } from "./Nav";
import { DestinationCard } from "./DestinationCard";
import { ConciergeDrawer } from "./ConciergeDrawer";
import { Footer } from "./Footer";

const heroImageOverrides: Record<string, string> = {
  [destinations[1].slug]: destinations[1].gallery[1],
  [destinations[4].slug]: destinations[4].gallery[1],
};
const kenyaSlides = destinations.map((destination) => ({
  ...destination,
  image: heroImageOverrides[destination.slug] ?? destination.image,
}));

export function HomeExperience() {
  const [plannerOpen, setPlannerOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const activeDestination = kenyaSlides[activeSlide];
  const nextDestination = kenyaSlides[(activeSlide + 1) % kenyaSlides.length];

  useEffect(() => {
    if (carouselPaused || reduceMotion || kenyaSlides.length < 2) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % kenyaSlides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [carouselPaused, reduceMotion]);

  return <main className="grain">

    <section className="relative isolate min-h-[760px] overflow-hidden bg-[#090B0A] md:min-h-[800px]">
      <div className="absolute inset-0 -z-20">
        <AnimatePresence initial={false} mode="sync">
          <motion.img
            key={activeDestination.slug}
            src={activeDestination.image}
            alt=""
            aria-hidden="true"
            initial={reduceMotion ? false : { opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 1.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(9,11,10,.91)_0%,rgba(9,11,10,.76)_43%,rgba(9,11,10,.28)_100%),linear-gradient(0deg,rgba(9,11,10,.72),transparent_40%)]" />
      <Nav onPlan={() => setPlannerOpen(true)} />
      <div className="mx-auto flex min-h-[760px] max-w-[1440px] flex-col px-6 pb-6 pt-28 md:min-h-[800px] md:px-12 md:pb-8 md:pt-28">
        <div className="grid flex-1 items-center gap-8 md:grid-cols-[.95fr_1.05fr] md:gap-4">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeDestination.slug}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: reduceMotion ? 0 : 0.7, ease: "easeOut" }}
              className="relative z-10 max-w-2xl pt-4 md:pt-0"
            >
            <div className="eyebrow flex items-center gap-3"><span className="h-px w-8 bg-[#D4A338]" /> {activeDestination.region} / Kenya</div>
            <h1 className="hero-title mt-5 text-[clamp(3.6rem,7vw,6.8rem)] leading-[.9] text-[#F5EFE4]">Find your<br /><span className="text-[#D4A338]">kind of wild.</span></h1>
            <p className="mt-6 max-w-md text-sm leading-7 text-[#F5EFE4]/80 md:text-base">Private safaris, coastal escapes and local encounters, thoughtfully shaped around the way you want to travel.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button onClick={() => setPlannerOpen(true)} className="flex items-center gap-3 bg-[#D4A338] px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[.16em] text-[#090B0A] transition hover:bg-[#F5EFE4]">Plan your journey <ArrowRight size={14} /></button>
              <Link href="/destinations" className="flex items-center gap-3 border border-[#F5EFE4]/55 px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[.16em] text-[#F5EFE4] transition hover:border-[#D4A338] hover:text-[#D4A338]">Explore Kenya</Link>
            </div>
            <div className="mt-8 grid max-w-lg grid-cols-3 gap-3 border-t border-[#F5EFE4]/25 pt-4">
              <div><Leaf size={16} className="text-[#D4A338]" /><div className="mt-2 text-[9px] uppercase tracking-[.12em] text-[#F5EFE4]/80">Locally guided</div></div>
              <div><Sparkles size={16} className="text-[#D4A338]" /><div className="mt-2 text-[9px] uppercase tracking-[.12em] text-[#F5EFE4]/80">Made personal</div></div>
              <div><MapPin size={16} className="text-[#D4A338]" /><div className="mt-2 text-[9px] uppercase tracking-[.12em] text-[#F5EFE4]/80">Rooted in place</div></div>
            </div>
            </motion.div>
          </AnimatePresence>

          <div className="relative mx-auto mt-2 h-[310px] w-full max-w-[500px] md:mt-0 md:h-[460px]">
            <div className="absolute right-[4%] top-[8%] h-[78%] w-[72%] rotate-[10deg] overflow-hidden border border-white/60 bg-[#F5EFE4] p-2 shadow-2xl shadow-black/40">
              <img src={nextDestination.image} alt="" aria-hidden="true" className="h-full w-full object-cover" />
              <div className="absolute inset-x-2 bottom-2 bg-[#090B0A]/70 px-3 py-2 text-[9px] uppercase tracking-[.15em] text-white">{nextDestination.title} / {nextDestination.region}</div>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeDestination.slug}
                initial={reduceMotion ? false : { opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, x: -18 }}
                transition={{ duration: reduceMotion ? 0 : 0.65, ease: "easeOut" }}
                className="absolute left-[7%] top-[2%] z-10 w-[77%]"
              >
                <Link href={`/destinations/${activeDestination.slug}`} className="group block rotate-[-4deg] border border-white/70 bg-[#F5EFE4] p-2 shadow-2xl shadow-black/50 transition duration-500 hover:-translate-y-2 hover:rotate-[-2deg]">
                  <div className="relative aspect-[.94] overflow-hidden bg-[#243626]">
                    <img src={activeDestination.image} alt={activeDestination.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090B0A]/90 via-transparent to-[#090B0A]/10" />
                    <span className="absolute left-4 top-4 border border-white/45 bg-[#090B0A]/20 px-3 py-2 text-[8px] uppercase tracking-[.16em] text-white backdrop-blur-sm">0{activeSlide + 1} / Signature journey</span>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="mono text-[8px] uppercase tracking-[.14em] text-[#D4A338]">{activeDestination.region} · {activeDestination.duration}</div>
                      <h2 className="display mt-2 text-3xl leading-[.92] text-white md:text-4xl">{activeDestination.title}</h2>
                    </div>
                  </div>
                  <div className="flex items-center justify-between px-3 py-3 text-[#090B0A]">
                    <span className="mono text-[9px] uppercase tracking-[.1em]">From <b className="text-[#9b7127]">{activeDestination.price}</b> / person</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4A338] transition group-hover:bg-[#243626] group-hover:text-white"><ArrowRight size={14} /></span>
                  </div>
                </Link>
              </motion.div>
            </AnimatePresence>
            <div className="absolute bottom-[5%] right-0 z-20 flex items-center gap-3 border border-[#D4A338]/65 bg-[#090B0A]/90 px-4 py-3 shadow-xl backdrop-blur-md">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D4A338] text-[#090B0A]"><MapPin size={17} /></span>
              <span><span className="block mono text-[8px] uppercase tracking-[.14em] text-[#D4A338]">Your next story</span><span className="mt-1 block text-xs text-[#F5EFE4]">Starts in Kenya</span></span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[#F5EFE4]/25 pt-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2" role="group" aria-label="Choose a featured Kenya journey">
              {kenyaSlides.map((destination, index) => (
                <button
                  key={destination.slug}
                  type="button"
                  aria-label={`Show ${destination.title}`}
                  aria-pressed={index === activeSlide}
                  onClick={() => setActiveSlide(index)}
                  className={`h-2 rounded-full transition-all duration-500 ${index === activeSlide ? "w-8 bg-[#D4A338]" : "w-2 bg-[#F5EFE4]/45 hover:bg-[#F5EFE4]/80"}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setCarouselPaused((paused) => !paused)}
              aria-label={carouselPaused ? "Play featured journeys" : "Pause featured journeys"}
              aria-pressed={carouselPaused}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#F5EFE4]/35 text-[#F5EFE4]/75 transition hover:border-[#D4A338] hover:text-[#D4A338]"
            >
              {carouselPaused ? <Play size={11} /> : <Pause size={11} />}
            </button>
            <span className="mono hidden text-[9px] uppercase tracking-[.14em] text-[#F5EFE4]/65 sm:inline">{activeDestination.region} · {activeDestination.coordinates}</span>
          </div>
          <span className="mono text-[9px] uppercase tracking-[.14em] text-[#D4A338]">A considered way into the wild</span>
        </div>
      </div>
      {!reduceMotion && <motion.div
        animate={{ y: [0, 7, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        className="absolute bottom-[4.2rem] left-1/2 hidden -translate-x-1/2 text-[#F5EFE4]/65 md:block"
        aria-hidden="true"
      ><ArrowDown size={18} /></motion.div>}
    </section>

    <section id="philosophy" className="bg-[#F5EFE4] px-6 py-12 text-[#090B0A] md:px-12 md:py-16"><div className="mx-auto grid max-w-[1200px] gap-8 md:grid-cols-[.72fr_1.28fr] md:items-start"><div><SectionLabel number="01 / Our way">Safari, with a point of view</SectionLabel><div className="mt-8 hidden md:block"><ExpeditionSeal label="TIME / TEXTURE / TASTE / EMDA / " /></div></div><div><h2 className="display max-w-3xl text-4xl leading-[.86] md:text-6xl">Not a package.<br />A <em>point of view.</em></h2><p className="mt-6 max-w-2xl text-sm leading-7 text-[#090B0A]/70 md:text-base">The most memorable journeys are built from the margins: the extra hour beneath an acacia, a guide who knows which ridge catches the last light, a salt-wind afternoon with nowhere else to be.</p><div className="mt-7 grid gap-4 border-t border-[#090B0A]/20 pt-4 sm:grid-cols-3"><div><Leaf size={17} className="text-[#C45B33]" /><div className="mt-3 text-[10px] uppercase tracking-[.14em]">Local by design</div></div><div><Sparkles size={17} className="text-[#C45B33]" /><div className="mt-3 text-[10px] uppercase tracking-[.14em]">Slowly considered</div></div><div><MapPin size={17} className="text-[#C45B33]" /><div className="mt-3 text-[10px] uppercase tracking-[.14em]">Alive to place</div></div></div></div></div></section>

    <section className="bg-[#090B0A] px-6 py-12 md:px-12 md:py-16"><div className="mx-auto max-w-[1200px]"><div className="flex items-end justify-between gap-6"><div><SectionLabel number="02 / Signature journeys">Three ways into Kenya</SectionLabel><h2 className="display mt-4 text-4xl leading-[.86] md:text-6xl">Three ways<br /><em>into Kenya.</em></h2></div><Link href="/destinations" className="hidden items-center gap-2 text-[10px] uppercase tracking-[.16em] text-[#D4A338] sm:flex">View all journeys <ArrowRight size={14} /></Link></div><div className="mt-8 grid gap-4 md:grid-cols-3">{destinations.slice(0, 3).map((destination, index) => <DestinationCard key={destination.slug} destination={destination} index={index} />)}</div></div></section>

    <section id="wildlife" className="bg-[#243626] px-6 py-11 text-[#F5EFE4] md:px-12 md:py-14"><div className="mx-auto max-w-[1200px]"><div className="flex flex-col justify-between gap-4 border-b border-[#F5EFE4]/15 pb-5 sm:flex-row sm:items-end"><div><SectionLabel number="03 / Field notes">The living archive</SectionLabel><h2 className="display mt-3 text-4xl leading-[.86] md:text-5xl">Look closer.</h2></div><p className="max-w-xs text-sm leading-6 text-[#F5EFE4]/65">Five landscapes, rare species and the quiet details that stay with you.</p></div><div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">{wildlife.map((animal) => <Link href="/destinations" key={animal.name} className="group relative overflow-hidden"><div className="aspect-[.9] overflow-hidden"><img src={animal.image} alt={animal.name} className="h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-100" /><div className="absolute inset-0 bg-gradient-to-t from-[#090B0A]/85 to-transparent" /><div className="absolute bottom-3 left-3 right-3"><div className="mono text-[8px] uppercase tracking-[.12em] text-[#D4A338]">{animal.latin}</div><div className="mt-1 text-sm">{animal.name}</div></div></div></Link>)}</div><div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F5EFE4]/15 pt-4"><div className="flex items-center gap-3"><Coordinate>5 ecosystems · 1 instinct</Coordinate></div><Link href="/destinations" className="flex items-center gap-2 text-[10px] uppercase tracking-[.16em] text-[#D4A338]">Open the atlas <ArrowRight size={14} /></Link></div></div></section>

    <section className="bg-[#D4A338] px-6 py-11 text-[#090B0A] md:px-12 md:py-14"><div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 md:flex-row md:items-end"><div><div className="eyebrow text-[#090B0A]/60">04 / Begin gently</div><h2 className="display mt-3 text-5xl leading-[.84] md:text-6xl">Make this<br /><em>your story.</em></h2></div><div className="max-w-xs"><p className="text-sm leading-6 text-[#090B0A]/70">Tell us what you want to remember. We’ll shape the first chapter.</p><button onClick={() => setPlannerOpen(true)} className="mt-4 flex items-center gap-3 border border-[#090B0A] px-5 py-3.5 text-[10px] uppercase tracking-[.17em]">Start a conversation <ArrowRight size={14} /></button></div></div></section>

    <Footer onPlan={() => setPlannerOpen(true)} /><ConciergeDrawer open={plannerOpen} onClose={() => setPlannerOpen(false)} />
  </main>;
}
