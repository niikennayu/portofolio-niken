import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Terminal,
  Copy,
  Check,
} from 'lucide-react';
import CosmicBackground from './CosmicBackground';

// ─── Shared Tech Badge ───────────────────────────────────────────────────────
export function DetailTechBadge({ name, iconUrl }) {
  return (
    <motion.span
      whileHover={{ y: -2, scale: 1.03 }}
      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#0c0418]/80 border border-violet-500/20 hover:border-cyan-400/50 hover:bg-violet-950/40 text-xs font-medium text-slate-200 hover:text-white transition-all shadow-sm"
    >
      {iconUrl && (
        <img
          src={iconUrl}
          alt={name}
          className="w-4 h-4 object-contain flex-shrink-0"
          loading="lazy"
          draggable={false}
        />
      )}
      {name}
    </motion.span>
  );
}

/**
 * Shared Project Detail Page Template matching the exact layout, typography,
 * component hierarchy, and cosmic glassmorphism styling of WaterMeterDetailPage.
 */
export default function ProjectDetailTemplate({
  documentTitle,
  headerBadgeText,
  headerRightAction,
  heroPills = [],
  titleLeading,
  titleHighlight,
  heroDescription,
  quickMetrics = [],
  heroPrimaryAction,
  showcaseWindowTitle,
  showcaseWindowStatus,
  showcaseContent,
  techStack = [],
  metadataCards = [],
  scopeParagraph,
  pipelineEyebrow = 'Interactive Flow',
  pipelineHeading = 'System Architecture & Workflow',
  pipelineSteps = [],
  pipelineSnippetFilename = 'system_flow.ts',
  tabsEyebrow = 'Technical Specs',
  tabsHeading = 'Key Features & Implementation',
  architectureTabs = [],
  tabsSubtitle = 'Engineering decisions and implemented module responsibilities.',
  ctaBadge = 'Project Case Study',
  ctaHeading,
  ctaDescription,
  ctaPrimaryButton,
  footerProjectTitle,
}) {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [activeTab, setActiveTab] = useState(architectureTabs[0]?.id || '');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = documentTitle;
    return () => {
      document.title = 'Niken Ayu Salsabila · Full-Stack Developer';
    };
  }, [documentTitle]);

  const currentStep = pipelineSteps[activeStep];
  const selectedTab =
    architectureTabs.find((t) => t.id === activeTab) || architectureTabs[0];

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative min-h-screen bg-[#05020a] text-slate-100 overflow-x-hidden selection:bg-violet-600/40 selection:text-violet-200 font-sans">
      <CosmicBackground />

      <div className="relative z-10">
        {/* ── Top Floating Navigation Bar ── */}
        <header className="sticky top-0 z-50 border-b border-violet-500/10 bg-[#05020a]/80 backdrop-blur-xl">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate('/#projects')}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-violet-300 hover:text-white transition-all group"
            >
              <div className="w-8 h-8 rounded-lg bg-violet-950/40 border border-violet-500/20 group-hover:border-violet-400/50 flex items-center justify-center transition-colors">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              </div>
              <span>Back to Projects</span>
            </button>

            <div className="flex items-center gap-3">
              {headerBadgeText && (
                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border border-cyan-500/30 text-cyan-300 bg-cyan-500/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  {headerBadgeText}
                </span>
              )}

              {headerRightAction}
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
          {/* ── Hero Section ── */}
          <div className="relative mb-16">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {heroPills.map((pill, idx) => (
                <span
                  key={idx}
                  className={
                    idx === 0
                      ? 'px-3 py-1 rounded-full text-xs font-medium border border-cyan-400/30 text-cyan-300 bg-cyan-400/10'
                      : 'px-3 py-1 rounded-full text-xs font-medium border border-violet-500/25 text-violet-300 bg-violet-950/40'
                  }
                >
                  {pill}
                </span>
              ))}
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] mb-4"
            >
              {titleLeading}{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-violet-300 to-purple-400 bg-clip-text text-transparent">
                {titleHighlight}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-3xl mb-8"
            >
              {heroDescription}
            </motion.p>

            {/* Quick Metrics Bar */}
            {quickMetrics.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 p-4 rounded-2xl bg-[#090318]/80 border border-violet-500/20 backdrop-blur-xl mb-8">
                {quickMetrics.map((m, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-violet-950/25 border border-violet-500/10"
                  >
                    <p className="text-[11px] text-slate-400 font-medium">{m.label}</p>
                    <p className="text-sm sm:text-base font-bold text-white mt-0.5">{m.val}</p>
                    <p className="text-[10px] text-cyan-300/80 mt-0.5">{m.desc}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              {heroPrimaryAction || (
                <a
                  href="#showcase"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white text-sm font-semibold tracking-wide transition-all shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] group"
                >
                  <span>Inspect Showcase</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
              )}

              <a
                href="#pipeline"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-violet-500/25 hover:border-violet-400/50 bg-[#0c0418]/60 text-slate-300 hover:text-white text-sm font-medium transition-colors"
              >
                <span>Explore Architecture</span>
                <ArrowRight className="w-4 h-4 text-violet-400" />
              </a>
            </div>
          </div>

          {/* ── Showcase Window Frame ── */}
          <div id="showcase" className="relative mb-20 group scroll-mt-24">
            <div className="absolute -inset-1 bg-gradient-to-r from-violet-600/30 via-cyan-500/20 to-purple-600/30 rounded-3xl blur-xl opacity-60 group-hover:opacity-100 transition duration-700 pointer-events-none" />

            <div className="relative rounded-2xl overflow-hidden border border-violet-500/30 bg-[#0c0418] shadow-[0_25px_70px_rgba(0,0,0,0.7)]">
              {/* Chrome header */}
              <div className="bg-[#0e0722] px-4 py-3 border-b border-violet-500/15 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <div className="hidden sm:flex items-center gap-2 ml-4 px-3 py-1 rounded-lg bg-black/40 border border-white/5 text-xs text-slate-300">
                    <span>{showcaseWindowTitle}</span>
                  </div>
                </div>

                {showcaseWindowStatus && (
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      {showcaseWindowStatus}
                    </span>
                  </div>
                )}
              </div>

              {/* Showcase Body */}
              <div className="relative overflow-hidden bg-[#060212]">
                {showcaseContent}
              </div>
            </div>
          </div>

          {/* ── Context & Engineering Scope Card ── */}
          <div className="mb-20 p-6 sm:p-8 rounded-3xl bg-[#090318]/70 border border-violet-500/20 backdrop-blur-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-violet-500/10">
              <div>
                <p className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-1">
                  Project Metadata
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Engineering Context & Scope
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {techStack.map((t) => (
                  <DetailTechBadge key={t.name} name={t.name} iconUrl={t.url} />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {metadataCards.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-violet-950/20 border border-violet-500/15"
                  >
                    <div className="w-9 h-9 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-cyan-300 mb-3">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <p className="text-[11px] text-slate-400 font-medium mb-1">
                      {item.label}
                    </p>
                    <p className="text-base font-bold text-white mb-0.5">{item.value}</p>
                    <p className="text-xs text-violet-300/70">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            <p className="text-sm text-slate-300/85 leading-relaxed">{scopeParagraph}</p>
          </div>

          {/* ── Interactive Architecture Pipeline ── */}
          {pipelineSteps.length > 0 && currentStep && (
            <div id="pipeline" className="mb-20 scroll-mt-24">
              <div className="mb-8">
                <p className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-1.5">
                  {pipelineEyebrow}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {pipelineHeading}
                </h2>
              </div>

              {/* Step Selector Pills */}
              <div
                className={`grid grid-cols-2 ${
                  pipelineSteps.length === 5
                    ? 'sm:grid-cols-5'
                    : 'sm:grid-cols-3 lg:grid-cols-6'
                } gap-2.5 mb-6`}
              >
                {pipelineSteps.map((s, idx) => {
                  const IconC = s.icon;
                  const isSelected = activeStep === idx;
                  return (
                    <button
                      type="button"
                      key={s.id}
                      onClick={() => setActiveStep(idx)}
                      className={`text-left p-3.5 rounded-2xl border transition-all duration-300 ${
                        isSelected
                          ? 'bg-violet-950/60 border-cyan-400/50 shadow-[0_0_20px_rgba(6,182,212,0.25)]'
                          : 'bg-[#090318]/50 border-violet-500/15 hover:border-violet-400/40 hover:bg-violet-950/20'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className={`text-[10px] font-bold ${
                            isSelected ? 'text-cyan-300' : 'text-slate-500'
                          }`}
                        >
                          {s.step}
                        </span>
                        <IconC
                          className="w-4 h-4"
                          style={{ color: isSelected ? s.color : '#64748b' }}
                        />
                      </div>
                      <p className="text-xs font-bold text-white truncate">{s.title}</p>
                      <p className="text-[10px] text-slate-400 truncate mt-0.5">
                        {s.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Pipeline Stage Inspector Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-3xl border border-violet-500/25 bg-[#090318]/90 backdrop-blur-xl overflow-hidden p-6 sm:p-8"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-6 space-y-4">
                      <div
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold"
                        style={{
                          background: `${currentStep.color}15`,
                          color: currentStep.color,
                          border: `1px solid ${currentStep.color}35`,
                        }}
                      >
                        <span>Stage {currentStep.step}</span>
                        <span>•</span>
                        <span>{currentStep.subtitle}</span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {currentStep.title}
                      </h3>

                      <p className="text-sm text-slate-300/90 leading-relaxed">
                        {currentStep.detail}
                      </p>

                      <div className="flex items-center gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveStep((prev) => (prev + 1) % pipelineSteps.length)
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
                        >
                          <span>
                            Next Step:{' '}
                            {pipelineSteps[(activeStep + 1) % pipelineSteps.length].title}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Terminal Snippet */}
                    <div className="lg:col-span-6">
                      <div className="rounded-2xl border border-violet-500/20 bg-slate-950/80 overflow-hidden shadow-2xl">
                        <div className="px-4 py-2.5 bg-slate-900/80 border-b border-white/5 flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                            <span className="text-xs text-slate-400 font-mono">
                              {pipelineSnippetFilename}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopy(currentStep.snippet)}
                            className="text-xs text-slate-400 hover:text-white transition-colors flex items-center gap-1"
                          >
                            {copied ? (
                              <Check className="w-3 h-3 text-emerald-400" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                            <span className="text-[11px]">{copied ? 'Copied' : 'Copy'}</span>
                          </button>
                        </div>
                        <pre className="p-4 text-xs font-mono text-cyan-200/90 overflow-x-auto leading-relaxed">
                          <code>{currentStep.snippet}</code>
                        </pre>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          )}

          {/* ── Architecture Deep-Dive Tabs ── */}
          {architectureTabs.length > 0 && selectedTab && (
            <div className="mb-20">
              <div className="mb-8">
                <p className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-1.5">
                  {tabsEyebrow}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {tabsHeading}
                </h2>
              </div>

              {/* Tab navigation */}
              <div className="flex flex-wrap gap-2 mb-6 pb-2 border-b border-violet-500/15">
                {architectureTabs.map((tab) => {
                  const TabIcon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      type="button"
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                        isActive
                          ? 'bg-violet-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.35)]'
                          : 'bg-violet-950/20 text-slate-400 hover:text-slate-200 hover:bg-violet-950/40 border border-violet-500/10'
                      }`}
                    >
                      <TabIcon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab Content Box */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedTab.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.25 }}
                  className="p-6 sm:p-8 rounded-3xl bg-[#090318]/70 border border-violet-500/20 backdrop-blur-xl"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-6">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                        {selectedTab.headline}
                      </h3>
                      <p className="text-xs text-slate-400">{tabsSubtitle}</p>
                    </div>

                    <div className="flex-shrink-0 px-4 py-3 rounded-2xl bg-cyan-950/30 border border-cyan-500/25 text-right">
                      <p className="text-xs text-cyan-300 font-medium">
                        {selectedTab.metricLabel}
                      </p>
                      <p className="text-xl sm:text-2xl font-extrabold text-white mt-0.5">
                        {selectedTab.metric}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {selectedTab.points.map((pt, pIdx) => (
                      <div
                        key={pIdx}
                        className="flex items-start gap-3 p-3.5 rounded-xl bg-violet-950/25 border border-violet-500/10"
                      >
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                        <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed">
                          {pt}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          )}

          {/* ── High-Impact Bottom CTA Banner ── */}
          <div className="relative rounded-3xl overflow-hidden border border-violet-500/30 bg-gradient-to-br from-violet-950/50 via-[#080214] to-cyan-950/30 p-8 sm:p-12 text-center shadow-2xl mb-16">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-xl mx-auto space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-400/30">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                {ctaBadge}
              </span>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                {ctaHeading}
              </h2>

              <p className="text-sm text-slate-300/85 leading-relaxed">
                {ctaDescription}
              </p>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                {ctaPrimaryButton}

                <button
                  type="button"
                  onClick={() => navigate('/#projects')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-violet-500/30 hover:border-violet-400/50 bg-[#0c0418]/70 text-slate-300 hover:text-white text-sm font-medium transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Projects</span>
                </button>
              </div>
            </div>
          </div>
        </main>

        {/* ── Footer ── */}
        <footer className="border-t border-violet-500/10 py-8 text-center text-xs text-slate-400">
          <p className="font-medium text-slate-300 mb-1">
            Niken Ayu Salsabila · Full-Stack Developer
          </p>
          <p className="text-[11px] text-slate-500">
            {footerProjectTitle} · Case Study
          </p>
        </footer>
      </div>
    </div>
  );
}
