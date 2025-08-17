import React from "react";
import VideoCard from "../components/VideoCard";
import videos from "../assets/VideoData.js";

function Home() {
  return (
    <div className="container mt-4">
      <div className="row">
        {videos.map((video) => (
          <div key={video.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
            <VideoCard video={video} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
