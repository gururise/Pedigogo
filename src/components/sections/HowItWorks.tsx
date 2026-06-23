import { motion } from 'framer-motion';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import { howItWorksSteps } from '../../data/howItWorks';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

function StepCard({ step, index }: { step: typeof howItWorksSteps[0]; index: number }) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative text-center group"
    >
      {/* Connector Line (hidden on last) */}
      {index < howItWorksSteps.length - 1 && (
        <div className="hidden lg:block absolute top-16 left-[60%] w-[80%] h-px bg-gradient-to-r from-gold/30 to-transparent" />
      )}

      {/* Icon Container */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="relative inline-flex items-center justify-center w-28 h-28 mx-auto mb-8 rounded-full bg-gradient-to-br from-gold/10 to-gold/5 border border-gold/20 group-hover:border-gold/40 transition-all duration-300"
      >
        <step.icon className="w-10 h-10 text-gold" />

        {/* Number Badge */}
        <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-gold text-white flex items-center justify-center font-display text-sm font-semibold shadow-lg">
          {step.number}
        </div>
      </motion.div>

      {/* Content */}
      <h3 className="font-display text-xl md:text-2xl text-charcoal mb-4">
        {step.title}
      </h3>
      <p className="text-warm-gray leading-relaxed max-w-xs mx-auto">
        {step.description}
      </p>
    </motion.div>
  );
}

export default function HowItWorks() {
  return (
    <Section id="how-it-works">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeading
          title="So einfach geht's"
          subtitle="In drei Schritten zu gepflegten Füßen – bequem bei Ihnen zu Hause."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {howItWorksSteps.map((step, index) => (
            <StepCard key={step.number} step={step} index={index} />
          ))}
        </div>
      </div>
    </Section>
  );
}
