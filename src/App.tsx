/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AwsArchitecture } from './components/AwsArchitecture';
import { BackgroundHub } from './components/BackgroundHub';
import { BentoOverview } from './components/BentoOverview';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Projects } from './components/Projects';
import { ScrollProgress } from './components/ScrollProgress';
import { RAIL_NAV, SidebarRail } from './components/SidebarRail';
import { PROJECTS, type ProjectItem } from './data/portfolioData';

export default function App() {
  const [activeId, setActiveId] = useState('overview');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const sections = RAIL_NAV.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (!sections.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0.05, 0.2, 0.45] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#080B12] text-[#F8FAFC]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#3B82F6] focus:text-[#F8FAFC] focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <ScrollProgress />

      {/* Asymmetric Split-Rail Layout */}
      <div className="lg:grid lg:grid-cols-[310px_1fr] xl:grid-cols-[336px_1fr] min-h-screen">
        <SidebarRail activeId={activeId} />

        <main
          id="main-content"
          className="min-w-0 px-5 sm:px-8 lg:px-10 xl:px-14 max-w-[1160px] w-full mx-auto"
        >
          <BentoOverview onOpenFeatured={() => setSelectedProject(PROJECTS[0])} />
          <Projects
            selectedProject={selectedProject}
            onSelectProject={setSelectedProject}
          />
          <AwsArchitecture />
          <BackgroundHub />
          <Contact />
          <Footer />
        </main>
      </div>
    </div>
  );
}
