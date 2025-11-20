import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function ProblemSolutionSection() {

  return (
    <section className="bg-white">
      <div className="container mx-auto">
        <div className="grid items-center gap-12 lg:grid-cols-1">
          <div className="order-1 lg:order-2 text-center lg:text-left">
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
