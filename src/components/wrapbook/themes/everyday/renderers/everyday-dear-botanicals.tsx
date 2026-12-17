"use client";

import React from "react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import type { EverydayDearLayoutId } from "../../../wrapbook-catalog";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

export interface DearExtraCtx {
  pg: WrapbookPage;
  pageIndex: number;
  layout: EverydayDearLayoutId;
  isSpreadHalf: boolean;
  canEdit: boolean;
  showEphemera: boolean;
  bgStyle: React.CSSProperties;
  isDusty: boolean;
  ex: (key: string, fallback: string) => string;
  setEx: (key: string) => (v: string) => void;
  openPicker: (slotIndex: number, e: React.MouseEvent) => void;
  photoMap: WrapbookPageRenderContext["photoMap"];
  renderPhoto: (
    slotIndex: number,
    className: string,
    trimmed?: boolean
  ) => React.ReactNode;
}

/** Delicate pressed chamomile flower SVG (warm ivory petals + butter yellow center + olive stem) */
export function PressedChamomileSvg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 140" fill="none" className={className}>
      <path
        d="M58 134 C56 108, 60 88, 62 66"
        stroke="#586932"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M60 104 C44 96, 36 86, 46 82 C54 80, 60 94, 60 104 Z"
        fill="#9FB393"
        stroke="#586932"
        strokeWidth="1.4"
      />
      <path
        d="M61 92 C76 84, 86 76, 76 70 C68 68, 62 82, 61 92 Z"
        fill="#9FB393"
        stroke="#586932"
        strokeWidth="1.4"
      />
      {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => (
        <ellipse
          key={deg}
          cx="62"
          cy="34"
          rx="7.5"
          ry="20"
          fill="#FFFDF6"
          stroke="#D7CCB4"
          strokeWidth="1.2"
          transform={`rotate(${deg} 62 54)`}
        />
      ))}
      <circle cx="62" cy="54" r="12.5" fill="#F2C94C" stroke="#C9972C" strokeWidth="1.5" />
      <circle cx="58" cy="50" r="2.2" fill="#FFF7D6" opacity="0.85" />
      <circle cx="66" cy="57" r="1.8" fill="#B87E1E" opacity="0.55" />
      <circle cx="60" cy="59" r="1.5" fill="#B87E1E" opacity="0.45" />
    </svg>
  );
}

/** Pressed green garden leaf SVG with fine veins */
export function PressedLeafSvg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 150" fill="none" className={className}>
      <path
        d="M60 142 C60 116, 60 66, 62 18"
        stroke="#465928"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M62 16 C32 34, 18 76, 36 108 C46 122, 56 124, 60 122 C66 124, 78 120, 88 104 C104 74, 90 34, 62 16 Z"
        fill="#5F8D4E"
        fillOpacity="0.86"
        stroke="#3E5C2C"
        strokeWidth="1.8"
      />
      <path
        d="M61 42 L42 56 M61 62 L38 78 M61 84 L42 98 M61 46 L80 60 M61 68 L82 82 M60 90 L78 102"
        stroke="#3E5C2C"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

/** Pressed sweet basil leaf SVG */
export function PressedBasilSvg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className}>
      <path
        d="M22 104 C44 82, 68 58, 98 24"
        stroke="#3B6B3A"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M98 22 C62 18, 28 42, 26 76 C26 90, 34 98, 46 98 C78 98, 102 64, 98 22 Z"
        fill="#2F7D4A"
        fillOpacity="0.85"
        stroke="#1F5632"
        strokeWidth="1.8"
      />
      <path
        d="M78 44 L54 40 M64 58 L40 58 M52 72 L36 74 M72 52 L76 72 M58 66 L62 84"
        stroke="#A4CFA8"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
}

/** Slender pressed eucalyptus branch SVG */
export function EucalyptusBranchSvg({ className = "" }: { className?: string }) {
  const leaves: { cx: number; cy: number; rx: number; ry: number; rot: number; fill: string }[] = [
    { cx: 52, cy: 36, rx: 14, ry: 20, rot: -28, fill: "#7FA07A" },
    { cx: 92, cy: 62, rx: 15, ry: 22, rot: 36, fill: "#6C8F6A" },
    { cx: 44, cy: 96, rx: 16, ry: 23, rot: -42, fill: "#8DA987" },
    { cx: 96, cy: 132, rx: 17, ry: 24, rot: 32, fill: "#5F8362" },
    { cx: 46, cy: 172, rx: 17, ry: 24, rot: -38, fill: "#7FA07A" },
    { cx: 98, cy: 208, rx: 16, ry: 23, rot: 40, fill: "#8DA987" },
    { cx: 50, cy: 246, rx: 15, ry: 21, rot: -32, fill: "#6C8F6A" },
    { cx: 90, cy: 280, rx: 14, ry: 19, rot: 28, fill: "#7FA07A" },
  ];
  return (
    <svg viewBox="0 0 140 340" fill="none" className={className}>
      <path
        d="M72 332 C68 270, 76 210, 68 150 C62 98, 72 54, 68 18"
        stroke="#586932"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {leaves.map((lf, i) => (
        <ellipse
          key={i}
          cx={lf.cx}
          cy={lf.cy}
          rx={lf.rx}
          ry={lf.ry}
          fill={lf.fill}
          fillOpacity="0.86"
          stroke="#465928"
          strokeWidth="1.4"
          transform={`rotate(${lf.rot} ${lf.cx} ${lf.cy})`}
        />
      ))}
    </svg>
  );
}

