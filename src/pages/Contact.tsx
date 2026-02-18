import React, { useState, useEffect, useRef } from 'react';
import { Mail, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { toast } from 'react-toastify';

const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll('.hidden-element');
            elements.forEach((el) => {
              el.classList.add('animate-fadeInUp');
              el.classList.remove('hidden-element');
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Configuration EmailJS - Remplace par tes vraies clés
      const serviceId = 'YOUR_SERVICE_ID';
      const templateId = 'YOUR_TEMPLATE_ID';
      const publicKey = 'YOUR_PUBLIC_KEY';

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        publicKey
      );

      toast.success('Message sent successfully! I will get back to you shortly.', {
        position: 'top-right',
        autoClose: 5000,
      });

      setFormData({
        name: '',
        email: '',
        message: '',
      });
    } catch (error) {
      console.error('Email send error:', error);
      toast.error('Failed to send message. Please try again.', {
        position: 'top-right',
        autoClose: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="xl:px-36 lg:px-32 text-gray-800 md:px-20 sm:px-12 xsm:px-6 max-xsm:px-3 py-16"
    >
      <div className="bg-gradient-to-br from-pink-50 to-purple-50 flex w-full py-14 px-14 max-sm:px-6 gap-20 rounded-3xl justify-center max-xl:flex-wrap card-hover shadow-lg hover:shadow-2xl border border-pink-100">
        {/* Left side - Info */}
        <div className="gap-6 flex flex-col hidden-element max-w-md">
          <div className="relative">
            <div className="absolute -inset-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full blur-xl opacity-30 animate-pulse"></div>
            <div className="relative p-4 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl inline-flex">
              <Mail className="w-8 h-8 text-white" />
            </div>
          </div>

          <h2 className="text-gray-900 font-black text-4xl max-sm:text-3xl">
            If you like what you see,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600">
              let's work together.
            </span>
          </h2>

          <p className="text-gray-600 leading-relaxed">
            I bring rapid solutions to make the life of my clients easier. Have
            any question? Reach out to me from this form and I will get back to
            you shortly.
          </p>
        </div>

        {/* Right side - Form */}
        <form
          onSubmit={handleSubmit}
          className="grid w-full max-w-xl gap-5 hidden-element"
        >
          <div className="flex max-sm:flex-col gap-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={isSubmitting}
              placeholder="Name*"
              className="py-4 px-5 rounded-xl outline-none w-full border-2 border-gray-200 focus:border-pink-500 transition-all bg-white disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={isSubmitting}
              placeholder="Email*"
              className="py-4 px-5 rounded-xl outline-none w-full border-2 border-gray-200 focus:border-pink-500 transition-all bg-white disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            />
          </div>

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Message*"
            required
            disabled={isSubmitting}
            rows={6}
            className="py-4 px-5 rounded-xl outline-none w-full border-2 border-gray-200 focus:border-pink-500 transition-all resize-none bg-white disabled:opacity-50 disabled:cursor-not-allowed font-medium"
          ></textarea>

          <div className="grid place-items-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="group relative font-bold py-4 px-10 rounded-full border-2 border-pink-600 text-pink-600 hover:text-white hover:bg-gradient-to-r hover:from-pink-600 hover:to-purple-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-pink-300 transform hover:-translate-y-1 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    Send message
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </span>

              <div className="absolute inset-0 bg-white/20 translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
            </button>
          </div>
        </form>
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

export default Contact;