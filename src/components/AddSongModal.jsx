// src/components/AddSongModal.jsx
import { useEffect, useState } from "react";
import { MOODS } from "../constants";

function parseYouTubeId(url) {
  try {
    // Short youtu.be/VIDEOID
    const shortMatch = url.match(/youtu\.be\/([^?&]+)/);
    if (shortMatch) return shortMatch[1];

    // Standard ?v=VIDEOID
    const vParamMatch = url.match(/[?&]v=([^&]+)/);
    if (vParamMatch) return vParamMatch[1];

    // Embed /embed/VIDEOID
    const embedMatch = url.match(/embed\/([^?&]+)/);
    if (embedMatch) return embedMatch[1];

    // Plain ID (if user pasted just ID)
    if (/^[a-zA-Z0-9_-]{6,}$/.test(url.trim())) {
      return url.trim();
    }
  } catch {
    return null;
  }
  return null;
}

function AddSongModal({ isOpen, onClose, onSave, defaultMood }) {
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [mood, setMood] = useState(defaultMood || "chill");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setUrl("");
      setTitle("");
      setError("");
      setMood(defaultMood || "chill");
    }
  }, [isOpen, defaultMood]);

  if (!isOpen) return null;

  const handleSave = () => {
    setError("");

    const youtubeId = parseYouTubeId(url);
    if (!youtubeId) {
      setError("Could not understand that YouTube link. Try pasting full URL.");
      return;
    }

    const trimmedTitle = title.trim() || "Untitled song";

    const moodMeta = MOODS.find((m) => m.id === mood);
    const moodLabel = moodMeta?.label || "Custom";

    const newSong = {
      id: Date.now(), // simple unique id
      title: trimmedTitle,
      mood,
      moodLabel,
      youtube_id: youtubeId,
      thumb_url: `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`,
      isCustom: true,
    };

    onSave(newSong);
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-2xl p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm sm:text-base font-semibold">
            Add a song to this mood
          </h2>
          <button
            onClick={onClose}
            className="text-xs text-slate-400 hover:text-slate-600"
          >
            ✕
          </button>
        </div>

        <div className="space-y-3">
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-medium text-slate-600">
              YouTube link or ID
            </label>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-400"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-medium text-slate-600">
              Title (optional)
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Song title you want to show"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-400"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-medium text-slate-600">
              Mood
            </label>
            <select
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs sm:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-400"
            >
              {MOODS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p className="text-[11px] text-red-500 mt-1">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              onClick={onClose}
              className="text-[11px] sm:text-xs px-3 py-1.5 rounded-full border border-slate-200 hover:bg-slate-100 text-slate-600"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="text-[11px] sm:text-xs px-3 py-1.5 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm"
            >
              Save song
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddSongModal;
