
import React from "react";
import { Link } from "react-router-dom";
import "./VideoCard.css";

function VideoCard({ video }) {
  if (!video) return null;
  return (
    <Link to={`/video/${video.id}`} className="card text-dark text-decoration-none">
      <img src={video.thumbnail} className="card-img-top" alt={video.title} />
      <div className="card-body">
        <h6 className="card-title mb-1">{video.title}</h6>
        <p className="card-text text-muted mb-1">{video.channel}</p>
        <p className="card-text text-muted">{video.views} • {video.time}</p>
      </div>
    </Link>
  );
}

export default VideoCard;
