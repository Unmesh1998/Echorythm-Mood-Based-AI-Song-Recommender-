/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import LeftSidebar from "./components/phase1_foundations/LeftSidebar";
import MoodDashboard from "./components/phase2_workspace/MoodDashboard";
import PlaylistPage from "./components/phase4_analytics/PlaylistPage";
import BottomPlayer from "./components/phase4_analytics/BottomPlayer";
import AILoadingScreen from "./components/phase3_engine/AILoadingScreen";
import OtherViews from "./components/phase4_analytics/OtherViews";
import { PlaylistRecommendation, Song, SearchParams } from "./types";

// User metadata fallback from environment
const USER_EMAIL = "unmeshkamble7@gmail.com";

export default function App() {
  // Navigation views: "home", "discover", "library", "history", "playlists", "favorites", "playlist-detail"
  const [view, setView] = useState<string>("home");
  
  // Slide parameter configuration matching Reference 1 exactly in percentages
  const [searchParams, setSearchParams] = useState<SearchParams>({
    prompt: "",
    tag: "Chill",
    language: "English",
    energy: 65,
    tempo: 45,
    intensity: 70,
    acousticness: 35
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [recommendation, setRecommendation] = useState<PlaylistRecommendation | null>(null);
  const [activeSong, setActiveSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Persistence States
  const [favorites, setFavorites] = useState<string[]>([]);
  const [historyList, setHistoryList] = useState<PlaylistRecommendation[]>([]);
  const [savedPlaylists, setSavedPlaylists] = useState<PlaylistRecommendation[]>([]);

  // Local storage synchronization
  useEffect(() => {
    // Load persisted lists on mount
    try {
      const storedFavs = localStorage.getItem("echorythm_favs");
      if (storedFavs) setFavorites(JSON.parse(storedFavs));

      const storedHistory = localStorage.getItem("echorythm_history");
      if (storedHistory) setHistoryList(JSON.parse(storedHistory));

      const storedSaved = localStorage.getItem("echorythm_saved");
      if (storedSaved) setSavedPlaylists(JSON.parse(storedSaved));
    } catch (err) {
      console.warn("Failed to read from localStorage:", err);
    }
  }, []);

  // Save utility triggers
  const saveToLocalStorage = (key: string, data: any) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (err) {
      console.warn(`Failed to write to localStorage for ${key}:`, err);
    }
  };

  const handleToggleFavorite = (title: string) => {
    setFavorites(prev => {
      const updated = prev.includes(title) 
        ? prev.filter(t => t !== title) 
        : [...prev, title];
      saveToLocalStorage("echorythm_favs", updated);
      return updated;
    });
  };

  const handleSavePlaylist = (rec: PlaylistRecommendation) => {
    setSavedPlaylists(prev => {
      // Avoid double entries
      const exists = prev.some(p => p.playlistTitle === rec.playlistTitle);
      const updated = exists 
        ? prev.filter(p => p.playlistTitle !== rec.playlistTitle)
        : [rec, ...prev];
      saveToLocalStorage("echorythm_saved", updated);
      return updated;
    });
  };

  // Main Generator Call
  const handleGenerateRecommendations = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(searchParams)
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const data: PlaylistRecommendation = await response.json();
      
      setRecommendation(data);
      setView("playlist-detail");
      
      // Auto-set the first song as active & play it
      if (data.songs && data.songs.length > 0) {
        setActiveSong(data.songs[0]);
        setIsPlaying(true);
      }

      // Add to session history
      setHistoryList(prev => {
        // Prevent duplicate playlists by title
        const filtered = prev.filter(p => p.playlistTitle !== data.playlistTitle);
        const updated = [data, ...filtered].slice(0, 50); // cap history size
        saveToLocalStorage("echorythm_history", updated);
        return updated;
      });

    } catch (error) {
      console.error("Failed to generate recommendations:", error);
    } finally {
      // Delay loading screen end so user gets maximum somatic experience of AI calculations!
      setTimeout(() => {
        setLoading(false);
      }, 500);
    }
  };

  const handleNavigateView = (viewId: string) => {
    if (viewId === "home") {
      // Revert to dashboard screen
      setView("home");
    } else {
      setView(viewId);
    }
  };

  // Skip tracks forward
  const handleNextTrack = () => {
    if (!recommendation || !recommendation.songs || recommendation.songs.length === 0) return;
    const songIndex = recommendation.songs.findIndex(s => s.title === activeSong?.title);
    if (songIndex !== -1 && songIndex < recommendation.songs.length - 1) {
      setActiveSong(recommendation.songs[songIndex + 1]);
    } else {
      // Loop back to start
      setActiveSong(recommendation.songs[0]);
    }
    setIsPlaying(true);
  };

  // Skip tracks backward
  const handlePrevTrack = () => {
    if (!recommendation || !recommendation.songs || recommendation.songs.length === 0) return;
    const songIndex = recommendation.songs.findIndex(s => s.title === activeSong?.title);
    if (songIndex > 0) {
      setActiveSong(recommendation.songs[songIndex - 1]);
    } else {
      // Loop to end
      setActiveSong(recommendation.songs[recommendation.songs.length - 1]);
    }
    setIsPlaying(true);
  };

  // Active track playback trigger
  const handleTogglePlay = () => {
    setIsPlaying(prev => !prev);
  };

  const handlePlaySongLine = (song: Song) => {
    setActiveSong(song);
    setIsPlaying(true);
  };

  const handleLoadPresettedPlaylist = (rec: PlaylistRecommendation) => {
    setRecommendation(rec);
    setView("playlist-detail");
    if (rec.songs && rec.songs.length > 0) {
      setActiveSong(rec.songs[0]);
      setIsPlaying(true);
    }
  };

  const clearHistory = () => {
    setHistoryList([]);
    localStorage.removeItem("echorythm_history");
  };

  // Combine track lists to enable Favorites metadata resolution
  const trackListPool = [
    ...(recommendation?.songs || []),
    ...historyList.flatMap(h => h.songs),
    ...savedPlaylists.flatMap(s => s.songs)
  ];

  return (
    <div className="flex h-screen bg-[#fbfcff] overflow-hidden" id="app-viewport">
      
      {/* 1. Left Sidebar Navigation Panel Layout */}
      <LeftSidebar
        activeView={view === "playlist-detail" ? "home" : view}
        onViewChange={handleNavigateView}
        activeSong={activeSong}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        onNext={handleNextTrack}
        onPrev={handlePrevTrack}
        favorites={favorites}
        onToggleFavorite={handleToggleFavorite}
      />

      {/* 2. Main Content & Right-hand Analytics Deck Panels */}
      <main className="flex-1 flex flex-col justify-between overflow-hidden relative" id="main-frame">
        
        {loading ? (
          // Immersive transitional neural loading visualizer screen
          <AILoadingScreen prompt={searchParams.prompt} tag={searchParams.tag} />
        ) : (
          <div className="flex-1 overflow-hidden flex flex-col" id="content-fluid-mesh">
            {view === "home" && (
              <MoodDashboard
                searchParams={searchParams}
                setSearchParams={setSearchParams}
                onGenerate={handleGenerateRecommendations}
                loading={loading}
                userEmail={USER_EMAIL}
              />
            )}
            
            {view === "playlist-detail" && recommendation && (
              <PlaylistPage
                recommendation={recommendation}
                onBackToHome={() => setView("home")}
                onRegenerate={handleGenerateRecommendations}
                activeSong={activeSong}
                isPlaying={isPlaying}
                onPlaySong={handlePlaySongLine}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                userEmail={USER_EMAIL}
              />
            )}

            {/* Render Other Sidebar Tabs: Discover, Favorites, library */}
            {view !== "home" && view !== "playlist-detail" && (
              <OtherViews
                viewId={view}
                historyList={historyList}
                savedPlaylists={savedPlaylists}
                favorites={favorites}
                trackList={trackListPool}
                onLoadPlaylist={handleLoadPresettedPlaylist}
                onClearHistory={clearHistory}
                onPlaySong={handlePlaySongLine}
                onToggleFavorite={handleToggleFavorite}
                onBackToHome={() => setView("home")}
              />
            )}
          </div>
        )}

        {/* 3. Sticky bottom-aligned premium audio playback bar */}
        <BottomPlayer
          activeSong={activeSong}
          isPlaying={isPlaying}
          onTogglePlay={handleTogglePlay}
          onNext={handleNextTrack}
          onPrev={handlePrevTrack}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
        />
      </main>

    </div>
  );
}
