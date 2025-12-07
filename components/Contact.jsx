"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, MapPin, Clock, ExternalLink, Github, Linkedin } from "lucide-react";
import ResumeModal from './ResumeModal';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1]
    }
  }
};

export default function Contact() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: "c.heryet@outlook.com",
      href: "mailto:c.heryet@outlook.com",
      description: "Preferred contact method"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/cheryet",
      href: "https://www.linkedin.com/in/cheryet/",
      description: "Professional network"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/cheryet",
      href: "https://github.com/cheryet",
      description: "Code repositories"
    }
  ];

  const availability = {
    status: "Available for select opportunities",
    responseTime: "I typically respond within 24 hours",
    location: "Alberta, Canada",
    timezone: "MST/MDT (UTC-7/-6)"
  };

  return (
    <motion.section
      id="contact"
      className="py-12 sm:py-16 md:py-20 lg:py-24 relative"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
      aria-labelledby="contact-heading"
      role="region"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#7349FB]/[0.02] to-transparent dark:via-[#A387FF]/[0.03]" />
      
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div className="text-center mb-16 sm:mb-20 md:mb-24" variants={itemVariants}>
          <h2 id="contact-heading" className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-black dark:text-white mb-4">
            Let's Connect
          </h2>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto px-4 sm:px-0 mt-4 sm:mt-6">
            I'm always interested in discussing exciting projects and opportunities. If you're looking for a skilled full-stack developer, I'd love to hear about what you're building.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Information */}
          <motion.div className="space-y-10 sm:space-y-12" variants={itemVariants}>
            {/* Availability Status */}
            <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#111111]/50 border border-gray-200 dark:border-[#2A2A2D]/50 backdrop-blur-sm shadow-lg shadow-gray-100 dark:shadow-none">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm sm:text-base font-medium text-black dark:text-white">
                  {availability.status}
                </span>
              </div>
              <div className="space-y-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{availability.responseTime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{availability.location} • {availability.timezone}</span>
                </div>
              </div>
            </div>

            {/* About Me */}
            <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#111111]/80 border border-gray-200 dark:border-[#2A2A2D]/50 backdrop-blur-sm shadow-xl shadow-gray-200/60 dark:shadow-lg">
              <h3 className="text-base sm:text-lg font-semibold text-black dark:text-white mb-3">
                About Me
              </h3>
              <div className="space-y-3 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                <p>
                  <span className="font-medium text-black dark:text-white">Experience:</span> 3+ years full-stack development with focus on React ecosystem and building automation systems
                </p>
                <p>
                  <span className="font-medium text-black dark:text-white">Current Status:</span> Open to discussing exciting opportunities
                </p>
                <p>
                  <span className="font-medium text-black dark:text-white">Location:</span> Alberta, Canada - open to remote/hybrid arrangements
                </p>
                <p>
                  <span className="font-medium text-black dark:text-white">Key Strengths:</span> mobile development, scalable web applications, and delivering production-ready solutions
                </p>
                <p>
                  <span className="font-medium text-black dark:text-white">Work Authorization:</span> Canadian citizen, fluent in English - eligible to work in Canada and US (TN visa)
                </p>
              </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12">
              {/* What I'm Looking For */}
              <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#7349FB]/5 to-[#A387FF]/5 dark:from-[#7349FB]/10 dark:to-[#A387FF]/10 border border-[#7349FB]/10 dark:border-[#A387FF]/10">
                <h3 className="text-base sm:text-lg font-semibold text-black dark:text-white mb-3">
                  What I'm Looking For
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#7349FB] dark:bg-[#A387FF]" />
                    Full-stack, Frontend, or Mobile Developer roles
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#7349FB] dark:bg-[#A387FF]" />
                    React, React-Native, JavaScript ecosystems
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#7349FB] dark:bg-[#A387FF]" />
                    Remote or hybrid opportunities
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#7349FB] dark:bg-[#A387FF]" />
                    Growth-focused companies and my next challenge
                  </li>
                </ul>
              </div>

              {/* Resume Section */}
              <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#111111]/80 border border-gray-200 dark:border-[#2A2A2D]/50 backdrop-blur-sm shadow-xl shadow-gray-200/60 dark:shadow-lg">
                <div className="flex items-start gap-3 mb-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#7349FB]/10 dark:bg-[#A387FF]/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#7349FB] dark:text-[#A387FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base sm:text-lg font-semibold text-black dark:text-white mb-1">
                      Resume
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                      Professional background & experience
                    </p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <motion.button
                    onClick={() => setIsResumeModalOpen(true)}
                    className="group w-full flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-[#1C1C1D]/50 hover:bg-gray-100 dark:hover:bg-[#2A2A2D]/50 transition-all duration-200 border border-gray-200/50 dark:border-transparent hover:border-brand/20 dark:hover:border-brand-soft/20"
                    whileHover={{ x: 2 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#7349FB]/10 dark:bg-[#A387FF]/10 flex items-center justify-center group-hover:bg-[#7349FB]/15 dark:group-hover:bg-[#A387FF]/15 transition-colors">
                        <svg className="w-4 h-4 text-[#7349FB] dark:text-[#A387FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-medium text-black dark:text-white">View Online</p>
                        <p className="text-xs text-gray-500 dark:text-gray-500">Interactive web format</p>
                      </div>
                    </div>
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-[#7349FB] dark:group-hover:text-[#A387FF] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.button>
                  
                  <motion.a
                    href="/resume.pdf"
                    download="Corbin_Heryet_Resume.pdf"
                    className="group w-full flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-[#1C1C1D]/50 hover:bg-gray-100 dark:hover:bg-[#2A2A2D]/50 transition-all duration-200 border border-gray-200/50 dark:border-transparent hover:border-brand/20 dark:hover:border-brand-soft/20"
                    whileHover={{ x: 2 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#7349FB]/10 dark:bg-[#A387FF]/10 flex items-center justify-center group-hover:bg-[#7349FB]/15 dark:group-hover:bg-[#A387FF]/15 transition-colors">
                        <svg className="w-4 h-4 text-[#7349FB] dark:text-[#A387FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-medium text-black dark:text-white">Download PDF</p>
                        <p className="text-xs text-gray-500 dark:text-gray-500">ATS-ready format</p>
                      </div>
                    </div>
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-[#7349FB] dark:group-hover:text-[#A387FF] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3" />
                    </svg>
                  </motion.a>
                </div>
              </div>
            </div>

            {/* Contact Methods */}
            <div className="space-y-8">
              <h3 className="text-xl sm:text-2xl font-semibold text-black dark:text-white text-center">
                Get In Touch
              </h3>
              <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-4">
                {contactMethods.map((method, index) => {
                  const IconComponent = method.icon;
                  return (
                    <motion.a
                      key={method.label}
                      href={method.href}
                      target={method.href.startsWith('http') ? '_blank' : undefined}
                      rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="group flex flex-col items-center text-center gap-4 p-4 sm:p-6 rounded-xl bg-gray-50 dark:bg-[#1C1C1D]/50 hover:bg-white hover:shadow-lg dark:hover:bg-[#2A2A2D]/50 transition-all duration-200 border border-gray-200/50 dark:border-transparent hover:border-brand/30 dark:hover:border-brand-soft/20 focus:outline-none focus:ring-2 focus:ring-brand/40 focus:ring-offset-2 shadow-sm hover:shadow-brand/10"
                      whileHover={{ y: -4 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-[#7349FB]/10 dark:bg-[#A387FF]/10 flex items-center justify-center group-hover:bg-[#7349FB]/15 dark:group-hover:bg-[#A387FF]/15 transition-colors duration-200">
                        <IconComponent className="w-6 h-6 text-[#7349FB] dark:text-[#A387FF]" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-center gap-2">
                          <span className="text-base sm:text-lg font-semibold text-black dark:text-white">
                            {method.label}
                          </span>
                          {method.href.startsWith('http') && (
                            <ExternalLink className="w-3 h-3 text-gray-400 group-hover:text-[#7349FB] dark:group-hover:text-[#A387FF] transition-colors" />
                          )}
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                          {method.value}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-500">
                          {method.description}
                        </p>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Resume Modal */}
      <ResumeModal 
        isOpen={isResumeModalOpen} 
        onClose={() => setIsResumeModalOpen(false)} 
      />
    </motion.section>
  );
}