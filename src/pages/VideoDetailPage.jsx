import Header from "../components/layout/Header";
import LeftRail from "../components/layout/LeftRail";
import VideoPlayer from "../components/video/VideoPlayer";
import VideoInfo from "../components/video/VideoInfo";
import VideoActions from "../components/video/VideoActions";
import { useState } from "react";
import { videos } from "../data/videos";
import "../components/layout/layout.css";
import "../components/video/video.css";

// Kotak sementara, nanti diganti komponen asli
function Box({ label, height, className = "" }) {
  return (
    <div
      className={`d-flex align-items-center justify-content-center border bg-white rounded-4 ${className}`}
      style={{ height }}
    >
      {label}
    </div>
  );
}

function VideoDetailPage() {
  const [activeId, setActiveId] = useState(null);

  return (
    <>
      <Header />

      <div className="page">
        <LeftRail />

        <main className="page-main">
          {videos.map((video) => (
            <div key={video.id}>
              <VideoPlayer
                video={video}
                isActive={activeId === video.id}
                onPlay={setActiveId}
              />
              <VideoInfo video={video} />
              <VideoActions video={video} />
            </div>
          ))}
        </main>

        <aside className="page-aside">
          <Box label="Iklan" height={250} />
        </aside>
      </div>

      <footer className="fixed-bottom">
        <Box label="Footer" height={40} />
      </footer>
    </>
  );
}

export default VideoDetailPage;
