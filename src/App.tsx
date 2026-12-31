import { useQueries, useQuery, useSuspenseQuery } from '@tanstack/react-query'
import { getGeocode, getWeather } from './api'
import DailyForecast from './components/cards/DailyForecast'
import HourlyForecast from './components/cards/HourlyForecast'
import CurrentForecast from './components/cards/CurrentForecast'
import AdditionalInfo from './components/cards/AdditionalInfo'
import Map from './components/Map'
import { useState } from 'react'
import type { Coords } from './types'
import LocationDropdown from './components/dropdowns/LocationDropdown'

function App() {
  const [coords, setCoords] = useState<Coords>({lat: 33.57, lon: 36.29})
  const [location, setLocation] = useState('Tokyo')

  // const {data2} = useQuery({
  //   queryKey: ['geocode', location],
  //   queryFn: () => getGeocode(location)
  // })
  
  const onMapClick = (lat:number, lon:number) => {
    setCoords({lat, lon})
    setLocation('custom')
  }

  const {data} = useSuspenseQuery({
    queryKey: ['weather', coords],
    queryFn: () => getWeather({lat: coords.lat, lon: coords.lon})
  })

  return (
    <>

    <div className='flex flex-col gap-8'>
      <LocationDropdown />
      <Map coords={coords} onMapClick={onMapClick} />
      <CurrentForecast data={data} />
      <HourlyForecast data={data} />
      <DailyForecast data={data} />
      <AdditionalInfo data={data} />
    </div>

    </>
  )
}

export default App
