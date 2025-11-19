import { Header } from '@/components/landing/Header';
import { HeroSection } from '@/components/landing/HeroSection';
import { ProblemSolutionSection } from '@/components/landing/ProblemSolutionSection';
import { WhatsIncludedSection } from '@/components/landing/WhatsIncludedSection';
import { BenefitsSection } from '@/components/landing/BenefitsSection';
import { BonusSection } from '@/components/landing/BonusSection';
import { TestimonialsSection } from '@/components/landing/TestimonialsSection';
import { GuaranteeSection } from '@/components/landing/GuaranteeSection';
import { FinalCtaSection } from '@/components/landing/FinalCtaSection';
import { Footer } from '@/components/landing/Footer';
import { SalesNotification } from '@/components/landing/SalesNotification';
import { GenerateBonusContentSection } from '@/components/landing/GenerateBonusContentSection';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ProblemSolutionSection />
        <WhatsIncludedSection />
        <BenefitsSection />
        <BonusSection />
        <GenerateBonusContentSection />
        <TestimonialsSection />
        <GuaranteeSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <SalesNotification />
    </div>
  );
}
