// src/components/LyricsEditorModal.jsx
import { useEffect, useState } from "react";

function LyricsEditorModal({ isOpen, onClose, initialLyrics, onSave }) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    // Convert lyrics array -> textarea text
    if (initialLyrics && initialLyrics.length > 0) {
      const merged = initialLyrics.map((l) => l.text || "").join("\n");
      setText(merged);
    } else {
      setText("");
    }
  }, [isOpen, initialLyrics]);

  if (!isOpen) return null;

  const handleSave = () => {
    const rawLines = text.split("\n").map((l) => l.trim());
    const lines = rawLines.filter((l) => l.length > 0);

    if (lines.length === 0) {
      onSave([]); // clear lyrics
      onClose();
      return;
    }

    const hasTiming =
      Array.isArray(initialLyrics) &&
      initialLyrics.length > 0 &&
      typeof initialLyrics[0].time_sec === "number";

    let result;

    if (hasTiming && lines.length === initialLyrics.length) {
      // keep timing, replace only text 1:1
      result = lines.map((txt, idx) => ({
        time_sec: initialLyrics[idx].time_sec,
        text: txt,
      }));
    } else if (hasTiming && lines.length !== initialLyrics.length) {
      // user changed number of lines: drop timing, store plain text
      result = lines.map((txt) => ({ text: txt }));
    } else {
      // no timing originally: plain text
      result = lines.map((txt) => ({ text: txt }));
    }

    onSave(result);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-2xl p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm sm:text-base font-semibold">
            Edit lyrics for this song
          </h2>
          <button
            onClick={onClose}
            className="text-xs text-slate-400 hover:text-slate-600"
          >
            ✕
          </button>
        </div>

        <p className="text-[11px] text-slate-500 mb-2">
          One line per row. If this song already had synced lyrics and you keep the
          same number of lines, timing will stay. Changing line count removes sync.
        </p>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={10}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs sm:text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-400"
          placeholder={`Example:\nWhen the beat drops I feel alive\nThis line plays in my head all day\n...`}
        />

        <div className="flex items-center justify-between mt-3">
          <button
            onClick={() => {
              setText("");
            }}
            className="text-[11px] sm:text-xs px-3 py-1.5 rounded-full border border-slate-200 hover:bg-slate-100 text-slate-600"
          >
            Clear lyrics
          </button>
          <div className="flex items-center gap-2">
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
              Save lyrics
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LyricsEditorModal;
