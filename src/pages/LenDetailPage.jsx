import { useNavigate } from 'react-router-dom';
import {
  Workflow,
  CalendarRange,
  TrendingUp,
  LayoutTemplate,
  CheckCircle2,
  User,
  Layers,
  Calendar,
  ArrowRight,
  Building2,
} from 'lucide-react';
import ProjectDetailTemplate from '../components/ProjectDetailTemplate';

const TECH = [
  {
    name: 'Laravel',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
  },
  {
    name: 'Tailwind CSS',
    url: 'https://cdn.simpleicons.org/tailwindcss/06B6D4',
  },
  {
    name: 'Figma',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
  },
  { name: 'BPMN', url: null },
];

const PIPELINE_STEPS = [
  {
    id: 'bpmn-analysis',
    step: '01',
    title: 'BPMN Process Mapping',
    subtitle: 'Business Analysis',
    icon: Workflow,
    color: '#06b6d4',
    detail:
      'Mapped end-to-end project coordination, milestone reporting, and verification workflows using BPMN diagrams to establish clear operational requirements prior to development.',
    snippet: `// 01 Structured Project Milestone Phases (BPMN -> Web Spec)
Phase T+0  -> Kickoff & Initial Engineering Baseline
Phase T+2  -> System Requirement & Integration Checkpoint
Phase T+12 -> Engineering Verification & FAT Review
Phase T+24 -> Procurement & Integration Delivery
Phase T+33 -> SAT & Operational Readiness Handover`,
  },
  {
    id: 'ui-ux-figma',
    step: '02',
    title: 'UI/UX Wireframing',
    subtitle: 'Figma Prototyping',
    icon: LayoutTemplate,
    color: '#a855f7',
    detail:
      'Designed clear visual layouts in Figma emphasizing milestone timeline readability, navigation simplicity (Home, Contact, About Us, Login/Register), and analytical S-Curve charts.',
    snippet: `// 02 UI Component Structure (Laravel Blade + Tailwind)
<x-len.header brand="PT Len Industri (Persero)" />
<x-len.hero-banner subtitle="Vessel Operations Monitoring" />
<x-len.milestone-timeline :phases="$projectPhases" />
<x-len.scurve-chart :monthlyData="$planVsActual" />`,
  },
  {
    id: 'milestone-tracking',
    step: '03',
    title: 'Milestone Timeline',
    subtitle: 'T+0 to T+33 Phases',
    icon: CalendarRange,
    color: '#8b5cf6',
    detail:
      'Visualizes multi-phase project milestones sequentially across contract timelines so teams and stakeholders can trace engineering and procurement gates at a glance.',
    snippet: `// 03 Milestone Data Formatting in Laravel Controller
$milestones = ProjectMilestone::orderBy('offset_months')
    ->get(['phase_code', 'stage_name', 'category', 'offset_months']);
return view('monitoring.overview', compact('milestones'));`,
  },
  {
    id: 'scurve-analytics',
    step: '04',
    title: 'Plan vs. Actual Curve',
    subtitle: 'Rencana vs Realisasi',
    icon: TrendingUp,
    color: '#10b981',
    detail:
      'Displays comparative monthly plan vs. realization progress curves (Rencana vs Realisasi Bulanan) so schedule variance and cumulative realization remain transparent.',
    snippet: `// 04 Monthly Plan vs Actual Series Output
return response()->json([
    'labels' => $records->pluck('month_label'),
    'planned_pct' => $records->pluck('rencana_bulanan'),
    'actual_pct'  => $records->pluck('realisasi_bulanan'),
]);`,
  },
  {
    id: 'internal-testing',
    step: '05',
    title: 'Internal Review & QA',
    subtitle: 'Dev Environment Checks',
    icon: CheckCircle2,
    color: '#f59e0b',
    detail:
      'Collaborated on functional verification and UI consistency checks within an internal development environment alongside the supervising project management team.',
    snippet: `# 05 Deployment & Access Scope
Environment: Internal Development / Prototype Showcase
Organization: PT Len Industri (Persero)
Status: Internal Internship Prototype (Not Publicly Deployed)`,
  },
];

