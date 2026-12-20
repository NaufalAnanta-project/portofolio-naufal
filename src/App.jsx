import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import EducationSection from './components/EducationSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#090D16] dark:text-slate-100">
      {/* Custom Light & Dark Wallpaper Backgrounds */}
      <div
        aria-hidden="true"
        style={{ backgroundImage: "url('/bg-light.jpg')" }}
        className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-100 transition-opacity duration-500 dark:opacity-0"
      />
      <div
        aria-hidden="true"
        style={{ backgroundImage: "url('/bg-dark.jpg')" }}
        className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-0 transition-opacity duration-500 dark:opacity-100"
      />

      {/* Subtle Engineering Grid Overlay */}
      <div
        aria-hidden="true"
        className="bg-engineering-grid pointer-events-none fixed inset-0 z-0 opacity-45"
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <EducationSection />
          <ExperienceSection />
          <SkillsSection />
          <ProjectsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
