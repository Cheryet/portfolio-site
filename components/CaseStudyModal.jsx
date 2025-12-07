"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef } from "react";
import { X, ExternalLink } from "lucide-react";

export default function CaseStudyModal({ project, isOpen, onClose }) {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  // Focus management
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement;
      setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 100);
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
    }
  }, [isOpen]);

  // Escape key handler
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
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

  // Focus trap
  const handleTabKey = (e) => {
    if (!modalRef.current) return;

    const focusableElements = modalRef.current.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.key === 'Tab') {
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    }
  };

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4"
          onKeyDown={handleTabKey}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 backdrop-blur-sm bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            ref={modalRef}
            className="relative w-full max-w-4xl max-h-[95vh] sm:max-h-[90vh] bg-white dark:bg-[#0D0D0E] rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between p-4 sm:p-6 bg-white/95 dark:bg-[#0D0D0E]/95 backdrop-blur-sm border-b border-gray-200 dark:border-[#1C1C1D]">
              <div>
                <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-black dark:text-white leading-tight">
                  {project.title}
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Case Study
                </p>
              </div>
              <button
                ref={closeButtonRef}
                onClick={onClose}
                className="p-2 sm:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#1C1C1D] transition-colors focus:outline-none focus:ring-2 focus:ring-[#7349FB]/40 min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Close modal"
              >
                <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
              </button>
            </div>

            {/* Content */}
            <div className="overflow-y-auto max-h-[calc(95vh-80px)] sm:max-h-[calc(90vh-80px)]">
              <div className="p-4 sm:p-6 pb-8 sm:pb-12 space-y-6 sm:space-y-8">
                {/* Project Image */}
                <div className="aspect-[16/9] rounded-lg sm:rounded-xl overflow-hidden bg-gray-50 dark:bg-[#1C1C1D]">
                  <img
                    src={project.imageSrc}
                    alt={`${project.title} preview`}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-[#7349FB]/10 text-[#7349FB] dark:bg-[#A387FF]/10 dark:text-[#A387FF]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Summary */}
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-black dark:text-white mb-2 sm:mb-3">
                    Overview
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                {/* Problem */}
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-black dark:text-white mb-2 sm:mb-3">
                    Problem
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                    {project.caseStudy.problem}
                  </p>
                </div>

                {/* Role */}
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-black dark:text-white mb-2 sm:mb-3">
                    My Role
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                    {project.caseStudy.role}
                  </p>
                </div>

                {/* Approach */}
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-black dark:text-white mb-2 sm:mb-3">
                    Approach
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                    {project.caseStudy.approach}
                  </p>
                </div>

                {/* Tech Stack */}
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-black dark:text-white mb-2 sm:mb-3">
                    Technology Stack
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                    {project.caseStudy.techStack.map((tech) => (
                      <div
                        key={tech}
                        className="p-2 sm:p-3 rounded-lg bg-gray-50 dark:bg-[#1C1C1D] text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300"
                      >
                        {tech}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Results */}
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-black dark:text-white mb-2 sm:mb-3">
                    Results & Impact
                  </h3>
                  <ul className="space-y-2 sm:space-y-3">
                    {project.caseStudy.results.map((result, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 sm:gap-3 text-sm sm:text-base text-gray-600 dark:text-gray-400"
                      >
                        <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-[#7349FB] dark:bg-[#A387FF] mt-1.5 sm:mt-2 flex-shrink-0" />
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Links */}
                {project.caseStudy.links.length > 0 && (
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-6 sm:pt-8">
                    <h3 className="text-base sm:text-lg font-semibold text-black dark:text-white mb-3 sm:mb-4">
                      Project Links
                    </h3>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                      {project.caseStudy.links.map((link, index) => (
                        <a
                          key={index}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#7349FB] text-white font-medium shadow-lg hover:bg-[#5f36e6] hover:shadow-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#7349FB]/40 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-900 text-sm sm:text-base min-h-[48px]"
                        >
                          {link.label}
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
