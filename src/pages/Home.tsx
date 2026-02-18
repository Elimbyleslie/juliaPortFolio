import React, { useEffect, useRef } from 'react';
import image from '../assets/images/hero-banner.jpg';
interface HeroProps {
  scrollToSection: (section: string) => void;
}

const Home: React.FC<HeroProps> = ({ scrollToSection }) => {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (imageRef.current) {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        imageRef.current.style.transform = `translate(${x}px, ${y}px)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="cuisine" className="bg-pink-50 pt-10 max-md:pt-24">
      <div className="xl:px-36 lg:px-24 md:px-20 sm:px-12 xsm:px-6 max-xsm:px-3 py-10 bg-pink-50 grid grid-cols-2 max-lg:grid-cols-1 place-items-center gap-10">
        {/* Image avec effet parallax */}
        <div className="animate-fadeInLeft">
          <img
            src={image}
            alt="Julia"
            className="rounded-full max-w-96 max-sm:w-60 shadow-2xl transition-transform duration-100 ease-out"
          />
        </div>

        {/* Contenu texte */}
        <div className="max-lg:text-center">
          <div className="animate-fadeInUp">
            <h1 className="capitalize font-semibold text-gray-800 text-[2.8rem] max-sm:text-[1.7rem] leading-tight">
              I'm User interface
            </h1>
            <h1 className="capitalize font-semibold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 text-[2.8rem] max-sm:text-2xl">
              designer & developer
            </h1>
          </div>

          <p className="text-gray-800 text-lg mt-6 mb-12 animate-fadeInUp delay-200">
            Hello! I'm Julia a freelance user interface designer & developer
            based in london. I'm very passionate about the work that I do
          </p>

          <div className="flex gap-3 max-lg:justify-center flex-row max-xxsm:flex-col animate-fadeInUp delay-300">
            <button
              onClick={() => scrollToSection('project')}
              className="group relative capitalize py-3 px-6 max-xsm:text-xs rounded-full bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-lg hover:shadow-pink-300 font-semibold overflow-hidden transition-all duration-300 hover:-translate-y-1"
            >
              <span className="relative z-10">see my work</span>
              <div className="absolute inset-0 bg-white/20 translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
            </button>

            <button
              onClick={() => scrollToSection('contact')}
              className="font-semibold capitalize max-xsm:text-xs py-3 px-6 rounded-full border-2 border-pink-600 text-pink-600 hover:text-white hover:bg-pink-600 transition-all duration-300 hover:-translate-y-1"
            >
              contact me
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-fadeInLeft {
          animation: fadeInLeft 0.8s ease-out forwards;
        }

        .delay-200 {
          animation-delay: 0.2s;
        }

        .delay-300 {
          animation-delay: 0.3s;
        }
      `}</style>
    </section>
  );
};

export default Home;