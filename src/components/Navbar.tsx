import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Menu, X, ArrowUpRight } from "lucide-react";
import { DoodleCube } from "./Doodles";

interface NavbarProps {
  onOpenChat: () => void;
}

type NavTab = "About" | "Journey" | "Projects" | "Blogs" | "Open Source" | "Skills" | "Contact";

export const Navbar: React.FC<NavbarProps> = ({ onOpenChat }) => {
  const [activeTab, setActiveTab] = useState<NavTab | "Home">("Home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 24);

      const aboutEl = document.getElementById("about");
      const journeyEl = document.getElementById("journey");
      const projectsEl = document.getElementById("projects");
      const blogsEl = document.getElementById("blogs");
      const openSourceEl = document.getElementById("open-source");
      const skillsEl = document.getElementById("skills");
      const contactEl = document.getElementById("contact");

      const threshold = window.innerHeight * 0.36;
      const getTop = (el: HTMLElement | null) => (el ? el.getBoundingClientRect().top : Infinity);

      if (getTop(contactEl) <= threshold || window.innerHeight + window.scrollY >= document.body.offsetHeight - 80) {
        setActiveTab("Contact");
      } else if (getTop(skillsEl) <= threshold) {
        setActiveTab("Skills");
      } else if (getTop(openSourceEl) <= threshold) {
        setActiveTab("Open Source");
      } else if (getTop(blogsEl) <= threshold) {
        setActiveTab("Blogs");
      } else if (getTop(projectsEl) <= threshold) {
        setActiveTab("Projects");
      } else if (getTop(journeyEl) <= threshold) {
        setActiveTab("Journey");
      } else if (getTop(aboutEl) <= threshold) {
        setActiveTab("About");
      } else {
        setActiveTab("Home");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const navItems: { label: NavTab; targetId: string }[] = [
    { label: "About", targetId: "about" },
    { label: "Journey", targetId: "journey" },
    { label: "Projects", targetId: "projects" },
    { label: "Blogs", targetId: "blogs" },
    { label: "Open Source", targetId: "open-source" },
    { label: "Skills", targetId: "skills" },
    { label: "Contact", targetId: "contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${isScrolled
          ? "bg-[#FFF6D9]/95 backdrop-blur-md border-b-2 border-[#084463] shadow-[0_4px_0_rgba(8,68,99,0.08)]"
          : "bg-[#FFF6D9]/85 backdrop-blur-xs"
        }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <nav
          id="desktop-navbar"
          aria-label="Main Navigation"
          className={`flex items-center justify-between py-3.5 ${!isScrolled ? "border-b-2 border-[#084463]/85" : ""
            }`}
        >
          {/* Left: Isometric Cube + "my little dev world" */}
          <button
            id="nav-brand-button"
            onClick={() => scrollTo("home")}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <DoodleCube className="w-9 h-9 transition-transform duration-200 group-hover:-rotate-6" />
            <div className="leading-tight">
              <span className="block font-heading font-extrabold text-[15px] sm:text-base tracking-tight text-[#084463]">
                my little dev world
              </span>
              <span className="hidden sm:block font-mono-code text-[10px] text-[#084463]/70">
                @bhavadharani/portfolio
              </span>
            </div>
          </button>

          {/* Center/Right Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.label;
              return (
                <button
                  key={item.label}
                  id={`nav-item-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                  onClick={() => scrollTo(item.targetId)}
                  className={`relative px-3 py-1.5 text-[13px] font-heading font-bold transition-colors cursor-pointer rounded-xl ${isActive
                      ? "text-[#084463]"
                      : "text-[#084463]/75 hover:text-[#084463] hover:bg-[#FFC64F]/30"
                    }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="sketchNavUnderline"
                      className="absolute left-2.5 right-2.5 bottom-0.5 h-[3px] rounded-full bg-[#FFC64F] border-b border-[#084463]"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Actions: Bhava 2.0 Sticker Pill & Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              id="nav-chatbot-trigger"
              onClick={onOpenChat}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-heading font-extrabold rounded-full bg-[#FFFCF0] hover:bg-[#FFC64F] text-[#084463] border-2 border-[#084463] shadow-[2px_3px_0_#084463] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#2CBAC9]" />
              <span>Bhava 2.0</span>
            </button>

            <button
              id="nav-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-[#FFFCF0] border-2 border-[#084463] text-[#084463] shadow-[2px_2px_0_#084463] cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Sketchbook Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="lg:hidden mx-4 my-3 p-4 sketch-card flex flex-col gap-2"
          >
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  id={`mobile-nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                  onClick={() => scrollTo(item.targetId)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-heading font-bold border-2 transition-colors cursor-pointer ${activeTab === item.label
                      ? "bg-[#FFC64F] text-[#084463] border-[#084463]"
                      : "bg-[#FFF6D9]/70 text-[#084463] border-[#084463]/25 hover:border-[#084463]"
                    }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
