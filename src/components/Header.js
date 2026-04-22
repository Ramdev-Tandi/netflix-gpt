import { onAuthStateChanged, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../utils/firebase";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { addUser, removeUser } from "../utils/userSlice";
import { LOGO, SUPPORTED_LANGUAGES } from "../utils/constants";
import { toggleGptSearchView } from "../utils/gptSlice";
import { changeLanguage } from "../utils/configSlice";

const Header = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const user = useSelector((store) => store.user);
    const showGptSearch = useSelector((store) => store.gpt.showGptSearch);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleSignOut = () => {
        signOut(auth).then(() => {
        }).catch((error) => {
            navigate("/error");
        });
    }

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                const { uid, email, displayName, photoURL } = user;
                dispatch(addUser({ uid: uid, email: email, displayName: displayName, photoURL: photoURL }));
                navigate("/browse");
            } else {
                dispatch(removeUser());
                navigate("/");
            }
        });
        return () => unsubscribe();
    }, []);

    const handleGptSearchClick = () => {
        dispatch(toggleGptSearchView());
    };

    const handleLanguageChange = (e) => {
        dispatch(changeLanguage(e.target.value));
    };

    return (
        <div className="relative sm:absolute w-full px-4 sm:px-6 md:px-8 py-2 bg-gradient-to-b from-black z-20 flex flex-wrap justify-between items-center">
            <img
                className="w-28 sm:w-32 md:w-36 lg:w-44"
                src={LOGO}
                alt="logo"
            />

            {user && (
                <>
                    {/* Mobile Menu Button */}
                    <button
                        className="block md:hidden text-white text-2xl"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        ☰
                    </button>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-2 lg:gap-4">
                        {showGptSearch && (
                            <select
                                className="p-1 lg:p-2 bg-gray-900 text-white rounded text-sm lg:text-base"
                                onChange={handleLanguageChange}
                            >
                                {SUPPORTED_LANGUAGES.map((lang) => (
                                    <option key={lang.identifier} value={lang.identifier}>
                                        {lang.name}
                                    </option>
                                ))}
                            </select>
                        )}

                        <button
                            className="px-3 py-1 lg:px-4 lg:py-2 bg-purple-800 text-white rounded-lg text-sm lg:text-base hover:bg-purple-700 transition duration-300"
                            onClick={handleGptSearchClick}
                        >
                            {showGptSearch ? "Homepage" : "GPT Search"}
                        </button>

                        <img
                            className="w-8 h-8 lg:w-10 lg:h-10 rounded-full object-cover"
                            alt="usericon"
                            src={user?.photoURL}
                        />

                        <button
                            onClick={handleSignOut}
                            className="font-bold text-white text-sm lg:text-base hover:text-gray-300 transition duration-300"
                        >
                            (Sign Out)
                        </button>
                    </div>

                    {/* Mobile Navigation */}
                    {isMenuOpen && (
                        <div className="absolute top-full left-0 right-0 bg-black bg-opacity-95 p-4 flex flex-col gap-3 md:hidden">
                            {showGptSearch && (
                                <div className="relative z-50">
                                    <select
                                        className="p-2 bg-gray-900 text-white rounded text-sm"
                                        onChange={handleLanguageChange}
                                    >
                                        {SUPPORTED_LANGUAGES.map((lang) => (
                                            <option key={lang.identifier} value={lang.identifier}>
                                                {lang.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <button
                                className="px-4 py-2 bg-purple-800 text-white rounded-lg text-sm hover:bg-purple-700 transition duration-300"
                                onClick={handleGptSearchClick}
                            >
                                {showGptSearch ? "Homepage" : "GPT Search"}
                            </button>

                            <div className="flex items-center gap-3">
                                <img
                                    className="w-10 h-10 rounded-full object-cover"
                                    alt="usericon"
                                    src={user?.photoURL}
                                />
                                <button
                                    onClick={handleSignOut}
                                    className="font-bold text-white text-sm hover:text-gray-300 transition duration-300"
                                >
                                    Sign Out
                                </button>
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    )
};

export default Header;