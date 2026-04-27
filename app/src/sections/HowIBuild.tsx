import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Target,
  Layers,
  Zap,
  Server,
  Brain,
  Monitor,
  Database,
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
    title: 'Backend & APIs',
    icon: <Server className="w-5 h-5" />,
    items: ['FastAPI', 'Node.js', 'Python', 'n8n'],
  },
  {
    id: 'ai',
    title: 'AI Engineering',
    icon: <Brain className="w-5 h-5" />,
    items: ['OpenAI API', 'LangChain', 'RAG Pipelines', 'Agentic Workflows'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: <Monitor className="w-5 h-5" />,
    items: ['React / Next.js', 'Tailwind CSS', 'TypeScript', 'GSAP'],
  },
  {
    id: 'infra',
    title: 'Infra & Data',
    icon: <Database className="w-5 h-5" />,
    items: ['Docker', 'Supabase', 'PostgreSQL', 'Vercel'],
  },
];

const philosophyPillars = [
  {
    icon: <Target className="w-5 h-5" />,
    title: 'Founder Mindset',
    desc: 'I start from the business outcome and optimize for unit economics. Every technical decision maps to a revenue lever.',
  },
  {
    icon: <Layers className="w-5 h-5" />,
    title: 'Clean Architecture',
    desc: 'Design the data flow first (Postgres/Supabase), build the API layer (FastAPI/Node), then scale the frontend (Next.js/React).',
  },
  {
    icon: <Zap className="w-5 h-5" />,
    title: 'Automation-First',
    desc: 'I leverage n8n and AI agents to strip out manual operations and ship fast. If a human is doing it twice, I automate it.',
  },
];

const HowIBuild = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pillarRefs = useRef<(HTMLDivElement | null)[]>([]);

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

      // Philosophy pillars stagger
      pillarRefs.current.forEach((pillar, i) => {
        gsap.fromTo(
          pillar,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            delay: i * 0.15,
            scrollTrigger: {
              trigger: pillar,
              start: 'top 85%',
            },
          }
        );
      });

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
        {/* Section Header */}
        <div ref={leftRef} className="mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-dark mb-4">
            How I Build
          </h2>
          <p className="text-dark/70 text-lg max-w-xl leading-relaxed">
            I don't just ship features. I build end-to-end systems. Every project starts from the business outcome and works backward to the architecture.
          </p>
        </div>

        {/* Philosophy Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {philosophyPillars.map((pillar, index) => (
            <div
              key={pillar.title}
              ref={(el) => { pillarRefs.current[index] = el; }}
              className="bg-white rounded-3xl border border-dark/10 p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-lime/20 flex items-center justify-center text-dark mb-5">
                {pillar.icon}
              </div>
              <h3 className="font-heading text-xl font-semibold text-dark mb-3">
                {pillar.title}
              </h3>
              <p className="text-dark/60 text-sm leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Core Stack Grid */}
        <div>
          <h3 className="font-heading text-2xl font-semibold text-dark mb-6">
            Core Stack
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
    </section>
  );
};

export default HowIBuild;
