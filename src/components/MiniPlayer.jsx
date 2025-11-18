// src/components/MiniPlayer.jsx

function MiniPlayer({ currentSong, themeClasses }) {
    if (!currentSong) return null;
  
    return (
        <footer
        className={`fixed bottom-0 inset-x-0 border-t ${themeClasses.border} ${themeClasses.footerBg} backdrop-blur-xl
                    before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-[1px]
                    before:bg-gradient-to-r before:from-transparent before:via-indigo-400/70 before:to-transparent`}
      >
      
        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2 sm:py-2.5 flex items-center gap-3 sm:gap-4">
          <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-2xl overflow-hidden bg-slate-300 shadow-sm">
            <img
              src={currentSong.thumb_url}
              alt={currentSong.title}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex-1 flex flex-col min-w-0">
            <span className="text-xs sm:text-sm font-medium truncate">
              {currentSong.title}
            </span>
            <span className="text-[10px] text-slate-500 truncate">
              {currentSong.moodLabel} • YouTube
            </span>
            {/* Fake progress bar */}
            <div className="mt-1 h-1 rounded-full bg-slate-200 overflow-hidden">
              <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-indigo-500 via-pink-500 to-sky-500" />
            </div>
          </div>
          {/* Placeholder controls (not wired yet) */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button className="h-7 w-7 rounded-full border border-slate-300 flex items-center justify-center text-[10px] hover:bg-slate-100">
              ⏮
            </button>
            <button className="h-8 w-8 rounded-full bg-slate-900 text-slate-50 flex items-center justify-center text-[11px] shadow-sm active:scale-95">
              ⏯
            </button>
            <button className="h-7 w-7 rounded-full border border-slate-300 flex items-center justify-center text-[10px] hover:bg-slate-100">
              🔀
            </button>
          </div>
        </div>
      </footer>
    );
  }
  
  export default MiniPlayer;
  