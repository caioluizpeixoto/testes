import { PricingCard } from './PricingCard';

export function FinalCtaSection() {
  return (
    <section>
      <div className="container mx-auto">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Seu filho merece brincar com algo que edifica.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Escolha o plano ideal para sua família e comece hoje mesmo a transformar o aprendizado em uma aventura de fé.
          </p>
        </div>
        <div className="mt-12 flex flex-col items-center justify-center gap-8 sm:flex-row sm:items-stretch">
          <PricingCard
            planName="Plano Comum"
            price={10}
            description="Inclui apenas os 26 jogos imprimíveis."
            features={['26 jogos bíblicos imprimíveis', 'Acesso imediato', 'Acesso vitalício', '7 dias de garantia']}
            buttonText="Quero só os Jogos"
            isPopular={false}
          />
          <PricingCard
            planName="Plano Mais Vendido"
            price={19.90}
            description="Acesso completo com todos os jogos e bônus."
            features={[
              '26 jogos bíblicos imprimíveis',
              '5 bônus exclusivos',
              'Acesso vitalício',
              'Uso ilimitado',
              'Atualizações futuras'
            ]}
            buttonText="Quero o Kit Completo"
            isPopular={true}
          />
        </div>
      </div>
    </section>
  );
}
