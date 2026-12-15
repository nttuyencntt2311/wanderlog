"use client";

import { useMemo, useState } from "react";
import { Check, Search, Sparkles, X } from "lucide-react";
import {
  ALL_WRAPBOOK_TEMPLATES,
  TEMPLATES_BY_THEME,
  WRAPBOOK_THEMES,
  type WrapbookTemplateEntry,
  type WrapbookThemeId,
} from "./registry";

interface TemplateGalleryPopoverProps {
  activeTemplateId: string;
  bookAccentHex: string;
  templateScope: "book" | "page";
  onChangeScope: (scope: "book" | "page") => void;
  onSelectTemplate: (entry: WrapbookTemplateEntry, scope: "book" | "page") => void;
  onClose: () => void;
}

function TemplateMiniThumb({ item }: { item: WrapbookTemplateEntry }) {
  const engine = item.baseEngine;

  return (
    <div
      className="relative flex h-24 w-full flex-col justify-between overflow-hidden border-b border-black/8 p-2.5"
      style={{ backgroundColor: item.paper }}
    >
      {item.mode === "blueprint" ? (
        /* Auto-generated live preview for any new Blueprint template */
        <div
          className="absolute inset-0 flex flex-col justify-between p-2.5"
          style={{
            backgroundColor: item.paper,
            backgroundImage:
              item.grain === "dots"
                ? `radial-gradient(${item.accent}33 1px, transparent 1px)`
                : item.grain === "grid"
                ? `linear-gradient(${item.accent}1f 1px, transparent 1px), linear-gradient(90deg, ${item.accent}1f 1px, transparent 1px)`
                : undefined,
            backgroundSize: item.grain === "grid" ? "10px 10px" : "8px 8px",
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="font-mono-meta text-[6.5px] font-bold uppercase tracking-wider"
              style={{ color: item.accent }}
            >
              {item.theme} · {item.num}
            </span>
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: item.accent }}
            />
          </div>
          <div className="grid grid-cols-12 items-center gap-1.5">
            <div className="col-span-5 space-y-1">
              <div
                className="h-2 w-full rounded-[2px] opacity-80"
                style={{ backgroundColor: item.accent }}
              />
              <div className="h-1 w-4/5 rounded-[1px] bg-black/25" />
              <div className="h-1 w-3/5 rounded-[1px] bg-black/15" />
            </div>
            <div
              className="col-span-7 h-11 rounded-[4px] border-2 border-white shadow-xs"
              style={{
                background: `linear-gradient(135deg, ${item.accent}55, ${item.accent}bb)`,
              }}
            />
          </div>
        </div>
      ) : (
        /* Preserved 10 bespoke handcrafted Travel template thumbnails */
        <>
          {engine === "family-hours" && (
            <div className="absolute inset-0 flex overflow-hidden bg-[#FEF9F1] text-[#231924]">
              <div className="flex w-[26%] flex-col justify-between bg-[#623C49] p-1.5 text-[#DFC296]">
                <span className="text-[4px] font-semibold uppercase tracking-widest">05</span>
                <span className="border border-[#DFC296]/50 px-0.5 text-[3.5px] uppercase">MMXXIV</span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-1.5">
                <div className="border-b border-[#DFC296] pb-0.5">
                  <span className="block font-serif text-[6.5px] font-semibold uppercase leading-none text-[#231924]">
                    The Hours We Keep
                  </span>
                </div>
                <div className="my-1 flex-1 border border-[#DFC296] bg-[#F2EDE5] relative">
                  <span className="absolute -bottom-1 -left-1 flex h-3 w-3 items-center justify-center rounded-full bg-[#623C49] text-[4px] text-[#DFC296]">
                    HK
                  </span>
                </div>
                <div className="flex items-center justify-between text-[4px] font-semibold uppercase text-[#7C5360]">
                  <span>10 FOLIOS</span>
                  <span>KEEPSAKE</span>
                </div>
              </div>
            </div>
          )}

          {engine === "family-heirloom" && (
            <div className="absolute inset-0 flex flex-col justify-between bg-[#F7F4ED] p-2 text-[#34453D]">
              <div className="flex items-center justify-between border-b border-[#D9BD8C] pb-0.5">
                <span className="text-[4.5px] font-semibold uppercase tracking-[0.16em] text-[#34453D]">
                  HEIRLOOM · 04
                </span>
                <span className="text-[4.5px] font-semibold uppercase tracking-widest text-[#9B4C4D]">
                  VOL. 01
                </span>
              </div>
              <div className="my-1 flex flex-1 flex-col justify-between border border-[#D9BD8C] bg-[#FEFCF9] p-1">
                <span className="font-serif text-[6.5px] font-semibold uppercase leading-none text-[#34453D]">
                  The Art of Being Together
                </span>
                <div className="mt-1 grid flex-1 grid-cols-12 gap-1">
                  <div className="col-span-8 border border-[#B6C4D0] bg-[#E5F3FF]" />
                  <div className="col-span-4 flex flex-col gap-0.5">
                    <div className="flex-1 bg-[#E8F5DE]" />
                    <div className="flex-1 bg-[#FFEDEC]" />
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between text-[4.5px] font-semibold uppercase tracking-wider">
                <span className="text-[#57441D]">20 CHAPTERS</span>
                <span className="rounded-full bg-[#9B4C4D] px-1 text-white">
                  ARCHIVAL
                </span>
              </div>
            </div>
          )}

          {engine === "family-grandma" && (
            <div className="absolute inset-0 flex flex-col justify-between bg-[#FFE69A] p-2 text-[#49342B]">
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-[#49342B] bg-[#FFF9ED] px-1.5 py-0.5 text-[5px] font-black uppercase">
                  SUNDAY · 03
                </span>
                <span className="rounded-full border border-[#49342B] bg-[#E95B48] px-1 text-[5px] font-black text-[#FFF9ED]">
                  HOME
                </span>
              </div>
              <div className="my-1 flex flex-1 flex-col items-center justify-between rounded-md border-2 border-[#49342B] bg-[#FFFDF7] p-1 shadow-[2px_2px_0px_#49342B]">
                <span className="font-serif text-[7px] font-black leading-none text-[#49342B]">
                  Sunday at Grandma&apos;s
                </span>
                <div className="mt-1 grid w-full flex-1 grid-cols-3 gap-1">
                  <div className="col-span-2 rounded-t-full border border-[#49342B] bg-[#B8D8B5]" />
                  <div className="flex flex-col gap-0.5">
                    <div className="flex-1 rounded-sm border border-[#49342B] bg-[#F4A0A7]" />
                    <div className="flex-1 rounded-sm border border-[#49342B] bg-[#A9D4E8]" />
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between text-[5px] font-bold">
                <span className="text-[#B53322]">20 LAYOUTS</span>
                <span className="rounded-full border border-[#49342B] bg-[#B8D8B5] px-1 text-[#49342B]">
                  ✿ WARM
                </span>
              </div>
            </div>
          )}

          {engine === "family-besties" && (
            <div className="absolute inset-0 flex flex-col justify-between bg-[#2855D9] p-2 text-white">
              <div className="flex items-center justify-between">
                <span className="border border-[#191919] bg-[#FFE44D] px-1 text-[5px] font-black uppercase text-[#191919]">
                  BESTIES · 02
                </span>
                <span className="border border-[#191919] bg-[#F04452] px-1 text-[5px] font-black text-[#191919]">
                  Y2K POP
                </span>
              </div>
              <div className="my-1 flex flex-1 flex-col justify-between border-2 border-[#191919] bg-white p-1 shadow-[2px_2px_0px_#FFE44D]">
                <div className="flex items-center justify-between">
                  <span className="text-[7px] font-black uppercase text-[#191919]">
                    BESTIES CLUB
                  </span>
                  <span className="h-2 w-2 rounded-full border border-[#191919] bg-[#B8E65C]" />
                </div>
                <div className="grid flex-1 grid-cols-3 gap-0.5 pt-0.5">
                  <div className="col-span-2 border border-[#191919] bg-[#FFF1B6]" />
                  <div className="flex flex-col gap-0.5">
                    <div className="flex-1 border border-[#191919] bg-[#FFEDEC]" />
                    <div className="flex-1 border border-[#191919] bg-[#D6FF87]" />
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between text-[5px] font-bold">
                <span className="text-[#FFE44D]">10 LAYOUTS</span>
                <span className="border border-[#191919] bg-[#B8E65C] px-1 text-[#191919]">
                  ★ ZINE
                </span>
              </div>
            </div>
          )}

          {engine === "family-world" && (
            <div className="absolute inset-0 flex flex-col justify-between bg-[#FFF9EC] p-2 text-[#343A40]">
              <div className="flex items-center justify-between border-b border-[#CBC6BA]/60 pb-0.5">
                <span className="rounded-full bg-[#FFE58A] px-1.5 py-0.5 text-[5px] font-extrabold uppercase tracking-wider text-[#221B00]">
                  OUR LITTLE WORLD · 01
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF9E9E]" />
              </div>
              <div className="my-1 grid flex-1 grid-cols-2 gap-1">
                <div className="-rotate-2 rounded-xs border border-[#CBC6BA] bg-white p-0.5 shadow-xs">
                  <div className="h-full w-full rounded-xs bg-[#DFF4FF]" />
                </div>
                <div className="rotate-2 rounded-xs border border-[#CBC6BA] bg-white p-0.5 shadow-xs">
                  <div className="h-full w-full rounded-xs bg-[#FFEDEC]" />
                </div>
                <div className="rotate-1 rounded-xs border border-[#CBC6BA] bg-white p-0.5 shadow-xs">
                  <div className="h-full w-full rounded-xs bg-[#D3FBCF]" />
                </div>
                <div className="-rotate-1 rounded-xs border border-[#CBC6BA] bg-white p-0.5 shadow-xs">
                  <div className="h-full w-full rounded-xs bg-[#FFF0C4]" />
                </div>
              </div>
              <div className="flex items-center justify-between text-[5px] font-bold text-[#595F65]">
                <span>10 LAYOUTS</span>
                <span className="text-[#343A40]">FAMILY &amp; FRIENDS</span>
              </div>
            </div>
          )}

          {engine === "love-cosmos" && (
            <div className="absolute inset-0 flex flex-col justify-between bg-[#111A3A] p-2 text-[#FFF9E9]">
              <div className="flex items-center justify-between border-b border-[#DDE6F5]/20 pb-0.5">
                <span className="font-mono-meta text-[5.5px] uppercase tracking-widest text-[#D9CFF6]">
                  COSMOS · 05
                </span>
                <span className="rounded-full bg-[#F7E77D] px-1 text-[5px] font-bold text-[#111A3A]">
                  ✦ 40.78°N
                </span>
              </div>
              <div className="my-1 grid flex-1 grid-cols-12 gap-1">
                <div className="col-span-7 flex flex-col justify-between rounded-md border border-[#9276DC]/50 bg-[#1B2654] p-1">
                  <div className="h-1 w-6 rounded-full bg-[#F3A5C4]/80" />
                  <div className="text-[7px] font-bold leading-tight text-[#FFF9E9]">
                    Universe Picked Us
                  </div>
                </div>
                <div className="col-span-5 flex flex-col gap-1">
                  <div className="flex-1 rounded-full border border-[#DDE6F5]/50 bg-[#425AE8]/40" />
                  <div className="h-3 rounded bg-[#FFF9E9]/90" />
                </div>
              </div>
              <div className="flex items-center justify-between text-[5px] text-[#DDE6F5]/80">
                <span>10 LAYOUTS</span>
                <span className="text-[#F7E77D]">★ CELESTIAL</span>
              </div>
            </div>
          )}

          {engine === "love-green" && (
            <div className="absolute inset-0 flex flex-col justify-between bg-[#FFFDF3] p-2 text-[#21664B]">
              <div className="flex items-center justify-between border-b border-[#21664B]/20 pb-0.5">
                <span className="font-mono-meta text-[5.5px] uppercase tracking-widest text-[#16866B]">
                  INTO THE GREEN · 04
                </span>
                <span className="rounded-full bg-[#D7EB79] px-1 text-[5px] font-bold text-[#21664B]">
                  WILD
                </span>
              </div>
              <div className="grid grid-cols-12 items-center gap-1.5">
                <div className="col-span-5 space-y-1">
                  <div className="h-2 w-full rounded-[1px] bg-[#21664B]" />
                  <div className="h-1.5 w-4/5 rounded-[1px] bg-[#8FBF83]" />
                  <div className="h-1 w-3/5 rounded-[1px] bg-[#FF996E]" />
                </div>
                <div className="col-span-7 rounded-[4px] border border-[#21664B]/25 bg-[#CBE9E5]/60 p-1">
                  <div className="h-8 w-full rounded-[2px] bg-gradient-to-br from-[#21664B] via-[#16866B] to-[#D7EB79]" />
                </div>
              </div>
            </div>
          )}
          {engine === "love-night" && (
            <div className="absolute inset-0 flex flex-col justify-between bg-[#17152F] p-2 text-[#F7F5FF]">
              <div className="flex items-center justify-between border-b border-[#A9E5FF]/35 pb-0.5">
                <span className="font-mono-meta text-[5.5px] uppercase tracking-widest text-[#A9E5FF]">
                  AFTER HOURS · 03
                </span>
                <span className="rounded bg-[#FF416C] px-1 text-[5px] font-bold text-[#F7F5FF]">
                  REC
                </span>
              </div>
              <div className="grid grid-cols-12 items-center gap-1.5">
                <div className="col-span-5 space-y-1">
                  <div className="h-2 w-full rounded-[1px] bg-[#F7F5FF]" />
                  <div className="h-1.5 w-4/5 rounded-[1px] bg-[#FF416C]" />
                  <div className="h-1 w-3/5 rounded-[1px] bg-[#8557F6]" />
                </div>
                <div className="col-span-7 rounded-[4px] border border-[#A9E5FF]/40 bg-[#1F1C3D] p-1">
                  <div className="h-8 w-full rounded-[2px] bg-gradient-to-br from-[#8557F6] via-[#17152F] to-[#FF416C]" />
                </div>
              </div>
            </div>
          )}
          {engine === "love-sunday" && (
            <div
              className="absolute inset-0 flex flex-col justify-between bg-[#F5F0DF] p-2 text-[#1D3532]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgba(142,201,216,0.34) 0px, rgba(142,201,216,0.34) 8px, transparent 8px, transparent 16px)",
              }}
            >
              <div className="flex items-center justify-between border-b border-[#1D3532]/20 pb-0.5">
                <span className="font-mono-meta text-[5.5px] uppercase tracking-widest text-[#507D78]">
                  LOVE ON SUNDAY · 02
                </span>
                <span className="h-2 w-2 rounded-full bg-[#F5D65E] ring-1 ring-[#1D3532]/40" />
              </div>
              <div className="grid grid-cols-12 items-center gap-1.5">
                <div className="col-span-5 space-y-1 rounded-[2px] bg-[#F5F0DF]/95 p-1">
                  <div className="h-2 w-full rounded-[1px] bg-[#507D78]" />
                  <div className="h-1 w-4/5 rounded-[1px] bg-[#E98D70]" />
                  <div className="h-1 w-3/5 rounded-[1px] bg-[#F5D65E]" />
                </div>
                <div className="col-span-7 rounded-[2px] border border-[#1D3532]/25 bg-white p-1 shadow-xs">
                  <div className="h-8 w-full bg-gradient-to-br from-[#8EC9D8] via-[#F5D65E]/85 to-[#E98D70]" />
                </div>
              </div>
            </div>
          )}
          {engine === "love-story" && (
            <div
              className="absolute inset-0 flex flex-col justify-between bg-[#FFF8F0] p-2 text-[#3D272E]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 12% 14%, rgba(244,200,210,0.5) 0%, transparent 48%), radial-gradient(circle at 88% 86%, rgba(217,154,168,0.4) 0%, transparent 50%)",
              }}
            >
              <div className="flex items-center justify-between border-b border-[#D99AA8]/45 pb-0.5">
                <span className="font-mono-meta text-[5.5px] uppercase tracking-widest text-[#803D50]">
                  LOVE STORY · 01
                </span>
                <span className="text-[7px] leading-none text-[#803D50]">♥</span>
              </div>
              <div className="grid grid-cols-12 items-center gap-1.5">
                <div className="col-span-6 space-y-1">
                  <div className="h-2 w-full rounded-[2px] bg-[#803D50]" />
                  <div className="h-1 w-4/5 rounded-[1px] bg-[#D99AA8]" />
                  <div className="h-1 w-3/5 rounded-[1px] bg-[#5E453C]/40" />
                </div>
                <div className="col-span-6 -rotate-2 rounded-[2px] border border-[#D99AA8]/60 bg-white p-1 pb-2 shadow-xs">
                  <div className="h-7 w-full bg-gradient-to-br from-[#F4C8D2] via-[#D99AA8] to-[#803D50]/80" />
                </div>
              </div>
            </div>
          )}
          {engine === "pet-couture" && (
            <div className="absolute inset-0 flex flex-col justify-between border border-[#C6A875]/70 bg-[#171717] p-2 text-[#F4F0E8]">
              <div className="flex items-center justify-between border-b border-[#A18D7A]/40 pb-0.5">
                <span className="font-mono-meta text-[5.5px] uppercase tracking-widest text-[#C6A875]">
                  PAW COUTURE · 05
                </span>
                <span className="h-1.5 w-1.5 bg-[#C6A875]" />
              </div>
              <div className="grid grid-cols-12 items-center gap-1.5">
                <div className="col-span-5 space-y-1 border-l border-[#C6A875] pl-1">
                  <div className="h-1.5 w-full bg-[#F4F0E8]" />
                  <div className="h-1 w-4/5 bg-[#C6A875]/80" />
                  <div className="h-1 w-3/5 bg-[#A18D7A]/60" />
                </div>
                <div className="col-span-7 h-11 border border-[#C6A875]/60 bg-gradient-to-br from-[#692F3B]/70 via-[#171717] to-[#C6A875]/45" />
              </div>
            </div>
          )}
          {engine === "pet-wild" && (
            <div
              className="absolute inset-0 flex flex-col justify-between bg-[#F3EFE3] p-2 text-[#344C3B]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 15% 20%, rgba(184,188,162,0.4) 0%, transparent 52%), radial-gradient(circle at 85% 85%, rgba(217,185,165,0.4) 0%, transparent 52%)",
              }}
            >
              <div className="flex items-center justify-between border-b border-[#B8BCA2] pb-0.5">
                <span className="font-mono-meta text-[5.5px] uppercase tracking-wider text-[#344C3B]">
                  WILD &amp; WONDER · 04
                </span>
                <span className="h-2 w-2 rounded-full bg-[#78866B]" />
              </div>
              <div className="grid grid-cols-12 items-center gap-1.5">
                <div className="col-span-6 space-y-1">
                  <div className="h-2 w-full rounded-[2px] bg-[#344C3B]" />
                  <div className="h-1.5 w-4/5 rounded-[2px] bg-[#C47B60]/80" />
                  <div className="h-1 w-3/5 rounded-[2px] bg-[#78866B]/60" />
                </div>
                <div className="col-span-6 h-11 rounded-t-full rounded-b-md border border-[#B8BCA2] bg-gradient-to-b from-[#78866B]/60 via-[#B8BCA2]/60 to-[#344C3B]/80" />
              </div>
            </div>
          )}
          {engine === "pet-club" && (
            <div
              className="absolute inset-0 flex flex-col justify-between bg-[#3155D9] p-2 text-[#252525]"
              style={{
                backgroundImage: "radial-gradient(rgba(255,246,232,0.28) 1px, transparent 1px)",
                backgroundSize: "8px 8px",
              }}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-[#252525] bg-[#F6D85B] px-1.5 py-0.5 font-mono-meta text-[5.5px] font-bold">
                  PET CLUB · 03
                </span>
                <span className="h-2.5 w-2.5 rounded-full border border-[#252525] bg-[#EF654F]" />
              </div>
              <div className="grid grid-cols-12 items-center gap-1.5">
                <div className="col-span-6 space-y-1">
                  <div className="h-2.5 w-full rounded-[3px] border border-[#252525] bg-[#F6D85B]" />
                  <div className="h-1.5 w-4/5 rounded-[2px] border border-[#252525] bg-[#FFF6E8]" />
                  <div className="h-1.5 w-3/5 rounded-[2px] border border-[#252525] bg-[#A8D8BD]" />
                </div>
                <div className="col-span-6 h-11 rounded-t-full rounded-b-lg border-[1.5px] border-[#252525] bg-gradient-to-br from-[#F6D85B] via-[#EF654F]/60 to-[#B7A0E8]" />
              </div>
            </div>
          )}
          {engine === "pet-postcards" && (
            <div
              className="absolute inset-0 p-1.5"
              style={{
                background:
                  "repeating-linear-gradient(-45deg, #B95D49 0 6px, #FAF4E8 6px 11px, #263B52 11px 17px, #FAF4E8 17px 22px)",
              }}
            >
              <div className="flex h-full w-full flex-col justify-between bg-[#FAF4E8] p-2 text-[#263B52]">
                <div className="flex items-center justify-between font-mono-meta text-[6.5px] uppercase text-[#B95D49]">
                  <span>PAR AVION · 02</span>
                  <span className="rounded-full border border-dashed border-[#B95D49] px-1 text-[5.5px]">
                    STAMP
                  </span>
                </div>
                <div className="grid grid-cols-12 items-center gap-1.5">
                  <div className="col-span-7 h-10 border border-[#CBB89D] bg-gradient-to-br from-[#DFC9A6] via-[#B95D49]/40 to-[#263B52]/70" />
                  <div className="col-span-5 space-y-1">
                    <div className="h-1 w-full bg-[#263B52]/60" />
                    <div className="h-1 w-4/5 bg-[#B95D49]/50" />
                    <div className="h-1 w-3/5 bg-[#263B52]/30" />
                  </div>
                </div>
              </div>
            </div>
          )}
          {engine === "pet-editorial" && (
            <div className="absolute inset-0 flex flex-col justify-between bg-[#F7F5EF] p-2.5 text-[#292929]">
              <div className="flex items-center justify-between border-b border-[#D9CFC0] pb-1 font-mono-meta text-[6.5px] uppercase tracking-widest text-[#92947B]">
                <span>ISSUE 01</span>
                <span>PET LIFE</span>
              </div>
              <div className="grid grid-cols-12 items-end gap-1.5 py-0.5">
                <div className="col-span-3 space-y-1">
                  <div className="h-0.5 w-full bg-[#A77C5B]/60" />
                  <div className="h-1 w-4/5 bg-[#292929]/40" />
                </div>
                <div className="col-span-6 mx-auto h-12 w-full bg-[#E9E2D7] p-0.5 shadow-xs">
                  <div className="h-full w-full bg-gradient-to-br from-[#C8B7A6] via-[#A77C5B]/60 to-[#565846]/70" />
                </div>
                <div className="col-span-3 space-y-1">
                  <div className="h-0.5 w-full bg-[#92947B]/60" />
                  <div className="h-1 w-3/4 bg-[#292929]/30" />
                </div>
              </div>
            </div>
          )}
          {engine === "editorial" && (
            <>
              <div className="flex items-center justify-between font-mono-meta text-[7px] text-[#8A726C]">
                <span>KINFOLK · 01</span>
                <span className="h-1.5 w-4 rounded-full bg-[#9D3D26]/70" />
              </div>
              <div className="grid grid-cols-12 items-center gap-1.5">
                <div className="col-span-5 space-y-1">
                  <div className="h-2 w-full rounded-[1px] bg-[#1B1C1A]/80" />
                  <div className="h-1 w-4/5 rounded-[1px] bg-[#1B1C1A]/30" />
                  <div className="h-1 w-3/5 rounded-[1px] bg-[#1B1C1A]/20" />
                </div>
                <div className="col-span-7 h-12 rounded-[2px] bg-gradient-to-br from-[#D8C5B4] to-[#8C705B]" />
              </div>
            </>
          )}
          {engine === "polaroid" && (
            <div className="wb-pat-dots absolute inset-0 flex items-center justify-center gap-2 p-2.5">
              <div className="h-14 w-12 -rotate-6 rounded-[1px] border border-black/5 bg-white p-1 shadow-sm">
                <div className="h-8 w-full bg-gradient-to-br from-[#D99B82] to-[#8C5B48]" />
                <div className="mx-auto mt-1 h-1 w-7 rounded bg-[#B34D34]/40" />
              </div>
              <div className="h-14 w-12 rotate-6 rounded-[1px] border border-black/5 bg-white p-1 shadow-sm">
                <div className="h-8 w-full bg-gradient-to-br from-[#9BB592] to-[#5B7553]" />
                <div className="mx-auto mt-1 h-1 w-6 rounded bg-[#4C6544]/40" />
              </div>
            </div>
          )}
          {engine === "airmail" && (
            <div className="wb-airmail-classic absolute inset-0 p-1.5">
              <div className="flex h-full w-full flex-col justify-between rounded-[2px] bg-[#FFF6D6] p-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono-meta text-[7px] font-bold text-[#9D3D26]">
                    SGN → DLI
                  </span>
                  <span className="h-4 w-4 rounded-full border border-dashed border-[#355B9F]" />
                </div>
                <div className="grid grid-cols-2 gap-1">
                  <div className="h-7 rounded-[1px] border border-white bg-gradient-to-br from-[#7FA686] to-[#4C6544] shadow-xs" />
                  <div className="space-y-1 pt-1">
                    <div className="h-[2px] w-full bg-[#8A726C]/40" />
                    <div className="h-[2px] w-4/5 bg-[#8A726C]/40" />
                    <div className="h-[2px] w-3/5 bg-[#9D3D26]/60" />
                  </div>
                </div>
              </div>
            </div>
          )}
          {engine === "film35mm" && (
            <div className="absolute inset-0 flex flex-col justify-between bg-[#141311] p-2">
              <div className="flex items-center justify-between gap-1">
                {Array.from({ length: 7 }).map((_, i) => (
                  <span key={i} className="h-1.5 w-2 rounded-[1px] bg-[#3B3630]" />
                ))}
              </div>
              <div className="grid grid-cols-2 gap-1.5 px-0.5">
                <div className="h-9 rounded-[1px] border border-white/15 bg-gradient-to-br from-[#B57B42] to-[#523118]" />
                <div className="h-9 rounded-[1px] border border-[#E35345] bg-gradient-to-br from-[#5D6B59] to-[#262E24] ring-1 ring-[#E35345]/60" />
              </div>
              <div className="flex items-center justify-between font-mono-meta text-[6.5px] text-[#D79647]">
                <span>35MM · 12 LAYOUTS</span>
                <span>PORTRA 400</span>
              </div>
            </div>
          )}
          {engine === "gpsmap" && (
            <div className="absolute inset-0 flex flex-col justify-between bg-[#EEF3EA] p-2">
              <svg
                viewBox="0 0 120 68"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
              >
                <path
                  d="M 14 54 C 38 18, 72 52, 104 16"
                  stroke="#B44B32"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />
                <circle cx="14" cy="54" r="3.5" fill="#B44B32" />
                <circle cx="60" cy="36" r="3.5" fill="#4C6544" />
                <circle cx="104" cy="16" r="3.5" fill="#355B9F" />
              </svg>
              <div className="relative z-10 flex items-center justify-between font-mono-meta text-[6.5px] font-bold text-[#4C6544]">
                <span>GPS ATLAS</span>
                <span>10 MAPS</span>
              </div>
              <div className="relative z-10 flex items-center justify-between">
                <span className="h-5 w-7 rounded-[2px] border border-white bg-[#9BB592] shadow-xs" />
                <span className="h-5 w-7 rounded-[2px] border border-white bg-[#D99B82] shadow-xs" />
              </div>
            </div>
          )}
          {engine === "cafereceipt" && (
            <div className="absolute inset-0 flex items-center justify-between gap-1.5 bg-[#EADBC8] p-2">
              <div className="flex h-full w-1/2 flex-col justify-between rounded-[2px] bg-[#FCFBF7] p-1 font-mono-meta text-[5.5px] text-[#27221E] shadow-xs">
                <span className="text-center font-bold text-[#9D3D26]">POS #06</span>
                <span className="border-t border-dashed border-[#8E7B6B] pt-0.5 text-center">
                  165.000đ
                </span>
              </div>
              <div className="flex h-full w-1/2 flex-col justify-between">
                <span className="h-6 w-full rounded-[2px] border border-white bg-[#B57B54] shadow-xs" />
                <span className="h-4 w-full rounded-[2px] border border-[#E4D4A7] bg-[#FFF6D6]" />
              </div>
            </div>
          )}
          {engine === "swissjp" && (
            <div className="absolute inset-0 grid grid-cols-2 bg-[#FAF8F4]">
              <div className="flex flex-col justify-between bg-[#1C1B1A] p-1.5 font-mono-meta text-[5.5px] text-white">
                <span>07</span>
                <span className="flex h-3 w-3 items-center justify-center border border-white/70 text-[6px]">
                  静
                </span>
              </div>
              <div className="flex flex-col justify-between p-1.5">
                <div className="h-1 w-8 bg-[#1B1C1A]/80" />
                <div className="flex items-end gap-1">
                  <span className="h-6 w-7 bg-[#D6D2C9]" />
                  <span className="flex h-4 w-4 items-center justify-center border border-[#B53B27] text-[6px] text-[#B53B27]">
                    光
                  </span>
                </div>
              </div>
            </div>
          )}
          {engine === "pantone" && (
            <div className="absolute inset-0 grid grid-cols-3 gap-1 bg-[#FAF8F5] p-1.5">
              <div className="flex flex-col justify-between border border-black/10 bg-white p-0.5">
                <span className="flex-1 bg-[#9D3D26]" />
                <span className="mt-0.5 font-mono-meta text-[4.5px] text-[#2A2725]">#9D3D26</span>
              </div>
              <div className="flex flex-col justify-between border border-black/10 bg-white p-0.5">
                <span className="flex-1 bg-[#4C6544]" />
                <span className="mt-0.5 font-mono-meta text-[4.5px] text-[#2A2725]">#4C6544</span>
              </div>
              <div className="flex flex-col justify-between border border-black/10 bg-white p-0.5">
                <span className="flex-1 bg-[#32589C]" />
                <span className="mt-0.5 font-mono-meta text-[4.5px] text-[#2A2725]">#32589C</span>
              </div>
            </div>
          )}
          {engine === "hobonichi" && (
            <div
              className="absolute inset-0 flex flex-col justify-between bg-[#FFFDF5] p-1.5"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(132,148,160,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(132,148,160,0.22) 1px, transparent 1px)",
                backgroundSize: "7px 7px",
              }}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-[2px] bg-[#C77B72]/20 px-1 py-0.5 font-mono-meta text-[5px] font-bold text-[#C77B72]">
                  15 THG 02
                </span>
                <span className="h-1.5 w-6 rounded-full bg-[#FFF6D6]" />
              </div>
              <div className="flex items-center gap-1">
                <div className="flex-1 space-y-0.5 border-l border-[#C77B72]/50 pl-1">
                  <span className="block h-1 w-8 bg-[#343B42]/50" />
                  <span className="block h-1 w-6 bg-[#526F91]/50" />
                </div>
                <span className="h-5 w-6 rotate-2 border border-black/10 bg-white shadow-2xs" />
              </div>
            </div>
          )}
          {engine === "widescreen" && (
            <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-b from-[#1A2D3D] via-[#243B4A] to-[#0D141C] p-1.5 text-white">
              <div className="flex justify-between font-mono-meta text-[4.5px] opacity-80">
                <span className="rounded-full bg-white/15 px-1">WL-10</span>
                <span className="text-[#E5B98A]">1,650M</span>
              </div>
              <div className="mx-auto flex h-3.5 w-3.5 items-center justify-center rounded-full border border-white/50">
                <span className="h-1 w-1 rounded-full bg-[#E5B98A]" />
              </div>
              <div className="flex items-end justify-between gap-1">
                <span className="h-1.5 w-10 rounded-full bg-white/75" />
                <span className="h-3 w-7 rounded-[2px] border border-white/25 bg-white/15" />
              </div>
            </div>
          )}
        </>
      )}

      <span className="relative z-10 ml-auto inline-flex items-center rounded-full bg-white/90 px-1.5 py-0.5 font-mono-meta text-[8.5px] font-semibold text-[#1B1C1A] shadow-xs">
        {item.num}
      </span>
    </div>
  );
}

