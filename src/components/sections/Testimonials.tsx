import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import { testimonials } from '../../data/testimonials';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="relative bg-white/80 backdrop-blur-sm border border-sand/30 rounded-sm p-8 hover:border-gold/30 hover:shadow-md transition-all duration-300"
    >
      {/* Quote Icon */}
      <Quote className="absolute top-6 right-6 w-8 h-8 text-gold/20" />

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 text-gold fill-gold" />
        ))}
      </div>

      {/* Text */}
      <p className="text-charcoal-light leading-relaxed mb-6 italic">
        "{testimonial.text}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-white font-display font-semibold text-sm">
          {testimonial.initials}
        </div>
        <div>
          <p className="font-display font-semibold text-charcoal">
            {testimonial.name}
          </p>
          <p className="text-warm-gray text-sm">{testimonial.location}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  return (
    <Section id="testimonials">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeading
          title="Das sagen unsere Kunden"
          subtitle="Echte Bewertungen von Menschen, die den Pedigogo-Service erlebt haben."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </Section>
  );
}
