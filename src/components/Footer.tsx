import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="py-8 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#94A3B8]">
      <p>
        © {year} {PROFILE.name} ({PROFILE.brandName})
        <span className="mx-2 text-white/20" aria-hidden="true">
          ·
        </span>
        <span>{PROFILE.locationPlaceholder}</span>
      </p>

      <button
        type="button"
        onClick={handleBackToTop}
        className="inline-flex items-center gap-1.5 text-[#94A3B8] hover:text-[#22D3EE] transition-colors w-fit cursor-pointer"
      >
        <span>Back to top</span>
        <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </footer>
  );
}
