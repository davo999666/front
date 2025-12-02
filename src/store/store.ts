import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "../api/apiUser";
import { stationApi } from "../api/apiStation";
import { chargeHistoryApi } from "../api/apiHistory";
import tokenReducer from "../features/tokenSlice";
import mapReducer from "../features/mapSlice";
import chargingReducer from "../features/chargingSlice";
import stationReducer from "../features/stationSlice";


export const store = configureStore({
    reducer: {
        map: mapReducer,
        token: tokenReducer,
        charging: chargingReducer,
        station: stationReducer,
        [stationApi.reducerPath]: stationApi.reducer,
        [authApi.reducerPath]: authApi.reducer,
        [chargeHistoryApi.reducerPath]: chargeHistoryApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(
            authApi.middleware,
            stationApi.middleware,
            chargeHistoryApi.middleware,
        ),
});

// ✅ Strong TypeScript types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
