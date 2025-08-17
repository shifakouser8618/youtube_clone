import React, { useState } from "react";
import { useParams } from "react-router-dom";
import videos from "../assets/VideoData";
import VideoCard from "../components/VideoCard";

function VideoDetails() {
  const { id } = useParams();
  const video = videos.find((v) => v.id === parseInt(id));

  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);

  if (!video) return <h2 className="mt-5 text-center">Video not found</h2>;

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-lg-8">
          <iframe
            width="100%"
            height="450"
            src={`https://www.youtube.com/embed/${video.videoId}`}  
            title={video.title}
            frameBorder="0"
            allowFullScreen
          ></iframe>

          <h3 className="mt-3">{video.title}</h3>
          <p className="text-muted">{video.channel}</p>

          <div className="d-flex gap-3 mb-3">
            <button className="btn btn-outline-primary" onClick={() => setLikes(likes + 1)}>
              👍 {likes}
            </button>
            <button className="btn btn-outline-danger" onClick={() => setDislikes(dislikes + 1)}>
              👎 {dislikes}
            </button>
            <button className="btn btn-danger">Subscribe</button>
          </div>

          <p>{video.views} • {video.time}</p>

          {/* Comments */}
          <h5 className="mt-4">Comments</h5>
          <ul className="list-group">
            <li className="list-group-item">Awesome content 🚀</li>
            <li className="list-group-item">This helped me a lot 🙌</li>
          </ul>
        </div>

        {/* Related Videos */}
        <div className="col-lg-4">
          <h5>Related Videos</h5>
          {videos.filter((v) => v.id !== video.id).map((v) => (
            <div key={v.id} className="mb-3">
              <VideoCard video={v} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default VideoDetails;