const ARCHITECTURE_TABS = [
  {
    id: 'process-ui',
    label: 'BPMN & UI/UX Design',
    icon: Workflow,
    headline: 'Business Process Modeling & Interface Design in Figma',
    points: [
      'Business Process Analysis: Documented existing project tracking and milestone reporting workflows using BPMN notation before building views.',
      'UI/UX Architecture in Figma: Translated stakeholder coordination needs into structured web screens aligning with PT Len Industri corporate branding.',
      'Structured Navigation Flow: Designed accessible navigation across overview sections, authentication entry points (Masuk / Daftar), and analytics widgets.',
    ],
    metric: 'BPMN + Figma',
    metricLabel: 'Analysis & Interface Design',
  },
  {
    id: 'milestone-scurve',
    label: 'Milestones & S-Curve',
    icon: TrendingUp,
    headline: 'Contract Phase Timelines & Monthly Plan vs. Actual Tracking',
    points: [
      'Milestone Timeline Module: Visualizes sequential phases (T+0, T+2, T+3, T+12, T+24, T+33) spanning engineering and procurement checkpoints.',
      'Rencana vs. Realisasi Bulanan: Comparative multi-series S-Curve plotting cumulative monthly planned progress against actual progress.',
      'Stakeholder Clarity: Turns scattered progress spreadsheets into clean, visual progress indicators for faster project coordination.',
    ],
    metric: 'T+0 → T+33',
    metricLabel: 'Milestone & S-Curve Views',
  },
  {
    id: 'fullstack-laravel',
    label: 'Full-Stack Web Build',
    icon: Building2,
    headline: 'Laravel & Tailwind CSS Implementation in Internal Environment',
    points: [
      'Full-Stack Development Contribution: Built responsive frontend components with Tailwind CSS paired with Laravel routes and views.',
      'Team Coordination: Worked under the Assistant Project Manager Internship scope coordinating technical modules with supervising staff.',
      'Functional Testing: Validated page rendering, timeline layouts, and S-Curve data display in the internal development environment.',
    ],
    metric: 'Laravel + TW',
    metricLabel: 'Internal Internship Prototype',
  },
];

