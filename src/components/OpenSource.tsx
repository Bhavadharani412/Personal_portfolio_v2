import React from "react";
import { motion } from "motion/react";
import { GitPullRequest, Compass, ExternalLink, CheckCircle2, Sparkles } from "lucide-react";
import { OPEN_SOURCE_DATA } from "../data/portfolioData";
import { trackEvent } from "../utils/analytics";
import { DoodleStar, SquiggleUnderline } from "./Doodles";

export const OpenSource: React.FC = () => {
  return (
    <section
      id="open-source"
      aria-label="Open Source Contribution Board"
      className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#2CBAC9]/35 border-2 border-[#084463] shadow-[2px_2px_0_#084463] flex items-center justify-center mt-1 shrink-0">
            <GitPullRequest className="w-5 h-5 text-[#084463]" />
          </div>
          <div>
            <span className="font-mono-code text-xs uppercase tracking-wider font-bold text-[#2CBAC9]">
              05 // CONTRIBUTION BOARD
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#084463] tracking-tight mt-0.5">
              OPEN SOURCE
            </h2>
            <SquiggleUnderline className="w-40 h-3 mt-0.5" color="#FFC64F" />
          </div>
        </div>

        <p className="font-hand text-2xl text-[#084463]/85">
          better software happens when we build in public ★
        </p>
      </div>

      {/* Outer Sketchboard / Pinboard Frame */}
      <div className="sketch-card p-6 sm:p-8 bg-[#6BB9D4]/20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 pt-2">
          {OPEN_SOURCE_DATA.slice(0, 3).map((work, idx) => {
            const isFuture = work.status === "future" || work.status === "ongoing";
            const pinColors = ["#2CBAC9", "#FFC64F", "#6BB9D4"];
            const tilts = ["lg:-rotate-1", "lg:rotate-1", "lg:-rotate-1"];

            return (
              <motion.article
                key={work.name}
                id={`open-source-${idx}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`relative rounded-2xl p-6 border-2 border-[#084463] shadow-[4px_5px_0_#084463] flex flex-col justify-between transition-transform hover:rotate-0 hover:-translate-y-1 ${tilts[idx]} ${isFuture
                    ? "bg-[#FFF6D9] border-dashed"
                    : "bg-[#FFFCF0]"
                  }`}
              >
                {/* Illustrated Pushpin at Top Center */}
                <div
                  className="pointer-events-none absolute -top-3.5 left-1/2 -translate-x-1/2 flex flex-col items-center"
                  aria-hidden="true"
                >
                  <span
                    className="w-4 h-4 rounded-full border-2 border-[#084463] shadow-2xs"
                    style={{ backgroundColor: pinColors[idx % 3] }}
                  />
                  <span className="w-0.5 h-2 bg-[#084463]" />
                </div>

                {/* Corner Washi Tape Strip */}
                <div
                  className="pointer-events-none absolute -top-2 -left-2 w-10 h-3.5 -rotate-25 bg-[#FFC64F]/80 border border-[#084463]/50 rounded-xs"
                  aria-hidden="true"
                />

                <div>
                  {/* Status Sticker + Star */}
                  <div className="flex items-center justify-between gap-2 mb-4 pt-1">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono-code text-[10px] font-bold uppercase border border-[#084463] ${isFuture
                          ? "bg-[#FFC64F]/65 text-[#084463]"
                          : "bg-[#2CBAC9]/30 text-[#084463]"
                        }`}
                    >
                      {isFuture ? (
                        <>
                          <Compass className="w-3 h-3" />
                          <span>NEXT UPSTREAM</span>
                        </>
                      ) : (
                        <>
                          <GitPullRequest className="w-3 h-3" />
                          <span>MERGED PRs</span>
                        </>
                      )}
                    </span>

                    <DoodleStar
                      className="w-5 h-5"
                      fill={isFuture ? "#FFFCF0" : "#FFC64F"}
                    />
                  </div>

                  {/* Repo / Organization Title */}
                  <h3 className="font-heading text-xl font-extrabold text-[#084463] leading-snug mb-1">
                    {work.name}
                  </h3>

                  <p className="font-mono-code text-xs font-bold text-[#2CBAC9] mb-3">
                    {work.role}
                  </p>

                  <p className="text-xs sm:text-sm text-[#084463]/85 leading-relaxed mb-5">
                    {work.description}
                  </p>

                  {/* Contribution Highlights */}
                  <div className="p-3.5 rounded-xl bg-[#FFF6D9]/90 border-2 border-[#084463]/30 space-y-2">
                    <div className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#084463]">
                      {isFuture ? "EXPLORATION FOCUS:" : "SHIPPED CONTRIBUTIONS:"}
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#084463]/90">
                      {work.highlights.map((item, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2">
                          {isFuture ? (
                            <Sparkles className="w-3.5 h-3.5 text-[#FFC64F] fill-[#FFC64F] mt-0.5 shrink-0" />
                          ) : (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#2CBAC9] mt-0.5 shrink-0" />
                          )}
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="mt-6 pt-3.5 border-t-2 border-dashed border-[#084463]/20">
                  {work.repoUrl ? (
                    <a
                      id={`open-source-view-${idx}`}
                      href={work.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() =>
                        trackEvent("github_click", { open_source: work.name })
                      }
                      className="w-full inline-flex items-center justify-between px-4 py-2 rounded-full text-xs font-heading font-extrabold bg-[#084463] text-[#FFFCF0] hover:bg-[#FFC64F] hover:text-[#084463] border-2 border-[#084463] transition-colors"
                    >
                      <span>View Merged Pull Requests</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <div className="text-center font-hand text-xl font-bold text-[#084463]">
                      open to collaborate on developer tools ✨
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
