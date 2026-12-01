import { useNavigate } from 'react-router-dom';
import {
  Car,
  ClipboardList,
  CheckSquare,
  FileDown,
  Database,
  ShieldCheck,
  User,
  Layers,
  Calendar,
  ArrowRight,
  Search,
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
  { name: 'DomPDF', url: null },
];

const PIPELINE_STEPS = [
  {
    id: 'auth-catalog',
    step: '01',
    title: 'Auth & Catalog Query',
    subtitle: 'Laravel Session + MySQL',
    icon: ShieldCheck,
    color: '#06b6d4',
    detail:
      'Authenticated users browse available fleet options queried from the relational MySQL katalogs table via Eloquent ORM before opening the booking form.',
    snippet: `// 01 Fetch Vehicle Categories & Models via Eloquent ORM
$katalogs = Katalog::select('id', 'jenis_kendaraan', 'nama_kendaraan', 'harga_sewa')
    ->orderBy('jenis_kendaraan')
    ->get();
return view('user.form-pemesanan', compact('katalogs'));`,
  },
  {
    id: 'booking-create',
    step: '02',
    title: 'Dynamic Booking Form',
    subtitle: 'Create Order + Validation',
    icon: Car,
    color: '#a855f7',
    detail:
      'Validates customer details (name, email, phone number) and links dynamic vehicle category/model dropdowns to daily catalog rates before inserting a Pending order.',
    snippet: `// 02 Store Validated Vehicle Booking Order
$validated = $request->validate([
    'nama'       => 'required|string|max:100',
    'email'      => 'required|email',
    'no_hp'      => 'required|string|max:20',
    'katalog_id' => 'required|exists:katalogs,id',
]);
Pesanan::create([...$validated, 'user_id' => auth()->id(), 'status' => 'Pending']);`,
  },
  {
    id: 'customer-history',
    step: '03',
    title: 'Customer Order History',
    subtitle: 'Track Booking Status',
    icon: ClipboardList,
    color: '#8b5cf6',
    detail:
      'Provides logged-in customers a dedicated history and detail view to inspect submitted rental details and track status updates (Pending, Approved, Rejected).',
    snippet: `// 03 Retrieve Logged-In Customer Orders
$orders = Pesanan::with('katalog')
    ->where('user_id', auth()->id())
    ->latest()
    ->get();
return view('user.riwayat-pesanan', compact('orders'));`,
  },
  {
    id: 'admin-crud',
    step: '04',
    title: 'Admin Order Management',
    subtitle: 'CRUD, Search & Filter',
    icon: Search,
    color: '#10b981',
    detail:
      'Admin dashboard calculates total/status summary counters and supports keyword search, status filtering, inspecting details, updating order statuses (Edit), and deleting records.',
    snippet: `// 04 Admin Search & Status Filter Query
$pesanan = Pesanan::with('katalog')
    ->when($request->search, fn ($q, $s) => $q->where('nama', 'like', "%{$s}%"))
    ->when($request->status, fn ($q, $st) => $q->where('status', $st))
    ->latest()
    ->paginate(10);`,
  },
  {
    id: 'dompdf-export',
    step: '05',
    title: 'DomPDF Report Export',
    subtitle: 'Bulk List & Receipt PDF',
    icon: FileDown,
    color: '#f59e0b',
    detail:
      'Uses DomPDF inside Laravel Blade templates to export either the complete filtered order summary table or an individual order receipt document ready for printing.',
    snippet: `// 05 Export Single Order Receipt or Full List with DomPDF
public function exportSinglePdf(Pesanan $pesanan)
{
    $pdf = Pdf::loadView('pdf.detail-pesanan', compact('pesanan'));
    return $pdf->download("wheelzy-order-{$pesanan->id}.pdf");
}`,
  },
];

const ARCHITECTURE_TABS = [
  {
    id: 'booking-form',
    label: 'Booking & Customer History',
    icon: Car,
    headline: 'Dynamic Vehicle Booking Form & Order Status Tracking',
    points: [
      'Dynamic Booking Form (Create): Captures customer identity (name, email, phone) with Laravel validation rules and dynamically updates vehicle choices and daily rates from the MySQL catalog.',
      'Customer Order History & Detail View: Allows authenticated users to inspect past bookings and monitor approval states across Pending, Approved, and Rejected stages.',
      'Responsive Blade UI: Styled cleanly with Tailwind CSS utility classes for straightforward navigation across desktop and mobile viewports during local testing.',
    ],
    metric: '3 States',
    metricLabel: 'Pending · Approved · Rejected',
  },
  {
    id: 'admin-crud',
    label: 'Admin CRUD & Filtering',
    icon: CheckSquare,
    headline: 'Order Management Dashboard with Search & Status Summary Cards',
    points: [
      'Status Summary Cards: Displays real-time local MySQL totals across Total Orders, Pending, Approved, and Rejected bookings on the admin dashboard.',
      'Search & Status Filtering: Enables admins to locate specific customer bookings by keyword or filter quickly by approval state.',
      'Complete CRUD Actions: Supports viewing booking details, editing/updating order approval status, and deleting obsolete booking entries.',
    ],
    metric: 'Full CRUD',
    metricLabel: 'Search · Filter · Edit · Delete',
  },
  {
    id: 'dompdf-reporting',
    label: 'DomPDF Reporting',
    icon: FileDown,
    headline: 'Print-Ready Bulk Reports & Individual Transaction Receipts',
    points: [
      'Bulk Order Export: Clicking EXPORT PDF generates a consolidated PDF report covering submitted vehicle rental orders via DomPDF.',
      'Single Order Receipt Export: Each booking row provides a direct PDF download action outputting a formatted transaction slip for that individual order.',
      'Blade-to-PDF Rendering: Reuses server-side Laravel Blade views so document typography and tables stay consistent in print.',
    ],
    metric: 'DomPDF',
    metricLabel: 'Bulk & Single Order PDFs',
  },
  {
    id: 'db-auth',
    label: 'Database & Auth',
    icon: Database,
    headline: 'Local MySQL Schema, Eloquent Relations & Laravel Auth',
    points: [
      'Relational Data Model: Connects pesanan (orders) and katalogs (vehicle catalog) tables in MySQL using Eloquent ORM relationships.',
      'Role-Scoped Authentication: Uses built-in Laravel authentication (Login / Register) separating customer booking history from admin order controls.',
      'Local Course Environment: Built and executed locally at 127.0.0.1:8000 as an academic prototype for Website Application Development (not deployed publicly).',
    ],
    metric: '127.0.0.1:8000',
    metricLabel: 'Local Academic Prototype',
  },
];

