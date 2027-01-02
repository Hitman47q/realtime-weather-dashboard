import { useQueries, useQuery, useSuspenseQuery } from '@tanstack/react-query'
import { getWeather } from './api'
import DailyForecast from './components/cards/DailyForecast'
import HourlyForecast from './components/cards/HourlyForecast'
import CurrentForecast from './components/cards/CurrentForecast'
import AdditionalInfo from './components/cards/AdditionalInfo'
import Map from './components/Map'
import { useState } from 'react'
import type { Coords } from './types'
import LocationDropdown from './components/dropdowns/LocationDropdown'
import { cities } from './components/dropdowns/KnownLocations'
import MapTypeDropdown from './components/dropdowns/MapTypeDropdown'

const DEFAULT_COORDS: Coords = {lat: 0, lon: 0}

function App() {
  const [coordinates, setCoords] = useState<Coords>(DEFAULT_COORDS)
  const [location, setLocation] = useState('Tokyo')
  const [mapType, setMapType] = useState('none')

  const selectedCity = cities.find((c) => c.value === location)
  
  const onMapClick = (lat:number, lon:number) => {
    setCoords({lat, lon})
    setLocation('custom')
  }

  const coords = location == 'custom' ? coordinates : selectedCity ? {lat: selectedCity.lat, lon: selectedCity.lon} : DEFAULT_COORDS

  const {data} = useSuspenseQuery({
    queryKey: ['weather', coords  ],
    queryFn: () => getWeather({lat: coords.lat, lon: coords.lon})
  })

  return (
    <>
    <div className='flex flex-col gap-8'>
      <div className='flex gap-8'>
        <div className='flex gap-4'>
          <h1 className='text-2xl font-semibold'>Location: </h1>
          <LocationDropdown location={location} setLocation={setLocation} />
        </div>
        <div className='flex gap-4'>
          <h1 className='text-2xl font-semibold'>Map Type: </h1>
          <MapTypeDropdown mapType={mapType} setMapType={setMapType}/>
        </div>
      </div>
      <Map coords={coords} onMapClick={onMapClick} mapType={mapType}/>
      <CurrentForecast data={data} />
      <HourlyForecast data={data} />
      <DailyForecast data={data} />
      <AdditionalInfo data={data} />
    </div>

    </>
  )
}

export default App
