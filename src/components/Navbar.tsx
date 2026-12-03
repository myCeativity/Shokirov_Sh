// components/Navbar.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaBookOpen,
  FaGlobe,
  FaFlask,
  FaClipboardList,
  FaChartBar,
  FaUser,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { MdMenuBook } from "react-icons/md";
import { NAVBAR_COLORS as C } from "@/constants/colors";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // Sahifa almashganda yopish
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Scroll bloklash + Escape bilan yopish
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const Links = [
    { label: "Tadqiqot", href: "/", Icon: FaFlask },
    { label: "Lug'at", href: "/glossary", Icon: FaBookOpen },
    { label: "So'rovnoma", href: "/questionnaire", Icon: FaClipboardList },
    { label: "Natijalar", href: "/results", Icon: FaChartBar },
  ];

  return (
    <>
      {/* ===== ASOSIY NAVBAR ===== */}
      <nav
        className="sticky top-0 z-50 shadow-lg"
        style={{
          backgroundColor: C.primary,
          borderBottom: `1px solid ${C.border}`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* CHAP */}
            <div className="flex items-center gap-8">
              <Link
                href="/"
                className="flex items-center gap-2 font-bold text-xl tracking-tight py-1"
                style={{ color: C.white }}
              >
                <MdMenuBook className="text-2xl" style={{ color: C.gold }} />
                <span>Media lug'ati</span>
              </Link>
            </div>

            {/* O'NG */}
            <div className="hidden lg:flex items-center gap-3">
              <ul
                className="flex items-center gap-1 rounded-full px-1.5 py-1 backdrop-blur-sm"
                style={{
                  backgroundColor: C.pillBg,
                  border: `1px solid ${C.border}`,
                }}
              >
                {Links.map((link) => {
                  const isActive = pathname === link.href;
                  const { Icon } = link;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full whitespace-nowrap transition-all"
                        style={{
                          backgroundColor: isActive ? C.accent : "transparent",
                          color: isActive ? C.white : C.whiteSoft,
                          boxShadow: isActive
                            ? "0 4px 10px rgba(0,0,0,0.25)"
                            : "none",
                        }}
                      >
                        <Icon
                          className="text-base"
                          style={{ color: isActive ? C.gold : C.goldSoft }}
                        />
                        <span>{link.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <button
                type="button"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                style={{
                  color: C.white,
                  border: `1.5px solid ${C.borderStrong}`,
                }}
                aria-label="Profil"
              >
                <FaUser className="text-base" />
              </button>
            </div>

            {/* Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-md"
              style={{ color: C.white }}
              aria-label="Menyu"
            >
              <FaBars className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* ===== BOTTOM SHEET (app-like) ===== */}
      {/* Overlay */}
      <div
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-300 ${
          mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        style={{ backgroundColor: C.overlay }}
        aria-hidden="true"
      />

      {/* Sheet */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobil menyu"
        className={`fixed inset-x-0 bottom-0 z-[70] lg:hidden transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          mobileOpen ? "translate-y-0" : "translate-y-full"
        }`}
        style={{
          backgroundColor: C.primaryDark,
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          boxShadow: "0 -10px 40px rgba(0,0,0,0.4)",
          paddingBottom: "env(safe-area-inset-bottom, 16px)", // iPhone notch/safe area
          maxHeight: "90vh",
        }}
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div
            className="w-12 h-1.5 rounded-full"
            style={{ backgroundColor: C.borderStrong }}
          />
        </div>

        {/* Header: sarlavha + yopish */}
        <div className="flex items-center justify-between px-5 py-3">
          <div className="flex items-center gap-2" style={{ color: C.white }}>
            <MdMenuBook className="text-xl" style={{ color: C.gold }} />
            <span className="font-semibold text-base">Menyu</span>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="p-2 rounded-full"
            style={{ color: C.white, backgroundColor: C.pillBg }}
            aria-label="Yopish"
          >
            <FaTimes className="w-4 h-4" />
          </button>
        </div>

        {/* Scroll area */}
        <div
          className="px-4 pb-6 overflow-y-auto"
          style={{ maxHeight: "calc(90vh - 120px)" }}
        >
          {/* Bo'limlar */}
          <p
            className="text-[11px] uppercase tracking-widest mb-2 px-3 font-semibold"
            style={{ color: C.whiteMuted }}
          >
            Bo'limlar
          </p>
          <ul className="grid grid-cols-2 gap-2 mb-6">
            {Links.map((link) => {
              const isActive = pathname === link.href;
              const { Icon } = link;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex flex-col items-center justify-center gap-2 py-4 rounded-2xl text-[13px] font-medium transition-all active:scale-[0.97]"
                    style={{
                      backgroundColor: isActive ? C.accent : C.pillBg,
                      color: isActive ? C.white : C.whiteSoft,
                      border: `1px solid ${isActive ? C.accent : C.border}`,
                    }}
                  >
                    <Icon className="text-xl" style={{ color: C.gold }} />
                    <span>{link.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Profil */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-[15px] font-medium active:scale-[0.98] transition-transform"
            style={{
              color: C.white,
              backgroundColor: C.pillBg,
              border: `1px solid ${C.border}`,
            }}
          >
            <FaUser className="text-sm" style={{ color: C.gold }} />
            <span>Profil</span>
          </button>
        </div>
      </div>
    </>
  );
}
