import { useState, useEffect } from 'react';
import { initializeStore } from '@/data/store';
import LoadingScreen from '@/components/LoadingScreen';
import Background from '@/components/three/Background';
import LiveChat from '@/components/chat/LiveChat';
import AdminPanel from '@/components/admin/AdminPanel';
import Navigation from '@/sections/Navigation';
import Hero from '@/sections/Hero';
import Plans from '@/sections/Plans';
import Power from '@/sections/Power';
import About from '@/sections/About';
import Footer from '@/sections/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [language, setLanguage] = useState('en');
  const [isAdminRoute, setIsAdminRoute] = useState(false);

  // Initialize store on mount
  useEffect(() => {
    initializeStore();
    
    // Check if admin route
    const path = window.location.pathname;
    if (path === '/enc/admin' || path === '/enc/admin/') {
      setIsAdminRoute(true);
    }

    // Check for saved language
    const savedLang = localStorage.getItem('killbyte_language');
    if (savedLang) {
      setLanguage(savedLang);
    }
  }, []);

  // Save language when changed
  useEffect(() => {
    localStorage.setItem('killbyte_language', language);
  }, [language]);

  // Admin route
  if (isAdminRoute) {
    return <AdminPanel />;
  }

  return (
    <>
      {/* Loading Screen */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      {/* Main Content */}
      <div className={`relative min-h-screen transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        {/* 3D Background */}
        <Background />
        
        {/* Grid Overlay */}
        <div className="fixed inset-0 bg-grid opacity-60 pointer-events-none z-[-1]" />
        <div className="fixed inset-0 bg-gradient-to-b from-transparent via-transparent to-black pointer-events-none z-[-1]" />

        {/* Navigation */}
        <Navigation language={language} setLanguage={setLanguage} />

        {/* Main Sections */}
        <main>
          <Hero language={language} />
          <Plans language={language} />
          <Power language={language} />
          <About language={language} />
        </main>

        {/* Footer */}
        <Footer language={language} />

        {/* Live Chat */}
        <LiveChat />
      </div>
    </>
  );
}

export default App;
