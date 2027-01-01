import { useState } from "react";
import { SquarePlay, History, Bookmark } from "lucide-react";
import "./layout.css";

const menus = [
  { id: "video", label: "Video", Icon: SquarePlay },
  { id: "history", label: "Riwayat", Icon: History },
  { id: "saved", label: "Tersimpan", Icon: Bookmark },
];

function LeftRail() {
  const [activeMenu, setActiveMenu] = useState("video");

  return (
    <nav className="rail" aria-label="Menu samping">
      {menus.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          className={`rail-button ${activeMenu === id ? "active" : ""}`}
          aria-label={label}
          title={label}
          onClick={() => setActiveMenu(id)}
        >
          <Icon size={22} strokeWidth={1.2} />
        </button>
      ))}
    </nav>
  );
}

export default LeftRail;
