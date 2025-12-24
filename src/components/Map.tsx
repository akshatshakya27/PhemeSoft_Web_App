import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon issue in Leaflet with Vite
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

interface MapProps {
  latitude?: number;
  longitude?: number;
  zoom?: number;
}

export const Map = ({ 
  latitude = 12.9716, // Bangalore default
  longitude = 77.5946, 
  zoom = 13 
}: MapProps) => {
  return (
    <div className="w-full h-full rounded-xl overflow-hidden border border-primary-foreground/20">
      <MapContainer 
        center={[latitude, longitude]} 
        zoom={zoom} 
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[latitude, longitude]}>
          <Popup>
            <div className="text-center">
              <strong className="text-primary">Phemesoft</strong>
              <p className="text-sm">Bangalore, India</p>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};
