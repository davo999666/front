import React, { useEffect, useState } from "react";
import { useMapEvents } from "react-leaflet";
import Cookies from "js-cookie";
import AddStationForm from "./AddStationForm";
import { checkToken } from "../../utils/checkToken";
import type { LeafletMouseEvent } from "leaflet";

// ✅ Type for reverse-geocoded data
interface DataAddress {
    city: string;
    area: string;
    road: string;
    number: string;
}

interface FormData {
    lat: number;
    lng: number;
    dataAddress: DataAddress;
    fullData: unknown; // can refine later
}

export default function RightClickHandler(): React.JSX.Element | null {
    const [token, setToken] = useState<string | undefined>(Cookies.get("tokenHase"));
    const [formData, setFormData] = useState<FormData | null>(null);

    // ✅ update when token changes
    useEffect(() => {
        const handleTokenChange = () => {
            setToken(Cookies.get("tokenHase"));
        };
        window.addEventListener("tokenChange", handleTokenChange);
        return () => window.removeEventListener("tokenChange", handleTokenChange);
    }, []);

    // ✅ attach map event listener only if admin
    useMapEvents(
        checkToken(token, "admin")
            ? {
                contextmenu: async (e: LeafletMouseEvent) => {
                    const { lat, lng } = e.latlng;
                    try {
                        const res = await fetch(
                            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
                        );
                        const data = await res.json();

                        const city =
                            data.address?.city ||
                            data.address?.town ||
                            data.address?.village ||
                            "";
                        const area = data.address?.neighbourhood || "";
                        const road = data.address?.road || "";
                        const number = data.address?.house_number || "";

                        const dataAddress: DataAddress = { city, area, road, number };

                        setFormData({ lat, lng, dataAddress, fullData: data });
                    } catch (err) {
                        console.error("Reverse geocoding failed:", err);
                    }
                },
            }
            : {}
    );

    // ✅ if not admin, render nothing
    if (!checkToken(token, "admin")) return null;

    return (
        <>
            {formData && (
                <AddStationForm
                    lat={formData.lat}
                    lng={formData.lng}
                    dataAddress={formData.dataAddress}
                    fullData={formData.fullData}
                    onClose={() => setFormData(null)}
                />
            )}
        </>
    );
}
