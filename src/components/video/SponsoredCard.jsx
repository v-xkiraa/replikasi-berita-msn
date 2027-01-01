import { ExternalLink } from "lucide-react";
import { sponsored } from "../../data/videos";
import "./video.css";

function SponsoredCard() {
  return (
    <a
      className="sponsor"
      href="https://www.booking.com"
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="sponsor-media">
        <img src={sponsored.image} alt={sponsored.title} />
        <span className="sponsor-badge">Bersponsor</span>
        <span className="sponsor-open">
          <ExternalLink size={18} />
        </span>
      </div>

      <div className="sponsor-body">
        <div className="sponsor-advertiser">{sponsored.advertiser}</div>
        <div className="sponsor-title">{sponsored.title}</div>
      </div>
    </a>
  );
}

export default SponsoredCard;
