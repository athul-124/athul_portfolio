import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2, MapPin, Calendar, Truck, BarChart3 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  icon?: React.ReactNode;
}

const experiences: ExperienceItem[] = [
  {
    id: 1,
    role: "Software Engineer",
    company: "HireFlex Global",
    location: "Thrissur, Kerala, India",
    period: "DEC 2024 - MAR 2025",
    bullets: [
      "Engineered robust HR tech solutions, delivering performant code across a diverse array of client and internal projects.",
      "Implemented technical solutions to complex business problems using modern frameworks and scalable architectures.",
      "Collaborated directly with clients and cross-functional teams to iterate rapidly and ship production-ready features."
    ]
  },
  {
    id: 2,
    role: "Data Engineer",
    company: "Inker Robotics",
    location: "Thrissur, Kerala, India",
    period: "APR 2025 - MAY 2025",
    icon: <BarChart3 className="w-4 h-4 text-white" />,
    bullets: [
      "Spearheaded Python-based data extraction and visualization pipelines to identify key adoption barriers in the robotics sector.",
      "Processed and analyzed 3,700+ data endpoints, translating raw metrics into actionable strategic insights for the core product roadmap.",
      "Delivered real-time market trend visualizations via Power BI, directly influencing executive decision-making and product direction."
    ]
  },
];

// Real-World Advantage — the unfair edge
const realWorldAdvantage = [
  {
    id: 'sbc',
    title: 'SB Constructions',
    icon: <Building2 className="w-4 h-4 text-lime" />,
    desc: 'Architecting digital marketing, branding, and technical support for a 25-year-old, 300+ project construction business to drive operational efficiency.',
  },
  {
    id: 'gig',
    title: 'Gig Economy Insights',
    icon: <Truck className="w-4 h-4 text-lime" />,
    desc: 'Ran night-shift delivery operations to analyze marketplace demand and platform logic from the ground up.',
  },
  {
    id: 'data',
    title: 'Raw Data Engineering',
    icon: <BarChart3 className="w-4 h-4 text-lime" />,
    desc: 'Handled raw data cleaning, exploration, and visualization at Inker Robotics — processing 3,700+ endpoints into executive-level insights.',
  },
];

const Experience = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const advantageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Title entrance
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          }
        }
      );

      // Staggered reveal for timeline items
      const items = gsap.utils.toArray<HTMLElement>('.timeline-item');
      items.forEach((item, index) => {
        gsap.fromTo(
          item,
          { opacity: 0, x: -20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            delay: index * 0.2,
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
            }
          }
        );
      });

      // Real-world advantage cards
      if (advantageRef.current) {
        const cards = advantageRef.current.querySelectorAll('.advantage-card');
        gsap.fromTo(
          cards,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.12,
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: advantageRef.current,
              start: 'top 80%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="bg-[#0a0a0a] min-h-screen py-24 px-[6vw] relative overflow-hidden">
      <div className="max-w-[1000px] mx-auto relative z-10">
        <div ref={titleRef} className="mb-20">
          <h2 className="font-heading text-4xl md:text-5xl font-light tracking-tight text-white mb-4">
            Where I've <span className="font-semibold text-white">Shipped</span>
          </h2>
          <p className="text-white/50 text-lg">Building products, analyzing data, and operating real-world systems.</p>
        </div>

        {/* Timeline Container */}
        <div ref={timelineRef} className="relative">
          {/* Brutalist vertical line */}
          <div className="absolute left-[28px] top-4 bottom-4 w-[1px] bg-white/20 md:left-[35px]" />

          <div className="space-y-24">
            {experiences.map((exp) => (
              <div key={exp.id} className="timeline-item relative pl-16 md:pl-24">
                {/* Sharp square node */}
                <div className="absolute left-[24px] md:left-[31px] top-2 w-[9px] h-[9px] bg-white" />

                <div className="flex flex-col gap-6">
                  {/* Header / Title Area */}
                  <div>
                    <h3 className="text-3xl md:text-3xl font-bold text-white mb-4 tracking-tight">
                      {exp.role}
                    </h3>

                    {/* Meta info wrapper */}
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                      <div className="flex items-center gap-2 text-white/70">
                        {exp.icon || <Building2 className="w-4 h-4 text-white" />}
                        <span className="font-medium text-[15px]">{exp.company}</span>
                      </div>
                      <div className="flex items-center gap-2 text-white/50">
                        <MapPin className="w-4 h-4" />
                        <span className="text-[14px]">{exp.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-white/50 font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{exp.period}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bullets text */}
                  <div className="space-y-4 text-white/60 leading-relaxed text-[15px] md:text-[16px]">
                    {exp.bullets.map((bullet, i) => (
                      <p key={i} className="flex gap-4">
                        <span className="text-white/40 mt-[6px]">▹</span>
                        <span className="flex-1 text-white/50">{bullet}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real-World Advantage Section */}
        <div ref={advantageRef} className="mt-24 pt-16 border-t border-white/10">
          <h3 className="font-heading text-2xl md:text-3xl font-semibold text-white mb-3">
            The Real-World Advantage
          </h3>
          <p className="text-white/40 text-sm mb-10 max-w-lg">
            Actual exposure to offline businesses and gig economies — context that 99% of recent grads don't have.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {realWorldAdvantage.map((item) => (
              <div
                key={item.id}
                className="advantage-card bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/8 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-lime/10 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <h4 className="font-heading text-sm font-semibold text-white">{item.title}</h4>
                </div>
                <p className="text-white/50 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
