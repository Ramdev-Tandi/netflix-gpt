const VideoTitle = ({ title, overview }) => {
    return (
        <div className="absolute top-0 left-0 w-full h-full z-20 pointer-events-none">
            <div className="flex flex-col justify-center h-full pb-2 sm:pb-5 md:pb-10 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 pointer-events-auto">
                <div className="max-w-full xl:max-w-[50%]">
                    <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold text-white mb-2 sm:mb-3 md:mb-4 leading-tight drop-shadow-lg">
                        {title}
                    </h1>

                    <p className="text-gray-200 text-xs sm:text-sm md:text-base lg:text-lg mb-3 sm:mb-4 md:mb-5 lg:mb-6 line-clamp-2 sm:line-clamp-3 md:line-clamp-4 lg:line-clamp-none max-w-full lg:max-w-[80%] drop-shadow-md">
                        {overview}
                    </p>

                    <div className="flex flex-row gap-2 sm:gap-3 md:gap-4">
                        <button className="bg-white text-black px-3 sm:px-4 md:px-5 lg:px-6 py-1.5 sm:py-2 md:py-2.5 rounded-md sm:rounded-lg text-xs sm:text-sm md:text-base lg:text-lg font-semibold hover:bg-gray-200 transition-all duration-200 shadow-lg">
                            Play
                        </button>
                        <button className="bg-gray-600/70 backdrop-blur-sm text-white px-3 sm:px-4 md:px-5 lg:px-6 py-1.5 sm:py-2 md:py-2.5 rounded-md sm:rounded-lg text-xs sm:text-sm md:text-base lg:text-lg font-semibold hover:bg-gray-500/70 transition-all duration-200 shadow-lg">
                            More Info
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VideoTitle;