export type DayKey = "senin" | "selasa" | "rabu" | "kamis" | "jumat" | "sabtu";

export type PeriodType = "lesson" | "break" | "ceremony";

export interface Period {
  /** Nomor jam pelajaran (undefined untuk istirahat). */
  no?: number;
  label: string;
  type: PeriodType;
}

export interface Member {
  id: number;
  name: string;
  slug: string;
  role: string;
  quote: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  time: number;
}

export interface AIResponse {
  text: string;
  intent: string;
}
