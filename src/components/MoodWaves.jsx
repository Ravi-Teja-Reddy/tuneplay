// src/components/MoodWaves.jsx

function getMoodColors(mood) {
    switch (mood) {
      case "chill":
        return "bg-gradient-to-t from-sky-400 via-indigo-400 to-blue-300";
      case "energetic":
        return "bg-gradient-to-t from-orange-500 via-amber-400 to-yellow-300";
      case "dance":
        return "bg-gradient-to-t from-fuchsia-500 via-pink-500 to-cyan-400";
      case "sing":
        return "bg-gradient-to-t from-rose-400 via-pink-400 to-purple-400";
      default:
        return "bg-gradient-to-t from-indigo-400 via-sky-400 to-emerald-400";
    }
  }
  
  function MoodWaves({ mood, size = "md" }) {
    const colorClass = getMoodColors(mood);
    const heightClass =
      size === "lg" ? "h-8 sm:h-10" : size === "sm" ? "h-4 sm:h-5" : "h-6 sm:h-7";
  
    return (
      <div className="flex items-end gap-1 sm:gap-1.5">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div
            key={idx}
            className={`wave-bar ${colorClass} ${heightClass} w-0.5 sm:w-1 rounded-full opacity-90`}
          />
        ))}
      </div>
    );
  }
  
  export default MoodWaves;
  