import type { WrapbookPageRendererFn } from "../../../shared/renderer-context";
import { renderFamilyWorldPageInner } from "./family-world";
import { renderFamilyBestiesPageInner } from "./family-besties";
import { renderFamilyGrandmaPageInner } from "./family-grandma";
import { renderFamilyHeirloomPageInner } from "./family-heirloom";
import { renderFamilyHoursPageInner } from "./family-hours";

export const FAMILY_FRIENDS_PAGE_RENDERERS: Record<
  "family-world" | "family-besties" | "family-grandma" | "family-heirloom" | "family-hours",
  WrapbookPageRendererFn
> = {
  "family-world": renderFamilyWorldPageInner,
  "family-besties": renderFamilyBestiesPageInner,
  "family-grandma": renderFamilyGrandmaPageInner,
  "family-heirloom": renderFamilyHeirloomPageInner,
  "family-hours": renderFamilyHoursPageInner,
};
