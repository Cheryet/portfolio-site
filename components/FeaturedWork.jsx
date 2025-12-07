"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import ProjectCard from "./ProjectCard";
import CaseStudyModal from "./CaseStudyModal";
import { projects } from "../data/projects";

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

export default function FeaturedWork() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 200);
  };

  return (
    <>
      <motion.section
        className="py-12 sm:py-16 md:py-20 lg:py-24 relative"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        aria-labelledby="projects-heading"
      >
        {/* Subtle background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#7349FB]/[0.02] to-transparent dark:via-[#A387FF]/[0.03]" />
        
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative">
          {/* Section Header */}
          <motion.div className="text-center mb-12 sm:mb-16 md:mb-20" variants={itemVariants}>
            <h2 
              id="projects-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-black dark:text-white mb-3 sm:mb-4"
            >
              Featured Work
            </h2>
            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto px-4 sm:px-0 mt-4 sm:mt-6">
              Four key projects showcasing full-stack development, IoT integration, and scalable solutions
            </p>
          </motion.div>

          {/* Modern 2x2 Grid - Equal prominence for all projects */}
          <motion.div 
            className="grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2 auto-rows-fr"
            variants={itemVariants}
          >
            {projects.slice(0, 4).map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.4, 
                  delay: index * 0.1,
                  ease: "easeOut"
                }}
                className="h-full"
              >
                <ProjectCard 
                  project={project} 
                  onOpen={openModal}
                  featured={index < 2} // First two projects get featured styling
                  priority={index + 1} // Pass priority for visual hierarchy
                />
              </motion.div>
            ))}
          </motion.div>

        </div>
      </motion.section>

      {/* Case Study Modal */}
      <CaseStudyModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </>
  );
}
