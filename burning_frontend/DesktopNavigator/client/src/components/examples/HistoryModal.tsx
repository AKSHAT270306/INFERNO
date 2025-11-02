import { useState } from 'react';
import HistoryModal from '../HistoryModal';
import { Button } from '@/components/ui/button';

export default function HistoryModalExample() {
  const [isOpen, setIsOpen] = useState(true);

  const mockLocation = {
    id: "bathinda",
    name: "Bathinda",
  };

  return (
    <div>
      {!isOpen && (
        <Button onClick={() => setIsOpen(true)} variant="default">
          Open History Modal
        </Button>
      )}
      {isOpen && (
        <HistoryModal
          location={mockLocation}
          onClose={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
