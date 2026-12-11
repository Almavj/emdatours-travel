import { createClient } from '@supabase/supabase-js';

type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type Table<Row, Insert, Update = Partial<Insert>> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

interface Database {
  public: {
    Tables: {
      emda_destinations: Table<
        { slug: string; data: Json; status: 'draft' | 'published'; sort_order: number; created_at: string; updated_at: string },
        { slug: string; data: Json; status?: 'draft' | 'published'; sort_order?: number; created_at?: string; updated_at?: string }
      >;
      emda_site_settings: Table<
        { key: string; value: Json; updated_at: string },
        { key: string; value: Json; updated_at?: string }
      >;
      emda_media: Table<
        { id: string; title: string; alt_text: string; storage_path: string; public_url: string; media_type: 'image' | 'video'; destination_slug: string | null; status: 'draft' | 'published'; uploaded_by: string | null; created_at: string },
        { id?: string; title: string; alt_text: string; storage_path: string; public_url: string; media_type: 'image' | 'video'; destination_slug?: string | null; status?: 'draft' | 'published'; uploaded_by?: string | null; created_at?: string }
      >;
      emda_contact_messages: Table<
        { id: string; name: string; email: string; phone: string | null; subject: string; message: string; status: 'new' | 'read' | 'replied' | 'archived'; created_at: string },
        { id?: string; name: string; email: string; phone?: string | null; subject?: string; message: string; status?: 'new' | 'read' | 'replied' | 'archived'; created_at?: string }
      >;
      emda_email_subscribers: Table<
        { id: string; email: string; status: 'subscribed' | 'unsubscribed'; created_at: string },
        { id?: string; email: string; status?: 'subscribed' | 'unsubscribed'; created_at?: string }
      >;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient<Database>(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    })
  : null;

export const isSupabaseConfigured = supabase !== null;
export type { Database, Json };
