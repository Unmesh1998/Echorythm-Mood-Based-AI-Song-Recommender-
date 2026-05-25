import React from "react";
import { 
  Sparkles, 
  Compass, 
  Library, 
  History as HistoryIcon, 
  ListMusic, 
  Heart, 
  Play, 
  Trash2, 
  Clock, 
  Flame,
  Star
} from "lucide-react";
import { PlaylistRecommendation, Song } from "../../types";

interface OtherViewsProps {
  viewId: string;
  historyList: PlaylistRecommendation[];
  savedPlaylists: PlaylistRecommendation[];
  favorites: string[];
  trackList: Song[]; // active songs
  onLoadPlaylist: (rec: PlaylistRecommendation) => void;
  onClearHistory: () => void;
  onPlaySong: (song: Song) => void;
  onToggleFavorite: (title: string) => void;
  onBackToHome: () => void;
}

export default function OtherViews({
  viewId,
  historyList,
  savedPlaylists,
  favorites,
  trackList,
  onLoadPlaylist,
  onClearHistory,
  onPlaySong,
  onToggleFavorite,
  onBackToHome
}: OtherViewsProps) {
  
  // Custom Discover Presets built intentionally with Spotify's sleek vibes
  const discoverPresets = [
    {
      title: "Midnight Rain Drive",
      vibe: "Rainy",
      description: "Atmospheric, deep midnight synths and slow drizzle acoustics.",
      badge: "Cinematic Dark",
      energy: 25, tempo: 30, intensity: 75, acousticness: 40,
      gradient: "from-slate-900 via-emerald-950 to-zinc-900"
    },
    {
      title: "Neon Cyberpunk Lab",
      vibe: "Focus",
      description: "Glitchy IDM tempos, neon leads, and deep analytical basslines.",
      badge: "Futuristic Focus",
      energy: 70, tempo: 65, intensity: 50, acousticness: 10,
      gradient: "from-zinc-950 via-purple-950 to-indigo-950"
    },
    {
      title: "Golden Hour Coffeebar",
      vibe: "Chill",
      description: "Warm acoustic fingerpicking, soft shakers, and lofi chords.",
      badge: "Organic Chill",
      energy: 35, tempo: 40, intensity: 30, acousticness: 90,
      gradient: "from-yellow-950 via-amber-950 to-stone-950"
    },
    {
      title: "Neon Ocean Sunset",
      vibe: "Late Night",
      description: "Sleek pop, synthwave, retro drum machines and emotional saxophones.",
      badge: "Retro Smooth",
      energy: 55, tempo: 50, intensity: 65, acousticness: 20,
      gradient: "from-teal-950 via-sky-950 to-zinc-950"
    },
    {
      title: "Sub-Zero Alpine Lodge",
      vibe: "Chill",
      description: "Minimalist Scandinavian piano pieces with distant crackling wood fires.",
      badge: "Neoclassical Ambient",
      energy: 15, tempo: 20, intensity: 80, acousticness: 95,
      gradient: "from-blue-950 via-stone-900 to-zinc-900"
    },
    {
      title: "Summer High-Five Party",
      vibe: "Happy",
      description: "Effervescent electro bedroom-pop, sunny beach acoustics and brass.",
      badge: "Euphoric High",
      energy: 85, tempo: 80, intensity: 45, acousticness: 30,
      gradient: "from-emerald-900 via-teal-950 to-zinc-900"
    }
  ];

  // Load preset on click to test instant generation
  const handlePresetLoad = (p: typeof discoverPresets[0]) => {
    // Generate virtual mock matching form factors
    const mockRec: PlaylistRecommendation = {
      playlistTitle: p.title,
      vibeDescription: p.description,
      matchPercentage: 98,
      primaryEmotion: p.vibe === "Rainy" ? "Melancholic" : p.vibe === "Focus" ? "Focused" : p.vibe === "Happy" ? "Euphoric" : "Calm",
      emotionIntensity: p.intensity,
      vibeTags: [p.vibe, p.badge, "Preset Mode"],
      songs: [
        { title: `${p.title} - Layer A`, artist: "Echorythm Presets", album: "Sonic Presets Vol 1", genre: p.badge, duration: "3:45" },
        { title: `${p.title} - Layer B`, artist: "Cyber Acoustic Collective", album: "Sonic Presets Vol 1", genre: p.badge, duration: "4:12" },
        { title: `${p.title} - Layer C`, artist: "Nils Glass & Friends", album: "Silent Spaces", genre: "Neoclassical Ambient", duration: "5:01" },
        { title: `${p.title} - Layer D`, artist: "Vapor Shadows", album: "Neon Rain", genre: p.badge, duration: "3:18" },
        { title: `${p.title} - Layer E`, artist: "Tape Noise Ltd", album: "Analog Whispers", genre: "Organic Bedroom Pop", duration: "2:59" }
      ],
      analytics: {
        intensity: p.intensity,
        confidence: 99,
        vibeTags: [p.vibe, p.badge],
        spectrum: {
          energetic: p.energy,
          happy: p.vibe === "Happy" ? 85 : 30,
          calm: 100 - p.energy,
          melancholic: p.vibe === "Rainy" ? 90 : 20,
          romantic: p.vibe === "Chill" ? 70 : 40
        },
        breakdown: {
          melancholic: p.vibe === "Rainy" ? 85 : 20,
          calm: 100 - p.energy,
          nostalgic: p.acousticness,
          cinematic: p.intensity,
          introspective: Math.round((p.intensity + p.acousticness) / 2)
        }
      }
    };
    onLoadPlaylist(mockRec);
  };

  return (
    <div className="flex-1 overflow-y-auto px-10 py-8 custom-scrollbar relative flex flex-col justify-between" id="secondary-view-deck">
      <div className="max-w-[850px] mx-auto w-full space-y-8">
        
        {/* Title view headers */}
        <div className="flex items-center justify-between border-b border-zinc-200 pb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#121316] text-white flex items-center justify-center font-bold">
              {viewId === "discover" && <Compass className="w-5 h-5 text-emerald-400" />}
              {viewId === "library" && <Library className="w-5 h-5 text-emerald-400" />}
              {viewId === "history" && <HistoryIcon className="w-5 h-5 text-emerald-400" />}
              {viewId === "playlists" && <ListMusic className="w-5 h-5 text-emerald-400" />}
              {viewId === "favorites" && <Heart className="w-5 h-5 text-emerald-400 fill-emerald-400" />}
            </div>
            <div>
              <h2 className="text-2xl font-black font-display text-zinc-950 uppercase tracking-tight">
                {viewId === "discover" && "Discover Presets"}
                {viewId === "library" && "My Atmospheric Library"}
                {viewId === "history" && "Session Generation History"}
                {viewId === "playlists" && "Saved AI Playlists"}
                {viewId === "favorites" && "Favorite Sensory Tracks"}
              </h2>
              <p className="text-xs text-zinc-400 font-semibold tracking-wide uppercase mt-0.5">
                {viewId === "discover" && "Select immersive presets to trigger recommendations instantly"}
                {viewId === "library" && "Access your saved custom acoustic vibes and history logs"}
                {viewId === "history" && "Browse past generated emotional music paths"}
                {viewId === "playlists" && "Playlists compiled with procedural intelligence"}
                {viewId === "favorites" && "Individual files you have favorited in current session"}
              </p>
            </div>
          </div>

          {viewId === "history" && historyList.length > 0 && (
            <button 
              onClick={onClearHistory}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-red-600 hover:text-red-800 border border-red-200 hover:border-red-350 hover:bg-red-50 rounded-xl cursor-pointer transition-colors duration-150"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear History</span>
            </button>
          )}
        </div>

        {/* CONTROLLER SWITCH FOR PATHS */}

        {/* 1. DISCOVER PRESETS */}
        {viewId === "discover" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5" id="presets-grid">
            {discoverPresets.map((p) => (
              <div 
                key={p.title}
                onClick={() => handlePresetLoad(p)}
                className="rounded-2xl border border-zinc-200 bg-white p-5 cursor-pointer hover:border-emerald-500 hover:shadow-md transition-all duration-300 group flex items-start gap-4"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${p.gradient} shrink-0 shadow-sm flex items-center justify-center text-white/90`}>
                  <Sparkles className="w-5 h-5 text-emerald-400 class-preset" />
                </div>
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2.5">
                    <h4 className="text-sm font-black text-zinc-950 truncate group-hover:text-emerald-700 transition-colors">
                      {p.title}
                    </h4>
                    <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-500 shrink-0 font-mono">
                      {p.vibe}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 font-medium leading-relaxed">
                    {p.description}
                  </p>
                  <div className="flex items-center gap-1.5 pt-1">
                    <span className="text-[10px] font-mono bg-emerald-50 text-emerald-700 font-bold px-1.5 py-0.5 rounded">
                      {p.badge}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 2. HISTORY SELECTION */}
        {viewId === "history" && (
          <div className="space-y-3.5" id="history-panel">
            {historyList.length === 0 ? (
              <div className="text-center py-16 bg-white border border-zinc-200 rounded-2xl p-6 space-y-2">
                <HistoryIcon className="w-8 h-8 text-zinc-300 mx-auto" />
                <h4 className="text-sm font-bold text-zinc-700">No past sessions found</h4>
                <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                  Vibrations compile dynamically as you trigger generated recommend lists from the Home workspace.
                </p>
                <button 
                  onClick={onBackToHome}
                  className="mt-3 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs rounded-xl cursor-pointer"
                >
                  Create a Vibe Path
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3.5">
                {historyList.map((rec, i) => (
                  <div 
                    key={i}
                    onClick={() => onLoadPlaylist(rec)}
                    className="rounded-xl border border-zinc-200 bg-white p-4 flex items-center justify-between cursor-pointer hover:border-emerald-500 hover:shadow-sm transition-all"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-zinc-900 flex items-center justify-center text-emerald-400 shrink-0 select-none">
                        <span>{rec.songs.length}</span>
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-zinc-950 truncate tracking-tight">{rec.playlistTitle}</h4>
                        <p className="text-[10px] text-zinc-400 truncate max-w-[420px]">{rec.vibeDescription}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3.5 font-mono text-[10px] text-zinc-500 shrink-0">
                      <span className="px-1.5 py-0.5 bg-zinc-100 rounded text-zinc-600 font-bold">{rec.primaryEmotion}</span>
                      <span className="text-emerald-600 font-bold">{rec.matchPercentage}% AI MATCH</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 3. MY LIBRARY / PLAYLISTS STATE */}
        {(viewId === "library" || viewId === "playlists") && (
          <div className="space-y-4" id="library-panel">
            {savedPlaylists.length === 0 ? (
              <div className="text-center py-16 bg-white border border-zinc-200/80 rounded-2xl p-6 space-y-2">
                <Library className="w-8 h-8 text-zinc-300 mx-auto" />
                <h4 className="text-sm font-bold text-zinc-700">Your library is currently empty</h4>
                <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                  Bookmark or save generated playlists on the AI recommendation output page to compile them here.
                </p>
                <button 
                  onClick={onBackToHome}
                  className="mt-3 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs rounded-xl cursor-pointer"
                >
                  Describe Your Mood
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedPlaylists.map((rec, idx) => (
                  <div 
                    key={idx}
                    onClick={() => onLoadPlaylist(rec)}
                    className="rounded-2xl border border-zinc-200 bg-white p-5 cursor-pointer hover:border-emerald-500 hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1.5 min-w-0">
                        <span className="text-[9px] font-mono tracking-wider font-extrabold text-emerald-600 uppercase">
                          SAVED COMPILATION
                        </span>
                        <h4 className="text-xs font-bold text-zinc-950 truncate tracking-tight">{rec.playlistTitle}</h4>
                        <p className="text-[10px] text-zinc-400 leading-normal line-clamp-2">{rec.vibeDescription}</p>
                      </div>
                      <div className="w-12 h-12 bg-zinc-100 rounded-xl flex flex-col justify-center items-center shrink-0">
                        <span className="text-sm font-extrabold text-zinc-800 leading-none">{rec.songs.length}</span>
                        <span className="text-[8px] uppercase tracking-widest text-zinc-400 font-bold">files</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 pt-4 border-t border-zinc-100 mt-4">
                      {rec.vibeTags.slice(0, 3).map((tag) => (
                        <span key={tag} className="text-[9px] font-semibold bg-zinc-50 border border-zinc-150 rounded px-1.5 py-0.5 text-zinc-500">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 4. FAVORITES PANEL */}
        {viewId === "favorites" && (
          <div className="space-y-4" id="favorites-panel">
            {favorites.length === 0 ? (
              <div className="text-center py-16 bg-white border border-zinc-200 rounded-2xl p-6 space-y-2">
                <Heart className="w-8 h-8 text-zinc-300 mx-auto fill-none" />
                <h4 className="text-sm font-bold text-zinc-700">No favorite songs matching</h4>
                <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                  Click the heart icon on any generated song table to aggregate your favorite tracks in one central workspace.
                </p>
              </div>
            ) : (
              <div className="border border-zinc-200/80 rounded-2xl bg-white overflow-hidden shadow-sm">
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="bg-[#fbfcff] border-b border-zinc-200 font-bold text-zinc-400 uppercase tracking-widest text-[9px]">
                    <tr>
                      <th className="py-3 pl-6 w-12 text-center">#</th>
                      <th className="py-3 px-4">Title</th>
                      <th className="py-3 px-4">Artist</th>
                      <th className="py-3 px-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 font-medium">
                    {favorites.map((favTitle, i) => {
                      // Attempt to retrieve metadata from active generated listings, fallback to dummy
                      const matchMeta = trackList.find(s => s.title === favTitle) || {
                        title: favTitle,
                        artist: "Atmospheric Acoustics",
                        album: "Dynamic Vibe",
                        genre: "Chill",
                        duration: "4:02"
                      };
                      
                      return (
                        <tr 
                          key={favTitle}
                          className="hover:bg-zinc-50 cursor-pointer"
                          onClick={() => onPlaySong(matchMeta)}
                        >
                          <td className="py-3 pl-6 text-center text-zinc-400 font-mono text-[11px] w-12">{i + 1}</td>
                          <td className="py-3 px-4 font-bold text-zinc-950 truncate max-w-[280px]">
                            {matchMeta.title}
                          </td>
                          <td className="py-3 px-4 text-zinc-650 font-semibold">{matchMeta.artist}</td>
                          <td className="py-3 px-4" onClick={(e) => e.stopPropagation()}>
                            <button 
                              onClick={() => onToggleFavorite(favTitle)}
                              className="text-emerald-600 hover:text-red-500 cursor-pointer active:scale-90 transition-transform flex items-center gap-1 font-semibold text-[11px]"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Remove</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

      </div>

      <footer className="text-center mt-12 text-[10px] text-zinc-400 font-mono tracking-wide" id="secondary-footer-meta">
        ECHORYTHM LOCAL CACHING ENGINE // SECURE SECRETS // OFFLINE ROBUSTNESS ACTIVE
      </footer>
    </div>
  );
}
