import { geocodingResultSchema } from "./schemas/geocodeSchema";
import { weather7DaySchema } from "./schemas/weatherSchema";

export async function getWeather({lat, lon}: {lat: number, lon: number}){
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,daylight_duration,moonrise,sunshine_duration,moonset,moon_phase,rain_sum,showers_sum,snowfall_sum,precipitation_sum,precipitation_hours,precipitation_probability_max,wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant,shortwave_radiation_sum,et0_fao_evapotranspiration&hourly=temperature_2m,rain,snowfall,showers,snow_depth,weather_code,pressure_msl,surface_pressure,wind_speed_10m,apparent_temperature,dew_point_2m,relative_humidity_2m,precipitation_probability,precipitation,cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,visibility,evapotranspiration,et0_fao_evapotranspiration,vapour_pressure_deficit,temperature_80m,temperature_120m,wind_gusts_10m,soil_temperature_0cm,soil_temperature_6cm,wind_direction_10m&current=temperature_2m,wind_speed_10m,wind_direction_10m,wind_gusts_10m,surface_pressure,weather_code,snowfall,rain,precipitation,is_day,pressure_msl,cloud_cover,showers,relative_humidity_2m,apparent_temperature&timezone=auto&timeformat=unixtime&temperature_unit=fahrenheit&forecast_days=7`)
    const data = await res.json()
    const weather = weather7DaySchema.parse(data);
    return weather;
}
export async function getGeocode(location: string) {
    const query = location.replace(/\s*\(.*?\)/g, "").trim();
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=en&format=json`)
    const data2 = await res.json()
    const match = data2.results?.[0]
    if(!match) throw new Error(`No Location Found for "${location}"`)
    return geocodingResultSchema.parse(data2)
}
