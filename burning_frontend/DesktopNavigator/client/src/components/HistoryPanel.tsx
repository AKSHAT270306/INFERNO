import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import HistoryModal from "./HistoryModal";

interface HistoryLocation {
  id: string;
  name: string;
  clickable: boolean;
}

const locations: HistoryLocation[] = [
  { id: "bathinda", name: "Bathinda", clickable: true },
  { id: "sangrur", name: "Sangrur", clickable: false },
  { id: "fatehabad", name: "Fatehabad", clickable: false },
];

export default function HistoryPanel() {
  const [selectedLocation, setSelectedLocation] = useState<HistoryLocation | null>(null);

  return (
    <>
      <div className="p-8">
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/50" />
            <Input
              type="search"
              placeholder="Search location..."
              className="pl-10 bg-background border-primary/30 text-primary placeholder:text-primary/40"
              data-testid="input-search-history"
            />
          </div>
        </div>

        <h2 
          className="text-3xl font-bold text-primary mb-6"
          data-testid="text-history-heading"
        >
          Historical Records
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {locations.map((location) => (
            <div
              key={location.id}
              onClick={() => location.clickable && setSelectedLocation(location)}
              className={`border border-primary bg-background p-6 rounded-md text-center ${
                location.clickable ? "cursor-pointer hover-elevate active-elevate-2" : "opacity-40 cursor-not-allowed"
              }`}
              data-testid={`card-location-${location.id}`}
            >
              <h3 className="text-xl font-semibold text-primary">
                {location.name}
              </h3>
            </div>
          ))}
        </div>
      </div>

      {selectedLocation && (
        <HistoryModal
          location={selectedLocation}
          onClose={() => setSelectedLocation(null)}
        />
      )}
    </>
  );
}
