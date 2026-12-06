import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroExpandingReel } from './components/HeroExpandingReel';
import { MilestonesSection } from './components/MilestonesSection';
import { StoryHorizontalSection } from './components/StoryHorizontalSection';
import { BrandsMarqueeSection } from './components/BrandsMarqueeSection';
import { FeaturedWorkStackSection } from './components/FeaturedWorkStackSection';
import { ReadyToScaleSection } from './components/ReadyToScaleSection';
import { WhatWeDeliverSection } from './components/WhatWeDeliverSection';
import { RecognitionDeckSection } from './components/RecognitionDeckSection';
import { LocationsSection } from './components/LocationsSection';
import { VisibilitySpreadSection } from './components/VisibilitySpreadSection';
import { SiteFooter } from './components/SiteFooter';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CaseStudy } from './data/e26Data';

export function App() {
  const [isFullscreenReel, setIsFullscreenReel] = useState(false);
  const [isReadySectionActive, setIsReadySectionActive] = useState(false);
  const [isDeliverDarkActive, setIsDeliverDarkActive] = useState(false);
  const [isRecognitionDarkActive, setIsRecognitionDarkActive] = useState(false);
  const [isLocationsWhiteActive, setIsLocationsWhiteActive] = useState(false);
  const [isVisibilityDarkActive, setIsVisibilityDarkActive] = useState(false);
  const [isFooterDarkActive, setIsFooterDarkActive] = useState(false);
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  const hideNavbar =
    isFullscreenReel ||
    isReadySectionActive ||
    (isLocationsWhiteActive && isRecognitionDarkActive);
  const darkNavbar =
    isVisibilityDarkActive ||
    isFooterDarkActive ||
    ((isDeliverDarkActive || isRecognitionDarkActive) && !isLocationsWhiteActive);

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        hideNavbar || darkNavbar ? 'bg-black text-white' : 'bg-white text-zinc-950'
      }`}
    >
      <Navbar hidden={hideNavbar} dark={darkNavbar} />

      <main>
        <HeroExpandingReel onFullscreenChange={setIsFullscreenReel} />
        <MilestonesSection />
        <StoryHorizontalSection />
        <BrandsMarqueeSection />
        <FeaturedWorkStackSection darkBg={isReadySectionActive} />
        <ReadyToScaleSection onActiveChange={setIsReadySectionActive} />
        <WhatWeDeliverSection
          onDarkActiveChange={setIsDeliverDarkActive}
          onSelectCaseStudy={(study) => setSelectedStudy(study)}
        />
        <RecognitionDeckSection
          onDarkActiveChange={setIsRecognitionDarkActive}
          lightBg={isLocationsWhiteActive}
        />
        <LocationsSection
          onWhiteActiveChange={setIsLocationsWhiteActive}
          darkBelow={isVisibilityDarkActive}
        />
        <VisibilitySpreadSection
          onDarkActiveChange={setIsVisibilityDarkActive}
          onSelectCaseStudy={(study) => setSelectedStudy(study)}
        />
      </main>

      <SiteFooter onDarkActiveChange={setIsFooterDarkActive} />

      <CaseStudyModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
        onConsult={() => {
          const el = document.getElementById('footer');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
      />
    </div>
  );
}

export default App;
