import { gamesList } from '@/lib/content';
import { CheckCircle } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

export function WhatsIncludedSection() {
  const images = PlaceHolderImages.filter(img => img.id.startsWith('games-grid'));
  
  return (
    <section className="bg-secondary/50">
      <div className="container mx-auto">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Um Tesouro de 26 Jogos Bíblicos
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Tudo pronto para imprimir e usar em casa, na igreja, em células, EBD e eventos. Uma biblioteca completa de diversão com propósito.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <Card>
              <CardContent className="pt-6">
                <ul className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                  {gamesList.map((game, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircle className="mr-3 h-5 w-5 flex-shrink-0 text-primary" />
                      <span>{game}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
          <div className="overflow-hidden rounded-lg shadow-lg">
              <Image
                src="https://i.ibb.co/4wStF9yp/1763603927650.png"
                alt="Coleção de jogos bíblicos"
                width={600}
                height={400}
                className="h-full w-full object-cover transition-transform hover:scale-105"
                data-ai-hint="printable games"
              />
            </div>
        </div>
      </div>
    </section>
  );
}
