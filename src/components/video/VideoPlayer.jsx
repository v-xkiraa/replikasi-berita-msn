import { useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Captions,
  Maximize,
  Settings,
} from "lucide-react";
import "./video.css";

const formatTime = (seconds) => {
  const m = Math.floor(seconds / 60);
  const s = String(Math.floor(seconds % 60)).padStart(2, "0");
  return `${m}:${s}`;
};

function VideoPlayer({ video, isActive, onPlay }) {
  const boxRef = useRef(null);
  const videoRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [showCaptions, setShowCaptions] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Putar kalau dipilih user, jeda kalau video lain yang dipilih
  useEffect(() => {
    const player = videoRef.current;
    if (isActive) {
      player.play().catch(() => {});
    } else {
      player.pause();
    }
  }, [isActive]);

  const togglePlay = () => {
    const player = videoRef.current;
    if (!isActive) {
      onPlay(video.id);
    } else if (player.paused) {
      player.play().catch(() => {});
    } else {
      player.pause();
    }
  };

  const handleSeek = (e) => {
    const time = Number(e.target.value);
    videoRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      boxRef.current.requestFullscreen?.();
    }
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className={`player ${isPlaying ? "" : "is-paused"}`} ref={boxRef}>
      <video
        ref={videoRef}
        className="player-video"
        src={video.src}
        poster={video.poster}
        muted={isMuted}
        preload="metadata"
        playsInline
        onClick={togglePlay}
        onPlay={() => {
          setIsPlaying(true);
          setHasStarted(true);
        }}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(e) => setCurrentTime(e.target.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.target.duration)}
      />

      <div className={`player-top ${hasStarted ? "player-hover" : ""}`}>
        <span className="player-channel">{video.source.charAt(0)}</span>
        <div className="player-heading">
          <div className="player-title">{video.title}</div>
          <div className="player-source">{video.source}</div>
        </div>
        {hasStarted && <Settings size={26} />}
      </div>

      {!hasStarted && (
        <button type="button" className="player-big" onClick={togglePlay}>
          <Play size={36} fill="currentColor" />
          <span>{video.duration}</span>
        </button>
      )}

      {hasStarted && (
        <>
          <button
            type="button"
            className="player-center player-hover"
            onClick={togglePlay}
            aria-label="Putar atau jeda"
          >
            {isPlaying ? (
              <Pause size={40} fill="currentColor" />
            ) : (
              <Play size={40} fill="currentColor" />
            )}
          </button>

          {showCaptions && <div className="player-caption">{video.title}</div>}

          <div className="player-controls player-hover">
            <div className="player-timeline">
              <div className="player-time">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
              <input
                type="range"
                min="0"
                max={duration || 0}
                step="0.1"
                value={currentTime}
                onChange={handleSeek}
                style={{ "--progress": `${progress}%` }}
                aria-label="Posisi video"
              />
            </div>

            <button
              type="button"
              onClick={() => setIsMuted(!isMuted)}
              aria-label="Suara"
            >
              {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
            </button>
            <button
              type="button"
              onClick={() => setShowCaptions(!showCaptions)}
              aria-label="Subtitle"
            >
              <Captions size={24} />
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label="Layar penuh"
            >
              <Maximize size={24} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default VideoPlayer;
