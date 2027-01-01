import { useState } from "react";
import {
  ThumbsUp,
  ThumbsDown,
  Bookmark,
  Share2,
  Ellipsis,
  Info,
} from "lucide-react";
import "./video.css";

function VideoActions({ video }) {
  const [reaction, setReaction] = useState(null);
  const [isSaved, setIsSaved] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const likeCount = video.likes + (reaction === "like" ? 1 : 0);

  // Klik tombol yang sama sekali lagi akan membatalkan
  const toggleReaction = (type) => {
    setReaction(reaction === type ? null : type);
  };

  const handleShare = async () => {
    const url = `${window.location.origin}/video/${video.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      window.prompt("Salin tautan ini:", url);
    }
  };

  return (
    <>
      <div className="actions">
        <button
          type="button"
          onClick={() => toggleReaction("like")}
          aria-label="Suka"
          aria-pressed={reaction === "like"}
        >
          <ThumbsUp
            size={18}
            fill={reaction === "like" ? "currentColor" : "none"}
          />
          {likeCount > 0 && <span>{likeCount}</span>}
        </button>
        <button
          type="button"
          onClick={() => toggleReaction("dislike")}
          aria-label="Tidak suka"
          aria-pressed={reaction === "dislike"}
        >
          <ThumbsDown
            size={18}
            fill={reaction === "dislike" ? "currentColor" : "none"}
          />
        </button>

        <button
          type="button"
          className="actions-right"
          onClick={() => setIsSaved(!isSaved)}
          aria-label="Simpan"
          aria-pressed={isSaved}
        >
          <Bookmark size={18} fill={isSaved ? "currentColor" : "none"} />
        </button>
        <button type="button" onClick={handleShare} aria-label="Bagikan">
          <Share2 size={18} />
          {isCopied && <span>Tautan disalin</span>}
        </button>

        <div className="actions-more">
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Lainnya"
            aria-expanded={isMenuOpen}
          >
            <Ellipsis size={20} />
          </button>
          {isMenuOpen && (
            <div className="actions-menu">
              <button type="button" onClick={() => setIsMenuOpen(false)}>
                Laporkan
              </button>
              <button type="button" onClick={() => setIsMenuOpen(false)}>
                Sembunyikan
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="provider">
        <span>
          Pemutar video dari <strong>{video.source}</strong>
        </span>
        <span className="provider-privacy">
          <Info size={13} /> Kebijakan Privasi
        </span>
      </div>
    </>
  );
}

export default VideoActions;
