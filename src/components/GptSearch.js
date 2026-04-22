import GptMoviesSuggestion from "./GptMoviesSuggestion";
import GptSearchBar from "./GptSearchBar";
import { BG_URL } from "../utils/constants";

const GptSearch = () => {
    return (
        <div className="relative min-h-screen w-full overflow-x-hidden">
            {/* Background Image */}
            <div className="fixed inset-0 z-10">
                <img 
                    src={BG_URL} 
                    alt="background" 
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60"></div>
            </div>
            
            {/* Content */}
            <div className="relative z-10 pt-20 sm:pt-24 md:pt-28 lg:pt-32">
                <GptSearchBar />
                <GptMoviesSuggestion />
            </div>
        </div>
    );
};

export default GptSearch;