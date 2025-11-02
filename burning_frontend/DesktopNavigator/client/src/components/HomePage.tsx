import indiaMapImage from "@assets/generated_images/India_map_fire_hotspots_035c6397.png";
import rgbOverlay1 from "@assets/generated_images/RGB_fusion_overlay_1_9d1696d2.png";
import rgbOverlay2 from "@assets/generated_images/RGB_fusion_overlay_2_dafefb6d.png";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8">
      <h1 
        className="text-6xl font-bold text-primary mb-4 tracking-wider"
        data-testid="text-inferno-heading"
        style={{ fontFamily: 'Orbitron, Poppins, sans-serif' }}
      >
        INFERNO
      </h1>
      <p 
        className="text-lg text-primary/80 mb-12 text-center max-w-3xl"
        data-testid="text-inferno-subtitle"
      >
        Integrated Network for Fire Emission and Radiative Investigation Operation
      </p>
      <div className="relative max-w-4xl w-full">
        <img 
          src={indiaMapImage} 
          alt="India map with fire hotspots" 
          className="w-full h-auto"
          data-testid="img-india-map"
        />
        <img 
          src={rgbOverlay1} 
          alt="RGB satellite fusion 1" 
          className="absolute top-4 right-4 w-32 h-32 border-2 border-primary/40 rounded"
          data-testid="img-rgb-overlay-1"
        />
        <img 
          src={rgbOverlay2} 
          alt="RGB satellite fusion 2" 
          className="absolute bottom-4 left-4 w-32 h-32 border-2 border-primary/40 rounded"
          data-testid="img-rgb-overlay-2"
        />
      </div>
    </div>
  );
}
