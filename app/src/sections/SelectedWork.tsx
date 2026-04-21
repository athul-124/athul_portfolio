import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ArrowRight, Github, FileText } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  tags: string[];
  image: string;
  architecture: string;
  status: string;
  githubUrl?: string;
  isPrivate?: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'SlotDrop',
    description: 'AI-powered marketplace for content creators and brands.',
    category: 'fullstack',
    tags: ['React', 'Supabase', 'Tailwind', 'Stripe'],
    image: '/project_slotdrop.jpg',
    architecture: '0-to-1 build supporting programmatic matching. Handled secure authentication, strict session hygiene, and database RBAC. Shipped MVP in 3 weeks.',
    status: 'Production deployed · Real users',
    isPrivate: true,
  },
  {
    id: 2,
    title: 'Universal AI',
    description: 'Multi-tenant AI backend for WhatsApp automation.',
    category: 'ai',
    tags: ['Python', 'FastAPI', 'OpenAI', 'Redis'],
    image: '/project_universal.jpg',
    architecture: 'RaaS model providing scalable LLM orchestration and dynamic workflow routing targeted at multi-tenant pipelines.',
    status: 'Designed for scalability and reuse',
    isPrivate: true,
  },
  {
    id: 3,
    title: 'Lakshmi AI',
    description: 'AI assistant for jewellery stores with live pricing logic.',
    category: 'ai',
    tags: ['FastAPI', 'Python', 'OpenAI'],
    image: '/project_lakshmi.jpg',
    architecture: 'Live pricing logic securely integrated with domain-specific AI orchestration tailored for high-ticket jewelry retail.',
    status: 'Business-focused AI use case',
    isPrivate: true,
  },
  {
    id: 4,
    title: 'Discord QA Bot',
    description: 'Semantic search bot for community knowledge.',
    category: 'ai',
    tags: ['Python', 'LangChain', 'Discord API'],
    image: '/project_discord.jpg',
    architecture: 'Vector embedding infrastructure, semantic search logic, and highly available Discord bot microservice.',
    status: 'Tested across multiple servers',
    githubUrl: 'https://github.com/athul-124/discord-qa-bot',
  },
  {
    id: 5,
    title: 'Insight iQ',
    description: 'Monorepo analytics platform with ML microservice.',
    category: 'data',
    tags: ['Next.js', 'FastAPI', 'Python'],
    image: '/project_insight.jpg',
    architecture: 'End-to-end data pipeline integrated with a specialized ML microservice allowing for deep predictive analytics.',
    status: 'Production MVP',
    githubUrl: 'https://github.com/athul-124/insight-iq',
  },
];

const SelectedWork = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const linkRef = useRef<HTMLAnchorElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Simple sharp entrance without any heavy scroll pinning
      cardRefs.current.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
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
      id="selected-work"
      ref={sectionRef}
      className="bg-offwhite min-h-[100vh] h-auto flex flex-col justify-center overflow-hidden py-[12vh]"
    >
      {/* Section Label */}
      <div
        ref={labelRef}
        className="absolute left-[6vw] top-[10vh]"
      >
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-graytext">
          Selected Work
        </span>
      </div>

      {/* Project Cards Container */}
      <div className="w-full px-[6vw] max-w-[1400px] mx-auto mt-12 mb-24">
        {/* We use grid to define the layout. First 3 are normal layout, next 2 span more columns */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {projects.map((project, index) => {
            // Calculate column spanning based on index
            // Top row (index 0,1,2): span 2 columns each on md screens (3 items per row)
            // Bottom row (index 3,4): span 3 columns each on md screens (2 items per row)
            let colSpanClass = "col-span-1 md:col-span-2";
            if (index > 2) {
              colSpanClass = "col-span-1 md:col-span-3";
            }

            return (
              <div
                key={project.id}
                ref={(el) => { cardRefs.current[index] = el; }}
                className={`group relative h-[45vh] lg:h-[55vh] rounded-3xl overflow-hidden card-shadow cursor-pointer ${colSpanClass}`}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                </div>

                {/* Category Pill */}
                <div className="absolute top-4 right-4">
                  <span className="pill-tag bg-white/90 text-dark">
                    {project.category}
                  </span>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  {/* Status */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-2 h-2 rounded-full bg-lime" />
                    <span className="font-mono text-xs text-white/80 uppercase tracking-wider">
                      {project.status}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-xl lg:text-2xl font-semibold text-white mb-2 flex items-center gap-2">
                    {project.title}
                    <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-white/70 mb-3 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>

                  {/* Architecture Thesis */}
                  <p className="text-xs text-white/70 mb-4 leading-relaxed font-medium">
                    {project.architecture}
                  </p>

                  {/* Tags + Code Access */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2 flex-1 min-w-0">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 rounded-md bg-white/10 text-white/80 text-xs font-mono"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* View Code / Architecture Button */}
                    {project.isPrivate ? (
                      <a
                        href={`mailto:athulkrishna2005messi@gmail.com?subject=Code Access Request — ${project.title}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          // In a real app, this could open a modal with an architecture diagram or link to an unlisted loom video
                        }}
                        className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs font-medium hover:bg-white/20 hover:border-white/40 transition-all duration-200"
                      >
                        <FileText className="w-3 h-3" />
                        View Architecture
                      </a>
                    ) : project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-white/90 text-xs font-medium hover:bg-white/25 hover:border-white/40 transition-all duration-200"
                      >
                        <Github className="w-3 h-3" />
                        View Code
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* View All Link */}
      <a
        ref={linkRef}
        href="https://github.com/athul-124?tab=repositories"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute right-[6vw] bottom-[8vh] inline-flex items-center gap-2 text-sm font-medium text-dark hover:text-dark/70 transition-colors group"
      >
        View all projects
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </a>
    </section>
  );
};

export default SelectedWork;
