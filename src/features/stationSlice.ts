// src/features/stations/stationSlice.js
import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {Station} from "../types/interface.ts";

interface StationState {
    stations: Station[];
    filteredStations: null | Station[];
}

const initialState:StationState = {
    stations: [],
    filteredStations: null,
};

const stationSlice = createSlice({
    name: "station",
    initialState,
    reducers: {
        addStation: (state, action: PayloadAction<Station>) => {
            state.stations.push(action.payload);
        },
        // Update an existing station
        updateStation: (state, action: PayloadAction<Station>) => {
            state.stations = state.stations.map((s) =>
                String(s.id) === String(action.payload.id) ? action.payload : s
            );
        },
        // Delete a station
        deleteStation: (state, action: PayloadAction<string>) => {
            console.log("action.payload",typeof action.payload)
            state.stations = state.stations.filter((s) => String(s.id) !== action.payload);
            console.log(state.stations)
        },
        setStations: (state, action: PayloadAction<Station[]>) => {
            state.stations = action.payload;
            state.filteredStations = null;
        },
        filterStations: (state, action) => {
            const { city, types = [], status } = action.payload;
            state.filteredStations = state.stations.filter((station) => {
                const cityMatch = !city || station.city?.trim().toLowerCase() === city.trim().toLowerCase();
                const typeMatch = types.length === 0 || types.includes(station.type);
                const statusMatch = !status || station.status === status;

                return cityMatch && typeMatch && statusMatch;
            });
        },
        resetStationsFiltered: (state) => {
            state.filteredStations = null;

        },
    },
});

export const { resetStationsFiltered, setStations, filterStations ,addStation,updateStation, deleteStation} = stationSlice.actions;
export default stationSlice.reducer;
