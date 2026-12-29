import { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Cloud,
  Code2,
  ExternalLink,
  ShieldCheck,
  User,
  Wifi,
} from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  type SkillCategory,
} from '../data/portfolioData';
import { NetworkBackground } from './NetworkBackground';
import { Reveal } from './Reveal';

function SkillIcon({ iconKey }: { iconKey: SkillCategory['iconKey'] }) {
  const cls = 'w-4 h-4';
  switch (iconKey) {
    case 'cloud':
      return <Cloud className={cls} aria-hidden="true" />;
    case 'network':
      return <Wifi className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'cctv':
      return <ShieldCheck className={cls} aria-hidden="true" />;
  }
}

export function BentoOverview({ onOpenFeatured }: { onOpenFeatured: () => void }) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [activeDriveIndex, setActiveDriveIndex] = useState(0);
  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILL_CATEGORIES[0].id);

  const featuredProject = PROJECTS[0];
  const selectedSkill =
    SKILL_CATEGORIES.find((cat) => cat.id === selectedSkillId) ?? SKILL_CATEGORIES[0];
  const activeDrive = PROFILE.whatDrivesMe[activeDriveIndex];

  return (
    <section id="overview" className="pt-8 sm:pt-12 pb-16 sm:pb-20">
      {/* Main Hero Bento Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0B101B] animate-hero-rise">
        {!heroImgFailed && (
          <img
            src={PROFILE.heroImage}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-50"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080B12] via-[#080B12]/88 to-[#080B12]/40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hero-vignette animate-ambient-drift"
        />
        <NetworkBackground />

        <div className="relative p-7 sm:p-10 xl:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8">
            <p className="text-xs sm:text-sm font-medium text-[#22D3EE] mb-4">
              {PROFILE.brandName}
              <span className="mx-2 text-[#94A3B8]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#94A3B8] font-normal">{PROFILE.availability}</span>
            </p>

            <h1 className="font-display font-bold text-[#F8FAFC] text-[clamp(1.95rem,3.6vw,3.15rem)] leading-[1.1] tracking-tight text-balance">
              {PROFILE.heroHeading}
            </h1>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#94A3B8] max-w-xl">
              {PROFILE.heroSubheading}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="btn-press inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] bg-[#3B82F6] hover:bg-[#2563EB] rounded-xl whitespace-nowrap"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] bg-[#101725]/90 border border-white/15 hover:border-[#22D3EE]/50 hover:text-[#22D3EE] rounded-xl whitespace-nowrap"
              >
                <span>Download CV</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Mobile/tablet portrait card inside hero (desktop already shows portrait in sticky left rail) */}
          <div className="md:col-span-4 flex md:justify-end">
            <div className="lg:hidden w-full max-w-[240px] rounded-2xl overflow-hidden border border-white/[0.12] bg-[#101725]">
              <div className="aspect-[4/5] w-full bg-[#080B12]">
                {!portraitFailed ? (
                  <img
                    src={PROFILE.profileImage}
                    alt={`${PROFILE.name} — ${PROFILE.title}`}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-[#94A3B8]">
                    <User className="w-10 h-10" aria-hidden="true" />
                  </div>
                )}
              </div>
              <div className="px-3.5 py-2.5">
                <p className="text-xs font-semibold text-[#F8FAFC] truncate">{PROFILE.name}</p>
                <p className="text-[11px] text-[#94A3B8] truncate">{PROFILE.locationPlaceholder}</p>
              </div>
            </div>

            {/* Desktop clean engineering focus index inside hero banner (avoids duplicating rail portrait) */}
            <div className="hidden lg:block w-full max-w-[260px] rounded-2xl border border-white/[0.1] bg-[#080B12]/75 backdrop-blur-sm p-5 animate-hero-card">
              <p className="text-[11px] font-medium text-[#22D3EE] mb-3.5">
                Core Engineering Focus
              </p>
              <ul className="divide-y divide-white/[0.07] text-xs">
                {SKILL_CATEGORIES.map((cat) => (
                  <li key={cat.id} className="py-2.5 flex items-center justify-between gap-3">
                    <span className="text-[#F8FAFC] font-medium">{cat.title}</span>
                    <span className="font-mono text-[11px] text-[#94A3B8] tabular-nums">
                      {cat.index}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Asymmetric Bento Row: About & Interactive Values + Featured Spotlight */}
      <div className="mt-6 grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* About + Interactive What Drives Me */}
        <Reveal className="xl:col-span-7" delayMs={60}>
          <div className="h-full rounded-3xl bg-[#101725] border border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-[#22D3EE] mb-2">About Me</p>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#F8FAFC] leading-snug">
                Connecting physical networks, cloud infrastructure, and practical software.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                {PROFILE.aboutParagraphs[0]}
              </p>

              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                {PROFILE.focusAreas.slice(0, 4).map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-[#94A3B8]">
                    <Check
                      className="w-3.5 h-3.5 text-[#3B82F6] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive "What Drives Me" switcher */}
            <div className="pt-5 border-t border-white/[0.07]">
              <p className="text-xs font-semibold text-[#F8FAFC] mb-3">What Drives Me</p>
              <div
                role="tablist"
                aria-label="Core engineering drivers"
                className="flex flex-wrap gap-1.5 mb-3"
              >
                {PROFILE.whatDrivesMe.map((entry, idx) => {
                  const isActive = idx === activeDriveIndex;
                  return (
                    <button
                      key={entry.title}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveDriveIndex(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#3B82F6] text-[#F8FAFC]'
                          : 'bg-[#080B12] text-[#94A3B8] border border-white/[0.08] hover:text-[#F8FAFC]'
                      }`}
                    >
                      {entry.title}
                    </button>
                  );
                })}
              </div>
              <p
                key={activeDrive.title}
                className="text-sm leading-relaxed text-[#94A3B8] animate-panel-in"
              >
                {activeDrive.description}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Featured Spotlight Card (AI Wi-Fi Support App) */}
        <Reveal className="xl:col-span-5" delayMs={120}>
          <article className="group interactive-card h-full rounded-3xl bg-[#101725] border border-white/[0.08] hover:border-[#3B82F6]/45 overflow-hidden flex flex-col">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080B12]">
              <img
                src={featuredProject.image}
                alt={featuredProject.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101725] via-transparent to-transparent"
              />
            </div>

            <div className="p-6 flex flex-col flex-1">
              <p className="text-xs text-[#94A3B8]">
                <span className="font-medium text-[#22D3EE]">Featured Concept</span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>{featuredProject.status}</span>
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold text-[#F8FAFC] leading-snug">
                {featuredProject.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#94A3B8]">
                {featuredProject.summary}
              </p>
              <div className="mt-auto pt-5">
                <button
                  type="button"
                  onClick={onOpenFeatured}
                  className="btn-press inline-flex items-center gap-1.5 text-sm font-medium text-[#22D3EE] hover:text-[#F8FAFC] transition-colors cursor-pointer"
                >
                  <span>Inspect Project</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        </Reveal>
      </div>

      {/* Interactive Core Capabilities Strip */}
      <Reveal delayMs={150}>
        <div className="mt-6 rounded-3xl bg-[#101725] border border-white/[0.08] p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <h2 className="font-display text-base font-semibold text-[#F8FAFC]">
              Core Technical Domains
            </h2>
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Skill domains">
              {SKILL_CATEGORIES.map((category) => {
                const isActive = category.id === selectedSkillId;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedSkillId(category.id)}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#080B12] text-[#22D3EE] border border-[#22D3EE]/45'
                        : 'text-[#94A3B8] border border-transparent hover:text-[#F8FAFC] hover:bg-[#080B12]/60'
                    }`}
                  >
                    <SkillIcon iconKey={category.iconKey} />
                    <span>{category.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={selectedSkill.id}
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 animate-panel-in"
          >
            {selectedSkill.items.map((item) => (
              <div
                key={item.name}
                className="rounded-xl bg-[#080B12] border border-white/[0.07] p-4"
              >
                <p className="text-sm font-medium text-[#F8FAFC]">{item.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
