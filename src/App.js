import { Routes, Route, Navigate } from "react-router-dom";
import ForYouPage from "./pages/ForYouPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<ForYouPage />} />
      <Route path="/video/:videoId" element={<ForYouPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes> 
  );
}

export default App;
