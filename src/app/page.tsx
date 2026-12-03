// app/tadqiqot/page.tsx
import Link from "next/link";
import {
  FaTelegram,
  FaInstagram,
  FaFacebook,
  FaTiktok,
  FaUserAstronaut,
  FaLightbulb,
  FaFlask,
  FaBook,
  FaNewspaper,
  FaLandmark,
  FaBullhorn,
  FaSearch,
  FaClipboardList,
  FaBalanceScale,
  FaPenNib,
  FaArrowRight,
  FaCheckCircle,
  FaQuoteLeft,
} from "react-icons/fa";
import { NAVBAR_COLORS as C } from "@/constants/colors";
import AuthorCard from "@/components/AuthorCard";

export const metadata = {
  title: "Tadqiqot haqida | Raqamli muloqotning o'zbekcha lug'ati",
  description:
    "Kuzatuv, so'rovnoma va lug'aviy manbalar asosida media birliklarining ma'nosini o'rganamiz.",
};

export default function TadqiqotPage() {
  // 01 / G'oya
  const ideaDirections = [
    {
      icon: FaSearch,
      title: "Kontekstli kuzatuv",
      desc: "Ochiq muloqotdagi media birliklarini kontekst bilan o'rganish.",
    },
    {
      icon: FaClipboardList,
      title: "So'rovnoma tahlili",
      desc: "Ishtirokchilarning talqini va tanlovlarini yig'ish.",
    },
  ];

  // Tadqiqot asoslari
  const foundations = [
    {
      num: "01",
      icon: FaBook,
      title: "Ta'lim va bilim",
      desc: "Dars, tavsiya va e'lonlarga qoldirilgan reaksiyalar: qiziqish, qo'llab-quvvatlash yoki savolni qanday ifodalash mumkin?",
    },
    {
      num: "02",
      icon: FaNewspaper,
      title: "Xabar va jamoatchilik",
      desc: "Yangilik, jamiyat va siyosat mavzusidagi postlarda munosabatni bildiruvchi belgilar hamda izoh konteksti.",
    },
    {
      num: "03",
      icon: FaBullhorn,
      title: "Ochiq suhbatlar",
      desc: "Guruh va izohlarda matnni to'ldiruvchi, qisqartiruvchi yoki uning ohangini o'zgartiruvchi media birliklar.",
    },
    {
      num: "04",
      icon: FaUserAstronaut,
      title: "Tanishuv va muloqot",
      desc: "Suhbatni boshlash, yaqinlik, hazil yoki ehtiyotkor munosabatni so'z o'rnida media bilan ifodalash.",
    },
    {
      num: "05",
      icon: FaClipboardList,
      title: "So'rovnoma javoblari",
      desc: "Yosh, asosiy platforma, muloqot odatlari va yetti hissiy vaziyatdagi emoji tanlovlari. Javoblar yig'ilgach, talqinlar shu mezonlar bo'yicha qiyoslanadi.",
    },
  ];

  // 02 / Usul
  const steps = [
    {
      step: "1",
      icon: FaSearch,
      title: "Kuzatish",
      desc: "Post, reaksiya va suhbatdagi media birlik tanlanadi. Mavzu hamda manba qayd etiladi.",
    },
    {
      step: "2",
      icon: FaClipboardList,
      title: "So'rash",
      desc: "18 savolli so'rovnomada muloqot odatlari va vaziyatga mos belgi tanlovlari yig'iladi.",
    },
    {
      step: "3",
      icon: FaBalanceScale,
      title: "Qiyoslash",
      desc: "Kuzatuvlar ishtirokchi tanlovlari, yosh guruhi va asosiy platformasi bilan qiyoslanadi.",
    },
    {
      step: "4",
      icon: FaPenNib,
      title: "Izohlash",
      desc: "Asosiy ma'no, qo'llanish vaziyati, izohiy namuna va tayanch manbalar lug'at maqolasiga jamlanadi.",
    },
  ];

  // 03 / Manbalar
  const sources = [
    {
      code: "IF",
      category: "Ta'lim",
      name: "Ibrat Farzandlari",
      desc: "Til o'rganish materiallari, ta'limiy postlar va auditoriya reaksiyalari.",
      links: [
        { label: "Telegram", href: "https://t.me", icon: FaTelegram },
        {
          label: "Instagram",
          href: "https://instagram.com",
          icon: FaInstagram,
        },
      ],
      tag: "Rasmiy loyiha",
    },
    {
      code: "K",
      category: "Yangiliklar",
      name: "Kun.uz",
      desc: "Yangilik va jamiyat mavzusidagi postlar ostidagi munosabatlarni kontekstda kuzatish.",
      links: [
        { label: "Telegram", href: "https://t.me/kunuz", icon: FaTelegram },
        { label: "Nashr sayti", href: "https://kun.uz", icon: FaNewspaper },
      ],
      tag: null,
    },
    {
      code: "G",
      category: "Jamiyat va siyosat",
      name: "Gazeta",
      desc: "O'zbekcha yangiliklar, jamoatchilik muhokamalari va turli platformalardagi media ifodalari.",
      links: [
        { label: "Telegram", href: "https://t.me", icon: FaTelegram },
        {
          label: "Instagram",
          href: "https://instagram.com",
          icon: FaInstagram,
        },
        { label: "Facebook", href: "https://facebook.com", icon: FaFacebook },
      ],
      tag: null,
    },
    {
      code: "O'A",
      category: "Rasmiy axborot",
      name: "O'zA",
      desc: "Rasmiy xabarlar va ijtimoiy-siyosiy mavzulardagi postlar uchun taqqoslash manbasi.",
      links: [
        { label: "Telegram", href: "https://t.me", icon: FaTelegram },
        { label: "Agentlik sayti", href: "https://uza.uz", icon: FaLandmark },
      ],
      tag: null,
    },
  ];

  return (
    <main style={{ backgroundColor: "#f8fafc" }}>
      {/* ===== HERO ===== */}
      <section
        className="relative overflow-hidden"
        style={{ backgroundColor: C.primary }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative z-10">
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-center">
            {/* CHAP: Matn */}
            <div className="lg:col-span-3">
              <span
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-6"
                style={{
                  backgroundColor: "rgba(245,158,11,0.15)",
                  color: C.gold,
                  border: `1px solid ${C.goldSoft}`,
                }}
              >
                <FaFlask className="text-xs" />
                Tadqiqot haqida
              </span>
              <h1
                className="text-4xl md:text-5xl font-bold leading-tight mb-5"
                style={{ color: C.white }}
              >
                Raqamli muloqotning
                <span style={{ color: C.gold }}> o'zbekcha lug'ati</span>
              </h1>
              <p
                className="text-lg leading-relaxed mb-8"
                style={{ color: C.whiteSoft }}
              >
                Kuzatuv, so'rovnoma va lug'aviy manbalar asosida media
                birliklarining ma'nosini o'rganamiz.
              </p>

              {/* Ijtimoiy tarmoqlar */}
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "Telegram", href: "https://t.me", icon: FaTelegram },
                  {
                    label: "Instagram",
                    href: "https://instagram.com",
                    icon: FaInstagram,
                  },
                  {
                    label: "Facebook",
                    href: "https://facebook.com",
                    icon: FaFacebook,
                  },
                  {
                    label: "TikTok",
                    href: "https://tiktok.com",
                    icon: FaTiktok,
                  },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors"
                    style={{
                      backgroundColor: C.pillBg,
                      color: C.white,
                      border: `1px solid ${C.border}`,
                    }}
                  >
                    <s.icon style={{ color: C.gold }} />
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          className="absolute -right-24 -top-24 w-96 h-96 rounded-full opacity-20 pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${C.gold} 0%, transparent 70%)`,
          }}
        />
      </section>

      {/* O'NG: Muallif kartochkasi */}
      <div className="lg:col-span-2 flex justify-center lg:justify-end">
        <AuthorCard />
      </div>

      {/* ===== 01 / G'OYA ===== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <SectionHeading
          number="01 / G'oya"
          title="Bir belgi turli suhbatlarda nimani anglatadi?"
          subtitle="Ilmiy yondashuv"
        />

        <div
          className="rounded-2xl p-6 md:p-8 bg-white shadow-sm border mb-6"
          style={{ borderColor: "#e5e7eb" }}
        >
          <p className="text-base leading-relaxed text-slate-700 mb-6">
            Lug'at g'oyasi ta'lim, yangilik va ijtimoiy-siyosiy kanallardagi
            postlarga bildirilgan reaksiyalar hamda kundalik va tanishuv
            suhbatlarida so'z o'rnida emoji, stiker, GIF va mem ishlatilishini
            kuzatishdan kelib chiqqan. Tadqiqot ikki yo'nalishga tayanadi: ochiq
            muloqotdagi media birliklarini kontekst bilan o'rganish va
            so'rovnoma orqali ishtirokchilarning talqini hamda tanlovlarini
            yig'ish. Bu ma'lumotlar lug'at izohlarini qiyoslash va
            aniqlashtirishga xizmat qiladi.
          </p>

          {/* Iqtibos */}
          <div
            className="flex items-start gap-3 rounded-xl p-4"
            style={{ backgroundColor: "rgba(79,70,229,0.06)" }}
          >
            <FaQuoteLeft
              className="text-lg flex-shrink-0 mt-1"
              style={{ color: C.accent }}
            />
            <p
              className="text-sm md:text-base italic font-medium"
              style={{ color: C.primary }}
            >
              Tasvirni tanish — uning vaziyatdagi ma'nosini bilish degani emas.
            </p>
          </div>
        </div>

        {/* Ikki yo'nalish */}
        <div className="grid sm:grid-cols-2 gap-4">
          {ideaDirections.map((d) => (
            <div
              key={d.title}
              className="flex items-start gap-3 rounded-2xl p-5 bg-white border transition-colors hover:border-indigo-300"
              style={{ borderColor: "#e5e7eb" }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "rgba(79,70,229,0.1)" }}
              >
                <d.icon className="text-lg" style={{ color: C.accent }} />
              </div>
              <div>
                <h3
                  className="text-sm font-bold mb-1"
                  style={{ color: C.primary }}
                >
                  {d.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {d.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== TADQIQOT ASOSLARI ===== */}
      <section
        className="py-16 md:py-20"
        style={{ backgroundColor: "#f1f5f9" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span
              className="text-sm font-bold tracking-widest uppercase"
              style={{ color: C.accent }}
            >
              Tadqiqot asoslari
            </span>
            <h2
              className="text-2xl md:text-3xl font-bold mt-2"
              style={{ color: C.primary }}
            >
              Kuzatuv va so'rovnoma ma'lumotlari
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {foundations.map((f) => (
              <div
                key={f.num}
                className="rounded-2xl p-5 bg-white border transition-all hover:-translate-y-1 hover:shadow-md"
                style={{ borderColor: "#e5e7eb" }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: C.primary }}
                  >
                    <f.icon className="text-base" style={{ color: C.gold }} />
                  </div>
                  <span
                    className="text-2xl font-black opacity-20"
                    style={{ color: C.primary }}
                  >
                    {f.num}
                  </span>
                </div>
                <h3
                  className="text-sm font-bold mb-1.5"
                  style={{ color: C.primary }}
                >
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 02 / USUL ===== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <SectionHeading
          number="02 / Usul"
          title="Kuzatuvdan lug'at maqolasigacha"
          subtitle="Tadqiqot bosqichlari"
        />

        {/* Vertikal timeline */}
        <div className="relative">
          <div
            className="absolute left-6 top-6 bottom-6 w-0.5 hidden sm:block"
            style={{ backgroundColor: "#e5e7eb" }}
          />
          <div className="space-y-4">
            {steps.map((s) => (
              <div
                key={s.step}
                className="relative flex items-start gap-4 sm:gap-6"
              >
                <div
                  className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-lg"
                  style={{ backgroundColor: C.primary, color: C.gold }}
                >
                  {s.step}
                </div>
                <div
                  className="flex-1 rounded-2xl p-5 bg-white border"
                  style={{ borderColor: "#e5e7eb" }}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <s.icon className="text-base" style={{ color: C.accent }} />
                    <h3
                      className="text-sm font-bold"
                      style={{ color: C.primary }}
                    >
                      {s.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="mt-6 flex items-start gap-3 rounded-xl p-4"
          style={{
            backgroundColor: "rgba(245,158,11,0.08)",
            border: `1px solid rgba(245,158,11,0.25)`,
          }}
        >
          <FaCheckCircle
            className="text-base flex-shrink-0 mt-0.5"
            style={{ color: C.gold }}
          />
          <p className="text-sm leading-relaxed text-slate-700">
            Ochiq manba qayd etiladi. Shaxsiy yozishma faqat rozilik va
            anonimlashtirish bilan o'rganiladi.
          </p>
        </div>
      </section>

      {/* ===== 03 / MANBALAR ===== */}
      <section
        className="py-16 md:py-20"
        style={{ backgroundColor: "#f1f5f9" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            number="03 / Manbalar"
            title="Tadqiqotning tayanch manbalari"
            subtitle="Ochiq manbalar"
          />

          <div
            className="rounded-xl p-4 mb-6 flex items-start gap-3"
            style={{ backgroundColor: "rgba(79,70,229,0.06)" }}
          >
            <FaLightbulb
              className="text-lg flex-shrink-0 mt-0.5"
              style={{ color: C.accent }}
            />
            <p className="text-sm leading-relaxed text-slate-700">
              <strong style={{ color: C.primary }}>
                Ilmiy va texnik asos:
              </strong>{" "}
              ochiq post va reaksiyalar kuzatuv uchun, rasmiy qo'llanmalar va
              ilmiy ishlar talqinlarni asoslash uchun saralangan.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {sources.map((s) => (
              <div
                key={s.code}
                className="rounded-2xl p-5 bg-white border transition-all hover:shadow-md"
                style={{ borderColor: "#e5e7eb" }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm"
                      style={{
                        backgroundColor: C.primary,
                        color: C.gold,
                      }}
                    >
                      {s.code}
                    </div>
                    <div>
                      <p
                        className="text-xs font-semibold uppercase tracking-wider mb-0.5"
                        style={{ color: C.accent }}
                      >
                        {s.category}
                      </p>
                      <h3
                        className="text-base font-bold"
                        style={{ color: C.primary }}
                      >
                        {s.name}
                      </h3>
                    </div>
                  </div>
                  {s.tag && (
                    <span
                      className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: "rgba(245,158,11,0.15)",
                        color: C.gold,
                      }}
                    >
                      {s.tag}
                    </span>
                  )}
                </div>
                <p className="text-sm leading-relaxed text-slate-600 mb-4">
                  {s.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {s.links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full transition-colors"
                      style={{
                        backgroundColor: "rgba(30,27,75,0.06)",
                        color: C.primary,
                      }}
                    >
                      <l.icon className="text-xs" style={{ color: C.accent }} />
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 04 / ISHTIROK + LITSENZIYALAR ===== */}
      <section
        className="py-16 md:py-20"
        style={{ backgroundColor: C.primary }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Ishtirok CTA */}
          <div className="max-w-2xl mb-10">
            <span
              className="text-sm font-bold tracking-widest uppercase"
              style={{ color: C.gold }}
            >
              04 / Ishtirok
            </span>
            <h2
              className="text-3xl md:text-4xl font-bold mt-2 mb-3"
              style={{ color: C.white }}
            >
              Sizning talqiningiz ham muhim.
            </h2>
            <p
              className="text-base leading-relaxed mb-6"
              style={{ color: C.whiteSoft }}
            >
              Media birliklari haqidagi tajribangiz bilan o'rtoqlashing.
            </p>
            <Link
              href="/questionnaire"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-transform active:scale-[0.97]"
              style={{ backgroundColor: C.gold, color: C.primary }}
            >
              So'rovnomaga o'tish
              <FaArrowRight className="text-sm" />
            </Link>
          </div>

          {/* Litsenziyalar */}
          <div
            className="rounded-2xl p-6 md:p-8"
            style={{
              backgroundColor: "rgba(255,255,255,0.05)",
              border: `1px solid ${C.border}`,
            }}
          >
            <div className="flex items-center gap-2 mb-3">
              <FaBalanceScale className="text-base" style={{ color: C.gold }} />
              <h3
                className="text-sm font-bold uppercase tracking-wider"
                style={{ color: C.white }}
              >
                Shrift va tasvir litsenziyalari
              </h3>
            </div>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ color: C.whiteSoft }}
            >
              Source Serif 4 va Source Sans 3 — SIL OFL. Twemoji 16.0.1 —
              Twitter va Twemoji mualliflari, CC BY 4.0. Emoji nomlari: Unicode
              16.0 va CLDR 46 (o'zbekcha), Unicode License v3.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Serif", "Sans", "Twemoji", "Unicode"].map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium px-3 py-1 rounded-full"
                  style={{
                    backgroundColor: C.pillBg,
                    color: C.whiteSoft,
                    border: `1px solid ${C.border}`,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ===== Yordamchi komponent ===== */
function SectionHeading({
  number,
  title,
  subtitle,
}: {
  number: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-8">
      <span
        className="text-sm font-bold tracking-widest uppercase"
        style={{ color: C.accent }}
      >
        {number}
      </span>
      <h2
        className="text-2xl md:text-3xl font-bold mt-1 mb-1"
        style={{ color: C.primary }}
      >
        {title}
      </h2>
      <p className="text-sm text-slate-500">{subtitle}</p>
    </div>
  );
}
