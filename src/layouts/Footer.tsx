import React from 'react';
import { Facebook,Twitter,Instagram,Youtube,Dribbble } from 'lucide-react';


interface FooterProps {
  scrollToSection?: (section: string) => void;
}

const Footer: React.FC<FooterProps> = () => {
  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Dribbble, href: '#', label: 'Dribbble' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="xl:px-36 lg:px-32 md:px-20 sm:px-12 xsm:px-6 max-sm:px-3 py-8 flex justify-between items-center max-sm:flex-col max-sm:gap-6">
        {/* Copyright */}
        <div>
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()}{' '}
            <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
              Julia
            </span>
            . All rights reserved
          </p>
        </div>

        {/* Social Links */}
        <div className="flex gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-3 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-pink-500 hover:bg-gradient-to-br hover:from-pink-500/20 hover:to-purple-500/20 transition-all duration-300 hover:scale-110"
              aria-label={link.label}
            >
              <link.icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;