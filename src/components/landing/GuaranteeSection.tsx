import { ShieldCheck } from 'lucide-react';

export function GuaranteeSection() {
  return (
    <section className="bg-secondary/50">
      <div className="container mx-auto">
        <div className="mx-auto max-w-4xl rounded-xl border-2 border-primary/20 bg-background p-8 text-center shadow-lg">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <h2 className="mt-6 font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Garantia Incondicional de 7 Dias
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Você tem 7 dias para testar todos os jogos e bônus. Se por qualquer motivo não gostar ou não achar que valeu a pena, basta nos enviar um e-mail e devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia. O risco é todo nosso.
          </p>
        </div>
      </div>
    </section>
  );
}
