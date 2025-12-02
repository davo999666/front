// src/components/map/StationsLayer.jsx
import {Marker, Tooltip} from "react-leaflet";
import { icons } from "../../utils/markerIcons.ts";
import {useEffect} from "react";
import {setStation} from "../../features/chargingSlice.ts";
import {useAppDispatch, useAppSelector} from "../../store/hooks.ts";
import type {Station} from "../../types/interface.ts";
import Cookies from "js-cookie";
import {addStation, deleteStation, setStations, updateStation} from "../../features/stationSlice.ts";
import {socket} from "../../api/socket.ts";




export default function StationsLayer() {
    const dispatch = useAppDispatch();
    const filteredStations = useAppSelector((state) => state.station.filteredStations);
    const stations = useAppSelector((state) => state.station.stations as Station[]);
    const token = Cookies.get("token");
    // When data comes in, update Redux
    useEffect(() => {
        const handleStations = (stations: Station[]) => {
            dispatch(setStations(stations));
        };
        socket.on("connect", () => {
            socket.emit("getStations", token);
        });
        socket.on("stationCreated", (station: Station) => {
            dispatch(addStation(station)); // Redux action
        });
        socket.on("stationDeleted", (stationId: string)=>{
            dispatch(deleteStation(stationId))
        })
        socket.on("stationUpdated", (station: Station)=>{
            dispatch(updateStation(station))
        })
        socket.on("stations", handleStations);

        return () => {
            socket.off("stations", handleStations);
            socket.off("stationCreated")
            socket.off("stationDeleted")
        };
    }, []);

    const renderStations = filteredStations ? filteredStations : stations;

    return (
        <>
            {renderStations.map((station) => {
                if (!station.latitude || !station.longitude) return null;
                const iconKey = station.status && icons[station.status] ? icons[station.status] : icons.offline;

                return (
                    <Marker
                        key={String(station.id)}
                        position={[station.latitude, station.longitude]}
                        icon={iconKey}
                        keyboard={false}                 // avoid focus quirks
                        bubblingMouseEvents={false}
                        eventHandlers={{
                            click: () => dispatch(setStation(String(station.id))), // first click is enough
                            mouseover: (e) => e.target.openTooltip(),
                            mouseout:  (e) => e.target.closeTooltip(),
                        }}
                    >
                        <Tooltip direction="top" offset={[0, -40]} opacity={1}>
                            <b>{station.address}</b>
                            <br />
                            Type: {station.type}
                            <br />
                            Status: {station.status}
                            <br />
                            Price: {station.price_per_kwh} ₪/kWh
                        </Tooltip>
                    </Marker>
                );
            })}
        </>
    );
}
