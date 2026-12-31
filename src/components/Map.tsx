import React, { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { MapContainer, useMap, TileLayer, Marker } from 'react-leaflet';
import type { Coords } from '../types';

type Props = {
    coords: Coords
    onMapClick: (lat: number, lon: number) => void
}

export default function Map({ coords, onMapClick }: Props) {
    const {lat, lon} = coords
    return (
        <MapContainer center={[lat, lon]} zoom={13} style={{ height: '500px', width: '572px' }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Marker position={[lat, lon]} />
            <MapClick onMapClick={onMapClick} />
        </MapContainer>
    )
}

function MapClick({ onMapClick }: {onMapClick: (lat:number, lon:number) => void}) {
    const map = useMap()
    map.on('click', (e) => {
        const {lat, lng} = e.latlng
        map.panTo([lat, lng])
        onMapClick(lat, lng)
    })
    return null
}