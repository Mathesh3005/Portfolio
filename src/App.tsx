import { useCallback, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/Preloader';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { StackMarquee } from './components/StackMarquee';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { ComponentShelf } from './components/ComponentShelf';
import { HelloWorldGame } from './components/HelloWorldGame';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [heroReady, setHeroReady] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <Preloader onComplete={handlePreloaderComplete} />
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero ready={heroReady} />
        <About />
        <StackMarquee />
        <Services />
        <Projects />
        <ComponentShelf />
        <HelloWorldGame />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
