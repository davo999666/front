import React, {useEffect, useState} from 'react';
import {useNavigate} from "react-router-dom";
import {useGoogleLoginMutation, useLoginMutation} from "../../api/apiUser.ts";
import {createToken} from "../../utils/const.ts";
import Cookies from "js-cookie";
import {setStations} from "../../features/stationSlice.ts";
import type {GoogleCredentialResponse} from "../../types/interface.ts";
import {socket} from "../../api/socket.ts";
import {useAppDispatch} from "../../store/hooks.ts";



const SignIn = () => {
    const [Username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [login, { isLoading }] = useLoginMutation();
    const navigate = useNavigate();
    const [googleLogin] = useGoogleLoginMutation();
    const dispatch = useAppDispatch();

    useEffect(() => {
        if (!window.google) return;

        window.google.accounts.id.initialize({
            client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
            callback: handleGoogleResponse,
        });

        const btn = document.getElementById("googleBtn");
        if (btn) {
            window.google.accounts.id.renderButton(btn, {
                theme: "outline",
                size: "large",
            });
        }
    }, []);

    const handleGoogleResponse = async (response: GoogleCredentialResponse) => {
        // const googleToken = response.credential;
        const googleToken = response.credential;
        console.log("Google token:", response.credential);
        console.log(response)
        console.log(location.origin);

        const result = await googleLogin({ googleToken }).unwrap();
        console.log(result)
        //
        // Cookies.set("tokenHase", result.tokenHase, { expires: 1 });
        // Cookies.set("token", result.token, { expires: 1 });
        // Cookies.set("login", result.user.login, { expires: 1 });

        navigate("/");
    };


    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {

        e.preventDefault();
        try {
            const token = createToken(Username, password);
            const result = await login({ login: Username, password }).unwrap();
            Cookies.set("tokenHase", result.tokenHase, { expires: 1 });
            Cookies.set("token", token, { expires: 1 });
            Cookies.set("login", result.foundUser.login, { expires: 1 });
            window.dispatchEvent(new Event("tokenChange"));
            navigate("/");
            alert(`Welcome ${result.fullName || Username}`);
            if (result) {
                socket.emit("getStations", token);
                socket.on("stations", (stations) => {
                    dispatch(setStations(stations));
                });
            }
        } catch (err) {
            console.error("Login failed:", err);
            alert("Login failed ❌");
        }
    };
    const handleForgetPassword = async (e: React.MouseEvent<HTMLParagraphElement | HTMLButtonElement>
    ): Promise<void> =>{
        e.preventDefault();
        navigate("/forget-password");
    }

    return (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[400]">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-lg shadow-md w-full max-w-md"
            >
                <h2 className="text-2xl font-bold mb-6 text-center">Sign In</h2>

                <input
                    type="text"
                    placeholder="Username"
                    value={Username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full mb-4 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full mb-6 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full flex items-center justify-center gap-2 text-white mb-4 p-2 rounded-md transition ${
                        isLoading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
                    }`}
                >
                    {isLoading ? (
                        <>
                            <svg
                                className="animate-spin h-5 w-5 text-white"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                            >
                                <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                ></circle>
                                <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                ></path>
                            </svg>
                            Signing in...
                        </>
                    ) : (
                        "Sign In"
                    )}
                </button>
                <div
                    id="googleBtn"
                    className="w-full flex items-center justify-center mb-4"
                ></div>

                <p className="mt-4 text-center text-gray-600"
                   onClick={() => navigate('/signUp')}>
                    Don't have an account? <span className="text-blue-600 font-semibold cursor-pointer">Sign Up</span>
                </p>
                <p className="mt-4 text-center text-gray-600"
                   onClick={handleForgetPassword}>
                    forget password <span className="text-blue-600 font-semibold cursor-pointer">Click here</span>
                </p>
            </form>

        </div>
    );
};

export default SignIn;
