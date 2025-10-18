'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    setShowContent(true);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-white/90 dark:bg-black/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center animate-slide-in-top">
          <h1 className="text-xl font-bold">MyPortfolio</h1>
          <ul className="flex gap-6 text-sm font-medium">
            <li><a href="#about" className="hover:text-blue-500 transition-colors duration-300">About</a></li>
            <li><a href="#projects" className="hover:text-blue-500 transition-colors duration-300">Projects</a></li>
            <li><a href="#contact" className="hover:text-blue-500 transition-colors duration-300">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Content */}
      <main className={`pt-24 px-6 sm:px-10 max-w-4xl mx-auto transition-opacity duration-1000 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
        {/* Hero */}
        <section className="text-center sm:text-left mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Hi, I'm Naveen Kumar</h2>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300">
            A full-stack developer passionate about building elegant and scalable web apps.
          </p>
        </section>

        {/* About */}
        <section id="about" className="mb-20">
          <h3 className="text-2xl font-semibold mb-4">About Me</h3>
          <p className="text-gray-700 dark:text-gray-300">
            I specialize in building modern web applications using React, Next.js, and Tailwind CSS.
            I enjoy solving complex problems and creating delightful user experiences.
          </p>
        </section>

        {/* Projects */}
        <section id="projects" className="mb-20">
          <h3 className="text-2xl font-semibold mb-4">Projects</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-4 border rounded-lg hover:shadow-lg transition duration-300">
              <h4 className="font-semibold mb-2">Project One</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                A portfolio website built using Next.js and Tailwind CSS.
              </p>
            </div>
            <div className="p-4 border rounded-lg hover:shadow-lg transition duration-300">
              <h4 className="font-semibold mb-2">Project Two</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                A REST API built with Node.js and MongoDB for a blogging platform.
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mb-20">
          <h3 className="text-2xl font-semibold mb-4">Contact</h3>
          <p className="text-gray-700 dark:text-gray-300 mb-2">
            Email: jane.doe@example.com
          </p>
          <p className="text-gray-700 dark:text-gray-300">
            LinkedIn: <a href="https://linkedin.com" target="_blank" className="text-blue-500 hover:underline">jane-doe</a>
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 border-t border-gray-200 dark:border-gray-800">
        <p className="text-sm text-gray-500 dark:text-gray-400">© 2025 Naveen Kumar. All rights reserved.</p>
      </footer>

      {/* Custom Animation Styles */}
      <style jsx global>{`
        @keyframes slide-in-top {
          0% {
            transform: translateY(-100%);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-slide-in-top {
          animation: slide-in-top 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
