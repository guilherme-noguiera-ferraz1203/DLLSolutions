import { useState, useEffect } from 'react';
import { useScrollProgress } from '@/hooks/use-scroll-progress';
import { Menu, X } from 'lucide-react';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Progress Bar */}
      <div 
        className="nav-progress"
        style={{ width: `${scrollProgress}%` }}
      />
      
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'glass-effect backdrop-blur-md' : 'glass-effect'
      }`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-[var(--primary-blue)] to-[var(--primary-green)] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">DLL</span>
              </div>
              <span className="text-xl font-orbitron font-bold gradient-text">DLL Solutions</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <button
                onClick={() => scrollToSection('home')}
                className="hover:text-[var(--primary-green)] transition-colors duration-300"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="hover:text-[var(--primary-green)] transition-colors duration-300"
              >
                História
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="hover:text-[var(--primary-green)] transition-colors duration-300"
              >
                Serviços
              </button>
              <button
                onClick={() => scrollToSection('portfolio')}
                className="hover:text-[var(--primary-green)] transition-colors duration-300"
              >
                Clientes
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="hover:text-[var(--primary-green)] transition-colors duration-300"
              >
                Contato
              </button>
            </div>
            
            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
          
          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-4">
              <button
                onClick={() => scrollToSection('home')}
                className="block w-full text-left hover:text-[var(--primary-green)] transition-colors duration-300"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="block w-full text-left hover:text-[var(--primary-green)] transition-colors duration-300"
              >
                História
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="block w-full text-left hover:text-[var(--primary-green)] transition-colors duration-300"
              >
                Serviços
              </button>
              <button
                onClick={() => scrollToSection('portfolio')}
                className="block w-full text-left hover:text-[var(--primary-green)] transition-colors duration-300"
              >
                Clientes
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left hover:text-[var(--primary-green)] transition-colors duration-300"
              >
                Contato
              </button>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
