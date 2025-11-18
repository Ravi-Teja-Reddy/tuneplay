// src/components/MoodSelector.jsx
import { MOODS } from "../constants";
import MoodWaves from "./MoodWaves";

function MoodSelector({ onSelect, themeClasses }) {
  return (
    <div className="flex flex-col items-center gap-6 sm:gap-7 py-6 sm:py-8">
      <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50/70 px-3 py-1 text-[11px] sm:text-xs text-slate-500 mb-1">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
        Personalized mini music corner
      </div>

      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-center">
  Set the{" "}
  <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500">
    mood
  </span>
  , we’ll tune the{" "}
  <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500">
    vibes
  </span>{" "}
  🎧
</h1>


      <div className="flex flex-col items-center gap-2">
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl text-center">
          Pick how you’re feeling. Chill study session, energetic walk, dance break,
          or loud sing-along — TunePlay shapes the screen for you.
        </p>
        <MoodWaves mood={null} size="sm" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-2xl mt-2">
        {MOODS.map((mood) => (
          <button
            key={mood.id}
            onClick={() => onSelect(mood.id)}
            className={`group relative rounded-2xl border ${themeClasses.border} ${themeClasses.cardBg} px-4 py-4 sm:py-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-2xl hover:border-indigo-400/70`}
          >
            {/* Glow ring */}
            <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition bg-gradient-to-tr from-indigo-500/15 via-pink-500/10 to-sky-400/15" />

            <div className="relative flex flex-col gap-1.5">
              <div className="text-2xl sm:text-3xl mb-1">
                {mood.emoji}
              </div>
              <div className="font-semibold text-sm sm:text-base">
                {mood.label}
              </div>
              <div className="text-[11px] text-slate-500 group-hover:text-slate-700">
                {mood.desc}
              </div>
              <div className="mt-2 inline-flex items-center gap-1 text-[10px] text-indigo-600 opacity-0 group-hover:opacity-100 transition">
                <span>Tap to shape playlist</span>
                <span>➜</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default MoodSelector;
