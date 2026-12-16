import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import EducationSection from './components/EducationSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#090D16] text-slate-100">
      {/* Background Engineering Grid & Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="bg-engineering-grid pointer-events-none fixed inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-0 z-0 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#2563EB]/15 via-[#06B6D4]/8 to-transparent blur-3xl"
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <EducationSection />
          <ExperienceSection />
          <SkillsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}

