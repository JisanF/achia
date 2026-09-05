import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { useScrollSpy, useScrollProgress } from '@/hooks';

const SECTION_IDS = ['home', 'services', 'about', 'contact'];

function App() {
  const activeId = useScrollSpy(SECTION_IDS);
  const progress = useScrollProgress();

  return (
    <div className="min-h-screen overflow-x-hidden bg-white font-bengali">
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <Header activeId={activeId} />
      <main>
        <Hero />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
