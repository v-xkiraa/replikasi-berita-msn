import { useState } from "react";
import { Plus, Check } from "lucide-react";
import "./video.css";

function VideoInfo({ video }) {
  const [isFollowing, setIsFollowing] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="info">
      <div className="info-source">
        <span className="info-logo">{video.source.charAt(0)}</span>
        <span>{video.source}</span>
        <button
          type="button"
          className="info-follow"
          onClick={() => setIsFollowing(!isFollowing)}
          aria-pressed={isFollowing}
        >
          {isFollowing ? <Check size={14} /> : <Plus size={14} />}
          {isFollowing ? "Mengikuti" : "Ikuti"}
        </button>
        <span className="info-age">{video.age}</span>
      </div>

      <h2 className="info-title">{video.title}</h2>

      <div className={`info-desc ${isExpanded ? "expanded" : ""}`}>
        <p>{video.description}</p>
        <button type="button" onClick={() => setIsExpanded(!isExpanded)}>
          {isExpanded ? "Lihat lebih sedikit" : "Lihat lebih banyak"}
        </button>
      </div>
    </div>
  );
}

export default VideoInfo;
