import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  LayoutDashboard,
  FileText,
  Calculator,
  BookOpen,
  Users,
  User,
  Layers,
  Calendar,
  ArrowRight,
  Server,
} from 'lucide-react';
import ProjectDetailTemplate from '../components/ProjectDetailTemplate';

const TECH = [
  {
    name: 'React Native (Expo)',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  },
  {
    name: 'Python Flask (REST API)',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  },
  {
    name: 'MySQL',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
  },
  { name: 'JWT Authentication', url: null },
];

const PIPELINE_STEPS = [
  {
    id: 'jwt-auth',
    step: '01',
    title: 'JWT Authentication',
    subtitle: 'Local Flask Session',
    icon: ShieldCheck,
    color: '#06b6d4',
    detail:
      'The React Native (Expo) mobile prototype authenticates seeded test UMKM accounts against the local Python Flask REST API, storing signed JWT tokens on-device to access protected prototype routes.',
    snippet: `# 01 Local Python Flask JWT Login Endpoint
@app.route('/api/auth/login', methods=['POST'])
def login():
    user = verify_umkm_credentials(request.json)
    if not user:
        return jsonify({'error': 'Invalid credentials'}), 401
    token = create_access_token(identity=user['id'])
    return jsonify({'access_token': token, 'business': user['name']})`,
  },
  {
    id: 'dashboard-reporting',
    step: '02',
    title: 'Dashboard & Self-Report',
    subtitle: 'Simulated Growth Log',
    icon: LayoutDashboard,
    color: '#a855f7',
    detail:
      'Displays summary cards for sample permits and courses alongside a self-reporting form that lets users simulate logging monthly revenue (omzet), assets, and employee counts.',
    snippet: `// 02 Simulated Periodic Self-Reporting Form Submission
await apiClient.post('/api/reports/periodic', {
  period: '2025-11',
  monthly_revenue: 18500000,
  total_assets: 42000000,
  workforce_count: 6,
});`,
  },
  {
    id: 'licensing',
    step: '03',
    title: 'Simulated Licensing',
    subtitle: 'Mock Permit Tracking',
    icon: FileText,
    color: '#8b5cf6',
    detail:
      'Demonstrates simulated submission and status tracking flows for NIB, Halal, PIRT, BPOM, and HKI applications inside the prototype, complete with a mock document preview rather than official permit issuance.',
    snippet: `// 03 Simulated Licensing Status Query (Local MySQL Seed Data)
const permits = await apiClient.get('/api/licensing', {
  params: { types: ['NIB', 'HALAL', 'PIRT', 'BPOM', 'HKI'] }
});
// Filter views: All | Active | In Process + mock PDF preview`,
  },
  {
    id: 'kur-funding',
    step: '04',
    title: 'KUR Calculator & Funding',
    subtitle: 'Interactive Simulation',
    icon: Calculator,
    color: '#10b981',
    detail:
      'Simulates application workflows for KUR Mikro/Kecil, UMi, and LPDB-KUMKM programs while providing a working interactive KUR installment calculator to compare repayment estimates and ceiling eligibility.',
    snippet: `// 04 Interactive KUR Loan Installment Calculator
function calculateKurInstallment(principal, annualRatePct, tenureMonths) {
  const monthlyRate = annualRatePct / 100 / 12;
  const factor = Math.pow(1 + monthlyRate, tenureMonths);
  return Math.round((principal * monthlyRate * factor) / (factor - 1));
}`,
  },
  {
    id: 'training-community',
    step: '05',
    title: 'Training & Forums',
    subtitle: 'Seeded MySQL Data',
    icon: Users,
    color: '#f59e0b',
    detail:
      'Presents competency course modules (Financial Management, Digital Marketing, E-Commerce) and sector discussion forums (Culinary, Fashion, Digital) populated via seeded dummy data in local MySQL.',
    snippet: `# 05 Local MySQL Seeded Course Progress Query
SELECT c.title, e.progress_pct, e.mock_certificate_code
FROM course_enrollments e
JOIN courses c ON c.id = e.course_id
WHERE e.umkm_id = %s;`,
  },
];

