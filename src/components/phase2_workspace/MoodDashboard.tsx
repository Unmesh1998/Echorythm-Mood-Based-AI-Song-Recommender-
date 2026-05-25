import React, { useState } from "react";
import { 
  Sparkles, 
  ArrowRight, 
  Search, 
  Lock, 
  User, 
  Sliders, 
  Activity, 
  Flame, 
  Volume2, 
  ChevronDown, 
  Sun, 
  Moon,
  Volume1
} from "lucide-react";
import { SearchParams } from "../../types";

interface MoodDashboardProps {
  searchParams: SearchParams;
  setSearchParams: React.Dispatch<React.SetStateAction<SearchParams>>;
  onGenerate: () => void;
  loading: boolean;
  userEmail: string;
}

export default function MoodDashboard({
  searchParams,
  setSearchParams,
  onGenerate,
  loading,
  userEmail
}: MoodDashboardProps) {
  
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Preset Vibe Tags directly from reference
  const tagsList = [
    { label: "Chill", icon: "☁️" },
    { label: "Rainy", icon: "💧" },
    { label: "Late Night", icon: "🌙" },
    { label: "Focus", icon: "⚙️" },
    { label: "Romantic", icon: "❤️" },
    { label: "Happy", icon: "☀️" },
    { label: "Melancholic", icon: "🌧️" },
    { label: "Energetic", icon: "⚡" },
    { label: "Nostalgic", icon: "⭐" },
    { label: "Workout", icon: "🏋️" },
    { label: "Road Trip", icon: "🚗" },
    { label: "Party", icon: "🎉" }
  ];

  // Language list
  const languagesList = ["English", "Hindi", "Korean", "Japanese", "Punjabi", "Instrumental"];

  const handleTagClick = (tagLabel: string) => {
    setSearchParams(prev => ({
      ...prev,
      tag: tagLabel,
      // Autofill or enhance prompt based on tag selected
      prompt: prev.prompt || `songs for a ${tagLabel.toLowerCase()} mood`
    }));
  };

  const handleSliderChange = (key: keyof SearchParams, value: number) => {
    setSearchParams(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="flex-1 overflow-y-auto px-10 py-6 custom-scrollbar relative flex flex-col justify-between" id="dashboard-container">
      {/* Top Floating Utility Bar */}
      <header className="flex justify-between items-center mb-8" id="dashboard-header">
        <div>
          {/* Empty left gap or breadcrumbs */}
        </div>
        
        {/* Profile & Dark Mood toggles exactly like reference */}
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

      {/* Main Form Fields */}
      <div className="max-w-[850px] mx-auto w-full space-y-9" id="dashboard-form-hub">
        
        {/* Main Hero texts */}
        <div className="space-y-2" id="hero-titles">
          <h2 className="text-4xl lg:text-5xl font-extrabold font-display tracking-tight text-[#121316]">
            What’s your <span className="text-emerald-500 font-extrabold relative inline-block">mood<span className="absolute bottom-1.5 left-0 w-full h-1 bg-emerald-100 -z-10 rounded-full" /></span> today?
          </h2>
          <p className="text-zinc-500 font-medium text-sm lg:text-base">
            Describe your vibe, and let Echorythm find the perfect songs for you.
          </p>
        </div>

        {/* AI Main Input Bar - Prominent with Glow styling */}
        <div className="relative group shadow-sm rounded-2xl border border-zinc-200 focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-500 transition-all duration-300 bg-white" id="main-search-bar">
          <div className="absolute left-5 top-1/2 -translate-y-1/2 flex items-center gap-1 text-zinc-400">
            <Sparkles className="w-5 h-5 text-emerald-500 animate-pulse" />
          </div>
          
          <input
            type="text"
            value={searchParams.prompt}
            onChange={(e) => setSearchParams(prev => ({ ...prev, prompt: e.target.value }))}
            placeholder="e.g. songs for rainy late-night drives"
            className="w-full pl-13 pr-16 py-5 rounded-2xl text-base text-zinc-950 focus:outline-none placeholder:text-zinc-400 font-medium tracking-tight bg-transparent"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !loading) onGenerate();
            }}
          />

          <button
            onClick={onGenerate}
            disabled={loading}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-emerald-500 text-white flex items-center justify-center hover:bg-emerald-600 transition-all active:scale-95 shadow-md shadow-emerald-100/80 cursor-pointer disabled:opacity-50"
          >
            <ArrowRight className="w-5 h-5 font-bold" />
          </button>
        </div>

        {/* Mood Tags grid & selectors */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="mood-tags-and-language">
          
          {/* Mood Preset Grid (Left side) */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 font-sans">
              Mood / Vibe Tags
            </h3>
            <div className="grid grid-cols-3 gap-2.5">
              {tagsList.map((tag) => {
                const isSelected = searchParams.tag === tag.label;
                return (
                  <button
                    key={tag.label}
                    onClick={() => handleTagClick(tag.label)}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-left border text-xs font-semibold cursor-pointer transition-all duration-200 hover:scale-[1.02] ${
                      isSelected 
                        ? "bg-emerald-50 border-emerald-500 text-emerald-950 shadow-sm shadow-emerald-50" 
                        : "bg-white border-zinc-200 text-zinc-700 hover:text-zinc-950 hover:bg-zinc-50 hover:border-zinc-300"
                    }`}
                  >
                    <span className="text-base">{tag.icon}</span>
                    <span className="truncate">{tag.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Preferred Language selector */}
          <div className="space-y-3 flex flex-col justify-start">
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 font-sans">
              Preferred Language
            </h3>
            
            <div className="rounded-2xl border border-zinc-200 bg-white p-4 space-y-3.5 flex-1 flex flex-col justify-between" id="language-capsule-card">
              <p className="text-[11px] text-zinc-400 font-medium">
                Choose your preferred language for recommendations.
              </p>

              <div className="relative">
                <button
                  onClick={() => setShowLangDropdown(!showLangDropdown)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50/50 hover:bg-zinc-50 hover:border-zinc-300 font-semibold text-xs text-zinc-700 tracking-tight transition-all duration-200"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{searchParams.language}</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-zinc-400 transition-transform ${showLangDropdown ? "rotate-180" : ""}`} />
                </button>

                {showLangDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-1.5 rounded-xl border border-zinc-200 bg-white shadow-lg overflow-hidden py-1 z-30 animate-in fade-in slide-in-from-top-1.5 duration-200">
                    {languagesList.map((lang) => (
                      <button
                        key={lang}
                        onClick={() => {
                          setSearchParams(prev => ({ ...prev, language: lang }));
                          setShowLangDropdown(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-xs font-semibold transition-colors duration-150 ${
                          searchParams.language === lang 
                            ? "bg-emerald-50 text-emerald-700 font-bold" 
                            : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950"
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mood Refinement Sliders Card */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 lg:p-6 space-y-5 shadow-sm" id="sliders-card">
          <div className="space-y-1">
            <h3 className="text-xs font-bold text-zinc-800 flex items-center gap-1.5">
              Refine Your Mood <span className="text-zinc-400 font-normal text-[11px]">(Optional)</span>
            </h3>
            <p className="text-[10px] text-zinc-400 font-medium">
              Adjust the sliders to fine-tune your recommendations.
            </p>
          </div>

          {/* Slider parameters - Grid row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Slider 1: Energy */}
            <div className="space-y-3.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-zinc-700 flex items-center gap-1.5">
                  ⚡ Energy
                </span>
                <span className="font-mono text-[11px] font-bold text-zinc-900 bg-zinc-100 px-1.5 py-0.5 rounded">
                  {searchParams.energy}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={searchParams.energy}
                onChange={(e) => handleSliderChange("energy", parseInt(e.target.value))}
                className="w-full h-1 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[10px] font-medium text-zinc-400">
                <span>Calm</span>
                <span>High Energy</span>
              </div>
            </div>

            {/* Slider 2: Tempo */}
            <div className="space-y-3.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-zinc-700 flex items-center gap-1.5">
                  🥁 Tempo
                </span>
                <span className="font-mono text-[11px] font-bold text-zinc-900 bg-zinc-100 px-1.5 py-0.5 rounded">
                  {searchParams.tempo}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={searchParams.tempo}
                onChange={(e) => handleSliderChange("tempo", parseInt(e.target.value))}
                className="w-full h-1 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[10px] font-medium text-zinc-400">
                <span>Slow</span>
                <span>Fast</span>
              </div>
            </div>

            {/* Slider 3: Emotional Intensity */}
            <div className="space-y-3.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-zinc-700 flex items-center gap-1.5">
                  ❤️ Intensity
                </span>
                <span className="font-mono text-[11px] font-bold text-zinc-900 bg-zinc-100 px-1.5 py-0.5 rounded">
                  {searchParams.intensity}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={searchParams.intensity}
                onChange={(e) => handleSliderChange("intensity", parseInt(e.target.value))}
                className="w-full h-1 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[10px] font-medium text-zinc-400">
                <span>Light</span>
                <span>Intense</span>
              </div>
            </div>

            {/* Slider 4: Acousticness */}
            <div className="space-y-3.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-zinc-700 flex items-center gap-1.5">
                  🎻 Acousticness
                </span>
                <span className="font-mono text-[11px] font-bold text-zinc-900 bg-zinc-100 px-1.5 py-0.5 rounded">
                  {searchParams.acousticness}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={searchParams.acousticness}
                onChange={(e) => handleSliderChange("acousticness", parseInt(e.target.value))}
                className="w-full h-1 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[10px] font-medium text-zinc-400">
                <span>Electronic</span>
                <span>Acoustic</span>
              </div>
            </div>
          </div>
        </div>

        {/* Large Centered Main Generate Action CTA */}
        <div className="flex flex-col items-center gap-3 py-4" id="generate-trigger-base">
          <button
            onClick={onGenerate}
            disabled={loading}
            className="px-8 py-4 bg-[#121316] text-white rounded-xl font-bold text-xs tracking-wider uppercase flex items-center gap-2.5 transition-all duration-300 hover:bg-zinc-800 disabled:opacity-40 select-none group relative overflow-hidden ring-4 ring-emerald-500/10 active:scale-95 cursor-pointer shadow-lg hover:shadow-emerald-500/15"
          >
            <Sparkles className="w-4.5 h-4.5 text-emerald-400 animate-pulse" />
            <span>{loading ? "Aligning Synapses..." : "Generate Recommendations"}</span>
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-transparent to-emerald-500/10 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </button>
          
          <p className="text-[10px] text-zinc-400 font-semibold tracking-wide uppercase flex items-center gap-2">
            <span className="text-emerald-500">•||•</span>
            Echorythm AI will curate the perfect playlist for your vibe.
            <span className="text-emerald-500">•||•</span>
          </p>
        </div>

      </div>

      <footer className="text-center mt-6 text-[10px] text-zinc-400 font-mono tracking-wide" id="dashboard-footer-meta">
        ECHORYTHM NEURAL SYNAPSE // VERSION 3.3.70B // REAL-TIME DECENTRALIZED COMPILATION
      </footer>
    </div>
  );
}
