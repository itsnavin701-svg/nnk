# VIRALCLIP — YouTube Long-Form to Shorts Clipping App

## One-line pitch
A fully web-based tool that takes a long YouTube video, auto-detects the best/viral moments, lets the user clip them, adds captions + a thumb line (headline), and publishes directly to social platforms (YouTube Shorts, TikTok, Instagram Reels, etc.).

---

## Target audience
Content creators, agencies, and social media managers who repurpose long-form YouTube videos into short-form clips.

---

## Core user flow (end to end)

1. **Paste a YouTube URL** — app fetches metadata (title, duration, thumbnail) and downloads the video (audio + video).
2. **Transcribe** — speech-to-text produces a timestamped transcript.
3. **Auto-detect viral moments** — AI scores transcript segments for virality (hooks, emotion, storytelling peaks) and suggests 3–6 clip candidates with start/end times.
4. **Review & edit** — user plays each candidate, trims start/end, picks the best one.
5. **Caption + thumb line** — AI generates a caption and a short "thumb line" (hook headline). User edits both.
6. **Export** — renders the vertical (9:16) clip with burned-in captions via FFmpeg.
7. **Publish** — one-click post to YouTube Shorts, TikTok, Instagram Reels (via platform APIs / OAuth).
8. **Dashboard** — view all created clips, their status (draft/rendering/posted), and re-publish.

---

## Pages / routes

| Route | Purpose |
|-------|---------|
| `/` | Landing + URL input |
| `/import` | Paste YouTube URL → fetch metadata + download |
| `/transcribe/:jobId` | Transcription progress |
| `/clips/:jobId` | Auto-suggested viral moments + trim editor |
| `/edit/:clipId` | Caption + thumb line editor, preview |
| `/export/:clipId` | Render settings + download |
| `/publish/:clipId` | Connect social accounts + post |
| `/dashboard` | All clips library |

---

## Functional requirements

### FR-1: YouTube import
- Accept a YouTube URL (standard, youtu.be, shorts).
- Validate it's a real, public video.
- Extract: video ID, title, channel, duration, thumbnail URL.
- Download best available MP4 (≤1080p) + extract audio for transcription.
- Store raw file in `/uploads` or cloud storage.

### FR-2: Transcription
- Convert audio to timestamped text (segments with start/end + confidence).
- Support multiple languages (default English).
- Show progress (queued → transcribing → done → failed).

### FR-3: Viral moment detection
- Score each transcript segment on: hook strength, emotional intensity, storytelling arc, completeness (makes sense standalone).
- Return top N clip candidates (recommended length 15–60s) with suggested start/end timestamps and a "viral score."
- Explain *why* each was picked (one-line rationale).

### FR-4: Clip editor
- Waveform/timeline preview with playhead.
- Drag handles to adjust start/end.
- Snap to nearest silence or sentence boundary (optional).
- Minimum/maximum duration guards (e.g., 15s–60s for Shorts).

### FR-5: Caption + thumb line
- AI caption generator (tone: energetic / witty / informative / neutral).
- AI thumb line generator (≤100 chars, hook-style).
- Manual edit fields for both.
- Live preview of how text will appear on the final video.

### FR-6: Export / render
- Vertical 9:16 crop (center, top, or bottom focus — user selectable).
- Burned-in captions (style: font, size, color, background, position).
- Output MP4, H.264, AAC, optimized for mobile.
- Progress bar + download link.

