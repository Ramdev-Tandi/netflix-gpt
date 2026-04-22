import { useSelector } from "react-redux";
import useMovieTrailer from "../hooks/useMovieTrailer";
import { useState, useEffect } from "react";

const VideoBackground = ({ movieId }) => {
    const trailerVideo = useSelector((store) => store.movies?.trailerVideo);
    useMovieTrailer(movieId);
    
    const [isLoading, setIsLoading] = useState(true);

    // If no trailer video key, don't render video
    if (!trailerVideo?.key) {
        return (
            <div className="w-full aspect-video bg-gradient-to-r from-gray-900 to-black">
                <div className="flex items-center justify-center h-full">
                    <div className="text-white text-center p-4">
                        <p className="text-sm sm:text-base">Loading trailer...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="relative w-full">
            <div className="w-full aspect-video">
                <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${trailerVideo.key}?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&playlist=${trailerVideo.key}`}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>
            
            {/* Dark overlay for better text visibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent pointer-events-none"></div>
        </div>
    );
};

export default VideoBackground;