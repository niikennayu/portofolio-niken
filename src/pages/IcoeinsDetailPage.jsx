import {
  Globe,
  FileText,
  CalendarClock,
  Users,
  Rocket,
  User,
  Layers,
  Calendar,
  ExternalLink,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import ProjectDetailTemplate from '../components/ProjectDetailTemplate';

const LIVE_URL = 'https://icoeins.telkomuniversity.ac.id/';

const TECH = [
  {
    name: 'Laravel',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
  },
  {
    name: 'Tailwind CSS',
    url: 'https://cdn.simpleicons.org/tailwindcss/06B6D4',
  },
];

const PIPELINE_STEPS = [
  {
    id: 'conference-info',
    step: '01',
    title: 'Conference Information',
    subtitle: 'Public Landing & Scope',
    icon: Globe,
    color: '#06b6d4',
    detail:
      'Presents core ICOEINS 2026 event details, conference theme (AI for Education), venue information, keynote speaker profiles, and institutional organizers cleanly in Tailwind CSS.',
    snippet: `{{-- 01 Conference Information & Important Dates View --}}
<section id="important-dates" class="py-12">
  <x-conference.timeline :deadlines="$submissionDeadlines" />
  <x-conference.keynote-grid :speakers="$keynoteSpeakers" />
</section>`,
  },
  {
    id: 'author-guidelines',
    step: '02',
    title: 'Author Guidelines',
    subtitle: 'Templates & Deadlines',
    icon: BookOpen,
    color: '#a855f7',
    detail:
      'Organizes manuscript formatting rules, IEEE/conference template downloads, registration fees, and submission deadline timelines so authors can prepare submissions accurately.',
    snippet: `// 02 Conference Deadlines & Author Resource Routes
Route::get('/author-guidelines', [ConferenceController::class, 'guidelines']);
Route::get('/technical-information/templates', [ConferenceController::class, 'templates']);
Route::get('/fees', [ConferenceController::class, 'fees']);`,
  },
  {
    id: 'paper-submission',
    step: '03',
    title: 'Paper Submission',
    subtitle: 'Submission & Tracking',
    icon: FileText,
    color: '#8b5cf6',
    detail:
      'Supports academic paper submission workflows and submission status tracking built collaboratively in Laravel to keep author and reviewer progress transparent.',
    snippet: `// 03 Paper Submission & Tracking Status Retrieval
$submissions = PaperSubmission::where('author_id', auth()->id())
    ->select('id', 'paper_code', 'title', 'status', 'updated_at')
    ->latest()
    ->get();`,
  },
  {
    id: 'registration',
    step: '04',
    title: 'Registration & Admin',
    subtitle: 'Participant Management',
    icon: Users,
    color: '#10b981',
    detail:
      'Facilitates presenter and participant registration management alongside the laboratory organizing team to coordinate conference attendance and schedules.',
    snippet: `// 04 Conference Registration Controller Handler
public function storeRegistration(Request $request)
{
    $validated = $request->validate([...]);
    ConferenceRegistration::create($validated);
    return back()->with('success', 'Registration recorded.');
}`,
  },
  {
    id: 'deployment',
    step: '05',
    title: 'Collaborative Launch',
    subtitle: 'Live Production Site',
    icon: Rocket,
    color: '#f59e0b',
    detail:
      'Jointly tested and deployed with laboratory team members to the official Telkom University conference subdomain for active international conference operations.',
    snippet: `# 05 Live Production Conference Domain
URL: https://icoeins.telkomuniversity.ac.id/
Stack: Laravel + Tailwind CSS
Status: Implemented & Actively Used by ICOEINS 2026 Committee`,
  },
];

const ARCHITECTURE_TABS = [
  {
    id: 'info-guidelines',
    label: 'Info & Guidelines',
    icon: BookOpen,
    headline: 'Conference Information, Author Guidelines & Deadlines',
    points: [
      'Conference Information Architecture: Presents event scope, keynote speakers (from Telkom University, Keio University, Perbanas University, Universitas Mercu Buana), and venue logistics.',
      'Author Guidelines & Templates: Provides structured manuscript preparation instructions, submission fee breakdowns, and downloadable document templates.',
      'Submission Deadline Schedules: Keeps key submission milestones, registration cutoffs, and conference dates clearly visible for prospective authors.',
    ],
    metric: 'Jun 17–18, 2026',
    metricLabel: 'Official Event Schedule',
  },
  {
    id: 'submission-tracking',
    label: 'Paper Submission',
    icon: FileText,
    headline: 'Manuscript Submission Flow & Status Tracking',
    points: [
      'Structured Paper Submission: Enables participating researchers to submit conference manuscripts through dedicated registration and submission pages.',
      'Submission Status Visibility: Supports status tracking across manuscript submission stages so authors stay informed prior to final review outcomes.',
      'Laravel Backend Routing: Implemented clean route and controller handling within the shared team repository.',
    ],
    metric: 'Tracked Flow',
    metricLabel: 'Submission Status Monitoring',
  },
  {
    id: 'registration-ops',
    label: 'Registration & Operations',
    icon: CalendarClock,
    headline: 'Participant Registration & Organizing Team Coordination',
    points: [
      'Registration Workflows: Captures presenter and attendee registrations cleanly across conference participation tracks.',
      'Committee Operational Support: Assists the laboratory organizing committee in managing conference schedules, contact directories, and co-organizer listings.',
      'Responsive Multi-Device UI: Built with Tailwind CSS so international participants can access pages seamlessly from desktop or mobile browsers.',
    ],
    metric: 'Hybrid Ready',
    metricLabel: 'Online & On-Site Event',
  },
  {
    id: 'lab-collaboration',
    label: 'Collaborative Deployment',
    icon: CheckCircle2,
    headline: 'Team-Built Full-Stack Development & Live Production Release',
    points: [
      'Collaborative Lab Team Effort: Developed jointly with laboratory colleagues at Telkom University—coordinating feature modules, styling, and content updates.',
      'Full-Stack Implementation: Contributed Laravel backend integration and Tailwind CSS frontend components across core conference pages.',
      'Deployed & Actively Used: Successfully launched to https://icoeins.telkomuniversity.ac.id/ and actively used for ICOEINS 2026 conference operations.',
    ],
    metric: 'Live & Active',
    metricLabel: 'icoeins.telkomuniversity.ac.id',
  },
];

function IcoeinsShowcase() {
  return (
    <div className="bg-[#060212]">
      {/* Real Multi-Screen Browser Capture Collage */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#0b041c] to-[#05020d]">
        <img
          src="/icoeins-showcase.jpg"
          alt="ICOEINS 2026 official conference website live screenshots showing hero banner, welcome section, keynote speakers, and organizers footer"
          className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.01]"
          loading="eager"
        />
      </div>

      {/* 4-Panel Screenshot Guide */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 p-4 sm:p-6 border-t border-violet-500/15 bg-[#090318]/90">
        {[
          {
            num: '01',
            title: 'Conference Hero Banner',
            desc: 'Event dates, Yogyakarta venue & registration CTA',
          },
          {
            num: '02',
            title: 'Welcome & Scope',
            desc: 'Conference overview & AI for Education theme',
          },
          {
            num: '03',
            title: 'Keynote Speakers',
            desc: 'International academic speaker lineup showcase',
          },
          {
            num: '04',
            title: 'Organizers & Information',
            desc: 'Telkom University, IEEE Section, venue map & fees',
          },
        ].map((item) => (
          <div
            key={item.num}
            className="p-3 rounded-xl bg-violet-950/25 border border-violet-500/15"
          >
            <p className="text-[10px] font-semibold text-cyan-300 mb-0.5">
              Live Screen {item.num}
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

export default function IcoeinsDetailPage() {
  return (
    <ProjectDetailTemplate
      documentTitle="ICOEINS 2026 Conference Website – Niken Ayu Salsabila"
      headerBadgeText="Live Conference Site"
      headerRightAction={
        <a
          href={LIVE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition-all shadow-[0_0_15px_rgba(139,92,246,0.3)]"
        >
          <span>Open Website</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      }
      heroPills={[
        'Implemented & Live',
        'Official Academic Conference Platform · Telkom University',
        '2025–2026',
      ]}
      titleLeading="ICOEINS 2026"
      titleHighlight="Conference Website"
      heroDescription={
        <>
          Official web platform for the{' '}
          <strong className="text-white">
            2nd International Conference on Enterprise and Industrial System (ICOEINS 2026)
          </strong>
          , developed collaboratively alongside laboratory team members using Laravel and
          Tailwind CSS. Actively deployed to support conference information delivery,
          author guidelines, paper submission tracking, deadlines, and participant
          registration.
        </>
      }
      quickMetrics={[
        { label: 'Deployment Status', val: 'Implemented & Live', desc: 'Official Telkom domain' },
        { label: 'Team Structure', val: 'Lab Collaboration', desc: 'Joint lab engineering team' },
        { label: 'Core Tech Stack', val: 'Laravel + Tailwind', desc: 'Responsive web platform' },
        { label: 'Key Workflows', val: 'Papers & Reg', desc: 'Guidelines & deadlines' },
      ]}
      heroPrimaryAction={
        <a
          href={LIVE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white text-sm font-semibold tracking-wide transition-all shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] group"
        >
          <span>Visit Official Website</span>
          <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      }
      showcaseWindowTitle="icoeins.telkomuniversity.ac.id · Official Conference Platform"
      showcaseWindowStatus="Implemented & Live"
      showcaseContent={<IcoeinsShowcase />}
      techStack={TECH}
      metadataCards={[
        {
          icon: User,
          label: 'My Engineering Role',
          value: 'Full-Stack Developer',
          desc: 'Collaborative Lab Team Member',
        },
        {
          icon: Layers,
          label: 'Status & Live URL',
          value: 'Implemented & Live',
          desc: 'icoeins.telkomuniversity.ac.id',
        },
        {
          icon: Calendar,
          label: 'Project Period',
          value: '2025–2026',
          desc: 'Team Build, Launch & Operations',
        },
      ]}
      scopeParagraph={
        <>
          Developed collaboratively with fellow laboratory members at{' '}
          <strong className="text-white">Telkom University</strong>, this project serves
          as the official online hub for ICOEINS 2026. As a Full-Stack Developer on the
          team, I contributed to implementing frontend and backend features with Laravel
          and Tailwind CSS—covering structured conference information, author guidelines,
          submission deadlines, paper submission tracking, and participant registration
          through live production deployment.
        </>
      }
      pipelineEyebrow="Interactive Flow"
      pipelineHeading="Conference Information & Submission Workflow"
      pipelineSteps={PIPELINE_STEPS}
      pipelineSnippetFilename="ConferenceController.php"
      tabsEyebrow="Technical Specs"
      tabsHeading="Key Contributions & Features"
      architectureTabs={ARCHITECTURE_TABS}
      tabsSubtitle="Collaborative implementation supporting the ICOEINS 2026 academic conference."
      ctaBadge="Implemented & Live"
      ctaHeading="Visit ICOEINS 2026 Online"
      ctaDescription="Explore the live official conference portal actively deployed at Telkom University for ICOEINS 2026."
      ctaPrimaryButton={
        <a
          href={LIVE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white text-sm font-semibold transition-all shadow-[0_0_25px_rgba(139,92,246,0.5)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)]"
        >
          <span>Open Project</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      }
      footerProjectTitle="ICOEINS 2026 Conference Website"
    />
  );
}
