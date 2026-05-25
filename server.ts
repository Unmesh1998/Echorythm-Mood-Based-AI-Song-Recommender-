import express, { Request, Response } from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

// Standard absolute fallback for the GROQ API key provided in instructions
const GROQ_API_KEY = process.env.GROQ_API_KEY || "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";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API router point
  app.post("/api/recommend", async (req: Request, res: Response) => {
    try {
      const {
        prompt = "",
        tag = "Chill",
        language = "English",
        energy = 50,
        tempo = 50,
        intensity = 50,
        acousticness = 50,
      } = req.body;

      const userDescription = prompt.trim() || `songs for a ${tag.toLowerCase()} mood`;

      console.log(`[Echorythm] Generating recommendations for description: "${userDescription}" with tag: "${tag}" in "${language}"`);

      // We will attempt to call the GROQ Llama 3.3 model as requested
      let recommendations;
      try {
        const systemPrompt = `You are Echorythm AI, a highly emotional, cinematic, and intelligent music recommendation engine.
You generate fictional tracks, artists, and playlists based on a user's emotional state, prompt, tag, preferred language, and mood refiners (Energy, Tempo, Emotional Intensity, Acousticness).

You MUST output ONLY a valid strictly-compliant JSON object. Do not include any introductory or concluding text, markups or wrappers other than JSON.
Your JSON response MUST follow this exact structural schema:
{
  "playlistTitle": "Title of Playlist",
  "vibeDescription": "A poetic description of the emotional journey of this playlist.",
  "matchPercentage": 98,
  "primaryEmotion": "E.g. Melancholic, Calm, Euphoric, Nostalgic, Energetic, Romantic, Focused",
  "emotionIntensity": 75,
  "vibeTags": ["Tag1", "Tag2", "Tag3"],
  "songs": [
    {
      "title": "Song Title",
      "artist": "Artist name",
      "album": "Album name",
      "genre": "Precise genre description",
      "duration": "Duration like 3:45"
    }
  ],
  "analytics": {
    "intensity": 70,
    "confidence": 98,
    "vibeTags": ["Late Night", "Calm", "Nostalgic"],
    "spectrum": {
      "energetic": 30,
      "happy": 15,
      "calm": 80,
      "melancholic": 90,
      "romantic": 40
    },
    "breakdown": {
      "melancholic": 70,
      "calm": 65,
      "nostalgic": 50,
      "cinematic": 60,
      "introspective": 80
    }
  }
}

Guidelines for creation list:
1. Provide EXACTLY 10 custom fictional tracks in the playlist matching the prompt.
2. Incorporate structural influences or naming vibes appropriate to the language: "${language}". If the language is not English (e.g., Hindi, Korean, Japanese, Punjabi), you can write song titles that reflect those emotional soundscapes, with English translations or transliterations where helpful. Fictional artist names should align too.
3. Align the track characteristics with the mood sliders:
   - Energy: ${energy}%
   - Tempo: ${tempo}%
   - Emotional Intensity: ${intensity}%
   - Acousticness: ${acousticness}%
4. Output strict JSON only. Do not wrap in markdown \`\`\`json \`\`\` code blocks if you can avoid it, but if you do, the code will parse it properly.`;

        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${GROQ_API_KEY}`,
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: `Generate recommendations for: "${userDescription}". Chosen Mood Tag: "${tag}". Slider parameters - Energy: ${energy}%, Tempo: ${tempo}%, Emotional Intensity: ${intensity}%, Acousticness: ${acousticness}%. Preferred Language: "${language}".` }
            ],
            temperature: 0.7,
            max_tokens: 2800,
          }),
        });

        if (!response.ok) {
          throw new Error(`Groq API error status: ${response.status}`);
        }

        const data = await response.json();
        const contentText = data?.choices?.[0]?.message?.content || "";
        
        // Clean markdown codeblocks if they are sent by Groq
        let rawJson = contentText.trim();
        if (rawJson.startsWith("```")) {
          rawJson = rawJson.replace(/^```json/i, "").replace(/```$/, "").trim();
        }

        recommendations = JSON.parse(rawJson);
      } catch (apiError) {
        console.warn("[Echorythm] Groq API failed or returned invalid JSON. Falling back to local procedurally generated immersive engine.", apiError);
        recommendations = generateFallbackRecommendations(userDescription, tag, language, energy, tempo, intensity, acousticness);
      }

      res.status(200).json(recommendations);
    } catch (err: any) {
      console.error("[Echorythm] Crash in endpoint", err);
      res.status(500).json({ error: "Failed to generate recommendations", details: err?.message });
    }
  });

  // Serve static assets or mount Vite dev middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Echorythm Server] Running at http://localhost:${PORT}`);
  });
}

