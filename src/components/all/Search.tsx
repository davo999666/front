import {useMemo, useState} from "react";
import {Filter, Search as SearchIcon} from "lucide-react";
import {setPosition, setZoom} from "../../features/mapSlice.ts";
import {filterStations, resetStationsFiltered} from "../../features/stationSlice.ts";
import {telAvivPosition} from "../../utils/const.ts";
import {resetCharging} from "../../features/chargingSlice.ts";
import type {RootState} from "../../store/store.ts";
import {useAppDispatch, useAppSelector} from "../../store/hooks.ts";



const Search = () => {
    const [selectedCity, setSelectedCity] = useState<string>("");
    const [showFilters, setShowFilters] = useState<boolean>(false);
    const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
    const dispatch = useAppDispatch();
    const stations = useAppSelector((state: RootState) => state.station.stations);

    const {sites, filters} = useMemo(() => {
        const cities = [...new Set(stations.map(s => s.city))].sort();
        const types = [...new Set(stations.map(s => s.type))];
        const hasAvailable = stations.some(s => s.status === "available");
        const filterList = hasAvailable ? [...types, "available"].sort() : types.sort();
        return {
            sites: cities,
            filters: filterList,
        };
    }, [stations]);

    const toggleFilter = (filter:string) => {
        setSelectedFilters((prev) =>
            prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]
        );
    };

    const handleSearchClick = () => {
        let position;
        dispatch(resetCharging())
        if (selectedCity) {
            const station = stations.find((s) => s.city === selectedCity);
            if (station) {
                position = [station.latitude, station.longitude];
                dispatch(setPosition(position));
                dispatch(setZoom(13));
            }
        } else {
            dispatch(resetStationsFiltered())
            dispatch(setPosition(telAvivPosition));
            dispatch(setZoom(9));
        }
        if(selectedFilters.length > 0 || selectedCity) {
            dispatch(
                filterStations({
                    city: selectedCity || null,
                    types: selectedFilters.filter((t) => t === "fast" || t === "slow"),
                    status: selectedFilters.includes("available") ? "available" : null,
                })
            );
        }

    };


    return (
        <div className="flex items-center gap-2 relative ">
            <SearchIcon
                className="cursor-pointer text-gray-800 bg-auto"
                size={28}
                onClick={handleSearchClick}
            />
            <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="px-2 py-1 rounded-md text-black focus:outline-none w-40"
            >
                <option value="">All city</option>
                {sites.map((site, i) => (
                    <option key={site || i} value={site}>
                        {site}
                    </option>
                ))}
            </select>
            <div
                className="relative"
                tabIndex={0} // make focusable
                onBlur={() => {setShowFilters(false)}}
            >
                <button
                    onClick={() => setShowFilters((s) => !s)}
                    className={`flex items-center gap-1 px-2 py-1 rounded-md text-white transition 
   
  ${showFilters ? "bg-blue-850 hover:bg-blue-950"  : "bg-blue-600 hover:bg-blue-950"}
`}
                >
                    <Filter size={16}/>
                    Filter
                </button>

                {showFilters && (
                    <div
                        className="absolute top-full left-0 mt-1 bg-white text-black rounded-md shadow w-44 p-2 z-20"
                        onMouseDown={(e) => e.preventDefault()} // prevents blur from firing immediately
                    >
                        {filters.map((f, i) => (
                            <label key={f || i} className="flex items-center gap-2 cursor-pointer py-1">
                                <input
                                    type="checkbox"
                                    checked={selectedFilters.includes(f)}
                                    onChange={() => toggleFilter(f)}
                                />
                                <span className="text-sm">
                                {typeof f === "string" ? f.charAt(0).toUpperCase() + f.slice(1) : ""}
                                    {f ? " Charging" : ""}
                                </span>
                            </label>
                        ))}

                        {selectedFilters.length > 0 && (
                            <div className="mt-2 text-xs text-gray-600">
                                Selected: {selectedFilters.join(", ")}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Search;

