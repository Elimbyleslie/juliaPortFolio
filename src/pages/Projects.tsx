import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import  project1 from '../assets/images/project-1.png';
import project2 from '../assets/images/project-2.png';


const Projects: React.FC = () => {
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
              }, index * 150);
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

  const projects = [
    {
      title: 'Snowlake Theme',
      category: 'WEB DESIGN',
      description:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore praesentium quasi ipsum, atque consectetur eius sequi non',
      image: project1,
      color: 'purple',
      bgClass: 'bg-purple-50',
      textClass: 'text-purple-600',
    },
    {
      title: 'Budget App',
      category: 'WEB DESIGN',
      description:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore praesentium quasi ipsum, atque consectetur eius sequi non',
      image: project2,
      color: 'blue',
      bgClass: 'bg-blue-50',
      textClass: 'text-blue-600',
      reverse: true,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="project"
      className="xl:px-36 lg:px-32 text-gray-800 md:px-20 sm:px-12 max-sm:px-3 py-16 bg-gray-50"
    >
      {/* Header */}
      <div className="grid grid-cols-2 max-lg:grid-cols-1 place-items-center max-md:text-start pb-10 gap-8">
        <div className="hidden-element">
          <h2 className="capitalize text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 py-4">
            Latest Projects
          </h2>
          <p className="text-gray-600">
            Check out some of my latest projects with creative ideas
          </p>
        </div>
        <div className="hidden-element">
          <a
            href="#"
            className="group capitalize text-pink-600 hover:text-white hover:bg-gradient-to-r hover:from-pink-600 hover:to-purple-600 px-6 py-3 border-2 border-pink-600 rounded-full font-semibold transition-all duration-300 hover:shadow-lg inline-flex items-center gap-2"
          >
            see all projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

      {/* Projects List */}
      <div className="space-y-10">
        {projects.map((project, index) => (
          <div
            key={index}
            className={`${project.bgClass} flex py-14 px-14 gap-7 max-sm:px-4 rounded-3xl items-center max-lg:flex-wrap card-hover hidden-element shadow-lg hover:shadow-2xl ${
              project.reverse ? 'flex-row-reverse max-lg:flex-wrap' : ''
            }`}
          >
            <div className="gap-6 flex flex-col flex-1">
              <span
                className={`${project.textClass} font-bold text-sm tracking-wider`}
              >
                {project.category}
              </span>
              <h3 className="text-gray-800 font-bold text-3xl capitalize">
                {project.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {project.description}
              </p>
              <a
                href="#"
                className={`${project.textClass} font-semibold capitalize hover:underline inline-flex items-center gap-2 group`}
              >
                see project
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="flex-1 flex justify-center">
              <img
                src={project.image}
                className="max-w-96 max-sm:w-60 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-500"
                alt={project.title}
              />
            </div>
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
          transform: translateY(-5px);
        }
      `}</style>
    </section>
  );
};

export default Projects;