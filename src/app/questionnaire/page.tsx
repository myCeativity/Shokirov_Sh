// app/questionnaire/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCheck,
  FaCheckCircle,
  FaClipboardList,
  FaLock,
  FaClock,
  FaChevronRight,
  FaChartBar,
  FaHome,
  FaShareAlt,
  FaUserShield,
  FaQuestionCircle,
  FaComments,
  FaBrain,
} from "react-icons/fa";
import { NAVBAR_COLORS as C } from "@/constants/colors";
import { QUESTIONS, SECTIONS, TOTAL_QUESTIONS } from "@/data/questionnaire";

type Answers = Record<number, string | string[]>;

export default function QuestionnairePage() {
  // step: 0 = intro, 1..N = savollar, -1 = rahmat
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [submitting, setSubmitting] = useState(false);

  const currentQ = step > 0 ? QUESTIONS[step - 1] : null;
  const progress = step === 0 ? 0 : Math.round((step / TOTAL_QUESTIONS) * 100);
  const sectionIndex = currentQ
    ? SECTIONS.findIndex((s) => s.id === currentQ.section)
    : 0;
  const sectionNumber = String(sectionIndex + 1).padStart(2, "0");

  // ===== Javob boshqaruvi =====
  const setAnswer = (qId: number, value: string, isMultiple: boolean) => {
    setAnswers((prev) => {
      if (isMultiple) {
        const arr = (prev[qId] as string[]) || [];
        return {
          ...prev,
          [qId]: arr.includes(value)
            ? arr.filter((v) => v !== value)
            : [...arr, value],
        };
      }
      return { ...prev, [qId]: value };
    });
  };

  const hasAnswer = (qId: number) => {
    const a = answers[qId];
    if (Array.isArray(a)) return a.length > 0;
    return typeof a === "string" && a.trim() !== "";
  };

  const currentAnswered = currentQ ? hasAnswer(currentQ.id) : true;

  const next = () => {
    if (currentQ?.required && !currentAnswered) return;
    if (step < TOTAL_QUESTIONS) setStep(step + 1);
  };

  const back = () => {
    if (step > 0) setStep(step - 1);
  };

  const submit = async () => {
    setSubmitting(true);
    try {
      // API chaqiruvi (backend'ga moslang)
      // await fetch('/api/questionnaire', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(answers),
      // });
      console.log("Yuborilgan javoblar:", answers);
      setStep(-1);
    } catch (e) {
      setSubmitting(false);
    }
  };

  // ============================================================
  // ===== RAHMAT EKRANI (step === -1) =====
  // ============================================================
  if (step === -1) {
    return (
      <main
        className="min-h-screen flex items-center justify-center px-4"
        style={{ backgroundColor: C.primary }}
      >
        <div className="max-w-md w-full text-center">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ backgroundColor: "rgba(245,158,11,0.15)" }}
          >
            <FaCheckCircle className="text-4xl" style={{ color: C.gold }} />
          </div>
          <h1
            className="text-2xl md:text-3xl font-bold mb-3"
            style={{ color: C.white }}
          >
            Rahmat!
          </h1>
          <p className="text-base mb-2" style={{ color: C.whiteSoft }}>
            Javoblaringiz muvaffaqiyatli yuborildi.
          </p>
          <p className="text-sm mb-8" style={{ color: C.whiteMuted }}>
            Ishtirokingiz uchun tashakkur!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/natijalar"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-transform active:scale-[0.97]"
              style={{ backgroundColor: C.gold, color: C.primary }}
            >
              <FaChartBar className="text-sm" />
              Natijalarni ko'rish
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-transform active:scale-[0.97]"
              style={{
                color: C.white,
                border: `1.5px solid ${C.borderStrong}`,
              }}
            >
              <FaHome className="text-sm" />
              Bosh sahifa
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // ============================================================
  // ===== INTRO EKRANI (step === 0) =====
  // ============================================================
  if (step === 0) {
    const stats = [
      {
        icon: FaQuestionCircle,
        label: `${TOTAL_QUESTIONS} savol`,
        desc: "Dastlabki bosqich",
      },
      { icon: FaClock, label: "~6 daqiqa", desc: "Taxminiy vaqt" },
      { icon: FaUserShield, label: "18+", desc: "Yosh chegarasi" },
      { icon: FaLock, label: "Anonim", desc: "Ism va telefon so'ralmaydi" },
    ];

    const sections = [
      {
        num: "01",
        icon: FaComments,
        title: "Modal fe'l (uzb)",
        desc: "Platforma, media turi va reaksiyalar",
        color: C.accent,
      },
      {
        num: "02",
        icon: FaBrain,
        title: "Modal verb (eng)",
        desc: `Modal Verb	Main Meanings	Example Sentences
can	Ability, permission, possibility	She can speak three languages. / Can I open the window?
could	Past ability, polite request, possibility	I could swim when I was six. / Could you help me?
may	Formal permission, possibility	May I come in? / It may rain later.
might	Weaker possibility, tentative suggestion	We might visit Samarkand next week.
must	Strong obligation, logical deduction	You must wear a seatbelt. / She must be tired after the trip.
shall	Formal offer/suggestion (mostly I/we), formal rules	Shall we begin? / The tenant shall pay on the first.
should	Advice, recommendation, expectation	You should get some rest. / The train should arrive soon.
will	Future intention, promise, prediction, offer	I will call you tonight. / Will you hold this for a moment?
would	Hypothetical situations, polite requests, past habits	I would love to join you. / He would read for hours every evening.`,
        color: C.gold,
      },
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
              <h1
                className="text-4xl md:text-5xl font-bold leading-tight mb-4"
                style={{ color: C.white }}
              >
                Media va kundalik
                <span style={{ color: C.gold }}> muloqot</span>
              </h1>
              <p
                className="text-lg leading-relaxed mb-8"
                style={{ color: C.whiteSoft }}
              >
                Emoji, reaksiya va media orqali qanday munosabat bildirasiz?
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                <button
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold transition-transform active:scale-[0.97]"
                  style={{ backgroundColor: C.gold, color: C.primary }}
                >
                  So'rovnomani boshlash
                  <FaArrowRight className="text-sm" />
                </button>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold transition-transform active:scale-[0.97]"
                  style={{
                    color: C.white,
                    border: `1.5px solid ${C.borderStrong}`,
                  }}
                >
                  <FaShareAlt className="text-sm" />
                  Havolani ulashish
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl p-3.5"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.05)",
                      border: `1px solid ${C.border}`,
                    }}
                  >
                    <s.icon
                      className="text-base mb-2"
                      style={{ color: C.gold }}
                    />
                    <p
                      className="text-sm font-bold mb-0.5"
                      style={{ color: C.white }}
                    >
                      {s.label}
                    </p>
                    <p className="text-xs" style={{ color: C.whiteMuted }}>
                      {s.desc}
                    </p>
                  </div>
                ))}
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

        {/* ===== 01 / ISHTIROK UCHUN OCHIQ ===== */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="mb-10">
            <span
              className="text-sm font-bold tracking-widest uppercase"
              style={{ color: C.accent }}
            >
              01 / Ishtirok uchun ochiq
            </span>
            <h2
              className="text-2xl md:text-3xl font-bold mt-2 mb-2"
              style={{ color: C.primary }}
            >
              O'zbek va ingiliz muloqot xulqida modallik
            </h2>
            <p className="text-base leading-relaxed text-slate-600 max-w-2xl">
              Muloqotta modallikni qay darajada ishlatasz
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-10">
            {sections.map((s) => (
              <div
                key={s.num}
                className="rounded-2xl p-6 bg-white border transition-all hover:-translate-y-1 hover:shadow-lg"
                style={{ borderColor: "#e5e7eb" }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: "rgba(30,27,75,0.06)" }}
                  >
                    <s.icon className="text-xl" style={{ color: s.color }} />
                  </div>
                  <span
                    className="text-2xl font-black opacity-20"
                    style={{ color: C.primary }}
                  >
                    {s.num}
                  </span>
                </div>
                <h3
                  className="text-base font-bold mb-1.5"
                  style={{ color: C.primary }}
                >
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

          <div
            className="rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            style={{
              backgroundColor: "rgba(79,70,229,0.06)",
              border: `1px solid rgba(79,70,229,0.2)`,
            }}
          >
            <div>
              <h3
                className="text-lg font-bold mb-1"
                style={{ color: C.primary }}
              >
                So'rovnomani boshlashga tayyormisiz?
              </h3>
              <p className="text-sm text-slate-600">
                {TOTAL_QUESTIONS} ta savol · ~6 daqiqa · to'liq anonim
              </p>
            </div>
            <button
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-transform active:scale-[0.97]"
              style={{ backgroundColor: C.accent, color: C.white }}
            >
              Boshlash
              <FaArrowRight className="text-sm" />
            </button>
          </div>
        </section>
      </main>
    );
  }

  // ============================================================
  // ===== SAVOLLAR EKRANI (step 1..N) =====
  // ============================================================
  if (step > 0 && currentQ) {
    return (
      <main style={{ backgroundColor: "#f8fafc" }} className="min-h-screen">
        {/* Progress bar */}
        <div
          className="sticky top-20 z-30"
          style={{ backgroundColor: C.primary }}
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center justify-between mb-2 text-xs">
              <button
                onClick={() => setStep(0)}
                className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-80"
                style={{ color: C.whiteSoft }}
              >
                <FaChevronRight className="text-[8px] rotate-180" />
                Boshiga qaytish
              </button>
              <span style={{ color: C.gold }} className="font-semibold">
                {progress}%
              </span>
            </div>
            <div className="flex items-center justify-between mb-2 text-xs">
              <span style={{ color: C.whiteSoft }}>
                Savol {step} / {TOTAL_QUESTIONS}
              </span>
            </div>
            <div
              className="h-1.5 rounded-full overflow-hidden"
              style={{ backgroundColor: "rgba(255,255,255,0.15)" }}
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${progress}%`,
                  background: `linear-gradient(90deg, ${C.gold}, ${C.white})`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="mb-6 flex items-center gap-2 flex-wrap">
            <span
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: C.accent }}
            >
              {sectionNumber} / {currentQ.section}
            </span>
            {currentQ.required && (
              <span
                className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                style={{
                  backgroundColor: "rgba(239,68,68,0.1)",
                  color: "#dc2626",
                }}
              >
                MAJBURIY
              </span>
            )}
          </div>

          <h2
            className="text-xl md:text-2xl font-bold mb-2"
            style={{ color: C.primary }}
          >
            {currentQ.title}
          </h2>
          {currentQ.description && (
            <p className="text-sm text-slate-500 mb-6">
              {currentQ.description}
            </p>
          )}

          <div className="space-y-3 mb-8">
            {currentQ.options?.map((opt) => {
              const isMultiple = currentQ.type === "multiple";
              const current = answers[currentQ.id];
              const selected = isMultiple
                ? Array.isArray(current) && current.includes(opt.id)
                : current === opt.id;

              return (
                <button
                  key={opt.id}
                  onClick={() => setAnswer(currentQ.id, opt.id, isMultiple)}
                  className="w-full flex items-center gap-3 rounded-2xl p-4 border-2 transition-all text-left active:scale-[0.99]"
                  style={{
                    backgroundColor: selected
                      ? "rgba(79,70,229,0.06)"
                      : "white",
                    borderColor: selected ? C.accent : "#e5e7eb",
                  }}
                >
                  <div
                    className={`w-6 h-6 flex-shrink-0 flex items-center justify-center border-2 ${
                      isMultiple ? "rounded-md" : "rounded-full"
                    }`}
                    style={{
                      borderColor: selected ? C.accent : "#cbd5e1",
                      backgroundColor: selected ? C.accent : "transparent",
                    }}
                  >
                    {selected && (
                      <FaCheck
                        className="text-[10px]"
                        style={{ color: C.white }}
                      />
                    )}
                  </div>
                  {opt.emoji && <span className="text-2xl">{opt.emoji}</span>}
                  <span
                    className="text-sm md:text-base font-medium flex-1"
                    style={{ color: C.primary }}
                  >
                    {opt.label}
                  </span>
                </button>
              );
            })}

            {currentQ.type === "text" && (
              <textarea
                value={(answers[currentQ.id] as string) || ""}
                onChange={(e) =>
                  setAnswers((p) => ({ ...p, [currentQ.id]: e.target.value }))
                }
                placeholder={currentQ.placeholder}
                rows={4}
                className="w-full rounded-2xl p-4 border-2 text-sm resize-none focus:outline-none"
                style={{ borderColor: "#e5e7eb", color: C.primary }}
              />
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              onClick={back}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-colors"
              style={{
                color: C.primary,
                border: `1.5px solid #e5e7eb`,
                backgroundColor: "white",
              }}
            >
              <FaArrowLeft className="text-xs" />
              Orqaga
            </button>

            {step < TOTAL_QUESTIONS ? (
              <button
                onClick={next}
                disabled={currentQ.required && !currentAnswered}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.97]"
                style={{ backgroundColor: C.accent, color: C.white }}
              >
                Keyingi
                <FaArrowRight className="text-xs" />
              </button>
            ) : (
              <button
                onClick={submit}
                disabled={submitting || (currentQ.required && !currentAnswered)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all disabled:opacity-40 active:scale-[0.97]"
                style={{ backgroundColor: C.gold, color: C.primary }}
              >
                {submitting ? "Yuborilmoqda..." : "Yuborish"}
                <FaCheck className="text-xs" />
              </button>
            )}
          </div>
        </div>
      </main>
    );
  }

  return null;
}
