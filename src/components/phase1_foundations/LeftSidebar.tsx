import React from "react";
import { 
  Home as HomeIcon, 
  Compass, 
  Library, 
  History as HistoryIcon, 
  ListMusic, 
  Heart, 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Shuffle, 
  RotateCw,
  Sparkles
} from "lucide-react";
import { Song } from "../../types";

interface LeftSidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
  activeSong: Song | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  favorites: string[];
  onToggleFavorite: (title: string) => void;
}

export default function LeftSidebar({
  activeView,
  onViewChange,
  activeSong,
  isPlaying,
  onTogglePlay,
  onNext,
  onPrev,
  favorites,
  onToggleFavorite
}: LeftSidebarProps) {
  
  // Safe track info if none active
  const track = activeSong || {
    title: "Afterglow",
    artist: "The Night Café",
    album: "Midnight Blue",
    duration: "4:12"
  };

  const isFav = favorites.includes(track.title);

  // Helper for generating dynamic ambient album art backgrounds based on titles
  const getAmbientArt = (title: string) => {
    // Return custom gradients representing elegant album concepts
    let hash = 0;
    for (let i = 0; i < title.length; i++) {
      hash = title.charCodeAt(i) + ((hash << 5) - hash);
    }
    const colors = [
      "from-zinc-900 via-emerald-950 to-emerald-900",
      "from-slate-900 via-blue-950 to-indigo-900",
      "from-stone-900 via-neutral-950 to-zinc-900",
      "from-neutral-950 via-purple-950 to-indigo-950",
      "from-teal-950 via-slate-950 to-zinc-900"
    ];
    return colors[Math.abs(hash) % colors.length];
  };

  const navItems = [
    { id: "home", label: "Home", icon: HomeIcon },
    { id: "discover", label: "Discover", icon: Compass },
    { id: "library", label: "My Library", icon: Library },
    { id: "history", label: "History", icon: HistoryIcon },
    { id: "playlists", label: "Playlists", icon: ListMusic },
    { id: "favorites", label: "Favorites", icon: Heart },
  ];

  return (
    <aside className="w-64 border-r border-[#e2e8f0] h-screen bg-[#fbfcff] py-6 px-4 flex flex-col justify-between select-none shrink-0" id="sidebar-layout">
      {/* Top Brand Logo */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-emerald-200/50">
            <svg 
              className="w-6 h-6 animate-pulse" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M12 2v20M17 5v14M22 9v6M7 8v8M2 10v4" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold font-display tracking-tight text-[#121316]">Echorythm</h1>
            <p className="text-[10px] text-zinc-400 font-medium tracking-wide flex items-center gap-1 uppercase">
              <Sparkles className="w-2.5 h-2.5 text-emerald-500" />
              Mood-Based AI song Recommender
            </p>
          </div>
        </div>

        {/* Navigation Menu Links */}
        <nav className="space-y-1.5" id="sidebar-navigation">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl transition-all duration-200 text-left font-medium text-sm group ${
                  isActive 
                    ? "bg-[#121316] text-white shadow-sm" 
                    : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100"
                }`}
                id={`nav-${item.id}`}
              >
                <IconComponent className={`w-[18px] h-[18px] transition-transform duration-200 group-hover:scale-105 ${
                  isActive ? "text-emerald-400" : "text-zinc-400 group-hover:text-zinc-700"
                }`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Embedded Mini Player Card - Sleek card artwork & player details exactly like reference */}
      <div className="rounded-2xl border border-zinc-200/80 p-4 bg-white shadow-sm flex flex-col gap-3.5 hover:shadow-md transition-shadow duration-300" id="sidebar-mini-player">
        {/* Cover Art Image Visualizer */}
        <div className={`w-full aspect-square rounded-xl bg-gradient-to-br ${getAmbientArt(track.title)} relative overflow-hidden flex flex-col justify-between p-3.5 shadow-inner`}>
          {/* Subtle neon glow lines inside */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.08)_0%,transparent_70%)] opacity-80" />
          
          <div className="flex justify-between items-start z-10 w-full">
            <span className="text-[9px] uppercase font-mono px-2 py-0.5 rounded-full bg-white/10 backdrop-blur-md text-emerald-200 tracking-wider">
              AI Sonic Output
            </span>
            <button 
              onClick={() => onToggleFavorite(track.title)}
              className="text-white hover:text-emerald-400 active:scale-90 transition-transform cursor-pointer"
            >
              <Heart className={`w-4 class-heart h-4 ${isFav ? "fill-emerald-400 text-emerald-400" : "text-white/80"}`} />
            </button>
          </div>

          {/* Mini Real-Time Audio wave spikes */}
          <div className="flex items-end gap-0.5 h-6 z-10 mt-auto">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((bar) => {
              const delay = (bar * 0.15).toFixed(2);
              return (
                <div 
                  key={bar} 
                  className={`w-1 bg-emerald-400 rounded-full h-full transform origin-bottom ${
                    isPlaying ? "pulse-bar" : ""
                  }`}
                  style={{ 
                    animationDelay: `${delay}s`,
                    transform: isPlaying ? "none" : `scaleY(${0.2 + (bar % 3) * 0.2})` 
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Track Metadata */}
        <div className="space-y-1 px-1">
          <div className="flex justify-between items-center gap-2">
            <h4 className="text-xs font-bold text-zinc-900 truncate tracking-tight py-0.5">
              {track.title}
            </h4>
          </div>
          <p className="text-[10px] text-zinc-400 font-medium truncate">
            {track.artist}
          </p>
        </div>

        {/* Progress Slider Timeline */}
        <div className="space-y-1 px-1">
          <div className="h-1 w-full bg-zinc-100 rounded-full overflow-hidden relative">
            <div 
              className={`h-full bg-emerald-500 rounded-full transition-all duration-1000 ${
                isPlaying ? "w-1/3" : "w-1/12"
              }`}
            />
          </div>
          <div className="flex justify-between text-[9px] font-mono text-zinc-400">
            <span>{isPlaying ? "1:24" : "0:12"}</span>
            <span>{track.duration}</span>
          </div>
        </div>

        {/* Playback Mini Controls */}
        <div className="flex justify-between items-center px-1">
          <button className="text-zinc-400 hover:text-zinc-700 active:scale-95 transition-transform">
            <Shuffle className="w-3.5 h-3.5" />
          </button>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={onPrev}
              className="text-zinc-500 hover:text-zinc-900 active:scale-90 transition-transform cursor-pointer"
            >
              <SkipBack className="w-4 h-4" />
            </button>

            <button 
              onClick={onTogglePlay}
              className="w-8 h-8 rounded-full bg-zinc-900 text-white flex items-center justify-center shadow-md shadow-zinc-200 hover:bg-emerald-600 hover:shadow-emerald-100 active:scale-90 transition-all cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
              )}
            </button>

            <button 
              onClick={onNext}
              className="text-zinc-500 hover:text-zinc-900 active:scale-90 transition-transform cursor-pointer"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

          <button className="text-zinc-400 hover:text-zinc-700 active:scale-95 transition-transform">
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
