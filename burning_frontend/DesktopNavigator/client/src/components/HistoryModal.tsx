import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HistoryLocation {
  id: string;
  name: string;
}

interface HistoryModalProps {
  location: HistoryLocation;
  onClose: () => void;
}

export default function HistoryModal({ location, onClose }: HistoryModalProps) {
  return (
    <div 
      className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-8"
      data-testid="modal-history"
      onClick={onClose}
    >
      <div 
        className="bg-background border-2 border-primary p-8 rounded-md max-w-md w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-primary">
            {location.name}
          </h3>
          <Button
            size="icon"
            variant="ghost"
            onClick={onClose}
            data-testid="button-close-history-modal"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        <p 
          className="text-center text-primary/70 text-lg"
          data-testid="text-no-records"
        >
          No records now.
        </p>
      </div>
    </div>
  );
}
