// components/AuthorCard.tsx
import {
  FaUserAstronaut,
  FaGraduationCap,
  FaFlask,
  FaQuoteLeft,
  FaTelegram,
  FaEnvelope,
} from "react-icons/fa";
import { NAVBAR_COLORS as C } from "@/constants/colors";

export default function AuthorCard() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
      <div
        className="rounded-3xl overflow-hidden shadow-xl"
        style={{
          backgroundColor: C.white,
          border: `1px solid ${C.border}`,
        }}
      >
        {/* Tepa chiziq — oltin gradient */}
        <div
          className="h-1.5 w-full"
          style={{
            background: `linear-gradient(90deg, ${C.gold} 0%, ${C.accent} 50%, ${C.gold} 100%)`,
          }}
        />

        <div className="p-6 md:p-8 lg:p-10">
          <div className="flex flex-col md:flex-row items-start gap-6 md:gap-8">
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <div
                className="w-24 h-24 md:w-28 md:h-28 rounded-2xl flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${C.primary} 0%, ${C.accent} 100%)`,
                  boxShadow: `0 8px 24px rgba(30,27,75,0.25)`,
                }}
              >
                <FaUserAstronaut
                  className="text-4xl md:text-5xl"
                  style={{ color: C.gold }}
                />
              </div>
              {/* Oltin nuqta belgisi */}
              <span
                className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center border-4"
                style={{
                  backgroundColor: C.gold,
                  borderColor: C.white,
                }}
              >
                <FaGraduationCap
                  className="text-xs"
                  style={{ color: C.primary }}
                />
              </span>
            </div>

            {/* Ma'lumotlar */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span
                  className="text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
                  style={{
                    backgroundColor: "rgba(245,158,11,0.15)",
                    color: C.gold,
                  }}
                >
                  Tadqiqot muallifi
                </span>
                <span
                  className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full"
                  style={{
                    backgroundColor: "rgba(79,70,229,0.1)",
                    color: C.accent,
                  }}
                >
                  Lingvistik tadqiqot
                </span>
              </div>

              <h2
                className="text-xl md:text-2xl font-bold mb-1 leading-tight"
                style={{ color: C.primary }}
              >
                Sirojiddinova D
              </h2>
              <p
                className="text-sm md:text-base font-medium mb-4"
                style={{ color: C.accent }}
              >
                Raqamli media diskursining lingvistik tadqiqi
              </p>

              {/* Iqtibos */}
              <div
                className="flex items-start gap-2.5 rounded-xl p-3.5 mb-4"
                style={{ backgroundColor: "#f8fafc" }}
              >
                <FaQuoteLeft
                  className="text-sm flex-shrink-0 mt-1"
                  style={{ color: C.gold }}
                />
                <p
                  className="text-sm italic leading-relaxed"
                  style={{ color: "#475569" }}
                >
                  Media birliklarining ma'nosini kontekst, kuzatuv va so'rovnoma
                  asosida o'rganish — tilshunoslikning zamonaviy yo'nalishi.
                </p>
              </div>

              {/* Meta ma'lumotlar */}
              <div className="flex flex-wrap items-center gap-2">
                <div
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
                  style={{
                    backgroundColor: "#f1f5f9",
                    color: "#334155",
                  }}
                >
                  <FaFlask className="text-xs" style={{ color: C.accent }} />
                  Ilmiy rahbar
                </div>
                <a
                  href="https://t.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-colors hover:opacity-80"
                  style={{
                    backgroundColor: C.primary,
                    color: C.white,
                  }}
                >
                  <FaTelegram className="text-xs" style={{ color: C.gold }} />
                  Telegram
                </a>
                <a
                  href="mailto:example@mail.uz"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-colors hover:opacity-80"
                  style={{
                    backgroundColor: C.pillBg,
                    color: C.primary,
                    border: `1px solid #e5e7eb`,
                  }}
                >
                  <FaEnvelope className="text-xs" style={{ color: C.accent }} />
                  Bog'lanish
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
