import React, { useState } from "react";
import { 
  ArrowLeft, 
  Sparkles, 
  Play, 
  Pause, 
  Share2, 
  Bookmark, 
  RefreshCcw, 
  Heart, 
  MoreHorizontal, 
  Clock, 
  Volume2, 
  Sun, 
  Moon,
  ChevronDown,
  CloudRain,
  Activity,
  User,
  Zap,
  Check
} from "lucide-react";
import { PlaylistRecommendation, Song } from "../../types";
import RadarChart from "./RadarChart";

interface PlaylistPageProps {
  recommendation: PlaylistRecommendation;
  onBackToHome: () => void;
  onRegenerate: () => void;
  activeSong: Song | null;
  isPlaying: boolean;
  onPlaySong: (song: Song) => void;
  favorites: string[];
  onToggleFavorite: (title: string) => void;
  userEmail: string;
}

export default function PlaylistPage({
  recommendation,
  onBackToHome,
  onRegenerate,
  activeSong,
  isPlaying,
  onPlaySong,
  favorites,
  onToggleFavorite,
  userEmail
}: PlaylistPageProps) {
  
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const songs = recommendation.songs || [];
  const analytics = recommendation.analytics || {
    intensity: 70,
    confidence: 98,
    vibeTags: ["Late Night", "Calm", "Nostalgic"],
    spectrum: { energetic: 30, happy: 15, calm: 80, melancholic: 90, romantic: 40 },
    breakdown: { melancholic: 70, calm: 65, nostalgic: 50, cinematic: 60, introspective: 80 }
  };

  const handleShare = () => {
    setCopiedLink(true);
    navigator.clipboard.writeText(window.location.href);
    setTimeout(() => setCopiedLink(false), 2000);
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

  // Icon for primary emotion
  const getEmotionIcon = (emotion: string) => {
    const raw = emotion.toLowerCase();
    if (raw.includes("rain") || raw.includes("melan")) {
      return <CloudRain className="w-5 h-5 text-zinc-400" />;
    }
    return <Activity className="w-5 h-5 text-emerald-500 animate-pulse" />;
  };

  return (
    <div className="flex-1 overflow-y-auto px-8 py-6 custom-scrollbar relative flex flex-col justify-between" id="playlist-page-surface">
      
      {/* Top Navigation & Profile Bar exactly like the reference */}
      <header className="flex justify-between items-center mb-6" id="playlist-header">
        <button 
          onClick={onBackToHome}
          className="flex items-center gap-2 text-xs font-semibold text-zinc-500 hover:text-zinc-900 transition-colors duration-150 group cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
          <span>Back to Home</span>
        </button>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5 bg-zinc-100/80 p-1.5 rounded-full border border-zinc-200">
            <button 
              onClick={() => setIsDarkMode(false)}
              className={`p-1.5 rounded-full transition-all cursor-pointer ${!isDarkMode ? "bg-white text-zinc-800 shadow-sm" : "text-zinc-400"}`}
            >
              <Sun className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setIsDarkMode(true)}
              className={`p-1.5 rounded-full transition-all cursor-pointer ${isDarkMode ? "bg-zinc-800 text-yellow-300 shadow-sm" : "text-zinc-400"}`}
            >
              <Moon className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 bg-zinc-100/80 hover:bg-zinc-100 px-3.5 py-1.5 rounded-full border border-zinc-200 cursor-pointer transition-colors duration-150 group">
            <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs">
              U
            </div>
            <span className="text-xs font-semibold text-zinc-700 max-w-[120px] truncate group-hover:text-zinc-950">
              {userEmail ? userEmail.split("@")[0] : "User"}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
          </div>
        </div>
      </header>

      {/* Main Grid Structure layout matching Reference image 2 */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start" id="playlist-bento-grid">
        
        {/* Left column (Playlist summary & table) - spans 8 columns by default */}
        <div className="xl:col-span-8 space-y-6">
          
          {/* Top Playlist Hero Section (Visually Identical to reference) */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 lg:p-6 flex flex-col sm:flex-row gap-6 relative overflow-hidden shadow-sm" id="playlist-hero-shield">
            {/* Background lighting flare */}
            <div className="absolute right-0 top-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

            {/* Fictional Cover Art Card */}
            <div className={`w-full sm:w-44 aspect-square rounded-2xl bg-gradient-to-br ${getAmbientArt(recommendation.playlistTitle)} shrink-0 relative flex flex-col justify-end p-4 shadow-md`}>
              <div className="absolute inset-0 bg-black/10 mix-blend-overlay" />
              {/* Disc texture layer */}
              <div className="absolute inset-2 border border-white/10 rounded-full opacity-30" style={{ animation: "spin 10s linear infinite" }} />
              
              <div className="z-10 flex items-center gap-1.5 text-white/90">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-[10px] font-bold font-mono tracking-tight text-white uppercase bg-black/20 px-2 py-0.5 rounded backdrop-blur-sm">
                  AI Dynamic Loop
                </span>
              </div>
            </div>

            {/* Playlist Metadata Descriptions (Poetic details) */}
            <div className="flex-1 flex flex-col justify-between py-1 space-y-4">
              <div className="space-y-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 font-extrabold text-[9px] uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5" />
                    AI Generated
                  </span>
                </div>

                <h1 className="text-2xl lg:text-3xl font-extrabold font-display leading-tight text-zinc-900 tracking-tight flex items-center gap-1.5">
                  {recommendation.playlistTitle}
                  <Sparkles className="w-5 h-5 text-emerald-500 shrink-0" />
                </h1>

                <p className="text-zinc-500 text-xs lg:text-sm leading-relaxed font-normal max-w-[480px]">
                  {recommendation.vibeDescription}
                </p>
              </div>

              {/* Vibe presetted tags */}
              <div className="flex flex-wrap items-center gap-1.5">
                {recommendation.vibeTags.map((tag) => (
                  <span 
                    key={tag}
                    className="px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-600 font-bold text-[10px]"
                  >
                    {tag}
                  </span>
                ))}
                <button className="w-5 h-5 rounded-full border border-zinc-200 hover:border-zinc-400 text-zinc-400 hover:text-zinc-600 flex items-center justify-center text-xs font-bold cursor-pointer hover:scale-105 transition-transform">
                  +
                </button>
              </div>

              {/* Duration statistics details */}
              <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-[11px] text-zinc-400 font-semibold tracking-wide">
                <span className="flex items-center gap-1 text-zinc-500 font-bold">
                  🎵 {songs.length} songs
                </span>
                <span className="flex items-center gap-1">
                  ⏱️ 38 min 42 sec
                </span>
                <span className="flex items-center gap-1 text-emerald-600">
                  ⚡ Generated by Echorythm AI
                </span>
              </div>
            </div>

            {/* Floating Match Percentage Radial Circle on top right */}
            <div className="absolute top-5 right-5 w-24 h-24 rounded-full border border-zinc-100 bg-zinc-50/50 p-1 flex items-center justify-center self-center" id="concentric-match-gauge">
              <div className="relative w-full h-full rounded-full border border-emerald-500/10 flex flex-col items-center justify-center py-2 bg-white shadow-inner">
                {/* SVG track stroke */}
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle 
                    cx="44" 
                    cy="44" 
                    r="34" 
                    stroke="#f1f5f9" 
                    strokeWidth="3.5" 
                    fill="none" 
                  />
                  <circle 
                    cx="44" 
                    cy="44" 
                    r="34" 
                    stroke="#10b981" 
                    strokeWidth="3.5" 
                    strokeDasharray={2 * Math.PI * 34}
                    strokeDashoffset={2 * Math.PI * 34 * (1 - recommendation.matchPercentage / 100)}
                    fill="none" 
                    strokeLinecap="round"
                    className="transition-all duration-1000"
                  />
                </svg>

                <div className="text-center z-10 select-none">
                  <span className="text-[10px] uppercase text-zinc-400 font-mono tracking-wide block leading-none">AI Match</span>
                  <span className="text-lg font-black text-zinc-950 block leading-tight pt-0.5">{recommendation.matchPercentage}%</span>
                  <span className="text-[8px] text-emerald-600 font-sans tracking-wide block leading-none">Perfect Match</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action pills & details */}
          <div className="flex flex-wrap items-center justify-between gap-4" id="action-deck-row">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Play All green pill */}
              <button 
                onClick={() => songs.length > 0 && onPlaySong(songs[0])}
                className="px-5 py-2.5 rounded-full bg-emerald-500 text-white font-bold text-xs tracking-wider uppercase flex items-center gap-1.5 shadow-md shadow-emerald-100 hover:bg-emerald-600 active:scale-95 cursor-pointer select-none transition-all duration-150"
              >
                <Play className="w-[13px] h-[13px] fill-white" />
                <span>Play All</span>
              </button>

              {/* Shuffle button */}
              <button className="px-4 py-2.5 rounded-full border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-700 font-bold text-xs flex items-center gap-1.5 active:scale-95 transition-all cursor-pointer">
                Shuffle
              </button>

              {/* Save Playlist toggle button */}
              <button 
                onClick={() => setIsSaved(!isSaved)}
                className={`px-4 py-2.5 rounded-full border text-xs font-bold flex items-center gap-1.5 active:scale-95 transition-all cursor-pointer ${
                  isSaved 
                    ? "bg-emerald-50 border-emerald-500 text-emerald-800" 
                    : "border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-700"
                }`}
              >
                {isSaved ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Bookmark className="w-3.5 h-3.5 text-zinc-400" />}
                <span>{isSaved ? "Saved" : "Save Playlist"}</span>
              </button>

              {/* Share button */}
              <button 
                onClick={handleShare}
                className="px-4 py-2.5 rounded-full border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-700 font-bold text-xs flex items-center gap-1.5 active:scale-95 transition-all cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 text-zinc-400" />
                <span>{copiedLink ? "Link Copied!" : "Share"}</span>
              </button>

              {/* Regenerate AI flow button */}
              <button 
                onClick={onRegenerate}
                className="px-4 py-2.5 rounded-full border border-emerald-200/50 bg-emerald-50/40 hover:bg-emerald-50 text-emerald-700 font-bold text-xs flex items-center gap-1.5 active:scale-95 transition-all cursor-pointer"
              >
                <RefreshCcw className="w-3.5 h-3.5 text-emerald-600" />
                <span>Regenerate</span>
              </button>
            </div>

            <div>
              <button className="p-2 border border-zinc-200 rounded-full hover:bg-zinc-50 cursor-pointer active:scale-95 transition-all text-zinc-400 hover:text-zinc-600">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Clean minimal Playlist table */}
          <div className="rounded-2xl border border-zinc-200/80 bg-white overflow-hidden shadow-sm" id="playlist-interactive-deck">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs text-zinc-500">
                <thead className="bg-[#fbfcff] border-b border-zinc-200/80 font-bold text-zinc-400 uppercase tracking-widest text-[9px]">
                  <tr>
                    <th className="py-3.5 pl-6 w-12 text-center">#</th>
                    <th className="py-3.5 px-4">Title</th>
                    <th className="py-3.5 px-4">Artist</th>
                    <th className="py-3.5 px-4 h-full">Album</th>
                    <th className="py-3.5 px-4">Genre</th>
                    <th className="py-3.5 pr-6 w-16 text-center">
                      <Clock className="w-3.5 h-3.5 mx-auto" />
                    </th>
                    <th className="py-3.5 w-12"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 font-medium">
                  {songs.map((song, idx) => {
                    const isCurrent = activeSong?.title === song.title;
                    const isFav = favorites.includes(song.title);
                    
                    return (
                      <tr 
                        key={song.title} 
                        onClick={() => onPlaySong(song)}
                        className={`group hover:bg-emerald-50/20 active:bg-emerald-50/40 cursor-pointer select-none transition-all duration-150 ${
                          isCurrent ? "bg-emerald-50/40 text-emerald-950 font-semibold" : ""
                        }`}
                        id={`song-row-${idx}`}
                      >
                        {/* Number Index vs Play Icon */}
                        <td className="py-3 pl-6 text-center text-zinc-400 font-mono text-[11px] font-semibold w-12">
                          {isCurrent ? (
                            <div className="flex items-center justify-center">
                              {isPlaying ? (
                                <div className="flex gap-[2px] items-end h-3 w-3">
                                  <div className="w-[2px] bg-emerald-500 rounded-full h-full" style={{ animation: "pulseWave 1.5s ease-in-out infinite" }} />
                                  <div className="w-[2px] bg-emerald-500 rounded-full h-2/3" style={{ animation: "pulseWave 1.2s ease-in-out 0.2s infinite" }} />
                                  <div className="w-[2px] bg-emerald-500 rounded-full h-full" style={{ animation: "pulseWave 1s ease-in-out 0.4s infinite" }} />
                                </div>
                              ) : (
                                <Play className="w-3 h-3 fill-emerald-600 text-emerald-600" />
                              )}
                            </div>
                          ) : (
                            <span className="group-hover:hidden">{idx + 1}</span>
                          )}
                          {!isCurrent && (
                            <Play className="w-3 h-3 fill-zinc-600 text-zinc-600 hidden group-hover:inline-block mx-auto" />
                          )}
                        </td>

                        {/* Title with Mini Art gradient placeholder */}
                        <td className="py-3 px-4 font-bold text-zinc-900">
                          <div className="flex items-center gap-3">
                            <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${getAmbientArt(song.title)} shrink-0 shadow-sm flex items-center justify-center`}>
                              {isCurrent && isPlaying && (
                                <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
                              )}
                            </div>
                            <div className="truncate max-w-[180px]">
                              <span className={`block truncate ${isCurrent ? "text-emerald-700" : "text-zinc-900"}`}>
                                {song.title}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Artist */}
                        <td className="py-3 px-4 text-zinc-700 font-semibold truncate max-w-[110px]">
                          {song.artist}
                        </td>

                        {/* Album */}
                        <td className="py-3 px-4 text-zinc-400 truncate max-w-[110px]">
                          {song.album}
                        </td>

                        {/* Genre */}
                        <td className="py-3 px-4 truncate max-w-[100px]">
                          <span className="px-2 py-0.5 rounded bg-zinc-100 text-[10px] text-zinc-500 font-bold uppercase tracking-tight">
                            {song.genre}
                          </span>
                        </td>

                        {/* Duration */}
                        <td className="py-3 pr-6 text-center text-zinc-400 font-mono text-[11px] font-semibold w-16">
                          {song.duration}
                        </td>

                        {/* Favorite Trigger Action */}
                        <td className="py-3 w-12" onClick={(e) => e.stopPropagation()}>
                          <button 
                            onClick={() => onToggleFavorite(song.title)}
                            className="p-1 text-zinc-300 hover:text-emerald-500 active:scale-90 transition-transform cursor-pointer"
                          >
                            <Heart className={`w-4 h-4 ${isFav ? "fill-emerald-500 text-emerald-500" : ""}`} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Right column (Mood Analytics & charts) - spans 4 columns */}
        <div className="xl:col-span-4 space-y-6" id="right-dashboard-analytics-track">
          
          {/* Mood Analysis Section */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 space-y-4 shadow-sm" id="right-mood-card">
            <h3 className="text-xs font-bold text-zinc-800 flex items-center gap-1.5 border-b border-zinc-100 pb-2.5">
              <span>📈</span>
              <span>Mood Analysis</span>
            </h3>

            {/* Primary Emotion Details */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                  Primary Emotion
                </span>
                <span className="text-[10px] font-mono text-zinc-400">
                  Ref: Llama-3.3
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-200 flex items-center justify-center">
                  {getEmotionIcon(recommendation.primaryEmotion)}
                </div>
                <div>
                  <h4 className="text-sm font-black text-zinc-950 font-display">
                    {recommendation.primaryEmotion}
                  </h4>
                  <p className="text-[10px] text-zinc-400 font-semibold uppercase tracking-wider">
                    Spectroscopy Match Flag
                  </p>
                </div>
              </div>
            </div>

            {/* Intensity Level Meter */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-semibold text-zinc-600">
                <span>Intensity</span>
                <span className="font-mono text-[11px] font-bold text-zinc-900">{recommendation.emotionIntensity}%</span>
              </div>
              <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emerald-500 rounded-full transition-all duration-700"
                  style={{ width: `${recommendation.emotionIntensity}%` }}
                />
              </div>
            </div>

            {/* Vibe line */}
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block">
                Vibe Breakdown Points
              </span>
              <p className="text-xs font-mono text-zinc-800 bg-zinc-50 p-2.5 rounded-lg border border-zinc-100 font-semibold tracking-tight">
                {analytics.vibeTags.join(" / ")}
              </p>
            </div>

            {/* AI Confidence */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-semibold text-zinc-600">
                <span>AI Confidence Rating</span>
                <span className="font-mono text-[11px] font-bold text-zinc-900">{analytics.confidence}%</span>
              </div>
              <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emerald-500 rounded-full transition-all duration-700"
                  style={{ width: `${analytics.confidence}%` }}
                />
              </div>
            </div>
          </div>

          {/* Emotional Spectrum Card (Includes customized Spider Graph) */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 space-y-4 shadow-sm" id="right-spider-card">
            <h3 className="text-xs font-bold text-[#121316] flex items-center gap-1.5 border-b border-zinc-100 pb-2.5">
              <span>🕸️</span>
              <span>Emotional Spectrum</span>
            </h3>

            {/* Real SVG Radar Chart */}
            <RadarChart data={analytics.spectrum} />
          </div>

          {/* Vibe Breakdown Sliders panel */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 space-y-4 shadow-sm" id="right-spectrum-sliders">
            <h3 className="text-xs font-bold text-zinc-800 flex items-center gap-1.5 border-b border-zinc-100 pb-2.5">
              <span>📊</span>
              <span>Vibe Breakdown</span>
            </h3>

            <div className="space-y-4">
              {Object.entries(analytics.breakdown).map(([emotionKey, levelVal]) => {
                const label = emotionKey.charAt(0).toUpperCase() + emotionKey.slice(1);
                return (
                  <div key={emotionKey} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-semibold text-zinc-600">
                      <span>{label}</span>
                      <span className="font-mono text-[11px] text-zinc-900">{levelVal}%</span>
                    </div>
                    <div className="h-1 w-full bg-zinc-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-emerald-500 rounded-full transition-all duration-700"
                        style={{ width: `${levelVal}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

      <footer className="text-center mt-8 text-[10px] text-zinc-400 font-mono tracking-wide" id="playlist-footer-meta">
        CYBER ACOUSTIC RECONSTRUCTION // ALIGN STATE: PASS // CHANNELS: ACTIVE // ECHORYTHM LABS
      </footer>
    </div>
  );
}
