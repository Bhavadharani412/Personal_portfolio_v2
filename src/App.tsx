import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { AboutMe } from "./components/AboutMe";
import { Journey } from "./components/Journey";
import { Projects } from "./components/Projects";
import { Blogs } from "./components/Blogs";
import { OpenSource } from "./components/OpenSource";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";
import { Chatbot } from "./components/Chatbot";
import { Footer } from "./components/Footer";
import { trackEvent, getAttributionData } from "./utils/analytics";

export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    const attribution = getAttributionData();
    trackEvent("page_view", {
      view: "portfolio",
      source: attribution.source,
    });
  }, []);

  const handleOpenChat = () => {
    setIsChatOpen(true);
  };

  const handleToggleChat = () => {
    setIsChatOpen((prev) => !prev);
  };

  const handleExploreWork = () => {
    const projectsEl = document.getElementById("projects");
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF6D9] text-[#084463] selection:bg-[#FFC64F]/55 selection:text-[#084463]">
      {/* Sketchbook Sticky Navbar */}
      <Navbar onOpenChat={handleOpenChat} />

      {/* @bhavadharani/portfolio — Distinct Illustrated Sketchbook Chapters */}
      <main>
        {/* Home — Hero + Package Overview + "A Little Look Inside" */}
        <Hero onOpenChat={handleOpenChat} onExploreWork={handleExploreWork} />

        {/* About — Spiral-Bound README.md Sheet */}
        <AboutMe />

        {/* Journey — Hand-Drawn Release History Timeline */}
        <Journey />

        {/* Projects — Colorful Package Boxes with Sticker Labels */}
        <Projects />

        {/* Blogs — Spiral-Bound Field Notes & Writing */}
        <Blogs />

        {/* Open Source — Pinned Contribution Board */}
        <OpenSource />

        {/* Skills — Illustrated Toolkit & package.json Dependencies */}
        <Skills />

        {/* Contact — Stamped Postcard Invitation & Try Bhava 2.0 */}
        <Contact onOpenChat={handleOpenChat} />
      </main>

      {/* Footer — "Thanks for stopping by! ♡" */}
      <Footer />

      {/* Floating Personal Chatbot — Bhava 2.0 */}
      <Chatbot isOpen={isChatOpen} onToggle={handleToggleChat} />
    </div>
  );
}
