import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input, Button } from '@/components/ui';

export default function LandingPage() {
  const [url, setUrl] = useState('');
  const navigate = useNavigate();

  const handleImport = async (e) => {
    e.preventDefault();
    if (!url.trim()) return;

    const response = await fetch('/api/import', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ youtube_url: url }),
    });

    const data = await response.json();
    if (data.error) {
      alert(data.error);
      return;
    }
    navigate(`/import?url=${data.video_id || url}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:py-24">
      <div className="max-w-md w-full space-y-6 text-center">
        <div className="flex items-center justify-center mb-8">
          <div className="w-12 h-12 rounded-md bg-primary flex items-center justify-center">
            <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 7c-.57 0-1.08.23-1.5.64l2.97 2.97c.39.39.39 1.02 0 1.41l-2.97 2.97c-.41.41-.83.64-1.27.64s-.86.23-1.27.64L12 15l-2.65-2.65c-.44-.44-.65-1.06-.65-1.71s.21-1.27.65-1.71l2.34-2.34c.19-.19.44-.3.71-.3s.52.1.71.3l2.34 2.34c.19.19.3.45.3.71l2.65 2.65c.03.44-.11.86-.33 1.13L7 19l5.66-1.38c.42.18.56.7.53 1.13l-.79 5.66c-.23.98-.86 1.65-1.79 1.95L12 21l7.73-3.57c.93-.45 1.56-1.08 1.79-1.95l-.79-5.66c.03-.43-.17-.85-.53-1.13l5.66 1.38L27 19l-5.66-5.35c-.21-.2-.45-.33-.71-.33s-.5.13-.71.33L12 7Zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3Zm0 12.25c-2.01 0-3.65-1.65-3.65-3.68s1.64-3.68 3.65-3.68 3.65 1.65 3.65 3.68s-1.64 3.68-3.65 3.68Z" />
            </svg>
          </div>
        </div>
        <h2 className="text-2xl font-bold mb-4">Turn Long-Form YouTube into Shorts</h2>
        <p className="text-gray-600 mb-8">Repurpose your long YouTube videos into viral short-form clips for YouTube Shorts, TikTok, and Instagram Reels.</p>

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
          <Button type="submit" disabled={!url.trim()}>
            Analyze Video
          </Button>
        </form>
      </div>
    </div>
  );
}