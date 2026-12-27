import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/import" element={<ImportPage />} />
      <Route path="/transcribe/:jobId" element={<TranscribePage />} />
      <Route path="/clips/:jobId" element={<ClipsPage />} />
      <Route path="/edit/:clipId" element={<EditPage />} />
      <Route path="/export/:clipId" element={<ExportPage />} />
      <Route path="/publish/:clipId" element={<PublishPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
    </Routes>
  </BrowserRouter>
);