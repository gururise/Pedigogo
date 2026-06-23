import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, Mail, MapPin, CheckCircle } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  message: string;
}

const initialFormData: FormData = {
  name: '',
  email: '',
  phone: '',
  service: '',
  date: '',
  time: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { ref, isVisible } = useScrollAnimation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
    setFormData(initialFormData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <Section id="contact">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeading
          title="Termin vereinbaren"
          subtitle="Buchen Sie Ihren Wunschtermin bequem online. Wir melden uns innerhalb von 24 Stunden bei Ihnen."
        />

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-12"
        >
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h3 className="font-display text-2xl text-charcoal mb-6">
                Kontaktieren Sie uns
              </h3>
              <p className="text-warm-gray leading-relaxed mb-8">
                Sie haben Fragen oder möchten persönlich beraten werden?
                Wir sind für Sie da.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="font-medium text-charcoal">Telefon</p>
                  <p className="text-warm-gray">+49 30 123 456 78</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="font-medium text-charcoal">E-Mail</p>
                  <p className="text-warm-gray">info@pedigogo.de</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="font-medium text-charcoal">Servicegebiet</p>
                  <p className="text-warm-gray">Ganz Berlin & Umgebung</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white/80 backdrop-blur-sm border border-sand/30 rounded-sm p-8 md:p-10">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="font-display text-2xl text-charcoal mb-2">
                    Vielen Dank!
                  </h3>
                  <p className="text-warm-gray">
                    Wir haben Ihre Anfrage erhalten und melden uns in Kürze.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-cream border border-sand/40 rounded-sm text-charcoal placeholder-warm-gray/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-colors"
                        placeholder="Ihr vollständiger Name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-2">
                        E-Mail *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-cream border border-sand/40 rounded-sm text-charcoal placeholder-warm-gray/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-colors"
                        placeholder="ihre@email.de"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-2">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-cream border border-sand/40 rounded-sm text-charcoal placeholder-warm-gray/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-colors"
                      placeholder="+49 30 ..."
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-charcoal mb-2">
                      Gewünschte Leistung *
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-cream border border-sand/40 rounded-sm text-charcoal focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-colors appearance-none cursor-pointer"
                    >
                      <option value="">Bitte wählen...</option>
                      <option value="classic">Klassische Pediküre – €89</option>
                      <option value="premium">Premium Pediküre – €129</option>
                      <option value="luxury">Luxus Pediküre – €189</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="date" className="block text-sm font-medium text-charcoal mb-2">
                        Wunschdatum
                      </label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-cream border border-sand/40 rounded-sm text-charcoal focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-colors cursor-pointer"
                      />
                    </div>

                    <div>
                      <label htmlFor="time" className="block text-sm font-medium text-charcoal mb-2">
                        Uhrzeit
                      </label>
                      <select
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-cream border border-sand/40 rounded-sm text-charcoal focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-colors appearance-none cursor-pointer"
                      >
                        <option value="">Bitte wählen...</option>
                        <option value="morning">Vormittag (8–12 Uhr)</option>
                        <option value="afternoon">Nachmittag (12–17 Uhr)</option>
                        <option value="evening">Abend (17–21 Uhr)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-2">
                      Nachricht
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 bg-cream border border-sand/40 rounded-sm text-charcoal placeholder-warm-gray/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-colors resize-none"
                      placeholder="Besondere Wünsche oder Anmerkungen..."
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    <Send className="w-5 h-5 mr-2" />
                    Anfrage absenden
                  </Button>

                  <p className="text-xs text-warm-gray text-center">
                    Wir melden uns innerhalb von 24 Stunden bei Ihnen zur Terminbestätigung.
                  </p>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
