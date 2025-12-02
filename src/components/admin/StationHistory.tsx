import { useGetStationHistoryQuery } from "../../api/apiHistory";
import Modal from "../all/Modal";
import { useAppSelector } from "../../store/hooks";
import React from "react";

const StationHistory = (): React.JSX.Element => {
    const station = useAppSelector((state) => state.charging.station);

    // ✅ handle null station safely
    const stationId = station?.id ?? "";

    // ✅ call query with stationId (string)
    const { data: history, isLoading, error } = useGetStationHistoryQuery(stationId, {
        skip: !stationId, // ✅ prevents query when no station selected
    });

    if (isLoading) {
        return (
            <Modal>
                <p className="text-center">⏳ Loading history...</p>
            </Modal>
        );
    }

    if (error) {
        return (
            <Modal>
                <p className="text-center">❌ Failed to load history</p>
            </Modal>
        );
    }

    if (!history || history.length === 0) {
        return (
            <Modal>
                <p className="text-center">📭 No history found for this station.</p>
            </Modal>
        );
    }

    return (
        <Modal>
            <h2 className="text-xl font-bold mb-3 text-center">
                📜 History for Station {stationId}
            </h2>
            <ul className="space-y-3">
                {history.map((h) => (
                    <li key={h.id} className="p-4 border rounded-lg shadow-sm bg-white">
                        <p><strong>👤 User:</strong> {h.User?.login}</p>
                        <p><strong>📧 Email:</strong> {h.User?.email}</p>
                        <p><strong>📱 Phone:</strong> {h.User?.phone}</p>
                        <p><strong>⚡ Energy:</strong> {h.energy_kwh} kWh</p>
                        <p><strong>💰 Price:</strong> {h.total_price ?? "-"} ₪</p>
                        <p><strong>⏱ Start:</strong> {new Date(h.start_time).toLocaleString()}</p>
                        {h.end_time ? (
                            <p><strong>⏱ End:</strong> {new Date(h.end_time).toLocaleString()}</p>
                        ) : (
                            <p className="text-red-600">⏳ Still charging...</p>
                        )}
                    </li>
                ))}
            </ul>
        </Modal>
    );
};

export default StationHistory;
