import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
  noPadding?: boolean;
}

export default function Section({ id, children, className = '', dark = false, noPadding = false }: SectionProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.05 });

  return (
    <section
      id={id}
      ref={ref}
      className={`relative ${dark ? 'bg-charcoal text-cream' : 'bg-cream'} ${
        noPadding ? '' : 'py-20 md:py-28 lg:py-32'
      } ${className}`}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        {children}
      </motion.div>
    </section>
  );
}
