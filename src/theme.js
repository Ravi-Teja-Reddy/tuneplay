// src/theme.js

export function getThemeClasses(theme) {
    if (theme === "studio") {
      // Dark, moody studio
      return {
        appBg: "bg-slate-950",
        text: "text-slate-50",
        border: "border-slate-800",
        headerBg: "bg-slate-900/80",
        footerBg: "bg-slate-900/85",
        logoBg: "bg-slate-800",
        cardBg: "bg-slate-900/80",
        chipBg: "bg-slate-800/80",
  
        // main glass panel
        surfaceBg: "bg-slate-900/80",
        surfaceBorder: "border-slate-700",
      };
    }
  
    if (theme === "neon") {
      // High-contrast neon club vibe
      return {
        appBg: "bg-slate-950",
        text: "text-slate-50",
        border: "border-slate-800",
        headerBg: "bg-slate-900/85",
        footerBg: "bg-slate-900/90",
        logoBg: "bg-gradient-to-tr from-pink-500 to-sky-400",
        cardBg: "bg-slate-900/85",
        chipBg: "bg-slate-900/80",
  
        surfaceBg: "bg-slate-950/85",
        surfaceBorder: "border-pink-500/40",
      };
    }
  
    // pastel default – soft, bright
    return {
      appBg: "bg-slate-100",
      text: "text-slate-900",
      border: "border-slate-200",
      headerBg: "bg-white/80",
      footerBg: "bg-white/90",
      logoBg: "bg-indigo-100",
      cardBg: "bg-white/90",
      chipBg: "bg-slate-100/90",
  
      surfaceBg: "bg-white/85",
      surfaceBorder: "border-white/70",
    };
  }
  
  export function cycleTheme(theme) {
    if (theme === "pastel") return "studio";
    if (theme === "studio") return "neon";
    return "pastel";
  }
  