import { useNavigate } from 'react-router-dom';
import {
  Server,
  PieChart,
  Database,
  Search,
  History,
  User,
  Layers,
  Calendar,
  ArrowRight,
  FolderTree,
} from 'lucide-react';
import ProjectDetailTemplate from '../components/ProjectDetailTemplate';

const TECH = [
  {
    name: 'Laravel',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
  },
  {
    name: 'PostgreSQL',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
  },
  {
    name: 'Tailwind CSS',
    url: 'https://cdn.simpleicons.org/tailwindcss/06B6D4',
  },
  { name: 'Chart / Data Visualization', url: null },
  { name: 'PDF Reporting', url: null },
];

const PIPELINE_STEPS = [
  {
    id: 'master-ref',
    step: '01',
    title: 'Master Reference Data',
    subtitle: 'Eselon I, Unit & Users',
    icon: FolderTree,
    color: '#06b6d4',
    detail:
      'Manages normalized institutional reference tables in PostgreSQL—including Eselon I divisions, organizational working units (Unit Kerja), and system user accounts.',
    snippet: `// 01 Reference Data Lookup for VM Assignment
$eselonList   = EselonI::orderBy('nama_eselon')->get();
$unitKerja    = UnitKerja::with('eselon')->orderBy('nama_unit')->get();
return view('vm.create', compact('eselonList', 'unitKerja'));`,
  },
  {
    id: 'vm-crud',
    step: '02',
    title: 'VM Information CRUD',
    subtitle: 'Specs & Detail Modal',
    icon: Server,
    color: '#a855f7',
    detail:
      'Handles adding, inspecting via detail modal, updating, and removing Virtual Machine records—capturing hostname, IP address, OS, CPU, RAM, disk, server function, server location, and Unit Kerja.',
    snippet: `// 02 Store Validated Virtual Machine Specifications
VmInventory::create($request->validate([
    'nama_vm'      => 'required|string',
    'hostname'     => 'required|string|unique:vms',
    'ip_address'   => 'required|ip',
    'os'           => 'required|string',
    'cpu_cores'    => 'required|integer',
    'ram_gb'       => 'required|integer',
    'disk_gb'      => 'required|integer',
    'unit_kerja_id'=> 'required|exists:unit_kerjas,id',
]));`,
  },
  {
    id: 'search-filter',
    step: '03',
    title: 'Search & Multi-Filter',
    subtitle: 'Status, Unit & Eselon I',
    icon: Search,
    color: '#8b5cf6',
    detail:
      'Provides keyword search across VM names/hostnames paired with multi-dropdown filters for VM status (Active/Inactive), Unit Kerja, and Eselon I plus a quick Reset control.',
    snippet: `// 03 Filtered PostgreSQL Query on VM Inventory
$vms = VmInventory::with(['eselon', 'unitKerja'])
    ->when($request->q, fn ($q, $k) => $q->where('nama_vm', 'ilike', "%{$k}%"))
    ->when($request->status, fn ($q, $s) => $q->where('status', $s))
    ->when($request->unit_id, fn ($q, $u) => $q->where('unit_kerja_id', $u))
    ->when($request->eselon_id, fn ($q, $e) => $q->where('eselon_id', $e))
    ->paginate(15);`,
  },
  {
    id: 'dashboard-viz',
    step: '04',
    title: 'Monitoring Dashboard',
    subtitle: 'VM Status & OS Charts',
    icon: PieChart,
    color: '#10b981',
    detail:
      'Aggregates inventory totals from PostgreSQL into visual charts showing active vs. inactive VM distribution alongside Operating System breakdowns (Ubuntu, CentOS, Windows, Other).',
    snippet: `// 04 Dashboard Aggregation for Status & OS Breakdown
$statusCounts = VmInventory::selectRaw('status, count(*) as total')
    ->groupBy('status')->pluck('total', 'status');
$osBreakdown  = VmInventory::selectRaw('os, count(*) as total')
    ->groupBy('os')->pluck('total', 'os');`,
  },
  {
    id: 'pdf-transactions',
    step: '05',
    title: 'PDF Report & Log',
    subtitle: 'Exports & Audit History',
    icon: History,
    color: '#f59e0b',
    detail:
      'Exports filtered VM inventories to printable PDF reports (Report PDF) and logs every data create, update, or delete action into the Transaksi / Activity Log history with detailed inspection.',
    snippet: `// 05 Record Change Transaction & Generate PDF Report
ActivityTransaction::record(auth()->id(), 'UPDATE_VM', [
    'vm_id'   => $vm->id,
    'changes' => $vm->getChanges(),
]);
return Pdf::loadView('reports.vm-list', compact('vms'))->download('vm-report.pdf');`,
  },
];

