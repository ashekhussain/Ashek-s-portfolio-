/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AmbientBackground } from './components/AmbientBackground';
import { TableOfContents } from './components/TableOfContents';
import { Hero } from './components/Hero';
import { FolderSection } from './components/FolderSection';
import { SocialCreative } from './components/sections/SocialCreative';
import { MetaAds } from './components/sections/MetaAds';
import { RibbonDivider } from './components/sections/RibbonDivider';
import { Thumbnails } from './components/sections/Thumbnails';
import { WebBanner } from './components/sections/WebBanner';
import { ContactSection } from './components/ContactSection';

export default function App() {
  return (
    <div className="relative min-h-screen w-full font-sans text-dark overflow-x-hidden selection:bg-primary selection:text-dark">
      <AmbientBackground />
      
      <div className="flex w-full max-w-[1600px] mx-auto relative px-4 xl:px-12">
        {/* Sticky Table of Contents (Hidden on mobile) */}
        <div className="hidden xl:block w-72 shrink-0 py-24">
          <TableOfContents />
        </div>

        {/* Main Content Area */}
        <main className="flex-1 w-full min-w-0 pb-16">
          {/* Section 1: Hero */}
          <Hero />

          {/* Section 2: Social Creative (Section 01) */}
          <FolderSection number="01" title="Social Creative">
            <SocialCreative />
          </FolderSection>

          <FolderSection number="02" title="Ads Creative">
            <MetaAds />
          </FolderSection>

          <RibbonDivider />

          <FolderSection number="03" title="YouTube Thumbnail">
            <Thumbnails />
          </FolderSection>

        </main>
      </div>

      {/* Web Banner Section is full width with internal constraints */}
      <WebBanner />
      
      <ContactSection />

    </div>
  );
}
