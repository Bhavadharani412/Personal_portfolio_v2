import React from "react";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { PROJECTS_DATA } from "../data/portfolioData";
import { ProjectCard } from "./Projects";

interface AllProjectsProps {
  onBack: () => void;
}

export const AllProjects: React.FC<AllProjectsProps> = ({ onBack }) => {
  return (
    <section
      id="all-projects"
      aria-label="All Published Packages"
      className="py-24 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35 }}
        className="mb-10"
      >
        <button
          id="all-projects-back-btn"
          onClick={onBack}
          className="sketch-btn-yellow inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-heading font-extrabold cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </button>
      </motion.div>

      <div className="mb-12">
        <span className="text-xs font-mono-code tracking-wider uppercase text-[#2CBAC9] font-bold">
          COMPLETE ARCHIVE // {PROJECTS_DATA.length} PACKAGES
        </span>
        <h2 className="mt-1 font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[#084463]">
          ALL PROJECTS
        </h2>
        <p className="mt-2 text-sm sm:text-base text-[#084463]/80 max-w-xl">
          Every package I've built — from developer tools and AI backends to distributed collaboration and learning systems.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {PROJECTS_DATA.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};
