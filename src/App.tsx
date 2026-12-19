import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Contact } from './components/Contact';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Process } from './components/Process';
import { ProjectsCarousel } from './components/ProjectsCarousel';
import { Services } from './components/Services';
import { TechStack } from './components/TechStack';
import { Language, content } from './data/content';

export default function App() {
  const [lang, setLang] = useState<Language>('es');
  const activeContent = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = activeContent.seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', activeContent.seo.description);
    }
  }, [lang, activeContent.seo.title, activeContent.seo.description]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#08090C] text-[#F3F5F8]">
        <Navbar lang={lang} onToggleLang={setLang} navContent={activeContent.nav} />

        <main>
          <Hero
            lang={lang}
            hero={activeContent.hero}
          />
          <ProjectsCarousel projects={activeContent.projects} />
          <Services services={activeContent.services} />
          <Process process={activeContent.process} />
          <TechStack tech={activeContent.tech} />
          <Contact lang={lang} contact={activeContent.contact} />
        </main>

        <Footer
          lang={lang}
          navLinks={activeContent.nav.links}
          footer={activeContent.footer}
        />

        <FloatingWhatsApp lang={lang} content={activeContent.floatingWhatsapp} />
      </div>
    </MotionConfig>
  );
}
