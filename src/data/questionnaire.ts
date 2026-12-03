// data/questionnaire.ts

export type QuestionType = "single" | "multiple" | "scale" | "text" | "emoji";

export interface QuestionOption {
  id: string;
  label: string;
  emoji?: string;
}

export interface Question {
  id: number;
  section: string;
  type: QuestionType;
  title: string;
  description?: string;
  required: boolean;
  options?: QuestionOption[];
  scale?: { min: number; max: number; minLabel: string; maxLabel: string };
  maxSelect?: number; // multiple uchun
  placeholder?: string; // text uchun
}

// ===== 15 TA SAVOL =====
export const QUESTIONS: Question[] = [
  // --- 01. Muloqot odatlari ---
  {
    id: 1,
    section: "Muloqot odatlari",
    type: "single",
    title: "Kundalik muloqotda qaysi platformadan ko'proq foydalanasiz?",
    required: true,
    options: [
      { id: "telegram", label: "Telegram", emoji: "✈️" },
      { id: "instagram", label: "Instagram", emoji: "📸" },
      { id: "facebook", label: "Facebook", emoji: "👥" },
      { id: "tiktok", label: "TikTok", emoji: "🎵" },
      { id: "whatsapp", label: "WhatsApp", emoji: "💬" },
      { id: "boshqa", label: "Boshqa", emoji: "🌐" },
    ],
  },
  {
    id: 2,
    section: "Muloqot odatlari",
    type: "multiple",
    title: "Muloqotda qaysi media birliklaridan foydalanasiz?",
    description: "Bir nechta variantni tanlashingiz mumkin.",
    required: true,
    maxSelect: 6,
    options: [
      { id: "emoji", label: "Emoji", emoji: "😊" },
      { id: "emoji-combo", label: "Emoji kombinatsiyasi", emoji: "😂🔥" },
      { id: "gif", label: "GIF", emoji: "🎞️" },
      { id: "sticker", label: "Stiker", emoji: "🖼️" },
      { id: "mem", label: "Mem", emoji: "🧠" },
      { id: "qisqartma", label: "Qisqartma", emoji: "🔤" },
      { id: "slang", label: "Slang va jargon", emoji: "💬" },
      { id: "yoq", label: "Foydalanmayman", emoji: "🚫" },
    ],
  },
  {
    id: 3,
    section: "Muloqot odatlari",
    type: "single",
    title: "Kuniga qancha vaqt ijtimoiy tarmoqlarda muloqot qilasiz?",
    required: true,
    options: [
      { id: "lt1", label: "1 soatdan kam" },
      { id: "1-3", label: "1–3 soat" },
      { id: "3-5", label: "3–5 soat" },
      { id: "gt5", label: "5 soatdan ko'p" },
    ],
  },
  {
    id: 4,
    section: "Muloqot odatlari",
    type: "single",
    title: "Emoji'larni qanchalik tez-tez ishlatasiz?",
    required: true,
    scale: { min: 1, max: 5, minLabel: "Hech qachon", maxLabel: "Har doim" },
    options: [
      { id: "1", label: "1" },
      { id: "2", label: "2" },
      { id: "3", label: "3" },
      { id: "4", label: "4" },
      { id: "5", label: "5" },
    ],
  },

  // --- 02. Ma'no va kontekst ---
  {
    id: 5,
    section: "Ma'no va kontekst",
    type: "single",
    title:
      "Bir xil emoji turli suhbatlarda turlicha ma'no anglatishi mumkinmi?",
    required: true,
    options: [
      { id: "ha", label: "Ha, albatta" },
      { id: "ba", label: "Ba'zan" },
      { id: "yoq", label: "Yo'q, ma'nosi bir xil" },
    ],
  },
  {
    id: 6,
    section: "Ma'no va kontekst",
    type: "multiple",
    title: "Emoji ma'nosini aniqlashda nimalarga e'tibor berasiz?",
    description: "Bir nechta variantni tanlang.",
    required: true,
    options: [
      { id: "matn", label: "Matn konteksti", emoji: "📝" },
      { id: "ohang", label: "Suhbat ohangi", emoji: "🎵" },
      { id: "kim", label: "Kim yozgani", emoji: "👤" },
      { id: "oldin", label: "Oldingi xabarlar", emoji: "⏮️" },
      { id: "kayfiyat", label: "Umumiy kayfiyat", emoji: "😌" },
      { id: "boshqa", label: "Boshqa", emoji: "🌐" },
    ],
  },
  {
    id: 7,
    section: "Ma'no va kontekst",
    type: "single",
    title: "Emoji tufayli tushunmovchilik yuz berganmi?",
    required: true,
    options: [
      { id: "tez", label: "Ha, tez-tez" },
      { id: "ba", label: "Ba'zan" },
      { id: "kam", label: "Kamdan-kam" },
      { id: "yoq", label: "Hech qachon" },
    ],
  },
  {
    id: 8,
    section: "Ma'no va kontekst",
    type: "text",
    title: "Emoji ma'nosi haqida qisqacha fikringizni yozing.",
    description: "Ixtiyoriy — tajribangizni o'rtoqlashing.",
    required: false,
    placeholder: "Masalan: 😅 emojisi ba'zan \"uzr\" ma'nosida ishlatiladi...",
  },
  {
    id: 9,
    section: "Ma'no va kontekst",
    type: "single",
    title: "Stiker va GIF'lar matn o'rnini bosishi mumkinmi?",
    required: true,
    options: [
      { id: "ha", label: "Ha, ko'pincha" },
      { id: "ba", label: "Ba'zan" },
      { id: "yoq", label: "Yo'q, matn kerak" },
    ],
  },

  // --- 03. Vaziyat va tanlov ---
  {
    id: 10,
    section: "Vaziyat va tanlov",
    type: "emoji",
    title: "Do'stingiz hazil yozdi. Qaysi belgi bilan javob berasiz?",
    required: true,
    options: [
      { id: "lol", label: "Kulgi", emoji: "😂" },
      { id: "heart", label: "Yurak", emoji: "❤️" },
      { id: "fire", label: "Olov", emoji: "🔥" },
      { id: "thumb", label: "Barmoq", emoji: "👍" },
      { id: "think", label: "O'ylash", emoji: "🤔" },
    ],
  },
  {
    id: 11,
    section: "Vaziyat va tanlov",
    type: "emoji",
    title: "Xabar sizni xafa qildi. Qanday munosabat bildirasiz?",
    required: true,
    options: [
      { id: "sad", label: "Xafa", emoji: "😢" },
      { id: "angry", label: "Jahli", emoji: "😠" },
      { id: "silent", label: "Javobsiz", emoji: "🤐" },
      { id: "question", label: "Savol", emoji: "❓" },
      { id: "calm", label: "Xotirjam", emoji: "😌" },
    ],
  },
  {
    id: 12,
    section: "Vaziyat va tanlov",
    type: "emoji",
    title: "Yangi tanishuvni boshlashda qaysi belgi mos?",
    required: true,
    options: [
      { id: "wave", label: "Salom", emoji: "👋" },
      { id: "smile", label: "Tabassum", emoji: "😊" },
      { id: "heart", label: "Yurak", emoji: "❤️" },
      { id: "star", label: "Yulduz", emoji: "⭐" },
      { id: "coffee", label: "Kofe", emoji: "☕" },
    ],
  },
  {
    id: 13,
    section: "Vaziyat va tanlov",
    type: "emoji",
    title: "Rahmat aytish uchun qaysi belgini tanlaysiz?",
    required: true,
    options: [
      { id: "pray", label: "Iltimos", emoji: "🙏" },
      { id: "heart", label: "Yurak", emoji: "❤️" },
      { id: "thumb", label: "Barmoq", emoji: "👍" },
      { id: "flower", label: "Gul", emoji: "🌸" },
      { id: "sparkle", label: "Yaltiroq", emoji: "✨" },
    ],
  },
  {
    id: 14,
    section: "Vaziyat va tanlov",
    type: "single",
    title: "Yosh guruhini tanlang.",
    description: "Ma'lumotlar anonim tarzda tahlil qilinadi.",
    required: true,
    options: [
      { id: "18-24", label: "18–24" },
      { id: "25-34", label: "25–34" },
      { id: "35-44", label: "35–44" },
      { id: "45+", label: "45 va undan katta" },
    ],
  },
  {
    id: 15,
    section: "Vaziyat va tanlov",
    type: "single",
    title: "So'rovnomaga qo'shimcha fikr yoki taklif bormi?",
    required: false,
    placeholder: "Ixtiyoriy javob...",
  },
];

// Bo'limlar bo'yicha guruhlash (UI uchun)
export const SECTIONS = [
  {
    id: "Muloqot odatlari",
    label: "Muloqot odatlari",
    desc: "Platforma, media turi va reaksiyalar",
  },
  {
    id: "Ma'no va kontekst",
    label: "Ma'no va kontekst",
    desc: "Suhbat, talqin va tushunmovchiliklar",
  },
  {
    id: "Vaziyat va tanlov",
    label: "Vaziyat va tanlov",
    desc: "Belgilar orqali munosabat bildirish",
  },
];

// Jami savollar soni (avtomatik hisoblanadi)
export const TOTAL_QUESTIONS = QUESTIONS.length;
