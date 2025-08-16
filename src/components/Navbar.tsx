import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const navRef = useRef<HTMLUListElement>(null);
  const [indicatorStyle, setIndicatorStyle] = useState({
    width: 0,
    left: 0,
  });
  const [isDarkBackground, setIsDarkBackground] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => item.href.substring(1));
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            // Set background type based on section
            const lightBackgroundSections = ['projects', 'skills', 'experience', 'education'];
            setIsDarkBackground(!lightBackgroundSections.includes(section));
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Initialize and update indicator position
  useEffect(() => {
    const updateIndicator = () => {
      if (navRef.current) {
        const activeButton = navRef.current.querySelector(`[data-section="${activeSection}"]`) as HTMLElement;
        if (activeButton) {
          // Get position relative to the nav container
          const containerRect = navRef.current.getBoundingClientRect();
          const buttonRect = activeButton.getBoundingClientRect();
          
          // Calculate position relative to the nav container
          const left = buttonRect.left - containerRect.left;
          const width = buttonRect.width;
          
          setIndicatorStyle({
            width: width,
            left: left,
          });
        }
      }
    };

    // Initial setup with delay to ensure DOM is ready
    const timer = setTimeout(updateIndicator, 100);
    
    // Update on resize
    window.addEventListener('resize', updateIndicator);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateIndicator);
    };
  }, [activeSection]);

  // Initial setup on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      if (navRef.current) {
        const homeButton = navRef.current.querySelector(`[data-section="home"]`) as HTMLElement;
        if (homeButton) {
          const containerRect = navRef.current.getBoundingClientRect();
          const buttonRect = homeButton.getBoundingClientRect();
          
          setIndicatorStyle({
            width: buttonRect.width,
            left: buttonRect.left - containerRect.left,
          });
        }
      }
    }, 150);

    return () => clearTimeout(timer);
  }, []);

  const handleNavClick = (href: string) => {
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center">
      <nav>
        <div className={`backdrop-blur-xl rounded-full px-2 py-2 shadow-lg ${
          isDarkBackground 
            ? 'bg-white/10 border border-white/20' 
            : 'bg-gray-900/90 border border-gray-700/50'
        }`}>
          <ul 
            ref={navRef}
            className="flex items-center relative"
            role="menu"
          >
            {/* Animated background indicator */}
            <motion.div
              className={`absolute rounded-full h-10 ${
                isDarkBackground ? 'bg-blue-500/80' : 'bg-blue-600/90'
              }`}
              animate={{
                width: indicatorStyle.width,
                x: indicatorStyle.left,
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
              }}
              style={{ zIndex: 0 }}
            />
            
            {navItems.map((item) => (
              <li key={item.href} className="relative" style={{ zIndex: 10 }}>
                <button
                  data-section={item.href.substring(1)}
                  onClick={() => handleNavClick(item.href)}
                  className={`
                    px-6 py-2 text-sm font-medium transition-colors duration-200 rounded-full relative
                    ${activeSection === item.href.substring(1) 
                      ? 'text-white' 
                      : isDarkBackground 
                        ? 'text-gray-300 hover:text-white'
                        : 'text-gray-200 hover:text-white'
                    }
                  `}
                  aria-label={`Navigate to ${item.label}`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Navbar; 