// src/App.jsx
import { useEffect, useState } from "react";
import { MOCK_SONGS } from "./constants";
import { getThemeClasses, cycleTheme } from "./theme";
import MoodSelector from "./components/MoodSelector";
import SongGridSection from "./components/SongGridSection";
import PlayerScreen from "./components/PlayerScreen";
import MiniPlayer from "./components/MiniPlayer";
import AddSongModal from "./components/AddSongModal";
import SpotlightGallery from "./components/SpotlightGallery";
import BirthdayIntro from "./components/BirthdayIntro";

function App() {
  const [theme, setThemeState] = useState("pastel"); // pastel | studio | neon
  const [selectedMood, setSelectedMood] = useState(null);
  const [currentSong, setCurrentSong] = useState(null);

  // user-added songs (persisted)
  const [userSongs, setUserSongs] = useState([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // spotlight gallery view
  const [showGallery, setShowGallery] = useState(false);

  // when opening from gallery, tell PlayerScreen to jump to a time
  // shape: { songId, time_sec } or null
  const [pendingSpotlight, setPendingSpotlight] = useState(null);

  // birthday intro screen
  const [showIntro, setShowIntro] = useState(true);

  const themeClasses = getThemeClasses(theme);

  // compute current active mood for background + border
  const activeMood = currentSong?.mood || selectedMood || null;

  // Load user songs from localStorage once
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("tuneplay_user_songs");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setUserSongs(parsed);
        }
      }
    } catch (e) {
      console.error("Failed to load user songs", e);
    }
  }, []);

  // Save user songs when they change
  useEffect(() => {
    try {
      window.localStorage.setItem(
        "tuneplay_user_songs",
        JSON.stringify(userSongs)
      );
    } catch (e) {
      console.error("Failed to save user songs", e);
    }
  }, [userSongs]);

  // Show birthday intro only once per browser
  useEffect(() => {
    try {
      const seen = window.localStorage.getItem("tuneplay_birthday_seen");
      if (seen === "yes") {
        setShowIntro(false);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleIntroClose = () => {
    setShowIntro(false);
    try {
      window.localStorage.setItem("tuneplay_birthday_seen", "yes");
    } catch {
      // ignore
    }
  };

  const allSongs = [...MOCK_SONGS, ...userSongs];

  const filteredSongs = selectedMood
    ? allSongs.filter((s) => s.mood === selectedMood)
    : [];

  const setTheme = (next) => setThemeState(next);

  // handler when a new song is created in the modal
  const handleAddSong = (songData) => {
    setUserSongs((prev) => [...prev, songData]);
    setIsAddModalOpen(false);
  };

  // mood-based border for main glass card
  const moodBorder =
    activeMood === "chill"
      ? "border-sky-300/60"
      : activeMood === "energetic"
      ? "border-orange-300/70"
      : activeMood === "dance"
      ? "border-fuchsia-300/70"
      : activeMood === "sing"
      ? "border-rose-300/70"
      : themeClasses.surfaceBorder;

  return (
    <div
      className={`min-h-screen flex flex-col relative overflow-hidden ${themeClasses.appBg} ${themeClasses.text}`}
    >
      {/* Mood-aware gradient background blobs */}
      <div className="pointer-events-none absolute inset-0 opacity-75">
        {!activeMood && (
          <>
            <div className="absolute -top-32 -left-16 h-72 w-72 rounded-full blur-3xl bg-indigo-300/40" />
            <div className="absolute top-40 -right-24 h-80 w-80 rounded-full blur-3xl bg-pink-300/40" />
            <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full blur-3xl bg-sky-300/40" />
          </>
        )}

        {activeMood === "chill" && (
          <>
            <div className="absolute -top-40 -left-10 h-80 w-80 rounded-full blur-3xl bg-sky-300/55" />
            <div className="absolute top-32 right-0 h-72 w-72 rounded-full blur-3xl bg-indigo-400/45" />
            <div className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full blur-3xl bg-emerald-300/40" />
          </>
        )}

        {activeMood === "energetic" && (
          <>
            <div className="absolute -top-32 left-0 h-72 w-72 rounded-full blur-3xl bg-orange-400/60" />
            <div className="absolute top-20 right-[-80px] h-80 w-80 rounded-full blur-3xl bg-red-500/55" />
            <div className="absolute bottom-[-40px] left-1/3 h-72 w-72 rounded-full blur-3xl bg-yellow-300/60" />
          </>
        )}

        {activeMood === "dance" && (
          <>
            <div className="absolute -top-36 left-[-40px] h-80 w-80 rounded-full blur-3xl bg-fuchsia-500/60" />
            <div className="absolute top-32 right-[-60px] h-80 w-80 rounded-full blur-3xl bg-cyan-400/60" />
            <div className="absolute bottom-[-30px] left-1/2 h-72 w-72 rounded-full blur-3xl bg-violet-500/55" />
          </>
        )}

        {activeMood === "sing" && (
          <>
            <div className="absolute -top-36 left-[-30px] h-80 w-80 rounded-full blur-3xl bg-rose-400/55" />
            <div className="absolute top-28 right-[-70px] h-80 w-80 rounded-full blur-3xl bg-purple-500/55" />
            <div className="absolute bottom-[-20px] left-1/3 h-72 w-72 rounded-full blur-3xl bg-pink-300/60" />
          </>
        )}
      </div>

      {/* Subtle grid overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.18)_0,_transparent_55%),linear-gradient(to_bottom,rgba(148,163,184,0.25)_1px,transparent_1px),linear-gradient(to_right,rgba(148,163,184,0.18)_1px,transparent_1px)] bg-[size:auto,80px_80px,80px_80px] opacity-40 mix-blend-soft-light" />

      {/* Content layer */}
      <div className="relative flex flex-col min-h-screen">
        {/* Birthday intro overlay */}
        {showIntro && (
          <BirthdayIntro themeClasses={themeClasses} onClose={handleIntroClose} />
        )}

        {/* Header */}
        <header
          className={`flex items-center justify-between px-4 py-3 sm:px-8 border-b ${themeClasses.border} ${themeClasses.headerBg} backdrop-blur-md/80`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`h-9 w-9 rounded-2xl flex items-center justify-center font-bold text-base shadow-md shadow-indigo-500/30
                          bg-gradient-to-tr from-indigo-500 via-sky-400 to-emerald-400 text-white`}
            >
              🎧
            </div>
            <div className="flex flex-col leading-tight">
              <div className="flex items-center gap-1">
                <span className="text-sm sm:text-base font-semibold tracking-tight">
                  TunePlay
                </span>
                <span className="text-[13px] sm:text-sm">
                  <span className="ml-1 text-rose-400 animate-pulse">❤️</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] sm:text-xs text-slate-500/80">
                  Tiny studio for your favourite moods
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-rose-200/70 bg-rose-50/60 px-2 py-[2px] text-[9px] text-rose-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-rose-400 animate-pulse" />
                  <span>Birthday edition</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right-side controls: Gallery + Theme */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowGallery((v) => !v)}
              className={`text-[11px] sm:text-xs px-3 py-1.5 rounded-full border transition flex items-center gap-1 shadow-sm active:scale-95 ${
                showGallery
                  ? "border-indigo-500 bg-indigo-600 text-white hover:bg-indigo-700"
                  : `${themeClasses.border} ${themeClasses.chipBg} hover:opacity-90`
              }`}
            >
              <span>✨</span>
              <span>{showGallery ? "Close gallery" : "Spotlight gallery"}</span>
            </button>

            <button
              onClick={() => setTheme(cycleTheme(theme))}
              className={`text-[11px] sm:text-xs px-3 py-1.5 rounded-full border ${themeClasses.border} ${themeClasses.chipBg} hover:opacity-90 transition flex items-center gap-1 shadow-sm active:scale-95`}
            >
              <span className="text-xs">🎨</span>
              <span>Theme: {theme}</span>
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 pb-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
            <div
              className={`rounded-3xl border ${moodBorder} ${themeClasses.surfaceBg} backdrop-blur-xl shadow-[0_24px_80px_rgba(15,23,42,0.45)] p-4 sm:p-6 lg:p-8`}
            >
              <div className="transition-all duration-300 ease-out animate-[fadeInUp_0.3s_ease-out]">
                {showGallery ? (
                  <SpotlightGallery
                    songs={allSongs}
                    themeClasses={themeClasses}
                    onBack={() => setShowGallery(false)}
                    onOpenSpotlight={(entry) => {
                      const song = allSongs.find((s) => s.id === entry.songId);
                      if (!song) return;

                      // close gallery
                      setShowGallery(false);

                      // align mood with song
                      setSelectedMood(song.mood || null);

                      // open player with this song
                      setCurrentSong(song);

                      // set jump time if available
                      if (entry.time_sec != null) {
                        setPendingSpotlight({
                          songId: song.id,
                          time_sec: entry.time_sec,
                        });
                      } else {
                        setPendingSpotlight(null);
                      }
                    }}
                  />
                ) : !currentSong ? (
                  !selectedMood ? (
                    <MoodSelector
                      onSelect={setSelectedMood}
                      themeClasses={themeClasses}
                    />
                  ) : (
                    <SongGridSection
                      selectedMood={selectedMood}
                      setSelectedMood={setSelectedMood}
                      songs={filteredSongs}
                      onPlay={setCurrentSong}
                      themeClasses={themeClasses}
                      onAddSongRequested={() => setIsAddModalOpen(true)}
                    />
                  )
                ) : (
                  <PlayerScreen
                    song={currentSong}
                    onBack={() => setCurrentSong(null)}
                    themeClasses={themeClasses}
                    startAt={
                      pendingSpotlight &&
                      pendingSpotlight.songId === currentSong.id
                        ? pendingSpotlight.time_sec
                        : null
                    }
                  />
                )}
              </div>
            </div>
          </div>
        </main>

        {/* Mini Player */}
        <MiniPlayer currentSong={currentSong} themeClasses={themeClasses} />

        {/* Add Song Modal */}
        <AddSongModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onSave={handleAddSong}
          defaultMood={selectedMood}
        />
      </div>
    </div>
  );
}

export default App;
