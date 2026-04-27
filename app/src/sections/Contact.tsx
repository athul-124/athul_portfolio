import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Github, Linkedin, Send } from 'lucide-react';
import { toast } from 'sonner';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Left content from left
      gsap.fromTo(
        leftRef.current,
        { x: '-4vw', opacity: 0 },
        {
          x: 0,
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

      // Form card from right
      gsap.fromTo(
        formRef.current,
        { x: '4vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast.success('Message sent! I\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-dark py-[10vh] px-[6vw]"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Info */}
          <div ref={leftRef}>
            <h2 className="font-heading text-4xl md:text-5xl font-semibold text-offwhite mb-4">
              Let's Connect
            </h2>
            <p className="text-offwhite/60 text-lg mb-8 leading-relaxed">
              If you care about shipping real AI systems and need someone who understands both the code and the business layer — let's talk.
            </p>

            {/* Contact Details */}
            <div className="space-y-6 mb-10">
              <button
                onClick={() => {
                  navigator.clipboard.writeText('athulkrishnamb3@gmail.com');
                  toast.success('Email copied to clipboard!');
                }}
                className="flex items-center gap-4 text-offwhite/80 hover:text-lime transition-colors group w-full text-left"
              >
                <div className="w-12 h-12 rounded-xl bg-offwhite/10 flex items-center justify-center group-hover:bg-lime/20 transition-colors shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-offwhite/50 mb-1">Email</p>
                  <p className="text-offwhite truncate max-w-[200px] sm:max-w-none">athulkrishnamb3@gmail.com</p>
                </div>
              </button>

              <div className="flex items-center gap-4 text-offwhite/80">
                <div className="w-12 h-12 rounded-xl bg-offwhite/10 flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-offwhite/50 mb-1">Phone</p>
                  <p className="text-offwhite">+91 8075769986</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-offwhite/80">
                <div className="w-12 h-12 rounded-xl bg-offwhite/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-offwhite/50 mb-1">Location</p>
                  <p className="text-offwhite">Thrissur, Kerala <span className="text-offwhite/50">· Open to relocate</span></p>
                </div>
              </div>
            </div>

            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-lime/10 border border-lime/30 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-lime"></span>
              </span>
              <span className="text-lime text-xs font-mono uppercase tracking-wider">
                Available for founding roles · Graduating March 2026
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/athul-124"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-offwhite/10 flex items-center justify-center text-offwhite hover:bg-lime hover:text-dark transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/athul-krishna-m-b-167929290/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-offwhite/10 flex items-center justify-center text-offwhite hover:bg-lime hover:text-dark transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right Column - Form */}
          <div
            ref={formRef}
            className="bg-[#1A1A1A] rounded-3xl border border-offwhite/10 p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block font-mono text-xs uppercase tracking-wider text-offwhite/50 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-offwhite/5 border border-offwhite/10 text-offwhite placeholder:text-offwhite/30 focus:outline-none focus:border-lime/50 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block font-mono text-xs uppercase tracking-wider text-offwhite/50 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-offwhite/5 border border-offwhite/10 text-offwhite placeholder:text-offwhite/30 focus:outline-none focus:border-lime/50 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block font-mono text-xs uppercase tracking-wider text-offwhite/50 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role or project..."
                  rows={5}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-offwhite/5 border border-offwhite/10 text-offwhite placeholder:text-offwhite/30 focus:outline-none focus:border-lime/50 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full accent-pill justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] transition-transform"
              >
                {isSubmitting ? (
                  'Sending...'
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
