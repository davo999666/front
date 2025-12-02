// src/utils/timePassed.ts

export function timePassed(start: Date, end: Date): string {
    // ✅ Ensure valid Date inputs

    const diffMs = end.getTime() - start.getTime();

    // ✅ Handle cases where `end` is before `start`
    if (diffMs < 0) return "0h 0m 0s";

    const seconds = Math.floor((diffMs / 1000) % 60);
    const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
    const hours = Math.floor(diffMs / (1000 * 60 * 60));

    return `${hours}h ${minutes}m ${seconds}s`;
}
