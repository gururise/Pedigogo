import { Scissors, Sparkles, Crown, Clock, Euro } from 'lucide-react';
import type { Service } from '../types';

export const services: Service[] = [
  {
    id: 'classic',
    name: 'Klassische Pediküre',
    subtitle: 'Pflege & Wohlbefinden',
    description: 'Professionelle Pediküre mit gründlicher Fußpflege, Nagelpflege und entspannender Massage. Ideal für die regelmäßige Pflege.',
    duration: '60 Min.',
    price: '89',
    icon: Scissors,
    features: [
      'Fußbad mit ätherischen Ölen',
      'Nagelpflege & Nagelhautbehandlung',
      'Hornhautentfernung',
      'Entspannende Fußmassage',
      'Abschließende Pflegecreme',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Pediküre',
    subtitle: 'Intensiv & Verwöhnend',
    description: 'Umfassende Pediküre mit erweiterten Pflegebehandlungen, Peeling und intensiver Feuchtigkeitspflege für seidig weiche Füße.',
    duration: '90 Min.',
    price: '129',
    icon: Sparkles,
    popular: true,
    features: [
      'Alles aus der Klassischen Pediküre',
      'Intensives Fußpeeling',
      'Paraffinbad für tiefe Feuchtigkeit',
      'Nagellack oder Gellack nach Wahl',
      'Premium Handcreme als Geschenk',
    ],
  },
  {
    id: 'luxury',
    name: 'Luxus Pediküre',
    subtitle: 'Das Ultimative Erlebnis',
    description: 'Unser exklusivstes Angebot: Eine ganzheitliche Spa-Erfahrung mit luxuriösen Produkten, Hot-Stone-Massage und individueller Beratung.',
    duration: '120 Min.',
    price: '189',
    icon: Crown,
    features: [
      'Alles aus der Premium Pediküre',
      'Hot-Stone-Fußmassage',
      'Luxus-Maske mit Goldextrakten',
      'Individuelle Nageldesign-Beratung',
      'Exklusive After-Care Produkte',
    ],
  },
];

export const serviceHighlights = [
  { icon: Clock, label: 'Flexible Termine', description: 'Auch abends & am Wochenende' },
  { icon: Euro, label: 'Transparente Preise', description: 'Keine versteckten Kosten' },
];
