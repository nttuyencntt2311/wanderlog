import type { BookTemplateId } from "./wrapbook-catalog";
import type { WrapbookPageRendererFn } from "./shared/renderer-context";

type RendererLoader = () => Promise<WrapbookPageRendererFn>;

export const RENDERER_LOADERS: Record<BookTemplateId, RendererLoader> = {
  // Travel (10)
  editorial: () =>
    import("./themes/travel/renderers/editorial").then((m) => m.renderEditorialPageInner),
  polaroid: () =>
    import("./themes/travel/renderers/polaroid").then((m) => m.renderPolaroidPageInner),
  airmail: () =>
    import("./themes/travel/renderers/airmail").then((m) => m.renderAirmailPageInner),
  film35mm: () =>
    import("./themes/travel/renderers/film35mm").then((m) => m.renderFilm35mmPageInner),
  gpsmap: () =>
    import("./themes/travel/renderers/gpsmap").then((m) => m.renderGpsMapPageInner),
  cafereceipt: () =>
    import("./themes/travel/renderers/cafereceipt").then((m) => m.renderCafeReceiptPageInner),
  swissjp: () =>
    import("./themes/travel/renderers/swissjp").then((m) => m.renderSwissJpPageInner),
  pantone: () =>
    import("./themes/travel/renderers/pantone").then((m) => m.renderPantonePageInner),
  hobonichi: () =>
    import("./themes/travel/renderers/hobonichi").then((m) => m.renderHobonichiPageInner),
  widescreen: () =>
    import("./themes/travel/renderers/widescreen").then((m) => m.renderWidescreenPageInner),

  // Pets & Animals (5)
  "pet-editorial": () =>
    import("./themes/pets/renderers/pet-editorial").then((m) => m.renderPetEditorialPageInner),
  "pet-postcards": () =>
    import("./themes/pets/renderers/pet-postcards").then((m) => m.renderPetPostcardsPageInner),
  "pet-club": () =>
    import("./themes/pets/renderers/pet-club").then((m) => m.renderPetClubPageInner),
  "pet-wild": () =>
    import("./themes/pets/renderers/pet-wild").then((m) => m.renderPetWildPageInner),
  "pet-couture": () =>
    import("./themes/pets/renderers/pet-couture").then((m) => m.renderPetCouturePageInner),

  // Love & Dating (5)
  "love-story": () =>
    import("./themes/love/renderers/love-story").then((m) => m.renderLoveStoryPageInner),
  "love-sunday": () =>
    import("./themes/love/renderers/love-sunday").then((m) => m.renderLoveSundayPageInner),
  "love-night": () =>
    import("./themes/love/renderers/love-night").then((m) => m.renderLoveNightPageInner),
  "love-green": () =>
    import("./themes/love/renderers/love-green").then((m) => m.renderLoveGreenPageInner),
  "love-cosmos": () =>
    import("./themes/love/renderers/love-cosmos").then((m) => m.renderLoveCosmosPageInner),

  // Family & Friends (5)
  "family-world": () =>
    import("./themes/family-friends/renderers/family-world").then(
      (m) => m.renderFamilyWorldPageInner
    ),
  "family-besties": () =>
    import("./themes/family-friends/renderers/family-besties").then(
      (m) => m.renderFamilyBestiesPageInner
    ),
  "family-grandma": () =>
    import("./themes/family-friends/renderers/family-grandma").then(
      (m) => m.renderFamilyGrandmaPageInner
    ),
  "family-heirloom": () =>
    import("./themes/family-friends/renderers/family-heirloom").then(
      (m) => m.renderFamilyHeirloomPageInner
    ),
  "family-hours": () =>
    import("./themes/family-friends/renderers/family-hours").then(
      (m) => m.renderFamilyHoursPageInner
    ),

  // Everyday Life (4)
  "everyday-little": () =>
    import("./themes/everyday/renderers/everyday-little").then(
      (m) => m.renderEverydayLittlePageInner
    ),
  "everyday-dear": () =>
    import("./themes/everyday/renderers/everyday-dear").then(
      (m) => m.renderEverydayDearPageInner
    ),
  "everyday-morning": () =>
    import("./themes/everyday/renderers/everyday-morning").then(
      (m) => m.renderEverydayMorningPageInner
    ),
  "everyday-olddays": () =>
    import("./themes/everyday/renderers/everyday-olddays").then(
      (m) => m.renderEverydayOlddaysPageInner
    ),
};

const rendererCache = new Map<BookTemplateId, WrapbookPageRendererFn>();
const inFlightLoads = new Map<BookTemplateId, Promise<WrapbookPageRendererFn>>();

function resolveTemplateId(tpl: BookTemplateId): BookTemplateId {
  return tpl in RENDERER_LOADERS ? tpl : "editorial";
}

export function getCachedRenderer(tpl: BookTemplateId): WrapbookPageRendererFn | undefined {
  return rendererCache.get(resolveTemplateId(tpl));
}

export function loadRenderer(tpl: BookTemplateId): Promise<WrapbookPageRendererFn> {
  const key = resolveTemplateId(tpl);
  const cached = rendererCache.get(key);
  if (cached) return Promise.resolve(cached);

  const pending = inFlightLoads.get(key);
  if (pending) return pending;

  const promise = RENDERER_LOADERS[key]()
    .then((fn) => {
      rendererCache.set(key, fn);
      return fn;
    })
    .finally(() => {
      inFlightLoads.delete(key);
    });

  inFlightLoads.set(key, promise);
  return promise;
}
