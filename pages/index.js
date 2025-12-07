import { useState, useEffect } from 'react';
import Head from 'next/head';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { useTheme } from 'next-themes';
import { ArrowDownTrayIcon, MoonIcon, SunIcon } from '@heroicons/react/24/outline';
import HeroScene from '../components/HeroScene';
import NeuralSkillsSection from '../components/NeuralSkillsSection';
import FeaturedWork from '../components/FeaturedWork';
import Contact from '../components/Contact';
import TypewriterEffect from '../components/TypewriterEffect';
import FloatingCode from '../components/FloatingCode';
import KonamiCode from '../components/KonamiCode';
import ResumeModal from '../components/ResumeModal';
import ScrollProgress from '../components/ScrollProgress';
import ParticleField from '../components/ParticleField';
import TerminalLoader from '../components/TerminalLoader';

export default function Home() {
  const { theme, systemTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Enhanced smooth scrolling with offset
  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      const offsetTop = target.offsetTop - 32; // 2rem offset
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  const resolvedTheme = theme === 'system' ? systemTheme : theme;

  const toggleTheme = () => {
    if (!mounted) return;
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  const heroContainer = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.1
      }
    }
  };

  const heroItem = {
    hidden: { 
      opacity: 0, 
      y: 20,
      // Force GPU acceleration
      transform: "translateZ(0)"
    },
    visible: {
      opacity: 1,
      y: 0,
      transform: "translateZ(0)",
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.4, // Faster on mobile
        ease: "easeOut" // Simpler easing for better performance
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.98, // Less dramatic scaling for mobile
      transform: "translateZ(0)"
    },
    visible: {
      opacity: 1,
      scale: 1,
      transform: "translateZ(0)",
      transition: {
        delay: shouldReduceMotion ? 0 : 0.1, // Reduced delay
        duration: shouldReduceMotion ? 0.01 : 0.3, // Faster duration
        ease: "easeOut"
      }
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <TerminalLoader 
            key="terminal-loader"
            onComplete={() => setIsLoading(false)} 
          />
        )}
      </AnimatePresence>

      <Head>
        <title>Corbin Heryet - Full-Stack Developer | React, Node.js, IoT Expert</title>
        <meta name="description" content="Experienced full-stack developer specializing in React, Node.js, and IoT integration. Building scalable web and mobile applications with clean architecture. Based in Alberta, Canada." />
        <meta name="keywords" content="full-stack developer, React developer, Node.js, IoT, mobile development, web development, Alberta, Canada" />
        <meta name="author" content="Corbin Heryet" />
        <meta property="og:title" content="Corbin Heryet - Full-Stack Developer" />
        <meta property="og:description" content="Experienced full-stack developer specializing in React, Node.js, and IoT integration." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cheryet.dev/cheryet.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Corbin Heryet - Full-Stack Developer Portfolio" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://cheryet.dev/cheryet.png" />
        <meta name="twitter:image:alt" content="Corbin Heryet - Full-Stack Developer Portfolio" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://cheryet.dev" />
        <link rel="icon" type="image/png" href="/code.png" />
        <link rel="shortcut icon" type="image/png" href="/code.png" />
        
        {/* Structured Data - JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": "https://cheryet.dev/#person",
                  "name": "Corbin Heryet",
                  "givenName": "Corbin",
                  "familyName": "Heryet",
                  "jobTitle": "Full-Stack Developer",
                  "description": "Experienced full-stack developer specializing in React, Node.js, and IoT integration. Building scalable web and mobile applications with clean architecture.",
                  "url": "https://cheryet.dev",
                  "image": "https://cheryet.dev/cheryet.png",
                  "sameAs": [
                    "https://linkedin.com/in/corbinheryet",
                    "https://github.com/Cheryet"
                  ],
                  "address": {
                    "@type": "PostalAddress",
                    "addressRegion": "Alberta",
                    "addressCountry": "Canada"
                  },
                  "knowsAbout": [
                    "JavaScript",
                    "React",
                    "React Native", 
                    "Node.js",
                    "Next.js",
                    "TypeScript",
                    "AWS",
                    "PostgreSQL",
                    "IoT Integration",
                    "Bluetooth Low Energy",
                    "NFC",
                    "Full-Stack Development",
                    "Mobile Development",
                    "Cloud Architecture"
                  ],
                  "hasOccupation": {
                    "@type": "Occupation",
                    "name": "Full-Stack Developer",
                    "occupationLocation": {
                      "@type": "Country",
                      "name": "Canada"
                    },
                    "skills": [
                      "React Development",
                      "Node.js Development", 
                      "IoT Integration",
                      "Mobile App Development",
                      "Cloud Architecture",
                      "Database Design",
                      "API Development"
                    ]
                  }
                },
                {
                  "@type": "WebSite",
                  "@id": "https://cheryet.dev/#website",
                  "url": "https://cheryet.dev",
                  "name": "Corbin Heryet - Full-Stack Developer Portfolio",
                  "description": "Professional portfolio showcasing full-stack development expertise in React, Node.js, and IoT integration.",
                  "publisher": {
                    "@id": "https://cheryet.dev/#person"
                  },
                  "inLanguage": "en-US",
                  "copyrightYear": new Date().getFullYear(),
                  "copyrightHolder": {
                    "@id": "https://cheryet.dev/#person"
                  }
                },
                {
                  "@type": "WebPage",
                  "@id": "https://cheryet.dev/#webpage",
                  "url": "https://cheryet.dev",
                  "name": "Corbin Heryet - Full-Stack Developer | React, Node.js, IoT Expert",
                  "description": "Experienced full-stack developer specializing in React, Node.js, and IoT integration. Building scalable web and mobile applications with clean architecture. Based in Alberta, Canada.",
                  "isPartOf": {
                    "@id": "https://cheryet.dev/#website"
                  },
                  "about": {
                    "@id": "https://cheryet.dev/#person"
                  },
                  "primaryImageOfPage": {
                    "@type": "ImageObject",
                    "url": "https://cheryet.dev/cheryet.png",
                    "width": 1200,
                    "height": 630
                  },
                  "datePublished": "2024-01-01",
                  "dateModified": new Date().toISOString().split('T')[0],
                  "breadcrumb": {
                    "@type": "BreadcrumbList",
                    "itemListElement": [
                      {
                        "@type": "ListItem",
                        "position": 1,
                        "name": "Home",
                        "item": "https://cheryet.dev"
                      }
                    ]
                  }
                },
                {
                  "@type": "ProfessionalService",
                  "@id": "https://cheryet.dev/#service",
                  "name": "Full-Stack Development Services",
                  "description": "Professional web and mobile application development services specializing in React, Node.js, and IoT integration.",
                  "provider": {
                    "@id": "https://cheryet.dev/#person"
                  },
                  "areaServed": {
                    "@type": "Country",
                    "name": "Canada"
                  },
                  "serviceType": [
                    "Web Application Development",
                    "Mobile App Development", 
                    "IoT Integration",
                    "Cloud Architecture",
                    "API Development",
                    "Database Design"
                  ],
                  "offers": {
                    "@type": "Offer",
                    "description": "Custom full-stack development solutions",
                    "availability": "https://schema.org/InStock"
                  }
                }
              ]
            })
          }}
        />
      </Head>

      {/* Skip Navigation */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-brand text-white px-4 py-2 rounded-md z-50 focus:outline-none focus:ring-2 focus:ring-brand/40"
      >
        Skip to main content
      </a>
      
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ 
            duration: 0.8, 
            ease: [0.16, 1, 0.3, 1],
            staggerChildren: 0.1
          }}
        >
          <ParticleField />
          <FloatingCode />
          <ScrollProgress />
          <KonamiCode />
          
          <main id="main-content" className="min-h-screen bg-transparent text-text-primary dark:bg-surface-dark dark:text-text-inverse transition-colors duration-300 relative z-10" role="main">
        <motion.section className="relative overflow-hidden bg-white/60 dark:bg-transparent backdrop-blur-sm" initial="hidden" animate="visible" variants={heroContainer} aria-label="Hero section">
          <div className="absolute inset-y-0 left-0 w-1/2 -skew-y-6 bg-gradient-to-br from-brand/20 via-brand/5 to-transparent blur-3xl dark:from-brand-soft/20" aria-hidden="true" />
          <div className="absolute inset-y-0 right-0 w-1/3 skew-y-12 bg-gradient-to-bl from-brand-soft/15 via-transparent to-transparent blur-2xl" aria-hidden="true" />
          <div className="container py-20 sm:py-24 md:py-28 lg:py-32">
            {/* Mobile & Desktop: Unified layout */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-[0.4em] text-text-muted/70 dark:text-text-inverse/60">Portfolio</p>
                <div className="flex items-center justify-between mt-1 sm:mt-2">
                  <p className="text-xl sm:text-2xl font-semibold text-text-primary dark:text-text-inverse">Corbin Heryet</p>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="sm:hidden inline-flex items-center gap-2 rounded-full border border-gray-300 dark:border-border-dark px-3 py-2 text-sm font-medium text-gray-700 dark:text-text-inverse hover:bg-white hover:shadow-lg dark:hover:bg-gray-800 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand/40 bg-white/80 dark:bg-transparent backdrop-blur-sm shadow-sm"
                    aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
                  >
                    {mounted && resolvedTheme === 'dark' ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={toggleTheme}
                className="hidden sm:inline-flex items-center gap-2 rounded-full border border-gray-300 dark:border-border-dark px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-text-inverse hover:bg-white hover:shadow-lg dark:hover:bg-gray-800 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand/40 bg-white/80 dark:bg-transparent backdrop-blur-sm shadow-sm"
                aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
              >
                {mounted && resolvedTheme === 'dark' ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
                <span>{mounted && resolvedTheme === 'dark' ? 'Light' : 'Dark'} Mode</span>
              </button>
            </div>

            <div className="mt-16 sm:mt-20 md:mt-24 grid gap-16 sm:gap-20 md:gap-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)] lg:items-center">
              <motion.div className="space-y-8 sm:space-y-10 md:space-y-12 max-w-3xl" variants={heroItem}>
                <div className="space-y-6 sm:space-y-8">
                  <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.4em] text-text-muted/70 dark:text-text-inverse/60">Web & Mobile Developer</p>
                  <h1 className="font-display text-3xl sm:text-4xl md:text-[3.2rem] lg:text-hero-h1 leading-[1.1] text-balance max-w-2xl">
                    <span className="block">Full-Stack Developer</span>
                    <span className="block text-gray-600 dark:text-gray-400">specializing in </span>
                    <TypewriterEffect />
                  </h1>
                  <p className="max-w-2xl font-body text-lg sm:text-xl text-text-muted dark:text-text-inverse/80 leading-relaxed">
                    I deliver scalable, production-ready software with a focus on clean architecture, performance, and exceptional user experience.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-5">
                  <motion.a
                    href="#projects"
                    onClick={(e) => handleSmoothScroll(e, 'projects')}
                    className="group inline-flex items-center justify-center gap-3 rounded-full bg-brand px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-semibold text-white shadow-brand-lg hover:bg-brand/90 focus:outline-none focus:ring-2 focus:ring-brand/40 focus:ring-offset-2 transition-colors"
                    whileHover={{ y: -2 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    aria-label="View my work and projects"
                  >
                    View My Work
                    <ArrowDownTrayIcon className="h-5 w-5 transition-transform duration-200 group-hover:translate-y-0.5" />
                  </motion.a>
                  <motion.button
                    onClick={() => setIsResumeModalOpen(true)}
                    className="inline-flex items-center justify-center gap-3 rounded-full border border-brand/60 px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-semibold text-brand dark:border-brand-soft dark:text-brand-soft hover:bg-brand/5 dark:hover:bg-brand-soft/5 focus:outline-none focus:ring-2 focus:ring-brand/40 focus:ring-offset-2 transition-colors"
                    whileHover={{ y: -2 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    aria-label="View my resume"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Resume
                  </motion.button>
                </div>
              </motion.div>

              <motion.div className="w-full" variants={cardVariants}>
                <HeroScene className="mx-auto" />
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Neural Skills Section */}
        <NeuralSkillsSection />

        {/* Featured Work Section */}
        <section id="projects" aria-labelledby="projects-heading">
          <FeaturedWork />
        </section>

        {/* Contact Section */}
        <Contact />

        {/* Resume Modal */}
        <ResumeModal 
          isOpen={isResumeModalOpen} 
          onClose={() => setIsResumeModalOpen(false)} 
        />
      </main>
        </motion.div>
      )}
    </>
  );
}
