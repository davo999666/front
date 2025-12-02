import { useNavigate} from "react-router-dom";
import {resetCharging} from "../../features/chargingSlice.ts";
import {useDeleteStationMutation} from "../../api/apiStation.ts";
import {useAppDispatch, useAppSelector} from "../../store/hooks.ts";




const NavMenuAdmin = () => {
    const station = useAppSelector((state) => state.charging.station);
    const [deleteStation, { isLoading: isDeleting }] = useDeleteStationMutation();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const handleDelete = async (): Promise<void> => {
        if (!window.confirm("❌ Are you sure you want to delete this station?")) return;
        if (!station?.id) return alert("⚠️ No station selected!");
        try {
            await deleteStation(station.id).unwrap();
            dispatch(resetCharging());
            navigate("/");
            alert("✅ Station deleted successfully!");
        } catch (err) {
            console.error("❌ Failed to delete station:", err);
            alert("❌ Failed to delete station. Please try again.");
        }
    };


    return (
            <div className="bg-white border rounded shadow-lg w-52">
                <ul className="flex flex-col">
                    <li
                        className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                        onClick={() => {
                            navigate("/updateStation")
                        }}
                    >
                        📝 Update Station
                    </li>
                    <li
                        className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                        onClick={() => {
                            navigate("/stationHistory");
                        }}
                    >
                        📜 Get History Station
                    </li>
                    <li className="px-3 py-2 hover:bg-gray-100 cursor-pointer">
                        <button
                            type="button"
                            onClick={handleDelete}
                            disabled={isDeleting}
                            className="w-full text-left"
                        >
                            {isDeleting ? "⏳ Deleting..." : "🗑️ Delete Station"}
                        </button>
                    </li>
                </ul>
            </div>
    );
};

export default NavMenuAdmin;