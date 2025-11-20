import { PricingCard } from './PricingCard';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function HeroSection() {
  const gamesCollage = PlaceHolderImages.find(img => img.id === 'games-collage');

  return (
    <section className="bg-secondary/50">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <h1 className="font-headline text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl">
              26 jogos bíblicos que fazem seu filho{' '}
              <span className="text-primary">brincar, aprender e crescer na fé</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl lg:mx-0 mx-auto">
              Tudo de forma leve, divertida e inesquecível. Transforme o tempo de tela em tempo com propósito. Ensine valores cristãos enquanto seu filho se diverte.
            </p>
            {gamesCollage && (
              <div className="mt-8 rounded-lg overflow-hidden shadow-xl">
                 <Image
                    src={gamesCollage.imageUrl}
                    alt={gamesCollage.description}
                    width={1200}
                    height={800}
                    className="h-full w-full object-cover"
                    data-ai-hint={gamesCollage.imageHint}
                />
              </div>
            )}
          </div>
          <div className="flex flex-col items-center gap-6 lg:flex-row lg:justify-end">
            <PricingCard
              planName="Plano Comum"
              price={10}
              description="Inclui apenas os 26 jogos imprimíveis do pacote original."
              features={['26 jogos bíblicos imprimíveis', 'Acesso imediato', 'Acesso vitalício', '7 dias de garantia']}
              buttonText="Quero só os Jogos"
              isPopular={false}
            />
            <PricingCard
              planName="Plano Mais Vendido"
              price={19.90}
              description="Acesso completo com todos os jogos e bônus exclusivos para uma experiência transformadora."
              features={[
                '26 jogos bíblicos imprimíveis',
                '5 bônus exclusivos',
                'Acesso vitalício',
                'Uso ilimitado para ensino/igreja'
              ]}
              buttonText="Quero o Kit Completo + Bônus"
              isPopular={true}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
