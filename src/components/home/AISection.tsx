"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Bot,
  Cpu,
  Eraser,
  Mic,
  MicOff,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
  WifiOff,
} from "lucide-react";
import { SITE } from "@/data/site";
import { getAIResponse, SUGGESTED_QUESTIONS } from "@/lib/bisma-engine";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/types";
import { Section, SectionTitle } from "@/components/ui/Section";
import { EagleMark } from "@/components/ui/EagleMark";

const STORAGE_KEY = "rr1-bisma-history";

type SpeechRecognitionLike = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>>; resultIndex?: number }) => void) | null;
  onend: (() => void) | null;
  onerror: ((event: { error: string }) => void) | null;
};

function getSpeechRecognition(): (new () => SpeechRecognitionLike) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

function speak(text: string) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const clean = text.replace(/\*\*/g, "").replace(/\*/g, "").replace(/[_•]/g, "").replace(/\n+/g, ". ");
  const utterance = new SpeechSynthesisUtterance(clean);
  utterance.lang = "id-ID";
  utterance.rate = 1.02;
  utterance.pitch = 1;
  const voices = window.speechSynthesis.getVoices();
  const idVoice = voices.find((v) => v.lang.toLowerCase().startsWith("id"));
  if (idVoice) utterance.voice = idVoice;
  window.speechSynthesis.speak(utterance);
}

function formatTime(ts: number): string {
  return new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit", hour12: false }).format(ts);
}

const FEATURES = [
  { icon: WifiOff, label: "Offline 100%", text: "Semua jawaban dihitung langsung di perangkatmu tanpa server eksternal." },
  { icon: Bot, label: "Hafal Jadwal", text: "Menjawab jadwal hari ini, besok, lusa, hingga jam per mata pelajaran." },
  { icon: Mic, label: "Interaksi Suara", text: "Dapat diajak berbicara dan membacakan jawaban suara secara otomatis." },
  { icon: Cpu, label: "Cepat & Tepat", text: "Sinkron dengan jam perangkat sehingga jawaban selalu akurat." },
];

