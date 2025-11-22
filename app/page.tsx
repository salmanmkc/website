'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Instagram, 
  Youtube,
  Mail, 
  ExternalLink, 
  BookOpen, 
  Award, 
  Briefcase, 
  GraduationCap,
  Terminal,
  Cpu,
  Activity,
  Globe,
  Zap
} from 'lucide-react';

// --- Data Definitions ---

const PROFILE = {
  name: "SALMAN CHISHTI",
  handle: "salmanmkc",
  headline: "SOFTWARE ENGINEER II // GITHUB",
  subheadline: "MSc CS @ OXFORD | EX-MICROSOFT | AR & AI RESEARCHER",
  email: "13schishti@gmail.com",
  socials: {
    linkedin: "https://linkedin.com/in/salmanmkc",
    github: "https://github.com/salmanmkc",
    twitter: "https://twitter.com/salmanmkc",
    instagram: "https://www.instagram.com/salmanmkc/",
    youtube: "https://youtube.com/salmanmkc",
    tiktok: "https://tiktok.com/@salmanmkc",
    scholar: "https://scholar.google.co.uk/citations?hl=en&user=eS60RNQAAAAJ"
  },
  about: "Software Engineer and Researcher specializing in Augmented Reality, AI, and Developer Tools. Named inventor on an AI patent. Contributor to Microsoft Research. Published to CHI (Second Author). MSc Computer Science, University of Oxford."
};

const EXPERIENCE = [
  {
    id: 1,
    company: "GITHUB",
    role: "SOFTWARE ENGINEER II",
    period: "FEB 2025 - PRESENT",
    location: "LONDON, UK",
    description: "Actions!",
    tags: ["REACT", "RUBY ON RAILS", "GO", "DISTRIBUTED SYSTEMS"]
  },
  {
    id: 2,
    company: "MICROSOFT",
    role: "SOFTWARE ENGINEER II",
    period: "JAN 2023 - FEB 2025",
    location: "LONDON, UK",
    description: "Worked on a platform that supports Mesh (AR) and Azure Communication Services. Collaborated with Microsoft Research.",
    tags: ["C#", "AZURE", "AI", "MIXED REALITY"]
  },
  {
    id: 3,
    company: "MICROSOFT",
    role: "PRODUCT MANAGER 2",
    period: "JULY 2022 - JAN 2023",
    location: "LONDON, UK",
    description: "Executed global privacy/security protocols (GDPR, CCPA). Synthesized user telemetry to drive product roadmap.",
    tags: ["PRODUCT MGMT", "SECURITY", "COMPLIANCE"]
  },
  {
    id: 4,
    company: "MICROSOFT",
    role: "COMMUNITY LEAD & MCT",
    period: "JULY 2020 - JUNE 2022",
    location: "LONDON, UK",
    description: "Regional lead for MCT program. Keynote speaker at Microsoft Build and Ignite.",
    tags: ["COMMUNITY", "SPEAKING", "TEACHING"]
  }
];

const EDUCATION = [
  {
    id: 1,
    institution: "UNIVERSITY OF OXFORD",
    degree: "MSC, COMPUTER SCIENCE",
    year: "CURRENT",
    icon: <GraduationCap className="w-5 h-5" />
  },
  {
    id: 2,
    institution: "UNIVERSITY OF NOTTINGHAM",
    degree: "BSC, CS AND AI",
    year: "GRADUATED",
    icon: <GraduationCap className="w-5 h-5" />
  }
];

const PUBLICATIONS = [
  {
    id: 1,
    title: "CounselAR: Exploring How AR Filters Facilitate Online Psychotherapy",
    venue: "CHI 2025 (PUBLISHED)",
    authors: "H Noh, SMK Chishti, H Jo, NI Newhouse, S Kim...",
    link: "https://scholar.google.co.uk/citations?view_op=view_citation&hl=en&user=eS60RNQAAAAJ&citation_for_view=eS60RNQAAAAJ:u-x6o8ySG0sC",
    type: "CONFERENCE PAPER"
  },
  {
    id: 2,
    title: "Youth WellTech: A Global Remote Co-Design Sprint",
    venue: "ARXIV 2024",
    authors: "K Phang, SS Pradhan, C Ikwuegbu, G Ramos...",
    link: "https://scholar.google.co.uk/citations?view_op=view_citation&hl=en&user=eS60RNQAAAAJ&citation_for_view=eS60RNQAAAAJ:9yKSN-GCB0IC",
    type: "PREPRINT"
  },
  {
    id: 3,
    title: "Generation of emphasis image with emphasis boundary",
    venue: "US PATENT APP 17/960,603",
    authors: "SMK CHISHTI",
    link: "#",
    type: "PATENT"
  }
];

