// src/constants.js

export const MOODS = [
    { id: "chill", label: "Chill", emoji: "🙂", desc: "Soft & relaxed" },
    { id: "energetic", label: "Energetic", emoji: "🔥", desc: "High energy vibes" },
    { id: "dance", label: "Dance", emoji: "💃", desc: "Move your feet" },
    { id: "sing", label: "Sing-along", emoji: "🎤", desc: "Lyrics front & center" },
  ];
  
  export const MOCK_SONGS = [
    {
      id: 1,
      title: "Lofi Chill Vibes",
      mood: "chill",
      moodLabel: "Chill",
      youtube_id: "jfKfPfyJRdk",
      thumb_url: "https://i.ytimg.com/vi/jfKfPfyJRdk/hqdefault.jpg",
    },
    {
      id: 2,
      title: "Energy Boost Beat",
      mood: "energetic",
      moodLabel: "Energetic",
      youtube_id: "7wtfhZwyrcc",
      thumb_url: "https://i.ytimg.com/vi/7wtfhZwyrcc/hqdefault.jpg",
    },
    {
      id: 3,
      title: "Dance Floor Banger",
      mood: "dance",
      moodLabel: "Dance",
      youtube_id: "tVj0ZTS4WF4",
      thumb_url: "https://i.ytimg.com/vi/tVj0ZTS4WF4/hqdefault.jpg",
    },
    {
      id: 4,
      title: "Sing-Along Classic",
      mood: "sing",
      moodLabel: "Sing-along",
      youtube_id: "YQHsXMglC9A",
      thumb_url: "https://i.ytimg.com/vi/YQHsXMglC9A/hqdefault.jpg",
    },
  ];
  
  // simple mock lyrics (just for demo)
  export const MOCK_LYRICS = {
    1: [
      { time_sec: 0, text: "Breathe in, slow and gentle" },
      { time_sec: 5, text: "Let the world fall far behind" },
      { time_sec: 10, text: "Coffee cup and morning window" },
      { time_sec: 15, text: "Soft rain tapping on your mind" },
    ],
    2: [
      { time_sec: 0, text: "Wake up, feel the bassline" },
      { time_sec: 4, text: "Heart is racing with the sound" },
      { time_sec: 9, text: "Every step is like a fire" },
      { time_sec: 14, text: "Nothing’s gonna hold you down" },
    ],
  };
  