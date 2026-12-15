import type { WrapbookPageRendererFn } from "../../../shared/renderer-context";
import { renderPetEditorialPageInner } from "./pet-editorial";
import { renderPetPostcardsPageInner } from "./pet-postcards";
import { renderPetClubPageInner } from "./pet-club";
import { renderPetWildPageInner } from "./pet-wild";
import { renderPetCouturePageInner } from "./pet-couture";

export const PETS_PAGE_RENDERERS: Record<
  "pet-editorial" | "pet-postcards" | "pet-club" | "pet-wild" | "pet-couture",
  WrapbookPageRendererFn
> = {
  "pet-editorial": renderPetEditorialPageInner,
  "pet-postcards": renderPetPostcardsPageInner,
  "pet-club": renderPetClubPageInner,
  "pet-wild": renderPetWildPageInner,
  "pet-couture": renderPetCouturePageInner,
};
