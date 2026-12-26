import React from "react"
import Card from "./Card"
import type { Weather7Day } from "../../schemas/weatherSchema"
import WeatherIcon from "../WeatherIcon"

type Props = {
    data?: Weather7Day
}

export default function DailyForecast({ data }: Props) {
    if (!data) return <Card title="Daily Forecast"><p>Loading…</p></Card>

    return (
        <Card title='Daily Forecast' childrenClassName="flex flex-col gap-4">
                {data?.daily.map(day => {
                    const avgTemp = ( day.temperature_2m_max + day.temperature_2m_min ) / 2
                    return(
                    <div key={day.time} className="flex justify-between">
                        <p className="w-23">
                            {new Date(day.time * 1000).toLocaleDateString(undefined, {
                                weekday: "short",
                                month: "short",
                                day: "numeric",
                                timeZone: data.timezone
                            })}
                        </p>
                        <WeatherIcon src={day.weather_code} />
                        <p>{Math.round(avgTemp)}°F</p>
                        <p className="text-gray-500/75">{Math.round(day.temperature_2m_max)}°F</p>
                        <p className="text-gray-500/75">{Math.round(day.temperature_2m_min)}°F</p>
                    </div>
                    )
                })}
        </Card>
    )
}