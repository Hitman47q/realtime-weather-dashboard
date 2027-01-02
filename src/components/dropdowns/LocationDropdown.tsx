import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cities } from "./KnownLocations"
import type { Dispatch, SetStateAction } from "react"

type Props = {
    location: string
    setLocation: Dispatch<SetStateAction<string>>
}

export default function LocationDropdown({ location, setLocation }: Props) {

    return (
        <Select value={location} onChange={(value) => {if(value !== null) setLocation(String(value))}} placeholder="Select a City">
            <SelectTrigger className="w-[180px]">
                <SelectValue aria-placeholder="Theme" />
            </SelectTrigger>
            <SelectContent className="z-1001">
                { location === 'custom' && <SelectItem value='custom' id='custom'>
                    Custom
                </SelectItem>}
                <SelectGroup>
                {cities.map((item) => (
                    <SelectItem key={item.value} value={item.value} id={item.value}>
                    {item.label}
                    </SelectItem>
                ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}