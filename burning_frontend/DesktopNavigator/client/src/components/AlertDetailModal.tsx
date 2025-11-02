import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import thermalImage1 from "@assets/generated_images/Bathinda_thermal_sensor_1_7c979826.png";
import thermalImage2 from "@assets/generated_images/Bathinda_thermal_sensor_2_21acb647.png";
import thermalImage3 from "@assets/generated_images/Bathinda_thermal_sensor_3_5c28ffc4.png";
import rgbImage1 from "@assets/generated_images/Bathinda_RGB_fusion_1_8f8d9145.png";
import rgbImage2 from "@assets/generated_images/Bathinda_RGB_fusion_2_cf91a8a8.png";
import infraredImage1 from "@assets/generated_images/Bathinda_infrared_1_c7ec6b17.png";
import infraredImage2 from "@assets/generated_images/Bathinda_infrared_2_68ab02cb.png";
import emissionImage1 from "@assets/generated_images/Bathinda_emission_1_de86491f.png";
import emissionImage2 from "@assets/generated_images/Bathinda_emission_2_89a92b12.png";

interface Alert {
  id: string;
  location: string;
  coordinates: string;
  time: string;
}

interface AlertDetailModalProps {
  alert: Alert;
  onClose: () => void;
}

interface SensorSection {
  title: string;
  images: string[];
}

const sensorSections: SensorSection[] = [
  {
    title: "Thermal Sensor Infrared and Fusion",
    images: [thermalImage1, thermalImage2, thermalImage3],
  },
  {
    title: "RGB Camera Fusion",
    images: [rgbImage1, rgbImage2],
  },
  {
    title: "Infrared Sensor Fusion",
    images: [infraredImage1, infraredImage2],
  },
  {
    title: "Emission Sensor Fusion",
    images: [emissionImage1, emissionImage2],
  },
];

export default function AlertDetailModal({ alert, onClose }: AlertDetailModalProps) {
  return (
    <div 
      className="fixed inset-0 bg-black/95 z-50 overflow-auto"
      data-testid="modal-alert-detail"
    >
      <div className="min-h-screen p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-2">
                {alert.location} - Detailed Analysis
              </h2>
              <p className="text-primary/70">
                {alert.coordinates} — {alert.time}
              </p>
            </div>
            <Button
              size="icon"
              variant="ghost"
              onClick={onClose}
              data-testid="button-close-modal"
            >
              <X className="w-6 h-6" />
            </Button>
          </div>

          <div className="space-y-8">
            {sensorSections.map((section, idx) => (
              <div key={idx} className="border border-primary/30 p-6 rounded-md">
                <h3 
                  className="text-2xl font-semibold text-primary mb-6"
                  data-testid={`text-section-${idx}`}
                >
                  {section.title}
                </h3>
                <div className={`grid gap-4 ${section.images.length === 3 ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1 md:grid-cols-2'}`}>
                  {section.images.map((img, imgIdx) => (
                    <img
                      key={imgIdx}
                      src={img}
                      alt={`${section.title} ${imgIdx + 1}`}
                      className="w-full h-auto rounded border border-primary/20"
                      data-testid={`img-sensor-${idx}-${imgIdx}`}
                    />
                  ))}
                </div>
              </div>
            ))}

            <div className="border border-primary/30 p-6 rounded-md">
              <h3 
                className="text-2xl font-semibold text-primary mb-4"
                data-testid="text-section-filtering"
              >
                False Alarm Filtering Section
              </h3>
              <div className="space-y-2 text-primary/80">
                <p data-testid="text-source">
                  <span className="font-semibold">Source:</span> Satellite Thermal Detection System
                </p>
                <p data-testid="text-location">
                  <span className="font-semibold">Location:</span> {alert.coordinates}
                </p>
              </div>
            </div>

            <div className="text-center py-8">
              <p 
                className="text-3xl font-bold text-primary"
                style={{ textShadow: '0 0 20px rgba(255, 95, 31, 0.5)' }}
                data-testid="text-probability"
              >
                Probability of Fire Detection: Above 80%
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
