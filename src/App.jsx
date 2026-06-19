import React from 'react';
import AskAishcharya from './AskAishcharya.jsx';

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

function Eyebrow({ children }) {
  return (
    <p className="font-mono text-xs tracking-[0.25em] uppercase text-blueprint-line mb-3">
      {children}
    </p>
  );
}

function SectionFrame({ index, total, children, id, className = '' }) {
  return (
    <section id={id} className={`relative px-6 md:px-16 py-12 md:py-16 border-t border-blueprint-line/10 ${className}`}>
      <div className="absolute right-6 md:right-16 top-6 font-mono text-[11px] text-blueprint-slate/60">
        {index}/{total}
      </div>
      <div className="max-w-5xl mx-auto">{children}</div>
    </section>
  );
}

function Tag({ children }) {
  return (
    <span className="font-mono text-xs px-3 py-1 border border-blueprint-line/30 text-blueprint-line rounded-sm">
      {children}
    </span>
  );
}

function ProjectCard({ title, role, problem, execution, stack }) {
  return (
    <div className="bp-corner border border-blueprint-line/20 p-6 bg-blueprint-ink/40 hover:border-blueprint-line/60 transition-colors duration-300">
      <div className="flex justify-between items-start mb-3 gap-4">
        <h3 className="font-display text-lg text-blueprint-paper">{title}</h3>
        <span className="font-mono text-[10px] uppercase tracking-wider text-blueprint-amber whitespace-nowrap mt-1">{role}</span>
      </div>
      <p className="text-sm text-blueprint-slate leading-relaxed mb-3">{execution}</p>
      <div className="flex flex-wrap gap-2 mt-4">
        {stack.map((s) => (
          <span key={s} className="font-mono text-[10px] text-blueprint-line/80 border border-blueprint-line/15 px-2 py-0.5">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

const PROJECTS = [
  {
    title: 'QuickShop',
    role: 'Android Developer',
    execution: 'A feature-rich grocery mobile application designed for seamless user experience.',
    stack: ['Kotlin', 'Android Studio', 'Firebase'],
  },
  {
    title: 'Potted Plant SL',
    role: 'Full Stack Developer',
    execution: 'Complete e-commerce platform for selling plants end-to-end, including admin inventory management.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
  {
    title: 'Automated Apparel Fabric Differentiation',
    role: 'IoT Research Lead',
    execution: 'IoT-based research project using machine learning and sensor data for fabric classification.',
    stack: ['Python', 'IoT Sensors', 'Machine Learning'],
  },
  {
    title: 'UniConnect',
    role: 'Full Stack Developer',
    execution: 'Platform helping students form and manage university project groups with collaboration features.',
    stack: ['React', 'Node.js'],
  },
  {
    title: "Children's Vaccination Portal",
    role: 'Frontend Developer',
    execution: 'Responsive web portal for scheduling child vaccinations, balancing usability with implementation.',
    stack: ['HTML', 'CSS', 'JavaScript', 'React.js'],
  },
  {
    title: 'Property Management System',
    role: 'Full Stack Developer',
    execution: 'Web-based property buying-and-selling system managed from concept through completion.',
    stack: ['Java', 'MySQL'],
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-blueprint bg-grid-lines bg-grid relative">
      {/* Nav */}
      <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-sm bg-blueprint/70 border-b border-blueprint-line/10">
        <div className="max-w-6xl mx-auto px-6 md:px-16 py-4 flex items-center justify-between">
          <span className="font-mono text-xs tracking-[0.2em] text-blueprint-line font-bold uppercase">M.D.A.Ariyaratna</span>
          <nav className="hidden md:flex gap-8">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="font-mono text-xs uppercase tracking-wider text-blueprint-slate hover:text-blueprint-line transition-colors">
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero — title block */}
      <section className="relative px-6 md:px-16 pt-24 pb-12 md:pt-32 md:pb-16">
        <div className="max-w-5xl mx-auto grid md:grid-cols-[1fr_auto] gap-12 items-center">
          <div>
            <h1 className="font-display text-4xl md:text-7xl leading-[1.05] text-blueprint-paper max-w-3xl">
              Turning ideas into <span className="text-blueprint-amber">impactful</span> digital products.
            </h1>
            
            <div className="mt-12 relative">
              <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-1 h-12 bg-blueprint-amber" />
              <div className="pl-6">
                <h2 className="font-display text-4xl md:text-6xl text-blueprint-paper tracking-tight">
                  M.D.A.<span className="text-blueprint-amber">Ariyaratna</span>
                </h2>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              {['Business Analysis', 'AI', 'Product Thinking', 'Software Development', 'Product Management'].map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </div>

          <div className="relative group mx-auto md:mx-0">
            <div className="absolute -inset-1 bg-gradient-to-tr from-blueprint-amber/40 to-blueprint-line/40 rounded-full blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-2 border-blueprint-line/20 bg-blueprint-ink/20 shadow-2xl">
              <img 
                src="/images/aish.jpeg" 
                alt="M.D.A.Ariyaratna" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              <div className="absolute inset-0 bg-blueprint-amber/5 mix-blend-overlay group-hover:bg-transparent transition-colors duration-500"></div>
            </div>
          </div>
        </div>

        {/* Title block, engineering-drawing style */}
        <div className="max-w-5xl mx-auto mt-16 border border-blueprint-line/25">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-blueprint-line/15">
            {[
              ['Name', 'M.D.A.Ariyaratna'],
              ['Discipline', 'Business Analysis / Product'],
              ['Based In', 'Colombo, Sri Lanka'],
              ['Status', 'Open to opportunities'],
            ].map(([label, value]) => (
              <div key={label} className="p-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-blueprint-line/70 mb-1">{label}</p>
                <p className="text-sm text-blueprint-paper font-semibold">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <SectionFrame id="about" index="01" total="05">
        <div className="relative p-6 md:p-12 bg-blueprint-line/[0.03] border-l-4 border-blueprint-amber rounded-r-2xl overflow-hidden glass-card">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blueprint-amber/5 blur-[100px] -mr-32 -mt-32" />
          
          <div className="relative z-10">
            <h2 className="font-display text-4xl md:text-6xl text-blueprint-paper mb-10 tracking-tight">
              About <span className="text-blueprint-amber">Me</span>
            </h2>
            <div className="grid md:grid-cols-[2fr_1fr] gap-12 items-start mt-8">
              <p className="text-blueprint-slate leading-relaxed text-base md:text-xl font-light">
                I'm an Information Technology undergraduate at SLIIT with hands-on experience in <span className="text-blueprint-paper font-medium">Agile project delivery</span>, 
                requirements gathering, and stakeholder communication — gained during a Business Analysis internship at 
                <span className="text-blueprint-paper font-medium"> Sysco LABS Sri Lanka</span>. I pair that with technical fluency in full-stack and mobile development, 
                ensuring every requirement is technically feasible and optimized for user impact.
              </p>
              
              <div className="space-y-4 border-l border-blueprint-line/10 pl-6 py-2">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-blueprint-amber shadow-[0_0_10px_rgba(255,191,0,0.5)]" />
                  <span className="font-mono text-[10px] uppercase tracking-widest text-blueprint-line">Stakeholder Strategy</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-blueprint-amber shadow-[0_0_10px_rgba(255,191,0,0.5)]" />
                  <span className="font-mono text-[10px] uppercase tracking-widest text-blueprint-line">Agile Mentality</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-blueprint-amber shadow-[0_0_10px_rgba(255,191,0,0.5)]" />
                  <span className="font-mono text-[10px] uppercase tracking-widest text-blueprint-line">Feature Scoping</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionFrame>

      {/* Experience */}
      <SectionFrame id="experience" index="02" total="05">
        <Eyebrow>Experience</Eyebrow>
        <h2 className="font-display text-2xl md:text-3xl text-blueprint-paper mb-10">Where I've worked</h2>

        <div className="space-y-10">
          <div className="bp-corner border border-blueprint-line/20 p-6 md:p-8">
            <div className="flex flex-wrap justify-between gap-2 mb-3">
              <h3 className="font-display text-xl text-blueprint-paper">Intern – Business Analysis</h3>
              <span className="font-mono text-xs text-blueprint-amber">Nov 2025 – May 2026</span>
            </div>
            <p className="text-sm text-blueprint-line mb-4">Sysco LABS Sri Lanka</p>
            <p className="text-blueprint-slate leading-relaxed text-sm md:text-base">
              Supported the planning and delivery of software solutions within a professional Agile environment,
              coordinating with cross-functional teams to gather and document business requirements. Created user
              stories and process flow documentation to translate business needs into actionable tasks, while
              assisting in stakeholder communication and gaining hands-on experience in requirement elicitation
              and data analysis aligned with business objectives.
            </p>
          </div>

          <div className="bp-corner border border-blueprint-line/20 p-6 md:p-8">
            <div className="flex flex-wrap justify-between gap-2 mb-3">
              <h3 className="font-display text-xl text-blueprint-paper">Intern</h3>
              <span className="font-mono text-xs text-blueprint-amber">Mar 2023 – Jun 2023</span>
            </div>
            <p className="text-sm text-blueprint-line mb-4">Seylan Bank</p>
            <p className="text-blueprint-slate leading-relaxed text-sm md:text-base">
              Participated in testing user interface components for Seylan Bank mobile applications, enhancing
              user experience under the guidance of senior developers.
            </p>
          </div>
        </div>

        {/* Vibe Coding Special Feature */}
        <div className="mt-16 bp-corner border border-blueprint-amber/20 p-6 md:p-10 bg-blueprint-amber/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blueprint-amber/10 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-blueprint-amber/20 transition-all duration-700" />
          
          <div className="relative z-10 grid lg:grid-cols-[1fr_1.5fr] gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-blueprint-amber mb-4 px-2 py-1 border border-blueprint-amber/30 rounded-full">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blueprint-amber opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blueprint-amber"></span>
                </span>
                Special Session
              </div>
              <h3 className="font-display text-2xl md:text-4xl text-blueprint-paper mb-6">
                Concept to Creation in 60 Minutes
              </h3>
              <p className="text-blueprint-slate leading-relaxed text-sm md:text-base mb-6">
                Hosted an interactive Vibe Coding session at Sysco LABS demonstrating how AI-assisted development 
                can transform an idea into a working product in just 60 minutes. The session covered ideation, 
                prompt engineering, UI generation, and rapid prototyping, showcasing how modern AI tools 
                accelerate innovation and empower developers to build faster and smarter.
              </p>
              <div className="flex flex-wrap gap-4 font-mono text-[10px] text-blueprint-line">
                <span className="px-2 py-1 bg-blueprint/40 border border-blueprint-line/10">#VibeCoding</span>
                <span className="px-2 py-1 bg-blueprint/40 border border-blueprint-line/10">#GenAI</span>
                <span className="px-2 py-1 bg-blueprint/40 border border-blueprint-line/10">#RapidPrototyping</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="">
                <div className="aspect-[3/4] overflow-hidden border-2 border-blueprint-amber/20 rounded-lg bg-blueprint-ink/50 shadow-2xl shadow-blueprint-amber/5">
                  <img 
                    src="/images/vibe-1.jpeg" 
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80' }}
                    alt="Vibe Coding Session 1" 
                    className="w-full h-full object-cover transition-all duration-700 hover:scale-110" 
                  />
                </div>
              </div>
              <div className="pt-12">
                <div className="aspect-[3/4] overflow-hidden border-2 border-blueprint-amber/20 rounded-lg bg-blueprint-ink/50 shadow-2xl shadow-blueprint-amber/5">
                  <img 
                    src="/images/vibe-2.jpeg" 
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80' }}
                    alt="Vibe Coding Session 2" 
                    className="w-full h-full object-cover transition-all duration-700 hover:scale-110" 
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionFrame>

      {/* Projects */}
      <SectionFrame id="projects" index="03" total="05">
        <Eyebrow>Selected Work</Eyebrow>
        <h2 className="font-display text-2xl md:text-3xl text-blueprint-paper mb-10">Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>
      </SectionFrame>

      {/* Foundation */}
      <SectionFrame id="education" index="04" total="05">
        <Eyebrow>Foundation</Eyebrow>
        <h2 className="font-display text-2xl md:text-3xl text-blueprint-paper mb-10">Professional Background</h2>

        <div className="grid md:grid-cols-[1fr_2fr] gap-x-12 gap-y-16">
          {/* Left Column: Education */}
          <div className="space-y-8">
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-blueprint-line mb-6 border-b border-blueprint-line/10 pb-2">Education</h3>
              <p className="font-display text-lg text-blueprint-paper leading-tight mb-2">BSc (Hons) in Information Technology</p>
              <p className="text-sm text-blueprint-slate mb-3">SLIIT</p>
              <span className="font-mono text-[10px] text-blueprint-amber border border-blueprint-amber/30 px-2 py-0.5">2023 – Present</span>
            </div>
          </div>

          {/* Right Column: Certifications */}
          <div>
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-blueprint-line mb-6 border-b border-blueprint-line/10 pb-2">Certifications</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {[
                'Project Summit — Sysco LABS',
                'MongoDB Python Developer Path',
                'Deploying & Evaluating GenAI Apps',
                'MongoDB GenAI Developer',
                'Python & Web Design — UoM',
                'AI Fundamentals — IBM/Cisco',
                'IT Diploma (Pearson) — Esoft',
                'Information Technology — Gateway',
                'Cambridge English Diploma',
                'Spoken English (Honors) — IWMS',
                'Violin Visharad — Bathkande',
              ].map((cert) => (
                <div key={cert} className="flex items-start gap-3 group">
                  <div className="w-1 h-1 rounded-full bg-blueprint-amber/40 mt-1.5 group-hover:bg-blueprint-amber transition-colors" />
                  <span className="text-sm text-blueprint-slate/80 group-hover:text-blueprint-paper transition-colors">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionFrame>

      {/* Contact */}
      <SectionFrame id="contact" index="05" total="05">
        <div className="relative group overflow-hidden bg-blueprint-ink/40 border border-blueprint-line/20 rounded-2xl p-8 md:p-12 shadow-2xl">
          {/* Animated Background Decoration */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-blueprint-amber/10 rounded-full blur-3xl group-hover:bg-blueprint-amber/20 transition-all duration-700" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blueprint-line/5 rounded-full blur-3xl group-hover:bg-blueprint-line/10 transition-all duration-700" />
          
          <div className="relative z-10">
            <Eyebrow>Get in touch</Eyebrow>
            <h2 className="font-display text-3xl md:text-5xl text-blueprint-paper mb-8">
              Contact & <span className="text-blueprint-amber">Professional</span> Inquiries
            </h2>
            
            <div className="grid md:grid-cols-2 gap-12 items-end">
              <div className="space-y-6">
                <p className="text-blueprint-slate text-base md:text-lg leading-relaxed max-w-md">
                  I am currently available for professional opportunities and technical collaborations. 
                  Reach out through my official channels for project discussions or recruitment inquiries.
                </p>
                <div className="flex flex-col gap-4">
                  <a href="mailto:aish.ariyaratna777@gmail.com" className="flex items-center gap-4 text-blueprint-paper hover:text-blueprint-amber transition-all group/link">
                    <div className="w-10 h-10 rounded-full bg-blueprint-line/10 flex items-center justify-center group-hover/link:bg-blueprint-amber/20">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                    </div>
                    <span className="font-mono text-sm tracking-wide">aish.ariyaratna777@gmail.com</span>
                  </a>
                  <div className="flex gap-4">
                    <a href="https://www.linkedin.com/in/aishcharya-ariyaratna-768380297" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-blueprint-paper hover:text-blueprint-amber transition-all group/link">
                      <div className="w-10 h-10 rounded-full bg-blueprint-line/10 flex items-center justify-center group-hover/link:bg-blueprint-amber/20">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                      </div>
                    </a>
                    <a href="https://github.com/Aishcharya414" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-blueprint-paper hover:text-blueprint-amber transition-all group/link">
                      <div className="w-10 h-10 rounded-full bg-blueprint-line/10 flex items-center justify-center group-hover/link:bg-blueprint-amber/20">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col items-center md:items-end gap-6">
                <a href="/CV.pdf" target="_blank" rel="noreferrer" className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-blueprint-amber text-blueprint-ink font-mono font-bold uppercase tracking-widest rounded-lg hover:bg-white hover:scale-105 transition-all duration-300 shadow-xl shadow-blueprint-amber/20 group/cv">
                  Download CV
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover/cv:translate-y-1 transition-transform"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                </a>
                <p className="font-mono text-[10px] text-blueprint-line tracking-tighter opacity-50">AVAILABLE FOR HIGH-IMPACT PROJECTS</p>
              </div>
            </div>
          </div>
        </div>
      </SectionFrame>

      <footer className="px-6 md:px-16 py-12 border-t border-blueprint-line/10 text-center bg-blueprint-ink/20">
        <div className="max-w-xs mx-auto mb-6">
          <div className="h-px bg-gradient-to-r from-transparent via-blueprint-line/40 to-transparent" />
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-blueprint-line/50 mb-2">Authenticated Revision — 2026</p>
        <p className="font-mono text-[11px] text-blueprint-slate/60 italic">© 2026 M.D.A.Ariyaratna</p>
      </footer>

      <AskAishcharya />
    </div>
  );
}
