import { CalendarCheck, Home, Heart } from 'lucide-react';
import type { HowItWorksStep } from '../types';

export const howItWorksSteps: HowItWorksStep[] = [
  {
    number: '01',
    title: 'Termin buchen',
    description: 'Wählen Sie Ihren Wunschtermin bequem online oder telefonisch. Wir passen uns Ihrem Zeitplan an.',
    icon: CalendarCheck,
  },
  {
    number: '02',
    title: 'Wir kommen zu Ihnen',
    description: 'Unser geschultes Personal bringt alles mit – sterile Instrumente, Premium-Produkte und professionelle Ausstattung.',
    icon: Home,
  },
  {
    number: '03',
    title: 'Entspannen & genießen',
    description: 'Lehnen Sie sich zurück und genießen Sie Ihre persönliche Spa-Erfahrung in gewohnter Umgebung.',
    icon: Heart,
  },
];
