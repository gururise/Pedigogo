import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Heart } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import GoldDivider from '../decorative/GoldDivider';

const footerLinks = [
  { label: 'Leistungen', href: '#services' },
  { label: 'So geht\'s', href: '#how-it-works' },
  { label: 'Über uns', href: '#about' },
  { label: 'Bewertungen', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Kontakt', href: '#contact' },
];

const contactInfo = [
  { icon: MapPin, text: 'Ganz Berlin & Umgebung' },
  { icon: Phone, text: '+49 30 123 456 78' },
  { icon: Mail, text: 'info@pedigogo.de' },
  { icon: Clock, text: 'Mo–So: 8:00 – 21:00' },
];

export default function Footer() {
  const { ref, isVisible } = useScrollAnimation();

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer ref={ref} className="bg-charcoal text-cream/80 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          {/* Top Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div className="lg:col-span-1">
              <span className="font-display text-2xl font-semibold text-cream tracking-wide">
                Pedi
                <span className="text-gold">gogo</span>
              </span>
              <p className="mt-4 text-cream/60 leading-relaxed text-sm">
                Exklusive Pediküre bei Ihnen zu Hause in Berlin.
                Professionell, diskret und komfortabel.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="font-display text-lg text-cream mb-5">Navigation</h4>
              <ul className="space-y-3">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className="text-sm text-cream/60 hover:text-gold transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-display text-lg text-cream mb-5">Kontakt</h4>
              <ul className="space-y-3">
                {contactInfo.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <item.icon className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-cream/60">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-display text-lg text-cream mb-5">Rechtliches</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-sm text-cream/60 hover:text-gold transition-colors duration-200">
                    Impressum
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-cream/60 hover:text-gold transition-colors duration-200">
                    Datenschutz
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-cream/60 hover:text-gold transition-colors duration-200">
                    AGB
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <GoldDivider className="mb-8" />

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-cream/40">
            <p>
              © {new Date().getFullYear()} Pedigogo. Alle Rechte vorbehalten.
            </p>
            <p className="flex items-center gap-1">
              Gemacht mit <Heart className="w-3 h-3 text-gold fill-gold" /> in Berlin
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
