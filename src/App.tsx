import { useState } from 'react';
import { ContactFooterSection } from './components/ContactFooterSection';
import { ExperienceEducationSection } from './components/ExperienceEducationSection';
import { HeroSection } from './components/HeroSection';
import { ProjectsBentoSection } from './components/ProjectsBentoSection';
import { SkillsLifestyleSection } from './components/SkillsLifestyleSection';
import { TopBar } from './components/TopBar';
import { Language, PinkTheme } from './data/portfolioData';

export default function App() {
  const [lang, setLang] = useState<Language>('vi');
  const [pinkTheme, setPinkTheme] = useState<PinkTheme>('milk');

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      id="top"
      data-pink-theme={pinkTheme}
      className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-ink)] transition-colors duration-200"
    >
      <TopBar lang={lang} onContactClick={scrollToContact} />
      <main>
        <HeroSection
          lang={lang}
          onChangeLang={setLang}
          pinkTheme={pinkTheme}
          onChangePinkTheme={setPinkTheme}
        />
        <ExperienceEducationSection lang={lang} />
        <ProjectsBentoSection lang={lang} />
        <SkillsLifestyleSection lang={lang} />
      </main>
      <ContactFooterSection lang={lang} />
    </div>
  );
}
