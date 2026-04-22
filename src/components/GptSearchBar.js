import React, { useRef, useState } from "react";
import { useSelector } from "react-redux";
import debounce from "lodash.debounce";
import openai from "../utils/openai";
import lang from "../utils/languageConstants";

const GptSearchBar = () => {
    const langKey = useSelector(store => store.config.lang);
    const searchText = useRef(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleGptSearchClick = async () => {
        const searchTextValue = searchText.current.value.trim();
        
        if (!searchTextValue) {
            setError("Please enter a movie search query");
            return;
        }

        console.log(searchTextValue);
        setIsLoading(true);
        setError(null);

        const gptQuery =
            "Act as a Movie Recommendation system and suggest some movies for the query: " +
            searchTextValue +
            ". only give me names of 5 movies, comma separated like the example result given ahead. Example Result: Gadar, Sholay, Don, Golmaal, Koi Mil Gaya";

        try {
            const gptResults = await makeRequestWithRetry(gptQuery);
            if (!gptResults.choices) {
                throw new Error("No choices returned from GPT");
            }
            console.log(gptResults.choices[0].message.content);
            // Dispatch action to store movie suggestions
        } catch (error) {
            console.error("An error occurred:", error.message);
            setError(error.message || "Something went wrong. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const makeRequestWithRetry = async (gptQuery, retries = 3, delay = 1000) => {
        for (let i = 0; i < retries; i++) {
            try {
                const gptResults = await openai.chat.completions.create({
                    messages: [{ role: "user", content: gptQuery }],
                    model: "gpt-3.5-turbo",
                });
                return gptResults;
            } catch (error) {
                if (error.response && error.response.status === 429) {
                    console.warn(`Retry attempt ${i + 1} due to rate limit`);
                    if (i < retries - 1) {
                        await new Promise(resolve => setTimeout(resolve, delay * (i + 1)));
                    } else {
                        throw new Error("Too many requests, please try again later.");
                    }
                } else {
                    throw error;
                }
            }
        }
    };

    const debouncedHandleGptSearchClick = debounce(handleGptSearchClick, 300);

    return (
        <div className="container mx-auto px-3 sm:px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
                <form 
                    className="w-full bg-black/80 backdrop-blur-md rounded-xl shadow-2xl p-3 sm:p-4 md:p-6"
                    onSubmit={(e) => e.preventDefault()}
                >
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                        {/* Input Field */}
                        <div className="flex-1">
                            <input
                                ref={searchText}
                                type="text"
                                className="w-full p-3 sm:p-4 text-sm sm:text-base bg-gray-800 text-white rounded-lg border border-gray-600 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-all duration-200"
                                placeholder={lang[langKey]?.gptSearchPlaceholder || "Search for movies..."}
                                disabled={isLoading}
                            />
                        </div>
                        
                        <button
                            className="px-4 sm:px-6 md:px-8 py-3 sm:py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg font-semibold hover:from-red-700 hover:to-red-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-w-[100px] sm:min-w-[120px]"
                            onClick={debouncedHandleGptSearchClick}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    <span>Loading...</span>
                                </>
                            ) : (
                                <span>{lang[langKey]?.search || "Search"}</span>
                            )}
                        </button>
                    </div>
                    
                    {/* Error Message */}
                    {error && (
                        <div className="mt-3 p-2 sm:p-3 bg-red-500/20 border border-red-500 rounded-lg">
                            <p className="text-red-400 text-xs sm:text-sm text-center">{error}</p>
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
};

export default GptSearchBar;