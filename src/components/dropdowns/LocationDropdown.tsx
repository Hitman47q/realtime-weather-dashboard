import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cities } from "./KnownLocations"

type Props = {}

export default function LocationDropdown({}: Props) {

    return (
        <Select aria-items={cities}>
            <SelectTrigger className="w-[180px]">
                <SelectValue aria-placeholder="Theme" />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                {cities.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                    {item.label}
                    </SelectItem>
                ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}