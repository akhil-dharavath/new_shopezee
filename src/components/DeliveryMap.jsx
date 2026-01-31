import React, { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'

// Fix for leaflet markers in Vite
import icon from 'leaflet/dist/images/marker-icon.png'
import iconShadow from 'leaflet/dist/images/marker-shadow.png'

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// Child component to update view when position changes
function RecenterAutomatically({ lat, lng }) {
    const map = useMap();
    useEffect(() => {
        map.setView([lat, lng]);
    }, [lat, lng, map]);
    return null;
}

export default function DeliveryMap({ riderLocation, deliveryLocation }) {
    // Hyderabad coordinates as default center
    const center = riderLocation || [17.3850, 78.4867]

    return (
        <div style={{ height: '100%', width: '100%', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
            <MapContainer center={center} zoom={13} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {riderLocation && (
                    <Marker position={riderLocation}>
                        <Popup>
                            🛵 Your Delivery Partner
                        </Popup>
                    </Marker>
                )}

                {deliveryLocation && (
                    <Marker position={deliveryLocation}>
                        <Popup>
                            📍 Delivery Location
                        </Popup>
                    </Marker>
                )}

                {riderLocation && <RecenterAutomatically lat={riderLocation[0]} lng={riderLocation[1]} />}
            </MapContainer>
        </div>
    )
}
