// src/components/LyricsPanel.jsx
import { useEffect, useState } from "react";

function LyricsPanel({ songId, lyrics, currentTime }) {
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    if (!lyrics || lyrics.length === 0) {
      setActiveIndex(-1);
      return;
    }

    let idx = -1;
    for (let i = 0; i < lyrics.length; i++) {
      if (lyrics[i].time_sec <= currentTime) idx = i;
      else break;
    }
    if (idx !== activeIndex) {
      setActiveIndex(idx);
      if (idx >= 0) {
        const el = document.getElementById(`lyric-${songId}-${idx}`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    }
  }, [currentTime, lyrics, songId, activeIndex]);

  if (!lyrics || lyrics.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white/80 p-4 text-xs sm:text-sm text-slate-500">
        No lyrics added yet for this song.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white/90 p-3 sm:p-4 max-h-[320px] overflow-y-auto shadow-sm">
      <h3 className="text-xs sm:text-sm font-semibold mb-2 text-slate-700">
        Live lyrics
      </h3>
      <div className="space-y-1.5">
        {lyrics.map((line, idx) => {
          const isActive = idx === activeIndex;
          return (
            <p
              key={idx}
              id={`lyric-${songId}-${idx}`}
              className={`text-xs sm:text-sm transition-all ${
                isActive
                  ? "text-slate-900 font-semibold bg-indigo-50/80 rounded-md px-1 -mx-1"
                  : "text-slate-500"
              }`}
            >
              {line.text}
            </p>
          );
        })}
      </div>
    </div>
  );
}

export default LyricsPanel;
