import { useState, useEffect, useParams } from 'react';
import { Button } from '@/components/ui';

export default function ClipsPage() {
  const { jobId } = useParams();
  const [clips, setClips] = useState([]);
  const [transcript, setTranscript] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!jobId) return;

    // Fetch transcript first
    fetch(`/api/job/${jobId}`)
      .then(res => res.json())
      .then(data => {
        if (data.result?.transcript) {
          setTranscript(data.result.transcript);
        }
      });

    // Detect clips
    setLoading(true);
    fetch('/api/detect-clips', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ job_id: jobId }),
    })
      .then(res => res.json())
      .then(data => {
        setClips(data.clips || []);
        setLoading(false);
      });
  }, [jobId]);

  if (!jobId) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:py-24">
      <div className="max-w-3xl w-full space-y-6 text-center">
        <h2 className="text-2xl font-bold">Auto-Detected Viral Moments</h2>

        {loading && (
          <p className="text-gray-500">Analyzing segments for virality...</p>
        )}

        {!loading && clips.length === 0 && (
          <p className="text-gray-500">No clips detected yet.</p>
        )}

        {clips.length > 0 && (
          <div className="grid gap-4">
            {clips.map((clip) => (
              <div
                key={clip.id}
                className="bg-white dark:bg-gray-800 rounded-lg p-6 border"
              >
                <div className="mb-4">
                  <h3 className="text-lg font-bold">{clip.rationale}</h3>
                  <p className="text-sm text-gray-500">Viral Score: {Math.round(clip.score * 100)}%</p>
                </div>
                <div className="mb-4">
                  <p className="text-sm text-gray-600">Suggested Range: {clip.start}s - {clip.end}s</p>
                  <p className="text-xs text-gray-400">Duration: {clip.end - clip.start}s</p>
                </div>
                <Button
                  onClick={() => navigate(`/edit/${clip.id}`)}
                  className="w-full mt-3"
                >
                  Edit Clip
                </Button>
              </div>
            ))}
          </div>
        )}

        {transcript.length > 0 && (
          <div mt-6>
            <h3 className="text-lg font-bold mb-4">Transcript Segments</h3>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {transcript.map((seg, i) => (
                <div
                  key={i}
                  className="p-3 bg-gray-50 rounded text-sm"
                >
                  <p className="font-medium truncate">{seg.text}</p>
                  <p className="text-xs text-gray-400">
                    {seg.start}s - {seg.end}s (confidence: {Math.round(seg.confidence * 100)}%)
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
          <p className="text-sm text-gray-500">
            Minimum 15s, Maximum 60s for YouTube Shorts
          </p>
        </div>
      </div>
    </div>
  );
}