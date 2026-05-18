import { Experience } from './components/Experience.tsx';
import { Footer } from './components/Footer.tsx';
import { Hero } from './components/Hero.tsx';
import { Nav } from './components/Nav.tsx';
import { OpenSource } from './components/OpenSource.tsx';
import { Projects } from './components/Projects.tsx';
import { Skills } from './components/Skills.tsx';
import { useScrollReveal } from './hooks/useScrollReveal.ts';

export default function App() {
  useScrollReveal();

  return (
    <>
      <Nav />
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <OpenSource />
      <Footer />
    </>
  );
}
