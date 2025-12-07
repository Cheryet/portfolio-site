"use client";

import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { 
  HomeIcon, 
  CodeBracketIcon, 
  WrenchScrewdriverIcon,
  ExclamationTriangleIcon 
} from '@heroicons/react/24/outline';

export default function Custom404() {
  const { theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [glitchText, setGlitchText] = useState('404');

  // Handle hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  // Fun glitch effect for the 404 text
  useEffect(() => {
    const glitchChars = ['4', '0', '4', '?', '#', '@', '!', '4', '0', '4'];
    let glitchInterval;

    const startGlitch = () => {
      let iterations = 0;
      glitchInterval = setInterval(() => {
        setGlitchText(prev => {
          if (iterations < 3) {
            // Random glitch characters
            return glitchChars[Math.floor(Math.random() * glitchChars.length)] +
                   glitchChars[Math.floor(Math.random() * glitchChars.length)] +
                   glitchChars[Math.floor(Math.random() * glitchChars.length)];
          } else {
            // Return to normal
            clearInterval(glitchInterval);
            setTimeout(() => startGlitch(), 3000 + Math.random() * 2000);
            return '404';
          }
        });
        iterations++;
      }, 100);
    };

    const timeout = setTimeout(() => startGlitch(), 2000);
    return () => {
      clearTimeout(timeout);
      clearInterval(glitchInterval);
    };
  }, []);

  const isDarkMode = theme === 'dark' || (theme === 'system' && systemTheme === 'dark');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      rotate: [-5, 5, -5],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  if (!mounted) return null;

  return (
    <>
      <Head>
        <title>404 - Page Not Found | Corbin Heryet</title>
        <meta name="description" content="Oops! This page seems to have wandered off into the digital void. Let's get you back on track." />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="icon" type="image/png" href="/code.png" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-20 left-10 w-20 h-20 bg-brand/10 rounded-full blur-xl"
            variants={floatingVariants}
            animate="animate"
          />
          <motion.div
            className="absolute top-40 right-20 w-32 h-32 bg-purple-400/10 rounded-full blur-xl"
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 1 }}
          />
          <motion.div
            className="absolute bottom-20 left-1/4 w-24 h-24 bg-blue-400/10 rounded-full blur-xl"
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 2 }}
          />
        </div>

        <motion.div
          className="max-w-2xl mx-auto text-center relative z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Glitchy 404 */}
          <motion.div
            className="mb-8"
            variants={itemVariants}
          >
            <div className="relative inline-block">
              <h1 className="text-8xl sm:text-9xl font-bold font-mono text-brand dark:text-brand-soft select-none">
                {glitchText}
              </h1>
              {/* Glitch overlay effect */}
              <div className="absolute inset-0 text-8xl sm:text-9xl font-bold font-mono text-red-500 opacity-20 animate-pulse">
                {glitchText}
              </div>
            </div>
          </motion.div>

          {/* Error message with code theme */}
          <motion.div
            className="mb-8 bg-gray-900 dark:bg-gray-800 rounded-lg p-6 text-left font-mono text-sm border border-gray-700"
            variants={itemVariants}
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="flex gap-1">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <span className="text-gray-400">terminal</span>
            </div>
            <div className="space-y-1">
              <div className="text-gray-400">
                <span className="text-green-400">corbin@portfolio</span>
                <span className="text-white">:</span>
                <span className="text-blue-400">~</span>
                <span className="text-white">$ </span>
                <span className="text-white">find page --name "{typeof window !== 'undefined' ? window.location.pathname : '/unknown'}"</span>
              </div>
              <div className="text-red-400 flex items-center gap-2">
                <ExclamationTriangleIcon className="w-4 h-4" />
                find: page not found in current directory
              </div>
              <div className="text-gray-400">
                <span className="text-green-400">corbin@portfolio</span>
                <span className="text-white">:</span>
                <span className="text-blue-400">~</span>
                <span className="text-white">$ </span>
                <span className="text-yellow-400">// Maybe try a different path?</span>
              </div>
            </div>
          </motion.div>

          {/* Fun message */}
          <motion.div
            className="mb-8 space-y-4"
            variants={itemVariants}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Oops! This page took an unexpected detour
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-md mx-auto">
              Looks like this URL wandered off into the digital void. Don't worry, even the best developers encounter bugs! 🐛
            </p>
          </motion.div>

          {/* Navigation options */}
          <motion.div
            className="grid sm:grid-cols-3 gap-4 mb-8"
            variants={itemVariants}
          >
            <Link href="/" className="group">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:border-brand dark:hover:border-brand-soft transition-all duration-200 hover:shadow-lg hover:shadow-brand/10">
                <HomeIcon className="w-8 h-8 text-brand dark:text-brand-soft mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Go Home</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Back to safety</p>
              </div>
            </Link>

            <Link href="/#skills" className="group">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:border-brand dark:hover:border-brand-soft transition-all duration-200 hover:shadow-lg hover:shadow-brand/10">
                <CodeBracketIcon className="w-8 h-8 text-brand dark:text-brand-soft mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">My Skills</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">See what I do</p>
              </div>
            </Link>

            <Link href="/#projects" className="group">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:border-brand dark:hover:border-brand-soft transition-all duration-200 hover:shadow-lg hover:shadow-brand/10">
                <WrenchScrewdriverIcon className="w-8 h-8 text-brand dark:text-brand-soft mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">My Work</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Check out projects</p>
              </div>
            </Link>
          </motion.div>

          {/* Fun developer joke */}
          <motion.div
            className="bg-brand/5 dark:bg-brand-soft/5 rounded-lg p-4 border border-brand/20 dark:border-brand-soft/20"
            variants={itemVariants}
          >
            <p className="text-sm text-gray-700 dark:text-gray-300 italic">
              "There are only 10 types of people in the world: those who understand binary and those who don't... 
              and apparently those who end up on 404 pages!" 😄
            </p>
          </motion.div>

          {/* Back button */}
          <motion.div
            className="mt-8"
            variants={itemVariants}
          >
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand hover:bg-brand/90 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-brand/40 focus:ring-offset-2"
            >
              ← Go Back
            </button>
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}
