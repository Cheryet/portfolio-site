"use client";

import { motion } from "framer-motion";

export default function ProjectCard({ project, onOpen, featured = false, priority = 1 }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen(project);
    }
  };

  return (
    <motion.article
      className="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-900 shadow-lg shadow-gray-200/20 dark:shadow-black/20 border border-gray-200 dark:border-gray-700 hover:border-[#7349FB] dark:hover:border-[#A387FF] transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#7349FB] focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-900 hover:shadow-xl hover:shadow-[#7349FB]/10"
      tabIndex={0}
      role="article"
      aria-label={`${project.title} project case study`}
      onClick={() => onOpen(project)}
      onKeyDown={handleKeyDown}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      
      {/* Professional branded header bar - compact and efficient */}
      <div className="relative overflow-hidden h-20 sm:h-24 rounded-t-2xl bg-gradient-to-r from-[#7349FB] to-[#A387FF] group-hover:from-[#6B46C1] group-hover:to-[#9333EA] transition-all duration-300">
        
        {/* Subtle pattern overlay optimized for bar */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Ccircle cx='20' cy='20' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        
        {/* Horizontal bar content layout */}
        <div className="absolute inset-0 flex items-center justify-between px-4 sm:px-6">
          {/* Left section - Project info */}
          <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
            {/* Technology icon */}
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
              {project.tags.includes('React Native') || project.tags.includes('Mobile') ? (
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              ) : project.tags.includes('AWS') || project.tags.includes('Cloud') ? (
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              ) : project.tags.includes('NFC') || project.tags.includes('BLE') ? (
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 717.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                </svg>
              ) : (
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              )}
            </div>
            
            {/* Project title and type */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-white/70 bg-white/10 px-2 py-0.5 rounded-full">
                  #{priority}
                </span>
                {featured && (
                  <span className="text-xs font-medium text-white/80 bg-white/20 px-2 py-0.5 rounded-full">
                    Featured
                  </span>
                )}
              </div>
              <h3 className={`font-bold text-white leading-tight truncate ${
                priority <= 2 ? 'text-base sm:text-lg' : 'text-sm sm:text-base'
              }`}>
                {project.title}
              </h3>
            </div>
          </div>
          
          {/* Right section - Status indicator */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-2 h-2 rounded-full bg-white/60 animate-pulse" />
            <span className="text-xs font-medium text-white/80 uppercase tracking-wider hidden sm:block">
              {project.tags[0]}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className={`relative space-y-3 sm:space-y-4 ${
        featured ? 'p-6 sm:p-8' : 'p-4 sm:p-6'
      }`}>
        {/* Metrics badge */}
        {project.metrics.length > 0 && (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-medium text-green-600 dark:text-green-400">
                {project.metrics[0]}
              </span>
            </div>
          </div>
        )}

        {/* Project summary */}
        <div className="space-y-3">
          <p className={`text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-2 ${
            featured ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'
          }`}>
            {project.summary}
          </p>
          <h4 className="text-sm font-medium text-gray-900 dark:text-white">Key Technologies</h4>
        </div>
        
        {/* Tech stack pills */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, featured ? 4 : 3).map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-full bg-[#7349FB]/10 dark:bg-[#A387FF]/10 text-[#7349FB] dark:text-[#A387FF] font-medium border border-[#7349FB]/20 dark:border-[#A387FF]/20"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Enhanced CTA */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-[#2A2A2D]">
          <button
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#7349FB] dark:text-[#A387FF] hover:gap-3 transition-all duration-200 group/btn"
            onClick={(e) => {
              e.stopPropagation();
              onOpen(project);
            }}
          >
            <span>View Case Study</span>
            <svg className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
          
          {project.metrics.length > 1 && (
            <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-500">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
              <span>+{project.metrics.length - 1} insights</span>
            </div>
          )}
        </div>
      </div>

      {/* Enhanced border glow on hover */}
      <div className="absolute inset-0 rounded-2xl ring-1 ring-[#7349FB]/30 dark:ring-[#A387FF]/30 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />
    </motion.article>
  );
}