// FALLBACK RECOMMENDATION ENGINE - Extremely poetic, contextual, and immersive fallback generator
function generateFallbackRecommendations(
  prompt: string,
  tag: string,
  language: string,
  energy: number,
  tempo: number,
  intensity: number,
  acousticness: number
) {
  // Fictional songs based on Mood Tag & Language
  const poolByMood: Record<string, Array<{ title: string; artist: string; album: string; genre: string; duration: string }>> = {
    Chill: [
      { title: "Sinking Light", artist: "Hollow Waves", album: "Vapor Trails", genre: "Ambient Dreamwave", duration: "3:48" },
      { title: "Soft Echoes", artist: "Nils Glass", album: "Reflecting Rooms", genre: "Neoclassical Ambient", duration: "4:12" },
      { title: "Afterglow", artist: "The Night Café", album: "Midnight Blue", genre: "Warm Indie Lofi", duration: "4:12" },
      { title: "Drifting Horizon", artist: "Aiko", album: "Cloud Sketches", genre: "Chillhop Beats", duration: "3:20" },
      { title: "Gentle Static", artist: "Tape Noise", album: "Analog Whispers", genre: "Lofi Ambient", duration: "2:55" },
      { title: "Slow Tide", artist: "Coastal Wave", album: "Saltwater Tears", genre: "Acoustic Ambient", duration: "3:58" },
      { title: "Velvet Nights", artist: "Aurora Lane", album: "Silken Shadows", genre: "Downtown Chillout", duration: "4:30" },
      { title: "Ember Whispers", artist: "Cale & Fable", album: "Wood Hearth", genre: "Indie Acoustic Folktronica", duration: "4:05" },
      { title: "Resting Space", artist: "Deep Field", album: "Cosmos Comfort", genre: "Astral Ambient Piano", duration: "5:01" },
      { title: "Quiet Breeze", artist: "Sven Sjöberg", album: "Nordic Winter Solace", genre: "Minimalist Piano", duration: "3:34" }
    ],
    Rainy: [
      { title: "Tokyo Rain", artist: "Yume", album: "Neon Silence", genre: "Ambient Synthwave", duration: "4:12" },
      { title: "Midnight Highway", artist: "The Nightcallers", album: "Nocturnal", genre: "Darkwave Beats", duration: "4:01" },
      { title: "Rainy Window", artist: "Soft Echoes", album: "Slow Moments", genre: "Acoustic Lo-Fi", duration: "3:47" },
      { title: "Wet Sidewalks", artist: "Raincoats on Transit", album: "After the Storm", genre: "Ambient Dream Pop", duration: "3:35" },
      { title: "Asphalt Reflection", artist: "Monochrome City", album: "Monochrome", genre: "Coldwave Synth", duration: "4:15" },
      { title: "Faded Car Lights", artist: "Fog Chamber", album: "Drizzle Tales", genre: "Lofi Dreamscapes", duration: "2:48" },
      { title: "Under My Umbrella", artist: "Le Joli Trio", album: "Parisian Drizzle", genre: "Chamber Folk", duration: "3:42" },
      { title: "Mist and Moss", artist: "Glen & River", album: "Highlands", genre: "Atmospheric Acoustic", duration: "5:10" },
      { title: "Drenched Leaves", artist: "Symphony of Rain", album: "Nature's Chord", genre: "Neoclassical Ambient", duration: "4:44" },
      { title: "Thunder Whispers", artist: "Clement Weather", album: "Storm Clouds", genre: "Downtempo Cinematic", duration: "3:59" }
    ],
    "Late Night": [
      { title: "Midnight Rain Drive", artist: "Vapor Shadows", album: "Neon Rain", genre: "Atmospheric Synthwave", duration: "4:24" },
      { title: "Whisper in the Dark", artist: "Sleepermane", album: "Night Tapes", genre: "Lo-fi Hip Hop", duration: "2:59" },
      { title: "Distant Lights", artist: "Oceans Apart", album: "Between Us", genre: "Ambient Shoegaze", duration: "4:18" },
      { title: "Fading Signals", artist: "Nova Drift", album: "After Midnight", genre: "Lo-fi Ambient", duration: "3:47" },
      { title: "City of Echoes", artist: "Hollow Coves", album: "Lost in Transit", genre: "Indie Dream Pop", duration: "3:58" },
      { title: "Neon Petrol Station", artist: "Interstate 95", album: "Empty Highways", genre: "Post-Rock Cinematic", duration: "5:12" },
      { title: "Drifting Away", artist: "Cloudwalk", album: "Moments Fade", genre: "Chillwave Dream Pop", duration: "3:35" },
      { title: "Luna Suite", artist: "Celeste Duo", album: "Cosmic Glow", genre: "Cinematic Warm Synth", duration: "4:40" },
      { title: "Last Train Out", artist: "Saddest Passenger", album: "Platform 9", genre: "Slowcore", duration: "4:05" },
      { title: "Sleepless Hours", artist: "Nocturne Theory", album: "Insomnia Beats", genre: "Downtempo Ambient", duration: "3:52" }
    ],
    Focus: [
      { title: "Synapse Spark", artist: "Neural Paths", album: "Focus Loops", genre: "Intelligent IDM", duration: "3:50" },
      { title: "Starlight Library", artist: "The Scholar", album: "Quiet Rooms", genre: "Ambient Neoclassical", duration: "4:22" },
      { title: "Cognitive Resonance", artist: "Alpha Wave Project", album: "Deep Focus", genre: "Binaural Chillstep", duration: "4:45" },
      { title: "Monochrome Canvas", artist: "Grid Lines", album: "Structure & Form", genre: "Minimalist Glitch Hop", duration: "3:18" },
      { title: "The Quiet Hour", artist: "Sola", album: "Solitude Sounds", genre: "Ambient Acoustic Guitar", duration: "3:40" },
      { title: "Paper Pages Turning", artist: "Desk Static", album: "Coffeehouse Ambience", genre: "Organic Lofi", duration: "2:50" },
      { title: "Mathematical Moods", artist: "Sine Wave", album: "Precision", genre: "Microhouse Ambient", duration: "4:12" },
      { title: "Isolated Thoughts", artist: "Shelter Wood", album: "Enclosed Space", genre: "Ethereal Post-Rock", duration: "5:20" },
      { title: "Endless Cycle", artist: "Pendulum Clock", album: "Time Drift", genre: "Chamber Neoclassical", duration: "4:02" },
      { title: "Fluorescent Lights", artist: "Lab Tech", album: "Sterile Rooms", genre: "Glitchy Ambient", duration: "3:25" }
    ],
    Happy: [
      { title: "Sunlight Ripples", artist: "Sunny Day Syndrome", album: "Golden Hour Glow", genre: "Indie Surf Pop", duration: "2:55" },
      { title: "Joy Ride", artist: "High-Five Society", album: "Soda Pop Dream", genre: "Uplifting Electro-Pop", duration: "3:10" },
      { title: "Summer Breeze Cocktail", artist: "Golden Coast", album: "Pacific High", genre: "Tropical Chill", duration: "3:22" },
      { title: "Skips and Jumps", artist: "The Brightside", album: "Pocket full of Smiles", genre: "Ukulele Happy Folk", duration: "2:40" },
      { title: "Euphoric Dawn", artist: "Daybreak Spark", album: "Infinite Sky", genre: "Cinematic Synthpop", duration: "3:48" },
      { title: "Chasing Shadows", artist: "Free Spirit", album: "Wild & Free", genre: "Happy Indie Folk", duration: "3:05" },
      { title: "Seltzer Bubble", artist: "Soda Pop Trio", album: "Effervescence", genre: "Bedroom Pop", duration: "2:51" },
      { title: "Electric Sunshine", artist: "Hyper Kid", album: "Pixel Playground", genre: "Indietronica Dance", duration: "3:15" },
      { title: "A Lighter Heart", artist: "Feather Weight", album: "Elevated", genre: "Acoustic Pop Folk", duration: "3:08" },
      { title: "Dancing with Dust", artist: "Window Ray", album: "Particles of Light", genre: "Warm Folktronica", duration: "3:40" }
    ]
  };

  // Safe pool selection based on tag, fallback to Chill
  const moodSongs = poolByMood[tag] || poolByMood["Chill"];

  // Language customizations based on selected language
  const suffixByLang: Record<string, string> = {
    Hindi: " (Indian Acoustic Sitar & Ambient Version)",
    Korean: " (K-Acoustic Chill Remix)",
    Japanese: " (Neo-Tokyo Instrumental Cut)",
    Punjabi: " (Folk Sufi Ambient Fusion)",
    Instrumental: " (Pure Instrumental Soundscape)",
    English: ""
  };

  const suffix = suffixByLang[language] || "";
  
  // Create beautiful procedural playlist outcomes
  const processedSongs = moodSongs.map((song, idx) => {
    // Add variations so it looks unique every time
    let modifiedTitle = song.title;
    let modifiedArtist = song.artist;
    let modifiedAlbum = song.album;

    if (suffix) {
      modifiedTitle = `${song.title}${suffix}`;
    }

    // Dynamic language tweaks to actual titles
    if (language === "Hindi") {
      const HINDI_SAMPLES = [
        { t: "Shaam Ki Dhun", a: "Aarav Sen", al: "Baadal Aur Tum" },
        { t: "Khaamoshi", a: "Meera Nair", al: "Raat Ke Kaagaz" },
        { t: "Safar Ki Raat", a: "Kabir Das Jr.", al: "Sufi Safehouse" },
        { t: "Baarish Ki Boondein", a: "Ananya", al: "Neela Aasman" },
        { t: "Dheere Se", a: "Rohan & Riya", al: "Pyaar Ka Lofi" }
      ];
      const match = HINDI_SAMPLES[idx % HINDI_SAMPLES.length];
      modifiedTitle = match.t;
      modifiedArtist = match.a;
      modifiedAlbum = match.al;
    } else if (language === "Korean") {
      const KOREAN_SAMPLES = [
        { t: "Bam Haneul (Night Sky)", a: "Yuna & Min", al: "Beautiful Blue Moon" },
        { t: "Gwi-ga (Way Back Home)", a: "SEOUL-MATE", al: "City Dusk" },
        { t: "Bi-ga-on-da (Drizzle on Me)", a: "Lee Sun", al: "Whisper of Rain" },
        { t: "Neo-reul-dhar-ma (Echo of You)", a: "Hye-jin", al: "Pastel Canvas" },
        { t: "Jam-mot-deun-bam (Sleepless Night)", a: "K-Groove Collective", al: "Slow Espresso" }
      ];
      const match = KOREAN_SAMPLES[idx % KOREAN_SAMPLES.length];
      modifiedTitle = match.t;
      modifiedArtist = match.a;
      modifiedAlbum = match.al;
    } else if (language === "Japanese") {
      const JAPANESE_SAMPLES = [
        { t: "Kaze no Oto (Sound of Wind)", a: "Koji Sakamoto", al: "Zen Minimalism" },
        { t: "Shizuka na Yoru (Silent Night)", a: "Yuki Tanaka", al: "Neon Reflection" },
        { t: "Ame no Cafe (Raining Cafe)", a: "Tokyo Chill Project", al: "Scent of Rain" },
        { t: "Sayonara (Fading Echoes)", a: "Haru & Sora", al: "Autumn Leaves" },
        { t: "Tsuki no Hikari (Beaming Moonlight)", a: "Piano Forest", al: "Midnight Nocturne" }
      ];
      const match = JAPANESE_SAMPLES[idx % JAPANESE_SAMPLES.length];
      modifiedTitle = match.t;
      modifiedArtist = match.a;
      modifiedAlbum = match.al;
    } else if (language === "Punjabi") {
      const PUNJABI_SAMPLES = [
        { t: "Chann Di Taari (Moonlit Night)", a: "Sufi Bir", al: "Ruhaniyat Lofi" },
        { t: "Haaye Mera Dil (Melancholy Soul)", a: "Manpreet Kaur", al: "Vichora Stories" },
        { t: "Sajjan Raazi (Peaceful Union)", a: "Satnam Singh", al: "Mystic Chords" },
        { t: "Mitti Di Khushboo", a: "Gurpreet Brothers", al: "Pind Acoustic" },
        { t: "Zindagi De Mod (Turn in Life)", a: "Jaspreet Gill", al: "Silent Winds" }
      ];
      const match = PUNJABI_SAMPLES[idx % PUNJABI_SAMPLES.length];
      modifiedTitle = match.t;
      modifiedArtist = match.a;
      modifiedAlbum = match.al;
    }

    return {
      title: modifiedTitle,
      artist: modifiedArtist,
      album: modifiedAlbum,
      genre: song.genre,
      duration: song.duration
    };
  });

  // Calculate high-fidelity details mimicking active query parameters
  const inferredVibeTitle = prompt.trim()
    ? prompt.substring(0, 24).replace(/^[a-z]/, (c) => c.toUpperCase()) + " Ride"
    : `${tag} Premium Session`;

  const primaryEmotionName = getPrimaryEmotionFromSliders(energy, tempo, intensity, acousticness, tag);

  return {
    playlistTitle: inferredVibeTitle,
    vibeDescription: `A masterfully matched ${primaryEmotionName.toLowerCase()} journey crafted carefully for your exact vibe description: "${prompt || tag}". Structured around subtle acoustic layers, emotional intensities, and ambient textures.`,
    matchPercentage: Math.min(100, Math.max(78, 100 - Math.abs(50 - energy) / 4 - Math.abs(50 - acousticness) / 4)),
    primaryEmotion: primaryEmotionName,
    emotionIntensity: intensity,
    vibeTags: [tag, primaryEmotionName, language, acousticness > 60 ? "Acoustic" : "Cinematic"],
    songs: processedSongs,
    analytics: {
      intensity: intensity,
      confidence: Math.round(90 + Math.random() * 9),
      vibeTags: [tag, "Calm", "Emotion-Enhanced"],
      spectrum: {
        energetic: energy,
        happy: Math.round(Math.abs(tempo + energy) / 2),
        calm: Math.round(100 - energy),
        melancholic: Math.round(Math.abs(100 - energy - tempo) + 15),
        romantic: Math.round(Math.abs(intensity + acousticness) / 2)
      },
      breakdown: {
        melancholic: Math.min(100, Math.round(100 - energy + 20)),
        calm: Math.min(100, Math.round(100 - tempo + 10)),
        nostalgic: Math.round(acousticness * 0.8 + 20),
        cinematic: Math.round(intensity * 0.7 + 30),
        introspective: Math.round((acousticness + intensity) / 2)
      }
    }
  };
}

function getPrimaryEmotionFromSliders(e: number, t: number, i: number, a: number, tag: string): string {
  if (tag === "Rainy" || tag === "Melancholic") return "Melancholic";
  if (tag === "Focus") return "Focused";
  if (tag === "Energetic" || tag === "Workout" || tag === "Party") return "Energetic";
  if (tag === "Romantic") return "Romantic";
  if (tag === "Happy") return "Euphoric";
  
  // Custom tag or refiners
  if (e < 40 && i > 60) return "Melancholic";
  if (e > 70 && t > 70) return "Euphoric";
  if (e < 30) return "Calm";
  return "Nostalgic";
}

startServer();
