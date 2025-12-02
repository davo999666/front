// src/api/stationApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {base_url} from "../config/constant.ts";
import Cookies from "js-cookie";
import type {NewStation, Station} from "../types/interface.ts";

export const stationApi = createApi({
    reducerPath: "stationApi",
    baseQuery: fetchBaseQuery({
        baseUrl: `${base_url}/stations`,
        credentials: "include",// adjust if needed
        prepareHeaders: (headers) => {
            const token = Cookies.get("token"); // or Cookies.get("token")
            if (token) {
                headers.set("authorization", token);
            }
            return headers;
        },
    }),
    tagTypes: ["Station"],
    endpoints: (builder) => ({
        // GET /:id (requires authentication)
        getStationById: builder.query<Station, string>({
            query: (id) => `/${id}`,
            providesTags: ["Station"],
        }),

        // POST /add (requires admin auth)
        addStation: builder.mutation<Station, NewStation>({
            query: (newStation) => ({
                url: "/add",
                method: "POST",
                body: newStation,
            }),
            invalidatesTags: ["Station"],
        }),

        // PUT /update/:id (requires admin auth)
        updateStation: builder.mutation<Station, { id: string; restData: Record<string, unknown>[] }>({
            query: ({ id, restData }) => ({
                url: `/update/${id}`,
                method: "PUT",
                body: {restData},
            }),
            invalidatesTags: ["Station"],
        }),
        // DELETE /delete/:id (requires admin auth)
        deleteStation: builder.mutation<void, string>({
            query: (id) => ({
                url: `/delete/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Station"],
        }),
    }),
});

export const {
    useAddStationMutation,
    useUpdateStationMutation,
    useDeleteStationMutation,
} = stationApi;