export function TemplateGalleryPopover({
  activeTemplateId,
  bookAccentHex,
  templateScope,
  onChangeScope,
  onSelectTemplate,
  onClose,
}: TemplateGalleryPopoverProps) {
  const [selectedTheme, setSelectedTheme] = useState<WrapbookThemeId | "all">("all");
  const [query, setQuery] = useState("");

  const visibleTemplates = useMemo(() => {
    const base =
      selectedTheme === "all"
        ? ALL_WRAPBOOK_TEMPLATES
        : TEMPLATES_BY_THEME[selectedTheme] || [];
    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.shortName.toLowerCase().includes(q) ||
        t.vibe.toLowerCase().includes(q)
    );
  }, [selectedTheme, query]);

  const activeThemeMeta =
    selectedTheme === "all"
      ? null
      : WRAPBOOK_THEMES.find((t) => t.id === selectedTheme) || null;

  return (
    <div className="mx-auto mb-2.5 w-[min(760px,95vw)] rounded-2xl border border-[#EAE2D9] bg-white/98 p-4 shadow-2xl backdrop-blur-md">
      {/* Header */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span
            className="block font-mono-meta text-[10px] font-semibold uppercase tracking-[0.18em]"
            style={{ color: bookAccentHex }}
          >
            Thư viện mẫu Wrapbook ({ALL_WRAPBOOK_TEMPLATES.length} mẫu · 12 chủ đề)
          </span>
          <span className="text-[11px] text-[#6D5D53]">
            Lọc theo chủ đề — giữ nguyên ảnh &amp; chữ của bạn khi đổi mẫu
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="inline-flex rounded-full bg-[#F3EFE9] p-0.5 text-[10.5px] font-medium">
            <button
              type="button"
              onClick={() => onChangeScope("book")}
              className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
                templateScope === "book"
                  ? "bg-[#1B1C1A] text-white"
                  : "text-[#56423D] hover:text-[#1B1C1A]"
              }`}
            >
              Cả cuốn sổ
            </button>
            <button
              type="button"
              onClick={() => onChangeScope("page")}
              className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
                templateScope === "page"
                  ? "bg-[#1B1C1A] text-white"
                  : "text-[#56423D] hover:text-[#1B1C1A]"
              }`}
            >
              Chỉ trang này
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng thư viện mẫu"
            className="rounded-full p-1 text-[#56423D] hover:bg-black/5 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Search + 12-Theme Filter Strip */}
      <div className="mb-3 space-y-2">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#94877F]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm mẫu theo tên hoặc phong cách (VD: Polaroid, Tạp chí, Film 35mm...)"
            className="w-full rounded-xl border border-[#EAE2D9] bg-[#FAF8F5] py-1.5 pl-8 pr-3 text-[12px] text-[#1B1C1A] placeholder:text-[#94877F] focus:border-[#A9472F] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedTheme("all")}
            className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-medium transition cursor-pointer ${
              selectedTheme === "all"
                ? "bg-[#1B1C1A] text-white"
                : "border border-[#EAE2D9] bg-[#FAF8F5] text-[#65463B] hover:border-[#A9472F]/50"
            }`}
          >
            Tất cả ({ALL_WRAPBOOK_TEMPLATES.length})
          </button>
          {WRAPBOOK_THEMES.map((theme) => {
            const count = (TEMPLATES_BY_THEME[theme.id] || []).length;
            const active = selectedTheme === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => setSelectedTheme(theme.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition cursor-pointer ${
                  active
                    ? "bg-[#A9472F] text-white"
                    : "border border-[#EAE2D9] bg-white text-[#65463B] hover:border-[#A9472F]/50 hover:text-[#1B1C1A]"
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: active ? "#FFFFFF" : theme.color }}
                />
                <span>{theme.shortName}</span>
                <span className="font-mono-meta text-[10px] opacity-75">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Template Grid */}
      {visibleTemplates.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#EAE2D9] bg-[#FAF8F5]/70 px-6 py-8 text-center">
          <Sparkles className="h-5 w-5 text-[#A9472F]/70" />
          <p className="mt-2 text-[13px] font-semibold text-[#1B1C1A]">
            {activeThemeMeta
              ? `Chủ đề "${activeThemeMeta.name}" đang sẵn sàng thêm mẫu mới`
              : "Không tìm thấy mẫu phù hợp"}
          </p>
          <p className="mt-1 max-w-md text-[11.5px] text-[#65463B]">
            {activeThemeMeta
              ? `Thêm cấu hình mẫu vào themes/${activeThemeMeta.id}.ts để tự hiển thị tại đây, hoặc xem các mẫu đang có ở mục Tất cả.`
              : "Thử đổi từ khóa tìm kiếm hoặc chọn mục Tất cả."}
          </p>
          {selectedTheme !== "all" && (
            <button
              type="button"
              onClick={() => {
                setSelectedTheme("all");
                setQuery("");
              }}
              className="mt-3 rounded-full border border-[#EAE2D9] bg-white px-3.5 py-1 text-[11.5px] font-medium text-[#A9472F] hover:border-[#A9472F] cursor-pointer"
            >
              Xem tất cả mẫu hiện có
            </button>
          )}
        </div>
      ) : (
        <div className="grid max-h-[340px] grid-cols-2 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-4">
          {visibleTemplates.map((item) => {
            const isAct = activeTemplateId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTemplate(item, templateScope)}
                className={`group flex flex-col overflow-hidden rounded-xl border text-left transition cursor-pointer ${
                  isAct
                    ? "border-[#1B1C1A] bg-[#FAF8F5] ring-2 ring-[#1B1C1A]/15"
                    : "border-black/10 bg-white hover:border-black/30 hover:shadow-md"
                }`}
              >
                <TemplateMiniThumb item={item} />

                <div className="flex flex-1 flex-col justify-between gap-1 p-2.5">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[12px] font-semibold leading-tight text-[#1B1C1A]">
                      {item.name}
                    </span>
                    {isAct && <Check className="h-3.5 w-3.5 shrink-0 text-[#4C6544]" />}
                  </div>
                  <p className="line-clamp-2 text-[10px] leading-snug text-[#6D5D53]">
                    {item.vibe}
                  </p>
                  <span className="mt-1 inline-block font-mono-meta text-[9px] text-[#8A726C]">
                    {item.badge}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