const AWARDS = [
  "MICROSOFT AZURE MVP",
  "NASA SPACE APPS WINNER",
  "UCL AGENTVERSE #1",
  "MSFT CUSTOMER SUCCESS AWARD",
  "WINDOWS INSIDER MVP",
  "MLSA GOLD AMBASSADOR"
];

// --- Components ---

const TiktokIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

// Futuristic Background Canvas
const StarField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    let particles: Particle[] = [];
    const particleCount = 70;
    const connectionDistance = 150;
    const mouseDistance = 200;

    let mouse = { x: null as number | null, y: null as number | null };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.x;
      mouse.y = e.y;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Mouse interaction
        if (mouse.x != null && mouse.y != null) {
          let dx = mouse.x - this.x;
          let dy = mouse.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < mouseDistance) {
             const forceDirectionX = dx / distance;
             const forceDirectionY = dy / distance;
             const force = (mouseDistance - distance) / mouseDistance;
             const directionX = forceDirectionX * force * 0.6;
             const directionY = forceDirectionY * force * 0.6;
             this.vx += directionX;
             this.vy += directionY;
          }
        }
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = '#00f3ff'; // Cyan
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Update and draw particles
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      // Draw connections
      particles.forEach((a, index) => {
        for (let j = index; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.sqrt(dx*dx + dy*dy);

          if (distance < connectionDistance) {
            ctx.strokeStyle = `rgba(0, 243, 255, ${1 - distance/connectionDistance})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-30" />;
};

const CyberCard = ({ children, className = "", hoverEffect = true }: { children: React.ReactNode, className?: string, hoverEffect?: boolean }) => (
  <div className={`relative group bg-slate-900/60 backdrop-blur-md border border-slate-800 p-6 overflow-hidden ${className} ${hoverEffect ? 'hover:border-cyan-500/50 transition-all duration-300' : ''}`}>
    {/* Corner accents */}
    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-cyan-500 opacity-50 group-hover:opacity-100 transition-opacity"></div>
    <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-cyan-500 opacity-50 group-hover:opacity-100 transition-opacity"></div>
    <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-cyan-500 opacity-50 group-hover:opacity-100 transition-opacity"></div>
    <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-cyan-500 opacity-50 group-hover:opacity-100 transition-opacity"></div>
    
    {/* Scanline effect */}
    {hoverEffect && <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out pointer-events-none"></div>}
    
    {children}
  </div>
);

const GlitchText = ({ text }: { text: string }) => (
  <span className="relative inline-block group">
    <span className="relative z-10">{text}</span>
    <span className="absolute top-0 left-0 -z-10 w-full h-full text-cyan-500 opacity-0 group-hover:opacity-70 group-hover:animate-pulse translate-x-[2px]">
      {text}
    </span>
    <span className="absolute top-0 left-0 -z-10 w-full h-full text-red-500 opacity-0 group-hover:opacity-70 group-hover:animate-pulse -translate-x-[2px]">
      {text}
    </span>
  </span>
);

const SectionTitle = ({ children, icon: Icon }: { children: React.ReactNode, icon: any }) => (
  <div className="flex items-center gap-4 mb-8 border-b border-slate-800 pb-4">
    <div className="bg-cyan-500/10 p-2 rounded border border-cyan-500/30">
      <Icon className="w-6 h-6 text-cyan-400" />
    </div>
    <h2 className="text-2xl md:text-3xl font-bold text-white tracking-widest uppercase font-mono">
      <GlitchText text={children as string} />
    </h2>
  </div>
);

const NavLink = ({ href, children }: { href: string, children: React.ReactNode }) => (
  <a 
    href={href}
    className="text-xs font-mono text-slate-400 hover:text-cyan-400 uppercase tracking-widest transition-colors relative group"
  >
    <span className="opacity-0 group-hover:opacity-100 absolute -left-4 text-cyan-500">{'>'}</span>
    {children}
  </a>
);

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      <StarField />
      
      {/* Fixed HUD Overlay */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-50">
        <div className="absolute top-6 left-6 flex gap-2 text-[10px] font-mono text-cyan-500/50">
          <span>SYS.READY</span>
          <span className="animate-pulse">_</span>
        </div>
        <div className="absolute bottom-6 right-6 text-[10px] font-mono text-cyan-500/50 text-right">
          <div>COORDS: 51.5074° N, 0.1278° W</div>
          <div>STATUS: ONLINE</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-cyan-500 text-slate-950 flex items-center justify-center font-bold text-xl">
                SC
              </div>
              <div className="flex flex-col">
                <span className="font-bold tracking-widest text-white text-sm">{PROFILE.handle.toUpperCase()}</span>
                <span className="text-[10px] text-cyan-500 font-mono">V.2.0.25</span>
              </div>
            </div>
            
            <div className="hidden md:flex space-x-12">
              <NavLink href="#about">01 // ABOUT</NavLink>
              <NavLink href="#experience">02 // EXPERIENCE</NavLink>
              <NavLink href="#research">03 // RESEARCH</NavLink>
              <NavLink href="#awards">04 // AWARDS</NavLink>
            </div>

            <a 
              href={`mailto:${PROFILE.email}`}
              className="hidden sm:flex items-center gap-2 bg-cyan-900/20 hover:bg-cyan-500 hover:text-slate-950 text-cyan-400 border border-cyan-500/50 px-6 py-2 text-xs font-mono font-bold transition-all duration-300"
              style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)' }}
            >
              INIT_CONTACT <Terminal className="w-3 h-3" />
            </a>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-20 relative z-10 space-y-32">

        {/* Hero Section */}
        <section id="about" className="min-h-[80vh] flex flex-col justify-center">
          <div className="grid md:grid-cols-3 gap-12 items-center">
            <div className="md:col-span-2 space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950/30 border border-cyan-500/30 text-cyan-400 text-xs font-mono rounded">
                <span className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></span>
                AVAILABLE FOR DEPLOYMENT
              </div>
              
              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none">
                  SALMAN<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
                    CHISHTI
                  </span>
                </h1>
                <p className="text-xl md:text-2xl text-slate-400 font-mono border-l-4 border-cyan-500 pl-6">
                  {PROFILE.headline}
                </p>
              </div>

              <p className="text-slate-400 leading-relaxed max-w-2xl text-lg">
                <span className="text-cyan-500 font-bold">&gt;&gt;</span> {PROFILE.about}
              </p>

              <div className="flex flex-wrap gap-4">
                {[
                  { icon: Github, link: PROFILE.socials.github },
                  { icon: Linkedin, link: PROFILE.socials.linkedin },
                  { icon: Twitter, link: PROFILE.socials.twitter },
                  { icon: Instagram, link: PROFILE.socials.instagram },
                  { icon: Youtube, link: PROFILE.socials.youtube },
                  { icon: TiktokIcon, link: PROFILE.socials.tiktok },
                ].map((social, idx) => (
                  <a 
                    key={idx}
                    href={social.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-3 bg-slate-900 border border-slate-700 hover:border-cyan-500 hover:text-cyan-400 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all duration-300"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
                 <a href={PROFILE.socials.scholar} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-3 bg-slate-900 border border-slate-700 hover:border-cyan-500 hover:text-cyan-400 text-sm font-bold transition-all duration-300 uppercase font-mono">
                  <BookOpen className="w-4 h-4" />
                  Google Scholar
                </a>
              </div>
            </div>

            <div className="space-y-4">
               <div className="text-xs font-mono text-cyan-500 mb-2">SYSTEM_STATS // EDUCATION</div>
               {EDUCATION.map((edu) => (
                 <CyberCard key={edu.id} className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <Cpu className="w-6 h-6 text-cyan-600" />
                      <span className="text-[10px] font-mono text-slate-500">{edu.year}</span>
                    </div>
                    <h3 className="text-white font-bold text-sm">{edu.institution}</h3>
                    <p className="text-xs text-cyan-400 font-mono">{edu.degree}</p>
                 </CyberCard>
               ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience">
          <SectionTitle icon={Briefcase}>Experience Log</SectionTitle>
          
          <div className="relative border-l border-slate-800 ml-3 md:ml-8 space-y-12">
            {EXPERIENCE.map((role, index) => (
              <div key={role.id} className="relative pl-12 group">
                {/* Futuristic Connector */}
                <div className="absolute left-[-5px] top-0 p-1 bg-slate-950 border border-cyan-900 group-hover:border-cyan-500 transition-colors">
                   <div className="w-1.5 h-1.5 bg-cyan-500/50 group-hover:bg-cyan-400"></div>
                </div>

                <CyberCard className="w-full group-hover:bg-slate-900/80">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 border-b border-slate-800/50 pb-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-white">{role.company}</h3>
                      <div className="text-cyan-500 font-mono text-sm mt-1">{role.role}</div>
                    </div>
                    <div className="text-right mt-2 md:mt-0">
                      <div className="text-xs font-mono text-slate-500">{role.location}</div>
                      <div className="text-xs font-mono text-slate-400 bg-slate-800 px-2 py-1 rounded mt-1 inline-block">{role.period}</div>
                    </div>
                  </div>
                  
                  <p className="text-slate-400 mb-6 leading-relaxed">
                    {role.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {role.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 text-[10px] font-mono border border-slate-700 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-colors cursor-default">
                        {tag}
                      </span>
                    ))}
                  </div>
                </CyberCard>
              </div>
            ))}
          </div>
        </section>

        {/* Research Grid */}
        <section id="research">
          <SectionTitle icon={Globe}>Research Data</SectionTitle>
          <div className="grid md:grid-cols-2 gap-6">
            {PUBLICATIONS.map((pub) => (
              <CyberCard key={pub.id} className="h-full flex flex-col justify-between">
                 <div>
                   <div className="flex justify-between items-start mb-6">
                     <span className="text-[10px] font-mono bg-cyan-950 text-cyan-400 px-2 py-1 border border-cyan-900">
                       {pub.type}
                     </span>
                     <ExternalLink className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 transition-colors" />
                   </div>
                   <h3 className="text-lg font-bold text-white mb-3 leading-tight group-hover:text-cyan-400 transition-colors">
                     {pub.title}
                   </h3>
                   <div className="text-xs font-mono text-slate-500 mb-4">{pub.venue}</div>
                 </div>
                 
                 <div>
                   <div className="h-px w-full bg-slate-800 mb-4"></div>
                   <p className="text-xs text-slate-400 font-mono line-clamp-1">{pub.authors}</p>
                 </div>
                 <a href={pub.link} className="absolute inset-0 z-10" aria-label="View publication"></a>
              </CyberCard>
            ))}
          </div>
        </section>

        {/* Awards Section */}
        <section id="awards">
          <SectionTitle icon={Award}>Achievements</SectionTitle>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {AWARDS.map((award, index) => (
              <div key={index} className="group relative bg-slate-900/40 border border-slate-800 p-6 hover:bg-cyan-950/20 hover:border-cyan-500/30 transition-all duration-300">
                <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-100 transition-opacity">
                  <Award className="w-4 h-4 text-cyan-500" />
                </div>
                <div className="text-2xl font-black text-slate-700 group-hover:text-cyan-500/20 absolute bottom-2 right-4 transition-colors select-none">
                  0{index + 1}
                </div>
                <h3 className="text-sm font-bold text-slate-300 group-hover:text-white relative z-10">
                  {award}
                </h3>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-slate-800 pt-16 pb-8 text-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-30"></div>
          
          <h2 className="text-4xl font-black text-white mb-8 tracking-tight">
            READY TO <span className="text-cyan-500">COLLABORATE?</span>
          </h2>
          
          <a 
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-3 bg-cyan-600 hover:bg-cyan-500 text-slate-950 px-8 py-4 font-bold tracking-wider text-sm transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]"
            style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)' }}
          >
            <Mail className="w-4 h-4" />
            TRANSMIT MESSAGE
          </a>

          <div className="mt-16 text-[10px] font-mono text-slate-600">
            <p>SYSTEM STATUS: NORMAL</p>
            <p>© {new Date().getFullYear()} SALMAN CHISHTI // SECURE CONNECTION ESTABLISHED</p>
          </div>
        </footer>

      </main>
    </div>
  );
}
