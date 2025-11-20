'use client';

import { useState, useEffect } from 'react';
import { CheckCircle } from 'lucide-react';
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

      // Desaparecer após 3 segundos
      setTimeout(() => {
        setIsVisible(false);
      }, 3000);
    };

    // Lógica corrigida de intervalo
    let intervalId: NodeJS.Timeout;

    // Mostra a primeira notificação depois de 5 segundos
    const initialTimeout = setTimeout(() => {
      showRandomNotification();
      // Depois da primeira, agenda as próximas a cada 30 segundos
      intervalId = setInterval(showRandomNotification, 30000);
    }, 5000);
    

    return () => {
      clearTimeout(initialTimeout);
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, []);

  if (!notification) {
    return null;
  }

  return (
    <div className="fixed top-4 right-4 z-50 w-full max-w-sm">
        <Card
          className={cn(
            "p-4 shadow-2xl transition-all duration-500 ease-in-out",
            "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-right-full",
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
          </div>
        </Card>
    </div>
  );
}
