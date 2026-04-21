import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Availability = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);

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
        { x: '60vw', opacity: 0, scale: 0.98 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        textRefs.current.filter(Boolean),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.06, ease: 'none' },
        0.05
      );

      // SETTLE (30% - 70%) - hold position

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        cardRef.current,
        { x: 0, opacity: 1 },
        { x: '-60vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        textRefs.current.filter(Boolean),
        { y: 0, opacity: 1 },
        { y: -20, opacity: 0, stagger: 0.03, ease: 'power2.in' },
        0.7
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned bg-offwhite flex items-center justify-center"
    >
      {/* Banner Card */}
      <div
        ref={cardRef}
        className="relative w-[86vw] h-[44vh] bg-offwhite border-2 border-dark rounded-4xl card-shadow flex flex-col items-center justify-center"
      >
        {/* Accent Pill Badge */}
        <div className="absolute top-6 right-6">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-lime text-dark text-xs font-mono uppercase tracking-wider">
            <Briefcase className="w-3 h-3" />
            Available
          </span>
        </div>

        {/* Banner Text */}
        <div className="text-center space-y-4">
          <div
            ref={(el) => { textRefs.current[0] = el; }}
            className="font-heading text-[clamp(2rem,6vw,4.5rem)] font-bold text-dark"
          >
            Available for hire
          </div>
          <div
            ref={(el) => { textRefs.current[1] = el; }}
            className="font-heading text-[clamp(1.5rem,4vw,3rem)] font-semibold text-dark/80"
          >
            Available for new opportunities
          </div>
          <div
            ref={(el) => { textRefs.current[2] = el; }}
            className="pt-4"
          >
            <p className="font-mono text-sm text-graytext uppercase tracking-[0.12em]">
              Open to full-time roles and contract work.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Availability;
