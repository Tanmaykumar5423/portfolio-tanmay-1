import React, { useEffect, useRef, useState } from 'react';
import { EDUCATION, EXPERIENCE, SKILLS, INITIATIVES, SOCIALS, ACHIEVEMENTS } from '../constants';
import { Github, Youtube, Instagram, Mail, Linkedin, ArrowDown, ExternalLink, Award, Code, Cpu, Sparkles, ChevronDown } from 'lucide-react';

const Reveal: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({ children, className = "", delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={ref} 
      className={`reveal ${isVisible ? 'active' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const Section: React.FC<{ children: React.ReactNode; className?: string; id?: string; align?: 'left' | 'right' | 'center' }> = ({ children, className = "", id, align = 'center' }) => {
  const alignClass = align === 'left' ? 'items-start text-left' : align === 'right' ? 'items-end text-right' : 'items-center text-center';
  
  return (
    <section id={id} className={`min-h-screen w-screen flex flex-col justify-center p-6 md:p-20 box-border ${alignClass} ${className}`}>
      <div className={`w-full max-w-6xl ${align === 'right' ? 'ml-auto' : align === 'left' ? 'mr-auto' : 'mx-auto'}`}>
        {children}
      </div>
    </section>
  );
};

const GlassCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <div className={`bg-black/20 backdrop-blur-lg border border-white/10 p-6 md:p-8 rounded-2xl shadow-xl hover:border-white/20 transition-all duration-300 ${className}`}>
    {children}
  </div>
);

const ProjectCard: React.FC<{ item: typeof INITIATIVES[0] }> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      onClick={() => setIsOpen(!isOpen)}
      className={`
        relative overflow-hidden cursor-pointer
        bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-2xl shadow-lg
        transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]
        group
        ${isOpen 
          ? 'scale-[1.02] border-accent/50 bg-white/10 shadow-[0_0_30px_rgba(6,182,212,0.15)]' 
          : 'hover:scale-[1.02] hover:bg-white/10 hover:border-white/20 hover:shadow-xl'
        }
      `}
    >
        {/* Glow effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/0 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="relative z-10">
            <div className="flex justify-between items-start">
                <div>
                    <h3 className={`text-xl font-bold transition-colors duration-300 ${isOpen ? 'text-accent' : 'text-white group-hover:text-accent'}`}>
                        {item.name}
                    </h3>
                    <p className="text-secondary text-sm font-medium mt-1">{item.role}</p>
                </div>
                <div className={`
                    p-2 rounded-full bg-white/5 text-gray-400 transition-all duration-500
                    ${isOpen ? 'rotate-180 bg-accent/20 text-accent' : 'group-hover:bg-white/10 group-hover:text-white'}
                `}>
                    <ChevronDown size={20} />
                </div>
            </div>
            
            <p className="text-gray-400 text-sm mt-4 leading-relaxed line-clamp-2 group-hover:text-gray-300 transition-colors">
                {item.desc}
            </p>

            <div className={`
                grid transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]
                ${isOpen ? 'grid-rows-[1fr] opacity-100 mt-4 pt-4 border-t border-white/10' : 'grid-rows-[0fr] opacity-0'}
            `}>
                <div className="overflow-hidden min-h-0">
                    <p className="text-sm text-gray-300 mb-4">
                        Key achievement: Led the strategic planning and execution, managed cross-functional teams, and drove significant engagement growth within the community.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {['Leadership', 'Teamwork', 'Innovation'].map((tag, i) => (
                            <span key={i} className="text-xs font-mono px-2 py-1 rounded-md bg-accent/10 text-accent border border-accent/20">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export const Overlay: React.FC = () => {
  return (
    <div className="w-full relative z-10">
      
      {/* 1. Hero Section */}
      <Section className="relative" align="left">
        <Reveal delay={0}>
          <div className="inline-block px-4 py-2 bg-white/5 rounded-full backdrop-blur-md border border-white/10 mb-6">
            <span className="text-secondary font-semibold tracking-wider text-sm uppercase">AI Engineer & Creator</span>
          </div>
        </Reveal>
        
        <Reveal delay={200}>
          <h1 className="text-7xl md:text-9xl font-bold text-white leading-none tracking-tight mb-4">
            Hello, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-secondary animate-gradient-x">Tanmay</span>
          </h1>
        </Reveal>
        
        <Reveal delay={400}>
          <p className="text-xl md:text-2xl text-gray-400 font-light max-w-2xl mt-6 leading-relaxed">
            Building intelligent digital experiences through <span className="text-white font-medium">software</span>, <span className="text-white font-medium">design</span>, and <span className="text-white font-medium">content</span>.
          </p>
        </Reveal>

        <Reveal delay={600} className="mt-10 flex gap-4 flex-wrap">
          <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth'})} className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            Explore Portfolio
          </button>
          <div className="flex gap-3 items-center px-4 bg-black/30 backdrop-blur-md rounded-full border border-white/5">
             <a href={SOCIALS.github} target="_blank" rel="noreferrer" className="p-2 text-gray-400 hover:text-white transition-colors hover:scale-110"><Github size={20} /></a>
             <a href={SOCIALS.linkedin} target="_blank" rel="noreferrer" className="p-2 text-gray-400 hover:text-blue-400 transition-colors hover:scale-110"><Linkedin size={20} /></a>
             <a href={SOCIALS.youtube} target="_blank" rel="noreferrer" className="p-2 text-gray-400 hover:text-red-500 transition-colors hover:scale-110"><Youtube size={20} /></a>
             <a href={SOCIALS.instagram} target="_blank" rel="noreferrer" className="p-2 text-gray-400 hover:text-pink-500 transition-colors hover:scale-110"><Instagram size={20} /></a>
          </div>
        </Reveal>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/30 hidden md:block">
          <ArrowDown size={32} />
        </div>
      </Section>

      {/* 2. About & Education */}
      <Section id="about" align="right">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full">
           <div className="hidden md:block">
             {/* Space for 3D content */}
           </div>
           
           <div className="space-y-8">
             <Reveal>
               <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">About <span className="text-gray-500">Me</span></h2>
             </Reveal>
             
             <Reveal delay={100}>
               <GlassCard>
                 <p className="text-gray-300 text-lg leading-relaxed">
                   I’m Tanmay, an AI-focused engineer, creator, and entrepreneur. I graduated from <span className="text-primary font-bold">NIT Surathkal</span> with a B.Tech in Computer Science (AI Specialization).
                 </p>
                 <p className="text-gray-300 text-lg leading-relaxed mt-4">
                   Alongside my technical journey, I’ve grown as a digital creator with a combined audience of over <span className="text-secondary font-bold">1 million+ followers</span>, helping startups shape their digital presence.
                 </p>
               </GlassCard>
             </Reveal>

             <Reveal delay={200}>
               <div className="flex items-center gap-4 mb-4">
                 <div className="p-3 bg-primary/20 rounded-xl text-primary"><Award size={24} /></div>
                 <h3 className="text-2xl font-bold text-white">Education</h3>
               </div>
               <GlassCard className="border-l-4 border-l-primary">
                 <h4 className="text-xl font-bold text-white">{EDUCATION.institution}</h4>
                 <p className="text-primary text-sm font-mono mb-3">{EDUCATION.degree}</p>
                 <ul className="space-y-2">
                   {EDUCATION.highlights.map((h, i) => (
                     <li key={i} className="text-gray-400 text-sm flex items-start gap-2">
                       <span className="w-1.5 h-1.5 rounded-full bg-gray-500 mt-1.5 shrink-0" />
                       {h}
                     </li>
                   ))}
                 </ul>
               </GlassCard>
             </Reveal>
           </div>
        </div>
      </Section>

      {/* 3. Experience */}
      <Section align="left">
        <div className="max-w-4xl">
          <Reveal>
             <h2 className="text-4xl md:text-6xl font-bold text-white mb-12">Experience</h2>
          </Reveal>
          
          <div className="space-y-6">
            {EXPERIENCE.map((exp, idx) => (
              <Reveal key={idx} delay={idx * 100}>
                <GlassCard className="group hover:bg-white/5 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">{exp.title}</h3>
                      <p className="text-accent font-medium">{exp.role}</p>
                    </div>
                  </div>
                  <ul className="space-y-2 pl-4 border-l border-white/10 ml-1">
                    {exp.description.map((d, i) => (
                      <li key={i} className="text-gray-400 text-sm">{d}</li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* 4. Skills & Projects */}
      <Section align="center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-left w-full">
          <div>
            <Reveal>
              <div className="flex items-center gap-3 mb-8">
                <Cpu className="text-secondary" size={32} />
                <h2 className="text-4xl font-bold text-white">Technical Skills</h2>
              </div>
            </Reveal>
            <div className="space-y-8">
              {SKILLS.map((cat, idx) => (
                <Reveal key={idx} delay={idx * 100}>
                  <div className="mb-4">
                    <h4 className="text-gray-400 text-sm uppercase tracking-widest mb-3 font-semibold">{cat.category}</h4>
                    <div className="flex flex-wrap gap-2">
                      {cat.skills.map((skill, sIdx) => (
                        <span key={sIdx} className="px-4 py-2 bg-white/5 border border-white/10 text-gray-200 rounded-lg hover:bg-white/10 hover:border-primary/50 transition-all cursor-default">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
             <Reveal delay={200}>
              <div className="flex items-center gap-3 mb-8">
                <Sparkles className="text-accent" size={32} />
                <h2 className="text-4xl font-bold text-white">Projects & Initiatives</h2>
              </div>
            </Reveal>
            <div className="grid gap-6">
              {INITIATIVES.map((init, idx) => (
                <Reveal key={idx} delay={200 + idx * 100}>
                  <ProjectCard item={init} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 5. Contact & Achievements */}
      <Section align="center" className="pb-40">
        <Reveal>
          <h2 className="text-5xl font-bold text-white mb-16">Milestones</h2>
        </Reveal>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full mb-20">
          {ACHIEVEMENTS.map((ach, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 hover:border-accent/30 transition-all group text-center h-full flex flex-col items-center justify-center hover:bg-white/5 hover:scale-105 duration-300 cursor-default">
                <div className="w-16 h-16 mb-4 rounded-full bg-gradient-to-tr from-blue-500/20 to-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(99,102,241,0.2)]">
                  <span className="text-2xl">🏆</span>
                </div>
                <h3 className="text-white font-bold mb-2">{ach.title}</h3>
                <p className="text-gray-500 text-xs">{ach.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={400}>
          <div className="max-w-2xl mx-auto bg-gradient-to-b from-zinc-900 to-black p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden group mb-20">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent"></div>
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-700"></div>
            <h2 className="text-4xl font-bold text-white mb-4 relative z-10">Let's Collaborate</h2>
            <p className="text-gray-400 mb-8 text-lg relative z-10">
              Ready to create something extraordinary?
            </p>
            <a href={SOCIALS.email} className="relative z-10 inline-flex items-center gap-3 px-10 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.4)]">
              <Mail size={20} />
              Say Hello
            </a>
            
            <div className="flex justify-center gap-8 mt-12 opacity-60 relative z-10">
              <a href={SOCIALS.instagram} className="hover:text-pink-500 transition-colors">Instagram</a>
              <a href={SOCIALS.youtube} className="hover:text-red-500 transition-colors">YouTube</a>
              <a href={SOCIALS.linkedin} className="hover:text-blue-500 transition-colors">LinkedIn</a>
            </div>
          </div>
        </Reveal>
        
        <footer className="relative mt-auto text-gray-600 text-sm">
          © {new Date().getFullYear()} Tanmay. Built with React Three Fiber.
        </footer>
      </Section>
    </div>
  );
};