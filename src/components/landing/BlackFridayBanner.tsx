import { Megaphone } from 'lucide-react';

export function BlackFridayBanner() {
  return (
    <div className="bg-yellow-400 text-yellow-900 font-bold text-center py-2 px-4">
      <div className="container mx-auto flex items-center justify-center gap-2">
        <Megaphone className="h-5 w-5 animate-pulse" />
        <p>
          OFERTA DE BLACK FRIDAY: Leve tudo com mais de 80% de desconto por tempo limitado!
        </p>
      </div>
    </div>
  );
}
