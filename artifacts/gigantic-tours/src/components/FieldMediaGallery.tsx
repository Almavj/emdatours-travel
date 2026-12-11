import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { Database } from '../lib/supabase';

type MediaRow = Database['public']['Tables']['emda_media']['Row'];

export default function FieldMediaGallery() {
  const [media, setMedia] = useState<MediaRow[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    let active = true;

    supabase
      .from('emda_media')
      .select('*')
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .limit(6)
      .then(({ data, error: queryError }) => {
        if (!active) return;
        if (queryError) {
          console.error('Could not load published field media.', queryError);
          setError(true);
          return;
        }
        setMedia(data);
      });

    return () => {
      active = false;
    };
  }, []);

  if (!supabase || (!media.length && !error)) return null;

  return (
    <section className="bg-slate-950 py-16 text-white md:py-20" aria-labelledby="field-notes-title">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-amber-400">From the field</p>
            <h2 id="field-notes-title" className="mt-2 text-3xl font-black md:text-4xl">Kenya Field Notes</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-300">Moments and scenes shared by our guides and travelers across Kenya.</p>
        </div>
        {error ? (
          <p role="status" className="rounded-lg border border-white/10 bg-white/5 p-4 text-sm text-slate-300">Field notes are temporarily unavailable.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {media.map(item => (
              <article key={item.id} className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
                <div className="aspect-video bg-slate-900">
                  {item.media_type === 'video'
                    ? <video src={item.public_url} controls preload="metadata" className="h-full w-full object-cover" aria-label={item.alt_text} />
                    : <img src={item.public_url} alt={item.alt_text} loading="lazy" className="h-full w-full object-cover" />}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold">{item.title}</h3>
                  {item.destination_slug && <p className="mt-1 text-xs text-amber-300">{item.destination_slug.replace(/-/g, ' ')}</p>}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
