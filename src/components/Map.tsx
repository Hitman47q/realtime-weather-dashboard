import React, { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { MapContainer, useMap, TileLayer, Marker } from 'react-leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import type { Coords } from '../types';
import { MaptilerLayer } from '@maptiler/leaflet-maptilersdk'

const customMarkerIcon = new L.Icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize:[30,50],
    iconAnchor:[15,50],
    shadowSize:[52,50]
});

const API_KEY = import.meta.env.VITE_API_KEY
const MAPTILER_API_KEY = import.meta.env.VITE_MAPTILER_API_KEY

type Props = {
    coords: Coords
    onMapClick: (lat: number, lon: number) => void
    mapType: string
}

export default function Map({ coords, onMapClick, mapType }: Props) {
    const {lat, lon} = coords
    return (
        <MapContainer center={[lat, lon]} zoom={13} style={{ height: '600px', width: '1475px' }}>
            <MapTileLayer />
            {/* <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" /> */}
            <TileLayer opacity={0.7} url={`https://tile.openweathermap.org/map/${mapType}/{z}/{x}/{y}.png?appid=${API_KEY}`} />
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

function MapTileLayer() {
    const map = useMap()
    useEffect(() => {
        const tileLayer = new MaptilerLayer({style: 'basic-dark', apiKey: `${MAPTILER_API_KEY}`})
        tileLayer.addTo(map)
        return () => {map.removeLayer(tileLayer)}
    }, [map])

    return null;
}