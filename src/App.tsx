import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ArrowUpRight, Award, BookOpen, Brain, Briefcase, Database, FileText, Flag, Github, Instagram, Linkedin, Mail, Play, Terminal, X,
} from 'lucide-react';
import {
  atCanopy, certifications, education, experience, projects, publications, skills, type Link, type Project,
} from './content';

const skillIcons = { flag: Flag, brain: Brain, data: Database, code: Terminal };

const primaryButton =
  'inline-flex items-center gap-2 bg-tech-blue text-space-dark px-7 py-3.5 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-white transition-colors';
const secondaryButton =
  'inline-flex items-center gap-2 border border-slate-600 px-7 py-3.5 rounded-full font-semibold text-sm uppercase tracking-wider hover:border-tech-blue hover:text-tech-blue transition-colors';

function TextLink({ label, href }: Link) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-tech-blue hover:text-white transition-colors border-b border-tech-blue/40 pb-0.5">
      {label}
      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
    </a>
  );
}

function ColumnHeading({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-8 text-tech-blue">
      {icon}
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight uppercase text-white">{children}</h2>
    </div>
  );
}

function RaceStrategy() {
  const [playing, setPlaying] = useState(false);
  return (
    <section id="race-strategy" className="py-20 md:py-24 px-6 border-b border-space-border">
      <div className="max-w-7xl mx-auto bg-space-light border border-space-border rounded-2xl overflow-hidden grid lg:grid-cols-[1.75fr_1fr]">
        <div className="aspect-video lg:aspect-auto lg:min-h-[440px] relative bg-[#181818] border-b lg:border-b-0 lg:border-r border-space-border">
          {playing ? (
            <video className="absolute inset-0 w-full h-full" src="https://racestrategy.pages.dev/i/trailer.mp4" controls autoPlay aria-label="Race Strategy trailer" />
          ) : (
            <img
              src="/images/race-strategy.webp"
              width={1920}
              height={1080}
              alt="The app during its demo race, calling for a stop on lap 35 with the next stops, rain forecast and finishing chances"
              className="absolute inset-0 w-full h-full object-contain"
            />
          )}
        </div>
        <div className="p-7 md:p-10 flex flex-col justify-center">
          <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight leading-tight mb-5">Race Strategy for Sim Racing</h2>
          <p className="text-slate-300 leading-relaxed mb-4">
            My pit strategy app for Le Mans Ultimate. It works out which lap to stop, how much energy to add and which tyres to take, and updates the answer every lap.
          </p>
          <p className="text-steel leading-relaxed mb-6">Runs as an overlay, on a phone, on a second monitor or as spoken calls. Built with a Rust core.</p>
          {/* When the store page is live, make this a link to it. */}
          <p className="font-semibold text-white mb-6">Coming to Steam in Early Access</p>
          <a href="https://racestrategy.pages.dev/" target="_blank" rel="noreferrer" className={`${primaryButton} self-start mb-4`}>
            Visit website <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button type="button" onClick={() => setPlaying(!playing)} className="inline-flex items-center gap-2 hover:text-tech-blue transition-colors cursor-pointer py-2">
              {playing ? <X className="w-4 h-4" aria-hidden="true" /> : <Play className="w-4 h-4" aria-hidden="true" />}
              {playing ? 'Close trailer' : 'Watch trailer'}
            </button>
            <TextLink label="Discord" href="https://discord.gg/shaFvXktwt" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeButton.current?.focus({ preventScroll: true });
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !panel.current) return;
      const items = panel.current.querySelectorAll<HTMLElement>('a, button');
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      opener?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 bg-space-dark/90 backdrop-blur-sm z-50" />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 pointer-events-none">
        <motion.div
          ref={panel}
          layoutId={`card-${project.id}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-title"
          className="relative bg-space-light border border-slate-600 rounded-2xl w-full max-w-4xl max-h-[92vh] overflow-y-auto pointer-events-auto"
        >
          <img src={project.detailImg ?? project.img} alt={project.alt} className="w-full max-h-[52vh] object-contain bg-space-dark" />
          <div className="p-7 md:p-10">
            <div className="flex items-start justify-between gap-6 mb-4">
              <h3 id="project-title" className="text-2xl md:text-3xl font-bold uppercase tracking-tight">{project.title}</h3>
              <button ref={closeButton} type="button" onClick={onClose} aria-label="Close" className="shrink-0 border border-slate-600 rounded-full p-2 hover:text-tech-blue hover:border-tech-blue transition-colors cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-slate-300 leading-relaxed mb-6 max-w-[68ch]">{project.detail}</p>
            <ul className="flex flex-wrap gap-2 mb-7">
              {project.tags.map((tag) => (
                <li key={tag} className="px-3 py-1 text-sm border border-space-border bg-space-dark/50 rounded-full text-steel">{tag}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-x-7 gap-y-3">
              {project.links.map((link) => <TextLink key={link.href} {...link} />)}
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
}

export default function App() {
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useRef(() => setSelected(null)).current;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-space-dark text-white selection:bg-tech-blue selection:text-space-dark">
        <nav aria-label="Main" className="fixed top-0 w-full px-6 z-40 border-b border-space-border bg-space-dark/90 backdrop-blur-md">
          <div className="max-w-7xl mx-auto h-16 flex items-center justify-between gap-6">
            <a href="#about" className="font-bold tracking-tight whitespace-nowrap flex items-center gap-2.5">
              <span className="w-2 h-2 bg-tech-blue rounded-full" />
              Bo-Yi Lin
            </a>
            <div className="flex gap-5 md:gap-8 text-sm text-slate-300 overflow-x-auto">
              <a href="#race-strategy" className="hidden md:block hover:text-tech-blue transition-colors">Race Strategy</a>
              <a href="#projects" className="hover:text-tech-blue transition-colors">Portfolio</a>
              <a href="#skills" className="hidden md:block hover:text-tech-blue transition-colors">Skills</a>
              <a href="#experience" className="hover:text-tech-blue transition-colors">Experience</a>
              <a href="#contact" className="hover:text-tech-blue transition-colors">Contact</a>
            </div>
          </div>
        </nav>

        <main>
          <section id="about" className="relative pt-28 pb-16 md:pt-40 md:pb-28 px-6 overflow-hidden border-b border-space-border">
            <div className="absolute inset-0 bg-grid-pattern opacity-50" />
            <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-[1.25fr_1fr] gap-12 items-center">
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <h1 className="text-[2.6rem] sm:text-6xl xl:text-7xl font-black tracking-tighter leading-[0.95] mb-7 uppercase">
                  Race Strategy <br />
                  <span className="text-stroke">& Vehicle <br />Dynamics</span>
                </h1>
                <p className="text-slate-300 text-lg max-w-xl mb-9 leading-relaxed">
                  I build race strategy tools, vehicle models and the machine learning behind them.{' '}
                  {atCanopy
                    ? 'I am a Vehicle Dynamics and Simulation Engineer at Canopy Simulations.'
                    : 'In January 2027 I join Canopy Simulations as a Vehicle Dynamics and Simulation Engineer.'}
                </p>
                <div className="flex flex-wrap gap-4">
                  <a href="#projects" className={primaryButton}>View projects</a>
                  <a href="#contact" className={secondaryButton}>Get in touch</a>
                </div>
              </motion.div>

              <div className="relative flex justify-center items-center h-[320px] md:h-[440px] order-first lg:order-none">
                <div className="w-60 h-60 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-tech-blue/50 z-10">
                  <img src="/images/bo-yi-lin.webp" width={565} height={565} alt="Portrait of Bo-Yi Lin" className="w-full h-full object-cover" />
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[272px] h-[272px] md:w-[360px] md:h-[360px] border border-slate-700 rounded-full" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[304px] h-[304px] md:w-[404px] md:h-[404px] border border-dashed border-slate-700 rounded-full animate-[spin_90s_linear_infinite] motion-reduce:animate-none" />
              </div>
            </div>
          </section>

          <RaceStrategy />

          <section id="projects" className="py-20 md:py-24 px-6 border-b border-space-border">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight uppercase mb-10 md:mb-12">Portfolio</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {projects.map((project) => (
                  <motion.article
                    key={project.id}
                    layoutId={`card-${project.id}`}
                    className="group relative bg-space-light border border-space-border rounded-2xl overflow-hidden hover:border-tech-blue/60 focus-within:border-tech-blue transition-colors"
                  >
                    <div className="aspect-video overflow-hidden bg-space-dark">
                      <img src={project.img} alt={project.alt} loading="lazy" className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 motion-reduce:transform-none" />
                    </div>
                    <div className="p-6">
                      <p className="text-tech-blue text-sm mb-1.5">{project.category}</p>
                      <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tight mb-2 group-hover:text-tech-blue transition-colors">
                        <button type="button" onClick={() => setSelected(project)} aria-haspopup="dialog" className="uppercase text-left cursor-pointer outline-none after:absolute after:inset-0">
                          {project.title}
                        </button>
                      </h3>
                      <p className="text-steel leading-relaxed">{project.summary}</p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          <AnimatePresence>{selected && <ProjectDialog key={selected.id} project={selected} onClose={close} />}</AnimatePresence>

          <section id="skills" className="py-20 md:py-24 px-6 border-b border-space-border bg-space-light">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight uppercase mb-10 md:mb-12">Skills</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {skills.map((group) => {
                  const Icon = skillIcons[group.icon];
                  return (
                    <div key={group.title} className="bg-space-dark border border-space-border p-6 rounded-xl">
                      <Icon className="w-6 h-6 text-tech-blue mb-4" aria-hidden="true" />
                      <h3 className="text-lg font-semibold uppercase tracking-wide mb-4">{group.title}</h3>
                      <ul className="text-slate-300 space-y-2">
                        {group.items.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <section id="experience" className="py-20 md:py-24 px-6 border-b border-space-border">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
              <div className="space-y-16">
                <div>
                  <ColumnHeading icon={<Briefcase className="w-6 h-6" aria-hidden="true" />}>Experience</ColumnHeading>
                  <ol className="space-y-8 relative before:absolute before:left-[3.5px] before:top-2 before:bottom-2 before:w-px before:bg-slate-700">
                    {experience.map((job) => (
                      <li key={job.company} className="relative pl-8">
                        <span className="absolute left-0 top-2.5 w-2 h-2 bg-tech-blue rounded-full" />
                        <div className="sm:flex items-baseline justify-between gap-4">
                          <h3 className="text-lg font-bold leading-snug">{job.role}</h3>
                          <span className="font-mono text-[13px] text-tech-blue whitespace-nowrap">{job.date}</span>
                        </div>
                        <p className="text-slate-300">{job.company}</p>
                        {job.text && <p className="text-steel leading-relaxed mt-1.5">{job.text}</p>}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="space-y-16">
                <div>
                  <ColumnHeading icon={<BookOpen className="w-6 h-6" aria-hidden="true" />}>Education</ColumnHeading>
                  <div className="space-y-5">
                    {education.map((e) => (
                      <div key={e.school} className="bg-space-light border border-space-border p-6 rounded-xl">
                        <div className="sm:flex items-baseline justify-between gap-4">
                          <h3 className="text-lg font-bold">{e.school}</h3>
                          <span className="font-mono text-[13px] text-tech-blue whitespace-nowrap">{e.date}</span>
                        </div>
                        <p className="text-slate-300">{e.degree}, {e.grade}</p>
                        <p className="text-steel leading-relaxed mt-2">Thesis: {e.thesis}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div id="publications">
                  <ColumnHeading icon={<FileText className="w-6 h-6" aria-hidden="true" />}>Publications</ColumnHeading>
                  <ol className="space-y-6">
                    {publications.map((p, i) => (
                      <li key={p.href} className="flex gap-3">
                        <span className="text-tech-blue font-bold">[{i + 1}]</span>
                        <div>
                          <a href={p.href} target="_blank" rel="noreferrer" className="font-semibold leading-snug hover:text-tech-blue transition-colors underline decoration-slate-600 underline-offset-4">{p.title}</a>
                          <p className="text-steel mt-1.5">{p.authors}. <em>{p.venue}</em>{p.code && <>. <a href={p.code} target="_blank" rel="noreferrer" className="text-tech-blue hover:text-white transition-colors">Code</a></>}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <div className="flex flex-wrap gap-x-7 gap-y-3 mt-7">
                    <TextLink label="Google Scholar" href="https://scholar.google.com/citations?user=XX8INFsAAAAJ" />
                    <TextLink label="ORCID" href="https://orcid.org/0009-0002-8720-2774" />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2">
                <ColumnHeading icon={<Award className="w-6 h-6" aria-hidden="true" />}>Certifications</ColumnHeading>
                <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {certifications.map((c) => (
                    <li key={c.title} className="bg-space-light border border-space-border p-5 rounded-xl">
                      {c.href ? (
                        <a href={c.href} target="_blank" rel="noreferrer" className="font-semibold leading-snug hover:text-tech-blue transition-colors underline decoration-slate-600 underline-offset-4">{c.title}</a>
                      ) : (
                        <span className="font-semibold leading-snug">{c.title}</span>
                      )}
                      <p className="text-steel text-sm mt-1.5">{c.by}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </main>

        <footer id="contact" className="py-20 md:py-24 px-6 bg-space-light relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-30" />
          <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
            <div>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-8">Contact</h2>
              <a href="mailto:boki1027uk@gmail.com" className="inline-flex items-center gap-3 bg-tech-blue text-space-dark px-7 py-3.5 rounded-full font-bold hover:bg-white transition-colors">
                <Mail className="w-4 h-4" aria-hidden="true" />
                boki1027uk@gmail.com
              </a>
            </div>
            <div className="md:text-right">
              <div className="flex md:justify-end gap-6 mb-5">
                {[
                  { icon: Github, label: 'GitHub', href: 'https://github.com/bokiiiiiii' },
                  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/boki1027/' },
                  { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/f1.data.analysis/' },
                ].map(({ icon: Icon, label, href }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="text-slate-300 hover:text-tech-blue transition-colors">
                    <Icon className="w-6 h-6" />
                  </a>
                ))}
              </div>
              <p className="text-steel">Milton Keynes, UK</p>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
