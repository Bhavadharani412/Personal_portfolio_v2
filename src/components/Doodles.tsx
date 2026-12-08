import React from "react";

/** Isometric 3D Package Cube (Brand & Package cards) */
export const DoodleCube: React.FC<{
  className?: string;
  topColor?: string;
  leftColor?: string;
  rightColor?: string;
}> = ({
  className = "w-9 h-9",
  topColor = "#FFC64F",
  leftColor = "#FFFCF0",
  rightColor = "#6BB9D4",
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    {/* Top face */}
    <path
      d="M24 5L41 14.5L24 24L7 14.5L24 5Z"
      fill={topColor}
      stroke="#084463"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    {/* Left face */}
    <path
      d="M7 14.5L24 24V43L7 33.5V14.5Z"
      fill={leftColor}
      stroke="#084463"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    {/* Right face */}
    <path
      d="M41 14.5L24 24V43L41 33.5V14.5Z"
      fill={rightColor}
      stroke="#084463"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    {/* Package tape strip */}
    <path
      d="M15.5 9.8L32.5 19.3V26.5"
      stroke="#084463"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Hand-drawn 5-point sketchy star */
export const DoodleStar: React.FC<{ className?: string; fill?: string }> = ({
  className = "w-5 h-5",
  fill = "#FFC64F",
}) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      d="M14 2.5L17.3 9.8L25.2 10.7L19.3 16.1L20.9 24L14 20.1L7.1 24L8.7 16.1L2.8 10.7L10.7 9.8L14 2.5Z"
      fill={fill}
      stroke="#084463"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
  </svg>
);

/** Hand-drawn sparkle / asterisk */
export const DoodleSparkle: React.FC<{ className?: string; color?: string }> = ({
  className = "w-4 h-4",
  color = "#2CBAC9",
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 2V22M3.5 7L20.5 17M20.5 7L3.5 17"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

/** Hand-drawn paperclip attached to cards */
export const DoodlePaperclip: React.FC<{ className?: string }> = ({
  className = "w-8 h-10",
}) => (
  <svg viewBox="0 0 36 44" fill="none" className={className} aria-hidden="true">
    <path
      d="M23 11L12 24C9.5 27 9.8 31.5 12.8 34C15.8 36.5 20.2 36.1 22.7 33.1L32 22C35.8 17.5 35.2 10.8 30.7 7C26.2 3.2 19.5 3.8 15.7 8.3L5.5 20.5"
      stroke="#084463"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Squiggly hand-drawn underline */
export const SquiggleUnderline: React.FC<{
  className?: string;
  color?: string;
}> = ({ className = "w-56 h-3.5", color = "#2CBAC9" }) => (
  <svg
    viewBox="0 0 220 14"
    fill="none"
    preserveAspectRatio="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M3 8.5C15 2.5 27 12.5 39 7.5C51 2.5 63 12.5 75 7.5C87 2.5 99 12.5 111 7.5C123 2.5 135 12.5 147 7.5C159 2.5 171 12.5 183 7.5C195 2.5 207 11.5 217 6.5"
      stroke={color}
      strokeWidth="3.2"
      strokeLinecap="round"
    />
  </svg>
);

/** Sketchy hand-drawn oval circle around a word */
export const SketchCircle: React.FC<{
  children: React.ReactNode;
  color?: string;
}> = ({ children, color = "#2CBAC9" }) => (
  <span className="relative inline-block px-1.5 mx-0.5">
    <span className="relative z-10 font-semibold">{children}</span>
    <svg
      viewBox="0 0 120 44"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -inset-x-1.5 -inset-y-1 w-[calc(100%+12px)] h-[calc(100%+8px)] z-0"
      aria-hidden="true"
    >
      <path
        d="M14 8C42 2 96 3 111 16C122 26 105 39 65 40C24 41 4 33 6 19C8 9 28 5 52 6"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  </span>
);

/** Curved hand-drawn arrow */
export const DoodleCurvedArrow: React.FC<{
  className?: string;
  color?: string;
}> = ({ className = "w-14 h-14", color = "#084463" }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 52C6 34 16 17 47 15"
      stroke={color}
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeDasharray="1 0"
    />
    <path
      d="M38 8L49 15L40 24"
      stroke={color}
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Pencil doodle icon */
export const DoodlePencil: React.FC<{ className?: string }> = ({
  className = "w-6 h-6",
}) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      d="M19.5 4.5L23.5 8.5L9.5 22.5L4 24L5.5 18.5L19.5 4.5Z"
      fill="#FFC64F"
      stroke="#084463"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path d="M16.5 7.5L20.5 11.5" stroke="#084463" strokeWidth="2" />
    <path d="M4 24L7.5 20.5" stroke="#084463" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/** Hero Workspace Illustration — cozy sketchbook desk with laptop, terminal, lightbulb, folder, package box, mug & sticky note */
export const HeroWorkspaceIllustration: React.FC = () => (
  <div className="relative w-full max-w-[460px] mx-auto select-none">
    {/* Handwritten top-right note */}
    <div className="hidden sm:flex items-center gap-1 absolute -top-5 right-6 -rotate-3 font-hand text-2xl text-[#084463]">
      <span>made with curiosity</span>
      <span className="text-[#2CBAC9]">♡</span>
    </div>

    <svg
      viewBox="0 0 460 360"
      fill="none"
      className="w-full h-auto drop-shadow-[0_6px_0_rgba(8,68,99,0.06)]"
      role="img"
      aria-label="Illustrated developer sketchbook workspace with laptop, terminal, package box, lightbulb, and coffee mug"
    >
      {/* Soft warm sky-blue aura blob behind desk */}
      <ellipse cx="236" cy="196" rx="168" ry="122" fill="#6BB9D4" fillOpacity="0.22" />

      {/* Curly loop doodle top-left */}
      <path
        d="M52 72C72 58 92 76 80 92C69 106 50 93 64 78C78 63 108 75 116 98"
        stroke="#2CBAC9"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Glowing Lightbulb Doodle (top-left) */}
      <g transform="translate(116, 20) rotate(-8)">
        <line x1="26" y1="-4" x2="26" y2="-11" stroke="#FFC64F" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="5" y1="6" x2="-2" y2="2" stroke="#FFC64F" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="47" y1="6" x2="54" y2="2" stroke="#FFC64F" strokeWidth="2.8" strokeLinecap="round" />
        <path
          d="M12 22C12 13.7 18.3 7 26 7C33.7 7 40 13.7 40 22C40 27.6 36.8 31.6 33.8 35.2C32.7 36.6 32 38.5 32 40.5H20C20 38.5 19.3 36.6 18.2 35.2C15.2 31.6 12 27.6 12 22Z"
          fill="#FFC64F"
          stroke="#084463"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <rect x="20" y="40.5" width="12" height="6" rx="2" fill="#FFFCF0" stroke="#084463" strokeWidth="2.3" />
        <path d="M23 32V24L26 27L29 24V32" stroke="#084463" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Folder Doodle (left) */}
      <g transform="translate(46, 134) rotate(-6)">
        <path
          d="M4 10C4 7.8 5.8 6 8 6H22L27 12H54C56.2 12 58 13.8 58 16V44C58 46.2 56.2 48 54 48H8C5.8 48 4 46.2 4 44V10Z"
          fill="#FFC64F"
          stroke="#084463"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M4 19H58V44C58 46.2 56.2 48 54 48H8C5.8 48 4 46.2 4 44V19Z"
          fill="#FFFCF0"
          stroke="#084463"
          strokeWidth="2.5"
        />
      </g>

      {/* Terminal Window Doodle (top-right) */}
      <g transform="translate(328, 54) rotate(5)">
        <rect
          x="0"
          y="0"
          width="94"
          height="66"
          rx="10"
          fill="#084463"
          stroke="#084463"
          strokeWidth="2.6"
        />
        <path d="M0 10C0 4.5 4.5 0 10 0H84C89.5 0 94 4.5 94 10V18H0V10Z" fill="#6BB9D4" stroke="#084463" strokeWidth="2.4" />
        <circle cx="11" cy="9" r="2.5" fill="#FFC64F" />
        <circle cx="20" cy="9" r="2.5" fill="#FFFCF0" />
        <circle cx="29" cy="9" r="2.5" fill="#2CBAC9" />
        <path d="M14 33L23 40L14 47" stroke="#FFC64F" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="29" y1="47" x2="46" y2="47" stroke="#2CBAC9" strokeWidth="2.8" strokeLinecap="round" />
      </g>

      {/* Isometric Cardboard Package Box Doodle (mid-right) */}
      <g transform="translate(358, 144) rotate(4)">
        <path d="M36 4L66 19L36 34L6 19L36 4Z" fill="#FFC64F" stroke="#084463" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M6 19L36 34V66L6 51V19Z" fill="#FFFCF0" stroke="#084463" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M66 19L36 34V66L66 51V19Z" fill="#6BB9D4" stroke="#084463" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M21 11.5L51 26.5V38" stroke="#084463" strokeWidth="2.3" strokeLinecap="round" />
      </g>

      {/* Main Illustrated Laptop & Code Editor Window (center) */}
      <g transform="translate(106, 108)">
        {/* Screen outer bezel */}
        <rect
          x="18"
          y="0"
          width="204"
          height="136"
          rx="14"
          fill="#084463"
          stroke="#084463"
          strokeWidth="3"
        />
        {/* Screen inner canvas */}
        <rect
          x="28"
          y="10"
          width="184"
          height="114"
          rx="8"
          fill="#FFFCF0"
        />
        {/* Editor top bar */}
        <rect x="28" y="10" width="184" height="22" rx="6" fill="#6BB9D4" fillOpacity="0.45" />
        <circle cx="40" cy="21" r="3" fill="#FFC64F" stroke="#084463" strokeWidth="1.5" />
        <circle cx="51" cy="21" r="3" fill="#2CBAC9" stroke="#084463" strokeWidth="1.5" />
        <rect x="66" y="16" width="84" height="10" rx="5" fill="#FFFCF0" stroke="#084463" strokeWidth="1.5" />

        {/* Package badge & code lines inside screen */}
        <rect x="42" y="44" width="66" height="16" rx="6" fill="#FFC64F" stroke="#084463" strokeWidth="1.8" />
        <rect x="116" y="46" width="44" height="12" rx="6" fill="#2CBAC9" fillOpacity="0.35" />

        <line x1="42" y1="74" x2="152" y2="74" stroke="#084463" strokeWidth="3" strokeLinecap="round" />
        <line x1="42" y1="88" x2="184" y2="88" stroke="#6BB9D4" strokeWidth="3" strokeLinecap="round" />
        <line x1="42" y1="102" x2="126" y2="102" stroke="#2CBAC9" strokeWidth="3" strokeLinecap="round" />

        {/* Little cube sticker on screen corner */}
        <g transform="translate(166, 38) scale(0.65)">
          <path d="M24 5L41 14.5L24 24L7 14.5L24 5Z" fill="#FFC64F" stroke="#084463" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M7 14.5L24 24V42L7 32.5V14.5Z" fill="#FFFCF0" stroke="#084463" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M41 14.5L24 24V42L41 32.5V14.5Z" fill="#6BB9D4" stroke="#084463" strokeWidth="2.8" strokeLinejoin="round" />
        </g>

        {/* Laptop keyboard base */}
        <path
          d="M2 136H238L224 152H16L2 136Z"
          fill="#6BB9D4"
          stroke="#084463"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <rect x="96" y="136" width="48" height="5" rx="2.5" fill="#FFFCF0" stroke="#084463" strokeWidth="1.8" />
      </g>

      {/* Stacked Notebooks on left of desk */}
      <g transform="translate(36, 226)">
        <rect x="0" y="18" width="66" height="14" rx="4" fill="#6BB9D4" stroke="#084463" strokeWidth="2.4" />
        <rect x="4" y="4" width="62" height="14" rx="4" fill="#FFC64F" stroke="#084463" strokeWidth="2.4" />
        <line x1="10" y1="11" x2="58" y2="11" stroke="#084463" strokeWidth="1.6" />
        <line x1="8" y1="25" x2="58" y2="25" stroke="#FFFCF0" strokeWidth="1.6" />
      </g>

      {/* </> Coffee Mug on right of laptop */}
      <g transform="translate(306, 206)">
        {/* Steam lines */}
        <path d="M16 -6C14 -12 20 -15 18 -21" stroke="#084463" strokeWidth="2" strokeLinecap="round" />
        <path d="M28 -8C26 -14 32 -17 30 -23" stroke="#084463" strokeWidth="2" strokeLinecap="round" />
        {/* Handle */}
        <path
          d="M44 12H51C56 12 59 16 59 21C59 26 56 30 51 30H44"
          stroke="#084463"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Mug body */}
        <rect
          x="4"
          y="4"
          width="40"
          height="46"
          rx="8"
          fill="#FFFCF0"
          stroke="#084463"
          strokeWidth="2.6"
        />
        <text
          x="24"
          y="31"
          textAnchor="middle"
          fill="#084463"
          fontSize="13"
          fontWeight="800"
          fontFamily="JetBrains Mono, monospace"
        >
          {"</>"}
        </text>
      </g>

      {/* Desk surface line */}
      <path
        d="M22 262H372"
        stroke="#084463"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Stars & Sparkles around workspace */}
      <path
        d="M92 108L94.5 113.5L100.5 114.2L96 118.2L97.2 124L92 121L86.8 124L88 118.2L83.5 114.2L89.5 113.5L92 108Z"
        fill="#FFC64F"
        stroke="#084463"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M424 124L426.5 129.5L432.5 130.2L428 134.2L429.2 140L424 137L418.8 140L420 134.2L415.5 130.2L421.5 129.5L424 124Z"
        fill="#FFC64F"
        stroke="#084463"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M332 184V196M326 190H338" stroke="#2CBAC9" strokeWidth="2.4" strokeLinecap="round" />
    </svg>

    {/* Tilted Yellow Sticky Note (bottom-right, clean crisp spelling!) */}
    <div
      className="absolute right-2 sm:right-4 bottom-2 sm:bottom-3 rotate-3 bg-[#FFC64F] border-2 border-[#084463] px-4 py-2.5 rounded-lg shadow-[3px_4px_0_#084463]"
      aria-hidden="true"
    >
      <div className="w-8 h-2 bg-[#FFFCF0]/75 border border-[#084463]/40 rounded-xs mx-auto -mt-4 mb-1" />
      <p className="font-hand text-xl sm:text-2xl leading-tight text-[#084463] font-bold">
        a work in
        <br />
        progress...
      </p>
    </div>
  </div>
);

/** Illustrated Open Toolbox for Skills section */
export const ToolboxIllustration: React.FC = () => (
  <svg
    viewBox="0 0 260 190"
    fill="none"
    className="w-56 sm:w-64 h-auto select-none"
    aria-hidden="true"
  >
    <ellipse cx="128" cy="154" rx="104" ry="20" fill="#6BB9D4" fillOpacity="0.24" />
    {/* Wrench peeking out */}
    <g transform="translate(132, 36) rotate(22)">
      <rect x="10" y="18" width="12" height="58" rx="4" fill="#6BB9D4" stroke="#084463" strokeWidth="2.4" />
      <path
        d="M6 12C6 4 14 0 21 3L17 12L23 16L27 7C32 13 29 22 21 24H11C7 22 6 17 6 12Z"
        fill="#FFFCF0"
        stroke="#084463"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </g>
    {/* Ruler / Pencil peeking out */}
    <g transform="translate(74, 42) rotate(-14)">
      <rect x="0" y="0" width="18" height="62" rx="3" fill="#FFC64F" stroke="#084463" strokeWidth="2.4" />
      <line x1="0" y1="12" x2="8" y2="12" stroke="#084463" strokeWidth="2" />
      <line x1="0" y1="24" x2="11" y2="24" stroke="#084463" strokeWidth="2" />
      <line x1="0" y1="36" x2="8" y2="36" stroke="#084463" strokeWidth="2" />
    </g>
    {/* Toolbox lid / back */}
    <path
      d="M36 78L54 56H178L196 78H36Z"
      fill="#6BB9D4"
      stroke="#084463"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    {/* Toolbox handle */}
    <path
      d="M96 56V44C96 40.7 98.7 38 102 38H130C133.3 38 136 40.7 136 44V56"
      stroke="#084463"
      strokeWidth="3"
      strokeLinecap="round"
    />
    {/* Toolbox front body */}
    <rect
      x="32"
      y="78"
      width="168"
      height="72"
      rx="10"
      fill="#FFC64F"
      stroke="#084463"
      strokeWidth="2.8"
    />
    <line x1="32" y1="104" x2="200" y2="104" stroke="#084463" strokeWidth="2.5" />
    {/* Latch */}
    <rect
      x="104"
      y="95"
      width="24"
      height="18"
      rx="4"
      fill="#FFFCF0"
      stroke="#084463"
      strokeWidth="2.4"
    />
    {/* Little steaming mug beside toolbox */}
    <g transform="translate(210, 112)">
      <path d="M12 -4C10 -9 15 -11 13 -16" stroke="#084463" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M22 -5C20 -10 25 -12 23 -17" stroke="#084463" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M30 10H35C38.5 10 41 13 41 16.5C41 20 38.5 23 35 23H30" stroke="#084463" strokeWidth="2.3" />
      <rect x="2" y="4" width="28" height="32" rx="6" fill="#FFFCF0" stroke="#084463" strokeWidth="2.4" />
      <circle cx="16" cy="20" r="5" fill="#2CBAC9" />
    </g>
  </svg>
);