function WheelzyShowcase() {
  return (
    <div className="bg-[#060212]">
      {/* Primary 3-Screen Browser Mockup */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#0b041c] to-[#05020d]">
        <img
          src="/wheelzy-mockup.jpg"
          alt="Wheelzy web application prototype 3-browser showcase showing Landing Page, Vehicle Booking Form, and Admin Kelola Pemesanan dashboard"
          className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.01]"
          loading="eager"
        />
      </div>

      {/* Screen Guide Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 sm:p-6 border-t border-violet-500/15 bg-[#090318]/90">
        {[
          {
            num: '01',
            title: 'Wheelzy Landing Page',
            desc: 'Hero showcase with Login & Registration navigation',
          },
          {
            num: '02',
            title: 'Form Penyewaan Kendaraan',
            desc: 'Validated customer inputs & dynamic catalog vehicle selection',
          },
          {
            num: '03',
            title: 'Admin Kelola Pemesanan',
            desc: 'Status metrics, search/filter controls, CRUD & PDF exports',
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

export default function WheelzyDetailPage() {
  const navigate = useNavigate();

  return (
    <ProjectDetailTemplate
      documentTitle="Wheelzy — Vehicle Rental Web Application – Niken Ayu Salsabila"
      headerBadgeText="Academic Course Project"
      headerRightAction={
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-violet-950/60 border border-violet-500/30 text-violet-200 text-xs font-semibold">
          <span>Local Dev · Laravel</span>
        </span>
      }
      heroPills={[
        'Academic Course Project',
        'Web-Based Vehicle Booking & Order Management',
        '2024–2025',
      ]}
      titleLeading="Wheelzy — Vehicle Rental"
      titleHighlight="Web Application"
      heroDescription={
        <>
          Web-based vehicle rental prototype developed for the{' '}
          <strong className="text-white">Website Application Development</strong> academic
          course and executed in a local development environment (<code className="text-cyan-300 font-mono text-sm">127.0.0.1:8000</code>,
          not publicly deployed). Simplifies online customer booking workflows while
          equipping administrators with order status management and DomPDF receipt
          exports.
        </>
      }
      quickMetrics={[
        { label: 'Environment', val: 'Local Dev Server', desc: '127.0.0.1:8000 (Not deployed)' },
        { label: 'My Focus Module', val: 'Order & Reporting', desc: 'Booking CRUD & PDF receipts' },
        { label: 'Core Stack', val: 'Laravel + MySQL', desc: 'Blade · Tailwind · Eloquent' },
        { label: 'Document Export', val: 'DomPDF Engine', desc: 'Bulk list & single receipt' },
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
      showcaseWindowTitle="wheelzy-prototype · 3-Screen Local Web Showcase"
      showcaseWindowStatus="Local Dev Prototype"
      showcaseContent={<WheelzyShowcase />}
      techStack={TECH}
      metadataCards={[
        {
          icon: User,
          label: 'My Engineering Role',
          value: 'Full-Stack Developer',
          desc: 'Order & Reporting Module (Laravel + DomPDF)',
        },
        {
          icon: Layers,
          label: 'Project Scope & Status',
          value: 'Academic Course Project',
          desc: 'Local Development Environment · Not Deployed',
        },
        {
          icon: Calendar,
          label: 'Project Period',
          value: '2024–2025',
          desc: 'Website Application Development Course',
        },
      ]}
      scopeParagraph={
        <>
          As <strong className="text-violet-300">Full-Stack Developer (Order & Reporting Module)</strong>{' '}
          for this Website Application Development course project, I implemented the
          database-linked vehicle booking workflow, customer order history views, admin
          CRUD and filtering dashboard, and print-ready PDF receipt/report generation with
          DomPDF on top of Laravel, Blade, Tailwind CSS, MySQL, and Eloquent ORM in a
          local development environment.
        </>
      }
      pipelineEyebrow="Interactive Flow"
      pipelineHeading="Vehicle Booking & PDF Reporting Workflow"
      pipelineSteps={PIPELINE_STEPS}
      pipelineSnippetFilename="PesananController.php"
      tabsEyebrow="Technical Specs"
      tabsHeading="Key Features & Technical Implementation"
      architectureTabs={ARCHITECTURE_TABS}
      tabsSubtitle="Implemented booking, order management, authentication, and DomPDF reporting modules."
      ctaBadge="Academic Course Project"
      ctaHeading="Explore More Engineering Work"
      ctaDescription="Discover other production backends, Capstone web systems, academic mobile prototypes, and embedded projects."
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
      footerProjectTitle="Wheelzy — Vehicle Rental Web Application"
    />
  );
}
