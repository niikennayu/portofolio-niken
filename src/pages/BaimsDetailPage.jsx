import { useNavigate } from 'react-router-dom';
import {
  ClipboardCheck,
  Shield,
  BarChart3,
  BellRing,
  FileSpreadsheet,
  History,
  User,
  Layers,
  Calendar,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import ProjectDetailTemplate from '../components/ProjectDetailTemplate';

const TECH = [
  {
    name: 'Laravel',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
  },
  {
    name: 'Blade',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
  },
  {
    name: 'Tailwind CSS',
    url: 'https://cdn.simpleicons.org/tailwindcss/06B6D4',
  },
  {
    name: 'MySQL',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
  },
  {
    name: 'Eloquent ORM',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
  },
  {
    name: 'Chart.js',
    url: 'https://cdn.simpleicons.org/chartdotjs/FF6384',
  },
];

const PIPELINE_STEPS = [
  {
    id: 'rbac-auth',
    step: '01',
    title: 'RBAC & Audit Entry',
    subtitle: 'Role-Scoped Access',
    icon: Shield,
    color: '#06b6d4',
    detail:
      'Separates UI navigation and permissions between Administrator (Kepala Gudang) with full inventory oversight and User (Staf Gudang) with focused daily operational views, while logging login/logout actions to audit_log.',
    snippet: `// 01 Role-Based Middleware & Session Audit Logging
if (Auth::attempt($credentials)) {
    AuditLog::record(auth()->id(), 'LOGIN', 'User session started');
    return auth()->user()->role === 'admin'
        ? redirect()->route('admin.dashboard')
        : redirect()->route('staff.transactions');
}`,
  },
  {
    id: 'stock-automation',
    step: '02',
    title: 'Stock Automation',
    subtitle: 'Incoming & Outgoing',
    icon: ClipboardCheck,
    color: '#a855f7',
    detail:
      'Automates incoming and outgoing stock transactions inside MySQL database transactions so product balances update immediately without error-prone manual spreadsheet calculations.',
    snippet: `// 02 Atomic Incoming/Outgoing Stock Transaction
DB::transaction(function () use ($product, $type, $qty) {
    $delta = $type === 'incoming' ? $qty : -$qty;
    $product->increment('stock', $delta);
    StockTransaction::create([...]);
    AuditLog::record(auth()->id(), strtoupper($type), $product->name);
});`,
  },
  {
    id: 'low-stock-alert',
    step: '03',
    title: 'Low-Stock Scan',
    subtitle: 'Safety Thresholds',
    icon: BellRing,
    color: '#8b5cf6',
    detail:
      'Automatically scans inventory quantities against predefined minimum safety stock thresholds to surface early warning indicators before essential healthcare supplies are depleted.',
    snippet: `// 03 Automated Safety-Stock Threshold Evaluation
$lowStockItems = Product::whereColumn('stock', '<=', 'safety_stock')
    ->orderBy('stock', 'asc')
    ->get();
// Triggers warning badge & dashboard notification panel`,
  },
  {
    id: 'dashboard-charts',
    step: '04',
    title: 'Chart.js Dashboard',
    subtitle: 'Live Visual Metrics',
    icon: BarChart3,
    color: '#10b981',
    detail:
      'Presents total inventory counts, daily incoming/outgoing activity, low-stock warnings, and equipment category distribution charts rendered via Chart.js inside Laravel Blade views.',
    snippet: `// 04 Chart.js Category Distribution Dataset
new Chart(ctx, {
  type: 'doughnut',
  data: {
    labels: categories.map(c => c.name),
    datasets: [{ data: categories.map(c => c.total_stock) }]
  }
});`,
  },
  {
    id: 'reports-audit',
    step: '05',
    title: 'Reports & Audit Log',
    subtitle: 'PDF / Excel + Trail',
    icon: FileSpreadsheet,
    color: '#f59e0b',
    detail:
      'Exports stock recaps and transaction histories to PDF and Excel from the Reports Center, while preserving product create/update/delete traces inside the MySQL audit_log table.',
    snippet: `// 05 Reports Export & Database Audit Recording
public function exportInventory(Request $request)
{
    return $request->format === 'pdf'
        ? Pdf::loadView('reports.inventory', compact('products'))->download('baims-stock.pdf')
        : Excel::download(new InventoryExport, 'baims-stock.xlsx');
}`,
  },
];

const ARCHITECTURE_TABS = [
  {
    id: 'stock-rbac',
    label: 'Stock Automation & RBAC',
    icon: ClipboardCheck,
    headline: 'Replacing Handwritten & Excel Logs with Controlled Workflows',
    points: [
      'Incoming & Outgoing Stock Automation: Recording goods entry or dispatch automatically updates MySQL stock counts, reducing manual reconciliation errors.',
      'Role-Based Access Control (RBAC): Separates full administrative management for Administrator (Kepala Gudang) from streamlined daily input screens for User (Staf Gudang).',
      'TOGAF-Aligned Architecture: Structured around simplified TOGAF business and data architecture mapping tailored to PT Babad Primasentosa’s distribution flow.',
    ],
    metric: '2 Roles',
    metricLabel: 'Kepala Gudang · Staf Gudang',
  },
  {
    id: 'dashboard-alerts',
    label: 'Dashboard & Alerts',
    icon: BarChart3,
    headline: 'Chart.js Inventory Analytics & Automated Low-Stock Warnings',
    points: [
      'Interactive Monitoring Dashboard: Displays total inventory units, daily incoming/outgoing totals, low-stock flags, and Chart.js category bar and distribution charts.',
      'Automated Low-Stock Notification: Scans inventory levels against safety-stock minimums to surface early depletion alerts in real time within the dashboard.',
      'Unified Visibility: Helps warehouse staff, marketing teams, and management inspect equipment availability transparently in one interface.',
    ],
    metric: 'Chart.js',
    metricLabel: 'Category & Stock Analytics',
  },
  {
    id: 'reports-audit',
    label: 'Reports & Audit Log',
    icon: History,
    headline: 'Managerial PDF / Excel Exports & Complete Activity Accountability',
    points: [
      'Reports Center (PDF & Excel): Exports consolidated inventory balances and incoming/outgoing transaction histories into PDF and Excel formats.',
      'Database Audit Log: Captures authentication events (login/logout) and product CRUD mutations (create, update, delete) inside the MySQL audit_log table.',
      'Accountability & Traceability: Enables supervisors to audit who adjusted inventory quantities and when changes occurred.',
    ],
    metric: 'PDF / XLSX',
    metricLabel: 'Exports + audit_log Table',
  },
  {
    id: 'testing-status',
    label: 'Validation & Status',
    icon: CheckCircle2,
    headline: 'Capstone Validation & Phased Implementation Roadmap',
    points: [
      'Black Box Testing: Verified functional behavior across login RBAC rules, incoming/outgoing stock arithmetic, low-stock alerts, audit logging, and export downloads.',
      'Usability Testing with Partner: Conducted direct hands-on usability testing sessions with PT Babad Primasentosa staff to validate workflow clarity.',
      'Current Implementation Status: Runs as a functional prototype in a local environment and is currently in phased deployment planning discussions with the company.',
    ],
    metric: 'Validated',
    metricLabel: 'Black Box & Usability Tested',
  },
];

function BaimsShowcase() {
  return (
    <div className="bg-[#060212]">
      {/* Primary 3-Browser Mockup Visual */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#0b041c] to-[#05020d]">
        <img
          src="/baims-mockup.jpg"
          alt="BAIMS web application prototype 3-browser showcase featuring Landing Portal, Dashboard Overview with Chart.js analytics, and Inventory Management table"
          className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.01]"
          loading="eager"
        />
      </div>

      {/* Screen Guide Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 sm:p-6 border-t border-violet-500/15 bg-[#090318]/90">
        {[
          {
            num: '01',
            title: 'Landing & System Entry',
            desc: 'Overview of stock tracking, alerts, reports & categories',
          },
          {
            num: '02',
            title: 'Dashboard Overview',
            desc: 'Total stock, daily in/out counters, low-stock alerts & Chart.js',
          },
          {
            num: '03',
            title: 'Inventory Management',
            desc: 'Product SKU registry, expiry dates, stock levels & CRUD actions',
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

export default function BaimsDetailPage() {
  const navigate = useNavigate();

  return (
    <ProjectDetailTemplate
      documentTitle="Babad Inventory Management System (BAIMS) – Niken Ayu Salsabila"
      headerBadgeText="Capstone Design Prototype"
      headerRightAction={
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-violet-950/60 border border-violet-500/30 text-violet-200 text-xs font-semibold">
          <span>Local Prototype · Laravel</span>
        </span>
      }
      heroPills={[
        'Capstone Design Project',
        'Healthcare Equipment Inventory Prototype',
        '2025–2026',
      ]}
      titleLeading="Babad Inventory Management System"
      titleHighlight="(BAIMS)"
      heroDescription={
        <>
          Functional web prototype developed for{' '}
          <strong className="text-white">PT Babad Primasentosa</strong> (healthcare
          equipment distributor) to digitally replace handwritten and Excel-based stock
          records. Designed using simplified TOGAF business and data architecture
          mapping with Laravel, Blade, Tailwind CSS, MySQL, Eloquent ORM, and Chart.js—tested
          through Black Box and Usability Testing in a local environment pending phased
          company implementation.
        </>
      }
      quickMetrics={[
        { label: 'Deployment Stage', val: 'Local Prototype', desc: 'Pending company rollout' },
        { label: 'Industry Partner', val: 'PT Babad Primasentosa', desc: 'Healthcare distributor' },
        { label: 'Core Stack', val: 'Laravel + MySQL', desc: 'Blade · Tailwind · Chart.js' },
        { label: 'QA Validation', val: 'Tested w/ Partner', desc: 'Black Box & Usability QA' },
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
      showcaseWindowTitle="baims-capstone · 3-Screen Functional Web Prototype"
      showcaseWindowStatus="Local Prototype"
      showcaseContent={<BaimsShowcase />}
      techStack={TECH}
      metadataCards={[
        {
          icon: User,
          label: 'My Engineering Role',
          value: 'Full-Stack Developer & System Analyst',
          desc: 'TOGAF Mapping, DB Schema, Laravel & UI',
        },
        {
          icon: Layers,
          label: 'Project Scope & Status',
          value: 'Capstone Design Prototype',
          desc: 'Local Environment · Pending Implementation',
        },
        {
          icon: Calendar,
          label: 'Project Period',
          value: '2025–2026',
          desc: 'Design, Build & Partner QA Testing',
        },
      ]}
      scopeParagraph={
        <>
          As <strong className="text-violet-300">Full-Stack Developer & System Analyst</strong>{' '}
          for this Capstone Design Project with PT Babad Primasentosa, I mapped the
          company’s business and data architecture using a simplified TOGAF approach and
          built the functional Laravel web prototype locally—implementing automated
          incoming/outgoing stock updates, Administrator/User RBAC, Chart.js inventory
          visualizations, low-stock threshold alerts, PDF/Excel exports, and a MySQL{' '}
          <code className="text-cyan-300 font-mono text-xs">audit_log</code> activity
          trail, followed by Black Box and partner Usability Testing.
        </>
      }
      pipelineEyebrow="Interactive Flow"
      pipelineHeading="Inventory Automation & Audit Workflow"
      pipelineSteps={PIPELINE_STEPS}
      pipelineSnippetFilename="StockTransactionController.php"
      tabsEyebrow="Technical Specs"
      tabsHeading="Key Features & Partner Validation"
      architectureTabs={ARCHITECTURE_TABS}
      tabsSubtitle="Core modules and validation status of the BAIMS Capstone prototype."
      ctaBadge="Capstone Prototype"
      ctaHeading="Explore More Engineering Work"
      ctaDescription="Discover other production backends, academic mobile prototypes, and embedded vision systems in this portfolio."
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
      footerProjectTitle="Babad Inventory Management System (BAIMS)"
    />
  );
}
