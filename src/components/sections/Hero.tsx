import { motion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import Button from '../ui/Button';
import FloatingElement from '../decorative/FloatingElement';
import { useParallax } from '../../hooks/useParallax';

export default function Hero() {
  const parallaxOffset = useParallax(0.3);

  const handleScrollToServices = () => {
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-cream">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, var(--color-charcoal) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Decorative Floating Elements */}
      <FloatingElement
        variant="leaf"
        size="lg"
        className="top-[15%] left-[8%] opacity-40"
        delay={0}
      />
      <FloatingElement
        variant="petal"
        size="md"
        className="top-[25%] right-[12%] opacity-30"
        delay={1}
      />
      <FloatingElement
        variant="circle"
        size="sm"
        className="bottom-[30%] left-[15%] opacity-20"
        delay={2}
      />
      <FloatingElement
        variant="leaf"
        size="md"
        className="bottom-[20%] right-[8%] opacity-25"
        delay={1.5}
      />
      <FloatingElement
        variant="petal"
        size="sm"
        className="top-[60%] left-[5%] opacity-20"
        delay={3}
      />
      <FloatingElement
        variant="circle"
        size="lg"
        className="top-[10%] right-[25%] opacity-15"
        delay={0.5}
      />

      {/* Gold gradient overlay */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold/5 to-transparent pointer-events-none" />

      {/* Content */}
      <div
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 pt-32 pb-20"
        style={{ transform: `translateY(${parallaxOffset * 0.1}px)` }}
      >
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 border border-gold/20 rounded-full mb-8"
          >
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="text-sm font-medium text-gold tracking-wide">
              Exklusive Haus-Pediküre in Berlin
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] text-charcoal mb-6"
          >
            Wohlbefinden,{' '}
            <span className="text-gold-gradient italic">das zu Ihnen</span>
            <br />
            nach Hause kommt
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-warm-gray leading-relaxed max-w-xl mb-10"
          >
            Professionelle Pediküre in gewohnter Umgebung. Diskret, hygienisch
            und auf Ihren Komfort zugeschnitten – für Füße, die es verdienen.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button size="lg" onClick={handleScrollToContact}>
              Jetzt Termin vereinbaren
            </Button>
            <Button variant="outline" size="lg" onClick={handleScrollToServices}>
              Leistungen entdecken
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="mt-14 flex flex-wrap items-center gap-8 text-sm text-warm-gray"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span>500+ zufriedene Kundinnen</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span>5-Sterne Bewertungen</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span>100% Hygiene-Garantie</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.button
          onClick={handleScrollToServices}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-warm-gray hover:text-gold transition-colors cursor-pointer"
        >
          <span className="text-xs tracking-widest uppercase">Entdecken</span>
          <ArrowDown className="w-5 h-5" />
        </motion.button>
      </motion.div>
    </section>
  );
}
