import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GitCommitHorizontal, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { JOURNEY_DATA } from "../data/portfolioData";
import { DoodleStar, SquiggleUnderline } from "./Doodles";

const RELEASE_VERSIONS = [
  "v0.1.0",
  "v0.5.0",
  "v1.0.0",
  "v1.4.0",
  "v1.6.0",
  "v1.8.0",
  "v1.9.0",
  "v2.0.0",
];

const SHORT_LABELS = [
  "SEP 2023",
  "Infosys Pragati",
  "DEVS NEC",
  "Synergy Marine",
  "Open Source",
  "Aspire Leaders",
  "McKinsey Forward",
  "NOW",
];

export const Journey: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number>(JOURNEY_DATA.length - 1);
  const activeMilestone = JOURNEY_DATA[selectedIdx];
  const activeVersion = RELEASE_VERSIONS[selectedIdx] || `v1.${selectedIdx}.0`;

  const stepPrev = () =>
    setSelectedIdx((prev) => (prev > 0 ? prev - 1 : JOURNEY_DATA.length - 1));
  const stepNext = () =>
    setSelectedIdx((prev) => (prev < JOURNEY_DATA.length - 1 ? prev + 1 : 0));

  return (
    <section
      id="journey"
      aria-label="Engineering Journey & Release History"
      className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <span className="font-mono-code text-xs uppercase tracking-wider font-bold text-[#2CBAC9]">
            02 // RELEASE HISTORY & MILESTONES
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#084463] tracking-tight mt-1">
            JOURNEY
          </h2>
          <SquiggleUnderline className="w-32 h-3 mt-0.5" color="#2CBAC9" />
        </div>

        <p className="font-hand text-2xl text-[#084463]/85">
          click any version tag along the path to inspect the release notes ★
        </p>
      </div>

      {/* Horizontal Hand-Drawn Timeline Track */}
      <div className="sketch-card p-5 sm:p-7 bg-[#FFFCF0]">
        <div className="flex items-center justify-between gap-2 mb-4 text-xs font-mono-code text-[#084463]/80">
          <span className="inline-flex items-center gap-1.5 font-bold">
            <GitCommitHorizontal className="w-4 h-4 text-[#2CBAC9]" />
            <span>CHANGELOG: 2023 → NOW ({JOURNEY_DATA.length} RELEASES)</span>
          </span>
          <span className="hidden sm:inline font-semibold text-[#084463]">
            Selected: {activeVersion} · {activeMilestone.title}
          </span>
        </div>

        <div className="overflow-x-auto pb-3 -mx-2 px-2">
          <div className="relative min-w-[780px] pt-3 pb-2">
            {/* Hand-Drawn Wavy Ink Path + Arrowhead */}
            <svg
              className="pointer-events-none absolute left-8 right-6 top-[66px] h-6 w-[calc(100%-3.5rem)] z-0 overflow-visible"
              viewBox="0 0 1000 28"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 0 14 Q 45 5, 90 14 T 180 14 T 270 14 T 360 14 T 450 14 T 540 14 T 630 14 T 720 14 T 810 14 T 900 14 T 992 14"
                fill="none"
                stroke="#084463"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M 982 6 L 998 14 L 982 22"
                fill="none"
                stroke="#084463"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Version Tag Nodes */}
            <div className="relative z-10 grid grid-cols-8 gap-2">
              {JOURNEY_DATA.map((milestone, idx) => {
                const isActive = selectedIdx === idx;
                const isNow = milestone.tag === "NOW";
                const version = RELEASE_VERSIONS[idx] || `v1.${idx}.0`;
                const shortLabel = SHORT_LABELS[idx] || milestone.date;

                return (
                  <button
                    key={milestone.date}
                    id={`milestone-${idx}`}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    aria-pressed={isActive}
                    className="group flex flex-col items-center text-center cursor-pointer focus:outline-none"
                  >
                    {/* Semantic Version Pill Bubble */}
                    <span
                      className={`relative px-3 py-1 rounded-xl font-mono-code text-xs font-bold border-2 border-[#084463] transition-all ${isActive
                          ? "bg-[#FFC64F] text-[#084463] -translate-y-1 shadow-[2px_3px_0_#084463]"
                          : isNow
                            ? "bg-[#FFC64F]/60 text-[#084463] group-hover:-translate-y-0.5"
                            : "bg-[#6BB9D4]/45 group-hover:bg-[#6BB9D4]/75 text-[#084463] group-hover:-translate-y-0.5"
                        }`}
                    >
                      {version}
                      {/* Little pointer triangle under version pill */}
                      <span
                        className="block w-2 h-2 rotate-45 border-r-2 border-b-2 border-[#084463] mx-auto -mb-2 mt-0.5"
                        style={{
                          backgroundColor: isActive
                            ? "#FFC64F"
                            : isNow
                              ? "#FFE19C"
                              : "#B9DDEC",
                        }}
                      />
                    </span>

                    {/* Circular Node on the Wavy Line */}
                    <span
                      className={`mt-3.5 w-5 h-5 rounded-full border-2 border-[#084463] flex items-center justify-center transition-transform group-hover:scale-110 ${isActive
                          ? "bg-[#FFC64F] ring-4 ring-[#FFC64F]/45 scale-110"
                          : "bg-[#6BB9D4]"
                        }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#084463]" />
                    </span>

                    {/* Label Below Node */}
                    <span
                      className={`mt-2.5 text-xs font-heading font-bold leading-tight px-1.5 py-0.5 rounded-md ${isActive
                          ? "bg-[#FFC64F] text-[#084463]"
                          : "text-[#084463]/85 group-hover:text-[#084463]"
                        }`}
                    >
                      {shortLabel}
                    </span>
                    <span className="text-[10px] font-mono-code text-[#084463]/60 mt-0.5">
                      {milestone.date}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Release Notes Detail Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMilestone.date}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="mt-6 p-5 sm:p-6 rounded-2xl bg-[#FFF6D9] border-2 border-[#084463] shadow-[3px_3px_0_#084463]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 mb-4 border-b-2 border-dashed border-[#084463]/20">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-[#FFC64F] border-2 border-[#084463] font-mono-code text-xs font-bold text-[#084463]">
                  {activeVersion}
                </span>
                <span className="font-mono-code text-xs font-bold text-[#084463]">
                  {activeMilestone.date}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#2CBAC9]/30 border border-[#084463] font-mono-code text-[10px] font-bold uppercase text-[#084463]">
                  {activeMilestone.tag}
                </span>
              </div>

              {/* Prev / Next Milestone Stepper */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={stepPrev}
                  className="p-1.5 rounded-lg bg-[#FFFCF0] hover:bg-[#FFC64F] border-2 border-[#084463] text-[#084463] cursor-pointer"
                  aria-label="Previous release milestone"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={stepNext}
                  className="p-1.5 rounded-lg bg-[#FFFCF0] hover:bg-[#FFC64F] border-2 border-[#084463] text-[#084463] cursor-pointer"
                  aria-label="Next release milestone"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-7 space-y-2">
                <div className="flex items-center gap-2">
                  <DoodleStar className="w-5 h-5 shrink-0" />
                  <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#084463]">
                    {activeMilestone.title}
                  </h3>
                </div>
                {activeMilestone.organization && (
                  <p className="font-mono-code text-xs font-bold text-[#2CBAC9] uppercase tracking-wide">
                    {activeMilestone.organization}
                  </p>
                )}
                <p className="text-sm sm:text-base text-[#084463]/90 leading-relaxed pt-1">
                  {activeMilestone.description}
                </p>
              </div>

              {activeMilestone.keyTakeaway && (
                <div className="lg:col-span-5 p-4 rounded-xl bg-[#FFFCF0] border-2 border-[#084463]">
                  <div className="flex items-center gap-1.5 font-mono-code text-[11px] font-bold uppercase text-[#084463] mb-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#2CBAC9]" />
                    <span>RELEASE NOTES & TAKEAWAYS</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#084463]/85 leading-relaxed">
                    {activeMilestone.keyTakeaway}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
