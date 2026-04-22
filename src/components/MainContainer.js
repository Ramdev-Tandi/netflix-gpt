import { useSelector } from "react-redux";
import VideoTitle from "./VideoTitle";
import VideoBackground from "./VideoBackground";

const MainContainer = () => {
    const movies = useSelector((store) => store.movies?.nowPlayingMovies);
    if (movies === null) return;  //second think is if(!movies) return; same think 

    const mainMovie = movies[0];
    // console.log(mainMovie);

    const { original_title, overview, id } = mainMovie;
    return (
        <div className="relative z-0 -mt-7 sm:mt-2 md:mt-0">
            <VideoTitle title={original_title} overview={overview} />
            <VideoBackground movieId={id} />
        </div>
    );
};

export default MainContainer;