import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function ProblemSolutionSection() {
  const image = PlaceHolderImages.find(img => img.id === 'family-playing');

  return (
    <section className="bg-secondary/50">
      <div className="container mx-auto">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1 rounded-lg overflow-hidden shadow-2xl">
             {image && (
                <Image
                    src={image.imageUrl}
                    alt={image.description}
                    width={1200}
                    height={800}
                    className="h-full w-full object-cover"
                    data-ai-hint={image.imageHint}
                />
            )}
          </div>
          <div className="order-1 lg:order-2 text-center lg:text-left">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              A infância está sendo engolida por telas. Existe um caminho melhor.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Telas rápidas, conteúdos rasos e estímulos que não ensinam nada estão disputando a atenção dos nossos filhos. Mas existe um jeito simples de direcionar tudo isso para algo eterno: brincadeiras que plantam fé.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              O que uma criança aprende agora molda o que ela acredita para sempre. Com nosso kit, você transforma momentos de diversão em sementes de fé, amor e valores que durarão a vida inteira.
            </p>
            <p className="mt-4 text-xl font-semibold">
              Brincadeira vira conexão. Conexão vira memória. Memória vira fé.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