const ARCHITECTURE_TABS = [
  {
    id: 'dashboard-charts',
    label: 'Monitoring Dashboard',
    icon: PieChart,
    headline: 'Visual Overview of VM Status & Operating System Distribution',
    points: [
      'VM Status Breakdown: Doughnut chart summarizing active (Aktif) vs. inactive (Tidak Aktif) Virtual Machines registered across institutional servers.',
      'Operating System Distribution: Bar chart breaking down OS deployment counts across Ubuntu, CentOS, Windows, and other Linux distributions.',
      'Clean Operational Sidebar: Provides quick internal navigation across Dashboard, VM Information, Master Referensi, and Transaksi modules.',
    ],
    metric: 'Visual Charts',
    metricLabel: 'Status & OS Summary',
  },
  {
    id: 'vm-crud-filter',
    label: 'VM CRUD, Filter & PDF',
    icon: Server,
    headline: 'Complete VM Inventory Records, Specifications Modal & PDF Reports',
    points: [
      'Full VM Specifications CRUD: Create, read, update, and delete VM entries tracking hostname, IP address, OS, CPU, RAM, disk capacity, function/role, and server location.',
      'Detail Modal & Search Filtering: Dedicated detail modal for full technical specs alongside keyword search and multi-dropdown filtering by Status, Unit Kerja, and Eselon I.',
      'PDF Report Export: Built-in Report PDF button generating structured institutional inventory summaries directly from the current database table.',
    ],
    metric: 'Full CRUD',
    metricLabel: 'Specs Modal · Filter · PDF',
  },
  {
    id: 'reference-audit',
    label: 'Master Ref & Audit Log',
    icon: Database,
    headline: 'Reference Entities & Transaction Change History',
    points: [
      'Master Reference Management: Maintains institutional hierarchy records including User accounts, Eselon I divisions, and working units (Unit Kerja).',
      'Transaction / Activity History: Records data modification transactions across VM and reference tables with granular detail views for each change event.',
      'PostgreSQL Relational Integrity: Links Virtual Machines reliably to their responsible organizational units using Laravel Eloquent ORM and PostgreSQL.',
    ],
    metric: 'PostgreSQL',
    metricLabel: 'Reference & Activity Log',
  },
];

