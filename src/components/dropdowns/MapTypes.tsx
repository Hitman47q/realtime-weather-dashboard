export type MapTypeOption = { label: string; value: string }

export const mapTypes: MapTypeOption[] = [
    { label: "No Overlay", value: "none" },
    { label: "Temperature", value: "temp_new" },
    { label: "Clouds", value: "clouds_new" },
    { label: "Precipitation", value: "precipitation_new" },
    { label: "Pressure", value: "pressure_new" },
    { label: "Wind", value: "wind_new" },
    { label: "Snow", value: "snow_new" },
]