import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import HowItWorks from './components/sections/HowItWorks';
import Services from './components/sections/Services';
import About from './components/sections/About';
import Testimonials from './components/sections/Testimonials';
import FAQ from './components/sections/FAQ';
import Contact from './components/sections/Contact';
import WaveDivider from './components/decorative/WaveDivider';

export default function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />

      <main>
        <Hero />

        <WaveDivider color="#F5EDE0" />

        <HowItWorks />

        <WaveDivider color="#FDF8F0" flip />

        <Services />

        <WaveDivider color="#2C2825" />

        <About />

        <WaveDivider color="#FDF8F0" />

        <Testimonials />

        <WaveDivider color="#F5EDE0" />

        <FAQ />

        <WaveDivider color="#FDF8F0" flip />

        <Contact />
      </main>

      <Footer />
    </div>
  );
}
