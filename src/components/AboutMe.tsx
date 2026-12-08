import React from "react";
import { BookOpen, Compass, Users } from "lucide-react";
import { DoodleStar, SquiggleUnderline } from "./Doodles";

export const AboutMe: React.FC = () => {
  const values = [
    {
      title: "Think clearly",
      desc: "Understand the problem before reaching for a solution.",
      icon: Compass,
      bg: "#FFC64F",
    },
    {
      title: "Build responsibly",
      desc: "Care about reliability, privacy, and the details.",
      icon: BookOpen,
      bg: "#6BB9D4",
    },
    {
      title: "Keep growing",
      desc: "Learn in public and make progress measurable.",
      icon: Users,
      bg: "#2CBAC9",
    },
  ];

  return (
    <section
      id="about"
      aria-label="About Bhavadharani — README.md"
      className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      {/* Section Heading */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <span className="font-mono-code text-xs uppercase tracking-wider font-bold text-[#2CBAC9]">
            01 // PACKAGE DOCUMENTATION
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#084463] tracking-tight mt-1">
            ABOUT ME
          </h2>
          <SquiggleUnderline className="w-36 h-3 mt-0.5" color="#FFC64F" />
        </div>
        <p className="font-hand text-2xl text-[#084463]/85 -rotate-1">
          always learning, documenting & shipping with care ♡
        </p>
      </div>

      {/* Spiral-Bound README.md Notebook Sheet */}
      <div className="relative">
        {/* Margin Handwritten Annotation (Desktop Left) */}
        <div className="hidden xl:block absolute -left-28 top-16 -rotate-6 text-center pointer-events-none">
          <span className="font-hand text-2xl font-bold text-[#084463] block leading-tight">
            always
            <br />
            learning! ↳
          </span>
        </div>

        <div className="relative sketch-card pl-8 sm:pl-12 pr-6 sm:pr-10 py-7 sm:py-9 bg-[#FFFCF0]">
          {/* Spiral Binding Rings along Left Edge */}
          <div
            className="absolute left-0 top-6 bottom-6 w-6 flex flex-col justify-between items-center pointer-events-none"
            aria-hidden="true"
          >
            {[0, 1, 2, 3, 4, 5, 6].map((ring) => (
              <div key={ring} className="flex items-center -ml-3">
                <span className="w-4 h-2.5 rounded-full bg-[#6BB9D4] border-2 border-[#084463]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#084463] -ml-1" />
              </div>
            ))}
          </div>

          {/* README.md Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b-2 border-dashed border-[#084463]/25">
            <div className="flex items-center gap-2.5">
              <span className="px-3 py-1 rounded-lg bg-[#FFC64F] border-2 border-[#084463] font-mono-code text-xs sm:text-sm font-bold text-[#084463] shadow-[2px_2px_0_#084463]">
                README.md
              </span>
              <span className="font-mono-code text-xs text-[#084463]/70">
                @bhavadharani/portfolio · India
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <DoodleStar className="w-5 h-5 rotate-6" />
              <span className="font-hand text-xl text-[#084463] font-bold">
                human point of view
              </span>
            </div>
          </div>

          {/* Two-Column Readable Story inside README */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 text-[15px] sm:text-base text-[#084463]/90 leading-relaxed">
            <div className="space-y-4">
              <p className="text-base sm:text-lg font-medium text-[#084463]">
                Hi! I’m <strong className="font-bold">Bhavadharani</strong> — a final-year{" "}
                <span className="bg-[#FFC64F]/55 px-1.5 py-0.5 rounded-md font-semibold">
                  B.Tech Information Technology
                </span>{" "}
                undergraduate at <strong>Nandha Engineering College</strong> who enjoys
                building backend systems, AI developer tools, and thoughtful products.
              </p>

              <p>
                I like understanding why something needs to exist before deciding how to
                build it — asking sharper questions, untangling system complexity, testing
                assumptions, and caring deeply about the human on the other side of the screen.
              </p>
            </div>

            <div className="space-y-4">
              <p>
                Currently exploring distributed collaboration (CRDTs & WebSockets),
                edge-first serverless architectures, and grounded AI assistants that stay
                honest and useful in the real world.
              </p>

              <p>
                Outside code, I enjoy public speaking, writing technical articles in{" "}
                <strong className="font-semibold text-[#084463]">Tamil and English</strong>,
                mentoring peers, and growing student builder culture through{" "}
                <span className="underline decoration-[#2CBAC9] decoration-2 underline-offset-4 font-semibold">
                  DEVS NEC
                </span>
                .
              </p>
            </div>
          </div>

          {/* Three Sticker Value Notes at Bottom of README */}
          <div className="mt-8 pt-6 border-t-2 border-dashed border-[#084463]/20 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="p-4 rounded-2xl bg-[#FFF6D9]/80 border-2 border-[#084463] shadow-[2px_3px_0_#084463] flex items-start gap-3"
                >
                  <div
                    className="w-9 h-9 rounded-xl border-2 border-[#084463] flex items-center justify-center shrink-0"
                    style={{ backgroundColor: val.bg }}
                  >
                    <Icon className="w-4 h-4 text-[#084463]" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-extrabold text-[#084463]">
                      {val.title}
                    </h3>
                    <p className="text-xs text-[#084463]/80 leading-relaxed mt-0.5">
                      {val.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
