# Emda Tours & Travels — Implementation Plan

## Product approach
Build a cinematic, responsive Kenya safari platform in Next.js App Router with a public editorial experience and a deliberately unlinked studio route. Public pages use a local seed-data layer so the experience is immediately magazine-ready; the schema and environment template define the Supabase path for production data, storage, authentication, and RLS. The concierge interaction is intentionally frictionless and submits inquiry-shaped data without requiring visitor accounts.

## Design direction
- **Design movement:** Afro-Luxury Editorial — vintage expedition journals filtered through a modern gallery, with a very low probability of a conventional travel-site layout (0.06).
- **Core principles:** cinematic restraint, tactile editorial framing, geographic specificity, and confident whitespace.
- **Color philosophy:** volcanic obsidian creates the night-sky canvas for gold and terracotta; parchment introduces the feeling of a field notebook; ocean teal reserves a cool note for the coast.
- **Layout paradigm:** asymmetrical, magazine-like compositions with oversized type, broken grids, side coordinates, and horizontal ecosystem chapters rather than centered SaaS blocks.
- **Signature elements:** compass crosshairs, rotating expedition seals, and thin gold contour-line overlays.
- **Interaction philosophy:** every control feels like a field instrument: hover reveals more context, filters stay legible, and CTA language invites a considered next step rather than a hard sell.
- **Animation:** slow, weighty entrances; gold glows track cursor position over cards; hover movement is 2–6px; no animation should compete with imagery or editorial copy.
- **Typography system:** Cormorant Garamond for monumental headings; Plus Jakarta Sans for navigation and body; JetBrains Mono for coordinates, elevation, duration, and pricing metadata.
- **Brand essence:** bespoke Kenyan journeys for curious, design-literate travelers who want the wild with intention. Personality: assured, observant, warm.
- **Brand voice:** poetic but grounded. Example lines: “Go where the map turns gold.” and “The Mara is not a checklist. It is a rhythm.”
- **Wordmark & logo:** geometric sun-and-meridian mark paired with stacked EMDA / TOURS & TRAVELS wordmark.
- **Signature brand color:** Brushed Maasai Gold `#D4A338`.

## Project structure
- `app/`: App Router layouts, public pages, hidden studio pages, and API route.
- `components/`: Navigation, hero, 3D terrain, cards, modal drawer, gallery, footer, and CMS panels.
- `lib/data.ts`: curated seed destinations and editorial copy.
- `supabase/schema.sql`: production database, storage, and RLS contract.
- `public/manus-routes.json`: platform route manifest.
- `middleware.ts`: server-side studio gate.

## Delivery scope
The first release includes the homepage, destination explorer, dynamic destination details, inquiry drawer, responsive motion system, hidden studio dashboard, login gate skeleton, Supabase schema, and deployment-ready configuration. The seeded experience is functional without external credentials; production wiring uses the supplied `.env.example` and SQL contract.
