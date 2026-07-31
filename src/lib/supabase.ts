import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Klien Supabase (Database + Auth).
 *
 * Website berjalan sepenuhnya TANPA Supabase jika variabel lingkungan
 * tidak diisi — semua data memakai sumber lokal (offline-first).
 * Isi .env.local untuk mengaktifkan:
 *   NEXT_PUBLIC_SUPABASE_URL
 *   NEXT_PUBLIC_SUPABASE_ANON_KEY
 *
 * Contoh tabel untuk formulir kontak (`contacts`):
 *   id uuid pk default gen_random_uuid()
 *   nama text not null
 *   email text not null
 *   pesan text not null
 *   created_at timestamptz default now()
 */
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url!, anonKey!, {
      auth: { persistSession: false, autoRefreshToken: false },
    })
  : null;
