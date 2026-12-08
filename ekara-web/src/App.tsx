import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StoryAndSignatures } from './components/StoryAndSignatures';
import { MenuSection } from './components/MenuSection';
import { OutletsSection } from './components/OutletsSection';
import { GallerySection } from './components/GallerySection';
import { RsvpSection } from './components/RsvpSection';
import { Footer } from './components/Footer';

export function App() {
  const [preselectedOutlet, setPreselectedOutlet] = useState<string>('');

  return (
    <MotionConfig reducedMotion="user">
      <div className="vintage-grain min-h-screen bg-[#161210] text-[#F4EFE6]">
        <Navbar />
        <main id="main-content">
          <Hero />
          <StoryAndSignatures />
          <MenuSection />
          <OutletsSection onSelectOutletForRsvp={setPreselectedOutlet} />
          <GallerySection />
          <RsvpSection preselectedOutlet={preselectedOutlet} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
