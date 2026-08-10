"use client";

import { Camera } from "lucide-react";
import { MEMBERS } from "@/data/members";
import { Section, SectionTitle } from "@/components/ui/Section";
import { MemberCard } from "@/components/home/MemberCard";

export function MembersSection() {
  return (
    <Section id="anggota">
      <SectionTitle
        eyebrow="Formasi Regu"
        title={
          <>
            Delapan Sayap, <span className="text-gradient">Satu Regu</span>
          </>
        }
        description="Delapan anggota terbaik kelas VIII yang kompak, disiplin, dan tangguh. Arahkan kursor ke kartu untuk mengenal mereka lebih dekat."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {MEMBERS.map((member, i) => (
          <MemberCard key={member.id} member={member} index={i} />
        ))}
      </div>

      <div className="mt-10 flex items-center justify-center gap-2 text-xs text-mist">
        <Camera size={14} className="text-neon-blue" />
        Foto anggota dimuat otomatis dari folder
        <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-neon-blue">public/photos/</code>
      </div>
    </Section>
  );
}
