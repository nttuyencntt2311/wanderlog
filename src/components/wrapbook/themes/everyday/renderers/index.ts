import type { WrapbookPageRendererFn } from "../../../shared/renderer-context";
import { renderEverydayLittlePageInner } from "./everyday-little";
import { renderEverydayDearPageInner } from "./everyday-dear";
import { renderEverydayMorningPageInner } from "./everyday-morning";
import { renderEverydayOlddaysPageInner } from "./everyday-olddays";

export const EVERYDAY_PAGE_RENDERERS: Record<
  "everyday-little" | "everyday-dear" | "everyday-morning" | "everyday-olddays",
  WrapbookPageRendererFn
> = {
  "everyday-little": renderEverydayLittlePageInner,
  "everyday-dear": renderEverydayDearPageInner,
  "everyday-morning": renderEverydayMorningPageInner,
  "everyday-olddays": renderEverydayOlddaysPageInner,
};
