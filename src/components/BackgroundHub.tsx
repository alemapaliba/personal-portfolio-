import { useState } from 'react';
import {
  Award,
  BookOpen,
  Cloud,
  Code2,
  GraduationCap,
  ShieldCheck,
  Wifi,
  Wrench,
} from 'lucide-react';
import {
  CREDENTIAL_SLOTS,
  JOURNEY_ITEMS,
  SKILL_CATEGORIES,
  type CredentialSlot,
  type SkillCategory,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

type HubTab = 'journey' | 'skills' | 'credentials';

function SkillIcon({ iconKey }: { iconKey: SkillCategory['iconKey'] }) {
  const cls = 'w-5 h-5 text-[#22D3EE]';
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

function CredentialIcon({ category }: { category: CredentialSlot['category'] }) {
  const cls = 'w-5 h-5 text-[#94A3B8]';
  switch (category) {
    case 'AWS Certification':
      return <Award className={cls} aria-hidden="true" />;
    case 'Technical Course':
      return <BookOpen className={cls} aria-hidden="true" />;
    case 'Professional Training':
      return <Wrench className={cls} aria-hidden="true" />;
    case 'Education':
      return <GraduationCap className={cls} aria-hidden="true" />;
  }
}

export function BackgroundHub() {
  const [activeTab, setActiveTab] = useState<HubTab>('journey');

  const tabs: { id: HubTab; label: string }[] = [
    { id: 'journey', label: 'Experience & Journey' },
    { id: 'skills', label: 'Technical Skills' },
    { id: 'credentials', label: 'Certifications & Education' },
  ];

  return (
    <section
      id="background"
      className="py-16 sm:py-20 border-t border-white/[0.06]"
    >
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div>
            <p className="text-xs font-medium text-[#22D3EE] mb-2">Background &amp; Capabilities</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#F8FAFC]">
              Journey, Skills &amp; Credentials
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Background sections"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#101725] border border-white/[0.08] w-fit"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#3B82F6] text-[#F8FAFC]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <div key={activeTab} className="animate-panel-in">
        {activeTab === 'journey' && (
          <div className="rounded-3xl bg-[#101725] border border-white/[0.08] divide-y divide-white/[0.07]">
            {JOURNEY_ITEMS.map((item) => (
              <div
                key={item.id}
                className="p-6 sm:p-7 grid grid-cols-1 md:grid-cols-[12rem_1fr] gap-3 md:gap-8 hover:bg-[#141D2E]/45 transition-colors first:rounded-t-3xl last:rounded-b-3xl"
              >
                <div>
                  <p className="font-mono text-xs text-[#94A3B8] tabular-nums">
                    {item.periodPlaceholder}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#22D3EE]">{item.category}</p>
                </div>

                <div>
                  <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#94A3B8]">
                    {item.organizationPlaceholder}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">{item.summary}</p>
                  <p className="mt-3 text-xs text-[#94A3B8]/90">
                    {item.focusAreas.join(' · ')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SKILL_CATEGORIES.map((category) => (
              <article
                key={category.id}
                className="interactive-card rounded-2xl bg-[#101725] border border-white/[0.08] hover:border-[#3B82F6]/45 p-6 flex flex-col"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#080B12] border border-white/[0.08]">
                    <SkillIcon iconKey={category.iconKey} />
                  </div>
                  <span className="font-mono text-xs text-[#94A3B8] tabular-nums">
                    {category.index}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold text-[#F8FAFC]">
                  {category.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                  {category.description}
                </p>

                <ul className="mt-5 pt-4 border-t border-white/[0.07] space-y-3">
                  {category.items.map((skill) => (
                    <li key={skill.name}>
                      <p className="text-sm font-medium text-[#F8FAFC]">{skill.name}</p>
                      <p className="text-xs text-[#94A3B8]">{skill.detail}</p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}

        {activeTab === 'credentials' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CREDENTIAL_SLOTS.map((slot) => (
              <article
                key={slot.id}
                className="interactive-card rounded-2xl bg-[#101725]/70 border border-dashed border-white/[0.16] hover:border-[#3B82F6]/45 p-6 flex flex-col"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#080B12] border border-white/[0.08]">
                    <CredentialIcon category={slot.category} />
                  </div>
                  <span className="text-xs text-[#94A3B8]">{slot.statusLabel}</span>
                </div>

                <p className="mt-4 text-xs font-medium text-[#22D3EE]">{slot.category}</p>
                <h3 className="mt-1 font-display text-base font-semibold text-[#F8FAFC]">
                  {slot.titlePlaceholder}
                </h3>
                <p className="mt-1.5 text-xs text-[#94A3B8]">
                  {slot.issuerPlaceholder}
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono tabular-nums">{slot.datePlaceholder}</span>
                </p>
                <p className="mt-4 pt-3 border-t border-white/[0.07] text-xs leading-relaxed text-[#94A3B8] mt-auto">
                  {slot.notes}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
