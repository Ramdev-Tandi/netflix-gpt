import React, { useRef } from "react";
import { useSelector } from "react-redux";
import debounce from "lodash.debounce";
import openai from "../utils/openai";
import lang from "../utils/languageConstants";

const GptSearchBar = () => {
    const langKey = useSelector(store => store.config.lang);
    const searchText = useRef(null);

    const handleGptSearchClick = async () => {
        const searchTextValue = searchText.current.value;
        console.log(searchTextValue);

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
        } catch (error) {
            console.error("An error occurred:", error.message);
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
                        await new Promise(resolve => setTimeout(resolve, delay));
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
        <div className="pt-[10%] flex justify-center">
            <form className="w-1/2 bg-black grid grid-cols-12" onSubmit={(e) => e.preventDefault()}>
                <input
                    ref={searchText}
                    type="text"
                    className="p-4 m-4 col-span-9"
                    placeholder={lang[langKey].gptSearchPlaceholder}
                />
                <button
                    className="col-span-3 m-4 py-2 px-4 bg-red-700 text-white rounded-lg"
                    onClick={debouncedHandleGptSearchClick}
                >
                    {lang[langKey].search}
                </button>
            </form>
        </div>
    );
};

export default GptSearchBar;
