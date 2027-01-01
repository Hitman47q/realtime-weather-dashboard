import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Dispatch, SetStateAction } from "react"
import { mapTypes } from "./MapTypes"

type Props = {
    mapType: string
    setMapType: Dispatch<SetStateAction<string>>
}

export default function MapTypeDropdown({ mapType, setMapType }: Props) {

    return (
        <Select value={mapType} onChange={(value) => {if(value !== null) setMapType(String(value))}} placeholder="Select a Layer">
            <SelectTrigger className="w-[180px]">
                <SelectValue aria-placeholder="Theme" />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                {mapTypes.map((item) => (
                    <SelectItem key={item.value} value={item.value} id={item.value}>
                    {item.label}
                    </SelectItem>
                ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}