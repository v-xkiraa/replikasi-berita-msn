import { Link } from "react-router-dom";
import { topNews, sideAd } from "../../data/videos";
import "../layout/layout.css";

function AdCard() {
  return (
    <div className="ad-card">
      <img src={sideAd.image} alt="" />
      <div className="ad-body">
        <div className="ad-title">{sideAd.title}</div>
        <div className="ad-info">
          <span className="ad-badge">Ad</span>
          {sideAd.advertiser}
        </div>
      </div>
    </div>
  );
}

function Sidebar() {
  return (
    <aside className="page-aside sidebar">
      <AdCard />

      <div className="sidebar-sticky">
        <section className="top-news">
          <h2 className="top-news-heading">Berita Teratas</h2>
          {topNews.map((news) => (
            <Link
              key={news.id}
              to={`/video/${news.videoId}`}
              className="top-news-item"
            >
              <div className="top-news-text">
                <div className="top-news-source">{news.source}</div>
                <div className="top-news-title">{news.title}</div>
              </div>
              <img src={news.image} alt="" />
            </Link>
          ))}
        </section>

        <AdCard />
      </div>
    </aside>
  );
}

export default Sidebar;
