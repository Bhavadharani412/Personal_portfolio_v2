import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Mail,
  Copy,
  Check,
  Sparkles,
  FileText,
  ArrowUpRight,
  Github,
  Globe,
  Code2,
} from "lucide-react";
import { ENGINEER_PROFILE } from "../data/portfolioData";
import { trackEvent } from "../utils/analytics";
import { DoodleCurvedArrow, DoodleStar, SquiggleUnderline } from "./Doodles";

interface ContactProps {
  onOpenChat?: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenChat }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(ENGINEER_PROFILE.email);
    setCopiedEmail(true);
    trackEvent("contact_click", { action: "copy_email" });
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleOpenBhavaChat = () => {
    trackEvent("chat_started", { source: "contact_postcard" });
    if (onOpenChat) {
      onOpenChat();
    } else {
      const trigger = document.getElementById("chatbot-collapsed-trigger");
      if (trigger) trigger.click();
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact Postcard & Profiles"
      className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <span className="font-mono-code text-xs uppercase tracking-wider font-bold text-[#2CBAC9]">
            07 // SAY HELLO
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#084463] tracking-tight mt-0.5">
            CONTACT
          </h2>
          <SquiggleUnderline className="w-32 h-3 mt-0.5" color="#FFC64F" />
        </div>

        <p className="font-hand text-2xl text-[#084463]/85">
          drop a postcard or chat with my digital twin ✉
        </p>
      </div>

      {/* Layout: Stamped Handwritten Postcard + "Try Bhava 2.0 ✨" Sticker Sidekick */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left/Main: Illustrated Postcard Invitation (8 cols) */}
        <div className="lg:col-span-8">
          <div className="relative sketch-card p-3 sm:p-4 bg-[#FFFCF0]">
            {/* Inner Stitched / Dashed Postcard Border */}
            <div className="relative rounded-2xl border-2 border-dashed border-[#084463]/55 p-6 sm:p-9 bg-[#FFF6D9]/45">
              {/* Postage Stamp + Postmark Wavy Lines in Top-Right */}
              <div
                className="hidden sm:flex items-center gap-2 absolute top-5 right-6 select-none"
                aria-hidden="true"
              >
                {/* Wavy cancellation lines */}
                <svg viewBox="0 0 60 28" fill="none" className="w-14 h-7">
                  <path d="M2 6Q12 2 22 6T42 6T58 6" stroke="#084463" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M2 14Q12 10 22 14T42 14T58 14" stroke="#084463" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M2 22Q12 18 22 22T42 22T58 22" stroke="#084463" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                {/* Perforated Postage Stamp */}
                <div className="w-14 h-16 rounded-md bg-[#6BB9D4]/55 border-2 border-dotted border-[#084463] flex flex-col items-center justify-center p-1 rotate-3 shadow-[2px_2px_0_#084463]">
                  <DoodleStar className="w-6 h-6" />
                  <span className="font-mono-code text-[8px] font-bold text-[#084463] mt-1">
                    INDIA · 2026
                  </span>
                </div>
              </div>

              <div className="max-w-xl space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-[#FFC64F]/70 border border-[#084463] font-mono-code text-[11px] font-bold text-[#084463]">
                  OPEN FOR INTERNSHIPS & SDE / PRODUCT ENGINEERING ROLES
                </span>

                <h3 className="font-hand text-4xl sm:text-5xl font-bold text-[#084463] leading-[1.08] pt-1">
                  Let’s build something thoughtful together!
                </h3>

                <p className="text-sm sm:text-base text-[#084463]/85 leading-relaxed">
                  Whether it’s backend systems, developer tools, practical AI, or
                  open-source collaboration — I’d love to hear from you. Write directly to{" "}
                  <strong className="font-bold text-[#084463]">
                    {ENGINEER_PROFILE.email}
                  </strong>
                  .
                </p>

                {/* Primary Postcard Pill Actions (GitHub, LinkedIn, Email, Copy, Resume) */}
                <div className="pt-3 flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${ENGINEER_PROFILE.email}?subject=Hello%20Bhavadharani`}
                    onClick={() => trackEvent("contact_click", { channel: "email" })}
                    className="sketch-btn-yellow inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-heading font-extrabold text-xs sm:text-sm"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Email Me</span>
                  </a>

                  <a
                    id="social-link-github"
                    href={ENGINEER_PROFILE.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackEvent("github_click", { location: "contact_postcard" })}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#6BB9D4]/45 hover:bg-[#6BB9D4]/75 text-[#084463] border-2 border-[#084463] shadow-[2px_3px_0_#084463] font-heading font-bold text-xs sm:text-sm transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>

                  <a
                    id="social-link-linkedin"
                    href={ENGINEER_PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackEvent("contact_click", { channel: "linkedin" })}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#6BB9D4]/45 hover:bg-[#6BB9D4]/75 text-[#084463] border-2 border-[#084463] shadow-[2px_3px_0_#084463] font-heading font-bold text-xs sm:text-sm transition-all"
                  >
                    <Globe className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>

                  <button
                    id="download-resume-btn"
                    type="button"
                    onClick={() => {
                      trackEvent("resume_click", { location: "contact_postcard" });
                      setResumeModalOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FFFCF0] hover:bg-[#FFC64F]/45 text-[#084463] border-2 border-[#084463] shadow-[2px_3px_0_#084463] font-heading font-bold text-xs sm:text-sm transition-all cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-[#2CBAC9]" />
                    <span>Resume</span>
                  </button>

                  <button
                    id="copy-email-btn"
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#FFFCF0] hover:bg-[#2CBAC9]/25 text-[#084463] border-2 border-[#084463] font-mono-code text-xs font-bold transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5 text-[#2CBAC9]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedEmail ? "Copied!" : "Copy Email"}</span>
                  </button>
                </div>

                {/* Extra Profiles Strip (LeetCode & Hashnode) */}
                <div className="pt-4 mt-2 border-t border-dashed border-[#084463]/25 flex flex-wrap items-center gap-4 text-xs font-mono-code text-[#084463]/80">
                  <a
                    id="social-link-leetcode"
                    href={ENGINEER_PROFILE.socials.leetcode}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-bold hover:text-[#2CBAC9]"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>LeetCode ↗</span>
                  </a>
                  <a
                    id="social-link-hashnode"
                    href={ENGINEER_PROFILE.socials.hashnode}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-bold hover:text-[#2CBAC9]"
                  >
                    <span>Hashnode (@Bhavadharani412) ↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Playful Sketchbook Box Referring to "Try Bhava 2.0 ✨" (4 cols) */}
        <div className="lg:col-span-4 flex flex-col items-center lg:items-start">
          <div className="w-full sketch-card p-6 bg-[#6BB9D4]/25 relative">
            <div className="hidden lg:block absolute -left-11 top-8 rotate-12 pointer-events-none">
              <DoodleCurvedArrow className="w-10 h-10" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2CBAC9]/35 border border-[#084463] font-mono-code text-[10px] font-bold text-[#084463] mb-3">
              <Sparkles className="w-3 h-3" />
              <span>DIGITAL TWIN ASSISTANT</span>
            </div>

            <h3 className="font-heading text-xl font-extrabold text-[#084463] mb-2">
              Have a quick question about my projects?
            </h3>

            <p className="text-xs sm:text-sm text-[#084463]/85 leading-relaxed mb-5">
              Ask <strong>Bhava 2.0</strong> — my grounded AI twin trained strictly on my
              verified repositories, architecture notes, and internship experience (with
              clickable source citations!).
            </p>

            <button
              id="contact-try-chatbot-btn"
              type="button"
              onClick={handleOpenBhavaChat}
              className="sketch-btn-yellow w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-heading font-extrabold text-sm cursor-pointer"
            >
              <span>Try Bhava 2.0</span>
              <Sparkles className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Resume Summary Modal */}
      <AnimatePresence>
        {resumeModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#084463]/45 backdrop-blur-xs"
            onClick={() => setResumeModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg sketch-card p-6 sm:p-8 bg-[#FFFCF0]"
            >
              <div className="flex items-center justify-between border-b-2 border-dashed border-[#084463]/25 pb-3 mb-5">
                <span className="font-mono-code text-xs text-[#084463] font-bold">
                  @bhavadharani/cv-summary
                </span>
                <button
                  onClick={() => setResumeModalOpen(false)}
                  className="px-2.5 py-1 rounded-lg bg-[#FFF6D9] border border-[#084463] text-xs font-mono-code font-bold text-[#084463] cursor-pointer"
                >
                  ESC
                </button>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-[#084463]/90 leading-relaxed font-mono-code">
                <p>
                  <strong>NAME:</strong> Bhavadharani K
                </p>
                <p>
                  <strong>ROLE:</strong> Software Engineer (Backend Systems, Dev Tools, Practical AI)
                </p>
                <p>
                  <strong>EDUCATION:</strong> B.Tech Information Technology, Nandha Engineering College (Sep 2023 – Present)
                </p>
                <p>
                  <strong>EXPERIENCE & PROGRAMS:</strong> Synergy Marine Group Project Intern (Project Neptune SAP S/4HANA UAT), Infosys Pragati Cohort 3, Aspire Leaders Program, McKinsey Forward
                </p>
                <p>
                  <strong>LEADERSHIP:</strong> Founder & Mentor, DEVS NEC Student Developer Community
                </p>
                <p>
                  <strong>KEY STACK:</strong> Java, Python, TypeScript, Rust, Kotlin, React, FastAPI, Node.js, Yjs CRDTs, PostgreSQL, Cloudflare Workers & D1, Groq API
                </p>
              </div>

              <div className="mt-6 pt-4 border-t-2 border-dashed border-[#084463]/25 flex flex-wrap justify-end gap-2.5">
                <button
                  onClick={() => setResumeModalOpen(false)}
                  className="px-4 py-2 text-xs font-heading font-bold text-[#084463] cursor-pointer"
                >
                  Close
                </button>
                <a
                  href={`mailto:${ENGINEER_PROFILE.email}?subject=Resume%20Request%20for%20Bhavadharani`}
                  className="sketch-btn-yellow px-5 py-2 text-xs font-heading font-extrabold rounded-full inline-flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Request Full Resume PDF</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
