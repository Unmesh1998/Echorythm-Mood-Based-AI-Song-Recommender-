# Echorythm System Architecture

Echorythm is a premium, AI-powered mood-based music recommendation web application designed with a sleek, cinematic, and emotionally immersive aesthetic. It maps user emotions to functional playlists, artists, track lists, and sensory mood analytics.

---

## 🏢 System Overview

Echorythm uses a high-fidelity **Full-Stack Architecture (Express + React + Vite)**. This guarantees that API key integration with AI services remains strictly server-side, preventing secrets exposure to the web browser. 

```
                                      +-----------------------------------+
                                      |         Vite Dev Server           |
                                      |                 &                 |
                                      |       Express Proxy Router        |
                                      +-----------------+-----------------+
                                                        |
                                +-----------------------+-----------------------+
                                |                                               |
                  +-------------v-------------+                   +-------------v-------------+
                  |    Client-Side Frontend   |                   |    Server-Side Endpoint   |
                  |     (React / Tailwind)    |                   |  (Node.js / Express API)  |
                  +-------------+-------------+                   +-------------+-------------+
                                |                                               |
         +----------------------+----------------------+            +-----------+-----------+
         |                      |                      |            |                       |
+--------v---------+   +--------v---------+   +--------v---------+  |               +-------v-------+
|  Mood Dashboard  |   |  Playlist Detail |   | Local Persistence|  |               |  GROQ AI API  |
| (Interactive UI) |   | (Dynamic Table)  |   |  (localStorage)  |  |               |  (Llama 3.3)  |
+------------------+   +------------------+   +------------------+  |               +-------+-------+
                                                                    |                       |
                                                                    |                    (Fallback)
                                                                    |                       |
                                                                    |               +-------v-------+
                                                                    +--------------->  Procedural   |
                                                                                    | Sound Engine  |
                                                                                    +---------------+
```

---

## 🎨 Visual Identity & Design System

The visual language replicates a sleek, dark-and-light-fused **neomorphic dashboard layout** optimized for emotional imagery and sensory focus.

*   **Color Palette**: Grounded on soft off-whites (`#fbfcff`), steel-gray borders, and deep charcoal typography accented with vibrant **Spotify-inspired green accents** (`#10b981`).
*   **Typography**: Clean sans-serif headings (**Inter**) paired with tech-forward indicators (**Space Grotesk** and **JetBrains Mono** font weights in index.css).
*   **Active Motion Loops**: Controlled micro-animations using pure CSS and Tailwind transitions, avoiding rendering flickering during component state-changing cycles.

---

## ⚡ Key Architectural Features

### 1. Dual-Path AI Engine (GROQ Llama 3.3 & Procedural Fallback)
The server endpoint `/api/recommend` coordinates model queries targeting the `llama-3.3-70b-versatile` model. 
*   **Structured JSON Output**: System prompts guarantee that responses return strict schema-oriented structures.
*   **Fault-Tolerant Procedural Generator**: If the third-party client encounters rate-limits, networks lags, or missing credentials, the server seamlessly switches to a robust local sound-procedural generator. This maps prompt text weights to immersive sensory elements (e.g. *sitar acoustics for Indian languages*, *piano melodies for Scandinavian chill*, *drizzle ambient beats for rainy days*).

### 2. Symmetrical Waveform Analytics Engine
Our interactive bottom player incorporates custom wave rendering modules:
*   **Resonant Curves**: Procedurally calculated using trigonometric sin/cos coordinate frequencies to replicate natural acoustic loops perfectly.
*   **Somatic Audio Flutter**: Bar heights transition and pulse dynamically in real-time when a track is actively playing, complete with custom CSS transition durations to prevent UI performance issues.

### 3. Customized Embedded Radar Vector Card (RadarChart.tsx)
Instead of using heavy, unstyled external telemetry visualizers, Echorythm implements a custom responsive **SVG math-based radar polygon graph**. 
*   **Coordinates Alignment**: Dynamically offsets values on 5 emotional corners (Energetic, Happy, Calm, Melancholic, Romantic) centered within the coordinates grid.
*   **Micro-interaction Tooltips**: Points scale with smooth transitions during mouse-hover events to prompt the user with numerical percentage scores.

### 4. High-Fidelity Local Caching
State is persisted in the user's browser via lightweight, robust key-value synchronization with the browser's native window storage API (`localStorage`).
*   **Track Favorites**: Heart indicators map tracks instantly across any generated playlist history, rendering consistent status tags globally.
*   **Dynamic Playlists**: Bookmarked collections build direct linkages, allowing instant replay of past sensory sessions.
