import { NextResponse } from "next/server";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

interface ContactPayload {
  nama?: unknown;
  email?: unknown;
  pesan?: unknown;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

/**
 * POST /api/contact
 * Menyimpan pesan formulir kontak.
 *  - Jika Supabase dikonfigurasi → insert ke tabel `contacts`.
 *  - Jika tidak → mode dev (pesan dicatat, tetap berhasil).
 */
export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "JSON tidak valid." }, { status: 400 });
  }

  const nama = typeof payload.nama === "string" ? payload.nama.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const pesan = typeof payload.pesan === "string" ? payload.pesan.trim() : "";

  if (!nama || !email || !pesan) {
    return NextResponse.json(
      { ok: false, error: "Nama, email, dan pesan wajib diisi." },
      { status: 400 }
    );
  }
  if (nama.length > 120 || email.length > 160 || pesan.length > 2000) {
    return NextResponse.json(
      { ok: false, error: "Panjang data melebihi batas." },
      { status: 400 }
    );
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ ok: false, error: "Format email tidak valid." }, { status: 400 });
  }

  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase
      .from("contacts")
      .insert({ nama, email, pesan });

    if (error) {
      console.error("[api/contact] Supabase error:", error.message);
      return NextResponse.json(
        { ok: false, error: "Gagal menyimpan ke database." },
        { status: 500 }
      );
    }
    return NextResponse.json({ ok: true, mode: "supabase" });
  }

  // Mode dev — Supabase belum dikonfigurasi
  console.info("[api/contact] (dev) Pesan baru:", { nama, email, pesan });
  return NextResponse.json({ ok: true, mode: "dev" });
}