const ARCHITECTURE_TABS = [
  {
    id: 'dashboard-licensing',
    label: 'Dashboard & Licensing',
    icon: LayoutDashboard,
    headline: 'Self-Reporting Form & Simulated Permit Workflows',
    points: [
      'Dashboard & Periodic Self-Reporting: Combines summary cards with a self-reporting form allowing users to simulate logging periodic revenue (omzet), assets, and workforce numbers into the local database.',
      'Simulated Business Licensing Flows: Models simulated submission and status tracking flows for NIB, Halal Certification, PIRT, BPOM, and HKI within the academic prototype.',
      'Mock Document Preview: Displays a sample document preview inside the mobile UI to illustrate permit retrieval without generating or issuing official government licenses.',
    ],
    metric: '5 Mock Flows',
    metricLabel: 'NIB · Halal · PIRT · BPOM · HKI',
  },
  {
    id: 'kur-empowerment',
    label: 'Funding & KUR Calculator',
    icon: Calculator,
    headline: 'Simulated Financing Tracks & Interactive Loan Calculator',
    points: [
      'Simulated Empowerment Programs: Demonstrates application UI flows for financing programs such as KUR Mikro/Kecil, UMi, and LPDB-KUMKM in a local development setup.',
      'Interactive KUR Installment Calculator: Computes simulated monthly installment payments from user-selected principal amounts, rates, and tenures to compare ceiling eligibility.',
      'Prototype Application Feed: Renders sample loan submission statuses stored in the local MySQL test database.',
    ],
    metric: 'KUR Sim',
    metricLabel: 'Interactive Installment Calc',
  },
  {
    id: 'training-community',
    label: 'Training & Community',
    icon: BookOpen,
    headline: 'Seeded Learning Catalog & Industry Discussion Forums',
    points: [
      'Seeded Training Modules: Course listings (Financial Management, Digital Marketing, E-Commerce) and module progress states are powered by seeded dummy data stored in local MySQL.',
      'Mock Completion Badges: Simulates lesson progress tracking and sample certificate previews after completing prototype course modules.',
      'Seeded Community Forums: Categorizes sample discussion threads by sector (Culinary, Fashion, Digital) using seeded MySQL records to demonstrate peer forum filtering.',
    ],
    metric: 'Seeded DB',
    metricLabel: 'Local MySQL Sample Data',
  },
  {
    id: 'fullstack-api',
    label: 'Local Full-Stack API',
    icon: Server,
    headline: 'Academic Prototype: React Native + Local Python Flask + MySQL',
    points: [
      'React Native (Expo) Frontend: Cross-platform mobile client developed to demonstrate one-stop UMKM service flows during local testing.',
      'Local Python Flask REST API: Handles prototype endpoints for authentication, self-reporting forms, mock permit tracking, training progress, and seeded forum threads.',
      'JWT Auth & Local MySQL Database: Secures prototype API routes using JSON Web Tokens and persists seeded/test data inside a local MySQL relational schema.',
    ],
    metric: 'Local Prototype',
    metricLabel: 'Expo + Flask + MySQL',
  },
];

