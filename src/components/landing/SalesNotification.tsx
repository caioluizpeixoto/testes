'use client';

import { useState, useEffect } from 'react';
import { CheckCircle, X } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { firstNames, lastNames, cities } from '@/lib/content';
import { cn } from '@/lib/utils';

interface Notification {
  id: number;
  name: string;
  location: string;
  plan: string;
}

export function SalesNotification() {
  const [notification, setNotification] = useState<Notification | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const getRandomElement = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    
    const showRandomNotification = () => {
      const name = `${getRandomElement(firstNames)} ${getRandomElement(lastNames)}`;
      const locationData = getRandomElement(cities);
      const location = `${locationData.city} - ${locationData.state}`;
      const plan = Math.random() > 0.3 ? "Kit Completo + Bônus" : "Kit de Jogos Bíblicos";

      const newNotification: Notification = {
        id: Date.now(),
        name,
        location,
        plan,
      };

      setNotification(newNotification);
      setIsVisible(true);

      setTimeout(() => {
        setIsVisible(false);
      }, 5000);
    };

    const scheduleNextNotification = () => {
      const randomInterval = Math.random() * (45000 - 20000) + 20000; // 20-45 seconds
      setTimeout(() => {
        showRandomNotification();
        scheduleNextNotification();
      }, randomInterval);
    };

    const initialDelay = setTimeout(scheduleNextNotification, 5000); // Initial delay

    return () => clearTimeout(initialDelay);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
  }

  return (
    <div className="fixed bottom-4 left-4 z-50 w-full max-w-sm">
      {notification && (
        <Card
          className={cn(
            "p-4 shadow-2xl transition-all duration-500 ease-in-out",
            "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:slide-out-to-left-full data-[state=open]:slide-in-from-left-full",
          )}
          data-state={isVisible ? 'open' : 'closed'}
        >
          <div className="flex items-start gap-4">
            <CheckCircle className="h-6 w-6 flex-shrink-0 text-green-500 mt-1" />
            <div className="flex-1">
              <p className="font-semibold text-sm">{notification.name}</p>
              <p className="text-sm text-muted-foreground">de {notification.location}</p>
              <p className="text-xs text-muted-foreground mt-1">
                acabou de adquirir o {notification.plan}!
              </p>
            </div>
            <button onClick={handleClose} className="text-muted-foreground hover:text-foreground">
              <X className="h-4 w-4" />
            </button>
          </div>
        </Card>
      )}
    </div>
  );
}
