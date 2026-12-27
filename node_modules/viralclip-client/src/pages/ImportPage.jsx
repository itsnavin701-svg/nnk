import { useState, useEffect, useParams } from 'react';
import { Input, Button } from '@/components/ui';
import { useNavigate } from 'react-router-dom';

export default function ImportPage() {
  const { jobId } = useParams();
  const [url, setUrl] = useState('');
  const [metadata, setMetadata] = useState(null);
  const [status, setStatus] = useState('idle');
  const navigate = useNavigate();

  useEffect(() => {
    // If we have a jobId from URL params, fetch status
    if (jobId) {
      fetch(`/api/job/${jobId}`)
        .then(res => res.json())
        .then(data => {
          setStatus(data.status || 'queued');
          if (data.result?.transcript) {
            navigate(`/clips/${jobId}`);
          }
        });
    }
  }, [jobId]);

  const handleImport = async (e) => {
    e.preventDefault();
    if (!url.trim()) return;

    setStatus('importing');
    const response = await fetch('/api/import', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ youtube_url: url }),
    });

    const data = await response.json();
    if (data.error) {
      alert(data.error);
      setStatus('idle');
      return;
    }

    setMetadata({
      videoId: data.video_id,
      title: data.title,
      duration: data.duration,
      thumbnail: data.thumbnail,
    });
    setStatus('queued');
    navigate(`/import?jobId=${data.job_id}`);
  };

  if (!jobId && !url) {
    return null; // Show nothing until user enters URL
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:py-24">
      <div className="max-w-2xl w-full space-y-6 text-center">
        {metadata && (
          <div className="border rounded-lg p-6 bg-white dark:bg-gray-800 shadow">
            <img
              src={metadata.thumbnail}
              alt={metadata.title}
              className="w-full h-48 object-cover rounded-md mb-4"
            />
            <h3 className="text-xl font-bold mb-2">{metadata.title}</h3>
            <p className="text-gray-600 mb-2">Channel: Example Channel</p>
            <p className="text-gray-500 text-sm mb-6">{metadata.duration ? `${Math.floor(metadata.duration / 60)}:${metadata.duration % 60 < 10 ? '0' : ''}${metadata.duration % 60}s` : 'Unknown duration'}</p>
            <Button
              onClick={() => {
                setUrl(metadata.thumbnail ? '' : '');
                setMetadata(null);
                setStatus('idle');
              }}
            >
              New Video
            </Button>
          </div>
        )}

        <form onSubmit={handleImport} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Paste YouTube URL</label>
            <Input
              type="text"
              placeholder="https://www.youtube.com/watch?v=..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
          </div>
          <Button type="submit" disabled={status !== 'idle'}>
            {status === 'importing' ? 'Importing...' : 'Analyze Video'}
          </Button>
        </form>

        {status !== 'idle' && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500">Job ID: {jobId || 'processing'}</p>
            <p className="text-sm text-gray-500 mt-1">Status: {status}</p>
          </div>
        )}
      </div>
    </div>
  );
}