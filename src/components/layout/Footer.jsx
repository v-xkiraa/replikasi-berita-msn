import { useEffect, useState } from "react";
import { Ellipsis, MessageSquareText } from "lucide-react";
import "./layout.css";

function FeedbackModal({ onClose }) {
  const [text, setText] = useState("");
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) setIsSent(true);
  };

  return (
    <>
      <div
        className="modal d-block"
        role="dialog"
        aria-modal="true"
        aria-labelledby="feedback-title"
      >
        <div className="modal-dialog modal-dialog-centered">
          <form className="modal-content" onSubmit={handleSubmit}>
            <div className="modal-header">
              <h5 className="modal-title" id="feedback-title">
                Umpan Balik
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
                aria-label="Tutup"
              />
            </div>
            <div className="modal-body">
              {isSent ? (
                <p className="mb-0">Terima kasih atas masukanmu!</p>
              ) : (
                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Tulis masukanmu"
                  aria-label="Masukan"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
              )}
            </div>
            {!isSent && (
              <div className="modal-footer">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={!text.trim()}
                >
                  Kirim
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
      <div className="modal-backdrop show" />
    </>
  );
}

function Footer() {
  const [isVisible, setIsVisible] = useState(true);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsVisible(currentY < lastY || currentY <= 0);
      lastY = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <footer className={`footer ${isVisible ? "" : "footer-hidden"}`}>
        <span>© 2027     Microsoft</span>
        <div className="footer-links">
          <span className="footer-privacy">Privasi dan Cookie</span>
          <span className="footer-terms">Ketentuan Penggunaan</span>
          <Ellipsis size={22} />
        </div>
      </footer>

      <button
        type="button"
        className="footer-feedback"
        onClick={() => setIsFeedbackOpen(true)}
      >
        <MessageSquareText size={16} />
        Umpan Balik
      </button>

      {isFeedbackOpen && (
        <FeedbackModal onClose={() => setIsFeedbackOpen(false)} />
      )}
    </>
  );
}

export default Footer;
