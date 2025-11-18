// src/components/SpotlightOverlay.jsx

function SpotlightOverlay({ text }) {
    return (
      <div className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm">
        <div className="relative max-w-md px-6 py-4 rounded-3xl bg-slate-900/95 border border-indigo-400/40 shadow-[0_0_60px_rgba(79,70,229,0.8)]">
          <div className="pointer-events-none absolute -inset-8 rounded-[2.5rem] bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.35),transparent_55%)]" />
          <p className="relative text-center text-xl sm:text-2xl font-semibold text-slate-50">
            {text}
          </p>
          <p className="relative mt-2 text-center text-[10px] sm:text-xs text-slate-400">
            Spotlight moment · tuned just for you
          </p>
          <p className="text-center text-xl sm:text-2xl font-semibold text-slate-50 animate-[pulseSoft_1.6s_ease-in-out_infinite]">
  {text}
</p>

        </div>
      </div>
    );
  }
  
  export default SpotlightOverlay;
  