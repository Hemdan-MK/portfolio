import { Bio } from './components/Bio';
import { Booking } from './components/Booking';
import { CursorDot } from './components/CursorDot';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { SelectedWork } from './components/SelectedWork';
import { StackMarquee } from './components/StackMarquee';
import { UniverseBackground } from './components/UniverseBackground';
import { WhatIDo } from './components/WhatIDo';

export function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--background)] text-[var(--foreground)]">
      <UniverseBackground />
      <CursorDot />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <StackMarquee />
        <WhatIDo />
        <Experience />
        <SelectedWork />
        <Bio />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}

export default App;
