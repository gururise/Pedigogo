import { Shield, Eye, Armchair, Lock } from 'lucide-react';
import type { ValueItem } from '../types';

export const values: ValueItem[] = [
  {
    title: 'Hygiene',
    description: 'Sterile Instrumente, desinfizierte Oberflächen und strikte Hygieneprotokolle bei jeder Behandlung.',
    icon: Shield,
  },
  {
    title: 'Diskretion',
    description: 'Ihre Privatsphäre steht an erster Stelle. Unauffällige Anfahrt und vertrauliche Behandlung.',
    icon: Eye,
  },
  {
    title: 'Komfort',
    description: 'Genießen Sie professionelle Pflege in Ihrer vertrauten Umgebung – ohne Anfahrt oder Wartezeiten.',
    icon: Armchair,
  },
  {
    title: 'Privatsphäre',
    description: 'Persönliche Betreuung ohne Neugierige Blicke. Ihre Behandlung, Ihre Regeln.',
    icon: Lock,
  },
];
