import React, { useState } from "react";
import { ArrowUp, ShieldCheck, X } from "lucide-react";
import { ENGINEER_PROFILE } from "../data/portfolioData";
import { DoodleCube, DoodleStar, SquiggleUnderline } from "./Doodles";

export const Footer: React.FC = () => {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      scrollToTop();
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="pt-10 pb-14 px-4 sm:px-6 max-w-6xl mx-auto text-xs text-[#084463]">
      {/* Handwritten "Thanks for stopping by! ♡" Sketchbook Sign-off */}
      <div className="flex flex-col items-center justify-center text-center pb-10">
        <div className="inline-flex items-center gap-2.5">
          <DoodleStar className="w-5 h-5 -rotate-12" />
          <span className="font-hand text-3xl sm:text-4xl font-bold text-[#084463]">
            Thanks for stopping by! <span className="text-[#2CBAC9]">♡</span>
          </span>
          <DoodleStar className="w-4 h-4 rotate-12" fill="#6BB9D4" />
        </div>
        <SquiggleUnderline className="w-52 h-3 mt-0.5" color="#FFC64F" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-9 border-t-2 border-b-2 border-dashed border-[#084463]/30">
        {/* Identity & Tagline */}
        <div className="md:col-span-5 space-y-3">
          <div className="flex items-center gap-2.5">
            <DoodleCube className="w-8 h-8" />
            <div>
              <span className="block font-heading text-base font-extrabold tracking-tight text-[#084463]">
                {ENGINEER_PROFILE.name} K
              </span>
              <span className="block font-mono-code text-[10px] text-[#084463]/70">
                @bhavadharani/portfolio · v2.0.0
              </span>
            </div>
          </div>
          <p className="text-xs text-[#084463]/80 leading-relaxed max-w-sm">
            {ENGINEER_PROFILE.tagline} Made with curiosity, clean architecture, and a notebook touch.
          </p>
        </div>

        {/* Chapters Navigation */}
        <div className="md:col-span-4 space-y-2.5">
          <div className="font-mono-code text-[10px] uppercase tracking-wider text-[#2CBAC9] font-bold">
            CHAPTERS
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs font-heading font-bold text-[#084463]">
            <button onClick={() => scrollTo("home")} className="text-left hover:text-[#2CBAC9] cursor-pointer">
              Home
            </button>
            <button onClick={() => scrollTo("about")} className="text-left hover:text-[#2CBAC9] cursor-pointer">
              About (README)
            </button>
            <button onClick={() => scrollTo("journey")} className="text-left hover:text-[#2CBAC9] cursor-pointer">
              Journey
            </button>
            <button onClick={() => scrollTo("projects")} className="text-left hover:text-[#2CBAC9] cursor-pointer">
              Projects
            </button>
            <button onClick={() => scrollTo("blogs")} className="text-left hover:text-[#2CBAC9] cursor-pointer">
              Blogs
            </button>
            <button onClick={() => scrollTo("open-source")} className="text-left hover:text-[#2CBAC9] cursor-pointer">
              Open Source
            </button>
            <button onClick={() => scrollTo("skills")} className="text-left hover:text-[#2CBAC9] cursor-pointer">
              Skills
            </button>
            <button onClick={() => scrollTo("contact")} className="text-left hover:text-[#2CBAC9] cursor-pointer">
              Contact
            </button>
          </div>
        </div>

        {/* Profiles & Privacy */}
        <div className="md:col-span-3 space-y-2.5">
          <div className="font-mono-code text-[10px] uppercase tracking-wider text-[#2CBAC9] font-bold">
            PROFILES & PRIVACY
          </div>
          <div className="flex flex-col gap-2 text-xs font-heading font-bold text-[#084463]">
            <a href={ENGINEER_PROFILE.socials.github} target="_blank" rel="noreferrer" className="hover:text-[#2CBAC9]">
              GitHub ↗
            </a>
            <a href={ENGINEER_PROFILE.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#2CBAC9]">
              LinkedIn ↗
            </a>
            <a href={ENGINEER_PROFILE.socials.hashnode} target="_blank" rel="noreferrer" className="hover:text-[#2CBAC9]">
              Hashnode ↗
            </a>
            <button
              onClick={() => setPrivacyOpen(true)}
              className="inline-flex items-center gap-1.5 text-left text-[#084463]/80 hover:text-[#084463] cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#2CBAC9]" />
              <span>Privacy & Telemetry Note</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Back-to-Top Row */}
      <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 text-center sm:text-left font-mono-code text-[11px] text-[#084463]/80">
          <span>© {currentYear} Bhavadharani K.</span>
          <span className="hidden sm:inline">•</span>
          <span className="font-hand text-base font-bold text-[#084463]">
            made with curiosity & care ♡
          </span>
        </div>

        <button
          id="back-to-top-btn"
          onClick={scrollToTop}
          className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFFCF0] hover:bg-[#FFC64F] border-2 border-[#084463] shadow-[2px_3px_0_#084463] text-[#084463] font-heading font-bold transition-all cursor-pointer"
          aria-label="Back to top"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
        </button>
      </div>

      {/* Privacy & Data Handling Notice Modal */}
      {privacyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#084463]/45 backdrop-blur-xs"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md sketch-card p-6 bg-[#FFFCF0] space-y-3"
          >
            <div className="flex items-center justify-between border-b-2 border-dashed border-[#084463]/25 pb-2.5">
              <span className="font-mono-code text-xs font-bold text-[#084463]">
                PRIVACY & DATA HANDLING NOTICE
              </span>
              <button
                onClick={() => setPrivacyOpen(false)}
                className="p-1 rounded-full bg-[#FFF6D9] hover:bg-[#FFC64F] border border-[#084463] text-[#084463] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2 text-xs text-[#084463]/90 leading-relaxed">
              <p>
                <strong className="text-[#084463]">What is collected:</strong> A random, non-persistent{" "}
                <code className="font-mono-code">sessionStorage</code> session ID (cleared when you close the tab), referral/UTM source tags, and anonymous interaction events (such as project views or link clicks). No cookies or third-party ad trackers are used.
              </p>
              <p>
                <strong className="text-[#084463]">AI Chat Processing:</strong> Questions submitted to Bhava 2.0 are sent through a Cloudflare Worker to{" "}
                <strong className="text-[#084463]">Groq</strong> for LLM inference and logged in Cloudflare D1 to monitor answer quality and latency.
              </p>
              <p>
                <strong className="text-[#084463]">30-Day Retention Purge:</strong> Raw chat question content in D1 is automatically scrubbed and replaced with{" "}
                <code className="font-mono-code">[purged]</code> after 30 days via a scheduled Worker cron job.
              </p>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
