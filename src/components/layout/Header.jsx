import { useState } from "react";
import { Menu, Search, CloudSun, Settings } from "lucide-react";
import "./layout.css";

function Header() {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    const url = `https://www.bing.com/search?q=${encodeURIComponent(query)}`;
    setQuery("");
    window.location.assign(url);
  };

  return (
    <header className="header sticky-top">
      <div className="header-brand">
        <button type="button" className="header-button" aria-label="Menu">
          <Menu size={20} />
        </button>
        <div className="header-logo">
          <img src="/icons/msn-logo.png" alt="" />
          msn
        </div>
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
          autoFocus
        />
      </form>

      <div className="header-actions">
        <div className="header-location">
          <span>Medan</span>
          <CloudSun size={24} color="#f2a33a" />
        </div>
        <Settings size={22} />
        <div className="header-avatar">VW</div>
      </div>
    </header>
  );
}

export default Header;