export function AISection() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [listening, setListening] = useState(false);
  const [recognition, setRecognition] = useState<SpeechRecognitionLike | null>(null);
  const [micSupported, setMicSupported] = useState(true);
  const reduce = useReducedMotion();

  const listRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const soundOnRef = useRef(true);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load history
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ChatMessage[];
        if (Array.isArray(parsed) && parsed.length) {
          setMessages(parsed);
          return;
        }
      }
    } catch {
      /* ignore */
    }
    const greeting: ChatMessage = {
      id: `g-${Date.now()}`,
      role: "assistant",
      content: getAIResponse("").text,
      time: Date.now(),
    };
    setMessages([greeting]);
  }, []);

  // Save history
  useEffect(() => {
    if (!messages.length) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-60)));
    } catch {
      /* ignore storage full */
    }
  }, [messages]);

  // Smooth scroll to bottom
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  // Speech Recognition initialization
  useEffect(() => {
    const SR = getSpeechRecognition();
    if (!SR) {
      setMicSupported(false);
      return;
    }
    const rec = new SR();
    rec.lang = "id-ID";
    rec.continuous = false;
    rec.interimResults = false;
    rec.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((r) => r[0]?.transcript ?? "")
        .join(" ");
      setInput((prev) => (prev ? `${prev} ${transcript}` : transcript).trim());
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recognitionRef.current = rec;
    setRecognition(rec);
  }, []);

  soundOnRef.current = soundOn;

  const handleSend = useCallback(
    (raw?: string) => {
      const text = (raw ?? input).trim();
      if (!text || typing) return;
      setInput("");

      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        role: "user",
        content: text,
        time: Date.now(),
      };
      setMessages((m) => [...m, userMsg]);
      setTyping(true);

      window.setTimeout(() => {
        const answer = getAIResponse(text);
        const botMsg: ChatMessage = {
          id: `b-${Date.now()}`,
          role: "assistant",
          content: answer.text,
          time: Date.now(),
        };
        setMessages((m) => [...m, botMsg]);
        setTyping(false);
        if (soundOnRef.current) speak(answer.text);
      }, 550 + Math.random() * 450);
    },
    [input, typing]
  );

  const toggleMic = () => {
    if (!recognition) return;
    if (listening) {
      recognition.stop();
      setListening(false);
      return;
    }
    recognition.start();
    setListening(true);
  };

  const clearChat = () => {
    window.speechSynthesis?.cancel();
    setMessages([]);
    const greeting: ChatMessage = {
      id: `g-${Date.now()}`,
      role: "assistant",
      content: getAIResponse("").text,
      time: Date.now(),
    };
    setMessages([greeting]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  };

  return (
    <Section id="bisma">
      <SectionTitle
        eyebrow="Asisten Cerdas"
        title={
          <>
            Tanya <span className="text-gradient">Bisma AI</span> Seputar Jadwal
          </>
        }
        description="Asisten virtual Regu Rajawali 1 yang berjalan 100% offline di browsermu. Tanyakan jadwal harian, mata pelajaran, atau informasi anggota regu."
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
        {/* Left column: Feature info */}
        <div className="flex flex-col gap-4">
          <div className="glass-strong rounded-3xl p-6 shadow-card">
            <div className="flex items-center gap-4">
              <div className="relative">
                <span className="absolute -inset-2 rounded-full border border-neon-blue/30" />
                <EagleMark size={52} className="drop-shadow-[0_0_16px_rgba(0,200,255,0.6)]" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Bisma <span className="text-gradient">AI</span>
                </h3>
                <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-mist">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.6)]" />
                  Engine Lokal Aktif
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-mist">
              Menghitung jadwal secara langsung dari waktu perangkatmu untuk kepastian informasi hari ini, besok, maupun lusa.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.label}
                  className="group rounded-2xl border border-white/8 bg-white/[0.03] p-4 transition-all duration-300 hover:border-neon-blue/40 hover:shadow-glow"
                >
                  <Icon size={18} className="text-neon-blue transition-transform duration-300 group-hover:scale-110" />
                  <p className="mt-2.5 text-sm font-semibold text-white">{f.label}</p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-mist">{f.text}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column: Interactive Chat Panel */}
        <div className="glass-strong flex flex-col overflow-hidden rounded-3xl shadow-card">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/8 px-5 py-3.5">
            <div className="flex items-center gap-3">
              <div className="relative">
                <EagleMark size={32} />
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-ink-900 bg-emerald-400" />
              </div>
              <div className="leading-tight">
                <p className="font-display text-sm font-bold text-white">Bisma AI</p>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-mist">
                  {typing ? "sedang mengetik..." : "siap membantu"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setSoundOn((v) => !v)}
                aria-label={soundOn ? "Matikan suara" : "Nyalakan suara"}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg transition-all active:scale-95",
                  soundOn ? "liquid-glass-pill text-neon-blue" : "text-mist hover:text-white"
                )}
              >
                {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
              </button>
              <button
                onClick={clearChat}
                aria-label="Bersihkan riwayat chat"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-mist transition-all active:scale-95 hover:text-gold"
              >
                <Eraser size={15} />
              </button>
            </div>
          </div>

          {/* Messages list with Spring animations */}
          <div ref={listRef} className="flex h-[380px] flex-col gap-3 overflow-y-auto px-5 py-4 sm:h-[420px]">
            <AnimatePresence initial={false}>
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={reduce ? false : { opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className={cn("flex items-end gap-2.5", m.role === "user" ? "flex-row-reverse" : "")}
                >
                  {m.role === "assistant" && (
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-neon-blue/30 bg-ink-800">
                      <EagleMark size={18} />
                    </div>
                  )}
                  <div
                    className={cn(
                      "max-w-[84%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed shadow-sm",
                      m.role === "user"
                        ? "rounded-br-sm bg-gradient-to-br from-neon-blue to-neon-indigo text-white shadow-glow"
                        : "rounded-bl-sm border border-white/10 bg-white/[0.05] text-mist-light"
                    )}
                  >
                    {m.content.split("\n").map((line, i) => {
                      const bold = line.match(/\*\*(.+?)\*\*/);
                      const render = bold ? (
                        <>
                          {line.slice(0, line.indexOf("**"))}
                          <strong className="text-white">{bold[1]}</strong>
                          {line.slice(line.indexOf("**") + bold[0].length)}
                        </>
                      ) : (
                        line
                      );
                      return <p key={i}>{render}</p>;
                    })}
                    <span className="mt-1 block text-right font-mono text-[8px] uppercase tracking-wider text-mist/60">
                      {formatTime(m.time)}
                    </span>
                  </div>
                </motion.div>
              ))}

              {typing && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-end gap-2.5"
                >
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-neon-blue/30 bg-ink-800">
                    <EagleMark size={18} />
                  </div>
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-white/8 bg-white/[0.05] px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-neon-blue"
                        animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.12 }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Quick suggestions */}
          <div className="flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => handleSend(q)}
                className="shrink-0 rounded-full border border-neon-blue/25 bg-neon-blue/[0.06] px-3 py-1 text-[11px] text-neon-blue transition-all duration-200 hover:border-neon-blue/60 hover:bg-neon-blue/15 active:scale-95"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-4 pt-1">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2 rounded-2xl border border-white/10 bg-ink-900/80 p-1.5 pl-3.5 focus-within:border-neon-blue/50 focus-within:shadow-glow"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Tanya jadwal... contoh: besok jadwal apa?"
                aria-label="Pertanyaan untuk Bisma AI"
                className="h-9 flex-1 bg-transparent text-sm text-white placeholder:text-mist/50 focus:outline-none"
              />
              <button
                type="button"
                onClick={toggleMic}
                disabled={!micSupported}
                aria-label={listening ? "Berhenti merekam" : "Input suara"}
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform active:scale-95",
                  listening
                    ? "bg-red-500/20 text-red-400 shadow-[0_0_14px_rgba(239,68,68,0.4)]"
                    : "glass text-mist hover:text-neon-blue",
                  !micSupported && "opacity-40"
                )}
              >
                {listening ? <MicOff size={15} /> : <Mic size={15} />}
              </button>
              <button
                type="submit"
                aria-label="Kirim pesan"
                disabled={!input.trim() || typing}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-neon-blue to-neon-indigo text-white shadow-glow transition-all hover:shadow-glow-lg disabled:opacity-40 disabled:shadow-none active:scale-95"
              >
                <Send size={14} />
              </button>
            </form>
            <p className="mt-2 flex items-center gap-1.5 px-1 font-mono text-[8.5px] uppercase tracking-[0.2em] text-mist/60">
              <Sparkles size={9} className="text-gold" />
              {SITE.name} • Menghitung offline di perangkat
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
