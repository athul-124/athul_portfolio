import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Availability from './sections/Availability';
import SelectedWork from './sections/SelectedWork';
import Experience from './sections/Experience';
import Experiments from './sections/Experiments';
import HowIBuild from './sections/HowIBuild';
import CTASection from './sections/CTASection';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Wait for all sections to mount before setting up global snap
    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);

      const maxScroll = ScrollTrigger.maxScroll(window);

      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            const inPinned = pinnedRanges.some(
              r => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            if (!inPinned) return value;

            const target = pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? 0
            );
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        },
      });
    }, 500);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <div ref={mainRef} className="relative bg-offwhite">
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Navigation */}
      <Navigation />

      {/* Main content */}
      <main className="relative">
        {/* Section 1: Hero - z-10 */}
        <div className="relative z-10">
          <Hero />
        </div>

        {/* Section 2: Availability - z-20 */}
        <div className="relative z-20">
          <Availability />
        </div>

        {/* Section 3: Experience - z-30 */}
        <div className="relative z-30">
          <Experience />
        </div>

        {/* Section 4: Selected Work (3 cards) - z-30 */}
        <div className="relative z-30">
          <SelectedWork />
        </div>
        {/* Section 4: Experiments - z-40 */}
        <div className="relative z-40">
          <Experiments />
        </div>

        {/* Section 6: How I Build - z-50 */}
        <div className="relative z-50">
          <HowIBuild />
        </div>

        {/* Section 7: CTA - z-50 */}
        <div className="relative z-50">
          <CTASection />
        </div>

        {/* Section 8: Contact - z-50 */}
        <div className="relative z-50">
          <Contact />
        </div>

        {/* Section 9: Footer - z-50 */}
        <div className="relative z-50">
          <Footer />
        </div>
      </main>
    </div>
  );
}

export default App;
