import { useEffect, useState } from "react";
import { Ellipsis, MessageSquareText, X } from "lucide-react";
import "./layout.css";

const PRIVACY_URL = "https://www.microsoft.com/en-us/privacy/privacystatement";

const menuLinks = [
  {
    label: "Beriklan",
    url: "https://about.ads.microsoft.com/en?s_cid=dig-src_edgedhpfoot",
  },
  {
    label: "Tentang Iklan Kami",
    url: "https://account.microsoft.com/privacy/ad-settings/signedout?silentSignInAttempt=1&ru=https%3A%2F%2Faccount.microsoft.com%2Fprivacy%2Fad-settings%3FsilentSignInAttempt%3D1",
  },
  {
    label: "Bantuan",
    url: "https://support.microsoft.com/en-us/msn/msn-feedback-frequently-asked-questions",
  },
];

// Tautan luar yang dibuka di tab baru
function ExternalAnchor({ href, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

function FeedbackModal({ onClose }) {
  const [category, setCategory] = useState("");
  const [text, setText] = useState("");
  const [includeEmail, setIncludeEmail] = useState(false);
  const [email, setEmail] = useState("");
  const [isSent, setIsSent] = useState(false);

  const canSend = category && text.trim() && (!includeEmail || email.trim());

  const handleSubmit = (e) => {
    e.preventDefault();
    if (canSend) setIsSent(true);
  };

  return (
    <>
      <div
        className="modal d-block"
        role="dialog"
        aria-modal="true"
        aria-labelledby="feedback-title"
      >
        <div className="modal-dialog modal-dialog-centered feedback-dialog">
          <form className="modal-content feedback" onSubmit={handleSubmit}>
            <button
              type="button"
              className="feedback-close"
              onClick={onClose}
              aria-label="Tutup"
            >
              <X size={24} />
            </button>
            <h2 className="feedback-title" id="feedback-title">
              Bantu kami meningkatkan pengalaman Anda
            </h2>

            {isSent ? (
              <p>Terima kasih atas masukan Anda!</p>
            ) : (
              <>
                <label className="feedback-label required" htmlFor="category">
                  Kategori umpan balik
                </label>
                <select
                  id="category"
                  className="form-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="" disabled>
                    Pilih Kategori
                  </option>
                  <option value="video">Video</option>
                  <option value="iklan">Iklan</option>
                  <option value="tampilan">Tampilan halaman</option>
                  <option value="lainnya">Lainnya</option>
                </select>

                <label className="feedback-label required" htmlFor="message">
                  Umpan balik Anda
                </label>
                <textarea
                  id="message"
                  className="form-control"
                  rows="5"
                  placeholder="Tulis tanggapan Anda di sini. Jangan cantumkan informasi pribadi."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />

                <label className="feedback-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={includeEmail}
                    onChange={(e) => setIncludeEmail(e.target.checked)}
                  />
                  Sertakan alamat email
                </label>

                <label className="feedback-label" htmlFor="email">
                  Alamat email
                </label>
                <input
                  id="email"
                  type="email"
                  className="form-control"
                  placeholder="Masukkan alamat email yang valid"
                  value={email}
                  disabled={!includeEmail}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <p className="feedback-note">
                  Ini form simulasi untuk tugas kuliah. Masukan Anda tidak
                  dikirim atau disimpan ke mana pun.
                </p>
                <ExternalAnchor href={PRIVACY_URL} className="feedback-privacy">
                  Pernyataan Privasi Microsoft
                </ExternalAnchor>
              </>
            )}

            <div className="feedback-buttons">
              <button
                type="button"
                className="feedback-cancel"
                onClick={onClose}
              >
                Tutup
              </button>
              {!isSent && (
                <button
                  type="submit"
                  className="feedback-send"
                  disabled={!canSend}
                >
                  Kirim
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
      <div className="modal-backdrop show feedback-backdrop" />
    </>
  );
}

function Footer() {
  const [isVisible, setIsVisible] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsVisible(currentY < lastY || currentY <= 0);
      setIsMenuOpen(false);
      lastY = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <footer className={`footer ${isVisible ? "" : "footer-hidden"}`}>
        <ExternalAnchor href="https://www.microsoft.com/id-id/">
          © {new Date().getFullYear()} Microsoft
        </ExternalAnchor>

        <div className="footer-links">
          <ExternalAnchor href={PRIVACY_URL} className="footer-privacy">
            Privasi dan Cookie
          </ExternalAnchor>
          <ExternalAnchor
            href="https://www.microsoft.com/en-us/servicesagreement/"
            className="footer-terms"
          >
            Ketentuan Penggunaan
          </ExternalAnchor>

          <div className="footer-more">
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Lainnya"
              aria-expanded={isMenuOpen}
            >
              <Ellipsis size={22} />
            </button>
            {isMenuOpen && (
              <div className="footer-menu">
                {menuLinks.map((link) => (
                  <ExternalAnchor
                    key={link.label}
                    href={link.url}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </ExternalAnchor>
                ))}
              </div>
            )}
          </div>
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
