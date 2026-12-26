import clsx from "clsx"
import Card from "./cards/Card"

const icon: Record<number, string> = {
    0: "01d",                           // clear sky
    1: "02d",   2: "02d",               // mainly clear / partly cloudy
    3: "03d",                           // overcast
    45: "50d",  48: "50d",              // fog
    51: "09d",  53: "09d", 55: "09d",   // drizzle
    56: "09d",  57: "09d",              // freezing drizzle
    61: "10d",  63: "10d", 65: "10d",   // rain
    66: "13d",  67: "13d",              // freezing rain
    71: "13d",  73: "13d", 75: "13d",   77: "13d",  // snow
    80: "09d",  81: "09d", 82: "09d",   // rain showers
    85: "13d",  86: "13d",              // snow showers
    95: "11d",  96: "11d", 99: "11d",   // thunderstorm
}

type Props = {
    src: number
    className?: string
}

export default function WeatherIcon({ src, className }: Props) {
    return (
        <img className={clsx("size-8", className)} 
            src={`https://openweathermap.org/img/wn/${icon[src] ?? "03d"}.png`} 
            alt={`Weather code ${src}`}
        />
    )
}