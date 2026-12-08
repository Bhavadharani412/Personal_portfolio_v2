import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Layers, Sparkles } from "lucide-react";
import { SKILLS_DATA } from "../data/portfolioData";
import { SquiggleUnderline, ToolboxIllustration } from "./Doodles";

const toPkgSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/\([^)]*\)/g, "")
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"dependencies" | "devDependencies" | "all">("all");
  const [inspectedSkill, setInspectedSkill] = useState<{
    name: string;
    context: string;
    category: string;
  } | null>(SKILLS_DATA[1]?.skills[0] ? { ...SKILLS_DATA[1].skills[0], category: SKILLS_DATA[1].category } : null);

  // Map categories cleanly into npm-inspired "dependencies" (core product, software & AI) vs "devDependencies" (tooling, testing, devops & FDE workflows)
  const dependenciesGroups = SKILLS_DATA.filter(
    (c) =>
      c.category === "Software Development" ||
      c.category === "AI and Machine Learning"
  );
  const devDependenciesGroups = SKILLS_DATA.filter(
    (c) =>
      c.category === "DevOps and Engineering Tools" ||
      c.category === "Forward-Deployed Engineering"
  );

  const visibleGroups =
    activeTab === "dependencies"
      ? dependenciesGroups
      : activeTab === "devDependencies"
        ? devDependenciesGroups
        : SKILLS_DATA;

  return (
    <section
      id="skills"
      aria-label="Toolkit & Dependencies"
      className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FFC64F] border-2 border-[#084463] shadow-[2px_2px_0_#084463] flex items-center justify-center mt-1 shrink-0">
            <Layers className="w-5 h-5 text-[#084463]" />
          </div>
          <div>
            <span className="font-mono-code text-xs uppercase tracking-wider font-bold text-[#2CBAC9]">
              06 // TOOLKIT & PACKAGE.JSON
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#084463] tracking-tight mt-0.5">
              SKILLS
            </h2>
            <SquiggleUnderline className="w-28 h-3 mt-0.5" color="#2CBAC9" />
          </div>
        </div>

        <p className="font-hand text-2xl text-[#084463]/85">
          tap any dependency chip to see how I use it in real builds ↓
        </p>
      </div>

      {/* Main Split: Left Illustrated Toolbox + Active Skill Note | Right package.json Dependencies */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Toolbox Illustration & Selected Capability Sticky Card */}
        <div className="lg:col-span-4 space-y-5 flex flex-col items-center lg:items-start">
          <div className="w-full sketch-card p-6 bg-[#FFFCF0] flex flex-col items-center text-center">
            <ToolboxIllustration />
            <p className="font-hand text-2xl font-bold text-[#084463] mt-2">
              Toolkit & dependencies
            </p>
            <p className="text-xs text-[#084463]/80 leading-relaxed mt-1">
              Languages, backend frameworks, edge databases, and AI pipelines I reach for to ship reliable systems.
            </p>
          </div>

          {/* Inspected Dependency Context Card */}
          <AnimatePresence mode="wait">
            {inspectedSkill && (
              <motion.div
                key={inspectedSkill.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="w-full p-5 rounded-2xl bg-[#FFC64F]/45 border-2 border-[#084463] shadow-[3px_4px_0_#084463]"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-mono-code text-[11px] font-bold uppercase text-[#084463]/75">
                    {inspectedSkill.category}
                  </span>
                  <Sparkles className="w-3.5 h-3.5 text-[#084463]" />
                </div>
                <div className="font-mono-code text-sm font-extrabold text-[#084463] mb-1.5">
                  "{toPkgSlug(inspectedSkill.name)}": "production-tested"
                </div>
                <p className="text-xs sm:text-sm text-[#084463]/90 leading-relaxed">
                  {inspectedSkill.context}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column: Subtle npm / package.json Dependencies Explorer */}
        <div className="lg:col-span-8 sketch-card p-6 sm:p-8 bg-[#FFFCF0]">
          {/* Tabs: all / dependencies / devDependencies */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b-2 border-dashed border-[#084463]/25">
            <div className="flex flex-wrap items-center gap-2">
              <button
                id="skill-filter-all"
                type="button"
                onClick={() => setActiveTab("all")}
                className={`px-3.5 py-1.5 rounded-full font-mono-code text-xs font-bold border-2 border-[#084463] transition-all cursor-pointer ${activeTab === "all"
                    ? "bg-[#FFC64F] text-[#084463] shadow-[2px_2px_0_#084463]"
                    : "bg-[#FFF6D9] text-[#084463]/80 hover:bg-[#FFC64F]/35"
                  }`}
              >
                all capabilities
              </button>
              <button
                id="skill-filter-dependencies"
                type="button"
                onClick={() => setActiveTab("dependencies")}
                className={`px-3.5 py-1.5 rounded-full font-mono-code text-xs font-bold border-2 border-[#084463] transition-all cursor-pointer ${activeTab === "dependencies"
                    ? "bg-[#6BB9D4]/65 text-[#084463] shadow-[2px_2px_0_#084463]"
                    : "bg-[#FFF6D9] text-[#084463]/80 hover:bg-[#6BB9D4]/30"
                  }`}
              >
                dependencies
              </button>
              <button
                id="skill-filter-devdependencies"
                type="button"
                onClick={() => setActiveTab("devDependencies")}
                className={`px-3.5 py-1.5 rounded-full font-mono-code text-xs font-bold border-2 border-[#084463] transition-all cursor-pointer ${activeTab === "devDependencies"
                    ? "bg-[#2CBAC9]/45 text-[#084463] shadow-[2px_2px_0_#084463]"
                    : "bg-[#FFF6D9] text-[#084463]/80 hover:bg-[#2CBAC9]/25"
                  }`}
              >
                devDependencies
              </button>
            </div>

            <span className="font-mono-code text-xs text-[#084463]/65">
              package.json · toolkit
            </span>
          </div>

          {/* Capability Blocks */}
          <div className="space-y-6">
            {visibleGroups.map((group, gIdx) => (
              <div
                key={group.category}
                className={
                  gIdx > 0
                    ? "pt-5 border-t-2 border-dashed border-[#084463]/15"
                    : ""
                }
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
                  <h3 className="font-heading text-base sm:text-lg font-extrabold text-[#084463]">
                    {group.category}
                  </h3>
                  <span className="font-mono-code text-[11px] text-[#2CBAC9] font-bold">
                    {group.skills.length} packages
                  </span>
                </div>
                <p className="text-xs text-[#084463]/75 mb-3.5">
                  {group.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const isSelected = inspectedSkill?.name === skill.name;
                    return (
                      <button
                        key={skill.name}
                        id={`skill-tag-${toPkgSlug(skill.name)}`}
                        type="button"
                        onClick={() =>
                          setInspectedSkill({
                            ...skill,
                            category: group.category,
                          })
                        }
                        className={`px-3 py-1.5 rounded-xl font-mono-code text-xs font-bold border-2 transition-all cursor-pointer ${isSelected
                            ? "bg-[#FFC64F] text-[#084463] border-[#084463] shadow-[2px_3px_0_#084463] -translate-y-0.5"
                            : "bg-[#FFF6D9]/80 hover:bg-[#6BB9D4]/30 text-[#084463] border-[#084463]/60 hover:border-[#084463]"
                          }`}
                      >
                        <span className="text-[#2CBAC9] mr-1">◆</span>
                        <span>{skill.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
