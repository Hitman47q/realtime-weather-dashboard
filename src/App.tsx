import { useSuspenseQuery } from '@tanstack/react-query'
import { getWeather } from './api'
import Card from './components/cards/Card'
import DailyForecast from './components/cards/DailyForecast'
import HourlyForecast from './components/cards/HourlyForecast'
import CurrentForecast from './components/cards/CurrentForecast'
import AdditionalInfo from './components/cards/AdditionalInfo'

function App() {

  const {data} = useSuspenseQuery({
    queryKey: ['weather'],
    queryFn: () => getWeather({lat: 36, lon: 33})
  })

  return (
    <>

    <div className='flex flex-col gap-8'>
      <CurrentForecast data={data} />
      <HourlyForecast data={data} />
      <DailyForecast data={data} />
      <AdditionalInfo data={data} />
    </div>

    </>
  )
}

export default App
