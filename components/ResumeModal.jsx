"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

export default function ResumeModal({ isOpen, onClose }) {
  // Handle escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: {
        duration: 0.3,
        ease: [0.16, 1, 0.3, 1]
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.95,
      transition: {
        duration: 0.2,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-[#0D0D0E] rounded-2xl shadow-2xl overflow-hidden"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-[#2A2A2D]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#7349FB]/10 dark:bg-[#A387FF]/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-[#7349FB] dark:text-[#A387FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-black dark:text-white">
                    Resume
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Corbin Heryet - Full-Stack Developer
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Download Button */}
                <a
                  href="/resume.pdf"
                  download="Corbin_Heryet_Resume.pdf"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#7349FB] text-white font-medium hover:bg-[#5f36e6] transition-colors focus:outline-none focus:ring-2 focus:ring-[#7349FB]/40 text-sm"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download PDF
                </a>

                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#2A2A2D] transition-colors focus:outline-none focus:ring-2 focus:ring-[#7349FB]/40"
                  aria-label="Close resume modal"
                >
                  <svg className="w-5 h-5 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              {/* Placeholder Resume Content */}
              <div className="space-y-8">
                {/* Header Section */}
                <div className="text-center pb-6 border-b border-gray-200 dark:border-[#2A2A2D]">
                  <h1 className="text-3xl font-bold text-black dark:text-white mb-2">
                    Corbin Heryet
                  </h1>
                  <p className="text-lg text-[#7349FB] dark:text-[#A387FF] font-medium mb-3">
                    Full-Stack Developer
                  </p>
                  <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                    <span>📧 c.heryet@outlook.com</span>
                    <span>📍 Alberta, Canada</span>
                    <span>🔗 linkedin.com/in/cheryet</span>
                  </div>
                </div>

                {/* Professional Summary */}
                <section>
                  <h2 className="text-xl font-semibold text-black dark:text-white mb-3 flex items-center gap-2">
                    <div className="w-1 h-6 bg-[#7349FB] dark:bg-[#A387FF] rounded-full"></div>
                    Professional Summary
                  </h2>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    Experienced full-stack developer with 3+ years of expertise in React ecosystem, Node.js, and IoT integration. 
                    Proven track record of building scalable web and mobile applications with clean architecture. 
                    Specialized in automation systems and hardware integration with strong problem-solving abilities.
                  </p>
                </section>

                {/* Technical Skills */}
                <section>
                  <h2 className="text-xl font-semibold text-black dark:text-white mb-4 flex items-center gap-2">
                    <div className="w-1 h-6 bg-[#7349FB] dark:bg-[#A387FF] rounded-full"></div>
                    Technical Skills
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h3 className="font-medium text-black dark:text-white mb-2">Frontend</h3>
                      <div className="flex flex-wrap gap-2">
                        {['React', 'Next.js', 'React Native', 'Tailwind CSS', 'Framer Motion'].map(skill => (
                          <span key={skill} className="px-2 py-1 text-xs rounded-full bg-[#7349FB]/10 dark:bg-[#A387FF]/10 text-[#7349FB] dark:text-[#A387FF] border border-[#7349FB]/20 dark:border-[#A387FF]/20">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-medium text-black dark:text-white mb-2">Backend</h3>
                      <div className="flex flex-wrap gap-2">
                        {['Node.js', 'Express', 'AWS Lambda', 'DynamoDB', 'AWS S3'].map(skill => (
                          <span key={skill} className="px-2 py-1 text-xs rounded-full bg-[#7349FB]/10 dark:bg-[#A387FF]/10 text-[#7349FB] dark:text-[#A387FF] border border-[#7349FB]/20 dark:border-[#A387FF]/20">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-medium text-black dark:text-white mb-2">Specialization</h3>
                      <div className="flex flex-wrap gap-2">
                        {['IoT Integration', 'BLE', 'NFC', 'Hardware Integration'].map(skill => (
                          <span key={skill} className="px-2 py-1 text-xs rounded-full bg-[#7349FB]/10 dark:bg-[#A387FF]/10 text-[#7349FB] dark:text-[#A387FF] border border-[#7349FB]/20 dark:border-[#A387FF]/20">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-medium text-black dark:text-white mb-2">Tools</h3>
                      <div className="flex flex-wrap gap-2">
                        {['Git', 'Docker', 'CI/CD', 'AWS'].map(skill => (
                          <span key={skill} className="px-2 py-1 text-xs rounded-full bg-[#7349FB]/10 dark:bg-[#A387FF]/10 text-[#7349FB] dark:text-[#A387FF] border border-[#7349FB]/20 dark:border-[#A387FF]/20">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>

                {/* Experience Placeholder */}
                <section>
                  <h2 className="text-xl font-semibold text-black dark:text-white mb-4 flex items-center gap-2">
                    <div className="w-1 h-6 bg-[#7349FB] dark:bg-[#A387FF] rounded-full"></div>
                    Professional Experience
                  </h2>
                  <div className="space-y-6">
                    <div className="p-4 rounded-lg bg-gray-50 dark:bg-[#1C1C1D] border border-gray-200 dark:border-[#2A2A2D]">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-black dark:text-white">Full-Stack Developer</h3>
                        <span className="text-sm text-gray-600 dark:text-gray-400">2021 - Present</span>
                      </div>
                      <p className="text-[#7349FB] dark:text-[#A387FF] font-medium mb-2">[Your Current Company]</p>
                      <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
                        <li>• Developed and maintained full-stack applications using React and Node.js</li>
                        <li>• Integrated IoT devices and building automation systems</li>
                        <li>• Collaborated with cross-functional teams to deliver production-ready solutions</li>
                        <li>• Implemented responsive designs and optimized application performance</li>
                      </ul>
                    </div>
                  </div>
                </section>

                {/* Education Placeholder */}
                <section>
                  <h2 className="text-xl font-semibold text-black dark:text-white mb-4 flex items-center gap-2">
                    <div className="w-1 h-6 bg-[#7349FB] dark:bg-[#A387FF] rounded-full"></div>
                    Education
                  </h2>
                  <div className="p-4 rounded-lg bg-gray-50 dark:bg-[#1C1C1D] border border-gray-200 dark:border-[#2A2A2D]">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-black dark:text-white">[Your Degree]</h3>
                      <span className="text-sm text-gray-600 dark:text-gray-400">[Year]</span>
                    </div>
                    <p className="text-[#7349FB] dark:text-[#A387FF] font-medium">[Your Institution]</p>
                  </div>
                </section>

                {/* Note */}
                <div className="mt-8 p-4 rounded-lg bg-[#7349FB]/5 dark:bg-[#A387FF]/5 border border-[#7349FB]/20 dark:border-[#A387FF]/20">
                  <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                    📝 This is a placeholder layout. Replace with your actual resume content when ready.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
