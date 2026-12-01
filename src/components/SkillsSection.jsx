import React from 'react';
import {
  ReactLogo,
  TypeScriptLogo,
  JavaScriptLogo,
  NodeLogo,
  LaravelLogo,
  TailwindLogo,
  PostgreSQLLogo,
  PrismaLogo,
  PostmanLogo,
  K6Logo,
  GrafanaLogo,
  FirebaseLogo,
  XenditLogo,
  MySQLLogo,
  PythonLogo,
  JavaLogo,
  PHPLogo,
  FlutterLogo,
  GitLogo,
  FigmaLogo,
  JiraLogo,
  MiroLogo,
  HTML5Logo,
  CSS3Logo,
  BootstrapLogo,
  ExpressLogo,
  RestAPILogo,
  EloquentLogo,
  VisualParadigmLogo,
  BPMNLogo,
  UMLLogo
} from './TechLogos';

// Technology definitions mapped directly from Niken's CV & Project Experience
const row1 = [
  { name: 'Node.js',       category: 'Backend',         logo: NodeLogo },
  { name: 'React',         category: 'Frontend',        logo: ReactLogo },
  { name: 'Laravel',       category: 'Full-Stack',      logo: LaravelLogo },
  { name: 'TypeScript',    category: 'Languages',       logo: TypeScriptLogo },
  { name: 'PostgreSQL',    category: 'Databases',       logo: PostgreSQLLogo },
  { name: 'Tailwind CSS',  category: 'Frontend',        logo: TailwindLogo },
  { name: 'Express.js',    category: 'Backend',         logo: ExpressLogo },
  { name: 'Prisma ORM',    category: 'Databases',       logo: PrismaLogo },
  { name: 'PHP',           category: 'Languages',       logo: PHPLogo },
  { name: 'Python',        category: 'Languages',       logo: PythonLogo },
  { name: 'Postman',       category: 'Testing',         logo: PostmanLogo },
];

const row2 = [
  { name: 'React Native',  category: 'Mobile UI',       logo: ReactLogo },
  { name: 'Flutter',       category: 'Mobile App',      logo: FlutterLogo },
  { name: 'MySQL',         category: 'Databases',       logo: MySQLLogo },
  { name: 'Firebase',      category: 'Cloud DB',        logo: FirebaseLogo },
  { name: 'Xendit',        category: 'Payment API',     logo: XenditLogo },
  { name: 'Eloquent ORM',  category: 'Databases',       logo: EloquentLogo },
  { name: 'RESTful APIs',  category: 'API Integration', logo: RestAPILogo },
  { name: 'JavaScript',    category: 'Languages',       logo: JavaScriptLogo },
  { name: 'HTML5',         category: 'Frontend',        logo: HTML5Logo },
  { name: 'CSS3',          category: 'Frontend',        logo: CSS3Logo },
  { name: 'Bootstrap',     category: 'Frontend',        logo: BootstrapLogo },
];

const row3 = [
  { name: 'k6',             category: 'Performance',    logo: K6Logo },
  { name: 'Grafana',        category: 'Monitoring',     logo: GrafanaLogo },
  { name: 'Git',            category: 'Dev Tools',      logo: GitLogo },
  { name: 'Figma',          category: 'UI/UX Design',   logo: FigmaLogo },
  { name: 'Jira',           category: 'Collaboration',  logo: JiraLogo },
  { name: 'Miro',           category: 'Workflow',       logo: MiroLogo },
  { name: 'BPMN 2.0',       category: 'Analysis',       logo: BPMNLogo },
  { name: 'UML',            category: 'System Design',  logo: UMLLogo },
  { name: 'Visual Paradigm',category: 'Modeling',       logo: VisualParadigmLogo },
  { name: 'Java',           category: 'Languages',      logo: JavaLogo },
];

function TechCard({ item }) {
  const Logo = item.logo;
  return (
    <div
      className="group relative flex flex-col items-center justify-center w-[140px] sm:w-[158px] h-[120px] sm:h-[130px] px-3 py-3.5 rounded-2xl bg-[#0c0418]/70 border border-violet-500/20 hover:border-violet-400/60 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.5)] hover:shadow-[0_0_25px_rgba(139,92,246,0.35)] transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex-shrink-0 select-none"
      title={`${item.name} (${item.category})`}
    >
      {/* Background Hover Glow */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-violet-600/10 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      {/* Logo Container */}
      <div className="w-11 h-11 rounded-xl bg-violet-950/45 border border-violet-500/20 group-hover:border-violet-400/50 group-hover:bg-violet-900/35 flex items-center justify-center p-2 transition-all duration-300 group-hover:scale-110 shadow-inner">
        <Logo className="w-7 h-7 object-contain" />
      </div>

      {/* Technology Name */}
      <span className="text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-white mt-2.5 text-center tracking-tight transition-colors line-clamp-1">
        {item.name}
      </span>

      {/* Category Tag */}
      <span className="text-[10px] font-medium text-violet-300/80 group-hover:text-violet-200 mt-0.5 line-clamp-1">
        {item.category}
      </span>
    </div>
  );
}

function MarqueeRow({ items, direction = 'left', duration = '38s' }) {
  const cls = direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right';
  return (
    // Full-width container — overflow hidden clips the scrolling track
    <div className="relative w-full overflow-hidden py-3">
      {/*
        Fade masks: width is roughly page-margin (48px lg) + 1 card (~158px) = ~206px.
        This makes the first FULLY visible card appear to start where the
        Navbar logo and other section content begins — matching page alignment.
        The gradient is solid for the first ~45% so there is NO hard-cut edge.
      */}
      <div
        className="pointer-events-none absolute left-0 top-0 bottom-0 z-10"
        style={{
          width: 'clamp(80px, 15vw, 220px)',
          background: 'linear-gradient(to right, #05020a 0%, #05020a 45%, rgba(5,2,10,0.5) 75%, transparent 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute right-0 top-0 bottom-0 z-10"
        style={{
          width: 'clamp(80px, 15vw, 220px)',
          background: 'linear-gradient(to left, #05020a 0%, #05020a 45%, rgba(5,2,10,0.5) 75%, transparent 100%)',
        }}
      />

      {/* Scrolling track */}
      <div
        className={`${cls} flex gap-4`}
        style={{ '--marquee-duration': duration }}
      >
        {[...items, ...items].map((item, idx) => (
          <TechCard key={`${direction}-${idx}`} item={item} />
        ))}
      </div>
    </div>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 sm:py-28 overflow-hidden z-10">
      {/* Ambient Radial Nebula Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-violet-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* ── Section Header (same max-width & padding as every other section) ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center mb-14 relative z-10">
        {/* Main Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-display mb-3">
          Technologies &amp;{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-200 via-violet-300 to-purple-400">
            Tools
          </span>
        </h2>

        {/* Subtitle */}
        <p className="text-slate-300/85 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto font-normal leading-relaxed">
          The technologies I use to build, integrate, test, and improve digital solutions.
        </p>

        <div className="w-20 h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full mt-5" />
      </div>

      {/* ── Marquee Rows — full-width, fade masks handle the edges ── */}
      <div className="relative flex flex-col gap-4 sm:gap-5 z-10">
        <MarqueeRow items={row1} direction="left"  duration="40s" />
        <MarqueeRow items={row2} direction="right" duration="44s" />
        <MarqueeRow items={row3} direction="left"  duration="42s" />
      </div>
    </section>
  );
}
