import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { Camera, Check, Image, Inbox, LogOut, Mail, MessageSquare, Pencil, Plus, RefreshCw, ShieldCheck, Trash2, Upload, X } from 'lucide-react';
import { isDestination, useDestinationCatalog } from '../contexts/DestinationCatalog';
import { kenyanDestinations } from '../data/kenya';
import { isSupabaseConfigured, supabase, type Database, type Json } from '../lib/supabase';

type DestinationRow = Database['public']['Tables']['emda_destinations']['Row'];
type MediaRow = Database['public']['Tables']['emda_media']['Row'];
type MessageRow = Database['public']['Tables']['emda_contact_messages']['Row'];
type SubscriberRow = Database['public']['Tables']['emda_email_subscribers']['Row'];
type AdminTab = 'Destinations' | 'Field media' | 'Communications';

const blankDestination = () => ({
  name: 'New Kenya destination',
  image: '',
  fallbackImage: '',
  images: [],
  price: 0,
  duration: '3 days',
  rating: 0,
  reviewCount: 0,
  category: [],
  tags: [],
  slug: 'new-kenya-destination',
  featured: false,
  type: 'kenya',
  description: '',
  detailedDescription: '',
  highlights: [],
  location: { lat: -1.2864, lng: 36.8172, address: 'Westlands, Nairobi, Kenya', city: 'Nairobi', country: 'Kenya' },
  climate: { averageTemp: 25, bestTimeToVisit: [] },
  included: [],
  notIncluded: [],
  attractions: [],
  reviews: [],
  faqs: [],
});

