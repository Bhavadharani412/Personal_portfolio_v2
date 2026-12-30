import React from "react";
import { Compass, HeartHandshake, Sparkles } from "lucide-react";
import { DoodleStar, SquiggleUnderline } from "./Doodles";

export const AboutMe: React.FC = () => {
  const principles = [
    {
      title: "Think beyond the code",
      desc: "Understand the problem, the people, and the purpose before building the solution.",
      icon: Compass,
      bg: "#FFC64F",
    },
    {
      title: "Make things meaningful",
      desc: "Technology is exciting, but creating something genuinely useful is even better.",
      icon: HeartHandshake,
      bg: "#6BB9D4",
    },
    {
      title: "Stay curious, always",
      desc: "Explore unfamiliar ideas, embrace experiments, and never stop learning.",
      icon: Sparkles,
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
        <p className="font-hand text-2xl sm:text-3xl font-bold text-[#084463] -rotate-1">
          The story behind the things I build.
        </p>
      </div>

      {/* Spiral-Bound README.md Notebook Sheet */}
      <div className="relative">
        {/* Margin Handwritten Annotation (Desktop Left) */}
        <div className="hidden xl:block absolute -left-28 top-16 -rotate-6 text-center pointer-events-none">
          <span className="font-hand text-2xl font-bold text-[#084463] block leading-tight">
            always
            <br />
            curious! ↳
          </span>
        </div>

        <div className="relative sketch-card pl-8 sm:pl-12 pr-6 sm:pr-10 py-7 sm:py-9 bg-[#FFFCF0]">
          {/* Spiral Binding Rings along Left Edge */}
          <div
            className="absolute left-0 top-6 bottom-6 w-6 flex flex-col justify-between items-center pointer-events-none"
            aria-hidden="true"
          >
            {[0, 1, 2, 3, 4, 5, 6, 7].map((ring) => (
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
                The story behind the things I build
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <DoodleStar className="w-5 h-5 rotate-6" />
              <span className="font-hand text-xl text-[#084463] font-bold">
                product-first builder ♡
              </span>
            </div>
          </div>

          {/* Two-Column Readable Narrative inside README */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 text-[15px] sm:text-base text-[#084463]/90 leading-relaxed">
            <div className="space-y-4">
              <p className="text-base sm:text-[17px] font-medium text-[#084463]">
                Hi! I’m <strong className="font-bold">Bhavadharani</strong>, a final-year{" "}
                <span className="bg-[#FFC64F]/55 px-1.5 py-0.5 rounded-md font-semibold">
                  B.Tech Information Technology
                </span>{" "}
                student at <strong>Nandha Engineering College</strong>. I’ve always been someone
                who gets curious about things. Sometimes it’s a technical concept, sometimes it’s
                an everyday inconvenience, and sometimes it’s just an idea that makes me wonder,{" "}
                <em className="font-semibold text-[#084463]">
                  what if we approached this differently?
                </em>
              </p>

              <p>
                I believe building a product starts long before writing the first line of code. It
                starts with noticing problems, asking questions, understanding people, and
                imagining what a better experience could look like. I naturally find myself
                thinking about the <strong className="font-semibold text-[#084463]">why</strong>{" "}
                behind an idea, who it is for, and whether it genuinely solves something. That
                product-first way of thinking is something I bring into everything I build.
              </p>

              <p>
                My interests span backend engineering, AI-powered applications, developer tools,
                and systems that make collaboration and everyday workflows better. I enjoy
                exploring different technologies, understanding how things connect, and figuring
                out how to turn an idea into something practical. Whether it’s experimenting with
                distributed systems, building with AI, or working on an entirely different kind of
                project, I love the process of going from a rough thought to a working product.
              </p>
            </div>

            <div className="space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <p>
                  Outside the technical side of things, storytelling has always been something I
                  enjoy. I love public speaking, writing technical articles in{" "}
                  <strong className="font-semibold text-[#084463]">Tamil and English</strong>, and
                  sharing ideas in ways that make people curious. Being part of{" "}
                  <span className="underline decoration-[#2CBAC9] decoration-2 underline-offset-4 font-semibold">
                    DEVS NEC
                  </span>{" "}
                  has also given me a space to connect with fellow developers, exchange
                  perspectives, and contribute to a community of students who enjoy building things
                  together.
                </p>

                <p>
                  I don’t want to limit myself to one technology, one domain, or one way of solving
                  problems. There are too many interesting things to explore. For now, I’m
                  learning, experimenting, building, and collecting stories along the way. And I
                  hope the things I create have stories worth telling too.
                </p>
              </div>

              {/* Creative Closing Quote Box */}
              <div className="p-4 rounded-2xl bg-[#6BB9D4]/22 border-2 border-[#084463] shadow-[2px_3px_0_#084463]">
                <p className="font-hand text-xl sm:text-2xl font-bold text-[#084463] leading-snug">
                  “There will always be another concept to explore, another problem to solve, or
                  another idea worth pursuing.”
                </p>
              </div>
            </div>
          </div>

          {/* My Little Principles */}
          <div className="mt-8 pt-6 border-t-2 border-dashed border-[#084463]/20">
            <div className="flex items-center gap-2 mb-4">
              <DoodleStar className="w-4 h-4" />
              <span className="font-heading text-sm sm:text-base font-extrabold uppercase tracking-wide text-[#084463]">
                My little principles
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {principles.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-4 rounded-2xl bg-[#FFF6D9]/85 border-2 border-[#084463] shadow-[2px_3px_0_#084463] flex items-start gap-3"
                  >
                    <div
                      className="w-9 h-9 rounded-xl border-2 border-[#084463] flex items-center justify-center shrink-0"
                      style={{ backgroundColor: item.bg }}
                    >
                      <Icon className="w-4 h-4 text-[#084463]" />
                    </div>
                    <div>
                      <h3 className="font-heading text-sm font-extrabold text-[#084463]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#084463]/85 leading-relaxed mt-1">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
