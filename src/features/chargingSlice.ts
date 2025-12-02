import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

// ✅ Define your state type
interface ChargingState {
    station: string | null;
    position: { lat: number; lng: number };
}

// ✅ Initial state
const initialState: ChargingState = {
    station: null as string | null,
    position: { lat: 0, lng: 0 }
};

// ✅ Create slice
const chargingSlice = createSlice({
    name: "charging",
    initialState,
    reducers: {
        setStation: (state, action: PayloadAction<string | null>) => {
            state.station = action.payload;
        },
        resetCharging: (state) => {
            state.station = null; // ✅ clear station safely
        },
    },
});

export const {  setStation, resetCharging } = chargingSlice.actions;
export default chargingSlice.reducer;
