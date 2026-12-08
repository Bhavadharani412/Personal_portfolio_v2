import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Github, ExternalLink, BookOpen, Plus, Minus, ArrowUpRight } from "lucide-react";
import { PROJECTS_DATA } from "../data/portfolioData";
import { Project } from "../types";
import { trackEvent } from "../utils/analytics";
import {
  DoodleCube,
  DoodleCurvedArrow,
  DoodlePaperclip,
  DoodleStar,
  SquiggleUnderline,
} from "./Doodles";

const PACKAGE_VERSIONS: Record<string, string> = {
  webtrack: "v1.2.0",
  "collaborative-text-editor": "v1.1.0",
  "talentgraph-ai": "v1.0.0",
  skillos: "v3.0.0",
  jewelflow: "v1.4.0",
  "digital-twin-portfolio": "v2.0.0",
  "ai-notes-generator": "v1.0.2",
  "dev-explain-ai": "v1.3.0",
};

const PACKAGE_SLUGS: Record<string, string> = {
  webtrack: "@bhavadharani/webtrack",
  "collaborative-text-editor": "@bhavadharani/collaborative-editor",
  "talentgraph-ai": "@bhavadharani/talentgraph-ai",
  skillos: "@bhavadharani/skillos",
  jewelflow: "@bhavadharani/jewelflow",
  "digital-twin-portfolio": "@bhavadharani/digital-twin-portfolio",
  "ai-notes-generator": "@bhavadharani/ai-notes-generator",
  "dev-explain-ai": "@bhavadharani/dev-explain-ai",
};

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const [expandedSpec, setExpandedSpec] = useState(false);

  const tintStyles = [
    {
      headerBg: "linear-gradient(145deg, rgba(255, 198, 79, 0.34) 0%, rgba(255, 246, 217, 0.9) 100%)",
      cubeTop: "#FFC64F",
      cubeRight: "#6BB9D4",
      versionBg: "#6BB9D4",
      badgeBg: "#FFC64F",
    },
    {
      headerBg: "linear-gradient(145deg, rgba(107, 185, 212, 0.42) 0%, rgba(255, 252, 240, 0.92) 100%)",
      cubeTop: "#6BB9D4",
      cubeRight: "#2CBAC9",
      versionBg: "#2CBAC9",
      badgeBg: "#FFFCF0",
    },
    {
      headerBg: "linear-gradient(145deg, rgba(44, 186, 201, 0.28) 0%, rgba(255, 252, 240, 0.95) 100%)",
      cubeTop: "#FFFCF0",
      cubeRight: "#2CBAC9",
      versionBg: "#6BB9D4",
      badgeBg: "#FFC64F",
    },
  ];

  const theme = tintStyles[index % 3];
  const pkgName = PACKAGE_SLUGS[project.id] || `@bhavadharani/${project.id}`;
  const pkgVersion = PACKAGE_VERSIONS[project.id] || "v1.0.0";

  return (
    <motion.article
      key={project.id}
      id={`project-${project.id}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.06 }}
      onClick={() => trackEvent("project_view", { title: project.title }, project.id)}
      className="relative sketch-card flex flex-col justify-between overflow-visible hover:-translate-y-1 transition-transform"
    >
      {/* Featured Paperclip & Star on First Package Box */}
      {index === 0 && (
        <>
          <div className="absolute -top-5 left-5 -rotate-12 z-20 pointer-events-none">
            <DoodlePaperclip className="w-7 h-9" />
          </div>
          <div className="absolute top-3.5 right-3.5 z-20 pointer-events-none">
            <DoodleStar className="w-6 h-6 rotate-12" />
          </div>
        </>
      )}

      <div>
        {/* Illustrated Package Box Header */}
        <div
          className="relative px-6 pt-7 pb-5 border-b-2 border-[#084463] rounded-t-[20px] flex flex-col items-center text-center"
          style={{ background: theme.headerBg }}
        >
          <DoodleCube
            className="w-16 h-16 drop-shadow-[2px_3px_0_rgba(8,68,99,0.15)] transition-transform duration-200 group-hover:scale-105"
            topColor={theme.cubeTop}
            leftColor="#FFFCF0"
            rightColor={theme.cubeRight}
          />

          <span className="mt-2.5 text-[11px] font-mono-code font-bold text-[#084463]/75">
            {project.category}
          </span>
        </div>

        {/* Package Body */}
        <div className="p-5 sm:p-6 space-y-3.5">
          {/* Package Name */}
          <h3 className="font-mono-code text-base sm:text-lg font-extrabold text-[#084463] break-words leading-snug">
            {pkgName}
          </h3>

          {/* Sticker Labels Row: Version + Architecture Badge */}
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="px-2.5 py-0.5 rounded-full font-mono-code text-[11px] font-bold text-[#084463] border-2 border-[#084463]"
              style={{ backgroundColor: `${theme.versionBg}66` }}
            >
              {pkgVersion}
            </span>
            <span
              className="px-2.5 py-0.5 rounded-full font-mono-code text-[10px] font-extrabold uppercase tracking-wider text-[#084463] border-2 border-[#084463]"
              style={{ backgroundColor: theme.badgeBg }}
            >
              {project.architecturePreview.badge}
            </span>
          </div>

          {/* Concise Package Summary */}
          <p className="text-xs sm:text-sm text-[#084463]/90 leading-relaxed">
            {project.solution}
          </p>

          {/* Expandable "Why & Architecture" Note */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setExpandedSpec((prev) => !prev);
            }}
            className="text-xs font-mono-code font-bold text-[#2CBAC9] hover:text-[#084463] underline underline-offset-4 cursor-pointer"
          >
            {expandedSpec ? "− Hide problem & execution flow" : "+ Inspect problem & architecture"}
          </button>

          <AnimatePresence>
            {expandedSpec && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden space-y-2.5 pt-1"
              >
                <div className="p-3 rounded-xl bg-[#FFF6D9] border-2 border-[#084463]/40 text-xs text-[#084463]/90 leading-relaxed">
                  <strong className="block font-mono-code text-[10px] uppercase text-[#084463] mb-0.5">
                    PROBLEM SOLVED:
                  </strong>
                  {project.problem}
                </div>
                <div className="p-3 rounded-xl bg-[#6BB9D4]/20 border-2 border-[#084463]/35 text-[11px] font-mono-code text-[#084463]">
                  <strong className="block text-[10px] uppercase mb-1">
                    EXECUTION FLOW:
                  </strong>
                  {project.architecturePreview.executionFlow.join(" → ")}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Dependencies / Tech Stack Chips */}
          <div className="pt-1">
            <div className="text-[10px] font-mono-code uppercase tracking-wider text-[#084463]/65 font-bold mb-1.5">
              dependencies:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 text-[11px] font-mono-code font-semibold bg-[#FFF6D9] text-[#084463] border border-[#084463]/50 rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Package Action Links Footer */}
      <div className="px-5 py-3.5 bg-[#FFF6D9]/75 border-t-2 border-[#084463] rounded-b-[20px] flex flex-wrap items-center gap-2">
        {project.links.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => {
              e.stopPropagation();
              trackEvent("github_click", { project: project.id }, project.id);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-heading font-bold bg-[#084463] text-[#FFFCF0] hover:bg-[#2CBAC9] hover:text-[#084463] border-2 border-[#084463] transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>Repo ↗</span>
          </a>
        )}
        {project.links.live && (
          <a
            href={project.links.live}
            target={project.links.live.startsWith("#") ? "_self" : "_blank"}
            rel="noreferrer"
            onClick={(e) => {
              e.stopPropagation();
              trackEvent("live_demo_click", { project: project.id }, project.id);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-heading font-extrabold bg-[#FFC64F] text-[#084463] hover:bg-[#ffd577] border-2 border-[#084463] transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Live ↗</span>
          </a>
        )}
        {project.links.blog && (
          <a
            href={project.links.blog}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => {
              e.stopPropagation();
              trackEvent("article_click", { project: project.id }, project.id);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-heading font-bold bg-[#FFFCF0] text-[#084463] hover:bg-[#6BB9D4]/35 border-2 border-[#084463] transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Blog ↗</span>
          </a>
        )}
      </div>
    </motion.article>
  );
};

export const Projects: React.FC = () => {
  const [showAllInline, setShowAllInline] = useState(false);

  const featuredProjects = PROJECTS_DATA.slice(0, 3);
  const remainingProjects = PROJECTS_DATA.slice(3);

  return (
    <section
      id="projects"
      aria-label="Published Packages & Projects"
      className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
        <div className="flex items-start gap-3">
          <DoodleCube className="w-10 h-10 mt-1 shrink-0" />
          <div>
            <span className="font-mono-code text-xs uppercase tracking-wider font-bold text-[#2CBAC9]">
              03 // PUBLISHED PACKAGES ({PROJECTS_DATA.length})
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#084463] tracking-tight mt-0.5">
              PROJECTS
            </h2>
            <SquiggleUnderline className="w-36 h-3 mt-0.5" color="#FFC64F" />
          </div>
        </div>

        <p className="font-hand text-2xl text-[#084463]/85">
          small details, real problems, dependable software ↗
        </p>
      </div>

      {/* Featured 3 Package Boxes + Hand-Drawn Arrow Pointing to Featured Package */}
      <div className="relative">
        <div className="hidden xl:flex flex-col items-center absolute -left-20 top-24 pointer-events-none">
          <span className="font-hand text-xl font-bold text-[#084463] -rotate-12 mb-1">
            featured!
          </span>
          <DoodleCurvedArrow className="w-14 h-14" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>

      {/* Remaining Packages Revealed Inline */}
      <AnimatePresence>
        {showAllInline && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="pt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {remainingProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index + 3} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* "View All Packages ↗" Sticker Button */}
      <div className="mt-12 flex justify-center">
        <button
          id="view-all-works-btn"
          onClick={() => setShowAllInline((prev) => !prev)}
          aria-expanded={showAllInline}
          className="sketch-btn-yellow group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-heading font-extrabold text-sm cursor-pointer"
        >
          {showAllInline ? (
            <>
              <Minus className="w-4 h-4" />
              <span>Show Featured Packages</span>
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" />
              <span>View All Packages ({PROJECTS_DATA.length})</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </>
          )}
        </button>
      </div>
    </section>
  );
};
