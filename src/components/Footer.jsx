import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-violet-500/15 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-400">
        {/* Brand & Copyright */}
        <div className="flex items-center gap-2">
          <span className="font-bold text-white tracking-tight">Niken Ayu</span>
          <span className="text-violet-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]">.</span>
          <span className="text-slate-500">|</span>
          <span>© {new Date().getFullYear()} All rights reserved.</span>
        </div>

        {/* Center Tagline */}
        <div className="text-xs text-slate-400 font-medium text-center">
          <span>Built with Next.js, React, Tailwind CSS &amp; Modern Web Stack</span>
        </div>

        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/25 bg-violet-950/30 hover:bg-violet-900/50 text-violet-300 hover:text-white transition-all text-xs font-medium group"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </footer>
  );
}
