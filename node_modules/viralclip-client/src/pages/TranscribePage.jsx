import { useState, useEffect, useParams } from 'react';
import { Button } from '@/components/ui';

export default function TranscribePage() {
  const { jobId } = useParams();
  const [progress, setProgress] = useState(0);
  const [transcript, setTranscript] = useState([]);
  const [status, setStatus] = useState('queued');

  useEffect(() => {
    if (!jobId) return;

    // Poll job status
    const interval = setInterval(async () => {
      try {
        const res = await fetch(`/api/job/${jobId}`);
        const data = await res.json();
        setProgress(data.progress || 0);
        setStatus(data.status || 'queued');

        if (data.result?.transcript) {
          setTranscript(data.result.transcript);
          clearInterval(interval);
        }

        if (data.status === 'failed' || data.status === 'completed') {
          clearInterval(interval);
        }
      } catch (err) {
        clearInterval(interval);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [jobId]);

  if (!jobId) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:py-24">
      <div className="max-w-2xl w-full space-y-6 text-center">
        <div>
          <h2 className="text-2xl font-bold">Transcription</h2>
          <p className="text-gray-600">Converting speech to text...</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
          <p className="text-sm text-gray-500">{status}</p>
          <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary w-{{progress}}"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-500 mt-1">{{progress}}%</p>
        </div>

        {transcript.length > 0 && (
          <div className "mt-8">
            <h3 className="text-xl font-bold">Transcript Segments</h3>
            <div className="h-96 overflow-y-auto space-y-2">
              {transcript.map((seg, i) => (
                <div key={i} className="p-3 bg-gray-50 rounded">
                  <p className="text-sm">{seg.text}</p>
                  <p className="text-xs text-gray-400">({seg.start}s - {seg.end}s)</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}