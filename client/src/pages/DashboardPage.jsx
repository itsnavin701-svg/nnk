import { useState, useEffect } from 'react';
import { Button } from '@/components/ui';

export default function DashboardPage() {
  const [clips, setClips] = useState([]);

  useEffect(() => {
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(data => setClips(data.clips || []));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:py-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {clips.map((clip) => (
          <div
            key={clip.clip_id}
            className="group bg-white dark:bg-gray-800 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="h-48 w-full bg-gray-200 dark:bg-gray-700 rounded-t-lg overflow-hidden">
              <img
                src={`/placeholder.jpg`}
                alt={clip.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="text-sm font-medium line-clamp-2">{clip.title || 'Untitled'}</h3>
              <p className="text-xs text-gray-500 mt-1">
                {clip.duration ? `${Math.floor(clip.duration / 60)}:${clip.duration % 60 < 10 ? '0' : ''}${clip.duration % 60}s` : ''} • {clip.platforms?.join(', ') || 'Not posted'}
              </p>
              <div className="mt-3 flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {}}
                >
                  Re-render
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {}}
                >
                  Re-publish
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {clips.length === 0 && (
        <p className="text-center text-gray-500 py-12">
          No clips yet. Import a YouTube video to get started.
        </p>
      )}
    </div>
  );
}