import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";

const LocationMarker = ({ setLocation }) => {
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      setLocation(`${lat.toFixed(5)}, ${lng.toFixed(5)}`);
    },
  });
  return null;
};

const BookingMap = ({ location, setLocation }) => {
  const defaultPosition = [28.6139, 77.2090]; // Delhi (change if needed)

  return (
    <div style={{ height: "350px", borderRadius: "12px", overflow: "hidden" }}>
      <MapContainer
        center={defaultPosition}
        zoom={12}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution="© OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {location && (
          <Marker
            position={location.split(",").map(Number)}
          />
        )}

        <LocationMarker setLocation={setLocation} />
      </MapContainer>
    </div>
  );
};

export default BookingMap;
