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
    <Card className={cn("relative flex flex-col w-full max-w-sm shadow-lg rounded-xl", isPopular ? "bg-primary text-primary-foreground border-4 border-yellow-400" : "bg-card")}>
      {isPopular && (
        <Badge className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 font-bold animate-zoom-in-out">MAIS VENDIDO</Badge>
      )}
      <CardHeader className="text-center pt-8">
        <CardTitle className="font-headline text-2xl font-bold">{planName}</CardTitle>
        <div className="flex items-baseline justify-center gap-1 py-4">
          <span className="text-5xl font-black tracking-tighter">
            {formatPrice(price)}
          </span>
        </div>
        <CardDescription className={cn(isPopular ? "text-primary-foreground/80" : "text-muted-foreground")}>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <Check className={cn("mr-3 mt-1 h-5 w-5 flex-shrink-0", isPopular ? "text-white" : "text-primary")} />
              <span className={cn(isPopular ? "text-primary-foreground/90" : "text-muted-foreground")}>{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button 
          className={cn("w-full font-bold", isPopular && "animate-zoom-in-out")}
          size="lg" 
          variant={isPopular ? 'secondary' : 'default'}
        >
          {buttonText}
        </Button>
      </CardFooter>
    </Card>
  );
}
