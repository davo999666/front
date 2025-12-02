// NavMenuUser.jsx
import { useNavigate } from "react-router-dom";
import { useStartChargeMutation } from "../../api/apiHistory.ts";
import Cookies from "js-cookie";
import {useMap} from "react-leaflet";
import {checkToken} from "../../utils/checkToken.ts";
import {useAppSelector} from "../../store/hooks.ts";


const NavMenuUser = () => {
    const [startCharge, { isLoading }] = useStartChargeMutation();
    const navigate = useNavigate();
    const stationId = useAppSelector((state) => state.charging.station);
    const map = useMap();
    if (!stationId) return null;

    const handleStartCharging = async (): Promise<void> => {
        const role = Cookies.get("tokenHase");
        try {
            if (checkToken(role, "charging")){
                return alert("You can't charge at two places at the same time");
            }
            map.closePopup();
            const user = await startCharge(stationId).unwrap();

            // 1️⃣ Update cookies
            Cookies.set("tokenHase", user.role ?? "", { expires: 1 });
            localStorage.setItem("chargingStationId", stationId);
            // 3️⃣ Navigate
            navigate("/");
        } catch (err) {
            console.error("❌ Failed to start charging:", err);
            alert("Error starting charging");
        }
    };

    return (
            <div className="bg-white border rounded shadow-lg w-48">
                <ul className="flex flex-col">
                    <li
                        className="px-3 py-1 hover:bg-gray-100 cursor-pointer"
                        onClick={handleStartCharging}
                    >
                        {isLoading ? "⏳ Starting..." : "🔋 Start Charging"}
                    </li>
                    <li
                        className="px-3 py-1 hover:bg-gray-100 cursor-pointer"
                        onClick={() => {map.closePopup();navigate("/userHistory")}}
                    >
                        📜 Get History
                    </li>
                </ul>
            </div>
    );
};

export default NavMenuUser;
