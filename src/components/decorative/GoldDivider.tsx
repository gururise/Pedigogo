import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export default function GoldDivider({ className = '' }: { className?: string }) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <motion.div
      ref={ref}
      initial={{ scaleX: 0, opacity: 0 }}
      animate={isVisible ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`flex items-center justify-center gap-4 py-2 ${className}`}
    >
      <div className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-gold/40" />
      <div className="w-1.5 h-1.5 rounded-full bg-gold" />
      <div className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-gold/40" />
    </motion.div>
  );
}
