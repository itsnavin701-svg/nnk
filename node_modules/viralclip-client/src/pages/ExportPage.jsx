import { useState, useParams, useNavigate } from 'react';
import { Button } from '@/components/ui';

export default function ExportPage() {
  const { clipId } = useParams();
  const [renderStatus, setRenderStatus] = useState('idle');
  const [downloadUrl, setDownloadUrl] = useState(null);
  const navigate = useNavigate();

  const checkRenderStatus = async () => {
    try {
      const res = await fetch(`/api/render/${clipId}`);
      const data = await res.json();
      setRenderStatus(data.status || 'processing');

      if (data.download_url) {
        setDownloadUrl(data.download_url);
      }

      if (data.status === 'completed') {
        // Could auto-download or show success
      }
    } catch (err) {
      console.error('Render status check failed');
    }
  };

  useEffect(() => {
    const interval = setInterval(checkRenderStatus, 2000);
    checkRenderStatus(); // Initial check
    return () => clearInterval(interval);
  }, [clipId]);

  const handleDownload = () => {
    if (downloadUrl) {
      window.location.href = downloadUrl;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:py-24">
      <div className="max-w-3xl w-full space-y-6 text-center">
        <h2 className="text-2xl font-bold">Render Clip</h2>
        <p className="text-gray-600">Rendering vertical clip with captions...</p>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
          <p className="text-sm text-gray-500">Status: {renderStatus}</p>
          {renderStatus === 'processing' && (
            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden mt-2">
              <div
                className="h-full bg-primary w-{{renderStatus === 'processing' ? '50' : '0'}}"
                style={{ width: '50%' }}
              ></div>
            </div>
          )}

          {renderStatus === 'completed' && (
            <div className="mt-4">
              <p className="text-green-600">Render complete!</p>
              <a
                href={downloadUrl}
                download="viralclip-clip.mp4"
                className="mt-3 text-primary underline"
              >
                Download MP4
              </a>
            </div>
          )}

          {renderStatus === 'failed' && (
            <p className="text-red-600 mt-2">Render failed</p>
          )}
        </div>
      </div>
    </div>
  );
}