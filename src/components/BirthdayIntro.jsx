// src/components/BirthdayIntro.jsx
function BirthdayIntro({ themeClasses, onClose }) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        {/* Darkened backdrop */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />
  
        {/* Gradient halo */}
        <div className="absolute inset-6 rounded-[2.5rem] bg-gradient-to-br from-pink-500/60 via-indigo-500/70 to-sky-500/60 opacity-90" />
  
        {/* Floating balloons & confetti emojis */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-10 left-10 text-3xl animate-bounce">
            🎈
          </div>
          <div className="absolute top-16 right-12 text-3xl animate-[bounce_1.6s_infinite]">
            🎈
          </div>
          <div className="absolute bottom-14 left-1/5 text-2xl animate-[bounce_1.9s_infinite]">
            🎉
          </div>
          <div className="absolute bottom-10 right-1/4 text-2xl animate-[bounce_1.7s_infinite]">
            🎊
          </div>
        </div>
  
        {/* Card */}
        <div className="relative z-10 max-w-lg w-full mx-4 rounded-[2rem] border border-white/20 bg-slate-950/80 px-6 py-6 sm:px-8 sm:py-8 shadow-[0_30px_90px_rgba(15,23,42,0.95)] flex flex-col gap-5">
          {/* Top badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-pink-300/60 bg-pink-100/20 px-3 py-1 text-[11px] text-pink-100 self-start">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-400 animate-pulse" />
            <span>Birthday edition</span>
            <span className="text-sm">🎉</span>
          </div>
  
          {/* Main text */}
          <div className="space-y-3">
            <h1 className="text-2xl sm:text-3xl font-semibold text-slate-50 leading-snug flex items-center gap-2 flex-wrap">
              <span>Happy Birthday, Navya</span>
              <span>🎂</span>
              <span className="text-xl sm:text-2xl">🎈</span>
            </h1>
            <p className="text-[13px] sm:text-sm text-slate-200/90">
              This little space was built just for you, Navya - a tiny music studio where
              your favourite moods, songs and lines can live together. Think of it
              as your own birthday playlist room, with a bit of magic sprinkled in
              🎉
            </p>
            <p className="text-[12px] sm:text-[13px] text-slate-300/90">
              Pick a mood, add songs you love, and when a line hits your heart,
              mark it as a{" "}
              <span className="font-semibold text-pink-200">spotlight moment</span>.
              Your lines and notes will show up as a gallery of memories, and even
              as a{" "}
              <span className="font-semibold text-sky-200">
                memories slideshow
              </span>
              — like a tiny birthday movie.
            </p>
          </div>
  
          {/* Tiny footer line */}
          <p className="text-[11px] text-slate-400">
            Built with a lot of care, some late-night debugging, and a tiny bit of
            courage ❤️🎊
          </p>
  
          {/* Button */}
          <div className="mt-2 flex justify-end">
            <button
              onClick={onClose}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-[12px] sm:text-sm font-medium bg-white text-slate-900 hover:bg-slate-100 active:scale-95 shadow-[0_12px_30px_rgba(15,23,42,0.55)]"
            >
              <span>Enter TunePlay</span>
              <span>🎧</span>
              <span>🎉</span>
            </button>
          </div>
        </div>
      </div>
    );
  }
  
  export default BirthdayIntro;
  