function VmInfraShowcase() {
  return (
    <div className="bg-[#060212]">
      {/* Real App Interface Mockup */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#0b041c] to-[#05020d]">
        <img
          src="/vm-infra-mockup.jpg"
          alt="VM Infrastructure Management Application interface showing Dashboard Overview (Status VM and Sistem Operasi charts) and VM Information table with filtering and Report PDF"
          className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.01]"
          loading="eager"
        />
      </div>

      {/* Two-Screen Caption Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 sm:p-6 border-t border-violet-500/15 bg-[#090318]/90">
        {[
          {
            num: '01',
            title: 'Dashboard Overview',
            desc: 'VM Status doughnut chart (Aktif / Tidak Aktif) & OS distribution chart (Ubuntu, CentOS, Windows, Lainnya)',
          },
          {
            num: '02',
            title: 'VM Information & Filtering',
            desc: 'Total VM counter, Report PDF & Add buttons, multi-filter panel (Status, Unit Kerja, Eselon I) & action table',
          },
        ].map((item) => (
          <div
            key={item.num}
            className="p-3 rounded-xl bg-violet-950/25 border border-violet-500/15"
          >
            <p className="text-[10px] font-semibold text-cyan-300 mb-0.5">
              Internal Screen {item.num}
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

export default function VmInfraDetailPage() {
  const navigate = useNavigate();

  return (
    <ProjectDetailTemplate
      documentTitle="VM Infrastructure Management Application – Niken Ayu Salsabila"
      headerBadgeText="Internal Institutional System"
      headerRightAction={
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-violet-950/60 border border-violet-500/30 text-violet-200 text-xs font-semibold">
          <span>KLH / BPLH RI · Intern</span>
        </span>
      }
      heroPills={[
        'Internship Project',
        'Internal Institutional System (KLH / BPLH RI)',
        '2025',
      ]}
      titleLeading="VM Infrastructure Management"
      titleHighlight="Application"
      heroDescription={
        <>
          Internal Laravel and PostgreSQL CRUD web application built during my
          internship at{' '}
          <strong className="text-white">
            Kementerian Lingkungan Hidup / BPLH RI
          </strong>{' '}
          to record and organize Virtual Machine (VM) inventory specifications,
          organizational unit reference data, visual status charts, PDF reports, and
          change activity logs inside an internal institutional environment.
        </>
      }
      quickMetrics={[
        { label: 'Institution', val: 'KLH / BPLH RI', desc: 'Ministry internship project' },
        { label: 'Deployment Scope', val: 'Internal System', desc: 'Not publicly deployed' },
        { label: 'Core Tech Stack', val: 'Laravel + Postgres', desc: 'Eloquent ORM & PDF export' },
        { label: 'Key Modules', val: 'VM CRUD & Audit', desc: 'Charts · Master Ref · Log' },
      ]}
      heroPrimaryAction={
        <a
          href="#showcase"
          className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white text-sm font-semibold tracking-wide transition-all shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] group"
        >
          <span>Inspect Interface Showcase</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </a>
      }
      showcaseWindowTitle="vm-infrastructure-klh · Dashboard & VM Inventory Preview"
      showcaseWindowStatus="Internal Institutional App"
      showcaseContent={<VmInfraShowcase />}
      techStack={TECH}
      metadataCards={[
        {
          icon: User,
          label: 'My Engineering Role',
          value: 'Web Developer (Intern)',
          desc: 'Laravel Backend, PostgreSQL & CRUD UI',
        },
        {
          icon: Layers,
          label: 'Project Scope & Status',
          value: 'Internal Internship App',
          desc: 'Institutional System (Not Public)',
        },
        {
          icon: Calendar,
          label: 'Project Period',
          value: '2025',
          desc: 'Ministry of Environment / BPLH RI',
        },
      ]}
      scopeParagraph={
        <>
          As a <strong className="text-violet-300">Web Developer Intern</strong> at
          Kementerian Lingkungan Hidup / BPLH RI, I built internal CRUD and reporting
          modules using Laravel and PostgreSQL—allowing administrators to manage Virtual
          Machine technical specifications (hostname, IP, OS, CPU, RAM, disk, role,
          server location), maintain Eselon I and Unit Kerja reference records, inspect
          status/OS charts, export PDF summaries, and trace data changes through an
          activity transaction log.
        </>
      }
      pipelineEyebrow="Interactive Flow"
      pipelineHeading="VM Inventory, Filtering & Audit Workflow"
      pipelineSteps={PIPELINE_STEPS}
      pipelineSnippetFilename="VmInventoryController.php"
      tabsEyebrow="Technical Specs"
      tabsHeading="Key Features & Technical Implementation"
      architectureTabs={ARCHITECTURE_TABS}
      tabsSubtitle="Internal institutional modules built with Laravel and PostgreSQL."
      ctaBadge="Internship Case Study"
      ctaHeading="Explore More Engineering Work"
      ctaDescription="Discover other production systems, Capstone web platforms, mobile prototypes, and embedded hardware projects."
      ctaPrimaryButton={
        <button
          type="button"
          onClick={() => navigate('/projects/smart-water-meter')}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white text-sm font-semibold transition-all shadow-[0_0_25px_rgba(139,92,246,0.5)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)]"
        >
          <span>View Smart Water Meter</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      }
      footerProjectTitle="VM Infrastructure Management Application"
    />
  );
}
