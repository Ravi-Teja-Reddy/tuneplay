// src/components/SpotlightGallery.jsx
import { useEffect, useState } from "react";
import { MOODS } from "../constants";

const moodChipClasses = {
  chill: "bg-sky-50 text-sky-700 border-sky-200",
  energetic: "bg-orange-50 text-orange-700 border-orange-200",
  dance: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200",
  sing: "bg-rose-50 text-rose-700 border-rose-200",
};

function formatTime(sec) {
  if (sec == null || Number.isNaN(sec)) return "";
  const total = Math.floor(sec);
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function SpotlightGallery({ songs, themeClasses, onBack, onOpenSpotlight }) {
  const [entries, setEntries] = useState([]);
  const [filterMood, setFilterMood] = useState("all");

  // Load all spotlights from localStorage for all songs
  useEffect(() => {
    const moodMap = {};
    MOODS.forEach((m) => {
      moodMap[m.id] = m;
    });

    const collected = [];

    songs.forEach((song) => {
      try {
        const key = `tuneplay_spotlights_${song.id}`;
        const raw = window.localStorage.getItem(key);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return;

        parsed.forEach((spot) => {
          if (!spot || !spot.text) return;
          collected.push({
            id: spot.id,
            text: spot.text,
            time_sec: spot.time_sec,
            note: spot.note || "",   // 🔹 include note
            songId: song.id,
            songTitle: song.title,
            mood: song.mood,
            moodLabel: moodMap[song.mood]?.label || song.moodLabel || "Mood",
            youtube_id: song.youtube_id,
            thumb_url: song.thumb_url,
          });
        });
      } catch (e) {
        console.error("Error reading spotlights for song", song.id, e);
      }
    });

    // newest first (Date.now ids)
    collected.sort((a, b) => (b.id || 0) - (a.id || 0));
    setEntries(collected);
  }, [songs]);

  // Delete a single spotlight (from localStorage + state)
  const handleDelete = (spotlightId, songId) => {
    try {
      const key = `tuneplay_spotlights_${songId}`;
      const raw = window.localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const filtered = parsed.filter((s) => s.id !== spotlightId);
          window.localStorage.setItem(key, JSON.stringify(filtered));
        }
      }
    } catch (e) {
      console.error("Failed to delete spotlight from storage", e);
    }

    // update current list in UI
    setEntries((prev) =>
      prev.filter((e) => !(e.id === spotlightId && e.songId === songId))
    );
  };

  // ✍️ Edit note for one spotlight
  const handleEditNote = (entry) => {
    const current = entry.note || "";
    const next = window.prompt(
      "Add a small note about why this line matters:",
      current
    );
    if (next === null) return; // cancelled

    const trimmed = next.trim();

    try {
      const key = `tuneplay_spotlights_${entry.songId}`;
      const raw = window.localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const updatedSpots = parsed.map((s) =>
            s.id === entry.id ? { ...s, note: trimmed } : s
          );
          window.localStorage.setItem(key, JSON.stringify(updatedSpots));
        }
      }
    } catch (e) {
      console.error("Failed to save note", e);
    }

    // update UI copy
    setEntries((prev) =>
      prev.map((e) =>
        e.id === entry.id && e.songId === entry.songId
          ? { ...e, note: trimmed }
          : e
      )
    );
  };

  const filteredEntries =
    filterMood === "all"
      ? entries
      : entries.filter((e) => e.mood === filterMood);

  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      {/* Header row */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50/70 px-2.5 py-1 text-[10px] sm:text-[11px] text-slate-500">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span>Collected from your spotlight moments</span>
          </div>
          <h2 className="text-lg sm:text-2xl font-semibold tracking-tight flex items-center gap-2">
            Spotlight gallery
            <span className="text-xl">✨</span>
          </h2>
          <p className="text-[11px] sm:text-xs text-slate-500 max-w-xl">
            Every time you hit <span className="font-semibold">“Spotlight moment”</span>,
            the line comes here. Add tiny notes to remember why each one felt
            special.
          </p>
        </div>

        <button
          onClick={onBack}
          className={`text-[11px] sm:text-xs px-3 py-1.5 rounded-full border ${themeClasses.border} ${themeClasses.chipBg} hover:opacity-90 transition active:scale-95`}
        >
          ← Back to player
        </button>
      </div>

      {/* Mood filter */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <FilterChip
          label="All moods"
          value="all"
          active={filterMood === "all"}
          onClick={() => setFilterMood("all")}
        />
        {MOODS.map((m) => (
          <FilterChip
            key={m.id}
            label={m.label}
            value={m.id}
            active={filterMood === m.id}
            onClick={() => setFilterMood(m.id)}
          />
        ))}
      </div>

      {/* Content */}
      {filteredEntries.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-6 text-center text-xs sm:text-sm text-slate-500">
          No spotlight moments yet.
          <br />
          <span className="text-[11px] sm:text-xs">
            When you’re listening to a song, tap{" "}
            <span className="font-semibold">“Spotlight moment”</span> while your
            favourite line plays. It’ll appear here like a little memory.
          </span>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredEntries.map((entry, idx) => (
            <SpotlightCard
              key={entry.id}
              entry={entry}
              index={idx}
              onDelete={handleDelete}
              onOpen={onOpenSpotlight}
              onEditNote={handleEditNote}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterChip({ label, value, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`text-[10px] sm:text-xs px-3 py-1.5 rounded-full border transition flex items-center gap-1 active:scale-95 ${
        active
          ? "border-indigo-500 bg-indigo-600 text-white"
          : "border-slate-200 bg-white/80 hover:bg-slate-50 text-slate-600"
      }`}
    >
      {value === "all" ? "🌈" : "🎧"}
      <span>{label}</span>
    </button>
  );
}

function SpotlightCard({ entry, onDelete, onOpen, onEditNote, index }) {
  const chipClass =
    moodChipClasses[entry.mood] ||
    "bg-slate-50 text-slate-700 border-slate-200";
  const timeLabel = formatTime(entry.time_sec);

  return (
    <div
      className="group relative rounded-2xl border border-slate-200 bg-white/90 shadow-sm hover:shadow-[0_18px_45px_rgba(15,23,42,0.22)] hover:-translate-y-1.5 transition overflow-hidden cursor-pointer opacity-0 animate-[cardPop_0.35s_ease-out_forwards]"
      style={{ animationDelay: `${index * 60}ms` }}
      onClick={() => onOpen && onOpen(entry)}
    >
      {/* Top gradient strip */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 via-pink-500 to-sky-400 opacity-70" />

      {/* Delete button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete(entry.id, entry.songId);
        }}
        className="absolute top-2 right-2 h-6 w-6 rounded-full bg-white/90 border border-slate-200 flex items-center justify-center text-[11px] text-slate-500 hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition active:scale-95"
        title="Delete this spotlight"
      >
        ✕
      </button>

      <div className="p-3.5 sm:p-4 flex flex-col gap-3">
        {/* Quote + optional note */}
        <div className="relative">
          <div className="pointer-events-none absolute -left-1 -top-1 text-indigo-200 text-3xl leading-none select-none">
            “
          </div>
          <p className="text-sm sm:text-[15px] font-semibold text-slate-900 leading-snug pl-3">
            {entry.text}
          </p>
          {entry.note && (
            <p className="mt-2 text-[11px] text-slate-500 italic pl-3">
              {entry.note}
            </p>
          )}
        </div>

        {/* Song meta + note button */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-10 w-10 rounded-xl overflow-hidden bg-slate-200 flex-shrink-0">
              {entry.thumb_url && (
                <img
                  src={entry.thumb_url}
                  alt={entry.songTitle}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-medium text-slate-800 truncate">
                {entry.songTitle}
              </span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span
                  className={`inline-flex items-center gap-1 rounded-full border ${chipClass} px-2 py-0.5 text-[10px]`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span className="truncate max-w-[80px] sm:max-w-[100px]">
                    {entry.moodLabel}
                  </span>
                </span>
                {timeLabel && (
                  <span className="text-[10px] text-slate-500">
                    at {timeLabel}
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onEditNote(entry);
            }}
            className="text-[10px] sm:text-xs px-2.5 py-1 rounded-full border border-slate-200 bg-white/80 hover:bg-slate-50 text-slate-600 active:scale-95"
          >
            📝 {entry.note ? "Edit note" : "Add note"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default SpotlightGallery;
