// ✅ User data
export interface User {
    login: string;
    fullName: string;
    email: string;
    phone: string;
    role: string;
    createdAt: string;
    updatedAt: string;
}

// ✅ Station data
export interface Station {
    id: string;
    city: string;
    address: string;
    latitude: number;
    longitude: number;
    type: "fast" | "slow";
    status: "available" | "busy" | "offline";
    price_per_kwh: number;
    energy_kwh?: number;
    created_at?: string;
    updated_at?: string;
}

// ✅ Charging history
export interface ChargeHistory {
    id: string;
    userId: string;
    stationId: string;
    amount: number;
    date: string;
}

export interface ApiError {
    message?: string;
    statusCode?: number;
    errors?: Record<string, string[]>; // optional for validation errors
}
interface DataAddress {
    city?: string;
    area?: string;
    road?: string;
    number?: string;
}
export interface StationFormProps {
    lat: number;
    lng: number;
    dataAddress?: DataAddress;
    fullData?: unknown; // change this to the correct shape if you know it
    onClose: () => void; // function with no arguments
}
export interface NewStation {
    city: string;
    address: string;
    latitude: number;
    longitude: number;
    type: string;
    price_per_kwh: string;
    fullData?: unknown;
}
export interface StationHistoryItem {
    id: string;
    user_id: string;
    station_id: string;
    energy_kwh: number;
    total_price: number | null;
    start_time: string;
    end_time?: string | null;
    User?: User; // optional because not all endpoints include user info
}

export interface ChargeHistory {
    id: string;
    user_id: number;
    station_id: string;
    start_time: string;
    end_time: string | null;
    energy_kwh: string;
    total_price: number | null;
    createdAt: string;
    updatedAt: string;
    User?: User;
    Station?: Station;
    role?: string;
}
export interface GoogleCredentialResponse {
    credential: string;
    select_by: string;
}