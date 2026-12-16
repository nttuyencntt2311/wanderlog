"use client";

import React from "react";
import { InlineText } from "../../../shared/InlineText";
import {
  ClimbingIvyVineSvg,
  EucalyptusBranchSvg,
  PressedBasilSvg,
  PressedChamomileSvg,
  PressedCloverSvg,
  PressedLeafSvg,
  type DearExtraCtx,
} from "./everyday-dear-botanicals";

const TORN_FLAP_CLIP =
  "polygon(0 14%, 16% 5%, 34% 13%, 54% 3%, 74% 12%, 92% 2%, 100% 11%, 100% 100%, 0 100%)";
const TORN_CORNER_FLAP_CLIP =
  "polygon(0 0, 12% 10%, 24% 22%, 38% 35%, 51% 46%, 64% 59%, 78% 71%, 90% 86%, 100% 100%, 0 100%)";
const CHALK_SMEAR_CLIP =
  "polygon(12% 0, 88% 4%, 96% 45%, 84% 98%, 8% 94%, 2% 52%)";
const SHARD_CLIPS = [
  "polygon(8% 0, 96% 6%, 100% 78%, 68% 100%, 0 88%, 4% 34%)",
  "polygon(0 12%, 86% 0, 100% 62%, 78% 100%, 12% 92%, 2% 48%)",
  "polygon(14% 2%, 94% 10%, 98% 92%, 44% 100%, 0 74%, 6% 24%)",
  "polygon(4% 8%, 92% 0, 100% 84%, 52% 98%, 0 82%, 8% 38%)",
];
const TISSUE_DIAGONAL_CLIP = "polygon(12% 0, 100% 24%, 88% 100%, 0 76%)";
const PARK_BLOB_CLIP =
  "polygon(14% 4%, 78% 0, 100% 38%, 84% 92%, 22% 100%, 0 54%)";
const CANAL_BLOB_CLIP =
  "polygon(0 38%, 42% 12%, 100% 0, 100% 72%, 58% 100%, 0 88%)";
const TORN_TIMETABLE_CLIP =
  "polygon(12% 0, 100% 0, 100% 100%, 0 88%, 8% 42%)";
const RIPPED_MASTHEAD_CLIP =
  "polygon(0 0, 82% 0, 76% 18%, 88% 36%, 72% 56%, 84% 78%, 68% 100%, 0 100%)";
const TORN_BAG_CLIP =
  "polygon(0 14%, 22% 4%, 48% 12%, 76% 0, 100% 18%, 94% 92%, 12% 100%, 4% 62%)";
const TORN_WINDOW_CLIP =
  "polygon(4% 6%, 18% 2%, 34% 7%, 52% 1%, 72% 6%, 90% 2%, 98% 10%, 95% 28%, 99% 50%, 94% 74%, 98% 92%, 86% 98%, 64% 94%, 42% 99%, 18% 94%, 3% 97%, 7% 76%, 2% 52%, 8% 26%)";

