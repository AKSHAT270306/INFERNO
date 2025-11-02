import { useState } from "react";
import { MapPin, Clock } from "lucide-react";
import AlertDetailModal from "./AlertDetailModal";

interface Alert {
  id: string;
  location: string;
  coordinates: string;
  time: string;
  clickable: boolean;
}

const alerts: Alert[] = [
  {
    id: "bathinda",
    location: "Bathinda",
    coordinates: "30.2110° N, 74.9455° E",
    time: "11:50 AM",
    clickable: true,
  },
  {
    id: "sangrur",
    location: "Sangrur",
    coordinates: "30.2458° N, 75.8420° E",
    time: "11:20 AM",
    clickable: false,
  },
  {
    id: "fatehabad",
    location: "Fatehabad",
    coordinates: "29.5110° N, 75.4555° E",
    time: "10:45 AM",
    clickable: false,
  },
];

export default function AlertsPanel() {
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);

  return (
    <>
      <div className="p-8">
        <h2 
          className="text-3xl font-bold text-primary mb-8"
          data-testid="text-alerts-heading"
        >
          Fire Alerts
        </h2>
        <div className="space-y-4">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              onClick={() => alert.clickable && setSelectedAlert(alert)}
              className={`border border-primary bg-background p-6 rounded-md ${
                alert.clickable ? "cursor-pointer hover-elevate active-elevate-2" : "opacity-60"
              }`}
              data-testid={`card-alert-${alert.id}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-primary mb-2 flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    {alert.location}
                  </h3>
                  <p className="text-primary/70" data-testid={`text-coordinates-${alert.id}`}>
                    {alert.coordinates}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-primary/70">
                  <Clock className="w-4 h-4" />
                  <span data-testid={`text-time-${alert.id}`}>{alert.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedAlert && (
        <AlertDetailModal
          alert={selectedAlert}
          onClose={() => setSelectedAlert(null)}
        />
      )}
    </>
  );
}
