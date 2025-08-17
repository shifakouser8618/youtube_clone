import React from "react";
import { useLocation } from "react-router-dom";
import videos from "../assets/VideoData";
import VideoCard from "../components/VideoCard";

function CategoryPage() {
  const location = useLocation();
  const category = location.pathname.replace("/", ""); // e.g. "/music" → "music"

  const filteredVideos = videos.filter(
    (v) => v.category.toLowerCase() === category.toLowerCase()
  );

  return (
    <div className="container mt-4">
      <h3>{category.charAt(0).toUpperCase() + category.slice(1)} Videos</h3>
      <div className="row mt-3">
        {filteredVideos.length ? (
          filteredVideos.map((video) => (
            <div key={video.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
              <VideoCard video={video} />
            </div>
          ))
        ) : (
          <p>No videos found in this category</p>
        )}
      </div>
    </div>
  );
}

export default CategoryPage;
