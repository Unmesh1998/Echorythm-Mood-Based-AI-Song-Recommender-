export interface Song {
  title: string;
  artist: string;
  album: string;
  genre: string;
  duration: string;
}

export interface Analytics {
  intensity: number;
  confidence: number;
  vibeTags: string[];
  spectrum: {
    energetic: number;
    happy: number;
    calm: number;
    melancholic: number;
    romantic: number;
  };
  breakdown: {
    melancholic: number;
    calm: number;
    nostalgic: number;
    cinematic: number;
    introspective: number;
  };
}

export interface PlaylistRecommendation {
  playlistTitle: string;
  vibeDescription: string;
  matchPercentage: number;
  primaryEmotion: string;
  emotionIntensity: number;
  vibeTags: string[];
  songs: Song[];
  analytics: Analytics;
}

export interface SearchParams {
  prompt: string;
  tag: string;
  language: string;
  energy: number;
  tempo: number;
  intensity: number;
  acousticness: number;
}
