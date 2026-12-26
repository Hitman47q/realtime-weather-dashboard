import React from 'react'
import Card from './Card'
import type { Weather7Day } from '../../schemas/weatherSchema'
import CloudCover from '/src/assets/cloudCover.svg?react'
import Precipitation from '/src/assets/Precipitation.svg?react'
import Pressure from '/src/assets/pressure.svg?react'
import Showers from '/src/assets/Showers.svg?react'
import WindDirection from '/src/assets/windDirection.svg?react'
import WindGusts from '/src/assets/windGusts.svg?react'
import UpArrow from '/src/assets/uparrow.svg?react'

type Props = {
    data: Weather7Day
}

export default function AdditionalInfo({ data }: Props) {
  return (
    <Card title='Additoinal Weather Info' childrenClassName='flex flex-col gap-8'>
        {row.map(({label, value, Icon}) => (
            <div key={value} className='flex justify-between'>
                <div className='flex gap-4'>
                    <span className='text-gray-500'>{label}</span>
                    <Icon className='size-8!'/>
                </div>
                <span>
                    <FormatComponent value={value} number={data.current[value]}/>
                </span>
            </div>
        ))}
    </Card>
  )
}

function FormatComponent({value, number}: {value: string, number: number}) {
    if(value == 'wind_gusts_10m' || value == 'pressure_msl') return Math.round(number)
    
    if(value == "wind_direction_10m") return <UpArrow className='size-8! invert' style={{transform: `rotate(${number}deg)`}}/>
    
    return number
}

const row = [
    {
        label: "Cloud Cover (%)",
        value: 'cloud_cover',
        Icon: CloudCover
    },
    {
        label: "Pressure (hPa)",
        value: 'pressure_msl',
        Icon: Pressure
    },
    {
        label: "Wind Gusts",
        value: 'wind_gusts_10m',
        Icon: WindGusts
    },
    {
        label: "Wind Direction °",
        value: 'wind_direction_10m',
        Icon: WindDirection
    },
    {
        label: "Precipitation (mm)",
        value: 'precipitation',
        Icon: Precipitation
    },
    {
        label: "Showers",
        value: 'showers',
        Icon: Showers
    }
] as const 