import { useState, useEffect } from 'react';
import { Zap, Menu, X } from 'lucide-react';

interface NavigationProps {
  language: string;
  setLanguage: (lang: string) => void;
}

export default function Navigation({ language, setLanguage }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const languages = [
    { code: 'en', label: 'EN' },
    { code: 'cn', label: 'CN' },
    { code: 'ru', label: 'RU' }
  ];

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'plans', label: 'Plans' },
    { id: 'power', label: 'Power' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 h-20 flex items-center justify-center px-6 transition-all duration-300 ${isScrolled ? 'bg-black/50 backdrop-blur-lg' : ''}`}>
      <div className="glass-panel rounded-full px-6 py-3 flex items-center justify-between w-full max-w-5xl mx-auto">
        {/* Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => scrollToSection('home')}
        >
          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-black font-bold text-lg">
            <Zap className="w-5 h-5" />
          </div>
          <span className="font-bold tracking-tight text-lg">KILLBYTE</span>
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="hover:text-white transition-colors"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* Language Switcher */}
          <div className="flex gap-2 text-xs font-mono border-r border-white/10 pr-4">
            {languages.map((lang) => (
              <span
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`lang-btn ${language === lang.code ? 'active' : ''}`}
              >
                {lang.label}
              </span>
            ))}
          </div>
          
          <a 
            href="https://t.me/rankflood" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-white text-black px-4 py-2 rounded-full text-sm font-bold hover:bg-gray-200 transition-colors"
          >
            Access
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-white"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 px-6 md:hidden">
          <div className="glass-panel rounded-2xl p-4 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="block w-full text-left px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
