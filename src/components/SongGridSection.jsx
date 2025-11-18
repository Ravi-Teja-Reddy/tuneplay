// src/components/SongGridSection.jsx
import { MOODS } from "../constants";

function SongGridSection({
  selectedMood,
  setSelectedMood,
  songs,
  onPlay,
  themeClasses,
  onAddSongRequested,
}) {
  const moodMeta = MOODS.find((m) => m.id === selectedMood);
  const moodLabel = moodMeta?.label ?? "Songs";

  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight flex items-center gap-2">
            {moodLabel} playlist
            <span className="inline-flex h-5 items-center rounded-full border border-slate-200 bg-slate-50 px-2 text-[10px] text-slate-500">
              {songs.length} track{songs.length !== 1 ? "s" : ""}
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Tap a card to open the immersive player and spotlight your favourite moment.
          </p>
        </div>
        <div className="flex items-center gap-2">
        <button
  onClick={onAddSongRequested}
  className="text-[11px] sm:text-xs px-3 py-1.5 rounded-full border border-indigo-300 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 flex items-center gap-1 transition active:scale-95"
>

            <span>➕</span>
            <span>Add song</span>
          </button>
          <button
  onClick={() => setSelectedMood(null)}
  className={`text-[11px] sm:text-xs px-3 py-1.5 rounded-full border ${themeClasses.border} ${themeClasses.chipBg} hover:opacity-90 transition active:scale-95`}
>

            Change mood
          </button>
        </div>
      </div>

      {songs.length === 0 ? (
        <div className="mt-10 text-center text-xs sm:text-sm text-slate-500">
          No songs added yet for this mood. Use <span className="font-semibold">Add song</span> to
          start building your playlist 🎧
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {songs.map((song) => (
            <SongCard
              key={song.id}
              song={song}
              onPlay={onPlay}
              themeClasses={themeClasses}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function SongCard({ song, onPlay, themeClasses }) {
  return (
    <button
      onClick={() => onPlay(song)}
      className={`group flex flex-col rounded-2xl overflow-hidden border ${themeClasses.border} ${themeClasses.cardBg}
                  shadow-sm hover:shadow-[0_18px_45px_rgba(15,23,42,0.35)]
                  hover:-translate-y-2 transition-transform transition-shadow duration-300`}
    >

      <div className="relative aspect-video overflow-hidden">
        <img
          src={song.thumb_url}
          alt={song.title}
          className="h-full w-full object-cover transition group-hover:scale-110"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
        {/* Play pill */}
        <div className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-slate-900 shadow-sm">
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-slate-900 text-[9px] text-white">
            ▶
          </span>
          Play
        </div>
      </div>
      <div className="p-3 flex flex-col gap-1">
        <div className="text-xs sm:text-sm font-semibold line-clamp-1">
          {song.title}
        </div>
        <div className="text-[11px] text-slate-500">{song.moodLabel}</div>
      </div>
    </button>
  );
}

export default SongGridSection;
