// constants/colors.ts
export const NAVBAR_COLORS = {
  primary: "#1e1b4b", // asosiy fon (indigo)
  primaryDark: "#151334", // mobil sheet foni (to'qroq)
  accent: "#4f46e5", // faol pill (yorqin indigo)
  gold: "#f59e0b", // urg'u / ikonka (amber)
  goldSoft: "rgba(245, 158, 11, 0.8)", // ikonka hover holati
  white: "#ffffff",
  whiteSoft: "rgba(255, 255, 255, 0.8)",
  whiteMuted: "rgba(255, 255, 255, 0.5)",
  border: "rgba(255, 255, 255, 0.1)",
  borderStrong: "rgba(255, 255, 255, 0.25)",
  overlay: "rgba(0, 0, 0, 0.5)", // orqa fon qorayishi
  pillBg: "rgba(255, 255, 255, 0.07)",
} as const;

export type NavbarColors = typeof NAVBAR_COLORS;
