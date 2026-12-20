import { Car, Droplets, Sparkles, SprayCan, User, WashingMachine, Wind, Zap } from 'lucide-react';

/** The one list of RoundU services. Home, the Services page and the Terms all use this, so the count always matches. */
export const services = [
  { icon: Droplets, name: 'Plumber', line: 'Leaks, taps, drains and fittings.' },
  { icon: Zap, name: 'Electrician', line: 'Wiring, switches, fans and lights.' },
  { icon: Wind, name: 'AC repair', line: 'Service, gas top-up and cleaning.' },
  { icon: SprayCan, name: 'Cleaning', line: 'Deep and regular home cleaning.' },
  { icon: WashingMachine, name: 'Washing machine', line: 'Repairs and drum cleaning.' },
  { icon: Car, name: 'Car wash', line: 'At your doorstep, inside and out.' },
  { icon: User, name: 'Acting drivers', line: 'A verified driver for your car.' },
  { icon: Sparkles, name: 'Expert services', line: 'For jobs that need a specialist.' },
];
