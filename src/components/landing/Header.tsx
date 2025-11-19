import { Bird } from 'lucide-react';

export function Header() {
  return (
    <header className="py-4 md:py-6 bg-background/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto flex items-center gap-3">
        <Bird className="text-primary h-7 w-7" />
        <h1 className="text-2xl font-bold font-headline text-foreground">
          FaithPlay Adventures
        </h1>
      </div>
    </header>
  );
}
