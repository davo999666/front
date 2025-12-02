import {MapContainer, TileLayer, Marker, Popup} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import MoveMapInLocation from "../components/all/MoveMapInLocation.tsx";
import {icons} from "../utils/markerIcons.ts";
import RightClickHandler from "../components/admin/RightClickHandler.tsx";
import {checkToken} from "../utils/checkToken.ts";
import Cookies from "js-cookie";
import LocateControl from "../components/all/LocateControl.tsx";
import NavMenuUser from "../components/user/NavMenuUser.tsx";
import NavMenuAdmin from "../components/admin/NavMenuAdmin.tsx";
import {telAvivPosition} from "../utils/const.ts";
import StationsLayer from "../components/all/StationsLayer.tsx";
import {useAppSelector} from "../store/hooks.ts";




const Map = () => {
    const chargingStationId = useAppSelector((state) => state.charging.station);
    const stations = useAppSelector((state) => state.station.stations);

    const station = chargingStationId
        ? stations.find((s) => String(s.id) === chargingStationId)
        : null;
    return (
        <div className="flex-1 relative z-0">
            <MapContainer
                center={telAvivPosition}
                zoom={10} className="w-full h-full"
                doubleClickZoom={false}
                closePopupOnClick={false}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution="&copy; OpenStreetMap contributors"
                />
                <RightClickHandler/>
                <StationsLayer/>

                {/* Charging station marker */}
                {station?.longitude !== undefined && (
                    <Marker
                        key={station.id}
                        position={[
                            station.latitude,
                            station.longitude,
                        ]}
                        icon={icons[station.status ?? "offline"] || icons.offline}

                    >
                        <Popup
                            autoPan={false}      // don't move map when open
                            autoClose={true}     // ✅ close when another popup opens
                            closeOnClick={true}
                        >
                        {checkToken(Cookies.get("tokenHase"), "admin") ? (
                            <NavMenuAdmin/>
                        ) : (
                            <NavMenuUser/>
                        )}
                    </Popup>
                    </Marker>
                )}
                <LocateControl/>
                <MoveMapInLocation/>
            </MapContainer>
        </div>
    );
};

export default Map;
