export const createToken = (login: string, password: string): string => {
    const credentials = `${login}:${password}`;
    // ✅ Use btoa safely (browser only; for Node, use Buffer)
    return `Basic ${btoa(credentials)}`;
};

import type { LatLngTuple } from "leaflet";

export const telAvivPosition: LatLngTuple = [32.0853, 34.7818];