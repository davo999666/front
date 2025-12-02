// src/utils/geolocation.ts
export function startGeolocationWatch(
    onSuccess: (coords: { lat: number; lng: number }) => void,
    onError?: (error: GeolocationPositionError) => void
): number | null {
    if ("geolocation" in navigator) {
        return navigator.geolocation.watchPosition(
            (pos: GeolocationPosition) => {
                onSuccess({ lat: pos.coords.latitude, lng: pos.coords.longitude });
            },
            (err: GeolocationPositionError) => {
                if (onError) onError(err);
            },
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
        );
    }
    return null;
}

export function stopGeolocationWatch(watchId: number | null): void {
    if (watchId != null) {
        navigator.geolocation.clearWatch(watchId);
    }
}
