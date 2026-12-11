import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowDown, ArrowRight, Award, MapPin, Pause, Play, Star, Users } from 'lucide-react';
import { useDestinationCatalog } from '../contexts/DestinationCatalog';

interface HeroImage {
  src: string;
  title: string;
  location: string;
  slug: string;
  duration: string;
  price: number;
}

interface HeroProps {
  onQuizOpen?: () => void;
}

const Hero = ({ onQuizOpen }: HeroProps) => {
  const { destinations } = useDestinationCatalog();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const featuredSlugs = ['maasai-mara', 'amboseli', 'diani-beach', 'mount-kenya', 'lake-naivasha'];
  const featuredDestinations = featuredSlugs.flatMap(slug => {
    const destination = destinations.find(item => item.slug === slug);
    return destination ? [destination] : [];
  });
  const orderedDestinations = [
    ...featuredDestinations,
    ...destinations.filter(item => !featuredDestinations.some(featured => featured.slug === item.slug)),
  ].slice(0, 5);
  const heroImages: HeroImage[] = orderedDestinations.map(destination => ({
    src: destination.images[0] || destination.fallbackImage || destination.image || '',
    title: destination.name,
    location: destination.location.address || 'Kenya',
    slug: destination.slug,
    duration: destination.duration,
    price: destination.price,
  }));
  const slideIndex = heroImages.length ? currentIndex % heroImages.length : 0;
  const current = heroImages[slideIndex];
  const next = heroImages[(slideIndex + 1) % heroImages.length];

  useEffect(() => {
    if (currentIndex >= heroImages.length && heroImages.length > 0) setCurrentIndex(0);
  }, [currentIndex, heroImages.length]);

  useEffect(() => {
    if (isPaused || reduceMotion || heroImages.length < 2) return;
    const interval = window.setInterval(() => {
      setCurrentIndex((index) => (index + 1) % heroImages.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, [heroImages.length, isPaused, reduceMotion]);

  if (!current || !next) {
    return (
      <section className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-gray-950 px-6 pt-24 text-white md:min-h-[760px]">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,15,12,.92),rgba(8,15,12,.45)),url('https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&q=85')] bg-cover bg-center" />
        <div className="mx-auto w-full max-w-7xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[.2em] text-amber-300">Emda Tours and Travel · Kenya</p>
          <h1 className="max-w-3xl text-5xl font-black uppercase leading-[.95] tracking-tight md:text-7xl">Your Kenya journey starts here.</h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/80">Discover thoughtful safaris, coastal escapes and local experiences, shaped around you.</p>
          <Link href="/destinations" className="mt-8 inline-flex items-center gap-3 bg-amber-500 px-5 py-3.5 text-xs font-bold uppercase tracking-[.12em] text-gray-950 transition hover:bg-amber-400">
            Explore Kenya <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="relative isolate min-h-[760px] overflow-hidden bg-gray-950 md:min-h-[780px]">
      <div className="absolute inset-0 -z-20">
        <AnimatePresence initial={false} mode="sync">
          <motion.img
            key={current.slug}
            src={current.src}
            alt=""
            aria-hidden="true"
            initial={reduceMotion ? false : { opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 1.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,15,12,.92)_0%,rgba(8,15,12,.78)_43%,rgba(8,15,12,.3)_100%),linear-gradient(0deg,rgba(8,15,12,.78),transparent_42%)]" />

      <div className="relative mx-auto flex min-h-[760px] max-w-7xl flex-col px-6 pb-6 pt-36 md:min-h-[780px] md:px-12 md:pb-8 md:pt-32">
        <div className="grid flex-1 items-center gap-8 md:grid-cols-[.95fr_1.05fr] md:gap-4">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.slug}
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: reduceMotion ? 0 : 0.75, ease: 'easeOut' }}
              className="relative z-10 max-w-2xl"
            >
              <div className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.2em] text-amber-300">
                <MapPin className="h-4 w-4" />
                <span>{current.location} · Kenya</span>
              </div>
              <h1 className="text-[clamp(3.5rem,7vw,6.6rem)] font-black uppercase leading-[.9] tracking-[-.055em] text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Find your<br />
                <span className="text-amber-400">kind of wild.</span>
              </h1>
              <p className="mt-6 max-w-md text-sm leading-7 text-white/80 md:text-base">
                Private safaris, coastal escapes and local encounters, thoughtfully shaped around the way you want to travel.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/destinations"
                  className="group inline-flex items-center justify-center gap-3 bg-amber-500 px-5 py-3.5 text-xs font-bold uppercase tracking-[.12em] text-gray-950 transition hover:bg-amber-400"
                >
                  Explore Kenya
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <button
                  onClick={onQuizOpen}
                  className="inline-flex items-center justify-center gap-3 border border-white/55 bg-white/10 px-5 py-3.5 text-xs font-bold uppercase tracking-[.12em] text-white backdrop-blur-md transition hover:border-amber-300 hover:bg-white/15"
                >
                  <span aria-hidden="true">✦</span>
                  Find my Kenya trip
                </button>
              </div>
              <div className="mt-8 grid max-w-lg grid-cols-3 gap-3 border-t border-white/25 pt-4">
                <div>
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <div className="mt-2 text-[9px] font-semibold uppercase tracking-[.12em] text-white/80">Highly rated</div>
                </div>
                <div>
                  <Users className="h-4 w-4 text-amber-400" />
                  <div className="mt-2 text-[9px] font-semibold uppercase tracking-[.12em] text-white/80">Local guides</div>
                </div>
                <div>
                  <Award className="h-4 w-4 text-amber-400" />
                  <div className="mt-2 text-[9px] font-semibold uppercase tracking-[.12em] text-white/80">Kenya specialists</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="relative mx-auto mt-2 h-[310px] w-full max-w-[500px] md:mt-0 md:h-[450px]">
            <motion.div
              key={`next-${next.slug}`}
              initial={reduceMotion ? false : { opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.8 }}
              className="absolute right-[4%] top-[8%] h-[78%] w-[72%] rotate-[10deg] overflow-hidden border border-white/60 bg-white p-2 shadow-2xl shadow-black/40"
            >
              <img src={next.src} alt="" aria-hidden="true" className="h-full w-full object-cover" />
              <div className="absolute inset-x-2 bottom-2 bg-gray-950/75 px-3 py-2 text-[9px] uppercase tracking-[.15em] text-white">
                {next.title} / {next.location}
              </div>
            </motion.div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.slug}
                initial={reduceMotion ? false : { opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, x: -18 }}
                transition={{ duration: reduceMotion ? 0 : 0.65, ease: 'easeOut' }}
                className="absolute left-[7%] top-[2%] z-10 w-[77%]"
              >
                <Link
                  href={`/destinations/${current.slug}`}
                  className="group block rotate-[-4deg] border border-white/75 bg-[#fffaf0] p-2 shadow-2xl shadow-black/50 transition duration-500 hover:-translate-y-2 hover:rotate-[-2deg]"
                >
                  <div className="relative aspect-[.94] overflow-hidden bg-emerald-950">
                    <img src={current.src} alt={current.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/10" />
                    <span className="absolute left-4 top-4 border border-white/45 bg-black/25 px-3 py-2 text-[8px] uppercase tracking-[.16em] text-white backdrop-blur-sm">
                      0{slideIndex + 1} / Kenya, considered
                    </span>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="text-[8px] font-medium uppercase tracking-[.15em] text-amber-300">{current.location} · {current.duration}</div>
                      <h2 className="mt-2 text-3xl font-semibold leading-[.98] text-white md:text-4xl" style={{ fontFamily: 'Georgia, serif' }}>{current.title}</h2>
                    </div>
                  </div>
                  <div className="flex items-center justify-between px-3 py-3 text-gray-950">
                    <span className="text-[9px] font-semibold uppercase tracking-[.1em]">From <b className="text-amber-700">${current.price.toLocaleString()}</b> / person</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-400 transition group-hover:bg-emerald-900 group-hover:text-white"><ArrowRight size={14} /></span>
                  </div>
                </Link>
              </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-[5%] right-0 z-20 flex items-center gap-3 border border-amber-400/65 bg-gray-950/90 px-4 py-3 shadow-xl backdrop-blur-md">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-400 text-gray-950"><MapPin size={17} /></span>
              <span>
                <span className="block text-[8px] font-semibold uppercase tracking-[.14em] text-amber-300">Your next story</span>
                <span className="mt-1 block text-xs text-white">Starts in Kenya</span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/25 pt-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2" role="group" aria-label="Choose a featured Kenya journey">
              {heroImages.map((image, index) => (
                <button
                  key={image.slug}
                  type="button"
                  aria-label={`Show ${image.title}`}
                  aria-pressed={index === slideIndex}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all duration-500 ${index === slideIndex ? 'w-8 bg-amber-400' : 'w-2 bg-white/45 hover:bg-white/80'}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setIsPaused((paused) => !paused)}
              aria-label={isPaused ? 'Play featured journeys' : 'Pause featured journeys'}
              aria-pressed={isPaused}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/40 text-white/80 transition hover:border-amber-300 hover:text-amber-300"
            >
              {isPaused ? <Play size={11} /> : <Pause size={11} />}
            </button>
            <span className="hidden text-[9px] uppercase tracking-[.14em] text-white/65 sm:inline">{current.location}</span>
          </div>
          <div className="hidden items-center gap-6 text-white md:flex">
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <div><div className="text-sm font-bold">4.9/5</div><div className="text-[9px] text-white/60">Guest rating</div></div>
            </div>
            <div className="h-8 w-px bg-white/25" />
            <div><div className="text-sm font-bold">{destinations.length}+</div><div className="text-[9px] text-white/60">Kenya journeys</div></div>
          </div>
        </div>
      </div>

      {!reduceMotion && (
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          className="absolute bottom-16 left-1/2 z-10 hidden -translate-x-1/2 text-white/65 md:block"
          aria-hidden="true"
        >
          <ArrowDown className="h-5 w-5" />
        </motion.div>
      )}
    </section>
  );
};

export default Hero;
