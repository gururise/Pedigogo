import { motion } from 'framer-motion';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import GoldDivider from '../decorative/GoldDivider';
import FloatingElement from '../decorative/FloatingElement';
import { values } from '../../data/values';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

function ValueCard({ value, index }: { value: typeof values[0]; index: number }) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="text-center group"
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="inline-flex items-center justify-center w-16 h-16 mx-auto mb-5 rounded-full bg-gold/10 border border-gold/20 group-hover:bg-gold/20 transition-all duration-300"
      >
        <value.icon className="w-7 h-7 text-gold" />
      </motion.div>

      <h3 className="font-display text-xl text-charcoal mb-3">
        {value.title}
      </h3>
      <p className="text-warm-gray text-sm leading-relaxed max-w-xs mx-auto">
        {value.description}
      </p>
    </motion.div>
  );
}

export default function About() {
  const { ref: storyRef, isVisible: storyVisible } = useScrollAnimation();

  return (
    <Section id="about" dark>
      {/* Decorative Elements */}
      <FloatingElement
        variant="leaf"
        size="md"
        className="top-[10%] right-[5%] opacity-20"
        delay={0}
      />
      <FloatingElement
        variant="circle"
        size="sm"
        className="bottom-[15%] left-[8%] opacity-15"
        delay={1.5}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeading
          title="Unsere Philosophie"
          subtitle="Wir glauben, dass Fußpflege mehr ist nur eine Behandlung – sie ist ein Moment der Achtsamkeit."
          light
        />

        {/* Story Section */}
        <motion.div
          ref={storyRef}
          initial={{ opacity: 0, y: 40 }}
          animate={storyVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto mb-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-cream/70 leading-relaxed mb-6">
                Pedigogo wurde mit einer einfachen Vision gegründet: Professionelle
                Fußpflege sollte für jeden zugänglich sein – ohne Kompromisse bei
                Hygiene, Komfort oder Diskretion.
              </p>
              <p className="text-cream/70 leading-relaxed">
                Wir kommen zu Ihnen nach Hause, damit Sie sich in Ihrer vertrauten
                Umgebung vollkommen entspannen können. Unsere speziell geschulten
                Fußpfleger bringen professionelle Ausstattung und jahrelange
                Erfahrung mit – für ein Ergebnis, das überzeugt.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-sm overflow-hidden bg-gradient-to-br from-gold/20 to-gold/5 border border-gold/20">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <span className="font-display text-6xl font-semibold text-gold">10+</span>
                    <p className="text-cream/60 mt-2">Jahre Erfahrung</p>
                  </div>
                </div>
              </div>
              {/* Decorative corner */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-gold/30 rounded-br-sm" />
            </div>
          </div>
        </motion.div>

        <GoldDivider className="mb-16" />

        {/* Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {values.map((value, index) => (
            <ValueCard key={value.title} value={value} index={index} />
          ))}
        </div>
      </div>
    </Section>
  );
}
