import type { WrapbookPageRendererFn } from "../../../shared/renderer-context";
import { renderLoveStoryPageInner } from "./love-story";
import { renderLoveSundayPageInner } from "./love-sunday";
import { renderLoveNightPageInner } from "./love-night";
import { renderLoveGreenPageInner } from "./love-green";
import { renderLoveCosmosPageInner } from "./love-cosmos";

export const LOVE_PAGE_RENDERERS: Record<
  "love-story" | "love-sunday" | "love-night" | "love-green" | "love-cosmos",
  WrapbookPageRendererFn
> = {
  "love-story": renderLoveStoryPageInner,
  "love-sunday": renderLoveSundayPageInner,
  "love-night": renderLoveNightPageInner,
  "love-green": renderLoveGreenPageInner,
  "love-cosmos": renderLoveCosmosPageInner,
};
