import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  light?: boolean;
  center?: boolean;
}

export default function SectionHeading({ title, subtitle, light = false, center = true }: SectionHeadingProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div ref={ref} className={`mb-14 md:mb-20 ${center ? 'text-center' : ''}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
        className="inline-block mb-4"
      >
        <div className="flex items-center gap-3 justify-center">
          <div className="h-px w-8 bg-gold" />
          <span className="text-gold text-sm font-medium tracking-[0.2em] uppercase">
            Pedigogo
          </span>
          <div className="h-px w-8 bg-gold" />
        </div>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className={`font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight ${
          light ? 'text-cream' : 'text-charcoal'
        }`}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`mt-5 text-lg md:text-xl max-w-2xl leading-relaxed ${
            center ? 'mx-auto' : ''
          } ${light ? 'text-cream/70' : 'text-warm-gray'}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
