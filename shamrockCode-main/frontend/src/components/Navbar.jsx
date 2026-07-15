import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const LOGO_URL = "https://customer-assets.emergentagent.com/job_shamrock-preview/artifacts/4r45em6p_WhatsApp%20Image%202026-04-27%20at%201.33.14%20AM.jpeg";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/events', label: 'Events' },
    { path: '/menu', label: 'Menu' },
    { path: '/reservations', label: 'Reservations' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav 
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#050a09]/95 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link 
            to="/" 
            data-testid="logo-link"
            className="flex items-center space-x-2 group"
          >
            <img 
              src={LOGO_URL} 
              alt="The Shamrock" 
              className="h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                data-testid={`nav-link-${link.label.toLowerCase()}`}
                className={`font-['Manrope'] text-sm tracking-widest uppercase transition-colors duration-300 ${
                  isActive(link.path)
                    ? 'text-[#D4AF37]'
                    : 'text-[#E8E6D9] hover:text-[#D4AF37]'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/reservations"
              data-testid="nav-reserve-btn"
              className="bg-[#D4AF37] text-[#050a09] px-6 py-2.5 rounded-sm font-semibold text-sm tracking-wider uppercase hover:bg-[#E5C568] transition-all duration-300 btn-glow"
            >
              Reserve
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            data-testid="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-[#E8E6D9] hover:text-[#D4AF37] transition-colors"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div 
            data-testid="mobile-menu"
            className="md:hidden bg-[#050a09]/98 backdrop-blur-md border-t border-white/5 py-6"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid={`mobile-nav-${link.label.toLowerCase()}`}
                  className={`font-['Manrope'] text-base tracking-wider px-4 py-2 transition-colors ${
                    isActive(link.path)
                      ? 'text-[#D4AF37] bg-[#D4AF37]/10'
                      : 'text-[#E8E6D9] hover:text-[#D4AF37] hover:bg-[#D4AF37]/5'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="px-4 pt-4">
                <Link
                  to="/reservations"
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid="mobile-reserve-btn"
                  className="block w-full text-center bg-[#D4AF37] text-[#050a09] px-6 py-3 rounded-sm font-semibold tracking-wider uppercase hover:bg-[#E5C568] transition-all"
                >
                  Reserve a Table
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
