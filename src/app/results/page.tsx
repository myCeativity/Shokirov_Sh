// app/natijalar/page.tsx
import {
  FaChartBar,
  FaUsers,
  FaClipboardList,
  FaBookOpen,
  FaFilter,
  FaSmile,
  FaLayerGroup,
  FaImage,
  FaStickerMule,
  FaBrain,
  FaLightbulb,
  FaTag,
  FaHashtag,
  FaCode,
  FaComments,
  FaBan,
  FaUserFriends,
  FaMobileAlt,
  FaRegCalendarAlt,
  FaLock,
  FaChevronRight,
} from "react-icons/fa";
import { MdEmojiEmotions } from "react-icons/md";
import { NAVBAR_COLORS as C } from "@/constants/colors";

export const metadata = {
  title: "Natijalar | Raqamli muloqotning o'zbekcha lug'ati",
  description:
    "Ishtirok, media tanlovi va muloqot odatlari bo'yicha tadqiqot natijalari.",
};

export default function NatijalarPage() {
  // Asosiy statistika
  const stats = [
    {
      icon: FaUsers,
      value: "321",
      label: "Qatnashganlar",
      desc: "Dastlabki bosqich javoblari",
    },
    {
      icon: FaClipboardList,
      value: "3",
      label: "So'rovnomalar",
      desc: "Panel uchun ochilgan",
    },
    {
      icon: FaChartBar,
      value: "4527",
      label: "Javoblar",
      desc: "Savollar bo'yicha yozuvlar",
    },
    {
      icon: FaBookOpen,
      value: "1209",
      label: "Lug'at maqolalari",
      desc: "Nashr qilingan birliklar",
    },
  ];

  // Lug'at tarkibi
  const dictionary = [
    { label: "Emoji", value: 460, icon: MdEmojiEmotions },
    { label: "Emoji kombinatsiyasi", value: 61, icon: FaLayerGroup },
    { label: "GIF", value: 304, icon: FaImage },
    { label: "Stiker", value: 122, icon: FaStickerMule },
    { label: "Mem", value: 82, icon: FaBrain },
    { label: "Neologizm", value: 80, icon: FaLightbulb },
    { label: "Kalitso'z", value: 4, icon: FaTag },
    { label: "Raqamli termin", value: 11, icon: FaHashtag },
    { label: "Qisqartma", value: 7, icon: FaCode },
    { label: "Slang va jargon", value: 75, icon: FaComments },
    { label: "So'zlashuv birligi", value: 3, icon: FaComments },
  ];

  // Media tanlovi
  const mediaChoices = [
    { label: "Emoji", count: 196, total: 321 },
    { label: "Emoji kombinatsiyasi", count: 46, total: 321 },
    { label: "GIF", count: 79, total: 321 },
    { label: "Stiker", count: 171, total: 321 },
    { label: "Mem", count: 48, total: 321 },
    { label: "Neologizm", count: 0, total: 321 },
    { label: "Kalitso'z", count: 0, total: 321 },
    { label: "Raqamli termin", count: 0, total: 321 },
    { label: "Qisqartma", count: 87, total: 321 },
    { label: "Slang va jargon", count: 28, total: 321 },
    { label: "So'zlashuv birligi", count: 0, total: 321 },
    { label: "Foydalanmayman", count: 32, total: 321 },
  ];

  // So'rovnomalar bo'yicha ishtirok
  const surveys = [
    { name: "Media va kundalik muloqot", submitted: 321, total: 321 },
    { name: "Media va kundalik muloqot", submitted: 0, total: 321 },
    { name: "Media va kundalik muloqot", submitted: 0, total: 321 },
  ];

  // Savollar kesimida
  const questionData = [
    { label: "Emoji", count: 196, total: 321 },
    { label: "Emoji kombinatsiyasi", count: 46, total: 321 },
    { label: "GIF", count: 79, total: 321 },
    { label: "Stiker", count: 171, total: 321 },
    { label: "Mem", count: 48, total: 321 },
    { label: "Qisqartma", count: 87, total: 321 },
    { label: "Slang", count: 28, total: 321 },
    { label: "Foydalanmayman", count: 32, total: 321 },
  ];

  // Filtrlar
  const filters = [
    { label: "Yosh", options: "Barcha yoshlar" },
    { label: "Platforma", options: "Barcha platformalar" },
    { label: "Media tanlovi", options: "Barcha turlar" },
  ];

  return (
    <main style={{ backgroundColor: "#f8fafc" }}>
      {/* ===== HERO ===== */}
      <section
        className="relative overflow-hidden pb-16 md:pb-20"
        style={{ backgroundColor: C.primary }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 md:pt-28 relative z-10">
          <div className="max-w-3xl">
            {/* Breadcrumb */}
            <div
              className="flex items-center gap-2 text-xs mb-4"
              style={{ color: C.whiteMuted }}
            >
              <span>Tadqiqot</span>
              <FaChevronRight className="text-[8px]" />
              <span style={{ color: C.gold }}>Natijalar</span>
            </div>

            <span
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-6"
              style={{
                backgroundColor: "rgba(245,158,11,0.15)",
                color: C.gold,
                border: `1px solid ${C.goldSoft}`,
              }}
            >
              <FaChartBar className="text-xs" />
              Natijalar
            </span>

            <h1
              className="text-4xl md:text-5xl font-bold leading-tight mb-4"
              style={{ color: C.white }}
            >
              Ishtirok, media tanlovi va
              <span style={{ color: C.gold }}> muloqot odatlari</span>
            </h1>
            <p
              className="text-lg leading-relaxed mb-6"
              style={{ color: C.whiteSoft }}
            >
              Dastlabki bosqich natijalari asosida tahlil.
            </p>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3">
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
                style={{
                  backgroundColor: C.pillBg,
                  color: C.whiteSoft,
                  border: `1px solid ${C.border}`,
                }}
              >
                <FaRegCalendarAlt
                  className="text-xs"
                  style={{ color: C.gold }}
                />
                2026-12-03
              </div>
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
                style={{
                  backgroundColor: C.pillBg,
                  color: C.whiteSoft,
                  border: `1px solid ${C.border}`,
                }}
              >
                <FaClipboardList
                  className="text-xs"
                  style={{ color: C.gold }}
                />
                Dastlabki bosqich
              </div>
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
                style={{
                  backgroundColor: C.pillBg,
                  color: C.whiteSoft,
                  border: `1px solid ${C.border}`,
                }}
              >
                <FaBookOpen className="text-xs" style={{ color: C.gold }} />
                Asosiy tadqiqot
              </div>
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
                style={{
                  backgroundColor: "rgba(245,158,11,0.15)",
                  color: C.gold,
                  border: `1px solid ${C.goldSoft}`,
                }}
              >
                So'rovnoma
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

      {/* ===== FILTRLAR ===== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div
          className="rounded-2xl p-4 md:p-5 bg-white shadow-lg border"
          style={{ borderColor: "#e5e7eb" }}
        >
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex items-center gap-2 flex-shrink-0">
              <FaFilter className="text-sm" style={{ color: C.accent }} />
              <span className="text-sm font-bold" style={{ color: C.primary }}>
                Filtrlar
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
              {filters.map((f) => (
                <div key={f.label}>
                  <label
                    className="block text-[11px] font-semibold uppercase tracking-wider mb-1"
                    style={{ color: "#94a3b8" }}
                  >
                    {f.label}
                  </label>
                  <select
                    className="w-full text-sm font-medium px-3 py-2 rounded-lg border bg-white"
                    style={{ borderColor: "#e5e7eb", color: C.primary }}
                  >
                    <option>{f.options}</option>
                  </select>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-transform active:scale-[0.97]"
              style={{ backgroundColor: C.accent, color: C.white }}
            >
              Qo'llash
            </button>
          </div>
        </div>
      </section>

      {/* ===== STATISTIKA ===== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl p-5 bg-white border transition-all hover:-translate-y-1 hover:shadow-md"
              style={{ borderColor: "#e5e7eb" }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-3"
                style={{ backgroundColor: "rgba(30,27,75,0.06)" }}
              >
                <s.icon className="text-lg" style={{ color: C.accent }} />
              </div>
              <p
                className="text-2xl md:text-3xl font-black mb-0.5"
                style={{ color: C.primary }}
              >
                {s.value}
              </p>
              <p
                className="text-sm font-bold mb-0.5"
                style={{ color: C.primary }}
              >
                {s.label}
              </p>
              <p className="text-xs" style={{ color: "#94a3b8" }}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== LUG'AT TARKIBI ===== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16">
        <div className="mb-6">
          <span
            className="text-sm font-bold tracking-widest uppercase"
            style={{ color: C.accent }}
          >
            Lug'at tarkibi
          </span>
          <h2
            className="text-2xl md:text-3xl font-bold mt-1"
            style={{ color: C.primary }}
          >
            Birlik turlari bo'yicha
          </h2>
        </div>

        <div
          className="rounded-2xl p-6 bg-white border"
          style={{ borderColor: "#e5e7eb" }}
        >
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <FaBookOpen className="text-base" style={{ color: C.accent }} />
              <span className="text-lg font-bold" style={{ color: C.primary }}>
                1209
              </span>
              <span className="text-sm" style={{ color: "#94a3b8" }}>
                maqola
              </span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {dictionary.map((d) => (
              <div
                key={d.label}
                className="flex items-center justify-between rounded-xl px-4 py-3"
                style={{ backgroundColor: "#f8fafc" }}
              >
                <div className="flex items-center gap-2.5">
                  <d.icon className="text-sm" style={{ color: C.gold }} />
                  <span
                    className="text-sm font-medium"
                    style={{ color: C.primary }}
                  >
                    {d.label}
                  </span>
                </div>
                <span className="text-sm font-bold" style={{ color: C.accent }}>
                  {d.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== YOSH + PLATFORMA ===== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16">
        <div className="grid md:grid-cols-2 gap-4">
          {/* Yosh */}
          <div
            className="rounded-2xl p-6 bg-white border"
            style={{ borderColor: "#e5e7eb" }}
          >
            <div className="flex items-center gap-2 mb-3">
              <FaUserFriends
                className="text-base"
                style={{ color: C.accent }}
              />
              <h3 className="text-lg font-bold" style={{ color: C.primary }}>
                Ishtirokchilar yoshi
              </h3>
            </div>
            <p className="text-sm text-slate-500 mb-6">
              Yosh guruhlari bo'yicha
            </p>
            <div
              className="rounded-xl p-4 flex items-start gap-3"
              style={{
                backgroundColor: "rgba(245,158,11,0.08)",
                border: "1px solid rgba(245,158,11,0.25)",
              }}
            >
              <FaLock
                className="text-sm flex-shrink-0 mt-0.5"
                style={{ color: C.gold }}
              />
              <p className="text-sm leading-relaxed text-slate-700">
                Kichik guruh natijalari yashirilgan
              </p>
            </div>
          </div>

          {/* Platforma */}
          <div
            className="rounded-2xl p-6 bg-white border"
            style={{ borderColor: "#e5e7eb" }}
          >
            <div className="flex items-center gap-2 mb-3">
              <FaMobileAlt className="text-base" style={{ color: C.accent }} />
              <h3 className="text-lg font-bold" style={{ color: C.primary }}>
                Asosiy platforma
              </h3>
            </div>
            <p className="text-sm text-slate-500 mb-6">
              Respondent tanlagan platforma
            </p>
            <div
              className="rounded-xl p-4 flex items-start gap-3"
              style={{ backgroundColor: "rgba(79,70,229,0.06)" }}
            >
              <FaLock
                className="text-sm flex-shrink-0 mt-0.5"
                style={{ color: C.accent }}
              />
              <p className="text-sm leading-relaxed text-slate-700">
                Guruhlar yetarlicha to'plangach ochiladi
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MEDIA TANLOVI ===== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16">
        <div className="mb-6">
          <span
            className="text-sm font-bold tracking-widest uppercase"
            style={{ color: C.accent }}
          >
            Media tanlovi
          </span>
          <h2
            className="text-2xl md:text-3xl font-bold mt-1"
            style={{ color: C.primary }}
          >
            Muloqotda ishlatiladigan birliklar
          </h2>
        </div>

        <div
          className="rounded-2xl p-6 bg-white border"
          style={{ borderColor: "#e5e7eb" }}
        >
          <div className="space-y-3.5">
            {mediaChoices.map((m) => {
              const percent = Math.round((m.count / m.total) * 100);
              return (
                <div key={m.label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className="text-sm font-medium"
                      style={{ color: C.primary }}
                    >
                      {m.label}
                    </span>
                    <span
                      className="text-xs font-semibold"
                      style={{ color: "#64748b" }}
                    >
                      {m.count} / {m.total}
                    </span>
                  </div>
                  <div
                    className="h-2 rounded-full overflow-hidden"
                    style={{ backgroundColor: "#f1f5f9" }}
                  >
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${percent}%`,
                        background: `linear-gradient(90deg, ${C.accent} 0%, ${C.gold} 100%)`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-slate-500 mt-5 italic">
            Bir nechta tanlov mumkin; foizlar yig'indisi 100% dan oshishi
            mumkin.
          </p>
        </div>
      </section>

      {/* ===== SO'ROVNOMALAR BO'YICHA ISHTIROK ===== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16">
        <div className="mb-6">
          <span
            className="text-sm font-bold tracking-widest uppercase"
            style={{ color: C.accent }}
          >
            So'rovnomalar bo'yicha ishtirok
          </span>
          <h2
            className="text-2xl md:text-3xl font-bold mt-1"
            style={{ color: C.primary }}
          >
            Yuborilgan javoblar soni
          </h2>
        </div>

        <div
          className="rounded-2xl p-6 bg-white border"
          style={{ borderColor: "#e5e7eb" }}
        >
          <div className="space-y-4">
            {surveys.map((s, i) => {
              const percent = Math.round((s.submitted / s.total) * 100);
              return (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className="text-sm font-medium"
                      style={{ color: C.primary }}
                    >
                      {s.name}
                    </span>
                    <span
                      className="text-xs font-semibold"
                      style={{ color: "#64748b" }}
                    >
                      {s.submitted} / {s.total}
                    </span>
                  </div>
                  <div
                    className="h-2.5 rounded-full overflow-hidden"
                    style={{ backgroundColor: "#f1f5f9" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${percent}%`,
                        backgroundColor: percent > 0 ? C.accent : "#e2e8f0",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== ISHTIROK DINAMIKASI ===== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16">
        <div className="mb-6">
          <span
            className="text-sm font-bold tracking-widest uppercase"
            style={{ color: C.accent }}
          >
            Ishtirok dinamikasi
          </span>
          <h2
            className="text-2xl md:text-3xl font-bold mt-1"
            style={{ color: C.primary }}
          >
            Yuborilgan javoblar · kunlar bo'yicha
          </h2>
        </div>

        <div
          className="rounded-2xl p-8 bg-white border flex flex-col items-center justify-center text-center"
          style={{ borderColor: "#e5e7eb" }}
        >
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
            style={{ backgroundColor: "rgba(79,70,229,0.08)" }}
          >
            <FaChartBar className="text-xl" style={{ color: C.accent }} />
          </div>
          <p className="text-sm font-medium text-slate-600">
            Yetarli ma'lumot kutilmoqda
          </p>
        </div>
      </section>

      {/* ===== SAVOLLAR KESIMIDA ===== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-20">
        <div className="mb-6">
          <span
            className="text-sm font-bold tracking-widest uppercase"
            style={{ color: C.accent }}
          >
            Savollar kesimida
          </span>
          <h2
            className="text-2xl md:text-3xl font-bold mt-1"
            style={{ color: C.primary }}
          >
            n / N va tanlovlar taqsimoti
          </h2>
        </div>

        <div
          className="rounded-2xl p-6 bg-white border"
          style={{ borderColor: "#e5e7eb" }}
        >
          <p
            className="text-sm font-semibold mb-1"
            style={{ color: C.primary }}
          >
            Savol
          </p>
          <p className="text-sm text-slate-600 mb-6">
            1. Muloqotda qaysi media birliklaridan foydalanasiz?
          </p>

          <div className="space-y-3">
            {questionData.map((q) => {
              const percent = Math.round((q.count / q.total) * 100);
              return (
                <div key={q.label}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm" style={{ color: C.primary }}>
                      {q.label}
                    </span>
                    <span
                      className="text-xs font-semibold"
                      style={{ color: "#64748b" }}
                    >
                      {q.count} / {q.total}
                    </span>
                  </div>
                  <div
                    className="h-2 rounded-full overflow-hidden"
                    style={{ backgroundColor: "#f1f5f9" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${percent}%`,
                        backgroundColor: C.accent,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-xs text-slate-500 mt-5 italic">
            Bir nechta tanlov mumkin; foizlar yig'indisi 100% dan oshishi
            mumkin.
          </p>

          <div
            className="mt-6 rounded-xl p-4 flex items-start gap-3"
            style={{
              backgroundColor: "rgba(245,158,11,0.08)",
              border: "1px solid rgba(245,158,11,0.25)",
            }}
          >
            <FaLock
              className="text-sm flex-shrink-0 mt-0.5"
              style={{ color: C.gold }}
            />
            <p className="text-sm leading-relaxed text-slate-700">
              Shaxsiy javoblar ochilmaydi. 10 kishidan kichik guruhlar
              yashiriladi.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
