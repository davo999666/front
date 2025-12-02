import {io} from "socket.io-client";
import Cookies from "js-cookie";
import {base_url} from "../config/constant.ts";

export const socket = io(`${base_url}`, {
    transports: ["websocket", "polling"], // force transport fallback
    withCredentials: true,
    auth: {
        token: Cookies.get("token") || undefined, // optional
    },
});