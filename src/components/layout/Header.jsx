import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  Search,
  CloudSun,
  Settings,
  X,
  House,
  Sun,
  Volleyball,
  Gamepad2,
  Banknote,
  SquarePlay,
} from "lucide-react";
import "./layout.css";

const HOME_URL = "https://www.msn.com/id-id";
const PERSONALIZE_URL = "https://www.msn.com/id-id/feed/personalize";
const SPORTS_URL = "https://www.msn.com/id-id/olahraga";
const GAMES_URL = "https://www.msn.com/id-id/play";
const ECONOMY_URL = "https://www.msn.com/id-id/ekonomi";
const WEATHER_URL =
  "https://www.msn.com/id-id/cuaca/prakiraan/in-Tegal-Sari-Mandala-I,Sumatera-Utara?loc=eyJsIjoiVGVnYWwgU2FyaSBNYW5kYWxhIEkiLCJyIjoiU3VtYXRlcmEgVXRhcmEiLCJjIjoiSW5kb25lc2lhIiwiaSI6IklEIiwiZyI6ImlkLWlkIiwieCI6Ijk4LjcwOTg1NDEyNTk3NjU2IiwieSI6IjMuNTg4OTcxMzc2NDE5MDY3NCJ9&weadegreetype=C&ocid=msnheader&cvid=6b391ed908904d4b8f9398adf5986fdb";
const LOGIN_URL = "https://login.live.com/";

const menuItems = [
  { label: "Temukan", Icon: House, url: HOME_URL },
  { label: "Minat Saya", Icon: Sun, url: PERSONALIZE_URL, divider: true },
  { label: "Olahraga", Icon: Volleyball, url: SPORTS_URL },
  { label: "Game Kasual", Icon: Gamepad2, url: GAMES_URL },
  { label: "Ekonomi", Icon: Banknote, url: ECONOMY_URL },
  { label: "Cuaca", Icon: CloudSun, url: WEATHER_URL },
  { label: "Tonton", Icon: SquarePlay, to: "/", active: true },
];

function Logo() {
  return (
    <a href={HOME_URL} className="header-logo">
      <img src="/icons/msn-logo.png" alt="" />
      msn
    </a>
  );
}

function Drawer({ onClose }) {
  return (
    <>
      <div className="drawer-overlay" onClick={onClose} />
      <nav className="drawer" aria-label="Menu utama">
        <div className="drawer-head">
          <Logo />
          <button
            type="button"
            className="header-button"
            onClick={onClose}
            aria-label="Tutup menu"
          >
            <X size={20} />
          </button>
        </div>

        {menuItems.map(({ label, Icon, url, to, active, divider }) => {
          const className = `drawer-item ${active ? "active" : ""} ${divider ? "divider" : ""}`;
          const content = (
            <>
              <Icon size={20} strokeWidth={1.5} />
              {label}
            </>
          );

          if (to) {
            return (
              <Link key={label} to={to} className={className} onClick={onClose}>
                {content}
              </Link>
            );
          }
          return (
            <a key={label} href={url} className={className}>
              {content}
            </a>
          );
        })}
      </nav>
    </>
  );
}

function SettingsPanel({ language, onChangeLanguage, onClose }) {
  return (
    <div className="settings-panel">
      <div className="settings-head">
        <h2>Pengaturan halaman</h2>
        <button
          type="button"
          className="header-button"
          onClick={onClose}
          aria-label="Tutup pengaturan"
        >
          <X size={18} />
        </button>
      </div>

      <div className="settings-card">
        <label htmlFor="language">Kawasan & bahasa</label>
        <select
          id="language"
          className="form-select"
          value={language}
          onChange={(e) => onChangeLanguage(e.target.value)}
        >
          <option value="id-ID">Indonesia (Bahasa Indonesia)</option>
          <option value="en-US">United States (English)</option>
          <option value="ms-MY">Malaysia (Bahasa Melayu)</option>
        </select>
      </div>

      <div className="settings-card settings-row">
        <span>Personalisasikan umpan berita</span>
        <a href={PERSONALIZE_URL}>Pilih topik</a>
      </div>
    </div>
  );
}

function Header() {
  const [query, setQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [language, setLanguage] = useState("id-ID");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    const url = `https://www.bing.com/search?q=${encodeURIComponent(query)}`;
    setQuery("");
    window.location.assign(url);
  };

  return (
    <>
      <header className="header sticky-top">
        <div className="header-brand">
          <button
            type="button"
            className="header-button"
            aria-label="Menu"
            onClick={() => {
              setIsSettingsOpen(false);
              setIsMenuOpen(true);
            }}
          >
            <Menu size={20} />
          </button>
          <Logo />
        </div>

        <form onSubmit={handleSubmit} className="header-search">
          <Search size={20} />
          <input
            type="text"
            className="header-input"
            placeholder="Cari di web"
            aria-label="Cari di web"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>

        <div className="header-actions">
          <a href={WEATHER_URL} className="header-location">
            <span className="header-city">Medan</span>
            <CloudSun size={24} color="#f2a33a" />
            <span className="header-temp">30°C</span>
          </a>

          <div className="header-settings">
            <button
              type="button"
              className="header-button"
              aria-label="Pengaturan"
              aria-expanded={isSettingsOpen}
              onClick={() => setIsSettingsOpen(!isSettingsOpen)}
            >
              <Settings size={22} />
            </button>
            {isSettingsOpen && (
              <SettingsPanel
                language={language}
                onChangeLanguage={setLanguage}
                onClose={() => setIsSettingsOpen(false)}
              />
            )}
          </div>

          <a href={LOGIN_URL} className="header-login">
            Masuk
          </a>
        </div>
      </header>

      {isMenuOpen && <Drawer onClose={() => setIsMenuOpen(false)} />}
    </>
  );
}

export default Header;
