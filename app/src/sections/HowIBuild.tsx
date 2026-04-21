import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Server, 
  Brain, 
  Monitor, 
  Database,
  CheckCircle2
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface StackCategory {
  id: string;
  title: string;
  icon: React.ReactNode;
  items: string[];
}

const stackCategories: StackCategory[] = [
  {
    id: 'backend',
    title: 'Backend',
    icon: <Server className="w-5 h-5" />,
    items: ['FastAPI', 'Node.js', 'Python'],
  },
  {
    id: 'ai',
    title: 'AI Engineering',
    icon: <Brain className="w-5 h-5" />,
    items: ['OpenAI API', 'LangChain', 'RAG Pipelines'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: <Monitor className="w-5 h-5" />,
    items: ['React / Next.js', 'Tailwind CSS', 'TypeScript'],
  },
  {
    id: 'infra',
    title: 'Infra & Data',
    icon: <Database className="w-5 h-5" />,
    items: ['Docker', 'Supabase', 'PostgreSQL'],
  },
];

const highlights = [
  'Built and deployed multiple AI systems',
  'Production APIs, auth, payments, and infra',
  'Focused on reliability and maintainability',
];

const HowIBuild = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Left content slide up
      gsap.fromTo(
        leftRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: leftRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 0.5,
          },
        }
      );

      // Stack cards stagger from right
      cardRefs.current.forEach((card, i) => {
        gsap.fromTo(
          card,
          { x: '4vw', opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.5,
            delay: i * 0.1,
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              end: 'top 55%',
              scrub: 0.5,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-i-build"
      ref={sectionRef}
      className="relative bg-offwhite py-[10vh] px-[6vw]"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left Column - Philosophy */}
          <div ref={leftRef} className="lg:col-span-2">
            <h2 className="font-heading text-4xl md:text-5xl font-semibold text-dark mb-6">
              How I Build
            </h2>
            <div className="space-y-4 text-dark/80 leading-relaxed mb-8">
              <p>
                I focus on building systems that are boring, reliable, and easy to extend.
              </p>
              <p>
                I care more about clean APIs, clear data flow, and failure handling than flashy demos.
              </p>
              <p>
                If an AI feature doesn't survive real users, latency, or edge cases — it's not done.
              </p>
            </div>

            {/* Highlights */}
            <div className="space-y-3">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0" />
                  <span className="text-sm text-dark/70">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Stack */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-2xl font-semibold text-dark mb-6">
              Core Stack
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {stackCategories.map((category, index) => (
                <div
                  key={category.id}
                  ref={(el) => { cardRefs.current[index] = el; }}
                  className="bg-white rounded-3xl border border-dark/10 p-6 hover:shadow-md transition-shadow"
                >
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-offwhite flex items-center justify-center text-dark">
                      {category.icon}
                    </div>
                    <h4 className="font-heading text-lg font-semibold text-dark">
                      {category.title}
                    </h4>
                  </div>

                  {/* Items */}
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1.5 rounded-full bg-offwhite text-dark/80 text-xs font-mono"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowIBuild;
