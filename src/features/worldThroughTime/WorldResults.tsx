import "maplibre-gl/dist/maplibre-gl.css";
import WorldMap from "./WorldMap";
import WorldPlacesList from "./WorldPlacesList";

export default function WorldResults() {
  return (
    <div className="grid gap-6 pt-6 md:gap-8 md:pt-8 lg:grid-cols-5">
      <WorldMap />
      <WorldPlacesList />
    </div>
  );
}
