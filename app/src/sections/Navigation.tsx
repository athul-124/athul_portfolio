import { useEffect, useState } from 'react';
import { FileText } from 'lucide-react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { label: 'Home', id: 'hero' },
    { label: 'Work', id: 'selected-work' },
    { label: 'Experience', id: 'experience' },
    { label: 'Stack', id: 'how-i-build' },
    { label: 'Hire Me', id: 'contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${isScrolled
          ? 'bg-offwhite/90 backdrop-blur-md py-4'
          : 'bg-transparent py-6'
        }`}
    >
      <div className="w-full px-[4vw] flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => scrollTo('hero')}
            className="font-heading text-xl font-semibold text-dark hover:opacity-70 transition-opacity"
          >
            athul.
          </button>
          {/* Live Status Indicator */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-offwhite/50 border border-dark/5 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-lime"></span>
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-dark/70">Available</span>
          </div>
        </div>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-sm font-medium text-dark/80 hover:text-dark transition-colors"
            >
              {item.label}
            </button>
          ))}
          <a
            href="/Athul_Krishna_Resume_ATS.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-dark text-offwhite hover:bg-dark/90 transition-colors"
          >
            <FileText className="w-4 h-4" />
            Resume
          </a>
        </div>

        {/* Mobile Resume Button */}
        <a
          href="/Athul_Krishna_Resume_ATS.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="md:hidden inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-dark text-offwhite"
        >
          <FileText className="w-3 h-3" />
          Resume
        </a>
      </div>
    </nav>
  );
};

export default Navigation;
