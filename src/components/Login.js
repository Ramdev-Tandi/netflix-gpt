import { useRef, useState } from "react";
import Header from "./Header";
import { checkValidData } from "../utils/validate";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { USER_AVATAR } from "../utils/constants";
import { BG_URL } from "../utils/constants";

const Login = () => {
    const [isSignInForm, setIsSignInForm] = useState(true);
    const [errorMessage, setErrorMessage] = useState(null);
    const dispatch = useDispatch();

    const name = useRef(null);
    const email = useRef(null);
    const password = useRef(null);

    const handleButtonClick = () => {
        const message = checkValidData(email.current.value, password.current.value);
        setErrorMessage(message);
        if (message) return;

        if (!isSignInForm) {
            createUserWithEmailAndPassword(auth, email.current.value, password.current.value)
                .then((userCredential) => {
                    const user = userCredential.user;
                    updateProfile(user, {
                        displayName: name.current.value,
                        photoURL: USER_AVATAR,
                    }).then(() => {
                        const { uid, email, displayName, photoURL } = auth.currentUser;
                        dispatch(addUser({
                            uid: uid, email: email, displayName: displayName, photoURL: photoURL,
                        }));
                    }).catch((error) => {
                        setErrorMessage(error.message);
                    });
                })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    setErrorMessage(errorCode + "-" + errorMessage);
                });
        }
        else {
            signInWithEmailAndPassword(auth, email.current.value, password.current.value)
                .then((userCredential) => {
                    const user = userCredential.user;
                })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    setErrorMessage(errorCode + "-" + errorMessage);
                });
        }
    };

    const toggleSignInForm = () => {
        setIsSignInForm(!isSignInForm);
    };

    return (
        <div>
            <Header />
            <div className="fixed inset-0 -z-10">
                <img
                    src={BG_URL}
                    alt="logo"
                    className="w-full h-full object-cover"
                />
            </div>
            <form onSubmit={(e) => e.preventDefault()}
                className="w-[90%] sm:w-10/12 md:w-8/12 lg:w-5/12 xl:w-4/12 2xl:w-3/12 
                           absolute p-6 sm:p-8 md:p-10 lg:p-12 
                           bg-black my-20 sm:my-24 md:my-28 lg:my-36 
                           mx-auto right-0 left-0 text-white rounded-lg bg-opacity-80">
                <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl py-2 sm:py-3 md:py-4">
                    {isSignInForm ? "Sign In" : "Sign Up"}
                </h1>

                {!isSignInForm && (
                    <input
                        ref={name}
                        type="text"
                        placeholder="Full Name"
                        className="p-2 sm:p-3 md:p-4 my-2 sm:my-3 md:my-4 w-full bg-gray-700 rounded-lg text-sm sm:text-base"
                    />
                )}

                <input
                    ref={email}
                    type="text"
                    placeholder="Email Address"
                    className="p-2 sm:p-3 md:p-4 my-2 sm:my-3 md:my-4 w-full bg-gray-700 rounded-lg text-sm sm:text-base"
                />

                <input
                    ref={password}
                    type="password"
                    placeholder="Password"
                    className="p-2 sm:p-3 md:p-4 my-2 sm:my-3 md:my-4 w-full bg-gray-700 rounded-lg text-sm sm:text-base"
                />

                <p className="text-red-500 font-bold text-sm sm:text-base md:text-lg py-2">
                    {errorMessage}
                </p>

                <button
                    className="p-2 sm:p-3 md:p-4 my-4 sm:my-5 md:my-6 bg-red-700 w-full rounded-lg text-sm sm:text-base hover:bg-red-800 transition duration-300"
                    onClick={handleButtonClick}
                >
                    {isSignInForm ? "Sign In" : "Sign Up"}
                </button>

                <p className="py-4 sm:py-5 md:py-6 cursor-pointer text-sm sm:text-base hover:underline"
                    onClick={toggleSignInForm}>
                    {isSignInForm ? "New to Netflix? Sign Up Now" : "Already registered? Sign In Now"}
                </p>
            </form>
        </div>
    );
};

export default Login;