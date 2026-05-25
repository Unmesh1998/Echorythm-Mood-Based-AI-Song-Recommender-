import React, { useState } from "react";
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Shuffle, 
  RotateCw, 
  Volume2, 
  Volume1, 
  VolumeX, 
  Heart, 
  ListMusic, 
  Maximize2 
} from "lucide-react";
import { Song } from "../../types";

interface BottomPlayerProps {
  activeSong: Song | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  favorites: string[];
  onToggleFavorite: (title: string) => void;
}

export default function BottomPlayer({
  activeSong,
  isPlaying,
  onTogglePlay,
  onNext,
  onPrev,
  favorites,
  onToggleFavorite
}: BottomPlayerProps) {
  
  const [volume, setVolume] = useState(70);
  const [isMuted, setIsMuted] = useState(false);

  // Default song if none active
  const track = activeSong || {
    title: "Tokyo Rain",
    artist: "Yume",
    album: "Neon Silence",
    genre: "Ambient Synthwave",
    duration: "4:12"
  };

  const isFav = favorites.includes(track.title);

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  // Helper for generating dynamic ambient album art backgrounds based on titles
  const getAmbientArt = (title: string) => {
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

  // Generate a premium wave shape that flows symmetrically matching the reference image
  const renderWaveform = () => {
    const barsCount = 68;
    return (
      <div className="flex items-center gap-[2.5px] h-9 w-full opacity-85 select-none" id="waveform-interactive">
        {Array.from({ length: barsCount }).map((_, i) => {
          // Generate an elegant acoustic wave curve matching natural resonance frequencies
          const heightFactor = Math.abs(Math.sin(i * 0.15) * 0.7) + Math.abs(Math.cos(i * 0.08) * 0.3);
          const heightPercent = Math.max(12, Math.round(heightFactor * 90));
          
          // Color active parts based on timing simulation (say, we are 1/3 of the way into the track)
          const isActive = i < barsCount * 0.42;
          
          return (
            <div
              key={i}
              className={`w-[2.5px] rounded-full transition-all duration-300 ${
                isActive 
                  ? "bg-emerald-500 hover:bg-emerald-400 group-hover:scale-y-115" 
                  : "bg-zinc-200 hover:bg-zinc-300"
              }`}
              style={{ 
                height: `${heightPercent}%`,
                // Adding nice animation flutter to the active bars during playback
                animation: isPlaying && isActive ? `pulseWave 1.4s ease-in-out ${(i % 5) * 0.1}s infinite` : "none"
              }}
            />
          );
        })}
      </div>
    );
  };

  return (
    <div className="h-20 bg-white border-t border-zinc-200 flex items-center justify-between px-6 select-none shrink-0 z-20 shadow-lg relative" id="bottom-player-bar">
      
      {/* 1. Left Section - Current active track info exactly like Spotify and reference image 2 */}
      <div className="flex items-center gap-3.5 w-[220px]" id="bottom-player-left">
        <div className={`w-11 h-11 rounded-lg bg-gradient-to-br ${getAmbientArt(track.title)} relative overflow-hidden shadow-inner flex items-center justify-center shrink-0`}>
          <div className="absolute inset-0 bg-black/10 mix-blend-overlay" />
          {isPlaying && (
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
          )}
        </div>
        
        <div className="min-w-0 flex-1 space-y-0.5">
          <div className="flex items-center gap-1.5">
            <h4 className="text-xs font-bold text-zinc-900 truncate tracking-tight">{track.title}</h4>
          </div>
          <p className="text-[10px] text-zinc-400 font-medium truncate">{track.artist}</p>
        </div>

        <button 
          onClick={() => onToggleFavorite(track.title)}
          className="text-zinc-300 hover:text-emerald-500 active:scale-90 transition-transform cursor-pointer shrink-0"
        >
          <Heart className={`w-4 h-4 ${isFav ? "fill-emerald-500 text-emerald-500" : ""}`} />
        </button>
      </div>

      {/* 2. Center Section - Waveform seekbar & Playback triggers */}
      <div className="flex-1 max-w-[550px] flex items-center gap-4 px-4" id="bottom-player-center">
        {/* Timing simulation values */}
        <span className="text-[10px] font-mono text-zinc-400 w-8 text-right font-medium">1:48</span>
        
        {/* Dynamic interactive Waveform Seek bar */}
        <div className="flex-1 relative flex items-center group">
          {renderWaveform()}
          <span className="absolute bottom-[-14px] left-[42%] text-[9px] font-bold text-emerald-600 uppercase tracking-widest bg-white px-2 scale-0 group-hover:scale-100 transition-transform duration-150 rounded shadow-sm border border-emerald-100 font-mono">
            SEEK
          </span>
        </div>

        <span className="text-[10px] font-mono text-zinc-400 w-8 text-left font-medium">{track.duration}</span>
      </div>

      {/* 3. Right Section - Playback controls & Volume sliders */}
      <div className="flex items-center gap-5 w-[260px] justify-end" id="bottom-player-right">
        
        {/* Playback action capsule deck */}
        <div className="flex items-center gap-3.5 border-r border-zinc-100 pr-4">
          <button className="text-zinc-400 hover:text-zinc-800 active:scale-95 transition-transform cursor-pointer">
            <Shuffle className="w-3.5 h-3.5" />
          </button>
          
          <button 
            onClick={onPrev}
            className="text-zinc-500 hover:text-zinc-950 active:scale-90 transition-transform cursor-pointer"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button 
            onClick={onTogglePlay}
            className="w-9 h-9 rounded-full bg-zinc-900 text-white flex items-center justify-center shadow-md shadow-zinc-200/50 hover:bg-emerald-500 active:scale-90 transition-all cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4 fill-white ml-0.5" />
            )}
          </button>

          <button 
            onClick={onNext}
            className="text-zinc-500 hover:text-zinc-950 active:scale-90 transition-transform cursor-pointer"
          >
            <SkipForward className="w-4 h-4" />
          </button>

          <button className="text-zinc-400 hover:text-zinc-800 active:scale-95 transition-transform cursor-pointer">
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Volume & Utility Deck */}
        <div className="flex items-center gap-2.5">
          <button 
            onClick={toggleMute}
            className="text-zinc-400 hover:text-zinc-800 transition-colors cursor-pointer"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4 text-emerald-600" />
            ) : volume < 50 ? (
              <Volume1 className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>
          
          <input
            type="range"
            min="0"
            max="100"
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseInt(e.target.value));
              if (isMuted) setIsMuted(false);
            }}
            className="w-16 h-1 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-emerald-500 hover:accent-emerald-600 transition-colors"
          />

          <button className="text-zinc-400 hover:text-zinc-700 p-1 cursor-pointer">
            <ListMusic className="w-4 h-4" />
          </button>

          <button className="text-zinc-400 hover:text-zinc-700 p-1 cursor-pointer">
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
