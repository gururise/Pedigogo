import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Accordion from '../ui/Accordion';
import { faqItems } from '../../data/faq';

export default function FAQ() {
  return (
    <Section id="faq" className="bg-cream-dark/50">
      <div className="max-w-4xl mx-auto px-6 md:px-8">
        <SectionHeading
          title="Häufig gestellte Fragen"
          subtitle="Finden Sie Antworten auf die häufigsten Fragen zu unserem Service."
        />

        <div className="bg-white/80 backdrop-blur-sm border border-sand/30 rounded-sm p-8 md:p-12">
          <Accordion items={faqItems} />
        </div>
      </div>
    </Section>
  );
}