function LenShowcase() {
  return (
    <div className="bg-[#060212]">
      {/* Real Mockup Browser Showcase */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#0b041c] to-[#05020d]">
        <img
          src="/len-mockup.jpg"
          alt="Project LEN Monitoring Dashboard mockup showing PT Len Industri vessel operations hero with milestone timeline (T+0 to T+33) and Rencana vs Realisasi Bulanan S-curve chart"
          className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.01]"
          loading="eager"
        />
      </div>

      {/* Screen Guide Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 sm:p-6 border-t border-violet-500/15 bg-[#090318]/90">
        {[
          {
            num: '01',
            title: 'Monitoring Overview & Milestone Timeline',
            desc: 'Corporate header, operational overview & phased timeline checkpoints (T+0 to T+33)',
          },
          {
            num: '02',
            title: 'Rencana vs. Realisasi Bulanan (S-Curve)',
            desc: 'Comparative monthly plan vs. actual project realization trend visualization',
          },
        ].map((item) => (
          <div
            key={item.num}
            className="p-3 rounded-xl bg-violet-950/25 border border-violet-500/15"
          >
            <p className="text-[10px] font-semibold text-cyan-300 mb-0.5">
              Browser View {item.num}
            </p>
            <p className="text-xs font-bold text-white">{item.title}</p>
            <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LenDetailPage() {
  const navigate = useNavigate();

  return (
    <ProjectDetailTemplate
      documentTitle="Project LEN — Monitoring Dashboard (PT Len Industri) – Niken Ayu Salsabila"
      headerBadgeText="Internship Project"
      headerRightAction={
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-violet-950/60 border border-violet-500/30 text-violet-200 text-xs font-semibold">
          <span>Internal Environment</span>
        </span>
      }
      heroPills={[
        'Internship Project',
        'Internal Monitoring Dashboard · PT Len Industri (Persero)',
        '2025–2026',
      ]}
      titleLeading="Project LEN — Monitoring"
      titleHighlight="Dashboard"
      heroDescription={
        <>
          Internal project monitoring dashboard prototype developed during my{' '}
          <strong className="text-white">Assistant Project Manager Internship</strong>{' '}
          at <strong className="text-white">PT Len Industri (Persero)</strong>. Built
          with Laravel, Tailwind CSS, Figma, and BPMN business process analysis to
          support structured milestone visibility (T+0 to T+33) and monthly plan vs.
          actual tracking inside an internal development environment.
        </>
      }
      quickMetrics={[
        { label: 'Organization', val: 'PT Len Industri', desc: 'SOE Defense & Electronics' },
        { label: 'Project Scope', val: 'Internal Prototype', desc: 'Not publicly deployed' },
        { label: 'Design & Logic', val: 'BPMN + Figma', desc: 'Workflow & UI modeling' },
        { label: 'Web Implementation', val: 'Laravel + Tailwind', desc: 'Milestones & S-Curve' },
      ]}
      heroPrimaryAction={
        <a
          href="#showcase"
          className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white text-sm font-semibold tracking-wide transition-all shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] group"
        >
          <span>Inspect Mockup Showcase</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </a>
      }
      showcaseWindowTitle="project-len · Internal Monitoring & S-Curve Prototype"
      showcaseWindowStatus="Internal Internship System"
      showcaseContent={<LenShowcase />}
      techStack={TECH}
      metadataCards={[
        {
          icon: User,
          label: 'My Internship Role',
          value: 'Assistant Project Manager Intern',
          desc: 'UI/UX, BPMN Analysis & Full-Stack Dev',
        },
        {
          icon: Layers,
          label: 'Project Scope & Status',
          value: 'Internship Prototype',
          desc: 'Internal / Local Environment (Not Public)',
        },
        {
          icon: Calendar,
          label: 'Project Period',
          value: '2025–2026',
          desc: 'PT Len Industri (Persero)',
        },
      ]}
      scopeParagraph={
        <>
          During my internship as an{' '}
          <strong className="text-violet-300">Assistant Project Manager Intern</strong>{' '}
          at PT Len Industri (Persero), I contributed across business process analysis,
          UI/UX prototyping, and full-stack web implementation—modeling workflows with
          BPMN, designing layouts in Figma, and building Laravel + Tailwind CSS views
          for project milestone tracking and monthly plan vs. realization monitoring.
        </>
      }
      pipelineEyebrow="Interactive Flow"
      pipelineHeading="Process Analysis to Dashboard Implementation"
      pipelineSteps={PIPELINE_STEPS}
      pipelineSnippetFilename="MonitoringController.php"
      tabsEyebrow="Technical Specs"
      tabsHeading="Key Contributions & Features"
      architectureTabs={ARCHITECTURE_TABS}
      tabsSubtitle="Internship contributions spanning BPMN analysis, UI/UX design, and Laravel development."
      ctaBadge="Internship Case Study"
      ctaHeading="Explore More Engineering Work"
      ctaDescription="Discover other internship applications, Capstone systems, academic prototypes, and backend platforms."
      ctaPrimaryButton={
        <button
          type="button"
          onClick={() => navigate('/projects/vm-infrastructure')}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white text-sm font-semibold transition-all shadow-[0_0_25px_rgba(139,92,246,0.5)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)]"
        >
          <span>View VM Infrastructure App</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      }
      footerProjectTitle="Project LEN — Monitoring Dashboard"
    />
  );
}
