import { io, Socket } from "socket.io-client";
import type { DefaultEventsMap } from "@socket.io/component-emitter";

let socket: Socket<DefaultEventsMap, DefaultEventsMap> | null = null;

export function getSocket(): Socket<DefaultEventsMap, DefaultEventsMap> {
    if (!socket) {
        socket = io("http://localhost:8080", {
            withCredentials: true,
        });
    }
    return socket;
}
