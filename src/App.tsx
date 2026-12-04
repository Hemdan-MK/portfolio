import { useEffect, useRef, useState } from 'react';
import { BentoAbout } from './components/BentoAbout';
import { EducationContact } from './components/EducationContact';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { TechStack } from './components/TechStack';
import { Toast } from './components/Toast';
import { PROFILE } from './data/portfolio';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(`Copied ${PROFILE.email} to clipboard`);
    } catch {
      showToast(`Email: ${PROFILE.email}`);
    }
  };

  const handlePlaceholderClick = (label: string) => {
    showToast(`${label} URL is a placeholder — add your link in src/data/portfolio.ts`);
  };

  const handleFormSubmitSuccess = () => {
    showToast('Opening your email client with your message...');
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main>
        <Hero
          onCopyEmail={handleCopyEmail}
          onPlaceholderClick={handlePlaceholderClick}
        />
        <BentoAbout />
        <Projects onPlaceholderClick={handlePlaceholderClick} />
        <Experience />
        <TechStack />
        <EducationContact
          onCopyEmail={handleCopyEmail}
          onPlaceholderClick={handlePlaceholderClick}
          onFormSubmitSuccess={handleFormSubmitSuccess}
        />
      </main>

      <Toast message={toastMessage} />
    </div>
  );
}

export default App;