/** Climbing S-curve ivy vine spanning the entire page */
export function ClimbingIvyVineSvg({ className = "" }: { className?: string }) {
  const ivyLeaves = [
    { x: 115, y: 120, r: -35, s: 1.05, c: "#2F7D4A" },
    { x: 185, y: 195, r: 28, s: 0.95, c: "#586932" },
    { x: 245, y: 280, r: -22, s: 1.1, c: "#2F7D4A" },
    { x: 300, y: 375, r: 42, s: 0.9, c: "#6C8F6A" },
    { x: 255, y: 470, r: -48, s: 1.0, c: "#2F7D4A" },
    { x: 190, y: 560, r: 24, s: 1.05, c: "#586932" },
    { x: 165, y: 655, r: -26, s: 0.92, c: "#2F7D4A" },
    { x: 245, y: 740, r: 36, s: 1.08, c: "#6C8F6A" },
    { x: 345, y: 795, r: -18, s: 0.98, c: "#2F7D4A" },
    { x: 430, y: 865, r: 32, s: 1.05, c: "#586932" },
    { x: 470, y: 955, r: -30, s: 0.9, c: "#2F7D4A" },
  ];
  return (
    <svg viewBox="0 0 600 1000" fill="none" className={className} preserveAspectRatio="none">
      <path
        d="M35 15 C140 120, 320 215, 290 385 C265 520, 115 580, 175 705 C235 830, 440 800, 560 985"
        stroke="#3D6B3F"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M35 15 C140 120, 320 215, 290 385 C265 520, 115 580, 175 705 C235 830, 440 800, 560 985"
        stroke="#88AA7F"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="10 18"
      />
      {ivyLeaves.map((lf, idx) => (
        <g
          key={idx}
          transform={`translate(${lf.x}, ${lf.y}) rotate(${lf.r}) scale(${lf.s})`}
        >
          <path
            d="M0 -28 C12 -18, 26 -16, 28 -2 C18 4, 22 18, 8 24 C2 18, -2 18, -8 24 C-22 18, -18 4, -28 -2 C-26 -16, -12 -18, 0 -28 Z"
            fill={lf.c}
            fillOpacity="0.88"
            stroke="#1F4A2C"
            strokeWidth="1.6"
          />
          <path d="M0 -22 L0 18 M0 -4 L16 -2 M0 -4 L-16 -2" stroke="#B6D3AE" strokeWidth="1.1" opacity="0.7" />
        </g>
      ))}
    </svg>
  );
}

/** Pressed four-leaf clover & single marigold petal SVG */
export function PressedCloverSvg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className}>
      <path d="M58 64 C56 84, 52 98, 42 112" stroke="#476632" strokeWidth="2.8" strokeLinecap="round" />
      {[0, 90, 180, 270].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 58 58)`}>
          <path
            d="M58 58 C44 46, 36 28, 48 20 C54 16, 58 24, 58 30 C58 24, 62 16, 68 20 C80 28, 72 46, 58 58 Z"
            fill="#4B8B4E"
            fillOpacity="0.88"
            stroke="#2E5931"
            strokeWidth="1.5"
          />
        </g>
      ))}
      <ellipse
        cx="94"
        cy="86"
        rx="11"
        ry="18"
        fill="#F4A62A"
        stroke="#C47412"
        strokeWidth="1.4"
        transform="rotate(34 94 86)"
      />
    </svg>
  );
}

/** Pressed green fern frond SVG */
export function PressedFernSvg({ className = "" }: { className?: string }) {
  const pairs = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  return (
    <svg viewBox="0 0 140 240" fill="none" className={className}>
      <path
        d="M72 232 C68 175, 70 115, 74 16"
        stroke="#355E34"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {pairs.map((i) => {
        const y = 38 + i * 20;
        const w = 14 + Math.sin(((i + 1) / 10) * Math.PI) * 34;
        return (
          <g key={i}>
            <ellipse
              cx={72 - w * 0.6}
              cy={y}
              rx={w * 0.6}
              ry={5.2}
              fill="#3B7A47"
              fillOpacity="0.9"
              stroke="#244E2C"
              strokeWidth="1"
              transform={`rotate(-18 ${72 - w * 0.6} ${y})`}
            />
            <ellipse
              cx={72 + w * 0.6}
              cy={y + 4}
              rx={w * 0.6}
              ry={5.2}
              fill="#4B8B4E"
              fillOpacity="0.9"
              stroke="#244E2C"
              strokeWidth="1"
              transform={`rotate(18 ${72 + w * 0.6} ${y + 4})`}
            />
          </g>
        );
      })}
    </svg>
  );
}

/** Fresh leafy rosemary sprig SVG */
export function RosemarySprigSvg({ className = "" }: { className?: string }) {
  const needles = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  return (
    <svg viewBox="0 0 140 220" fill="none" className={className}>
      <path d="M70 212 C66 155, 74 96, 70 14" stroke="#5D513A" strokeWidth="3.2" strokeLinecap="round" />
      {needles.map((i) => {
        const y = 26 + i * 16;
        return (
          <g key={i}>
            <path
              d={`M70 ${y} Q 46 ${y - 6}, 30 ${y - 16}`}
              stroke="#3F6E42"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <path
              d={`M70 ${y + 3} Q 94 ${y - 3}, 110 ${y - 13}`}
              stroke="#527F4D"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </g>
        );
      })}
    </svg>
  );
}

/** Tiny yellow wildflower SVG */
export function YellowWildflowerSvg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className}>
      <path d="M50 56 C48 72, 46 84, 38 94" stroke="#586932" strokeWidth="2.6" strokeLinecap="round" />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse
          key={deg}
          cx="50"
          cy="30"
          rx="8"
          ry="15"
          fill="#F7DF75"
          stroke="#C8A229"
          strokeWidth="1.2"
          transform={`rotate(${deg} 50 46)`}
        />
      ))}
      <circle cx="50" cy="46" r="8" fill="#D98B2B" />
    </svg>
  );
}