function toJson(value: unknown): Json {
  return JSON.parse(JSON.stringify(value)) as Json;
}

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [working, setWorking] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('Destinations');
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [destinationRows, setDestinationRows] = useState<DestinationRow[]>([]);
  const [mediaRows, setMediaRows] = useState<MediaRow[]>([]);
  const [messages, setMessages] = useState<MessageRow[]>([]);
  const [subscribers, setSubscribers] = useState<SubscriberRow[]>([]);
  const [isCatalogInitialized, setIsCatalogInitialized] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [editorText, setEditorText] = useState('');
  const [editorStatus, setEditorStatus] = useState<'draft' | 'published'>('draft');
  const [mediaDestination, setMediaDestination] = useState('');
  const [communicationsView, setCommunicationsView] = useState<'messages' | 'subscribers'>('messages');
  const { refreshCatalog } = useDestinationCatalog();

  const loadData = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    setError(null);
    const [destinationsResult, mediaResult, messagesResult, subscribersResult, settingsResult] = await Promise.all([
      supabase.from('emda_destinations').select('*').order('sort_order'),
      supabase.from('emda_media').select('*').order('created_at', { ascending: false }),
      supabase.from('emda_contact_messages').select('*').order('created_at', { ascending: false }),
      supabase.from('emda_email_subscribers').select('*').order('created_at', { ascending: false }),
      supabase.from('emda_site_settings').select('value').eq('key', 'destination_catalog_initialized').maybeSingle(),
    ]);

    const firstError = destinationsResult.error || mediaResult.error || messagesResult.error || subscribersResult.error || settingsResult.error;
    if (firstError) {
      setError(`Could not load admin data: ${firstError.message}`);
      setLoading(false);
      return;
    }

    setDestinationRows(destinationsResult.data);
    setMediaRows(mediaResult.data);
    setMessages(messagesResult.data);
    setSubscribers(subscribersResult.data);
    setIsCatalogInitialized(settingsResult.data?.value === true);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (sessionError) setError(sessionError.message);
      setUser(data.session?.user ?? null);
      setAuthLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (user?.app_metadata.role === 'admin') void loadData();
  }, [user, loadData]);

  const signIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase) return;
    setWorking(true);
    setError(null);
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    if (signInError) setError(signInError.message);
    setPassword('');
    setWorking(false);
  };

  const signOut = async () => {
    if (!supabase) return;
    const { error: signOutError } = await supabase.auth.signOut();
    if (signOutError) setError(signOutError.message);
  };

  const initializeCatalog = async () => {
    if (!supabase) return;
    setWorking(true);
    setError(null);
    if (destinationRows.length === 0) {
      const starterRows = kenyanDestinations.map((destination, index) => ({
        slug: destination.slug,
        data: toJson(destination),
        status: 'published' as const,
        sort_order: index,
      }));
      const { error: seedError } = await supabase.from('emda_destinations').insert(starterRows);
      if (seedError) {
        setError(`Could not add the starter destinations: ${seedError.message}`);
        setWorking(false);
        return;
      }
    }

    const { error: settingError } = await supabase.from('emda_site_settings').upsert({
      key: 'destination_catalog_initialized',
      value: true,
    });
    if (settingError) {
      setError(`Destinations were saved, but the catalog could not be enabled: ${settingError.message}`);
      setWorking(false);
      return;
    }
    setNotice(destinationRows.length === 0
      ? 'Starter destinations imported. Published edits now appear on the public site.'
      : 'Database catalog enabled. Existing destination records were preserved.');
    await loadData();
    await refreshCatalog();
    setWorking(false);
  };

  const openNewDestination = () => {
    setEditingSlug(null);
    setEditorStatus('draft');
    setEditorText(JSON.stringify(blankDestination(), null, 2));
    setIsEditorOpen(true);
    setError(null);
  };

  const openDestination = (row: DestinationRow) => {
    if (!isDestination(row.data)) {
      setError(`Destination "${row.slug}" has invalid JSON and cannot be edited.`);
      return;
    }
    setEditingSlug(row.slug);
    setEditorStatus(row.status);
    setEditorText(JSON.stringify(row.data, null, 2));
    setIsEditorOpen(true);
    setError(null);
  };

  const saveDestination = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase) return;
    setError(null);
    let parsed: unknown;
    try {
      parsed = JSON.parse(editorText);
    } catch {
      setError('Destination data must be valid JSON.');
      return;
    }
    if (!isDestination(parsed)) {
      setError('The destination JSON is missing required fields or has invalid field types.');
      return;
    }

    const slug = parsed.slug.trim();
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
      setError('Use a lowercase, hyphen-separated slug such as "lake-naivasha".');
      return;
    }

    setWorking(true);
    const data = toJson({ ...parsed, slug });
    const result = editingSlug
      ? await supabase.from('emda_destinations').update({ slug, data, status: editorStatus, updated_at: new Date().toISOString() }).eq('slug', editingSlug)
      : await supabase.from('emda_destinations').insert({ slug, data, status: editorStatus, sort_order: destinationRows.length });

    if (result.error) {
      setError(`Could not save destination: ${result.error.message}`);
      setWorking(false);
      return;
    }

    setNotice(`Destination "${parsed.name}" saved.`);
    setIsEditorOpen(false);
    await loadData();
    await refreshCatalog();
    setWorking(false);
  };

  const deleteDestination = async (row: DestinationRow) => {
    if (!supabase || !window.confirm(`Permanently remove ${row.slug}?`)) return;
    setWorking(true);
    const { error: deleteError } = await supabase.from('emda_destinations').delete().eq('slug', row.slug);
    if (deleteError) {
      setError(`Could not remove destination: ${deleteError.message}`);
    } else {
      setNotice(`Destination "${row.slug}" removed.`);
      await loadData();
      await refreshCatalog();
    }
    setWorking(false);
  };

  const uploadMedia = async (files: FileList | null) => {
    if (!supabase || !user || !files?.length) return;
    setWorking(true);
    setError(null);
    const allowedTypes = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/webm', 'video/quicktime']);

    for (const file of Array.from(files)) {
      if (!allowedTypes.has(file.type)) {
        setError(`${file.name}: use JPG, PNG, WebP, GIF, MP4, WebM, or MOV.`);
        continue;
      }
      if (file.size > 100 * 1024 * 1024) {
        setError(`${file.name}: the maximum upload size is 100 MB.`);
        continue;
      }

      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-');
      const storagePath = `${user.id}/${crypto.randomUUID()}-${safeName}`;
      const { error: uploadError } = await supabase.storage
        .from('emda-site-media')
        .upload(storagePath, file, { contentType: file.type, upsert: false });
      if (uploadError) {
        setError(`Could not upload ${file.name}: ${uploadError.message}`);
        continue;
      }

      const { data: { publicUrl } } = supabase.storage.from('emda-site-media').getPublicUrl(storagePath);
      const { error: recordError } = await supabase.from('emda_media').insert({
        title: file.name.replace(/\.[^.]+$/, ''),
        alt_text: file.name.replace(/\.[^.]+$/, ''),
        storage_path: storagePath,
        public_url: publicUrl,
        media_type: file.type.startsWith('video/') ? 'video' : 'image',
        destination_slug: mediaDestination || null,
        uploaded_by: user.id,
        status: 'published',
      });

      if (recordError) {
        const { error: cleanupError } = await supabase.storage.from('emda-site-media').remove([storagePath]);
        setError(cleanupError
          ? `Media record failed and uploaded file cleanup also failed: ${recordError.message}; ${cleanupError.message}`
          : `Could not save media details: ${recordError.message}`);
        continue;
      }
    }

    await loadData();
    setNotice('Media upload finished. Published items are visible in the Field Notes gallery.');
    setWorking(false);
  };

  const deleteMedia = async (media: MediaRow) => {
    if (!supabase || !window.confirm(`Remove "${media.title}" from the site?`)) return;
    setWorking(true);
    const { error: recordError } = await supabase.from('emda_media').delete().eq('id', media.id);
    if (recordError) {
      setError(`Could not remove media record: ${recordError.message}`);
      setWorking(false);
      return;
    }
    const { error: storageError } = await supabase.storage.from('emda-site-media').remove([media.storage_path]);
    if (storageError) setError(`Media record removed, but the stored file could not be deleted: ${storageError.message}`);
    else setNotice(`"${media.title}" removed.`);
    await loadData();
    setWorking(false);
  };

  const updateMediaStatus = async (media: MediaRow, status: 'draft' | 'published') => {
    if (!supabase) return;
    const { error: updateError } = await supabase.from('emda_media').update({ status }).eq('id', media.id);
    if (updateError) setError(`Could not update media status: ${updateError.message}`);
    else await loadData();
  };

  const updateMessageStatus = async (message: MessageRow, status: MessageRow['status']) => {
    if (!supabase) return;
    const { error: updateError } = await supabase.from('emda_contact_messages').update({ status }).eq('id', message.id);
    if (updateError) setError(`Could not update message: ${updateError.message}`);
    else await loadData();
  };

  const deleteMessage = async (message: MessageRow) => {
    if (!supabase || !window.confirm(`Permanently delete the message from ${message.name}?`)) return;
    const { error: deleteError } = await supabase.from('emda_contact_messages').delete().eq('id', message.id);
    if (deleteError) setError(`Could not delete message: ${deleteError.message}`);
    else await loadData();
  };

  const updateSubscriberStatus = async (subscriber: SubscriberRow, status: SubscriberRow['status']) => {
    if (!supabase) return;
    const { error: updateError } = await supabase.from('emda_email_subscribers').update({ status }).eq('id', subscriber.id);
    if (updateError) setError(`Could not update subscriber: ${updateError.message}`);
    else await loadData();
  };

  if (!isSupabaseConfigured) {
    return (
      <AdminShell>
        <SetupMessage />
      </AdminShell>
    );
  }

  if (authLoading) {
    return <AdminShell><p className="text-sm text-slate-500">Checking administrator access…</p></AdminShell>;
  }

  if (!user) {
    return (
      <AdminShell>
        <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
            <ShieldCheck size={24} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Emda Studio</h1>
          <p className="mt-2 text-sm text-slate-600">Sign in with an administrator account to manage the site.</p>
          <form onSubmit={signIn} className="mt-6 space-y-4">
            <label className="block text-sm font-medium text-slate-700">
              Email
              <input required type="email" autoComplete="username" value={email} onChange={event => setEmail(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100" />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Password
              <input required type="password" autoComplete="current-password" value={password} onChange={event => setPassword(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100" />
            </label>
            {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
            <button disabled={working} className="w-full rounded-lg bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60">
              {working ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>
      </AdminShell>
    );
  }

  if (user.app_metadata.role !== 'admin') {
    return (
      <AdminShell>
        <div className="mx-auto max-w-lg rounded-2xl border border-amber-200 bg-white p-8 text-center shadow-xl">
          <ShieldCheck className="mx-auto h-10 w-10 text-amber-600" />
          <h1 className="mt-4 text-2xl font-bold text-slate-900">Administrator access required</h1>
          <p className="mt-2 text-sm text-slate-600">This account is signed in but does not have the admin role in Supabase Auth.</p>
          <button onClick={signOut} className="mt-6 rounded-lg bg-slate-900 px-5 py-2.5 font-semibold text-white">Sign out</button>
        </div>
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-amber-700">Emda Tours and Travel</p>
            <h1 className="mt-1 text-3xl font-black text-slate-900">Studio control</h1>
            <p className="mt-1 text-sm text-slate-600">Manage destinations, field media, and customer communications.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-slate-500 sm:inline">{user.email}</span>
            <button onClick={() => void loadData()} disabled={loading} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60">
              <RefreshCw size={15} className={loading ? 'animate-spin' : ''} /> Refresh
            </button>
            <button onClick={signOut} className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800">
              <LogOut size={15} /> Sign out
            </button>
          </div>
        </header>

        {(error || notice) && (
          <div className={`mt-5 flex items-start justify-between gap-4 rounded-lg border px-4 py-3 text-sm ${error ? 'border-red-200 bg-red-50 text-red-800' : 'border-green-200 bg-green-50 text-green-800'}`}>
            <p role={error ? 'alert' : 'status'}>{error || notice}</p>
            <button onClick={() => { setError(null); setNotice(null); }} aria-label="Dismiss message"><X size={16} /></button>
          </div>
        )}

        <nav className="mt-7 flex flex-wrap gap-2" aria-label="Admin sections">
          {([
            ['Destinations', Camera],
            ['Field media', Image],
            ['Communications', Inbox],
          ] as const).map(([label, Icon]) => (
            <button key={label} onClick={() => setActiveTab(label)} className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${activeTab === label ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 hover:bg-slate-100'}`}>
              <Icon size={16} /> {label}
            </button>
          ))}
        </nav>

        {loading ? (
          <p className="py-16 text-center text-sm text-slate-500">Loading Supabase content…</p>
        ) : (
          <div className="mt-6">
            {activeTab === 'Destinations' && (
              <DestinationsPanel
                rows={destinationRows}
                editingSlug={editingSlug}
                initialized={isCatalogInitialized}
                working={working}
                editorOpen={isEditorOpen}
                editorText={editorText}
                editorStatus={editorStatus}
                onEditorText={setEditorText}
                onEditorStatus={setEditorStatus}
                onOpenNew={openNewDestination}
                onOpenEdit={openDestination}
                onCloseEditor={() => setIsEditorOpen(false)}
                onSave={saveDestination}
                onDelete={deleteDestination}
                onInitialize={initializeCatalog}
              />
            )}
            {activeTab === 'Field media' && (
              <MediaPanel
                media={mediaRows}
                destinations={destinationRows}
                selectedDestination={mediaDestination}
                onSelectDestination={setMediaDestination}
                onUpload={uploadMedia}
                onDelete={deleteMedia}
                onStatus={updateMediaStatus}
                working={working}
              />
            )}
            {activeTab === 'Communications' && (
              <CommunicationsPanel
                messages={messages}
                subscribers={subscribers}
                view={communicationsView}
                onView={setCommunicationsView}
                onMessageStatus={updateMessageStatus}
                onDeleteMessage={deleteMessage}
                onSubscriberStatus={updateSubscriberStatus}
              />
            )}
          </div>
        )}
      </div>
    </AdminShell>
  );
}

function AdminShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      {children}
    </main>
  );
}

function SetupMessage() {
  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 shadow-xl">
      <ShieldCheck className="h-10 w-10 text-amber-600" />
      <h1 className="mt-4 text-2xl font-bold text-slate-900">Connect the Supabase project</h1>
      <p className="mt-2 text-sm leading-6 text-slate-600">Add the public project URL and anon key to <code>artifacts/gigantic-tours/.env</code>, then restart the frontend.</p>
      <pre className="mt-5 overflow-x-auto rounded-lg bg-slate-950 p-4 text-sm text-green-300">VITE_SUPABASE_URL=https://your-project.supabase.co{'\n'}VITE_SUPABASE_ANON_KEY=your-anon-key</pre>
      <p className="mt-4 text-sm leading-6 text-slate-600">Run <code>artifacts/gigantic-tours/supabase/schema.sql</code> in the Supabase SQL editor, then create an Auth user and assign <code>app_metadata.role = admin</code> using a trusted Supabase admin tool. Keep the service-role key only in the API server environment.</p>
    </div>
  );
}

function DestinationsPanel({
  rows, editingSlug, initialized, working, editorOpen, editorText, editorStatus,
  onEditorText, onEditorStatus, onOpenNew, onOpenEdit, onCloseEditor, onSave, onDelete, onInitialize,
}: {
  rows: DestinationRow[];
  editingSlug: string | null;
  initialized: boolean;
  working: boolean;
  editorOpen: boolean;
  editorText: string;
  editorStatus: 'draft' | 'published';
  onEditorText: (value: string) => void;
  onEditorStatus: (value: 'draft' | 'published') => void;
  onOpenNew: () => void;
  onOpenEdit: (row: DestinationRow) => void;
  onCloseEditor: () => void;
  onSave: (event: FormEvent<HTMLFormElement>) => void;
  onDelete: (row: DestinationRow) => void;
  onInitialize: () => void;
}) {
  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">Destinations</h2>
          <p className="mt-1 text-sm text-slate-600">Add, edit, publish, or remove complete destination records.</p>
        </div>
        <button onClick={onOpenNew} className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-400">
          <Plus size={16} /> Add destination
        </button>
      </div>

      {!initialized && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-amber-200 bg-amber-50 p-5">
          <div>
            <h3 className="font-bold text-amber-950">Connect the public catalog</h3>
            <p className="mt-1 max-w-2xl text-sm text-amber-900">Import the existing Kenya routes once, or enable the records already in Supabase. After this, published database content replaces the static catalog.</p>
          </div>
          <button onClick={onInitialize} disabled={working} className="rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-amber-700 disabled:opacity-60">
            {rows.length ? 'Enable catalog' : 'Import starter destinations'}
          </button>
        </div>
      )}

      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {rows.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-500">No database destinations yet. Import the starter routes or add one.</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {rows.map(row => {
              const destination = isDestination(row.data) ? row.data : null;
              return (
                <div key={row.slug} className="flex flex-wrap items-center justify-between gap-4 p-4 sm:px-6">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-slate-900">{destination?.name ?? row.slug}</h3>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${row.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-600'}`}>{row.status}</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{row.slug} · Updated {new Date(row.updated_at).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => onOpenEdit(row)} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-50"><Pencil size={14} /> Edit</button>
                    <button onClick={() => onDelete(row)} disabled={working} aria-label={`Delete ${row.slug}`} className="rounded-lg border border-red-200 p-2 text-red-700 hover:bg-red-50 disabled:opacity-50"><Trash2 size={16} /></button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {editorOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/70 p-3 sm:p-6">
          <form onSubmit={onSave} className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div>
                <h2 className="font-bold">{editingSlug ? `Edit ${editingSlug}` : 'Add destination'}</h2>
                <p className="mt-1 text-xs text-slate-500">Edit the complete destination record as JSON.</p>
              </div>
              <button type="button" onClick={onCloseEditor} aria-label="Close editor" className="rounded-lg p-2 hover:bg-slate-100"><X size={18} /></button>
            </div>
            <div className="grid gap-3 border-b border-slate-200 px-5 py-3 sm:grid-cols-[1fr_auto] sm:items-end">
              <label className="text-sm font-medium text-slate-700">
                Publication status
                <select value={editorStatus} onChange={event => onEditorStatus(event.target.value as 'draft' | 'published')} className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2">
                  <option value="draft">Draft — hidden from the public catalog</option>
                  <option value="published">Published — visible on the public site</option>
                </select>
              </label>
              <p className="text-xs text-slate-500">Includes pricing, itineraries, photos, FAQs, and reviews.</p>
            </div>
            <textarea required value={editorText} onChange={event => onEditorText(event.target.value)} spellCheck={false} aria-label="Destination JSON" className="min-h-0 flex-1 resize-none bg-slate-950 p-5 font-mono text-xs leading-5 text-green-200 outline-none sm:text-sm" />
            <div className="flex justify-end gap-3 border-t border-slate-200 px-5 py-4">
              <button type="button" onClick={onCloseEditor} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold">Cancel</button>
              <button disabled={working} className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">
                <Check size={16} /> {working ? 'Saving…' : 'Save destination'}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}

function MediaPanel({
  media, destinations, selectedDestination, onSelectDestination, onUpload, onDelete, onStatus, working,
}: {
  media: MediaRow[];
  destinations: DestinationRow[];
  selectedDestination: string;
  onSelectDestination: (slug: string) => void;
  onUpload: (files: FileList | null) => void;
  onDelete: (media: MediaRow) => void;
  onStatus: (media: MediaRow, status: 'draft' | 'published') => void;
  working: boolean;
}) {
  return (
    <section>
      <div>
        <h2 className="text-xl font-bold">Field media</h2>
        <p className="mt-1 text-sm text-slate-600">Upload trip photos and videos to Supabase Storage. Published items appear in the public Field Notes gallery.</p>
      </div>
      <div className="mt-5 grid gap-4 rounded-xl border border-slate-200 bg-white p-5 md:grid-cols-[1fr_auto] md:items-end">
        <label className="text-sm font-medium text-slate-700">
          Link media to a destination (optional)
          <select value={selectedDestination} onChange={event => onSelectDestination(event.target.value)} className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2">
            <option value="">General Kenya field notes</option>
            {destinations.map(destination => (
              <option key={destination.slug} value={destination.slug}>
                {isDestination(destination.data) ? destination.data.name : destination.slug}
              </option>
            ))}
          </select>
        </label>
        <label className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400 ${working ? 'pointer-events-none opacity-60' : ''}`}>
          <Upload size={17} /> {working ? 'Uploading…' : 'Upload photos or videos'}
          <input type="file" accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm" multiple disabled={working} className="sr-only" onChange={event => { onUpload(event.currentTarget.files); event.currentTarget.value = ''; }} />
        </label>
        <p className="text-xs text-slate-500 md:col-span-2">JPG, PNG, WebP, GIF, MP4, or WebM; up to 100 MB per file.</p>
      </div>

      {media.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">No field media has been uploaded yet.</div>
      ) : (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {media.map(item => (
            <article key={item.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="aspect-video bg-slate-200">
                {item.media_type === 'video'
                  ? <video src={item.public_url} controls className="h-full w-full object-cover" />
                  : <img src={item.public_url} alt={item.alt_text} className="h-full w-full object-cover" />}
              </div>
              <div className="p-4">
                <h3 className="truncate font-semibold">{item.title}</h3>
                <p className="mt-1 truncate text-xs text-slate-500">{item.destination_slug || 'General Kenya field notes'}</p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <select value={item.status} onChange={event => onStatus(item, event.target.value as 'draft' | 'published')} aria-label={`Status for ${item.title}`} className="rounded-md border border-slate-300 px-2 py-1 text-xs">
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                  <button onClick={() => onDelete(item)} disabled={working} aria-label={`Delete ${item.title}`} className="rounded-md p-2 text-red-700 hover:bg-red-50"><Trash2 size={15} /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function CommunicationsPanel({
  messages, subscribers, view, onView, onMessageStatus, onDeleteMessage, onSubscriberStatus,
}: {
  messages: MessageRow[];
  subscribers: SubscriberRow[];
  view: 'messages' | 'subscribers';
  onView: (view: 'messages' | 'subscribers') => void;
  onMessageStatus: (message: MessageRow, status: MessageRow['status']) => void;
  onDeleteMessage: (message: MessageRow) => void;
  onSubscriberStatus: (subscriber: SubscriberRow, status: SubscriberRow['status']) => void;
}) {
  return (
    <section>
      <div>
        <h2 className="text-xl font-bold">Communications</h2>
        <p className="mt-1 text-sm text-slate-600">Contact form submissions and newsletter subscribers are stored in Supabase.</p>
      </div>
      <div className="mt-5 flex gap-2">
        <button onClick={() => onView('messages')} className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold ${view === 'messages' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600'}`}><MessageSquare size={15} /> Messages ({messages.length})</button>
        <button onClick={() => onView('subscribers')} className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold ${view === 'subscribers' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600'}`}><Mail size={15} /> Subscribers ({subscribers.length})</button>
      </div>
      {view === 'messages' ? (
        <div className="mt-4 space-y-3">
          {messages.length === 0 && <p className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">No contact messages yet.</p>}
          {messages.map(message => (
            <article key={message.id} className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold">{message.subject}</h3>
                  <p className="mt-1 text-sm text-slate-600">{message.name} · <a href={`mailto:${message.email}`} className="text-blue-700 underline">{message.email}</a>{message.phone ? ` · ${message.phone}` : ''}</p>
                </div>
                <span className="text-xs text-slate-500">{new Date(message.created_at).toLocaleString()}</span>
              </div>
              <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-slate-700">{message.message}</p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
                <a href={`mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.subject}`)}`} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700"><Mail size={15} /> Reply by email</a>
                <div className="flex items-center gap-2">
                  <select value={message.status} onChange={event => onMessageStatus(message, event.target.value as MessageRow['status'])} aria-label={`Status for ${message.name}`} className="rounded-md border border-slate-300 px-2 py-1.5 text-xs">
                    <option value="new">New</option>
                    <option value="read">Read</option>
                    <option value="replied">Replied</option>
                    <option value="archived">Archived</option>
                  </select>
                  <button onClick={() => onDeleteMessage(message)} aria-label={`Delete message from ${message.name}`} className="rounded-md p-2 text-red-700 hover:bg-red-50"><Trash2 size={15} /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
          {subscribers.length === 0 ? (
            <p className="p-8 text-center text-sm text-slate-500">No newsletter subscribers yet.</p>
          ) : subscribers.map(subscriber => (
            <div key={subscriber.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4 last:border-0">
              <div>
                <a href={`mailto:${subscriber.email}`} className="font-medium text-blue-700 underline">{subscriber.email}</a>
                <p className="mt-1 text-xs text-slate-500">Joined {new Date(subscriber.created_at).toLocaleDateString()}</p>
              </div>
              <select value={subscriber.status} onChange={event => onSubscriberStatus(subscriber, event.target.value as SubscriberRow['status'])} aria-label={`Subscription status for ${subscriber.email}`} className="rounded-md border border-slate-300 px-2 py-1.5 text-xs">
                <option value="subscribed">Subscribed</option>
                <option value="unsubscribed">Unsubscribed</option>
              </select>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
