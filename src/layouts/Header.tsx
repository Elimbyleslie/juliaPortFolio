import React, { useState, useEffect } from 'react';
import { Menu, X, Facebook,Twitter,Instagram,Youtube,Dribbble } from 'lucide-react';


interface HeaderProps {
  activeSection: string;
  scrollToSection: (section: string) => void;
}

const Header: React.FC<HeaderProps> = ({ activeSection, scrollToSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'auto';
  }, [isMenuOpen]);

  const navItems = [
    { id: 'cuisine', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'project', label: 'Project' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' },
  ];

  const socialLinks = [
    { icon: Twitter, href: '#' },
    { icon: Facebook, href: '#' },
    { icon: Dribbble, href: '#' },
    { icon: Instagram, href: '#' },
    { icon: Youtube, href: '#' },
  ];

  const handleNavClick = (sectionId: string) => {
    scrollToSection(sectionId);
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="xl:px-32 flex justify-center lg:px-24 xl:py-10 lg:py-10 bg-pink-50">
        <div
          className={`flex fixed z-20 w-[80%] max-lg:w-full text-gray-800 justify-between items-center max-sm:px-2 px-7 py-5 max-lg:rounded-none rounded-md shadow-md bg-white transition-all duration-300 ${
            isScrolled ? 'shadow-lg' : 'shadow-gray-300'
          }`}
        >
          {/* Logo */}
          <button
            onClick={() => handleNavClick('cuisine')}
            className="text-3xl font-bold max-sm:text-2xl capitalize hover:text-pink-600 transition-colors"
          >
            julia
          </button>

          {/* Menu burger mobile */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="xl:hidden lg:hidden block p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Navigation desktop */}
          <nav className="max-lg:hidden">
            <ul className="capitalize flex font-semibold gap-6">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`nav-link relative py-2 transition-colors ${
                      activeSection === item.id
                        ? 'text-pink-600'
                        : 'text-gray-800 hover:text-pink-600'
                    }`}
                  >
                    {item.label}
                    {activeSection === item.id && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-pink-600"></span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social links desktop */}
          <div className="max-lg:hidden flex gap-2">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className=" hover:bg-gray-800  text-gray-700 p-2 rounded-lg transition-all"
              >
                <link.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* Overlay mobile */}
      <div
        className={`fixed inset-0 z-30 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden xl:hidden ${
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Menu mobile sidebar */}
      <div
        className={`fixed top-0 right-0 z-40 w-64 h-full bg-white shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden xl:hidden ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6">
          {/* Close button */}
          <button
            onClick={() => setIsMenuOpen(false)}
            className="float-right p-2 hover:bg-gray-100  rounded-lg transition-colors"
            aria-label="Close menu"
          >
            <X className="w-6 h-6 text-gray-700" />
          </button>

          {/* Navigation mobile */}
          <nav className="clear-both pt-12">
            <ul className="capitalize flex flex-col font-semibold gap-4">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className="mobile-link w-full text-left text-gray-800 py-3 px-4 rounded-lg hover:bg-pink-50 hover:text-pink-600 transition-all"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social links mobile */}
          <div className="flex gap-4 mt-8 pt-8 border-t border-gray-200">
            {socialLinks.slice(0, 4).map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-600 text-textClr transition-colors text-lg"
              >
                <link.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: #E83667;
          transition: width 0.3s ease;
        }
        
        .nav-link:hover::after {
          width: 100%;
        }
      `}</style>
    </>
  );
};

export default Header;