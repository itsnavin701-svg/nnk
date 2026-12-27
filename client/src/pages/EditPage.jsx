import { useState, useParams, useNavigate } from 'react';
import { Input, Button } from '@/components/ui';

export default function EditPage() {
  const { clipId } = useParams();
  const navigate = useNavigate();

  // Mock clip data - in production would fetch from API
  const [clip, setClip] = useState({
    start: 10,
    end: 45,
    caption: '',
    thumb_line: '',
  });

  const handleTrimChange = (e) => {
    const value = parseFloat(e.target.value);
    if (!isNaN(value)) {
      setClip({ ...clip, [e.target.name]: value });
    }
  };

  const handleCaptionChange = (e) => setClip({ ...clip, caption: e.target.value });
  const handleThumbLineChange = (e) => setClip({ ...clip, thumb_line: e.target.value });

  const handleExport = async () => {
    const response = await fetch('/api/clip', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        job_id: clipId,
        start: clip.start,
        end: clip.end,
        caption: clip.caption,
        thumb_line: clip.thumb_line,
        crop_focus: 'center',
      }),
    });

    const data = await response.json();
    if (data.clip_id) {
      alert(`Clip rendered! Clip ID: ${data.clip_id}`);
      navigate(`/export/${data.clip_id}`);
    } else {
      alert('Error rendering clip');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:py-24">
      <div className="max-w-3xl w-full space-y-6 text-center">
        <h2 className="text-2xl font-bold">Clip Editor</h2>
        <p className="text-gray-600">Caption and thumb line for your clip</p>

        <form className="bg-white dark:bg-gray-800 rounded-lg p-6">
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Start Time (s)</label>
            <Input
              type="number"
              name="start"
              value={clip.start}
              onChange={handleTrimChange}
              min="0"
              step="1"
              placeholder="10"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">End Time (s)</label>
            <Input
              type="number"
              name="end"
              value={clip.end}
              onChange={handleTrimChange}
              min="1"
              step="1"
              placeholder="45"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Caption (burned-in)</label>
            <Input
              type="text"
              placeholder="Enter energetic/witty caption here..."
              value={clip.caption}
              onChange={handleCaptionChange}
            />
            <p className="text-xs text-gray-500 mt-1">Keep it short and energetic</p>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Thumb Line (hook headline)</label>
            <Input
              type="text"
              placeholder="Enter hook-style headline ≤100 chars..."
              value={clip.thumb_line}
              onChange={handleThumbLineChange}
            />
            <p className="text-xs text-gray-500 mt-1">Maximum 100 characters</p>
          </div>

          <Button type="submit" onClick={handleExport} disabled={!clip.caption.trim() || !clip.thumb_line.trim()}>
            {clip.caption.trim() && clip.thumb_line.trim() ? 'Render & Export' : 'Fill in all fields'}
          </Button>
        </form>
      </div>
    </div>
  );
}