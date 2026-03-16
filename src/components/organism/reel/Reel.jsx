import Video from "@/components/molecules/video/Video";
import useFetchAllVideos from "@/hooks/apis/useFetchAllVideos";
import React, { useEffect, useState } from "react";

function Reel() {
  const [playing, setPlaying] = useState(1);
  const [videoDownloaded, setVideoDownloaded] = useState([]);

  const { videos, isvideoError, isvideoFetching, isvideoFetched } =
    useFetchAllVideos();

  useEffect(() => {
    if (isvideoFetched) {
      setVideoDownloaded(videos);
    }
  }, [videos, isvideoFetched]);

  if (isvideoFetching) {
    return <div>loading...</div>;
  }

  if (isvideoError) {
    return <div>error</div>;
  }

  if (!isvideoFetched) {
    return <div>no data</div>;
  }

  if (videoDownloaded.length === 0) {
    return <div>no videos found</div>;
  }

  return (
    <div className="App">
      {videoDownloaded.map((currentVideo) => (
        <Video
          key={currentVideo.id}
          url={currentVideo.url}
          id={currentVideo.id}
          caption={currentVideo.caption}
          playing={playing}
          setPlaying={setPlaying}
        />
      ))}
    </div>
  );
}

export default Reel;
