'use client'

import { Check } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface PricingCardProps {
  planName: string;
  price: number;
  description: string;
  features: string[];
  buttonText: string;
  isPopular: boolean;
}

export function PricingCard({ planName, price, description, features, buttonText, isPopular }: PricingCardProps) {
  
  const formatPrice = (value: number) => {
    return value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
  };

  return (
    <Card className={cn("relative flex flex-col w-full max-w-sm shadow-lg", isPopular && "border-primary border-2 shadow-primary/20")}>
      {isPopular && (
        <Badge className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary">MAIS VENDIDO</Badge>
      )}
      <CardHeader className="text-center">
        <CardTitle className="font-headline text-2xl">{planName}</CardTitle>
        <div className="flex items-baseline justify-center gap-1">
          <span className="text-4xl font-bold tracking-tighter">
            {formatPrice(price)}
          </span>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <Check className="mr-2 mt-1 h-5 w-5 flex-shrink-0 text-primary" />
              <span className="text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button className="w-full" size="lg" variant={isPopular ? 'default' : 'outline'}>
          {buttonText}
        </Button>
      </CardFooter>
    </Card>
  );
}
