import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, Github, Linkedin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        footerRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            end: 'top 70%',
            scrub: 0.5,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      ref={footerRef}
      className="relative bg-dark py-[6vh] px-[6vw] border-t border-offwhite/10"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left - Branding */}
          <div className="flex items-center gap-8">
            <div>
              <p className="font-heading text-lg font-semibold text-offwhite mb-1">
                athul.
              </p>
              <p className="text-sm text-offwhite/50 max-w-xs">
                Product Engineer — AI-native products & full-stack marketplaces.
              </p>
            </div>
          </div>

          {/* Center - Copyright */}
          <div className="text-center">
            <p className="text-sm text-offwhite/50">
              © 2026 Athul Krishna M B. All rights reserved.
            </p>
          </div>

          {/* Right - Credits & Back to Top */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 border-r border-offwhite/10 pr-6">
              <a href="https://github.com/athul-124" target="_blank" rel="noopener noreferrer" className="text-offwhite/50 hover:text-offwhite transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://www.linkedin.com/in/athul-krishna-m-b-167929290/" target="_blank" rel="noopener noreferrer" className="text-offwhite/50 hover:text-offwhite transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
            <p className="hidden md:block text-sm text-offwhite/40">
              Crafted with React & Tailwind CSS
            </p>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full border border-lime/50 flex items-center justify-center text-lime hover:bg-lime hover:text-dark transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Nav */}
        <div className="mt-8 pt-6 border-t border-offwhite/10 flex flex-wrap items-center justify-center gap-6">
          {['Home', 'Work', 'Stack', 'Contact'].map((item) => (
            <button
              key={item}
              onClick={() => {
                const id = item === 'Home' ? 'hero' : item === 'Work' ? 'selected-work' : item === 'Stack' ? 'how-i-build' : 'contact';
                const element = document.getElementById(id);
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="text-sm text-offwhite/50 hover:text-offwhite transition-colors"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
