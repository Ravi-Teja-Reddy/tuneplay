// src/components/PlayerScreen.jsx
import { useEffect, useRef, useState } from "react";
import YouTube from "react-youtube";
import { MOCK_LYRICS } from "../constants";
import LyricsPanel from "./LyricsPanel";
import SpotlightOverlay from "./SpotlightOverlay";
import LyricsEditorModal from "./LyricsEditorModal";
import MoodWaves from "./MoodWaves";

function PlayerScreen({ song, onBack, themeClasses, startAt }) {
  const [player, setPlayer] = useState(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [showLyrics, setShowLyrics] = useState(false);

  // 🌟 Multiple spotlights per song
  const [spotlights, setSpotlights] = useState([]); // [{id, time_sec, text, note}, ...]
  const [triggeredIds, setTriggeredIds] = useState([]); // ids triggered in this playback run
  const [activeSpotlight, setActiveSpotlight] = useState(null); // currently visible spotlight (or null)

  // 🎬 Highlight reel state
  const [isReelPlaying, setIsReelPlaying] = useState(false);
  const [reelIndex, setReelIndex] = useState(null); // which spotlight index we're on in the reel

  const prevTimeRef = useRef(0);

  // 🎶 Lyrics state (base + overrides)
  const [lyrics, setLyrics] = useState([]);
  const [isLyricsEditorOpen, setIsLyricsEditorOpen] = useState(false);

  const playerOptions = {
    playerVars: {
      autoplay: 1,
      controls: 1,
    },
  };

  const handleReady = (event) => {
    setPlayer(event.target);
  };

  // 🔁 Load saved spotlights for this song (from localStorage)
  useEffect(() => {
    try {
      const key = `tuneplay_spotlights_${song.id}`;
      const raw = window.localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSpotlights(parsed);
        } else {
          setSpotlights([]);
        }
      } else {
        setSpotlights([]);
      }
    } catch (e) {
      console.error("Failed to load spotlights", e);
      setSpotlights([]);
    }

    // Reset playback-related state when song changes
    setTriggeredIds([]);
    setActiveSpotlight(null);
    prevTimeRef.current = 0;
    setCurrentTime(0);
    setIsReelPlaying(false);
    setReelIndex(null);
  }, [song.id]);

  // 🎶 Load lyrics: MOCK + overrides from localStorage
  useEffect(() => {
    const base = MOCK_LYRICS[song.id] || [];
    try {
      const key = `tuneplay_lyrics_${song.id}`;
      const raw = window.localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setLyrics(parsed);
          return;
        }
      }
    } catch (e) {
      console.error("Failed to load lyrics", e);
    }
    setLyrics(base);
  }, [song.id]);

  // 🎚 Poll current playback time
  useEffect(() => {
    if (!player) return;
    const id = setInterval(async () => {
      try {
        const t = await player.getCurrentTime();
        setCurrentTime(t);
      } catch {
        // ignore
      }
    }, 400);
    return () => clearInterval(id);
  }, [player]);

  // ⏩ Jump to a specific time when opened from gallery
  useEffect(() => {
    if (!player) return;
    if (startAt == null) return;
    try {
      player.seekTo(startAt, true);
      if (player.playVideo) {
        player.playVideo();
      }
    } catch (e) {
      console.error("Failed to seek to spotlight time", e);
    }
  }, [player, startAt]);

  // 🔄 Detect seeking backwards → allow re-triggering spotlights
  useEffect(() => {
    const prev = prevTimeRef.current;
    if (currentTime < prev - 1) {
      // user scrubbed back significantly, reset triggers
      setTriggeredIds([]);
    }
    prevTimeRef.current = currentTime;
  }, [currentTime]);

  // 🌟 Decide when to trigger the next spotlight overlay (normal playback)
  useEffect(() => {
    if (!spotlights.length) return;
    if (activeSpotlight) return; // wait until current overlay finishes
    if (isReelPlaying) return;   // reel handles its own experience

    // find the earliest spotlight whose time has passed and hasn't fired yet
    const candidates = spotlights.filter(
      (s) => s.time_sec <= currentTime && !triggeredIds.includes(s.id)
    );
    if (candidates.length === 0) return;

    const next = candidates.sort((a, b) => a.time_sec - b.time_sec)[0];
    setTriggeredIds((prev) => [...prev, next.id]);
    setActiveSpotlight(next);
  }, [currentTime, spotlights, triggeredIds, activeSpotlight, isReelPlaying]);

  // ⏱ Auto-hide active spotlight after 2.5s
  useEffect(() => {
    if (!activeSpotlight) return;
    const timeout = setTimeout(() => {
      setActiveSpotlight(null);
    }, 2500);
    return () => clearTimeout(timeout);
  }, [activeSpotlight]);

  // 🎬 Highlight reel effect: jump through all spotlights
  useEffect(() => {
    if (!isReelPlaying) return;
    if (reelIndex == null) return;
    if (!player) return;
    if (!spotlights.length) {
      setIsReelPlaying(false);
      setReelIndex(null);
      return;
    }

    // If we've reached the end, stop reel mode
    if (reelIndex >= spotlights.length) {
      setIsReelPlaying(false);
      setReelIndex(null);
      return;
    }

    const s = spotlights[reelIndex];

    try {
      player.seekTo(s.time_sec || 0, true);
      if (player.playVideo) {
        player.playVideo();
      }
    } catch (e) {
      console.error("Failed to seek during reel", e);
    }

    // Show each spotlight for ~7s before jumping to the next
    const handle = setTimeout(() => {
      setReelIndex((prev) => (prev == null ? null : prev + 1));
    }, 7000);

    return () => clearTimeout(handle);
  }, [isReelPlaying, reelIndex, player, spotlights]);

  // ➕ Add a new spotlight moment
  const handleSetSpotlight = async () => {
    if (!player) {
      alert("Start playing the song first, then mark your moment.");
      return;
    }
    try {
      const t = await player.getCurrentTime();
      const text = window.prompt(
        "Type the line or text you want to highlight at this moment:",
        ""
      );
      if (!text || !text.trim()) return;

      const newSpotlight = {
        id: Date.now(), // simple unique id
        time_sec: t,
        text: text.trim(),
        note: "",       // 🔹 NEW: empty note by default
      };

      const updated = [...spotlights, newSpotlight].sort(
        (a, b) => a.time_sec - b.time_sec
      );
      setSpotlights(updated);

      // persist per-song
      try {
        const key = `tuneplay_spotlights_${song.id}`;
        window.localStorage.setItem(key, JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to save spotlights", e);
      }

      alert("Spotlight moment saved for this song!");
    } catch (e) {
      console.error(e);
    }
  };

  // ✍️ Save lyrics from editor
  const handleLyricsSave = (updatedLyrics) => {
    setLyrics(updatedLyrics);
    try {
      const key = `tuneplay_lyrics_${song.id}`;
      window.localStorage.setItem(key, JSON.stringify(updatedLyrics));
    } catch (e) {
      console.error("Failed to save lyrics", e);
    }
  };

  // 🎬 Start / stop highlight reel
  const handleStartReel = () => {
    if (!player) {
      alert("Start the player first.");
      return;
    }
    if (!spotlights.length) {
      alert("No spotlight moments yet for this song.");
      return;
    }
    setIsReelPlaying(true);
    setReelIndex(0);
  };

  const handleStopReel = () => {
    setIsReelPlaying(false);
    setReelIndex(null);
  };

  return (
    <div className="relative flex flex-col gap-4 sm:gap-6">
      {/* Background halo behind entire player area */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-[2.25rem] opacity-60 blur-3xl
                   bg-[conic-gradient(from_120deg,_rgba(129,140,248,0.25),rgba(236,72,153,0.25),rgba(56,189,248,0.25),rgba(129,140,248,0.25))]"
      />

      {/* Foreground content */}
      <div className="relative flex flex-col gap-4 sm:gap-6">
        {/* Spotlight Overlay */}
        {activeSpotlight && <SpotlightOverlay text={activeSpotlight.text} />}

        {/* Back */}
        <button
          onClick={onBack}
          className={`text-[11px] sm:text-xs px-3 py-1.5 rounded-full border ${themeClasses.border} ${themeClasses.chipBg} hover:opacity-90 transition active:scale-95 w-fit flex items-center gap-1`}
        >
          <span>←</span>
          <span>Back to mood</span>
        </button>

        {/* Title + mood waves */}
        <div className="flex flex-col gap-2 sm:gap-2.5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight flex items-center gap-2 flex-wrap">
                {song.title}
                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 text-[10px] px-2 py-0.5 text-indigo-700 border border-indigo-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Now playing
                </span>
                {song.mood && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/10 text-[10px] px-2 py-0.5 text-slate-700 border border-slate-200/70">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    <span className="capitalize">{song.mood}</span>
                  </span>
                )}
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-500">
                Playing from YouTube • spotlight as many lines as you like
              </p>
            </div>
            <MoodWaves mood={song.mood} size="sm" />
          </div>
        </div>

        {/* Video + Lyrics layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1.3fr)] gap-4 lg:gap-6 items-start">
          {/* YouTube Video + controls */}
          <div className="flex flex-col gap-3">
            {/* Status bar */}
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2 text-[10px] text-slate-500">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>
                  {isReelPlaying ? "Highlight reel playing" : "Live session"}
                </span>
              </div>
              <div className="h-1 w-24 rounded-full bg-gradient-to-r from-indigo-500 via-pink-500 to-sky-400 opacity-80" />
            </div>

            <div className="relative">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-indigo-500/40 via-pink-400/30 to-sky-400/40 blur-xl opacity-70" />
              <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/40 bg-slate-900 shadow-[0_20px_60px_rgba(15,23,42,0.8)]">
                <YouTube
                  videoId={song.youtube_id}
                  opts={playerOptions}
                  onReady={handleReady}
                />
              </div>
            </div>

            {/* Controls row */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <button
                onClick={() => setShowLyrics((v) => !v)}
                className="px-4 py-2 rounded-full text-xs sm:text-sm border border-slate-200 bg-white/80 hover:bg-slate-50 transition flex items-center gap-2 shadow-sm active:scale-95"
              >
                <span>🎶</span>
                <span>{showLyrics ? "Hide lyrics" : "Show lyrics"}</span>
              </button>
              <button
                onClick={() => setIsLyricsEditorOpen(true)}
                className="px-4 py-2 rounded-full text-xs sm:text-sm border border-slate-200 bg-white/80 hover:bg-slate-50 transition flex items-center gap-2 shadow-sm active:scale-95"
              >
                <span>✍️</span>
                <span>Edit lyrics</span>
              </button>
              <button
                onClick={handleSetSpotlight}
                className="px-4 py-2 rounded-full text-xs sm:text-sm text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition flex items-center gap-2 shadow-md shadow-indigo-500/40"
              >
                <span>✨</span>
                <span>Spotlight moment</span>
              </button>
              <button
                onClick={isReelPlaying ? handleStopReel : handleStartReel}
                className="px-4 py-2 rounded-full text-xs sm:text-sm border border-slate-200 bg-white/80 hover:bg-slate-50 transition flex items-center gap-2 shadow-sm active:scale-95"
              >
                <span>🎬</span>
                <span>
                  {isReelPlaying ? "Stop reel" : "Spotlight reel"}
                </span>
              </button>

              {spotlights.length > 0 && (
                <span className="text-[10px] sm:text-xs text-slate-500">
                  {spotlights.length} spotlight
                  {spotlights.length > 1 ? "s" : ""} saved
                </span>
              )}
            </div>

            <p className="text-[11px] text-slate-500">
              Tip: write your own lines or paste full lyrics, then use{" "}
              <span className="font-semibold">“Spotlight moment”</span> while the
              song plays to make your favourite lines steal the screen. Use{" "}
              <span className="font-semibold">“Spotlight reel”</span> to jump
              through all those moments like a little highlight trailer.
            </p>
          </div>

          {/* Lyrics panel */}
          {showLyrics && (
            <LyricsPanel
              songId={song.id}
              lyrics={lyrics}
              currentTime={currentTime}
            />
          )}
        </div>

        {/* Lyrics editor modal */}
        <LyricsEditorModal
          isOpen={isLyricsEditorOpen}
          onClose={() => setIsLyricsEditorOpen(false)}
          initialLyrics={lyrics}
          onSave={handleLyricsSave}
        />
      </div>
    </div>
  );
}

export default PlayerScreen;
