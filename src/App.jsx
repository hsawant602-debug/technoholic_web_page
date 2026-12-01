import { useCallback, useEffect, useState } from 'react';
import CollegeHeader from './components/CollegeHeader.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Counters from './components/Counters.jsx';
import EventsSection from './components/EventsSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import SponsorsSection from './components/SponsorsSection.jsx';
import SocialLinks from './components/SocialLinks.jsx';
import Footer from './components/Footer.jsx';
import RegisterModal from './components/RegisterModal.jsx';
import { site } from './data/content.js';
import { useSmoothScroll } from './hooks/useSmoothScroll.js';

export default function App() {
  const scrollTo = useSmoothScroll();
  const [activeId, setActiveId] = useState('home');
  const [registerOpen, setRegisterOpen] = useState(false);

  const openRegister = useCallback(() => setRegisterOpen(true), []);
  const closeRegister = useCallback(() => setRegisterOpen(false), []);

  /* Highlights the link for the section currently occupying the top of the
     viewport. A scroll listener keeps this deterministic right after a nav
     click, unlike an intersection-ratio pick. */
  useEffect(() => {
    const ids = ['home', 'events', 'about'];
    const sections = ids
      .map((id) => ({ id, el: document.getElementById(id) }))
      .filter((entry) => entry.el);

    if (sections.length === 0) return undefined;

    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.scrollY + 140;
      let current = sections[0].id;
      sections.forEach(({ id, el }) => {
        if (el.offsetTop <= line) current = id;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1].id;
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="page">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <CollegeHeader />
      <Navbar
        activeId={activeId}
        onNavigate={(id) => {
          setActiveId(id);
          scrollTo(id);
        }}
        onRegister={openRegister}
      />

      <main id="main">
        <Hero />
        <Counters />
        <EventsSection />
        <AboutSection />
        <SponsorsSection />
        <SocialLinks />
      </main>

      <Footer />

      <RegisterModal
        open={registerOpen}
        onClose={closeRegister}
        events={site.events}
        content={site.registration}
      />
    </div>
  );
}
