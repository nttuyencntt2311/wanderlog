import type { WrapbookTemplateEntry, WrapbookThemeId } from "./types";
import { WRAPBOOK_THEMES } from "./types";
import { TRAVEL_TEMPLATES } from "./themes/travel";
import { PETS_TEMPLATES } from "./themes/pets";
import { LOVE_TEMPLATES } from "./themes/love";
import { FAMILY_FRIENDS_TEMPLATES } from "./themes/family-friends";
import { EVERYDAY_TEMPLATES } from "./themes/everyday";
import { FOOD_TEMPLATES } from "./themes/food";
import { SELF_TEMPLATES } from "./themes/self";
import { EVENTS_TEMPLATES } from "./themes/events";
import { NATURE_TEMPLATES } from "./themes/nature";
import { HOBBIES_TEMPLATES } from "./themes/hobbies";
import { COLLECTIONS_TEMPLATES } from "./themes/collections";
import { WORK_STUDY_TEMPLATES } from "./themes/work-study";

export { WRAPBOOK_THEMES };
export type { WrapbookTemplateEntry, WrapbookThemeId };

export const TEMPLATES_BY_THEME: Record<WrapbookThemeId, WrapbookTemplateEntry[]> = {
  travel: TRAVEL_TEMPLATES,
  pets: PETS_TEMPLATES,
  love: LOVE_TEMPLATES,
  "family-friends": FAMILY_FRIENDS_TEMPLATES,
  everyday: EVERYDAY_TEMPLATES,
  food: FOOD_TEMPLATES,
  self: SELF_TEMPLATES,
  events: EVENTS_TEMPLATES,
  nature: NATURE_TEMPLATES,
  hobbies: HOBBIES_TEMPLATES,
  collections: COLLECTIONS_TEMPLATES,
  "work-study": WORK_STUDY_TEMPLATES,
};

export const ALL_WRAPBOOK_TEMPLATES: WrapbookTemplateEntry[] = WRAPBOOK_THEMES.flatMap(
  (theme) => TEMPLATES_BY_THEME[theme.id]
);

export function getTemplatesForTheme(
  themeId: WrapbookThemeId | "all"
): WrapbookTemplateEntry[] {
  if (themeId === "all") return ALL_WRAPBOOK_TEMPLATES;
  return TEMPLATES_BY_THEME[themeId] ?? [];
}

export function getTemplateEntryById(id: string): WrapbookTemplateEntry | undefined {
  return ALL_WRAPBOOK_TEMPLATES.find((t) => t.id === id);
}
