import React from 'react'
import type { Weather7Day } from '../../schemas/weatherSchema'
import Card from './Card'
import WeatherIcon from '../WeatherIcon'
import WeatherDesc from '../WeatherDesc'

type Props = {
    data?: Weather7Day
}

export default function CurrentForecast({ data }: Props) {
    if (!data) return <Card title="Daily Weather"><p>Loading…</p></Card>

    return (
        <Card title='Current Weather' childrenClassName='flex flex-col items-center gap-6'>
            <div className='flex flex-col gap-2 items-center'>
                <h2 className='text-6xl font-semibold text-center'>
                    {Math.round(data.current.temperature_2m)}°F
                </h2>
                <WeatherIcon src={data.current.weather_code} className='size-14'/>
                <WeatherDesc data={data} className='capitalize text-xl'/>
            </div>
            <div className='flex flex-col gap-2'>
                <p className='text-xl text-center'>Local Time:</p>
                <h3 className='text-4xl font-semibold'>{new Intl.DateTimeFormat('en-US', {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                    timeZone: data.timezone
                }).format(new Date(data.current.time * 1000))}</h3>
            </div>
            <div className='flex justify-between w-full'>
                <div className='flex flex-col gap-2 items-center'>
                    <p className='text-gray-500'>Feels Like</p>
                    <p>{Math.round(data.current.apparent_temperature)}°F</p>
                </div>
                <div className='flex flex-col gap-2 items-center'>
                    <p className='text-gray-500'>Humidity</p>
                    <p>{data.current.relative_humidity_2m}%</p>
                </div>
                <div className='flex flex-col gap-2 items-center'>
                    <p className='text-gray-500'>Wind</p>
                    <p>{data.current.wind_speed_10m} kph</p>
                </div>
            </div>
        </Card>
    )
}