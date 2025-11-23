import { useEffect, useState } from 'react'
import axios from 'axios'

const VideoComponent = () => {
    const [videos, setVideos] = useState([]);

    const fetchYouTube = async () => {
        try {
            const res = await axios.get("https://www.googleapis.com/youtube/v3/search", {
                params: {
                    key: process.env.REACT_APP_YT_API_KEY,
                    part: "snippet",
                    maxResults: 12,
                    q: "nature videos"
                }
            });
            setVideos(res.data.items);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        fetchYouTube();
    }, []);

    return (
        <div className="container">
            <div className="row text-white">
                {videos.map((video, index) => (
                    <div key={index} className="col-12 col-sm-6 col-md-4 p-2 mb-4 videos-content">
                        <iframe
                            width="100%"
                            height="200"
                            className=" key-frame"
                            src={`https://www.youtube.com/embed/${video.id.videoId}`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                        <div className="ms-2 tag-content-wrapper">
                            <p className="fw-bold m-0 tags-content">{video.snippet.title}</p>
                            <p className="text-grey m-0 tags-content">{video.snippet.channelTitle}</p>
                            <p className="text-grey m-0 tags-content">published in {video.snippet.publishedAt.split("-")[0]}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default VideoComponent
