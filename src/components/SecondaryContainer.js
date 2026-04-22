import { useSelector } from "react-redux";
import MovieList from "./MovieList";

const SecondaryContainer = () => {
    const movies = useSelector((store) => store.movies);

    if (!movies?.nowPlayingMovies) return null;

    return (
        <div className="bg-black w-full pb-8 sm:pb-12 md:pb-16">
            {/* Responsive spacing - no negative margin on mobile */}
            <div className="relative z-20 -mt-16 sm:-mt-24 md:-mt-32 lg:-mt-40 xl:-mt-48">
                <div className="px-3 sm:px-6 md:px-8 lg:px-12">
                    <MovieList title="Now Playing" movies={movies.nowPlayingMovies} />
                    <MovieList title="Popular" movies={movies.PopularMovies} />
                    <MovieList title="Trending Now" movies={movies.nowPlayingMovies} />
                    <MovieList title="Upcoming Movies" movies={movies.nowPlayingMovies} />
                    <MovieList title="Horror Movies" movies={movies.nowPlayingMovies} />
                    <MovieList title="Top Rated" movies={movies.nowPlayingMovies} />
                </div>
            </div>
        </div>
    );
};

export default SecondaryContainer;