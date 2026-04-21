import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Github, FileText } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Experiment {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  githubUrl?: string;
  isPrivate?: boolean;
}

const experiments: Experiment[] = [
  {
    id: 1,
    title: 'Buildy',
    description: 'Flutter app connecting users with local service professionals.',
    tags: ['Flutter', 'Firebase', 'Dart'],
    image: '/exp_buildy.jpg',
    isPrivate: true,
  },
  {
    id: 2,
    title: 'Signal Stream',
    description: 'Real-time trading signals platform with interactive charts.',
    tags: ['Next.js', 'Firebase', 'Charts'],
    image: '/exp_signal.jpg',
    githubUrl: 'https://github.com/athul-124/signal-stream',
  },
  {
    id: 3,
    title: 'Amazon Sales',
    description: 'Analyzed customer purchase data for market trends.',
    tags: ['Tableau', 'Excel', 'Data Viz'],
    image: '/exp_amazon.jpg',
    githubUrl: 'https://github.com/athul-124/amazon-sales-analysis',
  },
  {
    id: 4,
    title: 'Plant Advisor',
    description: 'Web app for personalized plant selection and care.',
    tags: ['Django', 'Python', 'HTML/CSS'],
    image: '/exp_plant.jpg',
    githubUrl: 'https://github.com/athul-124/plant-advisor',
  },
  {
    id: 5,
    title: 'Portfolio V1',
    description: 'Early design system exploration and component kit.',
    tags: ['Figma', 'React', 'Design System'],
    image: '/exp_portfolio.jpg',
    githubUrl: 'https://github.com/athul-124/portfolio-v1',
  },
  {
    id: 6,
    title: 'API Glue',
    description: 'Micro-utility library for chaining REST calls.',
    tags: ['TypeScript', 'Node.js', 'Open Source'],
    image: '/exp_api.jpg',
    githubUrl: 'https://github.com/athul-124/api-glue',
  },
];

const Experiments = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Direct, fast entrance without scrub
      gsap.fromTo(
        headerRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out', scrollTrigger: { trigger: headerRef.current, start: 'top 85%' } }
      );

      // Fast card entrance
      cardRefs.current.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            delay: i * 0.05,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-offwhite py-[10vh] px-[6vw]"
    >
      {/* Header */}
      <div ref={headerRef} className="mb-12">
        <h2 className="font-heading text-4xl md:text-5xl font-semibold text-dark mb-3">
          Experiments
        </h2>
        <p className="text-graytext text-lg max-w-md">
          Side projects, hacks, and learning experiments.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {experiments.map((experiment, index) => (
          <div
            key={experiment.id}
            ref={(el) => { cardRefs.current[index] = el; }}
            className="group bg-zinc-50 border border-dark/20 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-200 cursor-pointer"
          >
            {/* Image */}
            <div className="relative h-48 overflow-hidden">
              <img
                src={experiment.image}
                alt={experiment.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="p-5">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-heading text-lg font-semibold text-dark">
                  {experiment.title}
                </h3>
                <ArrowUpRight className="w-4 h-4 text-graytext opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-sm text-graytext mb-4 leading-relaxed">
                {experiment.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {experiment.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-offwhite border border-dark/10 text-dark/80 text-xs font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* View Code / Request Access */}
              <div className="mt-4">
                {experiment.isPrivate ? (
                  <a
                    href={`mailto:athulkrishna2005messi@gmail.com?subject=Code Access Request — ${experiment.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-dark text-white text-xs font-medium hover:bg-dark/90 transition-all duration-200"
                  >
                    <FileText className="w-3 h-3" />
                    View Architecture
                  </a>
                ) : experiment.githubUrl ? (
                  <a
                    href={experiment.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-dark text-white text-xs font-medium hover:bg-dark/90 transition-all duration-200"
                  >
                    <Github className="w-3 h-3" />
                    View Code
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experiments;
