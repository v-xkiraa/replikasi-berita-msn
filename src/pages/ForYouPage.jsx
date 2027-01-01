import Header from "../components/layout/Header";
import LeftRail from "../components/layout/LeftRail";
import Sidebar from "../components/layout/Sidebar";
import Footer from "../components/layout/Footer";
import VideoPlayer from "../components/video/VideoPlayer";
import VideoInfo from "../components/video/VideoInfo";
import VideoActions from "../components/video/VideoActions";
import SponsoredCard from "../components/video/SponsoredCard";
import { Fragment, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { videos } from "../data/videos";
import "../components/layout/layout.css";
import "../components/video/video.css";

function ForYouPage() {
  const [activeId, setActiveId] = useState(null);
  const { videoId } = useParams();

  const selected = videos.find((v) => v.id === videoId);
  const orderedVideos = selected
    ? [selected, ...videos.filter((v) => v.id !== videoId)]
    : videos;

  useEffect(() => {
    setActiveId(null);
    window.scrollTo(0, 0);
  }, [videoId]);

  return (
    <>
      <Header />

      <div className="page">
        <LeftRail />

        <main className="page-main">
          {orderedVideos.map((video, index) => (
            <Fragment key={video.id}>
              <div>
                <VideoPlayer
                  video={video}
                  isActive={activeId === video.id}
                  onPlay={setActiveId}
                />
                <VideoInfo video={video} />
                <VideoActions video={video} />
              </div>
              {index === 2 && <SponsoredCard />}
            </Fragment>
          ))}
        </main>

        <Sidebar />
      </div>

      <Footer />
    </>
  );
}

export default ForYouPage;
