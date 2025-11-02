import { useState } from 'react';
import AlertDetailModal from '../AlertDetailModal';
import { Button } from '@/components/ui/button';

export default function AlertDetailModalExample() {
  const [isOpen, setIsOpen] = useState(true);

  const mockAlert = {
    id: "bathinda",
    location: "Bathinda",
    coordinates: "30.2110° N, 74.9455° E",
    time: "11:50 AM",
  };

  return (
    <div>
      {!isOpen && (
        <Button onClick={() => setIsOpen(true)} variant="default">
          Open Alert Detail
        </Button>
      )}
      {isOpen && (
        <AlertDetailModal
          alert={mockAlert}
          onClose={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
