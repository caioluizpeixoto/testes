import Image from 'next/image';
import { testimonials } from '@/lib/content';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

export function TestimonialsSection() {
  return (
    <section className="bg-secondary/50">
      <div className="container mx-auto">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Amado por Pais, Líderes e Crianças
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Veja o que estão dizendo sobre os jogos que estão transformando famílias e ministérios.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => {
            const image = PlaceHolderImages.find(img => img.id === testimonial.avatar);
            return (
              <Card key={testimonial.id} className="flex flex-col justify-between">
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">"{testimonial.comment}"</p>
                </CardContent>
                <div className="flex items-center gap-4 p-6 pt-0">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={testimonial.name}
                      width={56}
                      height={56}
                      className="h-14 w-14 rounded-full object-cover"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
