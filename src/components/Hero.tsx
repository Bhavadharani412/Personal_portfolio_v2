import React from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  FileCode2,
  ExternalLink,
  Compass,
  Package,
  NotebookPen,
  GitPullRequest,
  Wrench,
  ArrowRight,
} from "lucide-react";
import { ENGINEER_PROFILE, PROJECTS_DATA } from "../data/portfolioData";
import {
  DoodleCube,
  DoodlePaperclip,
  DoodlePencil,
  DoodleSparkle,
  DoodleStar,
  HeroWorkspaceIllustration,
  SketchCircle,
  SquiggleUnderline,
} from "./Doodles";

interface HeroProps {
  onOpenChat?: () => void;
  onExploreWork: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork }) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const lookInsideCards = [
    {
      title: "ABOUT",
      subtitle: "know the story",
      targetId: "about",
      icon: BookOpen,
      accentBg: "#FFC64F",
      tilt: "hover:-rotate-1",
    },
    {
      title: "JOURNEY",
      subtitle: "milestones & releases",
      targetId: "journey",
      icon: Compass,
      accentBg: "#2CBAC9",
      tilt: "hover:rotate-1",
    },
    {
      title: "PROJECTS",
      subtitle: "things I've built",
      targetId: "projects",
      icon: Package,
      accentBg: "#FFC64F",
      tilt: "hover:-rotate-1",
    },
    {
      title: "BLOGS",
      subtitle: "thoughts & field notes",
      targetId: "blogs",
      icon: NotebookPen,
      accentBg: "#FFFCF0",
      tilt: "hover:rotate-1",
    },
    {
      title: "OPEN SOURCE",
      subtitle: "public contributions",
      targetId: "open-source",
      icon: GitPullRequest,
      accentBg: "#2CBAC9",
      tilt: "hover:-rotate-1",
    },
    {
      title: "SKILLS",
      subtitle: "tools & dependencies",
      targetId: "skills",
      icon: Wrench,
      accentBg: "#FFC64F",
      tilt: "hover:rotate-1",
    },
  ];

  return (
    <section
      id="home"
      aria-label="Introduction, Package Overview & Directory"
      className="pt-8 sm:pt-12 pb-20 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      {/* 1. HERO TOP SPLIT: Left Greeting & Story + Right Sketchbook Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="lg:col-span-6 space-y-6"
        >
          {/* ✳ HELLO, WORLD! Sticker */}
          <div className="inline-flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6BB9D4]/35 border-2 border-[#084463] shadow-[2px_3px_0_#084463]">
              <DoodleSparkle className="w-4 h-4" color="#084463" />
              <span className="font-heading font-extrabold text-xs sm:text-sm tracking-wider text-[#084463]">
                HELLO, WORLD!
              </span>
            </div>
          </div>

          {/* Main Headline with Yellow Marker Highlight, Tiny Star & Cyan Squiggle */}
          <div className="space-y-2">
            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-[#084463] leading-[1.18]">
              I’m{" "}
              <span className="relative inline-block px-2.5 py-0.5 mx-0.5 -rotate-1 bg-[#FFC64F] rounded-xl border-2 border-[#084463] shadow-[2px_3px_0_#084463]">
                {ENGINEER_PROFILE.name}
              </span>
              <span className="inline-block align-top ml-1.5 -mt-1">
                <DoodleStar className="w-6 h-6 rotate-12" />
              </span>
              <span className="block mt-2">
                a developer who loves{" "}
                <span className="relative inline-block">
                  building things.
                  <SquiggleUnderline
                    className="w-full h-3.5 mt-0.5"
                    color="#2CBAC9"
                  />
                </span>
              </span>
            </h1>
          </div>

          {/* Warm Readable Intro with Sketchy Circle around "curiosity" */}
          <p className="text-base sm:text-lg text-[#084463]/90 leading-relaxed max-w-lg font-medium">
            A little creativity, a little code, and lots of{" "}
            <SketchCircle color="#2CBAC9">curiosity.</SketchCircle>{" "}
            <span className="block mt-2 text-sm sm:text-base text-[#084463]/80 font-normal">
              I build backend systems, developer tools, and practical AI
              experiences that turn messy problems into clear, dependable
              software.
            </span>
          </p>

          {/* Primary Yellow Sketch Button + Handwritten Doodle Caption */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              id="hero-primary-cta"
              onClick={onExploreWork}
              className="sketch-btn-yellow group inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-heading font-extrabold text-sm sm:text-base cursor-pointer"
            >
              <span>Explore my world</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              id="hero-secondary-cta"
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-full bg-[#FFFCF0] hover:bg-[#6BB9D4]/30 text-[#084463] border-2 border-[#084463] shadow-[2px_3px_0_#084463] font-heading font-bold text-sm transition-all cursor-pointer"
            >
              <span>Say hello</span>
            </button>
          </div>
        </motion.div>

        {/* Right Column: Custom SVG Workspace & Doodles */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-6"
        >
          <HeroWorkspaceIllustration />
        </motion.div>
      </div>

      {/* 2. SUBTLE NPM-INSPIRED PACKAGE SUMMARY CARD: @bhavadharani/portfolio */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.18 }}
        className="relative mt-14 sm:mt-16 sketch-card p-6 sm:p-8"
      >
        {/* Attached Paperclip Doodle on Top-Left */}
        <div className="absolute -top-5 left-6 -rotate-12 pointer-events-none">
          <DoodlePaperclip className="w-8 h-10" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Package Identity & Description */}
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-start sm:items-center gap-3.5">
              <DoodleCube className="w-12 h-12 shrink-0" />
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-mono-code text-lg sm:text-xl font-bold text-[#084463]">
                    @bhavadharani/portfolio
                  </h2>
                  <DoodleStar className="w-4 h-4" fill="#FFFCF0" />
                </div>

                {/* Version, Visibility & Status Sticker Pills */}
                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-code font-bold bg-[#6BB9D4]/45 text-[#084463] border border-[#084463]">
                    v2.0.0
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-code font-bold bg-[#2CBAC9]/35 text-[#084463] border border-[#084463]">
                    PUBLIC
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-code font-semibold bg-[#FFF6D9] text-[#084463]/85 border border-[#084463]/40">
                    UPDATED · LIVE
                  </span>
                </div>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#084463]/85 leading-relaxed pt-1">
              A collection of things I’ve built, learned, written, and shared —
              packaged with clean engineering, grounded AI, and a notebook touch.
            </p>
          </div>

          {/* Package Metadata Column (README.md, project count, Repository) */}
          <div className="lg:col-span-3 lg:border-l-2 lg:border-dashed lg:border-[#084463]/25 lg:pl-6 space-y-2.5 text-xs sm:text-sm font-mono-code text-[#084463]">
            <button
              type="button"
              onClick={() => scrollToSection("about")}
              className="flex items-center gap-2 hover:text-[#2CBAC9] font-semibold transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[#084463]" />
              <span>README.md</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("projects")}
              className="flex items-center gap-2 hover:text-[#2CBAC9] font-semibold transition-colors cursor-pointer"
            >
              <FileCode2 className="w-4 h-4 text-[#084463]" />
              <span>0{PROJECTS_DATA.length} published works</span>
            </button>
            <div className="pt-1 border-t border-[#084463]/15">
              <a
                href={ENGINEER_PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold text-[#084463] hover:text-[#2CBAC9] transition-colors"
              >
                <span>Repository</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={ENGINEER_PROFILE.socials.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-4 inline-flex items-center gap-1.5 font-bold text-[#084463] hover:text-[#2CBAC9] transition-colors"
              >
                <span>Resume</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Speech-Oval Sticker Callout on Right */}
          <div className="lg:col-span-3 flex justify-start lg:justify-end">
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="group relative px-6 py-4 rounded-[999px] bg-[#FFF6D9] hover:bg-[#FFC64F]/45 border-2 border-[#084463] shadow-[3px_3px_0_#084463] -rotate-2 hover:rotate-0 transition-all text-center cursor-pointer"
            >
              <span className="block font-hand text-xl sm:text-2xl font-bold text-[#084463] leading-tight">
                Let’s build
                <br />
                something great
                <br />
                together! ✨
              </span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* 3. "✎ A LITTLE LOOK INSIDE" — 3x2 Sky-Blue Directory Grid */}
      <div className="mt-16">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
          <div className="inline-flex flex-col">
            <div className="flex items-center gap-2.5">
              <DoodlePencil className="w-6 h-6 -rotate-6" />
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold tracking-wide uppercase text-[#084463]">
                A LITTLE LOOK INSIDE
              </h2>
            </div>
            <div className="h-1.5 w-44 bg-[#FFC64F] rounded-full mt-1 ml-8 border border-[#084463]/40" />
          </div>

          <span className="font-hand text-xl text-[#084463]/80">
            pick a chapter to jump right in ↓
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {lookInsideCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.button
                key={card.title}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                onClick={() => scrollToSection(card.targetId)}
                className={`sketch-card-sky relative p-5 text-left flex items-center gap-4 group cursor-pointer ${card.tilt}`}
              >
                {idx === 2 && (
                  <div className="hidden sm:block absolute -top-4 right-3 rotate-12 pointer-events-none">
                    <DoodlePaperclip className="w-6 h-8" />
                  </div>
                )}

                <div
                  className="w-12 h-12 rounded-2xl border-2 border-[#084463] shadow-[2px_2px_0_#084463] flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"
                  style={{ backgroundColor: card.accentBg }}
                >
                  <Icon className="w-5 h-5 text-[#084463]" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="font-heading text-base sm:text-lg font-extrabold tracking-tight text-[#084463]">
                    {card.title}
                  </div>
                  <div className="font-hand text-lg sm:text-xl text-[#084463]/85 flex items-center gap-1 leading-none mt-0.5">
                    <span>{card.subtitle}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
