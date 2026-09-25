import { HeroSection } from './components/HeroSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { ExperienceSection } from './components/ExperienceSection';
import { BrandsSection } from './components/BrandsSection';
import { SkillsSection } from './components/SkillsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';

function App() {
  return (
    <div className="w-full min-h-screen bg-black text-[#C8D8E8] selection:bg-[#4A9EFF] selection:text-black">
      <HeroSection />
      <ExpertiseSection />
      <ExperienceSection />
      <BrandsSection />
      <SkillsSection />
      <TestimonialsSection />
      <ContactSection />
    </div>
  );
}

export default App;