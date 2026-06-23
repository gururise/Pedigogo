import { motion } from 'framer-motion';

interface FloatingLeafProps {
  className?: string;
  delay?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'leaf' | 'petal' | 'circle';
}

export default function FloatingElement({
  className = '',
  delay = 0,
  size = 'md',
  variant = 'leaf'
}: FloatingLeafProps) {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const variants = {
    leaf: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <path
          d="M50 5C50 5 20 30 20 60C20 75 33 90 50 90C67 90 80 75 80 60C80 30 50 5 50 5Z"
          fill="currentColor"
          opacity="0.15"
        />
        <path
          d="M50 20V80"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.2"
        />
        <path
          d="M50 40C35 35 28 45 25 55"
          stroke="currentColor"
          strokeWidth="0.8"
          opacity="0.15"
          fill="none"
        />
        <path
          d="M50 55C65 50 72 60 75 70"
          stroke="currentColor"
          strokeWidth="0.8"
          opacity="0.15"
          fill="none"
        />
      </svg>
    ),
    petal: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <ellipse
          cx="50"
          cy="50"
          rx="25"
          ry="40"
          fill="currentColor"
          opacity="0.12"
          transform="rotate(15 50 50)"
        />
        <ellipse
          cx="50"
          cy="50"
          rx="25"
          ry="40"
          fill="currentColor"
          opacity="0.08"
          transform="rotate(-15 50 50)"
        />
      </svg>
    ),
    circle: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <circle
          cx="50"
          cy="50"
          r="35"
          fill="currentColor"
          opacity="0.1"
        />
        <circle
          cx="50"
          cy="50"
          r="25"
          stroke="currentColor"
          strokeWidth="0.8"
          opacity="0.15"
          fill="none"
        />
      </svg>
    ),
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -15, 0],
        rotate: [0, 5, -3, 0],
      }}
      transition={{
        opacity: { duration: 1, delay },
        scale: { duration: 1, delay },
        y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay },
        rotate: { duration: 8, repeat: Infinity, ease: 'easeInOut', delay },
      }}
      className={`absolute text-gold pointer-events-none ${sizes[size]} ${className}`}
    >
      {variants[variant]}
    </motion.div>
  );
}
