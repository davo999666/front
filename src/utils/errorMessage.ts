import type {ApiError} from "../types/interface.ts";
import type {FetchBaseQueryError} from "@reduxjs/toolkit/query";

export function getErrorMessage(error: unknown): string {
    const fetchError = error as FetchBaseQueryError;
    const data = fetchError?.data as ApiError | undefined;
    return data?.message || "Something went wrong";
}