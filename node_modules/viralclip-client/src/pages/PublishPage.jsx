import { useState, useParams } from 'react';
import { Button, Input } from '@/components/ui';

export default function PublishPage() {
  const { clipId } = useParams();
  const [platforms, setPlatforms] = useState(['youtube']);
  const [status, setStatus] = useState('ready');
  const [postUrl, setPostUrl] = useState('');

  const handlePublish = async () => {
    setStatus('posting');
    const response = await fetch('/api/publish', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        clip_id: clipId,
        platforms,
      }),
    });

    const data = await response.json();
    setStatus(data.results?.some(r => r.status === 'failed') ? 'failed' : 'posted');
    setPostUrl(data.results?.[0]?.url || '');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:py-24">
      <div className="max-w-3xl w-full space-y-6 text-center">
        <h2 className="text-2xl font-bold">Publish Clip</h2>
        <p className="text-gray-600">Select platforms and post your clip</p>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Platforms</label>
            <div className="flex gap-2">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={platforms.includes('youtube')}
                  onChange={() => setPlatforms(p => p.includes('youtube') ? p.filter(x => x !== 'youtube') : [...p, 'youtube'])}
                  className="rounded border-gray-300 focus:ring-primary"
                >
                YouTube Shorts
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={platforms.includes('tiktok')}
                  onChange={() => setPlatforms(p => p.includes('tiktok') ? p.filter(x => x !== 'tiktok') : [...p, 'tiktok'])}
                  className="rounded border-gray-300 focus:ring-primary"
                >
                TikTok
              </label>
            </div>
          </div>

          <Button type="button" onClick={handlePublish} disabled={status !== 'ready'}>
            {status === 'posting' ? 'Posting...' : 'Publish Now'}
          </Button>

          {status === 'posted' && (
            <p className="mt-3 text-green-600">Successfully posted!</p>
          )}

          {status === 'failed' && (
            <p className="mt-3 text-red-600">Publish failed</p>
          )}
        </div>
      </div>
    </div>
  );
}