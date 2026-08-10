"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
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
  const reduce = useReducedMotion();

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
        window.setTimeout(() => setStatus("idle"), 5000);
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
        eyebrow="Hubungi Kami"
        title={
          <>
            Mari <span className="text-gradient">Terhubung</span>
          </>
        }
        description="Punya pertanyaan, pesan, atau ingin menyapa Regu Rajawali 1? Kirimkan pesan melalui form di bawah ini."
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        {/* Contact Info Cards */}
        <div className="flex flex-col gap-3.5">
          {[
            { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
            { icon: Instagram, label: "Instagram", value: CONTACT.instagram, href: "https://instagram.com" },
            { icon: MessageSquare, label: "Kelas", value: `Kelas ${SITE.kelas} • Tahun Ajaran ${SITE.tahun}`, href: null },
          ].map((c, i) => {
            const Icon = c.icon;
            const inner = (
              <div className="glass group flex items-center gap-4 rounded-2xl p-4.5 transition-all duration-300 hover:border-neon-blue/40 hover:shadow-glow">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-neon-blue/25 bg-neon-blue/10 text-neon-blue transition-transform duration-300 group-hover:bg-neon-blue group-hover:text-ink-950">
                  <Icon size={18} />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-mist">{c.label}</p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-white">{c.value}</p>
                </div>
              </div>
            );
            return (
              <motion.div
                key={c.label}
                initial={reduce ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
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

          <div className="gradient-border rounded-2xl p-[1px]">
            <div className="rounded-[calc(1rem-1px)] bg-ink-900/95 p-4.5">
              <p className="font-display text-sm font-bold text-white">{SITE.motto}</p>
              <p className="mt-1 text-xs leading-relaxed text-mist">
                Pesan akan tersimpan aman di database dan langsung terbaca oleh perwakilan regu.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <motion.form
          onSubmit={submit}
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="glass-strong space-y-4.5 rounded-3xl p-6 shadow-card sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="nama" className="mb-1.5 block font-mono text-[9.5px] uppercase tracking-[0.2em] text-mist">
                Nama Lengkap
              </label>
              <input
                id="nama"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                required
                placeholder="Nama kamu"
                className="h-11 w-full rounded-xl border border-white/10 bg-ink-900/80 px-4 text-sm text-white placeholder:text-mist/40 transition-colors focus:border-neon-blue/60 focus:shadow-glow focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block font-mono text-[9.5px] uppercase tracking-[0.2em] text-mist">
                Alamat Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="email@contoh.com"
                className="h-11 w-full rounded-xl border border-white/10 bg-ink-900/80 px-4 text-sm text-white placeholder:text-mist/40 transition-colors focus:border-neon-blue/60 focus:shadow-glow focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="pesan" className="mb-1.5 block font-mono text-[9.5px] uppercase tracking-[0.2em] text-mist">
              Pesan
            </label>
            <textarea
              id="pesan"
              value={pesan}
              onChange={(e) => setPesan(e.target.value)}
              required
              rows={4}
              placeholder="Tulis pesanmu di sini..."
              className="w-full resize-none rounded-xl border border-white/10 bg-ink-900/80 px-4 py-3 text-sm leading-relaxed text-white placeholder:text-mist/40 transition-colors focus:border-neon-blue/60 focus:shadow-glow focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <MagneticButton
              type="submit"
              disabled={status === "loading" || !nama || !email || !pesan}
              ariaLabel="Kirim pesan"
            >
              {status === "loading" ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Send size={15} />
              )}
              {status === "loading" ? "Mengirim..." : "Kirim Pesan"}
            </MagneticButton>

            {status === "success" && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-emerald-400"
              >
                <CheckCircle2 size={15} />
                Pesan terkirim dengan sukses!
              </motion.p>
            )}
            {status === "error" && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-red-400"
              >
                Gagal mengirim. Silakan coba kembali.
              </motion.p>
            )}
          </div>
        </motion.form>
      </div>
    </Section>
  );
}
