// src/pages/SearchResults.jsx
import React from "react";
import { useParams } from "react-router-dom";
import videos from "../assets/VideoData";
import VideoCard from "../components/VideoCard";

function SearchResults() {
  const { query } = useParams();
  const q = (query || "").toLowerCase();

  const results = videos.filter(v =>
    v.title.toLowerCase().includes(q) ||
    v.channel.toLowerCase().includes(q)
  );

  return (
    <div className="container mt-4">
      <h5>Search results for "<strong>{query}</strong>"</h5>
      <div className="row mt-3">
        {results.length === 0 && <p className="ms-3">No videos found.</p>}
        {results.map(video => (
          <div key={video.id} className="col-lg-4 col-md-6 col-sm-12 mb-4">
            <VideoCard video={video} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchResults;
