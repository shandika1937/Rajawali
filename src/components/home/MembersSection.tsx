"use client";

import { Camera } from "lucide-react";
import { MEMBERS } from "@/data/members";
import { Section, SectionTitle } from "@/components/ui/Section";
import { MemberCard } from "@/components/home/MemberCard";

export function MembersSection() {
  return (
    <Section id="anggota">
      <SectionTitle
        eyebrow="01 — Anggota"
        title={
          <>
            Delapan Sayap, <span className="text-gradient">Satu Regu</span>
          </>
        }
        description={
          <>
            Delapan anggota terbaik kelas VIII yang kompak, disiplin, dan tangguh.
            Arahkan kursor ke kartu untuk mengenal mereka lebih dekat.{" "}
            <span className="text-mist/80">
              Foto otomatis terbaca dari folder <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[0.85em] text-neon-blue">public/photos/</code> — belum ada foto? Avatar elang ditampilkan.
            </span>
          </>
        }
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {MEMBERS.map((member, i) => (
          <MemberCard key={member.id} member={member} index={i} />
        ))}
      </div>

      <div className="mt-10 flex items-center justify-center gap-2 text-xs text-mist">
        <Camera size={14} className="text-neon-blue" />
        Cara menambah foto: unggah file bernama sama dengan anggota, contoh
        <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-neon-blue">bisma-anugerah-mulia.jpg</code>
      </div>
    </Section>
  );
}
