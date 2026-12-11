import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Destination } from '../types/destination';
import { kenyanDestinations } from '../data/kenya';
import { supabase } from '../lib/supabase';

interface DestinationCatalogValue {
  destinations: Destination[];
  isCatalogInitialized: boolean;
  catalogError: string | null;
  refreshCatalog: () => Promise<void>;
}

const DestinationCatalogContext = createContext<DestinationCatalogValue | null>(null);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isStringList(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(item => typeof item === 'string');
}

function isTour(value: unknown): boolean {
  return isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    typeof value.price === 'number' &&
    typeof value.duration === 'string' &&
    isStringList(value.highlights);
}

function isAttraction(value: unknown): boolean {
  return isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    typeof value.image === 'string' &&
    typeof value.description === 'string' &&
    Array.isArray(value.tours) &&
    value.tours.every(isTour);
}

function isReview(value: unknown): boolean {
  return isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.user === 'string' &&
    typeof value.avatar === 'string' &&
    typeof value.rating === 'number' &&
    typeof value.date === 'string' &&
    typeof value.title === 'string' &&
    typeof value.content === 'string';
}

function isFaq(value: unknown): boolean {
  return isRecord(value) && typeof value.question === 'string' && typeof value.answer === 'string';
}

export function isDestination(value: unknown): value is Destination {
  if (!isRecord(value) || !isRecord(value.location) || !isRecord(value.climate)) return false;

  return typeof value.name === 'string' &&
    typeof value.slug === 'string' &&
    typeof value.price === 'number' &&
    typeof value.duration === 'string' &&
    typeof value.rating === 'number' &&
    typeof value.reviewCount === 'number' &&
    typeof value.description === 'string' &&
    typeof value.detailedDescription === 'string' &&
    typeof value.location.lat === 'number' &&
    typeof value.location.lng === 'number' &&
    typeof value.climate.averageTemp === 'number' &&
    isStringList(value.images) &&
    isStringList(value.category) &&
    isStringList(value.tags) &&
    isStringList(value.highlights) &&
    isStringList(value.included) &&
    isStringList(value.notIncluded) &&
    isStringList(value.climate.bestTimeToVisit) &&
    Array.isArray(value.attractions) &&
    value.attractions.every(isAttraction) &&
    Array.isArray(value.reviews) &&
    value.reviews.every(isReview) &&
    Array.isArray(value.faqs) &&
    value.faqs.every(isFaq);
}

export function DestinationCatalogProvider({ children }: { children: ReactNode }) {
  const [destinations, setDestinations] = useState<Destination[]>(kenyanDestinations);
  const [isCatalogInitialized, setIsCatalogInitialized] = useState(false);
  const [catalogError, setCatalogError] = useState<string | null>(null);

  const refreshCatalog = useCallback(async () => {
    if (!supabase) {
      setDestinations(kenyanDestinations);
      setIsCatalogInitialized(false);
      return;
    }

    setCatalogError(null);
    const { data: setting, error: settingsError } = await supabase
      .from('emda_site_settings')
      .select('value')
      .eq('key', 'destination_catalog_initialized')
      .maybeSingle();

    if (settingsError) {
      console.error('Could not load the destination catalog setting.', settingsError);
      setCatalogError('Could not load the destination catalog from Supabase.');
      return;
    }

    const initialized = setting?.value === true;
    setIsCatalogInitialized(initialized);
    if (!initialized) {
      setDestinations(kenyanDestinations);
      return;
    }

    const { data, error } = await supabase
      .from('emda_destinations')
      .select('slug, data')
      .eq('status', 'published')
      .order('sort_order');

    if (error) {
      console.error('Could not load published destinations from Supabase.', error);
      setCatalogError('Could not load published destinations from Supabase.');
      return;
    }

    const loadedDestinations: Destination[] = [];
    for (const row of data) {
      const destinationData: unknown = row.data;
      if (!isDestination(destinationData)) {
        console.error(`Ignoring invalid destination data for slug "${row.slug}".`);
        continue;
      }
      loadedDestinations.push({ ...destinationData, slug: row.slug });
    }
    setDestinations(loadedDestinations);
  }, []);

  useEffect(() => {
    void refreshCatalog();
  }, [refreshCatalog]);

  const value = useMemo(
    () => ({ destinations, isCatalogInitialized, catalogError, refreshCatalog }),
    [destinations, isCatalogInitialized, catalogError, refreshCatalog],
  );

  return (
    <DestinationCatalogContext.Provider value={value}>
      {children}
    </DestinationCatalogContext.Provider>
  );
}

export function useDestinationCatalog() {
  const context = useContext(DestinationCatalogContext);
  if (!context) {
    throw new Error('useDestinationCatalog must be used within DestinationCatalogProvider.');
  }
  return context;
}