export function renderEverydayDearExtra1(
  c: DearExtraCtx
): React.ReactElement | null {
  const {
    layout,
    isSpreadHalf,
    canEdit,
    showEphemera,
    bgStyle,
    isDusty,
    ex,
    setEx,
    renderPhoto,
  } = c;

  const ink = isDusty ? "#FAF7F0" : "#1F2421";

  /* ── 11 · FIELD NOTES INDEX & CLOSING SEED PACKET ── */
  if (layout === "de-seed-packet") {
    return (
      <div
        className="relative flex-1 h-full min-h-full w-full overflow-hidden"
        style={{ ...bgStyle, color: ink }}
      >
        {/* Bottom-left delicate hand-drawn olive vine */}
        {showEphemera && (
          <svg
            className="pointer-events-none absolute -bottom-2 -left-2 z-[1] h-[34%] w-[40%] opacity-70"
            viewBox="0 0 460 520"
            fill="none"
          >
            <path
              d="M10 510 C40 420, 110 380, 140 290 C170 200, 250 180, 310 110"
              stroke="#586932"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M95 390 C65 360, 75 330, 105 340 C125 350, 115 385, 95 390 Z"
              stroke="#586932"
              strokeWidth="2.5"
            />
            <path
              d="M155 270 C190 250, 210 275, 185 295 C165 305, 145 285, 155 270 Z"
              stroke="#586932"
              strokeWidth="2.5"
            />
            <path
              d="M240 175 C215 145, 235 120, 260 138 C275 150, 260 178, 240 175 Z"
              stroke="#586932"
              strokeWidth="2.5"
            />
            <path
              d="M310 110 C325 85, 355 95, 338 118 C325 132, 305 122, 310 110 Z"
              stroke="#586932"
              strokeWidth="2.5"
            />
          </svg>
        )}

        {/* 3 postage-stamp micro thumbnails in upper-left arc */}
        <div
          className="absolute z-[2] -rotate-[8deg] bg-[#FAF7F0] p-1"
          style={{
            left: "7%",
            top: "7%",
            width: "16%",
            height: "15.5%",
            border: "2px dotted #586932",
            boxShadow: "0 6px 14px rgba(31,36,33,0.14)",
          }}
        >
          {renderPhoto(0, "h-full w-full", false)}
        </div>
        <div
          className="absolute z-[2] rotate-[5deg] bg-[#FAF7F0] p-1"
          style={{
            left: "26.5%",
            top: "12%",
            width: "16%",
            height: "15.5%",
            border: "2px dotted #586932",
            boxShadow: "0 6px 14px rgba(31,36,33,0.14)",
          }}
        >
          {renderPhoto(1, "h-full w-full", false)}
        </div>
        <div
          className="absolute z-[2] -rotate-[3deg] bg-[#FAF7F0] p-1"
          style={{
            left: "45.5%",
            top: "6.5%",
            width: "16%",
            height: "15.5%",
            border: "2px dotted #586932",
            boxShadow: "0 6px 14px rgba(31,36,33,0.14)",
          }}
        >
          {renderPhoto(2, "h-full w-full", false)}
        </div>

        {/* Dotted cobalt lines & micro-dates */}
        {showEphemera && (
          <svg
            className="pointer-events-none absolute left-[6%] top-[5%] z-[3] h-[25%] w-[56%]"
            viewBox="0 0 640 380"
            fill="none"
          >
            <path
              d="M170 250 C215 275, 235 275, 255 258"
              stroke="#1849D6"
              strokeWidth="3"
              strokeDasharray="6 7"
              strokeLinecap="round"
            />
            <path
              d="M415 225 C440 205, 455 190, 475 180"
              stroke="#1849D6"
              strokeWidth="3"
              strokeDasharray="6 7"
              strokeLinecap="round"
            />
          </svg>
        )}

        <div
          className="absolute z-[3] font-handwriting text-[#1849D6]"
          style={{ left: "8%", top: "23.5%" }}
        >
          <InlineText
            value={ex("deSeedCap1", "03 / soil")}
            onChange={setEx("deSeedCap1")}
            editable={canEdit}
            className={isSpreadHalf ? "text-[11px]" : "text-[13px]"}
          />
        </div>
        <div
          className="absolute z-[3] font-handwriting text-[#1849D6]"
          style={{ left: "27%", top: "28.5%" }}
        >
          <InlineText
            value={ex("deSeedCap2", "05 / coffee")}
            onChange={setEx("deSeedCap2")}
            editable={canEdit}
            className={isSpreadHalf ? "text-[11px]" : "text-[13px]"}
          />
        </div>
        <div
          className="absolute z-[3] font-handwriting text-[#1849D6]"
          style={{ left: "46%", top: "23%" }}
        >
          <InlineText
            value={ex("deSeedCap3", "07 / rain")}
            onChange={setEx("deSeedCap3")}
            editable={canEdit}
            className={isSpreadHalf ? "text-[11px]" : "text-[13px]"}
          />
        </div>

        {/* Cobalt Blue rubber archive stamp top-right */}
        {showEphemera && (
          <div
            className="absolute right-[6%] top-[8%] z-[4] rotate-[9deg] border-[3px] border-[#1849D6] p-1 text-[#1849D6] opacity-90"
          >
            <div className="border border-[#1849D6] px-2.5 py-1 text-center">
              <InlineText
                value={ex("deSeedStamp1", "CHAPTER COMPLETE")}
                onChange={setEx("deSeedStamp1")}
                editable={canEdit}
                className="block font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.16em]"
              />
              <InlineText
                value={ex("deSeedStamp2", "COLLECTED BY HAND")}
                onChange={setEx("deSeedStamp2")}
                editable={canEdit}
                className="block font-mono-meta text-[7px] uppercase tracking-[0.14em]"
              />
            </div>
          </div>
        )}

        {/* Oversized italic editorial closing line mid-left */}
        <div className="absolute left-[7%] top-[43%] z-[4] w-[46%]">
          <InlineText
            value={ex("deSeedHeadline", "little things\ngrow here.")}
            onChange={setEx("deSeedHeadline")}
            editable={canEdit}
            multiline
            className={`whitespace-pre-line font-editorial italic font-semibold leading-[1.02] tracking-tight ${
              isSpreadHalf ? "text-[30px]" : "text-[40px] sm:text-[46px]"
            }`}
          />
        </div>

        {/* Dried chamomile & pressed leaf peeking from seed packet */}
        {showEphemera && (
          <>
            <div
              className="pointer-events-none absolute z-[4] -rotate-[18deg]"
              style={{ right: "25%", bottom: "44%", width: "16%", height: "15%" }}
            >
              <PressedChamomileSvg className="h-full w-full drop-shadow-xs" />
            </div>
            <div
              className="pointer-events-none absolute z-[4] rotate-[12deg]"
              style={{ right: "9%", bottom: "44%", width: "16%", height: "16%" }}
            >
              <PressedLeafSvg className="h-full w-full drop-shadow-xs" />
            </div>
          </>
        )}

        {/* Hero Seed Packet lower-right */}
        <aside
          className="absolute -bottom-[3%] -right-[3%] z-[5] flex -rotate-[6deg] flex-col justify-between bg-[#FAF7F0] p-4 sm:p-5"
          style={{
            width: "46%",
            height: "52%",
            clipPath: TORN_FLAP_CLIP,
            border: "2px solid #2F7D4A",
            boxShadow: "-8px 14px 26px rgba(31,36,33,0.22)",
          }}
        >
          <div className="border-b-2 border-[#2F7D4A] pb-2 pt-4 text-center">
            <InlineText
              value={ex("deSeedPacketSub", "HEIRLOOM EDITION • PACKET NO. 10")}
              onChange={setEx("deSeedPacketSub")}
              editable={canEdit}
              className="block font-mono-meta text-[6.5px] font-bold uppercase tracking-[0.18em] text-[#E03A26]"
            />
            <InlineText
              value={ex("deSeedPacketTitle", "WILDFLOWERS &\nSMALL JOYS")}
              onChange={setEx("deSeedPacketTitle")}
              editable={canEdit}
              multiline
            className={`whitespace-pre-line mt-1 block font-editorial font-bold uppercase leading-[1.06] text-[#2F7D4A] ${
                isSpreadHalf ? "text-[14px]" : "text-[18px]"
              }`}
            />
          </div>

          <div
            className="mx-auto my-2 flex-1 w-[82%] overflow-hidden rounded-[2px]"
            style={{ border: "1px solid rgba(47,125,74,0.32)" }}
          >
            {renderPhoto(3, "h-full w-full", false)}
          </div>

          <div className="border-t-2 border-[#2F7D4A] pb-1 pt-2 text-center">
            <InlineText
              value={ex("deSeedPlant", "PLANT DAILY")}
              onChange={setEx("deSeedPlant")}
              editable={canEdit}
              className="block font-mono-meta text-[11px] font-bold uppercase tracking-[0.2em] text-[#E03A26]"
            />
            <InlineText
              value={ex("deSeedCare", "SUNLIGHT, WATER & SLOW MORNINGS")}
              onChange={setEx("deSeedCare")}
              editable={canEdit}
              className="mt-0.5 block font-mono-meta text-[6.5px] uppercase tracking-[0.12em] text-[#586932]"
            />
          </div>
        </aside>

        {/* Warm handwritten closing signature */}
        <div className="absolute bottom-[7%] left-[8.5%] z-[6] -rotate-[2deg]">
          <InlineText
            value={ex("deSeedSign", "until the next roll of film,")}
            onChange={setEx("deSeedSign")}
            editable={canEdit}
            className={`block font-handwriting ${
              isSpreadHalf ? "text-[14px]" : "text-[18px]"
            }`}
          />
          <InlineText
            value={ex("deSeedAuthor", "— m.")}
            onChange={setEx("deSeedAuthor")}
            editable={canEdit}
            className={`block font-handwriting font-bold text-[#2F7D4A] ${
              isSpreadHalf ? "text-[15px]" : "text-[19px]"
            }`}
          />
        </div>
      </div>
    );
  }

  /* ── 12 · DEEP INSIDE THE GREENHOUSE ── */
  if (layout === "de-greenhouse") {
    return (
      <div className="relative flex-1 h-full min-h-full w-full overflow-hidden bg-[#1F2421]">
        {/* Full-bleed photo */}
        <div className="absolute inset-0 z-[1]">
          {renderPhoto(0, "h-full w-full", false)}
        </div>

        {/* Soft upper-right scrim for crisp white serif title */}
        <div
          className="pointer-events-none absolute right-0 top-0 z-[2] h-[34%] w-[60%]"
          style={{
            background:
              "radial-gradient(circle at top right, rgba(31,36,33,0.72), transparent 74%)",
          }}
        />

        {/* Upper-right italic editorial title */}
        <header className="absolute right-[7%] top-[6%] z-[3] w-[46%] text-right">
          <InlineText
            value={ex("deGhTitle", "humid air &\nquiet glass")}
            onChange={setEx("deGhTitle")}
            editable={canEdit}
            multiline
            className={`whitespace-pre-line font-editorial italic font-semibold leading-[1.04] text-[#FAF7F0] drop-shadow-md ${
              isSpreadHalf ? "text-[24px]" : "text-[34px] sm:text-[38px]"
            }`}
          />
        </header>

        {/* Bottom-left torn triangular paper flap */}
        <aside
          className="absolute bottom-0 left-0 z-[4] flex flex-col justify-end bg-[#FAF7F0] p-4 sm:p-5"
          style={{
            width: "44%",
            height: "33%",
            clipPath: TORN_CORNER_FLAP_CLIP,
            filter: "drop-shadow(6px -6px 14px rgba(31,36,33,0.28))",
          }}
        >
          <div className="mb-1.5">
            <span className="inline-block -rotate-[4deg] bg-[#E03A26] px-2 py-0.5 font-mono-meta text-[10px] font-bold uppercase tracking-[0.16em] text-[#FAF7F0]">
              <InlineText
                value={ex("deGhTime", "10:22 AM")}
                onChange={setEx("deGhTime")}
                editable={canEdit}
              />
            </span>
          </div>
          <div className="max-w-[78%]">
            <InlineText
              value={ex(
                "deGhNote",
                "glasses fogged up the second I stepped inside—smells like damp moss & warm terracotta."
              )}
              onChange={setEx("deGhNote")}
              editable={canEdit}
              multiline
            className={`whitespace-pre-line font-handwriting leading-[1.16] text-[#1849D6] ${
                isSpreadHalf ? "text-[11px]" : "text-[14px]"
              }`}
            />
          </div>
        </aside>

        {/* Translucent Leaf Green washi strip bridging torn seam */}
        {showEphemera && (
          <div
            className="pointer-events-none absolute z-[5] -rotate-[38deg] bg-[#2F7D4A]/75 shadow-xs"
            style={{ left: "16%", bottom: "15%", width: "13%", height: "2.4%" }}
          />
        )}
      </div>
    );
  }

  /* ── 13 · FIVE MINUTES ON THE BALCONY ── */
  if (layout === "de-balcony") {
    return (
      <div
        className="relative flex-1 h-full min-h-full w-full overflow-hidden"
        style={{ ...bgStyle, color: ink }}
      >
        {/* Faint vertical Sage Green chalk smear behind right stack */}
        {showEphemera && (
          <div
            className="pointer-events-none absolute z-[1] bg-[#9FB393]/35"
            style={{
              left: "52%",
              top: "5%",
              width: "27%",
              height: "89%",
              clipPath: CHALK_SMEAR_CLIP,
            }}
          />
        )}

        {/* 4 cascading borderless photos on right 55% */}
        <div
          className="absolute z-[2] rotate-[4deg] overflow-hidden shadow-lg"
          style={{ left: "54%", top: "4%", width: "47%", height: "22%" }}
        >
          {renderPhoto(0, "h-full w-full", false)}
        </div>
        <div
          className="absolute z-[3] -rotate-[3deg] overflow-hidden shadow-lg"
          style={{ left: "42%", top: "23%", width: "46%", height: "24%" }}
        >
          {renderPhoto(1, "h-full w-full", false)}
        </div>
        <div
          className="absolute z-[2] rotate-[6deg] overflow-hidden shadow-lg"
          style={{ left: "57%", top: "44%", width: "35%", height: "26%" }}
        >
          {renderPhoto(2, "h-full w-full", false)}
        </div>
        <div
          className="absolute z-[4] -rotate-[2deg] overflow-hidden shadow-xl"
          style={{ left: "40%", top: "68%", width: "52%", height: "33%" }}
        >
          {renderPhoto(3, "h-full w-full", false)}
        </div>

        {/* Giant italic numeral 05 top-left */}
        <header className="absolute left-[6%] top-[5%] z-[5]">
          <InlineText
            value={ex("deBalNum", "05")}
            onChange={setEx("deBalNum")}
            editable={canEdit}
            className={`block font-editorial italic font-bold leading-[0.88] tracking-tighter text-[#586932] ${
              isSpreadHalf ? "text-[62px]" : "text-[82px] sm:text-[92px]"
            }`}
          />
          <InlineText
            value={ex("deBalTitle", "MINUTES ON THE BALCONY")}
            onChange={setEx("deBalTitle")}
            editable={canEdit}
            className="mt-1.5 block font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.16em]"
          />
        </header>

        {/* Handwritten reactions left column */}
        <div className="absolute left-[7%] top-[28%] z-[5] w-[30%]">
          <InlineText
            value={ex("deBalNote1", "first cherry tomato turning red!")}
            onChange={setEx("deBalNote1")}
            editable={canEdit}
            multiline
            className={`whitespace-pre-line font-handwriting leading-[1.18] ${
              isSpreadHalf ? "text-[13px]" : "text-[16px]"
            }`}
          />
        </div>

        {/* Pressed basil leaf + Butter Yellow tape */}
        {showEphemera && (
          <>
            <div
              className="pointer-events-none absolute z-[5] -rotate-[16deg]"
              style={{ left: "7%", top: "44%", width: "16%", height: "13%" }}
            >
              <PressedBasilSvg className="h-full w-full drop-shadow-xs" />
            </div>
            <div
              className="pointer-events-none absolute z-[6] rotate-[24deg] bg-[#F7DF75]/85"
              style={{ left: "11.5%", top: "49%", width: "9%", height: "2%" }}
            />
          </>
        )}

        <div className="absolute left-[7.5%] top-[73%] z-[5] w-[29%]">
          <InlineText
            value={ex("deBalNote2", "warm terracotta tiles under bare heels at 4pm")}
            onChange={setEx("deBalNote2")}
            editable={canEdit}
            multiline
            className={`whitespace-pre-line font-handwriting leading-[1.18] ${
              isSpreadHalf ? "text-[13px]" : "text-[16px]"
            }`}
          />
        </div>

        {/* Looping Cobalt Blue arrows */}
        {showEphemera && (
          <svg
            className="pointer-events-none absolute inset-0 z-[6] h-full w-full"
            viewBox="0 0 1200 1600"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M290 485 C350 510, 410 470, 485 480"
              stroke="#1849D6"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M470 468 L488 480 L472 494"
              stroke="#1849D6"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M310 1235 C375 1225, 420 1255, 465 1235"
              stroke="#1849D6"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M450 1222 L468 1234 L455 1250"
              stroke="#1849D6"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
    );
  }

  /* ── 14 · WALKING THROUGH TWO SEASONS ── */
  if (layout === "de-two-seasons") {
    return (
      <div
        className="relative flex-1 h-full min-h-full w-full overflow-hidden"
        style={{ ...bgStyle, color: ink }}
      >
        {/* Left 28% Butter Yellow art paper strip */}
        <div
          className="absolute left-0 top-0 z-[1] h-full bg-[#F7DF75]"
          style={{ width: "28%" }}
        />

        {/* Vertical rotated headline on yellow strip */}
        <div
          className="pointer-events-none absolute z-[2] flex items-center justify-center"
          style={{ left: "0%", top: "0%", width: "26%", height: "100%" }}
        >
          <div className="-rotate-90 whitespace-nowrap font-mono-meta font-bold uppercase tracking-[0.22em] text-[#1F2421]">
            <InlineText
              value={ex("deTwoVert", "THE LONG WAY HOME")}
              onChange={setEx("deTwoVert")}
              editable={canEdit}
              className={isSpreadHalf ? "text-[18px]" : "text-[24px]"}
            />
          </div>
        </div>

        {/* Narrow 100% height vertical photo ribbon */}
        <div
          className="absolute top-0 z-[3] h-full overflow-hidden shadow-xl"
          style={{ left: "26%", width: "20%" }}
        >
          {renderPhoto(0, "h-full w-full", false)}
        </div>

        {/* 3 horizontal slivers of tape / newsprint */}
        {showEphemera && (
          <>
            <div
              className="pointer-events-none absolute z-[4] -rotate-[4deg] bg-[#1849D6]/90"
              style={{ left: "22%", top: "13%", width: "10.5%", height: "1.9%" }}
            />
            <div
              className="absolute z-[4] flex rotate-[3deg] items-center border border-[#1F2421] bg-[#FAF7F0]/90 px-1.5"
              style={{ left: "39%", top: "46%", width: "13%", height: "2.4%" }}
            >
              <InlineText
                value={ex("deTwoStrip", "— autumn leaves —")}
                onChange={setEx("deTwoStrip")}
                editable={canEdit}
                className="truncate font-editorial text-[7px] text-[#1F2421]"
              />
            </div>
            <div
              className="pointer-events-none absolute z-[4] rotate-[5deg] bg-[#1849D6]/90"
              style={{ left: "24%", top: "81%", width: "9.5%", height: "1.9%" }}
            />
            {/* Bright Tomato Red circular FRESH produce sticker */}
            <div
              className="absolute z-[5] flex -rotate-[12deg] items-center justify-center rounded-full bg-[#E03A26] text-[#FAF7F0] shadow-md"
              style={{ left: "41%", top: "27%", width: "10%", aspectRatio: "1 / 1" }}
            >
              <InlineText
                value={ex("deTwoBadge", "FRESH")}
                onChange={setEx("deTwoBadge")}
                editable={canEdit}
                className="font-mono-meta text-[9px] font-bold uppercase tracking-[0.14em]"
              />
            </div>
          </>
        )}

        {/* Right poetic paragraphs */}
        <section
          className="absolute z-[4] space-y-4"
          style={{ left: "53%", top: "16%", width: "40%" }}
        >
          <InlineText
            value={ex(
              "deTwoP1",
              "Half the street is still wearing summer green while the corner sycamore drops dry gold onto the hood of a parked car."
            )}
            onChange={setEx("deTwoP1")}
            editable={canEdit}
            multiline
            className={`whitespace-pre-line block font-editorial leading-[1.52] ${
              isSpreadHalf ? "text-[11px]" : "text-[13.5px]"
            }`}
          />
          <div className="pl-4">
            <InlineText
              value={ex(
                "deTwoP2",
                "Walking slower makes the seam between seasons stretch out for blocks."
              )}
              onChange={setEx("deTwoP2")}
              editable={canEdit}
              multiline
            className={`whitespace-pre-line block font-editorial italic leading-[1.52] text-[#586932] ${
                isSpreadHalf ? "text-[11px]" : "text-[13.5px]"
              }`}
            />
          </div>
          <InlineText
            value={ex(
              "deTwoP3",
              "* took the alley behind the bakery just to catch the last warm light."
            )}
            onChange={setEx("deTwoP3")}
            editable={canEdit}
            multiline
            className={`whitespace-pre-line block font-handwriting leading-[1.2] text-[#1849D6] ${
              isSpreadHalf ? "text-[13px]" : "text-[16px]"
            }`}
          />
        </section>

        {/* Dried twig SVG bottom-right */}
        {showEphemera && (
          <svg
            className="pointer-events-none absolute -right-1 bottom-[2.5%] z-[5] h-[14%] w-[24%]"
            viewBox="0 0 280 220"
            fill="none"
          >
            <path
              d="M270 190 C210 145, 140 100, 50 40"
              stroke="#586932"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M165 115 C140 85, 130 60, 120 42"
              stroke="#586932"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M110 80 C95 105, 80 120, 62 132"
              stroke="#586932"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>
    );
  }

  /* ── 15 · POCKET CRUMBS OF A TUESDAY ── */
  if (layout === "de-tuesday-crumbs") {
    const shards: {
      slot: number;
      style: React.CSSProperties;
      clip: string;
      capKey?: string;
      capFallback?: string;
      capStyle?: React.CSSProperties;
    }[] = [
      {
        slot: 0,
        style: { left: "-2%", top: "9%", width: "19%", height: "14%", transform: "rotate(-14deg)" },
        clip: SHARD_CLIPS[0],
        capKey: "deCrumb1",
        capFallback: "missed the light",
        capStyle: { left: "5%", top: "24%" },
      },
      {
        slot: 1,
        style: { left: "32.5%", top: "11%", width: "18%", height: "13%", transform: "rotate(9deg)" },
        clip: SHARD_CLIPS[1],
        capKey: "deCrumb2",
        capFallback: "still warm",
        capStyle: { left: "36%", top: "25%" },
      },
      {
        slot: 2,
        style: { right: "-2%", top: "6%", width: "21%", height: "14%", transform: "rotate(16deg)" },
        clip: SHARD_CLIPS[2],
      },
      {
        slot: 3,
        style: { left: "43%", top: "36%", width: "19.5%", height: "14%", transform: "rotate(-18deg)" },
        clip: SHARD_CLIPS[3],
        capKey: "deCrumb3",
        capFallback: "lucky four-leaf?",
        capStyle: { left: "45%", top: "51.5%" },
      },
      {
        slot: 4,
        style: { right: "9%", top: "43%", width: "16.5%", height: "11.5%", transform: "rotate(12deg)" },
        clip: SHARD_CLIPS[0],
      },
      {
        slot: 5,
        style: { left: "17.5%", top: "52.5%", width: "18.5%", height: "13.5%", transform: "rotate(-9deg)" },
        clip: SHARD_CLIPS[1],
        capKey: "deCrumb4",
        capFallback: "sweetest tangerine",
        capStyle: { left: "19%", top: "67%" },
      },
      {
        slot: 6,
        style: { right: "11%", bottom: "10%", width: "20%", height: "14.5%", transform: "rotate(21deg)" },
        clip: SHARD_CLIPS[2],
        capKey: "deCrumb5",
        capFallback: "sunbeam nap",
        capStyle: { right: "11%", bottom: "6.5%" },
      },
    ];

    return (
      <div
        className="relative flex-1 h-full min-h-full w-full overflow-hidden"
        style={{ ...bgStyle, color: ink }}
      >
        {/* Cobalt Blue constellation dotted lines */}
        {showEphemera && (
          <svg
            className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
            viewBox="0 0 1200 1600"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M120 260 Q 320 190, 480 280 T 820 220 T 1060 320"
              stroke="#1849D6"
              strokeWidth="2.8"
              strokeDasharray="7 8"
            />
            <path
              d="M480 280 Q 420 520, 620 680 T 340 940 T 760 1120 T 940 1320"
              stroke="#1849D6"
              strokeWidth="2.8"
              strokeDasharray="7 8"
            />
            <path
              d="M620 680 Q 880 620, 980 780"
              stroke="#1849D6"
              strokeWidth="2.8"
              strokeDasharray="7 8"
            />
          </svg>
        )}

        {/* 7 polygonal photo shards + captions */}
        {shards.map((s) => (
          <React.Fragment key={s.slot}>
            <div
              className="absolute z-[2]"
              style={{
                ...s.style,
                filter: "drop-shadow(0 6px 12px rgba(31,36,33,0.16))",
              }}
            >
              <div className="h-full w-full overflow-hidden" style={{ clipPath: s.clip }}>
                {renderPhoto(s.slot, "h-full w-full", false)}
              </div>
            </div>
            {s.capKey && s.capFallback && s.capStyle && (
              <div className="absolute z-[3]" style={s.capStyle}>
                <InlineText
                  value={ex(s.capKey, s.capFallback)}
                  onChange={setEx(s.capKey)}
                  editable={canEdit}
                  className={`font-handwriting ${
                    isSpreadHalf ? "text-[11px]" : "text-[13.5px]"
                  }`}
                />
              </div>
            )}
          </React.Fragment>
        ))}

        {/* Tomato Red boxed title lower-left */}
        <div
          className="absolute bottom-[7%] left-[7%] z-[4] border-2 border-[#E03A26] px-3 py-1.5 text-[#E03A26]"
        >
          <InlineText
            value={ex("deCrumbTitle", "TUESDAY FRAGMENTS")}
            onChange={setEx("deCrumbTitle")}
            editable={canEdit}
            className="font-mono-meta text-[10px] font-bold uppercase tracking-[0.16em]"
          />
        </div>
      </div>
    );
  }

  /* ── 16 · B IS FOR BOTANICAL BREATH ── */
  if (layout === "de-botanical-breath") {
    return (
      <div
        className="relative flex-1 h-full min-h-full w-full overflow-hidden"
        style={{ ...bgStyle, color: ink }}
      >
        {/* Subtle Sage Green watercolor halo */}
        <div
          className="pointer-events-none absolute left-[18%] top-[21%] z-[1] h-[48%] w-[64%] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(159,179,147,0.34), transparent 70%)",
          }}
        />

        {/* Monumental "SLOW" */}
        <div className="pointer-events-none absolute -left-[3%] top-[6%] z-[2] select-none">
          <span
            className={`font-editorial font-bold uppercase leading-[0.86] tracking-[-0.06em] text-[#2F7D4A] ${
              isSpreadHalf ? "text-[118px]" : "text-[156px] sm:text-[176px]"
            }`}
          >
            SLOW
          </span>
        </div>

        {/* Pressed eucalyptus branch weaving over SLOW and behind BLOOM */}
        {showEphemera && (
          <div
            className="pointer-events-none absolute z-[3] rotate-[18deg]"
            style={{ left: "14%", top: "15%", width: "32%", height: "48%" }}
          >
            <EucalyptusBranchSvg className="h-full w-full opacity-90" />
          </div>
        )}

        {/* Monumental "BLOOM" */}
        <div className="pointer-events-none absolute -left-[2%] top-[32%] z-[4] select-none whitespace-nowrap">
          <span
            className={`font-editorial italic font-bold uppercase leading-[0.9] tracking-[-0.06em] text-[#586932] ${
              isSpreadHalf ? "text-[112px]" : "text-[150px] sm:text-[168px]"
            }`}
          >
            B
          </span>
          <span
            className={`font-editorial italic font-bold uppercase leading-[0.9] tracking-[-0.05em] text-[#586932] ${
              isSpreadHalf ? "text-[88px]" : "text-[118px] sm:text-[134px]"
            }`}
          >
            LOOM
          </span>
        </div>

        {/* Single glossy borderless photo perched on B */}
        <div
          className="absolute z-[5] rotate-[5deg] overflow-hidden shadow-xl"
          style={{ left: "21%", top: "43%", width: "24%", height: "28%" }}
        >
          {renderPhoto(0, "h-full w-full", false)}
        </div>

        {/* Translucent tape above photo */}
        {showEphemera && (
          <div
            className="pointer-events-none absolute z-[6] -rotate-[6deg] bg-[#FAF7F0]/75"
            style={{
              left: "28%",
              top: "41.5%",
              width: "9.5%",
              height: "1.9%",
              border: "1px solid rgba(88,105,50,0.28)",
            }}
          />
        )}

        {/* Micro-manifesto bottom-left */}
        <footer className="absolute bottom-[6%] left-[7%] z-[6]">
          <InlineText
            value={ex(
              "deBotManifesto",
              "NOTHING RUSHED.\nONE LEAF AT A TIME.\nBREATHE IN THE GREEN."
            )}
            onChange={setEx("deBotManifesto")}
            editable={canEdit}
            multiline
            className="whitespace-pre-line font-mono-meta text-[8.5px] font-semibold uppercase leading-[1.7] tracking-[0.14em]"
          />
        </footer>

        {/* Tomato Red star doodle & Cobalt Blue date stamp */}
        {showEphemera && (
          <>
            <svg
              className="pointer-events-none absolute bottom-[7.5%] left-[35%] z-[6] h-5 w-5"
              viewBox="0 0 44 44"
              fill="none"
            >
              <path
                d="M22 4 L26 17 L40 17 L28 25 L33 38 L22 30 L11 38 L16 25 L4 17 L18 17 Z"
                stroke="#E03A26"
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </svg>
            <div className="absolute bottom-[6.5%] right-[7%] z-[6] -rotate-[4deg] border-2 border-[#1849D6] px-2.5 py-1 text-[#1849D6]">
              <InlineText
                value={ex("deBotStamp", "DEC / SLOW ARCHIVE")}
                onChange={setEx("deBotStamp")}
                editable={canEdit}
                className="font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.14em]"
              />
            </div>
          </>
        )}
      </div>
    );
  }

  /* ── 17 · HANDWRITTEN CONFESSIONAL WITH CUTOUT WINDOW ── */
  if (layout === "de-confessional") {
    return (
      <div
        className="relative flex-1 h-full min-h-full w-full overflow-hidden"
        style={{
          ...bgStyle,
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0px, transparent 23px, rgba(24,73,214,0.14) 24px)",
          color: ink,
        }}
      >
        {/* Torn cutout window exposing interactive photo slot on middle-right */}
        <div
          className="absolute z-[4]"
          style={{
            left: "49%",
            top: "27%",
            width: "34%",
            height: "38%",
            filter: "drop-shadow(0 0 2px rgba(31,36,33,0.35))",
          }}
        >
          <div
            className="h-full w-full overflow-hidden"
            style={{ clipPath: TORN_WINDOW_CLIP }}
          >
            {renderPhoto(0, "h-full w-full", false)}
          </div>
        </div>

        {/* Expressive handwriting wrapping naturally around torn window */}
        <section className="relative z-[3] flex h-full flex-col justify-between p-5 sm:p-6">
          <div className="space-y-2.5">
            <InlineText
              value={ex("deConfTitle", "things I forgot to say out loud:")}
              onChange={setEx("deConfTitle")}
              editable={canEdit}
              className={`block font-handwriting text-[#1849D6] ${
                isSpreadHalf ? "text-[16px]" : "text-[20px]"
              }`}
            />
            <p
              className={`font-handwriting leading-[1.42] ${
                isSpreadHalf ? "text-[13px]" : "text-[16px]"
              }`}
            >
              <InlineText
                value={ex(
                  "deConfLead",
                  "I think I have been rushing past Tuesday evenings like they were only hallways between Monday and the weekend. Tonight the dishes sat in the sink and the light turned honey-gold across the stove, and I realized "
                )}
                onChange={setEx("deConfLead")}
                editable={canEdit}
                multiline
              />
              <span className="bg-[#F7DF75]/75 px-1">
                <InlineText
                  value={ex("deConfHi1", "this is the whole life, right here.")}
                  onChange={setEx("deConfHi1")}
                  editable={canEdit}
                />
              </span>
            </p>
          </div>

          {/* Left column beside torn window */}
          <div className="my-2 w-[45%] space-y-3">
            <InlineText
              value={ex("deConfMid1", "[ kept the kettle on longer than needed ]")}
              onChange={setEx("deConfMid1")}
              editable={canEdit}
              multiline
            className={`whitespace-pre-line block font-handwriting leading-[1.35] ${
                isSpreadHalf ? "text-[12px]" : "text-[15px]"
              }`}
            />
            <InlineText
              value={ex(
                "deConfMid2",
                "Note: buy more mint tea, leave the phone in the coat pocket until morning."
              )}
              onChange={setEx("deConfMid2")}
              editable={canEdit}
              multiline
            className={`whitespace-pre-line block font-handwriting leading-[1.35] text-[#1849D6] ${
                isSpreadHalf ? "text-[12px]" : "text-[15px]"
              }`}
            />
            <InlineText
              value={ex(
                "deConfMid3",
                "Even the quietest room feels full when you actually stand still inside it."
              )}
              onChange={setEx("deConfMid3")}
              editable={canEdit}
              multiline
            className={`whitespace-pre-line block font-handwriting leading-[1.35] ${
                isSpreadHalf ? "text-[12px]" : "text-[15px]"
              }`}
            />
          </div>

          {/* Highlighted closing line below torn window */}
          <div className="ml-auto w-[70%] pb-2">
            <span
              className={`inline bg-[#F7DF75]/75 px-1.5 py-0.5 font-handwriting leading-[1.38] ${
                isSpreadHalf ? "text-[13px]" : "text-[16px]"
              }`}
            >
              <InlineText
                value={ex(
                  "deConfHi2",
                  "don't wait for a bigger occasion to light the good candle."
                )}
                onChange={setEx("deConfHi2")}
                editable={canEdit}
                multiline
              />
            </span>
          </div>
        </section>

        {/* Tomato Red circled ! & pressed chamomile bottom-left */}
        {showEphemera && (
          <>
            <div
              className="pointer-events-none absolute z-[4] flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#E03A26] font-handwriting text-[16px] font-bold text-[#E03A26]"
              style={{ left: "84%", top: "25%" }}
            >
              !
            </div>
            <div
              className="pointer-events-none absolute bottom-[6%] left-[7%] z-[4] -rotate-[14deg]"
              style={{ width: "13%", height: "11%" }}
            >
              <PressedChamomileSvg className="h-full w-full" />
            </div>
            <div
              className="pointer-events-none absolute bottom-[10.5%] left-[9%] z-[5] rotate-[22deg] bg-[#FAF7F0]/75"
              style={{
                width: "8%",
                height: "1.6%",
                border: "1px solid rgba(88,105,50,0.28)",
              }}
            />
          </>
        )}
      </div>
    );
  }

  /* ── 18 · THE LIVING S-CURVE VINE ── */
  if (layout === "de-vine-curve") {
    return (
      <div
        className="relative flex-1 h-full min-h-full w-full overflow-hidden"
        style={{ ...bgStyle, color: ink }}
      >
        {/* Diagonal Sage Green tissue underlay */}
        {showEphemera && (
          <div
            className="pointer-events-none absolute z-[1] bg-[#9FB393]/25"
            style={{
              left: "15%",
              top: "20%",
              width: "70%",
              height: "58%",
              clipPath: TISSUE_DIAGONAL_CLIP,
            }}
          />
        )}

        {/* Photo 1: Oval crop upper-right (under vine) */}
        <div
          className="absolute z-[2] overflow-hidden rounded-full shadow-lg"
          style={{ right: "12%", top: "11%", width: "22%", height: "23%" }}
        >
          {renderPhoto(0, "h-full w-full", false)}
        </div>

        {/* Photo 3: Ragged square lower-right (under vine) */}
        <div
          className="absolute z-[2] rotate-[4deg] overflow-hidden shadow-lg"
          style={{ right: "10%", bottom: "11%", width: "25%", height: "21%" }}
        >
          {renderPhoto(2, "h-full w-full", false)}
        </div>

        {/* Climbing S-Curve Ivy Vine */}
        {showEphemera && (
          <div className="pointer-events-none absolute inset-0 z-[3]">
            <ClimbingIvyVineSvg className="h-full w-full" />
          </div>
        )}

        {/* Photo 2: Arched window mid-left (over vine) */}
        <div
          className="absolute z-[4] overflow-hidden shadow-xl"
          style={{
            left: "13%",
            top: "38%",
            width: "21%",
            height: "24%",
            borderRadius: "999px 999px 0 0",
          }}
        >
          {renderPhoto(1, "h-full w-full", false)}
        </div>

        {/* Checkered green washi tapes & Butter Yellow dot stickers */}
        {showEphemera && (
          <>
            <div
              className="pointer-events-none absolute z-[5] -rotate-[18deg]"
              style={{
                right: "18%",
                top: "10%",
                width: "9%",
                height: "1.8%",
                background:
                  "repeating-linear-gradient(45deg, rgba(159,179,147,0.88), rgba(159,179,147,0.88) 4px, rgba(250,247,240,0.65) 4px, rgba(250,247,240,0.65) 8px)",
              }}
            />
            <div
              className="pointer-events-none absolute z-[5] rotate-[12deg]"
              style={{
                left: "18%",
                top: "37%",
                width: "9%",
                height: "1.8%",
                background:
                  "repeating-linear-gradient(45deg, rgba(159,179,147,0.88), rgba(159,179,147,0.88) 4px, rgba(250,247,240,0.65) 4px, rgba(250,247,240,0.65) 8px)",
              }}
            />
            <div
              className="pointer-events-none absolute z-[5] h-3.5 w-3.5 rounded-full bg-[#F7DF75]"
              style={{ left: "37%", top: "30%" }}
            />
            <div
              className="pointer-events-none absolute z-[5] h-3.5 w-3.5 rounded-full bg-[#F7DF75]"
              style={{ left: "59%", top: "59%" }}
            />
          </>
        )}

        {/* Curved Olive Green serif phrases */}
        <div
          className="absolute z-[5] -rotate-[8deg]"
          style={{ left: "13%", top: "12%" }}
        >
          <InlineText
            value={ex("deVineP1", "follow the green line")}
            onChange={setEx("deVineP1")}
            editable={canEdit}
            className={`font-editorial italic text-[#586932] ${
              isSpreadHalf ? "text-[14px]" : "text-[18px]"
            }`}
          />
        </div>
        <div
          className="absolute z-[5] rotate-[6deg]"
          style={{ right: "12%", top: "47%" }}
        >
          <InlineText
            value={ex("deVineP2", "climbing toward the sun")}
            onChange={setEx("deVineP2")}
            editable={canEdit}
            className={`font-editorial italic text-[#586932] ${
              isSpreadHalf ? "text-[13px]" : "text-[17px]"
            }`}
          />
        </div>

        {/* Micro-title bottom-left */}
        <footer className="absolute bottom-[6%] left-[7%] z-[5]">
          <InlineText
            value={ex("deVineFooter", "BOTANICAL TRAIL 04")}
            onChange={setEx("deVineFooter")}
            editable={canEdit}
            className="font-mono-meta text-[9px] font-bold uppercase tracking-[0.2em]"
          />
        </footer>
      </div>
    );
  }

  /* ── 19 · LOOPING AROUND THE NEIGHBORHOOD ── */
  if (layout === "de-neighborhood-loop") {
    return (
      <div
        className="relative flex-1 h-full min-h-full w-full overflow-hidden"
        style={{ ...bgStyle, color: ink }}
      >
        {/* Two watercolor map blobs */}
        {showEphemera && (
          <>
            <div
              className="pointer-events-none absolute z-[1] bg-[#9FB393]/35"
              style={{
                left: "5%",
                top: "7.5%",
                width: "39%",
                height: "26%",
                clipPath: PARK_BLOB_CLIP,
              }}
            />
            <div
              className="pointer-events-none absolute z-[1] bg-[#1849D6]/15"
              style={{
                right: "-2%",
                bottom: "5%",
                width: "44%",
                height: "22%",
                clipPath: CANAL_BLOB_CLIP,
              }}
            />
          </>
        )}

        {/* Dotted walking loop + compass rose */}
        {showEphemera && (
          <svg
            className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
            viewBox="0 0 1200 1600"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M240 420 C260 220, 620 180, 740 340 C860 500, 980 680, 880 940 C780 1200, 440 1320, 260 1120 C120 960, 220 620, 240 420 Z"
              stroke="#1849D6"
              strokeWidth="4.5"
              strokeDasharray="11 11"
              strokeLinecap="round"
            />
            <path
              d="M510 218 L532 224 L516 240"
              stroke="#1849D6"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M895 815 L884 836 L870 818"
              stroke="#1849D6"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M210 740 L220 718 L234 736"
              stroke="#1849D6"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="130" cy="140" r="28" stroke="#1F2421" strokeWidth="2.5" />
            <path d="M130 100 V180 M90 140 H170" stroke="#1F2421" strokeWidth="2.5" />
            <text
              x="130"
              y="90"
              textAnchor="middle"
              fill="#1F2421"
              fontSize="20"
              fontWeight="700"
            >
              N
            </text>
          </svg>
        )}

        {/* 4 landmark thumbnails with locked pins, tapes & labels */}
        <div
          className="absolute z-[3] flex flex-col items-center"
          style={{ left: "12%", top: "17%", width: "20%" }}
        >
          <div className="relative w-full">
            {showEphemera && (
              <div className="pointer-events-none absolute -top-1.5 left-1/2 z-[4] h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[#E03A26] shadow-xs" />
            )}
            <div className="aspect-square w-full overflow-hidden rounded-full shadow-md">
              {renderPhoto(0, "h-full w-full", false)}
            </div>
          </div>
          <InlineText
            value={ex("deMapL1", "shady bench")}
            onChange={setEx("deMapL1")}
            editable={canEdit}
            className={`mt-1 text-center font-handwriting text-[#1849D6] ${
              isSpreadHalf ? "text-[12px]" : "text-[15px]"
            }`}
          />
        </div>

        <div
          className="absolute z-[3] flex flex-col items-center"
          style={{ left: "54%", top: "20%", width: "22%" }}
        >
          <div className="relative w-full rotate-[7deg]">
            {showEphemera && (
              <div className="pointer-events-none absolute -top-1.5 left-1/2 z-[4] h-2.5 w-10 -translate-x-1/2 -rotate-[10deg] bg-[#F7DF75]/85" />
            )}
            <div className="aspect-[5/4] w-full overflow-hidden shadow-md">
              {renderPhoto(1, "h-full w-full", false)}
            </div>
          </div>
          <InlineText
            value={ex("deMapL2", "best croissants!")}
            onChange={setEx("deMapL2")}
            editable={canEdit}
            className={`mt-1.5 text-center font-handwriting text-[#1849D6] ${
              isSpreadHalf ? "text-[12px]" : "text-[15px]"
            }`}
          />
        </div>

        <div className="absolute left-[36%] top-[48%] z-[4]">
          <InlineText
            value={ex("deMapL3", "* stray orange cat on the wall")}
            onChange={setEx("deMapL3")}
            editable={canEdit}
            className={`font-handwriting ${
              isSpreadHalf ? "text-[12px]" : "text-[15px]"
            }`}
          />
        </div>

        <div
          className="absolute z-[3] flex flex-col items-center"
          style={{ right: "13%", bottom: "16%", width: "21%" }}
        >
          <div className="relative w-full">
            {showEphemera && (
              <div className="pointer-events-none absolute -top-1.5 left-1/2 z-[4] h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[#E03A26] shadow-xs" />
            )}
            <div className="aspect-square w-full overflow-hidden rounded-full shadow-md">
              {renderPhoto(2, "h-full w-full", false)}
            </div>
          </div>
          <InlineText
            value={ex("deMapL4", "slow canal bridge")}
            onChange={setEx("deMapL4")}
            editable={canEdit}
            className={`mt-1 text-center font-handwriting text-[#1849D6] ${
              isSpreadHalf ? "text-[12px]" : "text-[15px]"
            }`}
          />
        </div>

        <div
          className="absolute z-[3]"
          style={{ left: "17%", bottom: "16%", width: "19%" }}
        >
          <div className="relative w-full -rotate-[8deg]">
            {showEphemera && (
              <div className="pointer-events-none absolute -top-1.5 left-1/2 z-[4] h-2.5 w-10 -translate-x-1/2 rotate-[14deg] bg-[#F7DF75]/85" />
            )}
            <div className="aspect-[4/5] w-full overflow-hidden shadow-md">
              {renderPhoto(3, "h-full w-full", false)}
            </div>
          </div>
        </div>

        {/* Torn street-transit timetable + bold title top-right */}
        {showEphemera && (
          <div
            className="absolute -right-1 -top-1 z-[3] border border-[#1F2421]/20 bg-[#FAF7F0] p-2.5 pl-4"
            style={{ width: "31%", clipPath: TORN_TIMETABLE_CLIP }}
          >
            <InlineText
              value={ex(
                "deMapTimetable",
                "SUNDAY TRANSIT / LINE 08\n09:15 — ELM & 4TH\n09:45 — CANAL WALK\n10:15 — MARKET SQ"
              )}
              onChange={setEx("deMapTimetable")}
              editable={canEdit}
              multiline
            className="whitespace-pre-line font-mono-meta text-[6.5px] leading-[1.45] text-[#1F2421]/80"
            />
          </div>
        )}
        <header className="absolute right-[6%] top-[10.5%] z-[5] rotate-[4deg]">
          <InlineText
            value={ex("deMapTitle", "SUNDAY 4.2 KM")}
            onChange={setEx("deMapTitle")}
            editable={canEdit}
            className={`font-mono-meta font-bold uppercase tracking-[0.06em] text-[#2F7D4A] ${
              isSpreadHalf ? "text-[16px]" : "text-[22px]"
            }`}
          />
        </header>
      </div>
    );
  }

  /* ── 20 · THE DAILY ORDINARY — EDITION 09 (THE LITTLE TIMES) ── */
  if (layout === "de-daily-times") {
    return (
      <div
        className="relative flex-1 h-full min-h-full w-full overflow-hidden"
        style={{ ...bgStyle, color: ink }}
      >
        {/* Butter Yellow paper peeking under ripped masthead corner */}
        <div
          className="pointer-events-none absolute right-0 top-0 z-[1] bg-[#F7DF75]"
          style={{ width: "30%", height: "16%" }}
        />

        {/* Subtle center fold crease */}
        <div
          className="pointer-events-none absolute inset-x-0 top-1/2 z-[6] h-[1px] bg-[#1F2421]/10"
        />

        {/* Masthead with ripped top-right */}
        <header
          className="absolute left-0 top-0 z-[2] w-[98%] bg-[#FAF7F0] px-5 pt-4 pb-2"
          style={{ height: "15.5%", clipPath: RIPPED_MASTHEAD_CLIP }}
        >
          <InlineText
            value={ex("deTimesBanner", "THE LITTLE TIMES")}
            onChange={setEx("deTimesBanner")}
            editable={canEdit}
            className={`block font-editorial font-bold uppercase leading-none tracking-tight text-[#1F2421] ${
              isSpreadHalf ? "text-[26px]" : "text-[36px] sm:text-[42px]"
            }`}
          />
          <div className="mt-2 flex w-[72%] items-center justify-between border-y border-[#1F2421] py-0.5 text-[#1F2421]">
            <InlineText
              value={ex("deTimesIssue", "ISSUE 09 — SUNNY WITH CHANCE OF COFFEE")}
              onChange={setEx("deTimesIssue")}
              editable={canEdit}
              className="font-mono-meta text-[6.5px] font-bold uppercase tracking-wider"
            />
            <InlineText
              value={ex("deTimesPrice", "PRICE: ONE QUIET MORNING")}
              onChange={setEx("deTimesPrice")}
              editable={canEdit}
              className="font-mono-meta text-[6.5px] uppercase tracking-wider"
            />
          </div>
        </header>

        {/* Wide left editorial column */}
        <article
          className="absolute left-[6%] top-[18%] z-[2] w-[37%] space-y-2"
        >
          <InlineText
            value={ex("deTimesHed", "Small Pot Outlives the Rain")}
            onChange={setEx("deTimesHed")}
            editable={canEdit}
            multiline
            className={`whitespace-pre-line block font-editorial italic font-semibold leading-[1.12] ${
              isSpreadHalf ? "text-[14px]" : "text-[18px]"
            }`}
          />
          <InlineText
            value={ex(
              "deTimesBody1",
              "At 4:15 PM the pavement turned dark slate in less than two minutes, sending pedestrians under the striped awning of the corner grocer. Yet the bright geranium set on the iron sill refused to look gloomy."
            )}
            onChange={setEx("deTimesBody1")}
            editable={canEdit}
            multiline
            className="whitespace-pre-line block font-editorial text-[9.5px] leading-[1.52]"
          />
          <InlineText
            value={ex(
              "deTimesBody2",
              "Neighbors paused to inspect a single red blossom holding three raindrops like glass beads. Nobody checked their watch for eleven whole minutes."
            )}
            onChange={setEx("deTimesBody2")}
            editable={canEdit}
            multiline
            className="whitespace-pre-line block font-editorial text-[9.5px] leading-[1.52]"
          />
        </article>

        {/* Bottom 2 micro columns */}
        <article className="absolute bottom-[7%] left-[6%] z-[2] w-[27%]">
          <InlineText
            value={ex("deTimesDeskTitle", "WEATHER DESK")}
            onChange={setEx("deTimesDeskTitle")}
            editable={canEdit}
            className="mb-0.5 block font-mono-meta text-[7.5px] font-bold uppercase tracking-wider"
          />
          <InlineText
            value={ex(
              "deTimesDeskBody",
              "Mild breeze from the east; windows remain propped open with an old paperback."
            )}
            onChange={setEx("deTimesDeskBody")}
            editable={canEdit}
            multiline
            className="whitespace-pre-line block font-editorial text-[8.5px] leading-[1.45]"
          />
        </article>
        <article className="absolute bottom-[9%] left-[37%] z-[2] w-[27%]">
          <InlineText
            value={ex("deTimesErrTitle", "ERRATA")}
            onChange={setEx("deTimesErrTitle")}
            editable={canEdit}
            className="mb-0.5 block font-mono-meta text-[7.5px] font-bold uppercase tracking-wider"
          />
          <InlineText
            value={ex(
              "deTimesErrBody",
              "Yesterday's entry listed two cups of espresso; the actual count was three."
            )}
            onChange={setEx("deTimesErrBody")}
            editable={canEdit}
            multiline
            className="whitespace-pre-line block font-editorial text-[8.5px] leading-[1.45]"
          />
        </article>

        {/* Photo A: Monochrome halftone rainy corner */}
        <div
          className="absolute right-[6%] top-[18%] z-[3] overflow-hidden"
          style={{
            width: "43%",
            height: "36%",
            filter: "grayscale(100%) contrast(1.25)",
          }}
        >
          {renderPhoto(0, "h-full w-full", false)}
        </div>

        {/* Photo B: Vibrant full-color cutout overlapping Photo A (-8deg) */}
        <div
          className="absolute z-[4] -rotate-[8deg] overflow-hidden shadow-xl"
          style={{ left: "45%", top: "44%", width: "24%", height: "28%" }}
        >
          {renderPhoto(1, "h-full w-full", false)}
        </div>

        {/* Tomato Red proofreader marks & Cobalt margin note */}
        {showEphemera && (
          <>
            <svg
              className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
              viewBox="0 0 1200 1600"
              preserveAspectRatio="none"
              fill="none"
            >
              <ellipse
                cx="290"
                cy="645"
                rx="148"
                ry="26"
                stroke="#E03A26"
                strokeWidth="4"
              />
              <path
                d="M72 184 Q 240 192, 410 182"
                stroke="#E03A26"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M495 450 L508 432 L521 450"
                stroke="#E03A26"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div
              className="pointer-events-none absolute bottom-[12%] left-[18%] z-[5]"
              style={{ width: "10%", height: "8%" }}
            >
              <PressedCloverSvg className="h-full w-full" />
            </div>
          </>
        )}

        <div className="absolute bottom-[11%] right-[7%] z-[5] w-[26%] -rotate-[4deg]">
          <InlineText
            value={ex(
              "deTimesMargin",
              "* actually bought a second geranium on the way back!"
            )}
            onChange={setEx("deTimesMargin")}
            editable={canEdit}
            multiline
            className={`whitespace-pre-line font-handwriting leading-[1.18] text-[#1849D6] ${
              isSpreadHalf ? "text-[12px]" : "text-[15px]"
            }`}
          />
        </div>
      </div>
    );
  }

  /* ── 21 · INVENTORY OF A GOOD AFTERNOON ── */
  if (layout === "de-pocket-inventory") {
    return (
      <div
        className="relative flex-1 h-full min-h-full w-full overflow-hidden"
        style={{ ...bgStyle, color: ink }}
      >
        {/* Header upper-left */}
        <header className="absolute left-[6.5%] top-[5%] z-[2]">
          <InlineText
            value={ex("deInvKicker", "SPECIMEN BOARD • ZERO HERO PHOTO")}
            onChange={setEx("deInvKicker")}
            editable={canEdit}
            className="block font-mono-meta text-[7px] uppercase tracking-[0.18em] text-[#586932]"
          />
          <InlineText
            value={ex("deInvTitle", "Found in My Coat Pocket")}
            onChange={setEx("deInvTitle")}
            editable={canEdit}
            className={`mt-0.5 block font-editorial italic font-semibold leading-tight ${
              isSpreadHalf ? "text-[20px]" : "text-[26px]"
            }`}
          />
        </header>

        {/* #01 Cobalt Blue transit stub */}
        {showEphemera && (
          <div
            className="absolute right-[11%] top-[9.5%] z-[2] rotate-[9deg] bg-[#1849D6] px-3 py-2 text-[#FAF7F0] shadow-md"
            style={{
              width: "24%",
              borderLeft: "3px dotted #FAF7F0",
              borderRight: "3px dotted #FAF7F0",
            }}
          >
            <InlineText
              value={ex("deInvStubSub", "METRO STUB")}
              onChange={setEx("deInvStubSub")}
              editable={canEdit}
              className="block font-mono-meta text-[6.5px] uppercase opacity-85"
            />
            <InlineText
              value={ex("deInvStubVal", "ZONE 1 • 15:40")}
              onChange={setEx("deInvStubVal")}
              editable={canEdit}
              className="block font-mono-meta text-[10px] font-bold uppercase"
            />
          </div>
        )}
        <div className="absolute right-[10%] top-[17.5%] z-[3]">
          <span className="font-mono-meta text-[8px] font-bold text-[#586932]">#01 </span>
          <InlineText
            value={ex("deInvC1", "rode three stops past home")}
            onChange={setEx("deInvC1")}
            editable={canEdit}
            className="font-handwriting text-[13px]"
          />
        </div>

        {/* #02 Tomato Red & Butter Yellow produce sticker */}
        {showEphemera && (
          <div
            className="absolute left-[11%] top-[19.5%] z-[2] flex -rotate-[14deg] flex-col items-center justify-center rounded-full border-[2.5px] border-[#F7DF75] bg-[#E03A26] px-3 py-2 text-[#FAF7F0] shadow-sm"
            style={{ width: "16%", height: "7%" }}
          >
            <InlineText
              value={ex("deInvPlu", "PLU 4012")}
              onChange={setEx("deInvPlu")}
              editable={canEdit}
              className="font-mono-meta text-[9px] font-bold uppercase leading-none"
            />
            <InlineText
              value={ex("deInvCitrus", "SWEET CITRUS")}
              onChange={setEx("deInvCitrus")}
              editable={canEdit}
              className="mt-0.5 font-mono-meta text-[6.5px] font-bold uppercase text-[#F7DF75]"
            />
          </div>
        )}
        <div className="absolute left-[10%] top-[27.5%] z-[3]">
          <span className="font-mono-meta text-[8px] font-bold text-[#586932]">#02 </span>
          <InlineText
            value={ex("deInvC2", "peeled on the bench")}
            onChange={setEx("deInvC2")}
            editable={canEdit}
            className="font-handwriting text-[13px]"
          />
        </div>

        {/* #03 Scissor-cut mini photo 1 */}
        <div
          className="absolute left-[38%] top-[21%] z-[2] flex flex-col items-start"
          style={{ width: "17%" }}
        >
          <div className="aspect-square w-full -rotate-[6deg] overflow-hidden shadow-md">
            {renderPhoto(0, "h-full w-full", false)}
          </div>
          <div className="mt-1.5">
            <span className="font-mono-meta text-[8px] font-bold text-[#586932]">#03 </span>
            <InlineText
              value={ex("deInvC3", "daisy stems")}
              onChange={setEx("deInvC3")}
              editable={canEdit}
              className="font-handwriting text-[13px]"
            />
          </div>
        </div>

        {/* #04 Herbal tea-bag tag with curly string */}
        {showEphemera && (
          <>
            <svg
              className="pointer-events-none absolute right-[25%] top-[27%] z-[2] h-[11%] w-[10%]"
              viewBox="0 0 120 180"
              fill="none"
            >
              <path
                d="M60 12 C40 48, 88 85, 58 130"
                stroke="#586932"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            <div
              className="absolute right-[24%] top-[35%] z-[3] rotate-[11deg] border border-[#586932] bg-[#F7DF75] px-2 py-1 text-center text-[#1F2421] shadow-xs"
            >
              <InlineText
                value={ex("deInvTea", "CHAMOMILE")}
                onChange={setEx("deInvTea")}
                editable={canEdit}
                className="font-mono-meta text-[7px] font-bold uppercase"
              />
            </div>
          </>
        )}
        <div className="absolute right-[18%] top-[40.5%] z-[3]">
          <span className="font-mono-meta text-[8px] font-bold text-[#586932]">#04 </span>
          <InlineText
            value={ex("deInvC4", "from the thermos")}
            onChange={setEx("deInvC4")}
            editable={canEdit}
            className="font-handwriting text-[13px]"
          />
        </div>

        {/* #05 Pressed clover & marigold petal */}
        {showEphemera && (
          <div
            className="pointer-events-none absolute left-[15%] top-[43%] z-[2] rotate-[14deg]"
            style={{ width: "17%", height: "13%" }}
          >
            <PressedCloverSvg className="h-full w-full" />
          </div>
        )}
        <div className="absolute left-[14%] top-[57%] z-[3]">
          <span className="font-mono-meta text-[8px] font-bold text-[#586932]">#05 </span>
          <InlineText
            value={ex("deInvC5", "found by the stone steps")}
            onChange={setEx("deInvC5")}
            editable={canEdit}
            className="font-handwriting text-[13px]"
          />
        </div>

        {/* #06 Scissor-cut mini photo 2 */}
        <div
          className="absolute right-[12%] top-[50%] z-[2] flex flex-col items-start"
          style={{ width: "17.5%" }}
        >
          <div className="aspect-square w-full rotate-[8deg] overflow-hidden shadow-md">
            {renderPhoto(1, "h-full w-full", false)}
          </div>
          <div className="mt-1.5">
            <span className="font-mono-meta text-[8px] font-bold text-[#586932]">#06 </span>
            <InlineText
              value={ex("deInvC6", "dusty shoes")}
              onChange={setEx("deInvC6")}
              editable={canEdit}
              className="font-handwriting text-[13px]"
            />
          </div>
        </div>

        {/* #07 Torn bakery paper bag */}
        <div
          className="absolute bottom-[10%] left-[31%] z-[2] flex -rotate-[5deg] flex-col items-center justify-center p-4 shadow-sm"
          style={{
            width: "32%",
            height: "16.5%",
            clipPath: TORN_BAG_CLIP,
            backgroundColor: "rgba(159,179,147,0.48)",
          }}
        >
          <InlineText
            value={ex("deInvBagTitle", "BOULANGERIE")}
            onChange={setEx("deInvBagTitle")}
            editable={canEdit}
            className={`font-editorial italic font-bold text-[#1F2421] ${
              isSpreadHalf ? "text-[14px]" : "text-[17px]"
            }`}
          />
          <InlineText
            value={ex("deInvBagSub", "FRESH DAILY")}
            onChange={setEx("deInvBagSub")}
            editable={canEdit}
            className="mt-0.5 font-mono-meta text-[7px] uppercase tracking-widest text-[#1F2421]"
          />
        </div>
        <div className="absolute bottom-[6.5%] left-[33%] z-[3]">
          <span className="font-mono-meta text-[8px] font-bold text-[#586932]">#07 </span>
          <InlineText
            value={ex("deInvC7", "last warm almond tart")}
            onChange={setEx("deInvC7")}
            editable={canEdit}
            className="font-handwriting text-[13px]"
          />
        </div>
      </div>
    );
  }

  return null;
}
