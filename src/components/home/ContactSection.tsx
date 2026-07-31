"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Mail, MessageSquare, Send, Instagram } from "lucide-react";
import { CONTACT, SITE } from "@/data/site";
import { Section, SectionTitle } from "@/components/ui/Section";
import { MagneticButton } from "@/components/ui/MagneticButton";

type Status = "idle" | "loading" | "success" | "error";

export function ContactSection() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [pesan, setPesan] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama.trim() || !email.trim() || !pesan.trim()) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nama: nama.trim(), email: email.trim(), pesan: pesan.trim() }),
      });
      const data = (await res.json()) as { ok: boolean };
      if (data.ok) {
        setStatus("success");
        setNama("");
        setEmail("");
        setPesan("");
        window.setTimeout(() => setStatus("idle"), 6000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section id="kontak">
      <SectionTitle
        eyebrow="06 — Kontak"
        title={
          <>
            Mari <span className="text-gradient">Terhubung</span>
          </>
        }
        description="Punya pertanyaan, pesan, atau sekadar ingin menyapa Regu Rajawali 1? Kirim pesan — kami akan terbang menghampiri."
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        {/* Info */}
        <div className="flex flex-col gap-4">
          {[
            { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
            { icon: Instagram, label: "Instagram", value: CONTACT.instagram, href: "https://instagram.com" },
            { icon: MessageSquare, label: "Kelas", value: `${SITE.kelas} — Tahun Ajaran ${SITE.tahun}`, href: null },
          ].map((c, i) => {
            const Icon = c.icon;
            const inner = (
              <div className="glass group flex items-center gap-4 rounded-2xl p-5 transition-all duration-500 hover:-translate-y-1 hover:border-neon-blue/40 hover:shadow-glow">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-neon-blue/25 bg-neon-blue/10 text-neon-blue transition-all duration-500 group-hover:bg-neon-blue group-hover:text-ink-950 group-hover:shadow-glow">
                  <Icon size={19} />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-mist">{c.label}</p>
                  <p className="mt-1 truncate text-sm font-semibold text-white">{c.value}</p>
                </div>
              </div>
            );
            return (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, x: -22 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                {c.href ? (
                  <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="block">
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </motion.div>
            );
          })}

          <motion.div
            initial={{ opacity: 0, x: -22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="gradient-border rounded-2xl p-[1px]"
          >
            <div className="rounded-[calc(1rem-1px)] bg-ink-900/95 p-5">
              <p className="font-display text-sm font-bold text-white">{SITE.motto}</p>
              <p className="mt-1 text-[12px] leading-relaxed text-mist">
                Setiap pesan yang masuk akan kami baca dengan penuh semangat.
                Pesan tersimpan aman — di Supabase jika dikonfigurasi, atau mode dev jika belum.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Form */}
        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="glass-strong space-y-5 rounded-3xl p-7 shadow-card sm:p-9"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="nama" className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-mist">
                Nama
              </label>
              <input
                id="nama"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                required
                placeholder="Nama kamu"
                className="h-12 w-full rounded-xl border border-white/10 bg-ink-900/70 px-4 text-sm text-white placeholder:text-mist/50 transition-all focus:border-neon-blue/60 focus:shadow-glow focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-mist">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="email@contoh.com"
                className="h-12 w-full rounded-xl border border-white/10 bg-ink-900/70 px-4 text-sm text-white placeholder:text-mist/50 transition-all focus:border-neon-blue/60 focus:shadow-glow focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="pesan" className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-mist">
              Pesan
            </label>
            <textarea
              id="pesan"
              value={pesan}
              onChange={(e) => setPesan(e.target.value)}
              required
              rows={5}
              placeholder="Tulis pesanmu di sini..."
              className="w-full resize-none rounded-xl border border-white/10 bg-ink-900/70 px-4 py-3.5 text-sm leading-relaxed text-white placeholder:text-mist/50 transition-all focus:border-neon-blue/60 focus:shadow-glow focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton type="submit" disabled={status === "loading" || !nama || !email || !pesan} ariaLabel="Kirim pesan">
              {status === "loading" ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Send size={15} />
              )}
              {status === "loading" ? "Mengirim..." : "Kirim Pesan"}
            </MagneticButton>

            {status === "success" && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-sm font-medium text-emerald-400"
              >
                <CheckCircle2 size={16} />
                Pesan terkirim! Terima kasih, Rajawali. 🦅
              </motion.p>
            )}
            {status === "error" && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-sm font-medium text-red-400"
              >
                Gagal mengirim. Coba lagi ya!
              </motion.p>
            )}
          </div>
        </motion.form>
      </div>
    </Section>
  );
}
