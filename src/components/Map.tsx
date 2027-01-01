import React, { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { MapContainer, useMap, TileLayer, Marker } from 'react-leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import type { Coords } from '../types';

const customMarkerIcon = new L.Icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize:[30,50],
    iconAnchor:[15,50],
    shadowSize:[52,50]
});

type Props = {
    coords: Coords
    onMapClick: (lat: number, lon: number) => void
}

export default function Map({ coords, onMapClick }: Props) {
    const {lat, lon} = coords
    return (
        <MapContainer center={[lat, lon]} zoom={13} style={{ height: '500px', width: '572px' }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <TileLayer url={`https://tile.openweathermap.org/map/{layer}/{z}/{x}/{y}.png?appid={API key}`} />
            <Marker position={[lat, lon]} icon={customMarkerIcon}/>
            <MapClick onMapClick={onMapClick} coords={coords} />
        </MapContainer>
    )
}

function MapClick({ onMapClick, coords }: {onMapClick: (lat:number, lon:number) => void, coords: Coords}) {
    const map = useMap()
    map.panTo([coords.lat, coords.lon])
    map.on('click', (e) => {
        const {lat, lng} = e.latlng
        onMapClick(lat, lng)
    })
    return null
}