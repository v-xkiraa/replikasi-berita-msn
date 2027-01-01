import { Routes, Route, Navigate } from "react-router-dom";
import VideoDetailPage from "./pages/VideoDetailPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<VideoDetailPage />} />
      <Route path="/video/:videoId" element={<VideoDetailPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
