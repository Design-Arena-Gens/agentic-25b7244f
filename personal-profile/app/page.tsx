'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const skills = [
    'Full-Stack Development',
    'UI/UX Design',
    'Cloud Architecture',
    'AI/ML Integration',
    'Mobile Development',
    'DevOps & CI/CD'
  ];

  const projects = [
    {
      title: 'Neural Network Platform',
      description: 'AI-powered analytics dashboard with real-time insights',
      tech: 'Python • TensorFlow • React'
    },
    {
      title: 'Quantum Commerce',
      description: 'Next-gen e-commerce platform with AR integration',
      tech: 'Next.js • Three.js • WebGL'
    },
    {
      title: 'Cyber Security Suite',
      description: 'Enterprise-grade security monitoring system',
      tech: 'Go • Kubernetes • PostgreSQL'
    }
  ];

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl transition-all duration-300 ease-out"
          style={{
            left: `${mousePosition.x - 192}px`,
            top: `${mousePosition.y - 192}px`,
          }}
        />
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      {/* Grid Overlay */}
      <div className="fixed inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        {/* Hero Section */}
        <section className={`min-h-screen flex flex-col justify-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-4xl">
            <div className="text-cyan-400 font-mono text-sm mb-4 tracking-wider">
              &gt; INITIALIZING_PROFILE.EXE
            </div>
            <h1 className="text-7xl md:text-9xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
              YOUR NAME
            </h1>
            <p className="text-xl md:text-3xl text-gray-300 mb-8 font-light">
              Software Engineer <span className="text-cyan-400">•</span> Digital Creator <span className="text-cyan-400">•</span> Tech Innovator
            </p>
            <p className="text-gray-400 text-lg max-w-2xl mb-12 leading-relaxed">
              Building the future through code. Specializing in cutting-edge web technologies,
              AI integration, and creating digital experiences that push the boundaries of what's possible.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-semibold overflow-hidden transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/50">
                <span className="relative z-10">View Projects</span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a href="#contact" className="px-8 py-4 border border-cyan-500 rounded-lg font-semibold hover:bg-cyan-500/10 transition-all hover:scale-105">
                Get In Touch
              </a>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex items-start justify-center p-2">
              <div className="w-1 h-2 bg-cyan-400 rounded-full animate-pulse" />
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-20">
          <h2 className="text-5xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              TECH STACK
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {skills.map((skill, index) => (
              <div
                key={skill}
                className="group relative p-6 bg-gray-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-lg hover:border-cyan-400 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg" />
                <div className="relative z-10">
                  <div className="text-cyan-400 text-3xl mb-3">◆</div>
                  <h3 className="text-xl font-semibold mb-2">{skill}</h3>
                  <div className="h-1 w-0 group-hover:w-full bg-gradient-to-r from-cyan-400 to-purple-400 transition-all duration-500" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20">
          <h2 className="text-5xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              FEATURED PROJECTS
            </span>
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="group relative p-8 bg-gray-900/50 backdrop-blur-sm border border-purple-500/30 rounded-xl hover:border-purple-400 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20"
              >
                <div className="absolute top-4 right-4 text-purple-400/50 text-6xl font-bold">
                  0{index + 1}
                </div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-purple-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="text-sm text-cyan-400 font-mono">
                    {project.tech}
                  </div>
                  <div className="mt-6 flex items-center text-purple-400 font-semibold group-hover:translate-x-2 transition-transform">
                    View Project →
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl font-bold mb-12 text-center">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                ABOUT ME
              </span>
            </h2>
            <div className="bg-gray-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-8 md:p-12">
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                I'm a passionate software engineer with a love for creating innovative solutions
                that merge cutting-edge technology with elegant design. My journey in tech started
                over a decade ago, and I've been hooked ever since.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                From building scalable web applications to experimenting with AI and machine learning,
                I thrive on challenges that push me to learn and grow. I believe in writing clean,
                maintainable code and creating experiences that users love.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing to
                open-source projects, or sharing knowledge with the developer community.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-5xl font-bold mb-8">
              <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                LET'S CONNECT
              </span>
            </h2>
            <p className="text-gray-400 text-xl mb-12">
              Have a project in mind? Let's build something amazing together.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="mailto:your.email@example.com" className="group px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg font-semibold hover:scale-105 transition-all hover:shadow-lg hover:shadow-pink-500/50">
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  Email Me
                </span>
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="px-8 py-4 border border-purple-500 rounded-lg font-semibold hover:bg-purple-500/10 transition-all hover:scale-105">
                GitHub
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="px-8 py-4 border border-purple-500 rounded-lg font-semibold hover:bg-purple-500/10 transition-all hover:scale-105">
                LinkedIn
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="px-8 py-4 border border-purple-500 rounded-lg font-semibold hover:bg-purple-500/10 transition-all hover:scale-105">
                Twitter
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 text-center text-gray-500 border-t border-gray-800 mt-20">
          <p className="font-mono text-sm">
            &copy; 2024 YOUR NAME • Built with Next.js & Tailwind CSS
          </p>
          <p className="text-xs mt-2 text-cyan-400/50">
            SYSTEM.STATUS: ONLINE • UPTIME: 99.9%
          </p>
        </footer>
      </div>
    </main>
  );
}
