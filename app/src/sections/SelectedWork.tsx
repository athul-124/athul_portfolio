import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ArrowRight, Github, FileText } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: number;
  title: string;
  oneLiner: string;
  system: string;
  architecture: string;
  result: string;
  category: string;
  tags: string[];
  image: string;
  status: string;
  githubUrl?: string;
  isPrivate?: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'SlotDrop',
    oneLiner: 'Programmatic Creator Marketplace',
    system: 'Matches brands with creators via automated workflows.',
    architecture: 'Next.js frontend with Supabase backend, PostgreSQL, and Stripe payments. Secure authentication, strict session hygiene, and database RBAC.',
    result: 'Minimizes manual friction in ad-buying, creating a scalable "Results as a Service" (RaaS) acquisition model. Shipped MVP in 3 weeks.',
    category: 'fullstack',
    tags: ['React', 'Supabase', 'Tailwind', 'Stripe'],
    image: '/project_slotdrop.jpg',
    status: 'Production deployed · Real users',
    isPrivate: true,
  },
  {
    id: 2,
    title: 'TailorBee',
    oneLiner: 'AI-Native D2C Logistics Engine',
    system: 'Outcome-driven delivery system for D2C tailoring operations with automated spatial batching.',
    architecture: 'Next.js + FastAPI + Supabase. Python logistics engine with OR-Tools VRPTW solver, Mapbox geocoding, and Porter API integration.',
    result: 'Automated batch delivery routing, enforced unit economic thresholds, and reduced manual dispatch overhead by 80%.',
    category: 'fullstack · ai',
    tags: ['Next.js', 'FastAPI', 'Supabase', 'OR-Tools', 'Python'],
    image: '/project_slotdrop.jpg',
    status: 'Active development · Live ops',
    isPrivate: true,
  },
  {
    id: 3,
    title: 'Universal AI',
    oneLiner: 'Multi-Tenant AI Backend',
    system: 'B2B utility for WhatsApp automation and LLM orchestration.',
    architecture: 'RaaS model with FastAPI, scalable LLM orchestration, and dynamic workflow routing for multi-tenant pipelines.',
    result: 'Replaced manual operational bottlenecks with asynchronous, automated intelligence across multiple client tenants.',
    category: 'ai',
    tags: ['Python', 'FastAPI', 'OpenAI', 'Redis'],
    image: '/project_universal.jpg',
    status: 'Designed for scalability',
    isPrivate: true,
  },
  {
    id: 4,
    title: 'Lakshmi AI',
    oneLiner: 'Domain-Specific AI for Retail',
    system: 'AI assistant for jewellery stores with live gold pricing logic.',
    architecture: 'Live pricing securely integrated with domain-specific AI orchestration via FastAPI and OpenAI.',
    result: 'Enabled high-ticket jewellery retailers to serve customers with real-time, AI-powered price intelligence.',
    category: 'ai',
    tags: ['FastAPI', 'Python', 'OpenAI'],
    image: '/project_lakshmi.jpg',
    status: 'Business-focused AI',
    isPrivate: true,
  },
  {
    id: 5,
    title: 'Discord QA Bot',
    oneLiner: 'Semantic Search Microservice',
    system: 'Vector embedding infrastructure for community knowledge retrieval.',
    architecture: 'LangChain RAG pipeline with semantic search logic and highly available Discord bot microservice.',
    result: 'Eliminated repetitive support queries across multiple Discord servers with instant, context-aware answers.',
    category: 'ai',
    tags: ['Python', 'LangChain', 'Discord API'],
    image: '/project_discord.jpg',
    status: 'Tested across servers',
    githubUrl: 'https://github.com/athul-124/discord-qa-bot',
  },
  {
    id: 6,
    title: 'Insight iQ',
    oneLiner: 'ML Analytics Platform',
    system: 'Monorepo analytics platform with dedicated ML microservice.',
    architecture: 'End-to-end data pipeline integrated with a specialized ML microservice for deep predictive analytics.',
    result: 'Delivered actionable business intelligence through automated data processing and predictive modeling.',
    category: 'data',
    tags: ['Next.js', 'FastAPI', 'Python'],
    image: '/project_insight.jpg',
    status: 'Production MVP',
    githubUrl: 'https://github.com/athul-124/insight-iq',
  },
];

const SelectedWork = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      cardRefs.current.forEach((card) => {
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
      className="bg-offwhite min-h-[100vh] h-auto flex flex-col overflow-hidden py-[12vh]"
    >
      {/* Section Header */}
      <div className="w-full px-[6vw] max-w-[1400px] mx-auto mb-12">
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-graytext block mb-4">
          Selected Work
        </span>
        <h2 className="font-heading text-4xl md:text-5xl font-semibold text-dark mb-3">
          What I've Built
        </h2>
        <p className="text-graytext text-lg max-w-lg">
          Founders don't care about frameworks. They care about the architecture and the business result.
        </p>
      </div>

      {/* Project Cards Container */}
      <div className="w-full px-[6vw] max-w-[1400px] mx-auto mb-24">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {projects.map((project, index) => {
            // Top row (0,1,2): span 2 cols, Bottom row (3,4,5): span 2 cols
            let colSpanClass = "col-span-1 md:col-span-2";
            if (projects.length > 4 && index >= 3 && index < 6) {
              colSpanClass = "col-span-1 md:col-span-2";
            }

            return (
              <div
                key={project.id}
                ref={(el) => { cardRefs.current[index] = el; }}
                className={`group relative h-auto min-h-[420px] lg:min-h-[480px] rounded-3xl overflow-hidden card-shadow cursor-pointer ${colSpanClass}`}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Gradient Overlay — heavier for readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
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
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-lime" />
                    <span className="font-mono text-[10px] text-white/70 uppercase tracking-wider">
                      {project.status}
                    </span>
                  </div>

                  {/* Title & One-Liner */}
                  <h3 className="font-heading text-xl lg:text-2xl font-semibold text-white mb-1 flex items-center gap-2">
                    {project.title}
                    <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-xs text-lime/90 font-mono uppercase tracking-wider mb-3">
                    {project.oneLiner}
                  </p>

                  {/* System / Architecture / Result */}
                  <div className="space-y-1.5 mb-4">
                    <p className="text-xs text-white/60 leading-relaxed">
                      <span className="text-white/90 font-medium">The System:</span> {project.system}
                    </p>
                    <p className="text-xs text-white/60 leading-relaxed">
                      <span className="text-white/90 font-medium">Architecture:</span> {project.architecture}
                    </p>
                    <p className="text-xs text-white/60 leading-relaxed">
                      <span className="text-white/90 font-medium">Result:</span> {project.result}
                    </p>
                  </div>

                  {/* Tags + Code Access */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5 flex-1 min-w-0">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md bg-white/10 text-white/80 text-[10px] font-mono"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* View Code / Architecture Button */}
                    {project.isPrivate ? (
                      <a
                        href={`mailto:athulkrishnamb3@gmail.com?subject=Architecture Deep-Dive — ${project.title}`}
                        onClick={(e) => {
                          e.stopPropagation();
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
      <div className="w-full px-[6vw] max-w-[1400px] mx-auto flex justify-end">
        <a
          href="https://github.com/athul-124?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-dark hover:text-dark/70 transition-colors group"
        >
          View all projects
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </section>
  );
};

export default SelectedWork;
