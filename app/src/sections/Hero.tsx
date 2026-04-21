import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MessageCircle, Github, Linkedin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const nameRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bracketRef = useRef<SVGSVGElement>(null);
  const bottomContentRef = useRef<HTMLDivElement>(null);

  // Auto-play entrance animation on load
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Card entrance
      tl.fromTo(
        cardRef.current,
        { opacity: 0, y: '18vh', scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 1 }
      );

      // Name lines stagger
      tl.fromTo(
        nameRefs.current.filter(Boolean),
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, duration: 0.6 },
        '-=0.6'
      );

      // Bracket icon
      tl.fromTo(
        bracketRef.current,
        { scale: 0, rotate: -10, opacity: 0 },
        { scale: 1, rotate: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.8)' },
        '-=0.4'
      );

      // Bottom content
      tl.fromTo(
        bottomContentRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
        '-=0.3'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);


  const scrollToWork = () => {
    const element = document.getElementById('selected-work');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="bg-offwhite flex flex-col justify-between pt-[8vh] md:pt-[10vh] pb-[6vh] md:pb-[8vh] min-h-screen"
    >
      {/* Card Container to keep it centered in available space */}
      <div className="flex-1 flex items-center justify-center w-full">
        {/* Name Card */}
        <div
          ref={cardRef}
          className="relative w-[90vw] md:w-[78vw] h-[50vh] md:h-[56vh] max-h-[600px] bg-offwhite border-2 border-dark rounded-4xl card-shadow shadow-2xl shadow-black/5 backdrop-blur-sm"
        >
          {/* Corner Bracket */}
          <svg
            ref={bracketRef}
            className="absolute top-[12%] left-[3.5%] w-8 h-8 bracket-svg"
            viewBox="0 0 32 32"
          >
            <path d="M4 12V4h8M4 20v8h8" />
          </svg>

          {/* Name Lines */}
          <div className="absolute left-[8%] top-[18%]">
            <div
              ref={(el) => { nameRefs.current[0] = el; }}
              className="font-heading text-[clamp(2.5rem,8vw,6rem)] font-bold text-dark leading-[0.8] tracking-tighter"
            >
              ATHUL
            </div>
          </div>
          <div className="absolute left-[8%] top-[42%]">
            <div
              ref={(el) => { nameRefs.current[1] = el; }}
              className="font-heading text-[clamp(2.5rem,8vw,6rem)] font-bold text-dark leading-[0.8] tracking-tighter"
            >
              KRISHNA
            </div>
          </div>
          <div className="absolute left-[8%] top-[66%]">
            <div
              ref={(el) => { nameRefs.current[2] = el; }}
              className="font-heading text-[clamp(2.5rem,8vw,6rem)] font-bold text-dark leading-[0.8] tracking-tighter"
            >
              M B
            </div>
          </div>

          {/* Role Line */}
          <div className="absolute left-[8%] top-[88%]">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-graytext">
              Product Engineer
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Content */}
      <div
        ref={bottomContentRef}
        className="w-full px-[8vw] md:px-[11vw] flex flex-col md:flex-row items-start md:items-end justify-between gap-6 relative z-10"
      >
        {/* Hero Statement */}
        <div className="max-w-[85vw] md:max-w-[450px]">
          <h1 className="font-heading text-xl md:text-3xl font-semibold text-dark mb-2">
            Product Engineer building end-to-end AI-native products and full-stack marketplaces.
          </h1>
          <p className="text-sm text-graytext leading-relaxed">
            Focused on shipping fast and scaling clean architectures.
          </p>
        </div>

        {/* CTAs & Socials */}
        <div className="flex items-center gap-4">
          <button
            onClick={scrollToWork}
            className="accent-pill group"
          >
            View Selected Work
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={scrollToContact}
            className="outline-pill group hidden sm:flex"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Let's Talk
          </button>
          <div className="flex items-center gap-3 ml-2 pl-4 border-l border-dark/10">
            <a href="https://github.com/athul-124" target="_blank" rel="noopener noreferrer" className="text-dark/50 hover:text-dark transition-colors" aria-label="GitHub">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/athul-krishna-m-b-167929290/" target="_blank" rel="noopener noreferrer" className="text-dark/50 hover:text-dark transition-colors" aria-label="LinkedIn">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>



    </section >
  );
};

export default Hero;
