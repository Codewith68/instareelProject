import Video from "@/components/molecules/video/Video";
import useFetchAllVideos from "@/hooks/apis/useFetchAllVideos";
import React, { useEffect, useState } from "react";

function Reel() {
  const [activeVideoId, setActiveVideoId] = useState(null);
  const [videoDownloaded, setVideoDownloaded] = useState([]);
  const [isMuted, setIsMuted] = useState(true);

  const { videos, isvideoError, isvideoFetching, isvideoFetched } =
    useFetchAllVideos();

  useEffect(() => {
    if (isvideoFetched) {
      setVideoDownloaded(videos);
    }
  }, [videos, isvideoFetched]);

  useEffect(() => {
    if (!videoDownloaded.length) {
      return;
    }

    setActiveVideoId((currentId) => currentId ?? videoDownloaded[0].id);
  }, [videoDownloaded]);

  if (isvideoFetching) {
    return <div className="reel-feedback">Loading reels...</div>;
  }

  if (isvideoError) {
    return <div className="reel-feedback">Something went wrong.</div>;
  }

  if (!isvideoFetched) {
    return <div className="reel-feedback">No data.</div>;
  }

  if (videoDownloaded.length === 0) {
    return <div className="reel-feedback">No videos found.</div>;
  }

  return (
    <div className="reel-shell">
      <div className="reel-feed">
        {videoDownloaded.map((currentVideo, index) => (
        <Video
          key={currentVideo.id}
          video={currentVideo}
          index={index}
          url={currentVideo.url}
          id={currentVideo.id}
          caption={currentVideo.caption}
          activeVideoId={activeVideoId}
          setActiveVideoId={setActiveVideoId}
          isMuted={isMuted}
          setIsMuted={setIsMuted}
        />
      ))}
      </div>
    </div>
  );
}

export default Reel;
