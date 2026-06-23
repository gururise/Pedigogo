import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
}

export default function Card({ children, className = '', delay = 0, hover = true }: CardProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      whileHover={hover ? { y: -5, transition: { duration: 0.2 } } : undefined}
      className={`bg-white/70 backdrop-blur-sm border border-sand/30 rounded-sm p-6 shadow-sm ${
        hover ? 'hover:shadow-md hover:border-gold/30' : ''
      } transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
}
