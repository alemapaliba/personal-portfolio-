import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  User,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const RAIL_NAV = [
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'architecture', label: 'Cloud Lab', href: '#architecture' },
  { id: 'background', label: 'Background', href: '#background' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function SidebarRail({ activeId }: { activeId: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile / Tablet Compact Top Bar */}
      <header className="lg:hidden sticky top-0 z-50 bg-[#080B12]/90 backdrop-blur-md border-b border-white/[0.08]">
        <div className="px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="#overview"
            onClick={handleNavClick}
            className="inline-flex items-center gap-2.5 text-[#F8FAFC] font-display font-semibold text-base tracking-tight whitespace-nowrap shrink-0"
          >
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#101725] border border-[#3B82F6]/55 font-display text-xs font-bold text-[#22D3EE]"
            >
              {PROFILE.initials}
            </span>
            <span>{PROFILE.brandName}</span>
          </a>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#contact"
              className="btn-press hidden sm:inline-flex items-center px-3.5 py-2 text-xs font-medium text-[#F8FAFC] bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg whitespace-nowrap"
            >
              Let&apos;s Talk
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-rail-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/10 bg-[#101725] text-[#F8FAFC] hover:border-[#3B82F6]/60 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-rail-menu"
            aria-label="Mobile navigation"
            className="border-t border-white/[0.08] bg-[#080B12] px-4 py-4 animate-panel-in"
          >
            <div className="flex flex-col space-y-1">
              {RAIL_NAV.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={handleNavClick}
                    className={`flex items-center min-h-[44px] px-3 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#101725] text-[#22D3EE]'
                        : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#101725]/60'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <div className="pt-3 mt-2 border-t border-white/[0.08] flex gap-2">
                <a
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleNavClick}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-lg border border-white/15 bg-[#101725] text-sm font-medium text-[#F8FAFC]"
                >
                  <span>Download CV</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  onClick={handleNavClick}
                  className="flex-1 inline-flex items-center justify-center min-h-[44px] px-3 rounded-lg bg-[#3B82F6] text-sm font-medium text-[#F8FAFC]"
                >
                  Let&apos;s Talk
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>

      {/* Desktop Sticky Left Profile & Navigation Rail */}
      <aside
        aria-label="Profile and site navigation"
        className="hidden lg:flex lg:flex-col lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto border-r border-white/[0.08] bg-[#0A0E17] px-7 py-7 justify-between gap-6"
      >
        {/* Top identity block */}
        <div className="space-y-6">
          <a
            href="#overview"
            className="inline-flex items-center gap-2.5 text-[#F8FAFC] font-display font-semibold text-base tracking-tight whitespace-nowrap hover:text-[#22D3EE] transition-colors"
          >
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#101725] border border-[#3B82F6]/55 font-display text-xs font-bold text-[#22D3EE] shrink-0"
            >
              {PROFILE.initials}
            </span>
            <span>{PROFILE.brandName}</span>
          </a>

          {/* Compact crisp portrait + identity */}
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-[#101725] border border-white/[0.12] shrink-0">
              {!portraitFailed ? (
                <img
                  src={PROFILE.profileImage}
                  alt={PROFILE.name}
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#94A3B8]">
                  <User className="w-6 h-6" aria-hidden="true" />
                </div>
              )}
            </div>

            <div className="min-w-0">
              <p className="font-display font-semibold text-base text-[#F8FAFC] leading-tight">
                {PROFILE.name}
              </p>
              <p className="mt-0.5 text-xs text-[#22D3EE] leading-snug">{PROFILE.title}</p>
              <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#94A3B8]">
                <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{PROFILE.locationPlaceholder}</span>
              </p>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#94A3B8] border-t border-b border-white/[0.07] py-3">
            {PROFILE.availability}
          </p>

          {/* Primary Vertical Navigation */}
          <nav aria-label="Primary navigation" className="space-y-1">
            {RAIL_NAV.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`group flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-[#101725] text-[#F8FAFC] border border-white/[0.08]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#101725]/50 border border-transparent'
                  }`}
                >
                  <span className="inline-flex items-center gap-3">
                    <span
                      className={`font-mono text-[11px] tabular-nums transition-colors ${
                        isActive ? 'text-[#22D3EE]' : 'text-[#94A3B8]/60 group-hover:text-[#94A3B8]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                      isActive
                        ? 'bg-[#22D3EE] opacity-100 scale-100'
                        : 'bg-[#3B82F6] opacity-0 scale-50 group-hover:opacity-60 group-hover:scale-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions & Socials */}
        <div className="space-y-4 pt-4 border-t border-white/[0.07]">
          <div className="grid grid-cols-1 gap-2">
            <a
              href="#contact"
              className="btn-press inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] text-sm font-medium text-[#F8FAFC] whitespace-nowrap"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-xl bg-[#101725] border border-white/[0.12] hover:border-[#22D3EE]/50 hover:text-[#22D3EE] text-xs font-medium text-[#F8FAFC] whitespace-nowrap"
            >
              <span>Download CV</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex-1 inline-flex items-center justify-center h-9 rounded-lg border border-white/[0.08] bg-[#101725] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#3B82F6]/50 transition-colors"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex-1 inline-flex items-center justify-center h-9 rounded-lg border border-white/[0.08] bg-[#101725] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#3B82F6]/50 transition-colors"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${PROFILE.emailPlaceholder}`}
              aria-label="Email"
              className="flex-1 inline-flex items-center justify-center h-9 rounded-lg border border-white/[0.08] bg-[#101725] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#3B82F6]/50 transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.whatsappPlaceholder}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex-1 inline-flex items-center justify-center h-9 rounded-lg border border-white/[0.08] bg-[#101725] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#3B82F6]/50 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