### FR-7: Social publishing
- OAuth connect: YouTube, TikTok, Instagram (Reels), optionally X/Twitter, LinkedIn.
- Pre-filled post text = caption + hashtags.
- Thumbnail selection (auto frame or upload).
- Publish now or schedule.
- Platform-specific formatting (YouTube Shorts: #Shorts, ≤60s; TikTok: etc.).
- Post status tracking (posted / failed / scheduled).

### FR-8: Dashboard
- Grid of all clips with thumbnail, title, source video, platforms posted to, status.
- Re-render, re-publish, delete actions.

---

## Non-functional requirements

- **Web-based**: runs in browser, no desktop install. Backend can be local or cloud.
- **Mobile-responsive**: usable on phone for editing/publishing on the go.
- **Job queue**: long tasks (download, transcribe, render) run asynchronously with WebSocket/polling status updates.
- **Storage**: local disk by default; pluggable to S3/R2/GCS.
- **Security**: signed URLs for file access, rate limiting on import, OAuth PKCE for social auth.

---

## Recommended tech stack (suggestions — agent can adjust)

| Layer | Options |
|-------|---------|
| Frontend | React/Vue + Tailwind, or plain HTML/JS if keeping it simple |
| Backend | Python (FastAPI/Flask) or Node.js (Express/Nest) |
| Video processing | FFmpeg (server-side) |
| Download | yt-dlp |
| Transcription | OpenAI Whisper (local) or AssemblyAI / Deepgram / Whisper API |
| Viral scoring | LLM (OpenAI/Anthropic) or heuristic keyword/emotion scoring |
| Social APIs | YouTube Data API v3, TikTok API, Instagram Graph API |
| Job queue | Celery + Redis (Python) or Bull + Redis (Node) |
| Storage | Local disk → S3-compatible |
| DB | SQLite (dev) → PostgreSQL (prod) |

---

## Example API contract (backend → frontend)

```
POST   /api/import        { youtube_url } → { job_id, video_id, title, duration, thumbnail }
GET    /api/job/:id       → { status, progress, result }
POST   /api/transcribe    { job_id } → { transcript: [{start, end, text, confidence}] }
POST   /api/detect-clips  { job_id } → { clips: [{id, start, end, score, rationale}] }
POST   /api/clip          { job_id, start, end, caption, thumb_line, crop_focus } → { clip_id }
POST   /api/render        { clip_id } → { render_job_id }
GET    /api/render/:id    → { status, download_url }
POST   /api/publish       { clip_id, platforms: [youtube,tiktok,...] } → { post_results }
GET    /api/dashboard     → { clips: [...] }
```

---

## Project structure

```
viralclip/
├── client/              # React frontend
│   ├── src/
│   │   ├── pages/       # Landing, Import, Transcribe, Clips, Edit, Export, Publish, Dashboard
│   │   ├── components/  # UI components (Button, Input, etc.)
│   │   ├── App.jsx      # Main router
│   │   └── main.jsx     # Entry point
│   ├── index.html      # HTML entry
│   ├── vite.config.js   # Vite config
│   └── tailwind.config.js
├── server/              # Node.js/Express backend
│   ├── index.js         # Main server file with all API endpoints
│   └── package.json     # Dependencies
├── uploads/             # Uploaded video files (created at runtime)
├── .env.example        # Environment variables template
├── package.json          # Root package.json
└── README.md           # This file
```

---

## Quick start

### Prerequisites

- Node.js ^20.19.0 || ^22.13.0 || >=24
- FFmpeg (installed on system, available in PATH)
- npm or yarn

### Installation

```bash
# Clone and install
git clone https://github.com/your-org/viralclip.git
cd viralclip
npm i --loglevel=error

# Create .env file
cp .env.example .env
# Edit .env with your API keys

# Start servers
# Terminal 1 - Backend
cd server
node index.js

# Terminal 2 - Frontend
cd client
npm run dev
```

### Environment variables (.env.example)

```env
PORT=3001
NODE_ENV=development
YOUTUBE_API_KEY=your_youtube_api_key
WHISPER_API_KEY=your_whisper_api_key
```

---

## Docker

```bash
docker build -t viralclip .
docker run -p 3001:3001 -p 3003:3003 viralclip
```

Dockerfile and docker-compose.yml are included in the repository.

---

## Development roadmap (v1 → v2)

### v1 (current focus)
- ✅ YouTube import → FFmpeg clip → download loop
- ✅ Basic UI for all 8 pages
- ✅ FFmpeg render pipeline producing vertical MP4 with burned-in subtitles
- ✅ OAuth stubs/connectors for YouTube + TikTok
- ✅ Unit tests for clip trim logic and FFmpeg command generation

### v2 (planned)
- AI auto-reframing (subject tracking)
- Multi-language auto-dubbing
- Template library for caption styles
- Team/collaboration workspaces
- Analytics (views, engagement after posting)