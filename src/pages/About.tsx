import React, { useEffect, useRef } from 'react';
import icon1  from '../assets/images/icon-1.svg';
import icon2 from '../assets/images/icon-2.svg';
import icon3 from '../assets/images/icon-3.svg';
import icon4 from '../assets/images/icon-4.svg';
interface AboutProps {
  scrollToSection: (section: string) => void;
}
const About: React.FC<AboutProps> = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll('.hidden-element');
            elements.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('animate-fadeInUp');
                el.classList.remove('hidden-element');
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skills = [
    { name: 'Web Design', percentage: 100, color: 'bg-purple-600' },
    { name: 'Mobile Design', percentage: 80, color: 'bg-blue-400' },
    { name: 'Development', percentage: 85, color: 'bg-green-400' },
    { name: 'SEO', percentage: 90, color: 'bg-pink-600' },
  ];

  const services = [
    {
      icon: icon1, 
      title: 'Web Design',
      color: 'text-purple-600',
      description:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. fugiat consectetur odit, repellendus dolor!',
    },
    {
      icon: icon2,
      title: 'Mobile Design',
      color: 'text-blue-600',
      description:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. fugiat consectetur odit, repellendus dolor!',
    },
    {
      icon: icon3,
      title: 'Development',
      color: 'text-green-600',
      description:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. fugiat consectetur odit, repellendus dolor!',
    },
    {
      icon: icon4,
      title: 'SEO',
      color: 'text-pink-600',
      description:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. fugiat consectetur odit, repellendus dolor!',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="xl:px-36 lg:px-32 md:px-20 sm:px-12 max-sm:px-2 py-16"
    >
      {/* What I Do + Skills */}
      <div className="grid grid-cols-2 gap-10 max-lg:grid-cols-1">
        <div className="text-gray-800 max-lg:text-center hidden-element">
          <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600">
            What i do
          </h2>
          <p className="my-5 text-md leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis
            possimus excepturi quis accusantium. Suscipit alias sunt vero
            cupiditate, ut, possimus minima nulla neque illum ipsa ea iure
            consequatur distinctio necessitatibus?
          </p>
        </div>

        <div className="hidden-element">
          {skills.map((skill, index) => (
            <div key={index} className="py-2">
              <div className="flex justify-between mb-2">
                <p className="font-semibold text-gray-800">{skill.name}</p>
                <p className="font-bold text-gray-600">{skill.percentage}%</p>
              </div>
              <div className="w-full h-2 bg-gray-200 overflow-hidden relative rounded-lg shadow-sm">
                <div
                  className={`absolute inset-0 ${skill.color} skill-bar rounded-lg transition-all duration-1000 ease-out`}
                  style={{ width: `${skill.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid xl:grid-cols-4 gap-8 py-10 text-gray-800 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-2">
        {services.map((service, index) => (
          <div
            key={index}
            className={`hidden-element flex flex-col gap-3 p-6 rounded-2xl card-hover text-center bg-white shadow-lg hover:shadow-2xl transition-all duration-300 delay-${index}00`}
          >
              <img src={service.icon} alt={service.title} className="w-12 h-12 mx-auto" /> 
            <h3 className="capitalize text-xl font-bold">{service.title}</h3>
            <p className="text-sm text-gray-600">{service.description}</p>
          </div>
        ))}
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

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .hidden-element {
          opacity: 0;
        }

        .card-hover {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .card-hover:hover {
          transform: translateY(-10px);
        }

        .delay-000 {
          animation-delay: 0s;
        }
        .delay-100 {
          animation-delay: 0.1s;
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

export default About;