import "leaflet";
import L from "leaflet";

declare module "leaflet" {
    export function control(options?: L.ControlOptions): L.Control;
}
