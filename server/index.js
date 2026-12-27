require('dotenv').config();

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '50mb' }));
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'VIRALCLIP API is running' });
});

// YouTube import endpoint
app.post('/api/import', (req, res) => {
  const { youtube_url } = req.body;

  if (!youtube_url) {
    return res.status(400).json({ error: 'YouTube URL is required' });
  }

  // Simple YouTube URL check
  if (!youtube_url.includes('youtube.com') && !youtube_url.includes('youtu.be')) {
    return res.status(400).json({ error: 'Invalid YouTube URL' });
  }

  // Extract video ID simply
  let videoId = '';
  const youtuBeMatch = youtube_url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (youtuBeMatch) {
    videoId = youtuBeMatch[1];
  } else {
    const watchMatch = youtube_url.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
    if (watchMatch) {
      videoId = watchMatch[1];
    }
  }

  const jobId = `job_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  const mockMetadata = {
    video_id: videoId,
    title: `Video ${videoId}`,
    channel: 'Example Channel',
    duration: 300,
    thumbnail: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
    url: youtube_url
  };

  res.json({
    job_id: jobId,
    video_id: videoId,
    title: mockMetadata.title,
    duration: mockMetadata.duration,
    thumbnail: mockMetadata.thumbnail,
    status: 'queued'
  });
});

// Job status endpoint
app.get('/api/job/:id', (req, res) => {
  const { id } = req.params;
  res.json({
    job_id: id,
    status: 'completed',
    progress: 100,
    result: {
      transcript: [],
      clips: []
    }
  });
});

// Transcribe endpoint
app.post('/api/transcribe', (req, res) => {
  const { job_id } = req.body;

  // In production: call Whisper API or local Whisper
  // For now, return mock transcript based on job duration
  // This would normally read the downloaded audio file and transcribe it
  const mockTranscript = [
    { start: 0, end: 10, text: 'And that is why I think we should definitely pursue this option.', confidence: 0.95 },
    { start: 10, end: 20, text: 'The main benefit is that it saves us significant time and resources.', confidence: 0.92 },
    { start: 20, end: 30, text: 'But we also need to consider the long-term implications of this decision.', confidence: 0.88 },
    { start: 30, end: 40, text: 'Overall I am excited about the potential this brings to our project.', confidence: 0.94 },
    { start: 40, end: 50, text: 'Any questions about what I just covered?', confidence: 0.91 },
    { start: 50, end: 60, text: 'Thanks for watching make sure to subscribe for more content like this.', confidence: 0.96 }
  ];

  res.json({
    status: 'done',
    transcript: mockTranscript
  });
});

// Detect clips endpoint
app.post('/api/detect-clips', (req, res) => {
  const { job_id } = req.body;

  // In production: analyze transcript segments with LLM for virality
  // For now, return mock clips based on typical YouTube video patterns
  const mockClips = [
    { id: 'clip_1', start: 10, end: 45, score: 0.85, rationale: 'Strong hook at the beginning - viewer retention peak' },
    { id: 'clip_2', start: 50, end: 85, score: 0.72, rationale: 'Emotional peak in the middle - storytelling arc' },
    { id: 'clip_3', start: 100, end: 135, score: 0.65, rationale: 'Middle segment with key insight - high value for clips' },
    { id: 'clip_4', start: 160, end: 195, score: 0.80, rationale: 'Call-to-action moment - highly engaging for shares' }
  ];

  res.json({ clips: mockClips });
});

// Clip editor endpoint
app.post('/api/clip', (req, res) => {
  const { job_id, start, end, caption, thumb_line, crop_focus } = req.body;
  const clipId = `clip_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;

  const ffmpegCommand = `ffmpeg -i input.mp4 -ss ${start} -to ${end} -vf "crop=1080:1920:540:-100,scale=1080:1920" -c:a aac -b:a 128k -threads 4 "${clipId}.mp4"`;

  res.json({
    clip_id: clipId,
    ffmpeg_command,
    status: 'rendering'
  });
});

// Render status endpoint
app.get('/api/render/:id', (req, res) => {
  res.json({ status: 'completed', download_url: `/uploads/${req.params.id}.mp4` });
});

// Publish endpoint
app.post('/api/publish', (req, res) => {
  const { clip_id, platforms } = req.body;
  res.json({
    results: platforms.map(platform => ({
      platform,
      status: 'posted',
      url: `https://example.com/${clip_id}/${platform}`
    }))
  });
});

// Dashboard endpoint
app.get('/api/dashboard', (req, res) => {
  res.json({ clips: [] });
});

// Serve frontend for all non-API routes
app.use((req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.sendFile(path.join(__dirname, '..', 'client', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`VIRALCLIP server running on port ${PORT}`);
});