function SapaUmkmShowcase() {
  return (
    <div className="bg-[#060212]">
      {/* Primary 4-Screen Mobile Showcase Banner */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#0b041c] to-[#05020d]">
        <img
          src="/sapa-umkm-mockup.jpg"
          alt="SAPA UMKM academic prototype mobile UI showcase showing Splash Screen, Home Dashboard, Simulated Licensing (NIB & Halal), and Empowerment with KUR Calculator"
          className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.01]"
          loading="eager"
        />
      </div>

      {/* Concise Screen Guide Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 p-4 sm:p-6 border-t border-violet-500/15 bg-[#090318]/90">
        {[
          { num: '01', title: 'SAPA UMKM Splash', desc: 'Prototype entry screen & JWT session check' },
          { num: '02', title: 'Home Dashboard', desc: 'Seeded summary counts & self-report entry' },
          { num: '03', title: 'Simulated Perizinan', desc: 'Mock tracking for NIB, Halal, PIRT, BPOM, HKI' },
          { num: '04', title: 'Pemberdayaan & KUR', desc: 'Interactive KUR calculator & mock requests' },
        ].map((item) => (
          <div
            key={item.num}
            className="p-3 rounded-xl bg-violet-950/25 border border-violet-500/15"
          >
            <p className="text-[10px] font-semibold text-cyan-300 mb-0.5">
              Screen {item.num}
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

export default function UmkmDetailPage() {
  const navigate = useNavigate();

  return (
    <ProjectDetailTemplate
      documentTitle="UMKM Service Mobile Application (SAPA UMKM) – Niken Ayu Salsabila"
      headerBadgeText="Academic Course Project"
      headerRightAction={
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-violet-950/60 border border-violet-500/30 text-violet-200 text-xs font-semibold">
          <span>Local Prototype · Expo</span>
        </span>
      }
      heroPills={[
        'Academic Course Project',
        'Local Full-Stack Prototype · React Native',
        '2025',
      ]}
      titleLeading="UMKM Service Mobile Application"
      titleHighlight="(SAPA UMKM)"
      heroDescription={
        <>
          Academic course project prototype developed with{' '}
          <strong className="text-white">React Native (Expo)</strong>, a local Python
          Flask REST API, and MySQL to simulate a one-stop UMKM empowerment service
          platform in a local development environment—featuring simulated public service
          workflows, mock licensing submission flows, an interactive KUR loan installment
          calculator, training modules, and community forums.
        </>
      }
      quickMetrics={[
        { label: 'Environment', val: 'Local Prototype', desc: 'Academic coursework build' },
        { label: 'Mobile Client', val: 'React Native (Expo)', desc: 'Simulated UMKM screens' },
        { label: 'Backend API', val: 'Python Flask REST', desc: 'JWT-secured local endpoints' },
        { label: 'Database Layer', val: 'MySQL (Seeded)', desc: 'Local sample & test data' },
      ]}
      heroPrimaryAction={
        <a
          href="#showcase"
          className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white text-sm font-semibold tracking-wide transition-all shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] group"
        >
          <span>Inspect UI Showcase</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </a>
      }
      showcaseWindowTitle="sapa-umkm-prototype · 4-Screen Local Mobile UI Showcase"
      showcaseWindowStatus="Academic Prototype"
      showcaseContent={<SapaUmkmShowcase />}
      techStack={TECH}
      metadataCards={[
        {
          icon: User,
          label: 'My Engineering Role',
          value: 'Mobile Developer',
          desc: 'React Native Frontend & Local Flask API Sync',
        },
        {
          icon: Layers,
          label: 'Project Scope',
          value: 'Academic Course Project',
          desc: 'Local Full-Stack Prototype (Mobile + REST API)',
        },
        {
          icon: Calendar,
          label: 'Project Period',
          value: '2025',
          desc: 'Coursework Prototype Development',
        },
      ]}
      scopeParagraph="Developed as an academic course project, I built the SAPA UMKM full-stack prototype using React Native (Expo) for the mobile frontend, paired with a local Python Flask RESTful API and MySQL database. The application simulates end-to-end UMKM service workflows—including a business dashboard with periodic reporting forms, digital permit application tracking (NIB, Halal, PIRT, BPOM, HKI), an interactive KUR loan installment calculator, training modules, and community discussion forums."
      pipelineEyebrow="Interactive Flow"
      pipelineHeading="Simulated Service & Local API Workflow"
      pipelineSteps={PIPELINE_STEPS}
      pipelineSnippetFilename="sapa_umkm_prototype.py"
      tabsEyebrow="Technical Specs"
      tabsHeading="Prototype Features & Local Architecture"
      architectureTabs={ARCHITECTURE_TABS}
      tabsSubtitle="Simulated mobile workflows backed by a local Python Flask REST API and MySQL seed data."
      ctaBadge="Academic Prototype"
      ctaHeading="Explore More Engineering Work"
      ctaDescription="Discover other academic prototypes, embedded vision systems, and backend engineering projects in this portfolio."
      ctaPrimaryButton={
        <button
          type="button"
          onClick={() => navigate('/projects/baims')}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white text-sm font-semibold transition-all shadow-[0_0_25px_rgba(139,92,246,0.5)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)]"
        >
          <span>View BAIMS Project</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      }
      footerProjectTitle="UMKM Service Mobile Application (SAPA UMKM)"
    />
  );
}
