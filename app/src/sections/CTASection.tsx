import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, FileText, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CTASection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl.fromTo(
        cardRef.current,
        { scale: 0.92, y: '60vh', opacity: 0 },
        { scale: 1, y: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        headingRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.1
      );

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        cardRef.current,
        { y: 0, opacity: 1 },
        { y: '-40vh', opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="section-pinned bg-[#0a0a0a] flex items-center justify-center p-[4vw]"
    >
      {/* CTA Wrapper */}
      <div
        ref={cardRef}
        className="w-full h-full flex flex-col items-center justify-center text-center px-4"
      >
        {/* Glow behind text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[40vh] bg-lime/10 blur-[120px] rounded-full pointer-events-none" />

        {/* Heading */}
        <h2
          ref={headingRef}
          className="font-heading text-[clamp(2rem,5vw,4rem)] font-light tracking-tight text-white mb-4"
        >
          <span className="text-white/70">Looking for a founding engineer</span>{' '}
          <span className="font-semibold text-white">who ships fast?</span>
        </h2>

        {/* Subtext — direct founder-facing copy */}
        <p className="text-white/60 text-[clamp(0.95rem,1.5vw,1.125rem)] max-w-2xl mb-6 leading-relaxed">
          I graduate in March 2026 and am currently taking on high-intensity remote roles that demand a mix of high output and equity ownership.
        </p>

        {/* Proof line */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-xs font-mono">
            AI Orchestration
          </span>
          <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-xs font-mono">
            Full-Stack Marketplaces
          </span>
          <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-xs font-mono">
            Data Science
          </span>
          <span className="px-3 py-1.5 rounded-full bg-lime/10 border border-lime/30 text-lime text-xs font-mono">
            Open to Equity Roles
          </span>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <button
            onClick={scrollToContact}
            className="flex items-center gap-2 px-8 py-4 rounded-full bg-white text-dark font-medium hover:bg-white/90 hover:scale-[1.02] transition-transform shadow-[0_0_30px_rgba(255,255,255,0.15)]"
          >
            <Mail className="w-5 h-5 opacity-70" />
            LET'S CONNECT
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>

          <a
            href="/Athul_Krishna_Resume_ATS.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-4 rounded-full bg-white/5 border border-white/20 text-white font-medium hover:bg-white/10 transition-colors backdrop-blur-sm"
          >
            <FileText className="w-5 h-5 opacity-70" />
            DOWNLOAD CV
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
