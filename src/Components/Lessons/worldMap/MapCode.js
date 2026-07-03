export const MapCode = `
// install: npm install react-leaflet@next
// also npm install react react-dom leaflet

import React from 'react';
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const Map = () => {
    const position = [40.2000, 44.5000];

    return (
        <div>
            <MapContainer
                center={position}
                zoom={10}
                scrollWheelZoom={true}
                style={{ height: '300px', width: '100%' }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={position}>
                    <Popup>
                        A pretty CSS3 popup. <br /> Easily customizable.
                    </Popup>
                </Marker>
            </MapContainer>
        </div>
    );
};

export default Map;
`