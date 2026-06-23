import { motion } from 'framer-motion';
import { Check, Clock, Star } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import { services } from '../../data/services';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className={`relative group bg-white/80 backdrop-blur-sm rounded-sm border overflow-hidden transition-all duration-500 ${
        service.popular
          ? 'border-gold/40 shadow-lg shadow-gold/10'
          : 'border-sand/30 shadow-sm hover:border-gold/30 hover:shadow-md'
      }`}
    >
      {/* Popular Badge */}
      {service.popular && (
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-gold to-gold-dark py-2 px-4 text-center">
          <span className="flex items-center justify-center gap-1.5 text-white text-sm font-medium">
            <Star className="w-3.5 h-3.5 fill-white" />
            Beliebteste Wahl
          </span>
        </div>
      )}

      <div className={`p-8 ${service.popular ? 'pt-14' : ''}`}>
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-gold/10 mb-6 group-hover:bg-gold/20 transition-colors duration-300">
          <service.icon className="w-7 h-7 text-gold" />
        </div>

        {/* Title & Price */}
        <h3 className="font-display text-2xl text-charcoal mb-1">
          {service.name}
        </h3>
        <p className="text-gold text-sm font-medium mb-4">
          {service.subtitle}
        </p>

        {/* Price */}
        <div className="flex items-baseline gap-1 mb-6">
          <span className="font-display text-4xl font-semibold text-charcoal">
            €{service.price}
          </span>
          <span className="text-warm-gray text-sm">
            / {service.duration}
          </span>
        </div>

        {/* Description */}
        <p className="text-warm-gray leading-relaxed mb-6 text-sm">
          {service.description}
        </p>

        {/* Features */}
        <ul className="space-y-3 mb-8">
          {service.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3">
              <Check className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
              <span className="text-charcoal-light text-sm">{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Button
          variant={service.popular ? 'primary' : 'outline'}
          className="w-full"
          onClick={() => {
            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          Termin buchen
        </Button>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <Section id="services" className="bg-cream-dark/50">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeading
          title="Unsere Leistungen"
          subtitle="Wählen Sie die Behandlung, die zu Ihnen passt. Jede wird mit höchster Sorgfalt und Hygiene durchgeführt."
        />

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        {/* Bottom Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12 text-warm-gray text-sm"
        >
          <Clock className="w-4 h-4 inline mr-1.5 -mt-0.5" />
          Alle Preise inkl. Anfahrt innerhalb Berlins. Termine auch abends & am Wochenende verfügbar.
        </motion.p>
      </div>
    </Section>
  );
}
