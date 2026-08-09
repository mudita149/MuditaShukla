import Starfield from './components/Starfield';
import Nav from './components/Nav';
import Hero from './sections/Hero';
import Work from './sections/Work';
import Experience from './sections/Experience';
import About from './sections/About';
import Music from './sections/Music';
import Contact from './sections/Contact';
import { PlayerProvider } from './context/PlayerContext';

export default function App() {
  return (
    <PlayerProvider>
      <Starfield />
      <Nav />
      <main>
        <Hero />
        <Work />
        <Experience />
        <About />
        <Music />
        <Contact />
      </main>
    </PlayerProvider>
  );
}
