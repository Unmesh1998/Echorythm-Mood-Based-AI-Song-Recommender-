# Echorythm Roadmap & Phase-Wise Code Directory

To keep the codebase modular, clean, and highly maintainable, Echorythm has been structured into **four distinct architectural phases**. Each phase is fully independent, strictly typed, and maps back to its dedicated components and files.

This document serves as your guide to the project’s layered engineering phases.

---

## 🗺️ The 4-Phase Development Roadmap

```
+---------------------------------------------------------------------------------+
|                                                                                 |
|   PHASE 1: Foundations & Sidebar Navigation                                      |
|   ├── Layout Framework, Sidebars, Mock Playback Controllers, and View States.     |
|                                                                                 |
+-------------------------------------------------------+-------------------------+
                                                        |
                                                        v
+---------------------------------------------------------------------------------+
|                                                                                 |
|   PHASE 2: Interactive Mood Workspace (Dashboard)                               |
|   ├── Input Fields, Dynamic Sliders, Language Selectors, and Filter States.     |
|                                                                                 |
+-------------------------------------------------------+-------------------------+
                                                        |
                                                        v
+---------------------------------------------------------------------------------+
|                                                                                 |
|   PHASE 3: Full-Stack AI Integration & Procedural Engine                        |
|   ├── EXPRESS APIs, GROQ Llama Response Routers, and Generative Fallbacks.      |
|                                                                                 |
+-------------------------------------------------------+-------------------------+
                                                        |
                                                        v
+---------------------------------------------------------------------------------+
|                                                                                 |
|   PHASE 4: Immersive Playback & Sensory Analytics                               |
|   ├── Math Waveforms, Custom SVG Radar Graphs, and Browser Persistence.          |
|                                                                                 |
+---------------------------------------------------------------------------------+
```

---

## 📂 Phase-by-Phase File Map

### 🟢 PHASE 1: Layout & Core Sidebar (Base Structure)
This phase establishes the structural bounding frames, fluid desktop grids, page states, and responsive navigation menus.

*   **`src/App.tsx` (Part I: State Orchestration)**
    *   *Purpose*: Houses the master view switch and manages standard state hooks.
    *   *Key Logic*: Directs transitions between `"home"`, `"playlist-detail"`, `"discover"`, `"library"`, and `"favorites"`.
*   **`src/components/LeftSidebar.tsx`**
    *   *Purpose*: Interactive left sidebar featuring navigation buttons, brand logos, and a miniature responsive ambient album card.
    *   *Key Logic*: Employs live tracking bars and favoriting triggers matching Phase 1 aesthetics.

---

### 🟢 PHASE 2: Interactive Mood Capture & Sliders
This phase introduces tactile sliders and interactive buttons, mapping mood filters to API payload models prior to submission.

*   **`src/components/MoodDashboard.tsx`**
    *   *Purpose*: The primary landing experience designed to capture user inputs.
    *   *Key Logic*:
        *   Renders interactive emoji mood pills (Chill, Rainy, Focus).
        *   Features modern touch-friendly sliders with percentage feedback readouts.
        *   Manages preferred language dropdown drawers.
*   **`src/types.ts` (Data Contracts)**
    *   *Purpose*: Consolidates interface schema definitions.
    *   *Key Logic*: Enforces strict compiled TypeScript validation for `Song`, `Analytics`, and `SearchParams`.

---

### 🟢 PHASE 3: Express Routing & Generative Soundtrack Engine
This phase implements full-stack routing, connecting server endpoints to the LLM backend while hosting client assets.

*   **`server.ts` (API Host)**
    *   *Purpose*: Full-stack Express service running side-by-side with Vite development middleware.
    *   *Key Logic*:
        *   Manages `/api/recommend` endpoint query parameters.
        *   Communicates with the GROQ API to parse Llama 3.3 outcomes.
        *   Hosts a **Procedural Music Synthesis Engine** mapping music titles to chosen languages (Sufi rhythms for Punjab, neoclassical chords for Japan) if API connections drop.
*   **`src/components/AILoadingScreen.tsx`**
    *   *Purpose*: Sensory transition loader that mimics AI neural calculations.
    *   *Key Logic*: Displays active terminal-style compilations and glowing core brain elements during backend retrieval loops.

---

### 🟢 PHASE 4: Immersive Visualization, Waveforms & Caching
This phase rounds out the cinematic experience with real-time waveform seeking, custom SVG plotting, and user history persistence.

*   **`src/components/PlaylistPage.tsx`**
    *   *Purpose*: Detail screen housing tracks and beautiful sensory analytics tools.
    *   *Key Logic*: Organizes play tables, match calculation concentric radial meters, and triggers playback lists with micro-animation delays.
*   **`src/components/BottomPlayer.tsx`**
    *   *Purpose*: Sticky dashboard player featuring seek bars and volume sliders.
    *   *Key Logic*: Uses pure sine-wave calculations to plot custom analytical audio wave vectors that float dynamically during live playback.
*   **`src/components/RadarChart.tsx`**
    *   *Purpose*: Custom mathematical radar spider-diagram.
    *   *Key Logic*: Computes localized trigonometry coords mapping values across Energetic, Happy, Calm, Melancholic, and Romantic spectrum points.
*   **`src/components/OtherViews.tsx`**
    *   *Purpose*: Collects historical generated playlists and favorite songs in one place.
    *   *Key Logic*: Feeds metadata objects into the database using local browser caching (`localStorage`).

---

## 🛠️ Developer Compilation Checks

To run compile checks and maintain linting standards across any code refinement phase, run the following commands sequentially:

```bash
# Verify TypeScript syntax rules and prevent runtime breaks
npm run lint

# Build full-stack assets for client and server distribution
npm run build
```
