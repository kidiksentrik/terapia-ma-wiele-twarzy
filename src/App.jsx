import React, { useState } from 'react';
import WelcomeModal from './components/WelcomeModal';
import Navbar from './components/Navbar';
import BackToTop from './components/BackToTop';
import Hero from './components/Hero';
import EducationalModules from './components/EducationalModules';
import InteractiveGuide from './components/InteractiveGuide';
import EducationalVideos from './components/EducationalVideos';
import MalopolskaDirectory from './components/MalopolskaDirectory';
import MythsSection from './components/MythsSection';
import FaqAndContact from './components/FaqAndContact';

export default function App() {
  const [welcomeOpen, setWelcomeOpen] = useState(true);
  const [activeModuleId, setActiveModuleId] = useState('psychoterapia');

  const handleJumpToModule = (moduleId) => {
    setActiveModuleId(moduleId);
    const target =
      moduleId === 'informator'
        ? document.getElementById('informator')
        : document.getElementById('dzialy');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#030816] text-[#F4F8FF]">
      <WelcomeModal
        isOpen={welcomeOpen}
        onClose={() => setWelcomeOpen(false)}
      />

      <Navbar onOpenWelcome={() => setWelcomeOpen(true)} />
      <BackToTop />

      <main>
        <Hero />
        <EducationalModules
          activeModuleId={activeModuleId}
          onSelectModule={setActiveModuleId}
        />
        <InteractiveGuide onJumpToModule={handleJumpToModule} />
        <EducationalVideos />
        <MalopolskaDirectory />
        <MythsSection />
        <FaqAndContact onOpenWelcome={() => setWelcomeOpen(true)} />
      </main>
    </div>
  );
}
