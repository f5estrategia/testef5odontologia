import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { MobileStickyCTA } from '@/components/layout/MobileStickyCTA';
import { Hero } from '@/components/sections/Hero';
import { Manifesto } from '@/components/sections/Manifesto';
import { Problema } from '@/components/sections/Problema';
import { Storytelling } from '@/components/storytelling/Storytelling';
import { Era } from '@/components/sections/Era';
import { Bastidores } from '@/components/sections/Bastidores';
import { Metodo } from '@/components/sections/Metodo';
import { Cases } from '@/components/sections/Cases';
import { DashboardExperience } from '@/components/sections/DashboardExperience';
import { Prova } from '@/components/sections/Prova';
import { Diferencial } from '@/components/sections/Diferencial';
import { Insights } from '@/components/sections/Insights';
import { CTAFinal } from '@/components/sections/CTAFinal';
import { Marquee } from '@/components/primitives/Marquee';

const MARQUEE_ITEMS = [
  { label: 'Posicionamento premium' },
  { label: 'Autoridade de marca', outline: true },
  { label: 'Aquisição previsível' },
  { label: 'Inteligência comercial', outline: true },
  { label: 'High ticket' },
  { label: 'Escala controlada', outline: true },
];

export default function HomePage() {
  return (
    <>
      <Nav />
      <main className="relative">
        <Hero />
        <Manifesto />
        <Problema />
        <Storytelling />
        <Era />
        <Bastidores />
        <Marquee items={MARQUEE_ITEMS} />
        <Metodo />
        <Cases />
        <DashboardExperience />
        <Prova />
        <Diferencial />
        <Insights />
        <CTAFinal />
      </main>
      <Footer />
      <MobileStickyCTA />
    </>
  );
}
