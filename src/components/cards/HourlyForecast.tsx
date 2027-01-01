import React from 'react'
import Card from './Card'
import type { Weather7Day } from '../../schemas/weatherSchema'
import WeatherIcon from '../WeatherIcon'

type Props = {
    data?: Weather7Day
}

export default function HourlyForecast({ data }: Props) {
    if (!data) return <Card title="Daily Forecast"><p>Loading…</p></Card>

    return (
        <Card title='Hourly Forecast (48 Hours)' childrenClassName='flex gap-6 overflow-x-scroll'>
            {data.hourly.map(hour => {
                return (
                    <div key={hour.time} className='flex flex-col gap-2 items-center p-2'>
                        <p className='whitespace-nowrap'>{new Date(hour.time * 1000).toLocaleTimeString(undefined, {
                            hour: "numeric",
                            minute: "2-digit",
                            hour12: true 
                        })}</p>
                        <WeatherIcon src={hour.weather_code} />
                        <p>{Math.round(hour.temperature_2m)}°F</p>
                    </div>
                )
            })}
</Card>
    )
}