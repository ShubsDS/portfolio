import { useEffect, useMemo, useState } from 'react';
// Removed framer-motion to eliminate initial loading animations
import { Github, Linkedin } from 'lucide-react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import type { Container, ISourceOptions } from '@tsparticles/engine';

const HeroSection = () => {
  const [init, setInit] = useState(false);

  // Initialize particles engine once
  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesLoaded = async (container?: Container): Promise<void> => {
    console.log(container);
  };

  const options: ISourceOptions = useMemo(
    () => ({
      background: {
        color: {
          value: "transparent",
        },
      },
      fullScreen: {
        enable: false,
        zIndex: 0,
      },
      fpsLimit: 60, // Reduced from 120 for better performance
      interactivity: {
        events: {
          onClick: {
            enable: false,
          },
          onHover: {
            enable: true,
            mode: "grab",
          },
        },
        modes: {
          grab: {
            distance: 100, // Reduced from 140
            links: {
              opacity: 0.6, // Reduced from 0.8
            },
          },
        },
      },
      particles: {
        color: {
          value: "#64748b",
        },
        links: {
          color: "#475569",
          distance: 100, // Reduced from 120
          enable: true,
          opacity: 0.3, // Reduced from 0.4
          width: 1,
        },
        move: {
          direction: "none",
          enable: true,
          outModes: {
            default: "bounce",
          },
          random: false,
          speed: 0.3, // Reduced from 0.5
          straight: false,
        },
        number: {
          density: {
            enable: true,
          },
          value: 80, // Reduced from 180 - major performance improvement
        },
        opacity: {
          value: 0.5,
        },
        shape: {
          type: "circle",
        },
        size: {
          value: { min: 1, max: 3 },
        },
      },
      detectRetina: true,
    }),
    [],
  );

  return (
    <section 
      id="home" 
      className="relative py-16 px-8 text-center min-h-screen flex items-center overflow-hidden isolate"
      style={{
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 50%, #020617 100%)'
      }}
    >
      {/* Animated Network Background - Contained to Hero Section Only */}
      {init && (
        <div 
          className="absolute inset-0 z-0"
          style={{
            clipPath: 'inset(0)',
            isolation: 'isolate'
          }}
        >
          <Particles
            id="tsparticles"
            particlesLoaded={particlesLoaded}
            options={options}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: 0,
              contain: 'layout style paint'
            }}
          />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="space-y-8">
          {/* Portrait Image */}
          <div>
            <img
              src="/assets/portrait.svg"
              alt="Shubhrangshu Debsarkar portrait"
              className="rounded-full w-32 h-32 mx-auto object-cover border-4 border-blue-500/30 shadow-2xl"
            />
          </div>

          {/* Intro Heading */}
          <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Hello, I'm{' '}
            <span className="text-blue-400">Shubhrangshu Debsarkar</span>.
          </h1>

          {/* Intro Paragraph */}
          <p className="mt-8 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed text-gray-300">
            I'm a software engineer at{' '}
            <a 
              href="https://www.humanforce.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 transition-colors font-medium underline decoration-blue-400/30 hover:decoration-blue-300"
            >
              Humanforce
            </a>
            {' '}in the platform team. I build and maintain full-stack systems that help organizations manage their workforce effectively.
          </p>

          {/* Social Links */}
          <div className="flex justify-center gap-4 mt-8">
            <a
              href="https://github.com/shubhrangshu"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="group flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:bg-white/20 hover:border-white/30 transition-all duration-200"
            >
              <Github className="w-5 h-5 text-white" />
              <span className="text-white font-medium">GitHub</span>
            </a>
            
            <a
              href="https://linkedin.com/in/shubhrangshu"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="group flex items-center gap-2 px-6 py-3 bg-blue-600/20 backdrop-blur-sm rounded-full border border-blue-400/30 hover:bg-blue-600/30 hover:border-blue-400/50 transition-all duration-200"
            >
              <Linkedin className="w-5 h-5 text-blue-400" />
              <span className="text-blue-400 font-medium">LinkedIn</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection; 